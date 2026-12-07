---
description: "Create a task linked to an approved spec version with clear file ownership, tests and Definition of Done."
argument-hint: "[FEAT-### version and task summary]"
---

# /task-ca-agent

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: Feature Spec Lifecycle & Change Control (flow-feature-lifecycle.svg) -->

**Purpose:** Create a task linked to an approved spec version with clear file ownership, tests and Definition of Done.

## When to run

**MUST** invoke only for a task whose intent and permissions match this command.

## Inputs

- **MUST** capture task ID, goal, guideline baseline, applicable approved spec/version, acceptance IDs, `Owner`, `Branch`, `Depends on`, and `Allowed files`.
- **MUST** enforce non-overlapping `Allowed files` across parallel `READY` tasks (and serialize shared migrations/configs via `Depends on`).
- **MUST** identify required tools and human approval for destructive, external or production effects.

## Procedure

1. **MUST** read `AGENTS.md` and the relevant `docs/` source of truth.
2. **MUST** inspect existing artifacts and identify missing approvals or conflicts.
3. **MUST** perform only the approved operation: Create a task linked to an approved spec version with clear file ownership, tests and Definition of Done.
   - **Skill Trigger:** Invoke `task-planner` (`.agents/skills/task-planner/SKILL.md`) and `spec-validator` (`.agents/skills/spec-validator/SKILL.md`).
   - **JIT Task-Tracker Sync & Gate:** Run `python scripts/task_tracker.py sync` (or `task_tracker.py add` with Flat / Modular 2.1 / Modular 2.2 metadata) and `python scripts/task_tracker.py check-gate --next-step <Stage>` to keep `task-tracker/Task-Tracking.xlsx` current for developer manual verification.
4. **MUST** run applicable objective checks; never invent execution results.
5. **MUST** report changed files, actual results, deviations and next authorized action.

## Ecosystem Team Mapping (Optional JIT)
- **Step & Team:** `Step 4` → **Team 1** (`/team-1-ca-agent`) | **Playbook:** `.agents/skills/agentic-team-ecosystem/references/06-kanban-gsheet-and-token-ops.md`
- **Best Git Reference (Rank #1):** [`paperclipai/paperclip`](https://github.com/paperclipai/paperclip) (`Tier 2`)

## JIT Prompt Suggestion & Reference

- **SHOULD** invoke `.agents/skills/prompt-builder/SKILL.md` (and consult `docs/prompts.md`) when the developer's input is short/ambiguous or long/unstructured:
  - **Scope-Matched:** Pre-fill active `FEAT-###` / `AGENT-###`, `TASK-###`, stack (`docs/tech-stacks.md`), and phase/stage (`docs/phases.md`).
  - **Justified Options (Non-Blocking):** Offer **Option A (Recommended Quick-Fire)**, **Option B (Detailed ChatGPT / Claude XML)** with a 1-line step justification, and **Option C (Your Own Prompt)** so the developer can always run or edit their own prompt.

## Stop conditions

**MUST** stop on an unauthorized feature, baseline conflict, credential exposure, failed blocking gate, or missing approval.
