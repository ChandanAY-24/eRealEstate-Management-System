# Acceptance Criteria: FEAT-008 (Appointment & Visit Management)

- **AC-008-01 (Slot Booking & Conflict Guard):** Given an agent or buyer scheduling a visit for a property and date/time slot, when the same agent already has an overlapping `Scheduled` visit, then the system rejects the double-booking with a conflict error.
- **AC-008-02 (Consent-Based Check-In):** Given a `Scheduled` site visit, when the agent checks in with explicit location consent, then the visit transitions to `Checked In` with a timestamp.
- **AC-008-03 (Post-Visit Feedback):** Given a `Checked In` visit, when completed with a buyer interest rating (`1–5`) and notes, then the visit transitions to `Completed` and records feedback.
