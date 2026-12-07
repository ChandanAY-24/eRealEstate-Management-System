# Project Plan (`docs/plan.md`)

> **Framework Mode:** `SDLC` (Hybrid `SDLC` + `ADLC` AI Services) | **Updated:** `2026-12-07`  
> **Source Blueprint:** [my-prompts-guide/001-Overalldetails.md](../my-prompts-guide/001-Overalldetails.md)

---

## 1. Domain & Problem Statement
- **Goal:** Build **AI Real Estate OS (`eRealEstateMS`)** — a multi-tenant, role-based, India-first PropTech SaaS platform unifying Property Inventory, Public Marketplace, CRM/Lead Pipeline, Appointments, Deals, Finance/Commissions, Rentals, Builder Projects, Documents, and 6 specialized AI Engines.
- **Operating Model (v1):** Multi-tenant schema & RLS from day one, launching v1 with 1 complete organization workflow + public customer marketplace.
- **Compliance Baseline:** India RERA (2016), DPDP Act (2023) & DPDP Rules (2025), GST/Razorpay, OWASP API Security Top 10 (BOLA), NIST AI RMF.
- **Non-Goals:** No premature microservices; no ungrounded AI claims (invented prices/availability/legal status); no automated lead/customer rejection; no Stage B backend before Stage A UI approval.

---

## 2. System Design (HLD / LLD Summary)
- **Frontend (Stage A):** `React + TypeScript + Vite + Tailwind CSS + shadcn/ui` (Zustand, TanStack Query, React Hook Form + Zod) with typed mock repository adapters `[VERIFIED: my-prompts-guide/001-Overalldetails.md]`.
- **Backend & Persistence (Stage B/C):** **Supabase BaaS** (`PostgreSQL + PostGIS + pgvector + RLS + Auth + Storage`) + Modular Edge Functions / Node.js+Express API for transactional workflows (Bookings, Razorpay, Commissions) `[ASSUMPTION — Supabase chosen by developer for Stage B]`.
- **AI Intelligence (ADLC):** Independently deployable `Python + FastAPI` services (Hybrid Recommendation, Lead Scoring, Conversational RAG, AVM Valuation, Computer Vision, Geospatial AI) `[VERIFIED: my-prompts-guide/001-Overalldetails.md]`.
- **Data Flow:** `Request → Schema Validation (Zod) → AuthN + Tenant/Object AuthZ (RBAC+ABAC/RLS) → Domain Service / Transaction → Persistence + Audit Log → Response`.

### Architectural Options & Trade-Offs Evaluated
1. **Option 1 (Selected): Modular Core + Supabase BaaS (PostgreSQL/RLS) + Isolated FastAPI AI Services**
   - *Pros:* Enforces `organization_id` RLS from day 1, accelerates Stage B/C auth & storage, avoids microservice sprawl while isolating Python AI/ML inference.
   - *Cons:* Requires clean repository adapter boundaries in Stage A so mock data swaps cleanly to Supabase.
2. **Option 2 (Rejected): Custom Node.js Microservices + Separate Auth/Storage**
   - *Pros:* Full infrastructure control.
   - *Cons:* Fails MNC 3-Question Rule for v1 (unnecessary operational complexity and slower Stage B delivery).
3. **Option 3 (Rejected): Single-Tenant Monolith Without `organization_id` Isolation**
   - *Pros:* Slightly faster initial queries.
   - *Cons:* High refactoring cost and security risk when onboarding multiple agencies `[VERIFIED: my-prompts-guide/001-Overalldetails.md#L2092]`.

---

## 3. Complete 7-Phase Enterprise Roadmap (24 Modules)

| Phase | Modules Covered | Deliverable |
| :--- | :--- | :--- |
| **Phase 1: Foundation** | M01 IAM/RBAC, M02 Org/Branch | Multi-tenant shell, RBAC+ABAC, audit logs, core UI design system |
| **Phase 2: Inventory & Marketplace** | M03 Property, M04 Marketplace, M07 Owner | Verified property inventory, media, owner portal, public search & map |
| **Phase 3: CRM & Sales** | M05 CRM/Leads, M08 Appointments, M10 Deals | Lead pipeline, auto-assignment, visit scheduling, offer/booking flow |
| **Phase 4: Business Ops** | M09 Comms, M11 Rentals, M12 Builder Projects, M13 Docs, M14 Finance, M20 Portal, M21 Field Ops, M23 Automation, M24 Support | Full operational ERP, Razorpay/GST, RERA docs, leases, workflows |
| **Phase 5: AI Intelligence** | M06 AI Matching, M16 RAG Assistant | Explainable recommendations, NL search, grounded customer/agent/admin RAG |
| **Phase 6: Advanced AI** | M17 AVM Valuation, M18 Computer Vision, M19 Geospatial AI | Price intelligence, floor plan/room CV, PostGIS heatmaps & proximity |
| **Phase 7: Enterprise Scale** | M15 Marketing, M22 BI Analytics + SaaS Scaling | Executive/branch BI, campaign ROI, load testing, DR, observability |

---

## 4. Staged Engineering Execution
- [ ] **Stage A:** Frontend-First Sensory Demo (`PROTOTYPE` → `DRAFT`) — Install recommended UI/UX GitHub skills, lock `docs/design.md`, build interactive multi-role UI (`:3000` / `:5173`) with mock data.
- [ ] **Stage B:** Backend Integration & Persistence (`APPROVED` specs required) — Supabase PostgreSQL + PostGIS + pgvector schema, RLS, Storage, FastAPI AI services.
- [ ] **Stage C:** Auth, RBAC/ABAC, Security & Compliance Hardening — Supabase Auth/MFA, BOLA checks, RERA/DPDP consent workflows, Razorpay webhooks.
- [ ] **Stage D:** Automated Tests (`AC-*` → `TEST-*`), Performance/A11y QA, CI/CD & Release Gate.
