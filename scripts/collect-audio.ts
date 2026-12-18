// Lists every text the app can speak, so scripts/generate-audio.py can pre-render natural neural audio offline.
import { vocabWords } from '../src/data/vocabulary/words'
import { allLessons } from '../src/data/curriculum'
import { speakingSentences } from '../src/data/speaking/sentences'
import { listeningItems } from '../src/data/listening/items'
import { scenarios } from '../src/data/conversations/scenarios'
import { passages } from '../src/data/reading/passages'
import { grammarTopics } from '../src/data/grammar/topics'
import { podcastEpisodes } from '../src/data/podcasts/episodes'
import { books } from '../src/data/books/library'
import { discoverArticles } from '../src/data/discover/articles'
import { assistantEnglishCorpus, assistantSpokenCorpus } from '../src/features/assistant/script'
import { audioKey, type VoiceId } from '../src/utils/hash'

const out = new Map<string, { key: string; text: string; slow: boolean; voice: VoiceId }>()
const add = (text: string, slow: boolean, voice: VoiceId = 'a') => {
  const clean = text.trim()
  if (!clean) return
  const key = audioKey(clean, slow, voice)
  if (!out.has(key)) out.set(key, { key, text: clean, slow, voice })
}
const voiceOf = (speakers: string[], who: string): VoiceId => (speakers.indexOf(who) === 0 ? 'a' : 'b')

// Vocabulary: word (normal + slow) and its example sentence.
for (const w of vocabWords) { add(w.en, false); add(w.en, true); add(w.example, false) }

// Lessons: every word and sentence (normal + slow).
for (const l of allLessons) {
  for (const [en] of l.words) { add(en, false); add(en, true) }
  for (const [en] of l.sentences) { add(en, false); add(en, true) }
}

// Speaking practice: model sentences (normal + slow).
for (const s of speakingSentences) { add(s.en, false); add(s.en, true) }

// Listening items: each speaker gets their own voice (normal + slow).
for (const it of listeningItems) {
  const speakers = [...new Set(it.lines.map((l) => l.who))]
  for (const l of it.lines) { const v = voiceOf(speakers, l.who); add(l.en, false, v); add(l.en, true, v) }
}

// Conversation scenarios, reading passages and grammar examples.
for (const sc of scenarios) for (const n of Object.values(sc.nodes)) add(n.npc[0], false)
for (const p of passages) add(p.text, false)
for (const g of grammarTopics) for (const [en] of g.examples) add(en, false)

// Podcasts: two hosts, normal + slow.
for (const ep of podcastEpisodes) {
  const speakers = [...new Set(ep.lines.map((l) => l.who))]
  for (const l of ep.lines) { const v = voiceOf(speakers, l.who); add(l.en, false, v); add(l.en, true, v) }
}

// Graded readers: each paragraph read aloud by the narrator voice.
for (const b of books) for (const ch of b.chapters) for (const p of ch.paragraphs) add(p.en, false)

// Real English articles: full bilingual texts read aloud by the narrator voice.
for (const a of discoverArticles) add(a.text, false)

// Lino, the voice assistant: English model sentences + Persian spoken lines.
for (const t of assistantEnglishCorpus()) add(t, false, 'a')
for (const t of assistantSpokenCorpus()) add(t, false, 'fa')

console.log(JSON.stringify([...out.values()]))
