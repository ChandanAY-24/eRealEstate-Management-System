import { Bell, Moon, RotateCcw, ShieldCheck, Sun, User, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import { PERSONA_PROFILES } from '@/types/domain'

interface SettingsModalProps {
  open: boolean
  onClose: () => void
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
}

export function SettingsModal({ open, onClose }: SettingsModalProps) {
  const { persona, theme, toggleTheme, resetDemoData } = useAppStore()
  const { session } = useAuthOrgStore()
  const profile = PERSONA_PROFILES[persona]

  const [emailAlerts, setEmailAlerts] = useState(true)
  const [whatsappAlerts, setWhatsappAlerts] = useState(true)
  const [slaReminders, setSlaReminders] = useState(true)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const displayName = session ? session.fullName : profile.userName
  const displayRole = session ? session.roleTitle : profile.roleTitle
  const displayTier = session ? session.tier : profile.tier

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 neu-modal-scrim"
      onClick={onClose}
    >
      <NeuCard
        className="w-full max-w-md space-y-5 neu-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="neu-sm inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-primary)] text-white font-display text-sm font-bold">
              {getInitials(displayName)}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="settings-modal-title"
                  className="font-display text-lg font-bold"
                >
                  Workspace Settings
                </h2>
                <NeuBadge tone="teal">{displayTier}</NeuBadge>
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                {displayName} · {displayRole}
              </p>
            </div>
          </div>

          <button
            type="button"
            aria-label="Close settings"
            onClick={onClose}
            className="neu-btn inline-flex h-10 w-10 items-center justify-center rounded-xl text-[var(--text-secondary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Account & Org Scope */}
        <div className="neu-inset rounded-xl p-3.5 space-y-1.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)]">
            <User className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Profile &amp; Organization Scope</span>
          </div>
          <p className="text-[var(--text-secondary)]">
            {profile.organizationName} · {profile.branchName}
          </p>
          {session?.email && (
            <p className="font-mono-num text-[var(--text-muted)]">
              {session.email}
            </p>
          )}
        </div>

        {/* Appearance */}
        <div className="neu-inset rounded-xl p-3.5 flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold">Warm Stone Theme</p>
            <p className="text-[11px] text-[var(--text-muted)]">
              Currently in {theme === 'light' ? 'Light' : 'Dark'} mode
            </p>
          </div>
          <NeuButton type="button" onClick={toggleTheme} className="text-xs">
            {theme === 'light' ? (
              <>
                <Moon className="h-3.5 w-3.5" />
                Switch to Dark
              </>
            ) : (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                Switch to Light
              </>
            )}
          </NeuButton>
        </div>

        {/* Notification & DPDP Preferences */}
        <div className="neu-inset rounded-xl p-3.5 space-y-2.5 text-xs">
          <div className="flex items-center gap-1.5 font-semibold">
            <Bell className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            <span>Notifications &amp; DPDP Preferences</span>
          </div>
          {[
            ['Email lead & visit summaries', emailAlerts, setEmailAlerts],
            ['WhatsApp instant site-visit alerts', whatsappAlerts, setWhatsappAlerts],
            ['4-hour SLA escalation reminders', slaReminders, setSlaReminders],
          ].map(([label, checked, setter]) => (
            <label
              key={label as string}
              className="flex items-center justify-between gap-2 cursor-pointer text-[var(--text-secondary)]"
            >
              <span>{label as string}</span>
              <input
                type="checkbox"
                checked={checked as boolean}
                onChange={(e) =>
                  (setter as (v: boolean) => void)(e.target.checked)
                }
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
            </label>
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            DPDP &amp; RBAC Active
          </span>
          <NeuButton
            type="button"
            onClick={() => {
              resetDemoData()
              onClose()
            }}
            className="text-xs text-[var(--text-secondary)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </NeuButton>
        </div>
      </NeuCard>
    </div>
  )
}
