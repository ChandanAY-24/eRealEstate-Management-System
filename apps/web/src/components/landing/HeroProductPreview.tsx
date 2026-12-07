import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Kanban,
  KeyRound,
  Search,
  ShieldCheck,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { getPropertyDemoImage } from '@/data/landingMedia'
import { MOCK_LEADS } from '@/data/mockLeads'
import { formatINR } from '@/lib/utils'
import { usePropertyStore } from '@/stores/usePropertyStore'

type PreviewTab = 'pipeline' | 'ai-match' | 'inventory'

const QUICK_CITIES = ['All', 'Bengaluru', 'Mumbai', 'Pune', 'Gurugram', 'Kolkata']
const ROTATING_HINTS = [
  'Try: "3 BHK in Indiranagar under 2.5 Cr"',
  'Try: "P51800047219" (MahaRERA ID)',
  'Try: "Koregaon Park Ready to Move"',
]

interface HeroProductPreviewProps {
  onOpenAuth: (tab: 'signin' | 'signup') => void
  onLaunchDemo: () => void
  onSearchMarketplace: (query: string, city: string) => void
}

export function HeroProductPreview({
  onOpenAuth,
  onLaunchDemo,
  onSearchMarketplace,
}: HeroProductPreviewProps) {
  const { properties } = usePropertyStore()
  const [previewTab, setPreviewTab] = useState<PreviewTab>('pipeline')
  const [heroQuery, setHeroQuery] = useState('')
  const [heroCity, setHeroCity] = useState('All')
  const [hintIdx, setHintIdx] = useState(0)
  const [searchFocused, setSearchFocused] = useState(false)

  useEffect(() => {
    if (searchFocused || heroQuery.length > 0) return
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const timer = window.setInterval(() => {
      setHintIdx((prev) => (prev + 1) % ROTATING_HINTS.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [searchFocused, heroQuery])

  const activeProperties = properties.filter((p) => p.status === 'Active').slice(0, 3)
  const previewLeads = MOCK_LEADS.slice(0, 3)

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    onSearchMarketplace(heroQuery, heroCity)
  }

  return (
    <section id="top" className="mx-auto max-w-6xl space-y-10">
      {/* Centered Mobbin Product-First Hook */}
      <div className="mx-auto max-w-3xl text-center space-y-5">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <NeuBadge tone="teal">
            <ShieldCheck className="h-3.5 w-3.5" />
            India PropTech OS · RERA &amp; DPDP Compliant
          </NeuBadge>
          <NeuBadge tone="amber">Stage A Live Sandbox</NeuBadge>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1]">
          Close real estate deals{' '}
          <span className="text-[var(--accent-primary)]">3x faster</span> with one
          AI-powered CRM.
        </h1>

        <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Unify your 12-stage lead pipeline, RERA-verified property inventory,
          explainable AI buyer matching, and multi-branch permissions in one
          tactile workspace.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <NeuButton type="button" variant="primary" onClick={onLaunchDemo}>
            <KeyRound className="h-4 w-4" />
            Explore Interactive Demo
          </NeuButton>
          <NeuButton type="button" onClick={() => onOpenAuth('signup')}>
            Start Free Workspace
            <ArrowRight className="h-4 w-4" />
          </NeuButton>
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          No credit card required · Switch across 5 live personas instantly
        </p>

        {/* Quick Marketplace Search Bar */}
        <form
          onSubmit={handleSearch}
          className="neu-raised rounded-2xl p-2.5 sm:p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 text-left"
        >
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
            <NeuInput
              id="hero-property-search"
              name="heroSearch"
              aria-label="Search properties by locality, budget, or RERA ID"
              value={heroQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder={ROTATING_HINTS[hintIdx]}
              className="pl-10"
            />
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
            {QUICK_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setHeroCity(city)}
                className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  heroCity === city
                    ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                    : 'neu-btn text-[var(--text-secondary)]'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
          <NeuButton type="submit" variant="primary" className="shrink-0">
            Search
          </NeuButton>
        </form>
      </div>

      {/* Mobbin Live Interactive Product Frame */}
      <NeuCard className="p-3 sm:p-5 space-y-4">
        {/* Browser Chrome + Interactive Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-danger)]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-amber)]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-success)]/70" />
            <span className="ml-2 text-xs font-mono-num text-[var(--text-muted)]">
              app.erealestate.in/workspace
            </span>
          </div>

          <div className="neu-inset inline-flex flex-wrap gap-1 rounded-xl p-1">
            {(
              [
                ['pipeline', 'CRM Pipeline', Kanban],
                ['ai-match', 'Property Match', Compass],
                ['inventory', 'RERA Inventory', Building2],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setPreviewTab(id)}
                className={`inline-flex items-center gap-1.5 min-h-[36px] rounded-lg px-3 text-xs font-semibold transition-all cursor-pointer ${
                  previewTab === id
                    ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Preview Body */}
        {previewTab === 'pipeline' && (
          <div
            key="pipeline"
            className="neu-reveal grid grid-cols-1 md:grid-cols-3 gap-3.5"
          >
            {previewLeads.map((lead) => (
              <div key={lead.id} className="neu-inset rounded-xl p-3.5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono-num font-semibold text-[var(--accent-primary)]">
                    {lead.id}
                  </span>
                  <NeuBadge tone={lead.score >= 85 ? 'success' : 'amber'}>
                    Score {lead.score}/100
                  </NeuBadge>
                </div>
                <div>
                  <p className="font-display font-bold text-sm">{lead.name}</p>
                  <p className="text-xs text-[var(--text-secondary)] line-clamp-1">
                    {lead.requirementSummary}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)] text-xs">
                  <span className="font-mono-num font-semibold">
                    {formatINR(lead.budgetINR)}
                  </span>
                  <span className="text-[var(--text-muted)]">{lead.stage}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {previewTab === 'ai-match' && (
          <div
            key="ai-match"
            className="neu-reveal grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
          >
            <div className="md:col-span-7 neu-inset rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <img
                src={getPropertyDemoImage('Bengaluru').src}
                alt={getPropertyDemoImage('Bengaluru').alt}
                className="h-24 w-full sm:w-28 rounded-xl object-cover shrink-0"
              />
              <div className="space-y-2 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <NeuBadge tone="teal">Explainable AI Scoring</NeuBadge>
                  <span className="font-mono-num text-sm font-bold text-[var(--status-success)]">
                    94% Match
                  </span>
                </div>
                <p className="font-display text-base font-bold">
                  Indiranagar Sky Villa · 3 BHK · Ready to Move
                </p>
                <p className="text-xs font-mono-num text-[var(--text-secondary)]">
                  Score = 0.30(Budget) + 0.25(Location) + 0.15(Amenities) +
                  0.15(Size) + 0.15(Recency)
                </p>
              </div>
            </div>
            <div className="md:col-span-5 grid grid-cols-2 gap-2.5">
              {[
                ['Budget Fit', '98%'],
                ['Metro & Schools', '92%'],
                ['RERA Verified', '100%'],
                ['SLA Response', '< 4 hrs'],
              ].map(([k, v]) => (
                <div key={k} className="neu-sm rounded-xl p-3 space-y-1">
                  <p className="text-[11px] text-[var(--text-muted)]">{k}</p>
                  <p className="font-mono-num text-sm font-bold text-[var(--accent-primary)]">
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {previewTab === 'inventory' && (
          <div
            key="inventory"
            className="neu-reveal grid grid-cols-1 md:grid-cols-3 gap-3.5"
          >
            {activeProperties.map((prop) => {
              const media = getPropertyDemoImage(prop.city)
              return (
                <div
                  key={prop.id}
                  className="neu-inset rounded-xl p-3 space-y-2.5 overflow-hidden"
                >
                  <div className="relative h-28 w-full overflow-hidden rounded-lg">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <NeuBadge tone="success">
                      <CheckCircle2 className="h-3 w-3" />
                      RERA
                    </NeuBadge>
                    <span className="text-[11px] font-mono-num text-[var(--text-muted)]">
                      {prop.city}
                    </span>
                  </div>
                  <p className="font-display font-bold text-sm line-clamp-1">
                    {prop.title}
                  </p>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono-num font-bold text-[var(--accent-primary)]">
                      {formatINR(prop.priceINR)}
                    </span>
                    <span className="text-[var(--text-muted)]">
                      {prop.bhk} BHK · {prop.carpetAreaSqFt} sq.ft
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </NeuCard>

      {/* Above-the-Fold Trust & Metrics Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          ['₹420+ Cr', 'Active Pipeline Tracked'],
          ['12 Stages', 'End-to-End Lead Lifecycle'],
          ['100% RERA', 'Verified Listing Badges'],
          ['5 Metros', 'BLR · BOM · PNQ · GGN · CCU'],
        ].map(([metric, label]) => (
          <NeuCard key={label} variant="sm" className="text-center space-y-1 py-3.5">
            <p className="font-display font-mono-num text-lg sm:text-xl font-bold text-[var(--accent-primary)]">
              {metric}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">{label}</p>
          </NeuCard>
        ))}
      </div>
    </section>
  )
}
