/**
 * Daily study reminder + streak-save reminder.
 * On Android these are real local notifications (they work with the app closed).
 * On the web we use the browser Notification API, with an in-app toast fallback.
 */
import { Capacitor } from '@capacitor/core'
import { LocalNotifications } from '@capacitor/local-notifications'

const KEY = 'lingoup.reminder'
const STREAK_KEY = 'lingoup.streakReminder'
const ID = 4210
const STREAK_ID = 4211
/** The streak is lost at midnight, so warn four hours earlier. */
export const STREAK_SAVE_HOUR = 20

export type ReminderPermission = 'unsupported' | 'default' | 'granted' | 'denied'

export interface ReminderInfo {
  name?: string
  streak?: number
  dueWords?: number
  goalLabel?: string
  dailyXp?: number
  targetXp?: number
}

export interface ReminderOptions {
  goalDone?: () => boolean
  studiedToday?: () => boolean
  streak?: number
  onInApp?: (text: string) => void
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

const dayKey = () => {
  const d = new Date()
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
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

/** Four-hours-to-midnight message, tied to the learner's real numbers. */
export function streakBody(info?: ReminderInfo): string {
  const streak = info?.streak ?? 0
  const xp = info?.dailyXp ?? 0
  const target = info?.targetXp ?? 40
  const need = Math.max(0, target - xp)
  const tail = need > 0
    ? `امروز ${xp} از ${target} امتیاز داری؛ ${need} امتیاز دیگر یا یک درس کوتاه کافی است.`
    : 'هدف امروزت کامل است؛ فقط وارد برنامه شو تا استریکت بماند.'
  return `${info?.name ? `${info.name}، ` : ''}فقط ۴ ساعت تا پایان امروز باقی مانده و استریک ${streak} روزهات در خطر است. ${tail}`
}

async function notify(title: string, text: string) {
  if (Capacitor.isNativePlatform()) {
    try {
      await LocalNotifications.schedule({
        notifications: [{ id: ID, title, body: text, schedule: { at: new Date(Date.now() + 1200) } }],
      })
      return
    } catch { /* fall through */ }
  }
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return
  try { new Notification(title, { body: text, tag: 'lingoup-daily', silent: true }) } catch { /* WebView may block it */ }
}

function wasSent(key: string): boolean {
  try { return localStorage.getItem(key) === dayKey() } catch { return false }
}
function markSent(key: string) {
  try { localStorage.setItem(key, dayKey()) } catch { /* private mode */ }
}

/** At most one daily reminder per day, after the chosen hour, only while the goal is open. */
export function maybeRemind(hour: number, goalDone: () => boolean, info?: ReminderInfo, onInApp?: (text: string) => void) {
  if (new Date().getHours() < hour || goalDone() || wasSent(KEY)) return
  const text = reminderBody(info)
  void notify('لینگوآپ · یادآوری امروز', text)
  onInApp?.(text)
  markSent(KEY)
}

/** Four hours before the streak breaks, if the learner has not studied today. */
export function maybeStreakRemind(streak: number, studiedToday: () => boolean, info?: ReminderInfo, onInApp?: (text: string) => void) {
  if (streak <= 0 || new Date().getHours() < STREAK_SAVE_HOUR || studiedToday() || wasSent(STREAK_KEY)) return
  const text = streakBody({ ...info, streak })
  void notify('لینگوآپ · استریکت در خطر است', text)
  onInApp?.(text)
  markSent(STREAK_KEY)
}

function nextAt(hour: number): Date {
  const at = new Date()
  at.setHours(hour, 0, 0, 0)
  if (at <= new Date()) at.setDate(at.getDate() + 1)
  return at
}

/**
 * Schedule both reminders. Native uses real repeating local notifications;
 * the web keeps a one-minute check while the page is open.
 */
export function scheduleReminder(hour: number, info?: ReminderInfo, opts: ReminderOptions = {}): () => void {
  const studied = () => opts.studiedToday?.() ?? false
  if (!Capacitor.isNativePlatform()) {
    const timer = window.setInterval(() => {
      maybeRemind(hour, opts.goalDone ?? (() => false), info, opts.onInApp)
      maybeStreakRemind(opts.streak ?? info?.streak ?? 0, studied, info, opts.onInApp)
    }, 60_000)
    return () => window.clearInterval(timer)
  }

  void LocalNotifications.cancel({ notifications: [{ id: ID }, { id: STREAK_ID }] }).catch(() => undefined)
  const daily = opts.goalDone?.() ? null : {
    id: ID, title: 'لینگوآپ · یادآوری امروز', body: reminderBody(info),
    schedule: { at: nextAt(hour), repeats: true, every: 'day' as const },
  }
  const streakOn = (opts.streak ?? info?.streak ?? 0) > 0 && !studied()
  const streak = streakOn ? {
    id: STREAK_ID, title: 'لینگوآپ · استریکت در خطر است', body: streakBody({ ...info, streak: opts.streak ?? info?.streak }),
    schedule: { at: nextAt(STREAK_SAVE_HOUR), repeats: true, every: 'day' as const },
  } : null
  const active: Parameters<typeof LocalNotifications.schedule>[0]['notifications'] = []
  if (daily) active.push(daily)
  if (streak) active.push(streak)
  if (active.length) void LocalNotifications.schedule({ notifications: active }).catch(() => undefined)
  return () => { void LocalNotifications.cancel({ notifications: [{ id: ID }, { id: STREAK_ID }] }).catch(() => undefined) }
}

/** Immediate sample notification from the settings screen. */
export async function testReminder(info?: ReminderInfo): Promise<void> {
  await notify('لینگوآپ · تست اعلان', reminderBody(info))
}

/** Immediate sample of the four-hours-left streak warning. */
export async function testStreakReminder(info?: ReminderInfo): Promise<void> {
  await notify('لینگوآپ · استریکت در خطر است', streakBody({ ...info, streak: info?.streak || 7 }))
}
