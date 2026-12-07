# Project Memory & Checkpoints (`docs/memory.md`)

## Global Verified State
- **Date:** `2026-12-07`
- **Framework Mode:** `SDLC` (`.sdd-vibe.json`), Hybrid `SDLC` + `ADLC` architecture.
- **Operating Model:** Multi-tenant SaaS from day one, launching v1 with 1 complete organization workflow + public marketplace.
- **Geography & Compliance:** India-first (RERA 2016, DPDP Act 2023 & Rules 2025, INR ₹, Razorpay, GST).
- **Spec Format:** Modular 2.2 (`docs/features/<module>/NNN-name/{feature,acceptance,test-plan}.md`).

## Architecture & Domain Lane
- **Frontend (Stage A):** `React + TypeScript + Vite + Tailwind CSS + shadcn/ui` (Zustand, TanStack Query, RHF + Zod) backed by typed mock repositories.
- **Backend (Stage B/C):** Supabase BaaS (`PostgreSQL + PostGIS + pgvector + RLS + Auth + Storage`) + Edge Functions / modular API.
- **AI Services (ADLC):** Isolated `Python + FastAPI` services (Recommendation, Lead Scoring, Conversational RAG, AVM, CV, Geospatial).
- **Locked Stage A Decisions (`2026-12-07`):**
  1. `docs/design.md` `LOCKED`: **Full Warm Stone Neumorphism** (`#EAE7E1` light / `#1D2127` dark) + Deep Teal (`#0F766E`) & Amber (`#D97706`) with Light/Dark toggle.
  2. GitHub UI/UX Skills: `pbakaus/impeccable`, `nextlevelbuilder/ui-ux-pro-max-skill`, `vercel-labs/agent-skills`.
  3. Stage A Scope: `FEAT-001` to `FEAT-006`, 5-persona Role-Switcher (`Public Buyer/Tenant`, `Real Estate Agent`, `Property Owner/Seller`, `Branch/Org Admin`, `Super Admin`), `apps/web/` (`pnpm`), multi-city Indian metro dataset, `React-Leaflet` maps, `localStorage` mock repositories with Reset button, and deterministic TypeScript AI scoring engine ($0.30B + 0.25L + 0.15A + 0.15M + 0.15P$) + NL parser.
- **Phase Prioritization Decision (`2026-12-07`):**
  - **Non-AI Core Features First:** Prioritize deterministic SDLC Real Estate, CRM, Visit, Deal, Comms, Docs, Finance/GST, Rentals, and Portal workflows (`FEAT-007`–`FEAT-015`, `FEAT-020`–`FEAT-024`) before deploying AI/ML services (`M06` AI Matching, `M16` RAG, `M17` AVM, `M18` Computer Vision, `M19` Geospatial AI).
