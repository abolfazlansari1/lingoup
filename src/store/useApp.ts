import { create } from 'zustand'
import type { BackupFile, DailyStats, Profile, Progress, Settings } from '@/types'
import { kvClear, kvGet, kvSet } from '@/database/db'
import { daysBetween, todayKey } from '@/utils/format'
import { useVocab } from '@/store/useVocab'

export const HEART_MS = 20 * 60 * 1000
const SETTINGS_KEY = 'lingoup.settings'

export const defaultSettings: Settings = {
  theme: 'system', fontSize: 'md', sound: true, music: false, haptics: true, phonePreview: false, bundledAudio: true,
  naturalVoice: true, assistantVoice: true, assistantRate: 1, autoTranslation: false, notifications: false, reminderHour: 19,
  aiEnabled: true,
  aiEndpoint: 'https://wbapp-3pclen32cizhrftrv6u5iu.apps.workbuddy.host/chat?sharecode=J54Y7JOY66',
  aiToken: 'mPsb6lvhAMMi82AUImB31OMU', aiModel: 'gpt-4o-mini',
}

export const EMPTY_DAILY: DailyStats = {
  xp: 0, lessons: 0, minutes: 0, reviews: 0, words: 0, listening: 0, speaking: 0, reading: 0, podcasts: 0, books: 0, assistant: 0,
}

export const defaultProgress: Progress = {
  xp: 0, gems: 0, hearts: 5, streak: 0, lastActiveDate: null, dailyXp: {}, studySeconds: 0,
  heartsAt: null, completed: {}, accuracy: { correct: 0, total: 0 }, grammar: {}, activity: {}, speakingAttempts: 0,
  daily: {}, claimedMissions: { date: '', ids: [] }, claimedWeekly: [], podcasts: {}, books: {}, streakFreezes: 0, assistantMessages: 0,
}

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    return raw ? { ...defaultSettings, ...JSON.parse(raw) } : defaultSettings
  } catch { return defaultSettings }
}

export function normalizeProgress(raw: Partial<Progress> | undefined | null): Progress {
  const p = { ...defaultProgress, ...(raw ?? {}) }
  return {
    ...p,
    daily: p.daily ?? {},
    claimedMissions: p.claimedMissions ?? { date: '', ids: [] },
    claimedWeekly: p.claimedWeekly ?? [],
    podcasts: p.podcasts ?? {},
    books: p.books ?? {},
    streakFreezes: p.streakFreezes ?? 0,
    assistantMessages: p.assistantMessages ?? 0,
    accuracy: p.accuracy ?? { correct: 0, total: 0 },
  }
}

export function weekKey(d = new Date()): string {
  // ISO-like week key based on the Thursday of the current week (works for Persian week too).
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const day = (t.getDay() + 6) % 7
  t.setDate(t.getDate() - day + 3)
  const firstThursday = new Date(t.getFullYear(), 0, 4)
  const week = 1 + Math.round(((t.getTime() - firstThursday.getTime()) / 86400000 - 3 + ((firstThursday.getDay() + 6) % 7)) / 7)
  return `${t.getFullYear()}-W${String(week).padStart(2, '0')}`
}

interface Toast { id: number; text: string; tone: 'success' | 'error' | 'info' }

interface AppState {
  ready: boolean
  settings: Settings
  profile: Profile | null
  progress: Progress
  toasts: Toast[]
  hydrate: () => Promise<void>
  updateSettings: (patch: Partial<Settings>) => void
  completeOnboarding: (p: Profile) => Promise<void>
  addXp: (amount: number) => void
  track: (kind: keyof DailyStats, amount?: number) => void
  loseHeart: () => void
  recordActivity: (key: string, pct: number, threshold: number, xp: number) => boolean
  addSpeakingAttempt: () => void
  setGrammarScore: (id: string, pct: number) => boolean
  regenHearts: () => void
  buyHeart: (cost?: number) => boolean
  buyStreakFreeze: (cost?: number) => boolean
  claimMission: (id: string, reward: { xp?: number; gems?: number }) => boolean
  claimWeekly: (key: string, reward: { xp?: number; gems?: number }) => boolean
  completeLesson: (r: { id: string; xp: number; gems: number; perfect: boolean; seconds: number; correct: number; total: number }) => void
  savePodcast: (id: string, patch: { line?: number; completed?: boolean; listenedSeconds?: number }) => void
  saveBook: (id: string, patch: { chapter?: number; completed?: boolean; chaptersDone?: number[]; percent?: number }) => void
  incrementAssistant: () => void
  refreshStreak: () => void
  exportData: () => BackupFile
  importData: (raw: unknown) => Promise<boolean>
  resetAll: () => Promise<void>
  toast: (text: string, tone?: Toast['tone']) => void
  dismissToast: (id: number) => void
}

let toastId = 1

