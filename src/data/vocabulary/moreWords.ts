import type { CefrLevel, VocabCategory } from '@/types'

export type MoreRow = [en: string, ipa: string, pos: string, fa: string, level: CefrLevel, example: string, exampleFa: string, syn: string[], ant: string[]]

/** Extra high-value words, with extra weight on the upper levels. */
export const moreRows: Partial<Record<VocabCategory, MoreRow[]>> = {
  daily: [
    ['errand', '/ˈerənd/', 'اسم', 'کار کوچک بیرون از خانه', 'a2', 'I have two errands after work.', 'بعد از کار دو کار کوچک دارم.', ['task'], []],
    ['schedule', '/ˈskedʒuːl/', 'اسم', 'برنامه زمانی', 'a2', 'My schedule is full today.', 'برنامه امروزم پر است.', ['timetable'], []],
    ['habit', '/ˈhæbɪt/', 'اسم', 'عادت', 'b1', 'Reading daily is a good habit.', 'خواندن روزانه عادت خوبی است.', ['routine'], []],
  ],
  food: [
    ['spice', '/spaɪs/', 'اسم', 'ادویه', 'a2', 'This soup needs more spice.', 'این سوپ به ادویه بیشتری نیاز دارد.', ['seasoning'], []],
    ['leftover', '/ˈleftoʊvər/', 'اسم', 'غذای باقیمانده', 'a2', 'We ate the leftovers for lunch.', 'غذای باقیمانده را ناهار خوردیم.', [], []],
    ['grill', '/ɡrɪl/', 'فعل', 'کباب کردن', 'b1', 'We grilled fish in the garden.', 'در باغ ماهی کباب کردیم.', ['barbecue'], []],
  ],
  travel: [
    ['hostel', '/ˈhɑːstl/', 'اسم', 'مسافرخانه ارزان', 'a2', 'We stayed in a small hostel.', 'در مسافرخانه کوچکی ماندیم.', ['inn'], ['hotel']],
    ['boarding', '/ˈbɔːrdɪŋ/', 'اسم', 'سوار شدن (هواپیما)', 'b1', 'Boarding starts at gate four.', 'سوار شدن از دروازه چهار شروع میشود.', [], []],
    ['souvenir', '/ˌsuːvəˈnɪr/', 'اسم', 'سوغات', 'a2', 'I bought a small souvenir for my sister.', 'برای خواهرم یک سوغات کوچک خریدم.', ['keepsake'], []],
  ],
  tech: [
    ['gadget', '/ˈɡædʒɪt/', 'اسم', 'دستگاه کوچک', 'b1', 'This gadget charges the phone quickly.', 'این دستگاه گوشی را سریع شارژ میکند.', ['device'], []],
    ['offline', '/ˌɔːfˈlaɪn/', 'صفت', 'بدون اتصال', 'a2', 'The app works offline too.', 'برنامه بدون اینترنت هم کار میکند.', [], ['online']],
    ['update', '/ˌʌpˈdeɪt/', 'فعل', 'بهروزرسانی کردن', 'a2', 'I updated the app this morning.', 'امروز صبح برنامه را بهروزرسانی کردم.', ['upgrade'], []],
  ],
  business: [
    ['negotiate', '/nɪˈɡoʊʃieɪt/', 'فعل', 'مذاکره کردن', 'c1', 'We negotiated a better price.', 'قیمت بهتری مذاکره کردیم.', ['bargain'], []],
    ['budget', '/ˈbʌdʒɪt/', 'اسم', 'بودجه', 'b2', 'The budget is small this year.', 'امسال بودجه کم است.', ['funds'], []],
    ['colleague', '/ˈkɑːliːɡ/', 'اسم', 'همکار', 'b1', 'My colleague helped me with the report.', 'همکارم در گزارش به من کمک کرد.', ['coworker'], []],
  ],
  education: [
    ['practice', '/ˈpræktɪs/', 'اسم', 'تمرین', 'a1', 'A little practice every day helps.', 'کمی تمرین هر روز کمک میکند.', ['training'], []],
    ['review', '/rɪˈvjuː/', 'فعل', 'مرور کردن', 'b1', 'I review new words before bed.', 'قبل از خواب واژههای تازه را مرور میکنم.', ['revise'], []],
    ['nuance', '/ˈnuːɑːns/', 'اسم', 'ظرافت معنی', 'c2', 'The translation misses a subtle nuance.', 'ترجمه ظرافت ظریفایی را از دست داده است.', ['subtlety'], []],
  ],
  health: [
    ['rest', '/rest/', 'اسم', 'استراحت', 'a1', 'You need rest after a long day.', 'بعد از یک روز طولانی به استراحت نیاز داری.', ['break'], []],
    ['stretch', '/stretʃ/', 'فعل', 'کشش دادن', 'b1', 'Stretch your legs before running.', 'قبل از دویدن پاهایت را بکش.', [], []],
    ['infection', '/ɪnˈfekʃn/', 'اسم', 'عفونت', 'b2', 'The doctor treated the infection.', 'پزشک عفونت را درمان کرد.', [], []],
  ],
  shopping: [
    ['receipt', '/rɪˈsiːt/', 'اسم', 'رسید', 'a1', 'Keep the receipt in case you return it.', 'رسید را نگه دار مبادا پس بدهی.', [], []],
    ['size', '/saɪz/', 'اسم', 'سایز', 'a1', 'Do you have this in a bigger size?', 'این را سایز بزرگتر دارید؟', [], []],
    ['cashier', '/kæˈʃɪr/', 'اسم', 'صندوقدار', 'a2', 'The cashier smiled at me.', 'صندوقدار به من لبخند زد.', ['clerk'], []],
  ],
  relationships: [
    ['trust', '/trʌst/', 'اسم', 'اعتماد', 'b1', 'Trust takes time to build.', 'اعتماد زمان میبرد تا ساخته شود.', ['confidence'], ['doubt']],
    ['apology', '/əˈpɑːlədʒi/', 'اسم', 'عذرخواهی', 'b1', 'He offered a sincere apology.', 'او عذرخواهی صادقانهای کرد.', ['sorry'], []],
    ['compromise', '/ˈkɑːmprəmaɪz/', 'اسم', 'سازش', 'c1', 'We reached a fair compromise.', 'به سازش منصفانهای رسیدیم.', ['agreement'], []],
  ],
  entertainment: [
    ['episode', '/ˈepɪsoʊd/', 'اسم', 'قسمت (سریال)', 'a2', 'I watched the last episode last night.', 'دیشب آخرین قسمت را دیدم.', [], []],
    ['trailer', '/ˈtreɪlər/', 'اسم', 'پیشنمایش فیلم', 'b1', 'The trailer looks interesting.', 'پیشنمایش جالب به نظر میرسد.', [], []],
    ['audience', '/ˈɔːdiəns/', 'اسم', 'تماشاگران', 'b2', 'The audience laughed at the joke.', 'تماشاگران از جوک خندیدند.', ['crowd'], []],
  ],
  gaming: [
    ['mission', '/ˈmɪʃn/', 'اسم', 'مأموریت', 'b1', 'We finished the mission together.', 'مأموریت را با هم تمام کردیم.', ['task'], []],
    ['reward', '/rɪˈwɔːrd/', 'اسم', 'جایزه', 'a2', 'You get a reward for each level.', 'برای هر سطح جایز میگیرید.', ['prize'], []],
    ['teammate', '/ˈtiːmmeɪt/', 'اسم', 'همتیمی', 'b1', 'My teammate scored the last point.', 'همتیمیم آخرین امتیاز را گرفت.', ['partner'], []],
  ],
  programming: [
    ['database', '/ˈdeɪtəbeɪs/', 'اسم', 'پایگاه داده', 'b2', 'The app stores words in a database.', 'برنامه واژهها را در پایگاه داده ذخیره میکند.', [], []],
    ['deploy', '/dɪˈplɔɪ/', 'فعل', 'استقرار دادن', 'c1', 'We deploy the new version tonight.', 'امشب نسخه تازه را مستقر میکنیم.', ['launch'], []],
    ['debug', '/ˌdiːˈbʌɡ/', 'فعل', 'اشکالزدایی', 'b2', 'I spent an hour debugging the code.', 'یک ساعت صرف اشکالزدایی کد کردم.', ['fix'], []],
  ],
  internet: [
    ['privacy', '/ˈpraɪvəsi/', 'اسم', 'حریم خصوصی', 'b1', 'Protect your privacy online.', 'از حریم خصوصیات در اینترنت محافظت کن.', [], []],
    ['browser', '/ˈbraʊzər/', 'اسم', 'مرورگر', 'a1', 'Open the page in your browser.', 'صفحه را در مرورگرت باز کن.', [], []],
    ['link', '/lɪŋk/', 'اسم', 'پیوند', 'a1', 'Click the link to read more.', 'برای خواندن بیشتر روی پیوند بزن.', ['URL'], []],
  ],
  emotions: [
    ['relief', '/rɪˈliːf/', 'اسم', 'آسودگی', 'c1', 'I felt relief after the exam.', 'پس از امتحان احساس آسودگی کردم.', ['comfort'], ['anxiety']],
    ['frustration', '/frʌˈstreɪʃn/', 'اسم', 'سرخوردگی', 'c1', 'She hid her frustration with a smile.', 'سرخوردگیش را با لبخند پنهان کرد.', ['irritation'], []],
    ['content', '/kənˈtent/', 'صفت', 'راضی و خرسند', 'c2', 'He felt content with a quiet evening.', 'او از یک عصر آرام راضی بود.', ['satisfied'], ['restless']],
  ],
  nature: [
    ['climate', '/ˈklaɪmət/', 'اسم', 'اقلیم', 'b2', 'The climate is changing quickly.', 'اقلیم بهسرعت در حال تغییر است.', ['weather'], []],
    ['valley', '/ˈvæli/', 'اسم', 'دره', 'b1', 'The village sits in a green valley.', 'روستا در درهای سبز قرار دارد.', [], []],
    ['soil', '/sɔɪl/', 'اسم', 'خاک', 'b2', 'Rain made the soil soft.', 'باران خاک را نرم کرد.', ['earth'], []],
  ],
  transport: [
    ['platform', '/ˈplætfɔːrm/', 'اسم', 'سکو (ایستگاه)', 'b1', 'The train is on platform three.', 'قطار روی سکوی سه است.', [], []],
    ['fare', '/fer/', 'اسم', 'کرایه', 'a2', 'The bus fare is cheap.', 'کرایه اتوبوس ارزان است.', ['ticket price'], []],
    ['cyclist', '/ˈsaɪklɪst/', 'اسم', 'دوچرخهسوار', 'a2', 'A cyclist passed the bus.', 'یک دوچرخهسوار از کنار اتوبوس رد شد.', ['rider'], []],
  ],
}
