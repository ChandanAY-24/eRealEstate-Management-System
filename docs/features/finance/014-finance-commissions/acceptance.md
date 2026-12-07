# Acceptance Criteria: FEAT-014 (Finance, GST & Commission Ledger)

- **AC-014-01 (GST Invoice Calculation):** Given a brokerage fee in INR, when generating a tax invoice, then 18% GST (9% CGST + 9% SGST) and total payable are computed deterministically.
- **AC-014-02 (Razorpay Payment Recording):** Given a `Pending` invoice, when payment is recorded with a Razorpay payment ID, then status transitions to `Paid` and unlocks commission payout.
- **AC-014-03 (Commission Payout Ledger):** Given a `Paid` invoice, when settling agent commission, then the payout status transitions from `Pending` to `Settled` with payout reference.
