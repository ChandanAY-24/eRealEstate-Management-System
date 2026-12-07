import { ArrowRight, Building2, Shield, UserCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import { getPropertyDemoImage } from '@/data/landingMedia'
import type { DemoPersonaId } from '@/types/domain'

type NavTarget =
  | 'marketplace'
  | 'crm-pipeline'
  | 'iam-rbac'
  | 'inventory'
  | 'org-branches'

interface RoleTabSpec {
  id: DemoPersonaId
  label: string
  nav: NavTarget
  headline: string
  summary: string
  highlights: string[]
  metrics: [string, string][]
  icon: typeof Users
}

const ROLE_TABS: RoleTabSpec[] = [
  {
    id: 'agent',
    label: 'Real Estate Agent',
    nav: 'crm-pipeline',
    headline: '12-stage CRM pipeline, SLA timers & AI match cards',
    summary:
      'Prioritize high-intent buyers, log site visits, and match prospects to RERA-verified units in seconds.',
    highlights: [
      'Kanban & table views with 4h SLA escalation alerts',
      'Explainable AI buyer-to-property match breakdown',
      'Instant WhatsApp & call follow-up tracking',
    ],
    metrics: [
      ['Active Leads', '24'],
      ['Site Visits / Wk', '11'],
      ['Avg Response', '18 min'],
    ],
    icon: UserCheck,
  },
  {
    id: 'branch_admin',
    label: 'Org / Branch Admin',
    nav: 'org-branches',
    headline: 'Multi-branch governance, agent pools & RBAC+ABAC',
    summary:
      'Oversee Bengaluru, Mumbai, Pune, and Gurugram branches with strict tenant isolation and role policies.',
    highlights: [
      'Branch-level lead routing and capacity balancing',
      '4-tier RBAC+ABAC permission matrix',
      'Audit logs for every stage transition & document',
    ],
    metrics: [
      ['Branches', '4 Metros'],
      ['Active Agents', '38'],
      ['SLA Compliance', '96.4%'],
    ],
    icon: Shield,
  },
  {
    id: 'owner',
    label: 'Property Owner',
    nav: 'inventory',
    headline: 'Transparent listing lifecycle, KYC & valuation visibility',
    summary:
      'Submit properties with RERA IDs, monitor verified status, and track buyer visit feedback in real time.',
    highlights: [
      'Step-by-step RERA & ownership verification',
      'Live visit count & buyer interest signals',
      'Commission & payout transparency',
    ],
    metrics: [
      ['Listed Units', '6'],
      ['Verified RERA', '100%'],
      ['Avg Inquiries', '14 / mo'],
    ],
    icon: Building2,
  },
  {
    id: 'buyer',
    label: 'Buyer / Tenant',
    nav: 'marketplace',
    headline: 'Natural-language search, map discovery & side-by-side compare',
    summary:
      'Search verified homes by budget, metro proximity, or MahaRERA ID with zero spam or ungrounded claims.',
    highlights: [
      'Natural-language query parser ("3 BHK under 2.5 Cr")',
      'Interactive map & RERA status badges',
      'DPDP Act 2023 consent & privacy controls',
    ],
    metrics: [
      ['Verified Homes', '100%'],
      ['Cities', '4'],
      ['AI Match Fit', 'Explainable'],
    ],
    icon: Users,
  },
]

interface RolePreviewTabsProps {
  onLaunchPersona: (persona: DemoPersonaId, nav: NavTarget) => void
}

export function RolePreviewTabs({ onLaunchPersona }: RolePreviewTabsProps) {
  const [activeRole, setActiveRole] = useState<DemoPersonaId>('agent')
  const current = ROLE_TABS.find((r) => r.id === activeRole) ?? ROLE_TABS[0]
  const Icon = current.icon

  return (
    <section id="role-portals" className="scroll-mt-24 mx-auto max-w-6xl space-y-6">
      <div className="space-y-2 max-w-2xl">
        <NeuBadge tone="teal">Role-Based Workspaces</NeuBadge>
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          One OS, tailored to every stakeholder.
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Click any role below to preview its workspace and launch the live
          Stage A sandbox as that persona.
        </p>
      </div>

      {/* Mobbin Tabbed Switcher */}
      <div
        role="tablist"
        aria-label="Role Workspace Switcher"
        className="neu-inset grid grid-cols-2 lg:grid-cols-4 gap-1.5 rounded-2xl p-1.5"
      >
        {ROLE_TABS.map((role) => {
          const TabIcon = role.icon
          const selected = role.id === activeRole
          return (
            <button
              key={role.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveRole(role.id)}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-3 text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer ${
                selected
                  ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <TabIcon className="h-4 w-4 shrink-0" />
              <span className="truncate">{role.label}</span>
            </button>
          )
        })}
      </div>

      {/* Morphed Preview Card */}
      <NeuCard
        key={current.id}
        className="neu-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
      >
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="neu-sm inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent-primary)]">
              <Icon className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-primary)]">
                {current.label}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold">
                {current.headline}
              </h3>
            </div>
          </div>

          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {current.summary}
          </p>

          <ul className="space-y-2">
            {current.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-1">
            <NeuButton
              type="button"
              variant="primary"
              onClick={() => onLaunchPersona(current.id, current.nav)}
            >
              Launch as {current.label}
              <ArrowRight className="h-4 w-4" />
            </NeuButton>
          </div>
        </div>

        <div className="lg:col-span-5 neu-inset rounded-2xl p-4 space-y-3">
          <div className="h-32 w-full overflow-hidden rounded-xl">
            <img
              src={
                getPropertyDemoImage(
                  current.id === 'agent'
                    ? 'Bengaluru'
                    : current.id === 'branch_admin'
                      ? 'Mumbai'
                      : current.id === 'owner'
                        ? 'Pune'
                        : 'Gurugram',
                ).src
              }
              alt={`${current.label} workspace visual`}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            Live Workspace Snapshot
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {current.metrics.map(([label, val]) => (
              <div key={label} className="neu-sm rounded-xl p-3 space-y-1">
                <p className="text-[11px] text-[var(--text-muted)] truncate">
                  {label}
                </p>
                <p className="font-mono-num text-sm sm:text-base font-bold text-[var(--accent-primary)]">
                  {val}
                </p>
              </div>
            ))}
          </div>
        </div>
      </NeuCard>
    </section>
  )
}
