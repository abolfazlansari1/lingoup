import { create } from 'zustand'
import type { Collection, SrsCard, SrsStats } from '@/types'
import { getDb, kvGet, kvSet } from '@/database/db'
import { newCard, schedule, type Rating } from '@/features/vocabulary/sm2'
import { todayKey } from '@/utils/format'

interface VocabState {
  loaded: boolean
  cards: Record<string, SrsCard>
  collections: Collection[]
  stats: SrsStats
  load: () => Promise<void>
  save: (id: string) => void
  remove: (id: string) => void
  toggleLearned: (id: string) => void
  review: (id: string, rating: Rating) => void
  createCollection: (name: string) => void
  deleteCollection: (id: string) => void
  toggleInCollection: (colId: string, wordId: string) => void
  restore: (v: { cards: Record<string, SrsCard>; collections: Collection[]; stats: SrsStats }) => Promise<void>
  reset: () => void
}

const emptyStats: SrsStats = { byDay: {}, correct: 0, total: 0 }

async function putCard(c: SrsCard) {
  try { await (await getDb()).put('vocab', c as unknown as { id: string } & Record<string, unknown>) } catch (e) { console.warn('putCard failed', e) }
}
async function delCard(id: string) {
  try { await (await getDb()).delete('vocab', id) } catch (e) { console.warn('delCard failed', e) }
}

export const useVocab = create<VocabState>((set, get) => ({
  loaded: false, cards: {}, collections: [], stats: emptyStats,

  load: async () => {
    const [rows, collections, stats] = await Promise.all([
      getDb().then((d) => d.getAll('vocab')).catch(() => []),
      kvGet<Collection[]>('collections'),
      kvGet<SrsStats>('srsStats'),
    ])
    const cards: Record<string, SrsCard> = {}
    for (const r of rows) cards[r.id] = r as unknown as SrsCard
    set({ cards, collections: collections ?? [], stats: stats ?? emptyStats, loaded: true })
  },

  save: (id) => {
    if (get().cards[id]) return
    const c = newCard(id)
    set((s) => ({ cards: { ...s.cards, [id]: c } }))
    void putCard(c)
  },

  remove: (id) => {
    set((s) => {
      const cards = { ...s.cards }; delete cards[id]
      const collections = s.collections.map((c) => ({ ...c, wordIds: c.wordIds.filter((w) => w !== id) }))
      void kvSet('collections', collections)
      return { cards, collections }
    })
    void delCard(id)
  },

  toggleLearned: (id) => {
    const c = get().cards[id]
    if (!c) return
    const next = { ...c, learned: !c.learned }
    set((s) => ({ cards: { ...s.cards, [id]: next } }))
    void putCard(next)
  },

  review: (id, rating) => {
    const c = get().cards[id]
    if (!c) return
    const next = schedule(c, rating)
    const day = todayKey()
    const stats: SrsStats = {
      byDay: { ...get().stats.byDay, [day]: (get().stats.byDay[day] ?? 0) + 1 },
      correct: get().stats.correct + (rating === 'again' ? 0 : 1),
      total: get().stats.total + 1,
    }
    set((s) => ({ cards: { ...s.cards, [id]: next }, stats }))
    void putCard(next)
    void kvSet('srsStats', stats)
  },

  createCollection: (name) => {
    const collections = [...get().collections, { id: `c${Date.now()}`, name: name.trim(), wordIds: [] }]
    set({ collections }); void kvSet('collections', collections)
  },
  deleteCollection: (id) => {
    const collections = get().collections.filter((c) => c.id !== id)
    set({ collections }); void kvSet('collections', collections)
  },
  toggleInCollection: (colId, wordId) => {
    const collections = get().collections.map((c) => c.id !== colId ? c : { ...c, wordIds: c.wordIds.includes(wordId) ? c.wordIds.filter((w) => w !== wordId) : [...c.wordIds, wordId] })
    set({ collections }); void kvSet('collections', collections)
  },
  restore: async ({ cards, collections, stats }) => {
    try {
      const db = await getDb()
      const tx = db.transaction('vocab', 'readwrite')
      await tx.store.clear()
      for (const c of Object.values(cards)) await tx.store.put(c as unknown as { id: string } & Record<string, unknown>)
      await tx.done
    } catch (e) { console.warn('restore failed', e) }
    await kvSet('collections', collections); await kvSet('srsStats', stats)
    set({ cards, collections, stats })
  },
  reset: () => set({ cards: {}, collections: [], stats: emptyStats }),
}))
