import { Howl } from 'howler'
import { audioKey, type VoiceId } from './hash'
import { splitSentences } from './text'
import { neuralSpeech } from './onlineTts'

// Audio strategy (works fully offline):
//  1. neural studio clips bundled with the app (public/audio) — natural and consistent,
//  2. a high-quality on-device/browser voice via Web Speech API,
//  3. any Web Speech voice (may need internet on some devices).
// The bundled clips are rendered with neural voices (Aria / Guy / Dilara), not eSpeak.
const BASE = import.meta.env.BASE_URL
let manifest: Set<string> | null = null
let manifestLoading: Promise<void> | null = null
const loadManifest = () => {
  manifestLoading ??= fetch(`${BASE}audio/manifest.json`).then((r) => r.json()).then((d: { files: string[] }) => { manifest = new Set(d.files) }).catch(() => { manifest = new Set() })
  return manifestLoading
}
if (typeof window !== 'undefined') void loadManifest()

export const speechSupported = () => typeof window !== 'undefined' && 'speechSynthesis' in window
export const audioAvailable = () => speechSupported() || manifest === null || manifest.size > 0

function prefs(): { bundledAudio?: boolean; naturalVoice?: boolean; assistantRate?: number } {
  try { return JSON.parse(localStorage.getItem('lingoup.settings') ?? '{}') } catch { return {} }
}
/** User-selected speaking pace. Clamped so a stale/corrupt saved value can never break playback. */
export function speechRate(): number {
  const r = prefs().assistantRate
  return typeof r === 'number' && Number.isFinite(r) ? Math.min(1.3, Math.max(0.7, r)) : 1
}
const isOffline = () => typeof navigator !== 'undefined' && navigator.onLine === false

const FEMALE = /aria|jenny|michelle|ana|emma|ava|samantha|victoria|zira|susan|hazel|libby|sonia|female|dilara|google us english|google uk english female/i
const MALE = /guy|christopher|eric|roger|steffan|david|mark|alex|daniel|ryan|george|farid|male|google uk english male/i

function voicesFor(lang: 'en' | 'fa'): SpeechSynthesisVoice[] {
  if (!speechSupported()) return []
  const all = window.speechSynthesis.getVoices()
  return all.filter((v) => v.lang.toLowerCase().startsWith(lang === 'fa' ? 'fa' : 'en'))
}

function scoreVoice(v: SpeechSynthesisVoice, lang: 'en' | 'fa', voice: VoiceId): number {
  let s = 0
  const n = v.name
  if (lang === 'en' && v.lang.toLowerCase() === 'en-us') s += 8
  if (lang === 'en' && /en[-_]gb/i.test(v.lang)) s += 3
  if (/natural|neural|online/i.test(n)) s += 30
  if (/google/i.test(n)) s += 26
  if (/aria|jenny|michelle|emma|ava|samantha|guy|christopher|eric|roger|steffan|ryan|sonia|libby/i.test(n)) s += 22
  if (/enhanced|premium/i.test(n)) s += 18
  if (v.localService) s += 6
  if (lang === 'en') {
    if (voice === 'a' && FEMALE.test(n)) s += 10
    if (voice === 'b' && MALE.test(n)) s += 10
    if (voice === 'a' && MALE.test(n)) s -= 5
    if (voice === 'b' && FEMALE.test(n)) s -= 5
  }
  return s
}

export function pickVoice(lang: 'en' | 'fa', voice: VoiceId = 'a'): SpeechSynthesisVoice | null {
  const list = voicesFor(lang)
  if (list.length === 0) return null
  if (prefs().naturalVoice === false) return list[0]
  return [...list].sort((a, b) => scoreVoice(b, lang, voice) - scoreVoice(a, lang, voice))[0]
}

/** Best available voice names, useful for the settings screen. */
export function availableVoices() {
  return {
    en: voicesFor('en').slice(0, 6).map((v) => v.name),
    fa: voicesFor('fa').slice(0, 4).map((v) => v.name),
    naturalEn: !!pickVoice('en', 'a') && /natural|neural|online|google|aria|jenny|samantha|enhanced|premium/i.test(pickVoice('en', 'a')?.name ?? ''),
  }
}

