import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  captureOrMergeLead,
  moveLeadStage,
  type AgentPoolMember,
  type CrmLead,
} from './crmRepository.ts'

const AGENT_POOL: AgentPoolMember[] = [
  { id: 'AGT-01', name: 'Priya Nair', city: 'Bengaluru', activeLeads: 4, available: true },
  { id: 'AGT-02', name: 'Rohan Kulkarni', city: 'Pune', activeLeads: 2, available: true },
  { id: 'AGT-03', name: 'Meera Iyer', city: 'Bengaluru', activeLeads: 1, available: true },
]

const EXISTING_LEADS: CrmLead[] = [
  {
    id: 'LEAD-101',
    organizationId: 'ORG-APEX-01',
    name: 'Aarav Mehta',
    phone: '+91 98450 11223',
    email: 'aarav.mehta@example.in',
    customerType: 'Buyer',
    source: 'Web',
    city: 'Bengaluru',
    budgetINR: 2_50_00_000,
    requirementSummary: '3 BHK in Indiranagar',
    stage: 'Qualified',
    assignedAgentId: 'AGT-01',
    assignedAgentName: 'Priya Nair',
    slaDueAt: '2026-12-08T10:00:00Z',
    nextFollowUpDate: '2026-12-09',
    score: 86,
    timeline: [
      {
        fromStage: null,
        toStage: 'New Lead',
        actor: 'System',
        timestamp: '2026-12-07T09:00:00Z',
        notes: 'Captured via Web Portal',
        nextFollowUpDate: '2026-12-08',
      },
    ],
  },
]

describe('FEAT-005 CRM & 12-Stage Lead Pipeline', () => {
  it('TEST-005-01 / AC-005-01: merges duplicate inbound inquiry matching phone or email in same org', () => {
    const result = captureOrMergeLead(
      {
        organizationId: 'ORG-APEX-01',
        name: 'Aarav M.',
        phone: '+919845011223',
        email: 'aarav.mehta@example.in',
        customerType: 'Buyer',
        source: 'WhatsApp',
        city: 'Bengaluru',
        budgetINR: 2_50_00_000,
        requirementSummary: 'Following up on Skyline Residences',
      },
      EXISTING_LEADS,
      AGENT_POOL,
    )

    assert.equal(result.merged, true)
    assert.equal(result.lead.id, 'LEAD-101')
    assert.equal(result.leads.length, 1)
    assert.equal(result.lead.timeline.length, 2)
    assert.match(result.lead.timeline[1].notes, /Merged duplicate WhatsApp inquiry/i)
  })

  it('TEST-005-02 / AC-005-02: auto-assigns new lead via territory/workload and starts SLA timer', () => {
    const result = captureOrMergeLead(
      {
        organizationId: 'ORG-APEX-01',
        name: 'Kavya Sharma',
        phone: '+91 99001 44556',
        email: 'kavya.sharma@example.in',
        customerType: 'Buyer',
        source: 'Web',
        city: 'Bengaluru',
        budgetINR: 1_80_00_000,
        requirementSummary: '2 BHK near Indiranagar',
      },
      EXISTING_LEADS,
      AGENT_POOL,
    )

    assert.equal(result.merged, false)
    assert.equal(result.lead.assignedAgentName, 'Meera Iyer')
    assert.ok(result.lead.slaDueAt.length > 10)
    assert.equal(result.leads.length, 2)
  })

  it('TEST-005-03 / AC-005-03: records stage transition, notes, and nextFollowUpDate on pipeline move', () => {
    const updated = moveLeadStage(
      EXISTING_LEADS[0],
      'Visit Scheduled',
      'Priya Nair',
      'Scheduled site visit for Saturday 11 AM',
      '2026-12-12',
    )

    assert.equal(updated.stage, 'Visit Scheduled')
    assert.equal(updated.nextFollowUpDate, '2026-12-12')
    const entry = updated.timeline[updated.timeline.length - 1]
    assert.equal(entry.fromStage, 'Qualified')
    assert.equal(entry.toStage, 'Visit Scheduled')
    assert.equal(entry.actor, 'Priya Nair')
    assert.equal(entry.notes, 'Scheduled site visit for Saturday 11 AM')
    assert.equal(entry.nextFollowUpDate, '2026-12-12')
  })
})
