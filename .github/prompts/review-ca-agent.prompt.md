---
description: "Review for scope fidelity, architecture, tests, privacy, security, accessibility and maintainability."
argument-hint: "[file(s) or git diff range]"
---

# /review-ca-agent

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: ADLC 1-in-2 Single Workflow 3D Stack (3d-sdd-vibe-pipeline.svg) -->

**Purpose:** Review for scope fidelity, architecture, tests, privacy, security, accessibility and maintainability.

## When to run

**MUST** invoke only for a task whose intent and permissions match this command.

## Inputs

- **MUST** capture task ID, goal, guideline baseline, applicable approved spec/version, acceptance IDs and allowed files.
- **MUST** identify required tools and human approval for destructive, external or production effects.

## Procedure

1. **MUST** read `AGENTS.md` and the relevant `docs/` source of truth.
2. **MUST** inspect existing artifacts and identify missing approvals or conflicts.
3. **MUST** perform only the approved operation: Review for scope fidelity, architecture, tests, privacy, security, accessibility and maintainability.
   - **Skill Trigger:** Invoke `code-reviewer` (`.agents/skills/code-reviewer/SKILL.md`), and conditionally trigger `architecture-review` (`.agents/skills/architecture-review/SKILL.md`), `api-contract-review` (`.agents/skills/api-contract-review/SKILL.md`), and `database-migration-review` (`.agents/skills/database-migration-review/SKILL.md`) matching changed files.
   - **MNC Audit Gate:** Report the **8-Point Overengineering Audit** (`X/8 passed`) per `docs/minimum-necessary-complexity.md` (or via optional `mnc-guardrail`).
4. **MUST** run applicable objective checks; never invent execution results.
5. **MUST** report changed files, actual results, deviations and next authorized action.

## Ecosystem Team Mapping (Optional JIT)
- **Step & Team:** `Step 6c` → **Team 7** (`/team-7-ca-agent`) | **Playbook:** `.agents/skills/agentic-team-ecosystem/references/03-testing-security-review-qa-ops-teams.md`
- **Best Git Reference (Rank #1):** [`alibaba/open-code-review`](https://github.com/alibaba/open-code-review) (`Tier 2`)

## JIT Prompt Suggestion & Reference

- **SHOULD** invoke `.agents/skills/prompt-builder/SKILL.md` (and consult `docs/prompts.md`) when the developer's input is short/ambiguous or long/unstructured:
  - **Scope-Matched:** Pre-fill active `FEAT-###` / `AGENT-###`, `TASK-###`, stack (`docs/tech-stacks.md`), and phase/stage (`docs/phases.md`).
  - **Justified Options (Non-Blocking):** Offer **Option A (Recommended Quick-Fire)**, **Option B (Detailed ChatGPT / Claude XML)** with a 1-line step justification, and **Option C (Your Own Prompt)** so the developer can always run or edit their own prompt.

## Stop conditions

**MUST** stop on an unauthorized feature, baseline conflict, credential exposure, failed blocking gate, or missing approval.
