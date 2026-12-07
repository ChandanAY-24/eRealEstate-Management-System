export type DocumentCategory =
  | 'RERA Certificate'
  | 'Owner KYC'
  | 'Sale Agreement'
  | 'Booking Receipt'

export type DocumentStatus = 'Pending Review' | 'Verified' | 'Rejected'

export interface DocumentAuditEntry {
  actor: string
  action: string
  timestamp: string
}

export interface VaultDocument {
  id: string
  organizationId: string
  bucket: 'rera-kyc-vault' | 'property-media'
  title: string
  category: DocumentCategory
  propertyId: string
  uploadedBy: string
  status: DocumentStatus
  storagePath: string
  auditTrail: DocumentAuditEntry[]
}

export function createVaultDocument(input: {
  organizationId: string
  title: string
  category: DocumentCategory
  propertyId: string
  uploadedBy: string
}): VaultDocument {
  const id = `DOC-${Date.now().toString().slice(-6)}`
  return {
    id,
    organizationId: input.organizationId,
    bucket: 'rera-kyc-vault',
    title: input.title.trim(),
    category: input.category,
    propertyId: input.propertyId,
    uploadedBy: input.uploadedBy,
    status: 'Pending Review',
    storagePath: `${input.organizationId}/${input.propertyId}/${id}.pdf`,
    auditTrail: [
      {
        actor: input.uploadedBy,
        action: 'Uploaded to private rera-kyc-vault',
        timestamp: new Date().toISOString(),
      },
    ],
  }
}

export function verifyVaultDocument(
  doc: VaultDocument,
  nextStatus: 'Verified' | 'Rejected',
  actor: string,
): VaultDocument {
  return {
    ...doc,
    status: nextStatus,
    auditTrail: [
      ...doc.auditTrail,
      {
        actor,
        action: `Marked ${nextStatus}`,
        timestamp: new Date().toISOString(),
      },
    ],
  }
}

export function generateSignedVaultUrl(
  doc: VaultDocument,
  requesterOrgId: string,
  expiresInSeconds = 900,
): { ok: true; url: string; expiresInSeconds: number } | { ok: false; status: 403; error: string } {
  if (doc.organizationId !== requesterOrgId) {
    return {
      ok: false,
      status: 403,
      error: '403 Forbidden: Cross-organization document access denied.',
    }
  }
  const boundedExpiry = Math.min(3600, Math.max(60, expiresInSeconds))
  return {
    ok: true,
    url: `https://vault.erealestate.in/storage/v1/object/sign/${doc.bucket}/${doc.storagePath}?token=demo&expires=${boundedExpiry}`,
    expiresInSeconds: boundedExpiry,
  }
}
