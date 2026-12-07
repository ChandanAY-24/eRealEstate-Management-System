# Test Plan: FEAT-014 (Finance, GST & Commission Ledger)

| Test ID | Maps To | Type | Verification Method |
| :--- | :--- | :--- | :--- |
| `TEST-014-01` | `AC-014-01` | Unit | Assert 18% GST (CGST + SGST) and total INR calculation. |
| `TEST-014-02` | `AC-014-02` | Unit | Record Razorpay payment ID and verify `Paid` transition. |
| `TEST-014-03` | `AC-014-03` | Unit | Block payout before `Paid` and allow `Settled` after `Paid`. |
