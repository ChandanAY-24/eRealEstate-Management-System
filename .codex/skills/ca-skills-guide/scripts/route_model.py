#!/usr/bin/env python3
"""Granular JIT Model, Effort & Modality Auto-Router for SDD-Vibe / SDLC / ADLC.

Optimizes token usage on mechanical/low-risk jobs while enforcing hard quality
floors on architecture, TDD, security, review, RCA, and release gates.
Standard library only (zero external dependencies).

Usage:
    python scripts/route_model.py --command /plan-ca-agent --job architecture-plan
    python scripts/route_model.py --job ui-visual-qa --modality vision --json
    python scripts/route_model.py --job bounded-api --files src/auth/login.ts --diff-lines 210
"""
from __future__ import annotations

import argparse
import json
import os
import sys
from pathlib import Path
from typing import Any

EFFORT_LEVELS = ("low", "medium", "high", "deep-think")
MODEL_CLASSES = ("lean", "standard", "full", "frontier-reasoning")

EFFORT_TO_CLASS = {
    "low": "lean",
    "medium": "standard",
    "high": "full",
    "deep-think": "frontier-reasoning",
}
EFFORT_TO_TELEMETRY_TIER = {
    "low": "lean",
    "medium": "standard",
    "high": "full",
    "deep-think": "full",
}

SENSITIVE_PATH_TOKENS = (
    "auth",
    "security",
    "permission",
    "rbac",
    "abac",
    "rls",
    "migration",
    "schema",
    "firestore.rules",
    ".sql",
    "crypto",
    "token",
    "secret",
    "env",
)

# (default_effort, hard_floor_effort, default_modality, token_opt_eligible, rationale)
JOB_ROUTING_MATRIX: dict[str, dict[str, Any]] = {
    "intake": {
        "effort": "low",
        "floor": "low",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Mechanical intake/status lookup; safe for lean/fast model.",
    },
    "dashboard": {
        "effort": "low",
        "floor": "low",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Read-only dashboard launch/status check.",
    },
    "git-summary": {
        "effort": "low",
        "floor": "low",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Git log formatting and commit traceability check.",
    },
    "spec-check": {
        "effort": "low",
        "floor": "low",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Deterministic spec-ID and AC traceability verification.",
    },
    "docs-sync": {
        "effort": "low",
        "floor": "low",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Mechanical INDEX/manifest/markdown link synchronization.",
    },
    "single-file-format": {
        "effort": "low",
        "floor": "low",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Bounded formatting/lint fix in a single file.",
    },
    "ui-prototype": {
        "effort": "medium",
        "floor": "medium",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Stage A frontend-first sensory prototype implementation.",
    },
    "ui-visual-qa": {
        "effort": "medium",
        "floor": "medium",
        "modality": "vision",
        "token_opt_eligible": False,
        "rationale": "Visual layout/screenshot inspection; requires VLM/MLLM or Playwright DOM fallback.",
    },
    "diagram-review": {
        "effort": "medium",
        "floor": "medium",
        "modality": "vision",
        "token_opt_eligible": False,
        "rationale": "Architecture/UX diagram inspection; requires VLM/MLLM or SVG/DOM fallback.",
    },
    "task-breakdown": {
        "effort": "medium",
        "floor": "medium",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Decomposing approved spec into atomic TASK-### entries.",
    },
    "bounded-api": {
        "effort": "medium",
        "floor": "medium",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Bounded single-module CRUD/endpoint implementation.",
    },
    "test-execution": {
        "effort": "medium",
        "floor": "medium",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Running test suite and summarizing pass/fail diagnostics.",
    },
    "team-coordination": {
        "effort": "medium",
        "floor": "medium",
        "modality": "text",
        "token_opt_eligible": True,
        "rationale": "Multi-team handoff and status orchestration.",
    },
    "architecture-plan": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Tree-of-Thought HLD/LLD planning cannot be downgraded.",
    },
    "domain-research": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Domain rules & compliance grounding require high reasoning.",
    },
    "tdd-red-green": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Red-Green-Refactor TDD requires full spec/test reasoning.",
    },
    "code-review": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Pre-commit diff, regression, and quality review.",
    },
    "change-impact": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Formal change request blast-radius analysis.",
    },
    "error-rca": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Root-cause analysis on runtime/test failures.",
    },
    "multi-file-refactor": {
        "effort": "high",
        "floor": "high",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Cross-module refactoring requires full context.",
    },
    "security-audit": {
        "effort": "deep-think",
        "floor": "deep-think",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: SAST, auth/RBAC, secret & threat audit requires max reasoning.",
    },
    "release-gate": {
        "effort": "deep-think",
        "floor": "deep-think",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Final ship/no-ship verification gate.",
    },
    "adlc-redteam-eval": {
        "effort": "deep-think",
        "floor": "deep-think",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Adversarial & red-team agent evaluation.",
    },
    "concurrency-db-design": {
        "effort": "deep-think",
        "floor": "deep-think",
        "modality": "text",
        "token_opt_eligible": False,
        "rationale": "Hard quality floor: Concurrency, distributed state, and DB migration design.",
    },
}

