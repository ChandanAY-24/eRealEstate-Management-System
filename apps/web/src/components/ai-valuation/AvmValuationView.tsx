import { Calculator, ShieldAlert } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { NeuBadge, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  estimatePropertyAvm,
  fetchAvmEstimateFromFastApi,
  type AvmValuationResult,
} from '@/repositories/avmValuationRepository'

export function AvmValuationView() {
  const [city, setCity] = useState('Bengaluru')
  const [areaSqFt, setAreaSqFt] = useState(1650)
  const [bhk, setBhk] = useState(3)
  const [remoteResult, setRemoteResult] = useState<AvmValuationResult | null>(null)

  const localResult = useMemo(
    () => estimatePropertyAvm({ city, areaSqFt, bhk }),
    [city, areaSqFt, bhk],
  )

  useEffect(() => {
    let active = true
    void fetchAvmEstimateFromFastApi(
      'ORG-BLR-01',
      `AVM-${city}-${bhk}`,
      { city, areaSqFt, bhk },
    ).then((res) => {
      if (active) setRemoteResult(res)
    })
    return () => {
      active = false
    }
  }, [city, areaSqFt, bhk])

  const result = remoteResult ?? localResult

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <NeuBadge tone="teal">FEAT-017 · AI Property Valuation (AVM)</NeuBadge>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          Comparable Price Intelligence &amp; Yield Estimator
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <NeuCard className="lg:col-span-5 space-y-3 text-xs">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Calculator className="h-4 w-4 text-[var(--accent-primary)]" />
            Property Parameters
          </h3>
          <select
            aria-label="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="neu-inset neu-focus w-full min-h-[42px] rounded-xl px-3 bg-transparent"
          >
            <option value="Bengaluru">Bengaluru</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
            <option value="Gurugram">Gurugram</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>
          <NeuInput
            type="number"
            min={300}
            step={50}
            aria-label="Carpet Area Sq.Ft"
            value={areaSqFt}
            onChange={(e) => setAreaSqFt(Number(e.target.value))}
          />
          <NeuInput
            type="number"
            min={1}
            max={6}
            aria-label="BHK"
            value={bhk}
            onChange={(e) => setBhk(Number(e.target.value))}
          />
        </NeuCard>

        <NeuCard className="lg:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <NeuBadge tone="amber">{result.modelVersion}</NeuBadge>
            <NeuBadge tone="success">{result.confidencePct}% Confidence</NeuBadge>
          </div>
          <div className="neu-inset rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 font-mono-num">
            <div>
              <p className="text-xs text-[var(--text-muted)]">Low Bound</p>
              <p className="text-lg font-bold">{formatINR(result.lowINR)}</p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">Mid Estimate</p>
              <p className="text-xl font-extrabold text-[var(--accent-primary)]">
                {formatINR(result.midINR)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--text-muted)]">High Bound</p>
              <p className="text-lg font-bold">{formatINR(result.highINR)}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-mono-num">
            <span>Rate: ₹{result.pricePerSqFtINR.toLocaleString('en-IN')}/sq.ft</span>
            <span>Gross Rental Yield: {result.grossYieldPct}%</span>
          </div>
          <p className="flex items-center gap-2 text-xs text-[var(--status-warning)]">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            {result.disclaimer}
          </p>
        </NeuCard>
      </div>
    </div>
  )
}
