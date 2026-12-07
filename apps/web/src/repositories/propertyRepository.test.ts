import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildComparisonMatrix,
  createProperty,
  detectDuplicateProperty,
  filterMarketplaceProperties,
  transitionPropertyStatus,
} from './propertyRepository.ts'
import type { PropertyListing } from '../types/property.ts'

const BASE_PROPERTIES: PropertyListing[] = [
  {
    id: 'PROP-BLR-101',
    title: 'Skyline Residences · 3 BHK',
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
    amenities: ['EV Charging', 'Clubhouse', '24x7 Security', 'Solar Power'],
    status: 'Active',
    organizationId: 'ORG-APEX-01',
    branchId: 'BR-BLR-01',
    ownerName: 'Rajeshwari Kulkarni',
    assignedAgent: 'Priya Nair',
    mediaCount: 12,
    has360Tour: true,
    hasFloorPlan: true,
    createdAt: '2026-11-01T10:00:00Z',
    updatedAt: '2026-11-15T10:00:00Z',
    statusHistory: [
      {
        fromStatus: null,
        toStatus: 'Active',
        actor: 'Priya Nair',
        timestamp: '2026-11-01T10:00:00Z',
        reason: 'Verified RERA and ownership documents',
        priceINR: 2_45_00_000,
      },
    ],
  },
  {
    id: 'PROP-BOM-204',
    title: 'Seaward Terrace · 2 BHK',
    category: 'Residential',
    propertyType: 'Apartment',
    purpose: 'Sale',
    bhk: 2,
    carpetAreaSqFt: 1120,
    builtUpAreaSqFt: 1310,
    superBuiltUpAreaSqFt: 1490,
    priceINR: 3_85_00_000,
    city: 'Mumbai',
    locality: 'Bandra West',
    address: 'Pali Hill, Bandra West, Mumbai 400050',
    coordinates: { lat: 19.0607, lng: 72.8265 },
    reraId: 'P51800047219',
    reraVerified: true,
    ownershipVerified: true,
    possessionStatus: 'Ready to Move',
    furnishing: 'Fully Furnished',
    amenities: ['Sea View', 'Gym', 'Concierge'],
    status: 'Draft',
    organizationId: 'ORG-APEX-01',
    branchId: 'BR-BOM-01',
    ownerName: 'Vikramaditya Rao',
    assignedAgent: 'Priya Nair',
    mediaCount: 8,
    has360Tour: false,
    hasFloorPlan: true,
    createdAt: '2026-11-05T10:00:00Z',
    updatedAt: '2026-11-05T10:00:00Z',
    statusHistory: [
      {
        fromStatus: null,
        toStatus: 'Draft',
        actor: 'Priya Nair',
        timestamp: '2026-11-05T10:00:00Z',
        reason: 'Initial draft listing',
        priceINR: 3_85_00_000,
      },
    ],
  },
  {
    id: 'PROP-PNQ-308',
    title: 'Banyan Courtyard · 3 BHK',
    category: 'Residential',
    propertyType: 'Apartment',
    purpose: 'Sale',
    bhk: 3,
    carpetAreaSqFt: 1690,
    builtUpAreaSqFt: 1960,
    superBuiltUpAreaSqFt: 2200,
    priceINR: 1_68_00_000,
    city: 'Pune',
    locality: 'Koregaon Park',
    address: 'Lane 7, Koregaon Park, Pune 411001',
    coordinates: { lat: 18.5362, lng: 73.894 },
    reraId: 'P52100039104',
    reraVerified: false,
    ownershipVerified: true,
    possessionStatus: 'Under Construction',
    furnishing: 'Unfurnished',
    amenities: ['Garden', 'Clubhouse', 'Rainwater Harvesting'],
    status: 'Active',
    organizationId: 'ORG-APEX-01',
    branchId: 'BR-PNQ-01',
    ownerName: 'Rajeshwari Kulkarni',
    assignedAgent: 'Priya Nair',
    mediaCount: 10,
    has360Tour: true,
    hasFloorPlan: true,
    createdAt: '2026-11-08T10:00:00Z',
    updatedAt: '2026-11-10T10:00:00Z',
    statusHistory: [
      {
        fromStatus: null,
        toStatus: 'Active',
        actor: 'Priya Nair',
        timestamp: '2026-11-08T10:00:00Z',
        reason: 'Published for buyer discovery',
        priceINR: 1_68_00_000,
      },
    ],
  },
]

