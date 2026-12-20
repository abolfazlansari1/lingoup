import type { CefrLevel, UnitSeed } from '@/types'

/** Additional units that lengthen every level of the path. */
export const extraUnits: Record<CefrLevel, UnitSeed[]> = {
  'pre-a1': [
    {
      title: 'سؤال کردن', subtitle: 'این چیه؟ آن چیه؟',
      lessons: [
        {
          title: 'این و آن', tip: 'برای چیز نزدیک میگوییم this و برای چیز دور میگوییم that. جواب همیشه It is ... است.',
          words: [['what', 'چه / چی'], ['this', 'این'], ['that', 'آن'], ['it', 'آن (جواب)'], ['is', 'است'], ['my', 'مال من']],
          sentences: [['What is this?', 'این چیست؟'], ['It is a book.', 'این یک کتاب است.'], ['That is my pen.', 'آن خودکار من است.']],
        },
      ],
    },
  ],
  a1: [
    {
      title: 'جای من', subtitle: 'کجا زندگی میکنی؟',
      lessons: [
        {
          title: 'کجا زندگی میکنی؟', tip: 'برای پرسیدن محل زندگی از Where do you live? استفاده میکنیم. جواب با I live in ... شروع میشود.',
          words: [['where', 'کجا'], ['live', 'زندگی کردن'], ['city', 'شهر'], ['street', 'خیابان'], ['address', 'آدرس'], ['near', 'نزدیک']],
          sentences: [['Where do you live?', 'کجا زندگی میکنی؟'], ['I live in Tehran.', 'من در تهران زندگی میکنم.'], ['My address is 12 Flower Street.', 'آدرس من خیابان گل ۱۲ است.']],
        },
        {
          title: 'دوست دارم', tip: 'بعد از like و love میتوانیم اسم یا فعل با ing بیاوریم: I like music / I love reading.',
          words: [['like', 'دوست داشتن'], ['love', 'عشق داشتن'], ['music', 'موسیقی'], ['sport', 'ورزش'], ['read', 'خواندن'], ['fun', 'سرگرمی']],
          sentences: [['I like music.', 'من موسیقی را دوست دارم.'], ['I do not like sport.', 'من ورزش را دوست ندارم.'], ['We love reading books.', 'ما عاشق خواندن کتاب هستیم.']],
        },
      ],
    },
  ],
  a2: [
    {
      title: 'روز من', subtitle: 'صبح تا شب',
      lessons: [
        {
          title: 'برنامه صبح', tip: 'برای کارهای روزانه از get up و brush و go استفاده میکنیم. ساعت را با at میگوییم: at seven.',
          words: [['wake up', 'بیدار شدن'], ['get up', 'بلند شدن'], ['brush', 'مسواک زدن'], ['breakfast', 'صبحانه'], ['usually', 'معمولاً'], ['o’clock', 'ساعت (دقیقه صفر)']],
          sentences: [['I get up at seven o’clock.', 'من ساعت هفت بلند میشوم.'], ['I brush my teeth before breakfast.', 'من قبل از صبحانه مسواک میزنم.'], ['I usually have breakfast at eight.', 'من معمولاً ساعت هشت صبحانه میخورم.']],
        },
        {
          title: 'خرید کردن', tip: 'برای پرسیدن قیمت میگوییم How much is ...? و اگر چیزی گران است میگوییم It is too expensive.',
          words: [['shop', 'مغازه'], ['price', 'قیمت'], ['expensive', 'گران'], ['cheap', 'ارزان'], ['buy', 'خریدن'], ['card', 'کارت']],
          sentences: [['How much is this shirt?', 'این پیراهن چند است؟'], ['It is too expensive.', 'خیلی گران است.'], ['Can I pay by card?', 'میتوانم با کارت پرداخت کنم؟']],
        },
        {
          title: 'آخر هفته پیش', tip: 'برای گذشته از went و saw و had استفاده میکنیم. yesterday یعنی دیروز.',
          words: [['yesterday', 'دیروز'], ['went', 'رفت (گذشته)'], ['saw', 'دید (گذشته)'], ['visited', 'دیدن کردن'], ['watched', 'تماشا کرد'], ['had', 'داشت / خورد']],
          sentences: [['Yesterday I went to the park.', 'دیروز به پارک رفتم.'], ['We saw a film and had dinner.', 'ما فیلم دیدیم و شام خوردیم.'], ['I visited my grandmother on Sunday.', 'یکشنبه به دیدن مادربزرگم رفتم.']],
        },
      ],
    },
  ],
  b1: [
    {
      title: 'راه پیدا کردن', subtitle: 'سمت راست یا چپ؟',
      lessons: [
        {
          title: 'مسیر را بپرس', tip: 'برای راهنمایی میگوییم Turn right / Turn left و Go straight. at میدهد نقطه توقف را.',
          words: [['turn', 'پیچیدن'], ['left', 'چپ'], ['right', 'راست'], ['straight', 'مستقیم'], ['cross', 'عبور کردن'], ['block', 'بلوک ساختمان']],
          sentences: [['Turn right at the traffic lights.', 'سر چراغ راهنمایی سمت راست بپیچ.'], ['Go straight for two blocks.', 'دو بلوک مستقیم برو.'], ['The station is near the bank.', 'ایستگاه نزدیک بانک است.']],
        },
        {
          title: 'پیش دکتر', tip: 'برای بیان علت میگوییم I have a headache. توصیه پزشک با should است: You should rest.',
          words: [['headache', 'سردرد'], ['fever', 'تب'], ['medicine', 'دارو'], ['rest', 'استراحت'], ['appointment', 'وقت ملاقات'], ['symptom', 'علامت بیماری']],
          sentences: [['I have a headache and a fever.', 'سردرد و تب دارم.'], ['The doctor gave me some medicine.', 'دکتر به من دارو داد.'], ['You should rest for two days.', 'باید دو روز استراحت کنی.']],
        },
        {
          title: 'برنامههای آینده', tip: 'برای نقشه آینده از going to use میکنیم: I am going to study. maybe یعنی شاید.',
          words: [['tonight', 'امشب'], ['tomorrow', 'فردا'], ['meeting', 'جلسه'], ['decide', 'تصمیم گرفتن'], ['maybe', 'شاید'], ['plan', 'برنامه']],
          sentences: [['I am going to study English tonight.', 'امشب میخواهم انگلیسی بخوانم.'], ['We are meeting tomorrow at ten.', 'فردا ساعت ده جلسه داریم.'], ['Maybe we can decide later.', 'شاید بتوانیم بعداً تصمیم بگیریم.']],
        },
      ],
    },
  ],
  b2: [
    {
      title: 'اخبار و رسانه', subtitle: 'با دقت بخوان',
      lessons: [
        {
          title: 'منبع خبر', tip: 'قبل از به اشتراکگذاری خبر، منبع آن را بررسی کن: Always check the source.',
          words: [['headline', 'تیتر خبر'], ['report', 'گزارش'], ['source', 'منبع'], ['reliable', 'قابل اعتماد'], ['broadcast', 'پخش کردن'], ['share', 'به اشتراک گذاشتن']],
          sentences: [['The headline caught my attention.', 'تیتر خبر توجه من را جلب کرد.'], ['Always check the source before you share news.', 'قبل از به اشتراکگذاری خبر حتماً منبع را چک کن.'], ['The channel broadcasts the report every evening.', 'این کانال هر عصر گزارش را پخش میکند.']],
        },
        {
          title: 'محیط زیست', tip: 'برای محیط زیست میگوییم the environment. reduce یعنی کم کردن و recycle یعنی بازیافت.',
          words: [['climate', 'آب و هوا / اقلیم'], ['waste', 'زباله'], ['recycle', 'بازیافت کردن'], ['pollution', 'آلودگی'], ['protect', 'حفاظت کردن'], ['reduce', 'کاهش دادن']],
          sentences: [['We can reduce waste by recycling paper.', 'با بازیافت کاغذ میتوانیم زباله را کم کنیم.'], ['Air pollution affects everyone in the city.', 'آلودگی هوا بر همه شهروندان اثر میگذارد.'], ['Small habits protect the climate.', 'عادتهای کوچک از اقلیم محافظت میکنند.']],
        },
        {
          title: 'نظر من', tip: 'برای بیان نظر میگوییم In my view و However برای مخالفت ملایم به کار میرود.',
          words: [['opinion', 'نظر'], ['agree', 'موافق بودن'], ['disagree', 'مخالف بودن'], ['point', 'نکته'], ['evidence', 'مدرک'], ['however', 'اما / با این حال']],
          sentences: [['In my view, this plan is too risky.', 'به نظر من این برنامه خیلی پرخطر است.'], ['I agree with your point about safety.', 'با نکتهات درباره ایمنی موافقم.'], ['However, we need more evidence.', 'اما به مدارک بیشتری نیاز داریم.']],
        },
      ],
    },
  ],
  c1: [
    {
      title: 'محل کار', subtitle: 'پیشنهاد و مذاکره',
      lessons: [
        {
          title: 'مذاکره', tip: ' negotiations با client و deadline انجام میشود. propose یعنی پیشنهاد دادن و implement یعنی اجرا کردن.',
          words: [['negotiate', 'مذاکره کردن'], ['deadline', 'مهلت نهایی'], ['colleague', 'همکار'], ['proposal', 'پیشنهاد'], ['budget', 'بودجه'], ['implement', 'اجرا کردن']],
          sentences: [['We negotiated a better deadline with the client.', 'ما با مشتری مهلت بهتری مذاکره کردیم.'], ['My colleague proposed a new budget.', 'همکارم بودجه تازهای پیشنهاد داد.'], ['The team will implement the plan next month.', 'تیم ماه آینده برنامه را اجرا میکند.']],
        },
        {
          title: 'فرهنگ و هویت', tip: ' tradition و heritage دو واژه نزدیکاند؛ heritage میراثی است که از نسلی به نسل میرسد.',
          words: [['tradition', 'سنت'], ['identity', 'هویت'], ['generation', 'نسل'], ['value', 'ارزش'], ['adapt', 'سازگار شدن'], ['heritage', 'میراث']],
          sentences: [['Each generation adapts its traditions in its own way.', 'هر نسلی سنتهایش را به شیوه خود سازگار میکند.'], ['Food is an important part of our cultural identity.', 'غذا بخش مهمی از هویت فرهنگی ماست.'], ['The festival celebrates local heritage.', 'این جشنواره میراث محلی را گرامی میدارد.']],
        },
        {
          title: 'فناوری', tip: ' privacy یعنی حریم خصوصی و security یعنی امنیت. هر دو در متنهای فناوری پرکاربرداند.',
          words: [['innovation', 'نوآوری'], ['privacy', 'حریم خصوصی'], ['algorithm', 'الگوریتم'], ['device', 'دستگاه'], ['update', 'بهروزرسانی'], ['security', 'امنیت']],
          sentences: [['The new update improves device security.', 'بهروزرسانی تازه امنیت دستگاه را بهبود میبخشد.'], ['We should protect our privacy online.', 'باید از حریم خصوصی خود در اینترنت محافظت کنیم.'], ['Innovation often moves faster than regulation.', 'نوآوری اغلب سریعتر از قوانین پیش میرود.']],
        },
      ],
    },
  ],
  c2: [
    {
      title: 'اندیشهها', subtitle: 'لایههای معنی',
      lessons: [
        {
          title: 'پارادوکس', tip: ' paradox تناقض ظاهری است. underlying یعنی زیربنایی و nuance یعنی ظرافت معنی.',
          words: [['paradox', 'تناقض'], ['inevitably', 'ناگزیر'], ['nuance', 'ظرافت معنی'], ['perspective', 'دیدگاه'], ['assumption', 'فرض'], ['underlying', 'زیربنایی']],
          sentences: [['The paradox is that more choice can make us less free.', 'تناقض این است که گزینههای بیشتر ممکن است آزادی ما را کم کند.'], ['We should question the underlying assumption.', 'باید فرض زیربنایی را زیر سؤال ببریم.'], ['Her perspective adds an important nuance to the debate.', 'دیدگاه او ظرافت مهمی به بحث اضافه میکند.']],
        },
        {
          title: 'مسائل جهانی', tip: ' sustainable یعنی پایدار. consensus یعنی توافق نسبی و resilience یعنی تابآوری.',
          words: [['inequality', 'نابرابری'], ['sustainable', 'پایدار'], ['migration', 'مهاجرت'], ['governance', 'حکمرانی'], ['resilience', 'تابآوری'], ['consensus', 'توافق']],
          sentences: [['Sustainable growth requires a fairer distribution of resources.', 'رشد پایدار نیازمند توزیع عادلانهتر منابع است.'], ['Migration reshapes the social fabric of cities.', 'مهاجرت بافت اجتماعی شهرها را دگرگون میکند.'], ['The summit reached a fragile consensus on governance.', 'نشست به توافقی شکننده درباره حکمرانی رسید.']],
        },
        {
          title: 'بیان ادبی', tip: ' metaphor استعاره است. convey یعنی رساندن معنی و evoke یعنی برانگیختن احساس.',
          words: [['metaphor', 'استعاره'], ['subtle', 'ظریف'], ['ambiguous', 'مبهم'], ['resonate', 'طنین انداختن'], ['evoke', 'برانگیختن'], ['convey', 'رساندن (معنی)']],
          sentences: [['The metaphor conveys a subtle sense of loss.', 'این استعاره حس ظریفی از ازدستدادن را میرساند.'], ['The ending is deliberately ambiguous.', 'پایان عمداً مبهم است.'], ['Her words resonate with anyone who has lived abroad.', 'سخنان او با کسی که خارج از کشور زندگی کرده است طنین میاندازد.']],
        },
      ],
    },
  ],
}
