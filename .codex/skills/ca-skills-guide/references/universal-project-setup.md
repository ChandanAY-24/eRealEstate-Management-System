# Universal Project Setup (Any Tech Stack & Repo Type)

`ca-skills-guide` is stack-agnostic and works across greenfield and brownfield repositories. Use this guide to map the 3 modes onto your exact stack.

---

## 1. Stack-by-Stack Mapping

| Project Type | Recommended Mode | Stage A (Sensory / Prototype) | Stage B–D (Spec Lock, TDD & Ship) |
| :--- | :--- | :--- | :--- |
| **Web App / SaaS** *(Next.js, React, Vue, Svelte)* | `sdlc` *(or `vibe` for demo)* | Interactive UI shell + mock state (`/run-ca-agent` on `:3000`) | REST/GraphQL/tRPC APIs, DB migrations, auth/RBAC, Vitest/Playwright |
| **Backend API / Microservice** *(FastAPI, Express, Go, Spring, .NET)* | `sdlc` | OpenAPI / JSON contract + mock responses | `APPROVED` endpoint specs, DB transactions, unit + integration tests, SAST |
| **CLI / Library / SDK** *(Python, Rust, Go, TypeScript)* | `sdlc` | `--help` UX + sample I/O fixtures | Public API contract in `docs/spec.md`, `AC-*` → `TEST-*`, packaging checks |
| **Mobile App** *(Flutter, React Native, Swift, Kotlin)* | `sdlc` | Clickable screens + mock navigation | Offline/API sync, auth, widget/E2E tests |
| **AI Agent / RAG / MCP / ML** *(LangGraph, OpenAI/Gemini SDK, PyTorch)* | `adlc` | Prompt/tool sandbox + trace viewer | `AGENT-###` contracts, Golden/Trajectory/Red-Team evals, AI security, HITL |
| **Monorepo** *(Turborepo, Nx, pnpm workspaces)* | `sdlc` or `adlc` | Root `AGENTS.md` + per-app `docs/features/` | Workspace-scoped test & release gates per package |

---

## 2. Brownfield (Existing Codebase) Adoption

When dropping `ca-skills-guide/` into an existing repository:
1. Run `python .agents/skills/ca-skills-guide/scripts/activate.py --mode auto --dry-run` first to preview changes.
2. Run without `--force` so existing `AGENTS.md`, `README.md`, and `docs/` are **never overwritten**.
3. Adopt `docs/features/FEAT-###.md` incrementally—write specs for **new features and bug fixes** first rather than halting to rewrite legacy code.
4. Ensure all new test/dev/error output goes to `logs/*.log` (gitignored via `logs/.gitkeep`), and keep `task-tracker/` gitignored for local developer `Task-Tracking.xlsx` verification.

---

## 3. Model Compatibility (Brain-Agnostic) & JIT Quality-First Routing

Works with any closed-weight or open-weight model meeting capability floors (`>= 14B` Lean, `>= 32B` Standard, `>= 70B` Full, `>= 32K` context), including Gemini `2.5+`, Claude `3.5+`, OpenAI `GPT-4o / o3-mini / 4.1+`, DeepSeek `V3 / R1+`, Qwen `2.5-Coder-32B / Qwen3+`, Llama `3.3 70B / 4+`, Mistral `Codestral / Large 2+`, and Gemma `3 12B/27B+`.

- **JIT Model & Effort Auto-Switching (`scripts/route_model.py`):** Optimizes token usage on mechanical/low-risk jobs (`intake`, `dashboard`, `git-summary`, `docs-sync`) while enforcing hard quality floors on `architecture-plan`, `tdd-red-green`, `code-review`, `security-audit`, and `release-gate`.
- **Reasoning Verification (`scripts/check_reasoning.py`):** Verifies effort alignment, context/quantization floors, and evidence artifacts before moving forward (`PASS` / `WARN_UNDER_REASONED` / `BLOCK_ESCALATE`).
- **Post-Planning / Pre-Design `task-tracker/Task-Tracking.xlsx` (`scripts/task_tracker.py`):** Created in the universal project root after planning/research completes and before Design begins (supports Flat, Modular 2.1, and Modular 2.2 specs) as a local developer manual verification To-Do gate.

---

## 4. Onboarding Wizard (`--wizard`), Minimal Mode (`--minimal`), Graduation & Stage-D Deploy

- **Interactive 3-Question Setup (`--wizard` & `--minimal`):**
  - In `ca-skills-guide`: run `python .agents/skills/ca-skills-guide/scripts/activate.py --wizard` (or `--minimal` to record the Core 5 onboarding profile).
  - In standalone `sdlc-framework/`: run `python scripts/init_project.py --wizard` or `python scripts/init_project.py --ides all --minimal` to sync only the Core commands (`activate`, `plan`, `run`, `tdd`/`implement`, `verify`, `release-check`).
- **Graduating Tiers (`scripts/graduate_framework.py`):**
  - Upgrade an existing `vibe` or `sdlc` project to a higher production tier without overwriting `docs/features/`, `docs/plan.md`, or `logs/`:
    `python .agents/skills/ca-skills-guide/scripts/graduate_framework.py --target . --to sdlc --ides all`
- **Stage-D Runnable Deployment Templates (`sdlc-framework/.agents/templates/deploy/`):**
  - Starter multi-stage `Dockerfile` (non-root user + `HEALTHCHECK`), `docker-compose.yml`, and zero-dependency `smoke_check.py` (`python smoke_check.py --url http://127.0.0.1:3000/health`).
