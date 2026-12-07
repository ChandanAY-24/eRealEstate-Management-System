import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import {
  createBranchRecord,
  updateOrganizationConfig,
  type AuthSessionContext,
  type BranchRecord,
  type OrganizationConfig,
} from '@/repositories/rbacRepository'

const DEFAULT_ORG: OrganizationConfig = {
  id: 'ORG-APEX-01',
  name: 'Apex Realty India',
  reraRegistrationNo: 'PRM/KA/RERA/1251/446/AG/190101',
  operatingHours: '09:30 AM – 07:30 PM IST',
  subscriptionTier: 'enterprise',
}

const DEFAULT_BRANCHES: BranchRecord[] = [
  { id: 'BR-BLR-01', organizationId: 'ORG-APEX-01', name: 'Bengaluru · Indiranagar Branch', city: 'Bengaluru' },
  { id: 'BR-BOM-01', organizationId: 'ORG-APEX-01', name: 'Mumbai · Bandra West Branch', city: 'Mumbai' },
  { id: 'BR-PNQ-01', organizationId: 'ORG-APEX-01', name: 'Pune · Koregaon Park Branch', city: 'Pune' },
  { id: 'BR-GGN-01', organizationId: 'ORG-APEX-01', name: 'Gurugram · DLF Phase 5 Branch', city: 'Gurugram' },
  { id: 'BR-HYD-01', organizationId: 'ORG-APEX-01', name: 'Hyderabad · HITEC City Branch', city: 'Hyderabad' },
]

interface AuthOrgState {
  session: AuthSessionContext | null
  guestMode: boolean
  mfaVerified: boolean
  organization: OrganizationConfig
  branches: BranchRecord[]
  authModalOpen: boolean
  setGuestMode: (guest: boolean) => void
  setAuthModalOpen: (open: boolean) => void
  setMfaVerified: (verified: boolean) => void
  syncSessionFromSupabase: () => Promise<void>
  signOutSupabase: () => Promise<void>
  addBranch: (input: { name: string; city: string }) => { ok: true; branch: BranchRecord } | { ok: false; error: string }
  updateOrg: (patch: Partial<Pick<OrganizationConfig, 'name' | 'reraRegistrationNo' | 'operatingHours'>>) => { ok: true } | { ok: false; error: string }
}

export const useAuthOrgStore = create<AuthOrgState>()(
  persist(
    (set, get) => ({
      session: null,
      guestMode: false,
      mfaVerified: false,
      organization: DEFAULT_ORG,
      branches: DEFAULT_BRANCHES,
      authModalOpen: false,

      setGuestMode: (guestMode) => set({ guestMode }),
      setAuthModalOpen: (authModalOpen) => set({ authModalOpen }),

      setMfaVerified: (mfaVerified) =>
        set((state) => ({
          mfaVerified,
          session: state.session ? { ...state.session, mfaVerified } : null,
        })),

      syncSessionFromSupabase: async () => {
        if (!isSupabaseConfigured || !supabase) return
        const { data } = await supabase.auth.getSession()
        const user = data.session?.user
        if (!user) {
          set({ session: null })
          return
        }
        set({
          session: {
            userId: user.id,
            email: user.email ?? '',
            fullName:
              (user.user_metadata?.full_name as string | undefined) ??
              user.email?.split('@')[0] ??
              'Authenticated User',
            organizationId:
              (user.user_metadata?.organization_id as string | undefined) ??
              'ORG-APEX-01',
            branchId:
              (user.user_metadata?.branch_id as string | undefined) ??
              'BR-BLR-01',
            roleTitle:
              (user.user_metadata?.role_title as string | undefined) ??
              'Real Estate Agent',
            tier:
              (user.user_metadata?.tier as AuthSessionContext['tier'] | undefined) ??
              'Operational',
            mfaVerified: get().mfaVerified,
          },
        })
      },

      signOutSupabase: async () => {
        if (isSupabaseConfigured && supabase) {
          await supabase.auth.signOut()
        }
        set({ session: null, guestMode: false, mfaVerified: false })
      },

      addBranch: (input) => {
        const res = createBranchRecord(
          {
            organizationId: get().organization.id,
            name: input.name,
            city: input.city,
          },
          get().branches,
        )
        if (!res.ok) return res
        set((state) => ({ branches: [...state.branches, res.branch] }))
        return res
      },

      updateOrg: (patch) => {
        const res = updateOrganizationConfig(get().organization, patch)
        if (!res.ok) return res
        set({ organization: res.organization })
        return { ok: true }
      },
    }),
    {
      name: 'erealestate-ms-auth-org-v1',
      partialize: (state) => ({
        guestMode: state.guestMode,
        mfaVerified: state.mfaVerified,
        organization: state.organization,
        branches: state.branches,
      }),
    },
  ),
)
