import { CheckCircle2, CreditCard, IndianRupee, Receipt } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  createBrokerageInvoice,
  recordRazorpayPayment,
  settleAgentPayout,
  type BrokerageInvoice,
} from '@/repositories/financeRepository'

const SEED_INVOICES: BrokerageInvoice[] = [
  {
    id: 'INV-401',
    organizationId: 'ORG-APEX-01',
    dealId: 'DEAL-201',
    propertyTitle: 'Skyline Residences · 3 BHK Sky Deck',
    clientName: 'Aarav Mehta',
    agentName: 'Priya Nair',
    baseFeeINR: 4_80_000,
    cgstINR: 43_200,
    sgstINR: 43_200,
    totalPayableINR: 5_66_400,
    status: 'Paid',
    razorpayPaymentId: 'pay_RZP_998811',
    payoutStatus: 'Pending',
  },
]

export function FinanceLedgerView() {
  const [invoices, setInvoices] = useState<BrokerageInvoice[]>(SEED_INVOICES)
  const [clientName, setClientName] = useState('Neha Deshmukh')
  const [propertyTitle, setPropertyTitle] = useState('Koregaon Park Courtyard Villa')
  const [baseFeeINR, setBaseFeeINR] = useState(3_50_000)

  const handleCreate = (e: FormEvent) => {
    e.preventDefault()
    if (!clientName.trim() || baseFeeINR <= 0) return
    const inv = createBrokerageInvoice({
      organizationId: 'ORG-APEX-01',
      dealId: `DEAL-${Math.floor(200 + Math.random() * 700)}`,
      propertyTitle,
      clientName,
      agentName: 'Priya Nair',
      baseFeeINR,
    })
    setInvoices((prev) => [inv, ...prev])
  }

  const handleMarkPaid = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) =>
        inv.id === id
          ? recordRazorpayPayment(
              inv,
              `pay_RZP_${Math.floor(100000 + Math.random() * 899999)}`,
            )
          : inv,
      ),
    )
  }

  const handleSettle = (id: string) => {
    setInvoices((prev) =>
      prev.map((inv) => {
        if (inv.id !== id) return inv
        const res = settleAgentPayout(
          inv,
          `NEFT-${Math.floor(10000 + Math.random() * 89999)}`,
        )
        return res.ok ? res.invoice : inv
      }),
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <NeuBadge tone="teal">FEAT-014 · Finance &amp; GST Ledger</NeuBadge>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          GST Invoicing, Razorpay &amp; Commission Payouts
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Generate 18% GST (9% CGST + 9% SGST) brokerage invoices, record Razorpay
          payments, and settle agent commissions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <NeuCard className="lg:col-span-4 space-y-4">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Receipt className="h-4 w-4 text-[var(--accent-primary)]" />
            New GST Brokerage Invoice
          </h3>

          <form onSubmit={handleCreate} className="space-y-3 text-xs">
            <NeuInput
              required
              placeholder="Client Name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
            <NeuInput
              required
              placeholder="Property Title"
              value={propertyTitle}
              onChange={(e) => setPropertyTitle(e.target.value)}
            />
            <div className="space-y-1">
              <label className="font-semibold text-[var(--text-secondary)]">
                Base Brokerage Fee (INR ₹)
              </label>
              <NeuInput
                type="number"
                min={10000}
                step={5000}
                value={baseFeeINR}
                onChange={(e) => setBaseFeeINR(Number(e.target.value) || 0)}
              />
            </div>
            <NeuButton type="submit" variant="primary" className="w-full">
              <IndianRupee className="h-3.5 w-3.5" />
              Generate 18% GST Invoice
            </NeuButton>
          </form>
        </NeuCard>

        <div className="lg:col-span-8 space-y-3.5">
          {invoices.map((inv) => (
            <NeuCard key={inv.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-xs font-bold text-[var(--accent-primary)]">
                      {inv.id}
                    </span>
                    <NeuBadge tone={inv.status === 'Paid' ? 'success' : 'amber'}>
                      {inv.status}
                    </NeuBadge>
                    <NeuBadge
                      tone={inv.payoutStatus === 'Settled' ? 'teal' : 'neutral'}
                    >
                      Payout: {inv.payoutStatus}
                    </NeuBadge>
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold mt-1">
                    {inv.propertyTitle}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Client: {inv.clientName} · Agent: {inv.agentName}
                    {inv.razorpayPaymentId && ` · ${inv.razorpayPaymentId}`}
                  </p>
                </div>

                <div className="text-right">
                  <p className="font-mono-num text-base font-extrabold text-[var(--accent-primary)]">
                    {formatINR(inv.totalPayableINR)}
                  </p>
                  <p className="text-[11px] font-mono-num text-[var(--text-muted)]">
                    Base {formatINR(inv.baseFeeINR)} + 18% GST
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {inv.status === 'Pending' && (
                  <NeuButton
                    type="button"
                    variant="primary"
                    onClick={() => handleMarkPaid(inv.id)}
                    className="text-xs"
                  >
                    <CreditCard className="h-3.5 w-3.5" />
                    Record Razorpay Payment
                  </NeuButton>
                )}
                {inv.status === 'Paid' && inv.payoutStatus === 'Pending' && (
                  <NeuButton
                    type="button"
                    variant="primary"
                    onClick={() => handleSettle(inv.id)}
                    className="text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Settle Agent Commission
                  </NeuButton>
                )}
              </div>
            </NeuCard>
          ))}
        </div>
      </div>
    </div>
  )
}
