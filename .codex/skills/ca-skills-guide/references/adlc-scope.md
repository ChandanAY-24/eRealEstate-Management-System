# Full ADLC Scope (`adlc-framework` Pattern)

> **Status:** 🏆 **Best for production & AI-native systems.** Built for Senior/Advanced developers, AI agents, RAG pipelines, MCP servers, ML/DL/CV models, and multi-team enterprise orchestration.

---

## 1. The 4-Phase ADLC Lifecycle

| Phase | Focus | Key Gates & Outputs |
| :--- | :--- | :--- |
| **Phase 1: Context, PRD & Spec Lock** | Domain taxonomy, PRD, `FEAT-###` + `AGENT-###` contracts, tool/MCP boundaries | `APPROVED` specs + eval criteria |
| **Phase 2: Sandbox & Eval Harness** | Frontend/Agent sensory sandbox, Golden datasets, Trajectory & Red-Team evals | Baseline eval pass rate + safety guardrails |
| **Phase 3: Build, TDD & Hardening** | Red-Green-Refactor TDD, prompt/tool/MCP integration, AI security audit (prompt injection, PII, tool-abuse) | 100% unit/integration/eval pass + SAST clean |
| **Phase 4: Deploy, Observe & FDE** | Canary/blue-green rollout, drift/latency/cost telemetry, Human-in-the-Loop (HITL) queues, FDE feedback loop | `/release-check-ca-agent` ship sign-off |

---

## 2. The Optional 14-Team Ecosystem (`32` Commands)

In `adlc` mode, all `17` SDLC commands are active **plus** `/team-ecosystem-ca-agent` and `14` direct team commands (`/team-1-ca-agent` .. `/team-14-ca-agent`):

| Team Command | Role |
| :--- | :--- |
| `/team-1-ca-agent` | Product, Domain & PRD Strategist |
| `/team-2-ca-agent` | System Architect & HLD/LLD Designer |
| `/team-3-ca-agent` | UI/UX & Frontend Sensory Designer |
| `/team-4-ca-agent` | Backend, API & Database Engineer |
| `/team-5-ca-agent` | AI Agent, RAG & MCP Engineer |
| `/team-6-ca-agent` | ML / DL / Computer Vision Engineer |
| `/team-7-ca-agent` | TDD & Test Automation Engineer |
| `/team-8-ca-agent` | ADLC Eval & Red-Team Engineer (Golden / Trajectory / Safety) |
| `/team-9-ca-agent` | Security, Privacy & Compliance Auditor |
| `/team-10-ca-agent` | DevOps, CI/CD & Release Engineer |
| `/team-11-ca-agent` | Observability, Telemetry & AgentOps Engineer |
| `/team-12-ca-agent` | Forward Deployed Engineer (FDE) & Customer Integration |
| `/team-13-ca-agent` | Documentation & Knowledge Sync Maintainer |
| `/team-14-ca-agent` | Manual Workflow & Deployment Guider (Single-Voice Ranked Cards) |

> **Note:** Teams are **100% optional**—use `/team-ecosystem-ca-agent` for full multi-team orchestration or invoke individual `/team-N-ca-agent` specialists on demand.

---

## 3. Mandatory ADLC Guardrails

1. **All SDLC Guardrails Apply:** `APPROVED` specs, `AC-*` → `TEST-*`, Red-Green-Refactor TDD, `logs/` hygiene, and formal change control.
2. **AI & Agent Security Checks:** Validate prompt-injection defenses, least-privilege tool scopes, output/PII redaction, and secret-free logs before release.
3. **Eval-Before-Ship:** AI/LLM features must have Golden/Trajectory eval cases alongside deterministic unit/integration tests.
