import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  computeIndicativeValuation,
  computeOwnerCommission,
} from './ownerRepository.ts'

describe('FEAT-007 Property Owner & Seller Portal', () => {
  it('TEST-007-02 / AC-007-02: generates indicative INR valuation bounds with non-appraisal disclaimer', () => {
    const val = computeIndicativeValuation('PROP-BLR-101', 2_00_00_000, 1600)
    assert.equal(val.estimatedLowINR, 1_88_00_000)
    assert.equal(val.estimatedHighINR, 2_12_00_000)
    assert.equal(val.pricePerSqFtINR, 12500)
    assert.match(val.disclaimer, /not a certified/i)
  })

  it('TEST-007-03 / AC-007-03: computes transparent brokerage commission & KYC status', () => {
    const summary = computeOwnerCommission('PROP-BLR-101', 2_50_00_000, true, 2.0)
    assert.equal(summary.estimatedFeeINR, 5_00_000)
    assert.equal(summary.kycStatus, 'Verified')
  })
})
