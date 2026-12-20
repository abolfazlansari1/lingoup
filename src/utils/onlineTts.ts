/**
 * Optional neural speech for free-form text (Lino's Persian replies).
 * The proxy holds the TTS credentials; this module only knows its public URL
 * and the same low-privilege client token used for chat.
 */
import { AI_TOKEN } from './ai'

const TTS_URL = 'https://wbapp-3pclen32cizhrftrv6u5iu.apps.workbuddy.host/tts?sharecode=J54Y7JOY66'
const cache = new Map<string, string>()

/** Returns a playable data URI, or null when the service is unavailable. */
export async function neuralSpeech(text: string, lang: 'fa' | 'en'): Promise<string | null> {
  const clean = text.trim()
  if (!clean) return null
  const key = `${lang}|${clean}`
  const hit = cache.get(key)
  if (hit) return hit
  if (cache.size > 80) cache.clear()
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 12000)
  try {
    const res = await fetch(TTS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-lingoup-token': AI_TOKEN },
      body: JSON.stringify({ text: clean, lang }),
      signal: controller.signal,
    })
    if (!res.ok) return null
    const data = await res.json() as { audio?: string }
    if (!data?.audio) return null
    const uri = `data:audio/mpeg;base64,${data.audio}`
    cache.set(key, uri)
    return uri
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}
