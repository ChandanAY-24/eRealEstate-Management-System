---
name: prompt-builder
description: "Just-In-Time (JIT) Prompt Suggestion & Distiller engine matching active project scope using ChatGPT, Claude XML, and Prompt Builder patterns with step justifications and non-blocking Developer Choice."
---

# Skill: prompt-builder

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: ADLC Prompt Workflow (Stage A -> Stage B) (workflow-prompt-pipeline.svg) -->

**Purpose:** Help every developer—whether they write short/vague prompts or long/unstructured paragraphs—get **scope-matched, pattern-backed prompt suggestions** just in time during development and whenever invoking any `/*-ca-agent` command, while always honoring **Developer Choice** to use or edit their own prompt.

## Trigger

- **SHOULD** activate automatically when:
  1. The developer invokes any `/*-ca-agent` slash command without full task/spec context.
  2. The developer writes a **short/ambiguous prompt** (e.g., `"add login"`, `"fix bug"`, `"improve agent"`) missing spec IDs, target files, or acceptance/eval criteria.
  3. The developer pastes a **long/unstructured prompt** mixing multiple features/agents or contradicting `docs/spec.md` / `docs/product.md` Non-Goals.
  4. Transitioning between phases/teams where the developer needs the exact next prompt.

## Inputs & Strict Project-Scope Alignment

Before generating any JIT prompt suggestion, **MUST** read the active project scope:
- `docs/product.md` (vision, target domain, explicit **Non-Goals**)
- `docs/tech-stacks.md` (approved languages, frameworks, models, libraries)
- `docs/phases.md` (active phase, track `SDLC|ADLC|HYBRID`, and Stage A–D position)
- `docs/spec.md` & `docs/task.md` (active `AGENT-###` / `FEAT-###` and `TASK-###`)
- `DEVELOPER-INTENT-BRIEF.md` (if present) and `logs/error.log` (when debugging)

**Scope-Match Rules:**
1. **Pre-Fill Real Context:** Replace generic placeholders with actual active `AGENT-###` / `FEAT-###`, `TASK-###`, stack, and allowed file paths from the project.
2. **Track & Stage Gating:** Never suggest `SDLC`-only UI prompts for headless `ADLC` pipelines, never force `ADLC`/FDE overhead onto pure `SDLC` tasks, and never jump ahead to Stage B/C backend/auth during Stage A Frontend-First demo.
3. **Non-Goal & Stack Guard:** Never suggest features listed in Non-Goals or libraries/models outside `docs/tech-stacks.md`. If the developer's prompt drifts out of scope, flag it and offer **(a) a Scoped-In Prompt** or **(b) a `/change-request-ca-agent` Prompt**.

## Workflow

### 1. Short/Vague Prompt -> JIT Prompt Expansion
Expand terse prompts into **Option A (Quick-Fire)** and **Option B (Detailed)** pre-filled with active project scope.

### 2. Long/Rambling Prompt -> Distiller & Scope Splitter
1. Distill the long prompt into clean **ChatGPT (Delimited)** or **Claude (XML-tagged)** structure.
2. Flag any conflicts with `docs/spec.md` or `docs/product.md` Non-Goals.
3. If multiple features or agents are bundled, offer to split them into sequential specs (1 spec at a time).

### 3. Specialized Presets (When Applicable)
- **Planning & Spec Handoff (`/plan-ca-agent`, `/spec-check-ca-agent`):** Highlight the **Developer's Per-Feature/Agent Format Choice** before scaffolding (`Flat`, `Modular 2.1`, or `Modular 2.2` with globally unique `NNN-` prefix) and include the **Post-Planning `docs/*.md` Handoff** (`docs/INDEX.md`, `docs/spec.md`, `docs/task.md`, `docs/memory.md`, `check_docs.py`, `manifest.py`).
- **UI / Stage A:** Reference `docs/design.md` & `docs/design-patterns.md` (4-Layer Design Stack).
- **Debugging / Errors:** Reference `logs/error.log`, `docs/error-tracker.md`, and `debugging-analyst`.
- **ADLC / Agent Evals:** Reference `AGENT-###` and `EVAL-AGENT###-##` (Golden, Trajectory, Rubric, Red-Team).

### 4. JIT Prompt Suggestion Card (Output Format)
Present one concise, non-blocking card:
```markdown
### 💡 JIT Prompt Suggestion ([Command / Phase] — [Track: SDLC|ADLC|HYBRID])
- **Prompt Health & Token Tip:** [e.g., Missing eval/acceptance criteria & target files | Tip: Reference docs/agents/001-agent.md instead of pasting code]
- **Why This Step Matters (Reference):** [1-line justification citing docs/prompts.md, docs/phases.md, or AGENTS.md]
- **Option A (Recommended — Quick-Fire):**
  > `<concise prompt pre-filled with active AGENT-###/FEAT-###/TASK-###, stack, and allowed files>`
- **Option B (Detailed — ChatGPT Delimited / Claude XML Pattern):**
  > `<structured prompt with Role/Context/Task/Constraints/Criteria/Output Format + Secret-Safety>`
- **Option C (Your Choice):** Reply with `"use my own prompt"` to run yours as-is, or reply `"Option A"` / `"Option B"` (or edit any line).
```

### 5. Optional Prompt Versioning
When a chosen prompt produces strong, reusable results for an `AGENT-###` or `FEAT-###`, offer to record its version and outcome in `docs/prompts.md` (§6 Iteration).

## Restrictions

- **MUST NOT** block or force a developer who chooses Option C (their own prompt), unless a `CRITICAL` security, secret-leak, or unapproved production change-control stop condition applies.
- **MUST NOT** invent `AGENT-###`, `FEAT-###`, `TASK-###`, or file paths not verified in `docs/`.
- **MUST NOT** include secrets, credentials, or PII in any suggested prompt (`docs/prompts.md` §10).
