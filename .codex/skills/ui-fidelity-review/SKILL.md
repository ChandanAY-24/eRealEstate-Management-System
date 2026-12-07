---
name: ui-fidelity-review
description: "Compare implemented UI against docs/design.md and feature acceptance criteria; report deviations with evidence."
---

# Skill: ui-fidelity-review

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: Staged Web App Development Pipeline (workflow-staged-web-dev.svg) -->

**Purpose:** Audit implemented frontend components and Phase 2 sensory demos against `docs/design.md` tokens, responsive breakpoints, interaction states, and `AC-FEAT###-##` UI criteria.

## Trigger

- **MUST** invoke during Phase 2 visual sign-off (`/run-ca-agent`) and whenever UI components, stylesheets, or layouts are modified.

## Inputs

- **MUST** read `AGENTS.md`, `docs/design.md`, `docs/design-patterns.md`, `docs/accessibility.md`, and the active feature spec in `docs/features/`.

## Workflow

0. **Design Direction & Anti-AI-Slop Check:**
   - Verify `docs/design.md` Section 0 has a locked **4-Layer Design Stack** (Philosophy, Interface Language, Layout/Typography, Motion) and **Conceptual Metaphor & Shadow Posture** from `docs/design-patterns.md` (or a documented Designer/Developer custom choice), and confirm the rendered UI does not fall back to unprompted generic AI defaults (e.g., gratuitous purple/cyan glassmorphism or cookie-cutter 3-card hero grids).
1. **Design Token, Elevation & Typography Audit:**
   - Verify colors, spacing, radii, `--elevation-0`..`--elevation-4` shadow tokens, `--light-angle` consistency, dark-mode `--surface-rim-dark` parity, and font scales match `docs/design.md` CSS custom properties / theme tokens (zero hardcoded off-palette hex values or ad-hoc `box-shadow` literals).
   - Confirm any temporary Stage A **Shadow-Mode Design Preview** routes or `[data-shadow-preview]` toggles have been cleanly promoted or removed before Stage B sign-off.
2. **Responsive Breakpoint Verification:**
   - Inspect layout behavior across mobile (`375px`), tablet (`768px`), desktop (`1280px`), and ultrawide (`1920px+`) viewports; confirm zero horizontal overflow or clipped controls.
3. **Interactive State & Micro-Interaction Check:**
   - Verify all interactive elements implement `hover`, `focus-visible`, `active`, `disabled`, `loading`, and `empty`/`error` states.
   - For any component, motion, popup, or toast pattern selected from `.agents/skills/ui-ux-design-expert/references/`, verify `prefers-reduced-motion` fallbacks, keyboard navigation (`Esc`/focus trap for popups & menus), and ARIA live regions for toasts/live search.
4. **Contrast & Visual Hierarchy Check:**
   - Confirm text/background contrast meets WCAG AA (`4.5:1` normal text, `3:1` large text/UI) and primary CTAs maintain clear visual hierarchy.
5. **Deviation Report:**
   - Output a structured fidelity report listing matched tokens, visual/layout deviations with file/line references, and pass/fail status for Phase 2 sign-off.

## Restrictions

- **MUST NOT** sign off on UI fidelity without inspecting the actual rendered DOM/CSS or live demo output.
- **MUST NOT** introduce unapproved visual libraries or break existing theme tokens (`light`/`dark` parity).
- **MUST NOT** implement backend business logic during a UI fidelity review.
