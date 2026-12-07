export interface ValuationEstimate {
  propertyId: string
  estimatedLowINR: number
  estimatedHighINR: number
  pricePerSqFtINR: number
  disclaimer: string
  requestedAt: string
}

export interface OwnerCommissionSummary {
  propertyId: string
  commissionRatePct: number
  estimatedFeeINR: number
  kycStatus: 'Verified' | 'Pending Review'
}

export function computeIndicativeValuation(
  propertyId: string,
  askingPriceINR: number,
  carpetAreaSqFt: number,
): ValuationEstimate {
  const safeArea = Math.max(carpetAreaSqFt, 1)
  const estimatedLowINR = Math.round(askingPriceINR * 0.94)
  const estimatedHighINR = Math.round(askingPriceINR * 1.06)
  const pricePerSqFtINR = Math.round(askingPriceINR / safeArea)

  return {
    propertyId,
    estimatedLowINR,
    estimatedHighINR,
    pricePerSqFtINR,
    disclaimer:
      'Indicative AI market estimate only — not a certified RERA/bank appraisal.',
    requestedAt: new Date().toISOString(),
  }
}

export function computeOwnerCommission(
  propertyId: string,
  askingPriceINR: number,
  reraVerified: boolean,
  commissionRatePct = 2.0,
): OwnerCommissionSummary {
  return {
    propertyId,
    commissionRatePct,
    estimatedFeeINR: Math.round((askingPriceINR * commissionRatePct) / 100),
    kycStatus: reraVerified ? 'Verified' : 'Pending Review',
  }
}
