import type { Passage } from '@/types'

export const passages: Passage[] = [
  {
    id: 'sara-day', level: 'a1', kind: 'داستان کوتاه', title: "Sara's Day",
    text: 'Sara is a student in Tehran. Every morning she wakes up at six and drinks a glass of milk. She goes to school by bus. After school, she meets her friend Mina in the park. They talk and play for one hour. In the evening, Sara does her homework and reads a book before bed.',
    fa: 'سارا دانش‌آموزی در تهران است. هر صبح ساعت شش بیدار می‌شود و یک لیوان شیر می‌نوشد. با اتوبوس به مدرسه می‌رود. بعد از مدرسه، دوستش مینا را در پارک می‌بیند. یک ساعت حرف می‌زنند و بازی می‌کنند. عصر، سارا تکلیفش را انجام می‌دهد و قبل از خواب کتاب می‌خواند.',
    questions: [
      { q: 'What does Sara drink in the morning?', options: ['Tea', 'Milk', 'Water'], answer: 1, explain: 'متن می‌گوید: drinks a glass of milk.' },
      { q: 'How does Sara go to school?', options: ['By bus', 'By car', 'On foot'], answer: 0, explain: 'She goes to school by bus.' },
      { q: 'Where does Sara meet Mina?', options: ['At school', 'In the park', 'At home'], answer: 1, explain: 'she meets her friend Mina in the park.' },
      { q: 'What does Sara do before bed?', options: ['Watches TV', 'Plays games', 'Reads a book'], answer: 2, explain: 'reads a book before bed.' },
    ],
  },
  {
    id: 'library', level: 'a2', kind: 'خبر آموزشی', title: 'A New Library',
    text: 'A new library opened in our city on Monday. It has more than ten thousand books and a quiet room for students. The library is free for everyone. It is open from nine in the morning to eight in the evening. Many families visited it on the first day.',
    fa: 'روز دوشنبه یک کتابخانه جدید در شهر ما افتتاح شد. بیش از ده هزار کتاب و یک اتاق ساکت برای دانش‌آموزان دارد. کتابخانه برای همه رایگان است. از نه صبح تا هشت عصر باز است. خانواده‌های زیادی در روز اول از آن دیدن کردند.',
    questions: [
      { q: 'When did the library open?', options: ['On Monday', 'On Friday', 'Last year'], answer: 0, explain: 'opened ... on Monday.' },
      { q: 'How many books does it have?', options: ['About one thousand', 'More than ten thousand', 'Exactly one hundred'], answer: 1, explain: 'more than ten thousand books.' },
      { q: 'Who can use the library for free?', options: ['Only students', 'Only families', 'Everyone'], answer: 2, explain: 'free for everyone.' },
      { q: 'When does the library close?', options: ['At six', 'At eight in the evening', 'At nine'], answer: 1, explain: 'open ... to eight in the evening.' },
    ],
  },
  {
    id: 'lost-phone', level: 'a2', kind: 'موقعیت روزمره', title: 'A Lost Phone',
    text: "Ali lost his phone on the bus. He felt very nervous because all his photos were on it. He called the bus company from his friend's phone. The next morning, the driver found the phone under a seat. Ali picked it up and thanked the driver.",
    fa: 'علی گوشی‌اش را در اتوبوس گم کرد. خیلی مضطرب شد چون همه عکس‌هایش روی آن بود. از گوشی دوستش به شرکت اتوبوسرانی زنگ زد. صبح روز بعد، راننده گوشی را زیر یک صندلی پیدا کرد. علی آن را گرفت و از راننده تشکر کرد.',
    questions: [
      { q: 'Where did Ali lose his phone?', options: ['At school', 'On the bus', 'In the park'], answer: 1, explain: 'lost his phone on the bus.' },
      { q: 'Why was Ali nervous?', options: ['His photos were on the phone', 'He was late', 'The phone was new'], answer: 0, explain: 'all his photos were on it.' },
      { q: 'Who found the phone?', options: ['A friend', 'The driver', 'A teacher'], answer: 1, explain: 'the driver found the phone.' },
      { q: 'Where was the phone?', options: ['In a bag', 'Under a seat', 'On a table'], answer: 1, explain: 'under a seat.' },
    ],
  },
]
