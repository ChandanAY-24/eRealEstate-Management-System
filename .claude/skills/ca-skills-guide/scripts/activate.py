#!/usr/bin/env python3
"""Universal zero-dependency activator for ca-skills-guide (Vibe / SDLC / ADLC).

Usage:
    python activate.py --mode auto
    python activate.py --mode sdlc --ides all
    python activate.py --mode adlc --target /path/to/repo --dry-run
"""
from __future__ import annotations

import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPT_DIR.parent
TEMPLATES_DIR = SKILL_DIR / "templates"
BUNDLES_DIR = SKILL_DIR / "bundles"

if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import sync_ide  # type: ignore[import-not-found]  # noqa: E402

AI_SIGNALS = (
    "langchain",
    "langgraph",
    "openai",
    "anthropic",
    "google-generativeai",
    "google-genai",
    "transformers",
    "torch",
    "chromadb",
    "pinecone",
    "fastmcp",
    "mcp",
)
SDLC_SIGNALS = (
    "pytest",
    "jest",
    "vitest",
    "express",
    "fastapi",
    "django",
    "flask",
    "prisma",
    "sqlalchemy",
    "sequelize",
    "spring-boot",
)
MANIFEST_FILES = (
    "package.json",
    "pyproject.toml",
    "requirements.txt",
    "go.mod",
    "Cargo.toml",
    "pom.xml",
    "pubspec.yaml",
)


def detect_mode(host_root: Path) -> str:
    """Heuristically detect vibe, sdlc, or adlc from repository signals."""
    state_file = host_root / ".sdd-vibe.json"
    if state_file.is_file():
        try:
            data = json.loads(state_file.read_text(encoding="utf-8"))
            if data.get("mode") in ("vibe", "sdlc", "adlc"):
                return str(data["mode"])
        except (OSError, json.JSONDecodeError):
            pass

    corpus_parts: list[str] = []
    for name in MANIFEST_FILES:
        p = host_root / name
        if p.is_file():
            try:
                corpus_parts.append(p.read_text(encoding="utf-8", errors="ignore").lower())
            except OSError:
                pass
    corpus = "\n".join(corpus_parts)

    if any(sig in corpus for sig in AI_SIGNALS) or (host_root / "agents").is_dir():
        return "adlc"
    if any(sig in corpus for sig in SDLC_SIGNALS) or (host_root / "tests").is_dir() or (host_root / "Dockerfile").is_file():
        return "sdlc"
    if (host_root / "index.html").is_file() and not corpus.strip():
        return "vibe"
    return "sdlc"


def render_template(template_name: str, context: dict[str, str]) -> str:
    raw = (TEMPLATES_DIR / template_name).read_text(encoding="utf-8")
    for key, val in context.items():
        raw = raw.replace(f"{{{key}}}", val)
    return raw.replace("\r\n", "\n")


def write_if_needed(path: Path, content: str, force: bool, dry_run: bool) -> str:
    if path.exists() and not force:
        return "kept"
    if dry_run:
        action = "overwrite" if path.exists() else "create"
        print(f"[dry-run] {action} {path}")
        return action
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content.replace("\r\n", "\n"), encoding="utf-8", newline="\n")
    return "written"


def copy_bundle_assets(host_root: Path, force: bool, dry_run: bool) -> dict[str, int]:
    """Deploy bundled .agents/templates/ and .agents/hooks* into the host repo."""
    deployed = {"templates": 0, "hooks": 0}
    tmpl_src = BUNDLES_DIR / "templates"
    if tmpl_src.is_dir():
        for src in sorted(tmpl_src.rglob("*")):
            if src.is_file():
                rel = src.relative_to(tmpl_src)
                dst = host_root / ".agents" / "templates" / rel
                status = write_if_needed(dst, src.read_text(encoding="utf-8"), force=force, dry_run=dry_run)
                if status in ("written", "create", "overwrite"):
                    deployed["templates"] += 1

    hooks_json = BUNDLES_DIR / "hooks.json"
    if hooks_json.is_file():
        status = write_if_needed(
            host_root / ".agents" / "hooks.json",
            hooks_json.read_text(encoding="utf-8"),
            force=force,
            dry_run=dry_run,
        )
        if status in ("written", "create", "overwrite"):
            deployed["hooks"] += 1

    hooks_src = BUNDLES_DIR / "hooks"
    if hooks_src.is_dir():
        for src in sorted(hooks_src.rglob("*")):
            if src.is_file():
                rel = src.relative_to(hooks_src)
                dst = host_root / ".agents" / "hooks" / rel
                status = write_if_needed(dst, src.read_text(encoding="utf-8"), force=force, dry_run=dry_run)
                if status in ("written", "create", "overwrite"):
                    deployed["hooks"] += 1

    return deployed


def ensure_gitignore(host_root: Path, dry_run: bool) -> str:
    gitignore = host_root / ".gitignore"
    entries = ("logs/*.log", "task-tracker/")
    if gitignore.is_file():
        existing = gitignore.read_text(encoding="utf-8", errors="ignore")
        lines = {line.strip() for line in existing.splitlines()}
        missing = [e for e in entries if e not in lines]
        if not missing:
            return "kept"
        addition = "\n".join(missing)
        new_content = existing.rstrip("\r\n") + f"\n\n# Agentic-SDD-Vibe local runtime & task-tracker\n{addition}\n"
    else:
        new_content = "# Agentic-SDD-Vibe local runtime & task-tracker\nlogs/*.log\ntask-tracker/\n"

    if dry_run:
        print(f"[dry-run] update {gitignore} (+ {', '.join(entries)})")
        return "dry-run"
    gitignore.write_text(new_content.replace("\r\n", "\n"), encoding="utf-8", newline="\n")
    return "updated"