function bumpDaily(p: Progress, patch: Partial<DailyStats>): Progress {
  const day = todayKey()
  const cur = p.daily[day] ?? EMPTY_DAILY
  const next: DailyStats = { ...cur }
  for (const [k, v] of Object.entries(patch)) {
    const key = k as keyof DailyStats
    next[key] = (next[key] ?? 0) + (v ?? 0)
  }
  return { ...p, daily: { ...p.daily, [day]: next } }
}

export const useApp = create<AppState>((set, get) => ({
  ready: false,
  settings: loadSettings(),
  profile: null,
  progress: defaultProgress,
  toasts: [],

  hydrate: async () => {
    const [profile, progress] = await Promise.all([kvGet<Profile>('profile'), kvGet<Progress>('progress')])
    set({ profile: profile ?? null, progress: normalizeProgress(progress), ready: true })
    get().refreshStreak()
    get().regenHearts()
  },

  updateSettings: (patch) => {
    const settings = { ...get().settings, ...patch }
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    set({ settings })
  },

  completeOnboarding: async (p) => {
    await kvSet('profile', p)
    set({ profile: p })
  },

  addXp: (amount) => {
    if (amount <= 0) return
    const today = todayKey()
    const prev = get().progress
    const last = prev.lastActiveDate
    let streak = prev.streak
    if (last !== today) {
      // A streak freeze protects a single missed day automatically.
      if (last && daysBetween(last, today) === 2 && prev.streakFreezes > 0) {
        streak = prev.streak + 1
        const frozen = { ...prev, streakFreezes: prev.streakFreezes - 1 }
        set({ progress: frozen })
        void kvSet('progress', frozen)
      } else streak = last && daysBetween(last, today) === 1 ? prev.streak + 1 : 1
    }
    const base = get().progress
    const daily = base.daily[today] ?? EMPTY_DAILY
    const progress: Progress = {
      ...base, xp: base.xp + amount, streak, lastActiveDate: today,
      dailyXp: { ...base.dailyXp, [today]: (base.dailyXp[today] ?? 0) + amount },
      daily: { ...base.daily, [today]: { ...daily, xp: (daily.xp ?? 0) + amount } },
    }
    set({ progress })
    void kvSet('progress', progress)
  },

  track: (kind, amount = 1) => {
    const next = bumpDaily(get().progress, { [kind]: amount })
    set({ progress: next })
    void kvSet('progress', next)
  },

  // Returns true when this attempt earned the first-pass XP bonus.
  setGrammarScore: (id, pct) => {
    const p = get().progress
    const best = p.grammar[id]
    const firstPass = (best === undefined || best < 75) && pct >= 75
    const next: Progress = { ...p, grammar: { ...p.grammar, [id]: Math.max(best ?? 0, pct) } }
    set({ progress: next })
    void kvSet('progress', next)
    if (firstPass) get().addXp(15)
    return firstPass
  },

  // Best score per activity; XP is awarded only the first time the threshold is reached.
  recordActivity: (key, pct, threshold, xp) => {
    const p = get().progress
    const best = p.activity[key]
    const first = (best === undefined || best < threshold) && pct >= threshold
    const next: Progress = { ...p, activity: { ...p.activity, [key]: Math.max(best ?? 0, pct) } }
    set({ progress: next })
    void kvSet('progress', next)
    if (first) get().addXp(xp)
    return first
  },

  addSpeakingAttempt: () => {
    const p = bumpDaily(get().progress, { speaking: 1 })
    const next = { ...p, speakingAttempts: p.speakingAttempts + 1 }
    set({ progress: next })
    void kvSet('progress', next)
  },

  loseHeart: () => {
    const p = get().progress
    if (p.hearts <= 0) return
    const next = { ...p, hearts: p.hearts - 1, heartsAt: p.heartsAt ?? Date.now() }
    set({ progress: next })
    void kvSet('progress', next)
  },

  // One heart comes back every 20 minutes, up to 5.
  regenHearts: () => {
    const p = get().progress
    if (p.hearts >= 5 || !p.heartsAt) return
    const n = Math.floor((Date.now() - p.heartsAt) / HEART_MS)
    if (n <= 0) return
    const hearts = Math.min(5, p.hearts + n)
    const next = { ...p, hearts, heartsAt: hearts >= 5 ? null : p.heartsAt + n * HEART_MS }
    set({ progress: next })
    void kvSet('progress', next)
  },

  buyHeart: (cost = 40) => {
    const p = get().progress
    if (p.gems < cost || p.hearts >= 5) return false
    const next = { ...p, gems: p.gems - cost, hearts: Math.min(5, p.hearts + 1), heartsAt: p.hearts + 1 >= 5 ? null : p.heartsAt }
    set({ progress: next })
    void kvSet('progress', next)
    return true
  },

  buyStreakFreeze: (cost = 120) => {
    const p = get().progress
    if (p.gems < cost) return false
    const next = { ...p, gems: p.gems - cost, streakFreezes: p.streakFreezes + 1 }
    set({ progress: next })
    void kvSet('progress', next)
    return true
  },

  claimMission: (id, reward) => {
    const today = todayKey()
    const p = get().progress
    const claimed = p.claimedMissions.date === today ? p.claimedMissions.ids : []
    if (claimed.includes(id)) return false
    const next: Progress = { ...p, claimedMissions: { date: today, ids: [...claimed, id] } }
    set({ progress: next })
    void kvSet('progress', next)
    if (reward.xp) get().addXp(reward.xp)
    if (reward.gems) {
      const cur = get().progress
      const withGems = { ...cur, gems: cur.gems + reward.gems }
      set({ progress: withGems })
      void kvSet('progress', withGems)
    }
    return true
  },

  claimWeekly: (key, reward) => {
    const p = get().progress
    if (p.claimedWeekly.includes(key)) return false
    const next = { ...p, claimedWeekly: [...p.claimedWeekly, key] }
    set({ progress: next })
    void kvSet('progress', next)
    if (reward.xp) get().addXp(reward.xp)
    if (reward.gems) {
      const cur = get().progress
      const withGems = { ...cur, gems: cur.gems + reward.gems }
      set({ progress: withGems })
      void kvSet('progress', withGems)
    }
    return true
  },

  completeLesson: ({ id, xp, gems, perfect, seconds, correct, total }) => {
    get().addXp(xp)
    const p = bumpDaily(get().progress, { lessons: 1, minutes: seconds / 60, listening: 1 })
    const prev = p.completed[id]
    const next: Progress = {
      ...p, gems: p.gems + gems, studySeconds: p.studySeconds + seconds,
      completed: { ...p.completed, [id]: { perfect: (prev?.perfect ?? false) || perfect, times: (prev?.times ?? 0) + 1 } },
      accuracy: { correct: p.accuracy.correct + correct, total: p.accuracy.total + total },
    }
    set({ progress: next })
    void kvSet('progress', next)
  },

  savePodcast: (id, patch) => {
    const p = get().progress
    const cur = p.podcasts[id] ?? { line: 0, completed: false, listenedSeconds: 0 }
    const next = { ...p, podcasts: { ...p.podcasts, [id]: { ...cur, ...patch } } }
    set({ progress: next })
    void kvSet('progress', next)
  },

  saveBook: (id, patch) => {
    const p = get().progress
    const cur = p.books[id] ?? { chapter: 0, completed: false, chaptersDone: [], percent: 0 }
    const next = { ...p, books: { ...p.books, [id]: { ...cur, ...patch } } }
    set({ progress: next })
    void kvSet('progress', next)
  },

  incrementAssistant: () => {
    const p = bumpDaily(get().progress, { assistant: 1 })
    const next = { ...p, assistantMessages: p.assistantMessages + 1 }
    set({ progress: next })
    void kvSet('progress', next)
  },

  // A missed day resets the streak to zero; called on app open.
  refreshStreak: () => {
    const { progress } = get()
    if (progress.lastActiveDate && daysBetween(progress.lastActiveDate, todayKey()) > 1 && progress.streak !== 0) {
      const next = { ...progress, streak: 0 }
      set({ progress: next })
      void kvSet('progress', next)
    }
  },

  exportData: () => ({
    app: 'lingoup', schema: 1, exportedAt: new Date().toISOString(),
    profile: get().profile, progress: get().progress, settings: get().settings,
    vocab: { cards: useVocab.getState().cards, collections: useVocab.getState().collections, stats: useVocab.getState().stats },
  }),

  importData: async (raw) => {
    const b = raw as Partial<BackupFile>
    if (!b || b.app !== 'lingoup' || b.schema !== 1 || !b.progress || typeof b.progress.xp !== 'number') return false
    const progress = normalizeProgress(b.progress)
    const settings = { ...defaultSettings, ...(b.settings ?? {}) }
    await kvSet('progress', progress)
    if (b.profile) await kvSet('profile', b.profile)
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    if (b.vocab && typeof b.vocab.cards === 'object') {
      await useVocab.getState().restore({ cards: b.vocab.cards, collections: b.vocab.collections ?? [], stats: b.vocab.stats ?? { byDay: {}, correct: 0, total: 0 } })
    }
    set({ progress, settings, profile: b.profile ?? null })
    return true
  },

  resetAll: async () => {
    await kvClear()
    localStorage.removeItem(SETTINGS_KEY)
    useVocab.getState().reset()
    set({ profile: null, progress: defaultProgress, settings: defaultSettings })
  },

  toast: (text, tone = 'info') => {
    const id = toastId++
    set((s) => ({ toasts: [...s.toasts, { id, text, tone }] }))
    setTimeout(() => get().dismissToast(id), 3400)
  },
  dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}))
