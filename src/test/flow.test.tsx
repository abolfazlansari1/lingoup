import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'
import type { Exercise } from '@/types'

const captured: { ex: Exercise[] } = { ex: [] }
vi.mock('@/features/lessons/generate', async (orig) => {
  const m = await orig<typeof import('@/features/lessons/generate')>()
  return { ...m, generateExercises: (l: Parameters<typeof m.generateExercises>[0]) => { const r = m.generateExercises(l); captured.ex = r; return r } }
})
vi.mock('@/utils/speech', async (orig) => {
  const m = await orig<typeof import('@/utils/speech')>()
  return { ...m, speak: () => true, cancelSpeech: () => {} }
})

import App from '@/app/App'
import { useApp } from '@/store/useApp'
import { useVocab } from '@/store/useVocab'
import { kvGet } from '@/database/db'
import type { Profile, Progress } from '@/types'

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }))
const clickText = (text: string, last = false) => {
  const all = screen.getAllByRole('button').filter((b) => b.textContent?.trim() === text)
  expect(all.length, `button "${text}"`).toBeGreaterThan(0)
  fireEvent.click(last ? all[all.length - 1] : all[0])
}

function solve(ex: Exercise) {
  switch (ex.type) {
    case 'mc': case 'fill': clickText(ex.options[ex.answer]); break
    case 'tf': clickText(ex.isTrue ? 'درست' : 'نادرست'); break
    case 'build': for (const t of ex.answer) clickText(t, true); break
    case 'match': for (const [en, fa] of ex.pairs) { clickText(en); clickText(fa) } break
    case 'speak': fireEvent.change(screen.getByPlaceholderText('Type the sentence'), { target: { value: ex.en } }); break
    case 'type': fireEvent.change(screen.getByPlaceholderText('Type your answer'), { target: { value: ex.answer } }); break
  }
}

beforeAll(() => { localStorage.clear() })

// Re-mounting App each time also proves state is restored from IndexedDB (like reopening the app).
async function openApp() {
  render(<App />)
  await waitFor(() => screen.getByRole('button', { name: 'مسیر' }), { timeout: 6000 })
}

