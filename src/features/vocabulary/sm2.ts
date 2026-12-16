import type { SrsCard } from '@/types'

export const DAY = 86400000
export type Rating = 'again' | 'hard' | 'good' | 'easy'
export const ratingQuality: Record<Rating, number> = { again: 1, hard: 3, good: 4, easy: 5 }

export const newCard = (id: string, now = Date.now()): SrsCard => ({
  id, ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now, last: null, reviews: 0, learned: false, addedAt: now,
})

/** SM-2 inspired scheduler: quality 1 (again) .. 5 (easy). Failed cards come back in 10 minutes. */
export function schedule(card: SrsCard, rating: Rating, now = Date.now()): SrsCard {
  const q = ratingQuality[rating]
  let { interval, reps, lapses } = card
  let due: number
  if (q < 3) {
    reps = 0; interval = 1; lapses += 1
    due = now + 10 * 60000
  } else {
    if (reps === 0) interval = 1
    else if (reps === 1) interval = 6
    else interval = Math.max(1, Math.round(interval * card.ease * (q === 3 ? 0.6 : q === 5 ? 1.3 : 1)))
    reps += 1
    due = now + interval * DAY
  }
  const ease = Math.max(1.3, card.ease + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
  return { ...card, ease, interval, reps, lapses, due, last: now, reviews: card.reviews + 1 }
}

export const isDue = (c: SrsCard, now = Date.now()) => !c.learned && c.reviews > 0 && c.due <= now
export const isNew = (c: SrsCard) => !c.learned && c.reviews === 0
export const isDifficult = (c: SrsCard) => !c.learned && c.reviews > 0 && (c.ease < 2.0 || c.lapses >= 2)
export const isMastered = (c: SrsCard) => c.learned || c.interval >= 21

export function previewLabel(card: SrsCard, rating: Rating): string {
  const next = schedule(card, rating, 0)
  if (rating === 'again') return '۱۰ دقیقه'
  const n = new Intl.NumberFormat('fa-IR').format(next.interval)
  return `${n} روز`
}
