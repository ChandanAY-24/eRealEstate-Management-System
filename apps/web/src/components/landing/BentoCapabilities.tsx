import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  GitBranch,
  Lock,
} from 'lucide-react'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import { getPropertyDemoImage } from '@/data/landingMedia'
import { formatINR } from '@/lib/utils'
import { usePropertyStore } from '@/stores/usePropertyStore'

interface BentoCapabilitiesProps {
  onOpenMarketplace: () => void
  onOpenPipeline: () => void
}

export function BentoCapabilities({
  onOpenMarketplace,
  onOpenPipeline,
}: BentoCapabilitiesProps) {
  const { properties } = usePropertyStore()
  const featured = properties.filter((p) => p.status === 'Active').slice(0, 3)

  return (
    <section id="capabilities" className="scroll-mt-24 mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <NeuBadge tone="teal">Core Capabilities</NeuBadge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Built for high-velocity brokerages, not spreadsheet chaos.
          </h2>
        </div>
        <p className="text-sm text-[var(--text-secondary)] max-w-md">
          Modular capabilities engineered for Indian real estate workflows — from
          first WhatsApp inquiry to RERA-compliant closing.
        </p>
      </div>

      {/* Asymmetric Mobbin Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
        {/* Card 1: Span 4 - 12-Stage Visual Pipeline */}
        <NeuCard className="md:col-span-4 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <NeuBadge tone="teal">
                <GitBranch className="h-3.5 w-3.5" />
                FEAT-005 · CRM Pipeline
              </NeuBadge>
              <span className="text-xs font-mono-num text-[var(--text-muted)]">
                4h SLA Auto-Routing
              </span>
            </div>
            <h3 className="font-display text-xl font-bold">
              12-Stage Deal &amp; Site-Visit Pipeline
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Auto-assign incoming web, portal, and WhatsApp leads by city &amp;
              availability, track site visits, and never miss a follow-up.
            </p>
          </div>

          <div className="neu-inset rounded-xl p-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {[
              ['New Lead', '14', '42%'],
              ['Qualified', '9', '68%'],
              ['Visit Scheduled', '6', '82%'],
              ['Negotiation', '4', '94%'],
            ].map(([stage, count, pct]) => (
              <div key={stage} className="neu-sm rounded-xl p-2.5 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold truncate">{stage}</span>
                  <span className="font-mono-num text-[var(--accent-primary)] font-bold">
                    {count}
                  </span>
                </div>
                <div className="neu-inset h-1.5 w-full rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent-primary)]"
                    style={{ width: pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <NeuButton type="button" onClick={onOpenPipeline}>
              Inspect Live Pipeline
              <ArrowUpRight className="h-4 w-4" />
            </NeuButton>
          </div>
        </NeuCard>

        {/* Card 2: Span 2 - Explainable AI Matching */}
        <NeuCard className="md:col-span-2 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <NeuBadge tone="amber">
              <Compass className="h-3.5 w-3.5" />
              FEAT-006 · Property Match
            </NeuBadge>
            <h3 className="font-display text-lg font-bold">
              Transparent Match Scoring
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Every recommendation shows exact weights for Budget, Location,
              Amenities, Size &amp; Recency — zero black-box auto-rejections.
            </p>
          </div>

          <div className="neu-inset rounded-xl p-3 space-y-2 text-xs">
            {[
              ['Budget (0.30)', '96%'],
              ['Location (0.25)', '91%'],
              ['Amenities (0.15)', '88%'],
            ].map(([label, score]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="text-[var(--text-secondary)]">{label}</span>
                <span className="font-mono-num font-bold text-[var(--accent-primary)]">
                  {score}
                </span>
              </div>
            ))}
          </div>
        </NeuCard>

        {/* Card 3: Span 2 - RBAC + ABAC & DPDP */}
        <NeuCard className="md:col-span-2 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <NeuBadge tone="success">
              <Lock className="h-3.5 w-3.5" />
              FEAT-001 · Security
            </NeuBadge>
            <h3 className="font-display text-lg font-bold">
              Multi-Tenant RLS &amp; DPDP Consent
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Organization &amp; branch-level isolation with 4-tier RBAC+ABAC
              and auditable consent trails.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['RERA 2016', 'DPDP 2023', 'Supabase RLS', 'Razorpay GST'].map(
              (tag) => (
                <span
                  key={tag}
                  className="neu-inset rounded-lg px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ),
            )}
          </div>
        </NeuCard>

        {/* Card 4: Span 4 - Live Verified Marketplace */}
        <NeuCard className="md:col-span-4 flex flex-col justify-between gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <NeuBadge tone="teal">
                <Building2 className="h-3.5 w-3.5" />
                FEAT-003 / FEAT-004 · Inventory &amp; Marketplace
              </NeuBadge>
              <h3 className="font-display text-xl font-bold">
                Live RERA-Verified Listings
              </h3>
            </div>
            <NeuButton type="button" onClick={onOpenMarketplace}>
              Browse All
              <ArrowUpRight className="h-4 w-4" />
            </NeuButton>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {featured.map((prop) => {
              const media = getPropertyDemoImage(prop.city)
              return (
                <div
                  key={prop.id}
                  className="neu-inset rounded-xl p-3 space-y-2 overflow-hidden"
                >
                  <div className="h-24 w-full overflow-hidden rounded-lg">
                    <img
                      src={media.src}
                      alt={media.alt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--status-success)]">
                      <CheckCircle2 className="h-3 w-3" />
                      RERA
                    </span>
                    <span className="text-[var(--text-muted)]">{prop.city}</span>
                  </div>
                  <p className="font-display text-xs font-bold line-clamp-1">
                    {prop.title}
                  </p>
                  <p className="font-mono-num text-xs font-bold text-[var(--accent-primary)]">
                    {formatINR(prop.priceINR)}
                  </p>
                </div>
              )
            })}
          </div>
        </NeuCard>
      </div>
    </section>
  )
}
