import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'

interface PricingAndFaqProps {
  onOpenAuth: (tab: 'signin' | 'signup') => void
  onLaunchDemo: () => void
}

const PRICING_TIERS = [
  {
    name: 'Solo Agent',
    monthly: '₹1,499',
    annual: '₹1,199',
    desc: 'For independent brokers managing active buyers & listings.',
    features: [
      'Up to 250 active leads & 12-stage pipeline',
      'RERA-verified property catalog',
      'Explainable AI buyer matching',
    ],
    popular: false,
  },
  {
    name: 'Brokerage Team',
    monthly: '₹4,999',
    annual: '₹3,999',
    desc: 'For growing agencies with multi-agent routing & SLA tracking.',
    features: [
      'Unlimited leads + 4h SLA auto-routing',
      'Multi-branch RBAC+ABAC permissions',
      'WhatsApp, Razorpay & DPDP audit logs',
    ],
    popular: true,
  },
  {
    name: 'Enterprise Multi-Branch',
    monthly: 'Custom',
    annual: 'Custom',
    desc: 'For builders & pan-India networks needing dedicated RLS.',
    features: [
      'Dedicated Supabase + FastAPI AI cluster',
      'Builder project unit-matrix & channel partners',
      'Custom RERA & ERP integrations',
    ],
    popular: false,
  },
]

const FAQS = [
  {
    q: 'How does eRealEstateMS handle RERA and DPDP Act 2023 compliance?',
    a: 'Listings carry explicit RERA registration IDs and verification statuses, while lead capture and customer portals enforce DPDP consent tracking and strict tenant-scoped RLS.',
  },
  {
    q: 'Can we test all 5 role portals before migrating our team?',
    a: 'Yes. Click "Explore Interactive Demo" anywhere on this page to switch between Buyer, Agent, Property Owner, Branch Admin, and Super Admin with realistic Indian metro data.',
  },
  {
    q: 'Does AI property matching auto-reject buyers?',
    a: 'Never. Our AI scoring engine (0.30 Budget + 0.25 Location + 0.15 Amenities + 0.15 Size + 0.15 Recency) assists agents with transparent weights and never uses protected attributes.',
  },
]

export function PricingAndFaq({
  onOpenAuth,
  onLaunchDemo,
}: PricingAndFaqProps) {
  const [annual, setAnnual] = useState(true)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <div className="space-y-20">
      {/* Transparent Tiered Pricing */}
      <section id="pricing" className="scroll-mt-24 mx-auto max-w-6xl space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <NeuBadge tone="teal">Transparent Pricing (INR ₹)</NeuBadge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Scale from solo agent to multi-city brokerage.
            </h2>
          </div>

          <div className="neu-inset inline-flex items-center gap-1 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                !annual
                  ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`min-h-[38px] rounded-lg px-3.5 text-xs font-semibold transition-all cursor-pointer ${
                annual
                  ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PRICING_TIERS.map((tier) => (
            <NeuCard
              key={tier.name}
              className={`flex flex-col justify-between gap-5 ${
                tier.popular ? 'ring-2 ring-[var(--accent-primary)]' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold">{tier.name}</h3>
                  {tier.popular && <NeuBadge tone="amber">Most Popular</NeuBadge>}
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{tier.desc}</p>
                <div className="pt-1">
                  <span className="font-display font-mono-num text-3xl font-extrabold">
                    {annual ? tier.annual : tier.monthly}
                  </span>
                  {tier.monthly !== 'Custom' && (
                    <span className="text-xs text-[var(--text-muted)]">
                      {' '}
                      / month
                    </span>
                  )}
                </div>

                <ul className="space-y-2 pt-2">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]"
                    >
                      <Check className="h-4 w-4 text-[var(--accent-primary)] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <NeuButton
                type="button"
                variant={tier.popular ? 'primary' : 'default'}
                onClick={() => onOpenAuth('signup')}
                className="w-full"
              >
                {tier.monthly === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                <ArrowRight className="h-4 w-4" />
              </NeuButton>
            </NeuCard>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto max-w-4xl space-y-5">
        <div className="text-center space-y-2">
          <NeuBadge tone="neutral">FAQ</NeuBadge>
          <h2 className="font-display text-2xl font-bold">
            Common questions before switching
          </h2>
        </div>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <NeuCard key={item.q} variant="sm" className="p-0 overflow-hidden">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full min-h-[52px] px-5 py-3.5 flex items-center justify-between gap-4 text-left font-display text-sm sm:text-base font-bold cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="neu-reveal px-5 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-[var(--border-subtle)] pt-3">
                    {item.a}
                  </div>
                )}
              </NeuCard>
            )
          })}
        </div>
      </section>

      {/* Final Conversion CTA Banner */}
      <section className="mx-auto max-w-6xl">
        <NeuCard className="p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <NeuBadge tone="teal">Ready in 2 Minutes</NeuBadge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Experience the AI Real Estate OS today.
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Launch the interactive 5-persona sandbox immediately or create your
              organization workspace.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <NeuButton type="button" variant="primary" onClick={onLaunchDemo}>
              Explore Interactive Demo
            </NeuButton>
            <NeuButton type="button" onClick={() => onOpenAuth('signup')}>
              Create Free Account
            </NeuButton>
          </div>
        </NeuCard>
      </section>
    </div>
  )
}
