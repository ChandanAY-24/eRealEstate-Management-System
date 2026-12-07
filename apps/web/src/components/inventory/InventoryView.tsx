import {
  AlertTriangle,
  Building2,
  Clock,
  Plus,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  NeuBadge,
  NeuButton,
  NeuCard,
  NeuInput,
} from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  detectDuplicateProperty,
  PROPERTY_STATUS_TRANSITIONS,
} from '@/repositories/propertyRepository'
import { useAppStore } from '@/stores/useAppStore'
import { usePropertyStore } from '@/stores/usePropertyStore'
import { PERSONA_PROFILES } from '@/types/domain'
import type {
  CreatePropertyInput,
  FurnishingStatus,
  PossessionStatus,
  PropertyCategory,
  PropertyListing,
  PropertyPurpose,
  PropertyStatus,
} from '@/types/property'

const STATUS_BADGE_TONE: Record<
  PropertyStatus,
  'neutral' | 'teal' | 'amber' | 'success' | 'danger'
> = {
  Draft: 'neutral',
  'Pending Verification': 'amber',
  Active: 'success',
  Reserved: 'teal',
  'Under Negotiation': 'amber',
  Sold: 'teal',
  Rented: 'teal',
  Leased: 'teal',
  Expired: 'danger',
  Archived: 'neutral',
}

const INITIAL_FORM: CreatePropertyInput = {
  title: '',
  category: 'Residential',
  propertyType: 'Apartment',
  purpose: 'Sale',
  bhk: 3,
  carpetAreaSqFt: 1450,
  priceINR: 1_95_00_000,
  city: 'Bengaluru',
  locality: 'Indiranagar',
  address: '',
  coordinates: { lat: 12.9784, lng: 77.6408 },
  reraId: '',
  reraVerified: false,
  ownershipVerified: true,
  possessionStatus: 'Ready to Move',
  furnishing: 'Semi-Furnished',
  amenities: ['Clubhouse', '24x7 Security', 'EV Charging'],
  initialStatus: 'Pending Verification',
}

