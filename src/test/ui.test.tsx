import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Mixed } from '@/components/Mixed'
import { speechRate } from '@/utils/speech'
import { maybeRemind, reminderBody } from '@/utils/notifications'
import { useUi } from '@/store/useUi'

describe('Persian mixed text rendering', () => {
  it('isolates an English sentence as one LTR run so its word order stays intact', () => {
    render(<Mixed text={'مثال: He works. She watches TV.'} />)
    const ltr = document.querySelectorAll('bdi[dir="ltr"]')
    expect(ltr).toHaveLength(1)
    expect(ltr[0].textContent).toBe('He works. She watches TV.')
    expect(screen.getByText(/مثال:/)).toBeTruthy()
  })

  it('keeps parenthesised forms and slashes inside a single run', () => {
    render(<Mixed text={'با do not (don’t) و it/she/he'} />)
    const ltr = [...document.querySelectorAll('bdi[dir="ltr"]')].map((n) => n.textContent)
    expect(ltr).toContain('do not (don’t)')
    expect(ltr).toContain('it/she/he')
  })

  it('turns a Persian comma used between English words into an English comma', () => {
    render(<Mixed text={'از however، therefore استفاده کن'} />)
    expect(screen.getByText(/however, therefore/)).toBeTruthy()
  })

  it('renders authored newlines as line breaks', () => {
    const { container } = render(<Mixed text={'جمله اول.\nمثال: I go.'} />)
    expect(container.querySelectorAll('br')).toHaveLength(1)
  })
})

describe('speech preferences', () => {
  beforeEach(() => localStorage.clear())

  it('uses a natural default and clamps out-of-range saved values', () => {
    expect(speechRate()).toBe(1)
    localStorage.setItem('lingoup.settings', JSON.stringify({ assistantRate: 9 }))
    expect(speechRate()).toBe(1.3)
    localStorage.setItem('lingoup.settings', JSON.stringify({ assistantRate: 0.1 }))
    expect(speechRate()).toBe(0.7)
  })
})

describe('daily reminder', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.stubGlobal('Notification', class {
      static permission = 'granted'
      constructor(_title: string, _opts?: unknown) { /* captured below */ }
    })
  })

  it('builds a relevant reminder from the learner state', () => {
    const text = reminderBody({ name: 'آرش', streak: 6, dueWords: 9, goalLabel: 'مکالمه روزمره', dailyXp: 10, targetXp: 40 })
    expect(text).toContain('آرش')
    expect(text).toContain('10 از 40')
    expect(text).toContain('9 کلمه')
    expect(text).toContain('مکالمه روزمره')
    expect(text).toContain('استریک 6')
  })

  it('notifies at most once per day and never when the goal is done', () => {
    const seen: string[] = []
    vi.stubGlobal('Notification', class {
      static permission = 'granted'
      constructor(title: string) { seen.push(title) }
    })
    vi.useFakeTimers()
    const after = new Date(); after.setHours(23, 0, 0, 0)
    vi.setSystemTime(after)
    maybeRemind(19, () => false)
    maybeRemind(19, () => false)
    expect(seen).toHaveLength(1)
    maybeRemind(19, () => true)
    expect(seen).toHaveLength(1)
    vi.useRealTimers()
  })
})

describe('in-app back navigation', () => {
  it('returns to the previous screen instead of leaving the app', () => {
    const ui = useUi.getState()
    ui.setTab('home'); useUi.setState({ previous: [], assistantOpen: false, exploreView: 'home' })
    ui.goExplore('grammar')
    expect(useUi.getState().exploreView).toBe('grammar')
    expect(useUi.getState().back()).toBe(true)
    expect(useUi.getState().exploreView).toBe('home')
    useUi.getState().setTab('vocab')
    expect(useUi.getState().tab).toBe('vocab')
    expect(useUi.getState().back()).toBe(true)
    expect(useUi.getState().tab).toBe('home')
  })

  it('closes the assistant first and never exits at the root', () => {
    useUi.setState({ tab: 'home', exploreView: 'home', previous: [], assistantOpen: false })
    useUi.getState().openAssistant()
    expect(useUi.getState().back()).toBe(true)
    expect(useUi.getState().assistantOpen).toBe(false)
    expect(useUi.getState().back()).toBe(false)
  })
})
