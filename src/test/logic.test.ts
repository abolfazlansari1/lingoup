import { describe, expect, it } from 'vitest'
import { assistantLines as L } from '@/data/assistant/lines'
import { vocabWords } from '@/data/vocabulary/words'
import { grammarTopics } from '@/data/grammar/topics'
import { books } from '@/data/books/library'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { allLessons } from '@/data/curriculum'
import { initialAssistantState, openingReply, respond, type AssistantContext } from '@/features/assistant/engine'
import { pronounceList, quizSize } from '@/features/assistant/script'
import {
  achievementStats, achievements, leagueFor, leagueTiers, missionProgress, todaysMissions, weeklyChallenge, weeklyXp,
} from '@/data/gamification'
import { EMPTY_DAILY, defaultProgress, normalizeProgress, weekKey } from '@/store/useApp'
import { todayKey } from '@/utils/format'
import { STREAK_SAVE_HOUR, reminderBody, streakBody } from '@/utils/notifications'
import type { Progress } from '@/types'

function ctx(patch: Partial<AssistantContext> = {}): AssistantContext {
  return {
    name: 'سارا', level: 'a1', dailyMinutes: 10, dailyXp: 0, targetXp: 40, streak: 2,
    dueWords: 3, newWords: 2, currentLesson: allLessons[0], state: initialAssistantState, ...patch,
  }
}

describe('Lino assistant engine', () => {
  it('greets, answers small talk and opens with actions', () => {
    const open = openingReply(ctx())
    expect([L.greetingMorning, L.greetingDay, L.greetingEvening]).toContain(open.fa)
    expect(open.actions?.some((a) => a.kind === 'navigate' && a.value === 'path')).toBe(true)
    // A plain greeting answers with the time-of-day opening line (evening line does not mention Lino by name).
    expect(respond('سلام', ctx()).fa).toBe(open.fa)
    expect(respond('تو کی هستی؟', ctx()).fa).toBe(L.whoAmI)
    expect(respond('چه کارهایی بلدی؟', ctx()).fa).toBe(L.help)
    expect(respond('ممنون', ctx()).fa).toBe(L.thanks)
    expect(respond('خداحافظ', ctx()).fa).toBe(L.goodbye)
    expect([L.motivate1, L.motivate2, L.motivate3]).toContain(respond('بی انگیزه‌ام', ctx()).fa)
  })

  it('teaches words, explains grammar and recommends real content', () => {
    const word = vocabWords[0]
    const t = respond(`معنی ${word.en} چیه؟`, ctx())
    expect(t.fa).toContain(word.fa)
    expect(t.speak).toBe(word.en)
    expect(t.en).toBe(word.example)

    // The learner often wraps the word in a sentence; the lookup must still find it.
    const neighbour = vocabWords.find((w) => w.en === 'neighbor')!
    for (const phrase of ['کلمهٔ neighbor یعنی چی؟', 'یعنی neighbor چی میشه', 'ترجمه neighbor', 'معنی neighbor']) {
      const r = respond(phrase, ctx())
      expect(r.fa, phrase).toContain(neighbour.fa)
      expect(r.speak, phrase).toBe('neighbor')
    }
    // Persian → English lookup and an honest "not found" for unknown words.
    const faWord = vocabWords[0]
    expect(respond(`معنی ${faWord.fa} به انگلیسی چیه؟`, ctx()).speak).toBe(faWord.en)
    expect(respond('معنی zzzzq چیه؟', ctx()).fa).toBe(L.wordNotFound)

    const g = grammarTopics.find((x) => x.id === 'present-simple')!
    const gr = respond('حال ساده رو توضیح بده', ctx())
    expect(gr.fa).toContain(g.title)
    expect(gr.speak).toBe(g.examples[0][0])

    const ep = podcastEpisodes.find((e) => e.level === 'a1')!
    expect(respond('یه پادکست پیشنهاد بده', ctx()).fa).toContain(ep.titleFa)

    const bk = books.find((b) => b.level === 'a1')!
    expect(respond('یه کتاب داستان پیشنهاد بده', ctx()).fa).toContain(bk.titleFa)

    const plan = respond('برنامه امروز چیه؟', ctx())
    expect(plan.fa).toContain(allLessons[0].title)
    expect(plan.fa).toContain(L.duePlan)

    const empty = respond('برنامه امروز چیه؟', ctx({ currentLesson: null, dueWords: 0, newWords: 0 }))
    expect(empty.fa).toBe(L.planEmpty)
  })

  it('switches theme via a reply effect', () => {
    expect(respond('حالت شب رو روشن کن', ctx()).effect).toBe('dark')
    expect(respond('حالت روشن', ctx()).effect).toBe('light')
  })

  it('runs a 5-question quiz and awards XP', () => {
    let c = ctx()
    let r = respond('امتحانم کن', c)
    expect(r.state?.mode).toBe('quiz')
    for (let step = 0; step < quizSize; step++) {
      const word = vocabWords.find((w) => w.en === r.speak)!
      expect(r.actions!.map((a) => a.label)).toContain(word.fa)
      expect(r.fa).toContain(`«${word.en}»`)
      r = respond(word.fa, { ...c, state: r.state! })
    }
    expect(r.award).toEqual({ key: 'assistant-quiz', pct: 100, xp: 10 })
    expect(r.state?.mode).toBe('idle')
    expect(r.fa).toContain('۵ از ۵')
  })

  it('runs a five-turn English conversation', () => {
    let c = ctx()
    let r = respond('بیا مکالمه کنیم', c)
    expect(r.state?.mode).toBe('conversation')
    expect(r.speak).toBeTruthy()
    const answers = ['My name is Ali', 'I am from Tehran', 'because I love travel', 'I like reading books', 'I feel good']
    for (const a of answers) r = respond(a, { ...c, state: r.state! })
    expect(r.award).toEqual({ key: 'assistant-conversation', pct: 100, xp: 15 })
    expect(r.state?.mode).toBe('idle')
  })

  it('runs pronunciation practice with honest text comparison', () => {
    let c = ctx()
    let r = respond('تمرین تلفظ', c)
    expect(r.state?.mode).toBe('pronounce')
    expect(r.speak).toBe(pronounceList[0])
    r = respond(pronounceList[0], { ...c, state: r.state! })
    expect(r.fa).toContain(L.pronounceGreat)
    expect(r.speak).toBe(pronounceList[1])
    r = respond('نمی‌تونم', { ...c, state: r.state! })
    expect(r.fa).toContain(L.pronounceUnsupported)
  })

  it('falls back gently on unknown input', () => {
    const r = respond('qwerty zxcv', ctx())
    expect([L.fallback1, L.fallback2]).toContain(r.fa)
    expect(r.actions?.length).toBeGreaterThan(0)
  })
})

