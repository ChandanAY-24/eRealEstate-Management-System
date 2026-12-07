import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  createBrokerageInvoice,
  recordRazorpayPayment,
  settleAgentPayout,
} from './financeRepository.ts'

describe('FEAT-014 Finance, GST & Commission Ledger', () => {
  it('TEST-014-01 / AC-014-01: computes 18% GST (9% CGST + 9% SGST) deterministically', () => {
    const inv = createBrokerageInvoice({
      organizationId: 'ORG-APEX-01',
      dealId: 'DEAL-201',
      propertyTitle: 'Skyline Residences',
      clientName: 'Aarav Mehta',
      agentName: 'Priya Nair',
      baseFeeINR: 4_00_000,
    })
    assert.equal(inv.cgstINR, 36_000)
    assert.equal(inv.sgstINR, 36_000)
    assert.equal(inv.totalPayableINR, 4_72_000)
  })

  it('TEST-014-02 / AC-014-02: records Razorpay payment ID and marks invoice Paid', () => {
    const inv = createBrokerageInvoice({
      organizationId: 'ORG-APEX-01',
      dealId: 'DEAL-201',
      propertyTitle: 'Skyline Residences',
      clientName: 'Aarav Mehta',
      agentName: 'Priya Nair',
      baseFeeINR: 4_00_000,
    })
    const paid = recordRazorpayPayment(inv, 'pay_RZP_998877')
    assert.equal(paid.status, 'Paid')
    assert.equal(paid.razorpayPaymentId, 'pay_RZP_998877')
  })

  it('TEST-014-03 / AC-014-03: blocks commission payout until Paid, then settles', () => {
    const inv = createBrokerageInvoice({
      organizationId: 'ORG-APEX-01',
      dealId: 'DEAL-201',
      propertyTitle: 'Skyline Residences',
      clientName: 'Aarav Mehta',
      agentName: 'Priya Nair',
      baseFeeINR: 4_00_000,
    })
    const blocked = settleAgentPayout(inv, 'NEFT-001')
    assert.equal(blocked.ok, false)

    const paid = recordRazorpayPayment(inv, 'pay_RZP_998877')
    const settled = settleAgentPayout(paid, 'NEFT-001')
    assert.equal(settled.ok, true)
    if (settled.ok) assert.equal(settled.invoice.payoutStatus, 'Settled')
  })
})