let token = 0
let current: Howl | null = null
let onlineHowl: Howl | null = null
const howls = new Map<string, Howl>()

function playOnline(uri: string, t: number, done: () => void) {
  onlineHowl?.stop()
  const h = new Howl({ src: [uri], format: ['mp3'], html5: false })
  onlineHowl = h
  h.once('end', () => { if (t === token) done() })
  h.once('loaderror', () => { if (t === token) done() })
  h.once('playerror', () => { if (t === token) done() })
  h.play()
}

export function cancelSpeech() {
  token++
  current?.stop(); current = null
  onlineHowl?.stop(); onlineHowl = null
  if (speechSupported()) window.speechSynthesis.cancel()
}
export const stopSpeaking = cancelSpeech

type Chunk = { text: string; pause: number }

/** Splits on clause boundaries and records a human-like pause after each one. */
function splitChunks(text: string): Chunk[] {
  const clean = text.replace(/\s+/g, ' ').trim()
  const raw = clean.match(/[^.!?؟…؛:،,]+(?:[.!?؟…؛:،,]|$)/g) ?? [clean]
  const chunks: Chunk[] = []
  let cur = ''
  for (const part of raw) {
    if ((cur + part).length > 170 && cur) { chunks.push({ text: cur.trim(), pause: 70 }); cur = part }
    else cur += part
  }
  if (cur.trim()) {
    const end = cur.trim().slice(-1)
    chunks.push({ text: cur.trim(), pause: /[.!?؟…]/.test(end) ? 210 : /[؛:،,]/.test(end) ? 130 : 60 })
  }
  return chunks
}

function webSpeakLang(text: string, lang: 'en' | 'fa', slow: boolean, voice: VoiceId, t: number, onEnd?: () => void, persona = 0) {
  if (!speechSupported()) { onEnd?.(); return }
  const synth = window.speechSynthesis
  // If no Persian voice is installed, still ask for fa-IR: most browsers fall back to a
  // generic voice, which is far better than staying silent.
  // Never read Persian with an English voice — that is what produced the bad accent.
  const v = pickVoice(lang, voice) ?? (lang === 'fa' ? null : synth.getVoices()[0] ?? null)
  if (!v && lang === 'fa') { onEnd?.(); return }
  const chunks = splitChunks(text)
  const base = (slow ? 0.74 : lang === 'fa' ? 0.98 : 1) * speechRate()
  // Distinct but natural-sounding characters: slight pitch and tempo offsets, never cartoonish.
  const personaPitch = [1, 0.88, 1.13, 0.96][persona % 4]
  const personaRate = [1, 0.98, 1.03, 0.95][persona % 4]
  const pitch = (voice === 'b' ? 0.92 : voice === 'a' ? 1.04 : 1) * personaPitch
  let i = 0
  const next = () => {
    if (t !== token) return
    if (i >= chunks.length) { onEnd?.(); return }
    const chunk = chunks[i++]
    const u = new SpeechSynthesisUtterance(chunk.text)
    u.lang = lang === 'fa' ? 'fa-IR' : 'en-US'
    if (v) u.voice = v
    const question = /[؟?]$/.test(chunk.text)
    const exclaim = /[!]$/.test(chunk.text)
    const end = /[.!?؟…]$/.test(chunk.text)
    // Human speech slows a touch on the final clause and lifts on questions.
    const contour = question ? 0.96 : end ? 0.985 : 1.015
    u.rate = Math.max(0.6, Math.min(1.6, base * personaRate * contour))
    u.pitch = Math.max(0.5, Math.min(1.8, pitch * (question ? 1.06 : exclaim ? 1.03 : 1)))
    u.volume = 1
    u.onend = () => { if (t === token) setTimeout(next, chunk.pause) }
    u.onerror = () => { if (t === token) next() }
    synth.speak(u)
  }
  next()
}

