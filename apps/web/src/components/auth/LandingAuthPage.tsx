import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthModal, type AuthTab } from '@/components/auth/AuthModal'
import { AboutAndContactSection } from '@/components/landing/AboutAndContactSection'
import { BentoCapabilities } from '@/components/landing/BentoCapabilities'
import { HeroProductPreview } from '@/components/landing/HeroProductPreview'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { LandingNavbar } from '@/components/landing/LandingNavbar'
import { PricingAndFaq } from '@/components/landing/PricingAndFaq'
import { ReviewsAndCommentsSection } from '@/components/landing/ReviewsAndCommentsSection'
import { RolePreviewTabs } from '@/components/landing/RolePreviewTabs'
import { WhyChooseUsSection } from '@/components/landing/WhyChooseUsSection'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import { usePropertyStore } from '@/stores/usePropertyStore'
import { getRoleRouteForNav, type DemoPersonaId, type NavSectionId } from '@/types/domain'

export function LandingAuthPage() {
  const { setPersona, setActiveNav } = useAppStore()
  const { setGuestMode } = useAuthOrgStore()
  const { setFilters } = usePropertyStore()
  const navigate = useNavigate()

  const [authOpen, setAuthOpen] = useState(false)
  const [authTab, setAuthTab] = useState<AuthTab>('signin')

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

  const handleSearchMarketplace = (query: string, city: string) => {
    setFilters({ query, city })
    enterWorkspaceAs('buyer', 'marketplace')
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <LandingNavbar
        onOpenAuth={handleOpenAuth}
        onLaunchMarketplace={() => enterWorkspaceAs('buyer', 'marketplace')}
      />

      <main className="flex-1 px-4 py-10 sm:px-8 sm:py-14 space-y-24">
        <HeroProductPreview
          onOpenAuth={handleOpenAuth}
          onLaunchDemo={() => enterWorkspaceAs('agent', 'crm-pipeline')}
          onSearchMarketplace={handleSearchMarketplace}
        />

        <BentoCapabilities
          onOpenMarketplace={() => enterWorkspaceAs('buyer', 'marketplace')}
          onOpenPipeline={() => enterWorkspaceAs('agent', 'crm-pipeline')}
        />

        <WhyChooseUsSection />

        <RolePreviewTabs onLaunchPersona={enterWorkspaceAs} />

        <ReviewsAndCommentsSection />

        <PricingAndFaq
          onOpenAuth={handleOpenAuth}
          onLaunchDemo={() => enterWorkspaceAs('agent', 'crm-pipeline')}
        />

        <AboutAndContactSection />
      </main>

      <LandingFooter onOpenAuth={handleOpenAuth} />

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
