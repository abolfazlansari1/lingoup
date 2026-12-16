import type { CefrLevel } from '@/types'

export interface PlacementQuestion {
  id: string
  level: CefrLevel
  q: string
  options: string[]
  answer: number
  note: string
}

export const placementQuestions: PlacementQuestion[] = [
  { id: 'p1', level: 'pre-a1', q: 'کدام کلمه به معنی «آب» است؟', options: ['Bread', 'Water', 'Book', 'Chair'], answer: 1, note: 'water = آب' },
  { id: 'p2', level: 'pre-a1', q: '«ممنون» به انگلیسی چه می‌شود؟', options: ['Sorry', 'Goodbye', 'Thanks', 'Please'], answer: 2, note: 'thanks = ممنون' },
  { id: 'p3', level: 'a1', q: 'She ___ a teacher.', options: ['is', 'are', 'am', 'be'], answer: 0, note: 'برای she از is استفاده می‌کنیم.' },
  { id: 'p4', level: 'a1', q: 'I ___ to school every day.', options: ['goes', 'going', 'go', 'gone'], answer: 2, note: 'با I فعل ساده می‌آید: I go.' },
  { id: 'p5', level: 'a2', q: 'Yesterday I ___ a great movie.', options: ['watch', 'watched', 'watches', 'watching'], answer: 1, note: 'گذشته ساده: watched' },
  { id: 'p6', level: 'a2', q: 'This book is ___ than that one.', options: ['interesting', 'most interesting', 'interestinger', 'more interesting'], answer: 3, note: 'صفت‌های بلند با more مقایسه می‌شوند.' },
  { id: 'p7', level: 'b1', q: 'I have lived here ___ 2019.', options: ['since', 'for', 'from', 'during'], answer: 0, note: 'since برای نقطه شروع در زمان است.' },
  { id: 'p8', level: 'b1', q: 'If it ___ tomorrow, we will stay home.', options: ['will rain', 'rains', 'rained', 'raining'], answer: 1, note: 'شرطی نوع اول: If + حال ساده.' },
  { id: 'p9', level: 'b2', q: 'The report ___ by the team last week.', options: ['wrote', 'is writing', 'was written', 'has wrote'], answer: 2, note: 'مجهول گذشته: was + past participle' },
  { id: 'p10', level: 'b2', q: 'She said she ___ tired.', options: ['is', 'will be', 'be', 'was'], answer: 3, note: 'نقل قول غیرمستقیم: زمان به گذشته برمی‌گردد.' },
  { id: 'p11', level: 'c1', q: 'Hardly ___ the room when the phone rang.', options: ['had I entered', 'I had entered', 'did I entered', 'I entered'], answer: 0, note: 'بعد از Hardly جمله وارونه می‌شود.' },
  { id: 'p12', level: 'c2', q: 'Had he listened, he ___ the mistake.', options: ['wouldn’t make', 'didn’t make', 'wouldn’t have made', 'won’t make'], answer: 2, note: 'شرطی نوع سوم: would have + past participle' },
]

export function recommendLevel(correct: number): CefrLevel {
  if (correct <= 2) return 'pre-a1'
  if (correct <= 4) return 'a1'
  if (correct <= 6) return 'a2'
  if (correct <= 8) return 'b1'
  if (correct <= 10) return 'b2'
  if (correct === 11) return 'c1'
  return 'c2'
}
