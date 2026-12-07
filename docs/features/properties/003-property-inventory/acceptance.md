# Acceptance Criteria: FEAT-003 (Property Inventory & Lifecycle)

- **AC-003-01 (Property CRUD & Validation):** Given a Listing Manager or Agent, when creating a property with category, type, purpose, area, INR price, location, and RERA/ownership metadata, then a unique Property ID is generated and saved in `Draft` or `Pending Verification` status.
- **AC-003-02 (Lifecycle & History):** Given a verified property, when its status transitions (e.g., `Active` → `Under Negotiation` → `Sold`), then `property_status_history` and price change history record the actor, timestamp, and reason.
- **AC-003-03 (Duplicate Detection):** Given a new listing matching an existing active property's address/coordinates and configuration, then the system flags a potential duplicate before publishing.
