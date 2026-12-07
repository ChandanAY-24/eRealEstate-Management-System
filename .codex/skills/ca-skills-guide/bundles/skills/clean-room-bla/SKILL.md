---
name: clean-room-bla
description: "Enforce Boundary, Legal/License, Attribution, and Bot/Login/Anti-scraping (BLA) gates during REA, craft-anything, or external feature extraction."
---

# Skill: clean-room-bla

**Purpose:** Govern reverse engineering (`REA`), clean-room recreation (`craft-anything`), meta-orchestration (`bla`), and external project/website/app feature extraction so every derived feature is legally compliant, bot-respectful, and cleanly documented without verbatim copying.

## Trigger

- **MUST** activate whenever `REA`, `craft-anything`, `bla`, `Agent-Reach`, `obscura`, or any workflow extracts features, UX flows, or API contracts from external projects, websites, or applications.

## Inputs

- **MUST** read `AGENTS.md`, `LICENSE-DECISION.md`, and target feature specs (`docs/features/`).
- **MUST** inspect or initialize `docs/provenance.md` before extracting or implementing external features.

## Workflow (4-Gate BLA Protocol)

1. **Gate 1 — Authorization, Bot & Login Boundary:**
   - **MUST** verify the target is public, owned, or explicitly authorized for inspection.
   - **MUST NOT** bypass authentication walls, paywalls, CAPTCHAs, rate limits, `robots.txt`, or TLS/CORS security (`NODE_TLS_REJECT_UNAUTHORIZED=0`, browser security-disable flags, CAPTCHA solvers).
   - If a target blocks automated access behind login or anti-bot protection, stop and report the block to the developer.

2. **Gate 2 — License, Copyright & Brand Boundary (`LICENSE-DECISION.md`):**
   - **MUST** record the external source URL/repo, observed license or Terms of Service, and compatibility with the project's `LICENSE-DECISION.md`.
   - **MUST NOT** copy verbatim proprietary source code, obfuscated bundles, copyrighted images/icons/copy, or third-party trademarks/branding.

3. **Gate 3 — Two-Stage Clean-Room Behavioral & Layout Analysis (BLA):**
   - **Stage 1 (Analyst — `REA` / `Agent-Reach`):** Extract *only* abstract functional behavior, state transitions, UX layout structure, and public API/data shapes into original `docs/features/NNN-*.md` specs.
   - **Stage 2 (Builder — `craft-anything` / `/implement-ca-agent`):** Implement original code strictly from the clean-room `docs/features/` spec without reading or pasting proprietary source.
   - **MUST NOT** mix `REA` (inspection) and `craft-anything` (recreation) in the same context window.

4. **Gate 4 — Provenance & Attribution Ledger (`docs/provenance.md`):**
   - **MUST** record `Source`, `Access Method`, `License / ToS`, `Clean-Room Boundary`, and `Approver` in `docs/provenance.md` before any externally-derived spec moves from `DRAFT` to `APPROVED`.
   - **MUST** pass `python scripts/check_bla.py` with zero errors before release or handoff.

## Restrictions

- **MUST** keep `REA` strictly read-only/analytical and `craft-anything` strictly spec-driven.
- **MUST NOT** store raw scraped cookies, `Authorization` headers, or session tokens in `docs/`, `scripts/`, or `logs/*.log`.
- **MUST NOT** alter `APPROVED` specs without a recorded `/change-request-ca-agent` revision.
