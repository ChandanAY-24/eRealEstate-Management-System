# Acceptance Criteria: FEAT-009 (Communication & Engagement Center)

- **AC-009-01 (Unified Multi-Channel Log):** Given an agent sending a message or logging a call for a lead across `WhatsApp`, `Email`, `SMS`, or `Call`, then the thread records the channel, timestamp, actor, and body scoped to `organizationId`.
- **AC-009-02 (DPDP Opt-Out Guard):** Given a lead who has opted out of marketing/WhatsApp outreach, when an agent attempts to send a promotional message on that channel, then delivery is blocked with a DPDP compliance notice.
- **AC-009-03 (Channel Filter & Thread View):** Given an agent or admin viewing the inbox, when filtering by channel, then only matching communication entries render.