describe('LingoUp end-to-end (jsdom)', () => {
  it('runs onboarding and persists the profile', async () => {
    render(<App />)
    await waitFor(() => screen.getByRole('button', { name: 'شروع کنیم' }), { timeout: 4000 })
    click('شروع کنیم')
    await waitFor(() => screen.getByText('مکالمه روزمره'))
    fireEvent.click(screen.getByText('مکالمه روزمره').closest('button')!)
    click('ادامه')
    await waitFor(() => screen.getByText('کاملاً مبتدی'))
    fireEvent.click(screen.getByText('کاملاً مبتدی').closest('button')!)
    click('ادامه')
    await waitFor(() => screen.getByText('روزی چقدر وقت داری؟'))
    click('ادامه')
    await waitFor(() => screen.getByText('به چه چیزهایی علاقه داری؟'))
    click('رد کردن')
    await waitFor(() => screen.getByLabelText('نام یا نام مستعار'))
    expect((screen.getByRole('button', { name: 'ساخت مسیر' }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.change(screen.getByLabelText('نام یا نام مستعار'), { target: { value: 'ابوالفضل' } })
    click('ساخت مسیر')
    await waitFor(() => screen.getByText('ابوالفضل'), { timeout: 8000 })
    const saved = await kvGet<Profile>('profile')
    expect(saved?.name).toBe('ابوالفضل')
    expect(saved?.level).toBe('pre-a1')
    expect(saved?.goal).toBe('conversation')
  }, 20000)

  it('wrong answer costs a heart and re-queues the exercise; perfect run awards XP and persists', async () => {
    await openApp()
    click('مسیر')
    await waitFor(() => screen.getByLabelText(/سلام کردن - باز/), { timeout: 4000 })
    fireEvent.click(screen.getByLabelText(/سلام کردن - باز/))
    click('شروع درس')
    await waitFor(() => screen.getByRole('button', { name: 'بررسی' }), { timeout: 4000 })
    const total = captured.ex.length
    expect(total).toBeGreaterThanOrEqual(10)

    // first exercise is a multiple-choice: answer wrongly on purpose
    const first = captured.ex[0]
    expect(first.type).toBe('mc')
    if (first.type !== 'mc') return
    const wrong = first.options[(first.answer + 1) % first.options.length]
    clickText(wrong); click('بررسی')
    await waitFor(() => screen.getByText('جواب درست'))
    expect(useApp.getState().progress.hearts).toBe(4)
    click('ادامه')

    // solve everything that follows, including the re-queued first exercise at the end
    const queue = [...captured.ex.slice(1), first]
    for (const ex of queue) {
      await waitFor(() => { if (!document.querySelector(`[data-ex-id="${ex.id}"]`)) throw new Error('exercise not shown yet') }, { timeout: 4000 })
      await waitFor(() => screen.getByRole('button', { name: 'بررسی' }), { timeout: 4000 })
      solve(ex)
      click('بررسی')
      try { await waitFor(() => screen.getByText('آفرین! درسته')) } catch (e) { console.log('FAILED EX', JSON.stringify(ex), '\nDOM:', document.body.textContent?.slice(0, 600)); throw e }
      click('ادامه')
    }
    await waitFor(() => screen.getByText('درس تمام شد!'), { timeout: 4000 })
    const p = useApp.getState().progress
    const lessonId = Object.keys(p.completed)[0]
    expect(lessonId).toBe('pre-a1-u1-l1')
    expect(p.completed[lessonId].perfect).toBe(false) // one mistake was made
    expect(p.xp).toBe(10 + (total - 1)) // 10 base + first-try-correct (all but the retried one), no perfect bonus
    expect(p.gems).toBe(5)
    expect(p.streak).toBe(1)
    expect(p.hearts).toBe(4)
    const persisted = await kvGet<Progress>('progress')
    expect(persisted?.xp).toBe(p.xp)
    expect(persisted?.completed[lessonId]).toBeTruthy()
    click('ادامه')
  }, 60000)

  it('unlocks the next lesson after completion', async () => {
    await openApp()
    click('مسیر')
    await waitFor(() => screen.getByLabelText(/معرفی خودم - باز/), { timeout: 4000 })
    expect(screen.getByLabelText(/اعداد ۱ تا ۵ - قفل/)).toBeTruthy()
  })

  it('saves vocabulary, persists it, and schedules a review (SM-2)', async () => {
    await openApp()
    click('واژگان')
    await waitFor(() => screen.getByRole('tab', { name: 'همه واژه‌ها' }), { timeout: 4000 })
    fireEvent.click(screen.getByRole('tab', { name: 'همه واژه‌ها' }))
    await waitFor(() => screen.getAllByLabelText('ذخیره واژه'))
    fireEvent.click(screen.getAllByLabelText('ذخیره واژه')[0])
    await waitFor(() => expect(Object.keys(useVocab.getState().cards)).toHaveLength(1))
    const id = Object.keys(useVocab.getState().cards)[0]

    // simulate closing and reopening the app: wipe memory state, reload from IndexedDB
    useVocab.setState({ cards: {} })
    await useVocab.getState().load()
    expect(useVocab.getState().cards[id]).toBeTruthy()

    fireEvent.click(screen.getByRole('tab', { name: 'مرور امروز' }))
    await waitFor(() => screen.getByRole('button', { name: /شروع مرور/ }))
    click(/شروع مرور/)
    await waitFor(() => screen.getByRole('button', { name: 'نمایش پاسخ' }))
    click('نمایش پاسخ')
    fireEvent.click(screen.getByRole('button', { name: /خوب/ }))
    await waitFor(() => screen.getByText('مرور تمام شد!'))
    const c = useVocab.getState().cards[id]
    expect(c.reviews).toBe(1)
    expect(c.interval).toBe(1)
    expect(c.due).toBeGreaterThan(Date.now())
  }, 20000)

  it('backup export → reset → import restores progress, profile and vocabulary', async () => {
    const before = useApp.getState().exportData()
    const json = JSON.parse(JSON.stringify(before))
    await useApp.getState().resetAll()
    expect(useApp.getState().profile).toBeNull()
    expect(Object.keys(useVocab.getState().cards)).toHaveLength(0)
    const ok = await useApp.getState().importData(json)
    expect(ok).toBe(true)
    expect(useApp.getState().progress.xp).toBe(before.progress.xp)
    expect(useApp.getState().profile?.name).toBe('ابوالفضل')
    expect(Object.keys(useVocab.getState().cards)).toHaveLength(1)
    expect(await useApp.getState().importData({ nope: true })).toBe(false)
  })
})
