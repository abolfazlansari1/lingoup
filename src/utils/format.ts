const fa = new Intl.NumberFormat('fa-IR')
export const faNum = (n: number) => fa.format(n)

export const todayKey = (d = new Date()) => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const daysBetween = (a: string, b: string) => {
  const da = new Date(a + 'T00:00:00').getTime()
  const db = new Date(b + 'T00:00:00').getTime()
  return Math.round((db - da) / 86400000)
}

export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ')

export const haptic = (ms = 12) => {
  try { navigator.vibrate?.(ms) } catch { /* unsupported */ }
}
