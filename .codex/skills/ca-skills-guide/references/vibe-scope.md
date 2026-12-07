# Vibe Scope (`vibe-code-framework` Pattern)

> **Status:** ⚠️ **Not for production.** Ideal for non-coders, rapid UI/UX discovery, hackathons, and interactive demos.

---

## 1. Core Workflow (Stage A — Frontend-First Sensory Demo)

1. **Intent & Vibe Alignment (`/plan-ca-agent`):**
   - Clarify the app's visual feel, target users, core screens, and interactive flows.
   - Capture a lightweight plan in `docs/plan.md`.
2. **Build Sensory UI Shell (`/implement-ca-agent`):**
   - Focus on layout, typography, responsive design, and realistic mock/client-side state.
   - Keep feature docs in `PROTOTYPE` or `DRAFT` status—no formal backend spec lock required.
3. **Live Demo Verification (`/run-ca-agent`):**
   - Start the local dev server (typically `:3000`) and verify the UI works end-to-end on screen.
   - Capture runtime/console logs inside `logs/dev.log` and `logs/error.log`.
4. **Lightweight Sanity Check (`/review-ca-agent`, `/verify-ca-agent`, `/security-audit-ca-agent`):**
   - Ensure no hardcoded secrets, clean diff, and working UI interactions.

---

## 2. Optional Vibe Commands (`9`)

In `vibe` mode, `*-ca-agent` commands are **optional** helpers:
- `/activate-ca-agent` — Bootstrap & IDE sync
- `/plan-ca-agent` — UI & architecture planning
- `/run-ca-agent` — Start local demo & verify URL
- `/implement-ca-agent` — Build UI/mock-state features
- `/review-ca-agent` — Diff & code sanity check
- `/verify-ca-agent` — Verify demo acceptance criteria
- `/security-audit-ca-agent` — Secret & dependency scan
- `/dashboard-ca-agent` — Project dashboard (`:4400` / `:4002`)
- `/errorlogs-ca-agent` — Inspect `logs/error.log`

---

## 3. Graduation Trigger to `SDLC`

Upgrade to `sdlc` (`activate.py --mode sdlc`) as soon as you need:
- Real database persistence or backend APIs (Stage B)
- User authentication, payments, or role permissions (Stage C)
- Automated regression tests and CI/CD release gates (Stage D)
