import { ArrowUpRight, CheckSquare, IndianRupee, ShieldAlert } from 'lucide-react'
import { useState } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  advanceDealStage,
  appendNegotiationRound,
  computeCommissionSplit,
  type DealChecklist,
  type DealRecord,
} from '@/repositories/dealRepository'

const INITIAL_DEAL: DealRecord = {
  id: 'DEAL-201',
  organizationId: 'ORG-APEX-01',
  leadName: 'Aarav Mehta',
  propertyTitle: 'Skyline Residences · 3 BHK Sky Deck',
  agentName: 'Priya Nair',
  askingPriceINR: 2_45_00_000,
  proposedPriceINR: 2_38_00_000,
  commissionPct: 2,
  agentSharePct: 40,
  stage: 'Negotiation',
  rounds: [
    {
      round: 1,
      actor: 'Buyer Offer',
      amountINR: 2_38_00_000,
      notes: 'Initial offer post site-visit with 30-day closing.',
      timestamp: '2026-12-07T10:15:00Z',
    },
  ],
  checklist: {
    reraVerified: true,
    tokenPaid: false,
    kycCompleted: true,
    nocObtained: false,
  },
}

export function DealsPipelineView() {
  const [deal, setDeal] = useState<DealRecord>(INITIAL_DEAL)
  const [offerAmount, setOfferAmount] = useState(2_41_00_000)
  const [offerActor, setOfferActor] = useState<'Buyer Offer' | 'Seller Counteroffer'>(
    'Seller Counteroffer',
  )
  const [offerNotes, setOfferNotes] = useState('')
  const [guardError, setGuardError] = useState<string | null>(null)

  const split = computeCommissionSplit(deal)

  const handleAddRound = () => {
    setDeal((prev) =>
      appendNegotiationRound(prev, offerActor, offerAmount, offerNotes),
    )
    setOfferNotes('')
  }

  const toggleChecklist = (key: keyof DealChecklist) => {
    setGuardError(null)
    setDeal((prev) => ({
      ...prev,
      checklist: { ...prev.checklist, [key]: !prev.checklist[key] },
    }))
  }

  const handleCloseWon = () => {
    const res = advanceDealStage(deal, 'Closed Won')
    if (!res.ok) {
      setGuardError(res.error)
      return
    }
    setGuardError(null)
    setDeal(res.deal)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <NeuBadge tone="teal">FEAT-010 · Deals &amp; Negotiation</NeuBadge>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          Deal Room, Counteroffers &amp; Commission Split
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Manage offer/counteroffer rounds, enforce RERA/token closing guardrails,
          and preview agency vs. agent commission splits.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Negotiation Rounds */}
        <NeuCard className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="font-mono-num text-xs font-bold text-[var(--accent-primary)]">
                {deal.id}
              </span>
              <h3 className="font-display text-lg font-bold">
                {deal.propertyTitle}
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Buyer: {deal.leadName} · Agent: {deal.agentName}
              </p>
            </div>
            <NeuBadge tone={deal.stage === 'Closed Won' ? 'success' : 'amber'}>
              {deal.stage}
            </NeuBadge>
          </div>

          <div className="neu-inset rounded-xl p-3.5 space-y-2.5">
            {deal.rounds.map((r) => (
              <div
                key={r.round}
                className="neu-sm rounded-xl p-3 flex items-center justify-between gap-3 text-xs"
              >
                <div>
                  <p className="font-bold">
                    Round {r.round} · {r.actor}
                  </p>
                  <p className="text-[var(--text-secondary)]">{r.notes}</p>
                </div>
                <span className="font-mono-num font-bold text-[var(--accent-primary)] shrink-0">
                  {formatINR(r.amountINR)}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <select
              aria-label="Offer Actor"
              value={offerActor}
              onChange={(e) =>
                setOfferActor(
                  e.target.value as 'Buyer Offer' | 'Seller Counteroffer',
                )
              }
              className="neu-inset neu-focus min-h-[42px] rounded-xl px-3 text-xs bg-transparent"
            >
              <option value="Buyer Offer">Buyer Offer</option>
              <option value="Seller Counteroffer">Seller Counteroffer</option>
            </select>
            <NeuInput
              type="number"
              value={offerAmount}
              onChange={(e) => setOfferAmount(Number(e.target.value) || 0)}
            />
            <NeuButton type="button" variant="primary" onClick={handleAddRound}>
              Record Round
            </NeuButton>
          </div>
          <NeuInput
            placeholder="Optional negotiation notes (e.g., EV bay, 45-day possession)..."
            value={offerNotes}
            onChange={(e) => setOfferNotes(e.target.value)}
          />
        </NeuCard>

        {/* Right: Checklist & Commission Split */}
        <NeuCard className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold flex items-center gap-2">
              <IndianRupee className="h-4 w-4 text-[var(--accent-primary)]" />
              Commission &amp; Closing Guardrail
            </h3>
            <span className="font-mono-num text-xs font-bold">
              {split.checklistPct}% Ready
            </span>
          </div>

          <div className="neu-inset rounded-xl p-3.5 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Proposed Price</span>
              <span className="font-mono-num font-bold">
                {formatINR(deal.proposedPriceINR)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">
                Total Brokerage ({deal.commissionPct}%)
              </span>
              <span className="font-mono-num font-bold text-[var(--accent-primary)]">
                {formatINR(split.totalCommissionINR)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">
                Agent Share ({deal.agentSharePct}%)
              </span>
              <span className="font-mono-num">
                {formatINR(split.agentPayoutINR)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[var(--text-muted)]">Agency Net</span>
              <span className="font-mono-num">
                {formatINR(split.agencyNetINR)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold flex items-center gap-1.5">
              <CheckSquare className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              Closing Checklist
            </p>
            {(
              [
                ['reraVerified', 'RERA Registration Verified (Mandatory)'],
                ['tokenPaid', 'Booking Token Paid (Mandatory)'],
                ['kycCompleted', 'Buyer & Seller KYC Verified'],
                ['nocObtained', 'Builder / Society NOC Obtained'],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="neu-sm flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={deal.checklist[key]}
                  onChange={() => toggleChecklist(key)}
                  className="h-4 w-4 accent-[var(--accent-primary)]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>

          {guardError && (
            <div className="neu-inset rounded-xl p-3 flex items-start gap-2 text-xs text-[var(--status-danger)]">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{guardError}</span>
            </div>
          )}

          <NeuButton
            type="button"
            variant="primary"
            onClick={handleCloseWon}
            className="w-full"
          >
            Mark Deal Closed Won
            <ArrowUpRight className="h-4 w-4" />
          </NeuButton>
        </NeuCard>
      </div>
    </div>
  )
}
