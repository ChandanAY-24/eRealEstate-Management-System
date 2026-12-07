import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  authorizeResourceAccess,
  createBranchRecord,
  requireMfaForSensitiveAction,
  updateOrganizationConfig,
  type AuthSessionContext,
} from './rbacRepository.ts'

const AGENT_SESSION: AuthSessionContext = {
  userId: 'usr-agent-01',
  email: 'priya.nair@apexrealty.in',
  fullName: 'Priya Nair',
  organizationId: 'ORG-APEX-01',
  branchId: 'BR-BLR-01',
  roleTitle: 'Senior Sales Agent',
  tier: 'Operational',
  mfaVerified: false,
}

const ADMIN_NO_MFA: AuthSessionContext = {
  userId: 'usr-admin-01',
  email: 'vikram@apexrealty.in',
  fullName: 'Vikramaditya Rao',
  organizationId: 'ORG-APEX-01',
  branchId: 'BR-BLR-01',
  roleTitle: 'Organization & Branch Admin',
  tier: 'Organization',
  mfaVerified: false,
}

describe('FEAT-001 IAM, Auth & RBAC+ABAC', () => {
  it('TEST-001-01 / AC-001-01: allows scoped session access to own organization resource', () => {
    const decision = authorizeResourceAccess(AGENT_SESSION, {
      organizationId: 'ORG-APEX-01',
      branchId: 'BR-BLR-01',
      action: 'write',
    })

    assert.equal(decision.allowed, true)
    assert.equal(decision.statusCode, 200)
  })

  it('TEST-001-02 / AC-001-02: denies cross-organization BOLA access with 403 Forbidden', () => {
    const decision = authorizeResourceAccess(AGENT_SESSION, {
      organizationId: 'ORG-OTHER-02',
      branchId: 'BR-MUM-99',
      action: 'read',
    })

    assert.equal(decision.allowed, false)
    assert.equal(decision.statusCode, 403)
    assert.match(decision.reason, /tenant|organization|BOLA/i)
  })

  it('TEST-001-03 / AC-001-03: enforces MFA for Platform and Organization privileged tiers', () => {
    const blocked = requireMfaForSensitiveAction(ADMIN_NO_MFA)
    assert.equal(blocked.allowed, false)
    assert.equal(blocked.code, 'MFA_REQUIRED')

    const allowed = requireMfaForSensitiveAction({
      ...ADMIN_NO_MFA,
      mfaVerified: true,
    })
    assert.equal(allowed.allowed, true)
  })
})

describe('FEAT-002 Organization & Branch Management', () => {
  it('TEST-002-01 / AC-002-01: creates branch scoped to organization with unique branch ID', () => {
    const res = createBranchRecord(
      {
        organizationId: 'ORG-APEX-01',
        name: 'Chennai · Adyar Branch',
        city: 'Chennai',
      },
      [
        {
          id: 'BR-BLR-01',
          organizationId: 'ORG-APEX-01',
          name: 'Bengaluru · Indiranagar Branch',
          city: 'Bengaluru',
        },
      ],
    )

    assert.equal(res.ok, true)
    if (res.ok) {
      assert.match(res.branch.id, /^BR-MAA-\d+$/)
      assert.equal(res.branch.organizationId, 'ORG-APEX-01')
    }
  })

  it('TEST-002-02 / AC-002-02: validates and updates organization RERA and config metadata', () => {
    const updated = updateOrganizationConfig(
      {
        id: 'ORG-APEX-01',
        name: 'Apex Realty India',
        reraRegistrationNo: 'PRM/KA/RERA/1251/446/AG/190101',
        operatingHours: '09:30 AM – 07:30 PM IST',
        subscriptionTier: 'enterprise',
      },
      {
        reraRegistrationNo: 'PRM/KA/RERA/1251/446/AG/202699',
        operatingHours: '09:00 AM – 08:00 PM IST',
      },
    )

    assert.equal(updated.ok, true)
    if (updated.ok) {
      assert.equal(
        updated.organization.reraRegistrationNo,
        'PRM/KA/RERA/1251/446/AG/202699',
      )
      assert.equal(
        updated.organization.operatingHours,
        '09:00 AM – 08:00 PM IST',
      )
    }
  })
})
