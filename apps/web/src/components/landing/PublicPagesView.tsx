import { ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthModal, type AuthTab } from '@/components/auth/AuthModal'
import { AboutAndContactSection } from '@/components/landing/AboutAndContactSection'
import { LandingFooter } from '@/components/landing/LandingFooter'
import { LandingNavbar } from '@/components/landing/LandingNavbar'
import { WhyChooseUsSection } from '@/components/landing/WhyChooseUsSection'
import { NeuBadge, NeuCard } from '@/components/ui/NeuPrimitives'
import { SITE_CONFIG } from '@/data/siteConfig'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'

export type PublicPageKind =
  | 'about'
  | 'contact'
  | 'terms'
  | 'privacy'
  | 'rera-disclaimer'

interface PublicPagesViewProps {
  page: PublicPageKind
}

export function PublicPagesView({ page }: PublicPagesViewProps) {
  const { setPersona, setActiveNav } = useAppStore()
  const { setGuestMode } = useAuthOrgStore()
  const [authOpen, setAuthOpen] = useState(false)
  const [authTab, setAuthTab] = useState<AuthTab>('signin')

  const openAuth = (tab: 'signin' | 'signup') => {
    setAuthTab(tab)
    setAuthOpen(true)
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
      <LandingNavbar
        onOpenAuth={openAuth}
        onLaunchMarketplace={() => {
          setPersona('buyer')
          setActiveNav('marketplace')
          setGuestMode(true)
        }}
      />

      <main className="flex-1 px-4 py-10 sm:px-8 space-y-12">
        <div className="mx-auto max-w-6xl">
          <Link
            to="/"
            className="neu-btn inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 text-xs font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>
        </div>

        {page === 'about' && (
          <div className="space-y-12">
            <NeuCard className="mx-auto max-w-6xl space-y-5 p-6 sm:p-8">
              <NeuBadge tone="teal">About Us · Company &amp; Legal</NeuBadge>
              <h1 className="font-display text-3xl font-extrabold">
                Building India&apos;s Unified Real Estate OS
              </h1>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                {SITE_CONFIG.brandName} ({SITE_CONFIG.companyLegalName}) unifies
                RERA-verified property inventory, a 12-stage CRM &amp; POS desk,
                private KYC vaults, and GST commission ledgers across 4 major
                Indian metro markets.
              </p>
              <div className="neu-inset rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <p className="text-[var(--text-muted)]">RERA Registration</p>
                  <p className="font-mono-num font-semibold">
                    {SITE_CONFIG.reraRegistrationNo}
                  </p>
                </div>
                <div>
                  <p className="text-[var(--text-muted)]">GSTIN</p>
                  <p className="font-mono-num font-semibold">{SITE_CONFIG.gstin}</p>
                </div>
                <div>
                  <p className="text-[var(--text-muted)]">Corporate ID (CIN)</p>
                  <p className="font-mono-num font-semibold">{SITE_CONFIG.cin}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <Link
                  to="/terms"
                  className="neu-btn inline-flex min-h-[38px] items-center rounded-xl px-3.5 font-semibold"
                >
                  Terms &amp; Conditions
                </Link>
                <Link
                  to="/privacy"
                  className="neu-btn inline-flex min-h-[38px] items-center rounded-xl px-3.5 font-semibold"
                >
                  Privacy &amp; DPDP Policy
                </Link>
                <Link
                  to="/rera-disclaimer"
                  className="neu-btn inline-flex min-h-[38px] items-center rounded-xl px-3.5 font-semibold"
                >
                  RERA Disclaimer
                </Link>
              </div>
            </NeuCard>
            <WhyChooseUsSection />
          </div>
        )}

        {page === 'contact' && <AboutAndContactSection />}

        {page === 'terms' && (
          <NeuCard className="mx-auto max-w-4xl space-y-4 p-6 sm:p-8">
            <NeuBadge tone="amber">Legal · Demo Placeholder</NeuBadge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              These Terms &amp; Conditions govern demo access to{' '}
              {SITE_CONFIG.brandName} operated by {SITE_CONFIG.companyLegalName}{' '}
              (CIN: {SITE_CONFIG.cin}). All property prices, RERA IDs, and
              Razorpay/GST workflows in Stage A are simulated demo placeholders.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--text-secondary)]">
              <li>
                Multi-tenant workspace access is strictly governed by RBAC+ABAC
                role permissions.
              </li>
              <li>
                Token receipts and GST invoices generated in demo mode do not
                constitute binding financial instruments.
              </li>
              <li>
                For production onboarding inquiries, contact{' '}
                {SITE_CONFIG.supportEmail}.
              </li>
            </ul>
          </NeuCard>
        )}

        {page === 'privacy' && (
          <NeuCard className="mx-auto max-w-4xl space-y-4 p-6 sm:p-8">
            <NeuBadge tone="teal">DPDP Act 2023 · Demo Placeholder</NeuBadge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              Privacy &amp; DPDP Compliance Policy
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {SITE_CONFIG.brandName} enforces India&apos;s Digital Personal Data
              Protection (DPDP) Act 2023 principles: explicit purpose limitation,
              channel opt-out enforcement (WhatsApp/SMS), and private org-scoped
              KYC document storage.
            </p>
          </NeuCard>
        )}

        {page === 'rera-disclaimer' && (
          <NeuCard className="mx-auto max-w-4xl space-y-4 p-6 sm:p-8">
            <NeuBadge tone="amber">RERA 2016 Disclosure</NeuBadge>
            <h1 className="font-display text-2xl sm:text-3xl font-bold">
              RERA Verification &amp; Valuation Disclaimer
            </h1>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Demo Agency RERA Registration: {SITE_CONFIG.reraRegistrationNo}.
              All indicative property valuations shown in the Owner Portal are
              market estimates only and are not certified RERA or bank
              appraisals.
            </p>
          </NeuCard>
        )}
      </main>

      <LandingFooter onOpenAuth={openAuth} />

      <AuthModal
        key={authTab}
        open={authOpen}
        initialTab={authTab}
        onClose={() => setAuthOpen(false)}
        onContinueAsGuest={() => {
          setPersona('agent')
          setActiveNav('crm-pipeline')
          setGuestMode(true)
        }}
      />
    </div>
  )
}
