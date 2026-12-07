#!/usr/bin/env python3
"""Objective Model Reasoning Adequacy & Quality Gate for SDD-Vibe / SDLC / ADLC.

Verifies that the model's reasoning effort, context/quantization floors, and
produced evidence match the risk and complexity of the job. Logs verdicts to
logs/reasoning-audit.jsonl. Standard library only.

Usage:
    python scripts/check_reasoning.py --job architecture-plan --effort-used high --artifact docs/plan.md
    python scripts/check_reasoning.py --job security-audit --effort-used low --strict
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

SCRIPT_DIR = Path(__file__).resolve().parent
ROOT = SCRIPT_DIR.parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from route_model import EFFORT_LEVELS, resolve_route  # type: ignore[import-not-found]

BLOCKED_QUANTS = ("q2", "q3", "iq2", "iq3")
MIN_THINKING_TOKENS = {
    "low": 0,
    "medium": 512,
    "high": 2048,
    "deep-think": 4096,
}


def _effort_idx(effort: str) -> int:
    return EFFORT_LEVELS.index(effort) if effort in EFFORT_LEVELS else 1


def _check_artifact_evidence(job: str, artifact_path: Path | None, root: Path) -> list[str]:
    issues: list[str] = []
    if artifact_path and artifact_path.is_file():
        text = artifact_path.read_text(encoding="utf-8", errors="replace")
        if job in ("architecture-plan", "domain-research"):
            has_options = len(re.findall(r"(?im)(option\s*[a-c1-3]|alternative|trade-?off|pros?\s*/\s*cons?)", text)) >= 2
            has_tags = ("[VERIFIED:" in text) or ("[ASSUMPTION" in text)
            if not has_options:
                issues.append("Missing >= 2 evaluated options/trade-offs (Tree-of-Thought) in artifact.")
            if not has_tags:
                issues.append("Missing [VERIFIED: ...] or [ASSUMPTION] grounding tags in artifact.")
        elif job in ("tdd-red-green", "bounded-api", "multi-file-refactor"):
            if not re.search(r"(AC-[A-Z0-9-]+|TEST-[A-Z0-9-]+|TASK-\d+)", text):
                issues.append("Missing AC-*/TEST-*/TASK-### traceability IDs in artifact.")
        elif job in ("security-audit", "code-review"):
            if not re.search(r"(?i)(owasp|sast|secret|auth|rbac|rls|validation|pass|fail)", text):
                issues.append("Missing security/SAST/validation checklist evidence in artifact.")
        elif job == "error-rca":
            if not re.search(r"(?i)(root\s*cause|reproduc|stack|fix|verif)", text):
                issues.append("Missing root-cause / reproduction / verification evidence in artifact.")
    elif artifact_path is not None:
        issues.append(f"Specified artifact does not exist: {artifact_path}")

    if job in ("tdd-red-green", "test-execution"):
        test_log = root / "logs" / "test.log"
        if not test_log.is_file() or test_log.stat().st_size == 0:
            issues.append("Missing or empty logs/test.log execution evidence.")

    return issues


def evaluate_reasoning(
    *,
    job: str | None = None,
    command: str | None = None,
    effort_used: str = "medium",
    model_used: str | None = None,
    thinking_tokens: int | None = None,
    context_k: int = 128,
    quantization: str | None = None,
    adlc_multi_agent: bool = False,
    artifact: str | None = None,
    files: list[str] | None = None,
    diff_lines: int = 0,
    retry_count: int = 0,
    task_id: str | None = None,
    root: Path = ROOT,
) -> dict[str, Any]:
    """Evaluate reasoning adequacy and return structured verdict."""
    route = resolve_route(
        command=command,
        job=job,
        files=files,
        diff_lines=diff_lines,
        retry_count=retry_count,
        task_id=task_id,
    )
    required_effort = route["effort"]
    hard_floor = route["hard_floor_effort"]
    used = effort_used.strip().lower()

    blockers: list[str] = []
    warnings: list[str] = []

    if _effort_idx(used) < _effort_idx(hard_floor):
        blockers.append(
            f"Effort '{used}' is below hard quality floor '{hard_floor}' for job '{route['job']}'."
        )
    elif _effort_idx(used) < _effort_idx(required_effort):
        warnings.append(
            f"Effort '{used}' is below recommended '{required_effort}' for escalated job '{route['job']}'."
        )

    min_ctx = 128 if adlc_multi_agent else 32
    if context_k < min_ctx:
        blockers.append(f"Context window {context_k}K is below minimum {min_ctx}K floor.")

    if quantization:
        q_low = quantization.strip().lower()
        if any(q_low.startswith(bad) for bad in BLOCKED_QUANTS):
            blockers.append(f"Quantization '{quantization}' is below >= Q4_K_M/FP8 quality floor.")

    if thinking_tokens is not None:
        min_tok = MIN_THINKING_TOKENS.get(hard_floor, 0)
        if thinking_tokens < min_tok:
            warnings.append(
                f"Thinking tokens ({thinking_tokens}) below expected minimum ({min_tok}) for '{hard_floor}'."
            )

    artifact_path = Path(artifact) if artifact else None
    if artifact_path and not artifact_path.is_absolute():
        artifact_path = root / artifact_path
    evidence_issues = _check_artifact_evidence(route["job"], artifact_path, root)
    warnings.extend(evidence_issues)

    if blockers:
        verdict = "BLOCK_ESCALATE"
    elif warnings:
        verdict = "WARN_UNDER_REASONED"
    else:
        verdict = "PASS"

    escalation_cmd = None
    if verdict != "PASS":
        escalation_cmd = (
            f"python scripts/route_model.py --job {route['job']} "
            f"--budget-mode max-quality --retry-count {max(1, retry_count)}"
        )

    return {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "task_id": task_id,
        "job": route["job"],
        "verdict": verdict,
        "effort_used": used,
        "required_effort": required_effort,
        "hard_floor_effort": hard_floor,
        "recommended_model": f"{route['provider']}:{route['recommended_model']}",
        "model_used": model_used,
        "blockers": blockers,
        "warnings": warnings,
        "escalation_command": escalation_cmd,
    }


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Check model reasoning adequacy against job requirements.")
    parser.add_argument("--command", default=None, help="Slash command (e.g. /tdd-ca-agent)")
    parser.add_argument("--job", default=None, help="Job type (e.g. architecture-plan, security-audit)")
    parser.add_argument("--effort-used", default="medium", choices=list(EFFORT_LEVELS))
    parser.add_argument("--model-used", default=None, help="Model ID used")
    parser.add_argument("--thinking-tokens", type=int, default=None, help="Reported thinking tokens")
    parser.add_argument("--context-k", type=int, default=128, help="Active context window in K tokens")
    parser.add_argument("--quantization", default=None, help="Quantization (e.g. Q4_K_M, FP8, Q2_K)")
    parser.add_argument("--adlc-multi-agent", action="store_true", help="Enforce 128K ADLC multi-agent floor")
    parser.add_argument("--artifact", default=None, help="Artifact path to inspect for reasoning evidence")
    parser.add_argument("--files", nargs="*", default=[], help="Target files touched")
    parser.add_argument("--diff-lines", type=int, default=0, help="Diff lines changed")
    parser.add_argument("--retry-count", type=int, default=0, help="Prior failed attempts")
    parser.add_argument("--task-id", default=None, help="Optional TASK-### ID")
    parser.add_argument("--strict", action="store_true", help="Exit 1 on BLOCK_ESCALATE")
    parser.add_argument("--no-log", action="store_true", help="Skip writing logs/reasoning-audit.jsonl")
    parser.add_argument("--json", action="store_true", help="Output JSON")
    args = parser.parse_args(argv)

    result = evaluate_reasoning(
        job=args.job,
        command=args.command,
        effort_used=args.effort_used,
        model_used=args.model_used,
        thinking_tokens=args.thinking_tokens,
        context_k=args.context_k,
        quantization=args.quantization,
        adlc_multi_agent=args.adlc_multi_agent,
        artifact=args.artifact,
        files=args.files,
        diff_lines=args.diff_lines,
        retry_count=args.retry_count,
        task_id=args.task_id,
    )

    if not args.no_log:
        logs_dir = ROOT / "logs"
        logs_dir.mkdir(parents=True, exist_ok=True)
        audit_file = logs_dir / "reasoning-audit.jsonl"
        with audit_file.open("a", encoding="utf-8", newline="\n") as fh:
            fh.write(json.dumps(result) + "\n")

    if args.json:
        print(json.dumps(result, indent=2))
    else:
        print(
            f"[REASONING-CHECK] job={result['job']} verdict={result['verdict']} "
            f"used={result['effort_used']} required={result['required_effort']} "
            f"floor={result['hard_floor_effort']}"
        )
        for b in result["blockers"]:
            print(f"  BLOCKER: {b}")
        for w in result["warnings"]:
            print(f"  WARNING: {w}")
        if result["escalation_command"]:
            print(f"  ESCALATE: {result['escalation_command']}")

    if args.strict and result["verdict"] == "BLOCK_ESCALATE":
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