def activate(
    host_root: Path,
    mode: str = "auto",
    ides: str = "auto",
    force: bool = False,
    dry_run: bool = False,
) -> dict[str, object]:
    manifest = sync_ide.load_bundle_manifest()
    resolved_mode = detect_mode(host_root) if mode == "auto" else mode
    if resolved_mode not in manifest:
        raise ValueError(f"Unsupported mode '{resolved_mode}'. Use: auto, vibe, sdlc, adlc")

    commands_count = len(manifest[resolved_mode]["commands"])
    skills_count = len(manifest[resolved_mode]["skills"])
    activated_at = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    try:
        skill_rel_path = SKILL_DIR.resolve().relative_to(host_root.resolve()).as_posix()
    except ValueError:
        skill_rel_path = ".agents/skills/ca-skills-guide"

    ctx = {
        "MODE": resolved_mode,
        "MODE_UPPER": resolved_mode.upper(),
        "COMMANDS_COUNT": str(commands_count),
        "ACTIVATED_AT": activated_at,
        "SKILL_REL_PATH": skill_rel_path,
    }

    actions: dict[str, object] = {
        "mode": resolved_mode,
        "commands_count": commands_count,
        "skills_count": skills_count,
    }
    actions["logs_gitkeep"] = write_if_needed(host_root / "logs" / ".gitkeep", "", force=False, dry_run=dry_run)
    actions["gitignore"] = ensure_gitignore(host_root, dry_run=dry_run)
    actions["AGENTS.md"] = write_if_needed(
        host_root / "AGENTS.md", render_template("AGENTS.md.tmpl", ctx), force=force, dry_run=dry_run
    )
    actions["docs/plan.md"] = write_if_needed(
        host_root / "docs" / "plan.md", render_template("docs-plan.md.tmpl", ctx), force=force, dry_run=dry_run
    )

    if resolved_mode in ("sdlc", "adlc"):
        actions["docs/spec.md"] = write_if_needed(
            host_root / "docs" / "spec.md", render_template("docs-spec.md.tmpl", ctx), force=force, dry_run=dry_run
        )
        actions["docs/features/FEAT-001-example.md"] = write_if_needed(
            host_root / "docs" / "features" / "FEAT-001-example.md",
            render_template("feature-spec.md.tmpl", ctx),
            force=force,
            dry_run=dry_run,
        )

    actions["bundle_assets"] = copy_bundle_assets(host_root, force=force, dry_run=dry_run)

    state_payload = {
        "framework": "agentic-sdd-vibe",
        "mode": resolved_mode,
        "commands_count": commands_count,
        "skills_count": skills_count,
        "skill_path": skill_rel_path,
        "activated_at": activated_at,
    }
    actions["state_file"] = write_if_needed(
        host_root / ".sdd-vibe.json",
        json.dumps(state_payload, indent=2) + "\n",
        force=True,
        dry_run=dry_run,
    )
    actions["ide_sync"] = sync_ide.sync(host_root, mode=resolved_mode, ides_arg=ides, dry_run=dry_run)
    return actions


def run_wizard() -> tuple[str, str, bool]:
    """Interactive 3-question onboarding wizard returning (mode, ides, minimal)."""
    print("\n=== ca-skills-guide Onboarding Wizard ===")
    print("1. What are you building?")
    print("   [1] Prototype / UI Demo (vibe)")
    print("   [2] Production Web App / SaaS / API (sdlc) [Recommended]")
    print("   [3] AI Agent / RAG / Multi-Team System (adlc)")
    kind = input("Choose [1/2/3] (default: 2): ").strip()
    mode_map = {"1": "vibe", "2": "sdlc", "3": "adlc"}
    mode = mode_map.get(kind, "sdlc")
    ides = input("2. Target IDEs [auto/all/antigravity/claude/cursor/windsurf] (default: auto): ").strip() or "auto"
    profile = input("3. Command profile? [1] Minimal Core (Recommended)  [2] Full Suite (default: 1): ").strip()
    minimal = profile != "2"
    print("=========================================\n")
    return mode, ides, minimal


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Activate ca-skills-guide (Vibe / SDLC / ADLC) in any repository.")
    parser.add_argument("--target", help="Target repository root (auto-detected if omitted)")
    parser.add_argument("--mode", default="auto", choices=["auto", "vibe", "sdlc", "adlc"], help="Framework scope")
    parser.add_argument("--ides", default="auto", help="IDEs to sync: auto, all, none, or comma-separated list")
    parser.add_argument("--minimal", action="store_true", help="Record minimal onboarding profile in .sdd-vibe.json")
    parser.add_argument("--wizard", action="store_true", help="Run interactive 3-question onboarding wizard")
    parser.add_argument("--force", action="store_true", help="Overwrite existing AGENTS.md and starter docs/")
    parser.add_argument("--dry-run", action="store_true", help="Preview actions without modifying files")
    args = parser.parse_args(argv)

    if args.wizard:
        args.mode, args.ides, wiz_minimal = run_wizard()
        if wiz_minimal:
            args.minimal = True

    host_root = sync_ide.resolve_host_root(args.target)
    result = activate(host_root, mode=args.mode, ides=args.ides, force=args.force, dry_run=args.dry_run)
    print(f"Activated ca-skills-guide in {host_root}")
    print(f"  Mode:     {result['mode']} ({result['commands_count']} commands, {result['skills_count']} skills)")
    print(f"  IDEs:     {result['ide_sync']}")
    if args.minimal:
        print("  Profile:  minimal (Core loop: /plan-ca-agent -> /run-ca-agent -> /tdd-ca-agent -> /verify-ca-agent -> /release-check-ca-agent)")
    print(f"  Next:     python {SKILL_DIR / 'scripts' / 'doctor.py'} --target \"{host_root}\"")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
