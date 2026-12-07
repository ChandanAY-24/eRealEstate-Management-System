# eRealEstateMS — AI Real Estate OS

A multi-tenant, role-separated **PropTech SaaS & Real Estate CRM / POS** platform built for Indian real estate workflows (**RERA 2016**, **DPDP Act 2023**, **INR ₹**, **18% GST**, and **Razorpay**).

---

## Architecture & Tech Stack

- **Frontend (`apps/web/`):** React 19, TypeScript, Vite, Tailwind CSS v4, Zustand, React Router (`react-router-dom`), Lucide Icons — styled with **Full Warm Stone Neumorphism** (Light & Dark themes).
- **Backend & Persistence (`supabase/migrations/`):** Supabase BaaS (PostgreSQL, PostGIS, `pgvector`, Row-Level Security via `current_org_id()`, and private Storage buckets `property-media` & `rera-kyc-vault`).
- **Specifications & Governance (`docs/`):** Modular 2.2 feature specs (`docs/features/`), product & PRD baselines (`docs/product.md`, `docs/prd.md`), design tokens (`docs/design.md`), and task tracking (`docs/task.md`).

---

## Role-Separated Portals & Routes

| Role | Base Route | Key Pages |
| :--- | :--- | :--- |
| **Public / Buyer / Tenant** | `/marketplace` | Public Property Discovery (`/marketplace`), AI Property Match (`/marketplace/matches`) |
| **Real Estate Agent (POS)** | `/agent` | 12-Stage CRM Pipeline (`/agent/crm`), Deal & Token Booking POS (`/agent/pos`), Site Visits (`/agent/visits`), Deals & Negotiation (`/agent/deals`), Unified Comms Inbox (`/agent/inbox`), RERA/KYC Vault (`/agent/docs`), Finance & GST (`/agent/finance`), Inventory (`/agent/inventory`) |
| **Property Owner / Seller** | `/owner` | Owner Portfolio & Indicative Valuations (`/owner/listings`), RERA/KYC Vault (`/owner/docs`) |
| **Branch / Org Admin** | `/admin` | Branches & Org Config (`/admin/branches`), CRM, Visits, Deals, Comms, Docs, Finance, IAM/RBAC (`/admin/iam`) |
| **Platform Super Admin** | `/platform` | Global IAM & RBAC+ABAC (`/platform/iam`), Multi-Tenant Orgs (`/platform/orgs`), Owners, Inventory, CRM |

- **Public Marketing & Legal Routes:** `/`, `/about`, `/contact` (with interactive OpenStreetMap branch locator for Bengaluru, Mumbai, Pune, Gurugram, and Kolkata), `/terms`, `/privacy`, `/rera-disclaimer`.
- **RBAC Route Guard:** Unauthorized role URLs are blocked at the router level with a **403 Role Access Denied** screen (`RoleRouteGuard.tsx`).

---

## Implemented Modules (`apps/web/src/repositories/`)

- **FEAT-001:** IAM, Auth & RBAC+ABAC (`rbacRepository.ts`)
- **FEAT-002:** Organization & Branch Management (`rbacRepository.ts`)
- **FEAT-003:** Property Inventory & Lifecycle (`propertyRepository.ts`)
- **FEAT-004:** Public Marketplace & Comparison (`propertyRepository.ts`)
- **FEAT-005:** CRM & 12-Stage Lead Pipeline (`crmRepository.ts`)
- **FEAT-006:** Property Match Scoring Engine (`aiMatchingRepository.ts`)
- **FEAT-007:** Property Owner & Seller Portal (`ownerRepository.ts`)
- **FEAT-008:** Appointment & Site Visit Management (`visitRepository.ts`)
- **FEAT-009:** Unified Communication Center + DPDP Opt-Out (`commsRepository.ts`)
- **FEAT-010:** Sales, Deal & Negotiation Pipeline + Agent Token POS (`dealRepository.ts`)
- **FEAT-013:** RERA & KYC Private Document Vault (`documentRepository.ts`)
- **FEAT-014:** Finance, 18% GST & Commission Ledger (`financeRepository.ts`)

---

## Project Structure

```text
eRealEstateMS/
├── apps/
│   └── web/                    # React + Vite + TypeScript frontend
│       ├── src/
│       │   ├── components/     # Landing, Auth, Shell, Marketplace, CRM, POS, Visits, Deals, Comms, Docs, Finance
│       │   ├── data/           # Mock properties/leads, media & centralized siteConfig.ts
│       │   ├── repositories/   # Typed domain logic + node:test suites
│       │   ├── stores/         # Zustand state stores (app, auth/org, crm, properties)
│       │   └── types/          # Domain & property TypeScript definitions
│       └── .env.example        # Supabase environment template
├── docs/                       # Product, PRD, architecture, design system & Modular 2.2 specs
└── supabase/
    └── migrations/             # PostgreSQL + PostGIS + pgvector + RLS + Storage migrations
```

---

## Getting Started (Local Development)

### 1. Install Dependencies
```bash
pnpm --dir apps/web install
```

### 2. Configure Environment (Optional for Stage A Demo)
Copy `apps/web/.env.example` to `apps/web/.env.local` and add your Supabase URL and publishable key if connecting to live Supabase. Without `.env.local`, the app runs cleanly in Stage A Demo / Guest Sandbox mode.

### 3. Run Development Server
```bash
pnpm --dir apps/web run dev
```

### 4. Build, Lint & Run Unit Tests
```bash
pnpm --dir apps/web run build
pnpm --dir apps/web run lint
node --test apps/web/src/repositories/*.test.ts
```

> **Customizing Demo Business Details:** Edit `apps/web/src/data/siteConfig.ts` to update company legal name, RERA ID, GSTIN, CIN, branch addresses, demo credentials, social links, and copyright.
