import type { GrammarTopic } from '@/types'
import { moreGrammarTopics } from './moreTopics'

const beginnerTopics: GrammarTopic[] = [
  {
    id: 'this-that', level: 'pre-a1', title: 'این و آن', titleEn: 'This and that', summary: 'this / that / these / those',
    explain: [
      'برای اشاره به چیزی که به ما نزدیک است از this (این) و برای چیزی که دور است از that (آن) استفاده می‌کنیم: This is a book. That is a car.',
      'برای چند چیز نزدیک از these (این‌ها) و برای چند چیز دور از those (آن‌ها) استفاده می‌کنیم: These are my books.',
      'بعد از this و that فعل is می‌آید و بعد از these و those فعل are: This is a pen. These are pens.',
    ],
    examples: [['This is a pen.', 'این یک خودکار است.'], ['That is my house.', 'آن خانهٔ من است.'], ['These are my books.', 'این‌ها کتاب‌های من هستند.'], ['Those are your shoes.', 'آن‌ها کفش‌های تو هستند.']],
    mistakes: [
      { wrong: 'This are my friend.', right: 'This is my friend.', why: 'برای this همیشه is می‌آید.' },
      { wrong: 'These is my books.', right: 'These are my books.', why: 'برای these (چند چیز) از are استفاده کن.' },
      { wrong: 'That are a cat.', right: 'That is a cat.', why: 'برای that فعل is می‌آید.' },
    ],
    practice: [
      { q: '___ is my book. (near me)', qFa: 'این کتاب من است.', options: ['This', 'These', 'Those'], answer: 0, explain: 'برای چیز نزدیک و مفرد از this استفاده می‌کنیم.' },
      { q: '___ are my friends. (far from me)', qFa: 'آن‌ها دوستان من هستند.', options: ['This', 'That', 'Those'], answer: 2, explain: 'برای چند چیز دور، those.' },
      { q: 'These ___ my shoes.', qFa: 'این‌ها کفش‌های من هستند.', options: ['is', 'are', 'am'], answer: 1, explain: 'برای these فعل are می‌آید.' },
    ],
    quiz: [
      { q: 'Look at ___ cat! (far away)', options: ['that', 'this', 'these'], answer: 0, explain: 'برای چیز دور و مفرد that.' },
      { q: '___ is my teacher. (near me)', options: ['These', 'This', 'Those'], answer: 1, explain: 'برای چیز نزدیک و مفرد this.' },
      { q: 'Which sentence is correct?', options: ['Those is my keys.', 'Those are my keys.', 'Those am my keys.'], answer: 1, explain: 'برای those فعل are می‌آید.' },
      { q: '___ are my books. (near me)', options: ['This', 'That', 'These'], answer: 2, explain: 'برای چند چیز نزدیک these.' },
    ],
  },
  {
    id: 'verb-to-be', level: 'a1', title: 'فعل بودن', titleEn: 'Verb to be', summary: 'am / is / are',
    explain: [
      'فعل to be یعنی «بودن» و پرکاربردترین فعل انگلیسی است. در انگلیسی هر جمله باید فعل داشته باشد؛ پس برای گفتن «من دانشجو هستم» باید am را هم بگوییم.',
      'I با am می‌آید؛ he, she, it با is؛ و we, you, they با are.',
      'برای منفی کردن، not بعد از فعل می‌آید: She is not here. برای سؤال، فعل می‌رود اول جمله: Are you ready?',
    ],
    examples: [['I am a student.', 'من دانشجو هستم.'], ['She is at home.', 'او در خانه است.'], ['They are my friends.', 'آن‌ها دوستان من هستند.'], ['Are you ready?', 'آماده‌ای؟']],
    mistakes: [
      { wrong: 'I is happy.', right: 'I am happy.', why: 'بعد از I همیشه am می‌آید.' },
      { wrong: 'He are tall.', right: 'He is tall.', why: 'برای he, she, it از is استفاده کن.' },
      { wrong: 'She not is here.', right: 'She is not here.', why: 'not بعد از فعل می‌آید.' },
    ],
    practice: [
      { q: 'I ___ a teacher.', qFa: 'من معلم هستم.', options: ['am', 'is', 'are'], answer: 0, explain: 'بعد از I از am استفاده می‌کنیم.' },
      { q: 'They ___ at school.', qFa: 'آن‌ها در مدرسه‌اند.', options: ['is', 'am', 'are'], answer: 2, explain: 'برای they فعل are می‌آید.' },
      { q: 'She ___ my sister.', qFa: 'او خواهر من است.', options: ['are', 'is', 'am'], answer: 1, explain: 'برای she فعل is می‌آید.' },
    ],
    quiz: [
      { q: 'We ___ happy today.', options: ['is', 'am', 'are'], answer: 2, explain: 'برای we فعل are می‌آید.' },
      { q: 'Which sentence is correct?', options: ['He am a doctor.', 'He is a doctor.', 'He are a doctor.'], answer: 1, explain: 'برای he از is استفاده می‌کنیم.' },
      { q: 'It ___ not cold.', options: ['is', 'are', 'am'], answer: 0, explain: 'برای it فعل is می‌آید: It is not cold.' },
      { q: '___ you tired?', qFa: 'خسته‌ای؟', options: ['Is', 'Am', 'Are'], answer: 2, explain: 'در سؤال، فعل are می‌رود اول جمله.' },
    ],
  },
  {
    id: 'subject-pronouns', level: 'a1', title: 'ضمیرهای فاعلی', titleEn: 'Subject pronouns', summary: 'I, you, he, she, it, we, they',
    explain: [
      'ضمیر فاعلی جای اسم را می‌گیرد تا جمله را تکرار نکنیم: Sara is my friend. She is kind.',
      'I = من، you = تو یا شما، he = او (مرد)، she = او (زن)، it = آن (برای چیز یا حیوان)، we = ما، they = آن‌ها.',
      'در انگلیسی «او» دو شکل دارد: he برای مرد و she برای زن. برای اشیا از it استفاده می‌کنیم.',
    ],
    examples: [['I like tea.', 'من چای دوست دارم.'], ['He works in a bank.', 'او در بانک کار می‌کند.'], ['We live in Tehran.', 'ما در تهران زندگی می‌کنیم.'], ['It is a red book.', 'آن یک کتاب قرمز است.']],
    mistakes: [
      { wrong: 'My sister is a nurse. He works at night.', right: 'My sister is a nurse. She works at night.', why: 'خواهر زن است، پس she.' },
      { wrong: 'The door is white. He is big.', right: 'The door is white. It is big.', why: 'برای اشیا از it استفاده کن.' },
    ],
    practice: [
      { q: 'Ali is my brother. ___ is tall.', qFa: 'علی برادر من است. او قدبلند است.', options: ['She', 'He', 'It'], answer: 1, explain: 'علی مرد است، پس he.' },
      { q: 'My mother and I are at home. ___ are happy.', qFa: 'من و مادرم خانه‌ایم. ما خوشحالیم.', options: ['They', 'We', 'You'], answer: 1, explain: 'من و مادرم یعنی ما: we.' },
      { q: 'The book is new. ___ is blue.', qFa: 'کتاب نو است. آبی است.', options: ['It', 'He', 'She'], answer: 0, explain: 'کتاب شی است، پس it.' },
    ],
    quiz: [
      { q: 'Sara and Ali are students. ___ study English.', options: ['We', 'They', 'He'], answer: 1, explain: 'دو نفر غایب یعنی they.' },
      { q: 'Which pronoun means «من»?', options: ['I', 'We', 'It'], answer: 0, explain: 'I یعنی من.' },
      { q: 'My father is a driver. ___ drives a bus.', options: ['She', 'It', 'He'], answer: 2, explain: 'پدر مرد است، پس he.' },
      { q: 'My friends and I play football. ___ are a team.', options: ['They', 'We', 'You'], answer: 1, explain: 'خودم هم جزو گروهم، پس we.' },
    ],
  },
  {
    id: 'articles', level: 'a1', title: 'حروف تعریف', titleEn: 'Articles', summary: 'a, an, the',
    explain: [
      'a و an برای اسم مفرد قابل‌شمارش هستند وقتی از یک چیز نامشخص حرف می‌زنیم: a book (یک کتاب).',
      'قبل از اسمی که با صدای مصوت شروع می‌شود an می‌آید: an apple، an hour. قبل از بقیه a: a car.',
      'the برای چیزی است که هر دو طرف می‌دانیم کدام است: The book is on the table (همان کتابی که می‌شناسیم).',
    ],
    examples: [['I have a pen.', 'من یک خودکار دارم.'], ['She eats an apple.', 'او یک سیب می‌خورد.'], ['Close the door, please.', 'لطفاً در را ببند.'], ['He is an engineer.', 'او مهندس است.']],
    mistakes: [
      { wrong: 'I eat a apple.', right: 'I eat an apple.', why: 'apple با صدای مصوت شروع می‌شود.' },
      { wrong: 'She is teacher.', right: 'She is a teacher.', why: 'قبل از شغل مفرد، a یا an لازم است.' },
    ],
    practice: [
      { q: 'I have ___ orange.', qFa: 'من یک پرتقال دارم.', options: ['a', 'an', 'the'], answer: 1, explain: 'orange با مصوت شروع می‌شود، پس an.' },
      { q: 'He is ___ doctor.', qFa: 'او دکتر است.', options: ['an', 'a', '—'], answer: 1, explain: 'doctor با صامت شروع می‌شود، پس a.' },
      { q: 'Please open ___ window. (we know which one)', options: ['a', 'an', 'the'], answer: 2, explain: 'پنجره معلوم است، پس the.' },
    ],
    quiz: [
      { q: 'She is ___ artist.', options: ['a', 'an', 'the'], answer: 1, explain: 'artist با مصوت شروع می‌شود.' },
      { q: 'Which sentence is correct?', options: ['I need a umbrella.', 'I need an umbrella.', 'I need umbrella.'], answer: 1, explain: 'umbrella با صدای مصوت شروع می‌شود.' },
      { q: 'I see ___ cat. ___ cat is black.', options: ['a / The', 'the / A', 'an / The'], answer: 0, explain: 'بار اول a، بار دوم که معلوم شد the.' },
      { q: 'We have ___ hour.', options: ['a', 'an', 'the'], answer: 1, explain: 'h در hour خوانده نمی‌شود؛ صدا با مصوت شروع می‌شود.' },
    ],
  },
  {
    id: 'plurals', level: 'a1', title: 'مفرد و جمع', titleEn: 'Singular and plural', summary: 'book → books',
    explain: [
      'برای جمع بستن بیشتر اسم‌ها s اضافه می‌کنیم: book → books، pen → pens.',
      'اگر اسم به s, sh, ch, x ختم شود es می‌گیرد: box → boxes، watch → watches. اگر به صامت + y ختم شود، y به ies تبدیل می‌شود: city → cities.',
      'بعضی اسم‌ها بی‌قاعده‌اند: man → men، woman → women، child → children، person → people.',
    ],
    examples: [['two books', 'دو کتاب'], ['three boxes', 'سه جعبه'], ['many cities', 'شهرهای زیاد'], ['four children', 'چهار کودک']],
    mistakes: [
      { wrong: 'two childs', right: 'two children', why: 'child جمع بی‌قاعده دارد.' },
      { wrong: 'three boxs', right: 'three boxes', why: 'اسم‌های ختم‌شده به x، es می‌گیرند.' },
      { wrong: 'five book', right: 'five books', why: 'بعد از عددهای بیشتر از یک، اسم جمع می‌آید.' },
    ],
    practice: [
      { q: 'one car → two ___', options: ['car', 'cars', 'cares'], answer: 1, explain: 'فقط s اضافه می‌شود.' },
      { q: 'one watch → three ___', options: ['watchs', 'watches', 'watchies'], answer: 1, explain: 'اسم ختم‌شده به ch، es می‌گیرد.' },
      { q: 'one city → many ___', options: ['citys', 'cityes', 'cities'], answer: 2, explain: 'y بعد از صامت به ies تبدیل می‌شود.' },
    ],
    quiz: [
      { q: 'one man → two ___', options: ['mans', 'men', 'mens'], answer: 1, explain: 'man جمع بی‌قاعده دارد: men.' },
      { q: 'Which is correct?', options: ['I have three sister.', 'I have three sisters.', 'I have three sisteres.'], answer: 1, explain: 'sister فقط s می‌گیرد.' },
      { q: 'one person → many ___', options: ['persons', 'peoples', 'people'], answer: 2, explain: 'جمع person در کاربرد عادی people است.' },
      { q: 'one box → two ___', options: ['boxs', 'boxes', 'boxies'], answer: 1, explain: 'اسم ختم‌شده به x، es می‌گیرد.' },
    ],
  },
  {
    id: 'present-simple', level: 'a1', title: 'زمان حال ساده', titleEn: 'Present Simple', summary: 'عادت‌ها و واقعیت‌ها',
    explain: [
      'زمان حال ساده برای کارها و عادت‌های تکراری و واقعیت‌ها به کار می‌رود.\nمثال: I drink tea every day.',
      'برای he, she, it به آخر فعل s یا es اضافه می‌کنیم.\nمثال: He works. She watches TV.',
      'منفی با do not (don’t) و برای he/she/it با does not (doesn’t) ساخته می‌شود و فعل بعدش ساده می‌ماند.\nمثال: She doesn’t work.\nسؤال: Do you work? Does he work?',
    ],
    examples: [['I go to school.', 'من به مدرسه می‌روم.'], ['She reads a book every night.', 'او هر شب یک کتاب می‌خواند.'], ["They don't eat meat.", 'آن‌ها گوشت نمی‌خورند.'], ['Does he live here?', 'او اینجا زندگی می‌کند؟']],
    mistakes: [
      { wrong: 'He work every day.', right: 'He works every day.', why: 'برای he, she, it به فعل s اضافه کن.' },
      { wrong: 'She doesn’t works.', right: 'She doesn’t work.', why: 'بعد از doesn’t فعل ساده می‌ماند.' },
      { wrong: 'Do he like tea?', right: 'Does he like tea?', why: 'برای he, she, it از does استفاده می‌کنیم.' },
    ],
    practice: [
      { q: 'My brother ___ football.', qFa: 'برادرم فوتبال بازی می‌کند.', options: ['play', 'plays', 'playing'], answer: 1, explain: 'فاعل مفرد سوم‌شخص است، پس s.' },
      { q: 'I ___ coffee in the morning.', qFa: 'من صبح قهوه می‌نوشم.', options: ['drinks', 'drink', 'drinking'], answer: 1, explain: 'با I فعل ساده می‌ماند.' },
      { q: 'She ___ like fish.', qFa: 'او ماهی دوست ندارد.', options: ["don't", "doesn't", 'not'], answer: 1, explain: 'برای she از doesn’t استفاده می‌کنیم.' },
    ],
    quiz: [
      { q: 'He ___ to work by bus.', options: ['go', 'goes', 'going'], answer: 1, explain: 'go با he به goes تبدیل می‌شود.' },
      { q: '___ they live in Tehran?', options: ['Does', 'Do', 'Is'], answer: 1, explain: 'برای they از do استفاده می‌کنیم.' },
      { q: 'Which sentence is correct?', options: ["She doesn't likes tea.", "She doesn't like tea.", "She don't like tea."], answer: 1, explain: 'بعد از doesn’t فعل ساده می‌آید.' },
      { q: 'The sun ___ in the east.', options: ['rise', 'rises', 'rising'], answer: 1, explain: 'واقعیت علمی است و sun مفرد سوم‌شخص است.' },
    ],
  },
]

export const grammarTopics: GrammarTopic[] = [...beginnerTopics, ...moreGrammarTopics]
export const grammarComingSoon: string[] = []
export const grammarByLevel = (level: GrammarTopic['level']) => grammarTopics.filter((t) => t.level === level)
