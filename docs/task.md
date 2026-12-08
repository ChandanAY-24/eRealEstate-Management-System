# Task Breakdown (`docs/task.md`)

> **Active Stage:** Phase 1 Planning Complete → Pre-Design / Stage A Preparation  
> **Task Tracker:** `task-tracker/Task-Tracking.xlsx` (local, gitignored)

---

## Phase 1 & Stage A Tasks

| Task ID | Title | Spec / Doc | Status | Definition of Done |
| :--- | :--- | :--- | :--- | :--- |
| `TASK-001` | Establish Product, PRD & Architecture Baseline | `docs/product.md`, `docs/prd.md`, `docs/system-architecture.md` | `DONE` | All 24 modules, India compliance, Supabase + FastAPI boundaries documented. |
| `TASK-002` | Confirm Design Direction & Install GitHub UI Skills | `docs/design.md` | `DONE` | Developer confirmed 4-Layer Stack (`LOCKED`); recommended GitHub UI skills installed. |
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
| `TASK-018` | Stage A UX Polish Wave 1: Core Primitives, Toasts, Skeletons & Toggles | `docs/design.md`, `002-design-effects.md` | `DONE` | `3D Press`/`Morph`/`Shimmer` `NeuButton`, global `Slide In`/`Stacked`/`Undo` toast system, `Skeleton` & `Dot Waves` loaders, `Day & Night`/`Morph Check` `role="switch"` toggles. |
| `TASK-019` | Stage A UX Polish Wave 2: Navigation, Search & Command Palette (`Cmd+K`) | `docs/design.md`, `002-design-effects.md` | `DONE` | `Command Palette` (`Cmd+K`/`Ctrl+K`) in `AppShell`, `Hamburger Morph` + `Slide Drawer`, `Rotating Hint` + `Glow Border` in `AiMatchingView` & `HeroProductPreview`. |
| `TASK-020` | Stage A UX Polish Wave 3: Landing, Auth, Pricing, Reviews & 404 | `docs/design.md`, `002-design-effects.md` | `DONE` | `Fade Up` + `Number Counter`, `Lift Shadow`/`Image Zoom`/`Reveal Info`, `Marker Highlight` + `Gradient Sweep` + `Underline Draw`, `Popular Glow`, and Neumorphic `404` (`NotFoundView`). |
| `TASK-021` | Stage A UX Polish Wave 4: CRM Dashboards, Empty States, Forms & Popups | `docs/design.md`, `002-design-effects.md` | `DONE` | `SaaS Revenue` + `NeuSparkline` + `NeuDonutChart` in `FinanceLedgerView`, `Bar Grow` funnel in `CrmPipelineView`, `Drop Zone` in `DocumentVaultView`, and `ToastProvider` feedback. |
| `TASK-022` | Stage A: Customer Self-Service & DPDP Portal (`CustomerPortalView`) | `FEAT-020` | `DONE` | Saved searches, visit & booking milestone tracker, and DPDP Act 2023 consent/export/erasure controls with `TEST-020-01..03`. |
| `TASK-023` | Stage A: Notification, Workflow & Automation Engine (`AutomationWorkflowsView`) | `FEAT-023` | `DONE` | Org-scoped workflow rules (`NeuSwitch`), event trigger simulator, live execution log, and retry handling with `TEST-023-01..03`. |
| `TASK-024` | Stage A: Business Intelligence & KPI Dashboards (`BiAnalyticsView`) | `FEAT-022` | `DONE` | Executive KPI Sparklines, Bar Grow branch comparison, Donut Fill source attribution, and SLA leaderboard with `TEST-022-01..03`. |
| `TASK-025` | Stage A: Rental & Lease Management (`RentalLeaseView`) | `FEAT-011` | `DONE` | Lease agreements, monthly INR rent schedule receipts, and maintenance ticket lifecycle with `TEST-011-01..03`. |
| `TASK-026` | Stage A: Builder & Project Unit Inventory (`BuilderProjectsView`) | `FEAT-012` | `DONE` | RERA project disclosures, tower/floor unit matrix, and double-booking guard with `TEST-012-01..03`. |
| `TASK-027` | Stage A: Conversational AI & RAG Assistant (`ConversationalRagView`) | `FEAT-016` | `DONE` | Role-aware Customer/Agent/Admin copilot strictly grounded in live Active inventory & RERA/DPDP policy with `TEST-016-01..03`. |
| `TASK-028` | Stage A: Marketing & Campaign Attribution (`MarketingCampaignsView`) | `FEAT-015` | `DONE` | UTM campaign tracking, CPL, and deterministic ROI % with `TEST-015-01..02`. |
| `TASK-029` | Stage A: AI Property Valuation AVM (`AvmValuationView`) | `FEAT-017` | `DONE` | Comparable INR bounds, yield %, and mandatory non-appraisal disclaimer with `TEST-017-01..02`. |
| `TASK-030` | Stage A: Computer Vision & Floor Plan AI (`ComputerVisionView`) | `FEAT-018` | `DONE` | Room classification, blur/quality scoring, and duplicate hash detection with `TEST-018-01..02`. |
| `TASK-031` | Stage A: Geospatial Intelligence (`GeospatialAnalyticsView`) | `FEAT-019` | `DONE` | Haversine metro proximity and locality price/sq.ft heatmap with `TEST-019-01..02`. |
| `TASK-032` | Stage A: Agent Productivity & Field Ops (`FieldOpsView`) | `FEAT-021` | `DONE` | Offline-capable visit capture queue, sync, and monthly target attainment with `TEST-021-01..02`. |
| `TASK-033` | Stage A: Customer Support & Fraud Reports (`SupportQualityView`) | `FEAT-024` | `DONE` | Support tickets, SLA routing, and suspicious listing triage with `TEST-024-01..02`. |
| `TASK-034` | Stage B: Supabase PostgreSQL + RLS Schema (`FEAT-007`–`024`) | `APP-STAGE-B-001` | `DONE` | `202612080001_stage_b_modules_007_024.sql` (+ `.down.sql`) covering 26 tenant-scoped tables & RLS policies. |
| `TASK-035` | Stage B: Isolated FastAPI AI Services (`M06`, `M16`–`M19`) | `docs/system-architecture.md` | `DONE` | Verified `.venv` (`fastapi 0.165.2`, `uvicorn 0.56.0`, `pydantic 2.14.4`), added `CORSMiddleware` in `services/ai/app/main.py`, and passed `8/8` contract tests (`services/ai/tests/test_ai_contracts.py`). |
| `TASK-036` | Stage A: Animated Motion Graphics & Live 3D Luxury Real Estate Landing Redesign | `docs/design.md`, `FEAT-004` | `DONE` | Added `three` procedural 3D luxury sky-villa viewport (`LuxuryVilla3DScene.tsx`), 3D projected hotspots, `LuxuryShowcaseCarousel.tsx`, blueprint & marquee motion graphics, and verified `build` + `lint`. |
