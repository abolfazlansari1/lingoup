import type { GuidedWriting } from '@/types'

const contractions: [RegExp, string][] = [
  [/\bi'm\b/g, 'i am'], [/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'], [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'], [/\bcan't\b/g, 'cannot'], [/\bwon't\b/g, 'will not'],
]

export const normalize = (s: string) => {
  let t = s.toLowerCase().replace(/[\u2018\u2019]/g, "'")
  for (const [re, to] of contractions) t = t.replace(re, to)
  return t.replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim()
}

function lcs(a: string[], b: string[]) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
  return dp[a.length][b.length]
}

export type Verdict = 'correct' | 'close' | 'wrong'

/** Offline check against authored answers. A correct sentence that is not in the list can be marked wrong/close. */
export function judgeSentence(input: string, accepted: string[]): Verdict {
  const n = normalize(input)
  if (!n) return 'wrong'
  const targets = accepted.map(normalize)
  if (targets.includes(n)) return 'correct'
  const a = n.split(' ')
  const best = Math.max(...targets.map((t) => {
    const b = t.split(' ')
    const l = lcs(a, b)
    return (2 * l) / (a.length + b.length)
  }))
  return best >= 0.8 ? 'close' : 'wrong'
}

export function judgeParagraph(text: string, g: GuidedWriting) {
  const sentences = text.split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter(Boolean)
  const checks = [
    { label: `حداقل ${g.minSentences} جمله`, ok: sentences.length >= g.minSentences },
    { label: 'هر جمله با حرف بزرگ شروع می‌شود', ok: sentences.length > 0 && sentences.every((s) => /^[A-Z]/.test(s)) },
    { label: 'هر جمله با نقطه، علامت سؤال یا تعجب تمام می‌شود', ok: sentences.length > 0 && sentences.every((s) => /[.!?]$/.test(s)) },
    ...g.checks.map((c) => ({ label: c.label, ok: new RegExp(c.test, 'i').test(text) })),
  ]
  return { checks, passed: checks.every((c) => c.ok) }
}
