import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_ENDPOINT, AI_MODELS, AiError, askLino, buildAiMessages, buildSystemPrompt, cleanAiText, type AiLearner } from '@/utils/ai'
import { defaultSettings } from '@/store/useApp'

const learner: AiLearner = {
  name: 'سارا', level: 'a2', dailyMinutes: 10, dailyXp: 20, targetXp: 40,
  streak: 5, dueWords: 7, newWords: 2, lessonTitle: 'At the café',
}

afterEach(() => { vi.unstubAllGlobals() })

describe('Lino AI client', () => {
  it('defaults are online with a valid model and endpoint', () => {
    expect(defaultSettings.aiEnabled).toBe(true)
    expect(AI_MODELS).toContain(defaultSettings.aiModel)
    expect(defaultSettings.aiEndpoint).toBe(AI_ENDPOINT)
    expect(defaultSettings.aiToken.length).toBeGreaterThan(10)
  })

  it('system prompt carries the learner context and Persian-only instruction', () => {
    const sys = buildSystemPrompt(learner)
    expect(sys).toContain('NAME=سارا')
    expect(sys).toContain('LEVEL=A2')
    expect(sys).toContain('DUE_WORDS=7')
    expect(sys).toContain('CURRENT_LESSON=At the café')
    expect(sys).toContain('به فارسی پاسخ بده')
  })

  it('keeps only recent turns and puts the system message first', () => {
    const history = Array.from({ length: 12 }, (_, i) => ({ role: (i % 2 ? 'user' : 'assistant') as 'user' | 'assistant', content: `msg${i}` }))
    const out = buildAiMessages(history, learner)
    expect(out).toHaveLength(9)
    expect(out[0].role).toBe('system')
    expect(out[1].content).toBe('msg4')
    expect(out.at(-1)?.content).toBe('msg11')
  })

  it('flattens numbered lists into plain Persian prose', () => {
    const raw = '1. یادگیری زبان ساده است.\n2. تمرین مداوم کمک میکند.\n3. هر روز یک قدم جلو برو.'
    const clean = cleanAiText(raw)
    expect(clean).not.toMatch(/\d+\./)
    expect(clean).toContain('یادگیری زبان ساده است. تمرین مداوم کمک میکند.')
  })

  it('posts to the proxy with a client token, never an upstream key', async () => {
    let init: RequestInit | undefined
    vi.stubGlobal('fetch', vi.fn(async (_url: string, o: RequestInit) => {
      init = o
      return new Response(JSON.stringify({ content: 'سلام!', model: 'gpt-4o-mini' }), { status: 200 })
    }))
    const answer = await askLino([{ role: 'user', content: 'سلام' }], learner)
    expect(answer).toBe('سلام!')
    const headers = init?.headers as Record<string, string>
    expect(headers['x-lingoup-token']).toBe(defaultSettings.aiToken)
    expect(JSON.stringify(init?.body ?? '')).not.toContain('1xai-')
  })

  it('surfaces proxy errors as a friendly Persian failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ error: 'rate limited' }), { status: 429 })))
    await expect(askLino([{ role: 'user', content: 'سلام' }], learner)).rejects.toBeInstanceOf(AiError)
  })

  it('falls back to the offline engine when the network call fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => { throw new Error('offline') }))
    await expect(askLino([{ role: 'user', content: 'سلام' }], learner)).rejects.toThrow('اتصال برقرار نشد')
  })
})
