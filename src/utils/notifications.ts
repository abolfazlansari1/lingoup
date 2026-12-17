/**
 * Daily study reminder — no account, no push server.
 * On Android we use Capacitor local notifications (works with the app closed).
 * On the web we use the browser Notification API; when permission is unavailable
 * we still show an in-app reminder through a callback.
 */
import { Capacitor } from '@capacitor/core'
import { LocalNotifications } from '@capacitor/local-notifications'

const KEY = 'lingoup.reminder'
const ID = 4210

export type ReminderPermission = 'unsupported' | 'default' | 'granted' | 'denied'

export interface ReminderInfo {
  name?: string
  streak?: number
  dueWords?: number
  goalLabel?: string
  dailyXp?: number
  targetXp?: number
}

export function notificationPermission(): ReminderPermission {
  if (Capacitor.isNativePlatform()) return 'granted'
  if (typeof Notification === 'undefined') return 'unsupported'
  return Notification.permission as ReminderPermission
}

export async function requestNotifications(): Promise<ReminderPermission> {
  if (Capacitor.isNativePlatform()) {
    try {
      const r = await LocalNotifications.requestPermissions()
      return r.display === 'granted' ? 'granted' : 'denied'
    } catch { return 'denied' }
  }
  if (typeof Notification === 'undefined') return 'unsupported'
  if (Notification.permission === 'granted') return 'granted'
  try { return await Notification.requestPermission() as ReminderPermission } catch { return 'denied' }
}

export function reminderBody(info?: ReminderInfo): string {
  const bits: string[] = []
  if (info?.dailyXp !== undefined && info.targetXp) bits.push(`امروز ${info.dailyXp} از ${info.targetXp} امتیاز داری`)
  if (info?.dueWords) bits.push(`${info.dueWords} کلمه منتظر مرورند`)
  if (info?.goalLabel) bits.push(`هدف تو «${info.goalLabel}» است`)
  if (info?.streak) bits.push(`استریک ${info.streak} روزهات رو حفظ کن`)
  const tail = bits.length ? `${bits.join(' · ')}.` : 'یک درس کوتاه یا پنج دقیقه مرور واژه کافیه.'
  return `${info?.name ? `${info.name}، ` : ''}وقت آن است به یادگیری انگلیسی برگردی. ${tail}`
}

async function notify(title: string, text: string) {
  if (Capacitor.isNativePlatform()) {
    try {
      await LocalNotifications.schedule({
        notifications: [{ id: ID, title, body: text, schedule: { at: new Date(Date.now() + 1500) } }],
      })
      return
    } catch { /* fall through */ }
  }
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  try { new Notification(title, { body: text, tag: 'lingoup-daily', silent: true }) } catch { /* WebView may block it */ }
}

/** At most one reminder per day, after the chosen hour, only while the goal is open. */
export function maybeRemind(hour: number, goalDone: () => boolean, info?: ReminderInfo, onInApp?: (text: string) => void) {
  const now = new Date()
  const day = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`
  if (now.getHours() < hour || goalDone()) return
  let last = ''
  try { last = localStorage.getItem(KEY) ?? '' } catch { /* private mode */ }
  if (last === day) return
  const text = reminderBody(info)
  void notify('لینگوآپ · یادآوری امروز', text)
  onInApp?.(text)
  try { localStorage.setItem(KEY, day) } catch { /* private mode */ }
}

function nextHour(hour: number): Date {
  const at = new Date()
  at.setHours(hour, 0, 0, 0)
  if (at <= new Date()) at.setDate(at.getDate() + 1)
  return at
}

/** Schedule a real local notification every day at the chosen hour (native) or while the tab is open (web). */
export function scheduleReminder(hour: number, info?: ReminderInfo): () => void {
  if (!Capacitor.isNativePlatform()) {
    const timer = window.setTimeout(() => {
      void notify('لینگوآپ · یادآوری امروز', reminderBody(info))
    }, nextHour(hour).getTime() - Date.now())
    return () => window.clearTimeout(timer)
  }
  void LocalNotifications.cancel({ notifications: [{ id: ID }] }).catch(() => undefined)
  void LocalNotifications.schedule({
    notifications: [{ id: ID, title: 'لینگوآپ · یادآوری امروز', body: reminderBody(info), schedule: { at: nextHour(hour), repeats: true } }],
  }).catch(() => undefined)
  return () => { void LocalNotifications.cancel({ notifications: [{ id: ID }] }).catch(() => undefined) }
}

/** Immediate sample notification from the settings screen. */
export async function testReminder(info?: ReminderInfo): Promise<void> {
  await notify('لینگوآپ · تست اعلان', reminderBody(info))
}
