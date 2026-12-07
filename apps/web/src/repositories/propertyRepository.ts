import type {
  ComparisonItem,
  CreatePropertyInput,
  DuplicateMatchResult,
  PropertyFilterCriteria,
  PropertyListing,
  PropertyStatus,
} from '../types/property.ts'

const CITY_CODES: Record<string, string> = {
  bengaluru: 'BLR',
  bangalore: 'BLR',
  mumbai: 'BOM',
  pune: 'PNQ',
  gurugram: 'GGN',
  hyderabad: 'HYD',
  delhi: 'DEL',
  chennai: 'MAA',
}

export const PROPERTY_STATUS_TRANSITIONS: Record<
  PropertyStatus,
  PropertyStatus[]
> = {
  Draft: ['Pending Verification', 'Archived'],
  'Pending Verification': ['Active', 'Draft', 'Archived'],
  Active: ['Reserved', 'Under Negotiation', 'Expired', 'Archived'],
  Reserved: ['Under Negotiation', 'Active', 'Sold', 'Rented', 'Leased'],
  'Under Negotiation': ['Sold', 'Rented', 'Leased', 'Active', 'Reserved'],
  Sold: ['Archived'],
  Rented: ['Active', 'Archived'],
  Leased: ['Active', 'Archived'],
  Expired: ['Active', 'Archived'],
  Archived: ['Draft'],
}

export function generatePropertyId(
  city: string,
  existing: PropertyListing[],
): string {
  const normalized = city.trim().toLowerCase()
  const code = CITY_CODES[normalized] ?? (city.trim().slice(0, 3).toUpperCase() || 'IND')
  const existingIds = new Set(existing.map((item) => item.id))
  let seq = 101 + existing.length
  while (existingIds.has(`PROP-${code}-${seq}`)) {
    seq += 1
  }
  return `PROP-${code}-${seq}`
}

