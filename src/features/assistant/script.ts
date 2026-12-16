/**
 * Spoken script for Lino, the offline assistant.
 * Every Persian/English sentence Lino can say is built here so the audio pipeline can
 * pre-render neural clips for all of them and the engine stays in sync.
 */
import { assistantLines as L } from '@/data/assistant/lines'
import { vocabWords } from '@/data/vocabulary/words'
import { grammarTopics } from '@/data/grammar/topics'
import { books } from '@/data/books/library'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { allLessons } from '@/data/curriculum'
import { levelLabel } from '@/data/options'
import { faNum } from '@/utils/format'
import { splitSentences } from '@/utils/text'
import type { Book, GrammarTopic, PodcastEpisode, VocabWord } from '@/types'

export interface ConvStep { q: string; hint: string; re: RegExp; good: string; bad: string }

export const convSteps: ConvStep[] = [
  { q: 'Hi! I’m Lino. What’s your name?', hint: 'بگو: My name is ...', re: /my name is|i am|im |اسمم/, good: 'Nice to meet you! That was clear and natural.', bad: 'Good try! A simple answer is: My name is ... .' },
  { q: 'Where are you from?', hint: 'بگو: I’m from Iran / Tehran.', re: /from|ایران|تهران|شهر/, good: 'That sounds lovely! I’d love to visit one day.', bad: 'No problem. You can say: I’m from Iran.' },
  { q: 'Why are you learning English?', hint: 'بگو: I’m learning English because ...', re: /because|برای|دوست دارم|کار|سفر|تحصیل/, good: 'That’s a great reason. Clear goals keep you going.', bad: 'Nice! Try adding “because” and one reason.' },
  { q: 'What do you like to do in your free time?', hint: 'بگو: In my free time, I like ...', re: /like|love|enjoy|دوست دارم|بازی|کتاب|فیلم|ورزش/, good: 'Sounds fun! We have something in common already.', bad: 'Good! You can say: I like reading or I like playing games.' },
  { q: 'Last question: how do you feel about your English today?', hint: 'بگو: I feel ... / I’m getting better.', re: /feel|better|good|happy|خوب|بهتر/, good: 'I’m glad you’re here. Every conversation makes you a little braver.', bad: 'Thank you for trying! You can say: I feel good.' },
]

export const pronounceList = [
  'Nice to meet you.',
  'I would like a cup of tea, please.',
  'Where is the nearest metro station?',
  'The weather is lovely today.',
  'I am learning English a little every day.',
]

export const quizSize = 5

/** Persian reply builders shared by the engine and the audio corpus. */
export const S = {
  quizQuestion: (step: number, w: VocabWord) => `${step === 0 ? `${L.quizIntro} ` : `${L.quizNext} `}معنی کلمه «${w.en}» چیه؟`,
  quizWrong: (w: VocabWord) => `${L.quizWrong} «${w.fa}».`,
  quizClosing: (pct: number, score: number, total: number) => `${pct >= 80 ? L.quizDoneGreat : pct >= 50 ? L.quizDoneOkay : L.quizDoneLow} نتیجه: ${faNum(score)} از ${faNum(total)} درست.`,
  convStart: (step: number) => `${L.convIntro}\n${convSteps[step].q}\n${convSteps[step].hint}`,
  convHelp: (step: number) => `${L.convHelp1} ${convSteps[step].hint} ${L.convHelp2}`,
  convNext: (step: number, ok: boolean) => `${ok ? convSteps[step].good : convSteps[step].bad} ${convSteps[step + 1].q}\n${convSteps[step + 1].hint}`,
  convDone: (step: number, ok: boolean) => `${ok ? convSteps[step].good : convSteps[step].bad} ${L.convDone}`,
  pronounceIntro: (target: string) => `${L.pronounceIntro} «${target}» حالا دکمه میکروفون رو بزن و تکرارش کن.`,
  pronounceUnsupported: (target: string) => `${L.pronounceUnsupported} جمله: «${target}»`,
  pronounceNext: (target: string) => `${L.pronounceNext} «${target}»`,
  pronounceOkay: (target: string) => `${L.pronounceOkay} «${target}»`,
  pronounceRetry: (target: string) => `${L.pronounceRetry} «${target}»`,
  pronounceClosing: (pct: number) => `${L.convDone} ${pct >= 70 ? L.pronounceGreat : L.pronounceOkay}`,
  translate: (w: VocabWord) => `«${w.en}» یعنی «${w.fa}». تلفظش ${w.ipa} است و یک مثال طبیعی:`,
  teach: (w: VocabWord) => `کلمه امروز: «${w.en}» یعنی «${w.fa}». تلفظش ${w.ipa} است. مثال:`,
  grammar: (g: GrammarTopic) => `${L.grammarIntro} «${g.title}» (${g.titleEn}). ${g.explain[0]}`,
  plan: (lessonTitle: string | null, hasDue: boolean, goalHit: boolean) => {
    const parts: string[] = []
    if (lessonTitle) parts.push(`درس بعدی تو «${lessonTitle}» است.`)
    if (hasDue) parts.push(L.duePlan)
    if (goalHit) parts.push(L.dailyGoalHit)
    return parts.length ? `${L.planIntro} ${parts.join(' ')}` : L.planEmpty
  },
  podcast: (ep: PodcastEpisode) => `${L.podcastIntro} «${ep.titleFa}» از مجموعه ${ep.show}. ${ep.summaryFa}`,
  book: (bk: Book) => `${L.storyIntro} «${bk.titleFa}» (${bk.title}) در سطح ${levelLabel(bk.level)}. ${bk.description}`,
}

const PERSIAN = /[\u0600-\u06FF]/

/** Every Persian sentence Lino can speak, split into sentence-sized clips. */
export function assistantSpokenCorpus(): string[] {
  const out = new Set<string>()
  const push = (s: string) => {
    for (const p of splitSentences(s)) if (PERSIAN.test(p)) out.add(p)
  }
  for (const v of Object.values(L)) push(v)
  for (const w of vocabWords) {
    push(`معنی کلمه «${w.en}» چیه؟`)
    push(`«${w.en}» یعنی «${w.fa}».`)
    push(`تلفظش ${w.ipa} است و یک مثال طبیعی:`)
    push(`تلفظش ${w.ipa} است.`)
    push('مثال:')
    push(`«${w.fa}».`)
    push(`کلمه امروز: «${w.en}» یعنی «${w.fa}».`)
  }
  for (let score = 0; score <= quizSize; score++) push(S.quizClosing(Math.round((score / quizSize) * 100), score, quizSize))
  for (const g of grammarTopics) { push(`«${g.title}» (${g.titleEn}).`); push(g.explain[0]) }
  for (const l of allLessons) push(`درس بعدی تو «${l.title}» است.`)
  for (const c of convSteps) push(c.hint)
  for (const t of pronounceList) { push(`«${t}» حالا دکمه میکروفون رو بزن و تکرارش کن.`); push(`جمله: «${t}»`); push(`«${t}»`) }
  for (const ep of podcastEpisodes) { push(`«${ep.titleFa}» از مجموعه ${ep.show}.`); push(ep.summaryFa) }
  for (const b of books) { push(`«${b.titleFa}» (${b.title}) در سطح ${levelLabel(b.level)}.`); push(b.description) }
  return [...out]
}

/** English sentences the assistant speaks with its English voice. */
export function assistantEnglishCorpus(): string[] {
  const out = new Set<string>()
  for (const c of convSteps) { out.add(c.q); out.add(c.good); out.add(c.bad) }
  for (const t of pronounceList) out.add(t)
  return [...out]
}
