import { Building2, Check, GitBranch, Plus } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import {
  NeuBadge,
  NeuButton,
  NeuCard,
  NeuInput,
} from '@/components/ui/NeuPrimitives'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import { usePropertyStore } from '@/stores/usePropertyStore'

export function OrgBranchView() {
  const { organization, branches, addBranch, updateOrg } = useAuthOrgStore()
  const { properties } = usePropertyStore()

  const [reraNo, setReraNo] = useState(organization.reraRegistrationNo)
  const [hours, setHours] = useState(organization.operatingHours)
  const [branchName, setBranchName] = useState('')
  const [branchCity, setBranchCity] = useState('')
  const [savedNotice, setSavedNotice] = useState<string | null>(null)

  const handleSaveOrg = (e: FormEvent) => {
    e.preventDefault()
    const res = updateOrg({ reraRegistrationNo: reraNo, operatingHours: hours })
    if (res.ok) {
      setSavedNotice('Organization RERA registration and operating hours updated.')
    }
  }

  const handleAddBranch = (e: FormEvent) => {
    e.preventDefault()
    const res = addBranch({ name: branchName, city: branchCity })
    if (res.ok) {
      setBranchName('')
      setBranchCity('')
      setSavedNotice(`Created branch ${res.branch.id} (${res.branch.name}).`)
    }
  }

  return (
    <div className="space-y-6">
      {savedNotice && (
        <NeuCard variant="sm" className="flex items-center gap-2 py-2.5">
          <Check className="h-4 w-4 text-[var(--status-success)]" />
          <p className="text-sm font-medium">{savedNotice}</p>
        </NeuCard>
      )}

      {/* Organization Config (AC-002-02) */}
      <NeuCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold">
              {organization.name} ({organization.id})
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Multi-tenant organization RERA registration and operating configuration.
            </p>
          </div>
          <NeuBadge tone="teal">
            Tier: {organization.subscriptionTier}
          </NeuBadge>
        </div>

        <form onSubmit={handleSaveOrg} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <label className="space-y-1 text-xs font-semibold">
            <span>Organization RERA Registration</span>
            <NeuInput
              value={reraNo}
              onChange={(e) => setReraNo(e.target.value)}
            />
          </label>
          <label className="space-y-1 text-xs font-semibold">
            <span>Operating Hours</span>
            <NeuInput
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </label>
          <NeuButton type="submit" variant="primary">
            <Building2 className="h-4 w-4" />
            Save Org Config
          </NeuButton>
        </form>
      </NeuCard>

      {/* Branch Directory & Setup (AC-002-01) */}
      <NeuCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold">
            Active Branches ({branches.length})
          </h3>
          <NeuBadge tone="amber">ABAC Branch Scoped</NeuBadge>
        </div>

        <form onSubmit={handleAddBranch} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <label className="space-y-1 text-xs font-semibold">
            <span>New Branch Name</span>
            <NeuInput
              required
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              placeholder="e.g. Chennai · Adyar Branch"
            />
          </label>
          <label className="space-y-1 text-xs font-semibold">
            <span>City</span>
            <NeuInput
              required
              value={branchCity}
              onChange={(e) => setBranchCity(e.target.value)}
              placeholder="e.g. Chennai"
            />
          </label>
          <NeuButton type="submit" variant="primary">
            <Plus className="h-4 w-4" />
            Add Branch
          </NeuButton>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {branches.map((branch) => {
            const branchProps = properties.filter(
              (p) => p.branchId === branch.id,
            ).length
            return (
              <div key={branch.id} className="neu-inset rounded-xl p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-bold text-[var(--accent-primary)]">
                    {branch.id}
                  </span>
                  <NeuBadge tone="neutral">{branch.city}</NeuBadge>
                </div>
                <p className="font-display font-bold text-sm flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
                  {branch.name}
                </p>
                <p className="text-xs text-[var(--text-muted)]">
                  Scoped Properties:{' '}
                  <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                    {branchProps}
                  </span>
                </p>
              </div>
            )
          })}
        </div>
      </NeuCard>
    </div>
  )
}