describe('gamification rules', () => {
  const day = todayKey()
  const base = (patch: Partial<Progress> = {}): Progress => ({ ...defaultProgress, daily: { [day]: { ...EMPTY_DAILY, xp: 30, lessons: 1, reviews: 4, podcasts: 1 } }, ...patch })

  it('tracks daily missions and their rewards', () => {
    const missions = todaysMissions(10)
    expect(missions.map((m) => m.metric)).toEqual(['lessons', 'reviews', 'listen', 'goal'])
    const stats = base().daily[day]
    expect(missionProgress(missions[0], stats)).toBe(1)
    expect(missionProgress(missions[2], stats)).toBe(1)
    expect(missions[3].target).toBe(40)
    for (const m of missions) expect(m.reward.xp || m.reward.gems).toBeTruthy()
  })

  it('counts weekly XP only for the last seven days', () => {
    const p = base({ dailyXp: { [day]: 50, '2000-01-01': 9999 } })
    expect(weeklyXp(p)).toBe(50)
    expect(weeklyXp(base({ dailyXp: { [day]: weeklyChallenge.target } }))).toBe(weeklyChallenge.target)
  })

  it('builds a deterministic, sorted league with promotion and demotion', () => {
    const p = base({ dailyXp: { [day]: 400 } })
    const a = leagueFor(p, '2026-W01')
    const b = leagueFor(p, '2026-W01')
    expect(a.board).toEqual(b.board)
    expect(a.tier.id).toBe('gold')
    expect(a.board.map((x) => x.xp)).toEqual([...a.board.map((x) => x.xp)].sort((x, y) => y - x))
    expect(a.rank).toBe(a.board.findIndex((x) => x.me) + 1)
    expect(a.promote).toBe(a.rank <= 3)
    expect(leagueTiers[0].min).toBe(0)
    const top = leagueFor(base({ dailyXp: { [day]: 2000 } }), '2026-W02')
    expect(top.tier.id).toBe('diamond')
    expect(top.nextTier).toBeNull()
  })

  it('computes achievement progress from real activity', () => {
    const fresh = achievementStats(defaultProgress, {})
    expect(fresh.unlocked).toBe(0)
    expect(fresh.total).toBe(achievements.length)
    const busy = achievementStats(base({ xp: 1200, streak: 8, speakingAttempts: 12, assistantMessages: 16 }), {})
    const done = new Set(busy.list.filter((a) => a.done).map((a) => a.id))
    for (const id of ['xp-1000', 'streak-7', 'speaker-10', 'assistant-15']) expect(done.has(id), id).toBe(true)
  })

  it('normalizes old or partial progress records', () => {
    const old = { xp: 25, gems: 3, streak: 2 } as unknown as Partial<Progress>
    const p = normalizeProgress(old)
    expect(p.xp).toBe(25)
    expect(p.daily).toEqual({})
    expect(p.claimedMissions).toEqual({ date: '', ids: [] })
    expect(p.podcasts).toEqual({})
    expect(p.books).toEqual({})
    expect(p.claimedWeekly).toEqual([])
    expect(p.streakFreezes).toBe(0)
    expect(p.accuracy).toEqual({ correct: 0, total: 0 })
    expect(weekKey(new Date('2026-01-08T12:00:00'))).toBe('2026-W02')
  })
})

describe('reminder messages', () => {
  it('builds a relevant daily reminder', () => {
    const body = reminderBody({ name: 'سارا', dailyXp: 10, targetXp: 40, dueWords: 5, streak: 3, goalLabel: 'سفر' })
    expect(body).toContain('سارا')
    expect(body).toContain('10 از 40')
    expect(body).toContain('5 کلمه')
    expect(body).toContain('سفر')
  })
  it('warns four hours before the streak breaks with the missing XP', () => {
    expect(STREAK_SAVE_HOUR).toBe(20)
    const body = streakBody({ name: 'سارا', streak: 7, dailyXp: 25, targetXp: 40 })
    expect(body).toContain('۴ ساعت')
    expect(body).toContain('7')
    expect(body).toContain('15 امتیاز')
  })
})
