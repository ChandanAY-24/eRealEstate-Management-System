#!/usr/bin/env python3
"""Maintainer script: build or verify deduplicated ca-skills-guide/bundles/ from the 3 frameworks.

Usage:
    python ca-skills-guide/scripts/build_bundle.py          # regenerate bundles/
    python ca-skills-guide/scripts/build_bundle.py --check  # exit 1 if bundles/ is out of date
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import shutil
import sys
from pathlib import Path

SCRIPT_DIR = Path(__file__).resolve().parent
SKILL_DIR = SCRIPT_DIR.parent
REPO_ROOT = SKILL_DIR.parent
BUNDLES_DIR = SKILL_DIR / "bundles"

FRAMEWORKS = {
    "vibe": REPO_ROOT / "vibe-code-framework" / ".agents",
    "sdlc": REPO_ROOT / "sdlc-framework" / ".agents",
    "adlc": REPO_ROOT / "adlc-framework" / ".agents",
}

IMG_EXTERNAL_RE = re.compile(r"!\[([^\]]*)\]\((\.\./[^)]+)\)")
MD_LINK_RE = re.compile(r"(?<!!)\[([^\]]+)\]\(([^)#\s]+)(#[^)]*)?\)")


def sanitize_markdown(text: str, current_rel: Path, existing_bundle_rels: set[str]) -> str:
    """Ensure markdown files inside bundles/ have zero broken external relative links."""
    lines = text.replace("\r\n", "\n").splitlines()
    out: list[str] = []
    fence = False
    for line in lines:
        if re.match(r"^\s*(```|~~~)", line):
            fence = not fence
            out.append(line)
            continue
        if fence:
            out.append(line)
            continue

        line = IMG_EXTERNAL_RE.sub(lambda m: f"<!-- Diagram: {m.group(1)} ({Path(m.group(2)).name}) -->", line)

        def _replace_link(m: re.Match[str]) -> str:
            label, target, anchor = m.group(1), m.group(2), m.group(3) or ""
            if target.startswith(("http://", "https://", "mailto:", "file://")):
                return m.group(0)
            resolved = (current_rel.parent / target).as_posix()
            # Normalize .. segments
            parts: list[str] = []
            for part in resolved.split("/"):
                if part in ("", "."):
                    continue
                if part == "..":
                    if parts:
                        parts.pop()
                    else:
                        return f"{label} (`{target}{anchor}`)"
                else:
                    parts.append(part)
            norm = "/".join(parts)
            if norm in existing_bundle_rels:
                return m.group(0)
            return f"{label} (`{target}{anchor}`)"

        line = MD_LINK_RE.sub(_replace_link, line)
        out.append(line)
    return "\n".join(out) + "\n"


def collect_source_assets() -> tuple[dict[str, Path], dict[str, Path], dict[str, Path], dict[str, Path], dict[str, dict[str, list[str]]]]:
    """Collect deduplicated commands, skills, templates, hooks, and per-mode manifest."""
    commands: dict[str, Path] = {}
    skills: dict[str, Path] = {}
    templates: dict[str, Path] = {}
    hooks: dict[str, Path] = {}
    modes: dict[str, dict[str, list[str]]] = {}

    # Process in order vibe -> sdlc -> adlc so higher-tier canonical files win on shared names
    for mode, agents_dir in FRAMEWORKS.items():
        if not agents_dir.is_dir():
            raise FileNotFoundError(f"Missing framework .agents directory: {agents_dir}")
        mode_cmds: list[str] = []
        for cmd in sorted((agents_dir / "commands").glob("*-ca-agent.md")):
            commands[cmd.name] = cmd
            mode_cmds.append(cmd.stem)

        mode_skills: list[str] = []
        for skill_dir in sorted((agents_dir / "skills").iterdir()):
            if skill_dir.is_dir() and (skill_dir / "SKILL.md").is_file():
                skills[skill_dir.name] = skill_dir
                mode_skills.append(skill_dir.name)

        tmpl_dir = agents_dir / "templates"
        if tmpl_dir.is_dir():
            for tf in sorted(tmpl_dir.rglob("*")):
                if tf.is_file():
                    templates[tf.relative_to(tmpl_dir).as_posix()] = tf

        hooks_dir = agents_dir / "hooks"
        if hooks_dir.is_dir():
            for hf in sorted(hooks_dir.rglob("*")):
                if hf.is_file():
                    hooks[f"hooks/{hf.relative_to(hooks_dir).as_posix()}"] = hf
        hooks_json = agents_dir / "hooks.json"
        if hooks_json.is_file():
            hooks["hooks.json"] = hooks_json

        modes[mode] = {"commands": mode_cmds, "skills": mode_skills}

    return commands, skills, templates, hooks, modes


def build_bundle_files() -> dict[str, bytes]:
    commands, skills, templates, hooks, modes = collect_source_assets()
    raw_files: dict[str, Path] = {}

    for name, src in commands.items():
        raw_files[f"commands/{name}"] = src
    for skill_name, skill_dir in skills.items():
        for p in sorted(skill_dir.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts:
                raw_files[f"skills/{skill_name}/{p.relative_to(skill_dir).as_posix()}"] = p
    for rel_name, src in templates.items():
        raw_files[f"templates/{rel_name}"] = src
    for rel_name, src in hooks.items():
        raw_files[f"hooks/{rel_name}" if not rel_name.startswith("hooks") else rel_name] = src

    existing_rels = set(raw_files.keys())
    rendered: dict[str, bytes] = {}
    for rel_posix, src in sorted(raw_files.items()):
        if src.suffix.lower() == ".md":
            text = src.read_text(encoding="utf-8")
            clean = sanitize_markdown(text, Path(rel_posix), existing_rels)
            rendered[rel_posix] = clean.encode("utf-8")
        else:
            data = src.read_bytes()
            if b"\0" not in data[:8192]:
                data = data.replace(b"\r\n", b"\n")
            rendered[rel_posix] = data

    manifest = {
        "bundle_version": "1.0.0",
        "modes": modes,
        "counts": {m: {"commands": len(v["commands"]), "skills": len(v["skills"])} for m, v in modes.items()},
        "total_unique_files": len(rendered),
    }
    rendered["bundle-manifest.json"] = (json.dumps(manifest, indent=2) + "\n").encode("utf-8")
    return rendered


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Build or verify ca-skills-guide/bundles/.")
    parser.add_argument("--check", action="store_true", help="Verify bundles/ matches source frameworks")
    args = parser.parse_args(argv)

    expected = build_bundle_files()
    if args.check:
        if not BUNDLES_DIR.is_dir():
            print("Missing ca-skills-guide/bundles/. Run: python ca-skills-guide/scripts/build_bundle.py")
            return 1
        actual: dict[str, bytes] = {}
        for p in sorted(BUNDLES_DIR.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts:
                rel = p.relative_to(BUNDLES_DIR).as_posix()
                data = p.read_bytes()
                if b"\0" not in data[:8192]:
                    data = data.replace(b"\r\n", b"\n")
                actual[rel] = data
        if set(actual.keys()) != set(expected.keys()):
            print("bundles/ file list out of date. Run: python ca-skills-guide/scripts/build_bundle.py")
            return 1
        for k in expected:
            if hashlib.sha256(actual[k]).hexdigest() != hashlib.sha256(expected[k]).hexdigest():
                print(f"bundles/ drift detected in {k}. Run: python ca-skills-guide/scripts/build_bundle.py")
                return 1
        print(f"bundles/ OK ({len(expected)} files)")
        return 0

    if BUNDLES_DIR.exists():
        shutil.rmtree(BUNDLES_DIR)
    for rel_posix, data in expected.items():
        dst = BUNDLES_DIR / rel_posix
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(data)
    print(f"Generated ca-skills-guide/bundles/ ({len(expected)} files)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
