# FEAT-001: IAM, Authentication & RBAC+ABAC

- **Module:** M01 — Authentication, Identity & Access Management (`REQ-001`)
- **Status:** `APPROVED` | **Approval reference:** [`APP-MVP-001`](../../../approvals/APP-MVP-001.md) | **Phase:** Phase 1 | **Priority:** P0 (MVP)

## Summary
Multi-tenant identity and access control supporting Email/Password, Mobile OTP, Google OAuth, MFA for privileged roles, and combined **RBAC + ABAC** (`organization_id`, `branch_id`, `assigned_agent_id`, `owner_id`, record sensitivity).

## Key Capabilities
- Role-based onboarding across 4 tiers (Platform, Organization, Operational, External).
- Organization invitation & custom role/permission matrix.
- Session & active-device management, login security logs, account lockout.
- Stage A: Role-switcher simulation in UI; Stage B/C: Supabase Auth + RLS + JWT custom claims.
