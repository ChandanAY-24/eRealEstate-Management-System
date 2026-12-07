export type PropertyCategory =
  | 'Residential'
  | 'Commercial'
  | 'Industrial'
  | 'Land'
  | 'Mixed-use'

export type PropertyPurpose = 'Sale' | 'Rent' | 'Lease'

export type PropertyStatus =
  | 'Draft'
  | 'Pending Verification'
  | 'Active'
  | 'Reserved'
  | 'Under Negotiation'
  | 'Sold'
  | 'Rented'
  | 'Leased'
  | 'Expired'
  | 'Archived'

export type PossessionStatus = 'Ready to Move' | 'Under Construction'

export type FurnishingStatus =
  | 'Unfurnished'
  | 'Semi-Furnished'
  | 'Fully Furnished'

export interface PropertyCoordinates {
  lat: number
  lng: number
}

export interface PropertyStatusHistoryEntry {
  fromStatus: PropertyStatus | null
  toStatus: PropertyStatus
  actor: string
  timestamp: string
  reason: string
  priceINR?: number
}

export interface PropertyListing {
  id: string
  title: string
  category: PropertyCategory
  propertyType: string
  purpose: PropertyPurpose
  bhk: number
  carpetAreaSqFt: number
  builtUpAreaSqFt: number
  superBuiltUpAreaSqFt: number
  priceINR: number
  city: string
  locality: string
  address: string
  coordinates: PropertyCoordinates
  reraId: string
  reraVerified: boolean
  ownershipVerified: boolean
  possessionStatus: PossessionStatus
  furnishing: FurnishingStatus
  amenities: string[]
  status: PropertyStatus
  organizationId: string
  branchId: string
  ownerName: string
  assignedAgent: string
  mediaCount: number
  has360Tour: boolean
  hasFloorPlan: boolean
  createdAt: string
  updatedAt: string
  statusHistory: PropertyStatusHistoryEntry[]
}

export interface CreatePropertyInput {
  title: string
  category: PropertyCategory
  propertyType: string
  purpose: PropertyPurpose
  bhk: number
  carpetAreaSqFt: number
  builtUpAreaSqFt?: number
  superBuiltUpAreaSqFt?: number
  priceINR: number
  city: string
  locality: string
  address: string
  coordinates: PropertyCoordinates
  reraId: string
  reraVerified?: boolean
  ownershipVerified?: boolean
  possessionStatus: PossessionStatus
  furnishing: FurnishingStatus
  amenities: string[]
  initialStatus: 'Draft' | 'Pending Verification'
  ownerName?: string
  assignedAgent?: string
}

export interface PropertyFilterCriteria {
  query: string
  city: string
  maxBudgetINR: number | null
  bhk: number | 'All'
  reraOnly: boolean
  purpose: PropertyPurpose | 'All'
  category: PropertyCategory | 'All'
}

export interface DuplicateMatchResult {
  isDuplicate: boolean
  matchedPropertyId: string | null
  matchedTitle: string | null
  reason: string | null
}

export interface ComparisonItem {
  id: string
  title: string
  city: string
  locality: string
  priceINR: number
  carpetAreaSqFt: number
  pricePerSqFt: number
  bhk: number
  possessionStatus: PossessionStatus
  furnishing: FurnishingStatus
  reraVerified: boolean
  reraId: string
  amenities: string[]
}
