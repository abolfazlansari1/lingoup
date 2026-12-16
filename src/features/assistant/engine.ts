import type { AssistantReply, AssistantState, CefrLevel, Lesson } from '@/types'
import { assistantLines as L } from '@/data/assistant/lines'
import { vocabWords } from '@/data/vocabulary/words'
import { grammarTopics } from '@/data/grammar/topics'
import { books } from '@/data/books/library'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { compareSpeech, normWords } from '@/utils/speech'
import { convSteps, pronounceList, quizSize, S } from './script'

export interface AssistantContext {
  name: string
  level: CefrLevel
  dailyMinutes: number
  dailyXp: number
  targetXp: number
  streak: number
  dueWords: number
  newWords: number
  currentLesson: Lesson | null
  state: AssistantState
}

export const initialAssistantState: AssistantState = { mode: 'idle', step: 0, score: 0, topic: '' }

export const defaultActions = [
  { label: 'امتحانم کن', kind: 'prompt' as const, value: 'امتحانم کن' },
  { label: 'مکالمه انگلیسی', kind: 'prompt' as const, value: 'بیا مکالمه کنیم' },
  { label: 'برنامه امروز', kind: 'prompt' as const, value: 'برنامه امروز چیه؟' },
  { label: 'یه کلمه یادم بده', kind: 'prompt' as const, value: 'یه کلمه یادم بده' },
]

function seededShuffle<T>(arr: T[], seed: string): T[] {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) }
  const rnd = () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

