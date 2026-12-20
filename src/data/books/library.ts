import type { Book } from '@/types'
import { moreBooks } from './moreBooks'

/** Original graded readers for every CEFR level. Each book has chapters with Persian translations. */
export const books: Book[] = [
  {
    id: 'lino-star', level: 'pre-a1', title: 'Lino and the Little Star', titleFa: 'لینو و ستاره کوچولو', author: 'LingoUp Originals', genre: 'داستان کودکانه', cover: 'violet', emoji: '⭐', minutes: 6,
    description: 'لینو یک ستاره کوچک را پیدا می‌کند که راه خانه‌اش را گم کرده است. با هم به آسمان برمی‌گردند.',
    chapters: [
      {
        title: 'A Star in the Garden', titleFa: 'ستاره‌ای در باغ',
        paragraphs: [
          { en: 'One night, Lino sees a small light in the garden. It is a little star. The star is sad.', fa: 'یک شب، لینو نور کوچکی در باغ می‌بیند. این یک ستاره کوچولو است. ستاره غمگین است.' },
          { en: '“Hello,” says Lino. “Why are you sad?” The star says, “I cannot go home.”', fa: 'لینو می‌گوید: «سلام. چرا ناراحتی؟» ستاره می‌گوید: «نمی‌توانم به خانه بروم.»' },
          { en: 'Lino smiles. “Do not worry. I can help you.” The star shines a little brighter.', fa: 'لینو لبخند می‌زند: «نگران نباش. من می‌توانم کمکت کنم.» ستاره کمی روشن‌تر می‌درخشد.' },
        ],
      },
      {
        title: 'Up the Hill', titleFa: 'بالای تپه',
        paragraphs: [
          { en: 'Lino and the star walk to the top of the hill. The sky is big and dark.', fa: 'لینو و ستاره به بالای تپه می‌روند. آسمان بزرگ و تاریک است.' },
          { en: '“Look!” says Lino. “Your friends are there.” The star sees many small lights.', fa: 'لینو می‌گوید: «نگاه کن! دوستانت آنجا هستند.» ستاره نورهای کوچک زیادی می‌بیند.' },
          { en: 'But the star cannot fly. “Take my hand,” says Lino. “We can jump together.”', fa: 'اما ستاره نمی‌تواند پرواز کند. لینو می‌گوید: «دستم را بگیر. می‌توانیم با هم بپریم.»' },
        ],
      },
      {
        title: 'Home in the Sky', titleFa: 'خانه در آسمان',
        paragraphs: [
          { en: 'One, two, three — jump! Lino and the star go up, up, up.', fa: 'یک، دو، سه — بپر! لینو و ستاره بالا، بالا، بالا می‌روند.' },
          { en: 'The star is home now. It shines and says, “Thank you, Lino. You are a good friend.”', fa: 'ستاره حالا در خانه است. می‌درخشد و می‌گوید: «ممنون، لینو. تو دوست خوبی هستی.»' },
          { en: 'Lino goes back to his garden. Every night, he looks up and smiles. One star always shines for him.', fa: 'لینو به باغش برمی‌گردد. هر شب بالا را نگاه می‌کند و لبخند می‌زند. یک ستاره همیشه برای او می‌درخشد.' },
        ],
      },
    ],
    vocab: [{ en: 'star', fa: 'ستاره' }, { en: 'garden', fa: 'باغ' }, { en: 'sad', fa: 'غمگین' }, { en: 'friend', fa: 'دوست' }, { en: 'shine', fa: 'درخشیدن' }],
    questions: [
      { q: 'Where does Lino find the star?', options: ['In the garden', 'At school', 'In the shop'], answer: 0, explain: 'Lino sees a small light in the garden.' },
      { q: 'Why is the star sad?', options: ['It is hungry', 'It cannot go home', 'It is cold'], answer: 1, explain: 'The star says, “I cannot go home.”' },
      { q: 'Who helps the star?', options: ['A teacher', 'A cat', 'Lino'], answer: 2, explain: 'Lino helps the star jump back to the sky.' },
    ],
    xp: 20,
  },
  {
    id: 'lost-cat-vanak', level: 'a1', title: 'The Lost Cat of Vanak', titleFa: 'گربه گم‌شده ونک', author: 'LingoUp Originals', genre: 'داستان کوتاه', cover: 'sunset', emoji: '🐈', minutes: 8,
    description: 'پشمک، گربه مینا، از خانه فرار کرده است. مینا در محله ونک دنبال او می‌گردد و کمک می‌گیرد.',
    chapters: [
      {
        title: 'Where Is Pashmak?', titleFa: 'پشمک کجاست؟',
        paragraphs: [
          { en: 'Mina wakes up early on Friday. She looks for her white cat, Pashmak, but he is not in the kitchen.', fa: 'مینا جمعه زود بیدار می‌شود. دنبال گربه سفیدش، پشمک، می‌گردد اما او در آشپزخانه نیست.' },
          { en: 'She checks under the bed and behind the door. Pashmak is not there. The window is open.', fa: 'زیر تخت و پشت در را بررسی می‌کند. پشمک آنجا نیست. پنجره باز است.' },
          { en: 'Mina is worried. “Pashmak is lost,” she says. She puts on her shoes and goes outside.', fa: 'مینا نگران است. می‌گوید: «پشمک گم شده.» کفش‌هایش را می‌پوشد و بیرون می‌رود.' },
        ],
      },
      {
        title: 'A Walk Around the Neighborhood', titleFa: 'قدم زدن در محله',
        paragraphs: [
          { en: 'First, Mina asks the baker on the corner. “I saw a white cat this morning,” he says. “He was near the flower shop.”', fa: 'اول از نانوا سر نبش می‌پرسد. نانوا می‌گوید: «امروز صبح یک گربه سفید دیدم. نزدیک گل‌فروشی بود.»' },
          { en: 'Mina runs to the flower shop. The shopkeeper says, “Yes, he was here. He drank some water and went to the park.”', fa: 'مینا به گل‌فروشی می‌دود. فروشنده می‌گوید: «بله، اینجا بود. کمی آب خورد و به پارک رفت.»' },
          { en: 'In the park, Mina calls, “Pashmak! Pashmak!” She hears a small sound under a bench.', fa: 'در پارک، مینا صدا می‌زند: «پشمک! پشمک!» صدای کوچکی از زیر نیمکت می‌شنود.' },
        ],
      },
      {
        title: 'Home Again', titleFa: 'دوباره خانه',
        paragraphs: [
          { en: 'Pashmak is under the bench. He is dirty and scared, but he is safe. Mina picks him up and hugs him.', fa: 'پشمک زیر نیمکت است. کثیف و ترسیده است، اما سالم است. مینا بغلش می‌کند و در آغوش می‌گیردش.' },
          { en: '“You are a naughty cat,” she says with a smile. “Let’s go home.”', fa: 'با لبخند می‌گوید: «تو یک گربه شیطانی. بیا برویم خانه.»' },
          { en: 'At home, Pashmak eats his breakfast and sleeps on the sofa. Mina closes the window and sits next to him.', fa: 'در خانه، پشمک صبحانه‌اش را می‌خورد و روی مبل می‌خوابد. مینا پنجره را می‌بندد و کنارش می‌نشیند.' },
        ],
      },
    ],
    vocab: [{ en: 'lost', fa: 'گم‌شده' }, { en: 'worried', fa: 'نگران' }, { en: 'neighborhood', fa: 'محله' }, { en: 'bench', fa: 'نیمکت' }, { en: 'naughty', fa: 'شیطان' }],
    questions: [
      { q: 'What color is Pashmak?', options: ['Black', 'White', 'Orange'], answer: 1, explain: 'The text says “her white cat, Pashmak”.' },
      { q: 'Who saw Pashmak near the flower shop?', options: ['The baker', 'The shopkeeper', 'Mina’s teacher'], answer: 0, explain: 'The baker says he saw a white cat near the flower shop.' },
      { q: 'Where does Mina find Pashmak?', options: ['Under a bench in the park', 'In the kitchen', 'At the flower shop'], answer: 0, explain: 'She hears a small sound under a bench in the park.' },
    ],
    xp: 25,
  },
  {
    id: 'weekend-shiraz', level: 'a2', title: 'A Weekend in Shiraz', titleFa: 'یک آخر هفته در شیراز', author: 'LingoUp Originals', genre: 'سفرنامه کوتاه', cover: 'mint', emoji: '🍊', minutes: 10,
    description: 'دو دوست برای آخر هفته به شیراز می‌روند. باغی پنهان و یک مهمان‌خانه قدیمی، سفرشان را به یادماندنی می‌کند.',
    chapters: [
      {
        title: 'The Night Train', titleFa: 'قطار شب',
        paragraphs: [
          { en: 'Reza and his cousin Nima took the night train from Tehran to Shiraz. They wanted to see the city in spring, when the orange trees are full of flowers.', fa: 'رضا و پسرعمویش نیما قطار شب را از تهران به شیراز گرفتند. می‌خواستند شهر را در بهار ببینند، وقتی درختان پرتقال پر از شکوفه‌اند.' },
          { en: 'They arrived early in the morning and walked to a small guesthouse near the old bazaar. The owner, Mr. Ahmadi, welcomed them with tea and fresh bread.', fa: 'صبح زود رسیدند و به مهمان‌خانه کوچکی نزدیک بازار قدیم رفتند. صاحب آن، آقای احمدی، با چای و نان تازه از آن‌ها استقبال کرد.' },
          { en: '“You must visit the hidden garden behind the blue mosque,” he said. “Most tourists never find it.”', fa: 'گفت: «باید باغ پنهان پشت مسجد آبی را ببینید. بیشتر گردشگرها هرگز پیدایش نمی‌کنند.»' },
        ],
      },
      {
        title: 'The Hidden Garden', titleFa: 'باغ پنهان',
        paragraphs: [
          { en: 'After breakfast, they followed a narrow street until they reached a wooden door. A young girl was watering roses inside.', fa: 'بعد از صبحانه، خیابان باریکی را دنبال کردند تا به دری چوبی رسیدند. دختر جوانی داخل داشت گل‌های رز را آب می‌داد.' },
          { en: '“Can we look at the garden?” Reza asked politely. The girl smiled and said, “Of course. My grandfather built it sixty years ago.”', fa: 'رضا مؤدبانه پرسید: «می‌توانیم باغ را ببینیم؟» دختر لبخند زد و گفت: «البته. پدربزرگم شصت سال پیش آن را ساخته است.»' },
          { en: 'The garden was small but beautiful. There was a pool in the middle, and the sound of water made the place feel peaceful.', fa: 'باغ کوچک اما زیبا بود. وسط آن حوضی بود و صدای آب به آن مکان حس آرامش می‌داد.' },
          { en: 'The girl brought them sour orange juice. They sat under a vine and talked about school, travel and their dreams for almost an hour.', fa: 'دختر برایشان آب پرتقال ترش آورد. زیر تاکی نشستند و تقریباً یک ساعت درباره مدرسه، سفر و آرزوهایشان حرف زدند.' },
        ],
      },
      {
        title: 'A Promise to Return', titleFa: 'قول بازگشت',
        paragraphs: [
          { en: 'On the last evening, they visited the tomb of Hafez. The courtyard was full of families and young people reading poetry aloud.', fa: 'آخرین عصر، به آرامگاه حافظ رفتند. حیاط پر از خانواده‌ها و جوانانی بود که با صدای بلند شعر می‌خواندند.' },
          { en: '“I did not understand every word,” Nima admitted, “but I felt it.” Reza nodded. “That is the magic of poetry.”', fa: 'نیما اعتراف کرد: «هر کلمه را نفهمیدم، اما حسش کردم.» رضا سر تکان داد: «جادوی شعر همین است.»' },
          { en: 'Before leaving, they promised Mr. Ahmadi and the girl in the garden that they would come back next spring. On the train home, Reza wrote the address in his notebook.', fa: 'قبل از رفتن، به آقای احمدی و دختر باغ قول دادند بهار بعد برگردند. در قطار بازگشت، رضا آدرس را در دفترش نوشت.' },
        ],
      },
    ],
    vocab: [{ en: 'guesthouse', fa: 'مهمان‌خانه' }, { en: 'bazaar', fa: 'بازار' }, { en: 'narrow', fa: 'باریک' }, { en: 'politely', fa: 'مؤدبانه' }, { en: 'courtyard', fa: 'حیاط' }],
    questions: [
      { q: 'How did Reza and Nima travel to Shiraz?', options: ['By plane', 'By night train', 'By bus'], answer: 1, explain: 'They took the night train from Tehran to Shiraz.' },
      { q: 'Who built the hidden garden?', options: ['Mr. Ahmadi', 'The girl’s grandfather', 'Reza’s cousin'], answer: 1, explain: 'The girl says her grandfather built it sixty years ago.' },
      { q: 'What did they do on their last evening?', options: ['Visited the tomb of Hafez', 'Went shopping in the bazaar', 'Took a night train home'], answer: 0, explain: 'On the last evening they visited the tomb of Hafez.' },
    ],
    xp: 30,
  },
  {
    id: 'midnight-message', level: 'b1', title: 'The Midnight Message', titleFa: 'پیام نیمه‌شب', author: 'LingoUp Originals', genre: 'معمایی نوجوان', cover: 'night', emoji: '🌌', minutes: 12,
    description: 'یک پیام ناشناس در نیمه‌شب، سه دوست را به جست‌وجوی یک جعبه زمان در مدرسه قدیمی می‌کشاند.',
    chapters: [
      {
        title: 'A Message at 00:07', titleFa: 'پیامی در ساعت ۰۰:۰۷',
        paragraphs: [
          { en: 'At seven minutes past midnight, Parisa’s phone lit up. The message was from an unknown number: “The box you buried five years ago is still under the old oak. Come before they cut it down.”', fa: 'ساعت هفت دقیقه بامداد، گوشی پریسا روشن شد. پیام از شماره‌ای ناشناس بود: «جعبه‌ای که پنج سال پیش دفن کردید هنوز زیر بلوط قدیمی است. قبل از اینکه قطعش کنند بیایید.»' },
          { en: 'She read it three times. Five years ago, she and her two best friends had buried a time capsule on their last day of middle school. Nobody else knew about it.', fa: 'سه بار خواندش. پنج سال پیش، او و دو بهترین دوستانش در آخرین روز مدرسه راهنمایی یک جعبه زمان دفن کرده بودند. هیچ‌کس دیگر خبر نداشت.' },
          { en: 'Parisa sent a screenshot to the group chat. Within a minute, Amir replied: “Is this a joke?” and Sara wrote: “We have to go.”', fa: 'پریسا اسکرین‌شات را به گروه فرستاد. در کمتر از یک دقیقه امیر جواب داد: «شوخی است؟» و سارا نوشت: «باید برویم.»' },
        ],
      },
      {
        title: 'Under the Old Oak', titleFa: 'زیر بلوط قدیمی',
        paragraphs: [
          { en: 'The next afternoon, the three of them stood in front of the school gate. The building was empty and waiting for renovation. The oak tree was still there, though its branches looked tired.', fa: 'عصر روز بعد، هر سه جلوی در مدرسه ایستادند. ساختمان خالی بود و منتظر بازسازی. درخت بلوط هنوز آنجا بود، هرچند شاخه‌هایش خسته به نظر می‌رسیدند.' },
          { en: 'They dug where Sara remembered. After ten minutes, Amir’s hand hit something hard: a metal box, rusty but unopened.', fa: 'آنجا که سارا به یاد داشت کندند. بعد از ده دقیقه، دست امیر به چیزی سخت خورد: یک جعبه فلزی، زنگ‌زده اما بازنشده.' },
          { en: 'Inside were three letters, a broken key, and a photograph of the class with a date written on the back. But there was something else: a fourth envelope, addressed to Parisa, in handwriting she did not recognize.', fa: 'داخلش سه نامه، یک کلید شکسته و عکسی از کلاس با تاریخی روی پشتش بود. اما چیز دیگری هم بود: پاکت چهارمی خطاب به پریسا، با دست‌خطی که نمی‌شناخت.' },
        ],
      },
      {
        title: 'The Fourth Envelope', titleFa: 'پاکت چهارم',
        paragraphs: [
          { en: 'The letter was from Mr. Kaviani, their old science teacher. He wrote that he had seen them bury the box and had added something of his own: a seed from the oak and a challenge.', fa: 'نامه از آقای کاویانی، معلم علوم قدیمی‌شان بود. نوشته بود که دفن کردن جعبه را دیده و چیزی از خودش اضافه کرده: دانه‌ای از بلوط و یک چالش.' },
          { en: '“Plant this seed somewhere that matters to you,” he wrote. “Then write a letter to yourself to open in five years. Trust me, future you will be grateful.”', fa: 'نوشته بود: «این دانه را جایی بکارید که برایتان مهم است. بعد نامه‌ای به خودتان بنویسید تا پنج سال بعد باز کنید. باور کنید، خودِ آینده‌تان سپاسگزار خواهد بود.»' },
          { en: 'They planted the seed behind the school library. Then they sat on the steps and wrote their letters in silence, each lost in thought.', fa: 'دانه را پشت کتابخانه مدرسه کاشتند. بعد روی پله‌ها نشستند و در سکوت نامه‌هایشان را نوشتند، هرکدام غرق فکر.' },
          { en: 'Parisa never found out who sent the midnight message. Years later, she suspected it was Mr. Kaviani himself. But some mysteries, she decided, are better left as gifts.', fa: 'پریسا هرگز نفهمید پیام نیمه‌شب را چه کسی فرستاد. سال‌ها بعد حدس زد خود آقای کاویانی بوده. اما تصمیم گرفت بعضی رازها بهتر است هدیه بمانند.' },
        ],
      },
    ],
    vocab: [{ en: 'time capsule', fa: 'جعبه زمان' }, { en: 'bury', fa: 'دفن کردن' }, { en: 'rusty', fa: 'زنگ‌زده' }, { en: 'envelope', fa: 'پاکت نامه' }, { en: 'grateful', fa: 'سپاسگزار' }],
    questions: [
      { q: 'What did the midnight message say?', options: ['That the school was closing', 'That the time capsule was still under the old oak', 'That Mr. Kaviani had retired'], answer: 1, explain: 'The message said the box buried five years ago was still under the old oak.' },
      { q: 'What was inside the metal box?', options: ['Three letters, a broken key, a photo and a fourth envelope', 'Only a photograph', 'A new phone'], answer: 0, explain: 'Inside were three letters, a broken key, a photograph and a fourth envelope.' },
      { q: 'Who wrote the fourth letter?', options: ['Sara', 'Mr. Kaviani', 'Amir'], answer: 1, explain: 'The letter was from Mr. Kaviani, their old science teacher.' },
    ],
    xp: 35,
  },
  {
    id: 'memory-shop', level: 'b2', title: 'The Memory Shop', titleFa: 'فروشگاه خاطره', author: 'LingoUp Originals', genre: 'داستان فلسفی', cover: 'berry', emoji: '🕯️', minutes: 14,
    description: 'در کوچه‌ای بارانی، فروشگاهی هست که خاطره‌ها را می‌فروشد. نیلوفر باید تصمیم بگیرد کدام خاطره را نگه دارد.',
    chapters: [
      {
        title: 'The Shop on Rainy Street', titleFa: 'فروشگاه خیابان بارانی',
        paragraphs: [
          { en: 'Niloufar had walked past the shop a hundred times, but she had never noticed it until the evening it rained so hard that the street turned into a river of mirrors. Between a bakery and a closed tailor’s, a warm window glowed with jars of pale blue light.', fa: 'نیلوفر صد بار از کنار فروشگاه گذشته بود، اما تا شبی که آن‌قدر شدید باران گرفت که خیابان به رودخانه‌ای از آینه بدل شد، هرگز متوجهش نشده بود. میان یک نانوایی و خیاطی تعطیل، پنجره‌ای گرم با شیشه‌های پر از نور آبی کم‌رنگ می‌درخشید.' },
          { en: 'A sign above the door read: “Memories bought, repaired and kept. No memory is ever lost here.”', fa: 'تابلوی بالای در نوشته بود: «خاطره‌ها خریداری، تعمیر و نگهداری می‌شوند. هیچ خاطره‌ای اینجا گم نمی‌شود.»' },
          { en: 'She stepped inside. The air smelled of old paper and orange peel. Behind the counter stood an elderly man with kind eyes and ink-stained fingers.', fa: 'داخل شد. هوا بوی کاغذ کهنه و پوست پرتقال می‌داد. پشت پیشخوان مرد سالخورده‌ای با چشمان مهربان و انگشتان جوهری ایستاده بود.' },
        ],
      },
      {
        title: 'The Price of Forgetting', titleFa: 'بهای فراموشی',
        paragraphs: [
          { en: '“Most people come to sell,” the shopkeeper said. “A painful memory is heavy. I pay well for those.”', fa: 'فروشنده گفت: «بیشتر مردم برای فروختن می‌آیند. خاطره دردناک سنگین است. من برای آن‌ها خوب پول می‌دهم.»' },
          { en: 'Niloufar thought of the afternoon she had failed her entrance exam, and of the argument that had ended her closest friendship. “How much for both?” she asked quietly.', fa: 'نیلوفر به بعدازظهر شکست در کنکور فکر کرد و به مشاجره‌ای که نزدیک‌ترین دوستی‌اش را تمام کرده بود. آرام پرسید: «هر دو چقدر؟»' },
          { en: 'The old man did not answer immediately. He took a jar from the shelf and held it to the lamp. Inside, a tiny scene moved like a snow globe: a girl laughing on a bicycle.', fa: 'مرد سالخورده فوراً جواب نداد. شیشه‌ای از قفسه برداشت و مقابل چراغ گرفت. داخلش صحنه کوچکی مثل گوی برفی حرکت می‌کرد: دختری که روی دوچرخه می‌خندید.' },
          { en: '“If I take the painful ones,” he said, “I must also take the days attached to them. The exam afternoon holds your mother’s hand on your shoulder. The argument holds the year you two were inseparable.”', fa: 'گفت: «اگر خاطره‌های دردناک را بردارم، باید روزهای وصل به آن‌ها را هم بردارم. بعدازظهر کنکور، دست مادرت را روی شانه‌ات دارد. مشاجره، سالی را دارد که شما دو نفر جدانشدنی بودید.»' },
        ],
      },
      {
        title: 'What She Kept', titleFa: 'آنچه نگه داشت',
        paragraphs: [
          { en: 'Niloufar looked at the jar for a long time. She realized that she had been trying to delete the pain without noticing that it shared a room with everything she loved.', fa: 'نیلوفر مدت زیادی به شیشه نگاه کرد. فهمید که می‌خواسته درد را پاک کند بدون اینکه بفهمد درد با همه چیزهایی که دوست داشت هم‌اتاق است.' },
          { en: '“Can you repair one instead?” she asked. “Not erase it. Just make it lighter.” The shopkeeper smiled, as if he had been waiting all evening for that question.', fa: 'پرسید: «می‌توانید یکی را تعمیر کنید؟ پاکش نکنید. فقط سبک‌ترش کنید.» فروشنده لبخند زد، انگار تمام عصر منتظر همین سؤال بود.' },
          { en: 'He opened the jar, whispered something into it, and sealed it again. “It will still be yours,” he said. “But it will no longer weigh more than the rest.”', fa: 'شیشه را باز کرد، چیزی در آن زمزمه کرد و دوباره بست. گفت: «هنوز مال تو خواهد بود. اما دیگر از بقیه سنگین‌تر نخواهد بود.»' },
          { en: 'She walked home in the rain, feeling the memory settle inside her like a stone at the bottom of a river — present, but no longer blocking the water.', fa: 'در باران به خانه رفت و حس کرد خاطره مثل سنگی در ته رودخانه درونش آرام گرفت — حاضر، اما دیگر جلوی جریان آب را نمی‌گیرد.' },
        ],
      },
    ],
    vocab: [{ en: 'elderly', fa: 'سالخورده' }, { en: 'inseparable', fa: 'جدانشدنی' }, { en: 'erase', fa: 'پاک کردن' }, { en: 'weigh', fa: 'وزن داشتن' }, { en: 'settle', fa: 'آرام گرفتن' }],
    questions: [
      { q: 'What does the shopkeeper mainly buy?', options: ['Old books', 'Painful memories', 'Jars and lamps'], answer: 1, explain: 'He says most people come to sell painful memories and he pays well for them.' },
      { q: 'Why does the shopkeeper hesitate to take both painful memories?', options: ['They are worth little money', 'They are attached to cherished days he would also have to take', 'He has no space on the shelf'], answer: 1, explain: 'He explains that taking the painful memories means also taking the days attached to them.' },
      { q: 'What does Niloufar finally ask for?', options: ['To sell both memories', 'To repair one memory and make it lighter', 'To buy a new memory'], answer: 1, explain: 'She asks him to repair one rather than erase it, to make it lighter.' },
    ],
    xp: 40,
  },
  {
    id: 'letters-isfahan', level: 'c1', title: 'Letters from Isfahan', titleFa: 'نامه‌هایی از اصفهان', author: 'LingoUp Originals', genre: 'رمان کوتاه تاریخی', cover: 'sunset', emoji: '✉️', minutes: 16,
    description: 'معماری جوان در حال مرمت خانه‌ای قدیمی در اصفهان، بسته‌ای از نامه‌های هفتادساله پیدا می‌کند که تاریخ خانواده‌اش را دگرگون می‌کند.',
    chapters: [
      {
        title: 'The House on Chahar Bagh', titleFa: 'خانه چهارباغ',
        paragraphs: [
          { en: 'When Shirin was commissioned to restore a crumbling courtyard house on Chahar Bagh, she expected plaster, blue tiles and the quiet satisfaction of returning a forgotten room to its original proportions. She did not expect to find a bundle of letters sealed behind a false panel in the summer room.', fa: 'وقتی مرمت خانه‌ای حیاط‌دار و فرسوده در چهارباغ به شیرین سپرده شد، انتظار گچ، کاشی‌های آبی و رضایت خاموش بازگرداندن اتاقی فراموش‌شده به تناسب‌های اولیه‌اش را داشت. انتظار نداشت پشت یک پوشش جعلی در اتاق تابستانی، بسته‌ای نامه پیدا کند.' },
          { en: 'The ink had faded to the color of weak tea, yet the hand was disciplined and sure. The first envelope was dated 1326 and addressed to a woman named Mahin, care of this very house.', fa: 'جوهر به رنگ چای کم‌رنگ درآمده بود، اما دست‌خط منظم و مطمئن بود. اولین پاکت تاریخ ۱۳۲۶ داشت و خطاب به زنی به نام مهین، به نشانی همین خانه بود.' },
          { en: 'Shirin knew the name. Mahin was her great-aunt, a painter who had left Iran in the 1950s and whose paintings hung in the family hallway like windows onto a life nobody spoke about.', fa: 'شیرین این اسم را می‌شناخت. مهین عمه بزرگ‌اش بود، نقاشی که در دهه ۱۹۵۰ ایران را ترک کرده بود و نقاشی‌هایش مثل پنجره‌هایی رو به زندگی‌ای که کسی درباره‌اش حرف نمی‌زد، در راهروی خانه آویزان بود.' },
        ],
      },
      {
        title: 'A Voice Across Decades', titleFa: 'صدایی از پس دهه‌ها',
        paragraphs: [
          { en: 'The letters were written by a young architect named Bahram, who had worked on the house during the years when the city was changing faster than its maps could record. He wrote about domes, about the geometry of wind-catchers, and gradually, about Mahin herself.', fa: 'نامه‌ها را معمار جوانی به نام بهرام نوشته بود که در سال‌هایی روی خانه کار کرده بود که شهر سریع‌تر از آنکه نقشه‌هایش ثبت کنند تغییر می‌کرد. از گنبدها نوشته بود، از هندسه بادگیرها، و کم‌کم از خود مهین.' },
          { en: '“You asked why I measure every wall twice,” one letter began. “It is because I am afraid of making a mistake I cannot undo. Lately I suspect I have made one already: I have fallen in love with the person who keeps asking me to measure again.”', fa: 'یکی از نامه‌ها این‌گونه شروع می‌شد: «پرسیدی چرا هر دیوار را دو بار اندازه می‌گیرم. چون می‌ترسم اشتباهی کنم که جبران‌پذیر نباشد. این اواخر گمان می‌کنم یک اشتباه را مرتکب شده‌ام: عاشق کسی شده‌ام که مدام از من می‌خواهد دوباره اندازه بگیرم.»' },
          { en: 'Shirin read late into the night, translating the measured cadence of his prose into the story of a romance that had been carefully omitted from family legend. The last letter was dated 1332. After that, silence.', fa: 'شیرین تا دیروقت خواند و آهنگ سنجیده نثر او را به داستان عاشقانه‌ای ترجمه کرد که با دقت از افسانه خانوادگی حذف شده بود. آخرین نامه تاریخ ۱۳۳۲ داشت. بعد از آن، سکوت.' },
        ],
      },
      {
        title: 'The Blue Note', titleFa: 'نت آبی',
        paragraphs: [
          { en: 'The final envelope contained no letter, only a sketch: the courtyard as it might have looked with a pool reflecting the sky, and in the corner a woman’s profile drawn in three confident lines. Beneath it, Bahram had written a single sentence: “Some structures survive because someone refuses to let them fall.”', fa: 'آخرین پاکت نامه‌ای نداشت، فقط طرحی داشت: حیاط آن‌گونه که می‌توانست باشد با حوضی که آسمان را بازمی‌تاباند، و در گوشه، نیم‌رخ زنی با سه خط مطمئن. زیرش بهرام یک جمله نوشته بود: «بعضی بناها زنده می‌مانند چون کسی حاضر نمی‌شود فرو بریزند.»' },
          { en: 'Shirin restored the pool exactly as the sketch suggested. While cleaning the tiles, the workers found a small blue note hidden in the plaster, wrapped in oilcloth: a note from a wind instrument, and a date matching the last letter.', fa: 'شیرین حوض را دقیقاً همان‌طور که طرح نشان می‌داد مرمت کرد. هنگام تمیز کردن کاشی‌ها، کارگران نتی آبی کوچک در گچ پیدا کردند، پیچیده در پارچه روغنی: نت یک ساز بادی، با تاریخی برابر با آخرین نامه.' },
          { en: 'She framed the letters and hung them beside Mahin’s paintings. Visitors often ask whether the story is true. Shirin answers that architecture is simply the art of holding time in place long enough for someone to listen.', fa: 'نامه‌ها را قاب کرد و کنار نقاشی‌های مهین آویخت. بازدیدکنندگان اغلب می‌پرسند آیا داستان واقعی است. شیرین پاسخ می‌دهد که معماری صرفاً هنر نگه داشتن زمان در جایی است، به‌اندازه‌ای طولانی که کسی بتواند گوش کند.' },
        ],
      },
    ],
    vocab: [{ en: 'commission', fa: 'سفارش کار (به معمار/هنرمند)' }, { en: 'crumbling', fa: 'فرسوده و در حال ریزش' }, { en: 'cadence', fa: 'آهنگ و وزن' }, { en: 'omit', fa: 'حذف کردن' }, { en: 'restore', fa: 'مرمت کردن' }],
    questions: [
      { q: 'Where does Shirin find the letters?', options: ['In the garden pool', 'Behind a false panel in the summer room', 'Inside a painting'], answer: 1, explain: 'She finds a bundle of letters sealed behind a false panel in the summer room.' },
      { q: 'Who was Mahin?', options: ['Shirin’s great-aunt and a painter', 'A local tile maker', 'Bahram’s sister'], answer: 0, explain: 'Mahin was Shirin’s great-aunt, a painter who left Iran in the 1950s.' },
      { q: 'What was hidden in the plaster near the pool?', options: ['Another letter from Mahin', 'A small blue note wrapped in oilcloth', 'A family photograph'], answer: 1, explain: 'Workers found a small blue note hidden in the plaster, wrapped in oilcloth.' },
    ],
    xp: 45,
  },
  {
    id: 'last-translator', level: 'c2', title: 'The Last Translator', titleFa: 'آخرین مترجم', author: 'LingoUp Originals', genre: 'علمی‌تخیلی فلسفی', cover: 'ocean', emoji: '🛰️', minutes: 18,
    description: 'در جهانی که زبان‌ها یکی‌یکی خاموش می‌شوند، مترجمی کهن‌سال مسئول ثبت آخرین گویشور یک زبان باستانی است — و باید تصمیم بگیرد آن را چگونه زنده نگه دارد.',
    chapters: [
      {
        title: 'The Archive of Voices', titleFa: 'آرشیو صداها',
        paragraphs: [
          { en: 'By the year 2140, the Archive of Voices had catalogued more than six thousand languages, four thousand of which no longer had a single fluent speaker. The building itself was modest — a low basalt ring outside the city — but inside, every room hummed with the preserved breath of the human species.', fa: 'تا سال ۲۱۴۰، آرشیو صداها بیش از شش هزار زبان را فهرست کرده بود که چهار هزارتای آن‌ها دیگر حتی یک گویشور روان نداشتند. خود ساختمان معمولی بود — حلقه‌ای کوتاه از بازالت بیرون شهر — اما درون آن، هر اتاق از نفس محفوظ گونه بشری زمزمه داشت.' },
          { en: 'Arman had spent thirty-one years as a field linguist before accepting the curatorship. He had recorded lullabies in mountain villages, legal arguments in disappearing dialects, and the last conversation of a ninety-year-old woman who had dreamt in a grammar nobody else remembered.', fa: 'آرمان پیش از پذیرفتن سرپرستی، سی‌ویک سال به‌عنوان زبان‌شناس میدانی کار کرده بود. لالایی‌هایی در روستاهای کوهستانی ضبط کرده بود، استدلال‌های حقوقی به گویش‌های در حال ناپدید شدن، و آخرین گفت‌وگوی زنی نودساله را که به دستوری خواب می‌دید که هیچ‌کس دیگر به یاد نداشت.' },
          { en: 'His final assignment was different. He was not asked to record a language, but to decide what to do with the last one that still had a living speaker: a boy of eleven named Tarek, whose island was scheduled to be evacuated within the year.', fa: 'آخرین مأموریت او متفاوت بود. از او خواسته نشد زبانی را ضبط کند، بلکه تصمیم بگیرد با آخرین زبانی که هنوز یک گویشور زنده داشت چه کند: پسری یازده‌ساله به نام طارق که قرار بود جزیره‌اش تا پایان سال تخلیه شود.' },
        ],
      },
      {
        title: 'The Grammar of Tides', titleFa: 'دستور زبان جزر و مد',
        paragraphs: [
          { en: 'Tarek spoke Nura, a language in which verbs did not mark past or future but proximity to the sea. One could not say “I will go” without specifying whether the tide would be rising, falling, or turning. To Arman, who had spent a career translating between tenses, this was less a curiosity than a rebuke.', fa: 'طارق به زبان «نورا» حرف می‌زد؛ زبانی که در آن فعل‌ها گذشته یا آینده را نشان نمی‌دادند، بلکه نزدیکی به دریا را. نمی‌شد گفت «خواهم رفت» بدون اینکه مشخص کنی جزر در حال بالا آمدن است، پایین رفتن، یا چرخیدن. برای آرمان که عمری میان زمان‌ها ترجمه کرده بود، این کمتر کنجکاوی بود و بیشتر سرزنشی.' },
          { en: '“If I record you,” Arman asked the boy through an interpreter, “your grandchildren may hear your voice, but they will not know when to say it. What is a language without its tides?”', fa: 'آرمان از طریق مترجم از پسر پرسید: «اگر صدایت را ضبط کنم، نوه‌هایت ممکن است صدایت را بشنوند، اما نمی‌دانند کِی آن را بگویند. زبانی بدون جزر و مدش چیست؟»' },
          { en: 'Tarek considered the question with the seriousness that children reserve for adults who have asked something genuinely difficult. “The tide is not in the words,” he said at last. “It is in the person who is listening. If they are listening, they will know.”', fa: 'طارق به این پرسش با جدیتی فکر کرد که کودکان برای بزرگ‌ترهایی نگه می‌دارند که واقعاً سؤال دشواری پرسیده‌اند. آخر گفت: «جزر و مد در کلمه‌ها نیست. در کسی است که گوش می‌دهد. اگر گوش بدهند، می‌فهمند.»' },
        ],
      },
      {
        title: 'What Survives Translation', titleFa: 'آنچه در ترجمه می‌ماند',
        paragraphs: [
          { en: 'The evacuation went ahead as planned. Arman archived every phoneme, every gesture, every correction Tarek offered, and annotated the recordings with the island’s tide tables for the coming century. It was, by the standards of his profession, an impeccable piece of work.', fa: 'تخلیه طبق برنامه انجام شد. آرمان هر واج، هر اشاره و هر اصلاحی را که طارق پیشنهاد کرد بایگانی کرد و ضبط‌ها را با جدول‌های جزر و مد جزیره برای قرن آینده حاشیه‌نویسی کرد. به معیارهای حرفه‌اش، کاری بی‌نقص بود.' },
          { en: 'Yet he could not shake the suspicion that he had preserved a specimen while missing the organism. A language, Tarek had implied, is not a container of information but a relationship between speakers and a world that is always moving.', fa: 'با این حال نمی‌توانست این گمان را از خود دور کند که نمونه‌ای را نگه داشته و موجود زنده را از دست داده است. طارق تلویحاً گفته بود زبان ظرف اطلاعات نیست، رابطه‌ای است میان گویشوران و جهانی که همیشه در حرکت است.' },
          { en: 'On his last night at the archive, Arman opened a channel to the mainland school where Tarek now studied. He did not ask the boy to recite vocabulary. He asked him to describe the weather.', fa: 'آخرین شبش در آرشیو، آرمان کانالی به مدرسه سرزمین اصلی باز کرد که طارق حالا در آن درس می‌خواند. از پسر نخواست واژه‌ها را پس بدهد. از او خواست هوا را توصیف کند.' },
          { en: 'The boy spoke for four minutes without pausing, and Arman understood perhaps a third of it. But he heard the tide turning in the boy’s voice, and he wrote in the margin of the archive log: “A language survives wherever someone still needs it to say something true.”', fa: 'پسر چهار دقیقه بی‌وقفه حرف زد و آرمان شاید یک‌سومش را فهمید. اما چرخش جزر را در صدای پسر شنید و در حاشیه دفتر آرشیو نوشت: «زبان هر جا زنده می‌ماند که کسی هنوز برای گفتن چیزی راست به آن نیاز داشته باشد.»' },
        ],
      },
    ],
    vocab: [{ en: 'curatorship', fa: 'سرپرستی و نگهداری مجموعه' }, { en: 'evacuate', fa: 'تخلیه کردن' }, { en: 'rebuke', fa: 'سرزنش' }, { en: 'impeccable', fa: 'بی‌نقص' }, { en: 'specimen', fa: 'نمونه آزمایشگاهی' }],
    questions: [
      { q: 'What makes the Nura language unusual?', options: ['It has no verbs', 'Its verbs mark proximity to the sea rather than tense', 'It is written only in symbols'], answer: 1, explain: 'Nura verbs mark proximity to the sea (rising, falling, turning tide) instead of past or future.' },
      { q: 'What does Tarek mean by “the tide is in the person who is listening”?', options: ['Listeners must check tide tables', 'Meaning lives in the relationship between speaker, listener and world', 'Only children can learn Nura'], answer: 1, explain: 'He implies language is a relationship, not just a container of words; a listening person will understand.' },
      { q: 'What does Arman write in the archive log?', options: ['That the archive is complete', 'That a language survives wherever someone still needs it to say something true', 'That Tarek should return to the island'], answer: 1, explain: 'His final note says a language survives wherever someone still needs it to say something true.' },
    ],
    xp: 50,
  },
  {
    id: 'last-bus-home', level: 'b1', title: 'The Last Bus Home', titleFa: 'آخرین اتوبوس به خانه', author: 'LingoUp Originals', genre: 'داستان شهری', cover: 'mint', emoji: '🚌', minutes: 10,
    description: 'یک شب بارانی، یک اتوبوس دیرهنگام و یک راننده که به مسافرش یادآوری میکند خانه فقط یک آدرس نیست.',
    chapters: [
      {
        title: 'Waiting in the Rain', titleFa: 'انتظار در باران',
        paragraphs: [
          { en: 'The bus stop was empty when Sara arrived. Rain ran down the glass shelter, and the last bus was already twelve minutes late.', fa: 'وقتی سارا رسید، ایستگاه اتوبوس خالی بود. باران روی شیشه سرپناه جاری بود و آخرین اتوبوس دوازده دقیقه تأخیر داشت.' },
          { en: 'She checked her phone again. No messages. Her apartment was far away, and she did not want to call anyone so late at night.', fa: 'دوباره گوشیش را چک کرد. پیامی نبود. آپارتمانش دور بود و نمیخواست این موقع شب به کسی زنگ بزند.' },
          { en: 'An old man stepped under the shelter. He held a small plastic bag and smiled as if the rain were an old friend.', fa: 'مرد پیرتری وارد سرپناه شد. یک کیسه پلاستیکی کوچک دستش بود و لبخند میزد، انگار باران دوست قدیمیش است.' },
        ],
      },
      {
        title: 'A Conversation on the Bus', titleFa: 'گفتگو در اتوبوس',
        paragraphs: [
          { en: 'When the bus finally came, Sara sat near the window. The driver waited while she counted her coins.', fa: 'وقتی بالاخره اتوبوس رسید، سارا کنار پنجره نشست. راننده صبر کرد تا سکههایش را بشمارد.' },
          { en: '«Long day?» he asked. She nodded. «I work at the hospital,» she said, «and tonight was difficult.»', fa: 'پرسید: «روز طولانی بود؟» سر تکان داد. گفت: «در بیمارستان کار میکنم و امشب سخت بود.»' },
          { en: 'The driver did not ask more questions. He only said, «Then let the bus carry you home. You do not have to carry everything yourself.»', fa: 'راننده سؤال دیگری نپرسید. فقط گفت: «پس بذار اتوبوس تو رو به خانه برسونه. لازم نیست همهچیز رو خودت حمل کنی.»' },
        ],
      },
      {
        title: 'Home Is a Light', titleFa: 'خانه یک چراغ است',
        paragraphs: [
          { en: 'The city passed slowly outside: closed shops, wet streets, a bakery opening for the morning bread.', fa: 'شهر بیرون بهآرامی میگذشت: مغازههای بسته، خیابانهای خیس و نانوایی که برای نان صبح باز میشد.' },
          { en: 'Sara looked at the small lights in the windows. She realised that home was not only her apartment. It was also the driver who waited, and the old man who shared the shelter.', fa: 'سارا به چراغهای کوچک پنجرهها نگاه کرد. فهمید خانه فقط آپارتمان او نیست. رانندهای هم هست که صبر میکند و پیرمردی که سرپناه را با او تقسیم کرد.' },
          { en: 'When she finally stepped off the bus, the rain had stopped. She turned back, waved to the driver, and walked home with lighter steps.', fa: 'وقتی بالاخره از اتوبوس پیاده شد، باران بند آمده بود. برگشت، به راننده دست تکان داد و با گامهای سبکتری به خانه رفت.' },
        ],
      },
    ],
    vocab: [{ en: 'shelter', fa: 'سرپناه' }, { en: 'late', fa: 'دیر، تأخیر داشتن' }, { en: 'coins', fa: 'سکهها' }, { en: 'carry', fa: 'حمل کردن' }, { en: 'realise', fa: 'متوجه شدن' }],
    questions: [
      { q: 'Why was Sara worried at the bus stop?', options: ['The bus was late and she did not want to call anyone', 'She had lost her phone', 'The shelter was closed'], answer: 0, explain: 'The last bus was twelve minutes late and she did not want to call anyone so late.' },
      { q: 'What did the driver say to her?', options: ['To take a taxi', 'To let the bus carry her home', 'To work at the bakery'], answer: 1, explain: 'He said: Let the bus carry you home.' },
      { q: 'What does Sara learn at the end?', options: ['Home is only an address', 'Home also includes small acts of kindness', 'Rain never stops in the city'], answer: 1, explain: 'She realises home is also the driver who waited and the man who shared the shelter.' },
    ],
    xp: 32,
  },
  ...moreBooks,
]
