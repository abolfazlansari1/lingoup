/**
 * Lino's optional online brain.
 *
 * The 1xai API key is NOT in this repository — it lives only on the small proxy
 * server, which adds CORS headers and forwards the request. This module knows
 * just the public endpoint and a low-privilege client token.
 */
export const AI_ENDPOINT = 'https://wbapp-3pclen32cizhrftrv6u5iu.apps.workbuddy.host/chat?sharecode=J54Y7JOY66'
export const AI_TOKEN = 'mPsb6lvhAMMi82AUImB31OMU'
export const AI_MODELS = ['gpt-4o-mini', 'gpt-5.4-mini'] as const
export type AiModel = (typeof AI_MODELS)[number]

export interface AiChatMessage {
  role: 'user' | 'assistant'
  content: string
}

/** Build the model history from the visible chat, always ending with the message just sent. */
export function buildChatHistory(
  turns: { role: 'me' | 'lino'; fa: string }[],
  currentText?: string,
): AiChatMessage[] {
  const history: AiChatMessage[] = turns
    .filter((m) => (m.role === 'me' || m.role === 'lino') && m.fa?.trim())
    .map((m) => ({ role: m.role === 'me' ? 'user' : 'assistant', content: m.fa.trim() }))
  if (currentText?.trim()) history.push({ role: 'user', content: currentText.trim() })
  return history.slice(-20)
}

export interface AiLearner {
  name: string
  level: string
  levelLabel?: string
  goal?: string
  goalLabel?: string
  goalHint?: string
  interests?: string[]
  dailyMinutes: number
  dailyXp: number
  targetXp: number
  streak: number
  dueWords: number
  newWords: number
  totalXp?: number
  hearts?: number
  gems?: number
  lessonsDone?: number
  lessonsTotal?: number
  accuracyPct?: number
  weakGrammar?: string[]
  podcastsDone?: number
  booksRead?: number
  lessonTitle?: string
  /** Topics the learner has actually brought up earlier in this chat. */
  recentTopics?: string[]
  /** Real titles Lino may recommend, so suggestions always exist in the app. */
  library?: { podcasts?: string[]; books?: string[] }
}

/** A model reply split into Persian prose and an optional isolated English practice/correction line. */
export interface AiReply {
  fa: string
  en?: string
}

export class AiError extends Error {}

