# Tri-Framework Matrix (`Vibe` · `SDLC` · `ADLC`)

This reference helps developers and AI agents choose the right framework scope for any repository and upgrade cleanly as the project matures.

---

## 1. Side-by-Side Comparison

| Dimension | `vibe` (`vibe-code-framework`) | `sdlc` (`sdlc-framework`) | `adlc` (`adlc-framework`) |
| :--- | :--- | :--- | :--- |
| **Target Profile** | Non-coders, founders, rapid UI explorers | Junior, Intermediate, Senior & Advanced devs | Senior/Advanced devs, AI/ML/Multi-team orgs |
| **Workflow Model** | Vibe-Coding Only (Stage A Sensory Demo) | **1-in-2 Single Workflow** (Vibe UI + Spec Lock + TDD) | **4-Phase ADLC** + 14-Team Ecosystem + Evals + FDE |
| **Custom Commands** | `9` optional `*-ca-agent` | `17` mandatory `*-ca-agent` | `32` mandatory (`17` canonical + `15` team) |
| **Core Skills** | `16` skills | `23` skills | `27` skills |
| **Spec Locking** | `PROTOTYPE` → `DRAFT` (no lock required) | `PROTOTYPE` → `DRAFT` → `IN REVIEW` → `APPROVED` | `APPROVED` `FEAT-###` + `AGENT-###` + Eval Contracts |
| **Testing & Security** | Basic review & secret scan | Red-Green-Refactor TDD (`AC-*` → `TEST-*`) + SAST | TDD + Golden/Trajectory/Red-Team Evals + AI Security |
| **Dashboard Ports** | `:4400` / `:4002` | `:4200` / `:4000` | `:4300` / `:4100` |
| **Production Ready?** | ⚠️ **No** (prototypes & demos only) | ✅ **Yes** (web apps, SaaS, APIs, DBs, auth) | 🏆 **Best** (AI agents, RAG, MCP, ML/CV, enterprise) |

---

## 2. Four Foundational Directives (Universal)

1. **Never Code Speculatively:** Always inspect `AGENTS.md`, `docs/plan.md`, and `docs/spec.md`, clarify critical ambiguities, and plan before writing code.
2. **Pre-Prompting Domain Knowledge & System Design Synthesis:** Establish domain vocabulary, business rules, and HLD/LLD boundaries before scaffolding features.
3. **Dedicated `logs/` Hygiene:** Store all runtime, test, server, and error logs in `logs/*.log` (never in repo root), redact PII/secrets, and keep `logs/*.log` in `.gitignore`.
4. **Staged Web/App Development (Stage A → Stage D):**
   - **Stage A:** Frontend-First Sensory Demo (UI, layout, mock/client state, live demo verification)
   - **Stage B:** Backend Integration & Persistence (APIs, DB models, migrations, business logic)
   - **Stage C:** Authentication, Security & Permissions (Auth guards, RBAC/ABAC, RLS, CSRF/rate limits)
   - **Stage D:** Testing, Production Readiness & Maintenance (Unit/Integration/E2E, CI/CD, observability)

---

## 3. Decision Guide: Which Mode Should I Choose?

- Choose **`vibe`** if you are exploring an idea, building a clickable UI demo, or learning without production traffic/DB/auth.
- Choose **`sdlc`** if you are building a real web app, SaaS, REST/GraphQL API, CLI, or mobile app with users, persistence, and tests.
- Choose **`adlc`** if you are building AI agents, RAG pipelines, MCP servers, ML/CV models, or want the optional 14-team multi-agent orchestration.

---

## 4. Seamless Upgrade Path (`Vibe → SDLC → ADLC`)

You never have to start over when a prototype grows into a production system:
1. Start in `vibe` for fast Stage A UI discovery.
2. Run `python <skill-dir>/scripts/activate.py --mode sdlc --ides all` to lock `docs/spec.md`, add `AC-*` → `TEST-*` TDD, and unlock all `17` SDLC commands.
3. Run `python <skill-dir>/scripts/activate.py --mode adlc --ides all` when adding AI agents, eval harnesses, or the 14-team ecosystem (`32` commands).
