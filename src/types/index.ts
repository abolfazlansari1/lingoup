export type ThemeMode = 'system' | 'light' | 'dark'
export type FontSize = 'sm' | 'md' | 'lg'
export type CefrLevel = 'pre-a1' | 'a1' | 'a2' | 'b1' | 'b2' | 'c1' | 'c2'
export type GoalId = 'conversation' | 'travel' | 'abroad' | 'career' | 'movies' | 'gaming' | 'fluency' | 'academic'
export type InterestId = 'daily' | 'food' | 'travel' | 'tech' | 'business' | 'education' | 'health' | 'entertainment' | 'gaming' | 'programming' | 'nature' | 'relationships'

export interface Settings {
  theme: ThemeMode
  fontSize: FontSize
  sound: boolean
  music: boolean
  haptics: boolean
  phonePreview: boolean
  bundledAudio: boolean
  /** Prefer the most natural voice available (online neural voices when present). */
  naturalVoice: boolean
  /** Play assistant replies aloud automatically. */
  assistantVoice: boolean
  /** Speaking pace for the assistant (0.8 = calm, 1 = natural, 1.2 = brisk). */
  assistantRate: number
  /** Show Persian translation under English content automatically where available. */
  autoTranslation: boolean
  notifications: boolean
  /** Local daily reminder hour (0-23). */
  reminderHour: number
  /** Use the online AI brain for free-form chat (falls back to the offline engine). */
  aiEnabled: boolean
  /** CORS proxy endpoint that holds the upstream API key. */
  aiEndpoint: string
  /** Client token accepted by the proxy (not the upstream key). */
  aiToken: string
  /** Upstream model name selected on the proxy. */
  aiModel: string
}

export interface Profile {
  name: string
  avatar: number
  goal: GoalId
  level: CefrLevel
  dailyMinutes: 5 | 10 | 15 | 20 | 30
  interests: InterestId[]
  createdAt: string
}

export interface DailyStats {
  xp: number
  lessons: number
  minutes: number
  reviews: number
  words: number
  listening: number
  speaking: number
  reading: number
  podcasts: number
  books: number
  assistant: number
}

export interface PodcastProgress { line: number; completed: boolean; listenedSeconds: number }
export interface BookProgress { chapter: number; completed: boolean; chaptersDone: number[]; percent: number }

export interface Progress {
  xp: number
  gems: number
  hearts: number
  streak: number
  lastActiveDate: string | null
  dailyXp: Record<string, number>
  studySeconds: number
  heartsAt: number | null
  completed: Record<string, { perfect: boolean; times: number }>
  accuracy: { correct: number; total: number }
  grammar: Record<string, number>
  activity: Record<string, number>
  speakingAttempts: number
  daily: Record<string, DailyStats>
  claimedMissions: { date: string; ids: string[] }
  claimedWeekly: string[]
  podcasts: Record<string, PodcastProgress>
  books: Record<string, BookProgress>
  streakFreezes: number
  assistantMessages: number
}

export interface BackupFile {
  app: 'lingoup'
  schema: number
  exportedAt: string
  profile: Profile | null
  progress: Progress
  settings: Settings
  vocab?: { cards: Record<string, SrsCard>; collections: Collection[]; stats: SrsStats }
}

export interface LessonSeed {
  title: string
  tip?: string
  words: [string, string][]
  sentences: [string, string][]
}
export interface UnitSeed { title: string; subtitle: string; lessons: LessonSeed[] }
export interface Lesson extends LessonSeed { id: string; level: CefrLevel; unitIndex: number; index: number }
export interface Unit { id: string; level: CefrLevel; title: string; subtitle: string; lessons: Lesson[] }

export type Exercise =
  | { id: string; type: 'mc'; prompt: string; promptLtr: boolean; optionsLtr: boolean; options: string[]; answer: number; explain: string; audio?: string; hidePrompt?: boolean }
  | { id: string; type: 'tf'; en: string; fa: string; isTrue: boolean; explain: string }
  | { id: string; type: 'fill'; before: string; after: string; options: string[]; answer: number; fa: string; explain: string }
  | { id: string; type: 'build'; fa: string; words: string[]; answer: string[]; explain: string }
  | { id: string; type: 'match'; pairs: [string, string][]; explain: string }
  | { id: string; type: 'speak'; en: string; fa: string; explain: string }
  | { id: string; type: 'type'; fa: string; answer: string; explain: string }

