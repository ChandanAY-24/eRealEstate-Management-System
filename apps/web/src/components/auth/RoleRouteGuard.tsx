import { ArrowLeft, ShieldAlert } from 'lucide-react'
import type { ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import { useAppStore } from '@/stores/useAppStore'
import { PERSONA_PROFILES, type DemoPersonaId } from '@/types/domain'

interface RoleRouteGuardProps {
  allowedPersonas: DemoPersonaId[]
  children: ReactNode
}

export function RoleRouteGuard({
  allowedPersonas,
  children,
}: RoleRouteGuardProps) {
  const { persona, setActiveNav } = useAppStore()
  const navigate = useNavigate()
  const location = useLocation()

  if (allowedPersonas.includes(persona)) {
    return <>{children}</>
  }

  const profile = PERSONA_PROFILES[persona]

  return (
    <NeuCard className="mx-auto max-w-xl my-8 space-y-5 text-center p-6 sm:p-8">
      <div className="mx-auto neu-inset inline-flex h-14 w-14 items-center justify-center rounded-2xl text-[var(--status-danger)]">
        <ShieldAlert className="h-7 w-7" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-center gap-2">
          <NeuBadge tone="danger">403 · RBAC Route Guard</NeuBadge>
          <NeuBadge tone="neutral">{profile.tier} Tier</NeuBadge>
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold">
          Access Restricted for {profile.label}
        </h2>
        <p className="text-sm text-[var(--text-secondary)]">
          Route{' '}
          <code className="font-mono-num text-xs px-1.5 py-0.5 rounded neu-inset">
            {location.pathname}
          </code>{' '}
          is scoped to higher-privilege or different role portals.
        </p>
      </div>

      <div className="pt-2">
        <NeuButton
          type="button"
          variant="primary"
          onClick={() => {
            setActiveNav(profile.defaultNav)
            navigate(profile.homeRoute, { replace: true })
          }}
        >
          <ArrowLeft className="h-4 w-4" />
          Return to {profile.label} Workspace
        </NeuButton>
      </div>
    </NeuCard>
  )
}
