import { create } from 'zustand'

export type MainTab = 'home' | 'path' | 'explore' | 'vocab' | 'profile'
export type ExploreView =
  | 'home' | 'grammar' | 'listening' | 'speaking' | 'conversations' | 'reading'
  | 'podcasts' | 'books' | 'discover' | 'assistant' | 'achievements' | 'league'

interface Screen {
  tab: MainTab
  exploreView: ExploreView
}

interface UiState extends Screen {
  assistantOpen: boolean
  assistantSeed: string | null
  /** Screens visited before the current one; the hardware back button pops these. */
  previous: Screen[]
  setTab: (tab: MainTab) => void
  goExplore: (view: ExploreView) => void
  openAssistant: (seed?: string) => void
  closeAssistant: () => void
  /** Returns true if it navigated back inside the app. */
  back: () => boolean
}

function same(a: Screen, b: Screen) {
  return a.tab === b.tab && a.exploreView === b.exploreView
}

export const useUi = create<UiState>((set, get) => {
  const push = (s: UiState, next: Screen): Partial<UiState> => {
    const cur = { tab: s.tab, exploreView: s.exploreView }
    if (same(cur, next)) return {}
    return { ...next, previous: [...s.previous.slice(-24), cur] }
  }
  return {
    tab: 'home',
    exploreView: 'home',
    assistantOpen: false,
    assistantSeed: null,
    previous: [],
    setTab: (tab) => set((s) => push(s, { tab, exploreView: s.exploreView === 'home' ? 'home' : s.exploreView })),
    goExplore: (exploreView) => set((s) => push(s, { tab: 'explore', exploreView })),
    openAssistant: (seed) => set({ assistantOpen: true, assistantSeed: seed ?? null }),
    closeAssistant: () => set({ assistantOpen: false, assistantSeed: null }),
    back: () => {
      const s = get()
      if (s.assistantOpen) { get().closeAssistant(); return true }
      const prev = s.previous.at(-1)
      if (!prev) return false
      set({ ...prev, previous: s.previous.slice(0, -1) })
      return true
    },
  }
})
