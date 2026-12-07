import { BadgeCheck, Calculator, CheckCircle2, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  computeIndicativeValuation,
  computeOwnerCommission,
  type ValuationEstimate,
} from '@/repositories/ownerRepository'
import { usePropertyStore } from '@/stores/usePropertyStore'

export function OwnerPortalView() {
  const { properties } = usePropertyStore()
  const ownerProperties = properties.slice(0, 4)

  const [valuations, setValuations] = useState<Record<string, ValuationEstimate>>(
    {},
  )

  const handleRequestValuation = (
    id: string,
    priceINR: number,
    carpetAreaSqFt: number,
  ) => {
    setValuations((prev) => ({
      ...prev,
      [id]: computeIndicativeValuation(id, priceINR, carpetAreaSqFt),
    }))
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <NeuBadge tone="teal">FEAT-007 · Owner Portal</NeuBadge>
            <NeuBadge tone="success">
              <BadgeCheck className="h-3.5 w-3.5" />
              KYC Verified
            </NeuBadge>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Property Owner Portfolio &amp; Valuations
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Track RERA verification, request indicative AI valuations, and view
            transparent brokerage commission terms.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {ownerProperties.map((prop) => {
          const comm = computeOwnerCommission(
            prop.id,
            prop.priceINR,
            prop.reraVerified,
          )
          const val = valuations[prop.id]

          return (
            <NeuCard key={prop.id} className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <NeuBadge
                      tone={prop.reraVerified ? 'success' : 'amber'}
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      KYC: {comm.kycStatus}
                    </NeuBadge>
                    <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                      {prop.reraId}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold truncate">
                    {prop.title}
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {prop.locality}, {prop.city} · {prop.carpetAreaSqFt} sq.ft
                  </p>
                </div>
                <span className="font-mono-num text-sm font-bold text-[var(--accent-primary)] shrink-0">
                  {formatINR(prop.priceINR)}
                </span>
              </div>

              <div className="neu-inset rounded-xl p-3 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">Status</p>
                  <p className="font-semibold">{prop.status}</p>
                </div>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Commission ({comm.commissionRatePct}%)
                  </p>
                  <p className="font-mono-num font-semibold">
                    {formatINR(comm.estimatedFeeINR)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">Agent</p>
                  <p className="font-semibold truncate">{prop.assignedAgent}</p>
                </div>
              </div>

              {val ? (
                <div className="neu-sm rounded-xl p-3.5 space-y-1.5 border border-[var(--accent-primary)]/25">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[var(--accent-primary)]">
                      <Sparkles className="h-3.5 w-3.5" />
                      Indicative Range
                    </span>
                    <span className="font-mono-num font-bold">
                      {formatINR(val.estimatedLowINR)} –{' '}
                      {formatINR(val.estimatedHighINR)}
                    </span>
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {formatINR(val.pricePerSqFtINR)}/sq.ft · {val.disclaimer}
                  </p>
                </div>
              ) : (
                <NeuButton
                  type="button"
                  onClick={() =>
                    handleRequestValuation(
                      prop.id,
                      prop.priceINR,
                      prop.carpetAreaSqFt,
                    )
                  }
                  className="w-full text-xs"
                >
                  <Calculator className="h-3.5 w-3.5" />
                  Request Indicative Valuation
                </NeuButton>
              )}
            </NeuCard>
          )
        })}
      </div>
    </div>
  )
}
