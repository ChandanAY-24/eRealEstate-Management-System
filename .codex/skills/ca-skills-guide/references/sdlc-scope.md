# Full SDLC Scope (`sdlc-framework` Pattern)

> **Status:** ✅ **Production-ready.** Ideal for Junior, Intermediate, Senior, and Advanced developers building web apps, SaaS, APIs, databases, CLIs, and mobile apps.

---

## 1. The 1-in-2 Single Workflow (4 Phases)

| Phase | Focus | Key Artifacts & Commands | Exit Gate |
| :--- | :--- | :--- | :--- |
| **Phase 1: Architecture & Vibe** | Domain vocabulary, HLD/LLD, design tokens | `docs/plan.md`, `AGENTS.md`, `/plan-ca-agent` | Human architecture sign-off |
| **Phase 2: Frontend Sensory Demo** | Rapid UI shell, mock state, live preview | `docs/features/` (`PROTOTYPE` → `DRAFT`), `/run-ca-agent` | Visual & interactive demo approved |
| **Phase 3: Spec Lock & TDD** | Contract-first backend, DB, auth, Red-Green-Refactor | `docs/spec.md`, `/spec-check-ca-agent`, `/tdd-ca-agent`, `/implement-ca-agent`, `/testing-ca-agent` | 100% green tests (`AC-*` → `TEST-*`) |
| **Phase 4: Quality Audit & Ship** | Pre-commit review, SAST, release gate | `/review-ca-agent`, `/verify-ca-agent`, `/security-audit-ca-agent`, `/release-check-ca-agent` | Zero-defect production release |

---

## 2. Mandatory Guardrails in `SDLC` Mode

1. **No Implementation Without `APPROVED` Spec (Stage B+):**
   - Every backend/API/DB/auth feature in `docs/features/FEAT-###.md` must move from `PROTOTYPE`/`DRAFT` → `IN REVIEW` → `APPROVED` before production code is written.
2. **Given/When/Then & `AC-*` → `TEST-*` Traceability:**
   - Each acceptance criterion (`AC-001`, `AC-002`, ...) maps 1-to-1 to an automated test (`TEST-001`, `TEST-002`, ...).
3. **Red-Green-Refactor (`/tdd-ca-agent`):**
   - Write failing tests first → implement minimal code to pass → refactor cleanly without breaking tests.
4. **Formal Change Control (`/change-request-ca-agent`):**
   - Never silently alter an `APPROVED` spec; run `/change-request-ca-agent` to assess impact and update `docs/spec.md` first.
5. **17 Mandatory Commands:**
   - All `9` Vibe commands **plus** `/tdd-ca-agent`, `/testing-ca-agent`, `/spec-check-ca-agent`, `/task-ca-agent`, `/release-check-ca-agent`, `/change-request-ca-agent`, `/handoff-ca-agent`, `/gitlogs-ca-agent`.

See [commands-and-skills-catalog.md](commands-and-skills-catalog.md) for the full command table.
