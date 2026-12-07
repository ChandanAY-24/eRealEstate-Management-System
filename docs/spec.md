# Master Specification Index (`docs/spec.md`)

> **Framework Mode:** `SDLC` (Hybrid `SDLC` + `ADLC`) | **Spec Format:** `Modular 2.2` (`docs/features/<module>/NNN-name/{feature,acceptance,test-plan}.md`)

---

## 1. Complete 24-Module Feature Specification Registry

| Spec ID | Module | Phase | Priority | Status | Location |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `FEAT-001` | M01 IAM, Auth & RBAC+ABAC | Phase 1 | P0 (MVP) | `APPROVED` (`APP-MVP-001`) | [001-iam-rbac](features/iam/001-iam-rbac/feature.md) |
| `FEAT-002` | M02 Organization & Branch Management | Phase 1 | P0 (MVP) | `APPROVED` (`APP-MVP-001`) | [002-org-branch-management](features/organization/002-org-branch-management/feature.md) |
| `FEAT-003` | M03 Property Inventory & Lifecycle | Phase 2 | P0 (MVP) | `APPROVED` (`APP-MVP-001`) | [003-property-inventory](features/properties/003-property-inventory/feature.md) |
| `FEAT-004` | M04 Public Marketplace & Discovery | Phase 2 | P0 (MVP) | `APPROVED` (`APP-MVP-001`) | [004-public-marketplace](features/marketplace/004-public-marketplace/feature.md) |
| `FEAT-005` | M05 CRM & Lead Pipeline | Phase 3 | P0 (MVP) | `APPROVED` (`APP-MVP-001`) | [005-crm-lead-management](features/crm/005-crm-lead-management/feature.md) |
| `FEAT-006` | M06 AI Property Recommendation Engine | Phase 5 | P0 (MVP) | `APPROVED` (`APP-MVP-001`) | [006-ai-property-matching](features/ai-matching/006-ai-property-matching/feature.md) |
| `FEAT-007` | M07 Property Owner & Seller Portal | Phase 2 | P1 | `DRAFT` | [007-owner-seller-portal](features/owners/007-owner-seller-portal/feature.md) |
| `FEAT-008` | M08 Appointment & Visit Management | Phase 3 | P0 (MVP) | `DRAFT` | [008-visit-management](features/appointments/008-visit-management/feature.md) |
| `FEAT-009` | M09 Communication & Engagement Center | Phase 4 | P1 | `DRAFT` | [009-comms-center](features/communications/009-comms-center/feature.md) |
| `FEAT-010` | M10 Sales, Deal & Negotiation Pipeline | Phase 3 | P0 (MVP) | `DRAFT` | [010-sales-deal-pipeline](features/deals/010-sales-deal-pipeline/feature.md) |
| `FEAT-011` | M11 Rental & Lease Management | Phase 4 | P2 | `PLANNED` | `docs/features/rentals/011-rental-lease-management/` |
| `FEAT-012` | M12 Builder, Developer & Project Inventory | Phase 4 | P2 | `PLANNED` | `docs/features/projects/012-builder-projects/` |
| `FEAT-013` | M13 Document & Legal Vault (RERA/KYC) | Phase 4 | P1 | `DRAFT` | [013-document-legal-vault](features/documents/013-document-legal-vault/feature.md) |
| `FEAT-014` | M14 Finance, GST & Commission Ledger | Phase 4 | P1 | `DRAFT` | [014-finance-commissions](features/finance/014-finance-commissions/feature.md) |
| `FEAT-015` | M15 Marketing & Campaign Attribution | Phase 7 | P2 | `PLANNED` | `docs/features/marketing/015-marketing-campaigns/` |
| `FEAT-016` | M16 Conversational AI & RAG Assistant | Phase 5 | P1 | `PLANNED` | `docs/features/ai-rag/016-conversational-rag/` |
| `FEAT-017` | M17 AI Property Valuation (AVM) | Phase 6 | P2 | `PLANNED` | `docs/features/ai-valuation/017-avm-valuation/` |
| `FEAT-018` | M18 Computer Vision & Floor Plan AI | Phase 6 | P2 | `PLANNED` | `docs/features/ai-vision/018-computer-vision/` |
| `FEAT-019` | M19 Geospatial Intelligence & Analytics | Phase 6 | P1 | `PLANNED` | `docs/features/geospatial/019-geospatial-analytics/` |
| `FEAT-020` | M20 Customer Self-Service & DPDP Portal | Phase 4 | P0 (MVP) | `PLANNED` | `docs/features/customer-portal/020-customer-self-service/` |
| `FEAT-021` | M21 Agent Productivity & Field Ops | Phase 4 | P1 | `PLANNED` | `docs/features/field-ops/021-agent-field-ops/` |
| `FEAT-022` | M22 Business Intelligence & KPI Dashboards | Phase 7 | P0 (MVP) | `PLANNED` | `docs/features/analytics/022-bi-analytics/` |
| `FEAT-023` | M23 Notification & Workflow Automation | Phase 4 | P0 (MVP) | `PLANNED` | `docs/features/automation/023-workflow-automation/` |
| `FEAT-024` | M24 Customer Support & Fraud Reports | Phase 4 | P2 | `PLANNED` | `docs/features/support/024-support-quality/` |

---

## Lifecycle Rules
- `PLANNED`: Indexed in master blueprint; Modular 2.2 folder scaffolded when entering active phase.
- `PROTOTYPE` / `DRAFT`: Stage A UI discovery & exploration.
- `IN REVIEW` → `APPROVED`: Required before Stage B+ Supabase/Backend, DB, or Auth implementation.
- Changes to `APPROVED` specs require `/change-request-ca-agent`.
