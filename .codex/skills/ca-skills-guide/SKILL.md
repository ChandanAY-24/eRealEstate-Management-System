---
name: ca-skills-guide
description: "Portable, all-in-one unified skill for Agentic-SDD-Vibe (Vibe, SDLC, ADLC). Auto-detects project scope, enforces Spec-Driven / TDD / ADLC guardrails, and bootstraps *-ca-agent workflows in any repository with zero dependencies."
---

# Skill: `ca-skills-guide` (Unified Tri-Framework Skill Suite)

**Purpose:** Provide one self-contained, portable skill folder that brings the complete **Agentic-SDD-Vibe** tri-framework system (**Vibe**, **SDLC**, **ADLC**) to **any** repository—greenfield or brownfield, any language or stack—with **zero external dependencies** and **zero errors**.

---

## 1. Activation & Scope Routing

When this skill is triggered (via `/activate-ca-agent`, `/plan-ca-agent`, or any request to set up/follow Vibe, SDLC, or ADLC):

1. **Check Active Scope:**
   - Read `.sdd-vibe.json` in the repo root if present (`mode`: `"vibe" | "sdlc" | "adlc"`).
   - If `.sdd-vibe.json` is absent, inspect `AGENTS.md` and `docs/spec.md`, or consult [references/tri-framework-matrix.md](references/tri-framework-matrix.md) to recommend the best mode and run `scripts/activate.py`.
2. **Load Only the Active Scope Reference (Context-Lean):**
   - **Vibe (`vibe`):** Read [references/vibe-scope.md](references/vibe-scope.md) — Stage A Frontend-First Sensory Demo (`:3000`), `PROTOTYPE` → `DRAFT`, `9` optional `*-ca-agent` commands. *(Not for production.)*
   - **SDLC (`sdlc`):** Read [references/sdlc-scope.md](references/sdlc-scope.md) — 1-in-2 Single Workflow, `APPROVED` spec lock, `AC-*` → `TEST-*` Red-Green-Refactor TDD, SAST & release gate, `17` mandatory `*-ca-agent` commands.
   - **ADLC (`adlc`):** Read [references/adlc-scope.md](references/adlc-scope.md) — 4-Phase ADLC, 14-Team Ecosystem, Golden/Trajectory/Red-Team Evals, FDE overlay, AI Security, `32` mandatory `*-ca-agent` commands.
3. **Cross-Reference as Needed:**
   - Commands & Skills: [references/commands-and-skills-catalog.md](references/commands-and-skills-catalog.md)
   - Stack-Specific Setup (Web, API, CLI, Mobile, ML/AI, Monorepo): [references/universal-project-setup.md](references/universal-project-setup.md)
   - Human Run & Activation Guide: [README.md](README.md)

---

## 2. Four Foundational Directives (Always Enforced)

1. **Never Code Speculatively:** Always read the prompt, analyze impact, check `docs/` (`docs/plan.md`, `docs/spec.md`, `docs/features/`), and align on architecture before writing implementation code.
2. **Pre-Prompting Domain Knowledge & System Design Synthesis:** Establish domain vocabulary, business rules, and HLD/LLD boundaries before scaffolding code.
3. **Dedicated `logs/` Hygiene:** Write runtime, test, server, and error logs only inside `logs/` (`logs/dev.log`, `logs/test.log`, `logs/server.log`, `logs/error.log`), redact PII/secrets, and keep `logs/*.log` in `.gitignore`.
4. **Staged Web/App Development:** Never build all features at once. Progress through **Stage A** (Frontend-First Sensory Demo) → **Stage B** (Backend & Persistence) → **Stage C** (Auth, Security & Permissions) → **Stage D** (Testing, Release & Maintenance).

---

## 3. Portable Tooling Commands (Zero Dependencies)

Run from the host repository root (adjust `<skill-dir>` if placed at `.agents/skills/ca-skills-guide` or `./ca-skills-guide`):

- **Activate / Upgrade Mode (deploys full `9`/`17`/`32` commands, `16`/`23`/`27` skills, templates & `hooks.json`):**
  `python <skill-dir>/scripts/activate.py --mode auto` (or `vibe` / `sdlc` / `adlc`)
- **Sync IDE Commands & Skills:** `python <skill-dir>/scripts/sync_ide.py --ides all`
- **Verify Zero-Error Health:** `python <skill-dir>/scripts/doctor.py`
- **JIT Model/Effort Router (Quality-First Token Optimization):** `python <skill-dir>/scripts/route_model.py --command <cmd> --job <job> [--files ...] [--diff-lines N]`
- **Reasoning Adequacy Gate:** `python <skill-dir>/scripts/check_reasoning.py --job <job> --effort-used <effort> [--artifact <path>] --strict`
- **Local `task-tracker/Task-Tracking.xlsx` (Post-Planning / Pre-Design Developer Verification Gate):**
  `python <skill-dir>/scripts/task_tracker.py --root . init` *(created after planning/research, before Design; gitignored; supports Flat, Modular 2.1 & 2.2)*
  `python <skill-dir>/scripts/task_tracker.py --root . verify --task TASK-001 --verdict APPROVED --by "<name>"`
  `python <skill-dir>/scripts/task_tracker.py --root . check-gate --next-step Design --strict`
- **Bundled Assets:** Full deduplicated commands, skills, templates, and hooks live in [bundles/bundle-manifest.json](bundles/bundle-manifest.json).

---

## 4. Response Closing Rule

Whenever finishing a step or giving recommendations, close with **Best Next Move (Recommended)** (exact command or action + why) and/or **Developer's Choice** options so the developer stays in full control.
