# Acceptance Criteria: FEAT-010 (Sales, Deal & Negotiation Pipeline)

- **AC-010-01 (Offer & Counteroffer Tracking):** Given an active deal, when an agent records a buyer offer or seller counteroffer in INR, then the negotiation log appends the round and updates the current proposed price.
- **AC-010-02 (Closing Checklist & Commission Split):** Given a deal in `Booking` or `Documentation`, when closing milestones are toggled, then completion percentage updates and brokerage commission split (Agency vs. Agent) computes deterministically.
- **AC-010-03 (Stage Guardrail):** Given a deal attempting to move to `Closed Won`, when mandatory closing checklist items (e.g., RERA Verification & Token Paid) are incomplete, then the transition is blocked.
