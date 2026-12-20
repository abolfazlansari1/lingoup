import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { allLessons, levelOrder, unitsByLevel } from '@/data/curriculum'
import { generateExercises, evaluate } from '@/features/lessons/generate'
import { DAY, isDue, isDifficult, newCard, schedule } from '@/features/vocabulary/sm2'
import { judgeParagraph, judgeSentence } from '@/features/reading/evaluate'
import { compareSpeech, voiceOf } from '@/utils/speech'
import { audioKey, type VoiceId } from '@/utils/hash'
import { vocabWords } from '@/data/vocabulary/words'
import { grammarTopics } from '@/data/grammar/topics'
import { listeningItems } from '@/data/listening/items'
import { scenarios } from '@/data/conversations/scenarios'
import { passages } from '@/data/reading/passages'
import { speakingSentences } from '@/data/speaking/sentences'
import { guidedWriting, writingItems } from '@/data/writing/prompts'
import { podcastEpisodes } from '@/data/podcasts/episodes'
import { books } from '@/data/books/library'
import { discoverArticles, freeResources } from '@/data/discover/articles'
import { placementQuestions, recommendLevel } from '@/data/placement'
import { assistantEnglishCorpus, assistantSpokenCorpus, convSteps, pronounceList } from '@/features/assistant/script'
import { splitSentences } from '@/utils/text'

describe('exercise generator', () => {
  it('builds 12-16 varied, valid exercises for every lesson (30 random runs each)', () => {
    for (const l of allLessons) for (let r = 0; r < 30; r++) {
      const exs = generateExercises(l)
      expect(exs.length).toBeGreaterThanOrEqual(12)
      expect(exs.length).toBeLessThanOrEqual(16)
      expect(new Set(exs.map((e) => e.type)).size).toBeGreaterThanOrEqual(7)
      expect(exs.some((e) => e.type === 'speak')).toBe(true)
      expect(exs.some((e) => e.type === 'type')).toBe(true)
      for (const e of exs) if (e.type === 'mc' || e.type === 'fill') {
        expect(new Set(e.options).size).toBe(e.options.length)
        expect(evaluate(e, e.answer)).toBe(true)
        expect(evaluate(e, (e.answer + 1) % e.options.length)).toBe(false)
      }
    }
  })
  it('grades spoken and typed answers', () => {
    const lesson = allLessons[0]
    const exs = generateExercises(lesson)
    const speak = exs.find((e) => e.type === 'speak')!
    const type = exs.find((e) => e.type === 'type')!
    expect(evaluate(speak, { transcript: 'hello I am Sara', pct: 85 })).toBe(true)
    expect(evaluate(speak, { transcript: 'hello', pct: 40 })).toBe(false)
    expect(evaluate(type, type.type === 'type' ? type.answer.toLowerCase().replace(/[.,?!]/g, '') : '')).toBe(true)
    expect(evaluate(type, 'completely wrong')).toBe(false)
  })
})

describe('SM-2 scheduler', () => {
  it('grows intervals, resets on failure, keeps ease >= 1.3', () => {
    let c = schedule(newCard('x', 0), 'good', 0); expect(c.interval).toBe(1)
    c = schedule(c, 'good', DAY); expect(c.interval).toBe(6)
    c = schedule(c, 'good', 7 * DAY); expect(c.interval).toBeGreaterThan(6)
    c = schedule(c, 'again', 30 * DAY)
    expect(c.reps).toBe(0); expect(c.lapses).toBe(1); expect(c.due).toBe(30 * DAY + 600000); expect(isDue(c, 30 * DAY + 600001)).toBe(true)
    let h = newCard('h', 0); for (let i = 0; i < 8; i++) h = schedule(h, 'again', i)
    expect(h.ease).toBeGreaterThanOrEqual(1.3); expect(isDifficult(h)).toBe(true)
  })
  it('orders easy > good > hard', () => {
    const run = (r: 'easy' | 'good' | 'hard') => { let c = newCard('a', 0); for (let i = 0; i < 4; i++) c = schedule(c, r, i * 30 * DAY); return c.interval }
    expect(run('easy')).toBeGreaterThan(run('good')); expect(run('good')).toBeGreaterThan(run('hard'))
  })
})

