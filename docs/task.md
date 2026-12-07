# Task Breakdown (`docs/task.md`)

> **Active Stage:** Phase 1 Planning Complete → Pre-Design / Stage A Preparation  
> **Task Tracker:** `task-tracker/Task-Tracking.xlsx` (local, gitignored)

---

## Phase 1 & Stage A Tasks

| Task ID | Title | Spec / Doc | Status | Definition of Done |
| :--- | :--- | :--- | :--- | :--- |
| `TASK-001` | Establish Product, PRD & Architecture Baseline | `docs/product.md`, `docs/prd.md`, `docs/system-architecture.md` | `IN REVIEW` | All 24 modules, India compliance, Supabase + FastAPI boundaries documented. |
| `TASK-002` | Confirm Design Direction & Install GitHub UI Skills | `docs/design.md` | `PENDING` | Developer confirms 4-Layer Stack; recommended GitHub UI skills installed. |
| `TASK-003` | Scaffold MVP Modular 2.2 Specs (`FEAT-001`–`006`) | `docs/spec.md`, `docs/features/*` | `DONE` | `feature.md`, `acceptance.md`, `test-plan.md` created & `APPROVED` (`APP-MVP-001`). |
| `TASK-004` | Stage A: Initialize React + Vite + Tailwind + shadcn/ui App | `FEAT-001`, `FEAT-002` | `DONE` | App boots cleanly with role-switcher shell, theme tokens, responsive nav. |
| `TASK-005` | Stage A: Public Marketplace & Property Inventory UI | `FEAT-003`, `FEAT-004` | `DONE` | Search, filters, map/grid view, property detail, RERA badge, compare. |
| `TASK-006` | Stage A: Agent CRM, 12-Stage Pipeline & AI Matching UI | `FEAT-005`, `FEAT-006` | `DONE` | Kanban/table lead pipeline, explainable AI property match cards. |
| `TASK-007` | Stage B: Supabase Schema, RLS & Storage Integration | `docs/system-architecture.md` | `DONE` | `APPROVED` specs, PostgreSQL+PostGIS+pgvector migrations, RLS policies (`202612070001_mvp_core_schema.sql`). |
| `TASK-008` | Stage C/D: Auth, BOLA Security, RERA/DPDP & Tests | `docs/prd.md` | `DONE` | `16/16` `AC-*` → `TEST-*` passing (`node --test`), Storage & RLS polish (`202612070002_stage_c_storage_and_rls_polish.sql`) verified. |
| `TASK-009` | Stage A: Mobbin-Style Modern CRM Landing Page (`LandingAuthPage` Redesign) | `docs/design.md`, `FEAT-001`–`FEAT-006` | `DONE` | Product-first Hero + live pipeline preview, Auth modal/drawer, Bento Grid, Role-Tabbed interactive switcher, Pricing (`INR ₹`), FAQ + Final CTA. |
| `TASK-010` | Stage A/C: Role-Separated Multi-Page RBAC, `<RoleRouteGuard>` & Agent CRM POS | `FEAT-001`–`FEAT-006` | `DONE` | `react-router-dom` role-prefixed routes (`/marketplace`, `/agent/*`, `/owner/*`, `/admin/*`, `/platform/*`), `<RoleRouteGuard>` + 403 page, Guest-only sandbox switcher, `/agent/pos` Deal & Token Booking POS. |
| `TASK-011` | Stage A: Property Owner & Seller Portal (`OwnerPortalView`) | `FEAT-007` | `DONE` | Owner KYC status, valuation request estimate (with non-appraisal disclaimer), visit & commission visibility. |
| `TASK-012` | Stage A: Appointment & Visit Management (`VisitManagementView`) | `FEAT-008` | `DONE` | Slot booking with agent conflict guard, consent-based check-in, post-visit feedback & rating. |
| `TASK-013` | Stage A: Sales, Deal & Negotiation Pipeline (`DealsPipelineView`) | `FEAT-010` | `DONE` | Offer/counteroffer rounds, closing checklist guardrail, deterministic brokerage/agent commission split. |
| `TASK-014` | Stage A: Unified Communication Center (`CommsCenterView`) | `FEAT-009` | `DONE` | Multi-channel WhatsApp/Email/SMS/Call thread log with DPDP opt-out guard and channel filtering. |
| `TASK-015` | Stage A: Document & Legal Vault (`DocumentVaultView`) | `FEAT-013` | `DONE` | Private `rera-kyc-vault` metadata, verification audit trail, and org-scoped signed URL generation. |
| `TASK-016` | Stage A: Finance, GST & Commission Ledger (`FinanceLedgerView`) | `FEAT-014` | `DONE` | 18% GST brokerage invoicing, Razorpay payment recording, and agent commission settlement ledger. |
| `TASK-017` | Stage A: Public Landing Pages, Demo Credentials, Maps & Legal Pack | `docs/design.md` | `DONE` | `siteConfig.ts` demo credentials, `WhyChooseUs`, `About`, `Contact` + OpenStreetMap, `Terms`, `Privacy (DPDP)`, `RERA Disclaimer`, `Social Links` & `Copyright`. |
