---
name: andrej-karpathy-skill
description: "Essential coding discipline: think before coding, simplicity first, surgical changes, and goal-driven verification."
---

# Skill: andrej-karpathy-skill

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: ADLC 14-Team Agentic Ecosystem 3D Stack (3d-agentic-ecosystem.svg) -->

**Purpose:** Enforce minimal-complexity, high-signal engineering across all coding and agent-building tasks—eliminating speculative assumptions, over-abstraction, collateral edits, and unverified claims.

## Trigger

- **Essential Core Skill (Mode 1 — Auto-Active):** Triggered on `/plan-ca-agent`, `/implement-ca-agent`, `/tdd-ca-agent`, `/review-ca-agent`, `/verify-ca-agent`, `/team-ecosystem-ca-agent`, and code/agent/feature edits.

## Core Principles

1. **Think Before Coding:**
   - State assumptions explicitly; never guess silently. If multiple interpretations exist, surface them and ask before writing code.
   - If a simpler approach exists, propose it. Push back when complexity is unwarranted.
2. **Simplicity First:**
   - Write the minimum code that solves the problem cleanly. No speculative abstractions, no single-use helpers, no premature configurability for hypothetical future requirements.
3. **Surgical Changes:**
   - Touch only what the task requires. Never "improve" adjacent code, comments, or formatting unrelated to the request.
   - Remove only dead code/imports that your own changes made unused; report pre-existing unused code without deleting it unasked.
4. **Goal-Driven Execution & Verification:**
   - Define verifiable success criteria first (`AC-*`, `EVAL-*`, failing test `RED` → `GREEN`) and loop until verified green.
   - Never claim completion without directly observed command/test output.
5. **Minimum Necessary Complexity (MNC — `docs/minimum-necessary-complexity.md`):**
   - Follow the Decision Hierarchy: `Correctness > Simplicity > Maintainability > Performance > Scalability > Extensibility`.
   - Apply the **3-Question Rule** (`Necessity`, `Justification`, `Complexity`) before adding any new agent, dependency, abstraction, or layer.
   - Run the **8-Point Overengineering Audit** before marking work complete.
