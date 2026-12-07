import { CheckCircle2, CreditCard, Receipt, ShieldCheck } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import { useCrmStore } from '@/stores/useCrmStore'
import { usePropertyStore } from '@/stores/usePropertyStore'

const TOKEN_PRESETS = [1_00_000, 2_50_000, 5_00_000]

export function AgentPosView() {
  const { leads, transitionLead } = useCrmStore()
  const { properties } = usePropertyStore()

  const activeProperties = useMemo(
    () => properties.filter((p) => p.status === 'Active'),
    [properties],
  )

  const [selectedLeadId, setSelectedLeadId] = useState(leads[0]?.id ?? '')
  const [selectedPropertyId, setSelectedPropertyId] = useState(
    activeProperties[0]?.id ?? '',
  )
  const [tokenAmount, setTokenAmount] = useState(2_50_000)
  const [paymentMode, setPaymentMode] = useState<'Razorpay UPI' | 'NEFT / RTGS' | 'Cheque'>(
    'Razorpay UPI',
  )
  const [consentChecked, setConsentChecked] = useState(true)
  const [receipt, setReceipt] = useState<{
    receiptId: string
    leadName: string
    propertyTitle: string
    reraId: string
    amount: number
    gstAmount: number
    mode: string
    timestamp: string
  } | null>(null)

  const lead = leads.find((l) => l.id === selectedLeadId) ?? leads[0]
  const property =
    activeProperties.find((p) => p.id === selectedPropertyId) ??
    activeProperties[0]

  const gstAmount = Math.round(tokenAmount * 0.05)

  const handleBookToken = (e: FormEvent) => {
    e.preventDefault()
    if (!lead || !property || !consentChecked) return

    transitionLead(
      lead.id,
      'Booking',
      lead.assignedAgentName,
      `POS Token Receipt generated for ${property.title} (${formatINR(tokenAmount)} via ${paymentMode}).`,
      lead.nextFollowUpDate,
    )

    setReceipt({
      receiptId: `POS-${Math.floor(100000 + Math.random() * 900000)}`,
      leadName: lead.name,
      propertyTitle: property.title,
      reraId: property.reraId,
      amount: tokenAmount,
      gstAmount,
      mode: paymentMode,
      timestamp: new Date().toLocaleString('en-IN'),
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <NeuBadge tone="teal">FEAT-010 · Agent POS</NeuBadge>
            <NeuBadge tone="amber">RERA &amp; GST Ready</NeuBadge>
          </div>
          <h2 className="font-display text-xl sm:text-2xl font-bold">
            Deal &amp; Token Booking POS Desk
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Convert qualified site-visit leads into verified token bookings and
            advance the CRM stage in one step.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: POS Checkout Form */}
        <NeuCard className="lg:col-span-7 space-y-5">
          <form onSubmit={handleBookToken} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="pos-lead-select"
                className="text-xs font-semibold text-[var(--text-secondary)]"
              >
                1. Select Qualified Lead
              </label>
              <select
                id="pos-lead-select"
                name="leadId"
                value={lead?.id ?? ''}
                onChange={(e) => setSelectedLeadId(e.target.value)}
                className="neu-inset neu-focus w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm text-[var(--text-primary)] bg-transparent"
              >
                {leads.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.city}) · {l.stage} · Budget {formatINR(l.budgetINR)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="pos-property-select"
                className="text-xs font-semibold text-[var(--text-secondary)]"
              >
                2. Select RERA-Verified Property Unit
              </label>
              <select
                id="pos-property-select"
                name="propertyId"
                value={property?.id ?? ''}
                onChange={(e) => setSelectedPropertyId(e.target.value)}
                className="neu-inset neu-focus w-full min-h-[44px] rounded-xl px-3.5 py-2 text-sm text-[var(--text-primary)] bg-transparent"
              >
                {activeProperties.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title} ({p.city}) · {formatINR(p.priceINR)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="pos-token-amount"
                className="text-xs font-semibold text-[var(--text-secondary)]"
              >
                3. Token / Booking Amount (INR ₹)
              </label>
              <div className="flex flex-wrap gap-2">
                {TOKEN_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setTokenAmount(preset)}
                    className={`min-h-[38px] rounded-xl px-3 text-xs font-mono-num font-semibold transition-all cursor-pointer ${
                      tokenAmount === preset
                        ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                        : 'neu-btn text-[var(--text-secondary)]'
                    }`}
                  >
                    {formatINR(preset)}
                  </button>
                ))}
              </div>
              <NeuInput
                id="pos-token-amount"
                name="tokenAmount"
                type="number"
                min={25000}
                step={5000}
                value={tokenAmount}
                onChange={(e) => setTokenAmount(Number(e.target.value) || 0)}
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold text-[var(--text-secondary)] block">
                4. Payment Channel
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(['Razorpay UPI', 'NEFT / RTGS', 'Cheque'] as const).map(
                  (mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`min-h-[42px] rounded-xl px-2 text-xs font-semibold transition-all cursor-pointer ${
                        paymentMode === mode
                          ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                          : 'neu-btn text-[var(--text-secondary)]'
                      }`}
                    >
                      {mode}
                    </button>
                  ),
                )}
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[var(--accent-primary)]"
              />
              <span>
                Buyer acknowledged RERA disclosure ({property?.reraId}) and DPDP
                Act 2023 booking consent.
              </span>
            </label>

            <NeuButton
              type="submit"
              variant="primary"
              disabled={!lead || !property || !consentChecked || tokenAmount <= 0}
              className="w-full"
            >
              <CreditCard className="h-4 w-4" />
              Generate Token Receipt &amp; Advance Lead Stage
            </NeuButton>
          </form>
        </NeuCard>

        {/* Right: Live Receipt Preview */}
        <NeuCard className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="h-4 w-4 text-[var(--accent-primary)]" />
              <h3 className="font-display text-base font-bold">
                Live Booking Summary
              </h3>
            </div>
            <NeuBadge tone={receipt ? 'success' : 'neutral'}>
              {receipt ? 'Token Paid' : 'Draft Preview'}
            </NeuBadge>
          </div>

          <div className="neu-inset rounded-xl p-4 space-y-3 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-[var(--text-muted)]">Buyer</span>
              <span className="font-semibold text-right">{lead?.name ?? '—'}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--text-muted)]">Property</span>
              <span className="font-semibold text-right line-clamp-1">
                {property?.title ?? '—'}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--text-muted)]">RERA ID</span>
              <span className="font-mono-num text-[var(--accent-primary)] text-right">
                {property?.reraId ?? '—'}
              </span>
            </div>
            <div className="border-t border-[var(--border-subtle)] pt-2.5 flex justify-between gap-2">
              <span className="text-[var(--text-muted)]">Booking Token</span>
              <span className="font-mono-num font-bold">
                {formatINR(tokenAmount)}
              </span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--text-muted)]">GST (5% Indicative)</span>
              <span className="font-mono-num">{formatINR(gstAmount)}</span>
            </div>
            <div className="border-t border-[var(--border-subtle)] pt-2.5 flex justify-between gap-2 text-sm">
              <span className="font-display font-bold">Total Payable</span>
              <span className="font-mono-num font-extrabold text-[var(--accent-primary)]">
                {formatINR(tokenAmount + gstAmount)}
              </span>
            </div>
          </div>

          {receipt && (
            <div className="neu-sm rounded-xl p-3.5 space-y-1.5 border border-[var(--status-success)]/30">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--status-success)]">
                <CheckCircle2 className="h-4 w-4" />
                Receipt {receipt.receiptId} Confirmed
              </div>
              <p className="text-[11px] text-[var(--text-secondary)]">
                {receipt.leadName} moved to <strong>Booking</strong> via{' '}
                {receipt.mode} at {receipt.timestamp}.
              </p>
            </div>
          )}

          <div className="flex items-center gap-2 text-[11px] text-[var(--text-muted)]">
            <ShieldCheck className="h-4 w-4 text-[var(--accent-primary)] shrink-0" />
            <span>
              Stage A POS simulation — connects to Razorpay &amp; Supabase Ledger in
              Stage B/C.
            </span>
          </div>
        </NeuCard>
      </div>
    </div>
  )
}
