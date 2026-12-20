import type { CefrLevel, VocabCategory, VocabWord } from '@/types'
import { moreRows } from './moreWords'

export const categoryLabels: Record<VocabCategory, string> = {
  daily: 'زندگی روزمره', food: 'غذا', travel: 'سفر', tech: 'فناوری', business: 'کسب‌وکار', education: 'تحصیل',
  health: 'سلامت', shopping: 'خرید', relationships: 'روابط', entertainment: 'سرگرمی', gaming: 'بازی',
  programming: 'برنامه‌نویسی', internet: 'اینترنت', emotions: 'احساسات', nature: 'طبیعت', transport: 'حمل‌ونقل',
}

export const categoryEmoji: Record<VocabCategory, string> = {
  daily: '☀️', food: '🍲', travel: '🧳', tech: '💡', business: '📈', education: '🎓', health: '🌿', shopping: '🛍️',
  relationships: '🤝', entertainment: '🎬', gaming: '🎮', programming: '💻', internet: '🌐', emotions: '💜', nature: '🏔️', transport: '🚆',
}

type Row = [en: string, ipa: string, pos: string, fa: string, level: CefrLevel, example: string, exampleFa: string, syn: string[], ant: string[]]

const rows: Record<VocabCategory, Row[]> = {
  daily: [
    ['hello', '/həˈloʊ/', 'بیان', 'سلام', 'pre-a1', 'Hello! My name is Lina.', 'سلام! اسم من لیناست.', ['hi'], ['goodbye']],
    ['name', '/neɪm/', 'اسم', 'نام', 'pre-a1', 'My name is Ali.', 'اسم من علی است.', [], []],
    ['wake up', '/weɪk ʌp/', 'فعل عبارتی', 'بیدار شدن', 'a1', 'I wake up at seven.', 'من ساعت هفت بیدار می‌شوم.', ['get up'], ['fall asleep']],
    ['clean', '/kliːn/', 'صفت', 'تمیز', 'a1', 'My room is clean.', 'اتاق من تمیز است.', ['tidy'], ['dirty']],
    ['busy', '/ˈbɪzi/', 'صفت', 'مشغول', 'a1', 'I am busy today.', 'من امروز مشغولم.', [], ['free']],
    ['neighbor', '/ˈneɪbər/', 'اسم', 'همسایه', 'a2', 'My neighbor is very kind.', 'همسایه من خیلی مهربان است.', [], []],
    ['routine', '/ruːˈtiːn/', 'اسم', 'برنامه روزانه', 'b1', 'A morning routine helps me stay focused.', 'برنامه صبحگاهی به من کمک می‌کند متمرکز بمانم.', ['schedule'], []],
    ['chore', '/tʃɔːr/', 'اسم', 'کار خانه', 'b2', 'We share the household chores.', 'ما کارهای خانه را تقسیم می‌کنیم.', ['task'], []],
  ],
  food: [
    ['water', '/ˈwɔːtər/', 'اسم', 'آب', 'pre-a1', 'I drink water every morning.', 'من هر صبح آب می‌خورم.', [], []],
    ['bread', '/bred/', 'اسم', 'نان', 'pre-a1', 'This bread is fresh.', 'این نان تازه است.', [], []],
    ['breakfast', '/ˈbrekfəst/', 'اسم', 'صبحانه', 'a1', 'We eat breakfast at eight.', 'ما ساعت هشت صبحانه می‌خوریم.', [], []],
    ['delicious', '/dɪˈlɪʃəs/', 'صفت', 'خوشمزه', 'a2', 'The soup is delicious.', 'سوپ خوشمزه است.', ['tasty'], ['awful']],
    ['vegetable', '/ˈvedʒtəbəl/', 'اسم', 'سبزیجات', 'a1', 'I eat vegetables every day.', 'من هر روز سبزیجات می‌خورم.', [], []],
    ['sugar', '/ˈʃʊɡər/', 'اسم', 'شکر', 'a1', 'Do you want sugar in your tea?', 'در چایت شکر می‌خواهی؟', [], []],
    ['recipe', '/ˈresəpi/', 'اسم', 'دستور پخت', 'b1', 'This recipe is easy to follow.', 'دنبال کردن این دستور پخت آسان است.', [], []],
    ['flavor', '/ˈfleɪvər/', 'اسم', 'طعم', 'b2', 'Fresh herbs add a lot of flavor.', 'سبزی‌های تازه طعم زیادی اضافه می‌کنند.', ['taste'], []],
  ],
  travel: [
    ['passport', '/ˈpæspɔːrt/', 'اسم', 'گذرنامه', 'a2', "Don't forget your passport.", 'گذرنامه‌ات را فراموش نکن.', [], []],
    ['ticket', '/ˈtɪkɪt/', 'اسم', 'بلیت', 'a1', 'I need a train ticket.', 'من یک بلیت قطار لازم دارم.', [], []],
    ['luggage', '/ˈlʌɡɪdʒ/', 'اسم', 'چمدان و بار سفر', 'a2', 'Her luggage is heavy.', 'بار سفر او سنگین است.', ['baggage'], []],
    ['hotel', '/hoʊˈtel/', 'اسم', 'هتل', 'a1', 'The hotel is near the beach.', 'هتل نزدیک ساحل است.', [], []],
    ['itinerary', '/aɪˈtɪnəreri/', 'اسم', 'برنامه سفر', 'b2', 'Our itinerary includes three cities.', 'برنامه سفر ما سه شهر را شامل می‌شود.', ['schedule'], []],
    ['destination', '/ˌdestɪˈneɪʃən/', 'اسم', 'مقصد', 'b1', 'Shiraz is a popular destination in spring.', 'شیراز در بهار مقصدی محبوب است.', [], ['origin']],
  ],
  tech: [
    ['phone', '/foʊn/', 'اسم', 'تلفن / گوشی', 'a1', 'My phone is new.', 'گوشی من نو است.', [], []],
    ['screen', '/skriːn/', 'اسم', 'صفحه نمایش', 'a2', 'The screen is very bright.', 'صفحه نمایش خیلی روشن است.', [], []],
    ['battery', '/ˈbætəri/', 'اسم', 'باتری', 'a2', 'My battery is low.', 'باتری من کم است.', [], []],
    ['charge', '/tʃɑːrdʒ/', 'فعل', 'شارژ کردن', 'a2', 'I charge my phone at night.', 'من شب گوشی‌ام را شارژ می‌کنم.', [], []],
    ['wireless', '/ˈwaɪərləs/', 'صفت', 'بی‌سیم', 'b1', 'The hotel has wireless internet.', 'هتل اینترنت بی‌سیم دارد.', [], ['wired']],
    ['seamless', '/ˈsiːmləs/', 'صفت', 'یکپارچه و روان', 'c1', 'The new app offers a seamless experience.', 'برنامه جدید تجربه‌ای یکپارچه و روان ارائه می‌دهد.', ['smooth'], ['clunky']],
  ],
  business: [
    ['leverage', '/ˈlevərɪdʒ/', 'فعل', 'به‌کارگیری هوشمندانه', 'c2', 'Small teams can leverage new technology quickly.', 'تیم‌های کوچک می‌توانند سریع از فناوری جدید بهره بگیرند.', ['utilize'], []],
    ['meeting', '/ˈmiːtɪŋ/', 'اسم', 'جلسه', 'a2', 'The meeting starts at nine.', 'جلسه ساعت نه شروع می‌شود.', [], []],
    ['manager', '/ˈmænɪdʒər/', 'اسم', 'مدیر', 'a2', 'My manager is very helpful.', 'مدیر من خیلی کمک‌کننده است.', ['boss'], []],
    ['salary', '/ˈsæləri/', 'اسم', 'حقوق', 'a2', 'Her salary is good.', 'حقوق او خوب است.', ['pay'], []],
    ['customer', '/ˈkʌstəmər/', 'اسم', 'مشتری', 'a2', 'The customer is waiting.', 'مشتری منتظر است.', ['client'], []],
    ['deadline', '/ˈdedlaɪn/', 'اسم', 'مهلت', 'b1', 'We must meet the deadline.', 'باید به مهلت برسیم.', ['due date'], []],
    ['revenue', '/ˈrevənuː/', 'اسم', 'درآمد', 'b2', 'Revenue increased by ten percent.', 'درآمد ده درصد افزایش یافت.', ['income'], ['loss']],
  ],
  education: [
    ['book', '/bʊk/', 'اسم', 'کتاب', 'pre-a1', 'This is my book.', 'این کتاب من است.', [], []],
    ['teacher', '/ˈtiːtʃər/', 'اسم', 'معلم', 'a1', 'My teacher is kind.', 'معلم من مهربان است.', [], ['student']],
    ['homework', '/ˈhoʊmwɜːrk/', 'اسم', 'تکلیف', 'a1', 'I finish my homework at six.', 'من تکلیفم را ساعت شش تمام می‌کنم.', [], []],
    ['exam', '/ɪɡˈzæm/', 'اسم', 'امتحان', 'a2', 'The exam is on Monday.', 'امتحان دوشنبه است.', ['test'], []],
    ['learn', '/lɜːrn/', 'فعل', 'یاد گرفتن', 'a1', 'I learn ten new words every day.', 'من هر روز ده کلمه جدید یاد می‌گیرم.', ['study'], ['forget']],
    ['curriculum', '/kəˈrɪkjələm/', 'اسم', 'برنامه درسی', 'b2', 'The curriculum covers all four skills.', 'برنامه درسی هر چهار مهارت را پوشش می‌دهد.', ['syllabus'], []],
    ['scholarship', '/ˈskɑːlərʃɪp/', 'اسم', 'بورس تحصیلی', 'b1', 'She won a scholarship to study abroad.', 'او بورس تحصیلی برای تحصیل در خارج گرفت.', ['grant'], []],
  ],
  health: [
    ['longevity', '/lɔːnˈdʒevəti/', 'اسم', 'طول عمر', 'c2', 'Healthy habits contribute to longevity.', 'عادات سالم به طول عمر کمک می‌کنند.', [], []],
    ['doctor', '/ˈdɑːktər/', 'اسم', 'دکتر', 'pre-a1', 'The doctor is in the hospital.', 'دکتر در بیمارستان است.', [], []],
    ['headache', '/ˈhedeɪk/', 'اسم', 'سردرد', 'a2', 'I have a headache.', 'من سردرد دارم.', [], []],
    ['medicine', '/ˈmedɪsən/', 'اسم', 'دارو', 'a2', 'Take this medicine twice a day.', 'این دارو را روزی دو بار بخور.', [], []],
    ['healthy', '/ˈhelθi/', 'صفت', 'سالم', 'a2', 'Fruit is healthy.', 'میوه سالم است.', [], ['unhealthy']],
    ['symptom', '/ˈsɪmptəm/', 'اسم', 'نشانه بیماری', 'b2', 'A sore throat is a common symptom.', 'گلودرد یک نشانه رایج است.', ['sign'], []],
    ['wellbeing', '/ˈwelbiːɪŋ/', 'اسم', 'سلامت و بهزیستی', 'c1', 'Sleep is essential for your wellbeing.', 'خواب برای سلامت و بهزیستی شما ضروری است.', ['wellness'], []],
  ],
  shopping: [
    ['price', '/praɪs/', 'اسم', 'قیمت', 'a1', 'What is the price?', 'قیمتش چقدر است؟', ['cost'], []],
    ['cheap', '/tʃiːp/', 'صفت', 'ارزان', 'a1', 'This shirt is cheap.', 'این پیراهن ارزان است.', ['inexpensive'], ['expensive']],
    ['expensive', '/ɪkˈspensɪv/', 'صفت', 'گران', 'a1', 'That car is expensive.', 'آن ماشین گران است.', [], ['cheap']],
    ['discount', '/ˈdɪskaʊnt/', 'اسم', 'تخفیف', 'a2', 'There is a discount today.', 'امروز تخفیف هست.', [], []],
    ['refund', '/ˈriːfʌnd/', 'اسم', 'بازپرداخت', 'b1', 'Can I get a refund for this item?', 'می‌توانم برای این کالا بازپرداخت بگیرم؟', ['reimbursement'], []],
    ['bargain', '/ˈbɑːrɡɪn/', 'اسم', 'معامله به‌صرفه', 'b2', 'This jacket was a real bargain.', 'این کاپشن یک معامله واقعاً به‌صرفه بود.', ['deal'], []],
  ],
  relationships: [
    ['friendship', '/ˈfrendʃɪp/', 'اسم', 'دوستی', 'b1', 'Friendship needs trust.', 'دوستی به اعتماد نیاز دارد.', [], []],
    ['husband', '/ˈhʌzbənd/', 'اسم', 'شوهر', 'a1', 'Her husband is a teacher.', 'شوهر او معلم است.', [], ['wife']],
    ['wife', '/waɪf/', 'اسم', 'همسر (زن)', 'a1', 'His wife works at a bank.', 'همسر او در بانک کار می‌کند.', [], ['husband']],
    ['cousin', '/ˈkʌzən/', 'اسم', 'پسرعمو، دخترعمو، پسرخاله یا دخترخاله', 'a2', 'My cousin lives in Shiraz.', 'پسرعمویم در شیراز زندگی می‌کند.', [], []],
    ['empathy', '/ˈempəθi/', 'اسم', 'همدلی', 'b2', 'Good friends listen with empathy.', 'دوستان خوب با همدلی گوش می‌دهند.', ['compassion'], ['indifference']],
    ['mutual', '/ˈmjuːtʃuəl/', 'صفت', 'دوطرفه', 'c1', 'Their friendship is based on mutual respect.', 'دوستی آن‌ها بر احترام دوطرفه بنا شده است.', ['shared'], []],
  ],
  entertainment: [
    ['masterpiece', '/ˈmæstərpiːs/', 'اسم', 'شاهکار', 'c2', 'Many critics consider this film a masterpiece.', 'بسیاری از منتقدان این فیلم را شاهکار می‌دانند.', ['gem'], []],
    ['movie', '/ˈmuːvi/', 'اسم', 'فیلم', 'a1', 'We watch a movie on Friday.', 'ما جمعه فیلم می‌بینیم.', ['film'], []],
    ['music', '/ˈmjuːzɪk/', 'اسم', 'موسیقی', 'a1', 'I listen to music every day.', 'من هر روز موسیقی گوش می‌دهم.', [], []],
    ['concert', '/ˈkɑːnsərt/', 'اسم', 'کنسرت', 'a2', 'The concert starts at eight.', 'کنسرت ساعت هشت شروع می‌شود.', [], []],
    ['funny', '/ˈfʌni/', 'صفت', 'خنده‌دار', 'a2', 'That joke is funny.', 'آن جوک خنده‌دار است.', ['amusing'], ['serious']],
    ['plot', '/plɑːt/', 'اسم', 'خط داستان', 'b1', 'The plot of the film was surprising.', 'خط داستان فیلم غافلگیرکننده بود.', ['storyline'], []],
    ['soundtrack', '/ˈsaʊndtræk/', 'اسم', 'موسیقی متن', 'b2', 'The soundtrack made the scenes unforgettable.', 'موسیقی متن صحنه‌ها را فراموش‌نشدنی کرد.', [], []],
  ],
  gaming: [
    ['player', '/ˈpleɪər/', 'اسم', 'بازیکن', 'a1', 'He is a good player.', 'او بازیکن خوبی است.', [], []],
    ['level', '/ˈlevəl/', 'اسم', 'مرحله / سطح', 'a1', 'I finish level ten.', 'من مرحله ده را تمام می‌کنم.', ['stage'], []],
    ['win', '/wɪn/', 'فعل', 'بردن', 'a1', 'We want to win.', 'ما می‌خواهیم ببریم.', [], ['lose']],
    ['lose', '/luːz/', 'فعل', 'باختن', 'a1', "Don't be sad if you lose.", 'اگر باختی ناراحت نباش.', [], ['win']],
    ['strategy', '/ˈstrætədʒi/', 'اسم', 'راهبرد', 'b1', 'We need a better strategy to win.', 'برای بردن به راهبرد بهتری نیاز داریم.', ['plan'], []],
    ['multiplayer', '/ˈmʌltipleɪər/', 'صفت', 'چندنفره', 'b1', 'Let us play a multiplayer match.', 'بیا یک مسابقه چندنفره بازی کنیم.', [], ['single-player']],
  ],
  programming: [
    ['code', '/koʊd/', 'اسم', 'کد برنامه', 'a2', 'I write code every day.', 'من هر روز کد می‌نویسم.', [], []],
    ['bug', '/bʌɡ/', 'اسم', 'باگ (خطای برنامه)', 'a2', 'I found a bug in my app.', 'من یک باگ در برنامه‌ام پیدا کردم.', ['error'], []],
    ['function', '/ˈfʌŋkʃən/', 'اسم', 'تابع', 'b1', 'This function returns a number.', 'این تابع یک عدد برمی‌گرداند.', [], []],
    ['variable', '/ˈveriəbəl/', 'اسم', 'متغیر', 'b1', 'Each variable has a name.', 'هر متغیر یک نام دارد.', [], []],
    ['framework', '/ˈfreɪmwɜːrk/', 'اسم', 'چارچوب', 'b2', 'React is a popular front-end framework.', 'ری‌اکت یک چارچوب محبوب فرانت‌اند است.', ['library'], []],
    ['refactor', '/riːˈfæktər/', 'فعل', 'بازآرایی کد', 'c1', 'We refactored the code to make it cleaner.', 'کد را بازآرایی کردیم تا تمیزتر شود.', ['restructure'], []],
  ],
  internet: [
    ['website', '/ˈwebsaɪt/', 'اسم', 'وب‌سایت', 'a1', 'This website is fast.', 'این وب‌سایت سریع است.', [], []],
    ['password', '/ˈpæswɜːrd/', 'اسم', 'رمز عبور', 'a2', 'Never share your password.', 'هرگز رمز عبورت را به کسی نده.', [], []],
    ['download', '/ˈdaʊnloʊd/', 'فعل', 'دانلود کردن', 'a2', 'I download the file.', 'من فایل را دانلود می‌کنم.', [], ['upload']],
    ['message', '/ˈmesɪdʒ/', 'اسم', 'پیام', 'a1', 'I got a message from Sara.', 'من از سارا یک پیام گرفتم.', [], []],
    ['streaming', '/ˈstriːmɪŋ/', 'اسم', 'پخش برخط', 'b1', 'Streaming lets us watch films online.', 'پخش برخط به ما اجازه می‌دهد فیلم‌ها را آنلاین ببینیم.', [], []],
    ['algorithm', '/ˈælɡərɪðəm/', 'اسم', 'الگوریتم', 'b2', 'The algorithm learns from your clicks.', 'الگوریتم از کلیک‌های شما یاد می‌گیرد.', [], []],
  ],
  emotions: [
    ['resilience', '/rɪˈzɪliəns/', 'اسم', 'تاب‌آوری', 'c2', 'Learning a language takes patience and resilience.', 'یادگیری زبان صبر و تاب‌آوری می‌خواهد.', ['toughness'], ['fragility']],
    ['excited', '/ɪkˈsaɪtɪd/', 'صفت', 'هیجان‌زده', 'a2', 'I am excited about the trip.', 'من برای سفر هیجان‌زده‌ام.', ['thrilled'], ['bored']],
    ['nervous', '/ˈnɜːrvəs/', 'صفت', 'مضطرب', 'a2', 'She feels nervous before exams.', 'او قبل از امتحان مضطرب می‌شود.', ['anxious'], ['calm']],
    ['proud', '/praʊd/', 'صفت', 'سربلند (احساس افتخار)', 'a2', 'I am proud of you.', 'به تو افتخار می‌کنم.', [], ['ashamed']],
    ['lonely', '/ˈloʊnli/', 'صفت', 'تنها (احساس تنهایی)', 'a2', 'He feels lonely in the new city.', 'او در شهر جدید احساس تنهایی می‌کند.', [], []],
    ['grateful', '/ˈɡreɪtfəl/', 'صفت', 'سپاسگزار', 'b1', 'I am grateful for your help.', 'برای کمک تو سپاسگزارم.', ['thankful'], ['ungrateful']],
    ['overwhelmed', '/ˌoʊvərˈwelmd/', 'صفت', 'غرق‌شده (از فشار)', 'b2', 'I felt overwhelmed by the amount of work.', 'از حجم کار احساس غرق‌شدگی کردم.', ['swamped'], ['relaxed']],
  ],
  nature: [
    ['cat', '/kæt/', 'اسم', 'گربه', 'pre-a1', 'The cat is small and white.', 'گربه کوچک و سفید است.', [], []],
    ['sun', '/sʌn/', 'اسم', 'خورشید', 'pre-a1', 'The sun is bright today.', 'امروز خورشید درخشان است.', [], []],
    ['river', '/ˈrɪvər/', 'اسم', 'رودخانه', 'a1', 'The river is very long.', 'رودخانه خیلی طولانی است.', [], []],
    ['mountain', '/ˈmaʊntən/', 'اسم', 'کوه', 'a1', 'We climb the mountain.', 'ما از کوه بالا می‌رویم.', [], []],
    ['forest', '/ˈfɔːrɪst/', 'اسم', 'جنگل', 'a2', 'The forest is quiet.', 'جنگل ساکت است.', [], []],
    ['weather', '/ˈweðər/', 'اسم', 'آب‌وهوا', 'a1', 'The weather is nice today.', 'هوا امروز خوب است.', [], []],
    ['drought', '/draʊt/', 'اسم', 'خشکسالی', 'b2', 'The drought lasted for months.', 'خشکسالی ماه‌ها ادامه داشت.', [], ['flood']],
    ['biodiversity', '/ˌbaɪoʊdaɪˈvɜːrsəti/', 'اسم', 'تنوع زیستی', 'c1', 'Wetlands are rich in biodiversity.', 'تالاب‌ها از تنوع زیستی بالایی برخوردارند.', [], []],
  ],
  transport: [
    ['bus', '/bʌs/', 'اسم', 'اتوبوس', 'pre-a1', 'The bus is late.', 'اتوبوس دیر کرده است.', [], []],
    ['train', '/treɪn/', 'اسم', 'قطار', 'a1', 'The train leaves at ten.', 'قطار ساعت ده حرکت می‌کند.', [], []],
    ['airport', '/ˈerpɔːrt/', 'اسم', 'فرودگاه', 'a1', 'We are at the airport.', 'ما در فرودگاه هستیم.', [], []],
    ['traffic', '/ˈtræfɪk/', 'اسم', 'ترافیک', 'a2', 'There is a lot of traffic.', 'ترافیک زیادی هست.', [], []],
    ['commute', '/kəˈmjuːt/', 'فعل', 'رفت‌وآمد روزانه', 'b1', 'I commute to work by metro.', 'من با مترو به سر کار می‌روم.', ['travel'], []],
    ['congestion', '/kənˈdʒestʃən/', 'اسم', 'ازدحام', 'b2', 'Congestion is worse during rush hour.', 'ازدحام در ساعت شلوغی بدتر است.', ['crowding'], []],
  ],
}

for (const category of Object.keys(moreRows) as VocabCategory[]) {
  const extra = moreRows[category]
  if (extra) rows[category] = [...rows[category], ...extra]
}

export const vocabWords: VocabWord[] = (Object.keys(rows) as VocabCategory[]).flatMap((category) =>
  rows[category].map(([en, ipa, pos, fa, level, example, exampleFa, synonyms, antonyms]) => ({
    id: en.replace(/\s+/g, '-'), en, ipa, pos, fa, level, category, example, exampleFa, synonyms, antonyms,
  })),
)
export const wordById = (id: string) => vocabWords.find((w) => w.id === id)