export function InventoryView() {
  const { persona } = useAppStore()
  const activeActor = PERSONA_PROFILES[persona].userName
  const { properties, addProperty, changePropertyStatus } = usePropertyStore()

  const [statusFilter, setStatusFilter] = useState<PropertyStatus | 'All'>('All')
  const [createOpen, setCreateOpen] = useState(false)
  const [form, setForm] = useState<CreatePropertyInput>(INITIAL_FORM)
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [lifecycleTarget, setLifecycleTarget] =
    useState<PropertyListing | null>(null)
  const [nextStatus, setNextStatus] = useState<PropertyStatus>('Active')
  const [transitionReason, setTransitionReason] = useState('')
  const [transitionPrice, setTransitionPrice] = useState<string>('')
  const [bannerMessage, setBannerMessage] = useState<string | null>(null)

  const duplicateCheck = useMemo(
    () => detectDuplicateProperty(form, properties),
    [form, properties],
  )

  const filteredInventory = useMemo(() => {
    if (statusFilter === 'All') return properties
    return properties.filter((p) => p.status === statusFilter)
  }, [properties, statusFilter])

  const counts = useMemo(
    () => ({
      total: properties.length,
      active: properties.filter((p) => p.status === 'Active').length,
      pending: properties.filter((p) => p.status === 'Pending Verification')
        .length,
      negotiation: properties.filter((p) => p.status === 'Under Negotiation')
        .length,
    }),
    [properties],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCreateOpen(false)
        setLifecycleTarget(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openLifecycleModal = (item: PropertyListing) => {
    const allowed = PROPERTY_STATUS_TRANSITIONS[item.status]
    setLifecycleTarget(item)
    setNextStatus(allowed[0] ?? item.status)
    setTransitionReason('')
    setTransitionPrice(String(item.priceINR))
  }

  const handleCreateSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = addProperty(form, activeActor)
    if (!result.ok) {
      setFormErrors(result.errors)
      return
    }
    setFormErrors({})
    setCreateOpen(false)
    setForm(INITIAL_FORM)
    setBannerMessage(
      `Created ${result.property.id} in "${result.property.status}" status.${
        result.duplicate.isDuplicate
          ? ` Warning: Potential duplicate of ${result.duplicate.matchedPropertyId}.`
          : ''
      }`,
    )
  }

  const handleTransitionSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!lifecycleTarget) return
    const parsedPrice = Number(transitionPrice)
    changePropertyStatus(
      lifecycleTarget.id,
      nextStatus,
      activeActor,
      transitionReason || `Updated status to ${nextStatus}`,
      Number.isFinite(parsedPrice) && parsedPrice > 0
        ? parsedPrice
        : undefined,
    )
    setBannerMessage(
      `${lifecycleTarget.id} transitioned from ${lifecycleTarget.status} → ${nextStatus} by ${activeActor}.`,
    )
    setLifecycleTarget(null)
  }

  return (
    <div className="space-y-6">
      {bannerMessage && (
        <NeuCard
          variant="sm"
          className="flex items-center justify-between gap-3 py-2.5"
        >
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {bannerMessage}
          </p>
          <button
            type="button"
            aria-label="Dismiss status message"
            onClick={() => setBannerMessage(null)}
            className="neu-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-xl cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </NeuCard>
      )}

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <NeuCard variant="sm">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Total Inventory
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold">{counts.total}</p>
        </NeuCard>
        <NeuCard variant="sm">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Active Marketplace
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold text-[var(--status-success)]">
            {counts.active}
          </p>
        </NeuCard>
        <NeuCard variant="sm">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Pending Verification
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold text-[var(--accent-amber)]">
            {counts.pending}
          </p>
        </NeuCard>
        <NeuCard variant="sm">
          <p className="text-xs font-medium text-[var(--text-muted)]">
            Under Negotiation
          </p>
          <p className="mt-1 font-mono-num text-2xl font-bold text-[var(--accent-primary)]">
            {counts.negotiation}
          </p>
        </NeuCard>
      </div>

      {/* Controls & Status Filters */}
      <NeuCard className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              'All',
              'Draft',
              'Pending Verification',
              'Active',
              'Under Negotiation',
              'Reserved',
              'Sold',
            ] as const
          ).map((st) => (
            <NeuButton
              key={st}
              type="button"
              active={statusFilter === st}
              onClick={() => setStatusFilter(st)}
              className="px-3 py-1.5 text-xs"
            >
              {st}
            </NeuButton>
          ))}
        </div>

        <NeuButton
          type="button"
          variant="primary"
          onClick={() => setCreateOpen(true)}
        >
          <Plus className="h-4 w-4" />
          New Property Listing
        </NeuButton>
      </NeuCard>

      {/* Inventory Cards / Responsive Table */}
      <div className="space-y-4">
        {filteredInventory.map((item) => (
          <NeuCard
            key={item.id}
            className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono-num text-xs font-bold text-[var(--text-muted)]">
                  {item.id}
                </span>
                <NeuBadge tone={STATUS_BADGE_TONE[item.status]}>
                  {item.status}
                </NeuBadge>
                <NeuBadge tone={item.reraVerified ? 'success' : 'amber'}>
                  <ShieldCheck className="h-3 w-3" />
                  {item.reraVerified ? 'RERA Verified' : 'RERA Pending'}
                </NeuBadge>
              </div>
              <h3 className="font-display text-lg font-bold truncate">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                {item.locality}, {item.city} · {item.category} ({item.purpose}) ·{' '}
                <span className="font-mono-num font-semibold text-[var(--text-primary)]">
                  {formatINR(item.priceINR)}
                </span>{' '}
                · {item.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                RERA: <span className="font-mono-num">{item.reraId}</span> ·
                Agent: {item.assignedAgent} · History entries:{' '}
                {item.statusHistory.length}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <NeuButton
                type="button"
                onClick={() => openLifecycleModal(item)}
              >
                <Clock className="h-4 w-4" />
                Lifecycle & History
              </NeuButton>
            </div>
          </NeuCard>
        ))}
      </div>

      {/* Create Property Modal (AC-003-01 & AC-003-03) */}
      {createOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Create New Property Listing"
          className="neu-modal-scrim fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <NeuCard className="w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold">
                  New Property Listing
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Generates a unique Property ID in Draft or Pending Verification status with duplicate detection.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close create listing modal"
                onClick={() => setCreateOpen(false)}
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {duplicateCheck.isDuplicate && (
              <div
                role="alert"
                className="neu-inset rounded-xl p-3.5 border border-[var(--accent-amber)]/40 flex items-start gap-3"
              >
                <AlertTriangle className="h-5 w-5 shrink-0 text-[var(--accent-amber)] mt-0.5" />
                <div className="text-xs space-y-1">
                  <p className="font-bold text-[var(--accent-amber)]">
                    Potential Duplicate Detected ({duplicateCheck.matchedPropertyId})
                  </p>
                  <p className="text-[var(--text-secondary)]">
                    {duplicateCheck.reason} Matched: {duplicateCheck.matchedTitle}.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-semibold sm:col-span-2">
                  <span>Listing Title *</span>
                  <NeuInput
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="e.g. Emerald Greens · 3 BHK Corner"
                  />
                  {formErrors.title && (
                    <span className="text-[var(--status-danger)]">
                      {formErrors.title}
                    </span>
                  )}
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Category</span>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as PropertyCategory,
                      })
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Industrial">Industrial</option>
                    <option value="Land">Land</option>
                    <option value="Mixed-use">Mixed-use</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Purpose</span>
                  <select
                    value={form.purpose}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        purpose: e.target.value as PropertyPurpose,
                      })
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    <option value="Sale">Sale</option>
                    <option value="Rent">Rent</option>
                    <option value="Lease">Lease</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>City *</span>
                  <NeuInput
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Locality *</span>
                  <NeuInput
                    value={form.locality}
                    onChange={(e) =>
                      setForm({ ...form, locality: e.target.value })
                    }
                  />
                </label>

                <label className="space-y-1 text-xs font-semibold sm:col-span-2">
                  <span>Street Address *</span>
                  <NeuInput
                    value={form.address}
                    onChange={(e) =>
                      setForm({ ...form, address: e.target.value })
                    }
                    placeholder="e.g. 100 Feet Road, Indiranagar, Bengaluru 560038"
                  />
                  {formErrors.address && (
                    <span className="text-[var(--status-danger)]">
                      {formErrors.address}
                    </span>
                  )}
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Price (INR) *</span>
                  <NeuInput
                    type="number"
                    value={form.priceINR}
                    onChange={(e) =>
                      setForm({ ...form, priceINR: Number(e.target.value) })
                    }
                  />
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Carpet Area (sq.ft) *</span>
                  <NeuInput
                    type="number"
                    value={form.carpetAreaSqFt}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        carpetAreaSqFt: Number(e.target.value),
                      })
                    }
                  />
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>BHK</span>
                  <NeuInput
                    type="number"
                    min={0}
                    max={10}
                    value={form.bhk}
                    onChange={(e) =>
                      setForm({ ...form, bhk: Number(e.target.value) })
                    }
                  />
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>RERA ID *</span>
                  <NeuInput
                    value={form.reraId}
                    onChange={(e) =>
                      setForm({ ...form, reraId: e.target.value })
                    }
                    placeholder="e.g. PRM/KA/RERA/1251/..."
                  />
                  {formErrors.reraId && (
                    <span className="text-[var(--status-danger)]">
                      {formErrors.reraId}
                    </span>
                  )}
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Possession</span>
                  <select
                    value={form.possessionStatus}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        possessionStatus: e.target.value as PossessionStatus,
                      })
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    <option value="Ready to Move">Ready to Move</option>
                    <option value="Under Construction">Under Construction</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Furnishing</span>
                  <select
                    value={form.furnishing}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        furnishing: e.target.value as FurnishingStatus,
                      })
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    <option value="Unfurnished">Unfurnished</option>
                    <option value="Semi-Furnished">Semi-Furnished</option>
                    <option value="Fully Furnished">Fully Furnished</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-semibold sm:col-span-2">
                  <span>Initial Status</span>
                  <select
                    value={form.initialStatus}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        initialStatus: e.target.value as
                          | 'Draft'
                          | 'Pending Verification',
                      })
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    <option value="Draft">Draft</option>
                    <option value="Pending Verification">
                      Pending Verification
                    </option>
                  </select>
                </label>
              </div>

              <div className="flex flex-wrap justify-end gap-2.5 pt-2">
                <NeuButton type="button" onClick={() => setCreateOpen(false)}>
                  Cancel
                </NeuButton>
                <NeuButton type="submit" variant="primary">
                  <Building2 className="h-4 w-4" />
                  Save Property
                </NeuButton>
              </div>
            </form>
          </NeuCard>
        </div>
      )}

      {/* Lifecycle & Audit History Modal (AC-003-02) */}
      {lifecycleTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lifecycle and history for ${lifecycleTarget.id}`}
          className="neu-modal-scrim fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <NeuCard className="w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-num text-xs text-[var(--text-muted)]">
                  {lifecycleTarget.id}
                </span>
                <h3 className="font-display text-xl font-bold">
                  {lifecycleTarget.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Current Status: <strong>{lifecycleTarget.status}</strong> ·
                  Actor: <strong>{activeActor}</strong>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close lifecycle modal"
                onClick={() => setLifecycleTarget(null)}
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleTransitionSubmit}
              className="neu-inset rounded-xl p-4 space-y-3"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Record Status / Price Transition
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-semibold">
                  <span>Next Status</span>
                  <select
                    value={nextStatus}
                    onChange={(e) =>
                      setNextStatus(e.target.value as PropertyStatus)
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    {PROPERTY_STATUS_TRANSITIONS[lifecycleTarget.status].map(
                      (st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ),
                    )}
                  </select>
                </label>

                <label className="space-y-1 text-xs font-semibold">
                  <span>Updated Price (INR)</span>
                  <NeuInput
                    type="number"
                    value={transitionPrice}
                    onChange={(e) => setTransitionPrice(e.target.value)}
                  />
                </label>

                <label className="space-y-1 text-xs font-semibold sm:col-span-2">
                  <span>Audit Reason *</span>
                  <NeuInput
                    required
                    value={transitionReason}
                    onChange={(e) => setTransitionReason(e.target.value)}
                    placeholder="e.g. RERA documents verified by Branch Admin"
                  />
                </label>
              </div>
              <div className="flex justify-end">
                <NeuButton type="submit" variant="primary">
                  Commit Transition
                </NeuButton>
              </div>
            </form>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                property_status_history Audit Trail
              </p>
              <div className="space-y-2">
                {lifecycleTarget.statusHistory
                  .slice()
                  .reverse()
                  .map((entry, idx) => (
                    <div
                      key={`${entry.timestamp}-${idx}`}
                      className="neu-sm rounded-xl p-3 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[var(--text-primary)]">
                          {entry.fromStatus ?? 'Created'} → {entry.toStatus}
                        </span>
                        <span className="font-mono-num text-[var(--text-muted)]">
                          {new Date(entry.timestamp).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-[var(--text-secondary)]">
                        {entry.reason}
                      </p>
                      <p className="text-[var(--text-muted)]">
                        Actor: <strong>{entry.actor}</strong>
                        {entry.priceINR
                          ? ` · Price: ${formatINR(entry.priceINR)}`
                          : ''}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </NeuCard>
        </div>
      )}
    </div>
  )
}
