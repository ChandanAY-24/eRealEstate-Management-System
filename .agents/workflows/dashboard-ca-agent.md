---
description: "Start the live ADLC Project Dashboard (backend :4100 + frontend :4300 for charts, telemetry, and workspace sync). Also triggered by /dashboard, dashboard, /project-dashboard, or project dashboard."
argument-hint: "[charts | analytics | open]"
---

# /dashboard-ca-agent

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: In-IDE Project-Manager-Dashboard Architecture (flow-mission-control-dashboard.svg) -->

**Purpose:** Launch the live ADLC **Project Dashboard** (backend API on `:4100` + frontend UI & charts on `:4300`) in one step and report observed runtime URLs.

## Triggers (Chat & Terminal)

- **Chat Slash Commands:** `/dashboard-ca-agent`, `/dashboard`, `/project-dashboard`
- **Chat Natural Triggers:** `dashboard`, `project dashboard` (optionally with `charts` or `analytics`)
- **Terminal Triggers (from `adlc-framework/`):**
  - `npm run dashboard` (or `npm run project-dashboard`)
  - `npm run dashboard:charts` (opens `/analytics` charts view)
  - `node scripts/run_dashboard.js [--charts] [--open] [--install]`

## Procedure

1. **MUST** verify `project-dashboard/backend` and `project-dashboard/frontend` exist in the workspace.
2. **MUST** install dependencies if `node_modules` is missing (`npm install` in `project-dashboard/backend` and `project-dashboard/frontend`, or pass `--install`).
3. **MUST** launch the dashboard via `node scripts/run_dashboard.js` (or `npm run dashboard` / `npm run dashboard:charts` when `charts` or `analytics` is requested).
   - On Windows or sandboxed agents where the user needs to open the browser locally, start the server process outside the sandbox so `localhost:4300` and `localhost:4100` are reachable from the user's browser.
4. **MUST** verify the backend health endpoint (`http://localhost:4100/api/v1/health`) and frontend (`http://localhost:4300`) are responding before reporting URLs.
5. **MUST** report only observed URLs:
   - Dashboard Home: `http://localhost:4300/home`
   - Charts & Token Telemetry: `http://localhost:4300/analytics`
   - Backend API Health: `http://localhost:4100/api/v1/health`

## Ecosystem Team Mapping (Optional JIT)
- **Step & Teams:** `Steps 0–9 Telemetry` → **Team 1** (`/team-1-ca-agent`) + **Team 12** (`/team-12-ca-agent`) | **Playbook:** `.agents/skills/agentic-team-ecosystem/references/06-kanban-gsheet-and-token-ops.md`
- **Best Git Reference (Rank #1):** [`recharts/recharts`](https://github.com/recharts/recharts) (`Tier 2`)

## JIT Prompt Suggestion & Reference

- **SHOULD** invoke `.agents/skills/prompt-builder/SKILL.md` (and consult `docs/prompts.md`) when the developer's input is short/ambiguous or long/unstructured:
  - **Scope-Matched:** Pre-fill active `FEAT-###` / `AGENT-###`, `TASK-###`, stack (`docs/tech-stacks.md`), and phase/stage (`docs/phases.md`).
  - **Justified Options (Non-Blocking):** Offer **Option A (Recommended Quick-Fire)**, **Option B (Detailed ChatGPT / Claude XML)** with a 1-line step justification, and **Option C (Your Own Prompt)** so the developer can always run or edit their own prompt.

## Stop conditions

**MUST** stop and report the exact error if `node_modules` is missing (without `--install`), ports `3000`/`4000` are already bound by an incompatible process, or startup fails.
