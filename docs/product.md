# Product Vision & Boundaries (`docs/product.md`)

> **Product Name:** AI Real Estate OS (`eRealEstateMS`)  
> **Track:** `HYBRID` (`SDLC` Multi-Tenant SaaS + `ADLC` Specialized AI Services)  
> **Operating Model (v1):** Multi-tenant SaaS architecture from day one, launching v1 with 1 complete organization workflow + public customer marketplace.  
> **Target Geography & Compliance:** India-first (RERA 2016, DPDP Act 2023 & DPDP Rules 2025, GST, INR ₹, Razorpay).

---

## 1. Product Vision

An **AI-Powered E-Real Estate Management System** — a centralized, intelligent, role-based PropTech SaaS platform combining Real Estate CRM, Property Management System (PMS), ERP, AI Recommendation Engine, Sales Automation, Public Marketplace, Document/Transaction Management, and Business Intelligence.

**Core Objective:** Connect property owners, agents, brokers, builders/developers, buyers, tenants, investors, and administrators in one integrated digital ecosystem rather than 24 disconnected CRUD tools.

---

## 2. User Roles (4 Tiers, 24+ Roles)

| Tier | Roles | Primary Focus |
| :--- | :--- | :--- |
| **A. Platform** | Super Admin, Platform Ops Admin, Platform Support, Compliance Admin | SaaS tenants, subscriptions, platform compliance, system health |
| **B. Organization** | Organization Owner, Organization Admin, Branch Manager, Sales Manager, Finance Manager, HR Manager, Marketing Manager, Legal Officer | Multi-branch operations, teams, revenue, approvals, legal/finance |
| **C. Operational** | Real Estate Agent, Senior Agent, Property Manager, Listing Manager, Field Executive, Customer Support Executive, Telecaller, Documentation Executive | Daily leads, inventory, site visits, deals, documentation |
| **D. External** | Property Owner/Seller, Buyer, Tenant, Landlord, Investor, Builder/Developer, Channel Partner, Legal Consultant, Valuation Expert, Financial Partner | Discovery, listings, applications, projects, inspections, financing |

*Access Control Policy:* Every endpoint and query enforces **RBAC + ABAC** (`organization_id`, `branch_id`, assigned agent, ownership, record status, and data sensitivity).

---

## 3. Complete 24-Module Blueprint

1. **M01 — Authentication, Identity & Access Management** (Email/OTP/OAuth, MFA, RBAC+ABAC, sessions, API keys)
2. **M02 — Organization & Business Management** (Multi-tenant orgs, branches, departments, teams, branding, subscriptions)
3. **M03 — Property Inventory & Management** (Residential/Commercial/Plots, media, 360° tours, floor plans, status lifecycle, duplicate detection)
4. **M04 — Property Marketplace & Listing Portal** (Public SEO discovery, map/draw-a-region, filters, compare, favorites, NL/voice/visual search)
5. **M05 — CRM & Customer Relationship Management** (360° customer profiles, multi-channel lead capture, auto-distribution, scoring, 12-stage pipeline)
6. **M06 — AI-Powered Property Recommendation Engine** (Hybrid matching, explainable scoring $0.30B + 0.25L + 0.15A + 0.15M + 0.15P$, NL requirement extraction)
7. **M07 — Property Owner & Seller Management** (KYC, owner portfolio, listing submissions, valuation requests, commission visibility)
8. **M08 — Appointment & Property Visit Management** (Visit booking, agent availability, calendar sync, GPS check-in with consent, feedback)
9. **M09 — Communication & Engagement Center** (Unified inbox: in-app, Email, SMS, WhatsApp Business, call logs, AI message drafting)
10. **M10 — Sales, Deal & Negotiation Management** (Offers/counteroffers, booking/token money, milestones, closing checklist, commissions)
11. **M11 — Rental & Lease Management** (Tenant/landlord onboarding, screening, leases, rent schedules, receipts, maintenance)
12. **M12 — Builder, Developer & Project Management** (Projects, phases, towers, floors, unit inventory matrix, RERA disclosures)
13. **M13 — Document & Legal Management** (Private encrypted vault, signed URLs, KYC/ownership verification, e-signatures, audit trail)
14. **M14 — Finance, Accounting & Commission Management** (Invoices, Razorpay payments, GST, commission splits, payouts, ledger)
15. **M15 — Marketing & Campaign Management** (Campaigns, UTM/lead-source ROI, landing pages, referrals, automated follow-ups)
16. **M16 — Conversational AI & RAG Assistant** (Customer, Agent, and Admin copilots grounded strictly in verified inventory/docs)
17. **M17 — AI Property Valuation & Price Intelligence (AVM)** (Comparable analysis, price/sq.ft, yield, anomaly detection, confidence intervals)
18. **M18 — Computer Vision & Visual Intelligence** (Room classification, quality/blur checks, duplicate image detection, floor plan parsing)
19. **M19 — Geospatial Intelligence & Location Analytics** (PostGIS/Maps, commute/amenity proximity, heatmaps, geo-fencing, territories)
20. **M20 — Customer Self-Service Portal** (Saved searches, visit tracking, offer/booking progress, doc upload, DPDP privacy controls)
21. **M21 — Agent Productivity & Field Operations** (Daily AI work plan, offline-capable field visit capture, targets, commissions)
22. **M22 — Business Intelligence & Analytics** (Role-specific executive, sales, marketing, and operational KPI dashboards)
23. **M23 — Notification, Workflow & Automation Engine** (Event-driven triggers, SLA escalations, custom rules, retries)
24. **M24 — Customer Support, Feedback & Quality Management** (Tickets, SLAs, fraud/suspicious listing reports, ratings, knowledge base)

---

## 4. Explicit Non-Goals & Boundaries (v1 Launch)

- **No disconnected microservices prematurely:** Start with a modular backend + Supabase BaaS (PostgreSQL + RLS + Auth + Storage) and isolated Python/FastAPI AI services.
- **No ungrounded AI claims:** AI assistants MUST NOT invent property availability, prices, amenities, or legal/RERA status; AVM valuations are estimates, never certified appraisals.
- **No automated customer rejection:** AI lead scores assist agents; they never auto-reject buyers/tenants or use protected attributes.
- **No Stage B/C backend before Stage A UI approval:** Stage A delivers a full sensory interactive frontend prototype with typed mock data first.
