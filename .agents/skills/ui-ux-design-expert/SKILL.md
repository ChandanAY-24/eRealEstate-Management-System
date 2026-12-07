---
name: ui-ux-design-expert
description: "Principal UI/UX Designer & Philosophy Predictor: diagnoses 5 project signals, predicts the #1 best 4-Layer Design Stack, surfaces Hallmark/Modern references, and locks docs/design.md before Stage A coding."
---

# Skill: ui-ux-design-expert

<!-- SDD-VIBE-3D-DIAGRAM -->
<!-- Diagram: Staged Web App Development Pipeline (workflow-staged-web-dev.svg) -->

**Purpose:** Act as a Principal UI/UX Designer and Design Systems Architect during Phase 1 planning and Phase 2 Stage A intake. Diagnose project requirements, predict the optimal design philosophy and **4-Layer Design Stack** from `docs/design-patterns.md`, ground decisions in **Hallmark & Modern Design References**, and eliminate generic AI-generated UI defaults.

## Trigger

- **MUST** invoke during `/plan-ca-agent` and `/run-ca-agent` (Stage A) whenever UI, frontend components, landing pages, dashboards, or `docs/design.md` are in scope.
- **Dormant** when a task is pure backend, CLI-only, or infrastructure with zero UI surface.

## Inputs

- **MUST** read `AGENTS.md`, `docs/product.md`, `docs/design-patterns.md`, `docs/design.md`, and `docs/accessibility.md`.

## Workflow

### Step 1: 5-Signal Project Diagnosis
Before suggesting any color, font, or layout, diagnose the project across 5 UX/product signals:
1. **Domain & Trust Posture:** High-trust clinical/fintech vs. developer-precision vs. luxury/brand vs. playful consumer.
2. **Information Density & Cognitive Load:** Dense operational tables/telemetry vs. narrative scrollytelling vs. single-action conversion.
3. **Target Audience & Device Ergonomics:** Desktop keyboard power-users vs. mobile thumb-zone vs. WCAG AA/AAA general public.
4. **Brand Personality & Emotional Tone:** Authoritative, calm, bold/rebellious, warm/organic, or futuristic.
5. **Motion & Performance Budget:** Zero-bloat `150ms` microinteractions vs. rich spring/scroll-triggered storytelling.

### Step 2: Philosophy Prediction & 4-Layer Design Stack
Using the **5-Signal Diagnosis** and `docs/design-patterns.md`, predict the coherent **4-Layer Design Stack**:
- **Layer 1 (Primary Philosophy / Movement):** e.g., *Swiss / International Style*, *Neo-Brutalism*, *Quiet Luxury*, *Japandi*, *Neo-Swiss*, *Minimal Editorial*.
- **Layer 2 (Interface Language / Surface):** e.g., *Bento Grid*, *Flat Design*, *Dark UI*, *Soft Organic Cards*, *Glassmorphism* (only when justified).
- **Layer 3 (Composition & Typography):** e.g., *Modular Grid + Neo-Grotesque/Mono*, *Asymmetric Grid + Oversized Type*, *Full-Bleed + High-Contrast Serif*.
- **Layer 4 (Motion & Microinteraction):** e.g., *Microinteraction Design*, *Spring-Based Motion*, *Scroll-Triggered Reveal*, *Ambient Animation* (always respecting `prefers-reduced-motion`).
- **Shadow Metaphor & Elevation Physics (`docs/design-patterns.md` Section 7):**
  - **Conceptual UI Metaphor:** Choose one primary spatial model (*Tactile Desk & Paper*, *Precision Instrument / Workbench*, *Hard-Print Poster / Zine*, *Architectural Layered Glass*, or *Editorial Broadsheet*).
  - **Optical Light & Shadow Rules:** Lock a single `--light-angle` (`135deg` or `180deg`), use dual-layer `key + ambient` shadows for diffused styles, use luminance step-ups + `--surface-rim-dark` in Dark Mode, and preserve movement-authentic restraint (hard `0px`-blur offsets for Neo-Brutalism; hairlines for Swiss/Quiet Luxury).

