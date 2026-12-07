import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  type DemoPersonaId,
  type NavSectionId,
  PERSONA_PROFILES,
} from '@/types/domain'

export type ThemeMode = 'light' | 'dark'

interface AppShellState {
  persona: DemoPersonaId
  theme: ThemeMode
  activeNav: NavSectionId
  sidebarCollapsed: boolean
  setPersona: (persona: DemoPersonaId) => void
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
  setActiveNav: (nav: NavSectionId) => void
  toggleSidebar: () => void
  resetDemoData: () => void
}

const STORAGE_KEY = 'erealestate-ms-shell-v1'

export const useAppStore = create<AppShellState>()(
  persist(
    (set, get) => ({
      persona: 'buyer',
      theme: 'light',
      activeNav: 'marketplace',
      sidebarCollapsed: false,

      setPersona: (persona) => {
        const profile = PERSONA_PROFILES[persona]
        const currentNav = get().activeNav
        const nextNav = profile.allowedNavs.includes(currentNav)
          ? currentNav
          : profile.defaultNav
        set({ persona, activeNav: nextNav })
      },

      setTheme: (theme) => set({ theme }),

      toggleTheme: () =>
        set((state) => ({
          theme: state.theme === 'light' ? 'dark' : 'light',
        })),

      setActiveNav: (activeNav) => set({ activeNav }),

      toggleSidebar: () =>
        set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),

      resetDemoData: () => {
        const keysToRemove: string[] = []
        for (let i = 0; i < window.localStorage.length; i++) {
          const key = window.localStorage.key(i)
          if (key && key.startsWith('erealestate-ms-')) {
            keysToRemove.push(key)
          }
        }
        keysToRemove.forEach((k) => window.localStorage.removeItem(k))
        set({
          persona: 'buyer',
          theme: 'light',
          activeNav: 'marketplace',
          sidebarCollapsed: false,
        })
      },
    }),
    {
      name: STORAGE_KEY,
    },
  ),
)
