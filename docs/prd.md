# Product Requirements Document (`docs/prd.md`)

> **Source of Truth:** Derived from [my-prompts-guide/001-Overalldetails.md](../my-prompts-guide/001-Overalldetails.md) and [product.md](product.md).  
> **Status:** `DRAFT` — Pending Developer Review.

---

## 1. Functional Requirements (`REQ-001` – `REQ-024`)

| ID | Module | Core Requirement Summary | MVP Priority |
| :--- | :--- | :--- | :--- |
| `REQ-001` | M01 IAM & RBAC | Multi-auth (Email/OTP/Google/MFA), custom RBAC+ABAC policies, session/device tracking, API keys. | **P0 (MVP)** |
| `REQ-002` | M02 Org & Branch | Multi-tenant orgs, branches, departments, teams, white-label/branding, subscription tiers. | **P0 (MVP)** |
| `REQ-003` | M03 Property Inventory | Full property CRUD, 10-state lifecycle (`Draft`→`Sold`/`Rented`), media/360°/floor plans, duplicate check. | **P0 (MVP)** |
| `REQ-004` | M04 Marketplace | Public SEO portal, map + draw-a-region search, filters, compare, favorites, NL/voice/visual discovery. | **P0 (MVP)** |
| `REQ-005` | M05 CRM & Leads | 360° customer profiles, multi-channel lead capture, round-robin/territory assignment, 12-stage pipeline. | **P0 (MVP)** |
| `REQ-006` | M06 AI Matching | Hybrid property recommendation with explainable weighted score & hard-constraint respect. | **P0 (MVP)** |
| `REQ-007` | M07 Owner/Seller | Owner KYC, portfolio dashboard, listing submission/approval, valuation requests, commission view. | **P1** |
| `REQ-008` | M08 Appointments | Visit booking, agent availability, calendar sync, GPS check-in (with consent), post-visit feedback. | **P0 (MVP)** |
| `REQ-009` | M09 Communication | Unified customer-agent-internal inbox (Email, SMS, WhatsApp Business, call logs, AI drafts). | **P1** |
| `REQ-010` | M10 Sales & Deals | Offer/counteroffer negotiation, booking/token tracking, closing checklist, deal approval, commissions. | **P0 (MVP)** |
| `REQ-011` | M11 Rentals & Leases | Tenant/landlord onboarding, screening, lease lifecycle, rent schedules, receipts, maintenance. | **P2** |
| `REQ-012` | M12 Builder Projects | Projects, phases, towers, floors, unit inventory matrix, construction progress, RERA disclosures. | **P2** |
| `REQ-013` | M13 Documents & Legal | Encrypted private vault, signed URLs, KYC/title verification, versioning, e-sign workflows. | **P1** |
| `REQ-014` | M14 Finance & GST | Invoices, Razorpay payments, GST/taxation, immutable ledger, agent commission splits & payouts. | **P1 (Basic MVP)** |
| `REQ-015` | M15 Marketing | Campaign attribution, UTM/CPL/CPA tracking, referral programs, automated drip follow-ups. | **P2** |
| `REQ-016` | M16 Conversational RAG | Customer, Agent, and Admin AI assistants grounded in live tenant inventory & approved docs. | **P1 (Basic MVP)** |
| `REQ-017` | M17 AI Valuation (AVM) | Comparable price/sq.ft estimation, rental yield, anomaly alerts, confidence intervals + disclaimers. | **P2** |
| `REQ-018` | M18 Computer Vision | Room classification, blur/quality validation, duplicate image detection, floor plan room extraction. | **P2** |
| `REQ-019` | M19 Geospatial AI | PostGIS proximity (metro, schools, hospitals), travel time, locality price heatmaps, agent geo-fencing. | **P1** |
| `REQ-020` | M20 Customer Portal | Self-service dashboard for saved listings, visits, offers, doc upload, payments, DPDP rights. | **P0 (MVP)** |
| `REQ-021` | M21 Agent Field Ops | Mobile-first daily plan, assigned leads/visits, offline capture + sync, target/commission tracker. | **P1** |
| `REQ-022` | M22 BI & Analytics | Role-tailored dashboards (Executive, Sales, Marketing, Operations) + exportable reports. | **P0 (MVP)** |
| `REQ-023` | M23 Automation Engine | Event-driven rules (lead SLA escalation, visit reminders, payment alerts) with retry & logs. | **P0 (Basic MVP)** |
| `REQ-024` | M24 Support & Quality | Support tickets, SLA tracking, fraud/suspicious listing reports, ratings, knowledge base. | **P2** |

---

## 2. Non-Functional Requirements (`NFR-001` – `NFR-008`)

- **`NFR-001` Multi-Tenant Isolation & BOLA:** Every tenant record carries `organization_id`. Enforce PostgreSQL Row-Level Security (RLS) + object-level authorization on every endpoint (OWASP API Security Top 10).
- **`NFR-002` India Regulatory Compliance:**
  - **RERA (2016):** Support project/agent RERA registration IDs, validity/expiry alerts, promoter disclosures, and state-level rule configs.
  - **DPDP Act (2023) & Rules (2025):** Explicit purpose-based consent records, privacy notices, consent withdrawal, data access/correction/erasure workflows, and breach response logs.
- **`NFR-003` Financial & Audit Integrity:** Database transactions with idempotency keys for bookings/payments; immutable financial ledger; audit logs for all sensitive reads/writes.
- **`NFR-004` Security & File Hygiene:** TLS in transit, encryption at rest, private bucket storage with short-lived signed URLs, MIME/size validation + malware scanning for uploads, rate limiting, CSRF/XSS/SQLi protection.
- **`NFR-005` AI Safety & Governance (NIST AI RMF):** Grounded RAG with source citations, zero hallucinated prices/availability, human-in-the-loop for high-impact decisions, fairness checks on recommendations/lead scoring, inference logging.
- **`NFR-006` Performance & Web Vitals:** Marketplace LCP $\le 2.5\text{s}$, INP $\le 200\text{ms}$, CLS $\le 0.1$; API p95 $< 300\text{ms}$ for standard queries.
- **`NFR-007` Accessibility & Responsiveness:** WCAG 2.1 AA contrast ($\ge 4.5:1$ body text), keyboard navigation, $\ge 44\text{px}$ touch targets, zero horizontal overflow across `375px`, `768px`, `1280px`, and `1920px+`.
- **`NFR-008` Observability & `logs/` Hygiene:** Structured logs in `logs/*.log` with PII/token redaction; OpenTelemetry/Sentry readiness; health checks.
