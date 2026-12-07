import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  advanceDealStage,
  appendNegotiationRound,
  computeCommissionSplit,
  type DealRecord,
} from './dealRepository.ts'

const SEED_DEAL: DealRecord = {
  id: 'DEAL-201',
  organizationId: 'ORG-APEX-01',
  leadName: 'Aarav Mehta',
  propertyTitle: 'Skyline Residences · 3 BHK Sky Deck',
  agentName: 'Priya Nair',
  askingPriceINR: 2_45_00_000,
  proposedPriceINR: 2_38_00_000,
  commissionPct: 2,
  agentSharePct: 40,
  stage: 'Negotiation',
  rounds: [],
  checklist: {
    reraVerified: true,
    tokenPaid: false,
    kycCompleted: true,
    nocObtained: false,
  },
}

describe('FEAT-010 Sales, Deal & Negotiation Pipeline', () => {
  it('TEST-010-01 / AC-010-01: appends offer/counteroffer and updates proposed price', () => {
    const updated = appendNegotiationRound(
      SEED_DEAL,
      'Seller Counteroffer',
      2_40_00_000,
      'Includes 2 covered EV bays',
    )
    assert.equal(updated.proposedPriceINR, 2_40_00_000)
    assert.equal(updated.rounds.length, 1)
  })

  it('TEST-010-02 / AC-010-02: computes deterministic commission split & checklist pct', () => {
    const split = computeCommissionSplit(SEED_DEAL)
    assert.equal(split.totalCommissionINR, 4_76_000)
    assert.equal(split.agentPayoutINR, 1_90_400)
    assert.equal(split.agencyNetINR, 2_85_600)
    assert.equal(split.checklistPct, 50)
  })

  it('TEST-010-03 / AC-010-03: blocks Closed Won when tokenPaid is false', () => {
    const blocked = advanceDealStage(SEED_DEAL, 'Closed Won')
    assert.equal(blocked.ok, false)
    if (!blocked.ok) assert.match(blocked.error, /Token Paid/)
  })
})
