# Acceptance Criteria: FEAT-013 (Document & Legal Vault)

- **AC-013-01 (Private Vault Upload & Org Scope):** Given an owner or agent uploading a RERA/KYC document, then it is stored with `bucket: 'rera-kyc-vault'`, `organizationId`, and initial status `Pending Review`.
- **AC-013-02 (Verification & Audit Trail):** Given an admin verifying or rejecting a document, then `status` updates and an audit entry records actor, action, and timestamp.
- **AC-013-03 (Time-Bounded Signed URL):** Given an authorized user requesting document access, then a signed URL with explicit expiry (`expiresInSeconds <= 3600`) is generated; cross-org access is denied.
