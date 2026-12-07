# Frontend & Design Architect Blueprint (10-Phase Contract)

> **Purpose:** Reusable 10-Phase UX, Design System, Device Responsiveness, and Implementation blueprint invoked during `/plan-ca-agent` and `ui-ux-design-expert` before Stage A UI coding.

## Phase 01 — Discovery (5-Signal Project Diagnosis)
1. **Domain & Trust Posture:** `[e.g., B2B SaaS / Developer Tool / Fintech / E-commerce]`
2. **Information Density & Cognitive Load:** `[e.g., Operational Kanban / Telemetry / Narrative]`
3. **Target Audience & Device Ergonomics:** `[Mobile-first thumb-zone / Tablet / Desktop keyboard power-user / WCAG AA]`
4. **Brand Personality & Emotional Tone:** `[e.g., Swiss Precision / Quiet Luxury / Neo-Brutalism]`
5. **Motion & Performance Budget:** `[e.g., 150ms microinteractions + prefers-reduced-motion; LCP <= 2.5s, INP <= 200ms, CLS <= 0.1]`

## Phase 02 — Research & Benchmarks
- **Hallmark References:** `[e.g., Linear, Stripe, Vercel]`
- **Domain UX Conventions:** `[Navigation, data density, keyboard shortcuts, accessibility expectations]`
- **Technical & Security Constraints:** `[Framework/stack, CSP/XSS/PII rules per My Resources/001-Spec-Security-guide.md]`

## Phase 03 — UX Blueprint & Information Architecture
- **Navigation & Page Hierarchy:** `[Primary routes, mobile drawer/tabs, tablet/desktop shell]`
- **Core Task Flows:** `[1–3 primary user journeys]`
- **Explicit State Matrix:** Every view MUST define:
  - `loading` (skeleton matching final aspect ratio — zero CLS)
  - `empty` (clear onboarding/next-step CTA)
  - `error` (recoverable message + retry action, no raw stack traces)
  - `success` (accessible confirmation / `aria-live="polite"`)

## Phase 04 — Design Direction (Locked 4-Layer Stack in `docs/design.md`)
| Layer | Selection | Rationale |
|---|---|---|
| **1. Philosophy** | `[TBD]` | |
| **2. Interface Language** | `[TBD]` | |
| **3. Layout & Typography** | `[TBD]` | |
| **4. Motion System** | `[TBD]` | |
| **5. Shadow & Light Posture** | `[--light-angle, --elevation-0..4, --surface-rim-dark]` | |

## Phase 05 — Design System & Device Responsiveness Matrix
- **Fluid Typography (`clamp()`):** Display, H1, H2, Body, Caption, Mono.
- **4px/8px Spacing Scale:** `--size-1` (`4px`) to `--size-16` (`64px`).
- **Device Breakpoint Architecture (Zero Horizontal Overflow):**
  - **Mobile (`375px–639px`):** Single-column / tabbed views, `>= 44px × 44px` touch targets (`--size-11`), drawer/bottom nav.
  - **Tablet (`768px–1023px`):** 2-column adaptive grid, collapsible rail/sidebar.
  - **Laptop/Desktop (`1024px–1535px`):** Multi-column workspace, keyboard shortcuts.
  - **Ultrawide (`1920px+`):** `max-width` container caps to preserve readable line lengths.

## Phase 06 — Task-Based Implementation Plan (Staged)
- **Stage A (Frontend-First Sensory Demo):** Tokens → UI primitives → Responsive pages → Interactive states.
- **Stage B (Backend & Persistence):** Typed API/Zod contracts → Optimistic/error-handled data flows.
- **Stage C (Auth, Security & Permissions):** Session guards, CSRF/XSS-safe rendering, PII-free logs.
- **Stage D (Testing, CWV & QA):** Automated tests, `ui-fidelity-review`, `accessibility-auditor`, multi-viewport verification.

## Phases 07–10 — Execution & Verification Checklist
- [ ] Phase 07: Incremental implementation using design tokens & reusable primitives (no ad-hoc hex/shadow literals)
- [ ] Phase 08: API/auth integration & `loading`/`empty`/`error`/`success` states verified
- [ ] Phase 09: `375px`, `768px`, `1280px`, `1920px+` responsiveness (`scrollWidth <= innerWidth`), WCAG AA contrast, `prefers-reduced-motion`, zero console errors
- [ ] Phase 10: Passing build/test suite logged in `logs/test.log` + `walkthrough.md`
