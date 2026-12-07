import { KeyRound, Lock, ShieldAlert, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import {
  authorizeResourceAccess,
  requireMfaForSensitiveAction,
  type AuthSessionContext,
} from '@/repositories/rbacRepository'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import { PERSONA_PROFILES } from '@/types/domain'

const RBAC_MATRIX = [
  {
    tier: 'Platform',
    roles: 'Super Admin, Compliance Admin',
    scope: 'Global Multi-Tenant + Audit',
    mfaRequired: true,
    permissions: 'Manage tenants, compliance, RLS policies, system health',
  },
  {
    tier: 'Organization',
    roles: 'Org Owner, Org Admin, Branch Manager',
    scope: 'organization_id + all org branches',
    mfaRequired: true,
    permissions: 'Create branches, approve RERA listings, view all org leads',
  },
  {
    tier: 'Operational',
    roles: 'Senior Agent, Listing Manager, Field Exec',
    scope: 'organization_id + branch_id + assigned_agent_id',
    mfaRequired: false,
    permissions: 'Manage assigned leads, create Draft/Pending listings, schedule visits',
  },
  {
    tier: 'External',
    roles: 'Buyer, Tenant, Property Owner/Seller',
    scope: 'Public Active listings + own records',
    mfaRequired: false,
    permissions: 'Browse Active marketplace, compare, shortlist, view own KYC/listings',
  },
]

export function IamRbacView() {
  const { persona } = useAppStore()
  const { session, mfaVerified, setMfaVerified, setAuthModalOpen } =
    useAuthOrgStore()
  const profile = PERSONA_PROFILES[persona]

  const effectiveSession: AuthSessionContext = session ?? {
    userId: `demo-${profile.id}`,
    email: `${profile.id}@apexrealty.in`,
    fullName: profile.userName,
    organizationId: profile.id === 'super_admin' ? 'PLATFORM' : 'ORG-APEX-01',
    branchId: 'BR-BLR-01',
    roleTitle: profile.roleTitle,
    tier: profile.tier,
    mfaVerified,
  }

  const [targetOrg, setTargetOrg] = useState<'ORG-APEX-01' | 'ORG-OTHER-02'>(
    'ORG-OTHER-02',
  )
  const bolaDecision = authorizeResourceAccess(effectiveSession, {
    organizationId: targetOrg,
    branchId: 'BR-MUM-99',
    action: 'write',
  })
  const mfaDecision = requireMfaForSensitiveAction(effectiveSession)

  return (
    <div className="space-y-6">
      {/* Auth & MFA Status Card */}
      <NeuCard className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <NeuBadge tone={session ? 'success' : 'amber'}>
              {session ? 'Supabase Auth Active' : 'Demo Persona Session'}
            </NeuBadge>
            <NeuBadge tone={mfaDecision.allowed ? 'success' : 'danger'}>
              {mfaDecision.allowed ? 'MFA Satisfied' : 'MFA Required'}
            </NeuBadge>
          </div>
          <h3 className="font-display text-lg font-bold">
            {effectiveSession.fullName} — {effectiveSession.roleTitle}
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Scoped to{' '}
            <span className="font-mono-num font-semibold">
              {effectiveSession.organizationId}
            </span>{' '}
            / Branch{' '}
            <span className="font-mono-num font-semibold">
              {effectiveSession.branchId ?? 'Global'}
            </span>{' '}
            ({effectiveSession.tier} Tier). {mfaDecision.message}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <NeuButton
            type="button"
            active={mfaVerified}
            onClick={() => setMfaVerified(!mfaVerified)}
          >
            <Lock className="h-4 w-4" />
            {mfaVerified ? 'MFA Verified' : 'Verify MFA Challenge'}
          </NeuButton>
          <NeuButton
            type="button"
            variant="primary"
            onClick={() => setAuthModalOpen(true)}
          >
            <KeyRound className="h-4 w-4" />
            {session ? 'Manage Account' : 'Open Login / Register'}
          </NeuButton>
        </div>
      </NeuCard>

      {/* Live BOLA / Cross-Tenant Isolation Simulator (AC-001-02) */}
      <NeuCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold">
              BOLA & Tenant Isolation Verifier (AC-001-02)
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Test object-level authorization when the active session requests a record in another organization.
            </p>
          </div>
          <div className="flex gap-2">
            <NeuButton
              type="button"
              active={targetOrg === 'ORG-APEX-01'}
              onClick={() => setTargetOrg('ORG-APEX-01')}
              className="text-xs"
            >
              Request ORG-APEX-01
            </NeuButton>
            <NeuButton
              type="button"
              active={targetOrg === 'ORG-OTHER-02'}
              onClick={() => setTargetOrg('ORG-OTHER-02')}
              className="text-xs"
            >
              Request ORG-OTHER-02
            </NeuButton>
          </div>
        </div>

        <div className="neu-inset rounded-xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {bolaDecision.allowed ? (
              <ShieldCheck className="h-5 w-5 text-[var(--status-success)] shrink-0" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-[var(--status-danger)] shrink-0" />
            )}
            <div className="text-sm">
              <p className="font-semibold">{bolaDecision.reason}</p>
              <p className="text-xs text-[var(--text-muted)]">
                PostgreSQL RLS (`public.current_org_id()`) enforces this same boundary at the database engine layer.
              </p>
            </div>
          </div>
          <NeuBadge tone={bolaDecision.allowed ? 'success' : 'danger'}>
            HTTP {bolaDecision.statusCode}
          </NeuBadge>
        </div>
      </NeuCard>

      {/* 4-Tier RBAC + ABAC Matrix */}
      <NeuCard className="overflow-x-auto space-y-3">
        <h3 className="font-display text-lg font-bold">
          4-Tier RBAC + ABAC Permission Matrix
        </h3>
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
              <th className="py-3 pr-4">Tier</th>
              <th className="py-3 px-3">Roles</th>
              <th className="py-3 px-3">ABAC Scope</th>
              <th className="py-3 px-3">MFA</th>
              <th className="py-3 pl-3">Capabilities</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {RBAC_MATRIX.map((row) => (
              <tr key={row.tier}>
                <td className="py-3 pr-4 font-bold">{row.tier}</td>
                <td className="py-3 px-3 text-xs">{row.roles}</td>
                <td className="py-3 px-3 font-mono-num text-xs text-[var(--accent-primary)]">
                  {row.scope}
                </td>
                <td className="py-3 px-3">
                  <NeuBadge tone={row.mfaRequired ? 'amber' : 'neutral'}>
                    {row.mfaRequired ? 'Required' : 'Optional'}
                  </NeuBadge>
                </td>
                <td className="py-3 pl-3 text-xs text-[var(--text-secondary)]">
                  {row.permissions}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </NeuCard>
    </div>
  )
}
