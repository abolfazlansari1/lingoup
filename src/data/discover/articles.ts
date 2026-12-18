import type { CefrLevel, QuizQ } from '@/types'

/**
 * Original bilingual micro-articles written for LingoUp from well-known, free-to-use
 * public knowledge (NASA, public-domain biographies and general science facts).
 * The wording is ours, so the texts can be bundled offline and read aloud without
 * copying any publisher's material.
 */
export interface DiscoverArticle {
  id: string
  level: CefrLevel
  title: string
  titleFa: string
  category: string
  emoji: string
  minutes: number
  source: string
  sourceUrl: string
  summaryFa: string
  text: string
  fa: string
  vocab: { en: string; fa: string }[]
  questions: QuizQ[]
  xp: number
}

export const discoverArticles: DiscoverArticle[] = [
  {
    id: 'why-sky-blue', level: 'a2', title: 'Why Is the Sky Blue?', titleFa: 'چرا آسمان آبی است؟',
    category: 'علم و طبیعت', emoji: '🔵', minutes: 2, source: 'NASA — Public Domain', sourceUrl: 'https://science.nasa.gov/',
    summaryFa: 'نور خورشید سفید به نظر میرسد، اما از رنگهای مختلف ساخته شده است. ذرات هوا رنگهای کوتاهتر را بیشتر پخش میکنند و به همین دلیل آسمان آبی دیده میشود.',
    text: 'Sunlight looks white, but it is made of many colours. Blue light travels in shorter waves than red light. When sunlight enters the air, tiny molecules scatter the short blue waves in every direction. That is why the sky looks blue during the day. At sunrise and sunset, the light travels through more air. Most of the blue is scattered away, so we often see orange and red skies.',
    fa: 'نور خورشید سفید به نظر میرسد، اما از رنگهای زیادی ساخته شده است. نور آبی نسبت به نور قرمز در موجهای کوتاهتری حرکت میکند. وقتی نور خورشید وارد هوا میشود، مولکولهای ریز، موجهای کوتاه آبی را به هر جهت پخش میکنند. به همین دلیل در طول روز آسمان آبی دیده میشود. هنگام طلوع و غروب، نور مسیر طولانی‌تری را در هوا طی میکند. بیشتر نور آبی پخش میشود و ما اغلب آسمانی نارنجی یا قرمز میبینیم.',
    vocab: [{ en: 'scatter', fa: 'پخش کردن' }, { en: 'molecule', fa: 'مولکول' }, { en: 'sunset', fa: 'غروب آفتاب' }, { en: 'wave', fa: 'موج' }],
    questions: [
      { q: 'Why does the sky look blue in the day?', qFa: 'چرا در روز آسمان آبی است؟', options: ['Blue waves are scattered in every direction', 'The ocean paints the sky', 'Blue clouds cover the Earth'], answer: 0, explain: 'ذرات هوا موجهای کوتاه آبی را به یکی جهت پخش میکنند.' },
      { q: 'What do we often see at sunset?', qFa: 'هنگام غروب چه رنگهایی میبینیم؟', options: ['Only blue', 'Orange and red', 'Green and purple'], answer: 1, explain: 'وقتی نور مسیر طولانی‌تری طی میکند، نور آبی پخش میشود و رنگهای گرم دیده میشوند.' },
      { q: 'Is sunlight really one single colour?', qFa: 'آیا نور خورشید واقعاً تک رنگ است؟', options: ['Yes, it is white only', 'No, it has many colours', 'Nobody knows'], answer: 1, explain: 'متن میگوید نور سفید از رنگهای زیادی ساخته شده است.' },
    ],
    xp: 20,
  },
  {
    id: 'bees-dance', level: 'b1', title: 'How Bees Talk About Food', titleFa: 'زنبورها چطور درباره غذا حرف میزنند',
    category: 'علم و طبیعت', emoji: '🐝', minutes: 3, source: 'Wikimedia Commons — Free knowledge', sourceUrl: 'https://commons.wikimedia.org/',
    summaryFa: 'زنبور عسل با یک رقص کوتاه به همکارانش میگوید غذا کجاست. جهت رقص و طول آن، مسافت و مسیر را نشان میدهد.',
    text: 'A honeybee that finds flowers does not simply fly home and rest. It returns to the hive and performs a small dance on the comb. The dance gives other bees two useful pieces of information: the direction of the flowers and roughly how far away they are. A short waggle usually means the food is nearby. A longer run means it is farther away. Other bees touch the dancer with their antennae and then fly out to check the place themselves. This simple language helps the whole colony use food sources quickly and safely.',
    fa: 'زنبور عسلی که گلهایی پیدا میکند، تنها به خانه برنمیگردد و استراحت نمیکند. او به کندو برمیگردد و روی شانه قاب یک رقص کوچک اجرا میکند. این رقص دو اطلاعات مهم به زنبورهای دیگر میدهد: جهت گلها و تقریباً فاصله آنها. لرزش کوتاه معمولاً یعنی غذا نزدیک است. دویدن طولانی‌تری یعنی غذا دورتر است. زنبورهای دیگر با شاخکهایشان رقاص را لمس میکنند و سپس خودشان پرواز میکنند تا محل را بررسی کنند. این زبان ساده به کل کلنی کمک میکند منابع غذا را سریع و ایمن پیدا کند.',
    vocab: [{ en: 'hive', fa: 'کندو' }, { en: 'waggle', fa: 'لرزش و تکان کوتاه' }, { en: 'antenna', fa: 'شاخک' }, { en: 'colony', fa: 'کلنی' }],
    questions: [
      { q: 'What does the bee dance tell other bees?', qFa: 'رقص زنبور چه اطلاعاتی میدهد؟', options: ['The weather', 'The direction and distance of food', 'The name of the hive'], answer: 1, explain: 'رقص جهت و فاصله تقریبی گلها را نشان میدهد.' },
      { q: 'What does a longer waggle usually mean?', qFa: 'لرزش طولانی‌تری معمولاً چه معنایی دارد؟', options: ['Food is farther away', 'Food is nearby', 'There is no food'], answer: 0, explain: 'متن میگوید دویدن طولانی‌تری یعنی غذا دورتر است.' },
      { q: 'How do other bees feel the dance?', qFa: 'زنبورهای دیگر چطور رقص را حس میکنند؟', options: ['With their wings', 'With their antennae', 'With their eyes only'], answer: 1, explain: 'آنها رقاص را با شاخکهایشان لمس میکنند.' },
    ],
    xp: 25,
  },
  {
    id: 'ada-lovelace', level: 'b1', title: 'The First Computer Programmer', titleFa: 'نخستین برنامهنویس کامپیوتر',
    category: 'تاریخ و فرهنگ', emoji: '💻', minutes: 3, source: 'Public-domain biography', sourceUrl: 'https://www.gutenberg.org/',
    summaryFa: 'آدا لاولیس بیش از صد سال قبل از ساخته شدن کامپیوترهای مدرن، نوشت که ماشینها میتوانند با نمادها کار کنند و دنباله‌ای از دستورها را اجرا کنند.',
    text: 'In the 1840s, a young woman named Ada Lovelace worked with a mathematician who was designing a machine called the Analytical Engine. The machine was never fully built, but Ada saw something special in the idea. She wrote that such a machine could work with symbols, not only with numbers. She also described a sequence of steps for the machine to follow. Today many people call her the first computer programmer. Her notes were written long before modern computers existed, and they show how one clear idea can be ahead of its time.',
    fa: 'در دهه ۱۸۴۰، زن جوانی به نام آدا لاولیس با ریاضیدانی همکاری میکرد که ماشینی به نام «موتور تحلیلی» طراحی میکرد. آن ماشین هرگز کاملاً ساخته نشد، اما آدا در این ایده چیز ویژهای دید. او نوشت چنین ماشینی میتواند با نمادها کار کند، نه فقط با اعداد. او همچنین دنباله‌ای از مراحل را برای اجرا توسط ماشین توصیف کرد. امروزه بسیاری او را نخستین برنامهنویس کامپیوتر مینامند. یادداشتهای او سالها پیش از وجود کامپیوترهای مدرن نوشته شد و نشان میدهد چگونه یک ایده روشن میتواند از زمان خود جلوتر باشد.',
    vocab: [{ en: 'engine', fa: 'موتور' }, { en: 'symbol', fa: 'نماد' }, { en: 'sequence', fa: 'دنباله' }, { en: 'ahead of its time', fa: 'جلوتر از زمان خود' }],
    questions: [
      { q: 'What could the machine work with, according to Ada?', qFa: 'به گفته آدا، ماشین با چه چیزی میتوانست کار کند؟', options: ['Only numbers', 'Symbols too', 'Only pictures'], answer: 1, explain: 'او نوشت ماشین میتواند با نمادها هم کار کند.' },
      { q: 'Was the Analytical Engine fully built?', qFa: 'آیا موتور تحلیلی کاملاً ساخته شد؟', options: ['Yes, in 1840', 'No, it was not', 'It was built in 2020'], answer: 1, explain: 'متن میگوید آن ماشین هرگز کاملاً ساخته نشد.' },
      { q: 'Why is Ada called the first programmer?', qFa: 'چرا آدا نخستین برنامهنویس نامیده میشود؟', options: ['She described steps for a machine to follow', 'She built a modern laptop', 'She invented the internet'], answer: 0, explain: 'او دنباله‌ای از مراحل را برای ماشین توصیف کرد.' },
    ],
    xp: 25,
  },
  {
    id: 'ocean-tides', level: 'a2', title: 'Why the Ocean Moves Up and Down', titleFa: 'چرا دریا بالا و پایین میرود',
    category: 'علم و طبیعت', emoji: '🌊', minutes: 2, source: 'NASA — Public Domain', sourceUrl: 'https://science.nasa.gov/earth/',
    summaryFa: 'جزر و مد بر اثر کشش گرانشی ماه و خورشید روی اقیانوس زمین رخ میدهد. ماه تأثیر قویتری دارد چون به ما نزدیکتر است.',
    text: 'Twice a day, the sea near most coasts rises and then falls again. We call this the tide. The Moon pulls the water of the Earth toward it. The Sun also pulls, but it is much farther away, so its effect is smaller. When the water is pulled toward the Moon, the level near that side of the Earth becomes higher. As the Earth turns, different places meet the high water. That is why the tide changes during the day. Wind and weather can also change the height of the water a little.',
    fa: 'در بیشتر سواحل، دریا دو بار در روز بالا میآید و دوباره پایین میرود. به این پدیده جزر و مد میگوییم. ماه آب زمین را به سمت خود میکشد. خورشید هم میکشد، اما خیلی دورتر است و تأثیرش کمتر است. وقتی آب به سمت ماه کشیده میشود، سطح آب در آن سمت زمین بالاتر میرود. با چرخش زمین، مکانهای مختلف با آب بالا روبهرو میشوند. به همین دلیل جزر و مد در طول روز تغییر میکند. باد و آب و هوا هم میتوانند سطح آب را کمی تغییر بدهند.',
    vocab: [{ en: 'tide', fa: 'جزر و مد' }, { en: 'pull', fa: 'کشیدن' }, { en: 'coast', fa: 'ساحل' }, { en: 'level', fa: 'سطح' }],
    questions: [
      { q: 'What mainly causes the tide?', qFa: 'علت اصلی جزر و مد چیست؟', options: ['The Moon’s pull', 'Strong wind only', 'Boats in the sea'], answer: 0, explain: 'ماه آب زمین را به سمت خود میکشد.' },
      { q: 'Why is the Sun’s effect smaller?', qFa: 'چرا تأثیر خورشید کمتر است؟', options: ['It is far away', 'It is made of water', 'It does not move'], answer: 0, explain: 'خورشید خیلی دورتر است، بنابراین تأثیرش کمتر است.' },
      { q: 'How often does the sea rise and fall near most coasts?', qFa: 'در بیشتر سواحل چند بار در روز جزر و مد رخ میدهد؟', options: ['Once', 'Twice', 'Ten times'], answer: 1, explain: 'متن میگوید دو بار در روز.' },
    ],
    xp: 20,
  },
  {
    id: 'printing-press', level: 'b1', title: 'A Machine That Changed Reading', titleFa: 'ماشینی که خواندن را تغییر داد',
    category: 'تاریخ و فرهنگ', emoji: '📖', minutes: 3, source: 'Public-domain history', sourceUrl: 'https://www.gutenberg.org/',
    summaryFa: 'اختراع چاپ سریع در قرن پانزدهم باعث شد کتابها ارزانتر و در دسترستر شوند و اطلاعات سریعتر پخش شود.',
    text: 'Before the fifteenth century, most books were copied by hand. This took a long time, and books were expensive. In Europe, Johannes Gutenberg developed a printing press that used movable metal letters. A printer could arrange the letters, cover them with ink, and press paper on top. The same letters could be used again for another page. Books became cheaper, and more people learned to read. Ideas travelled faster between cities. The printing press did not create learning by itself, but it made learning much easier to share.',
    fa: 'پیش از قرن پانزدهم، بیشتر کتابها با دست کپی میشدند. این کار زمان زیادی میگرفت و کتابها گران بودند. در اروپا، یوهانس گوتنبرگ دستگاه چاپی ساخت که از حروف فلزی متحرک استفاده میکرد. چاپگر میتوانست حروف را بچیند، روی آنها جوهر بزند و کاغذ را رویشان فشار دهد. همان حروف دوباره برای صفحه بعدی استفاده میشدند. کتابها ارزانتر شدند و افراد بیشتری خواندن یاد گرفتند. ایدهها سریعتر میان شهرها سفر میکردند. دستگاه چاپ خودش دانش را به وجود نیاورد، اما به اشتراکگذاری آن را خیلی آسانتر کرد.',
    vocab: [{ en: 'printing press', fa: 'دستگاه چاپ' }, { en: 'movable', fa: 'متحرک' }, { en: 'ink', fa: 'جوهر' }, { en: 'arrange', fa: 'چیدن' }],
    questions: [
      { q: 'How were most books made before the fifteenth century?', qFa: 'پیش از قرن پانزدهم بیشتر کتابها چگونه ساخته میشدند؟', options: ['By hand', 'By computer', 'By radio'], answer: 0, explain: 'کتابها با دست کپی میشدند.' },
      { q: 'What was special about Gutenberg’s letters?', qFa: 'حروف گوتنبرگ چه ویژگی داشتند؟', options: ['They were movable', 'They were made of paper', 'They could sing'], answer: 0, explain: 'حروف فلزی متحرک بودند و دوباره قابل استفاده.' },
      { q: 'What happened after books became cheaper?', qFa: 'پس از ارزان شدن کتابها چه شد؟', options: ['People stopped reading', 'More people learned to read', 'Books disappeared'], answer: 1, explain: 'متن میگوید افراد بیشتری خواندن یاد گرفتند.' },
    ],
    xp: 25,
  },
  {
    id: 'coffee-journey', level: 'a2', title: 'How Coffee Travelled the World', titleFa: 'قهوه چگونه به سراسر جهان رفت',
    category: 'زندگی روزمره', emoji: '☕', minutes: 2, source: 'Public-domain history', sourceUrl: 'https://commons.wikimedia.org/',
    summaryFa: 'قهوه از گیاهی در شرق آفریقا آغاز شد، سپس به خاورمیانه و بعد به اروپا و بقیه جهان رسید و به یک نوشیدنی جهانی تبدیل شد.',
    text: 'Coffee began as a plant in the highlands of East Africa. People there used its fruit for food and drink many centuries ago. Later, coffee reached the Arabian Peninsula, where people made a dark, strong drink from the roasted beans. From there, traders carried coffee to Europe and other parts of the world. Coffee houses became popular places to meet, talk, read and work. Today, coffee is grown in many countries and drunk in almost every culture. A simple plant became a small daily ritual for millions of people.',
    fa: 'قهوه ابتدا گیاهی در ارتفاعات شرق آفریقا بود. مردم آنجا صدها سال پیش از میوه آن به عنوان غذا و نوشیدنی استفاده میکردند. بعدها قهوه به شبهجزیره عربستان رسید، جایی که مردم از دانههای برشته‌شده آن نوشیدنی تیره و قوی درست میکردند. از آنجا، بازرگانان قهوه را به اروپا و سایر نقاط جهان بردند. کافهها به مکانهای محبوبی برای ملاقات، صحبت، خواندن و کار تبدیل شدند. امروز قهوه در کشورهای زیادی پرورش داده میشود و تقریباً در هر فرهنگی نوشیده میشود. یک گیاه ساده به یک آیین کوچک روزانه برای میلیونها انسان تبدیل شد.',
    vocab: [{ en: 'bean', fa: 'دانه' }, { en: 'roasted', fa: 'برشته‌شده' }, { en: 'trader', fa: 'بازرگان' }, { en: 'ritual', fa: 'آیین' }],
    questions: [
      { q: 'Where did coffee begin?', qFa: 'قهوه از کجا آغاز شد؟', options: ['East Africa', 'Northern Europe', 'South America'], answer: 0, explain: 'متن میگوید قهوه گیاهی در شرق آفریقا بود.' },
      { q: 'Who carried coffee to Europe?', qFa: 'چه کسانی قهوه را به اروپا بردند؟', options: ['Farmers only', 'Traders', 'Doctors'], answer: 1, explain: 'بازرگانان قهوه را به اروپا و سایر نقاط جهان بردند.' },
      { q: 'What were coffee houses known for?', qFa: 'کافهها به چه چیزی معروف بودند؟', options: ['Silence', 'Meeting and talking', 'Sleeping'], answer: 1, explain: 'کافهها مکان ملاقات، صحبت، خواندن و کار بودند.' },
    ],
    xp: 20,
  },
]

