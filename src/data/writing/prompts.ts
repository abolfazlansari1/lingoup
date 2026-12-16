import type { GuidedWriting, WritingItem } from '@/types'

export const writingItems: WritingItem[] = [
  { id: 'w1', kind: 'translate', fa: 'من هر روز چای می‌نوشم.', accepted: ['I drink tea every day.', 'Every day I drink tea.'] },
  { id: 'w2', kind: 'translate', fa: 'او یک کتاب می‌خواند. (او = مرد)', accepted: ['He reads a book.', 'He is reading a book.'] },
  { id: 'w3', kind: 'translate', fa: 'ما به مدرسه می‌رویم.', accepted: ['We go to school.', 'We are going to school.'] },
  { id: 'w4', kind: 'translate', fa: 'فروشگاه نزدیک خانه من است.', accepted: ['The shop is near my home.', 'The shop is near my house.', 'The store is near my home.'] },
  { id: 'w5', kind: 'translate', fa: 'امروز من خیلی خسته‌ام.', accepted: ['I am very tired today.', "I'm very tired today.", 'Today I am very tired.', "Today I'm very tired."] },
  { id: 'c1', kind: 'correct', fa: 'اشتباه جمله را درست کن.', given: 'She go to school.', accepted: ['She goes to school.'] },
  { id: 'c2', kind: 'correct', fa: 'اشتباه جمله را درست کن.', given: 'I is happy.', accepted: ['I am happy.', "I'm happy."] },
  { id: 'c3', kind: 'correct', fa: 'اشتباه جمله را درست کن.', given: 'He have two sister.', accepted: ['He has two sisters.'] },
  { id: 'c4', kind: 'correct', fa: 'اشتباه جمله را درست کن.', given: "They doesn't like tea.", accepted: ["They don't like tea.", 'They do not like tea.'] },
]

// `test` is a case-insensitive regular expression checked against the whole text.
export const guidedWriting: GuidedWriting[] = [
  {
    id: 'g1', fa: 'خودت را معرفی کن: اسم، شهر و یک چیزی که دوستش داری (حداقل ۳ جمله).', minSentences: 3,
    checks: [{ label: 'اسمت را گفته‌ای (name)', test: '\\bname\\b' }, { label: 'از کجا بودنت را گفته‌ای (from / live)', test: '\\b(from|live)\\b' }, { label: 'علاقه‌ات را گفته‌ای (like / love)', test: '\\b(like|love)\\b' }],
  },
  {
    id: 'g2', fa: 'یک روز معمولی‌ات را توصیف کن (حداقل ۴ جمله).', minSentences: 4,
    checks: [{ label: 'یک کار صبحگاهی (wake / get up / breakfast)', test: '\\b(wake|get up|breakfast)\\b' }, { label: 'یک مکان (school / work / home / park)', test: '\\b(school|work|home|park|office)\\b' }, { label: 'یک کار عصرگاهی (evening / night / homework / dinner)', test: '\\b(evening|night|homework|dinner)\\b' }],
  },
]
