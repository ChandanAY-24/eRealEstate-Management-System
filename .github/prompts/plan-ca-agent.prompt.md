---
description: "Analyze scope, requirements, dependencies and risks; propose a bounded plan; obtain approval before production implementation."
argument-hint: "[goal or TASK-###]"
---

# /plan-ca-agent

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: Feature Spec Lifecycle & Change Control (flow-feature-lifecycle.svg) -->

**Purpose:** Analyze scope, requirements, dependencies and risks; propose a bounded plan; obtain approval before production implementation.

## When to run

**MUST** invoke only for a task whose intent and permissions match this command.

## Inputs

- **MUST** capture task ID, goal, guideline baseline, applicable approved spec/version, acceptance IDs and allowed files.
- **MUST** identify required tools and human approval for destructive, external or production effects.

## Procedure

1. **MUST** read `AGENTS.md`, `docs/skills.md`, and the relevant `docs/` source of truth (`docs/domains/`, `docs/product.md`, `docs/system-architecture.md`).
   - **Track & Overlay Classification (Zero-Clash):** Classify the goal as `SDLC` (deterministic app), `ADLC` (probabilistic/agentic system — consult `docs/adlc.md` and `.agents/templates/AGENT-SPEC-TEMPLATE.md`), or `HYBRID` (both). If customer-embedded, activate the optional `FDE` overlay (`docs/forward-deployed-engineering.md` and `.agents/templates/FDE-ENGAGEMENT-TEMPLATE.md`). Never force ADLC/FDE overhead on pure SDLC tasks.
   - **Optional Intent & Pain-Point Mirroring:** When helpful, use `.agents/skills/workflow-deployment-guider/SKILL.md` and `.agents/templates/DEVELOPER-INTENT-BRIEF.md` to mirror the developer's exact vision, core pain points, and ranked architecture/design options before writing specs.
   - **Intentional UI Design Direction (When UI/Frontend Is In Scope):** Consult `docs/design-patterns.md` and present: (a) the **#1 Best Recommended 4-Layer Design Stack** with rationale for the project concept, (b) **1–2 Ranked Alternatives**, and (c) explicit **Designer/Developer Choice** to accept, customize layers, or define a custom direction before locking `docs/design.md` Section 0.
   - **Minimum Necessary Complexity (MNC) Pre-Architecture Gate:** Consult `docs/minimum-necessary-complexity.md` (and optionally `mnc-guardrail`). Enforce the **6-Level Decision Hierarchy** (`Correctness > Simplicity > Maintainability > Performance > Scalability > Extensibility`), apply the **3-Question Rule** (*Necessity*, *Justification*, *Complexity*) before proposing new agents, components, libraries, or layers, and align with the current **Progressive Engineering Stage**.
2. **MUST** execute **Pre-Start Pin-Point Grilling & Domain Research** (via `requirements-analysis`) before proposing any architecture, `docs/prd.md`, or `FEAT-###` spec:
   - **Research & Domain Verification:** Verify industry vocabulary, business rules, regulatory/compliance baselines (e.g., GDPR, HIPAA, PCI-DSS, WCAG, OWASP), and technical constraints. Tag every claim `[VERIFIED: <source>]` or `[ASSUMPTION — NEEDS CONFIRMATION]`.
   - **Adaptive Pin-Point Grilling:** Challenge vague or missing requirements across 6 dimensions: *(1) Problem & Personas, (2) Core Flows & Edge Cases, (3) Scale / Latency / Cost Budget, (4) Data Ownership, Security & Compliance, (5) Failure Modes & Rollback, (6) Explicit Non-Goals*. Use **1-question-at-a-time** for single critical architectural forks, or a **focused batch (3–5 pin-point questions)** for independent baseline dimensions.
   - **Zero-Confusion Skill Disclosure:** Run `python scripts/resolve_skills.py --command /plan-ca-agent --track <SDLC|ADLC|HYBRID>` (add `--fde` if FDE overlay is active) to trigger Mode 1 planning skills (`requirements-analysis`, `workflow-deployment-guider`, `prd-writer`, `architecture-review`, `task-planner`, `spec-validator`, plus `adlc-evals` for `ADLC/HYBRID` and `fde-engagement` for `FDE`). Consult `docs/skills.md` and `07-curated-external-skills-registry.md` if an external skill is needed; suggest **at most 1 Rank #1** external skill with `Skill | Ecosystem | Why Now | Consent Mode` and never load silently.
