import {
  Calendar,
  Kanban,
  List,
  Phone,
  Plus,
  UserPlus,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  NeuBadge,
  NeuButton,
  NeuCard,
  NeuInput,
} from '@/components/ui/NeuPrimitives'
import { formatINR } from '@/lib/utils'
import {
  CRM_PIPELINE_STAGES,
  type CaptureLeadInput,
  type CrmLead,
  type CrmStage,
  type LeadSource,
} from '@/repositories/crmRepository'
import { useAppStore } from '@/stores/useAppStore'
import { useCrmStore } from '@/stores/useCrmStore'
import { PERSONA_PROFILES } from '@/types/domain'

const INITIAL_LEAD_FORM: CaptureLeadInput = {
  organizationId: 'ORG-APEX-01',
  name: '',
  phone: '',
  email: '',
  customerType: 'Buyer',
  source: 'Web',
  city: 'Bengaluru',
  budgetINR: 2_25_00_000,
  requirementSummary: '',
}

export function CrmPipelineView() {
  const { persona } = useAppStore()
  const activeActor = PERSONA_PROFILES[persona].userName
  const { leads, captureLead, transitionLead } = useCrmStore()

  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban')
  const [captureOpen, setCaptureOpen] = useState(false)
  const [form, setForm] = useState<CaptureLeadInput>(INITIAL_LEAD_FORM)
  const [selectedLead, setSelectedLead] = useState<CrmLead | null>(null)
  const [nextStage, setNextStage] = useState<CrmStage>('Contacted')
  const [stageNotes, setStageNotes] = useState('')
  const [followUpDate, setFollowUpDate] = useState('2026-12-10')
  const [banner, setBanner] = useState<string | null>(null)

  const activeKanbanStages = useMemo(
    () => CRM_PIPELINE_STAGES.filter((s) => s !== 'Closed Lost'),
    [],
  )

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCaptureOpen(false)
        setSelectedLead(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const openLeadModal = (lead: CrmLead) => {
    setSelectedLead(lead)
    const idx = CRM_PIPELINE_STAGES.indexOf(lead.stage)
    setNextStage(
      CRM_PIPELINE_STAGES[Math.min(idx + 1, CRM_PIPELINE_STAGES.length - 1)],
    )
    setStageNotes('')
    setFollowUpDate(lead.nextFollowUpDate)
  }

  const handleCaptureSubmit = (e: FormEvent) => {
    e.preventDefault()
    const res = captureLead(form)
    setCaptureOpen(false)
    setForm(INITIAL_LEAD_FORM)
    setBanner(
      res.merged
        ? `Duplicate inquiry merged into ${res.lead.id} (${res.lead.name}) — timeline updated.`
        : `Captured ${res.lead.id} (${res.lead.name}) and auto-assigned to ${res.lead.assignedAgentName} with 4h SLA.`,
    )
  }

  const handleTransitionSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!selectedLead) return
    transitionLead(
      selectedLead.id,
      nextStage,
      activeActor,
      stageNotes,
      followUpDate,
    )
    setBanner(
      `${selectedLead.id} (${selectedLead.name}) moved to "${nextStage}" by ${activeActor}.`,
    )
    setSelectedLead(null)
  }

  return (
    <div className="space-y-6">
      {banner && (
        <NeuCard
          variant="sm"
          className="flex items-center justify-between gap-3 py-2.5"
        >
          <p className="text-sm font-medium text-[var(--text-primary)]">
            {banner}
          </p>
          <button
            type="button"
            aria-label="Dismiss CRM notification"
            onClick={() => setBanner(null)}
            className="neu-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-xl cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </NeuCard>
      )}

      {/* Top Controls */}
      <NeuCard className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <NeuButton
            type="button"
            active={viewMode === 'kanban'}
            onClick={() => setViewMode('kanban')}
          >
            <Kanban className="h-4 w-4" />
            12-Stage Kanban
          </NeuButton>
          <NeuButton
            type="button"
            active={viewMode === 'table'}
            onClick={() => setViewMode('table')}
          >
            <List className="h-4 w-4" />
            Lead Table
          </NeuButton>
          <NeuBadge tone="teal">{leads.length} Active Leads</NeuBadge>
        </div>

        <NeuButton
          type="button"
          variant="primary"
          onClick={() => setCaptureOpen(true)}
        >
          <UserPlus className="h-4 w-4" />
          Capture Inbound Lead
        </NeuButton>
      </NeuCard>

      {/* Kanban or Table View */}
      {viewMode === 'table' ? (
        <NeuCard className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                <th className="py-3 pr-4">Lead</th>
                <th className="py-3 px-3">Stage</th>
                <th className="py-3 px-3">Budget</th>
                <th className="py-3 px-3">Assigned Agent</th>
                <th className="py-3 px-3">Follow-Up</th>
                <th className="py-3 pl-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td className="py-3 pr-4">
                    <div className="font-semibold">{lead.name}</div>
                    <div className="font-mono-num text-xs text-[var(--text-muted)]">
                      {lead.id} · {lead.source} · {lead.city}
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <NeuBadge tone="teal">{lead.stage}</NeuBadge>
                  </td>
                  <td className="py-3 px-3 font-mono-num font-semibold">
                    {formatINR(lead.budgetINR)}
                  </td>
                  <td className="py-3 px-3">{lead.assignedAgentName}</td>
                  <td className="py-3 px-3 font-mono-num text-xs">
                    {lead.nextFollowUpDate}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <NeuButton
                      type="button"
                      onClick={() => openLeadModal(lead)}
                      className="px-3 text-xs"
                    >
                      Stage & Timeline
                    </NeuButton>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </NeuCard>
      ) : (
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-4 min-w-max">
            {activeKanbanStages.map((stage) => {
              const stageLeads = leads.filter((l) => l.stage === stage)
              return (
                <div
                  key={stage}
                  className="neu-inset w-72 shrink-0 rounded-2xl p-3.5 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold truncate">
                      {stage}
                    </h3>
                    <span className="font-mono-num text-xs font-semibold text-[var(--text-muted)]">
                      {stageLeads.length}
                    </span>
                  </div>

                  {stageLeads.length === 0 ? (
                    <p className="text-xs text-[var(--text-muted)] py-4 text-center">
                      No leads in stage
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {stageLeads.map((lead) => (
                        <NeuCard
                          key={lead.id}
                          variant="sm"
                          className="p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-num text-[11px] font-semibold text-[var(--text-muted)]">
                              {lead.id}
                            </span>
                            <NeuBadge tone="amber" className="px-2 py-0.5 text-[10px]">
                              Score {lead.score}
                            </NeuBadge>
                          </div>
                          <div>
                            <p className="font-display font-bold text-sm">
                              {lead.name}
                            </p>
                            <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                              {lead.requirementSummary}
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono-num font-bold">
                              {formatINR(lead.budgetINR)}
                            </span>
                            <span className="text-[var(--text-muted)]">
                              {lead.assignedAgentName}
                            </span>
                          </div>
                          <NeuButton
                            type="button"
                            onClick={() => openLeadModal(lead)}
                            className="w-full text-xs"
                          >
                            Move Stage / Timeline
                          </NeuButton>
                        </NeuCard>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Capture Lead Modal (AC-005-01 & AC-005-02) */}
      {captureOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Capture Inbound Lead"
          className="neu-modal-scrim fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <NeuCard className="w-full max-w-xl max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-bold">
                  Capture Inbound Lead
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Auto-deduplicates matching phone/email in ORG-APEX-01 and runs territory + workload assignment.
                </p>
              </div>
              <button
                type="button"
                aria-label="Close capture lead modal"
                onClick={() => setCaptureOpen(false)}
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleCaptureSubmit} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-semibold">
                  <span>Full Name *</span>
                  <NeuInput
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Aarav Mehta"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Phone *</span>
                  <NeuInput
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98450 11223"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Email *</span>
                  <NeuInput
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="buyer@example.in"
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Channel Source</span>
                  <select
                    value={form.source}
                    onChange={(e) =>
                      setForm({ ...form, source: e.target.value as LeadSource })
                    }
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    <option value="Web">Web</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Call">Call</option>
                    <option value="Referral">Referral</option>
                    <option value="Campaign">Campaign</option>
                  </select>
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>City</span>
                  <NeuInput
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Budget (INR)</span>
                  <NeuInput
                    type="number"
                    value={form.budgetINR}
                    onChange={(e) =>
                      setForm({ ...form, budgetINR: Number(e.target.value) })
                    }
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold sm:col-span-2">
                  <span>Requirement Summary</span>
                  <NeuInput
                    value={form.requirementSummary}
                    onChange={(e) =>
                      setForm({ ...form, requirementSummary: e.target.value })
                    }
                    placeholder="e.g. 3 BHK in Indiranagar near metro"
                  />
                </label>
              </div>
              <div className="flex justify-end gap-2.5 pt-2">
                <NeuButton type="button" onClick={() => setCaptureOpen(false)}>
                  Cancel
                </NeuButton>
                <NeuButton type="submit" variant="primary">
                  <Plus className="h-4 w-4" />
                  Save & Assign
                </NeuButton>
              </div>
            </form>
          </NeuCard>
        </div>
      )}

      {/* Stage Transition & Timeline Modal (AC-005-03) */}
      {selectedLead && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pipeline and timeline for ${selectedLead.name}`}
          className="neu-modal-scrim fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <NeuCard className="w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="font-mono-num text-xs text-[var(--text-muted)]">
                  {selectedLead.id} · {selectedLead.source}
                </span>
                <h3 className="font-display text-xl font-bold">
                  {selectedLead.name}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] flex flex-wrap items-center gap-3 mt-1">
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> {selectedLead.phone}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> Follow-up:{' '}
                    {selectedLead.nextFollowUpDate}
                  </span>
                </p>
              </div>
              <button
                type="button"
                aria-label="Close lead timeline modal"
                onClick={() => setSelectedLead(null)}
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleTransitionSubmit}
              className="neu-inset rounded-xl p-4 space-y-3"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Advance Pipeline Stage
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1 text-xs font-semibold">
                  <span>Next Stage</span>
                  <select
                    value={nextStage}
                    onChange={(e) => setNextStage(e.target.value as CrmStage)}
                    className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3 py-2 text-sm cursor-pointer"
                  >
                    {CRM_PIPELINE_STAGES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-1 text-xs font-semibold">
                  <span>Next Follow-Up Date</span>
                  <NeuInput
                    type="date"
                    value={followUpDate}
                    onChange={(e) => setFollowUpDate(e.target.value)}
                  />
                </label>
                <label className="space-y-1 text-xs font-semibold sm:col-span-2">
                  <span>Interaction Notes *</span>
                  <NeuInput
                    required
                    value={stageNotes}
                    onChange={(e) => setStageNotes(e.target.value)}
                    placeholder="e.g. Shared shortlisted Indiranagar 3BHK options"
                  />
                </label>
              </div>
              <div className="flex justify-end">
                <NeuButton type="submit" variant="primary">
                  Update Stage
                </NeuButton>
              </div>
            </form>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Interaction Timeline
              </p>
              <div className="space-y-2">
                {selectedLead.timeline
                  .slice()
                  .reverse()
                  .map((entry, idx) => (
                    <div
                      key={`${entry.timestamp}-${idx}`}
                      className="neu-sm rounded-xl p-3 text-xs space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold">
                          {entry.fromStage ?? 'Captured'} → {entry.toStage}
                        </span>
                        <span className="font-mono-num text-[var(--text-muted)]">
                          {new Date(entry.timestamp).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <p className="text-[var(--text-secondary)]">
                        {entry.notes}
                      </p>
                      <p className="text-[var(--text-muted)]">
                        Actor: <strong>{entry.actor}</strong> · Next Follow-Up:{' '}
                        <span className="font-mono-num">
                          {entry.nextFollowUpDate}
                        </span>
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </NeuCard>
        </div>
      )}
    </div>
  )
}
