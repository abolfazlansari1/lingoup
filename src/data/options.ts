import type { CefrLevel, GoalId, InterestId } from '@/types'

export const goals: { id: GoalId; label: string; hint: string; emoji: string; tint: string }[] = [
  { id: 'conversation', label: 'مکالمه روزمره', hint: 'گپ زدن راحت با دیگران', emoji: '💬', tint: 'from-[#6D4AFF] to-[#2F7BFF]' },
  { id: 'travel', label: 'سفر', hint: 'فرودگاه، هتل، رستوران', emoji: '✈️', tint: 'from-[#18C8BC] to-[#2F7BFF]' },
  { id: 'abroad', label: 'تحصیل در خارج', hint: 'آمادگی برای دانشگاه', emoji: '🎓', tint: 'from-[#2F7BFF] to-[#6D4AFF]' },
  { id: 'career', label: 'پیشرفت شغلی', hint: 'ایمیل، جلسه، مصاحبه', emoji: '💼', tint: 'from-[#FF9838] to-[#FF5C7A]' },
  { id: 'movies', label: 'فیلم و سرگرمی', hint: 'فهمیدن بدون زیرنویس', emoji: '🎬', tint: 'from-[#F25BC4] to-[#6D4AFF]' },
  { id: 'gaming', label: 'بازی', hint: 'ارتباط در بازی‌های آنلاین', emoji: '🎮', tint: 'from-[#6D4AFF] to-[#F25BC4]' },
  { id: 'fluency', label: 'تسلط عمومی', hint: 'پیشرفت در همه مهارت‌ها', emoji: '🌟', tint: 'from-[#FF9838] to-[#F25BC4]' },
  { id: 'academic', label: 'انگلیسی آکادمیک', hint: 'مقاله و ارائه', emoji: '📚', tint: 'from-[#1FC77A] to-[#18C8BC]' },
]

export const levels: { id: CefrLevel; label: string; hint: string; badge: string; color: string }[] = [
  { id: 'pre-a1', label: 'کاملاً مبتدی', hint: 'از حروف و کلمات اول شروع می‌کنم', badge: 'شروع', color: '#18C8BC' },
  { id: 'a1', label: 'A1', hint: 'جمله‌های خیلی ساده می‌سازم', badge: 'مبتدی', color: '#1FC77A' },
  { id: 'a2', label: 'A2', hint: 'درباره موضوع‌های روزمره حرف می‌زنم', badge: 'پایه', color: '#2F7BFF' },
  { id: 'b1', label: 'B1', hint: 'مکالمه‌های ساده را دنبال می‌کنم', badge: 'میانی', color: '#6D4AFF' },
  { id: 'b2', label: 'B2', hint: 'متن‌های پیچیده را می‌فهمم', badge: 'میانی+', color: '#F25BC4' },
  { id: 'c1', label: 'C1', hint: 'روان و دقیق صحبت می‌کنم', badge: 'پیشرفته', color: '#FF9838' },
  { id: 'c2', label: 'C2', hint: 'نزدیک به زبان‌آموز بومی', badge: 'تسلط', color: '#FF5C7A' },
]

export const dailyOptions = [5, 10, 15, 20, 30] as const
export const dailyXpTarget: Record<number, number> = { 5: 20, 10: 40, 15: 60, 20: 80, 30: 120 }

export const interests: { id: InterestId; label: string; emoji: string }[] = [
  { id: 'daily', label: 'زندگی روزمره', emoji: '☀️' }, { id: 'food', label: 'غذا', emoji: '🍲' }, { id: 'travel', label: 'سفر', emoji: '🧳' },
  { id: 'tech', label: 'فناوری', emoji: '💡' }, { id: 'business', label: 'کسب‌وکار', emoji: '📈' }, { id: 'education', label: 'تحصیل', emoji: '🎓' },
  { id: 'health', label: 'سلامت', emoji: '🌿' }, { id: 'entertainment', label: 'سرگرمی', emoji: '🎧' }, { id: 'gaming', label: 'بازی', emoji: '🎮' },
  { id: 'programming', label: 'برنامه‌نویسی', emoji: '💻' }, { id: 'nature', label: 'طبیعت', emoji: '🏔️' }, { id: 'relationships', label: 'روابط', emoji: '🤝' },
]

export const levelLabel = (l: CefrLevel) => (l === 'pre-a1' ? 'مبتدی' : l.toUpperCase())
export const levelColor = (l: CefrLevel) => levels.find((x) => x.id === l)?.color ?? '#6D4AFF'
export const avatarColors = ['#6D4AFF', '#2F7BFF', '#FF9838', '#1FC77A', '#FF5C7A', '#18C8BC', '#F25BC4', '#64748B']
export const avatarEmojis = ['🦊', '🐼', '🦉', '🐯', '🐨', '🦁', '🐸', '🐙']