function playBundled(key: string, t: number, onEnd: (() => void) | undefined, fallback: () => void) {
  let h = howls.get(key)
  if (!h) { h = new Howl({ src: [`${BASE}audio/${key}.mp3`], preload: true, html5: false }); howls.set(key, h) }
  const howl = h
  howl.off('end'); howl.off('loaderror'); howl.off('playerror')
  // Tiny deterministic tempo variation keeps repeated studio clips from sounding machine-perfect.
  const variation = 1 + ((key.length % 5) - 2) * 0.006
  howl.rate(Math.max(0.7, Math.min(1.3, speechRate() * variation)))
  howl.once('end', () => { if (t === token) onEnd?.() })
  howl.once('loaderror', () => { howls.delete(key); if (t === token) fallback() })
  howl.once('playerror', () => { if (t === token) fallback() })
  current = howl
  howl.stop(); howl.play()
}

/** Speaks English `text`. Returns false only when no audio route exists at all. */
export function speak(text: string, slow = false, onEnd?: () => void, voice: VoiceId = 'a', opts: { persona?: number } = {}): boolean {
  cancelSpeech()
  const t = token
  const persona = opts.persona ?? 0
  const run = () => {
    if (t !== token) return
    const key = audioKey(text, slow, voice)
    const bundled = manifest?.has(key) ?? false
    const p = prefs()
    const webVoice = pickVoice('en', voice)
    const web = () => { if (webVoice) webSpeakLang(text, 'en', slow, voice, t, onEnd, persona); else onEnd?.() }
    // Prefer the neural studio clip unless the user explicitly wants browser voices.
    const preferStudio = p.bundledAudio !== false
    if (bundled && (preferStudio || isOffline() || !webVoice)) playBundled(key, t, onEnd, web)
    else if (webVoice) webSpeakLang(text, 'en', slow, voice, t, onEnd, persona)
    else if (bundled) playBundled(key, t, onEnd, () => onEnd?.())
    else onEnd?.()
  }
  if (manifest) run(); else void loadManifest().then(run)
  return audioAvailable()
}

/** Natural Persian speech for Lino, the voice assistant. Uses studio clips sentence by sentence when available. */
const PERSIAN_CHAR = /[\u0600-\u06FF]/
type FaSegment = { text: string; kind: 'clip' | 'clipEn' | 'webFa' | 'webEn' | 'skip' }

function planFa(text: string): FaSegment[] {
  const sents = splitSentences(text)
  if (sents.length === 0) return []
  if (manifest?.has(audioKey(text, false, 'fa'))) return [{ text, kind: 'clip' }]
  const hasFa = speechSupported() && !!pickVoice('fa', 'fa')
  const out: FaSegment[] = []
  let i = 0
  while (i < sents.length) {
    // Greedily take the longest run of sentences that has a studio clip.
    let matched = false
    for (let j = sents.length; j > i; j--) {
      const candidate = sents.slice(i, j).join(' ')
      if (manifest?.has(audioKey(candidate, false, 'fa'))) { out.push({ text: candidate, kind: 'clip' }); i = j; matched = true; break }
    }
    if (matched) continue
    const s = sents[i++]
    if (!PERSIAN_CHAR.test(s)) out.push({ text: s, kind: manifest?.has(audioKey(s, false, 'a')) ? 'clipEn' : 'webEn' })
    else if (hasFa) out.push({ text: s, kind: 'webFa' })
    else out.push({ text: s, kind: 'skip' })
  }
  return out
}

export function speakFa(text: string, onEnd?: () => void): boolean {
  cancelSpeech()
  const t = token
  const run = () => {
    if (t !== token) return
    const plan = planFa(text)
    if (plan.length === 0) { onEnd?.(); return }
    let idx = 0
    const next = () => {
      if (t !== token) return
      if (idx >= plan.length) { onEnd?.(); return }
      const seg = plan[idx++]
      const end = seg.text.trim().slice(-1)
      const pause = /[.!?؟…]/.test(end) ? 180 : /[،؛:]/.test(end) ? 110 : 75
      if (seg.kind === 'clip') {
        playBundled(audioKey(seg.text, false, 'fa'), t, () => window.setTimeout(next, pause), () => { if (t === token) next() })
      } else if (seg.kind === 'clipEn') {
        playBundled(audioKey(seg.text, false, 'a'), t, () => window.setTimeout(next, pause), () => { if (t === token) webSpeakLang(seg.text, 'en', false, 'a', t, next) })
      } else if (seg.kind === 'webFa') {
        const text = seg.text
        const deviceFa = () => {
          if (pickVoice('fa', 'fa')) webSpeakLang(text, 'fa', false, 'fa', t, () => window.setTimeout(next, pause))
          else next()
        }
        // Online neural Persian first: device voices often read Persian with a heavy accent,
        // or are missing entirely on Android WebView. Falls back silently when offline.
        if (!isOffline() && prefs().naturalVoice !== false) {
          void neuralSpeech(text, 'fa').then((uri) => {
            if (t !== token) return
            if (uri) playOnline(uri, t, () => window.setTimeout(next, pause))
            else deviceFa()
          })
        } else deviceFa()
      } else if (seg.kind === 'webEn') {
        if (pickVoice('en', 'a')) webSpeakLang(seg.text, 'en', false, 'a', t, () => window.setTimeout(next, pause))
        else next()
      } else next()
    }
    next()
  }
  if (manifest) run(); else void loadManifest().then(run)
  return audioAvailable()
}

