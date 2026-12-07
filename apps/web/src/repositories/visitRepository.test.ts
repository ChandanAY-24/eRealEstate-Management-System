import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  checkInVisit,
  completeVisitWithFeedback,
  schedulePropertyVisit,
  type PropertyVisit,
} from './visitRepository.ts'

const SEED_VISIT: PropertyVisit = {
  id: 'VST-101',
  organizationId: 'ORG-APEX-01',
  propertyId: 'PROP-BLR-101',
  propertyTitle: 'Skyline Residences',
  leadId: 'LEAD-101',
  leadName: 'Aarav Mehta',
  agentId: 'AGT-01',
  agentName: 'Priya Nair',
  date: '2026-12-10',
  slot: '11:00 AM',
  status: 'Scheduled',
  gpsConsent: false,
}

describe('FEAT-008 Appointment & Visit Management', () => {
  it('TEST-008-01 / AC-008-01: rejects overlapping slot booking for same agent', () => {
    const res = schedulePropertyVisit(
      {
        organizationId: 'ORG-APEX-01',
        propertyId: 'PROP-BLR-102',
        propertyTitle: 'Palm Grove',
        leadId: 'LEAD-102',
        leadName: 'Neha Deshmukh',
        agentId: 'AGT-01',
        agentName: 'Priya Nair',
        date: '2026-12-10',
        slot: '11:00 AM',
      },
      [SEED_VISIT],
    )
    assert.equal(res.ok, false)
    if (!res.ok) assert.match(res.error, /Slot conflict/)
  })

  it('TEST-008-02 / AC-008-02: requires consent for GPS check-in and transitions to Checked In', () => {
    const denied = checkInVisit(SEED_VISIT, false)
    assert.equal(denied.ok, false)
    const allowed = checkInVisit(SEED_VISIT, true)
    assert.equal(allowed.ok, true)
    if (allowed.ok) assert.equal(allowed.visit.status, 'Checked In')
  })

  it('TEST-008-03 / AC-008-03: records buyer rating and notes on completion', () => {
    const done = completeVisitWithFeedback(SEED_VISIT, 5, 'Loved the sky deck')
    assert.equal(done.status, 'Completed')
    assert.equal(done.buyerRating, 5)
    assert.equal(done.feedbackNotes, 'Loved the sky deck')
  })
})