COMMAND_TO_DEFAULT_JOB: dict[str, str] = {
    "/activate-ca-agent": "intake",
    "/dashboard-ca-agent": "dashboard",
    "/gitlogs-ca-agent": "git-summary",
    "/spec-check-ca-agent": "spec-check",
    "/run-ca-agent": "ui-prototype",
    "/handoff-ca-agent": "docs-sync",
    "/implement-ca-agent": "bounded-api",
    "/task-ca-agent": "task-breakdown",
    "/testing-ca-agent": "test-execution",
    "/team-ecosystem-ca-agent": "team-coordination",
    "/plan-ca-agent": "architecture-plan",
    "/tdd-ca-agent": "tdd-red-green",
    "/review-ca-agent": "code-review",
    "/change-request-ca-agent": "change-impact",
    "/errorlogs-ca-agent": "error-rca",
    "/security-audit-ca-agent": "security-audit",
    "/verify-ca-agent": "release-gate",
    "/release-check-ca-agent": "release-gate",
}

PROVIDER_PROFILES: dict[str, dict[str, Any]] = {
    "gemini": {
        "models": {
            "lean": "gemini-2.5-flash-lite",
            "standard": "gemini-2.5-flash",
            "full": "gemini-2.5-pro",
            "frontier-reasoning": "gemini-2.5-pro",
        },
        "vlm_capable": True,
        "knobs": {
            "low": {"thinking_budget": 1024, "context_caching": "auto"},
            "medium": {"thinking_budget": 8192, "context_caching": "explicit"},
            "high": {"thinking_budget": 24576, "context_caching": "explicit"},
            "deep-think": {"thinking_budget": 32768, "deep_think": True, "context_caching": "explicit"},
        },
    },
    "anthropic": {
        "models": {
            "lean": "claude-haiku-4",
            "standard": "claude-sonnet-4",
            "full": "claude-sonnet-4",
            "frontier-reasoning": "claude-opus-4",
        },
        "vlm_capable": True,
        "knobs": {
            "low": {"extended_thinking": False, "cache_control": "ephemeral"},
            "medium": {"budget_tokens": 4096, "cache_control": "ephemeral"},
            "high": {"budget_tokens": 16384, "cache_control": "ephemeral"},
            "deep-think": {"budget_tokens": 32768, "cache_control": "ephemeral"},
        },
    },
    "openai": {
        "models": {
            "lean": "gpt-4.1-mini",
            "standard": "gpt-4.1",
            "full": "o3",
            "frontier-reasoning": "o3",
        },
        "vlm_capable": True,
        "knobs": {
            "low": {"reasoning_effort": "low", "prompt_caching": "auto"},
            "medium": {"reasoning_effort": "medium", "prompt_caching": "auto"},
            "high": {"reasoning_effort": "high", "prompt_caching": "auto"},
            "deep-think": {"reasoning_effort": "high", "prompt_caching": "auto"},
        },
    },
    "openweight": {
        "models": {
            "lean": "qwen3-14b",
            "standard": "qwen3-32b",
            "full": "deepseek-r1-70b",
            "frontier-reasoning": "deepseek-r1",
        },
        "vlm_capable": False,
        "knobs": {
            "low": {"think_mode": "/no_think", "min_quant": "Q4_K_M", "min_context_k": 32},
            "medium": {"think_mode": "/think", "min_quant": "Q4_K_M", "min_context_k": 64},
            "high": {"think_mode": "<think>", "min_quant": "FP8", "min_context_k": 128},
            "deep-think": {"think_mode": "<think>", "min_quant": "FP8", "min_context_k": 128},
        },
    },
}


