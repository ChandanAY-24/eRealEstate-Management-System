import { lazy, Suspense, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthModal, type AuthTab } from '@/components/auth/AuthModal'
import { MotionSitesShowcase } from '@/components/landing/MotionSitesShowcase'
import { SocialBrandIcon } from '@/components/landing/SocialBrandIcon'
import { RealEstateLogo } from '@/components/ui/RealEstateLogo'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import { usePropertyStore } from '@/stores/usePropertyStore'
import {
  getRoleRouteForNav,
  type DemoPersonaId,
  type NavSectionId,
} from '@/types/domain'

const LuxuryVilla3DScene = lazy(() =>
  import('@/components/landing/LuxuryVilla3DScene').then((m) => ({
    default: m.LuxuryVilla3DScene,
  })),
)

type LightingMode = 'morning' | 'night'

export function LandingAuthPage() {
  const { setPersona, setActiveNav } = useAppStore()
  const { setGuestMode } = useAuthOrgStore()
  const { setFilters, properties } = usePropertyStore()
  const navigate = useNavigate()

  const [lightingMode, setLightingMode] = useState<LightingMode>('morning')
  const [authOpen, setAuthOpen] = useState(false)
  const [authTab, setAuthTab] = useState<AuthTab>('signup')
  const [searchQuery, setSearchQuery] = useState('')

  const isMorning = lightingMode === 'morning'
  const featuredProp =
    properties.find((p) => p.status === 'Active') ?? properties[0]

  const enterWorkspaceAs = (persona: DemoPersonaId, nav: NavSectionId) => {
    setPersona(persona)
    setActiveNav(nav)
    setGuestMode(true)
    navigate(getRoleRouteForNav(persona, nav))
  }

  const handleOpenAuth = (tab: 'signin' | 'signup') => {
    setAuthTab(tab)
    setAuthOpen(true)
  }

  const handleSelectCityMarketplace = (city: string) => {
    setFilters({ query: searchQuery, city })
    enterWorkspaceAs('buyer', 'marketplace')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#121212] text-[#f5f5f5]">
      {/* ====================================================================
          SOLAR ENERGY HERO — Full-Bleed Dual-State (Morning / Night) 3D Hero
         ==================================================================== */}
      <section
        id="top"
        className={`solar-hero-font relative flex min-h-[760px] h-[100svh] max-h-[960px] w-full flex-col justify-between overflow-hidden transition-colors duration-700 ${
          isMorning ? 'solar-sky-morning' : 'solar-sky-night'
        }`}
      >
        {/* Full-Bleed Live 3D Luxury Sky-Villa Canvas (Lower ~72% of Viewport) */}
        <div className="absolute inset-x-0 bottom-0 top-[18%] z-0">
          <Suspense fallback={null}>
            <LuxuryVilla3DScene
              variant="hero-bleed"
              lightingMode={lightingMode}
              featuredTitle={featuredProp?.title}
              featuredCity={featuredProp?.city}
              featuredPriceINR={featuredProp?.priceINR}
            />
          </Suspense>
        </div>

        {/* Soft Atmospheric Top & Bottom Vignettes for Crisp Legibility */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-64 transition-opacity duration-700 ${
            isMorning
              ? 'solar-vignette-morning-top'
              : 'solar-vignette-night-top'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 transition-opacity duration-700 ${
            isMorning
              ? 'solar-vignette-morning-bottom'
              : 'solar-vignette-night-bottom'
          }`}
        />

        {/* Transparent Overlay Navbar (Solar Energy Hero Pattern) */}
        <header className="relative z-20 mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <Link
            to="/"
            className={`flex items-center gap-2 text-base font-semibold tracking-tight transition-colors ${
              isMorning ? 'text-[#1c1c1a]' : 'text-[#f3f1e8]'
            }`}
          >
            <RealEstateLogo className="h-5 w-5" />
            <span>erealestatems</span>
          </Link>

          <nav
            aria-label="Hero Navigation"
            className={`hidden md:flex items-center gap-7 text-[13px] font-medium transition-colors ${
              isMorning ? 'text-[#1c1c1a]/80' : 'text-[#f3f1e8]/80'
            }`}
          >
            <a
              href="#showcase"
              className="hover:opacity-100 opacity-85 transition-opacity"
            >
              Residences
            </a>
            <button
              type="button"
              onClick={() => enterWorkspaceAs('buyer', 'marketplace')}
              className="hover:opacity-100 opacity-85 transition-opacity cursor-pointer"
            >
              3D Tour
            </button>
            <button
              type="button"
              onClick={() => enterWorkspaceAs('agent', 'ai-matching')}
              className="hover:opacity-100 opacity-85 transition-opacity cursor-pointer"
            >
              AI Match
            </button>
            <button
              type="button"
              onClick={() => enterWorkspaceAs('agent', 'crm-pipeline')}
              className="hover:opacity-100 opacity-85 transition-opacity cursor-pointer"
            >
              CRM OS
            </button>
            <Link
              to="/about"
              className="hover:opacity-100 opacity-85 transition-opacity"
            >
              About Us
            </Link>
            <Link
              to="/contact"
              className="hover:opacity-100 opacity-85 transition-opacity"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenAuth('signin')}
              className={`hidden sm:inline-flex text-[13px] font-medium transition-colors cursor-pointer ${
                isMorning
                  ? 'text-[#1c1c1a]/80 hover:text-[#1c1c1a]'
                  : 'text-[#f3f1e8]/80 hover:text-[#f3f1e8]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => enterWorkspaceAs('agent', 'crm-pipeline')}
              className={`inline-flex min-h-[40px] items-center rounded-full px-5 text-[13px] font-medium transition-all cursor-pointer ${
                isMorning
                  ? 'bg-[#0a0a0a] text-white hover:bg-[#1f1f1f]'
                  : 'bg-white text-[#121212] hover:bg-[#f3f1e8]'
              }`}
            >
              Explore Portfolio
            </button>
          </div>
        </header>

        {/* Centered 2-Line Dual-Tone Headline (Upper-Middle Sky Above Roofline) */}
        <div className="pointer-events-none relative z-20 mx-auto max-w-3xl px-5 pt-2 text-center">
          <h1 className="text-[2.35rem] sm:text-[3.35rem] lg:text-[3.75rem] font-medium tracking-[-0.03em] leading-[1.08]">
            <span
              className={`block transition-colors duration-700 ${
                isMorning ? 'text-[#1c1c1a]' : 'text-[#f3f1e8]'
              }`}
            >
              Luxury Living in Live 3D
            </span>
            <span
              className={`block transition-colors duration-700 ${
                isMorning ? 'text-[#1c1c1a]/65' : 'text-[#9e9d97]'
              }`}
            >
              for India&apos;s Finest Estates
            </span>
          </h1>
        </div>

        {/* Spacer allowing the 3D Architectural Villa to breathe in the center */}
        <div className="flex-1" />

        {/* Centerpiece Frosted Morning / Night Switcher + Bottom 2-Line Caption */}
        <div className="relative z-20 mx-auto flex w-full max-w-xl flex-col items-center gap-5 px-5 pb-10 sm:pb-12 text-center">
          {/* Interactive 2-Segment Frosted Glass Toggle */}
          <div
            role="group"
            aria-label="Lighting mode switcher"
            className={`inline-grid grid-cols-2 rounded-2xl p-1.5 backdrop-blur-xl transition-colors duration-500 ${
              isMorning
                ? 'border border-black/10 bg-black/15 shadow-lg'
                : 'border border-white/15 bg-black/45 shadow-2xl'
            }`}
          >
            <button
              type="button"
              onClick={() => setLightingMode('morning')}
              aria-pressed={isMorning}
              className={`rounded-xl px-5 py-2.5 text-left transition-all cursor-pointer ${
                isMorning
                  ? 'bg-[#f7f6ef] text-[#1c1c1a] shadow-sm'
                  : 'text-[#f3f1e8]/75 hover:text-[#f3f1e8]'
              }`}
            >
              <span className="block text-sm font-semibold leading-tight">
                Morning
              </span>
              <span className="block text-[10px] opacity-70">
                Daylight Architecture
              </span>
            </button>

            <button
              type="button"
              onClick={() => setLightingMode('night')}
              aria-pressed={!isMorning}
              className={`rounded-xl px-5 py-2.5 text-left transition-all cursor-pointer ${
                !isMorning
                  ? 'bg-[#f7f6ef] text-[#1c1c1a] shadow-sm'
                  : 'text-[#1c1c1a]/80 hover:text-[#1c1c1a]'
              }`}
            >
              <span className="block text-sm font-semibold leading-tight">
                Night
              </span>
              <span className="block text-[10px] opacity-70">
                Twilight Amber Glow
              </span>
            </button>
          </div>

          {/* Centered 2-Line Micro-Copy */}
          <p
            className={`max-w-md text-xs sm:text-[13px] leading-relaxed transition-colors duration-700 ${
              isMorning ? 'text-[#1c1c1a]/80' : 'text-[#f3f1e8]/80'
            }`}
          >
            Orbit RERA-verified sky-villas in real-time daylight or twilight;
            our AI Real Estate OS pairs curated estates with 12-stage brokerage
            intelligence.
          </p>
        </div>
      </section>

      {/* ====================================================================
          BELOW THE FOLD — Filterable 3D Luxury & CRM Showcase Grid
         ==================================================================== */}
      <main className="ms-canvas flex-1 py-12">
        <MotionSitesShowcase
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSelectCityMarketplace={handleSelectCityMarketplace}
          onLaunchWorkspace={enterWorkspaceAs}
        />
      </main>

      {/* Minimalist Footer */}
      <footer className="border-t border-[#222222] bg-[#121212] px-5 sm:px-8 py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#ababab]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{SITE_CONFIG.copyright}</span>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy (DPDP)
            </Link>
            <Link
              to="/rera-disclaimer"
              className="hover:text-white transition-colors"
            >
              RERA Disclaimer
            </Link>
          </div>

          <div className="flex items-center gap-3">
            {SITE_CONFIG.socialLinks.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.name}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#2a2a2a] bg-[#171717] text-[#ababab] hover:text-white hover:border-[#3b3b3b] transition-colors"
              >
                <SocialBrandIcon id={s.id} className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>
      </footer>

      <AuthModal
        key={authTab}
        open={authOpen}
        initialTab={authTab}
        onClose={() => setAuthOpen(false)}
        onContinueAsGuest={() => enterWorkspaceAs('agent', 'crm-pipeline')}
      />
    </div>
  )
}
