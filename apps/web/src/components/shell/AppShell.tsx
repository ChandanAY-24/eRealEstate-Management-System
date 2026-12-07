import {
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  CreditCard,
  FileLock2,
  GitBranch,
  Handshake,
  Home,
  IndianRupee,
  Kanban,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  RotateCcw,
  Settings,
  ShieldCheck,
  Sun,
  UserCheck,
  X,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { SettingsModal } from '@/components/shell/SettingsModal'
import { NeuBadge, NeuButton, NeuCard } from '@/components/ui/NeuPrimitives'
import { RealEstateLogo } from '@/components/ui/RealEstateLogo'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/useAppStore'
import { useAuthOrgStore } from '@/stores/useAuthOrgStore'
import {
  getRoleRouteForNav,
  NAV_ITEMS,
  PERSONA_PROFILES,
  type DemoPersonaId,
  type NavSectionId,
} from '@/types/domain'

const NAV_ICONS: Record<NavSectionId, typeof Home> = {
  marketplace: Home,
  'ai-matching': Compass,
  inventory: Building2,
  'crm-pipeline': Kanban,
  'agent-pos': CreditCard,
  visits: Calendar,
  deals: Handshake,
  inbox: MessageSquare,
  docs: FileLock2,
  finance: IndianRupee,
  'owner-listings': UserCheck,
  'org-branches': GitBranch,
  'iam-rbac': ShieldCheck,
}

interface AppShellProps {
  children: ReactNode
}

function getUserInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase()
}