def _effort_index(effort: str) -> int:
    return EFFORT_LEVELS.index(effort)


def _step_up(effort: str, steps: int = 1) -> str:
    idx = min(len(EFFORT_LEVELS) - 1, _effort_index(effort) + steps)
    return EFFORT_LEVELS[idx]


def resolve_route(
    *,
    command: str | None = None,
    job: str | None = None,
    files: list[str] | None = None,
    diff_lines: int = 0,
    complexity: str = "auto",
    modality: str = "auto",
    provider: str = "auto",
    budget_mode: str = "balanced",
    retry_count: int = 0,
    task_id: str | None = None,
) -> dict[str, Any]:
    """Deterministically resolve the JIT model, effort, modality, and escalation state."""
    cmd_norm = command.strip().split()[0].lower() if command and command.strip() else ""
    if cmd_norm and not cmd_norm.startswith("/"):
        cmd_norm = f"/{cmd_norm}"

    resolved_job = (job or "").strip().lower()
    if not resolved_job:
        resolved_job = COMMAND_TO_DEFAULT_JOB.get(cmd_norm, "bounded-api")

    spec = JOB_ROUTING_MATRIX.get(
        resolved_job,
        {
            "effort": "medium",
            "floor": "medium",
            "modality": "text",
            "token_opt_eligible": True,
            "rationale": "Default bounded task routing.",
        },
    )

    effort = spec["effort"]
    floor = spec["floor"]
    escalation_reasons: list[str] = []

    file_list = [f.strip().replace("\\", "/") for f in (files or []) if f.strip()]
    if len(file_list) > 3:
        effort = _step_up(effort, 1)
        escalation_reasons.append(f"multi-file scope ({len(file_list)} files > 3)")

    if diff_lines > 150:
        effort = _step_up(effort, 1)
        escalation_reasons.append(f"large diff ({diff_lines} lines > 150)")

    if complexity in ("multi-file", "cross-cutting"):
        step = 2 if complexity == "cross-cutting" else 1
        effort = _step_up(effort, step)
        escalation_reasons.append(f"complexity={complexity}")

    sensitive_hits = [
        f for f in file_list if any(tok in f.lower() for tok in SENSITIVE_PATH_TOKENS)
    ]
    if sensitive_hits:
        if _effort_index(effort) < _effort_index("high"):
            effort = "high"
        escalation_reasons.append(f"sensitive path(s): {', '.join(sensitive_hits[:3])}")

    if retry_count >= 1:
        effort = _step_up(effort, 1)
        escalation_reasons.append(f"retry_count={retry_count} (previous attempt failed)")

    # Token optimization only applies to eligible low-risk jobs and NEVER breaches hard floor
    quality_floor_enforced = False
    if budget_mode == "lean":
        if spec["token_opt_eligible"] and not escalation_reasons:
            if _effort_index(effort) > _effort_index("low"):
                effort = "low"
        else:
            quality_floor_enforced = True
    elif budget_mode == "max-quality":
        if _effort_index(effort) < _effort_index("high"):
            effort = "high"

    if _effort_index(effort) < _effort_index(floor):
        effort = floor
        quality_floor_enforced = True

    model_class = EFFORT_TO_CLASS[effort]
    telemetry_tier = EFFORT_TO_TELEMETRY_TIER[effort]

    resolved_modality = spec["modality"] if modality == "auto" else modality
    prov_key = os.environ.get("SDD_PROVIDER", "gemini").strip().lower() if provider == "auto" else provider.strip().lower()
    if prov_key not in PROVIDER_PROFILES:
        prov_key = "gemini"
    profile = PROVIDER_PROFILES[prov_key]

    modality_fallback = None
    if resolved_modality in ("vision", "audio", "video") and not profile["vlm_capable"]:
        modality_fallback = "playwright-dom-accessibility-tree"

    recommended_model = profile["models"][model_class]
    provider_knobs = profile["knobs"][effort]

    return {
        "task_id": task_id,
        "command": cmd_norm or None,
        "job": resolved_job,
        "effort": effort,
        "hard_floor_effort": floor,
        "quality_floor_enforced": quality_floor_enforced,
        "token_opt_eligible": bool(spec["token_opt_eligible"]),
        "model_class": model_class,
        "telemetry_tier": telemetry_tier,
        "provider": prov_key,
        "recommended_model": recommended_model,
        "modality": resolved_modality,
        "modality_fallback": modality_fallback,
        "provider_knobs": provider_knobs,
        "escalated": bool(escalation_reasons),
        "escalation_reasons": escalation_reasons,
        "rationale": spec["rationale"],
    }


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="JIT Model, Effort & Modality Auto-Router")
    parser.add_argument("--command", default=None, help="Slash command (e.g. /plan-ca-agent)")
    parser.add_argument("--job", default=None, help=f"Job type ({', '.join(sorted(JOB_ROUTING_MATRIX))})")
    parser.add_argument("--files", nargs="*", default=[], help="Target file paths")
    parser.add_argument("--diff-lines", type=int, default=0, help="Estimated diff size in lines")
    parser.add_argument(
        "--complexity",
        default="auto",
        choices=["auto", "trivial", "bounded", "multi-file", "cross-cutting"],
    )
    parser.add_argument(
        "--modality",
        default="auto",
        choices=["auto", "text", "vision", "audio", "video"],
    )
    parser.add_argument("--provider", default="auto", help="Provider (gemini, anthropic, openai, openweight)")
    parser.add_argument("--budget-mode", default="balanced", choices=["lean", "balanced", "max-quality"])
    parser.add_argument("--retry-count", type=int, default=0, help="Number of prior failed attempts")
    parser.add_argument("--task-id", default=None, help="Optional TASK-### ID")
    parser.add_argument("--json", action="store_true", help="Output JSON")
    args = parser.parse_args(argv)

    result = resolve_route(
        command=args.command,
        job=args.job,
        files=args.files,
        diff_lines=args.diff_lines,
        complexity=args.complexity,
        modality=args.modality,
        provider=args.provider,
        budget_mode=args.budget_mode,
        retry_count=args.retry_count,
        task_id=args.task_id,
    )

    if args.json:
        print(json.dumps(result, indent=2))
    else:
        esc = f" | escalated: {', '.join(result['escalation_reasons'])}" if result["escalated"] else ""
        fb = f" | fallback: {result['modality_fallback']}" if result["modality_fallback"] else ""
        print(
            f"[JIT-ROUTE] job={result['job']} effort={result['effort']} "
            f"(floor={result['hard_floor_effort']}) class={result['model_class']} "
            f"model={result['provider']}:{result['recommended_model']} "
            f"modality={result['modality']}{fb}{esc}"
        )
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
