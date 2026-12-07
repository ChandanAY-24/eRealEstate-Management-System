#!/usr/bin/env python3
"""Sync ca-skills-guide and full mode-matched commands & skills across IDEs.

Zero external dependencies (Python 3.9+ standard library only).

Usage:
    python sync_ide.py --ides all --mode sdlc
    python sync_ide.py --ides antigravity,claude --target /path/to/repo
    python sync_ide.py --dry-run
"""
from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path

SKILL_DIR = Path(__file__).resolve().parent.parent
BUNDLES_DIR = SKILL_DIR / "bundles"
MANIFEST_PATH = BUNDLES_DIR / "bundle-manifest.json"
ALL_IDES = ("antigravity", "claude", "cursor", "windsurf", "codex", "copilot")

VIBE_COMMANDS = [
    "activate-ca-agent",
    "dashboard-ca-agent",
    "errorlogs-ca-agent",
    "implement-ca-agent",
    "plan-ca-agent",
    "review-ca-agent",
    "run-ca-agent",
    "security-audit-ca-agent",
    "verify-ca-agent",
]
SDLC_COMMANDS = VIBE_COMMANDS + [
    "change-request-ca-agent",
    "gitlogs-ca-agent",
    "handoff-ca-agent",
    "release-check-ca-agent",
    "spec-check-ca-agent",
    "task-ca-agent",
    "tdd-ca-agent",
    "testing-ca-agent",
]
ADLC_COMMANDS = SDLC_COMMANDS + ["team-ecosystem-ca-agent"] + [f"team-{i}-ca-agent" for i in range(1, 15)]

FALLBACK_MODES: dict[str, dict[str, list[str]]] = {
    "vibe": {"commands": VIBE_COMMANDS, "skills": []},
    "sdlc": {"commands": SDLC_COMMANDS, "skills": []},
    "adlc": {"commands": ADLC_COMMANDS, "skills": []},
}


def load_bundle_manifest() -> dict[str, dict[str, list[str]]]:
    if MANIFEST_PATH.is_file():
        data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        modes = data.get("modes")
        if isinstance(modes, dict) and all(m in modes for m in ("vibe", "sdlc", "adlc")):
            return modes
    return FALLBACK_MODES


def resolve_host_root(target: str | None = None) -> Path:
    """Resolve the host repository root cleanly regardless of where ca-skills-guide is placed."""
    if target:
        return Path(target).resolve()
    parent = SKILL_DIR.parent
    if parent.name == "skills" and parent.parent.name in {".agents", ".claude", ".codex"}:
        return parent.parent.parent.resolve()
    if (parent / ".git").exists() or parent == Path.cwd().resolve():
        return parent.resolve()
    return Path.cwd().resolve()


def read_active_mode(host_root: Path, requested_mode: str | None = None) -> str:
    if requested_mode and requested_mode in ("vibe", "sdlc", "adlc"):
        return requested_mode
    state_file = host_root / ".sdd-vibe.json"
    if state_file.is_file():
        try:
            data = json.loads(state_file.read_text(encoding="utf-8"))
            if data.get("mode") in ("vibe", "sdlc", "adlc"):
                return str(data["mode"])
        except (OSError, json.JSONDecodeError):
            pass
    return "sdlc"


def resolve_ides(host_root: Path, ides_arg: str) -> list[str]:
    arg = ides_arg.strip().lower()
    if arg == "none":
        return []
    if arg == "all":
        return list(ALL_IDES)
    if arg == "auto":
        detected = ["antigravity"]
        markers = {
            "claude": ".claude",
            "cursor": ".cursor",
            "windsurf": ".windsurf",
            "codex": ".codex",
            "copilot": ".github",
        }
        for ide, folder in markers.items():
            if (host_root / folder).exists():
                detected.append(ide)
        return detected
    chosen = [item.strip() for item in arg.split(",") if item.strip()]
    invalid = [item for item in chosen if item not in ALL_IDES]
    if invalid:
        raise ValueError(f"Unsupported IDE(s): {', '.join(invalid)}. Valid: {', '.join(ALL_IDES)}, auto, all, none")
    return chosen


def write_text(path: Path, content: str, dry_run: bool) -> None:
    if dry_run:
        print(f"[dry-run] write {path}")
        return
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content.replace("\r\n", "\n"), encoding="utf-8", newline="\n")


