import { Calendar, CheckCircle2, MapPin, Star } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { MOCK_AGENT_POOL } from '@/data/mockLeads'
import {
  checkInVisit,
  completeVisitWithFeedback,
  schedulePropertyVisit,
  type PropertyVisit,
} from '@/repositories/visitRepository'
import { useCrmStore } from '@/stores/useCrmStore'
import { usePropertyStore } from '@/stores/usePropertyStore'

const INITIAL_VISITS: PropertyVisit[] = [
  {
    id: 'VST-101',
    organizationId: 'ORG-APEX-01',
    propertyId: 'PROP-BLR-101',
    propertyTitle: 'Skyline Residences · 3 BHK Sky Deck',
    leadId: 'LEAD-101',
    leadName: 'Aarav Mehta',
    agentId: 'AGT-01',
    agentName: 'Priya Nair',
    date: '2026-12-09',
    slot: '11:00 AM',
    status: 'Scheduled',
    gpsConsent: false,
  },
  {
    id: 'VST-102',
    organizationId: 'ORG-APEX-01',
    propertyId: 'PROP-PNQ-103',
    propertyTitle: 'Koregaon Park Courtyard Villa',
    leadId: 'LEAD-102',
    leadName: 'Neha Deshmukh',
    agentId: 'AGT-02',
    agentName: 'Rohan Kulkarni',
    date: '2026-12-09',
    slot: '04:00 PM',
    status: 'Checked In',
    gpsConsent: true,
    checkedInAt: '2026-12-09T10:32:00Z',
  },
]

export function VisitManagementView() {
  const { leads } = useCrmStore()
  const { properties } = usePropertyStore()
  const activeProperties = properties.filter((p) => p.status === 'Active')

  const [visits, setVisits] = useState<PropertyVisit[]>(INITIAL_VISITS)
  const [leadId, setLeadId] = useState(leads[0]?.id ?? '')
  const [propertyId, setPropertyId] = useState(activeProperties[0]?.id ?? '')
  const [agentId, setAgentId] = useState(MOCK_AGENT_POOL[0]?.id ?? 'AGT-01')
  const [date, setDate] = useState('2026-12-09')
  const [slot, setSlot] = useState('11:00 AM')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [notesByVisit, setNotesByVisit] = useState<Record<string, string>>({})

  const handleBook = (e: FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)
    const lead = leads.find((l) => l.id === leadId)
    const prop = activeProperties.find((p) => p.id === propertyId)
    const agent = MOCK_AGENT_POOL.find((a) => a.id === agentId)
    if (!lead || !prop || !agent) return

    const res = schedulePropertyVisit(
      {
        organizationId: 'ORG-APEX-01',
        propertyId: prop.id,
        propertyTitle: prop.title,
        leadId: lead.id,
        leadName: lead.name,
        agentId: agent.id,
        agentName: agent.name,
        date,
        slot,
      },
      visits,
    )
    if (!res.ok) {
      setErrorMsg(res.error)
      return
    }
    setVisits((prev) => [res.visit, ...prev])
  }

  const handleCheckIn = (visitId: string) => {
    setVisits((prev) =>
      prev.map((v) => {
        if (v.id !== visitId) return v
        const res = checkInVisit(v, true)
        return res.ok ? res.visit : v
      }),
    )
  }

  const handleComplete = (visitId: string, rating: number) => {
    const notes = notesByVisit[visitId] ?? 'Buyer interested in unit layout.'
    setVisits((prev) =>
      prev.map((v) =>
        v.id === visitId ? completeVisitWithFeedback(v, rating, notes) : v,
      ),
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <NeuBadge tone="teal">FEAT-008 · Site Visits</NeuBadge>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          Appointment &amp; Site Visit Management
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Schedule conflict-free site visits, perform consent-based GPS check-ins,
          and capture buyer ratings.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <NeuCard className="lg:col-span-4 space-y-4">
          <h3 className="font-display text-base font-bold flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[var(--accent-primary)]" />
            Book Site Visit
          </h3>

          <form onSubmit={handleBook} className="space-y-3 text-xs">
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

            <select
              aria-label="Select Property"
              value={propertyId}
              onChange={(e) => setPropertyId(e.target.value)}
              className="neu-inset neu-focus w-full min-h-[42px] rounded-xl px-3 bg-transparent"
            >
              {activeProperties.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>

            <select
              aria-label="Select Agent"
              value={agentId}
              onChange={(e) => setAgentId(e.target.value)}
              className="neu-inset neu-focus w-full min-h-[42px] rounded-xl px-3 bg-transparent"
            >
              {MOCK_AGENT_POOL.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.name} ({a.city})
                </option>
              ))}
            </select>

            <div className="grid grid-cols-2 gap-2">
              <NeuInput
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
              <select
                aria-label="Select Time Slot"
                value={slot}
                onChange={(e) => setSlot(e.target.value)}
                className="neu-inset neu-focus w-full min-h-[42px] rounded-xl px-3 bg-transparent"
              >
                {['10:00 AM', '11:00 AM', '02:30 PM', '04:00 PM', '05:30 PM'].map(
                  (s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ),
                )}
              </select>
            </div>

            {errorMsg && (
              <div className="neu-inset rounded-xl p-2.5 text-[var(--status-danger)] font-medium">
                {errorMsg}
              </div>
            )}

            <NeuButton type="submit" variant="primary" className="w-full">
              Schedule Visit
            </NeuButton>
          </form>
        </NeuCard>

        <div className="lg:col-span-8 space-y-3.5">
          {visits.map((visit) => (
            <NeuCard key={visit.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-xs font-bold text-[var(--accent-primary)]">
                      {visit.id}
                    </span>
                    <NeuBadge
                      tone={
                        visit.status === 'Completed'
                          ? 'success'
                          : visit.status === 'Checked In'
                            ? 'teal'
                            : 'amber'
                      }
                    >
                      {visit.status}
                    </NeuBadge>
                  </div>
                  <h4 className="font-display text-sm sm:text-base font-bold mt-1">
                    {visit.propertyTitle}
                  </h4>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Buyer: <strong>{visit.leadName}</strong> · Agent:{' '}
                    {visit.agentName} · {visit.date} at {visit.slot}
                  </p>
                </div>

                {visit.status === 'Scheduled' && (
                  <NeuButton
                    type="button"
                    variant="primary"
                    onClick={() => handleCheckIn(visit.id)}
                    className="text-xs"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    Consent GPS Check-In
                  </NeuButton>
                )}
              </div>

              {visit.status === 'Checked In' && (
                <div className="neu-inset rounded-xl p-3 flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
                  <NeuInput
                    placeholder="Capture buyer visit feedback..."
                    value={notesByVisit[visit.id] ?? ''}
                    onChange={(e) =>
                      setNotesByVisit((prev) => ({
                        ...prev,
                        [visit.id]: e.target.value,
                      }))
                    }
                  />
                  <NeuButton
                    type="button"
                    variant="primary"
                    onClick={() => handleComplete(visit.id, 5)}
                    className="shrink-0 text-xs"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Complete (5★)
                  </NeuButton>
                </div>
              )}

              {visit.status === 'Completed' && (
                <div className="neu-inset rounded-xl p-3 flex items-center justify-between text-xs">
                  <span className="text-[var(--text-secondary)]">
                    {visit.feedbackNotes}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-[var(--accent-amber)] shrink-0">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {visit.buyerRating}/5
                  </span>
                </div>
              )}
            </NeuCard>
          ))}
        </div>
      </div>
    </div>
  )
}
