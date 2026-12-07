import { MessageSquare, Phone, Send, ShieldAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import {
  filterCommsByChannel,
  sendCommsMessage,
  type CommsChannel,
  type CommsMessage,
} from '@/repositories/commsRepository'
import { useCrmStore } from '@/stores/useCrmStore'

const SEED_MESSAGES: CommsMessage[] = [
  {
    id: 'MSG-101',
    organizationId: 'ORG-APEX-01',
    leadId: 'LEAD-101',
    leadName: 'Aarav Mehta',
    channel: 'WhatsApp',
    direction: 'Outbound',
    actor: 'Priya Nair',
    body: 'Shared RERA brochure & Indiranagar Sky Deck floor plan.',
    timestamp: '2026-12-07T09:30:00Z',
  },
  {
    id: 'MSG-102',
    organizationId: 'ORG-APEX-01',
    leadId: 'LEAD-102',
    leadName: 'Neha Deshmukh',
    channel: 'Call',
    direction: 'Inbound',
    actor: 'Rohan Kulkarni',
    body: 'Confirmed Koregaon Park site visit for 4:00 PM.',
    timestamp: '2026-12-07T10:15:00Z',
  },
  {
    id: 'MSG-103',
    organizationId: 'ORG-APEX-01',
    leadId: 'LEAD-103',
    leadName: 'Karanbir Singh',
    channel: 'Email',
    direction: 'Outbound',
    actor: 'Anjali Kapoor',
    body: 'Sent commercial lease yield sheet & Gurugram RERA registration.',
    timestamp: '2026-12-07T11:05:00Z',
  },
]

export function CommsCenterView() {
  const { leads } = useCrmStore()
  const [messages, setMessages] = useState<CommsMessage[]>(SEED_MESSAGES)
  const [filter, setFilter] = useState<CommsChannel | 'All'>('All')
  const [leadId, setLeadId] = useState(leads[0]?.id ?? 'LEAD-101')
  const [channel, setChannel] = useState<CommsChannel>('WhatsApp')
  const [body, setBody] = useState('')
  const [dpdpOptOutSms, setDpdpOptOutSms] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const visibleMessages = filterCommsByChannel(messages, filter)

  const handleSend = (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    const lead = leads.find((l) => l.id === leadId)
    if (!lead) return

    const res = sendCommsMessage({
      organizationId: 'ORG-APEX-01',
      leadId: lead.id,
      leadName: lead.name,
      channel,
      actor: lead.assignedAgentName,
      body,
      optedOutChannels: dpdpOptOutSms ? ['SMS'] : [],
    })
    if (!res.ok) {
      setErrorMsg(res.error)
      return
    }
    setMessages((prev) => [res.message, ...prev])
    setBody('')
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <NeuBadge tone="teal">FEAT-009 · Unified Inbox</NeuBadge>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          Communication &amp; Engagement Center
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Log WhatsApp, Email, SMS, and Call interactions per lead with DPDP
          opt-out enforcement.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <NeuCard className="lg:col-span-5 space-y-4">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[var(--accent-primary)]" />
            Log / Send Outreach
          </h3>

          <form onSubmit={handleSend} className="space-y-3 text-xs">
            <select
              aria-label="Select Lead"
              value={leadId}
              onChange={(e) => setLeadId(e.target.value)}
              className="neu-inset neu-focus w-full min-h-[42px] rounded-xl px-3 bg-transparent"
            >
              {leads.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name} ({l.city})
                </option>
              ))}
            </select>

            <div className="grid grid-cols-4 gap-1.5">
              {(['WhatsApp', 'Email', 'SMS', 'Call'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannel(ch)}
                  className={`min-h-[38px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    channel === ch
                      ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                      : 'neu-btn text-[var(--text-secondary)]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            <NeuInput
              placeholder={`Write ${channel} message or call summary...`}
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />

            <label className="flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={dpdpOptOutSms}
                onChange={(e) => setDpdpOptOutSms(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
              <span>Simulate DPDP SMS Opt-Out for selected lead</span>
            </label>

            {errorMsg && (
              <div className="neu-inset rounded-xl p-2.5 flex items-start gap-2 text-[var(--status-danger)]">
                <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <NeuButton type="submit" variant="primary" className="w-full">
              <Send className="h-3.5 w-3.5" />
              Send &amp; Log {channel}
            </NeuButton>
          </form>
        </NeuCard>

        <div className="lg:col-span-7 space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            {(['All', 'WhatsApp', 'Email', 'SMS', 'Call'] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setFilter(ch)}
                className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold transition-all cursor-pointer ${
                  filter === ch
                    ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                    : 'neu-btn text-[var(--text-secondary)]'
                }`}
              >
                {ch}
              </button>
            ))}
          </div>

          {visibleMessages.map((m) => (
            <NeuCard key={m.id} variant="sm" className="space-y-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <NeuBadge tone="teal">
                    {m.channel === 'Call' && <Phone className="h-3 w-3" />}
                    {m.channel}
                  </NeuBadge>
                  <span className="font-bold">{m.leadName}</span>
                </div>
                <span className="text-[11px] text-[var(--text-muted)]">
                  by {m.actor}
                </span>
              </div>
              <p className="text-sm text-[var(--text-primary)]">{m.body}</p>
            </NeuCard>
          ))}
        </div>
      </div>
    </div>
  )
}