def copy_dir(src: Path, dst: Path, dry_run: bool) -> None:
    if src.resolve() == dst.resolve():
        return
    if dry_run:
        print(f"[dry-run] copy  {src} -> {dst}")
        return
    if dst.exists():
        shutil.rmtree(dst)
    shutil.copytree(
        src,
        dst,
        ignore=shutil.ignore_patterns("__pycache__", "*.pyc", ".pytest_cache"),
    )


def command_content(cmd: str, mode: str) -> str:
    bundled = BUNDLES_DIR / "commands" / f"{cmd}.md"
    if bundled.is_file():
        return bundled.read_text(encoding="utf-8")
    return (
        "---\n"
        f"description: \"{cmd} ({mode.upper()} mode via ca-skills-guide)\"\n"
        "---\n\n"
        f"# /{cmd}\n\n"
        "Follow `ca-skills-guide/SKILL.md`.\n"
    )


def sync(host_root: Path, mode: str, ides_arg: str = "auto", dry_run: bool = False) -> dict[str, dict[str, int]]:
    """Sync ca-skills-guide plus all mode-matched commands and skills to selected IDEs."""
    manifest = load_bundle_manifest()
    if mode not in manifest:
        raise ValueError(f"Invalid mode '{mode}'. Choose from: vibe, sdlc, adlc")
    ides = resolve_ides(host_root, ides_arg)
    commands = manifest[mode]["commands"]
    skills = manifest[mode]["skills"]
    summary: dict[str, dict[str, int]] = {}

    for ide in ides:
        cmd_count = 0
        skill_count = 0
        if ide == "antigravity":
            copy_dir(SKILL_DIR, host_root / ".agents" / "skills" / "ca-skills-guide", dry_run)
            skill_count += 1
            for s in skills:
                src = BUNDLES_DIR / "skills" / s
                if src.is_dir():
                    copy_dir(src, host_root / ".agents" / "skills" / s, dry_run)
                    skill_count += 1
            for cmd in commands:
                text = command_content(cmd, mode)
                write_text(host_root / ".agents" / "commands" / f"{cmd}.md", text, dry_run)
                write_text(host_root / ".agents" / "workflows" / f"{cmd}.md", text, dry_run)
                cmd_count += 1
        elif ide == "claude":
            copy_dir(SKILL_DIR, host_root / ".claude" / "skills" / "ca-skills-guide", dry_run)
            skill_count += 1
            for s in skills:
                src = BUNDLES_DIR / "skills" / s
                if src.is_dir():
                    copy_dir(src, host_root / ".claude" / "skills" / s, dry_run)
                    skill_count += 1
            for cmd in commands:
                write_text(host_root / ".claude" / "commands" / f"{cmd}.md", command_content(cmd, mode), dry_run)
                cmd_count += 1
        elif ide == "cursor":
            for cmd in commands:
                write_text(host_root / ".cursor" / "commands" / f"{cmd}.md", command_content(cmd, mode), dry_run)
                cmd_count += 1
        elif ide == "windsurf":
            for cmd in commands:
                write_text(host_root / ".windsurf" / "workflows" / f"{cmd}.md", command_content(cmd, mode), dry_run)
                cmd_count += 1
        elif ide == "codex":
            copy_dir(SKILL_DIR, host_root / ".codex" / "skills" / "ca-skills-guide", dry_run)
            skill_count += 1
            for s in skills:
                src = BUNDLES_DIR / "skills" / s
                if src.is_dir():
                    copy_dir(src, host_root / ".codex" / "skills" / s, dry_run)
                    skill_count += 1
        elif ide == "copilot":
            for cmd in commands:
                write_text(host_root / ".github" / "prompts" / f"{cmd}.prompt.md", command_content(cmd, mode), dry_run)
                cmd_count += 1
        summary[ide] = {"commands": cmd_count, "skills": skill_count}
    return summary


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Sync ca-skills-guide commands & skills to IDEs.")
    parser.add_argument("--target", help="Target repository root (auto-detected if omitted)")
    parser.add_argument("--mode", choices=["vibe", "sdlc", "adlc"], help="Framework mode (defaults to .sdd-vibe.json or sdlc)")
    parser.add_argument("--ides", default="auto", help="Comma-separated IDEs, 'auto', 'all', or 'none'")
    parser.add_argument("--dry-run", action="store_true", help="Preview changes without writing files")
    args = parser.parse_args(argv)

    host_root = resolve_host_root(args.target)
    mode = read_active_mode(host_root, args.mode)
    counts = sync(host_root, mode=mode, ides_arg=args.ides, dry_run=args.dry_run)
    print(f"Synced ca-skills-guide ({mode.upper()} mode) to {host_root}: {counts}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