Apply core **UX Heuristics**:
- **Fitts's Law:** Touch targets `>= 44px × 44px`; primary CTAs visually dominant and reachable.
- **Hick's Law:** Progressive disclosure for complex forms/settings; max 1 primary CTA per viewport section.
- **60-30-10 Color Balance & Contrast:** `60%` canvas, `30%` surface/structure, `10%` accent; WCAG AA `>= 4.5:1` body text.

### Step 3: Present #1 Best Prediction, Ranked Alternatives & Designer/Developer Choice
Output a structured **Design Direction Proposal**:
1. **#1 Best Recommended 4-Layer Design Stack** — Explain *why* it fits the 5 project signals and beats generic AI defaults.
2. **1–2 Ranked Alternatives** — Distinct viable directions from `docs/design-patterns.md`.
3. **Hallmark & Modern Design References:**
   - **Hallmark Benchmarks:** Cite domain-authentic quality bars (e.g., *Linear / Stripe* for Swiss SaaS precision, *Aesop / Apple* for Quiet Luxury editorial, *Teenage Engineering* for Neo-Swiss hardware/AI).
   - **Modern Design & Skill References (Developer Choice):**
     - [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (`Tier 2` — BM25-searchable 80+ styles, ~200 industry color palettes, 70+ font pairings, 22+ tech stacks).
     - [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) (`Tier 1` — React, Next.js, and Web Interface craft guidelines).
     - [`Leonxlnx/taste-skill`](https://github.com/Leonxlnx/taste-skill) (`Tier 3` — `design-taste-frontend` anti-AI-slop rules with variance, motion, and density dials).
     - [`pbakaus/impeccable`](https://github.com/pbakaus/impeccable) (`Tier 3` — `PRODUCT.md`/`DESIGN.md` direction, heuristic UX/a11y `critique`/`audit`, and `polish` commands).
     - [`emilkowalski/skills`](https://github.com/emilkowalski/skills) (`Tier 3` — `emil-design-eng`, `animate`, and `review-animations` rules for easing, durations, and layout physics).
     - [`microsoft/playwright-mcp`](https://github.com/microsoft/playwright-mcp) (`Tier 1` — Browser automation MCP and `@playwright/cli` skills for live accessibility-tree & visual UI verification).
     - [`bergside/awesome-design-skills`](https://github.com/bergside/awesome-design-skills) (`Tier 3` — Curated collection of `DESIGN.md` and `SKILL.md` design-system references).
     - [`wasp-lang/open-saas`](https://github.com/wasp-lang/open-saas) (`Tier 2` — Full-stack SaaS + Shadcn UI boilerplate reference) and `docs/design-patterns.md` inspiration links (Awwwards, Behance, Dribbble, Land-book, Godly).
4. **Designer/Developer Choice:** Explicitly invite the designer/developer to accept the #1 prediction, mix layers, or supply their own custom 4-Layer Stack.
5. **Shadow-Mode Design Preview (Optional Stage A Exploration):** When comparing competing metaphor or elevation directions, stage `1–2` non-destructive parallel variants (via an isolated preview route or `[data-shadow-preview]` token override) without mutating `docs/design.md` until the developer selects a winner.

### Step 3.5: Pattern & Component Reference Lookup (`references/`, When Applicable)
When the project includes specific UI surfaces, interactions, or content/product flows, load **only** the matching file(s) from `.agents/skills/ui-ux-design-expert/references/` (progressive disclosure) and select patterns that match the locked **4-Layer Design Stack** and **Shadow Metaphor**:
- `references/01-forms-search-inputs.md` — Form Inputs (1), Search Bars (5), Toggle Switches (20), Button Styles (29)
- `references/02-pages-flows-conversion.md` — Checkout (2), Coming Soon (4), Onboarding (9), Login (22), Pricing (24), 404 (26), Hero (27)
- `references/03-dashboards-data-empty-states.md` — Dashboards (3), Empty States (6), Chart Animations (16)
- `references/04-motion-3d-scroll-cursor.md` — Sliders (14), Menus (15), 3D (17), Card Hover (19), Scroll (21), Cursor (23), Text (25), Loaders (28)
- `references/05-popups-toasts-social-proof.md` — Reviews (7), Popups (8), Notification Toasts (18)
- `references/06-content-video-ai-digital-products.md` — From One Idea (10), Video Styles (11), Made with AI Niches (12), Digital Products (13)

### Step 4: Lock `docs/design.md` & 10-Phase Frontend Blueprint Before Stage A Coding
- Record the approved 4-Layer Stack and **Conceptual Metaphor & Shadow Posture** in `docs/design.md` Section 0, and instantiate matching color, typography (`clamp()` fluid scale), and `--elevation-*` / `--light-angle` tokens in Section 1 (including Section 1.5) before building Stage A UI components. Remove any temporary Shadow-Mode preview toggles/routes once a direction is promoted.
- For full frontend architecture planning, use `.agents/templates/FRONTEND-DESIGN-BLUEPRINT.md` to execute the **10-Phase Frontend & Design Workflow** in sequence:
  1. **Phase 01 — Discovery:** 5-Signal Diagnosis, domain vocabulary, roles, and constraints.
  2. **Phase 02 — Research:** Industry conventions, Hallmark benchmarks, and stack constraints.
  3. **Phase 03 — UX Blueprint:** IA, user journeys, navigation map, and explicit `empty`/`loading`/`error`/`success` states.
  4. **Phase 04 — Design Direction:** Locked 4-Layer Stack + Shadow Metaphor + Anti-AI-Slop check.
  5. **Phase 05 — Design System:** Semantic tokens, 4px/8px scale, fluid typography, reusable primitives, and **device-responsive rules**.
  6. **Phase 06 — Task-Based Implementation Plan:** Staged breakdown (Stage A UI → Stage B/C API & Auth/Security → Stage D Perf & QA).
  7. **Phase 07 — Implementation:** Incremental, accessible, responsive component/page build.
  8. **Phase 08 — Integration:** Typed API contracts, validation, auth guards, and error boundaries.
  9. **Phase 09 — QA & Refinement:** `ui-fidelity-review`, `accessibility-auditor`, CWV (`LCP <= 2.5s`, `INP <= 200ms`, `CLS <= 0.1`), and **multi-viewport responsiveness** (`375px`, `768px`, `1280px`, `1920px+`).
  10. **Phase 10 — Final Delivery:** Zero-console-error build, passing tests, `logs/*.log` evidence, and walkthrough.

### Device Responsiveness Mandate (All Viewports)
- Never squeeze a desktop layout onto smaller screens. Design intentionally for **Mobile (`375px+`)**, **Tablet (`768px+`)**, **Laptop/Desktop (`1024px–1280px+`)**, and **Ultrawide (`1920px+`)**:
  - Zero horizontal overflow (`scrollWidth <= innerWidth`).
  - `>= 44px × 44px` touch targets on mobile/tablet (`--size-11`).
  - Adaptive navigation (drawer/bottom bar on mobile, collapsible sidebar on tablet/desktop) and adaptive Kanban/tables (tabbed/stacked cards on mobile, multi-column on desktop).
  - Fluid `clamp()` typography and explicit media aspect ratios (`CLS <= 0.1`).

## Restrictions

- **MUST NOT** default to unprompted purple/cyan glassmorphism or cookie-cutter 3-card hero grids.
- **MUST NOT** mix conflicting light-source angles across sibling components or apply muddy black drop shadows in Dark Mode.
- **MUST NOT** load external third-party skills silently without developer confirmation.
- **MUST NOT** write Stage A UI code before presenting the Design Direction Proposal or reading `docs/design.md`.
- **MUST NOT** ship fixed-width layouts or clipped/overflowing controls on mobile (`375px`) or tablet (`768px`).
