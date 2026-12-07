export interface BrokerageInvoice {
  id: string
  organizationId: string
  dealId: string
  propertyTitle: string
  clientName: string
  agentName: string
  baseFeeINR: number
  cgstINR: number
  sgstINR: number
  totalPayableINR: number
  status: 'Pending' | 'Paid'
  razorpayPaymentId?: string
  payoutStatus: 'Pending' | 'Settled'
  payoutRef?: string
}

export function createBrokerageInvoice(input: {
  organizationId: string
  dealId: string
  propertyTitle: string
  clientName: string
  agentName: string
  baseFeeINR: number
}): BrokerageInvoice {
  const cgstINR = Math.round(input.baseFeeINR * 0.09)
  const sgstINR = Math.round(input.baseFeeINR * 0.09)
  return {
    id: `INV-${Date.now().toString().slice(-6)}`,
    ...input,
    cgstINR,
    sgstINR,
    totalPayableINR: input.baseFeeINR + cgstINR + sgstINR,
    status: 'Pending',
    payoutStatus: 'Pending',
  }
}

export function recordRazorpayPayment(
  invoice: BrokerageInvoice,
  razorpayPaymentId: string,
): BrokerageInvoice {
  return {
    ...invoice,
    status: 'Paid',
    razorpayPaymentId: razorpayPaymentId.trim(),
  }
}

export function settleAgentPayout(
  invoice: BrokerageInvoice,
  payoutRef: string,
): { ok: true; invoice: BrokerageInvoice } | { ok: false; error: string } {
  if (invoice.status !== 'Paid') {
    return {
      ok: false,
      error: 'Cannot settle agent commission before invoice is Paid.',
    }
  }
  return {
    ok: true,
    invoice: {
      ...invoice,
      payoutStatus: 'Settled',
      payoutRef: payoutRef.trim(),
    },
  }
}