3. **MUST** inspect existing artifacts and identify missing approvals, conflicts, or `[ASSUMPTION]` items.
4. **MUST** output a **Domain & Ambiguity Scorecard** (`0` unresolved `CRITICAL` blockers required) and propose a bounded plan (optionally including a domain-based time budget from `guides/adlc-Time-Estimation-Guide.md`); obtain explicit developer approval before production implementation or Phase 2/3 transition.
5. **MUST** execute the **Post-Planning `docs/*.md` Handoff** once planning docs are written:
   > **Developer Choice (Per Spec) — Pick Format Before Scaffolding:**
   > - **SDLC Features:** **Flat** (`docs/features/NNN-name.md`), **Modular 2.1** (`docs/features/NNN-name/{feature,acceptance,test-plan}.md`), or **Modular 2.2** (`docs/features/<module>/NNN-name/{feature,acceptance,test-plan}.md`).
   > - **ADLC Agents:** **Flat** (`docs/agents/NNN-name.md`), **Modular 2.1** (`docs/agents/NNN-name/{agent,evals,safety}.md`), or **Modular 2.2** (`docs/agents/<domain>/NNN-name/{agent,evals,safety}.md`).
   - **Enforce `NNN-` Prefix:** Enforce a globally unique `NNN-` numeric prefix on whichever format the developer chooses per feature/agent.
   - **Handoff & Sync:** Register new docs in `docs/INDEX.md`, index specs in `docs/spec.md`, break down tasks in `docs/task.md`, and checkpoint **Global Verified State + Architecture & Domain Lane** in `docs/memory.md`.
   - **Post-Planning / Pre-Design Task-Tracker Gate:** Run `python scripts/task_tracker.py init` (local to developer codebase; gitignored) to generate `task-tracker/Task-Tracking.xlsx` (supporting Flat, Modular 2.1, and Modular 2.2) so the developer can manually verify planning/research tasks (`task_tracker.py verify` / `check-gate --next-step Design --strict`) before Design starts.
   - **JIT Routing & Reasoning Gate:** Run `python scripts/route_model.py --command /plan-ca-agent --job architecture-plan` and `python scripts/check_reasoning.py --job architecture-plan --effort-used high --adlc-multi-agent --artifact docs/plan.md --strict`.
   - **Verify:** Run `python scripts/check_docs.py` and `python scripts/manifest.py generate` / `--check` (`0` errors required).
6. **MUST** run applicable objective checks; never invent execution results.
7. **MUST** report changed files, actual results, deviations, `[ASSUMPTION]` items, and next authorized action.

## Ecosystem Team Mapping (Optional JIT)
- **Step & Teams:** `Steps 1–2` → **Team 2** (`/team-2-ca-agent`), **Team 12** (`/team-12-ca-agent`), **Team 13** (`/team-13-ca-agent`), **Team 14** (`/team-14-ca-agent`) | **Playbook:** `.agents/skills/agentic-team-ecosystem/references/02-discovery-design-dev-teams.md`
- **Best Git Reference (Rank #1):** [`backnotprop/plannotator`](https://github.com/backnotprop/plannotator) (`Tier 2`) & [`upstash/context7`](https://github.com/upstash/context7) (`Tier 1`)

## JIT Prompt Suggestion & Reference

- **SHOULD** invoke `.agents/skills/prompt-builder/SKILL.md` (and consult `docs/prompts.md`) when the developer's input is short/ambiguous or long/unstructured:
  - **Scope-Matched:** Pre-fill active `FEAT-###` / `AGENT-###`, `TASK-###`, stack (`docs/tech-stacks.md`), and phase/stage (`docs/phases.md`).
  - **Justified Options (Non-Blocking):** Offer **Option A (Recommended Quick-Fire)**, **Option B (Detailed ChatGPT / Claude XML)** with a 1-line step justification, and **Option C (Your Own Prompt)** so the developer can always run or edit their own prompt.

## Stop conditions

**MUST** stop on an unresolved `CRITICAL` ambiguity, unverified domain assumption affecting security/data/architecture, unauthorized feature, baseline conflict, credential exposure, failed blocking gate, or missing approval.
