# Test Plan: FEAT-008 (Appointment & Visit Management)

| Test ID | Maps To | Type | Verification Method |
| :--- | :--- | :--- | :--- |
| `TEST-008-01` | `AC-008-01` | Unit | Attempt overlapping slot booking for same agent and verify conflict rejection. |
| `TEST-008-02` | `AC-008-02` | Unit | Trigger check-in with consent flag and verify `Checked In` transition. |
| `TEST-008-03` | `AC-008-03` | Unit/UI | Complete visit with rating + notes and verify persisted feedback. |
