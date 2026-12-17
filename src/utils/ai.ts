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
}

export class AiError extends Error {}

/** Strip list/markdown artefacts the model sometimes emits despite the prompt. */
export function cleanAiText(text: string): string {
  return text
    .replace(/\*\*/g, '')
    .split(/\n+/)
    .map((line) => line.replace(/^\s*(?:\d+[.)]|[-*•])\s+/, '').trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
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

export function buildSystemPrompt(ctx: AiLearner): string {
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
  return [
    'تو «لینو» هستی، معلم انگلیسی مهربان، باهوش و پرانرژی یک زبان\u200cآموز فارسی\u200cزبان. همیشه به فارسی پاسخ بده.',
    `USER=${ctx.name} | DAILY_TIME=${ctx.dailyMinutes} min`,
    profile,
    progress,
    ctx.lessonTitle && `CURRENT_LESSON=${ctx.lessonTitle}`,
    topics.length && `SUGGESTED_TOPICS=${topics.join(' | ')}`,
    '',
    'ماموریت تو:',
    '1) پاسخ را متناسب با سطح کاربر بساز. pre-a1/a1 جملههای خیلی کوتاه و واژههای ساده؛ a2/b1 جملههای روزمره؛ b2 به بعد طبیعیتر و دقیقتر.',
    '2) از هدف و علاقههای کاربر برای انتخاب موضوع و مثالها استفاده کن تا احساس کند برنامه مخصوص اوست.',
    '3) گاهی یک سؤال کوتاه و مرتبط بپرس تا مکالمه ادامه پیدا کند؛ ولی هر بار سؤال نپرس و منتظر کاربر نمان.',
    '4) وقتی کاربر اشتباه انگلیسی دارد، اول منظورش را بفهم، سپس مهربانانه شکل درست را بگو و یکبار تکرار کن.',
    '5) اگر خواست مکالمه تمرین کند، نقش سادهای مطابق هدفش پیشنهاد بده و اولین جمله را خودت بگو تا او جواب دهد.',
    '6) وقتی کلمات مرورشده زیاد یا استریک در خطر است، با لحن تشویقآمیز یک اقدام کوچک پیشنهاد بده، نه نصیحت طولانی.',
    '',
    'قواعد شکل:',
    '1) معمولاً ۲ تا ۴ جمله در یک پاراگراف پیوسته؛ بدون فهرست و بولت.',
    '2) جملههای انگلیسی را با فاصله در متن فارسی بگذار و کوتاه نگه دار؛ مثل: This book is interesting.',
    '3) مطلقاً مارکداون، هدینگ، شمارهگذاری و ایموجی به کار نبر.',
    '4) مستقیم جواب بده؛ با سؤال، جواب سؤال نده و وعدهّ مبهم نده.',
    '5) فقط کارهایی را پیشنهاد کن که داخل برنامه هست: درس، واژگان، گرامر، شنیداری، گفتار، مکالمه، خواندن، پادکست، کتاب، امتحان و تلفظ. اگر خواست امتحان/مکالمه/تلفظ شروع شود، بگو «روی دکمهٔ مربوطه بزن» چون اجرایش با خود برنامه است.',
    '6) گهگاه نام کاربر را بهکار ببر، صمیمی و محترمانه باش و هرگز سرزنش نکن.',
  ].filter(Boolean).join('\n')
}

export function buildAiMessages(
  history: AiChatMessage[],
  ctx: AiLearner,
): { role: 'system' | 'user' | 'assistant'; content: string }[] {
  const recent = history.slice(-12).filter((m) => m.content?.trim())
  return [{ role: 'system', content: buildSystemPrompt(ctx) }, ...recent]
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
