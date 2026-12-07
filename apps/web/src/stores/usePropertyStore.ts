import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MOCK_PROPERTIES } from '@/data/mockProperties'
import { fetchActivePropertiesFromSupabase } from '@/repositories/supabasePropertyAdapter'
import {
  createProperty,
  transitionPropertyStatus,
} from '@/repositories/propertyRepository'
import type {
  CreatePropertyInput,
  DuplicateMatchResult,
  PropertyFilterCriteria,
  PropertyListing,
  PropertyStatus,
} from '@/types/property'

const DEFAULT_FILTERS: PropertyFilterCriteria = {
  query: '',
  city: 'All',
  maxBudgetINR: null,
  bhk: 'All',
  reraOnly: false,
  purpose: 'All',
  category: 'All',
}

interface PropertyStoreState {
  properties: PropertyListing[]
  dataSource: 'mock' | 'supabase'
  shortlistIds: string[]
  favoriteIds: string[]
  filters: PropertyFilterCriteria
  syncFromSupabase: () => Promise<void>
  setFilters: (partial: Partial<PropertyFilterCriteria>) => void
  resetFilters: () => void
  toggleShortlist: (id: string) => { added: boolean; limitReached: boolean }
  removeFromShortlist: (id: string) => void
  clearShortlist: () => void
  toggleFavorite: (id: string) => void
  addProperty: (
    input: CreatePropertyInput,
    actor: string,
  ) =>
    | { ok: true; property: PropertyListing; duplicate: DuplicateMatchResult }
    | { ok: false; errors: Record<string, string> }
  changePropertyStatus: (
    id: string,
    nextStatus: PropertyStatus,
    actor: string,
    reason: string,
    newPriceINR?: number,
  ) => void
  resetProperties: () => void
}

export const usePropertyStore = create<PropertyStoreState>()(
  persist(
    (set, get) => ({
      properties: MOCK_PROPERTIES,
      dataSource: 'mock',
      shortlistIds: ['PROP-BLR-101', 'PROP-PNQ-308'],
      favoriteIds: ['PROP-BLR-101'],
      filters: DEFAULT_FILTERS,

      syncFromSupabase: async () => {
        const remote = await fetchActivePropertiesFromSupabase()
        if (remote && remote.length > 0) {
          const remoteIds = new Set(remote.map((r) => r.id))
          const localNonActive = get().properties.filter(
            (p) => !remoteIds.has(p.id),
          )
          set({
            properties: [...remote, ...localNonActive],
            dataSource: 'supabase',
          })
        }
      },

      setFilters: (partial) =>
        set((state) => ({
          filters: { ...state.filters, ...partial },
        })),

      resetFilters: () => set({ filters: DEFAULT_FILTERS }),

      toggleShortlist: (id) => {
        const current = get().shortlistIds
        if (current.includes(id)) {
          set({ shortlistIds: current.filter((item) => item !== id) })
          return { added: false, limitReached: false }
        }
        if (current.length >= 4) {
          return { added: false, limitReached: true }
        }
        set({ shortlistIds: [...current, id] })
        return { added: true, limitReached: false }
      },

      removeFromShortlist: (id) =>
        set((state) => ({
          shortlistIds: state.shortlistIds.filter((item) => item !== id),
        })),

      clearShortlist: () => set({ shortlistIds: [] }),

      toggleFavorite: (id) =>
        set((state) => ({
          favoriteIds: state.favoriteIds.includes(id)
            ? state.favoriteIds.filter((item) => item !== id)
            : [...state.favoriteIds, id],
        })),

      addProperty: (input, actor) => {
        const result = createProperty(input, actor, get().properties)
        if (!result.ok) {
          return result
        }
        set((state) => ({
          properties: [result.property, ...state.properties],
        }))
        return result
      },

      changePropertyStatus: (id, nextStatus, actor, reason, newPriceINR) =>
        set((state) => ({
          properties: state.properties.map((item) =>
            item.id === id
              ? transitionPropertyStatus(
                  item,
                  nextStatus,
                  actor,
                  reason,
                  newPriceINR,
                )
              : item,
          ),
        })),

      resetProperties: () =>
        set({
          properties: MOCK_PROPERTIES,
          shortlistIds: ['PROP-BLR-101', 'PROP-PNQ-308'],
          favoriteIds: ['PROP-BLR-101'],
          filters: DEFAULT_FILTERS,
        }),
    }),
    {
      name: 'erealestate-ms-properties-v1',
    },
  ),
)
