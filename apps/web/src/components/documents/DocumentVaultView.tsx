import { CheckCircle2, FileLock2, KeyRound, Upload } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import {
  createVaultDocument,
  generateSignedVaultUrl,
  verifyVaultDocument,
  type DocumentCategory,
  type VaultDocument,
} from '@/repositories/documentRepository'

const SEED_DOCS: VaultDocument[] = [
  {
    id: 'DOC-101',
    organizationId: 'ORG-APEX-01',
    bucket: 'rera-kyc-vault',
    title: 'Karnataka RERA Registration Certificate',
    category: 'RERA Certificate',
    propertyId: 'PROP-BLR-101',
    uploadedBy: 'Priya Nair',
    status: 'Verified',
    storagePath: 'ORG-APEX-01/PROP-BLR-101/DOC-101.pdf',
    auditTrail: [
      {
        actor: 'Priya Nair',
        action: 'Uploaded to private rera-kyc-vault',
        timestamp: '2026-12-06T09:00:00Z',
      },
      {
        actor: 'Vikramaditya Rao',
        action: 'Marked Verified',
        timestamp: '2026-12-06T10:20:00Z',
      },
    ],
  },
  {
    id: 'DOC-102',
    organizationId: 'ORG-APEX-01',
    bucket: 'rera-kyc-vault',
    title: 'Owner Identity & Title Deed KYC',
    category: 'Owner KYC',
    propertyId: 'PROP-PNQ-103',
    uploadedBy: 'Rajeshwari Kulkarni',
    status: 'Pending Review',
    storagePath: 'ORG-APEX-01/PROP-PNQ-103/DOC-102.pdf',
    auditTrail: [
      {
        actor: 'Rajeshwari Kulkarni',
        action: 'Uploaded to private rera-kyc-vault',
        timestamp: '2026-12-07T08:10:00Z',
      },
    ],
  },
]

export function DocumentVaultView() {
  const [docs, setDocs] = useState<VaultDocument[]>(SEED_DOCS)
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<DocumentCategory>('RERA Certificate')
  const [propertyId, setPropertyId] = useState('PROP-BLR-101')
  const [signedUrls, setSignedUrls] = useState<Record<string, string>>({})

  const handleUpload = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    const next = createVaultDocument({
      organizationId: 'ORG-APEX-01',
      title,
      category,
      propertyId,
      uploadedBy: 'Current User',
    })
    setDocs((prev) => [next, ...prev])
    setTitle('')
  }

  const handleVerify = (id: string) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === id ? verifyVaultDocument(d, 'Verified', 'Admin Reviewer') : d,
      ),
    )
  }

  const handleSignedUrl = (doc: VaultDocument) => {
    const res = generateSignedVaultUrl(doc, 'ORG-APEX-01', 900)
    if (res.ok) {
      setSignedUrls((prev) => ({ ...prev, [doc.id]: res.url }))
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <NeuBadge tone="teal">FEAT-013 · Private Vault</NeuBadge>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          RERA &amp; KYC Document Vault
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Org-scoped private storage (`rera-kyc-vault`) with verification
          workflow, audit trail, and 15-minute signed URLs.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <NeuCard className="lg:col-span-4 space-y-4">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Upload className="h-4 w-4 text-[var(--accent-primary)]" />
            Upload Legal / KYC Doc
          </h3>

          <form onSubmit={handleUpload} className="space-y-3 text-xs">
            <NeuInput
              required
              placeholder="Document title (e.g., Occupancy Certificate)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <select
              aria-label="Document Category"
              value={category}
              onChange={(e) => setCategory(e.target.value as DocumentCategory)}
              className="neu-inset neu-focus w-full min-h-[42px] rounded-xl px-3 bg-transparent"
            >
              <option value="RERA Certificate">RERA Certificate</option>
              <option value="Owner KYC">Owner KYC</option>
              <option value="Sale Agreement">Sale Agreement</option>
              <option value="Booking Receipt">Booking Receipt</option>
            </select>
            <NeuInput
              placeholder="Property ID (e.g., PROP-BLR-101)"
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
            />
            <NeuButton type="submit" variant="primary" className="w-full">
              Upload to Private Vault
            </NeuButton>
          </form>
        </NeuCard>

        <div className="lg:col-span-8 space-y-3.5">
          {docs.map((doc) => (
            <NeuCard key={doc.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <NeuBadge
                      tone={doc.status === 'Verified' ? 'success' : 'amber'}
                    >
                      <FileLock2 className="h-3 w-3" />
                      {doc.status}
                    </NeuBadge>
                    <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                      {doc.storagePath}
                    </span>
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold">
                    {doc.title}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {doc.category} · {doc.propertyId} · Uploaded by{' '}
                    {doc.uploadedBy}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {doc.status !== 'Verified' && (
                    <NeuButton
                      type="button"
                      variant="primary"
                      onClick={() => handleVerify(doc.id)}
                      className="text-xs"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verify
                    </NeuButton>
                  )}
                  <NeuButton
                    type="button"
                    onClick={() => handleSignedUrl(doc)}
                    className="text-xs"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    Signed URL
                  </NeuButton>
                </div>
              </div>

              {signedUrls[doc.id] && (
                <div className="neu-inset rounded-xl p-2.5 text-[11px] font-mono-num text-[var(--accent-primary)] break-all">
                  {signedUrls[doc.id]}
                </div>
              )}
            </NeuCard>
          ))}
        </div>
      </div>
    </div>
  )
}
