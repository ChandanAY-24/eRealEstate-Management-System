import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MOCK_AGENT_POOL, MOCK_LEADS } from '@/data/mockLeads'
import {
  captureOrMergeLead,
  moveLeadStage,
  type CaptureLeadInput,
  type CrmLead,
  type CrmStage,
} from '@/repositories/crmRepository'

interface CrmStoreState {
  leads: CrmLead[]
  captureLead: (
    input: CaptureLeadInput,
  ) => { merged: boolean; lead: CrmLead }
  transitionLead: (
    id: string,
    toStage: CrmStage,
    actor: string,
    notes: string,
    nextFollowUpDate: string,
  ) => void
  resetLeads: () => void
}

export const useCrmStore = create<CrmStoreState>()(
  persist(
    (set, get) => ({
      leads: MOCK_LEADS,

      captureLead: (input) => {
        const result = captureOrMergeLead(input, get().leads, MOCK_AGENT_POOL)
        set({ leads: result.leads })
        return { merged: result.merged, lead: result.lead }
      },

      transitionLead: (id, toStage, actor, notes, nextFollowUpDate) =>
        set((state) => ({
          leads: state.leads.map((lead) =>
            lead.id === id
              ? moveLeadStage(lead, toStage, actor, notes, nextFollowUpDate)
              : lead,
          ),
        })),

      resetLeads: () => set({ leads: MOCK_LEADS }),
    }),
    {
      name: 'erealestate-ms-crm-v1',
    },
  ),
)
