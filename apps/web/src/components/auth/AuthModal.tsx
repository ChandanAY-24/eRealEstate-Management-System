import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  X,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { NeuBadge, NeuButton, NeuCard, NeuInput } from '@/components/ui/NeuPrimitives'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'

export type AuthTab = 'signin' | 'signup' | 'otp'

interface AuthModalProps {
  open: boolean
  initialTab?: AuthTab
  onClose: () => void
  onContinueAsGuest: () => void
}

function getPasswordStrength(pw: string): {
  label: 'Weak' | 'Fair' | 'Strong'
  pct: number
} {
  if (pw.length < 6) return { label: 'Weak', pct: 30 }
  const hasUpperOrNum = /[A-Z0-9]/.test(pw)
  const hasSpecial = /[^A-Za-z0-9]/.test(pw)
  if (pw.length >= 10 && hasUpperOrNum && hasSpecial) {
    return { label: 'Strong', pct: 100 }
  }
  if (pw.length >= 8 && hasUpperOrNum) {
    return { label: 'Fair', pct: 68 }
  }
  return { label: 'Weak', pct: 35 }
}

export function AuthModal({
  open,
  initialTab = 'signin',
  onClose,
  onContinueAsGuest,
}: AuthModalProps) {
  const { syncSessionFromSupabase } = useAuthOrgStore()

  const [tab, setTab] = useState<AuthTab>(initialTab)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [fullName, setFullName] = useState('')
  const [roleTitle, setRoleTitle] = useState('Real Estate Agent')
  const [loading, setLoading] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [touchedEmail, setTouchedEmail] = useState(false)
  const [feedback, setFeedback] = useState<{
    tone: 'success' | 'danger'
    message: string
  } | null>(null)

  useEffect(() => {
    if (!open) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [open, onClose])

  if (!open) return null

  const emailInvalid =
    touchedEmail && email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const strength = getPasswordStrength(password)

  const handleGoogleLogin = async () => {
    setFeedback(null)
    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        tone: 'danger',
        message:
          'Google / Gmail OAuth requires Supabase configuration in .env.local. Use Guest Sandbox below.',
      })
      return
    }
    setLoading(true)
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin },
      })
      if (error) throw error
    } catch (err) {
      setFeedback({
        tone: 'danger',
        message:
          err instanceof Error ? err.message : 'Google / Gmail login failed.',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setTouchedEmail(true)
    if (!isSupabaseConfigured || !supabase) {
      setFeedback({
        tone: 'danger',
        message: 'Supabase client is not configured in .env.local. Use Guest Demo below.',
      })
      return
    }

    setLoading(true)
    setFeedback(null)
    try {
      if (tab === 'signin') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        await syncSessionFromSupabase()
        setFeedback({ tone: 'success', message: 'Signed in via Supabase Auth.' })
      } else if (tab === 'signup') {
        const tier = roleTitle.includes('Admin')
          ? 'Organization'
          : roleTitle.includes('Homebuyer')
            ? 'External'
            : 'Operational'
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName || email.split('@')[0],
              organization_id: 'ORG-APEX-01',
              branch_id: 'BR-BLR-01',
              role_title: roleTitle,
              tier,
            },
          },
        })
        if (error) throw error
        await syncSessionFromSupabase()
        setFeedback({
          tone: 'success',
          message: 'Account created. Check your inbox if email confirmation is enabled.',
        })
      } else {
        const { error } = await supabase.auth.signInWithOtp({ email })
        if (error) throw error
        setOtpSent(true)
        setFeedback({
          tone: 'success',
          message: `Magic link / OTP sent to ${email}. Check your inbox.`,
        })
      }
    } catch (err) {
      setFeedback({
        tone: 'danger',
        message: err instanceof Error ? err.message : 'Authentication failed.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'var(--backdrop-scrim)' }}
      onClick={onClose}
    >
      <NeuCard
        className="w-full max-w-md space-y-5 relative neu-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[var(--accent-primary)]" />
              <NeuBadge tone="teal">Multi-Tenant Auth</NeuBadge>
            </div>
            <h2 id="auth-modal-title" className="font-display text-xl font-bold">
              {tab === 'signin'
                ? 'Welcome back to eRealEstateMS'
                : tab === 'signup'
                  ? 'Create your workspace'
                  : 'Passwordless Magic Link'}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close authentication modal"
            onClick={onClose}
            className="neu-btn inline-flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-secondary)] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Auth Tabs */}
        <div className="neu-inset grid grid-cols-3 gap-1 rounded-xl p-1">
          {(
            [
              ['signin', 'Sign In'],
              ['signup', 'Sign Up'],
              ['otp', 'Magic Link'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id)
                setFeedback(null)
              }}
              className={`min-h-[38px] rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                tab === id
                  ? 'bg-[var(--accent-primary)] text-white shadow-[var(--neu-shadow-sm)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {tab === 'signup' && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-secondary)]">
                  Full Name
                </label>
                <NeuInput
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Priya Nair"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[var(--text-secondary)]">
                  Workspace Role
                </label>
                <select
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  className="neu-inset neu-focus w-full min-h-[44px] sm:min-h-[40px] rounded-xl px-3.5 py-2 text-sm text-[var(--text-primary)] bg-transparent"
                >
                  <option value="Real Estate Agent">Real Estate Agent</option>
                  <option value="Branch / Org Admin">Branch / Org Admin</option>
                  <option value="Property Owner / Seller">
                    Property Owner / Seller
                  </option>
                  <option value="Homebuyer / Tenant">Homebuyer / Tenant</option>
                </select>
              </div>
            </>
          )}

          <div className="space-y-1">
            <label className="text-xs font-semibold text-[var(--text-secondary)]">
              Work Email
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
              <NeuInput
                type="email"
                required
                value={email}
                onBlur={() => setTouchedEmail(true)}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@brokerage.in"
                className="pl-10"
              />
            </div>
            {emailInvalid && (
              <p className="text-xs text-[var(--status-danger)]">
                Enter a valid email address.
              </p>
            )}
          </div>

          {tab !== 'otp' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[var(--text-secondary)]">
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--text-muted)]" />
                <NeuInput
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="pl-10 pr-11"
                />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {tab === 'signup' && password.length > 0 && (
                <div className="pt-1 space-y-1">
                  <div className="neu-inset h-1.5 w-full rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-150"
                      style={{
                        width: `${strength.pct}%`,
                        backgroundColor:
                          strength.label === 'Strong'
                            ? 'var(--status-success)'
                            : strength.label === 'Fair'
                              ? 'var(--accent-amber)'
                              : 'var(--status-danger)',
                      }}
                    />
                  </div>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Strength: <strong>{strength.label}</strong>
                  </p>
                </div>
              )}
            </div>
          )}

          {feedback && (
            <div
              className={`neu-inset rounded-xl px-3.5 py-2.5 text-xs font-medium ${
                feedback.tone === 'success'
                  ? 'text-[var(--status-success)]'
                  : 'text-[var(--status-danger)]'
              }`}
            >
              {feedback.message}
            </div>
          )}

          <NeuButton
            type="submit"
            variant="primary"
            disabled={loading}
            className="w-full"
          >
            {tab === 'otp' ? (
              <KeyRound className="h-4 w-4" />
            ) : (
              <ArrowRight className="h-4 w-4" />
            )}
            {loading
              ? 'Processing...'
              : tab === 'signin'
                ? 'Sign In'
                : tab === 'signup'
                  ? 'Create Free Account'
                  : otpSent
                    ? 'Resend Magic Link'
                    : 'Send Magic Link'}
          </NeuButton>
        </form>

        <div className="pt-2 border-t border-[var(--border-subtle)] flex flex-col gap-2">
          <NeuButton
            type="button"
            disabled={loading}
            onClick={() => void handleGoogleLogin()}
            className="w-full"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-4 w-4 shrink-0"
            >
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12z"
              />
            </svg>
            Continue with Gmail / Google
          </NeuButton>
          <NeuButton
            type="button"
            onClick={() => {
              onClose()
              onContinueAsGuest()
            }}
            className="w-full"
          >
            Explore Interactive Guest Sandbox
          </NeuButton>
          <p className="text-[11px] text-center text-[var(--text-muted)]">
            No credit card required · Instant 5-persona demo
          </p>
        </div>
      </NeuCard>
    </div>
  )
}