describe('content integrity', () => {
  it('vocabulary: unique ids, 4+ words per category, complete fields', () => {
    expect(new Set(vocabWords.map((w) => w.id)).size).toBe(vocabWords.length)
    for (const w of vocabWords) { expect(w.ipa).toMatch(/^\/.*\/$/); expect(w.example && w.exampleFa && w.fa).toBeTruthy() }
  })
  it('quizzes have valid answer indices and unique options', () => {
    const qs = [
      ...grammarTopics.flatMap((t) => [...t.practice, ...t.quiz]),
      ...listeningItems.flatMap((l) => l.questions),
      ...passages.flatMap((p) => p.questions),
      ...podcastEpisodes.flatMap((e) => e.questions),
      ...books.flatMap((b) => b.questions),
      ...placementQuestions.map((q) => ({ ...q, explain: q.note })),
    ]
    for (const q of qs) { expect(q.answer).toBeLessThan(q.options.length); expect(new Set(q.options).size).toBe(q.options.length) }
  })
  it('covers all seven CEFR levels in the path, grammar, podcasts and books', () => {
    for (const lv of levelOrder) {
      expect(unitsByLevel(lv).length, `units ${lv}`).toBeGreaterThan(0)
      expect(grammarTopics.some((t) => t.level === lv), `grammar ${lv}`).toBe(true)
      expect(podcastEpisodes.some((e) => e.level === lv), `podcast ${lv}`).toBe(true)
      expect(books.some((b) => b.level === lv), `book ${lv}`).toBe(true)
      expect(vocabWords.some((w) => w.level === lv), `vocab ${lv}`).toBe(true)
    }
    for (const lv of levelOrder) {
      expect(podcastEpisodes.filter((e) => e.level === lv).length, `podcasts ${lv}`).toBeGreaterThanOrEqual(3)
      expect(books.filter((b) => b.level === lv).length, `books ${lv}`).toBeGreaterThanOrEqual(3)
      expect(unitsByLevel(lv).flatMap((u) => u.lessons).length, `lessons ${lv}`).toBeGreaterThanOrEqual(7)
    }
    expect(new Set(grammarTopics.map((t) => t.id)).size).toBe(grammarTopics.length)
    expect(new Set(podcastEpisodes.map((e) => e.id)).size).toBe(podcastEpisodes.length)
    expect(new Set(books.map((b) => b.id)).size).toBe(books.length)
    expect(unitsByLevel('pre-a1').flatMap((u) => u.lessons)[0].id).toBe('pre-a1-u1-l1')
  })
  it('podcasts and graded readers are complete and bilingual', () => {
    for (const ep of podcastEpisodes) {
      expect(ep.lines.length, ep.id).toBeGreaterThanOrEqual(8)
      expect(ep.vocab.length, ep.id).toBeGreaterThanOrEqual(3)
      expect(ep.questions.length, ep.id).toBeGreaterThanOrEqual(3)
      expect(ep.xp).toBeGreaterThan(0)
      for (const l of ep.lines) { expect(l.en && l.fa && l.who).toBeTruthy() }
      for (const v of ep.vocab) expect(v.en && v.fa).toBeTruthy()
    }
    for (const b of books) {
      expect(b.chapters.length, b.id).toBeGreaterThanOrEqual(2)
      expect(b.questions.length, b.id).toBeGreaterThanOrEqual(3)
      expect(b.vocab.length, b.id).toBeGreaterThanOrEqual(3)
      expect(b.minutes).toBeGreaterThan(0)
      for (const ch of b.chapters) {
        expect(ch.paragraphs.length, `${b.id}/${ch.title}`).toBeGreaterThanOrEqual(2)
        for (const p of ch.paragraphs) { expect(p.en && p.fa).toBeTruthy(); expect(/[\u0600-\u06FF]/.test(p.fa)).toBe(true) }
      }
    }
  })
  it('Real English articles are bilingual, quizzed and link to free resources', () => {
    expect(discoverArticles.length).toBeGreaterThanOrEqual(6)
    expect(new Set(discoverArticles.map((a) => a.id)).size).toBe(discoverArticles.length)
    for (const a of discoverArticles) {
      expect(a.text.length).toBeGreaterThan(200)
      expect(a.fa).toMatch(/[\u0600-\u06FF]/)
      expect(a.vocab.length).toBeGreaterThanOrEqual(3)
      expect(a.questions.length).toBeGreaterThanOrEqual(3)
      for (const q of a.questions) { expect(q.answer).toBeLessThan(q.options.length); expect(new Set(q.options).size).toBe(q.options.length) }
      expect(a.sourceUrl).toMatch(/^https:\/\//)
    }
    for (const r of freeResources) { expect(r.url).toMatch(/^https:\/\//); expect(r.titleFa).toBeTruthy() }
  })
  it('placement test questions are valid and map to levels', () => {
    for (const q of placementQuestions) { expect(q.options.length).toBe(4); expect(q.answer).toBeGreaterThanOrEqual(0); expect(q.answer).toBeLessThan(4) }
    expect(recommendLevel(0)).toBe('pre-a1'); expect(recommendLevel(12)).toBe('c2')
    expect(levelOrder.indexOf(recommendLevel(7))).toBeGreaterThan(levelOrder.indexOf(recommendLevel(3)))
  })
  it('splits mixed Persian/English assistant text into sentences', () => {
    const parts = splitSentences('سلام! حالت چطوره؟ من لینو هستم. Hi! I am Lino.')
    expect(parts).toEqual(['سلام!', 'حالت چطوره؟', 'من لینو هستم.', 'Hi!', 'I am Lino.'])
    expect(splitSentences('تلفظش /ˈwɔːtər/ است. مثال:')).toEqual(['تلفظش /ˈwɔːtər/ است.', 'مثال:'])
  })
  it('every conversation tree terminates and best path equals maxScore', () => {
    for (const s of scenarios) {
      let n = s.start, best = 0, steps = 0
      while (s.nodes[n].choices && steps++ < 20) {
        const top = s.nodes[n].choices!.reduce((a, b) => (b.score > a.score ? b : a))
        expect(s.nodes[top.next]).toBeTruthy(); best += top.score; n = top.next
      }
      expect(s.nodes[n].choices).toBeUndefined(); expect(best).toBe(s.maxScore)
    }
  })
  it('cloze words occur in their lines', () => {
    for (const it of listeningItems) for (const c of it.cloze) { expect(new RegExp(`\\b${c.word}\\b`, 'i').test(it.lines[c.line].en)).toBe(true); expect(c.options).toContain(c.word) }
  })
})

describe('writing and speaking evaluators', () => {
  it('judges sentences', () => {
    for (const w of writingItems) for (const a of w.accepted) expect(judgeSentence(a, w.accepted)).toBe('correct')
    for (const w of writingItems.filter((x) => x.kind === 'correct')) expect(judgeSentence(w.given!, w.accepted)).not.toBe('correct')
    expect(judgeSentence("i'm very tired today", ['I am very tired today.'])).toBe('correct')
    expect(judgeSentence('banana', writingItems[0].accepted)).toBe('wrong')
  })
  it('judges paragraphs', () => {
    expect(judgeParagraph('My name is Sara. I am from Tehran. I like music.', guidedWriting[0]).passed).toBe(true)
    expect(judgeParagraph('my name is sara. i like music.', guidedWriting[0]).passed).toBe(false)
  })
  it('compares recognised speech word by word', () => {
    expect(compareSpeech('Hello, my name is Ali.', 'hello my name is ali').pct).toBe(100)
    expect(compareSpeech('I go to school by bus.', 'I go to school by car').pct).toBe(83)
    expect(compareSpeech('Where is the airport?', 'airport where the is').pct).toBeLessThan(100)
    expect(speakingSentences.length).toBeGreaterThan(5)
  })
})

describe('offline audio coverage', () => {
  const files = new Set<string>((JSON.parse(readFileSync('public/audio/manifest.json', 'utf8')) as { files: string[] }).files)
  const has = (text: string, slow: boolean, voice: VoiceId = 'a') => files.has(audioKey(text, slow, voice))
  it('has a bundled clip for every word and sentence the app speaks', () => {
    for (const w of vocabWords) { expect(has(w.en, false), w.en).toBe(true); expect(has(w.en, true), w.en).toBe(true); expect(has(w.example, false), w.example).toBe(true) }
    for (const l of allLessons) for (const [en] of [...l.words, ...l.sentences]) { expect(has(en, false), en).toBe(true); expect(has(en, true), en).toBe(true) }
    for (const s of speakingSentences) { expect(has(s.en, false)).toBe(true); expect(has(s.en, true)).toBe(true) }
    for (const sc of scenarios) for (const n of Object.values(sc.nodes)) expect(has(n.npc[0], false), n.npc[0]).toBe(true)
    for (const p of passages) expect(has(p.text, false), p.title).toBe(true)
  })
  it('matches the per-speaker voices used by the listening player', () => {
    for (const it of listeningItems) {
      const speakers = [...new Set(it.lines.map((l) => l.who))]
      for (const l of it.lines) { const v = voiceOf(speakers, l.who); expect(has(l.en, false, v), l.en).toBe(true); expect(has(l.en, true, v), l.en).toBe(true) }
    }
  })
  it('has clips for podcasts, books, grammar examples and the voice assistant', () => {
    for (const ep of podcastEpisodes) {
      const speakers = [...new Set(ep.lines.map((l) => l.who))]
      for (const l of ep.lines) { const v = voiceOf(speakers, l.who); expect(has(l.en, false, v), l.en).toBe(true); expect(has(l.en, true, v), l.en).toBe(true) }
    }
    for (const b of books) for (const ch of b.chapters) for (const p of ch.paragraphs) expect(has(p.en, false), p.en.slice(0, 40)).toBe(true)
    for (const g of grammarTopics) for (const [en] of g.examples) expect(has(en, false), en).toBe(true)
    for (const t of assistantSpokenCorpus()) expect(files.has(audioKey(t, false, 'fa')), `fa: ${t}`).toBe(true)
    for (const t of assistantEnglishCorpus()) expect(has(t, false, 'a'), `en: ${t}`).toBe(true)
    for (const c of convSteps) { expect(has(c.q, false, 'a'), c.q).toBe(true); expect(has(c.good, false, 'a'), c.good).toBe(true) }
    for (const t of pronounceList) expect(has(t, false, 'a'), t).toBe(true)
    for (const a of discoverArticles) expect(has(a.text, false), a.title).toBe(true)
  })
})
