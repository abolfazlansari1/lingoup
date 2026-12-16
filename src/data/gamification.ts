import type { DailyStats, Progress, SrsCard } from '@/types'
import { dailyXpTarget } from '@/data/options'
import { todayKey } from '@/utils/format'

export interface MissionDef {
  id: string
  title: string
  desc: string
  emoji: string
  target: number
  metric: 'lessons' | 'reviews' | 'listen' | 'goal'
  reward: { xp?: number; gems?: number }
}

export function todaysMissions(dailyMinutes: number): MissionDef[] {
  return [
    { id: 'lessons2', title: 'دو قدم جلوتر', desc: 'دو درس را کامل کن', emoji: '📘', target: 2, metric: 'lessons', reward: { xp: 20 } },
    { id: 'review8', title: 'حافظه فولادی', desc: '۸ واژه را مرور کن', emoji: '🧠', target: 8, metric: 'reviews', reward: { xp: 15 } },
    { id: 'listen1', title: 'گوش‌های تیز', desc: 'یک پادکست یا تمرین شنیداری کامل کن', emoji: '🎧', target: 1, metric: 'listen', reward: { gems: 10 } },
    { id: 'goal', title: 'هدف امروز', desc: `به ${dailyXpTarget[dailyMinutes] ?? 40} امتیاز روزانه برس`, emoji: '🎯', target: dailyXpTarget[dailyMinutes] ?? 40, metric: 'goal', reward: { gems: 15 } },
  ]
}

export function missionProgress(m: MissionDef, stats: DailyStats): number {
  switch (m.metric) {
    case 'lessons': return stats.lessons
    case 'reviews': return stats.reviews
    case 'listen': return stats.listening + stats.podcasts
    case 'goal': return stats.xp
  }
}

export const weeklyChallenge = { target: 250, reward: { gems: 60, xp: 40 }, title: 'چالش هفتگی: ۲۵۰ امتیاز', desc: 'این هفته ۲۵۰ امتیاز جمع کن تا جایزه بزرگ بگیری.' }

export function weeklyXp(progress: Progress): number {
  return Object.entries(progress.dailyXp).reduce((sum, [day, xp]) => {
    const diff = (Date.now() - new Date(day + 'T00:00:00').getTime()) / 86400000
    return diff >= 0 && diff < 7 ? sum + xp : sum
  }, 0)
}

export interface LeagueTier { id: string; name: string; nameEn: string; min: number; color: string; emoji: string }
export const leagueTiers: LeagueTier[] = [
  { id: 'bronze', name: 'برنز', nameEn: 'Bronze', min: 0, color: '#C97B4A', emoji: '🥉' },
  { id: 'silver', name: 'نقره', nameEn: 'Silver', min: 150, color: '#9AA7BD', emoji: '🥈' },
  { id: 'gold', name: 'طلا', nameEn: 'Gold', min: 350, color: '#F5B301', emoji: '🥇' },
  { id: 'platinum', name: 'پلاتین', nameEn: 'Platinum', min: 650, color: '#18C8BC', emoji: '💎' },
  { id: 'diamond', name: 'الماس', nameEn: 'Diamond', min: 1100, color: '#6D4AFF', emoji: '💠' },
]

function seeded(seed: string) {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619) }
  return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}

const rivals = ['سارا', 'امیر', 'نگار', 'کیان', 'مهسا', 'آرش', 'هستی', 'رضا', 'نیلوفر', 'سینا', 'ترانه', 'پارسا', 'یاسمن', 'بهراد']
const avatars = ['🦊', '🐼', '🦉', '🐯', '🐨', '🦁', '🐸', '🐙']

export function leagueFor(progress: Progress, weekKey: string) {
  const xp = weeklyXp(progress)
  let tier = leagueTiers[0]
  for (const t of leagueTiers) if (xp >= t.min) tier = t
  const tierIndex = leagueTiers.findIndex((t) => t.id === tier.id)
  const nextTier = leagueTiers[tierIndex + 1] ?? null
  const rng = seeded(weekKey + tier.id)
  const base = Math.max(40, xp * 0.72)
  const others = rivals.slice(0, 9).map((name, i) => ({
    id: `r${i}`, name, avatar: avatars[i % avatars.length], xp: Math.round(base * (0.55 + rng() * 1.05)), me: false,
  }))
  const board = [...others, { id: 'me', name: 'تو', avatar: '⭐', xp, me: true }].sort((a, b) => b.xp - a.xp)
  const rank = board.findIndex((b) => b.me) + 1
  return { xp, tier, tierIndex, nextTier, board, rank, promote: rank <= 3, demote: rank >= board.length - 1 && tierIndex > 0 }
}

export interface AchievementDef {
  id: string
  title: string
  desc: string
  emoji: string
  target: number
  tint: string
  progress: (p: Progress, cards: Record<string, SrsCard>) => number
}

