import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  filterCommsByChannel,
  sendCommsMessage,
} from './commsRepository.ts'

describe('FEAT-009 Communication & Engagement Center', () => {
  it('TEST-009-01 / AC-009-01: logs outbound WhatsApp message scoped to org', () => {
    const res = sendCommsMessage({
      organizationId: 'ORG-APEX-01',
      leadId: 'LEAD-101',
      leadName: 'Aarav Mehta',
      channel: 'WhatsApp',
      actor: 'Priya Nair',
      body: 'Shared RERA brochure and Indiranagar site-visit slot.',
    })
    assert.equal(res.ok, true)
    if (res.ok) {
      assert.equal(res.message.channel, 'WhatsApp')
      assert.equal(res.message.organizationId, 'ORG-APEX-01')
    }
  })

  it('TEST-009-02 / AC-009-02: blocks outreach on DPDP-opted-out channel', () => {
    const blocked = sendCommsMessage({
      organizationId: 'ORG-APEX-01',
      leadId: 'LEAD-101',
      leadName: 'Aarav Mehta',
      channel: 'SMS',
      actor: 'Priya Nair',
      body: 'Weekend open house invite',
      optedOutChannels: ['SMS'],
    })
    assert.equal(blocked.ok, false)
    if (!blocked.ok) assert.match(blocked.error, /DPDP Opt-Out/)
  })

  it('TEST-009-03 / AC-009-03: filters messages by channel', () => {
    const m1 = sendCommsMessage({
      organizationId: 'ORG-APEX-01',
      leadId: 'LEAD-101',
      leadName: 'Aarav Mehta',
      channel: 'Email',
      actor: 'Priya Nair',
      body: 'Floor plan PDF attached.',
    })
    const m2 = sendCommsMessage({
      organizationId: 'ORG-APEX-01',
      leadId: 'LEAD-102',
      leadName: 'Neha Deshmukh',
      channel: 'Call',
      actor: 'Rohan Kulkarni',
      body: 'Confirmed 4 PM call.',
    })
    assert.equal(m1.ok && m2.ok, true)
    if (m1.ok && m2.ok) {
      const emails = filterCommsByChannel([m1.message, m2.message], 'Email')
      assert.equal(emails.length, 1)
      assert.equal(emails[0].channel, 'Email')
    }
  })
})
