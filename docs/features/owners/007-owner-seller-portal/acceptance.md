# Acceptance Criteria: FEAT-007 (Property Owner & Seller Portal)

- **AC-007-01 (Owner KYC & Mandate Submission):** Given a property owner submitting a new mandate with RERA ID and city/locality, then the listing enters `Pending Verification` scoped to the owner's `organizationId`.
- **AC-007-02 (Valuation Request & Estimate):** Given an owner requesting a valuation estimate for a property, then the system generates an indicative INR range with explicit non-certified-appraisal disclaimer.
- **AC-007-3 (Visit & Commission Visibility):** Given an owner viewing their portfolio, then they see scheduled/completed site visits and transparent commission split percentages for each active mandate.