export function validateCreateProperty(
  input: CreatePropertyInput,
): { valid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {}

  if (!input.title.trim()) errors.title = 'Property title is required.'
  if (!input.city.trim()) errors.city = 'City is required.'
  if (!input.locality.trim()) errors.locality = 'Locality is required.'
  if (!input.address.trim()) errors.address = 'Street address is required.'
  if (!Number.isFinite(input.carpetAreaSqFt) || input.carpetAreaSqFt <= 0) {
    errors.carpetAreaSqFt = 'Carpet area must be greater than 0 sq.ft.'
  }
  if (!Number.isFinite(input.priceINR) || input.priceINR <= 0) {
    errors.priceINR = 'Price in INR must be greater than 0.'
  }
  if (!input.reraId.trim()) {
    errors.reraId = 'RERA registration ID or exemption reference is required.'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function detectDuplicateProperty(
  input: CreatePropertyInput,
  existing: PropertyListing[],
): DuplicateMatchResult {
  const normalizedAddress = input.address.trim().toLowerCase()

  for (const item of existing) {
    if (item.status === 'Archived') continue

    const sameConfig =
      item.category === input.category &&
      item.purpose === input.purpose &&
      item.bhk === input.bhk

    if (!sameConfig) continue

    const sameAddress =
      item.address.trim().toLowerCase() === normalizedAddress
    const closeCoordinates =
      Math.abs(item.coordinates.lat - input.coordinates.lat) < 0.0008 &&
      Math.abs(item.coordinates.lng - input.coordinates.lng) < 0.0008

    if (sameAddress || closeCoordinates) {
      return {
        isDuplicate: true,
        matchedPropertyId: item.id,
        matchedTitle: item.title,
        reason: sameAddress
          ? 'Exact street address and unit configuration match an existing listing.'
          : 'GPS coordinates and unit configuration match an existing listing.',
      }
    }
  }

  return {
    isDuplicate: false,
    matchedPropertyId: null,
    matchedTitle: null,
    reason: null,
  }
}

export function createProperty(
  input: CreatePropertyInput,
  actor: string,
  existing: PropertyListing[],
):
  | { ok: true; property: PropertyListing; duplicate: DuplicateMatchResult }
  | { ok: false; errors: Record<string, string> } {
  const validation = validateCreateProperty(input)
  if (!validation.valid) {
    return { ok: false, errors: validation.errors }
  }

  const now = new Date().toISOString()
  const duplicate = detectDuplicateProperty(input, existing)
  const id = generatePropertyId(input.city, existing)
  const builtUp =
    input.builtUpAreaSqFt ?? Math.round(input.carpetAreaSqFt * 1.15)
  const superBuiltUp =
    input.superBuiltUpAreaSqFt ?? Math.round(input.carpetAreaSqFt * 1.3)

  const property: PropertyListing = {
    id,
    title: input.title.trim(),
    category: input.category,
    propertyType: input.propertyType.trim() || 'Apartment',
    purpose: input.purpose,
    bhk: input.bhk,
    carpetAreaSqFt: input.carpetAreaSqFt,
    builtUpAreaSqFt: builtUp,
    superBuiltUpAreaSqFt: superBuiltUp,
    priceINR: input.priceINR,
    city: input.city.trim(),
    locality: input.locality.trim(),
    address: input.address.trim(),
    coordinates: input.coordinates,
    reraId: input.reraId.trim(),
    reraVerified: Boolean(input.reraVerified),
    ownershipVerified: Boolean(input.ownershipVerified),
    possessionStatus: input.possessionStatus,
    furnishing: input.furnishing,
    amenities: input.amenities,
    status: input.initialStatus,
    organizationId: 'ORG-APEX-01',
    branchId: `BR-${CITY_CODES[input.city.trim().toLowerCase()] ?? 'BLR'}-01`,
    ownerName: input.ownerName?.trim() || 'Verified Owner',
    assignedAgent: input.assignedAgent?.trim() || actor,
    mediaCount: 4,
    has360Tour: false,
    hasFloorPlan: true,
    createdAt: now,
    updatedAt: now,
    statusHistory: [
      {
        fromStatus: null,
        toStatus: input.initialStatus,
        actor,
        timestamp: now,
        reason:
          input.initialStatus === 'Pending Verification'
            ? 'Submitted for RERA & ownership verification'
            : 'Created as draft listing',
        priceINR: input.priceINR,
      },
    ],
  }

  return { ok: true, property, duplicate }
}

export function transitionPropertyStatus(
  property: PropertyListing,
  nextStatus: PropertyStatus,
  actor: string,
  reason: string,
  newPriceINR?: number,
): PropertyListing {
  const now = new Date().toISOString()
  const nextPrice =
    typeof newPriceINR === 'number' && newPriceINR > 0
      ? newPriceINR
      : property.priceINR

  return {
    ...property,
    status: nextStatus,
    priceINR: nextPrice,
    updatedAt: now,
    statusHistory: [
      ...property.statusHistory,
      {
        fromStatus: property.status,
        toStatus: nextStatus,
        actor,
        timestamp: now,
        reason: reason.trim() || `Transitioned to ${nextStatus}`,
        priceINR: nextPrice,
      },
    ],
  }
}

export function filterMarketplaceProperties(
  properties: PropertyListing[],
  criteria: PropertyFilterCriteria,
): PropertyListing[] {
  const q = criteria.query.trim().toLowerCase()

  return properties.filter((item) => {
    if (item.status !== 'Active') return false
    if (criteria.city !== 'All' && item.city !== criteria.city) return false
    if (criteria.purpose !== 'All' && item.purpose !== criteria.purpose) return false
    if (criteria.category !== 'All' && item.category !== criteria.category) return false
    if (criteria.reraOnly && !item.reraVerified) return false
    if (
      criteria.maxBudgetINR !== null &&
      item.priceINR > criteria.maxBudgetINR
    ) {
      return false
    }
    if (criteria.bhk !== 'All') {
      if (criteria.bhk >= 4) {
        if (item.bhk < 4) return false
      } else if (item.bhk !== criteria.bhk) {
        return false
      }
    }
    if (q) {
      const haystack = [
        item.id,
        item.title,
        item.city,
        item.locality,
        item.reraId,
        item.propertyType,
        ...item.amenities,
      ]
        .join(' ')
        .toLowerCase()
      if (!haystack.includes(q)) return false
    }
    return true
  })
}

export function buildComparisonMatrix(
  properties: PropertyListing[],
  selectedIds: string[],
): ComparisonItem[] {
  const limitedIds = selectedIds.slice(0, 4)
  return limitedIds
    .map((id) => properties.find((p) => p.id === id))
    .filter((p): p is PropertyListing => Boolean(p))
    .map((p) => ({
      id: p.id,
      title: p.title,
      city: p.city,
      locality: p.locality,
      priceINR: p.priceINR,
      carpetAreaSqFt: p.carpetAreaSqFt,
      pricePerSqFt: Math.round(p.priceINR / Math.max(1, p.carpetAreaSqFt)),
      bhk: p.bhk,
      possessionStatus: p.possessionStatus,
      furnishing: p.furnishing,
      reraVerified: p.reraVerified,
      reraId: p.reraId,
      amenities: p.amenities,
    }))
}
