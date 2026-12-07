import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  createVaultDocument,
  generateSignedVaultUrl,
  verifyVaultDocument,
} from './documentRepository.ts'

describe('FEAT-013 Document & Legal Vault (RERA/KYC)', () => {
  it('TEST-013-01 / AC-013-01: creates private vault record in rera-kyc-vault', () => {
    const doc = createVaultDocument({
      organizationId: 'ORG-APEX-01',
      title: 'MahaRERA Certificate P51800047219',
      category: 'RERA Certificate',
      propertyId: 'PROP-BOM-102',
      uploadedBy: 'Rajeshwari Kulkarni',
    })
    assert.equal(doc.bucket, 'rera-kyc-vault')
    assert.equal(doc.status, 'Pending Review')
    assert.ok(doc.storagePath.startsWith('ORG-APEX-01/'))
  })

  it('TEST-013-02 / AC-013-02: verifies document and appends audit trail', () => {
    const doc = createVaultDocument({
      organizationId: 'ORG-APEX-01',
      title: 'Owner PAN KYC',
      category: 'Owner KYC',
      propertyId: 'PROP-BLR-101',
      uploadedBy: 'Priya Nair',
    })
    const verified = verifyVaultDocument(doc, 'Verified', 'Vikramaditya Rao')
    assert.equal(verified.status, 'Verified')
    assert.equal(verified.auditTrail.length, 2)
  })

  it('TEST-013-03 / AC-013-03: issues bounded signed URL for same org and denies cross-org (403)', () => {
    const doc = createVaultDocument({
      organizationId: 'ORG-APEX-01',
      title: 'Sale Agreement Draft',
      category: 'Sale Agreement',
      propertyId: 'PROP-BLR-101',
      uploadedBy: 'Priya Nair',
    })
    const allowed = generateSignedVaultUrl(doc, 'ORG-APEX-01', 900)
    assert.equal(allowed.ok, true)
    const denied = generateSignedVaultUrl(doc, 'ORG-OTHER-99', 900)
    assert.equal(denied.ok, false)
    if (!denied.ok) assert.equal(denied.status, 403)
  })
})