export function AppShell({ children }: AppShellProps) {
  const {
    persona,
    theme,
    activeNav,
    sidebarCollapsed,
    setPersona,
    toggleTheme,
    setActiveNav,
    toggleSidebar,
    resetDemoData,
  } = useAppStore()
  const { session, guestMode, signOutSupabase } = useAuthOrgStore()
  const navigate = useNavigate()
  const location = useLocation()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const currentProfile = PERSONA_PROFILES[persona]
  const displayName = session ? session.fullName : currentProfile.userName
  const visibleNavItems = NAV_ITEMS.filter((item) =>
    currentProfile.allowedNavs.includes(item.id),
  )

  const showSandboxSwitcher = !session && guestMode

  const navigateToNav = (navId: NavSectionId) => {
    setActiveNav(navId)
    navigate(getRoleRouteForNav(persona, navId))
  }

  const handlePersonaSwitch = (nextPersona: DemoPersonaId) => {
    setPersona(nextPersona)
    navigate(PERSONA_PROFILES[nextPersona].homeRoute)
  }

  const handleSignOut = async () => {
    await signOutSupabase()
    navigate('/')
  }

  const isNavActive = (navId: NavSectionId) => {
    const targetRoute = getRoleRouteForNav(persona, navId)
    return location.pathname === targetRoute || activeNav === navId
  }

  if (persona === 'buyer') {
    return (
      <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col">
        <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]/90 backdrop-blur-md">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-4 min-w-0">
              <div className="flex items-center gap-2.5">
                <span className="neu-sm inline-flex h-9 w-9 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                  <RealEstateLogo className="h-5 w-5" />
                </span>
                <div className="leading-tight">
                  <p className="font-display text-sm sm:text-base font-bold truncate">
                    eRealEstateMS Marketplace
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)] truncate">
                    Buyer &amp; Tenant Portal
                  </p>
                </div>
              </div>

              <nav
                aria-label="Consumer Portal Navigation"
                className="neu-inset hidden sm:flex items-center gap-1.5 rounded-2xl p-1"
              >
                {visibleNavItems.map((item) => {
                  const Icon = NAV_ICONS[item.id]
                  const active = isNavActive(item.id)
                  return (
                    <NeuButton
                      key={item.id}
                      type="button"
                      variant={active ? 'primary' : 'ghost'}
                      onClick={() => navigateToNav(item.id)}
                      className="text-xs min-h-[36px]"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {item.label}
                    </NeuButton>
                  )
                })}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              {showSandboxSwitcher && (
                <select
                  aria-label="Switch Demo Persona"
                  value={persona}
                  onChange={(e) =>
                    handlePersonaSwitch(e.target.value as DemoPersonaId)
                  }
                  className="neu-inset neu-focus min-h-[38px] rounded-xl px-2.5 py-1 text-xs font-semibold text-[var(--text-primary)] cursor-pointer"
                >
                  {Object.values(PERSONA_PROFILES).map((p) => (
                    <option key={p.id} value={p.id}>
                      Sandbox: {p.label}
                    </option>
                  ))}
                </select>
              )}

              <NeuButton
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="px-3"
              >
                {theme === 'light' ? (
                  <Moon className="h-4 w-4" />
                ) : (
                  <Sun className="h-4 w-4 text-[var(--accent-amber)]" />
                )}
              </NeuButton>

              <NeuButton
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="Open workspace settings"
                title="Workspace Settings"
                className="px-2.5 text-xs"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[10px] font-bold text-white">
                  {getUserInitials(displayName)}
                </span>
                <Settings className="h-3.5 w-3.5 text-[var(--text-secondary)]" />
              </NeuButton>

              <NeuButton
                type="button"
                onClick={() => void handleSignOut()}
                className="text-xs"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Log Out</span>
              </NeuButton>
            </div>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
          {children}
        </main>

        <SettingsModal
          open={settingsOpen}
          onClose={() => setSettingsOpen(false)}
        />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] flex flex-col md:flex-row">
      {/* Desktop / Tablet Sidebar */}
      <aside
        className={cn(
          'hidden md:flex flex-col shrink-0 p-4 transition-all duration-150 ease-out',
          sidebarCollapsed ? 'w-24' : 'w-72',
        )}
      >
          <NeuCard className="flex flex-col h-full justify-between p-4">
            <div className="space-y-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="neu-sm flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--accent-primary)]">
                    <RealEstateLogo className="h-5 w-5" />
                  </div>
                {!sidebarCollapsed && (
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold truncate">
                      eRealEstateMS
                    </p>
                    <p className="text-xs text-[var(--text-muted)] truncate">
                      AI Real Estate OS
                    </p>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={toggleSidebar}
                aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className="neu-btn flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[var(--text-secondary)] neu-focus cursor-pointer"
              >
                {sidebarCollapsed ? (
                  <ChevronRight className="h-4 w-4" />
                ) : (
                  <ChevronLeft className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Navigation */}
            <nav aria-label="Primary Navigation" className="space-y-2">
              {visibleNavItems.map((item) => {
                const Icon = NAV_ICONS[item.id]
                const isActive = isNavActive(item.id)
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-active={isActive ? 'true' : undefined}
                    onClick={() => navigateToNav(item.id)}
                    className={cn(
                      'neu-btn w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold neu-focus cursor-pointer',
                      isActive
                        ? 'text-[var(--accent-primary)]'
                        : 'text-[var(--text-secondary)]',
                      sidebarCollapsed && 'justify-center px-2',
                    )}
                    title={sidebarCollapsed ? item.label : undefined}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!sidebarCollapsed && (
                      <span className="flex-1 truncate">{item.label}</span>
                    )}
                    {!sidebarCollapsed && (
                      <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
                        {item.specId}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Active Persona & Account Card */}
          {!sidebarCollapsed ? (
            <div className="neu-inset rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center gap-2.5">
                <span className="neu-sm relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-xs font-bold text-white">
                  {getUserInitials(displayName)}
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[var(--status-success)] ring-2 ring-[var(--bg-canvas)]" />
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      {displayName}
                    </span>
                    <NeuBadge tone="teal" className="px-2 py-0.5 text-[10px]">
                      {session ? session.tier : currentProfile.tier}
                    </NeuBadge>
                  </div>
                  <p className="text-[11px] text-[var(--text-secondary)] truncate">
                    {session ? session.roleTitle : currentProfile.roleTitle}
                  </p>
                  <p className="text-[10px] text-[var(--text-muted)] truncate">
                    {session ? session.email : currentProfile.branchName}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <NeuButton
                  type="button"
                  onClick={() => setSettingsOpen(true)}
                  className="w-full text-xs px-2"
                >
                  <Settings className="h-3.5 w-3.5" />
                  Settings
                </NeuButton>
                <NeuButton
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="w-full text-xs px-2"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Log Out
                </NeuButton>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="Open workspace settings"
                title={`${displayName} · Settings`}
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--accent-primary)] text-xs font-bold text-white neu-focus cursor-pointer"
              >
                {getUserInitials(displayName)}
              </button>
              <button
                type="button"
                onClick={() => void handleSignOut()}
                aria-label="Log Out"
                title="Log Out"
                className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl text-[var(--text-secondary)] neu-focus cursor-pointer"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          )}
        </NeuCard>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-6">
        {/* Top Control Bar */}
        <header className="px-4 pt-4 md:px-6 md:pt-5">
          <NeuCard variant="sm" className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="neu-btn md:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[var(--text-primary)]"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)] truncate">
                  {currentProfile.organizationName} · {currentProfile.branchName}
                </p>
                <h1 className="font-display text-lg font-bold truncate">
                  {NAV_ITEMS.find((n) => n.id === activeNav)?.label ?? 'Workspace'}
                </h1>
              </div>
            </div>

              <div className="flex flex-wrap items-center gap-2.5">
              {/* 5-Persona Sandbox Switcher (Guest Demo only) */}
              {showSandboxSwitcher && (
                <>
                  <label className="sr-only" htmlFor="persona-switcher">
                    Switch Demo Persona
                  </label>
                  <select
                    id="persona-switcher"
                    value={persona}
                    onChange={(e) =>
                      handlePersonaSwitch(e.target.value as DemoPersonaId)
                    }
                    className="neu-inset neu-focus min-h-[44px] sm:min-h-[38px] rounded-xl px-3 py-1.5 text-sm font-semibold text-[var(--text-primary)] cursor-pointer"
                  >
                    {Object.values(PERSONA_PROFILES).map((p) => (
                      <option key={p.id} value={p.id}>
                        Sandbox: {p.label}
                      </option>
                    ))}
                  </select>
                </>
              )}

              {/* Light / Dark Toggle */}
              <NeuButton
                type="button"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                className="px-3"
              >
                {theme === 'light' ? (
                  <Moon className="h-4 w-4 text-[var(--text-secondary)]" />
                ) : (
                  <Sun className="h-4 w-4 text-[var(--accent-amber)]" />
                )}
                <span className="hidden sm:inline">
                  {theme === 'light' ? 'Dark' : 'Light'}
                </span>
              </NeuButton>

              {/* Reset Demo Data */}
              <NeuButton
                type="button"
                onClick={resetDemoData}
                title="Reset all localStorage demo data to seed state"
                className="px-3 text-[var(--text-secondary)]"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="hidden sm:inline">Reset Demo</span>
              </NeuButton>

              <NeuButton
                type="button"
                onClick={() => setSettingsOpen(true)}
                aria-label="Open workspace settings"
                title="Workspace Settings"
                className="px-2.5"
              >
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-primary)] text-[10px] font-bold text-white">
                  {getUserInitials(displayName)}
                </span>
                <Settings className="h-4 w-4 text-[var(--text-secondary)]" />
              </NeuButton>
            </div>
          </NeuCard>
        </header>

        {/* Active View Content */}
        <main className="flex-1 px-4 pt-5 md:px-6">{children}</main>
      </div>

      {/* Mobile Bottom Tab Bar (< 768px) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-canvas)] px-3 py-2 shadow-[0_-4px_14px_rgba(0,0,0,0.08)]"
      >
        <div className="flex items-center justify-around gap-1">
          {visibleNavItems.slice(0, 4).map((item) => {
            const Icon = NAV_ICONS[item.id]
            const isActive = activeNav === item.id
            return (
              <button
                key={item.id}
                type="button"
                data-active={isNavActive(item.id) ? 'true' : undefined}
                onClick={() => navigateToNav(item.id)}
                className={cn(
                  'neu-btn flex min-h-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1 text-[11px] font-semibold',
                  isActive
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--text-secondary)]',
                )}
              >
                <Icon className="h-4 w-4" />
                <span className="truncate max-w-[68px]">
                  {item.label.split(' ')[0]}
                </span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-[var(--bg-canvas)] p-4 flex flex-col justify-between shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold">
                  eRealEstateMS
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="neu-btn flex h-11 w-11 items-center justify-center rounded-xl"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="space-y-2">
                {visibleNavItems.map((item) => {
                  const Icon = NAV_ICONS[item.id]
                  const isActive = activeNav === item.id
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-active={isNavActive(item.id) ? 'true' : undefined}
                      onClick={() => {
                        navigateToNav(item.id)
                        setMobileMenuOpen(false)
                      }}
                      className={cn(
                        'neu-btn w-full flex items-center gap-3 rounded-xl px-3.5 py-3 text-left text-sm font-semibold',
                        isActive
                          ? 'text-[var(--accent-primary)]'
                          : 'text-[var(--text-secondary)]',
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="flex-1">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
            <div className="neu-inset rounded-xl p-3.5 space-y-2.5">
              <div>
                <p className="text-xs font-semibold">
                  {session ? session.fullName : currentProfile.userName}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {session ? session.roleTitle : currentProfile.roleTitle}
                </p>
              </div>
              <NeuButton
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false)
                  void handleSignOut()
                }}
                className="w-full text-xs"
              >
                <LogOut className="h-3.5 w-3.5" />
                Log Out
              </NeuButton>
            </div>
          </div>
        </div>
      )}
      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  )
}
