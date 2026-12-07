---
name: deepmind-agent-capabilities
description: "Brain-agnostic DeepMind-grade agent capabilities across Gemini, Claude, GPT/o-series, Grok, Nova, Cohere, and open-weight LLMs/VLMs/MLLMs/VVLMs: thinking budgets, multimodal routing, domain/business research, Tree-of-Thought, Actor-Critic, and Antigravity/ADK orchestration."
---

# Skill: deepmind-agent-capabilities

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: Cross-IDE Portability Engine 3D Sync Hub (3d-cross-ide-portability.svg) -->

**Purpose:** Equip agents across **all closed-weight and open-weight model families** with DeepMind-grade reasoning, multimodal inspection, domain-research grounding, business/KPI alignment, cognitive verification, and multi-agent orchestration.

## Trigger

- **MUST** invoke during `/plan-ca-agent`, `/tdd-ca-agent`, `/verify-ca-agent`, `/team-ecosystem-ca-agent`, or when authoring/updating `docs/agents/AGENT-*.md` or `docs/domains/*.md`.

## Inputs

- **MUST** read `docs/agent-capabilities.md` (and `docs/model-compatibility.md` in `ADLC`), `docs/memory.md`, and the active `docs/features/FEAT-###.md` or `docs/agents/AGENT-###.md`.

## Workflow

1. **Keyword & Intent Extraction (Step 0):**
   - Extract domain entities, regulatory constraints, business KPIs, and `skill-triggers.json` matches from the developer prompt before planning.
2. **Thinking-Budget & Modality Routing (JIT Any Brain):**
   - Run `python scripts/route_model.py --command <cmd> --job <job> [--files ...] [--diff-lines N]` to optimize tokens on mechanical jobs (`low` / `lean`) while enforcing hard quality floors on `architecture-plan`, `tdd-red-green`, `code-review`, `security-audit`, `adlc-redteam-eval`, and `release-gate`.
   - Map to the active provider: Gemini (`thinking_budget` / Deep Think), Claude (Extended Thinking), OpenAI (`reasoning_effort`), DeepSeek-R1/QwQ/Phi-4-reasoning (`<think>`), Qwen3 (`/think`), or Nemotron.
   - Route visual/diagram/audio/video tasks to `VLM`/`MLLM`/`VVLM` when available; fall back to Playwright/DOM accessibility trees on text-only `LLM`s.
3. **Domain-Research Grounding & Business Alignment:**
   - Persist verified domain/regulatory/competitive findings to `docs/domains/<domain>.md` tagged `[VERIFIED: <source>]` or `[ASSUMPTION — NEEDS CONFIRMATION]`.
   - Align outputs with `docs/prd.md`, `docs/product.md`, unit economics (token/cost budgets), and `docs/risk-register.md`.
4. **Cognitive Execution (Tree-of-Thought + Actor-Critic + Memory):**
   - Branch `>= 2` hypotheses during planning, score against constraints, and prune before editing.
   - Run an explicit Actor-Critic verification pass (`python scripts/check_reasoning.py --job <job> --effort-used <effort> --adlc-multi-agent --strict`) using real command/test/eval output before claiming completion.
   - Emit a compact Memory Delta to `docs/memory.md` (`Related-Agent Memory Lanes`).
5. **Orchestration & Telemetry:**
   - Delegate bounded work via `invoke_subagent` / `define_subagent`, `run_workflow`, Google ADK (`LlmAgent`/`SequentialAgent`/`ParallelAgent`/`LoopAgent`), or `swarm` (only when explicitly requested).
   - Log usage via `python scripts/log_telemetry.py --provider <name> --thinking-tokens <n>`.

## Restrictions

- **MUST NOT** fabricate citations, file paths, or test results.
- **MUST NOT** run `Q2`/`Q3` quantized open-weight models or `< 32K` context windows for autonomous SDD-TDD or `AGENT-###` edits.
