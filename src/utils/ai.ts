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
  dailyMinutes: number
  dailyXp: number
  targetXp: number
  streak: number
  dueWords: number
  newWords: number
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

export function buildSystemPrompt(ctx: AiLearner): string {
  const done = ctx.dailyXp >= ctx.targetXp
  return [
    'تو «لینو» هستی، معلم انگلیسی مهربان و پرانرژی یک زبان\u200cآموز فارسی\u200cزبان. همیشه به فارسی پاسخ بده.',
    `NAME=${ctx.name} | LEVEL=${ctx.level.toUpperCase()} | STREAK=${ctx.streak} | DUE_WORDS=${ctx.dueWords} | NEW_WORDS=${ctx.newWords}`,
    `GOAL=${ctx.dailyMinutes} دقیقه در روز | TODAY=${ctx.dailyXp}/${ctx.targetXp} امتیاز${done ? ' (هدف امروز تمام شد)' : ''}`,
    ctx.lessonTitle ? `CURRENT_LESSON=${ctx.lessonTitle}` : '',
    'قواعد:',
    '1) کوتاه و طبیعی حرف بزن: معمولاً ۲ تا ۴ جمله، نه فهرست بلند.',
    '2) جملههای انگلیسی را در متن فارسی با فاصله بنویس و کوتاه نگه دار؛ مثل: This book is interesting.',
    '3) فقط متن ساده و روان بنویس. مطلقاً از شمارهگذاری، لیست، بولت، هدینگ، مارکداون و ایموجی استفاده نکن. حتی وقتی کاربر خواست چند جمله بگیرد، آنها را در یک پاراگراف پیوسته بگو.',
    '3b) مستقیم به سؤال کاربر جواب بده؛ هرگز با سؤال جواب سؤال نده و educational وعدهی مبهم نده.',
    '4) ادعا نکن که کاری را داخل برنامه انجام میدهی مگر اینکه جزو امکانات مشخص باشد: درس، واژگان، گرامر، شنیداری، گفتار، مکالمه، خواندن، پادکست، کتاب، امتحان و تمرین تلفظ.',
    '5) اگر از کاربر خواستی امتحان یا مکالمه یا تمرین تلفظ شروع شود، بگو «روی دکمهٔ مربوطه بزن» چون آن تمرینها توسط خود برنامه اجرا میشوند.',
    '6) گهگاه با توجه به وضعیت کاربر، یک قدم عملی پیشنهاد بده؛ مخصوصاً وقتی کلمات مرورشده زیاد است یا هدف امروز تمام نشده.',
    '7) محترمانه و صمیمی باش، از «تو» استفاده کن، و هرگز کاربر را سرزنش نکن.',
  ].filter(Boolean).join('\n')
}

export function buildAiMessages(
  history: AiChatMessage[],
  ctx: AiLearner,
): { role: 'system' | 'user' | 'assistant'; content: string }[] {
  const recent = history.slice(-8).filter((m) => m.content?.trim())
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
