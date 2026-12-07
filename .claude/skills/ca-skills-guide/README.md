<div align="center">

# `ca-skills-guide` — Unified Tri-Framework Skill Suite

### One Portable Folder · Three Engineering Modes (`Vibe` · `SDLC` · `ADLC`) · Zero External Dependencies

[![Modes](https://img.shields.io/badge/Modes-Vibe_%7C_SDLC_%7C_ADLC-7c3aed?style=for-the-badge)](references/tri-framework-matrix.md)
[![Bundle](https://img.shields.io/badge/Bundle-87_Unique_Files-0284c7?style=for-the-badge)](bundles/bundle-manifest.json)
[![Python](https://img.shields.io/badge/Python-3.9%2B_Stdlib_Only-16a34a?style=for-the-badge)](scripts/activate.py)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero_External-0d9488?style=for-the-badge)](SKILL.md)
[![Tests](https://img.shields.io/badge/Health_Check-doctor.py_Verified-2563eb?style=for-the-badge)](scripts/doctor.py)

**Drop-in portability for any repository** (Node.js, Python, Go, Rust, Java, Flutter, monorepos, or greenfield folders).  
Activate full **Agentic-SDD-Vibe** governance, `*-ca-agent` slash commands, skills, templates, and IDE hooks in under **60 seconds** with **0 external packages** and **0 errors**.

[🌟 Overview](#-executive-overview) • [🧭 Modes & Auto-Detection](#-tri-framework-modes-vibe--sdlc--adlc--auto) • [⚡ Quick Start](#-quick-start-under-60-seconds) • [🛠️ CLI Reference](#️-cli-tooling-reference) • [💻 IDE Matrix](#-cross-ide-support-matrix) • [📦 Architecture & Bundle](#-package-architecture--bundled-assets) • [🚀 Playbooks](#-end-to-end-workflow-playbooks) • [🔄 Upgrading & Tests](#-upgrading-brownfield-adoption--testing) • [❓ FAQ](#-troubleshooting--faq)

</div>

---

## 🌟 Executive Overview

**`ca-skills-guide/`** packages the entire **Agentic-SDD-Vibe** tri-framework system into a single, self-contained, copy-pasteable directory. Instead of manually wiring framework folders, duplicating slash commands across IDEs, or installing Node/Python packages, you copy one folder into any repository and run `activate.py`.

### Why Use `ca-skills-guide`?
- **Zero External Dependencies:** Powered exclusively by Python `3.9+` standard library (`activate.py`, `sync_ide.py`, `doctor.py`, `build_bundle.py`). No `pip`, `npm`, or global binaries required.
- **Three Progressive Modes in One Package:** Start in `vibe` for rapid UI discovery, lock specifications and TDD in `sdlc`, or scale to multi-agent AI orchestration and evals in `adlc`.
- **Cross-IDE Portability:** Generates and syncs native commands, workflows, prompts, and skills for **Antigravity**, **Claude Code**, **Cursor**, **Windsurf**, **Codex**, and **GitHub Copilot** from one canonical bundle.
- **Brownfield-Safe by Default:** Never overwrites existing `AGENTS.md`, `docs/plan.md`, `docs/spec.md`, or user templates unless `--force` is explicitly passed.
- **Self-Validating:** Includes `doctor.py` (integrity, link resolution, secret/control-character scanning, repo hygiene) and a `unittest` suite (`tests/test_ca_skills_guide.py`).

### The 4 Foundational Directives (Enforced Across All Modes)
1. **Never Code Speculatively:** Always read the prompt, inspect `AGENTS.md` and `docs/` (`docs/plan.md`, `docs/spec.md`, `docs/features/`), clarify critical ambiguities, and align on architecture before writing implementation code.
2. **Pre-Prompting Domain Knowledge & System Design Synthesis:** Establish domain vocabulary, business rules, and HLD/LLD component boundaries before scaffolding features.
3. **Dedicated `logs/` Hygiene:** Store runtime, test, server, and error logs exclusively in `logs/` (`logs/dev.log`, `logs/test.log`, `logs/server.log`, `logs/error.log`), redact PII/secrets, and keep `logs/*.log` ignored in `.gitignore`.
4. **Staged Web/App Development (`Stage A → Stage D`):** Never build all features at once. Progress through **Stage A** (Frontend-First Sensory Demo `:3000`) → **Stage B** (Backend & Persistence) → **Stage C** (Auth, Security & Permissions) → **Stage D** (Testing, Production Readiness & Maintenance).

---

## 🧭 Tri-Framework Modes (`vibe` · `sdlc` · `adlc` · `auto`)

Choose a mode explicitly or pass `--mode auto` to let `activate.py` inspect repository manifests (`package.json`, `pyproject.toml`, `requirements.txt`, `go.mod`, `Cargo.toml`, `pom.xml`, `pubspec.yaml`) and existing `.sdd-vibe.json` state.

| Mode | Target Developer & Project | Workflow Scope & Spec Discipline | Commands (`*-ca-agent`) | Bundled Skills | Dashboard Ports | Production Ready? |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- |
| **`vibe`** | Non-coders, founders, rapid UI/UX demos | **Stage A Sensory Demo** (`:3000`), `PROTOTYPE` → `DRAFT`, no spec lock required | `9` *(optional)* | `16` | `:4400` / `:4002` | ⚠️ **No** *(prototypes & learning only)* |
| **`sdlc`** | Junior–Senior devs, Web/SaaS, APIs, DBs, CLI, Mobile | **1-in-2 Single Workflow**: Architecture → UI Demo → `APPROVED` Spec Lock → Red-Green-Refactor TDD (`AC-*` → `TEST-*`) → SAST & Release Gate | `17` *(mandatory)* | `23` | `:4200` / `:4000` | ✅ **Yes** *(recommended for production apps)* |
| **`adlc`** | Senior/Advanced devs, AI Agents, RAG, MCP, ML/CV, Enterprise | **4-Phase ADLC** + **14-Team Ecosystem** + Golden/Trajectory/Red-Team Evals + FDE + AI Security | `32` *(17 + 15 team)* | `27` | `:4300` / `:4100` | 🏆 **Best** *(AI-native & enterprise systems)* |
| **`auto`** | Any repository | Inspects `.sdd-vibe.json` first, then AI/ML signals → `adlc`, backend/test signals → `sdlc`, UI-only → `vibe` (defaults to `sdlc`) | Auto-matched | Auto-matched | Matches mode | Matches detected scope |

```mermaid
flowchart LR
    Repo["Target Repository"] --> Auto{"activate.py --mode auto"}
    Auto -->|"Existing .sdd-vibe.json"| State["Reuse Recorded Mode"]
    Auto -->|"AI/ML Signals (langchain, openai, mcp, torch...)"| ADLC["ADLC Mode (32 cmds · 27 skills)"]
    Auto -->|"Backend/Test Signals (pytest, jest, fastapi, prisma...)"| SDLC["SDLC Mode (17 cmds · 23 skills)"]
    Auto -->|"UI-Only Signals (no backend/tests)"| Vibe["Vibe Mode (9 cmds · 16 skills)"]
    Vibe -->|"Upgrade: --mode sdlc"| SDLC
    SDLC -->|"Upgrade: --mode adlc"| ADLC
```

See [references/tri-framework-matrix.md](references/tri-framework-matrix.md) for the complete decision guide and stage breakdown.

---

## ⚡ Quick Start (Under 60 Seconds)

### Step 1 — Place `ca-skills-guide/` in Your Repository
Copy the `ca-skills-guide/` directory into your target repository using whichever placement fits your team:

| Placement | Best For | Target Path in Your Repo |
| :--- | :--- | :--- |
| **Universal (Recommended)** | Antigravity, multi-IDE teams, cross-tool portability | `<your-repo>/.agents/skills/ca-skills-guide/` |
| **Claude Code** | Claude Code-first repositories | `<your-repo>/.claude/skills/ca-skills-guide/` |
| **Codex** | OpenAI Codex-first repositories | `<your-repo>/.codex/skills/ca-skills-guide/` |
| **Repo Root** | Quick standalone drop-in before syncing | `<your-repo>/ca-skills-guide/` |

> **Prerequisite:** Python `3.9+` (`python`, `python3`, or `py -3` on Windows). Zero third-party packages required.

### Step 2 — Run One-Command Activation (`activate.py`)
Open a terminal at your **repository root** and run:

**Windows (PowerShell):**
```powershell
# Auto-detect the best framework mode and sync detected IDEs
python .agents/skills/ca-skills-guide/scripts/activate.py --mode auto

# Or specify an explicit mode and sync all 6 supported IDEs
python .agents/skills/ca-skills-guide/scripts/activate.py --mode sdlc --ides all
```

**macOS / Linux (`bash` / `zsh`):**
```bash
python3 .agents/skills/ca-skills-guide/scripts/activate.py --mode auto
```

**Dry-Run Preview (zero files modified):**
```bash
python .agents/skills/ca-skills-guide/scripts/activate.py --mode sdlc --dry-run
```

### Step 3 — What `activate.py` Scaffolds Safely
Existing user files are **never overwritten** unless you pass `--force` (`.sdd-vibe.json` is updated to reflect the active mode):

- `.sdd-vibe.json` — lightweight state file recording `framework`, `mode`, `commands_count`, `skills_count`, `skill_path`, and `activated_at`.
- `logs/.gitkeep` + appends `logs/*.log` to `.gitignore` if not already present.
- `AGENTS.md` — mode-specific agent governance rules (from [templates/AGENTS.md.tmpl](templates/AGENTS.md.tmpl)).
- `docs/plan.md` — living project plan (from [templates/docs-plan.md.tmpl](templates/docs-plan.md.tmpl)).
- `docs/spec.md` & `docs/features/FEAT-001-example.md` — created for `sdlc` and `adlc` modes (from [templates/docs-spec.md.tmpl](templates/docs-spec.md.tmpl) and [templates/feature-spec.md.tmpl](templates/feature-spec.md.tmpl)).
- `.agents/templates/` & `.agents/hooks.json` — framework templates (`DEVELOPER-INTENT-BRIEF.md`, `AGENT-SPEC-TEMPLATE.md`, `AGENT-TASK-CONTRACT.md`, `AGENT-COMPLETION-REPORT.md`, `FDE-ENGAGEMENT-TEMPLATE.md`, `FRONTEND-DESIGN-BLUEPRINT.md`, `JIT-PROMPT-BUILDER.md`, `aeo/*`) and hook definitions.
- Mode-matched `*-ca-agent` commands (`9` / `17` / `32`) and skills (`16` / `23` / `27`) synced to selected IDEs via `sync_ide.py`.

### Step 4 — Verify Zero-Error Health (`doctor.py`)
```bash
python .agents/skills/ca-skills-guide/scripts/doctor.py
```

Expected output:
```text
[PASS] SKILL.md frontmatter valid (ca-skills-guide)
[PASS] Internal markdown links resolved (0 broken)
[PASS] No control characters or secret patterns in skill files
[PASS] .sdd-vibe.json valid (mode: sdlc)
[PASS] AGENTS.md present
[PASS] logs/ directory & .gitignore hygiene OK
Result: 0 failures, 0 warnings. Ready!
```

---

## 🛠️ CLI Tooling Reference

All scripts live in `scripts/` and support `--help` for inline usage details.

### 1. `scripts/activate.py` — Bootstrap & Mode Activation
Initializes repository governance, scaffolds starter docs, copies bundle assets, writes `.sdd-vibe.json`, and invokes `sync_ide.py`.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--target <path>` | Auto-detected | Host repository root (auto-resolved if placed in `.agents/skills/`, `.claude/skills/`, `.codex/skills/`, or repo root). |
| `--mode <mode>` | `auto` | Framework scope: `auto`, `vibe`, `sdlc`, or `adlc`. |
| `--ides <list>` | `auto` | IDEs to sync: `auto` (detects existing IDE folders, falling back to `antigravity`), `all`, `none`, or comma-separated list (e.g., `antigravity,claude,cursor`). |
| `--force` | `False` | Overwrite existing `AGENTS.md`, starter `docs/`, and `.agents/templates/`. |
| `--dry-run` | `False` | Preview all planned actions without creating or modifying files. |

### 2. `scripts/sync_ide.py` — Cross-IDE Command & Skill Sync
Re-syncs `ca-skills-guide`, mode-matched `*-ca-agent` commands, and skills to one or more IDEs anytime without touching `AGENTS.md` or `docs/`.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--target <path>` | Auto-detected | Target repository root. |
| `--mode <mode>` | From `.sdd-vibe.json` | Override mode (`vibe`, `sdlc`, or `adlc`); defaults to `.sdd-vibe.json` or `sdlc`. |
| `--ides <list>` | `auto` | `auto`, `all`, `none`, or comma-separated subset of `antigravity,claude,cursor,windsurf,codex,copilot`. |
| `--dry-run` | `False` | Preview sync operations without writing files. |

### 3. `scripts/doctor.py` — Integrity & Hygiene Checker
Validates both internal `ca-skills-guide/` package integrity and host repository setup.

| Flag | Default | Description |
| :--- | :--- | :--- |
| `--target <path>` | Auto-detected | Target host repository root to inspect. |
| `--self-only` | `False` | Validate only `ca-skills-guide/` internal integrity (frontmatter, internal links, secret/control-char scan). |
| `--strict` | `False` | Exit with code `1` on warnings as well as failures (ideal for CI gates). |

### 4. `scripts/build_bundle.py` — Maintainer Bundle Builder
Used by `Agentic-SDD-Vibe` maintainers to regenerate `bundles/` from `vibe-code-framework/.agents`, `sdlc-framework/.agents`, and `adlc-framework/.agents`, or verify bundle parity in CI.

| Flag | Default | Description |
| :--- | :--- | :--- |
| *(no flags)* | — | Regenerate deduplicated `bundles/` and `bundles/bundle-manifest.json`. |
| `--check` | `False` | Exit `1` if `bundles/` is out of sync with the upstream framework directories. |

---

## 💻 Cross-IDE Support Matrix

`sync_ide.py` writes native command/workflow/prompt files and skill directories for all 6 supported IDE platforms:

| IDE / Platform | Commands / Workflows Target | Skills Target |
| :--- | :--- | :--- |
| **Antigravity** | `.agents/workflows/*-ca-agent.md` | `.agents/skills/ca-skills-guide/` + `.agents/skills/<skill>/` |
| **Claude Code** | `.claude/commands/*-ca-agent.md` | `.claude/skills/ca-skills-guide/` + `.claude/skills/<skill>/` |
| **Cursor** | `.cursor/commands/*-ca-agent.md` | Uses `.agents/skills/` via `ca-skills-guide` |
| **Windsurf** | `.windsurf/workflows/*-ca-agent.md` | Uses `.agents/skills/` via `ca-skills-guide` |
| **Codex** | Uses skill-driven routing | `.codex/skills/ca-skills-guide/` + `.codex/skills/<skill>/` |
| **GitHub Copilot** | `.github/prompts/*-ca-agent.prompt.md` | Uses `.agents/skills/` via `ca-skills-guide` |

---

## 📦 Package Architecture & Bundled Assets

```text
ca-skills-guide/
├── SKILL.md                         # Canonical agent skill entrypoint & scope router
├── README.md                        # This comprehensive human & operator guide
├── bundles/                         # 87 unique deduplicated assets across Vibe/SDLC/ADLC
│   ├── bundle-manifest.json         # Authoritative mode → commands/skills manifest
│   ├── hooks.json                   # Pre/post tool & workflow hook configuration
│   ├── commands/                    # 32 *-ca-agent.md command definitions
│   ├── hooks/                       # Hook scripts
│   ├── skills/                      # 26 specialized skill folders (each with SKILL.md)
│   └── templates/                   # 7 governance templates + 4 AEO templates (aeo/)
├── references/                      # Context-lean reference docs loaded on demand
│   ├── tri-framework-matrix.md      # Mode comparison, 4 directives & upgrade path
│   ├── vibe-scope.md                # Vibe-Coding rules & Stage A demo playbook
│   ├── sdlc-scope.md                # Full SDLC 1-in-2 workflow & TDD gates
│   ├── adlc-scope.md                # 4-Phase ADLC, 14-Team Ecosystem, Evals & FDE
│   ├── commands-and-skills-catalog.md # Complete 9 / 17 / 32 command & skill index
│   └── universal-project-setup.md   # Stack recipes (Web, API, CLI, Mobile, ML/AI, Monorepo)
├── scripts/                         # Zero-dependency Python 3.9+ CLI tools
│   ├── activate.py                  # Auto-detects mode, scaffolds repo, syncs IDEs
│   ├── sync_ide.py                  # Multi-IDE command & skill synchronizer
│   ├── doctor.py                    # Integrity, link, secret & hygiene validator
│   └── build_bundle.py              # Maintainer script to rebuild/verify bundles/
├── templates/                       # Starter repo templates rendered by activate.py
│   ├── AGENTS.md.tmpl
│   ├── docs-plan.md.tmpl
│   ├── docs-spec.md.tmpl
│   └── feature-spec.md.tmpl
└── tests/
    └── test_ca_skills_guide.py      # Self-contained unittest suite (stdlib only)
```

### Bundled Asset Counts (Verified via [bundles/bundle-manifest.json](bundles/bundle-manifest.json))
- **Commands (`32` total unique):**
  - **Vibe (`9`):** `activate-ca-agent`, `dashboard-ca-agent`, `errorlogs-ca-agent`, `implement-ca-agent`, `plan-ca-agent`, `review-ca-agent`, `run-ca-agent`, `security-audit-ca-agent`, `verify-ca-agent`.
  - **SDLC (`17` = Vibe + `8`):** `change-request-ca-agent`, `gitlogs-ca-agent`, `handoff-ca-agent`, `release-check-ca-agent`, `spec-check-ca-agent`, `task-ca-agent`, `tdd-ca-agent`, `testing-ca-agent`.
  - **ADLC (`32` = SDLC + `15`):** `team-ecosystem-ca-agent` + `team-1-ca-agent` through `team-14-ca-agent`.
- **Skills (`27` total unique):** `16` in Vibe, `23` in SDLC, `27` in ADLC (adds `adlc-evals`, `agentic-team-ecosystem`, `fde-engagement`, `ml-evaluation`).
- **Templates (`11` total):** `DEVELOPER-INTENT-BRIEF.md`, `AGENT-SPEC-TEMPLATE.md`, `AGENT-TASK-CONTRACT.md`, `AGENT-COMPLETION-REPORT.md`, `FDE-ENGAGEMENT-TEMPLATE.md`, `FRONTEND-DESIGN-BLUEPRINT.md`, `JIT-PROMPT-BUILDER.md`, plus `aeo/` (`llms.txt.template`, `robots.txt.template`, `schema-jsonld.json.template`, `sitemap.xml.template`).

---

## 🚀 End-to-End Workflow Playbooks

Open your AI coding IDE chat and type `/` to invoke `*-ca-agent` commands in sequence:

### 1. Vibe Mode (`vibe`) — Fast UI Discovery
1. `/plan-ca-agent` — align on UI layout, aesthetic direction, and interactive demo scope.
2. `/run-ca-agent` — launch Stage A Frontend-First Sensory Demo (`:3000`).
3. `/implement-ca-agent` — iterate visually on components and mock state.
4. `/review-ca-agent` → `/verify-ca-agent` — sanity-check your prototype before sharing or upgrading.

### 2. SDLC Mode (`sdlc`) — Production Engineering (1-in-2 Workflow)
1. `/plan-ca-agent` — synthesize domain knowledge, HLD/LLD, and update `docs/plan.md`.
2. `/run-ca-agent` — verify Stage A UI demo on screen before backend/database coding.
3. `/spec-check-ca-agent` — lock `APPROVED` feature specs (`AC-*` criteria) in `docs/features/`.
4. `/tdd-ca-agent` → `/implement-ca-agent` → `/testing-ca-agent` — Red-Green-Refactor TDD (`AC-*` → `TEST-*`).
5. `/review-ca-agent` → `/security-audit-ca-agent` → `/release-check-ca-agent` — pre-ship SAST, lint, and release gate.

### 3. ADLC Mode (`adlc`) — Multi-Team & AI-Native Systems
1. `/plan-ca-agent` — lock PRD, `AGENT-###` contracts, and eval criteria.
2. `/team-ecosystem-ca-agent` (or `/team-1-ca-agent` .. `/team-14-ca-agent`) — orchestrate specialized teams across architecture, data, ML/agents, security, and FDE.
3. `/tdd-ca-agent` + `/security-audit-ca-agent` — run Golden/Trajectory/Red-Team evals and AI security audits.
4. `/release-check-ca-agent` → `/handoff-ca-agent` — evidence-based ship gate and team handoff.

---

## 🔄 Upgrading, Brownfield Adoption & Testing

### Seamless Mode Upgrades (`Vibe → SDLC → ADLC`)
Never discard code when a prototype matures into a production application. Run `activate.py` with the new mode to add missing templates, specs, commands, and skills while preserving your existing code and docs:

```bash
# Upgrade a Vibe prototype to Full SDLC
python .agents/skills/ca-skills-guide/scripts/activate.py --mode sdlc --ides all

# Upgrade an SDLC project to Full ADLC + 14-Team Orchestration
python .agents/skills/ca-skills-guide/scripts/activate.py --mode adlc --ides all
```

### Brownfield Safety
- Running `activate.py` in an existing repository **preserves** existing `AGENTS.md`, `docs/plan.md`, `docs/spec.md`, and `.gitignore` entries.
- Pass `--force` **only** if you intentionally want to overwrite starter governance files with `ca-skills-guide` templates.

### Running the Self-Contained Test Suite
Verify all scripts (`activate.py`, `sync_ide.py`, `doctor.py`) in an isolated temporary directory without modifying your workspace:

```bash
python -m unittest discover -s ca-skills-guide/tests -v
```

---

## ❓ Troubleshooting & FAQ

- **Windows says `python` is not recognized:** Use `py -3 .agents/skills/ca-skills-guide/scripts/activate.py --mode auto`.
- **Placed `ca-skills-guide/` in a custom folder:** Pass `--target .` from your repository root so `.sdd-vibe.json`, `AGENTS.md`, `docs/`, and `logs/` scaffold at the repository root.
- **Want to validate only the `ca-skills-guide/` folder before distributing it?** Run `python ca-skills-guide/scripts/doctor.py --self-only --strict`.
- **Existing `AGENTS.md` or `docs/` wasn't updated:** That is intentional brownfield protection. Review `templates/` or pass `--force` if you want to replace starter files.
- **How do I check which mode is currently active?** Inspect `.sdd-vibe.json` in your repository root or run `python .agents/skills/ca-skills-guide/scripts/doctor.py`.

---

## 📚 Reference Library

- [SKILL.md](SKILL.md) — Canonical agent skill entrypoint and activation rules
- [references/tri-framework-matrix.md](references/tri-framework-matrix.md) — Mode comparison, 4 directives, Stage A–D, upgrade path
- [references/vibe-scope.md](references/vibe-scope.md) — Vibe-Coding workflow & guardrails
- [references/sdlc-scope.md](references/sdlc-scope.md) — Full SDLC 1-in-2 workflow & TDD gates
- [references/adlc-scope.md](references/adlc-scope.md) — Full ADLC, 14-Team Ecosystem, Evals & FDE
- [references/commands-and-skills-catalog.md](references/commands-and-skills-catalog.md) — Complete `9` / `17` / `32` command & skill catalog
- [references/universal-project-setup.md](references/universal-project-setup.md) — Applying the suite to Web, API, CLI, Mobile, ML/AI, and Monorepos
- [bundles/bundle-manifest.json](bundles/bundle-manifest.json) — Machine-readable command and skill manifest
- [tests/test_ca_skills_guide.py](tests/test_ca_skills_guide.py) — Self-contained unit tests
