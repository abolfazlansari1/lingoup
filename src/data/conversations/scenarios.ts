import type { Scenario } from '@/types'
import { moreScenarios } from './moreScenarios'

const baseScenarios: Scenario[] = [
  {
    id: 'meet', level: 'a1', title: 'آشنا شدن', maxScore: 6,
    description: 'در یک مهمانی با دختری به نام ماریا آشنا می‌شوی. خودت را معرفی کن و درباره‌ی خودت حرف بزن.',
    vocab: [['name', 'اسم'], ['from', 'اهل'], ['nice to meet you', 'از آشنایی خوشحالم'], ['study', 'درس خواندن']],
    start: 'n1',
    nodes: {
      n1: { npc: ["Hi! I'm Maria. What's your name?", 'سلام! من ماریا هستم. اسم تو چیست؟'], choices: [
        { en: 'My name is Sara.', fa: 'اسم من سارا است.', next: 'n2', score: 2, feedback: 'عالی! جواب کامل و طبیعی بود.' },
        { en: 'Maria.', fa: 'ماریا.', next: 'n2', score: 0, feedback: 'ماریا اسم خودش بود. باید اسم خودت را می‌گفتی: My name is ...' },
        { en: 'Fine, thanks.', fa: 'خوبم، ممنون.', next: 'n2', score: 0, feedback: 'این جواب «حالت چطور است؟» است، نه «اسمت چیست؟».' },
      ] },
      n2: { npc: ['Nice to meet you, Sara. Where are you from?', 'از آشنایی با تو خوشحالم، سارا. اهل کجایی؟'], choices: [
        { en: 'I am from Iran.', fa: 'من اهل ایران هستم.', next: 'n3', score: 2, feedback: 'درست و کامل!' },
        { en: 'I am Iran.', fa: 'من ایران هستم.', next: 'n3', score: 0, feedback: 'این جمله یعنی «من خودِ ایران هستم». برای اهل جایی بودن از from استفاده کن.' },
        { en: 'Yes, I am.', fa: 'بله، هستم.', next: 'n3', score: 0, feedback: 'سؤال بله/خیر نبود؛ باید مکان را می‌گفتی.' },
      ] },
      n3: { npc: ['Iran is beautiful! Do you like English?', 'ایران زیباست! انگلیسی را دوست داری؟'], choices: [
        { en: 'Yes, I do. I study every day.', fa: 'بله. هر روز می‌خوانم.', next: 'end', score: 2, feedback: 'عالی! جواب کوتاه و توضیح اضافه.' },
        { en: 'Yes, I like.', fa: 'بله، دوست دارم.', next: 'end', score: 1, feedback: 'قابل فهم است؛ ولی طبیعی‌تر می‌گوییم: Yes, I do. یا Yes, I like it.' },
        { en: 'No, thank you.', fa: 'نه، ممنون.', next: 'end', score: 0, feedback: 'No, thank you برای رد کردن پیشنهاد است، نه جواب این سؤال.' },
      ] },
      end: { npc: ["Great! Let's practice together. See you!", 'عالی! با هم تمرین می‌کنیم. بعداً می‌بینمت!'] },
    },
  },
  {
    id: 'restaurant', level: 'a1', title: 'سفارش غذا', maxScore: 6,
    description: 'در رستوران هستی و گارسون از تو سفارش می‌گیرد. مؤدبانه سفارش بده.',
    vocab: [['order', 'سفارش دادن'], ['would like', 'می‌خواهم (مؤدبانه)'], ['drink', 'نوشیدنی'], ['bill', 'صورت‌حساب']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Good evening. Are you ready to order?', 'عصر بخیر. آماده سفارش هستید؟'], choices: [
        { en: 'Yes, I would like a pizza, please.', fa: 'بله، یک پیتزا می‌خواهم، لطفاً.', next: 'n2', score: 2, feedback: 'عالی و مؤدبانه!' },
        { en: 'Give me pizza.', fa: 'پیتزا بده.', next: 'n2', score: 1, feedback: 'منظورت می‌رسد، ولی بی‌ادبانه است. بگو: I would like ..., please.' },
        { en: 'I am ready tea.', fa: 'من آماده چای هستم.', next: 'n2', score: 0, feedback: 'جمله ناقص است. باید می‌گفتی: Yes, I would like tea.' },
      ] },
      n2: { npc: ['Would you like something to drink?', 'نوشیدنی هم می‌خواهید؟'], choices: [
        { en: 'Water, please.', fa: 'آب، لطفاً.', next: 'n3', score: 2, feedback: 'کوتاه و درست!' },
        { en: 'A glass of orange juice, please.', fa: 'یک لیوان آب‌پرتقال، لطفاً.', next: 'n3', score: 2, feedback: 'عالی!' },
        { en: 'Yes, I am.', fa: 'بله، هستم.', next: 'n3', score: 0, feedback: 'با Yes, I am به این سؤال جواب نمی‌دهیم؛ باید نوشیدنی را نام ببری.' },
      ] },
      n3: { npc: ['Anything else?', 'چیز دیگری؟'], choices: [
        { en: "No, that's all. Thank you.", fa: 'نه، همین است. ممنون.', next: 'end', score: 2, feedback: 'کاملاً طبیعی!' },
        { en: 'That is all.', fa: 'همین است.', next: 'end', score: 1, feedback: 'درست است؛ اضافه کردن thank you مؤدبانه‌تر است.' },
        { en: 'Yes, no.', fa: 'بله، نه.', next: 'end', score: 0, feedback: 'جواب متناقض است. یا Yes یا No بگو.' },
      ] },
      end: { npc: ['Perfect. Your food will be ready in ten minutes.', 'عالی. غذای شما ده دقیقه دیگر آماده است.'] },
    },
  },
  {
    id: 'airport', level: 'a2', title: 'تحویل بار در فرودگاه', maxScore: 6,
    description: 'در باجه‌ی پرواز هستی و کارمند فرودگاه با تو حرف می‌زند.',
    vocab: [['passport', 'گذرنامه'], ['luggage', 'بار سفر'], ['window seat', 'صندلی کنار پنجره'], ['boarding pass', 'کارت پرواز']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Good morning. May I see your passport, please?', 'صبح بخیر. می‌توانم گذرنامه‌تان را ببینم؟'], choices: [
        { en: 'Here you are.', fa: 'بفرمایید.', next: 'n2', score: 2, feedback: 'دقیقاً جمله‌ای که هنگام دادن چیزی می‌گوییم.' },
        { en: 'I have a passport.', fa: 'من گذرنامه دارم.', next: 'n2', score: 1, feedback: 'درست است ولی طبیعی نیست؛ بهتر است بگویی: Here you are.' },
        { en: 'Yes, please.', fa: 'بله، لطفاً.', next: 'n2', score: 0, feedback: 'Yes, please برای پذیرفتن پیشنهاد است، نه جواب به درخواست.' },
      ] },
      n2: { npc: ['Do you have any luggage?', 'بار همراه دارید؟'], choices: [
        { en: 'Yes, one suitcase.', fa: 'بله، یک چمدان.', next: 'n3', score: 2, feedback: 'کوتاه و دقیق!' },
        { en: 'Yes, I have one bag.', fa: 'بله، یک کیف دارم.', next: 'n3', score: 2, feedback: 'عالی!' },
        { en: 'I have luggage yes.', fa: 'من بار دارم بله.', next: 'n3', score: 0, feedback: 'ترتیب کلمه‌ها غلط است. بگو: Yes, I have one bag.' },
      ] },
      n3: { npc: ['Would you like a window or an aisle seat?', 'صندلی کنار پنجره یا کنار راهرو؟'], choices: [
        { en: 'A window seat, please.', fa: 'کنار پنجره، لطفاً.', next: 'end', score: 2, feedback: 'عالی!' },
        { en: 'Window.', fa: 'پنجره.', next: 'end', score: 1, feedback: 'می‌فهمند، ولی جمله کامل مؤدبانه‌تر است.' },
        { en: 'I like the sky.', fa: 'آسمان را دوست دارم.', next: 'end', score: 0, feedback: 'به سؤال جواب ندادی؛ باید یکی از دو صندلی را انتخاب کنی.' },
      ] },
      end: { npc: ['Here is your boarding pass. Gate twelve. Have a nice flight!', 'این کارت پرواز شما. گیت دوازده. پرواز خوبی داشته باشید!'] },
    },
  },
  {
    id: 'directions', level: 'a2', title: 'پرسیدن آدرس', maxScore: 6,
    description: 'در خیابان هستی و می‌خواهی بانک را پیدا کنی. از یک رهگذر آدرس بپرس.',
    vocab: [['straight', 'مستقیم'], ['turn left', 'به چپ بپیچ'], ['next to', 'کنار'], ['on foot', 'پیاده']],
    start: 'n1',
    nodes: {
      n1: { npc: ['Hello! Can I help you?', 'سلام! کمکی از من برمی‌آید؟'], choices: [
        { en: 'Excuse me, where is the bank?', fa: 'ببخشید، بانک کجاست؟', next: 'n2', score: 2, feedback: 'عالی و مؤدبانه!' },
        { en: 'Where bank?', fa: 'بانک کجا؟', next: 'n2', score: 1, feedback: 'فهمیده می‌شود ولی ناقص است: Where is the bank?' },
        { en: 'I help you.', fa: 'من به تو کمک می‌کنم.', next: 'n2', score: 0, feedback: 'نقش‌ها برعکس شد؛ تو باید کمک بخواهی.' },
      ] },
      n2: { npc: ['Go straight, then turn left at the traffic light. It is next to the bookstore.', 'مستقیم برو، بعد سر چراغ راهنما به چپ بپیچ. کنار کتاب‌فروشی است.'], choices: [
        { en: 'Thank you very much!', fa: 'خیلی ممنون!', next: 'n3', score: 2, feedback: 'درست!' },
        { en: 'Is it far from here?', fa: 'از اینجا دور است؟', next: 'n3', score: 2, feedback: 'سؤال خوبی بود!' },
        { en: 'Turn left, I am.', fa: 'به چپ بپیچ، من هستم.', next: 'n3', score: 0, feedback: 'جمله بی‌معنی شد. می‌توانستی تشکر کنی یا سؤال بپرسی.' },
      ] },
      n3: { npc: ['No, it is only five minutes on foot.', 'نه، فقط پنج دقیقه پیاده است.'], choices: [
        { en: 'Great, thanks for your help.', fa: 'عالی، ممنون از کمکتان.', next: 'end', score: 2, feedback: 'پایان مؤدبانه!' },
        { en: 'Okay.', fa: 'باشه.', next: 'end', score: 1, feedback: 'درست است، فقط کمی خشک.' },
        { en: 'On foot yes.', fa: 'پیاده بله.', next: 'end', score: 0, feedback: 'جمله ناقص و نامفهوم است.' },
      ] },
      end: { npc: ["You're welcome. Have a nice day!", 'خواهش می‌کنم. روز خوبی داشته باشید!'] },
    },
  },
]

export const scenarios: Scenario[] = [...baseScenarios, ...moreScenarios]
