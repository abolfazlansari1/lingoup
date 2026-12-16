/** Local daily study reminder. Uses the browser Notification API; no push service, no account. */
const KEY = 'lingoup.reminder'

export type ReminderPermission = 'unsupported' | 'default' | 'granted' | 'denied'

export function notificationPermission(): ReminderPermission {
  if (typeof Notification === 'undefined') return 'unsupported'
  return Notification.permission as ReminderPermission
}

export async function requestNotifications(): Promise<ReminderPermission> {
  if (notificationPermission() === 'unsupported') return 'unsupported'
  if (notificationPermission() === 'granted') return 'granted'
  try { return await Notification.requestPermission() as ReminderPermission } catch { return 'denied' }
}

function notify(title: string, body: string) {
  if (notificationPermission() !== 'granted') return
  try { new Notification(title, { body, tag: 'lingoup-daily', silent: true }) } catch { /* WebView may not allow notifications */ }
}

/**
 * Shows at most one reminder per day, shortly after the chosen hour and only when
 * today's goal is not complete. Calling this on app open makes the feature work even
 * when the tab was closed at reminder time.
 */
export function maybeRemind(hour: number, goalDone: () => boolean) {
  const now = new Date()
  const day = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
  if (now.getHours() < hour || goalDone()) return
  let last = ''
  try { last = localStorage.getItem(KEY) ?? '' } catch { /* private mode */ }
  if (last === day) return
  notify('لینگوآپ · یادآوری امروز', 'هنوز هدف امروزت رو نزدی. یک درس کوتاه یا پنج دقیقه مرور واژه، کافیه استریکت حفظ کنی.')
  try { localStorage.setItem(KEY, day) } catch { /* private mode */ }
}

/** Schedules the reminder while the app is open; returns a cleanup function. */
export function scheduleReminder(hour: number, goalDone: () => boolean): () => void {
  const now = new Date()
  const at = new Date(now)
  at.setHours(hour, 0, 0, 0)
  if (at <= now) at.setDate(at.getDate() + 1)
  const timer = window.setTimeout(() => maybeRemind(hour, goalDone), at.getTime() - now.getTime())
  return () => window.clearTimeout(timer)
}
