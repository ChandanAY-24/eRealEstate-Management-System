import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  Kanban,
  KeyRound,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { lazy, Suspense, useEffect, useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { getPropertyDemoImage } from '@/data/landingMedia'
import { MOCK_LEADS } from '@/data/mockLeads'
import { formatINR } from '@/lib/utils'
import { usePropertyStore } from '@/stores/usePropertyStore'

const LuxuryVilla3DScene = lazy(() =>
  import('@/components/landing/LuxuryVilla3DScene').then((m) => ({
    default: m.LuxuryVilla3DScene,
  })),
)

type PreviewTab = 'pipeline' | 'ai-match' | 'inventory'

const QUICK_CITIES = ['All', 'Bengaluru', 'Mumbai', 'Pune', 'Gurugram', 'Kolkata']
const ROTATING_HINTS = [
  'Try: "Sea-facing Penthouse in Worli under 18 Cr"',
  'Try: "P51800047219" (MahaRERA ID)',
  'Try: "Indiranagar Sky Villa Ready to Move"',
]

const LUXURY_TICKER_ITEMS = [
  { city: 'Mumbai · Worli', label: 'The Crest Sky-Villa', price: '₹14.80 Cr', badge: 'RERA Verified' },
  { city: 'Bengaluru · Indiranagar', label: 'Aurelia Glass Residence', price: '₹4.25 Cr', badge: '96% AI Match' },
  { city: 'Gurugram · Golf Course Rd', label: 'Sovereign Penthouse', price: '₹22.50 Cr', badge: 'Private Pool' },
  { city: 'Pune · Koregaon Park', label: 'Travertine Courtyard Villa', price: '₹6.80 Cr', badge: 'Ready to Move' },
  { city: 'Kolkata · Salt Lake', label: 'Elysian Horizon Duplex', price: '₹3.90 Cr', badge: 'Escrow Clear' },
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
  const [previewPaused, setPreviewPaused] = useState(false)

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

  useEffect(() => {
    if (previewPaused) return
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (prefersReduced) return

    const order: PreviewTab[] = ['pipeline', 'ai-match', 'inventory']
    const timer = window.setInterval(() => {
      setPreviewTab((prev) => order[(order.indexOf(prev) + 1) % order.length])
    }, 5500)
    return () => window.clearInterval(timer)
  }, [previewPaused])

  const activeProperties = properties.filter((p) => p.status === 'Active').slice(0, 3)
  const previewLeads = MOCK_LEADS.slice(0, 3)

  const handleSearch = (e: FormEvent) => {
    e.preventDefault()
    onSearchMarketplace(heroQuery, heroCity)
  }

  return (
    <section id="top" className="relative mx-auto max-w-6xl space-y-10">
      {/* Animated Architectural Blueprint Grid & Ambient Luxury Glow */}
      <div
        aria-hidden="true"
        className="luxury-blueprint-grid pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 -z-10 h-[540px] w-full max-w-5xl opacity-60 dark:opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 -z-10 flex w-full max-w-4xl justify-between opacity-55 dark:opacity-35"
      >
        <div className="neu-ambient-float h-64 w-64 rounded-full bg-[var(--luxury-gold)]/20 blur-3xl" />
        <div
          className="neu-ambient-float h-64 w-64 rounded-full bg-[#3F7D5C]/20 blur-3xl"
          style={{ animationDelay: '-4s' }}
        />
      </div>

      {/* Luxury Kinetic Hero Header */}
      <div className="mx-auto max-w-3xl text-center space-y-5">
        <div
          className="neu-reveal flex flex-wrap items-center justify-center gap-2"
          style={{ animationDelay: '0ms' }}
        >
          <NeuBadge tone="teal">
            <ShieldCheck className="h-3.5 w-3.5" />
            India Luxury PropTech OS · RERA &amp; DPDP Compliant
          </NeuBadge>
          <NeuBadge tone="amber">
            <Sparkles className="h-3.5 w-3.5" />
            Live 3D Architectural Edition
          </NeuBadge>
        </div>

        <div className="relative">
          <h1
            className="neu-reveal font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.08]"
            style={{ animationDelay: '80ms' }}
          >
            Experience{' '}
            <span className="luxury-gold-text">Luxury Real Estate</span>{' '}
            in Live 3D &amp; Close Deals 3x Faster.
          </h1>
          {/* Animated Architectural SVG Accent Line */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 14"
            className="mx-auto mt-2 h-3.5 w-48 sm:w-64 overflow-visible"
          >
            <path
              d="M4 10 Q 160 1 316 10"
              fill="none"
              stroke="var(--luxury-gold)"
              strokeWidth="2.5"
              strokeLinecap="round"
              className="luxury-stroke-draw"
            />
          </svg>
        </div>

        <p
          className="neu-reveal text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed"
          style={{ animationDelay: '150ms' }}
        >
          Orbit live 3D sky-villas, inspect RERA-verified penthouses, and unify
          your 12-stage brokerage pipeline, AI buyer matching, and multi-branch
          operations in one architectural workspace.
        </p>

        <div
          className="neu-reveal flex flex-wrap items-center justify-center gap-3 pt-1"
          style={{ animationDelay: '220ms' }}
        >
          <NeuButton
            type="button"
            variant="primary"
            shimmer
            onClick={onLaunchDemo}
          >
            <KeyRound className="h-4 w-4" />
            Explore Interactive Demo
          </NeuButton>
          <NeuButton type="button" onClick={() => onOpenAuth('signup')}>
            Start Free Workspace
            <ArrowRight className="h-4 w-4" />
          </NeuButton>
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          No credit card required · Drag the 3D model below or switch 5 live personas
        </p>

        {/* Quick Marketplace Search Bar */}
        <form
          onSubmit={handleSearch}
          className="neu-raised rounded-3xl p-3 sm:p-3.5 space-y-2.5 text-left"
        >
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
              <NeuInput
                id="hero-property-search"
                name="heroSearch"
                aria-label="Search properties by locality, budget, or RERA ID"
                value={heroQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                onChange={(e) => setHeroQuery(e.target.value)}
                placeholder={ROTATING_HINTS[hintIdx]}
                className="pl-11 rounded-full"
              />
            </div>
            <NeuButton type="submit" variant="primary" className="shrink-0 px-6">
              Search
            </NeuButton>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {QUICK_CITIES.map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setHeroCity(city)}
                className={`min-h-[34px] rounded-full px-3 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  heroCity === city
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] shadow-[var(--shadow-sm)]'
                    : 'neu-btn text-[var(--text-secondary)]'
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Live 3D Luxury Real Estate Viewport */}
      <div className="neu-reveal" style={{ animationDelay: '240ms' }}>
        <Suspense
          fallback={
            <div className="flex h-[380px] sm:h-[460px] lg:h-[510px] w-full items-center justify-center rounded-[26px] border border-[var(--luxury-gold)]/30 bg-[#11151d] text-white/80">
              <div className="text-center space-y-2">
                <div className="mx-auto h-8 w-8 rounded-full border-2 border-[var(--luxury-gold)] border-t-transparent animate-spin" />
                <p className="text-xs font-mono-num uppercase tracking-widest">
                  Initializing 3D Architectural Viewport…
                </p>
              </div>
            </div>
          }
        >
          <LuxuryVilla3DScene
            featuredTitle={
              activeProperties[0]?.title ?? 'The Crest Sky-Villa · Worli Sea Face'
            }
            featuredCity={activeProperties[0]?.city ?? 'Mumbai'}
            featuredPriceINR={activeProperties[0]?.priceINR ?? 148000000}
            onInspectProperty={() => onSearchMarketplace('', 'All')}
          />
        </Suspense>
      </div>

      {/* Continuous Luxury Portfolio Motion Marquee */}
      <div
        aria-label="Featured luxury residences ticker"
        className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 shadow-[var(--shadow-sm)]"
      >
        <div className="luxury-marquee-track gap-6 px-4">
          {[...LUXURY_TICKER_ITEMS, ...LUXURY_TICKER_ITEMS].map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-center gap-3 whitespace-nowrap text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--luxury-gold)]" />
              <span className="font-semibold text-[var(--text-primary)]">
                {item.label}
              </span>
              <span className="text-[var(--text-muted)]">{item.city}</span>
              <span className="font-mono-num font-bold text-[var(--accent-brand)]">
                {item.price}
              </span>
              <span className="rounded-full border border-[var(--border-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                {item.badge}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Porchlight Live Interactive Product Frame */}
      <NeuCard
        className="neu-reveal p-4 sm:p-6 space-y-4"
        style={{ animationDelay: '280ms' }}
        onMouseEnter={() => setPreviewPaused(true)}
        onMouseLeave={() => setPreviewPaused(false)}
      >
        {/* Browser Chrome + Interactive Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-danger)]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-amber)]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--status-success)]/70" />
            <span className="ml-2 text-xs font-mono-num text-[var(--text-muted)]">
              app.erealestate.in/workspace
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-brand)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-brand)] animate-pulse" />
              Live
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
                    ? 'bg-[var(--accent-primary)] text-[var(--accent-primary-fg)] shadow-[var(--shadow-sm)]'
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
              <div key={lead.id} className="neu-inset neu-card-hover rounded-xl p-3.5 space-y-2.5">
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
                      {prop.bhk > 0 ? `${prop.bhk} BHK` : 'Commercial'} ·{' '}
                      {prop.carpetAreaSqFt} sq.ft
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