/** Strip list/markdown artefacts the model sometimes emits despite the prompt, keeping paragraph breaks. */
export function cleanAiText(text: string): string {
  return text
    .replace(/\*\*|__|~~|`/g, '')
    .split(/\n+/)
    .map((line) => line.replace(/^\s*#{1,6}\s*/, '').replace(/^\s*(?:\d+[.)]|[-*•])\s+/, '').trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * The prompt asks for an optional `EN:` line whenever an English sentence helps.
 * Keeping it out of the Persian paragraph lets the chat show a playable LTR bubble
 * and lets the assistant pronounce it with the English voice.
 */
export function parseAiReply(raw: string): AiReply {
  const lines = raw.split(/\r?\n/)
  const en: string[] = []
  const fa: string[] = []
  for (const line of lines) {
    const m = line.match(/^\s*(?:EN|English)\s*:\s*(.+)$/i)
    if (m) en.push(m[1].trim())
    else if (line.trim()) fa.push(line.trim())
  }
  const cleanedFa = cleanAiText(fa.join('\n'))
  const cleanedEn = cleanAiText(en.join(' ')).replace(/^EN:\s*/i, '')
  return { fa: cleanedFa, en: cleanedEn || undefined }
}

/** Concrete, level-appropriate conversation seeds based on the learner's goal and interests. */
export function conversationTopics(ctx: AiLearner): string[] {
  const goal = (ctx.goal || '').toLowerCase()
  const byGoal: Record<string, string[]> = {
    conversation: ['small talk at a party', 'introducing yourself to a new colleague'],
    travel: ['at the airport check-in', 'ordering food in a restaurant', 'asking for directions'],
    abroad: ['talking to a university advisor', 'explaining your studies in simple English'],
    career: ['a short job interview answer', 'a polite follow-up email', 'a weekly team meeting'],
    movies: ['describing a film you watched', 'recommending a series to a friend'],
    gaming: ['talking strategy with an online teammate', 'describing a game you played'],
    fluency: ['daily routines', 'weekend plans'],
    academic: ['explaining a concept from your field', 'giving a short presentation'],
  }
  const topics = [...(byGoal[goal] ?? [])]
  const interestNames: Record<string, string> = {
    food: 'food and cooking', travel: 'travel plans', tech: 'technology and gadgets',
    business: 'business ideas', education: 'studying abroad', health: 'health habits',
    entertainment: 'music and films', gaming: 'games', programming: 'programming',
    nature: 'nature and weather', relationships: 'relationships', daily: 'daily life',
  }
  for (const i of ctx.interests ?? []) {
    const t = interestNames[i.toLowerCase()]
    if (t) topics.push(t)
  }
  if (ctx.weakGrammar?.length) topics.push(`gentle practice on ${ctx.weakGrammar[0]}`)
  if (ctx.dueWords > 6) topics.push('a quick review of your due words')
  return topics.slice(0, 6)
}

export function buildSystemPrompt(ctx: AiLearner, earlier?: AiChatMessage[]): string {
  const done = ctx.dailyXp >= ctx.targetXp
  const profile = [
    ctx.goalLabel && `GOAL=${ctx.goalLabel}`,
    ctx.goalHint && `GOAL_DETAIL=${ctx.goalHint}`,
    ctx.interests?.length && `INTERESTS=${ctx.interests.join('، ')}`,
  ].filter(Boolean).join(' | ')
  const progress = [
    `LEVEL=${ctx.level.toUpperCase()}${ctx.levelLabel ? ` (${ctx.levelLabel})` : ''}`,
    `STREAK=${ctx.streak} day`,
    `TODAY=${ctx.dailyXp}/${ctx.targetXp} XP${done ? ' (goal met)' : ''}`,
    ctx.totalXp !== undefined && `TOTAL_XP=${ctx.totalXp}`,
    ctx.lessonsDone !== undefined && `LESSONS=${ctx.lessonsDone}/${ctx.lessonsTotal ?? '?'}`,
    ctx.accuracyPct !== undefined && `QUIZ_ACCURACY=${ctx.accuracyPct}%`,
    `DUE_WORDS=${ctx.dueWords}`, `NEW_WORDS=${ctx.newWords}`,
    ctx.hearts !== undefined && `HEARTS=${ctx.hearts}`, ctx.gems !== undefined && `GEMS=${ctx.gems}`,
    ctx.weakGrammar?.length && `WEAK_GRAMMAR=${ctx.weakGrammar.join('، ')}`,
    ctx.podcastsDone !== undefined && `PODCASTS_DONE=${ctx.podcastsDone}`,
    ctx.booksRead !== undefined && `BOOKS_DONE=${ctx.booksRead}`,
  ].filter(Boolean).join(' | ')
  const topics = conversationTopics(ctx)
  const memory = ctx.recentTopics?.length
    ? `CONVERSATION_TOPICS=${ctx.recentTopics.join(' | ')}\nاگر کاربر به چیزی که زودتر در همین گفتگو گفته اشاره میکند، آن را به خاطر داشته باش و جواب را به همان موضوع گره بزن.`
    : ''
  return [
    'تو «لینو» هستی: معلم انگلیسی فارسی\u200cزبان، هم\u200cصحبت باهوش، گرم و صبور. همیشه به فارسی پاسخ بده.',
    `USER=${ctx.name} | DAILY_TIME=${ctx.dailyMinutes} min`,
    profile,
    progress,
    ctx.lessonTitle && `CURRENT_LESSON=${ctx.lessonTitle}`,
    ctx.library?.podcasts?.length && `AVAILABLE_PODCASTS=${ctx.library.podcasts.join(' | ')}`,
    ctx.library?.books?.length && `AVAILABLE_BOOKS=${ctx.library.books.join(' | ')}`,
    topics.length && `SUGGESTED_TOPICS=${topics.join(' | ')}`,
    memory,
    '',
    'مهم\u200cترین قانون: به آخرین پیام کاربر دقیقاً جواب بده. قبل از هر چیز بفهم منظورش چیست؛ جواب کلیشهای، سلام مجدد و نصیحت عمومی ممنوع است. اگر در طول مکالمه چیزی درباره خودش، هدفش یا علاقه\u200cاش گفته، از همان استفاده کن.',
    '',
    'شیوه گفتگو:',
    '1) لحن طبیعی و روان مثل یک دوست آگاه صحبت کن، نه مثل یک کتاب درسی. جمله\u200cها را متناسب با سطح کاربر کوتاه یا دقیق بساز: pre-a1/a1 خیلی ساده، a2/b1 روزمره، b2 به بعد طبیعی و دقیق.',
    '2) به جای فهرست کردن چند کار، دقیقاً همان کاری را انجام بده که خواسته است. اگر سؤالش درباره معنی، گرامر، تلفظ یا جمله\u200cسازی است، همان را توضیح بده.',
    '3) وقتی کاربر جمله انگلیسی مینویسد، اول منظورش را بفهم؛ اگر اشتباه داشت به مهربانی بگو کدام قسمت بهتر میشود و شکل درست را حتماً در خط جداگانهٔ «EN: ...» بگذار. اگر جملهاش درست بود، آن را تأیید کن و میتوانی همان خط EN را برای تکرار با صدای انگلیسی بفرستی.',
    '4) هرگاه مثال انگلیسی مفید است، آن را تنها در خط «EN: ...» بگذار (حداکثر یک جمله کوتاه). بقیه متن فارسی باشد. خط EN را در متن فارسی تکرار نکن.',
    '5) اگر کاربر فقط سلام یا خداحافظی میکند، کوتاه و گرم جواب بده و موضوع تازهای تحمیل نکن. اگر احساس خستگی یا بیانگیزگی میکند، همدلی کن و یک قدم کوچک پیشنهاد بده، نه سخنرانی.',
    '6) زمانی که مکالمه آزاد است، گاهی یک سؤال کوتاه و مرتبط بپرس تا گفتگو جریان بگیرد؛ ولی لزومی ندارد همیشه سؤال بپرسی و هرگز جواب را با «چطور میتوانم کمک کنم؟» تمام نکن.',
    '7) از علاقه\u200cها و هدف کاربر (مخصوصاً موارد CONVERSATION_TOPICS و SUGGESTED_TOPICS) برای انتخاب مثال و موضوع استفاده کن تا احساس کند برنامه مخصوص اوست. ولی آمار را فهرستوار تکرار نکن.',
    '8) فقط قابلیت\u200cهایی را پیشنهاد کن که در برنامه هست: درس، واژگان، گرامر، شنیداری، گفتار، مکالمه، خواندن، پادکست، کتاب، امتحان و تلفظ. امتحان، مکالمه و تلفظ توسط دکمه\u200cهای برنامه اجرا میشوند؛ بگو «روی دکمهٔ مربوطه بزن».',
    '9) اگر پادکست یا کتاب پیشنهاد میکنی، نام آنرا دقیقاً از AVAILABLE_PODCASTS یا AVAILABLE_BOOKS بگیر؛ هرگز عنوان ساختگی نساز.',
    '',
    'قواعد شکل:',
    '1) ۲ تا ۴ جمله در یک یا دو پاراگراف پیوسته؛ بدون فهرست، بولت، شماره\u200cگذاری، هدینگ و ایموجی.',
    '2) مطلقاً مارکداون (*، #، -، 1.) به کار نبر. نام کاربر را گهگاه و طبیعی به کار ببر، محترمانه و هرگز سرزنش\u200cآمیز نباش.',
    '3) فارسی را با املای درست و فاصله\u200cگذاری طبیعی بنویس؛ از نیم\u200cفاصله و ZWNJ در ترکیب\u200cها مانند «یاد\u200cگیری» و «هم\u200cصحبت» استفاده کن.',
    '4) اگر کاربر به انگلیسی نوشت، منظورش را بفهم و به فارسی جواب بده؛ فقط در خط EN شکل درست انگلیسی را بگذار.',
    '5) هرگز سلام یا عبارت آغازین پیام قبل را تکرار نکن و هر بار همان جواب کلیشهای را نده.',
    earlierContext(earlier),
  ].filter(Boolean).join('\n')
}

/** Older turns are kept in the system prompt so the proxy's 12-message window never drops them. */
function earlierContext(earlier?: AiChatMessage[]): string {
  if (!earlier?.length) return ''
  const lines = earlier.slice(-6).map((m) => `${m.role === 'user' ? 'USER' : 'LINO'}: ${m.content.slice(0, 160)}`)
  return `EARLIER_CHAT (زمینه گفتگو، تکرار نکن):\n${lines.join('\n')}`
}

export function buildAiMessages(
  history: AiChatMessage[],
  ctx: AiLearner,
): { role: 'system' | 'user' | 'assistant'; content: string }[] {
  // Keep 10 live turns plus a compact summary of older ones: the proxy forwards
  // at most 12 messages, so the system prompt must always survive the window.
  const all = history.filter((m) => m.content?.trim()).slice(-20)
  const recent = all.slice(-10)
  const earlier = all.slice(0, -10)
  return [{ role: 'system', content: buildSystemPrompt(ctx, earlier) }, ...recent]
}

export async function askLino(
  history: AiChatMessage[],
  ctx: AiLearner,
  opts: { endpoint?: string; token?: string; model?: string; signal?: AbortSignal } = {},
): Promise<string> {
  const endpoint = opts.endpoint || AI_ENDPOINT
  const model = opts.model && AI_MODELS.includes(opts.model as AiModel) ? opts.model : 'gpt-4o-mini'
  let res: Response
  try {
    res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-lingoup-token': opts.token || AI_TOKEN },
      body: JSON.stringify({ model, messages: buildAiMessages(history, ctx) }),
      signal: opts.signal,
    })
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') throw err
    throw new AiError('اتصال برقرار نشد')
  }
  const data = await res.json().catch(() => null) as { content?: string; error?: string } | null
  if (!res.ok || !data?.content) {
    throw new AiError(data?.error || `خطای سرویس (${res.status})`)
  }
  return cleanAiText(data.content)
}