/** Speaks lines one after another; the first speaker and the others get different voices. */
export function speakLines(lines: { who: string; en: string }[], slow: boolean, onLine: (i: number) => void, onDone: () => void) {
  const speakers = [...new Set(lines.map((l) => l.who))]
  const run = (i: number) => {
    if (i >= lines.length) { onDone(); return }
    onLine(i)
    const persona = speakers.indexOf(lines[i].who)
    if (!speak(lines[i].en, slow, () => setTimeout(() => run(i + 1), 140), voiceOf(speakers, lines[i].who), { persona })) onDone()
  }
  run(0)
}
export const voiceOf = (speakers: string[], who: string): VoiceId => (speakers.indexOf(who) === 0 ? 'a' : 'b')

/** Plays a single line from a multi-speaker list and calls onDone at the end. */
export function speakLineOf(lines: { who: string; en: string }[], index: number, slow = false, onDone?: () => void) {
  const speakers = [...new Set(lines.map((l) => l.who))]
  return speak(lines[index].en, slow, onDone, voiceOf(speakers, lines[index].who), { persona: speakers.indexOf(lines[index].who) })
}

interface Rec {
  lang: string; interimResults: boolean; maxAlternatives: number; continuous?: boolean
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
  start: () => void; stop: () => void
}
type RecCtor = new () => Rec

const recCtor = (): RecCtor | null => {
  const w = window as unknown as { SpeechRecognition?: RecCtor; webkitSpeechRecognition?: RecCtor }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}
export const recognitionSupported = () => typeof window !== 'undefined' && recCtor() !== null
export const recordingSupported = () => typeof window !== 'undefined' && !!navigator.mediaDevices?.getUserMedia && 'MediaRecorder' in window

export function startRecognition(onText: (t: string) => void, onError: (code: string) => void, onEnd: () => void, lang = 'en-US') {
  const C = recCtor()
  if (!C) return null
  const r = new C()
  r.lang = lang; r.interimResults = false; r.maxAlternatives = 1
  r.onresult = (e) => onText(e.results[0]?.[0]?.transcript ?? '')
  r.onerror = (e) => onError(e.error)
  r.onend = onEnd
  r.start()
  return () => r.stop()
}

export const normWords = (s: string) => s.toLowerCase().replace(/[^a-z0-9'\s]/g, ' ').replace(/'/g, '').split(/\s+/).filter(Boolean)

/** Order-aware word match (longest common subsequence). This compares recognized TEXT, not pronunciation quality. */
export function compareSpeech(target: string, heard: string) {
  const t = normWords(target), h = normWords(heard)
  const dp = Array.from({ length: t.length + 1 }, () => new Array<number>(h.length + 1).fill(0))
  for (let i = 1; i <= t.length; i++) for (let j = 1; j <= h.length; j++)
    dp[i][j] = t[i - 1] === h[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1])
  const ok = new Array<boolean>(t.length).fill(false)
  let i = t.length, j = h.length
  while (i > 0 && j > 0) {
    if (t[i - 1] === h[j - 1]) { ok[i - 1] = true; i--; j-- } else if (dp[i - 1][j] >= dp[i][j - 1]) i--; else j--
  }
  const words = t.map((w, k) => ({ w, ok: ok[k] }))
  return { pct: t.length ? Math.round((dp[t.length][h.length] / t.length) * 100) : 0, words }
}
