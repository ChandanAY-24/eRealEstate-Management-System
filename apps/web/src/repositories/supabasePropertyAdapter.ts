import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { PropertyListing } from '@/types/property'

interface SupabasePropertyRow {
  id: string
  organization_id: string
  branch_id: string | null
  title: string
  category: PropertyListing['category']
  property_type: string
  purpose: PropertyListing['purpose']
  bhk: number
  carpet_area_sqft: number
  built_up_area_sqft: number
  super_built_up_area_sqft: number
  price_inr: number
  city: string
  locality: string
  address: string
  lat: number
  lng: number
  rera_id: string
  rera_verified: boolean
  ownership_verified: boolean
  possession_status: PropertyListing['possessionStatus']
  furnishing: PropertyListing['furnishing']
  amenities: string[]
  status: PropertyListing['status']
  owner_name: string
  assigned_agent: string
  media_count: number
  has_360_tour: boolean
  has_floor_plan: boolean
  created_at: string
  updated_at: string
}

export async function fetchActivePropertiesFromSupabase(): Promise<
  PropertyListing[] | null
> {
  if (!isSupabaseConfigured || !supabase) {
    return null
  }

  const { data, error } = await supabase
    .from('properties')
    .select(
      'id,organization_id,branch_id,title,category,property_type,purpose,bhk,carpet_area_sqft,built_up_area_sqft,super_built_up_area_sqft,price_inr,city,locality,address,lat,lng,rera_id,rera_verified,ownership_verified,possession_status,furnishing,amenities,status,owner_name,assigned_agent,media_count,has_360_tour,has_floor_plan,created_at,updated_at',
    )
    .order('created_at', { ascending: false })

  if (error || !data) {
    return null
  }

  return (data as SupabasePropertyRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    category: row.category,
    propertyType: row.property_type,
    purpose: row.purpose,
    bhk: row.bhk,
    carpetAreaSqFt: row.carpet_area_sqft,
    builtUpAreaSqFt: row.built_up_area_sqft,
    superBuiltUpAreaSqFt: row.super_built_up_area_sqft,
    priceINR: Number(row.price_inr),
    city: row.city,
    locality: row.locality,
    address: row.address,
    coordinates: { lat: row.lat, lng: row.lng },
    reraId: row.rera_id,
    reraVerified: row.rera_verified,
    ownershipVerified: row.ownership_verified,
    possessionStatus: row.possession_status,
    furnishing: row.furnishing,
    amenities: Array.isArray(row.amenities) ? row.amenities : [],
    status: row.status,
    organizationId: row.organization_id,
    branchId: row.branch_id ?? 'BR-BLR-01',
    ownerName: row.owner_name,
    assignedAgent: row.assigned_agent,
    mediaCount: row.media_count,
    has360Tour: row.has_360_tour,
    hasFloorPlan: row.has_floor_plan,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    statusHistory: [],
  }))
}
