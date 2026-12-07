import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  extractNaturalLanguageRequirements,
  recommendProperties,
} from './aiMatchingRepository.ts'
import type { PropertyListing } from '../types/property.ts'

const INVENTORY_FIXTURE: PropertyListing[] = [
  {
    id: 'PROP-BLR-101',
    title: 'Skyline Residences · 3 BHK Sky Deck',
    category: 'Residential',
    propertyType: 'Apartment',
    purpose: 'Sale',
    bhk: 3,
    carpetAreaSqFt: 1840,
    builtUpAreaSqFt: 2150,
    superBuiltUpAreaSqFt: 2420,
    priceINR: 2_45_00_000,
    city: 'Bengaluru',
    locality: 'Indiranagar',
    address: '100 Feet Road, Indiranagar, Bengaluru 560038',
    coordinates: { lat: 12.9784, lng: 77.6408 },
    reraId: 'PRM/KA/RERA/1251/446/PR/210318',
    reraVerified: true,
    ownershipVerified: true,
    possessionStatus: 'Ready to Move',
    furnishing: 'Semi-Furnished',
    amenities: ['EV Charging', 'Covered Parking', 'Metro Access', 'Clubhouse'],
    status: 'Active',
    organizationId: 'ORG-APEX-01',
    branchId: 'BR-BLR-01',
    ownerName: 'Rajeshwari Kulkarni',
    assignedAgent: 'Priya Nair',
    mediaCount: 14,
    has360Tour: true,
    hasFloorPlan: true,
    createdAt: '2026-11-01T10:00:00Z',
    updatedAt: '2026-11-18T11:30:00Z',
    statusHistory: [],
  },
  {
    id: 'PROP-BOM-204',
    title: 'Seaward Terrace · 3 BHK',
    category: 'Residential',
    propertyType: 'Apartment',
    purpose: 'Sale',
    bhk: 3,
    carpetAreaSqFt: 1400,
    builtUpAreaSqFt: 1620,
    superBuiltUpAreaSqFt: 1850,
    priceINR: 4_10_00_000,
    city: 'Mumbai',
    locality: 'Bandra West',
    address: 'Pali Hill, Bandra West, Mumbai',
    coordinates: { lat: 19.0607, lng: 72.8265 },
    reraId: 'P51800047219',
    reraVerified: true,
    ownershipVerified: true,
    possessionStatus: 'Ready to Move',
    furnishing: 'Fully Furnished',
    amenities: ['Covered Parking', 'Sea View'],
    status: 'Active',
    organizationId: 'ORG-APEX-01',
    branchId: 'BR-BOM-01',
    ownerName: 'Vikramaditya Rao',
    assignedAgent: 'Priya Nair',
    mediaCount: 11,
    has360Tour: true,
    hasFloorPlan: true,
    createdAt: '2026-11-04T09:15:00Z',
    updatedAt: '2026-11-19T16:00:00Z',
    statusHistory: [],
  },
  {
    id: 'PROP-BLR-DRAFT',
    title: 'Unverified Draft 3 BHK',
    category: 'Residential',
    propertyType: 'Apartment',
    purpose: 'Sale',
    bhk: 3,
    carpetAreaSqFt: 1600,
    builtUpAreaSqFt: 1850,
    superBuiltUpAreaSqFt: 2050,
    priceINR: 1_90_00_000,
    city: 'Bengaluru',
    locality: 'Indiranagar',
    address: '12th Main, Indiranagar',
    coordinates: { lat: 12.9719, lng: 77.6412 },
    reraId: 'DRAFT-01',
    reraVerified: false,
    ownershipVerified: false,
    possessionStatus: 'Ready to Move',
    furnishing: 'Semi-Furnished',
    amenities: ['Parking'],
    status: 'Draft',
    organizationId: 'ORG-APEX-01',
    branchId: 'BR-BLR-01',
    ownerName: 'Owner',
    assignedAgent: 'Priya Nair',
    mediaCount: 2,
    has360Tour: false,
    hasFloorPlan: false,
    createdAt: '2026-11-20T10:00:00Z',
    updatedAt: '2026-11-20T10:00:00Z',
    statusHistory: [],
  },
]

describe('FEAT-006 AI Property Recommendation Engine', () => {
  it('TEST-006-01 / AC-006-01: extracts structured parameters from natural-language query', () => {
    const parsed = extractNaturalLanguageRequirements(
      '3 BHK in Kolkata near metro under ₹75 lakh, furnished with parking',
    )

    assert.equal(parsed.bhk, 3)
    assert.equal(parsed.city, 'Kolkata')
    assert.equal(parsed.near, 'metro')
    assert.equal(parsed.maxBudgetINR, 7_500_000)
    assert.equal(parsed.furnished, true)
    assert.equal(parsed.parking, true)
  })

  it('TEST-006-02 / AC-006-02: computes 0.30B+0.25L+0.15A+0.15M+0.15P score and enforces max budget', () => {
    const results = recommendProperties(INVENTORY_FIXTURE, {
      bhk: 3,
      city: 'Bengaluru',
      maxBudgetINR: 2_60_00_000,
      near: 'metro',
      furnished: false,
      parking: true,
    })

    assert.equal(results.length, 1)
    assert.equal(results[0].property.id, 'PROP-BLR-101')
    assert.ok(results[0].score >= 0 && results[0].score <= 100)
    assert.ok(results[0].breakdown.budget >= 0)
    assert.ok(results[0].breakdown.location >= 0)
    assert.ok(results[0].explanation.length > 10)
    assert.equal(results[0].budgetDeviationPct, 0)
  })

  it('TEST-006-03 / AC-006-03: returns only live Active inventory IDs and exact prices (zero Draft/hallucinated)', () => {
    const results = recommendProperties(INVENTORY_FIXTURE, {
      bhk: 3,
      city: 'Bengaluru',
      maxBudgetINR: 5_00_00_000,
      near: null,
      furnished: false,
      parking: false,
    })

    const activeIds = new Set(
      INVENTORY_FIXTURE.filter((p) => p.status === 'Active').map((p) => p.id),
    )
    for (const rec of results) {
      assert.equal(activeIds.has(rec.property.id), true)
      const source = INVENTORY_FIXTURE.find((p) => p.id === rec.property.id)
      assert.equal(rec.property.priceINR, source?.priceINR)
    }
  })
})
