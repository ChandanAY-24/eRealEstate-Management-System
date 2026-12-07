export const CRM_PIPELINE_STAGES = [
  'New Lead',
  'Contacted',
  'Qualified',
  'Requirement Analysis',
  'Property Matching',
  'Property Shared',
  'Visit Scheduled',
  'Visit Completed',
  'Negotiation',
  'Booking',
  'Documentation',
  'Closed Won',
  'Closed Lost',
] as const

export type CrmStage = (typeof CRM_PIPELINE_STAGES)[number]

export type LeadSource = 'Web' | 'WhatsApp' | 'Call' | 'Referral' | 'Campaign'

export interface LeadTimelineEntry {
  fromStage: CrmStage | null
  toStage: CrmStage
  actor: string
  timestamp: string
  notes: string
  nextFollowUpDate: string
}

export interface CrmLead {
  id: string
  organizationId: string
  name: string
  phone: string
  email: string
  customerType: 'Buyer' | 'Seller' | 'Tenant' | 'Investor'
  source: LeadSource
  city: string
  budgetINR: number
  requirementSummary: string
  stage: CrmStage
  assignedAgentId: string
  assignedAgentName: string
  slaDueAt: string
  nextFollowUpDate: string
  score: number
  timeline: LeadTimelineEntry[]
}

export interface AgentPoolMember {
  id: string
  name: string
  city: string
  activeLeads: number
  available: boolean
}

export interface CaptureLeadInput {
  organizationId: string
  name: string
  phone: string
  email: string
  customerType: 'Buyer' | 'Seller' | 'Tenant' | 'Investor'
  source: LeadSource
  city: string
  budgetINR: number
  requirementSummary: string
}

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '').slice(-10)
}

export function selectAgentForLead(
  city: string,
  pool: AgentPoolMember[],
): AgentPoolMember {
  const available = pool.filter((a) => a.available)
  const candidates = available.length > 0 ? available : pool
  const cityMatches = candidates.filter(
    (a) => a.city.toLowerCase() === city.trim().toLowerCase(),
  )
  const targetPool = cityMatches.length > 0 ? cityMatches : candidates
  return targetPool
    .slice()
    .sort((a, b) => a.activeLeads - b.activeLeads)[0]
}

export function captureOrMergeLead(
  input: CaptureLeadInput,
  existing: CrmLead[],
  agentPool: AgentPoolMember[],
): { merged: boolean; lead: CrmLead; leads: CrmLead[] } {
  const incomingPhone = normalizePhone(input.phone)
  const incomingEmail = input.email.trim().toLowerCase()
  const now = new Date()
  const nowIso = now.toISOString()
  const nextDay = new Date(now.getTime() + 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10)

  const duplicate = existing.find(
    (lead) =>
      lead.organizationId === input.organizationId &&
      ((incomingPhone && normalizePhone(lead.phone) === incomingPhone) ||
        (incomingEmail && lead.email.trim().toLowerCase() === incomingEmail)),
  )

  if (duplicate) {
    const mergedLead: CrmLead = {
      ...duplicate,
      requirementSummary: input.requirementSummary.trim()
        ? `${duplicate.requirementSummary} · ${input.requirementSummary.trim()}`
        : duplicate.requirementSummary,
      timeline: [
        ...duplicate.timeline,
        {
          fromStage: duplicate.stage,
          toStage: duplicate.stage,
          actor: 'Auto-Deduplication',
          timestamp: nowIso,
          notes: `Merged duplicate ${input.source} inquiry: ${input.requirementSummary}`,
          nextFollowUpDate: duplicate.nextFollowUpDate,
        },
      ],
    }

    return {
      merged: true,
      lead: mergedLead,
      leads: existing.map((l) => (l.id === duplicate.id ? mergedLead : l)),
    }
  }

  const assigned = selectAgentForLead(input.city, agentPool)
  const slaDueAt = new Date(now.getTime() + 4 * 60 * 60 * 1000).toISOString()
  const id = `LEAD-${101 + existing.length}`

  const newLead: CrmLead = {
    id,
    organizationId: input.organizationId,
    name: input.name.trim(),
    phone: input.phone.trim(),
    email: input.email.trim(),
    customerType: input.customerType,
    source: input.source,
    city: input.city.trim(),
    budgetINR: input.budgetINR,
    requirementSummary: input.requirementSummary.trim(),
    stage: 'New Lead',
    assignedAgentId: assigned.id,
    assignedAgentName: assigned.name,
    slaDueAt,
    nextFollowUpDate: nextDay,
    score: input.budgetINR >= 2_00_00_000 ? 88 : 74,
    timeline: [
      {
        fromStage: null,
        toStage: 'New Lead',
        actor: `Auto-Assigned (${assigned.name})`,
        timestamp: nowIso,
        notes: `Captured via ${input.source}; 4h response SLA started.`,
        nextFollowUpDate: nextDay,
      },
    ],
  }

  return {
    merged: false,
    lead: newLead,
    leads: [newLead, ...existing],
  }
}

export function moveLeadStage(
  lead: CrmLead,
  toStage: CrmStage,
  actor: string,
  notes: string,
  nextFollowUpDate: string,
): CrmLead {
  const nowIso = new Date().toISOString()
  return {
    ...lead,
    stage: toStage,
    nextFollowUpDate: nextFollowUpDate || lead.nextFollowUpDate,
    timeline: [
      ...lead.timeline,
      {
        fromStage: lead.stage,
        toStage,
        actor,
        timestamp: nowIso,
        notes: notes.trim() || `Moved to ${toStage}`,
        nextFollowUpDate: nextFollowUpDate || lead.nextFollowUpDate,
      },
    ],
  }
}