export type VocabCategory = 'daily' | 'food' | 'travel' | 'tech' | 'business' | 'education' | 'health' | 'shopping' | 'relationships' | 'entertainment' | 'gaming' | 'programming' | 'internet' | 'emotions' | 'nature' | 'transport'
export interface VocabWord {
  id: string; en: string; ipa: string; pos: string; fa: string; level: CefrLevel; category: VocabCategory
  example: string; exampleFa: string; synonyms: string[]; antonyms: string[]
}
export interface SrsCard {
  id: string; ease: number; interval: number; reps: number; lapses: number; due: number
  last: number | null; reviews: number; learned: boolean; addedAt: number
}
export interface Collection { id: string; name: string; wordIds: string[] }
export interface SrsStats { byDay: Record<string, number>; correct: number; total: number }

export interface QuizQ { q: string; qFa?: string; options: string[]; answer: number; explain: string }
export interface GrammarTopic {
  id: string; level: CefrLevel; title: string; titleEn: string; summary: string
  explain: string[]; examples: [string, string][]; mistakes: { wrong: string; right: string; why: string }[]
  practice: QuizQ[]; quiz: QuizQ[]
}

export interface DialogueLine { who: string; en: string; fa: string }
export interface ListeningItem {
  id: string; level: CefrLevel; title: string; fa: string; lines: DialogueLine[]
  cloze: { line: number; word: string; options: string[] }[]
  questions: QuizQ[]
}
export interface ConvChoice { en: string; fa: string; next: string; score: 0 | 1 | 2; feedback: string }
export interface ConvNode { npc: [string, string]; choices?: ConvChoice[] }
export interface Scenario {
  id: string; level: CefrLevel; title: string; description: string; vocab: [string, string][]
  start: string; nodes: Record<string, ConvNode>; maxScore: number
}
export interface Passage { id: string; level: CefrLevel; kind: string; title: string; text: string; fa: string; questions: QuizQ[] }
export interface WritingItem { id: string; kind: 'translate' | 'correct'; fa: string; given?: string; accepted: string[] }
export interface GuidedWriting { id: string; fa: string; minSentences: number; checks: { label: string; test: string }[] }

/* ---------- Podcasts ---------- */
export interface PodcastLine { who: string; en: string; fa: string }
export interface PodcastEpisode {
  id: string
  level: CefrLevel
  title: string
  titleFa: string
  show: string
  category: string
  description: string
  summaryFa: string
  cover: 'violet' | 'sunset' | 'mint' | 'night' | 'berry' | 'ocean'
  emoji: string
  hosts: [string, string]
  lines: PodcastLine[]
  vocab: { en: string; fa: string; note?: string }[]
  questions: QuizQ[]
  xp: number
}

/* ---------- Graded readers ---------- */
export interface BookParagraph { en: string; fa: string }
export interface BookChapter { title: string; titleFa: string; paragraphs: BookParagraph[] }
export interface Book {
  id: string
  level: CefrLevel
  title: string
  titleFa: string
  author: string
  genre: string
  description: string
  cover: 'violet' | 'sunset' | 'mint' | 'night' | 'berry' | 'ocean'
  emoji: string
  minutes: number
  chapters: BookChapter[]
  vocab: { en: string; fa: string }[]
  questions: QuizQ[]
  xp: number
}

/* ---------- Assistant ---------- */
export interface AssistantAction { label: string; kind: 'prompt' | 'navigate'; value: string }
export interface AssistantReply {
  fa: string
  en?: string
  speak?: string
  speakLang?: 'fa' | 'en'
  actions?: AssistantAction[]
  state?: AssistantState
  award?: { key: string; pct: number; xp: number }
  effect?: 'dark' | 'light'
  track?: 'speaking' | 'assistant'
}
export interface AssistantState {
  mode: 'idle' | 'quiz' | 'conversation' | 'pronounce'
  step?: number
  score?: number
  topic?: string
}
