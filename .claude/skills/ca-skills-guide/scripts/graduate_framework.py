#!/usr/bin/env python3
"""Graduate an existing project from Vibe -> SDLC -> ADLC without losing work.

Preserves existing `docs/features/`, `docs/plan.md`, `logs/`, and application source,
while adding missing governance docs (`docs/spec.md`, `docs/approvals/`, `docs/agents/`),
syncing target-tier commands/skills from `ca-skills-guide` bundles (or `--source`),
and updating `.sdd-vibe.json` + IDE adapters.

Usage:
    python graduate_framework.py --target /path/to/project --to sdlc
    python graduate_framework.py --target /path/to/project --to adlc --ides all
    python graduate_framework.py --target /path/to/project --to sdlc --dry-run
"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPT_DIR.parent

if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import activate as activator  # type: ignore[import-not-found]  # noqa: E402
import sync_ide  # type: ignore[import-not-found]  # noqa: E402

TIER_ORDER = {"vibe": 0, "sdlc": 1, "adlc": 2}


def detect_current_tier(project_root: Path) -> str:
    """Detect whether project_root is currently vibe, sdlc, or adlc."""
    state_file = project_root / ".sdd-vibe.json"
    if state_file.is_file():
        try:
            data = json.loads(state_file.read_text(encoding="utf-8"))
            mode = data.get("mode")
            if mode in TIER_ORDER:
                return str(mode)
        except (OSError, json.JSONDecodeError):
            pass

    if (project_root / "docs" / "agents").is_dir() or (project_root / "evals").is_dir():
        return "adlc"
    if (project_root / "docs" / "spec.md").is_file() or (project_root / "docs" / "approvals").is_dir():
        return "sdlc"
    return "vibe"


def ensure_dir_gitkeep(directory: Path, dry_run: bool) -> str:
    gitkeep = directory / ".gitkeep"
    if gitkeep.exists():
        return "preserved"
    if dry_run:
        print(f"[dry-run] create {gitkeep}")
        return "dry-run"
    directory.mkdir(parents=True, exist_ok=True)
    gitkeep.write_text("", encoding="utf-8")
    return "created"


def graduate(
    project_root: Path,
    target_tier: str,
    ides: str = "auto",
    dry_run: bool = False,
) -> dict[str, object]:
    """Upgrade a project to `target_tier` (sdlc or adlc) while preserving user artifacts."""
    if target_tier not in ("sdlc", "adlc"):
        raise ValueError(f"Target tier must be 'sdlc' or 'adlc', got '{target_tier}'.")

    current_tier = detect_current_tier(project_root)
    if TIER_ORDER[current_tier] > TIER_ORDER[target_tier]:
        raise ValueError(
            f"Cannot downgrade from '{current_tier}' to '{target_tier}'. "
            "Use activate.py --mode if you intentionally want to reset."
        )

    manifest = sync_ide.load_bundle_manifest()
    commands_count = len(manifest[target_tier]["commands"])
    skills_count = len(manifest[target_tier]["skills"])
    activated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    ctx = {
        "MODE": target_tier,
        "MODE_UPPER": target_tier.upper(),
        "COMMANDS_COUNT": str(commands_count),
        "ACTIVATED_AT": activated_at,
        "SKILL_REL_PATH": ".agents/skills/ca-skills-guide",
    }

    actions: dict[str, object] = {
        "from_tier": current_tier,
        "to_tier": target_tier,
        "preserved": [],
        "added": [],
    }

    # Always preserve existing features, plan, and logs
    for rel in ("docs/features", "docs/plan.md", "logs"):
        if (project_root / rel).exists():
            actions["preserved"].append(rel)  # type: ignore[union-attr]

    # Ensure SDLC governance scaffolding (non-destructive: force=False)
    spec_status = activator.write_if_needed(
        project_root / "docs" / "spec.md",
        activator.render_template("docs-spec.md.tmpl", ctx),
        force=False,
        dry_run=dry_run,
    )
    approvals_status = ensure_dir_gitkeep(project_root / "docs" / "approvals", dry_run=dry_run)
    actions["added"].append({"docs/spec.md": spec_status, "docs/approvals/.gitkeep": approvals_status})  # type: ignore[union-attr]

    # Ensure ADLC scaffolding if graduating to adlc
    if target_tier == "adlc":
        agents_status = ensure_dir_gitkeep(project_root / "docs" / "agents", dry_run=dry_run)
        evals_status = ensure_dir_gitkeep(project_root / "evals", dry_run=dry_run)
        actions["added"].append({"docs/agents/.gitkeep": agents_status, "evals/.gitkeep": evals_status})  # type: ignore[union-attr]

    # Copy any missing bundle assets without overwriting customized user files
    actions["bundle_assets"] = activator.copy_bundle_assets(project_root, force=False, dry_run=dry_run)

    # Update .sdd-vibe.json with graduated tier and history
    state_file = project_root / ".sdd-vibe.json"
    state_payload: dict[str, object] = {}
    if state_file.is_file():
        try:
            state_payload = json.loads(state_file.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            state_payload = {}

    state_payload.update(
        {
            "framework": "agentic-sdd-vibe",
            "mode": target_tier,
            "graduated_from": current_tier,
            "graduated_at": activated_at,
            "commands_count": commands_count,
            "skills_count": skills_count,
        }
    )
    actions["state_file"] = activator.write_if_needed(
        state_file,
        json.dumps(state_payload, indent=2) + "\n",
        force=True,
        dry_run=dry_run,
    )
    actions["ide_sync"] = sync_ide.sync(project_root, mode=target_tier, ides_arg=ides, dry_run=dry_run)
    return actions


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Graduate a Vibe or SDLC project to a higher production tier.")
    parser.add_argument("--target", required=True, help="Target project root directory")
    parser.add_argument("--to", required=True, choices=["sdlc", "adlc"], help="Target framework tier")
    parser.add_argument("--ides", default="auto", help="IDEs to sync: auto, all, none, or comma-separated list")
    parser.add_argument("--dry-run", action="store_true", help="Preview upgrade actions without modifying files")
    args = parser.parse_args(argv)

    project_root = Path(args.target).resolve()
    if not project_root.is_dir():
        print(f"ERROR: target directory does not exist: {project_root}", file=sys.stderr)
        return 1

    try:
        result = graduate(project_root, target_tier=args.to, ides=args.ides, dry_run=args.dry_run)
    except ValueError as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    print(f"Graduated {project_root}: {result['from_tier']} -> {result['to_tier']}")
    print(f"  Preserved: {result['preserved']}")
    print(f"  IDEs:      {result['ide_sync']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
