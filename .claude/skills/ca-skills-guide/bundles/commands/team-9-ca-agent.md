---
description: "Activate Team 9 (Deployment Ops, Scaling & Sharding) in agentic-team-ecosystem."
argument-hint: "[environment or release tag]"
---

# /team-9-ca-agent

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: 14-Team Agentic Ecosystem 3D Topology (3d-agentic-ecosystem.svg) -->

**Purpose:** Direct 1:1 invocation of **Team 9: Deployment Ops, Scaling & Sharding** under Group 3 (`Step 8`).

## Paired Workflow Commands & Best Git Reference
- **Paired Commands:** `/release-check-ca-agent`
- **Playbook:** `.agents/skills/agentic-team-ecosystem/references/03-testing-security-review-qa-ops-teams.md` & `08-production-security-geo-checklist.md`
- **Best Git Reference (Rank #1 Stars Holder):** [`aquasecurity/trivy`](https://github.com/aquasecurity/trivy) (`Tier 1`)

## Procedure
1. **MUST** read `AGENTS.md`, `.agents/skills/agentic-team-ecosystem/SKILL.md`, and the Team 9 section of `03-testing-security-review-qa-ops-teams.md`.
2. **MUST** activate **only Team 9** and run `python scripts/resolve_skills.py --team team-9`.
3. **MUST** run `release-validator` and `workflow-deployment-guider` pre-flight, container/IaC, migration, and rollback checks before cutover.
4. **MUST** surface [`aquasecurity/trivy`](https://github.com/aquasecurity/trivy) as the Rank #1 GitHub reference for release-gate vulnerability scanning.

## JIT Prompt Suggestion & Reference

- **SHOULD** invoke `.agents/skills/prompt-builder/SKILL.md` (and consult `docs/prompts.md`) when the developer's input is short/ambiguous or long/unstructured:
  - **Scope-Matched:** Pre-fill active `FEAT-###` / `AGENT-###`, `TASK-###`, stack (`docs/tech-stacks.md`), and phase/stage (`docs/phases.md`).
  - **Justified Options (Non-Blocking):** Offer **Option A (Recommended Quick-Fire)**, **Option B (Detailed ChatGPT / Claude XML)** with a 1-line step justification, and **Option C (Your Own Prompt)** so the developer can always run or edit their own prompt.

## Stop conditions
**MUST** stop on missing release approval, unverified rollback, or failing pre-flight checks.
