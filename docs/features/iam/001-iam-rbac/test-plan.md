# Test Plan: FEAT-001 (IAM & RBAC+ABAC)

| Test ID | Maps To | Type | Verification Method |
| :--- | :--- | :--- | :--- |
| `TEST-001-01` | `AC-001-01` | Integration | Verify Stage A role switcher & Stage B Supabase Auth login/OTP/OAuth flows. |
| `TEST-001-02` | `AC-001-02` | Security/RLS | Cross-tenant & cross-agent object-level access tests return `403`/empty RLS result. |
| `TEST-001-03` | `AC-001-03` | Integration | Privileged role login without MFA challenge fails protected route access. |
