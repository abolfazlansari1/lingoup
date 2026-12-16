import { create } from 'zustand'

export type MainTab = 'home' | 'path' | 'explore' | 'vocab' | 'profile'
export type ExploreView =
  | 'home' | 'grammar' | 'listening' | 'speaking' | 'conversations' | 'reading'
  | 'podcasts' | 'books' | 'assistant' | 'achievements' | 'league'

interface UiState {
  tab: MainTab
  exploreView: ExploreView
  assistantOpen: boolean
  assistantSeed: string | null
  setTab: (tab: MainTab) => void
  goExplore: (view: ExploreView) => void
  openAssistant: (seed?: string) => void
  closeAssistant: () => void
}

export const useUi = create<UiState>((set) => ({
  tab: 'home',
  exploreView: 'home',
  assistantOpen: false,
  assistantSeed: null,
  setTab: (tab) => set({ tab }),
  goExplore: (exploreView) => set({ tab: 'explore', exploreView }),
  openAssistant: (seed) => set({ assistantOpen: true, assistantSeed: seed ?? null }),
  closeAssistant: () => set({ assistantOpen: false, assistantSeed: null }),
}))
