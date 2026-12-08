import {
  ArrowUpRight,
  Bot,
  Box,
  Calculator,
  CheckCircle2,
  ChevronRight,
  Compass,
  Kanban,
  Search,
  Sparkles,
} from 'lucide-react'
import { lazy, Suspense, useMemo, useState } from 'react'
import { getPropertyDemoImage } from '@/data/landingMedia'
import { formatINR } from '@/lib/utils'
import { usePropertyStore } from '@/stores/usePropertyStore'
import type { DemoPersonaId, NavSectionId } from '@/types/domain'

const LuxuryVilla3DScene = lazy(() =>
  import('@/components/landing/LuxuryVilla3DScene').then((m) => ({
    default: m.LuxuryVilla3DScene,
  })),
)

export type SortTab = 'featured' | 'popular' | 'recent'
export type BudgetFilter = 'all' | 'under-3cr' | '3cr-10cr' | '10cr-plus'

const CATEGORIES = [
  'All',
  'Live 3D',
  'Mumbai',
  'Bengaluru',
  'Pune',
  'Gurugram',
  'Kolkata',
  'CRM & AI',
] as const

interface ModuleShowcaseItem {
  id: string
  title: string
  category: string
  metric: string
  badge: string
  tall?: boolean
  persona: DemoPersonaId
  nav: NavSectionId
  icon: typeof Kanban
  accent: string
  previewLines: string[]
}

const CRM_AI_MODULES: ModuleShowcaseItem[] = [
  {
    id: 'mod-crm',
    title: '12-Stage Deal & Site-Visit Pipeline',
    category: 'CRM & AI · FEAT-005',
    metric: '₹420+ Cr Tracked',
    badge: 'TOP',
    tall: true,
    persona: 'agent',
    nav: 'crm-pipeline',
    icon: Kanban,
    accent: 'from-[#1a40ff]/30 via-[#171717] to-[#121212]',
    previewLines: [
      'LEAD-101 · Aarav Mehta · Score 94/100',
      'New Lead (14) → Visit (6) → Negotiation (4)',
      '4h SLA Auto-Routing · WhatsApp Sync',
    ],
  },
  {
    id: 'mod-ai-match',
    title: 'Explainable AI Buyer Matching',
    category: 'CRM & AI · FEAT-006',
    metric: '94% Match Score',
    badge: 'NEW',
    persona: 'agent',
    nav: 'ai-matching',
    icon: Compass,
    accent: 'from-[#ff2a77]/25 via-[#171717] to-[#121212]',
    previewLines: [
      '0.30(Budget) + 0.25(Location) + 0.15(Amenities)',
      'Zero ungrounded or Draft inventory',
    ],
  },
  {
    id: 'mod-rag',
    title: 'Grounded RERA & DPDP RAG Copilot',
    category: 'CRM & AI · FEAT-016',
    metric: 'FastAPI m16-v1',
    badge: 'LIVE',
    persona: 'agent',
    nav: 'ai-rag',
    icon: Bot,
    accent: 'from-[#10b981]/25 via-[#171717] to-[#121212]',
    previewLines: [
      'Active Inventory + RERA 2016 + DPDP 2023',
      'Strict anti-fabrication citations',
    ],
  },
  {
    id: 'mod-avm',
    title: 'AI Property Valuation (AVM)',
    category: 'CRM & AI · FEAT-017',
    metric: '3.4% Gross Yield',
    badge: 'AI',
    persona: 'agent',
    nav: 'avm',
    icon: Calculator,
    accent: 'from-[#d4af37]/25 via-[#171717] to-[#121212]',
    previewLines: [
      'Comparable INR Low / Mid / High Bounds',
      'Non-appraisal compliance guard',
    ],
  },
]

interface MotionSitesShowcaseProps {
  searchQuery: string
  onSearchQueryChange: (val: string) => void
  onSelectCityMarketplace: (city: string) => void
  onLaunchWorkspace: (persona: DemoPersonaId, nav: NavSectionId) => void
}

