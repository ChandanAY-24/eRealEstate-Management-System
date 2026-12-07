# System Architecture (`docs/system-architecture.md`)

> **Track:** `HYBRID` (`SDLC` Transactional Core + `ADLC` AI Services)  
> **MNC Hierarchy:** `Correctness > Simplicity > Maintainability > Performance > Scalability > Extensibility`

---

## 1. High-Level Architecture (Modular Core + Supabase BaaS + Isolated AI)

To avoid premature microservice sprawl while preserving clean domain boundaries, the system uses a **3-Tier Modular Architecture** across staged delivery:

```
┌──────────────────────────────────────────────────────────────────────┐
│  PRESENTATION LAYER (Stage A First)                                  │
│  React + TypeScript + Vite + Tailwind CSS + shadcn/ui                │
│  Zustand (UI State) · TanStack Query (Server State) · RHF + Zod      │
│  Portals: Public Marketplace | Agent CRM | Org/Admin | Owner | Buyer │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ Typed Repository / API Adapters
┌───────────────────────────────▼──────────────────────────────────────┐
│  APPLICATION & DATA LAYER (Stage B/C — Supabase BaaS + Modular API)  │
│  • Supabase Auth (Email/OTP/Google/MFA) + Custom RBAC/ABAC Claims    │
│  • Supabase PostgreSQL + PostGIS + pgvector + Row-Level Security(RLS)│
│  • Supabase Storage (Private Buckets + Signed URLs for Docs/Media)   │
│  • Supabase Edge Functions / Node.js+Express Modular Backend         │
│    (Bookings, Razorpay Webhooks, Workflows, Commission Ledger)       │
└───────────────────────────────┬──────────────────────────────────────┘
                                │ Async Queue / REST Contract
┌───────────────────────────────▼──────────────────────────────────────┐
│  AI INTELLIGENCE LAYER (ADLC — Independently Deployable Python/FastAPI)│
│  • Recommendation Engine (Hybrid Scoring + pgvector Semantic Search) │
│  • NLP & RAG Assistant (Grounded Inventory/Policy Q&A, NL Search)    │
│  • Decision Intelligence (Lead Scoring, Next-Best Action)            │
│  • Predictive ML (AVM Valuation, Forecasting) & CV (Image/FloorPlan) │
└──────────────────────────────────────────────────────────────────────┘
```

### Why Supabase BaaS + Isolated FastAPI AI?
1. **Multi-Tenancy from Day 1:** PostgreSQL **Row-Level Security (RLS)** enforces `organization_id` isolation at the database engine level, complementing application-layer object authorization (BOLA protection).
2. **Stage A → Stage B Velocity:** Stage A runs purely on typed repository interfaces backed by realistic mock data (`src/services/mock/`). Stage B swaps the adapter implementation to Supabase JS client + Edge Functions/API without rewriting UI components.
3. **AI Separation:** Python/FastAPI AI services never mutate financial or booking tables directly; they return scored recommendations, explanations, and citations for the transactional layer or human approval.

---

## 2. Core Data Model (16 Normalized Domains)

Every tenant-owned table includes `organization_id UUID NOT NULL` (with RLS policies), `created_at`, `updated_at`, and `deleted_at` (soft delete where legally permitted).

| Domain | Core Entities |
| :--- | :--- |
| **Identity** | `users`, `roles`, `permissions`, `user_roles`, `sessions`, `api_keys` |
| **Organization** | `organizations`, `branches`, `departments`, `teams`, `subscriptions` |
| **Property** | `properties`, `property_media`, `amenities`, `property_status_history` |
| **Ownership** | `owners`, `property_ownerships`, `ownership_documents` |
| **Projects** | `developers`, `projects`, `project_phases`, `towers`, `floors`, `units` |
| **CRM** | `customers`, `customer_preferences`, `leads`, `lead_sources`, `lead_activities` |
| **Sales** | `deals`, `offers`, `negotiations`, `bookings`, `transactions` |
| **Appointments** | `appointments`, `visits`, `agent_availability` |
| **Rental** | `leases`, `tenants`, `landlords`, `rent_schedules`, `maintenance_requests` |
| **Finance** | `invoices`, `payments`, `refunds`, `commissions`, `payouts`, `expenses` |
| **Documents** | `documents`, `document_versions`, `verifications`, `signatures` |
| **Communication** | `conversations`, `messages`, `call_logs`, `notifications` |
| **Marketing** | `campaigns`, `campaign_leads`, `referrals` |
| **AI** | `recommendations`, `lead_scores`, `valuations`, `model_versions`, `ai_inference_logs` |
| **Operations** | `tasks`, `workflows`, `workflow_executions`, `audit_logs`, `consent_records` |
| **Support** | `tickets`, `feedback`, `reviews`, `complaints` |

---

## 3. External Integration Adapters (India-First)

All external providers sit behind interface adapters so providers can be swapped without touching domain logic:
- **Maps & Geo:** Google Maps / Mapbox + PostGIS
- **Payments:** Razorpay (idempotent order/webhook verification, GST invoicing)
- **Messaging:** WhatsApp Business Cloud API, Indian DLT-compliant SMS Gateway, Resend / Amazon SES
- **Calendar & Video:** Google Calendar, Google Meet / Zoom
- **Storage:** Supabase Storage / Cloudflare R2 (private buckets + signed URLs)
- **AI Providers:** Provider-independent LLM abstraction + `pgvector` embeddings

---

## 4. Security & AI Governance Boundaries

- **OWASP API Top 10:** Object-level authorization (`organization_id`, `branch_id`, `assigned_agent_id`, `owner_id`) checked on every query and Edge Function.
- **Immutable Finance:** `transactions`, `payments`, and `commissions` are append-only; reversals create compensating entries.
- **NIST AI RMF:** Every AI output logs `model_version`, input snapshot, confidence score, and human override status in `ai_inference_logs`.
