# Acceptance Criteria: FEAT-001 (IAM & RBAC+ABAC)

- **AC-001-01 (Auth Flows):** Given an unauthenticated user, when they register or log in via Email/Password, Mobile OTP, or Google OAuth, then a scoped session is issued with their active `organization_id` and `role`.
- **AC-001-02 (BOLA / Tenant Isolation):** Given an Agent in Organization A, when they request a property or lead belonging to Organization B (or an unassigned branch/record), then the system denies access (`403 Forbidden` / RLS block).
- **AC-001-03 (MFA for Privileged Roles):** Given a Platform Admin, Organization Owner, or Finance Manager, when accessing sensitive financial or tenant controls, then MFA verification is enforced.