function normalize(s: string) {
  return s.toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/[ًٌٍَُِّْ]/g, '').replace(/[؟?!.,،:؛"']/g, ' ').replace(/\s+/g, ' ').trim()
}

export function openingReply(ctx: AssistantContext): AssistantReply {
  const hour = new Date().getHours()
  const line = hour < 12 ? L.greetingMorning : hour < 19 ? L.greetingDay : L.greetingEvening
  return {
    fa: line,
    actions: ctx.currentLesson
      ? [{ label: `ادامه درس: ${ctx.currentLesson.title}`, kind: 'navigate', value: 'path' }, ...defaultActions.slice(0, 3)]
      : defaultActions,
  }
}

export function respond(raw: string, ctx: AssistantContext): AssistantReply {
  const input = raw.trim()
  const text = normalize(input)
  if (!text) return { fa: L.fallback2, actions: defaultActions }

  // ---- Active modes first ----
  if (ctx.state.mode === 'quiz') return quizTurn(text, ctx)
  if (ctx.state.mode === 'conversation') return conversationTurn(text, ctx)
  if (ctx.state.mode === 'pronounce') return pronounceTurn(text, ctx)

  // ---- Small talk ----
  if (/^(سلام|درود|صبح بخیر|عصر بخیر|شب بخیر|hi|hello|hey)\b/.test(text) || /^(سلام|درود)$/.test(text)) {
    return { fa: openingReply(ctx).fa, actions: defaultActions }
  }
  if (/حال(ت| شما)? چطور|چطوری|خوبی|how are you/.test(text)) return { fa: L.howAreYou, actions: defaultActions }
  if (/اسم(ت| شما)? چیه|کی هستی|تو کی|who are you|چیکاره/.test(text)) return { fa: L.whoAmI, actions: defaultActions }
  if (/ممنون|مرسی|سپاس|thanks|thank you/.test(text)) return { fa: L.thanks, actions: defaultActions }
  if (/خداحافظ|بای|فعلا|goodbye|bye/.test(text)) return { fa: L.goodbye }
  if (/چه کار|چیکار|کمک|راهنما|help|چی بلدی/.test(text)) {
    return { fa: L.help, actions: [
      { label: 'امتحان سریع', kind: 'prompt', value: 'امتحانم کن' },
      { label: 'مکالمه', kind: 'prompt', value: 'بیا مکالمه کنیم' },
      { label: 'گرامر حال ساده', kind: 'prompt', value: 'حال ساده رو توضیح بده' },
      { label: 'تلفظ', kind: 'prompt', value: 'تمرین تلفظ' },
    ] }
  }
  if (/انگیزه|بی انگیزه|خسته ام|خسته‌ام|حوصله ندارم|motivat/.test(text)) {
    const pick = [L.motivate1, L.motivate2, L.motivate3][Math.floor(Math.random() * 3)]
    return { fa: pick, actions: [
      { label: 'بریم درس بعدی', kind: 'navigate', value: 'path' },
      { label: 'یه استراحت کوتاه با پادکست', kind: 'navigate', value: 'podcasts' },
    ] }
  }
  if (/حالت شب|تم تاریک|دارک|dark mode|شب بشه/.test(text)) return { fa: L.themeDark, effect: 'dark' }
  if (/حالت روشن|تم روشن|light mode|روشن بشه/.test(text)) return { fa: L.themeLight, effect: 'light' }

  // ---- Start activities ----
  if (/امتحان|آزمون|کوییز|quiz|تست/.test(text)) return startQuiz(ctx)
  if (/مکالمه|گفتگو|conversation|صحبت کنیم|چت کنیم/.test(text)) return startConversation(ctx)
  if (/تلفظ|pronounc|تکرار کنم|تمرین صدا/.test(text)) return startPronounce(ctx)

  // ---- Word of the day / teach me a word ----
  if (/کلمه|واژه|لغت/.test(text) && /یادم بده|یاد بده|جدید|امروز|یاد بگیرم/.test(text)) return teachRandomWord(ctx)

  // ---- Translate / meaning ----
  const m = text.match(/(?:معنی|یعنی|ترجمه|translate|meaning of)\s+(.+?)(?:\s+(?:چیه|چیست|چیه|چی|به انگلیسی|به فارسی|چی میشه|چی می‌شه|میشه|می‌شه))?$/)
  if (m || /چی میشه|چی می‌شه|به انگلیسی چی/.test(text)) {
    // The word may sit after the keyword («معنی neighbor») or before it («کلمهٔ neighbor یعنی چی»).
    const candidates = [extractQuery(m?.[1] ?? ''), extractQuery(text)].filter(Boolean)
    const query = candidates.find((c) => findWord(c)) ?? candidates[0] ?? ''
    const word = findWord(query)
    if (word) {
      return {
        fa: S.translate(word),
        en: word.example,
        speak: word.en,
        speakLang: 'en',
        actions: [
          { label: 'توی واژگان ذخیره‌اش کن', kind: 'navigate', value: 'vocab' },
          { label: 'یک کلمه دیگر', kind: 'prompt', value: 'یه کلمه یادم بده' },
        ],
      }
    }
    if (query) return { fa: L.wordNotFound, actions: defaultActions }
    return { fa: L.translateHelp, actions: defaultActions }
  }

  // ---- Grammar ----
  if (/گرامر|دستور|زمان|جمله سازی|توضیح بده|فرق/.test(text)) {
    const g = findGrammar(text)
    if (g) {
      return {
        fa: S.grammar(g),
        en: g.examples[0][0],
        speak: g.examples[0][0],
        speakLang: 'en',
        actions: [
          { label: 'تمرین کامل این مبحث', kind: 'navigate', value: 'grammar' },
          { label: 'یک مثال دیگر', kind: 'prompt', value: `درباره ${g.titleEn} توضیح بده` },
          { label: 'امتحان سریع', kind: 'prompt', value: 'امتحانم کن' },
        ],
      }
    }
  }

  // ---- Plan / recommendations ----
  if (/برنامه|امروز|چیکار کنم|چی کار کنم|درس بعدی|از کجا شروع/.test(text)) {
    const hasDue = ctx.dueWords + ctx.newWords > 0
    const goalHit = ctx.dailyXp >= ctx.targetXp
    return {
      fa: S.plan(ctx.currentLesson?.title ?? null, hasDue, goalHit),
      actions: [
        ...(ctx.currentLesson ? [{ label: 'شروع درس بعدی', kind: 'navigate' as const, value: 'path' }] : []),
        ...(ctx.dueWords > 0 ? [{ label: 'مرور واژه‌ها', kind: 'navigate' as const, value: 'vocab' }] : []),
        { label: 'پادکست پیشنهادی', kind: 'prompt' as const, value: 'یه پادکست پیشنهاد بده' },
      ],
    }
  }
  if (/پادکست|podcast|گوش بدم|گوش کنم/.test(text)) {
    const ep = podcastEpisodes.find((e) => e.level === ctx.level) ?? podcastEpisodes[0]
    return {
      fa: S.podcast(ep),
      actions: [
        { label: 'پخش پادکست', kind: 'navigate', value: 'podcasts' },
        { label: 'کتاب داستان پیشنهاد بده', kind: 'prompt', value: 'یه کتاب داستان پیشنهاد بده' },
      ],
    }
  }
  if (/کتاب|داستان|رمان|بخونم|book|story/.test(text)) {
    const book = books.find((b) => b.level === ctx.level) ?? books[0]
    return {
      fa: S.book(book),
      actions: [
        { label: 'باز کردن کتاب', kind: 'navigate', value: 'books' },
        { label: 'پادکست پیشنهاد بده', kind: 'prompt', value: 'یه پادکست پیشنهاد بده' },
      ],
    }
  }

  // ---- Gentle fallback ----
  const fallback = Math.random() < 0.5 ? L.fallback1 : L.fallback2
  return { fa: fallback, actions: defaultActions }
}

/* ------------------------- Quiz ------------------------- */
function quizPool(level: CefrLevel) {
  const order: CefrLevel[] = ['pre-a1', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2']
  const idx = order.indexOf(level)
  const allowed = new Set(order.slice(Math.max(0, idx - 1), Math.min(order.length, idx + 2)))
  const pool = vocabWords.filter((w) => allowed.has(w.level))
  return pool.length >= 8 ? pool : vocabWords
}

function quizOptions(wordId: string, step: number) {
  const word = vocabWords.find((w) => w.id === wordId)!
  const others = seededShuffle(vocabWords.filter((w) => w.id !== wordId && w.fa !== word.fa), `opt-${wordId}`).slice(0, 3)
  return seededShuffle([word, ...others], `order-${wordId}-${step}`)
}

function quizQuestion(state: AssistantState): AssistantReply {
  const ids = (state.topic ?? '').split(',').filter(Boolean)
  const id = ids[state.step ?? 0]
  const word = vocabWords.find((w) => w.id === id)
  if (!word) return { fa: L.fallback1, actions: defaultActions, state: initialAssistantState }
  const opts = quizOptions(id, state.step ?? 0)
  return {
    fa: S.quizQuestion(state.step ?? 0, word),
    speak: word.en,
    speakLang: 'en',
    actions: opts.map((o) => ({ label: o.fa, kind: 'prompt', value: o.fa })),
    state,
  }
}

function startQuiz(ctx: AssistantContext): AssistantReply {
  const pool = seededShuffle(quizPool(ctx.level), `quiz-${Date.now()}`).slice(0, quizSize)
  const state: AssistantState = { mode: 'quiz', step: 0, score: 0, topic: pool.map((w) => w.id).join(',') }
  return quizQuestion(state)
}

function quizTurn(text: string, ctx: AssistantContext): AssistantReply {
  const state = ctx.state
  const ids = (state.topic ?? '').split(',').filter(Boolean)
  const id = ids[state.step ?? 0]
  const word = vocabWords.find((w) => w.id === id)
  if (!word) return { fa: L.fallback1, actions: defaultActions, state: initialAssistantState }
  const opts = quizOptions(id, state.step ?? 0)
  let picked = opts.find((o) => normalize(o.fa) === text || normalize(o.fa).includes(text) || text.includes(normalize(o.fa)))
  const num = text.match(/^[1-4]$/) || text.match(/^[۱-۴]$/)
  if (!picked && num) {
    const map: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3, '۱': 0, '۲': 1, '۳': 2, '۴': 3 }
    picked = opts[map[num[0]]]
  }
  const ok = picked?.id === word.id
  const score = (state.score ?? 0) + (ok ? 1 : 0)
  const step = (state.step ?? 0) + 1
  const feedback = ok ? L.quizCorrect : S.quizWrong(word)
  if (step >= ids.length) {
    const pct = Math.round((score / ids.length) * 100)
    return {
      fa: `${feedback} ${S.quizClosing(pct, score, ids.length)}`,
      state: initialAssistantState,
      award: { key: 'assistant-quiz', pct, xp: 10 },
      actions: [
        { label: 'دوباره امتحانم کن', kind: 'prompt', value: 'امتحانم کن' },
        { label: 'بریم درس بعدی', kind: 'navigate', value: 'path' },
      ],
    }
  }
  const next = quizQuestion({ ...state, step, score })
  return { ...next, fa: `${feedback} ${next.fa}` }
}

/* ------------------------- Conversation ------------------------- */
function startConversation(ctx: AssistantContext): AssistantReply {
  const step = 0
  return {
    fa: S.convStart(step),
    en: convSteps[step].q,
    speak: convSteps[step].q,
    speakLang: 'en',
    state: { mode: 'conversation', step, score: 0, topic: ctx.name },
    actions: [{ label: 'نمی‌دونم چی بگم، کمکم کن', kind: 'prompt', value: 'کمکم کن' }],
  }
}

function conversationTurn(text: string, ctx: AssistantContext): AssistantReply {
  const step = ctx.state.step ?? 0
  const cur = convSteps[step]
  if (/کمکم کن|نمی دونم|نمی‌دونم|help|چی بگم/.test(text)) {
    return {
      fa: S.convHelp(step),
      en: cur.q,
      speak: cur.q,
      speakLang: 'en',
      state: ctx.state,
      actions: [{ label: 'باشه، دوباره می‌گم', kind: 'prompt', value: 'My name is ...' }],
    }
  }
  const ok = cur.re.test(normalize(text))
  const nextStep = step + 1
  if (nextStep >= convSteps.length) {
    return {
      fa: S.convDone(step, ok),
      state: initialAssistantState,
      award: { key: 'assistant-conversation', pct: 100, xp: 15 },
      actions: [
        { label: 'یک مکالمه دیگر', kind: 'prompt', value: 'بیا مکالمه کنیم' },
        { label: 'بریم سراغ درس', kind: 'navigate', value: 'path' },
      ],
    }
  }
  const next = convSteps[nextStep]
  return {
    fa: S.convNext(step, ok),
    en: next.q,
    speak: next.q,
    speakLang: 'en',
    state: { ...ctx.state, step: nextStep },
    actions: [{ label: 'نمی‌دونم چی بگم، کمکم کن', kind: 'prompt', value: 'کمکم کن' }],
  }
}

/* ------------------------- Pronunciation ------------------------- */
function startPronounce(_ctx: AssistantContext): AssistantReply {
  const state: AssistantState = { mode: 'pronounce', step: 0, score: 0, topic: '' }
  const target = pronounceList[0]
  return {
    fa: S.pronounceIntro(target),
    en: target,
    speak: target,
    speakLang: 'en',
    state,
    actions: [{ label: 'نمی‌تونم تلفظ کنم', kind: 'prompt', value: 'نمی‌تونم' }, { label: 'کلمه‌به‌کلمه آهسته', kind: 'prompt', value: 'آهسته بگو' }],
  }
}

function pronounceTurn(text: string, ctx: AssistantContext): AssistantReply {
  const step = ctx.state.step ?? 0
  const target = pronounceList[step % pronounceList.length]
  if (/نمی تونم|نمی‌تونم|آهسته|کمک|unsupported/.test(text)) {
    return { fa: S.pronounceUnsupported(target), en: target, speak: target, speakLang: 'en', state: ctx.state, actions: [{ label: 'فهمیدم، ادامه', kind: 'prompt', value: 'ادامه' }] }
  }
  if (text === 'ادامه' || text === 'next') {
    return nextPronounce({ ...ctx.state, step: step + 1 })
  }
  const r = compareSpeech(target, text)
  const score = (ctx.state.score ?? 0) + (r.pct >= 60 ? 1 : 0)
  if (r.pct >= 75) {
    const next = nextPronounce({ ...ctx.state, step: step + 1, score })
    return { ...next, fa: `${L.pronounceGreat} ${next.fa}` }
  }
  if (r.pct >= 45) return { fa: S.pronounceOkay(target), en: target, speak: target, speakLang: 'en', state: { ...ctx.state, score }, actions: [{ label: 'دوباره تلاش می‌کنم', kind: 'prompt', value: 'ادامه' }] }
  return { fa: S.pronounceRetry(target), en: target, speak: target, speakLang: 'en', state: { ...ctx.state, score }, actions: [{ label: 'آهسته گوش بده', kind: 'prompt', value: 'آهسته بگو' }] }
}

function nextPronounce(state: AssistantState): AssistantReply {
  const step = state.step ?? 0
  if (step >= pronounceList.length) {
    const pct = Math.round(((state.score ?? 0) / pronounceList.length) * 100)
    return {
      fa: S.pronounceClosing(pct),
      state: initialAssistantState,
      award: { key: 'assistant-pronounce', pct, xp: 10 },
      actions: [{ label: 'تمرین تلفظ دیگر', kind: 'prompt', value: 'تمرین تلفظ' }, { label: 'بریم درس', kind: 'navigate', value: 'path' }],
    }
  }
  const target = pronounceList[step]
  return { fa: S.pronounceNext(target), en: target, speak: target, speakLang: 'en', state, actions: [{ label: 'نمی‌تونم تلفظ کنم', kind: 'prompt', value: 'نمی‌تونم' }] }
}

/* ------------------------- Helpers ------------------------- */
/** Pull the word/phrase the learner is asking about out of a sentence like «کلمهٔ neighbor یعنی چی؟». */
const QUERY_FILLER = new Set([
  'کلمه', 'واژه', 'لغت', 'معنی', 'یعنی', 'ترجمه', 'چیست', 'چیه', 'چی', 'میشه', 'می‌شه', 'بده', 'کن', 'را', 'رو',
  'از', 'تو', 'توی', 'است', 'هست', 'یادم', 'انگلیسی', 'فارسی', 'به', 'کن', 'میدی', 'می‌دی', 'داره', 'دارد',
])

function extractQuery(raw: string): string {
  let q = raw.replace(/[ًٌٍَُِّْٰٔ]/g, ' ').replace(/[؟?!.,،:؛"«»()]/g, ' ').trim()
  const latin = q.match(/[A-Za-z][A-Za-z' -]*/g)
  if (latin) {
    q = latin.join(' ')
  } else {
    q = q.split(/\s+/).filter((t) => t && !QUERY_FILLER.has(t)).join(' ')
  }
  return q.replace(/\s+/g, ' ').trim()
}

function findWord(query: string) {
  const q = normalize(query)
  if (!q) return null
  const en = q.replace(/\s+/g, ' ')
  return vocabWords.find((w) => normalize(w.en) === en)
    ?? vocabWords.find((w) => normalize(w.en).includes(en) && en.length >= 3)
    ?? vocabWords.find((w) => normalize(w.fa) === en)
    ?? vocabWords.find((w) => normalize(w.fa).includes(en) && en.length >= 2)
    ?? null
}

function teachRandomWord(ctx: AssistantContext) {
  const pool = vocabWords.filter((w) => w.level === ctx.level || w.level === 'a2' || w.level === 'b1')
  const word = pool[Math.floor(Math.random() * pool.length)] ?? vocabWords[0]
  return {
    fa: S.teach(word),
    en: word.example,
    speak: word.en,
    speakLang: 'en' as const,
    actions: [
      { label: 'ذخیره در واژگان', kind: 'navigate' as const, value: 'vocab' },
      { label: 'یک کلمه دیگر', kind: 'prompt' as const, value: 'یه کلمه یادم بده' },
      { label: 'امتحانم کن', kind: 'prompt' as const, value: 'امتحانم کن' },
    ],
  }
}

function findGrammar(text: string) {
  const map: [RegExp, string][] = [
    [/حال ساده|present simple/, 'present-simple'],
    [/گذشته ساده|past simple/, 'past-simple'],
    [/حال کامل|present perfect/, 'present-perfect'],
    [/حال استمراری|present continuous/, 'present-simple'],
    [/آینده|future|will|going to/, 'future-forms'],
    [/مقایسه|تفضیلی|comparative/, 'comparatives'],
    [/وجهی|modal|should|must/, 'modals'],
    [/ترکیبی|mixed conditional/, 'mixed-conditionals'],
    [/شرطی|conditional|if/, 'conditionals'],
    [/مجهول|passive/, 'passive-voice'],
    [/نقل قول|reported/, 'reported-speech'],
    [/وارونگی|inversion|never have/, 'inversion'],
    [/التزامی|subjunctive/, 'subjunctive'],
    [/پیشرفته.*وجهی|must have|should have|needn.t have/, 'advanced-modals'],
    [/فعل بودن|verb to be|am is are/, 'verb-to-be'],
    [/حرف تعریف|article/, 'articles'],
    [/جمع|plural/, 'plurals'],
    [/ضمیر|pronoun/, 'subject-pronouns'],
  ]
  for (const [re, id] of map) if (re.test(text)) return grammarTopics.find((t) => t.id === id)
  return null
}

export function isEnglishAnswer(text: string) {
  return normWords(text).length > 0 && !/[\u0600-\u06FF]/.test(text)
}
