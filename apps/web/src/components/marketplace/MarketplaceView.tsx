import {
  Check,
  Compass,
  Eye,
  Heart,
  Layers,
  MapPin,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import {
  NeuBadge,
  NeuButton,
  NeuCard,
  NeuInput,
} from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  buildComparisonMatrix,
  filterMarketplaceProperties,
} from '@/repositories/propertyRepository'
import { usePropertyStore } from '@/stores/usePropertyStore'
import type {
  PropertyCategory,
  PropertyListing,
  PropertyPurpose,
} from '@/types/property'

const CITY_OPTIONS = ['All', 'Bengaluru', 'Mumbai', 'Pune', 'Gurugram', 'Hyderabad']

const BUDGET_OPTIONS: { label: string; value: number | null }[] = [
  { label: 'Any Budget', value: null },
  { label: 'Up to ₹1.5 Cr', value: 1_50_00_000 },
  { label: 'Up to ₹2.5 Cr', value: 2_50_00_000 },
  { label: 'Up to ₹4.0 Cr', value: 4_00_00_000 },
  { label: 'Up to ₹6.0 Cr', value: 6_00_00_000 },
]

export function MarketplaceView() {
  const {
    properties,
    filters,
    shortlistIds,
    favoriteIds,
    setFilters,
    resetFilters,
    toggleShortlist,
    removeFromShortlist,
    clearShortlist,
    toggleFavorite,
  } = usePropertyStore()

  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')
  const [compareOpen, setCompareOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] =
    useState<PropertyListing | null>(null)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const filteredProperties = useMemo(
    () => filterMarketplaceProperties(properties, filters),
    [properties, filters],
  )

  const comparisonItems = useMemo(
    () => buildComparisonMatrix(properties, shortlistIds),
    [properties, shortlistIds],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCompareOpen(false)
        setSelectedProperty(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleToggleShortlist = (id: string) => {
    const result = toggleShortlist(id)
    if (result.limitReached) {
      setStatusMessage(
        'Compare shortlist is limited to 4 properties. Remove one to add another.',
      )
    } else if (result.added) {
      setStatusMessage('Added property to side-by-side comparison tray.')
    } else {
      setStatusMessage('Removed property from comparison tray.')
    }
  }

  return (
    <div className="space-y-6">
      {/* Live status feedback for screen readers & users */}
      <div aria-live="polite" className="sr-only">
        {statusMessage ?? `${filteredProperties.length} active properties shown`}
      </div>

      {statusMessage && (
        <NeuCard
          variant="sm"
          className="flex items-center justify-between gap-3 border border-[var(--accent-primary)]/20 py-2.5"
        >
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {statusMessage}
          </p>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            aria-label="Dismiss notification"
            className="neu-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--text-secondary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </NeuCard>
      )}

      {/* Search & Faceted Filters */}
      <NeuCard className="space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <NeuInput
              aria-label="Search marketplace by city, locality, title, or RERA ID"
              placeholder='Search city, locality, amenity, or RERA ID (e.g. "Indiranagar" or "P51800047219")...'
              value={filters.query}
              onChange={(e) => setFilters({ query: e.target.value })}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <NeuButton
              type="button"
              active={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <Layers className="h-4 w-4" />
              Grid
            </NeuButton>
            <NeuButton
              type="button"
              active={viewMode === 'map'}
              onClick={() => setViewMode('map')}
            >
              <Compass className="h-4 w-4" />
              Map Clusters
            </NeuButton>
            <NeuButton type="button" onClick={resetFilters}>
              <RotateCcw className="h-4 w-4" />
              Reset
            </NeuButton>
          </div>
        </div>

        {/* Faceted Filter Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <label className="space-y-1 text-xs font-semibold text-[var(--text-secondary)]">
            <span>City</span>
            <select
              aria-label="Filter by city"
              value={filters.city}
              onChange={(e) => setFilters({ city: e.target.value })}
              className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] cursor-pointer"
            >
              {CITY_OPTIONS.map((city) => (
                <option key={city} value={city}>
                  {city === 'All' ? 'All Cities' : city}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[var(--text-secondary)]">
            <span>Max Budget (INR)</span>
            <select
              aria-label="Filter by maximum budget"
              value={filters.maxBudgetINR ?? ''}
              onChange={(e) =>
                setFilters({
                  maxBudgetINR: e.target.value ? Number(e.target.value) : null,
                })
              }
              className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] cursor-pointer"
            >
              {BUDGET_OPTIONS.map((opt) => (
                <option key={opt.label} value={opt.value ?? ''}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[var(--text-secondary)]">
            <span>Configuration (BHK)</span>
            <select
              aria-label="Filter by BHK"
              value={String(filters.bhk)}
              onChange={(e) =>
                setFilters({
                  bhk: e.target.value === 'All' ? 'All' : Number(e.target.value),
                })
              }
              className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] cursor-pointer"
            >
              <option value="All">Any BHK</option>
              <option value="1">1 BHK</option>
              <option value="2">2 BHK</option>
              <option value="3">3 BHK</option>
              <option value="4">4+ BHK</option>
            </select>
          </label>

          <label className="space-y-1 text-xs font-semibold text-[var(--text-secondary)]">
            <span>Purpose & Category</span>
            <select
              aria-label="Filter by purpose"
              value={filters.purpose}
              onChange={(e) =>
                setFilters({
                  purpose: e.target.value as PropertyPurpose | 'All',
                })
              }
              className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm text-[var(--text-primary)] cursor-pointer"
            >
              <option value="All">Buy, Rent & Lease</option>
              <option value="Sale">Buy (Sale)</option>
              <option value="Rent">Rent</option>
              <option value="Lease">Commercial Lease</option>
            </select>
          </label>

          <div className="flex flex-col justify-end">
            <NeuButton
              type="button"
              active={filters.reraOnly}
              onClick={() => setFilters({ reraOnly: !filters.reraOnly })}
              className="w-full justify-between"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)]" />
                RERA Verified
              </span>
              {filters.reraOnly && <Check className="h-4 w-4 text-[var(--accent-primary)]" />}
            </NeuButton>
          </div>
        </div>

        {/* Category Pills + Active Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2">
            {(['All', 'Residential', 'Commercial', 'Land'] as const).map(
              (cat) => (
                <NeuButton
                  key={cat}
                  type="button"
                  active={filters.category === cat}
                  onClick={() =>
                    setFilters({ category: cat as PropertyCategory | 'All' })
                  }
                  className="px-3 py-1.5 text-xs"
                >
                  {cat}
                </NeuButton>
              ),
            )}
          </div>
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            Showing{' '}
            <span className="font-mono-num text-[var(--text-primary)]">
              {filteredProperties.length}
            </span>{' '}
            Active verified listings
          </p>
        </div>
      </NeuCard>

      {/* Compare Tray (Sticky Summary) */}
      {shortlistIds.length > 0 && (
        <NeuCard
          variant="sm"
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <NeuBadge tone="teal">
              <Scale className="h-3.5 w-3.5" />
              Compare ({shortlistIds.length}/4)
            </NeuBadge>
            {comparisonItems.map((item) => (
              <span
                key={item.id}
                className="neu-inset inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
              >
                {item.id}
                <button
                  type="button"
                  aria-label={`Remove ${item.title} from comparison`}
                  onClick={() => removeFromShortlist(item.id)}
                  className="text-[var(--text-muted)] hover:text-[var(--status-danger)] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <NeuButton type="button" onClick={clearShortlist}>
              Clear
            </NeuButton>
            <NeuButton
              type="button"
              variant="primary"
              disabled={shortlistIds.length < 2}
              onClick={() => setCompareOpen(true)}
            >
              <Scale className="h-4 w-4" />
              Compare Side-by-Side
            </NeuButton>
          </div>
        </NeuCard>
      )}

      {/* Map Cluster View or Property Grid */}
      {filteredProperties.length === 0 ? (
        <NeuCard className="text-center py-12 space-y-3">
          <SlidersHorizontal className="h-8 w-8 mx-auto text-[var(--text-muted)]" />
          <h3 className="font-display text-lg font-bold">
            No Active Listings Match These Filters
          </h3>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            Draft, Pending Verification, and Under Negotiation properties are excluded from the public marketplace. Try broadening your budget or city filter.
          </p>
          <NeuButton type="button" variant="primary" onClick={resetFilters}>
            Reset All Filters
          </NeuButton>
        </NeuCard>
      ) : viewMode === 'map' ? (
        <NeuCard className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg font-bold">
                Spatial Locality Clusters (Stage A Interactive Preview)
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Select any metro cluster pin to inspect active coordinates and RERA-verified inventory.
              </p>
            </div>
            <NeuBadge tone="amber">PostGIS Ready (Stage B)</NeuBadge>
          </div>
          <div className="neu-inset rounded-2xl p-4 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProperties.map((item) => (
              <div
                key={item.id}
                className="neu-sm rounded-xl p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-num text-xs font-semibold text-[var(--accent-primary)]">
                      {item.coordinates.lat.toFixed(4)}°N, {item.coordinates.lng.toFixed(4)}°E
                    </span>
                    <NeuBadge tone={item.reraVerified ? 'success' : 'amber'}>
                      {item.reraVerified ? 'RERA' : 'Pending'}
                    </NeuBadge>
                  </div>
                  <p className="font-display font-bold text-sm">{item.title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {item.locality}, {item.city}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-sm font-bold">
                    {formatINR(item.priceINR)}
                  </span>
                  <NeuButton
                    type="button"
                    onClick={() => setSelectedProperty(item)}
                    className="px-3 py-1.5 text-xs"
                  >
                    Inspect
                  </NeuButton>
                </div>
              </div>
            ))}
          </div>
        </NeuCard>
      ) : (
        <section
          aria-label="Marketplace Listings"
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          {filteredProperties.map((item) => {
            const isShortlisted = shortlistIds.includes(item.id)
            const isFavorite = favoriteIds.includes(item.id)
            const pricePerSqFt = Math.round(
              item.priceINR / Math.max(1, item.carpetAreaSqFt),
            )

            return (
              <NeuCard
                key={item.id}
                className="flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-num text-xs font-semibold text-[var(--text-muted)]">
                      {item.id} · {item.purpose}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.reraVerified ? (
                        <NeuBadge tone="success">
                          <ShieldCheck className="h-3 w-3" />
                          RERA Verified
                        </NeuBadge>
                      ) : (
                        <NeuBadge tone="amber">RERA Pending</NeuBadge>
                      )}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                      <MapPin className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                      {item.locality}, {item.city}
                    </p>
                  </div>

                  <div className="neu-inset rounded-xl p-3 grid grid-cols-2 gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-[var(--text-muted)]">
                        {item.purpose === 'Sale' ? 'Guide Price' : 'Monthly Rent'}
                      </p>
                      <p className="font-mono-num text-base font-bold text-[var(--text-primary)]">
                        {formatINR(item.priceINR)}
                      </p>
                      <p className="font-mono-num text-[11px] text-[var(--text-muted)]">
                        ₹{pricePerSqFt.toLocaleString('en-IN')}/sq.ft
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-medium text-[var(--text-muted)]">
                        Carpet Area
                      </p>
                      <p className="font-mono-num text-sm font-semibold text-[var(--text-primary)]">
                        {item.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft
                      </p>
                      <p className="text-[11px] text-[var(--text-secondary)]">
                        {item.possessionStatus}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {item.amenities.slice(0, 3).map((amenity) => (
                      <span
                        key={amenity}
                        className="neu-sm rounded-lg px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <NeuButton
                      type="button"
                      active={isShortlisted}
                      onClick={() => handleToggleShortlist(item.id)}
                      className="px-3 text-xs"
                    >
                      <Scale className="h-3.5 w-3.5" />
                      {isShortlisted ? 'Shortlisted' : 'Compare'}
                    </NeuButton>
                    <button
                      type="button"
                      aria-label={
                        isFavorite
                          ? `Remove ${item.title} from favorites`
                          : `Save ${item.title} to favorites`
                      }
                      onClick={() => toggleFavorite(item.id)}
                      data-active={isFavorite ? 'true' : undefined}
                      className="neu-btn flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded-xl text-[var(--text-secondary)] neu-focus cursor-pointer"
                    >
                      <Heart
                        className={`h-4 w-4 ${isFavorite ? 'fill-[var(--status-danger)] text-[var(--status-danger)]' : ''}`}
                      />
                    </button>
                  </div>

                  <NeuButton
                    type="button"
                    variant="primary"
                    onClick={() => setSelectedProperty(item)}
                    className="px-3.5 text-xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Details
                  </NeuButton>
                </div>
              </NeuCard>
            )
          })}
        </section>
      )}

      {/* Side-by-Side Comparison Modal (AC-004-02) */}
      {compareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Side-by-Side Property Comparison"
          className="neu-modal-scrim fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <NeuCard className="w-full max-w-5xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold">
                  Side-by-Side Property Comparison
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Comparing {comparisonItems.length} shortlisted properties across INR price, carpet area, rate/sq.ft, and possession.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close comparison modal"
                onClick={() => setCompareOpen(false)}
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-subtle)]">
                    <th className="py-3 pr-4 font-semibold text-[var(--text-muted)]">
                      Attribute
                    </th>
                    {comparisonItems.map((item) => (
                      <th key={item.id} className="py-3 px-3 font-display font-bold min-w-[180px]">
                        <div>{item.title}</div>
                        <div className="font-mono-num text-xs font-normal text-[var(--text-muted)]">
                          {item.id}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">Price (INR)</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-mono-num font-bold">
                        {formatINR(item.priceINR)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">Carpet Area</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-mono-num">
                        {item.carpetAreaSqFt.toLocaleString('en-IN')} sq.ft
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">Price / sq.ft</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 font-mono-num">
                        ₹{item.pricePerSqFt.toLocaleString('en-IN')}/sq.ft
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">Possession</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3">{item.possessionStatus}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">Furnishing</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3">{item.furnishing}</td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">RERA Status</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3">
                        <NeuBadge tone={item.reraVerified ? 'success' : 'amber'}>
                          {item.reraVerified ? 'Verified' : 'Pending'}
                        </NeuBadge>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-medium text-[var(--text-secondary)]">Amenities</td>
                    {comparisonItems.map((item) => (
                      <td key={item.id} className="py-3 px-3 text-xs text-[var(--text-secondary)]">
                        {item.amenities.join(', ')}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </NeuCard>
        </div>
      )}

      {/* Property Detail Modal */}
      {selectedProperty && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Details for ${selectedProperty.title}`}
          className="neu-modal-scrim fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <NeuCard className="w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-num text-xs font-semibold text-[var(--text-muted)]">
                    {selectedProperty.id}
                  </span>
                  <NeuBadge tone={selectedProperty.reraVerified ? 'success' : 'amber'}>
                    {selectedProperty.reraVerified ? 'RERA Verified' : 'RERA Pending'}
                  </NeuBadge>
                </div>
                <h3 className="font-display text-xl font-bold">
                  {selectedProperty.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {selectedProperty.address}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close property details"
                onClick={() => setSelectedProperty(null)}
                className="neu-btn flex h-11 w-11 shrink-0 items-center justify-center rounded-xl cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="neu-inset rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Guide Price</p>
                <p className="font-mono-num font-bold">{formatINR(selectedProperty.priceINR)}</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Carpet Area</p>
                <p className="font-mono-num font-semibold">{selectedProperty.carpetAreaSqFt} sq.ft</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Built-Up Area</p>
                <p className="font-mono-num font-semibold">{selectedProperty.builtUpAreaSqFt} sq.ft</p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Super Built-Up</p>
                <p className="font-mono-num font-semibold">{selectedProperty.superBuiltUpAreaSqFt} sq.ft</p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <p>
                <span className="font-semibold">RERA ID:</span>{' '}
                <span className="font-mono-num text-[var(--text-secondary)]">
                  {selectedProperty.reraId}
                </span>
              </p>
              <p>
                <span className="font-semibold">Possession & Furnishing:</span>{' '}
                {selectedProperty.possessionStatus} · {selectedProperty.furnishing}
              </p>
              <p>
                <span className="font-semibold">Amenities:</span>{' '}
                {selectedProperty.amenities.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-2.5 pt-2">
              <NeuButton
                type="button"
                onClick={() => handleToggleShortlist(selectedProperty.id)}
              >
                <Scale className="h-4 w-4" />
                {shortlistIds.includes(selectedProperty.id)
                  ? 'Remove from Compare'
                  : 'Add to Compare'}
              </NeuButton>
              <NeuButton
                type="button"
                variant="primary"
                onClick={() => {
                  setStatusMessage(
                    `Site visit request queued for ${selectedProperty.id} with agent ${selectedProperty.assignedAgent}.`,
                  )
                  setSelectedProperty(null)
                }}
              >
                Request Site Visit
              </NeuButton>
            </div>
          </NeuCard>
        </div>
      )}
    </div>
  )
}