export const achievements: AchievementDef[] = [
  { id: 'first-lesson', title: 'اولین قدم', desc: 'اولین درس را کامل کن', emoji: '🚀', target: 1, tint: 'from-[#6D4AFF] to-[#2F7BFF]', progress: (p) => Object.keys(p.completed).length },
  { id: 'lessons-10', title: 'مسافر مسیر', desc: '۱۰ درس را کامل کن', emoji: '🗺️', target: 10, tint: 'from-[#2F7BFF] to-[#18C8BC]', progress: (p) => Object.values(p.completed).reduce((s, c) => s + c.times, 0) },
  { id: 'perfect-5', title: 'بی‌نقص', desc: '۵ درس را بدون اشتباه تمام کن', emoji: '💯', target: 5, tint: 'from-[#FF9838] to-[#FF5C7A]', progress: (p) => Object.values(p.completed).filter((c) => c.perfect).length },
  { id: 'streak-7', title: 'هفت روز آتشین', desc: '۷ روز پیاپی تمرین کن', emoji: '🔥', target: 7, tint: 'from-[#FF9838] to-[#F25BC4]', progress: (p) => p.streak },
  { id: 'streak-30', title: 'قهرمان عادت', desc: '۳۰ روز پیاپی تمرین کن', emoji: '🏆', target: 30, tint: 'from-[#F25BC4] to-[#6D4AFF]', progress: (p) => p.streak },
  { id: 'xp-1000', title: 'هزار امتیازی', desc: '۱۰۰۰ امتیاز جمع کن', emoji: '⚡', target: 1000, tint: 'from-[#FF9838] to-[#FFD36B]', progress: (p) => p.xp },
  { id: 'xp-5000', title: 'ستاره درخشان', desc: '۵۰۰۰ امتیاز جمع کن', emoji: '🌟', target: 5000, tint: 'from-[#6D4AFF] to-[#F25BC4]', progress: (p) => p.xp },
  { id: 'vocab-25', title: 'واژه‌شناس', desc: '۲۵ واژه ذخیره کن', emoji: '📒', target: 25, tint: 'from-[#1FC77A] to-[#18C8BC]', progress: (_p, cards) => Object.keys(cards).length },
  { id: 'vocab-master', title: 'استاد واژگان', desc: '۲۰ واژه را یادگرفته علامت بزن', emoji: '🧠', target: 20, tint: 'from-[#18C8BC] to-[#2F7BFF]', progress: (_p, cards) => Object.values(cards).filter((c) => c.learned || (c.interval >= 21 && c.reps >= 3)).length },
  { id: 'grammar-5', title: 'کاوشگر گرامر', desc: 'در ۵ مبحث گرامر قبول شو', emoji: '📐', target: 5, tint: 'from-[#2F7BFF] to-[#6D4AFF]', progress: (p) => Object.values(p.grammar).filter((s) => s >= 75).length },
  { id: 'listener-3', title: 'قهرمان شنیداری', desc: '۳ پادکست را کامل کن', emoji: '🎧', target: 3, tint: 'from-[#F25BC4] to-[#6D4AFF]', progress: (p) => Object.values(p.podcasts).filter((x) => x.completed).length },
  { id: 'bookworm', title: 'کتاب‌خوان', desc: 'یک کتاب داستان را کامل بخوان', emoji: '📖', target: 1, tint: 'from-[#FF9838] to-[#F25BC4]', progress: (p) => Object.values(p.books).filter((b) => b.completed).length },
  { id: 'bookworm-3', title: 'کتابخانه‌دار', desc: '۳ کتاب داستان را کامل کن', emoji: '📚', target: 3, tint: 'from-[#6D4AFF] to-[#FF5C7A]', progress: (p) => Object.values(p.books).filter((b) => b.completed).length },
  { id: 'speaker-10', title: 'صدای رسا', desc: '۱۰ بار تمرین گفتاری انجام بده', emoji: '🎙️', target: 10, tint: 'from-[#18C8BC] to-[#1FC77A]', progress: (p) => p.speakingAttempts },
  { id: 'assistant-15', title: 'هم‌صحبت لینو', desc: '۱۵ پیام با دستیار صوتی رد و بدل کن', emoji: '💬', target: 15, tint: 'from-[#6D4AFF] to-[#18C8BC]', progress: (p) => p.assistantMessages },
  { id: 'accuracy-85', title: 'دقت الماسی', desc: 'با دقت بالای ۸۵٪ در ۵۰ تمرین', emoji: '🎯', target: 50, tint: 'from-[#FF5C7A] to-[#FF9838]', progress: (p) => (p.accuracy.total >= 50 && p.accuracy.correct / Math.max(1, p.accuracy.total) >= 0.85 ? 50 : 0) },
]

export function achievementStats(progress: Progress, cards: Record<string, SrsCard>) {
  const list = achievements.map((a) => {
    const value = Math.min(a.target, Math.max(0, a.progress(progress, cards)))
    return { ...a, value, done: value >= a.target }
  })
  return { list, unlocked: list.filter((a) => a.done).length, total: list.length }
}

export const shopItems = [
  { id: 'heart', title: 'جان کامل', desc: 'یک جان به قلب‌هایت اضافه کن', emoji: '❤️', cost: 40 },
  { id: 'freeze', title: 'سپر استریک', desc: 'یک روز غیبت را خودکار جبران می‌کند', emoji: '🧊', cost: 120 },
] as const

export const todayStats = (p: Progress, day = todayKey()): DailyStats => p.daily[day] ?? { xp: 0, lessons: 0, minutes: 0, reviews: 0, words: 0, listening: 0, speaking: 0, reading: 0, podcasts: 0, books: 0, assistant: 0 }
