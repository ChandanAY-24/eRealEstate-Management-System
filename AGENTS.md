# AGENTS.md — Project Governance (`SDLC` Mode)

> Bootstrapped by `ca-skills-guide` (`Agentic-SDD-Vibe` Tri-Framework Suite).
> Active Mode: **`sdlc`** | Commands: **`17` `*-ca-agent`** | State: `.sdd-vibe.json`

## Core Directives

1. **Never Code Speculatively:** Read the prompt, inspect `docs/plan.md` and `docs/spec.md`, and align on architecture before writing implementation code.
2. **Pre-Prompting Domain & System Design:** Establish domain vocabulary and HLD/LLD boundaries before scaffolding features.
3. **Dedicated `logs/` Hygiene:** Store runtime, test, server, and error logs inside `logs/*.log` (never in repo root). Redact all PII, tokens, and secrets before logging.
4. **Staged Development:**
   - **Stage A:** Frontend-First Sensory Demo (`PROTOTYPE` → `DRAFT`)
   - **Stage B:** Backend Integration & Persistence
   - **Stage C:** Authentication, Security & Permissions
   - **Stage D:** Testing, Production Readiness & Maintenance
5. **Skill Reference:** Consult `ca-skills-guide/SKILL.md` for routing, commands, and upgrade paths (`vibe` → `sdlc` → `adlc`).
6. **Proactive Next-Move:** Close recommendations with **Best Next Move (Recommended)** and/or **Developer's Choice**.
