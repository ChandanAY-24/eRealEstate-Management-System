import { ShieldCheck } from 'lucide-react'
import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { AiMatchingView } from '@/components/ai-matching/AiMatchingView'
import { VisitManagementView } from '@/components/appointments/VisitManagementView'
import { LandingAuthPage } from '@/components/auth/LandingAuthPage'
import { RoleRouteGuard } from '@/components/auth/RoleRouteGuard'
import { CommsCenterView } from '@/components/communications/CommsCenterView'
import { AgentPosView } from '@/components/crm/AgentPosView'
import { CrmPipelineView } from '@/components/crm/CrmPipelineView'
import { DealsPipelineView } from '@/components/deals/DealsPipelineView'
import { DocumentVaultView } from '@/components/documents/DocumentVaultView'
import { FinanceLedgerView } from '@/components/finance/FinanceLedgerView'
import { IamRbacView } from '@/components/iam/IamRbacView'
import { InventoryView } from '@/components/inventory/InventoryView'
import {
  PublicPagesView,
  type PublicPageKind,
} from '@/components/landing/PublicPagesView'
import { MarketplaceView } from '@/components/marketplace/MarketplaceView'
import { OrgBranchView } from '@/components/org/OrgBranchView'
import { OwnerPortalView } from '@/components/owners/OwnerPortalView'
import { AppShell } from '@/components/shell/AppShell'
import { NeuBadge, NeuCard } from '@/components/ui/NeuPrimitives'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import { usePropertyStore } from '@/stores/usePropertyStore'
import { NAV_ITEMS, PERSONA_PROFILES } from '@/types/domain'

export function App() {
  const { theme, persona, activeNav } = useAppStore()
  const { dataSource, syncFromSupabase } = usePropertyStore()
  const { session, guestMode, syncSessionFromSupabase } = useAuthOrgStore()
  const location = useLocation()

  const profile = PERSONA_PROFILES[persona]
  const navMeta = NAV_ITEMS.find((item) => item.id === activeNav)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    void syncFromSupabase()
    void syncSessionFromSupabase()
  }, [syncFromSupabase, syncSessionFromSupabase])

  if (!session && !guestMode) {
    const publicPages: Record<string, PublicPageKind> = {
      '/about': 'about',
      '/contact': 'contact',
      '/terms': 'terms',
      '/privacy': 'privacy',
      '/rera-disclaimer': 'rera-disclaimer',
    }
    const matchedPublic = publicPages[location.pathname]
    if (matchedPublic) {
      return <PublicPagesView page={matchedPublic} />
    }
    if (location.pathname !== '/') {
      return <Navigate to="/" replace />
    }
    return <LandingAuthPage />
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Persona & Route Scope Banner */}
        <NeuCard className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <NeuBadge tone="teal">
                <ShieldCheck className="h-3.5 w-3.5" />
                {profile.tier} Tier
              </NeuBadge>
              <NeuBadge tone="amber">{navMeta?.specId ?? 'FEAT-004'}</NeuBadge>
              <NeuBadge tone={dataSource === 'supabase' ? 'success' : 'neutral'}>
                {dataSource === 'supabase' ? 'Supabase Live' : 'Stage A Mock'}
              </NeuBadge>
              <span className="font-mono-num text-xs text-[var(--text-muted)]">
                {location.pathname}
              </span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold">
              {profile.label} — {profile.userName}
            </h2>
            <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
              Active RBAC+ABAC scope:{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                {profile.roleTitle}
              </strong>{' '}
              at{' '}
              <strong className="font-semibold text-[var(--text-primary)]">
                {profile.organizationName}
              </strong>{' '}
              ({profile.branchName}).
            </p>
          </div>
        </NeuCard>

        <Routes>
          {/* Public / Buyer Portal Routes */}
          <Route path="/marketplace" element={<MarketplaceView />} />
          <Route path="/marketplace/matches" element={<AiMatchingView />} />

          {/* Real Estate Agent CRM & POS Routes */}
          <Route
            path="/agent/crm"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <CrmPipelineView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/pos"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <AgentPosView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/visits"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <VisitManagementView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/deals"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <DealsPipelineView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/inbox"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <CommsCenterView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/docs"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <DocumentVaultView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/finance"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <FinanceLedgerView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/inventory"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <InventoryView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/agent/matches"
            element={
              <RoleRouteGuard allowedPersonas={['agent', 'branch_admin', 'super_admin']}>
                <AiMatchingView />
              </RoleRouteGuard>
            }
          />

          {/* Property Owner Portal Routes */}
          <Route
            path="/owner/listings"
            element={
              <RoleRouteGuard allowedPersonas={['owner', 'super_admin']}>
                <OwnerPortalView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/owner/docs"
            element={
              <RoleRouteGuard allowedPersonas={['owner', 'super_admin']}>
                <DocumentVaultView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/owner/matches"
            element={
              <RoleRouteGuard allowedPersonas={['owner', 'super_admin']}>
                <AiMatchingView />
              </RoleRouteGuard>
            }
          />

          {/* Organization / Branch Admin Console Routes */}
          <Route
            path="/admin/branches"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <OrgBranchView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/crm"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <CrmPipelineView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/visits"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <VisitManagementView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/deals"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <DealsPipelineView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/inbox"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <CommsCenterView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/docs"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <DocumentVaultView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/finance"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <FinanceLedgerView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/inventory"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <InventoryView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/iam"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <IamRbacView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/admin/matches"
            element={
              <RoleRouteGuard allowedPersonas={['branch_admin', 'super_admin']}>
                <AiMatchingView />
              </RoleRouteGuard>
            }
          />

          {/* Platform Super Admin Control Plane Routes */}
          <Route
            path="/platform/iam"
            element={
              <RoleRouteGuard allowedPersonas={['super_admin']}>
                <IamRbacView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/platform/orgs"
            element={
              <RoleRouteGuard allowedPersonas={['super_admin']}>
                <OrgBranchView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/platform/inventory"
            element={
              <RoleRouteGuard allowedPersonas={['super_admin']}>
                <InventoryView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/platform/crm"
            element={
              <RoleRouteGuard allowedPersonas={['super_admin']}>
                <CrmPipelineView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/platform/matches"
            element={
              <RoleRouteGuard allowedPersonas={['super_admin']}>
                <AiMatchingView />
              </RoleRouteGuard>
            }
          />
          <Route
            path="/platform/owners"
            element={
              <RoleRouteGuard allowedPersonas={['super_admin']}>
                <OwnerPortalView />
              </RoleRouteGuard>
            }
          />

          {/* Default Redirect to Active Role Home Route */}
          <Route path="*" element={<Navigate to={profile.homeRoute} replace />} />
        </Routes>
      </div>
    </AppShell>
  )
}

export default App