describe('FEAT-003 Property Inventory & Lifecycle', () => {
  it('TEST-003-01 / AC-003-01: creates property with unique ID and Draft or Pending Verification status', () => {
    const result = createProperty(
      {
        title: 'Indiranagar Loft · 2 BHK',
        category: 'Residential',
        propertyType: 'Apartment',
        purpose: 'Sale',
        bhk: 2,
        carpetAreaSqFt: 1250,
        builtUpAreaSqFt: 1450,
        superBuiltUpAreaSqFt: 1620,
        priceINR: 1_85_00_000,
        city: 'Bengaluru',
        locality: 'Indiranagar',
        address: '12th Main, Indiranagar, Bengaluru 560038',
        coordinates: { lat: 12.9719, lng: 77.6412 },
        reraId: 'PRM/KA/RERA/1251/446/PR/220101',
        reraVerified: false,
        ownershipVerified: true,
        possessionStatus: 'Ready to Move',
        furnishing: 'Semi-Furnished',
        amenities: ['Covered Parking', 'Lift'],
        initialStatus: 'Pending Verification',
      },
      'Priya Nair',
      BASE_PROPERTIES,
    )

    assert.equal(result.ok, true)
    if (result.ok) {
      assert.match(result.property.id, /^PROP-BLR-\d+$/)
      assert.notEqual(result.property.id, 'PROP-BLR-101')
      assert.equal(result.property.status, 'Pending Verification')
      assert.equal(result.property.statusHistory.length, 1)
      assert.equal(result.property.statusHistory[0].actor, 'Priya Nair')
    }
  })

  it('TEST-003-02 / AC-003-02: records actor, timestamp, and reason in statusHistory on lifecycle transition', () => {
    const updated = transitionPropertyStatus(
      BASE_PROPERTIES[0],
      'Under Negotiation',
      'Priya Nair',
      'Buyer submitted formal token offer',
      2_40_00_000,
    )

    assert.equal(updated.status, 'Under Negotiation')
    assert.equal(updated.priceINR, 2_40_00_000)
    assert.equal(updated.statusHistory.length, 2)
    const latest = updated.statusHistory[1]
    assert.equal(latest.fromStatus, 'Active')
    assert.equal(latest.toStatus, 'Under Negotiation')
    assert.equal(latest.actor, 'Priya Nair')
    assert.equal(latest.reason, 'Buyer submitted formal token offer')
    assert.ok(latest.timestamp.length > 10)
  })

  it('TEST-003-03 / AC-003-03: flags potential duplicate when coordinates/address and config match active property', () => {
    const dup = detectDuplicateProperty(
      {
        title: 'Skyline Residences Duplicate',
        category: 'Residential',
        propertyType: 'Apartment',
        purpose: 'Sale',
        bhk: 3,
        carpetAreaSqFt: 1840,
        priceINR: 2_45_00_000,
        city: 'Bengaluru',
        locality: 'Indiranagar',
        address: '100 Feet Road, Indiranagar, Bengaluru 560038',
        coordinates: { lat: 12.9784, lng: 77.6408 },
        reraId: 'PRM/KA/RERA/1251/446/PR/210318',
        possessionStatus: 'Ready to Move',
        furnishing: 'Semi-Furnished',
        amenities: [],
        initialStatus: 'Draft',
      },
      BASE_PROPERTIES,
    )

    assert.equal(dup.isDuplicate, true)
    assert.equal(dup.matchedPropertyId, 'PROP-BLR-101')
  })
})

describe('FEAT-004 Public Marketplace & Discovery', () => {
  it('TEST-004-01 / AC-004-01: returns only Active listings matching city, budget, BHK, and RERA filters', () => {
    const matches = filterMarketplaceProperties(BASE_PROPERTIES, {
      query: '',
      city: 'All',
      maxBudgetINR: 4_00_00_000,
      bhk: 'All',
      reraOnly: true,
      purpose: 'All',
      category: 'All',
    })

    assert.equal(matches.length, 1)
    assert.equal(matches[0].id, 'PROP-BLR-101')
  })

  it('TEST-004-02 / AC-004-02: builds side-by-side comparison matrix for up to 4 shortlisted properties with price/sq.ft', () => {
    const matrix = buildComparisonMatrix(BASE_PROPERTIES, [
      'PROP-BLR-101',
      'PROP-PNQ-308',
    ])

    assert.equal(matrix.length, 2)
    assert.equal(matrix[0].id, 'PROP-BLR-101')
    assert.equal(matrix[0].pricePerSqFt, Math.round(2_45_00_000 / 1840))
    assert.equal(matrix[1].possessionStatus, 'Under Construction')
  })
})
