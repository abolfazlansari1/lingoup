/**
 * A very quiet generative ambient pad, produced locally with Web Audio.
 * No file download, no network and no autoplay: it only starts from a user gesture
 * (the settings toggle) or a later interaction, so it is safe on mobile WebViews.
 */
let ctx: AudioContext | null = null
let nodes: { osc: OscillatorNode; gain: GainNode }[] = []
let master: GainNode | null = null
let lfo: OscillatorNode | null = null

const CHORD = [146.83, 220, 293.66, 369.99] // D3 A3 D4 F#4 — a warm, softly unresolved major colour

export function ambientPlaying() { return nodes.length > 0 }

export function startAmbient() {
  if (nodes.length) return
  try {
    ctx ??= new AudioContext()
    void ctx.resume()
    master = ctx.createGain()
    master.gain.value = 0.0001
    master.connect(ctx.destination)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 900
    filter.Q.value = 0.4
    filter.connect(master)

    for (const [i, freq] of CHORD.entries()) {
      const osc = ctx.createOscillator()
      osc.type = i % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.value = freq
      const gain = ctx.createGain()
      gain.gain.value = i === 0 ? 0.5 : 0.22
      osc.connect(gain).connect(filter)
      osc.start()
      nodes.push({ osc, gain })
    }

    // Slow breathing so the pad never feels like a constant beep.
    lfo = ctx.createOscillator()
    lfo.frequency.value = 0.06
    const lfoGain = ctx.createGain()
    lfoGain.gain.value = 0.012
    lfo.connect(lfoGain).connect(master.gain)
    lfo.start()

    master.gain.linearRampToValueAtTime(0.018, ctx.currentTime + 1.4)
  } catch {
    stopAmbient()
  }
}

export function stopAmbient() {
  if (!ctx || !master) return
  const t = ctx.currentTime
  master.gain.cancelScheduledValues(t)
  master.gain.setTargetAtTime(0.0001, t, 0.12)
  const old = nodes, oldLfo = lfo
  nodes = []; lfo = null; master = null
  window.setTimeout(() => {
    old.forEach(({ osc, gain }) => { try { osc.stop(); gain.disconnect() } catch { /* already stopped */ } })
    try { oldLfo?.stop() } catch { /* already stopped */ }
  }, 500)
}

/** Restores the setting after the first user interaction (browsers block autoplay otherwise). */
export function resumeAmbientIfEnabled(enabled: boolean) {
  if (enabled) startAmbient()
}
