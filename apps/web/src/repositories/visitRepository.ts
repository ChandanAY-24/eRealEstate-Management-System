export type VisitStatus = 'Scheduled' | 'Checked In' | 'Completed' | 'Cancelled'

export interface PropertyVisit {
  id: string
  organizationId: string
  propertyId: string
  propertyTitle: string
  leadId: string
  leadName: string
  agentId: string
  agentName: string
  date: string
  slot: string
  status: VisitStatus
  gpsConsent: boolean
  checkedInAt?: string
  buyerRating?: number
  feedbackNotes?: string
}

export interface BookVisitInput {
  organizationId: string
  propertyId: string
  propertyTitle: string
  leadId: string
  leadName: string
  agentId: string
  agentName: string
  date: string
  slot: string
}

export function schedulePropertyVisit(
  input: BookVisitInput,
  existing: PropertyVisit[],
): { ok: true; visit: PropertyVisit } | { ok: false; error: string } {
  const conflict = existing.find(
    (v) =>
      v.agentId === input.agentId &&
      v.date === input.date &&
      v.slot === input.slot &&
      v.status === 'Scheduled',
  )
  if (conflict) {
    return {
      ok: false,
      error: `Slot conflict: ${input.agentName} already has a scheduled visit at ${input.slot} on ${input.date}.`,
    }
  }

  return {
    ok: true,
    visit: {
      id: `VST-${Date.now().toString().slice(-6)}`,
      ...input,
      status: 'Scheduled',
      gpsConsent: false,
    },
  }
}

export function checkInVisit(
  visit: PropertyVisit,
  gpsConsent: boolean,
): { ok: true; visit: PropertyVisit } | { ok: false; error: string } {
  if (!gpsConsent) {
    return {
      ok: false,
      error: 'Explicit GPS/location consent is required to check in.',
    }
  }
  return {
    ok: true,
    visit: {
      ...visit,
      status: 'Checked In',
      gpsConsent: true,
      checkedInAt: new Date().toISOString(),
    },
  }
}

export function completeVisitWithFeedback(
  visit: PropertyVisit,
  buyerRating: number,
  feedbackNotes: string,
): PropertyVisit {
  return {
    ...visit,
    status: 'Completed',
    buyerRating: Math.min(5, Math.max(1, buyerRating)),
    feedbackNotes: feedbackNotes.trim(),
  }
}