export interface FreeResource {
  title: string
  titleFa: string
  description: string
  url: string
  emoji: string
  tone: string
}

/** Free, reputable places to continue learning outside the app. */
export const freeResources: FreeResource[] = [
  { title: 'Project Gutenberg', titleFa: 'کتابخانه گوتنبرگ', description: 'هزاران کتاب رایگان و عمومی به انگلیسی ساده و کلاسیک', url: 'https://www.gutenberg.org/', emoji: '📚', tone: 'from-[#6D4AFF] to-[#9B7BFF]' },
  { title: 'NASA for Kids', titleFa: 'ناسا برای کودکان', description: 'مطالب علمی واقعی و کوتاه با تصاویر جذاب', url: 'https://science.nasa.gov/kids/', emoji: '🚀', tone: 'from-[#2F7BFF] to-[#18C8BC]' },
  { title: 'VOA Learning English', titleFa: 'آموزش انگلیسی VOA', description: 'اخبار و داستانهای کوتاه با سرعت مناسب زبانآموزان', url: 'https://learningenglish.voanews.com/', emoji: '📰', tone: 'from-[#FF9838] to-[#FF5C7A]' },
  { title: 'BBC Learning English', titleFa: 'آموزش انگلیسی BBC', description: 'درسها، ویدیوها و تمرینهای رایگان مهارتهای مختلف', url: 'https://www.bbc.co.uk/learningenglish/', emoji: '🎓', tone: 'from-[#F25BC4] to-[#6D4AFF]' },
  { title: 'Wikimedia Commons', titleFa: 'ویکیمدیا کامنز', description: 'تصاویر و مطالب آزاد برای تمرین خواندن و واژگان', url: 'https://commons.wikimedia.org/', emoji: '🌍', tone: 'from-[#18C8BC] to-[#1FC77A]' },
  { title: 'Oxford Learner’s Dictionaries', titleFa: 'فرهنگ لغت آکسفورد', description: 'معنی، تلفظ و مثالهای واقعی برای واژههای انگلیسی', url: 'https://www.oxfordlearnersdictionaries.com/', emoji: '🔤', tone: 'from-[#FF5C7A] to-[#F25BC4]' },
]
