# Acceptance Criteria: FEAT-004 (Public Marketplace & Discovery)

- **AC-004-01 (Search & Faceted Filtering):** Given a Buyer on the marketplace, when filtering by city/locality, budget (INR), BHK, and RERA-verified status, then only `Active` matching properties are returned with `<= 2.5s` LCP.
- **AC-004-02 (Compare & Shortlist):** Given a customer viewing listings, when they shortlist up to 4 properties and open Compare, then price, carpet area, price/sq.ft, amenities, and possession status display side by side.
- **AC-004-03 (Responsive Zero-Overflow):** Given viewports at `375px`, `768px`, `1280px`, and `1920px+`, then all cards, filters, and CTAs render without horizontal overflow and with `>= 44px` touch targets.