export function MotionSitesShowcase({
  searchQuery,
  onSearchQueryChange,
  onSelectCityMarketplace,
  onLaunchWorkspace,
}: MotionSitesShowcaseProps) {
  const { properties } = usePropertyStore()
  const [sortTab, setSortTab] = useState<SortTab>('featured')
  const [activeCategory, setActiveCategory] = useState<string>('All')
  const [budgetFilter, setBudgetFilter] = useState<BudgetFilter>('all')

  const activeProperties = useMemo(() => {
    let list = properties.filter((p) => p.status === 'Active')

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.locality.toLowerCase().includes(q) ||
          (p.reraId ?? '').toLowerCase().includes(q),
      )
    }

    if (
      activeCategory !== 'All' &&
      activeCategory !== 'Live 3D' &&
      activeCategory !== 'CRM & AI'
    ) {
      list = list.filter((p) => p.city === activeCategory)
    }

    if (budgetFilter === 'under-3cr') {
      list = list.filter((p) => p.priceINR < 30_000_000)
    } else if (budgetFilter === '3cr-10cr') {
      list = list.filter(
        (p) => p.priceINR >= 30_000_000 && p.priceINR <= 100_000_000,
      )
    } else if (budgetFilter === '10cr-plus') {
      list = list.filter((p) => p.priceINR > 100_000_000)
    }

    if (sortTab === 'popular') {
      return [...list].sort((a, b) => b.priceINR - a.priceINR)
    }
    if (sortTab === 'recent') {
      return [...list].reverse()
    }
    return list
  }, [properties, searchQuery, activeCategory, budgetFilter, sortTab])

  const show3DHeroCard =
    activeCategory === 'All' || activeCategory === 'Live 3D'
  const showPropertyCards = activeCategory !== 'CRM & AI'
  const showCrmCards =
    activeCategory === 'All' || activeCategory === 'CRM & AI'

  return (
    <section
      id="showcase"
      aria-label="Live 3D Luxury Real Estate & CRM Showcase"
      className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 space-y-6"
    >
      {/* MotionSites Filter & Category Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-y border-[#262626] py-3">
        {/* Left: Segmented Sort Pills */}
        <div className="inline-flex items-center gap-1 rounded-full bg-[#171717] p-1 border border-[#262626] self-start">
          {(
            [
              ['featured', 'Featured'],
              ['popular', 'Popular'],
              ['recent', 'Recent'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSortTab(id)}
              className={`min-h-[34px] rounded-full px-3.5 text-xs font-medium cursor-pointer ${
                sortTab === id ? 'ms-pill-active' : 'ms-pill-idle'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Center: Horizontally Scrollable Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[34px] shrink-0 rounded-full px-3.5 text-xs font-medium whitespace-nowrap cursor-pointer ${
                  isActive ? 'ms-pill-active' : 'ms-pill-idle'
                }`}
              >
                {cat === 'Live 3D' && (
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#ff2a77] align-middle" />
                )}
                {cat}
              </button>
            )
          })}
          <span
            aria-hidden="true"
            className="hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-[#ababab]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </span>
        </div>

        {/* Right: Quick Search + Budget Filter */}
        <div className="flex items-center gap-2 self-start lg:self-auto">
          <div className="relative hidden sm:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#ababab]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Filter city, RERA..."
              aria-label="Filter showcase by city or RERA ID"
              className="h-9 w-44 rounded-full border border-[#2a2a2a] bg-[#171717] pl-8 pr-3 text-xs text-[#f5f5f5] placeholder:text-[#737373] focus:border-[#3b3b3b] focus:outline-none"
            />
          </div>
          <select
            aria-label="Filter by budget"
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value as BudgetFilter)}
            className="h-9 rounded-full border border-[#2a2a2a] bg-[#171717] px-3.5 text-xs font-medium text-[#f5f5f5] focus:border-[#3b3b3b] focus:outline-none cursor-pointer"
          >
            <option value="all">Budget: All</option>
            <option value="under-3cr">Under ₹3 Cr</option>
            <option value="3cr-10cr">₹3 Cr – ₹10 Cr</option>
            <option value="10cr-plus">₹10 Cr+ Luxury</option>
          </select>
        </div>
      </div>

      {/* MotionSites Masonry / Multi-Column Showcase Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-start">
        {/* Flagship Live 3D Luxury Sky-Villa Card (Spans 2 cols on sm+) */}
        {show3DHeroCard && (
          <div className="ms-card sm:col-span-2 lg:col-span-2 p-2.5 space-y-2.5">
            <Suspense
              fallback={
                <div className="flex h-[380px] sm:h-[460px] w-full items-center justify-center rounded-2xl bg-[#11151d] text-xs text-[#ababab]">
                  Initializing Live 3D Sky-Villa…
                </div>
              }
            >
              <LuxuryVilla3DScene
                featuredTitle={
                  activeProperties[0]?.title ??
                  'The Crest Sky-Villa · Worli Sea Face'
                }
                featuredCity={activeProperties[0]?.city ?? 'Mumbai'}
                featuredPriceINR={activeProperties[0]?.priceINR ?? 148000000}
                onInspectProperty={() => onSelectCityMarketplace('All')}
              />
            </Suspense>
            <div className="flex items-center justify-between gap-2 px-1 pb-0.5">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#f5f5f5] truncate">
                  The Crest Sky-Villa · Live 3D
                </p>
                <p className="text-xs text-[#ababab] truncate">
                  3D &amp; Interactive · Drag to Orbit
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCityMarketplace('All')}
                aria-label="Open 3D residences in marketplace"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#202020] text-[#f5f5f5] hover:border-[#3b3b3b] cursor-pointer"
              >
                <Box className="h-3.5 w-3.5 text-[#ff2a77]" />
              </button>
            </div>
          </div>
        )}

        {/* Property Showcase Cards */}
        {showPropertyCards &&
          activeProperties.map((prop, idx) => {
            const media = getPropertyDemoImage(prop.city)
            const isTall = idx % 3 === 0
            return (
              <div
                key={prop.id}
                className="ms-card group p-2.5 space-y-2.5 cursor-pointer"
                onClick={() => onSelectCityMarketplace(prop.city)}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-xl bg-[#202020] ${
                    isTall ? 'h-72 sm:h-80' : 'h-48 sm:h-52'
                  }`}
                >
                  <img
                    src={media.src}
                    alt={media.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 backdrop-blur-md">
                      <CheckCircle2 className="h-2.5 w-2.5" />
                      RERA
                    </span>
                    <span className="rounded-full bg-black/65 px-2 py-0.5 font-mono-num text-[10px] font-semibold text-white/90 backdrop-blur-md">
                      {prop.bhk > 0 ? `${prop.bhk} BHK` : 'Commercial'}
                    </span>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-end justify-between">
                    <span className="font-mono-num text-sm font-bold text-white">
                      {formatINR(prop.priceINR)}
                    </span>
                    <span className="text-[10px] text-white/75">
                      {prop.carpetAreaSqFt} sq.ft
                    </span>
                  </div>
                </div>

                {/* Minimal 1-line MotionSites Card Footer */}
                <div className="flex items-center justify-between gap-2 px-1 pb-0.5">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#f5f5f5] truncate">
                      {prop.title}
                    </p>
                    <p className="text-xs text-[#ababab] truncate">
                      {prop.locality}, {prop.city}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#202020] text-[#ababab] group-hover:text-white group-hover:border-[#3b3b3b] transition-colors">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            )
          })}

        {/* CRM & AI Engine Showcase Cards */}
        {showCrmCards &&
          CRM_AI_MODULES.map((mod) => {
            const Icon = mod.icon
            return (
              <div
                key={mod.id}
                className="ms-card group p-2.5 space-y-2.5 cursor-pointer"
                onClick={() => onLaunchWorkspace(mod.persona, mod.nav)}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-xl border border-[#2a2a2a] bg-gradient-to-br ${mod.accent} p-4 flex flex-col justify-between ${
                    mod.tall ? 'h-72 sm:h-80' : 'h-48 sm:h-52'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#202020] border border-[#3b3b3b] text-white">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full bg-[#262626] border border-[#3b3b3b] px-2 py-0.5 text-[10px] font-bold tracking-wider text-white">
                      {mod.badge}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono-num text-xs font-bold text-[#a78bfa]">
                      {mod.metric}
                    </p>
                    <div className="space-y-1">
                      {mod.previewLines.map((line) => (
                        <div
                          key={line}
                          className="rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-[11px] text-white/85 truncate"
                        >
                          {line}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 px-1 pb-0.5">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#f5f5f5] truncate">
                      {mod.title}
                    </p>
                    <p className="text-xs text-[#ababab] truncate">
                      {mod.category}
                    </p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#202020] text-[#ababab] group-hover:text-white group-hover:border-[#3b3b3b] transition-colors">
                    <Sparkles className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            )
          })}
      </div>
    </section>
  )
}
