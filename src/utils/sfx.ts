// Tiny synthesized sound effects (Web Audio) — no audio files needed, works offline.
type Sfx = 'correct' | 'wrong' | 'complete' | 'tap'

let ctx: AudioContext | null = null

const NOTES: Record<Sfx, { f: number; t: number; d: number; type?: OscillatorType; g?: number }[]> = {
  correct: [{ f: 659, t: 0, d: 0.12 }, { f: 880, t: 0.1, d: 0.22 }],
  wrong: [{ f: 220, t: 0, d: 0.16, type: 'triangle' }, { f: 165, t: 0.12, d: 0.24, type: 'triangle' }],
  complete: [{ f: 523, t: 0, d: 0.14 }, { f: 659, t: 0.12, d: 0.14 }, { f: 784, t: 0.24, d: 0.14 }, { f: 1047, t: 0.36, d: 0.32 }],
  tap: [{ f: 440, t: 0, d: 0.05, g: 0.04 }],
}

export function playSfx(kind: Sfx) {
  if (typeof window === 'undefined') return
  try {
    const w = window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext }
    const AC = w.AudioContext ?? w.webkitAudioContext
    if (!AC) return
    ctx ??= new AC()
    if (ctx.state === 'suspended') void ctx.resume()
    const now = ctx.currentTime
    for (const n of NOTES[kind]) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = n.type ?? 'sine'
      osc.frequency.value = n.f
      gain.gain.setValueAtTime(0.0001, now + n.t)
      gain.gain.exponentialRampToValueAtTime(n.g ?? 0.12, now + n.t + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + n.t)
      osc.stop(now + n.t + n.d + 0.03)
    }
  } catch { /* audio not available */ }
}
