# Test Plan: FEAT-013 (Document & Legal Vault)

| Test ID | Maps To | Type | Verification Method |
| :--- | :--- | :--- | :--- |
| `TEST-013-01` | `AC-013-01` | Unit | Create vault record and verify `rera-kyc-vault` + `Pending Review`. |
| `TEST-013-02` | `AC-013-02` | Unit | Transition document to `Verified` and assert audit log entry. |
| `TEST-013-03` | `AC-013-03` | Unit | Verify signed URL generation for same org and `403` denial for cross-org. |
