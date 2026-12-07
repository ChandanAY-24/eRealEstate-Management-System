import {
  BadgeCheck,
  Building2,
  Clock,
  IndianRupee,
  Lock,
  ShieldCheck,
} from 'lucide-react'
import { NeuBadge, NeuCard } from '@/components/ui/NeuPrimitives'

const PILLARS = [
  {
    icon: ShieldCheck,
    title: '100% RERA-Verified Workflow',
    desc: 'Every active listing carries explicit RERA IDs, verification status, and immutable audit history.',
  },
  {
    icon: Lock,
    title: 'DPDP Act 2023 Consent Native',
    desc: 'Granular WhatsApp/SMS opt-out guards and encrypted private KYC vaults scoped by organization.',
  },
  {
    icon: Clock,
    title: '4-Hour Lead Response SLA',
    desc: 'Automated territory & workload routing ensures high-intent inquiries never slip through spreadsheets.',
  },
  {
    icon: Building2,
    title: 'Role-Separated CRM & POS',
    desc: 'Dedicated portals for Buyers, Agents (12-stage + Token POS), Owners, Branch Admins, and Super Admins.',
  },
  {
    icon: IndianRupee,
    title: 'INR ₹, 18% GST & Razorpay Ready',
    desc: 'Built-in brokerage tax invoices (CGST + SGST), token receipts, and deterministic commission splits.',
  },
  {
    icon: BadgeCheck,
    title: 'Multi-Tenant RLS From Day 1',
    desc: 'PostgreSQL Row-Level Security isolates every agency and branch cleanly without microservice sprawl.',
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="scroll-mt-24 mx-auto max-w-6xl space-y-6">
      <div className="space-y-2 max-w-2xl">
        <NeuBadge tone="teal">Why Choose Us</NeuBadge>
        <h2 className="font-display text-2xl sm:text-3xl font-bold">
          Purpose-built for Indian PropTech, compliance &amp; speed.
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Generic CRMs miss RERA, GST brokerage splits, and multi-branch Indian
          agency hierarchies. eRealEstateMS handles them natively.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PILLARS.map((item) => {
          const Icon = item.icon
          return (
            <NeuCard key={item.title} className="neu-card-hover space-y-3">
              <span className="neu-sm inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-bold">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.desc}
              </p>
            </NeuCard>
          )
        })}
      </div>
    </section>
  )
}
