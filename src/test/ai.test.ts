import { afterEach, describe, expect, it, vi } from 'vitest'
import { AI_ENDPOINT, AI_MODELS, AiError, askLino, buildAiMessages, buildChatHistory, buildSystemPrompt, cleanAiText, conversationTopics, parseAiReply, type AiLearner } from '@/utils/ai'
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
    expect(sys).toContain('USER=سارا')
    expect(sys).toContain('LEVEL=A2')
    expect(sys).toContain('DUE_WORDS=7')
    expect(sys).toContain('CURRENT_LESSON=At the café')
    expect(sys).toContain('به فارسی پاسخ بده')
  })

  it('keeps the system message inside the proxy 12-message window', () => {
    const history = Array.from({ length: 12 }, (_, i) => ({ role: (i % 2 ? 'user' : 'assistant') as 'user' | 'assistant', content: `msg${i}` }))
    const out = buildAiMessages(history, learner)
    expect(out).toHaveLength(11)
    expect(out[0].role).toBe('system')
    expect(out[0].content).toContain('EARLIER_CHAT')
    expect(out[1].content).toBe('msg2')
    expect(out.at(-1)?.content).toBe('msg11')
  })

  it('always puts the just-sent message last in the AI history', () => {
    const turns = [
      { role: 'me' as const, fa: 'سلام' },
      { role: 'lino' as const, fa: 'سلام! حالت چطور است؟' },
    ]
    const history = buildChatHistory(turns, 'معنی journey چیه؟')
    expect(history).toHaveLength(3)
    expect(history.at(-1)).toEqual({ role: 'user', content: 'معنی journey چیه؟' })
    expect(history[1].role).toBe('assistant')
  })

  it('keeps a longer conversation inside the window by summarising older turns', () => {
    const history = Array.from({ length: 30 }, (_, i) => ({ role: (i % 2 ? 'user' : 'assistant') as 'user' | 'assistant', content: `msg${i}` }))
    const out = buildAiMessages(history, learner)
    expect(out).toHaveLength(11)
    expect(out[0].role).toBe('system')
    expect(out[0].content).toContain('msg14')
    expect(out[1].content).toBe('msg20')
    expect(out.at(-1)?.content).toBe('msg29')
  })

  it('uses topics the learner mentioned earlier in the chat', () => {
    const sys = buildSystemPrompt({ ...learner, recentTopics: ['سفر', 'غذا و رستوران'] })
    expect(sys).toContain('CONVERSATION_TOPICS=سفر | غذا و رستوران')
    expect(sys).toContain('همین گفتگو')
  })

  it('separates an English practice line from the Persian explanation', () => {
    const reply = parseAiReply('جملهات خیلی نزدیک بود. فقط مصرف فعل را عوض کن.\nEN: I have lived here for two years.')
    expect(reply.fa).toBe('جملهات خیلی نزدیک بود. فقط مصرف فعل را عوض کن.')
    expect(reply.en).toBe('I have lived here for two years.')
  })

  it('flattens numbered lists into plain Persian prose', () => {
    const raw = '1. یادگیری زبان ساده است.\n2. تمرین مداوم کمک میکند.\n3. هر روز یک قدم جلو برو.'
    const clean = cleanAiText(raw)
    expect(clean).not.toMatch(/\d+\./)
    expect(clean).toContain('یادگیری زبان ساده است. تمرین مداوم کمک میکند.')
  })

  it('includes rich learner identity, goal and conversation topics in the prompt', () => {
    const rich: AiLearner = { ...learner, goal: 'travel', goalLabel: 'سفر', goalHint: 'فرودگاه، هتل، رستوران',
      interests: ['سفر', 'غذا'], totalXp: 820, hearts: 4, gems: 12, lessonsDone: 7, lessonsTotal: 31,
      accuracyPct: 76, weakGrammar: ['present-perfect'], podcastsDone: 2, booksRead: 1 }
    const sys = buildSystemPrompt(rich)
    expect(sys).toContain('GOAL=سفر')
    expect(sys).toContain('INTERESTS=سفر، غذا')
    expect(sys).toContain('LESSONS=7/31')
    expect(sys).toContain('QUIIZ_ACCURACY'.replace('QUIIZ','QUIZ') + '=76%')
    expect(sys).toContain('WEAK_GRAMMAR=present-perfect')
    expect(sys).toContain('at the airport check-in')
    expect(conversationTopics(rich)).toContain('gentle practice on present-perfect')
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
