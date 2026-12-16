import type { GrammarTopic } from '@/types'

export const moreGrammarTopics: GrammarTopic[] = [
  {
    id: 'past-simple', level: 'a2', title: 'گذشته ساده', titleEn: 'Past Simple', summary: 'کارهای تمام‌شده در گذشته',
    explain: [
      'گذشته ساده برای کاری است که در گذشته شروع و تمام شده: I visited my aunt yesterday.',
      'فعل‌های باقاعده ed می‌گیرند (work → worked) و فعل‌های بی‌قاعده شکل خاص خودشان را دارند (go → went, see → saw).',
      'برای منفی و سؤال از did استفاده می‌کنیم و فعل اصلی ساده می‌ماند: I did not go. Did you see him?',
    ],
    examples: [['I watched a film last night.', 'دیشب یک فیلم دیدم.'], ['She went to Isfahan last week.', 'او هفته پیش به اصفهان رفت.'], ["We didn't have time.", 'ما وقت نداشتیم.'], ['Did you call your mother?', 'به مادرت زنگ زدی؟']],
    mistakes: [
      { wrong: 'I did not went there.', right: 'I did not go there.', why: 'بعد از did فعل ساده می‌آید.' },
      { wrong: 'Did you saw him?', right: 'Did you see him?', why: 'در سؤال با did، فعل اصلی ساده است.' },
      { wrong: 'She goed to school.', right: 'She went to school.', why: 'go فعل بی‌قاعده است: went.' },
    ],
    practice: [
      { q: 'I ___ my keys yesterday.', qFa: 'دیروز کلیدهایم را گم کردم.', options: ['lose', 'lost', 'losing'], answer: 1, explain: 'گذشته lose می‌شود lost.' },
      { q: 'She ___ to the gym last night.', qFa: 'او دیشب به باشگاه رفت.', options: ['go', 'goes', 'went'], answer: 2, explain: 'گذشته go می‌شود went.' },
      { q: 'We ___ TV last night.', qFa: 'ما دیشب تلویزیون تماشا نکردیم.', options: ["didn't watch", "don't watch", "wasn't watch"], answer: 0, explain: 'منفی گذشته با didn’t + فعل ساده ساخته می‌شود.' },
    ],
    quiz: [
      { q: '___ you finish the report yesterday?', options: ['Do', 'Did', 'Were'], answer: 1, explain: 'سؤال گذشته با Did + فاعل + فعل ساده.' },
      { q: 'He ___ a new phone last month.', options: ['buy', 'buys', 'bought'], answer: 2, explain: 'گذشته buy می‌شود bought.' },
      { q: 'They ___ at home last weekend.', options: ['were', 'was', 'are'], answer: 0, explain: 'برای they در گذشته از were استفاده می‌کنیم.' },
      { q: 'Which sentence is correct?', options: ['I didn’t liked the food.', 'I didn’t like the food.', 'I don’t liked the food.'], answer: 1, explain: 'بعد از didn’t فعل ساده می‌آید.' },
    ],
  },
  {
    id: 'comparatives', level: 'a2', title: 'مقایسه‌ها', titleEn: 'Comparatives & Superlatives', summary: 'bigger, the biggest',
    explain: [
      'برای مقایسه دو چیز از صفت تفضیلی استفاده می‌کنیم: صفت‌های کوتاه er می‌گیرند (tall → taller) و بعد از آن‌ها than می‌آید.',
      'صفت‌های بلند با more می‌آیند: more expensive. برای برترین بودن از the + est یا the most استفاده می‌کنیم.',
      'صفت‌های بی‌قاعده: good → better → the best، bad → worse → the worst، far → farther → the farthest.',
    ],
    examples: [['Tehran is bigger than Karaj.', 'تهران از کرج بزرگ‌تر است.'], ['This book is more interesting than that one.', 'این کتاب از آن یکی جذاب‌تر است.'], ['She is the best student in class.', 'او بهترین دانش‌آموز کلاس است.'], ['The weather is getting worse.', 'هوا دارد بدتر می‌شود.']],
    mistakes: [
      { wrong: 'He is more taller than me.', right: 'He is taller than me.', why: 'برای صفت کوتاه هم more و هم er نمی‌آید.' },
      { wrong: 'This is the most good film.', right: 'This is the best film.', why: 'good صفت بی‌قاعده است.' },
      { wrong: 'She is more smart than her sister.', right: 'She is smarter than her sister.', why: 'smart صفت کوتاه است و er می‌گیرد.' },
    ],
    practice: [
      { q: 'My bag is ___ than yours.', qFa: 'کیف من از مال تو سنگین‌تر است.', options: ['heavy', 'heavier', 'more heavy'], answer: 1, explain: 'heavy → heavier (y به i تبدیل می‌شود).' },
      { q: 'This is the ___ restaurant in town.', qFa: 'این بهترین رستوران شهر است.', options: ['good', 'better', 'best'], answer: 2, explain: 'برترین شکل good می‌شود best.' },
      { q: 'English is ___ than I expected.', qFa: 'انگلیسی از آنچه انتظار داشتم آسان‌تر است.', options: ['easy', 'easier', 'easiest'], answer: 1, explain: 'مقایسه دو چیز با easier + than.' },
    ],
    quiz: [
      { q: 'Today is ___ than yesterday.', options: ['hot', 'hotter', 'hottest'], answer: 1, explain: 'hot → hotter (حرف آخر تکرار می‌شود).' },
      { q: 'This is the ___ film I have ever seen.', options: ['bad', 'worse', 'worst'], answer: 2, explain: 'برترین شکل bad می‌شود worst.' },
      { q: 'The metro is ___ than a taxi.', options: ['cheaper', 'cheap', 'cheapest'], answer: 0, explain: 'مقایسه با than به شکل تفضیلی نیاز دارد.' },
      { q: 'Which sentence is correct?', options: ['She is more kind than me.', 'She is kinder than me.', 'She is kindest than me.'], answer: 1, explain: 'kind صفت کوتاه است: kinder.' },
    ],
  },
  {
    id: 'present-perfect', level: 'b1', title: 'حال کامل', titleEn: 'Present Perfect', summary: 'have/has + past participle',
    explain: [
      'حال کامل تجربه‌ای در گذشته را به زمان حال وصل می‌کند: I have visited Shiraz. (تا حالا)',
      'ساختار: have/has + قسمت سوم فعل (past participle): She has finished her homework.',
      'با since (از یک نقطه)، for (به مدت)، ever، never، just، already و yet استفاده می‌شود. برای مدت زمان تمام‌شده از گذشته ساده استفاده کن: I lived there for two years.',
    ],
    examples: [['I have never been to Japan.', 'من هرگز به ژاپن نرفته‌ام.'], ['She has lived here since 2020.', 'او از سال ۲۰۲۰ اینجا زندگی کرده است.'], ['Have you finished your homework yet?', 'تکلیفت را تا حالا تمام کرده‌ای؟'], ['We have just seen the news.', 'ما همین حالا خبر را دیده‌ایم.']],
    mistakes: [
      { wrong: 'I have seen him yesterday.', right: 'I saw him yesterday.', why: 'با زمان مشخص گذشته (yesterday) از گذشته ساده استفاده کن.' },
      { wrong: 'She have finished.', right: 'She has finished.', why: 'برای she از has استفاده می‌کنیم.' },
      { wrong: 'I am living here since 2019.', right: 'I have lived here since 2019.', why: 'برای ادامه داشتن از گذشته تا حال، حال کامل به کار می‌رود.' },
    ],
    practice: [
      { q: 'I ___ this film three times.', qFa: 'من این فیلم را سه بار دیده‌ام.', options: ['saw', 'have seen', 'see'], answer: 1, explain: 'تجربه تا حالا با حال کامل بیان می‌شود.' },
      { q: 'She ___ here for five years.', qFa: 'او پنج سال است اینجا زندگی می‌کند.', options: ['has lived', 'lives', 'lived'], answer: 0, explain: 'مدت ادامه‌دار تا حال با has lived.' },
      { q: 'We haven’t eaten ___.', qFa: 'ما هنوز غذا نخورده‌ایم.', options: ['already', 'yet', 'ever'], answer: 1, explain: 'در جمله منفی yet در انتها می‌آید.' },
    ],
    quiz: [
      { q: '___ you ever been to London?', options: ['Did', 'Have', 'Has'], answer: 1, explain: 'سؤال تجربه با Have you ever been ...؟' },
      { q: 'He ___ just arrived.', options: ['has', 'have', 'is'], answer: 0, explain: 'برای he از has استفاده می‌کنیم.' },
      { q: 'I ___ my keys. I can’t find them.', options: ['lost', 'have lost', 'lose'], answer: 1, explain: 'نتیجه در زمان حال مهم است: حال کامل.' },
      { q: 'Which sentence is correct?', options: ['We have met him last week.', 'We met him last week.', 'We have meet him last week.'], answer: 1, explain: 'با last week از گذشته ساده استفاده می‌کنیم.' },
    ],
  },
  {
    id: 'future-forms', level: 'b1', title: 'آینده', titleEn: 'Future forms', summary: 'will, going to, present continuous',
    explain: [
      'will برای تصمیم لحظه‌ای، پیش‌بینی و قول: I will call you tonight.',
      'be going to برای برنامه‌های از قبل تصمیم‌گرفته‌شده و پیش‌بینی بر اساس شواهد: We are going to travel in summer. Look at those clouds; it is going to rain.',
      'حال استمراری برای قرارهای قطعی نزدیک: I am meeting Sara tomorrow at five.',
    ],
    examples: [['I will help you with that bag.', 'با آن کیسه کمکت می‌کنم.'], ['They are going to buy a new car.', 'آن‌ها می‌خواهند ماشین جدید بخرند.'], ['We are having dinner with friends tonight.', 'امشب با دوستان شام داریم.'], ['It will probably snow tomorrow.', 'فردا احتمالاً برف می‌آید.']],
    mistakes: [
      { wrong: 'I will to go home.', right: 'I will go home.', why: 'بعد از will فعل بدون to می‌آید.' },
      { wrong: 'Look at the sky! It will rain.', right: 'Look at the sky! It is going to rain.', why: 'پیش‌بینی بر اساس شواهد فعلی با going to.' },
      { wrong: 'She will meets us later.', right: 'She will meet us later.', why: 'بعد از will فعل ساده می‌آید.' },
    ],
    practice: [
      { q: 'I’m sure you ___ the exam.', qFa: 'مطمئنم در امتحان قبول می‌شوی.', options: ['will pass', 'are passing', 'passed'], answer: 0, explain: 'پیش‌بینی با will.' },
      { q: 'We ___ dinner at eight tonight. It’s booked.', qFa: 'امشب ساعت هشت شام داریم. رزرو شده.', options: ['will have', 'are having', 'had'], answer: 1, explain: 'قرار قطعی نزدیک با حال استمراری.' },
      { q: 'Look out! You ___ off the bike!', qFa: 'حواست باشه! از دوچرخه می‌افتی!', options: ['will fall', 'are going to fall', 'fall'], answer: 1, explain: 'شواهد فعلی، پیش‌بینی با going to.' },
    ],
    quiz: [
      { q: 'Don’t worry, I ___ you tomorrow.', options: ['call', 'will call', 'called'], answer: 1, explain: 'قول با will.' },
      { q: 'They ___ move to a new house next month. They already signed the contract.', options: ['will', 'are going to', 'would'], answer: 1, explain: 'برنامه از قبل تصمیم‌گرفته‌شده با going to.' },
      { q: 'The phone is ringing. I ___ answer it.', options: ['will', 'am going to', 'am answering'], answer: 0, explain: 'تصمیم لحظه‌ای با will.' },
      { q: 'Which sentence is correct?', options: ['I will to call you.', 'I will calling you.', 'I will call you.'], answer: 2, explain: 'بعد از will فعل ساده می‌آید.' },
    ],
  },
  {
    id: 'modals', level: 'b1', title: 'افعال وجهی', titleEn: 'Modal verbs', summary: 'can, could, should, must, might',
    explain: [
      'افعال وجهی قبل از فعل ساده می‌آیند و s سوم‌شخص نمی‌گیرند: She can swim. He must go.',
      'can/could توانایی و اجازه؛ should توصیه؛ must اجبار قوی؛ might احتمال؛ have to اجبار بیرونی.',
      'برای منفی not را به خود فعل وجهی اضافه می‌کنیم: cannot, should not, must not. mustn’t یعنی ممنوع است.',
    ],
    examples: [['You should drink more water.', 'باید آب بیشتری بنوشی.'], ['We must wear a seatbelt.', 'ما باید کمربند ایمنی ببندیم.'], ['She might be late.', 'او ممکن است دیر بیاید.'], ['Could you open the window, please?', 'می‌شود لطفاً پنجره را باز کنید؟']],
    mistakes: [
      { wrong: 'He can to swim.', right: 'He can swim.', why: 'بعد از فعل وجهی، to نمی‌آید.' },
      { wrong: 'She musts go now.', right: 'She must go now.', why: 'فعل وجهی s نمی‌گیرد.' },
      { wrong: 'You should to rest.', right: 'You should rest.', why: 'بعد از should فعل ساده و بدون to می‌آید.' },
    ],
    practice: [
      { q: 'You ___ wear a helmet when you ride a bike.', qFa: 'هنگام دوچرخه‌سواری باید کلاه ایمنی بگذاری.', options: ['should', 'might', 'can'], answer: 0, explain: 'توصیه و باید با should.' },
      { q: '___ I ask you a question?', qFa: 'می‌توانم از شما یک سؤال بپرسم؟', options: ['Must', 'May', 'Should'], answer: 1, explain: 'اجازه مؤدبانه با May I ...؟' },
      { q: 'She ___ be at home; the lights are off.', qFa: 'او احتمالاً خانه نیست؛ چراغ‌ها خاموش‌اند.', options: ["can't", 'must', 'should'], answer: 0, explain: 'عدم احتمال قوی با can’t.' },
    ],
    quiz: [
      { q: 'You ___ smoke here. It’s forbidden.', options: ['mustn’t', 'don’t have to', 'shouldn’t'], answer: 0, explain: 'ممنوعیت با mustn’t.' },
      { q: 'I ___ speak three languages.', options: ['can', 'can to', 'cans'], answer: 0, explain: 'توانایی با can + فعل ساده.' },
      { q: 'You ___ bring your own book; I have an extra one.', options: ['mustn’t', 'don’t have to', 'can’t'], answer: 1, explain: 'عدم نیاز با don’t have to.' },
      { q: 'Which sentence is correct?', options: ['He should to study.', 'He should studies.', 'He should study.'], answer: 2, explain: 'بعد از should فعل ساده می‌آید.' },
    ],
  },
  {
    id: 'conditionals', level: 'b2', title: 'جمله‌های شرطی', titleEn: 'Conditionals', summary: 'if + condition, result',
    explain: [
      'نوع صفر برای حقایق کلی: If you heat ice, it melts. (حال ساده در هر دو بخش)',
      'نوع اول برای نتیجه ممکن در آینده: If it rains, we will stay home. (حال ساده + will)',
      'نوع دوم برای موقعیت خیالی در حال/آینده: If I had more time, I would learn piano. (گذشته ساده + would + فعل ساده)',
      'نوع سوم برای پشیمانی و گذشته خیالی: If she had studied, she would have passed. (had + p.p. + would have + p.p.)',
    ],
    examples: [['If you study regularly, you will improve.', 'اگر منظم مطالعه کنی، پیشرفت می‌کنی.'], ['If I were you, I would apologize.', 'اگر جای تو بودم، عذرخواهی می‌کردم.'], ['If we had left earlier, we wouldn’t have missed the train.', 'اگر زودتر حرکت کرده بودیم، قطار را از دست نمی‌دادیم.'], ['If water reaches 100°C, it boils.', 'اگر آب به ۱۰۰ درجه برسد، می‌جوشد.']],
    mistakes: [
      { wrong: 'If it will rain, we will stay home.', right: 'If it rains, we will stay home.', why: 'در بخش if جمله شرطی نوع اول، فعل حال ساده است.' },
      { wrong: 'If I was you, I would go.', right: 'If I were you, I would go.', why: 'در شرطی خیالی، were برای همه ضمیرها رسمی و درست است.' },
      { wrong: 'If she had studied, she would passed.', right: 'If she had studied, she would have passed.', why: 'نتیجه شرطی نوع سوم would have + p.p. است.' },
    ],
    practice: [
      { q: 'If I ___ more time, I would travel more.', qFa: 'اگر وقت بیشتری داشتم، بیشتر سفر می‌کردم.', options: ['have', 'had', 'will have'], answer: 1, explain: 'شرطی نوع دوم: if + گذشته ساده.' },
      { q: 'If you heat water, it ___.', qFa: 'اگر آب را گرم کنی، می‌جوشد.', options: ['boils', 'will boil', 'boiled'], answer: 0, explain: 'حقیقت علمی با شرطی نوع صفر.' },
      { q: 'If they ___ earlier, they would have caught the bus.', qFa: 'اگر زودتر رسیده بودند، اتوبوس را می‌گرفتند.', options: ['arrived', 'had arrived', 'would arrive'], answer: 1, explain: 'شرطی نوع سوم: had + p.p.' },
    ],
    quiz: [
      { q: 'If it rains tomorrow, we ___ at home.', options: ['stay', 'will stay', 'stayed'], answer: 1, explain: 'نتیجه شرطی نوع اول با will.' },
      { q: 'If I ___ you, I would take the job.', options: ['am', 'was', 'were'], answer: 2, explain: 'در شرطی خیالی از were استفاده می‌کنیم.' },
      { q: 'She would have called you if she ___ your number.', options: ['had', 'has', 'would have'], answer: 0, explain: 'بخش if در نوع سوم گذشته کامل است.' },
      { q: 'Unless you hurry, you ___ late.', options: ['will be', 'would be', 'were'], answer: 0, explain: 'unless یعنی اگر ... نه؛ نتیجه با will.' },
    ],
  },
  {
    id: 'passive-voice', level: 'b2', title: 'مجهول', titleEn: 'Passive voice', summary: 'be + past participle',
    explain: [
      'در جمله مجهول، مفعول به جای فاعل می‌نشیند چون فاعل معلوم نیست یا مهم نیست: The bridge was built in 1990.',
      'ساختار: شکل مناسب be + قسمت سوم فعل. زمان جمله با be نشان داده می‌شود: is made, was made, has been made, will be made.',
      'اگر بخواهیم فاعل را بگوییم از by استفاده می‌کنیم: The novel was written by a young author.',
    ],
    examples: [['English is spoken all over the world.', 'انگلیسی در سراسر جهان صحبت می‌شود.'], ['The email was sent yesterday.', 'ایمیل دیروز فرستاده شد.'], ['The road is being repaired.', 'جاده در حال تعمیر است.'], ['The results will be announced tomorrow.', 'نتایج فردا اعلام خواهد شد.']],
    mistakes: [
      { wrong: 'The book was write by him.', right: 'The book was written by him.', why: 'در مجهول از قسمت سوم فعل استفاده می‌شود.' },
      { wrong: 'The house built in 1980.', right: 'The house was built in 1980.', why: 'فعل مجهول به be نیاز دارد.' },
      { wrong: 'The song is sang by her.', right: 'The song is sung by her.', why: 'قسمت سوم sing می‌شود sung.' },
    ],
    practice: [
      { q: 'The letter ___ yesterday.', qFa: 'نامه دیروز فرستاده شد.', options: ['sent', 'was sent', 'is sent'], answer: 1, explain: 'گذشته مجهول: was + p.p.' },
      { q: 'This bridge ___ in 1970.', qFa: 'این پل در سال ۱۹۷۰ ساخته شد.', options: ['built', 'was built', 'is building'], answer: 1, explain: 'گذشته مجهول با was built.' },
      { q: 'The problem ___ right now.', qFa: 'مشکل همین حالا حل می‌شود.', options: ['is being solved', 'solves', 'was solved'], answer: 0, explain: 'حال استمراری مجهول: is being + p.p.' },
    ],
    quiz: [
      { q: 'The emails ___ every morning.', options: ['check', 'are checked', 'checking'], answer: 1, explain: 'حال ساده مجهول: are + p.p.' },
      { q: 'The new hospital ___ next year.', options: ['will open', 'will be opened', 'opens'], answer: 1, explain: 'آینده مجهول: will be + p.p.' },
      { q: 'The window ___ by the kids.', options: ['was broken', 'broke', 'was break'], answer: 0, explain: 'گذشته مجهول: was broken.' },
      { q: 'Which sentence is passive?', options: ['Ali wrote the letter.', 'The letter was written by Ali.', 'Ali is writing a letter.'], answer: 1, explain: 'در جمله مجهول مفعول فاعل جمله شده است.' },
    ],
  },
  {
    id: 'reported-speech', level: 'b2', title: 'نقل قول غیرمستقیم', titleEn: 'Reported speech', summary: 'He said (that) ...',
    explain: [
      'در نقل قول غیرمستقیم حرف‌های کسی را بدون نقل عین جمله بیان می‌کنیم: She said that she was tired.',
      'زمان فعل معمولاً یک قدم به گذشته می‌رود: am/is → was, will → would, can → could, present perfect → past perfect.',
      'ضمیرها و کلمات اشاره هم تغییر می‌کنند: I → he/she, today → that day, here → there. برای سؤال‌ها از asked + if/wh-word استفاده می‌شود.',
    ],
    examples: [['He said that he would call me later.', 'او گفت بعداً به من زنگ می‌زند.'], ['She told me she had finished the report.', 'او به من گفت گزارش را تمام کرده است.'], ['They asked if I lived nearby.', 'آن‌ها پرسیدند آیا نزدیک زندگی می‌کنم.'], ['The teacher asked where I was from.', 'معلم پرسید اهل کجا هستم.']],
    mistakes: [
      { wrong: 'He said me that he was busy.', right: 'He told me that he was busy.', why: 'say مفعول شخصی نمی‌گیرد؛ tell می‌گیرد.' },
      { wrong: 'She said she will come.', right: 'She said she would come.', why: 'will در نقل غیرمستقیم به would تبدیل می‌شود.' },
      { wrong: 'He asked me where was I going.', right: 'He asked me where I was going.', why: 'در سؤال غیرمستقیم ترتیب جمله خبری است.' },
    ],
    practice: [
      { q: '“I am tired,” she said. → She said she ___ tired.', qFa: 'او گفت خسته است.', options: ['is', 'was', 'were'], answer: 1, explain: 'am در نقل غیرمستقیم به was تبدیل می‌شود.' },
      { q: 'He said he ___ help us.', qFa: 'او گفت به ما کمک می‌کند.', options: ['will', 'would', 'can'], answer: 1, explain: 'will به would تبدیل می‌شود.' },
      { q: 'She asked me ___ I liked coffee.', qFa: 'او از من پرسید آیا قهوه دوست دارم.', options: ['that', 'if', 'what'], answer: 1, explain: 'برای سؤال بله/خیر از if استفاده می‌شود.' },
    ],
    quiz: [
      { q: '“I have finished,” he said. → He said he ___ finished.', options: ['has', 'had', 'have'], answer: 1, explain: 'حال کامل به گذشته کامل تبدیل می‌شود.' },
      { q: 'She ___ me she was moving to Tehran.', options: ['said', 'told', 'asked'], answer: 1, explain: 'tell + مفعول شخصی + that.' },
      { q: 'They asked where I ___ from.', options: ['come', 'came', 'coming'], answer: 1, explain: 'زمان یک قدم به گذشته می‌رود.' },
      { q: 'Which sentence is correct?', options: ['He asked me what did I want.', 'He asked me what I wanted.', 'He asked me what do I want.'], answer: 1, explain: 'در سؤال غیرمستقیم ترتیب فاعل + فعل حفظ می‌شود.' },
    ],
  },
  {
    id: 'mixed-conditionals', level: 'c1', title: 'شرطی‌های ترکیبی', titleEn: 'Mixed conditionals', summary: 'گذشته و حال در یک جمله',
    explain: [
      'گاهی شرط در گذشته است ولی نتیجه در حال: If I had taken that job, I would be rich now. (گذشته کامل + would + حال)',
      'برعکسش هم ممکن است: شرط مربوط به حال/ویژگی ثابت و نتیجه در گذشته: If I were braver, I would have spoken up.',
      'این ساختارها برای بیان ارتباط علت و معلولی پیچیده بین زمان‌ها به کار می‌روند و در نوشتار رسمی و مکالمه پیشرفته رایج‌اند.',
    ],
    examples: [['If I had studied medicine, I would be a doctor now.', 'اگر پزشکی خوانده بودم، الان دکتر بودم.'], ['If she weren’t so busy, she would have joined us.', 'اگر این‌قدر گرفتار نبود، به ما ملحق می‌شد.'], ['If we had booked earlier, we would be in Paris now.', 'اگر زودتر رزرو کرده بودیم، الان در پاریس بودیم.'], ['If he spoke English, he would have got the job.', 'اگر انگلیسی صحبت می‌کرد، آن شغل را گرفته بود.']],
    mistakes: [
      { wrong: 'If I had saved money, I would bought a car.', right: 'If I had saved money, I would have bought a car.', why: 'نتیجه گذشته به would have + p.p. نیاز دارد.' },
      { wrong: 'If I would have known, I would tell you.', right: 'If I had known, I would have told you.', why: 'در بخش if هرگز would نمی‌آید.' },
    ],
    practice: [
      { q: 'If I had left earlier, I ___ stuck in traffic now.', qFa: 'اگر زودتر حرکت کرده بودم، الان در ترافیک گیر نکرده بودم.', options: ['wouldn’t be', 'wouldn’t have been', 'won’t be'], answer: 0, explain: 'نتیجه در حال است: would + فعل ساده.' },
      { q: 'If she ___ more confident, she would have applied.', qFa: 'اگر اعتمادبه‌نفس بیشتری داشت، درخواست داده بود.', options: ['had', 'were', 'would be'], answer: 1, explain: 'ویژگی ثابت در حال + نتیجه گذشته: were.' },
      { q: 'If we had taken a map, we ___ lost now.', qFa: 'اگر نقشه برداشته بودیم، الان گم نمی‌شدیم.', options: ['wouldn’t get', 'wouldn’t be', 'won’t be'], answer: 1, explain: 'نتیجه حال: wouldn’t be lost.' },
    ],
    quiz: [
      { q: 'If he had accepted the offer, he ___ in London now.', options: ['would live', 'would be living', 'will live'], answer: 1, explain: 'نتیجه در حال جریان: would be living.' },
      { q: 'If I ___ you, I would have said nothing.', options: ['were', 'had been', 'would be'], answer: 0, explain: 'شرط ویژگی ثابت + نتیجه گذشته: were.' },
      { q: 'If they had trained harder, they ___ the final.', options: ['would win', 'would have won', 'will win'], answer: 1, explain: 'نتیجه گذشته: would have won.' },
      { q: 'Which is correct?', options: ['If I would have time, I would help.', 'If I had time, I would help.', 'If I had time, I will help.'], answer: 1, explain: 'در بخش if فعل وجهی نمی‌آید.' },
    ],
  },
  {
    id: 'inversion', level: 'c1', title: 'وارونگی برای تأکید', titleEn: 'Inversion', summary: 'Never have I seen ...',
    explain: [
      'وقتی قید منفی یا محدودکننده مثل Never, Rarely, Hardly, Seldom, Not only, No sooner به ابتدای جمله می‌آید، فعل کمکی قبل از فاعل قرار می‌گیرد: Never have I seen such beauty.',
      'اگر جمله فعل کمکی ندارد، از do/does/did کمک می‌گیریم: Rarely does she complain.',
      'ساختار Not only ... but also و No sooner ... than در نوشتار رسمی و سخنرانی تأکیدی بسیار رایج است.',
    ],
    examples: [['Never have I felt so inspired.', 'هرگز این‌قدر الهام‌گرفته نبوده‌ام.'], ['Rarely does he miss a deadline.', 'به‌ندرت پیش می‌آید مهلتی را از دست بدهد.'], ['Not only did she finish first, but she also helped others.', 'نه تنها اول شد، بلکه به دیگران هم کمک کرد.'], ['No sooner had we left than it started to rain.', 'به‌محض اینکه رفتیم، باران شروع شد.']],
    mistakes: [
      { wrong: 'Never I have seen such a thing.', right: 'Never have I seen such a thing.', why: 'بعد از قید منفی در ابتدای جمله، فعل کمکی و فاعل جابه‌جا می‌شوند.' },
      { wrong: 'Rarely she goes out.', right: 'Rarely does she go out.', why: 'در حال ساده به do/does نیاز داریم.' },
    ],
    practice: [
      { q: 'Never ___ such a beautiful sunset.', qFa: 'هرگز چنین غروب زیبایی ندیده‌ام.', options: ['I have seen', 'have I seen', 'did I saw'], answer: 1, explain: 'وارونگی: have + I + p.p.' },
      { q: 'Rarely ___ late for class.', qFa: 'او به‌ندرت دیر به کلاس می‌آید.', options: ['she is', 'is she', 'does she'], answer: 1, explain: 'با فعل to be وارونگی مستقیم است: is she.' },
      { q: 'Not only ___ he apologize, but he also paid for the damage.', qFa: 'نه تنها عذرخواهی کرد، بلکه خسارت را هم پرداخت.', options: ['did', 'does', 'has'], answer: 0, explain: 'گذشته با did وارونه می‌شود.' },
    ],
    quiz: [
      { q: 'Hardly ___ the door when the phone rang.', options: ['I had opened', 'had I opened', 'did I opened'], answer: 1, explain: 'Hardly had + فاعل + p.p. ... when.' },
      { q: 'Seldom ___ such dedication.', options: ['we see', 'do we see', 'we do see'], answer: 1, explain: 'Seldom در ابتدا موجب وارونگی با do می‌شود.' },
      { q: 'No sooner had she arrived ___ the meeting began.', options: ['when', 'than', 'that'], answer: 1, explain: 'ساختار No sooner ... than.' },
      { q: 'Which sentence is correct?', options: ['Never have I been so happy.', 'Never I have been so happy.', 'Never been I so happy.'], answer: 0, explain: 'فعل کمکی قبل از فاعل می‌آید.' },
    ],
  },
  {
    id: 'subjunctive', level: 'c2', title: 'وجه التزامی', titleEn: 'Subjunctive', summary: 'suggest that he be ...',
    explain: [
      'بعد از فعل‌های پیشنهاد، درخواست و الزام مثل suggest, recommend, insist, demand, require ساختار that + فاعل + فعل ساده به کار می‌رود: I suggest that he be present.',
      'در این ساختار فعل نه s می‌گیرد و نه زمان عوض می‌کند: She insisted that he stay.',
      'منفی آن با not + فعل ساده است: The doctor recommended that she not work late. ساختارهای It is essential that ... نیز همین الگو را دارند.',
    ],
    examples: [['The manager insisted that every report be checked twice.', 'مدیر اصرار داشت هر گزارش دو بار بررسی شود.'], ['I suggest that she take a short break.', 'پیشنهاد می‌کنم او کمی استراحت کند.'], ['It is essential that he not be late.', 'ضروری است که او دیر نکند.'], ['They demanded that the meeting be postponed.', 'آن‌ها خواستار به تعویق افتادن جلسه شدند.']],
    mistakes: [
      { wrong: 'I suggest that he goes home.', right: 'I suggest that he go home.', why: 'در وجه التزامی فعل ساده به کار می‌رود.' },
      { wrong: 'She insisted that he stayed.', right: 'She insisted that he stay.', why: 'بعد از insist در این ساختار، زمان تغییر نمی‌کند.' },
    ],
    practice: [
      { q: 'The doctor recommended that she ___ more water.', qFa: 'دکتر توصیه کرد او آب بیشتری بنوشد.', options: ['drinks', 'drink', 'drank'], answer: 1, explain: 'بعد از recommend + that فعل ساده.' },
      { q: 'It is vital that everyone ___ on time.', qFa: 'حیاتی است که همه سر وقت باشند.', options: ['is', 'be', 'was'], answer: 1, explain: 'ساختار It is vital that + فاعل + be.' },
      { q: 'They demanded that the report ___ immediately.', qFa: 'آن‌ها خواستار انتشار فوری گزارش شدند.', options: ['is published', 'be published', 'was published'], answer: 1, explain: 'مجهول التزامی: be + p.p.' },
    ],
    quiz: [
      { q: 'I insist that he ___ the truth.', options: ['tells', 'tell', 'told'], answer: 1, explain: 'بعد از insist + that فعل ساده.' },
      { q: 'The teacher suggested that we ___ more.', options: ['practise', 'practised', 'practises'], answer: 0, explain: 'وجه التزامی بدون s و بدون تغییر زمان.' },
      { q: 'It is important that she ___ feel alone.', options: ['doesn’t', 'not', 'isn’t'], answer: 1, explain: 'منفی التزامی با not + فعل ساده.' },
      { q: 'Which sentence is correct?', options: ['He demanded that she leaves.', 'He demanded that she leave.', 'He demanded that she left.'], answer: 1, explain: 'فعل بعد از that در وجه التزامی ساده است.' },
    ],
  },
  {
    id: 'advanced-modals', level: 'c2', title: 'ساختارهای وجهی پیشرفته', titleEn: 'Advanced modals of deduction', summary: 'must have, might have, should have',
    explain: [
      'برای حدس درباره گذشته از modal + have + past participle استفاده می‌کنیم: She must have forgotten. (قطعاً فراموش کرده)',
      'might/could have done یعنی ممکن است اتفاق افتاده باشد؛ can’t have done یعنی غیرممکن است؛ should have done برای پشیمانی و انتقاد است.',
      'needn’t have done یعنی کاری انجام شد ولی لازم نبود؛ didn’t need to do یعنی لازم نبود و انجام هم نشد.',
    ],
    examples: [['He must have missed the train.', 'او قطعاً قطار را از دست داده است.'], ['She might have taken the wrong bus.', 'او ممکن است اتوبوس اشتباه را سوار شده باشد.'], ['You should have told me earlier.', 'بهتر بود زودتر به من می‌گفتی.'], ['They can’t have finished already.', 'غیرممکن است همین حالا تمام کرده باشند.']],
    mistakes: [
      { wrong: 'She must have forget it.', right: 'She must have forgotten it.', why: 'بعد از have باید قسمت سوم فعل بیاید.' },
      { wrong: 'You should have came earlier.', right: 'You should have come earlier.', why: 'قسمت سوم come همان come است.' },
    ],
    practice: [
      { q: 'The ground is wet. It ___ last night.', qFa: 'زمین خیس است. دیشب حتماً باران آمده.', options: ['must rain', 'must have rained', 'should rain'], answer: 1, explain: 'حدس قوی درباره گذشته: must have + p.p.' },
      { q: 'I ___ my keys; they were in my pocket all along.', qFa: 'لازم نبود کلیدهایم را بردارم؛ همه مدت در جیبم بودند.', options: ['needn’t have taken', 'didn’t need take', 'mustn’t take'], answer: 0, explain: 'کاری انجام شد که لازم نبود: needn’t have + p.p.' },
      { q: 'She ___ the message; she was offline all day.', qFa: 'او نمی‌توانسته پیام را دیده باشد؛ تمام روز آفلاین بوده.', options: ['must have seen', 'can’t have seen', 'should have seen'], answer: 1, explain: 'عدم امکان در گذشته: can’t have + p.p.' },
    ],
    quiz: [
      { q: 'You ___ me! I was waiting for hours.', options: ['should have called', 'must have called', 'needn’t have called'], answer: 0, explain: 'انتقاد از کار انجام‌نشده: should have + p.p.' },
      { q: 'He isn’t answering. He ___ asleep.', options: ['must be', 'must have been', 'should be'], answer: 0, explain: 'حدس درباره حال: must + فعل ساده.' },
      { q: 'They ___ the tickets already; the show is sold out.', options: ['can’t have bought', 'might have bought', 'shouldn’t buy'], answer: 1, explain: 'احتمال در گذشته: might have + p.p.' },
      { q: 'I ___ more attention to the instructions.', options: ['should pay', 'should have paid', 'must pay'], answer: 1, explain: 'پشیمانی از گذشته: should have + p.p.' },
    ],
  },
]
