---
name: mnc-guardrail
description: "Dedicated Minimum Necessary Complexity (MNC) & Anti-Overengineering guardrail: 3-Question Rule, 6-Level Decision Hierarchy, Domain Calibration, and 8-Point Overengineering Audit."
---

# Skill: mnc-guardrail

**Purpose:** Provide an explicit, developer-selectable **Minimum Necessary Complexity (MNC)** guardrail and audit workflow backed by `docs/minimum-necessary-complexity.md`, preventing speculative abstractions, multi-agent swarm bloat, dependency sprawl, and premature infrastructure across domain-specific universal projects.

## Trigger

- **Developer Choice (Mode 2 — Suggest / Explicit Invoke):** Available on `/plan-ca-agent`, `/implement-ca-agent`, `/tdd-ca-agent`, `/review-ca-agent`, `/verify-ca-agent`, and `/team-ecosystem-ca-agent` alongside Mode-1 skills (`andrej-karpathy-skill`, `architecture-review`, `code-reviewer`).

## Workflow

1. **Apply the 6-Level Decision Hierarchy:**
   - Rank trade-offs strictly: `01 Correctness > 02 Simplicity > 03 Maintainability > 04 Performance > 05 Scalability > 06 Extensibility`.
2. **Enforce the 3-Question Rule (Before Adding Complexity):**
   - *(1) Necessity:* Which specific requirement (`FEAT-###` / `AGENT-###`) demands this?
   - *(2) Justification:* What measurable problem does this solve?
   - *(3) Complexity:* Can we achieve the same result with a simpler approach?
   - Reject any agent, component, library, abstraction, or service that fails all three.
3. **Calibrate to Domain Floor:**
   - Check `docs/minimum-necessary-complexity.md` Section 6 so MNC never causes underengineering in regulated (HIPAA/PCI-DSS/GDPR) or AI/ML/RAG/agentic domains.
4. **Run the 8-Point Overengineering Audit (`0/8` -> `8/8`):**
   - Verify requirement traceability, zero unnecessary abstractions/layers, zero unjustified dependencies, no duplicate utilities, shallow feature-based folders, no hypothetical problem-solving, simplest viable design, and preserved security/correctness/evals/tests.
