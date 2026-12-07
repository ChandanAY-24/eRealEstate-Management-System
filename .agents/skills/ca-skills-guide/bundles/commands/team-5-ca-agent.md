---
description: "Activate Team 5 (Testing: Unit, Integration, API & E2E) in agentic-team-ecosystem."
argument-hint: "[test suite or AC-FEAT###-##]"
---

# /team-5-ca-agent

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: 14-Team Agentic Ecosystem 3D Topology (3d-agentic-ecosystem.svg) -->

**Purpose:** Direct 1:1 invocation of **Team 5: Testing (Unit, Integration, API & E2E)** under Group 3 (`Step 6a`).

## Paired Workflow Commands & Best Git Reference
- **Paired Commands:** `/testing-ca-agent`, `/tdd-ca-agent`
- **Playbook:** `.agents/skills/agentic-team-ecosystem/references/03-testing-security-review-qa-ops-teams.md`
- **Best Git Reference (Rank #1 Stars Holder):** [`microsoft/playwright`](https://github.com/microsoft/playwright) (`Tier 1`)

## Procedure
1. **MUST** read `AGENTS.md`, `.agents/skills/agentic-team-ecosystem/SKILL.md`, and the Team 5 section of `03-testing-security-review-qa-ops-teams.md`.
2. **MUST** activate **only Team 5** and run `python scripts/resolve_skills.py --team team-5`.
3. **MUST** execute unit, integration, contract, and E2E suites (plus `adlc-evals` / `ml-evaluation` on `ADLC`/`HYBRID` tracks) and record real results in `logs/test.log`.
4. **MUST** surface [`microsoft/playwright`](https://github.com/microsoft/playwright) as the Rank #1 GitHub reference for E2E/API testing.

## JIT Prompt Suggestion & Reference

- **SHOULD** invoke `.agents/skills/prompt-builder/SKILL.md` (and consult `docs/prompts.md`) when the developer's input is short/ambiguous or long/unstructured:
  - **Scope-Matched:** Pre-fill active `FEAT-###` / `AGENT-###`, `TASK-###`, stack (`docs/tech-stacks.md`), and phase/stage (`docs/phases.md`).
  - **Justified Options (Non-Blocking):** Offer **Option A (Recommended Quick-Fire)**, **Option B (Detailed ChatGPT / Claude XML)** with a 1-line step justification, and **Option C (Your Own Prompt)** so the developer can always run or edit their own prompt.

## Stop conditions
**MUST** stop if any blocking test suite fails or test results are unverified.
