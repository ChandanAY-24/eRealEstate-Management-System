<div align="center">

# 🏛️ eRealEstateMS — AI Real Estate OS

**Multi-Tenant Indian PropTech SaaS · Role-Separated CRM & Deal POS · RERA & DPDP Compliant**

[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06b6d4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres_%2B_RLS-3ecf8e?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)
[![Tests](https://img.shields.io/badge/Tests-33%2F33_Passing-15803d?style=flat-square)](#-verification--testing)

[Role Portals](#-role-separated-portals) · [Modules](#-implemented-modules) · [Quick Start](#-quick-start) · [Database](#-database--rls) · [Testing](#-verification--testing)

</div>

---

## ✨ Highlights

- **Role-Separated Portals (`RBAC + ABAC`):** Dedicated layouts and URL routes for **Buyers**, **Real Estate Agents (CRM + POS)**, **Property Owners**, **Branch Admins**, and **Super Admins** — guarded by [`RoleRouteGuard`](apps/web/src/components/auth/RoleRouteGuard.tsx) (`403` access boundary).
- **Mobbin-Style Landing & Legal Pack:** Product-first interactive hero, Bento capabilities, role switcher, customer satisfaction & public reviews, `INR ₹` pricing, interactive **OpenStreetMap** branch locator (`Bengaluru`, `Mumbai`, `Pune`, `Gurugram`, `Kolkata`), and `/about`, `/contact`, `/terms`, `/privacy`, `/rera-disclaimer`.
- **Full Warm Stone Neumorphism:** Tactile Light (`#EAE7E1`) & Dark (`#1D2127`) design system with Deep Teal (`#0F766E`) and Amber (`#D97706`) accents (`prefers-reduced-motion` compliant).
- **India-First Compliance:** RERA 2016 verification badges, DPDP Act 2023 outreach opt-out guards, 18% GST (`CGST + SGST`) brokerage invoicing, and Razorpay ledger tracking.

---

## 🛡️ Role-Separated Portals

| Role Tier | Base Path | Dedicated Portal & Key Routes |
| :--- | :--- | :--- |
| **Buyer / Tenant** | `/marketplace` | Consumer Top-Nav Portal · Discovery (`/marketplace`), Property Match (`/marketplace/matches`) |
| **Real Estate Agent** | `/agent` | 12-Stage Pipeline (`/agent/crm`), **Deal & Token POS** (`/agent/pos`), Site Visits (`/agent/visits`), Deals (`/agent/deals`), Comms Inbox (`/agent/inbox`), RERA/KYC Vault (`/agent/docs`), Finance & GST (`/agent/finance`), Inventory (`/agent/inventory`) |
| **Property Owner** | `/owner` | Owner Portfolio & Indicative Valuations (`/owner/listings`), RERA/KYC Vault (`/owner/docs`) |
| **Branch / Org Admin** | `/admin` | Branches & Org Config (`/admin/branches`), CRM, Visits, Deals, Comms, Docs, Finance, IAM/RBAC (`/admin/iam`) |
| **Platform Super Admin** | `/platform` | Global IAM & Tenants (`/platform/iam`), Orgs (`/platform/orgs`), Owners, Inventory, CRM |

---

## 🧩 Implemented Modules

| Spec ID | Module | Repository & Tests |
| :--- | :--- | :--- |
| `FEAT-001` | IAM, Auth & RBAC+ABAC | `apps/web/src/repositories/rbacRepository.ts` |
| `FEAT-002` | Organization & Branch Management | `apps/web/src/repositories/rbacRepository.ts` |
| `FEAT-003` | Property Inventory & Lifecycle | `apps/web/src/repositories/propertyRepository.ts` |
| `FEAT-004` | Public Marketplace & Comparison | `apps/web/src/repositories/propertyRepository.ts` |
| `FEAT-005` | CRM & 12-Stage Lead Pipeline | `apps/web/src/repositories/crmRepository.ts` |
| `FEAT-006` | Property Match Scoring Engine | `apps/web/src/repositories/aiMatchingRepository.ts` |
| `FEAT-007` | Property Owner & Seller Portal | `apps/web/src/repositories/ownerRepository.ts` |
| `FEAT-008` | Appointment & Site Visit Management | `apps/web/src/repositories/visitRepository.ts` |
| `FEAT-009` | Unified Comms Center + DPDP Opt-Out | `apps/web/src/repositories/commsRepository.ts` |
| `FEAT-010` | Deals, Negotiation & Agent Token POS | `apps/web/src/repositories/dealRepository.ts` |
| `FEAT-013` | RERA & KYC Private Document Vault | `apps/web/src/repositories/documentRepository.ts` |
| `FEAT-014` | Finance, 18% GST & Commission Ledger | `apps/web/src/repositories/financeRepository.ts` |

---

## 🚀 Quick Start

```bash
# 1. Install frontend dependencies
pnpm --dir apps/web install

# 2. (Optional) Configure Supabase for Stage B/C live mode
# Without .env.local, the app runs in Stage A Interactive Sandbox mode
cp apps/web/.env.example apps/web/.env.local

# 3. Start development server
pnpm --dir apps/web run dev
```

> **Customize Demo Business Details:** Update [`apps/web/src/data/siteConfig.ts`](apps/web/src/data/siteConfig.ts) to swap company legal name, RERA ID, GSTIN, CIN, branch coordinates, demo login credentials, social links, and copyright.

---

## 🗄️ Database & RLS

Migrations live in [`supabase/migrations/`](supabase/migrations/):

- `202612070001_mvp_core_schema.sql` (+ `.down.sql`) — Multi-tenant `organizations`, `branches`, `user_profiles`, `properties` (PostGIS + `pgvector`), `property_status_history`, `leads`, and `current_org_id()` RLS policies.
- `202612070002_stage_c_storage_and_rls_polish.sql` (+ `.down.sql`) — Private `property-media` and `rera-kyc-vault` storage buckets with org-scoped RLS and `(SELECT auth.uid())` initplan optimization.

---

## ✅ Verification & Testing

```bash
# TypeScript check + production Vite build
pnpm --dir apps/web run build

# Oxlint static analysis
pnpm --dir apps/web run lint

# Repository unit tests (33 tests across 12 suites)
node --test apps/web/src/repositories/*.test.ts
```

---

<details>
<summary>📁 <strong>Project Structure</strong></summary>

```text
eRealEstateMS/
├── apps/web/
│   ├── src/
│   │   ├── components/     # landing, auth, shell, marketplace, crm, pos, owners, appointments, deals, communications, documents, finance
│   │   ├── data/           # mockProperties, mockLeads, landingMedia, siteConfig
│   │   ├── repositories/   # typed domain logic + *.test.ts suites
│   │   ├── stores/         # Zustand stores (app, auth/org, crm, properties)
│   │   └── types/          # domain & property TypeScript definitions
│   └── .env.example
├── docs/                   # product.md, prd.md, design.md, spec.md, task.md & Modular 2.2 specs
└── supabase/migrations/    # PostgreSQL + PostGIS + pgvector + RLS + Storage SQL
```

</details>
