#!/usr/bin/env python3
"""Zero-error health and conformance checker for ca-skills-guide and host repositories.

Usage:
    python doctor.py                  # check skill integrity + host repo setup
    python doctor.py --self-only      # check only ca-skills-guide/ internal integrity
    python doctor.py --target /repo   # check a specific host repository
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPT_DIR.parent

if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

import sync_ide  # type: ignore[import-not-found]  # noqa: E402

TEXT_EXT = {".md", ".py", ".json", ".tmpl", ".yml", ".yaml", ".txt"}
CONTROL_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")
SECRET_RE = re.compile(r"(AKIA[0-9A-Z]{16}|sk-[a-zA-Z0-9]{48}|ghp_[a-zA-Z0-9]{36})")
LINK_RE = re.compile(r"\[[^\]]+\]\(([^)#\s]+)(?:#[^)]*)?\)")


def strip_code(text: str) -> str:
    out, fence = [], False
    for line in text.splitlines():
        if re.match(r"^\s*(```|~~~)", line):
            fence = not fence
            out.append("")
            continue
        out.append("" if fence else re.sub(r"`[^`]*`", "", line))
    return "\n".join(out)


def check_skill_integrity() -> tuple[list[str], list[str], list[str]]:
    passes, warns, fails = [], [], []

    skill_md = SKILL_DIR / "SKILL.md"
    if not skill_md.is_file():
        fails.append("Missing SKILL.md in ca-skills-guide/")
        return passes, warns, fails

    content = skill_md.read_text(encoding="utf-8")
    fm = re.match(r"^---\s*\n(.*?)\n---", content, re.S)
    if not fm:
        fails.append("SKILL.md missing YAML frontmatter (--- ... ---)")
    else:
        fm_text = fm.group(1)
        if not re.search(r"^name:\s*ca-skills-guide\s*$", fm_text, re.M):
            fails.append("SKILL.md frontmatter must declare 'name: ca-skills-guide'")
        if not re.search(r"^description:\s*\S+", fm_text, re.M):
            fails.append("SKILL.md frontmatter must declare a non-empty 'description'")
        if not fails:
            passes.append("SKILL.md frontmatter valid (ca-skills-guide)")

    broken_links: list[str] = []
    for md_file in sorted(SKILL_DIR.rglob("*.md")):
        cleaned = strip_code(md_file.read_text(encoding="utf-8"))
        for match in LINK_RE.finditer(cleaned):
            target = match.group(1)
            if target.startswith(("http://", "https://", "mailto:", "file://")):
                continue
            resolved = (md_file.parent / target).resolve()
            try:
                resolved.relative_to(SKILL_DIR.resolve())
            except ValueError:
                broken_links.append(f"{md_file.relative_to(SKILL_DIR).as_posix()} -> {target} (escapes skill dir)")
                continue
            if not resolved.exists():
                broken_links.append(f"{md_file.relative_to(SKILL_DIR).as_posix()} -> {target} (missing)")

    if broken_links:
        for b in broken_links:
            fails.append(f"Broken internal link: {b}")
    else:
        passes.append("Internal markdown links resolved (0 broken)")

    bad_files: list[str] = []
    secret_hits: list[str] = []
    for p in sorted(SKILL_DIR.rglob("*")):
        if not p.is_file() or "__pycache__" in p.parts or p.suffix.lower() not in TEXT_EXT:
            continue
        text = p.read_text(encoding="utf-8")
        if CONTROL_RE.search(text):
            bad_files.append(p.relative_to(SKILL_DIR).as_posix())
        if SECRET_RE.search(text):
            secret_hits.append(p.relative_to(SKILL_DIR).as_posix())

    if bad_files:
        fails.append(f"Control characters found in: {', '.join(bad_files)}")
    if secret_hits:
        fails.append(f"Potential secret pattern found in: {', '.join(secret_hits)}")
    if not bad_files and not secret_hits:
        passes.append("No control characters or secret patterns in skill files")

    manifest_path = SKILL_DIR / "bundles" / "bundle-manifest.json"
    if not manifest_path.is_file():
        fails.append("Missing bundles/bundle-manifest.json")
    else:
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            modes = manifest.get("modes", {})
            missing_assets: list[str] = []
            for mode in ("vibe", "sdlc", "adlc"):
                mcfg = modes.get(mode, {})
                for cmd in mcfg.get("commands", []):
                    if not (SKILL_DIR / "bundles" / "commands" / f"{cmd}.md").is_file():
                        missing_assets.append(f"{mode}:commands/{cmd}.md")
                for skill in mcfg.get("skills", []):
                    sfile = SKILL_DIR / "bundles" / "skills" / skill / "SKILL.md"
                    if not sfile.is_file():
                        missing_assets.append(f"{mode}:skills/{skill}/SKILL.md")
                    else:
                        stext = sfile.read_text(encoding="utf-8")
                        if not re.match(r"^---\s*\n.*?\n---", stext, re.S):
                            missing_assets.append(f"{mode}:skills/{skill}/SKILL.md (missing frontmatter)")
            if missing_assets:
                for ma in missing_assets:
                    fails.append(f"Bundle integrity error: {ma}")
            else:
                adlc_cmds = len(modes.get("adlc", {}).get("commands", []))
                adlc_skills = len(modes.get("adlc", {}).get("skills", []))
                passes.append(f"Bundle manifest & all {adlc_cmds} commands / {adlc_skills} skills verified")
        except (OSError, json.JSONDecodeError) as exc:
            fails.append(f"Invalid bundles/bundle-manifest.json: {exc}")

    return passes, warns, fails


def check_host_repo(host_root: Path) -> tuple[list[str], list[str], list[str]]:
    passes, warns, fails = [], [], []

    state_file = host_root / ".sdd-vibe.json"
    if not state_file.is_file():
        warns.append(f".sdd-vibe.json not found in {host_root} (run scripts/activate.py to activate)")
    else:
        try:
            data = json.loads(state_file.read_text(encoding="utf-8"))
            mode = data.get("mode")
            if mode not in ("vibe", "sdlc", "adlc"):
                fails.append(f".sdd-vibe.json has invalid mode '{mode}'")
            else:
                passes.append(f".sdd-vibe.json valid (mode: {mode})")
        except (OSError, json.JSONDecodeError) as exc:
            fails.append(f".sdd-vibe.json unreadable: {exc}")

    if (host_root / "AGENTS.md").is_file():
        passes.append("AGENTS.md present")
    else:
        warns.append("AGENTS.md not found in host root")

    logs_dir = host_root / "logs"
    gitignore = host_root / ".gitignore"
    has_gitkeep = (logs_dir / ".gitkeep").is_file()
    has_ignore = gitignore.is_file() and "logs/*.log" in gitignore.read_text(encoding="utf-8", errors="ignore")
    if logs_dir.is_dir() and has_gitkeep and has_ignore:
        passes.append("logs/ directory & .gitignore hygiene OK")
    else:
        warns.append("logs/ hygiene incomplete (expected logs/.gitkeep and 'logs/*.log' in .gitignore)")

    if logs_dir.is_dir():
        for log_file in logs_dir.glob("*.log"):
            text = log_file.read_text(encoding="utf-8", errors="ignore")
            if SECRET_RE.search(text):
                fails.append(f"Potential secret leaked in {log_file.relative_to(host_root).as_posix()}")

    return passes, warns, fails


def run_doctor(target: str | None = None, self_only: bool = False, strict: bool = False) -> int:
    passes, warns, fails = check_skill_integrity()
    if not self_only:
        host_root = sync_ide.resolve_host_root(target)
        hp, hw, hf = check_host_repo(host_root)
        passes.extend(hp)
        warns.extend(hw)
        fails.extend(hf)

    for msg in passes:
        print(f"[PASS] {msg}")
    for msg in warns:
        print(f"[WARN] {msg}")
    for msg in fails:
        print(f"[FAIL] {msg}")

    print(f"Result: {len(fails)} failures, {len(warns)} warnings.")
    if fails or (strict and warns):
        return 1
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Verify ca-skills-guide and host repository health.")
    parser.add_argument("--target", help="Target host repository root")
    parser.add_argument("--self-only", action="store_true", help="Validate only ca-skills-guide/ internal integrity")
    parser.add_argument("--strict", action="store_true", help="Treat warnings as failures")
    args = parser.parse_args(argv)
    return run_doctor(target=args.target, self_only=args.self_only, strict=args.strict)


if __name__ == "__main__":
    raise SystemExit(main())
