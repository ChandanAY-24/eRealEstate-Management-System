# Acceptance Criteria: FEAT-005 (CRM & Lead Pipeline)

- **AC-005-01 (Lead Capture & Deduplication):** Given an inbound inquiry from web or WhatsApp matching an existing phone/email within the same organization, then the system flags/merges the duplicate instead of creating an orphan lead.
- **AC-005-02 (Auto-Assignment & SLA):** Given a new qualified lead, when auto-distribution runs (round-robin or territory), then an available agent is assigned and an overdue SLA timer starts.
- **AC-005-03 (12-Stage Pipeline & Audit):** Given an assigned agent moving a lead across pipeline stages, then the interaction timeline records the stage transition, notes, and next follow-up date.
