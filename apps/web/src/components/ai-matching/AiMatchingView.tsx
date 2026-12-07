import { MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  NeuBadge,
  NeuButton,
  NeuCard,
  NeuInput,
} from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  extractNaturalLanguageRequirements,
  recommendProperties,
} from '@/repositories/aiMatchingRepository'
import { usePropertyStore } from '@/stores/usePropertyStore'

const PRESET_QUERIES = [
  '3 BHK in Bengaluru near metro under ₹2.6 Cr, furnished with parking',
  '2 BHK in Mumbai under ₹4 Cr, furnished',
  '3 BHK in Pune under ₹2 Cr',
]

export function AiMatchingView() {
  const { properties } = usePropertyStore()
  const [nlQuery, setNlQuery] = useState(PRESET_QUERIES[0])
  const [allowBudgetStretch, setAllowBudgetStretch] = useState(false)

  const extracted = useMemo(
    () => extractNaturalLanguageRequirements(nlQuery),
    [nlQuery],
  )

  const recommendations = useMemo(
    () =>
      recommendProperties(properties, {
        ...extracted,
        allowBudgetStretch,
      }),
    [properties, extracted, allowBudgetStretch],
  )

  return (
    <div className="space-y-6">
      {/* NL Requirement Extraction Bar (AC-006-01) */}
      <NeuCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold">
              Natural-Language Property Matcher (NIST AI RMF Grounded)
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Extracts structured constraints and scores only live Active verified inventory using{' '}
              <span className="font-mono-num">0.30B + 0.25L + 0.15A + 0.15M + 0.15P</span>.
            </p>
          </div>
          <NeuBadge tone="teal">
            <ShieldCheck className="h-3.5 w-3.5" />
            Zero Hallucinated Listings
          </NeuBadge>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--accent-primary)]" />
            <NeuInput
              aria-label="Describe your property requirements in natural language"
              value={nlQuery}
              onChange={(e) => setNlQuery(e.target.value)}
              placeholder='e.g. "3 BHK in Bengaluru near metro under ₹2.6 Cr, furnished with parking"'
              className="pl-10"
            />
          </div>
          <NeuButton
            type="button"
            active={allowBudgetStretch}
            onClick={() => setAllowBudgetStretch((prev) => !prev)}
          >
            {allowBudgetStretch
              ? 'Budget Stretch: Labeled'
              : 'Strict Max Budget'}
          </NeuButton>
        </div>

        {/* Preset Chips */}
        <div className="flex flex-wrap gap-2">
          {PRESET_QUERIES.map((preset) => (
            <NeuButton
              key={preset}
              type="button"
              active={nlQuery === preset}
              onClick={() => setNlQuery(preset)}
              className="px-3 py-1.5 text-xs"
            >
              {preset}
            </NeuButton>
          ))}
        </div>

        {/* Extracted Structured Parameters */}
        <div className="neu-inset rounded-xl p-3.5 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-[var(--text-muted)]">
            Extracted Constraints:
          </span>
          <NeuBadge tone="teal">
            BHK: {extracted.bhk ?? 'Any'}
          </NeuBadge>
          <NeuBadge tone="teal">
            City: {extracted.city ?? 'All'}
          </NeuBadge>
          <NeuBadge tone="amber">
            Max Budget:{' '}
            {extracted.maxBudgetINR
              ? formatINR(extracted.maxBudgetINR)
              : 'Unbounded'}
          </NeuBadge>
          {extracted.near && (
            <NeuBadge tone="neutral">Near: {extracted.near}</NeuBadge>
          )}
          {extracted.furnished && (
            <NeuBadge tone="success">Furnished</NeuBadge>
          )}
          {extracted.parking && <NeuBadge tone="success">Parking/EV</NeuBadge>}
        </div>
      </NeuCard>

      {/* Explainable Recommendations (AC-006-02 & AC-006-03) */}
      {recommendations.length === 0 ? (
        <NeuCard className="text-center py-10 space-y-2">
          <h4 className="font-display text-lg font-bold">
            No Grounded Active Listings Match Strict Constraints
          </h4>
          <p className="text-sm text-[var(--text-secondary)] max-w-lg mx-auto">
            Per NIST AI RMF guardrails, the engine will not fabricate listings or silently exceed your maximum budget. Try broadening your city or budget.
          </p>
        </NeuCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {recommendations.map((rec) => (
            <NeuCard key={rec.property.id} className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num text-xs font-semibold text-[var(--text-muted)]">
                      {rec.property.id}
                    </span>
                    <NeuBadge tone="teal">
                      <Sparkles className="h-3 w-3" />
                      {rec.score}/100 Match
                    </NeuBadge>
                    {rec.budgetDeviationPct > 0 && (
                      <NeuBadge tone="amber">
                        +{rec.budgetDeviationPct}% Over Budget
                      </NeuBadge>
                    )}
                  </div>
                  <h4 className="font-display text-lg font-bold">
                    {rec.property.title}
                  </h4>
                  <p className="flex items-center gap-1.5 text-sm text-[var(--text-secondary)]">
                    <MapPin className="h-4 w-4 text-[var(--accent-primary)]" />
                    {rec.property.locality}, {rec.property.city} ·{' '}
                    <span className="font-mono-num font-bold text-[var(--text-primary)]">
                      {formatINR(rec.property.priceINR)}
                    </span>
                  </p>
                </div>
              </div>

              <p className="text-xs text-[var(--text-secondary)]">
                <strong>Why it matched:</strong> {rec.explanation}
              </p>

              {/* Factor Breakdown */}
              <div className="neu-inset rounded-xl p-3.5 grid grid-cols-5 gap-2 text-center text-[11px]">
                <div>
                  <div className="text-[var(--text-muted)]">Budget (0.30)</div>
                  <div className="font-mono-num font-bold">{rec.breakdown.budget}</div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">Location (0.25)</div>
                  <div className="font-mono-num font-bold">{rec.breakdown.location}</div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">Area (0.15)</div>
                  <div className="font-mono-num font-bold">{rec.breakdown.areaConfig}</div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">Amenities (0.15)</div>
                  <div className="font-mono-num font-bold">{rec.breakdown.amenitiesMedia}</div>
                </div>
                <div>
                  <div className="text-[var(--text-muted)]">RERA (0.15)</div>
                  <div className="font-mono-num font-bold">{rec.breakdown.possessionRera}</div>
                </div>
              </div>
            </NeuCard>
          ))}
        </div>
      )}
    </div>
  )
}
