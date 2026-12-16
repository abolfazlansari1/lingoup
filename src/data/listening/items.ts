import type { ListeningItem } from '@/types'

export const listeningItems: ListeningItem[] = [
  {
    id: 'cafe', level: 'a1', title: 'در کافه', fa: 'سفارش چای در کافه',
    lines: [
      { who: 'A', en: 'Good morning. What would you like?', fa: 'صبح بخیر. چه میل دارید؟' },
      { who: 'B', en: 'A cup of tea, please.', fa: 'یک فنجان چای، لطفاً.' },
      { who: 'A', en: 'Would you like sugar?', fa: 'شکر می‌خواهید؟' },
      { who: 'B', en: 'No, thank you.', fa: 'نه، ممنون.' },
      { who: 'A', en: 'That is two dollars.', fa: 'می‌شود دو دلار.' },
    ],
    cloze: [{ line: 1, word: 'tea', options: ['tea', 'milk', 'water'] }, { line: 4, word: 'two', options: ['one', 'two', 'five'] }],
    questions: [
      { q: 'What does the customer order?', options: ['Coffee', 'Tea', 'Milk'], answer: 1, explain: 'مشتری گفت: A cup of tea.' },
      { q: 'Does the customer want sugar?', options: ['Yes', 'No'], answer: 1, explain: 'جواب مشتری No, thank you بود.' },
      { q: 'How much is it?', options: ['One dollar', 'Two dollars', 'Five dollars'], answer: 1, explain: 'فروشنده گفت: That is two dollars.' },
    ],
  },
  {
    id: 'routine', level: 'a1', title: 'روز من', fa: 'برنامه روزانه',
    lines: [
      { who: 'A', en: 'I wake up at seven.', fa: 'من ساعت هفت بیدار می‌شوم.' },
      { who: 'A', en: 'I eat breakfast with my family.', fa: 'با خانواده‌ام صبحانه می‌خورم.' },
      { who: 'A', en: 'Then I go to school by bus.', fa: 'بعد با اتوبوس به مدرسه می‌روم.' },
      { who: 'A', en: 'I come home at four.', fa: 'ساعت چهار به خانه می‌آیم.' },
      { who: 'A', en: 'In the evening, I do my homework.', fa: 'عصر تکلیفم را انجام می‌دهم.' },
    ],
    cloze: [{ line: 2, word: 'bus', options: ['bus', 'train', 'car'] }, { line: 3, word: 'four', options: ['two', 'four', 'six'] }],
    questions: [
      { q: 'When does the speaker wake up?', options: ['At six', 'At seven', 'At eight'], answer: 1, explain: 'I wake up at seven.' },
      { q: 'How does the speaker go to school?', options: ['By bus', 'By car', 'On foot'], answer: 0, explain: 'I go to school by bus.' },
      { q: 'What does the speaker do in the evening?', options: ['Watches TV', 'Does homework', 'Plays football'], answer: 1, explain: 'In the evening, I do my homework.' },
    ],
  },
  {
    id: 'shop', level: 'a1', title: 'در فروشگاه', fa: 'خرید پیراهن',
    lines: [
      { who: 'A', en: 'Excuse me, how much is this shirt?', fa: 'ببخشید، این پیراهن چند است؟' },
      { who: 'B', en: 'It is twenty dollars.', fa: 'بیست دلار است.' },
      { who: 'A', en: 'That is expensive. Do you have a cheaper one?', fa: 'گران است. ارزان‌تر دارید؟' },
      { who: 'B', en: 'Yes, this blue one is ten dollars.', fa: 'بله، این آبی ده دلار است.' },
      { who: 'A', en: 'Great, I will take it.', fa: 'عالی، می‌خرمش.' },
    ],
    cloze: [{ line: 1, word: 'twenty', options: ['twelve', 'twenty', 'two'] }, { line: 3, word: 'blue', options: ['red', 'blue', 'green'] }],
    questions: [
      { q: 'How much is the first shirt?', options: ['Ten dollars', 'Twenty dollars', 'Thirty dollars'], answer: 1, explain: 'It is twenty dollars.' },
      { q: 'What color is the cheaper shirt?', options: ['Blue', 'Red', 'White'], answer: 0, explain: 'this blue one is ten dollars.' },
      { q: 'Does the customer buy the cheaper shirt?', options: ['Yes', 'No'], answer: 0, explain: 'گفت: I will take it.' },
    ],
  },
  {
    id: 'weekend', level: 'a2', title: 'برنامه آخر هفته', fa: 'سفر به شیراز',
    lines: [
      { who: 'A', en: 'What are you doing this weekend?', fa: 'آخر هفته چه کار می‌کنی؟' },
      { who: 'B', en: 'I am going to visit my cousin in Shiraz.', fa: 'می‌خواهم به دیدن پسرعمویم در شیراز بروم.' },
      { who: 'A', en: 'That sounds nice! How will you travel?', fa: 'عالیه! چطور می‌روی؟' },
      { who: 'B', en: 'By train. The ticket is cheap.', fa: 'با قطار. بلیتش ارزان است.' },
      { who: 'A', en: 'Have a great trip!', fa: 'سفر خوبی داشته باشی!' },
    ],
    cloze: [{ line: 1, word: 'cousin', options: ['cousin', 'brother', 'teacher'] }, { line: 3, word: 'cheap', options: ['cheap', 'heavy', 'late'] }],
    questions: [
      { q: 'Where is B going?', options: ['Tehran', 'Shiraz', 'Tabriz'], answer: 1, explain: 'my cousin in Shiraz.' },
      { q: 'How will B travel?', options: ['By bus', 'By plane', 'By train'], answer: 2, explain: 'By train.' },
      { q: 'Who will B visit?', options: ['A cousin', 'A friend', 'A doctor'], answer: 0, explain: 'visit my cousin.' },
    ],
  },
]
