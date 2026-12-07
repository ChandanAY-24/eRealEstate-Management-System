# UI/UX Design System & Direction (`docs/design.md`)

> **Status:** `LOCKED` — Approved via Developer `/grill-me` alignment (`2026-12-07`).  
> **UI Stack:** `React + TypeScript + Vite + Tailwind CSS + shadcn/ui` (`pnpm` monorepo in `apps/web/`)

---

## 0. 5-Signal Diagnosis & 4-Layer Design Stack

### 5-Signal Project Diagnosis
1. **Domain & Trust Posture:** High-trust PropTech + Financial/Legal CRM (RERA, bookings, INR ₹ transactions) paired with an inviting consumer property marketplace.
2. **Information Density & Cognitive Load:** Dual-mode — dense operational tables/pipelines/KPIs for Agents & Admins; calm visual discovery & comparison for Buyers/Tenants.
3. **Target Audience & Device Ergonomics:** Desktop keyboard power-users (CRM, Deals, BI) + mobile thumb-zone field agents & property browsers (`375px` to `1920px+`).
4. **Brand Personality & Emotional Tone:** Architectural precision, warm authority, transparent, zero-clutter.
5. **Motion & Performance Budget:** Crisp `150ms` microinteractions for CRM productivity; `prefers-reduced-motion` respected globally; `LCP <= 2.5s`, `CLS <= 0.1`.

### #1 Locked 4-Layer Design Stack (Developer Approved)
- **Layer 1 (Philosophy):** **Full Warm Stone Neumorphism** — soft extruded/inset dual-shadow surfaces on matching Warm Stone (`#EAE7E1` light / `#1D2127` dark) across both Public Marketplace and Agent CRM/Admin, paired with Deep Architectural Teal (`#0F766E`) & Amber (`#D97706`) accents.
- **Layer 2 (Surface & Language):** **Neumorphic Extruded Cards, Inset Inputs & Soft-UI Tables/Kanban** (enforcing WCAG AA $\ge 4.5:1$ text/status contrast on all data tables, badges, and interactive controls).
- **Layer 3 (Composition & Typography):** **Modular 8px Grid + `Plus Jakarta Sans` (Display/UI) + `Inter` (Body) + `JetBrains Mono` (INR Prices/RERA IDs/Metrics)** with `clamp()` fluid scale.
- **Layer 4 (Motion & Microinteraction):** **Snappy Tactile Microinteractions (`150ms ease-out`)** for pressed/inset state transitions, drawer/filter/pipeline updates.
- **Conceptual Metaphor & Shadow Posture:** *Tactile Architectural Stone & Precision Workbench* — single `--light-angle: 135deg`, soft dual light/dark shadows (`--neu-shadow-raised`, `--neu-shadow-inset`, `--neu-shadow-pressed`) with Light/Dark theme toggle.

### Ranked Alternatives (Developer Choice)
- **Alternative A:** *Quiet Luxury Editorial* (Warm ivory `#FAF8F5`, serif headings, softer editorial property cards — best if consumer marketplace brand leads over internal CRM).
- **Alternative B:** *Linear-Style High-Density SaaS* (Cool zinc/slate, ultra-compact CRM tables, command-palette first — best if internal agent productivity leads).

### Recommended GitHub Skills (Install Before Stage A Frontend Build)
1. **Rank #1 (Primary):** [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (`Tier 2` — curated PropTech/SaaS palettes, font pairings, and anti-AI-slop rules).
2. **Rank #2 (React Craft):** [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) (`Tier 1` — React & Web Interface craft guidelines).
3. **Rank #3 (UX/A11y Audit):** [`pbakaus/impeccable`](https://github.com/pbakaus/impeccable) (`Tier 3` — heuristic UX/a11y critique and polish).
4. **Rank #4 (Motion Physics):** [`emilkowalski/skills`](https://github.com/emilkowalski/skills) (`Tier 3` — easing, durations, and layout animation discipline).

---

## 1. Semantic Tokens (60-30-10 Balance & WCAG AA)

- **60% Canvas:** `--bg-canvas: #EAE7E1` (Warm Stone Light) / `#1D2127` (Dark Slate)
- **30% Surface/Structure:** `--bg-surface: #EAE7E1` (Light) / `#1D2127` (Dark) with dual neumorphic shadows (`--neu-light` / `--neu-dark`) and subtle `--border-subtle: rgba(15, 23, 42, 0.06)` (Light) / `rgba(255, 255, 255, 0.06)` (Dark)
- **10% Accent:** `--accent-primary: #0F766E` (Deep Architectural Teal — trust & growth), `--accent-amber: #D97706` (RERA/Pending/Highlight)
- **Semantic Status:** `--status-success: #15803D`, `--status-warning: #B45309`, `--status-danger: #B91C1C` (all $\ge 4.5:1$ contrast).

---

## 2. Device Responsiveness Mandate (`375px`, `768px`, `1280px`, `1920px+`)

- **Zero horizontal overflow** (`scrollWidth <= innerWidth`) at all breakpoints.
- **Touch targets:** Minimum `44px × 44px` on mobile/tablet controls.
- **Adaptive Navigation:** Bottom tab bar + slide-over drawer on mobile (`< 768px`); collapsible icon+label sidebar on tablet/desktop (`>= 768px`).
- **Adaptive Pipelines/Tables:** Stacked cards on mobile, multi-column Kanban/tables on desktop (`>= 1024px`).
- **Role-Specific Dashboards:** Dedicated views for Public Marketplace, Buyer/Tenant Portal, Agent CRM, Owner Portal, and Org/Platform Admin (never one generic screen).
