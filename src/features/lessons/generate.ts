import type { Exercise, Lesson } from '@/types'
import { allLessons } from '@/data/curriculum'

export const shuffle = <T,>(arr: T[]): T[] => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}

const norm = (s: string) => s.toLowerCase().replace(/[.,?!]/g, '').trim()
const tokens = (s: string) => s.replace(/[.,?!]/g, '').split(/\s+/).filter(Boolean)

const globalWords = allLessons.flatMap((l) => l.words)
const pick = <T,>(pool: T[], exclude: T[], n: number) => shuffle(pool.filter((x) => !exclude.includes(x))).slice(0, n)

function options(correct: string, same: string[], other: string[], n = 4) {
  const wrong = pick([...new Set(same)], [correct], n - 1)
  const fill = wrong.length < n - 1 ? pick([...new Set(other)], [correct, ...wrong], n - 1 - wrong.length) : []
  const all = shuffle([correct, ...wrong, ...fill])
  return { options: all, answer: all.indexOf(correct) }
}

/** Builds ~11 exercises from a lesson's authored words and sentences. */
export function generateExercises(lesson: Lesson): Exercise[] {
  const out: Exercise[] = []
  const faAll = globalWords.map((w) => w[1])
  const enAll = globalWords.map((w) => w[0])
  const laneEn = lesson.words.map((w) => w[0])
  const laneFa = lesson.words.map((w) => w[1])
  const [s1, s2, s3] = lesson.sentences
  const words = shuffle(lesson.words)

  // 1-4: English -> Persian (one is a listening item)
  words.slice(0, 4).forEach(([en, fa], i) => {
    const o = options(fa, laneFa, faAll)
    out.push({ id: `${lesson.id}-mc${i}`, type: 'mc', prompt: en, promptLtr: true, optionsLtr: false, ...o, explain: `«${en}» یعنی «${fa}».`, audio: en })
  })
  out.push({ id: `${lesson.id}-match`, type: 'match', pairs: words.map((w) => [w[0], w[1]] as [string, string]), explain: 'هر کلمه انگلیسی را با معنی فارسی‌اش جفت کن.' })

  // Persian -> English
  words.slice(4, 6).forEach(([en, fa], i) => {
    const o = options(en, laneEn, enAll)
    out.push({ id: `${lesson.id}-rev${i}`, type: 'mc', prompt: fa, promptLtr: false, optionsLtr: true, ...o, explain: `«${fa}» در انگلیسی می‌شود «${en}».` })
  })

  // Listening: hear the word, pick its meaning
  const [lw, lwFa] = words[0]
  const lo = options(lwFa, laneFa, faAll)
  out.push({ id: `${lesson.id}-listen`, type: 'mc', prompt: 'کلمه‌ای که می‌شنوی چیست؟', promptLtr: false, optionsLtr: false, ...lo, audio: lw, hidePrompt: true, explain: `کلمه «${lw}» به معنی «${lwFa}» بود.` })

  // Pick the sentence that contains a lesson word for the fill-in-the-blank item.
  const blankIn = (sent: [string, string]) => tokens(sent[0]).findIndex((t) => lesson.words.some((w) => !w[0].includes(' ') && norm(w[0]) === norm(t)))
  const fillSentence = [s2, s1, s3].find((s) => blankIn(s) >= 0)
  const buildSentences = [s1, s2, s3].filter((s) => s !== fillSentence).slice(0, 2)

  buildSentences.forEach((s, i) => {
    const toks = tokens(s[0])
    out.push({ id: `${lesson.id}-build${i}`, type: 'build', fa: s[1], words: shuffle(toks), answer: toks, explain: `ترجمه درست: ${s[0]}` })
  })

  if (fillSentence) {
    const toks = tokens(fillSentence[0])
    const blankAt = blankIn(fillSentence)
    const ans = toks[blankAt]
    const o = options(ans, laneEn.filter((w) => !w.includes(' ')), enAll.filter((w) => !w.includes(' ')))
    const end = fillSentence[0].slice(-1).replace(/[^.?!]/, '')
    out.push({ id: `${lesson.id}-fill`, type: 'fill', before: toks.slice(0, blankAt).join(' '), after: toks.slice(blankAt + 1).join(' ') + end, ...o, fa: fillSentence[1], explain: `جمله کامل: ${fillSentence[0]}` })
  }

  // True / false translation check
  const wrongFa = shuffle(allLessons.flatMap((l) => l.sentences).filter((s) => s[1] !== s1[1]))[0]?.[1] ?? s2[1]
  const truth = Math.random() < 0.5
  out.push({ id: `${lesson.id}-tf`, type: 'tf', en: s1[0], fa: truth ? s1[1] : wrongFa, isTrue: truth, explain: `«${s1[0]}» یعنی «${s1[1]}».` })

  // Active production: learners must say and type, not just recognise.
  out.push({ id: `${lesson.id}-speak`, type: 'speak', en: s1[0], fa: s1[1], explain: `بلند و واضح بگو: «${s1[0]}». اگر میکروفون در دسترس نباشد، همان جمله را تایپ کن.` })
  out.push({ id: `${lesson.id}-type`, type: 'type', fa: s3[1], answer: s3[0], explain: `جمله درست: ${s3[0]}` })

  return out
}

export type Answer = number | boolean | number[] | string | { done: boolean; errors: number } | { transcript: string; pct: number } | null

export function evaluate(ex: Exercise, a: Answer): boolean {
  switch (ex.type) {
    case 'mc': case 'fill': return a === ex.answer
    case 'tf': return a === ex.isTrue
    case 'build': return Array.isArray(a) && a.map((i) => norm(ex.words[i])).join(' ') === ex.answer.map(norm).join(' ')
    case 'match': return typeof a === 'object' && a !== null && !Array.isArray(a) && 'done' in a && a.done && a.errors === 0
    case 'speak': return typeof a === 'object' && a !== null && 'pct' in a && a.pct >= 70
    case 'type': return typeof a === 'string' && norm(a) === norm(ex.answer)
  }
}

export function correctText(ex: Exercise): string {
  switch (ex.type) {
    case 'mc': return ex.options[ex.answer]
    case 'fill': return `${ex.before} ${ex.options[ex.answer]} ${ex.after}`.trim()
    case 'tf': return ex.isTrue ? 'درست' : 'نادرست'
    case 'build': return ex.answer.join(' ')
    case 'match': return ''
    case 'speak': return ex.en
    case 'type': return ex.answer
  }
}
