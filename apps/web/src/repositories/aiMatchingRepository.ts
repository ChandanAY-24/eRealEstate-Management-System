import type { PropertyListing } from '../types/property.ts'

export interface StructuredBuyerRequirements {
  bhk: number | null
  city: string | null
  maxBudgetINR: number | null
  near: string | null
  furnished: boolean
  parking: boolean
  allowBudgetStretch?: boolean
}

export interface MatchScoreBreakdown {
  budget: number // B (0-100, weight 0.30)
  location: number // L (0-100, weight 0.25)
  areaConfig: number // A (0-100, weight 0.15)
  amenitiesMedia: number // M (0-100, weight 0.15)
  possessionRera: number // P (0-100, weight 0.15)
}

export interface PropertyRecommendation {
  property: PropertyListing
  score: number
  breakdown: MatchScoreBreakdown
  budgetDeviationPct: number
  explanation: string
}

const KNOWN_CITIES = [
  'Bengaluru',
  'Bangalore',
  'Mumbai',
  'Pune',
  'Gurugram',
  'Hyderabad',
  'Kolkata',
  'Delhi',
  'Chennai',
]

export function extractNaturalLanguageRequirements(
  query: string,
): StructuredBuyerRequirements {
  const text = query.trim()
  const lower = text.toLowerCase()

  const bhkMatch = lower.match(/(\d+)\s*bhk/)
  const bhk = bhkMatch ? Number(bhkMatch[1]) : null

  let city: string | null = null
  for (const candidate of KNOWN_CITIES) {
    if (lower.includes(candidate.toLowerCase())) {
      city = candidate === 'Bangalore' ? 'Bengaluru' : candidate
      break
    }
  }

  let maxBudgetINR: number | null = null
  const crMatch = lower.match(/(?:under|below|max|upto|up to)?\s*₹?\s*(\d+(?:\.\d+)?)\s*(?:cr|crore)/)
  const lakhMatch = lower.match(/(?:under|below|max|upto|up to)?\s*₹?\s*(\d+(?:\.\d+)?)\s*(?:l|lac|lakh|lakhs)/)
  if (crMatch) {
    maxBudgetINR = Math.round(Number(crMatch[1]) * 1_00_00_000)
  } else if (lakhMatch) {
    maxBudgetINR = Math.round(Number(lakhMatch[1]) * 1_00_000)
  }

  const nearMatch = lower.match(/near\s+([a-z0-9\s]+?)(?:,|under|below|with|furnished|$)/)
  const near = nearMatch ? nearMatch[1].trim() : null

  const furnished = /\bfurnished\b|\bsemi-furnished\b/.test(lower)
  const parking = /\bparking\b|\bev charging\b/.test(lower)

  return {
    bhk,
    city,
    maxBudgetINR,
    near,
    furnished,
    parking,
  }
}

export function recommendProperties(
  inventory: PropertyListing[],
  req: StructuredBuyerRequirements,
): PropertyRecommendation[] {
  const activeOnly = inventory.filter((p) => p.status === 'Active')
  const results: PropertyRecommendation[] = []

  for (const property of activeOnly) {
    if (
      req.city &&
      property.city.toLowerCase() !== req.city.trim().toLowerCase()
    ) {
      continue
    }

    let budgetDeviationPct = 0
    if (req.maxBudgetINR !== null && req.maxBudgetINR > 0) {
      if (property.priceINR > req.maxBudgetINR) {
        if (!req.allowBudgetStretch) {
          continue
        }
        budgetDeviationPct = Math.round(
          ((property.priceINR - req.maxBudgetINR) / req.maxBudgetINR) * 100,
        )
      }
    }

    // B: Budget fit (0-100)
    const budget =
      req.maxBudgetINR === null
        ? 85
        : property.priceINR <= req.maxBudgetINR
          ? Math.max(70, Math.round(100 - ((req.maxBudgetINR - property.priceINR) / req.maxBudgetINR) * 20))
          : Math.max(30, 80 - budgetDeviationPct * 2)

    // L: Location & proximity fit (0-100)
    let location = req.city ? 90 : 80
    if (req.near) {
      const hay = `${property.locality} ${property.address} ${property.amenities.join(' ')}`.toLowerCase()
      location = hay.includes(req.near.toLowerCase()) ? 98 : 72
    }

    // A: Area & BHK configuration fit (0-100)
    let areaConfig = 82
    if (req.bhk !== null) {
      areaConfig = property.bhk === req.bhk ? 100 : Math.max(45, 100 - Math.abs(property.bhk - req.bhk) * 25)
    }

    // M: Amenities & furnishing/parking fit (0-100)
    let amenitiesScore = 75
    const amenityText = property.amenities.join(' ').toLowerCase()
    if (req.furnished) {
      amenitiesScore += property.furnishing !== 'Unfurnished' ? 12 : -15
    }
    if (req.parking) {
      amenitiesScore += amenityText.includes('parking') || amenityText.includes('ev') ? 13 : -10
    }
    const amenitiesMedia = Math.min(100, Math.max(40, amenitiesScore))

    // P: Possession & RERA verification fit (0-100)
    const possessionRera =
      (property.reraVerified ? 60 : 30) +
      (property.possessionStatus === 'Ready to Move' ? 40 : 25)

    // Exact formula: Score = 0.30B + 0.25L + 0.15A + 0.15M + 0.15P
    const score = Math.round(
      0.3 * budget +
        0.25 * location +
        0.15 * areaConfig +
        0.15 * amenitiesMedia +
        0.15 * possessionRera,
    )

    const reasons: string[] = []
    if (req.bhk && property.bhk === req.bhk) reasons.push(`${property.bhk} BHK exact match`)
    if (req.maxBudgetINR && property.priceINR <= req.maxBudgetINR) {
      reasons.push('within budget')
    } else if (budgetDeviationPct > 0) {
      reasons.push(`+${budgetDeviationPct}% over max budget (explicitly labeled)`)
    }
    if (property.reraVerified) reasons.push('RERA verified')
    if (property.possessionStatus === 'Ready to Move') reasons.push('Ready to Move')

    results.push({
      property,
      score,
      breakdown: {
        budget,
        location,
        areaConfig,
        amenitiesMedia,
        possessionRera,
      },
      budgetDeviationPct,
      explanation: reasons.join(' · ') || 'Matches active verified inventory',
    })
  }

  return results.sort((a, b) => b.score - a.score)
}
