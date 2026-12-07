# Acceptance Criteria: FEAT-006 (AI Property Matching)

- **AC-006-01 (NL Requirement Extraction):** Given a natural-language query (e.g., *"3 BHK in Kolkata near metro under ₹75 lakh, furnished with parking"*), then the engine extracts structured parameters (`bhk=3`, `city=Kolkata`, `near=metro`, `max_budget=7500000`, `furnished=true`, `parking=true`).
- **AC-006-02 (Explainable Scoring & Hard Constraints):** Given structured buyer requirements, then returned properties include a `0–100` match score, per-factor breakdown (`B/L/A/M/P`), and never silently exceed the maximum budget without explicit deviation labeling.
- **AC-006-03 (Grounded Inventory Only):** Given any recommendation output, then every recommended property ID, price, and availability status must match live verified inventory (zero hallucinated listings).
