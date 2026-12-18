import type { Scenario } from '@/types'

export const moreScenarios: Scenario[] = [
  {
    id: 'hotel', level: 'a2', title: 'ورود به هتل', maxScore: 6,
    description: 'بعد از یک سفر طولانی به هتل می‌رسی. کارت شناسایی‌ات را نشان بده، درباره صبحانه بپرس و اتاقت را تحویل بگیر.',
    vocab: [['reservation', 'رزرو'], ['check in', 'پذیرش و ورود'], ['keycard', 'کارت کلید'], ['wake-up call', 'تماس بیدارباش']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Good evening! Welcome to the Pars Hotel. Do you have a reservation?', 'عصر بخیر! به هتل پارس خوش آمدید. رزرو دارید؟'], choices: [
        { en: 'Yes, I have a reservation under the name Karimi.', fa: 'بله، به نام کریمی رزرو دارم.', next: 'n2', score: 2, feedback: 'عالی! جمله کامل و حرفه‌ای.' },
        { en: 'Yes, reservation.', fa: 'بله، رزرو.', next: 'n2', score: 1, feedback: 'قابل فهم است، اما جمله کامل بهتر است.' },
        { en: 'No, I am a hotel.', fa: 'نه، من یک هتل هستم.', next: 'n2', score: 0, feedback: 'این جمله معنی درستی نمی‌دهد. باید بگویی رزرو داری یا نه.' },
      ] },
      n2: { npc: ['May I see your passport, please?', 'می‌توانم گذرنامه‌تان را ببینم، لطفاً؟'], choices: [
        { en: 'Of course. Here you are.', fa: 'البته. بفرمایید.', next: 'n3', score: 2, feedback: 'مؤدبانه و طبیعی!' },
        { en: 'Yes, take it.', fa: 'بله، بگیرش.', next: 'n3', score: 1, feedback: 'منظور می‌رسد ولی کمی خشک است؛ Here you are بهتر است.' },
        { en: 'I am fine, thanks.', fa: 'خوبم، ممنون.', next: 'n3', score: 0, feedback: 'سؤال درباره گذرنامه بود، نه حالت شما.' },
      ] },
      n3: { npc: ['Thank you. Your room is on the third floor. Is there anything else?', 'ممنون. اتاقتان در طبقه سوم است. چیز دیگری هست؟'], choices: [
        { en: 'Yes, could I have a wake-up call at seven?', fa: 'بله، می‌شود ساعت هفت بیدارم کنید؟', next: 'end', score: 2, feedback: 'درخواست مؤدبانه و دقیق!' },
        { en: 'What time is breakfast?', fa: 'صبحانه ساعت چند است؟', next: 'end', score: 2, feedback: 'سؤال کاربردی و درست!' },
        { en: 'No, I want everything.', fa: 'نه، همه‌چیز می‌خواهم.', next: 'end', score: 0, feedback: 'این جواب به سؤال نمی‌خورد. یک درخواست روشن بگو یا بگو نه، ممنون.' },
      ] },
      end: { npc: ['Certainly. Breakfast is from seven to ten. Enjoy your stay!', 'حتماً. صبحانه از هفت تا ده است. اقامت خوبی داشته باشید!'] },
    },
  },
  {
    id: 'interview', level: 'b1', title: 'مصاحبه شغلی', maxScore: 6,
    description: 'برای یک موقعیت بازاریابی دیجیتال مصاحبه داری. با اعتمادبه‌نفس معرفی کن و درباره تجربه‌ات توضیح بده.',
    vocab: [['experience', 'تجربه'], ['strength', 'نقطه قوت'], ['teamwork', 'کار تیمی'], ['available', 'در دسترس']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Thanks for coming. Could you tell me a little about yourself?', 'ممنون که آمدید. می‌توانید کمی درباره خودتان بگویید؟'], choices: [
        { en: 'Sure. I have two years of experience in digital marketing.', fa: 'حتماً. دو سال تجربه در بازاریابی دیجیتال دارم.', next: 'n2', score: 2, feedback: 'عالی! مرتبط و دقیق.' },
        { en: 'I am Ali and I like marketing.', fa: 'من علی هستم و بازاریابی را دوست دارم.', next: 'n2', score: 1, feedback: 'خوب است، اما درباره تجربه و مهارتت هم بگو.' },
        { en: 'I do not know what to say.', fa: 'نمی‌دانم چه بگویم.', next: 'n2', score: 0, feedback: 'در مصاحبه بهتر است از تجربه یا انگیزه‌ات بگویی.' },
      ] },
      n2: { npc: ['What would you say is your greatest strength?', 'به نظر شما بزرگ‌ترین نقطه قوتتان چیست؟'], choices: [
        { en: 'I am good at solving problems and working in a team.', fa: 'در حل مسئله و کار تیمی خوب هستم.', next: 'n3', score: 2, feedback: 'پاسخ حرفه‌ای و روشن!' },
        { en: 'I work very hard.', fa: 'من خیلی سخت کار می‌کنم.', next: 'n3', score: 1, feedback: 'قابل قبول است، اما بهتر است با مثال یا مهارت مشخص بگویی.' },
        { en: 'I have no weaknesses.', fa: 'من هیچ ضعفی ندارم.', next: 'n3', score: 0, feedback: 'این جواب به سؤال نقطه قوت هم مربوط نیست و غیرواقعی به نظر می‌رسد.' },
      ] },
      n3: { npc: ['Great. When would you be able to start?', 'عالی. چه زمانی می‌توانید شروع کنید؟'], choices: [
        { en: 'I can start at the beginning of next month.', fa: 'می‌توانم اول ماه آینده شروع کنم.', next: 'end', score: 2, feedback: 'دقیق و حرفه‌ای!' },
        { en: 'Next month.', fa: 'ماه آینده.', next: 'end', score: 1, feedback: 'درست است؛ جمله کامل بهتر است.' },
        { en: 'I am available yesterday.', fa: 'دیروز در دسترسم.', next: 'end', score: 0, feedback: 'زمان گذشته برای شروع کار آینده منطقی نیست.' },
      ] },
      end: { npc: ['Perfect. We will contact you by Friday. Thank you for your time.', 'عالی. تا جمعه با شما تماس می‌گیریم. از وقتی که گذاشتید ممنون.'] },
    },
  },
  {
    id: 'phone', level: 'a2', title: 'مکالمه تلفنی', maxScore: 6,
    description: 'با مطب دکتر تماس می‌گیری تا نوبت بگیری. با منشی مؤدب و واضح صحبت کن.',
    vocab: [['appointment', 'نوبت'], ['available', 'در دسترس'], ['hold on', 'گوشی را نگه داشتن'], ['book', 'رزرو کردن']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Good morning, Dr. Rezaei’s office. How can I help you?', 'صبح بخیر، مطب دکتر رضایی. چطور می‌توانم کمکتان کنم؟'], choices: [
        { en: 'Hello. I would like to make an appointment, please.', fa: 'سلام. می‌خواهم نوبت بگیرم، لطفاً.', next: 'n2', score: 2, feedback: 'کاملاً درست و مؤدبانه!' },
        { en: 'I want a doctor.', fa: 'من دکتر می‌خواهم.', next: 'n2', score: 1, feedback: 'منظورت را می‌رساند ولی طبیعی‌تر است بگویی I would like to make an appointment.' },
        { en: 'Who are you?', fa: 'شما کی هستید؟', next: 'n2', score: 0, feedback: 'این سؤال بی‌ادبانه است و به درخواستت مربوط نیست.' },
      ] },
      n2: { npc: ['Of course. Are you available on Tuesday morning?', 'البته. سه‌شنبه صبح در دسترس هستید؟'], choices: [
        { en: 'Yes, Tuesday morning works for me.', fa: 'بله، سه‌شنبه صبح برایم مناسب است.', next: 'n3', score: 2, feedback: 'طبیعی و دقیق!' },
        { en: 'Yes.', fa: 'بله.', next: 'n3', score: 1, feedback: 'کوتاه است؛ تکرار روز و ساعت نشان می‌دهد درست فهمیده‌ای.' },
        { en: 'Tuesday is a month.', fa: 'سه‌شنبه یک ماه است.', next: 'n3', score: 0, feedback: 'جمله بی‌معنی است. باید بگویی آن زمان مناسب است یا نه.' },
      ] },
      n3: { npc: ['Great. Could I have your full name and phone number?', 'عالی. نام کامل و شماره تلفنتان را می‌فرمایید؟'], choices: [
        { en: 'Sure. My name is Mina Ahmadi, and my number is 0912 000 0000.', fa: 'حتماً. اسم من مینا احمدی است و شماره‌ام ۰۹۱۲ ۰۰۰ ۰۰۰۰ است.', next: 'end', score: 2, feedback: 'کامل و واضح!' },
        { en: 'Mina Ahmadi.', fa: 'مینا احمدی.', next: 'end', score: 1, feedback: 'اسم را گفتی ولی شماره را هم باید بگویی.' },
        { en: 'I do not have a name.', fa: 'من اسم ندارم.', next: 'end', score: 0, feedback: 'برای گرفتن نوبت باید نامت را بگویی.' },
      ] },
      end: { npc: ['You are booked for Tuesday at ten. Please arrive fifteen minutes early. Goodbye!', 'نوبت شما سه‌شنبه ساعت ده ثبت شد. لطفاً پانزده دقیقه زودتر بیایید. خداحافظ!'] },
    },
  },
  {
    id: 'shopping', level: 'a2', title: 'خرید در فروشگاه', maxScore: 6,
    description: 'می‌خواهی یک کاپشن بخری. سایز، رنگ و قیمت را بپرس و در صورت نیاز تخفیف بگیر.',
    vocab: [['try on', 'پرو کردن'], ['size', 'اندازه'], ['fit', 'اندازه بودن'], ['on sale', 'حراج']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Hi there! Can I help you find something?', 'سلام! می‌توانم در پیدا کردن چیزی کمکتان کنم؟'], choices: [
        { en: 'Yes, I am looking for a winter jacket.', fa: 'بله، دنبال یک کاپشن زمستانی هستم.', next: 'n2', score: 2, feedback: 'روان و دقیق!' },
        { en: 'Yes, jacket.', fa: 'بله، کاپشن.', next: 'n2', score: 1, feedback: 'قابل فهم است، اما جمله کامل مؤدبانه‌تر است.' },
        { en: 'No, I am just looking at you.', fa: 'نه، فقط دارم شما را نگاه می‌کنم.', next: 'n2', score: 0, feedback: 'این جمله عجیب است؛ اگر فقط نگاه می‌کنی بگو I am just looking, thanks.' },
      ] },
      n2: { npc: ['These jackets are on sale. What size do you wear?', 'این کاپشن‌ها حراج هستند. چه سایزی می‌پوشید؟'], choices: [
        { en: 'Medium, please. Can I try it on?', fa: 'مدیوم، لطفاً. می‌توانم پرو کنم؟', next: 'n3', score: 2, feedback: 'عالی! سؤال کاملاً طبیعی.' },
        { en: 'I wear medium.', fa: 'مدیوم می‌پوشم.', next: 'n3', score: 1, feedback: 'درست است؛ پرسیدن اجازه پرو کردن هم خوب است.' },
        { en: 'I do not have a size.', fa: 'من سایز ندارم.', next: 'n3', score: 0, feedback: 'همه لباس‌ها سایز دارند؛ باید سایزت را بگویی.' },
      ] },
      n3: { npc: ['Sure, the fitting room is over there. How does it fit?', 'حتماً، اتاق پرو آنجاست. چطور اندازه‌ات شد؟'], choices: [
        { en: 'It fits perfectly. How much is it?', fa: 'کاملاً اندازه‌ام است. چقدر است؟', next: 'end', score: 2, feedback: 'عالی! خرید را حرفه‌ای ادامه دادی.' },
        { en: 'It is too big. Do you have a small?', fa: 'خیلی بزرگ است. سایز کوچک دارید؟', next: 'end', score: 2, feedback: 'درخواست جایگزین عالی بود!' },
        { en: 'It is a jacket.', fa: 'این یک کاپشن است.', next: 'end', score: 0, feedback: 'سؤال درباره اندازه بود، نه اینکه چیست.' },
      ] },
      end: { npc: ['It is forty dollars, and it looks great on you!', 'چهل دلار است و خیلی به شما می‌آید!'] },
    },
  },
  {
    id: 'job-interview', level: 'b1', title: 'مصاحبه شغلی', maxScore: 6,
    description: 'در اتاق مصاحبه هستی. مدیر میخواهد درباره تجربهات و نحوه کار با دیگران بداند. جوابهای طبیعی و حرفهای بده.',
    vocab: [['experience', 'سابقه کاری'], ['deadline', 'مهلت نهایی'], ['team', 'تیم'], ['challenge', 'چالش']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Hello. Could you tell me a little about yourself?', 'سلام. میشود کمی درباره خودت بگویی؟'], choices: [
        { en: 'Of course. I am a designer with two years of experience.', fa: 'حتماً. من طراح هستم و دو سال سابقه کار دارم.', next: 'n2', score: 2, feedback: 'عالی! کوتاه، واضح و حرفهای.' },
        { en: 'I am a person.', fa: 'من یک انسان هستم.', next: 'n2', score: 0, feedback: 'منظور مصاحبهکننده شغل و سابقه تو بود.' },
        { en: 'My name is Ali.', fa: 'اسم من علی است.', next: 'n2', score: 1, feedback: 'درست است، ولی اضافه کردن شغل و سابقه جواب را کاملتر میکند.' },
      ] },
      n2: { npc: ['How do you work with other people on a difficult project?', 'روی یک پروژه سخت چطور با دیگران کار میکنی؟'], choices: [
        { en: 'I listen first, share ideas clearly, and help when someone needs support.', fa: 'اول گوش میدهم، ایدههایم را واضح مطرح میکنم و وقتی کسی نیاز به کمک دارد، کمک میکنم.', next: 'n3', score: 2, feedback: 'همکاری و حمایت از تیم را نشان دادی.' },
        { en: 'I work alone because other people are slow.', fa: 'تنها کار میکنم چون بقیه کند هستند.', next: 'n3', score: 0, feedback: 'این لحن منفی است؛ کار تیمی مهارت مهمی است.' },
        { en: 'I say yes to everything.', fa: 'با هر چیزی موافقت میکنم.', next: 'n3', score: 1, feedback: 'همکاری خوب است، اما بهتر است بگویی چطور نظراتت را مطرح میکنی.' },
      ] },
      n3: { npc: ['What do you do when a deadline is very close?', 'وقتی مهلت نهایی نزدیک است چه کار میکنی؟'], choices: [
        { en: 'I make a short plan and tell the team what matters most.', fa: 'یک برنامه کوتاه مینویسم و به تیم میگویم چه چیزی مهمتر است.', next: 'end', score: 2, feedback: 'عالی! یعنی اولویتبندی و ارتباط واضح.' },
        { en: 'I panic.', fa: 'وحشت میکنم.', next: 'end', score: 0, feedback: 'صادق بودن خوب است، ولی بهتر است راهحلی هم ارائه بدهی.' },
        { en: 'I stay quiet and hope for the best.', fa: 'ساکت میمانم و امیدوارم بهترین شود.', next: 'end', score: 1, feedback: 'قابل فهم است، ولی مصاحبهکننده دنبال اقدام مشخص است.' },
      ] },
      end: { npc: ['Thank you. We will contact you next week.', 'ممنون. هفته آینده با تو ارتباط میگیریم.'] },
    },
  },
]
