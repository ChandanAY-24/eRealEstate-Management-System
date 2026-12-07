export type DealStage =
  | 'Negotiation'
  | 'Booking'
  | 'Documentation'
  | 'Closed Won'

export interface NegotiationRound {
  round: number
  actor: 'Buyer Offer' | 'Seller Counteroffer'
  amountINR: number
  notes: string
  timestamp: string
}

export interface DealChecklist {
  reraVerified: boolean
  tokenPaid: boolean
  kycCompleted: boolean
  nocObtained: boolean
}

export interface DealRecord {
  id: string
  organizationId: string
  leadName: string
  propertyTitle: string
  agentName: string
  askingPriceINR: number
  proposedPriceINR: number
  commissionPct: number
  agentSharePct: number
  stage: DealStage
  rounds: NegotiationRound[]
  checklist: DealChecklist
}

export function appendNegotiationRound(
  deal: DealRecord,
  actor: 'Buyer Offer' | 'Seller Counteroffer',
  amountINR: number,
  notes: string,
): DealRecord {
  const nextRound: NegotiationRound = {
    round: deal.rounds.length + 1,
    actor,
    amountINR,
    notes: notes.trim() || `${actor} recorded`,
    timestamp: new Date().toISOString(),
  }
  return {
    ...deal,
    proposedPriceINR: amountINR,
    rounds: [...deal.rounds, nextRound],
  }
}

export function computeCommissionSplit(deal: DealRecord): {
  totalCommissionINR: number
  agentPayoutINR: number
  agencyNetINR: number
  checklistPct: number
} {
  const totalCommissionINR = Math.round(
    (deal.proposedPriceINR * deal.commissionPct) / 100,
  )
  const agentPayoutINR = Math.round(
    (totalCommissionINR * deal.agentSharePct) / 100,
  )
  const agencyNetINR = totalCommissionINR - agentPayoutINR

  const items = Object.values(deal.checklist)
  const completed = items.filter(Boolean).length
  const checklistPct = Math.round((completed / items.length) * 100)

  return { totalCommissionINR, agentPayoutINR, agencyNetINR, checklistPct }
}

export function advanceDealStage(
  deal: DealRecord,
  nextStage: DealStage,
): { ok: true; deal: DealRecord } | { ok: false; error: string } {
  if (
    nextStage === 'Closed Won' &&
    (!deal.checklist.reraVerified || !deal.checklist.tokenPaid)
  ) {
    return {
      ok: false,
      error:
        'Cannot mark Closed Won until RERA Verification and Token Paid milestones are complete.',
    }
  }
  return { ok: true, deal: { ...deal, stage: nextStage } }
}
