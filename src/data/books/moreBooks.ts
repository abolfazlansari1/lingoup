import type { Book } from '@/types'

/** Two additional graded readers per CEFR level. */
export const moreBooks: Book[] = [
  {
    id: 'the-red-ball', level: 'pre-a1', title: 'The Red Ball', titleFa: 'توپ قرمز', author: 'LingoUp Originals', genre: 'داستان کودکانه', cover: 'berry', emoji: '🔴', minutes: 5,
    description: 'لینو یک توپ قرمز پیدا میکند. توپ به کجا میرود؟',
    chapters: [
      { title: 'A Red Ball', titleFa: 'یک توپ قرمز', paragraphs: [
        { en: 'Lino has a ball. The ball is red. It is small.', fa: 'لینو یک توپ دارد. توپ قرمز است. کوچک است.' },
        { en: 'Lino plays with the ball in the garden.', fa: 'لینو در باغ با توپ بازی میکند.' },
        { en: 'The ball goes under the table. Lino looks for it.', fa: 'توپ زیر میز میرود. لینو دنبالش میگردد.' },
      ] },
      { title: 'The Ball Is Back', titleFa: 'توپ برگشت', paragraphs: [
        { en: 'A cat sees the ball. The cat pushes it with her nose.', fa: 'یک گربه توپ را میبیند. گربه با دمش آنرا هل میدهد.' },
        { en: 'The ball comes out. Lino is happy.', fa: 'توپ بیرون میآید. لینو خوشحال است.' },
        { en: 'Lino says, “Thank you, cat.” The cat says, “Meow.”', fa: 'لینو میگوید: «ممنون، گربه.» گربه میگوید: «میو.»' },
      ] },
    ],
    vocab: [{ en: 'ball', fa: 'توپ' }, { en: 'red', fa: 'قرمز' }, { en: 'small', fa: 'کوچک' }, { en: 'cat', fa: 'گربه' }],
    questions: [
      { q: 'What color is the ball?', options: ['Blue', 'Red', 'Green'], answer: 1, explain: 'The ball is red.' },
      { q: 'Where does the ball go?', options: ['Under the table', 'In the sky', 'On a chair'], answer: 0, explain: 'It goes under the table.' },
      { q: 'Who pushes the ball?', options: ['Lino', 'A dog', 'A cat'], answer: 2, explain: 'The cat pushes it with her nose.' },
    ],
    xp: 16,
  },
  {
    id: 'a-happy-day', level: 'pre-a1', title: 'A Happy Day', titleFa: 'یک روز خوشحال', author: 'LingoUp Originals', genre: 'داستان کودکانه', cover: 'sunset', emoji: '☀️', minutes: 5,
    description: 'یک روز ساده: صبحانه، پارک و دوستی تازه.',
    chapters: [
      { title: 'Morning', titleFa: 'صبح', paragraphs: [
        { en: 'Today is Saturday. Mia is happy.', fa: 'امروز شنبه است. میا خوشحال است.' },
        { en: 'She has milk and bread for breakfast.', fa: 'او برای صبحانه شیر و نان دارد.' },
        { en: 'The sun is yellow. The sky is blue.', fa: 'خورشید زرد است. آسمان آبی است.' },
      ] },
      { title: 'In the Park', titleFa: 'در پارک', paragraphs: [
        { en: 'Mia goes to the park with her mother.', fa: 'میا با مادرش به پارک میرود.' },
        { en: 'She sees a new friend. His name is Ben.', fa: 'او دوست تازهای میبیند. اسم او بن است.' },
        { en: 'They play together. “This is a happy day,” says Mia.', fa: 'آنها با هم بازی میکنند. میا میگوید: «امروز روز خوشحالی است.»' },
      ] },
    ],
    vocab: [{ en: 'Saturday', fa: 'شنبه' }, { en: 'breakfast', fa: 'صبحانه' }, { en: 'park', fa: 'پارک' }, { en: 'friend', fa: 'دوست' }],
    questions: [
      { q: 'What day is it?', options: ['Monday', 'Saturday', 'Friday'], answer: 1, explain: 'Today is Saturday.' },
      { q: 'What does Mia have for breakfast?', options: ['Milk and bread', 'Rice', 'Soup'], answer: 0, explain: 'She has milk and bread.' },
      { q: 'What is the new friend’s name?', options: ['Ben', 'Ali', 'Noah'], answer: 0, explain: 'His name is Ben.' },
    ],
    xp: 16,
  },

  {
    id: 'the-little-shop', level: 'a1', title: 'The Little Shop', titleFa: 'مغازه کوچک', author: 'LingoUp Originals', genre: 'داستان کوتاه', cover: 'mint', emoji: '🏪', minutes: 7,
    description: 'مغازهای در گوشه خیابان و مردی که هر روز به آن سر میزند.',
    chapters: [
      { title: 'The Shop on the Corner', titleFa: 'مغازه سر گوشه', paragraphs: [
        { en: 'There is a small shop on the corner of my street. It opens at eight every morning.', fa: 'سر خیابان ما مغازه کوچکی هست. هر صبح ساعت هشت باز میشود.' },
        { en: 'The owner is Mr. Karim. He sells bread, milk and tea.', fa: 'صاحب مغازه آقای کریم است. او نان، شیر و چای میفروشد.' },
        { en: 'I go there with my mother on Fridays.', fa: 'من جمعهها با مادرم به آنجا میروم.' },
      ] },
      { title: 'A Small Favor', titleFa: 'یک لطف کوچک', paragraphs: [
        { en: 'Yesterday I forgot my money. Mr. Karim smiled and gave me the bread.', fa: 'دیروز پولم را فراموش کردم. آقای کریم لبخند زد و نان را به من داد.' },
        { en: '“Pay me tomorrow,” he said. His voice was kind.', fa: 'گفت: «فردا به من بده.» صدایش مهربان بود.' },
        { en: 'Today I brought the money and a thank-you card.', fa: 'امروز پول و یک کارت تشکر آوردم.' },
      ] },
    ],
    vocab: [{ en: 'corner', fa: 'گوشه' }, { en: 'owner', fa: 'صاحب' }, { en: 'sell', fa: 'فروختن' }, { en: 'forgot', fa: 'فراموش کرد' }],
    questions: [
      { q: 'When does the shop open?', options: ['At six', 'At eight', 'At ten'], answer: 1, explain: 'It opens at eight.' },
      { q: 'What happened yesterday?', options: ['The shop was closed', 'The writer forgot money', 'It rained'], answer: 1, explain: 'The writer forgot the money.' },
      { q: 'What did the writer bring today?', options: ['Money and a card', 'Tea', 'A new shop'], answer: 0, explain: 'Money and a thank-you card.' },
    ],
    xp: 20,
  },
  {
    id: 'rain-in-the-city', level: 'a1', title: 'Rain in the City', titleFa: 'باران در شهر', author: 'LingoUp Originals', genre: 'داستان کوتاه', cover: 'ocean', emoji: '🌧️', minutes: 7,
    description: 'یک بعدازظهر بارانی و چیزهای کوچکی که حال آدم را خوب میکنند.',
    chapters: [
      { title: 'Grey Sky', titleFa: 'آسمان خاکستری', paragraphs: [
        { en: 'It is raining today. The sky is grey and the streets are wet.', fa: 'امروز باران میبارد. آسمان خاکستری و خیابانها خیساند.' },
        { en: 'I have my umbrella and my yellow boots.', fa: 'من چتر و چکمههای زردم را دارم.' },
        { en: 'My brother does not like rain. I like the smell of it.', fa: 'برادرم باران را دوست ندارد. من بوی آنرا دوست دارم.' },
      ] },
      { title: 'Tea and a Window', titleFa: 'چای و پنجره', paragraphs: [
        { en: 'We go home and make hot tea. The window has small drops of water.', fa: 'به خانه میرویم و چای داغ درست میکنیم. روی پنجره قطرههای کوچک آب است.' },
        { en: 'My brother draws a face on the glass. We both laugh.', fa: 'برادرم روی شیشه صورتکی میکشد. هر دو میخندیم.' },
        { en: 'Rain is not bad, I think. It makes the city quiet.', fa: 'فکر میکنم باران بد نیست. شهر را آرام میکند.' },
      ] },
    ],
    vocab: [{ en: 'umbrella', fa: 'چتر' }, { en: 'wet', fa: 'خیس' }, { en: 'drop', fa: 'قطره' }, { en: 'quiet', fa: 'آرام' }],
    questions: [
      { q: 'What color are the boots?', options: ['Black', 'Yellow', 'Blue'], answer: 1, explain: 'They are yellow boots.' },
      { q: 'Who does not like rain?', options: ['The writer', 'The brother', 'The mother'], answer: 1, explain: 'The brother does not like rain.' },
      { q: 'What do they make at home?', options: ['Hot tea', 'Cake', 'Soup'], answer: 0, explain: 'They make hot tea.' },
    ],
    xp: 20,
  },

  {
    id: 'the-boy-who-loved-maps', level: 'a2', title: 'The Boy Who Loved Maps', titleFa: 'پسری که نقشه دوست داشت', author: 'LingoUp Originals', genre: 'داستان ماجراجویی', cover: 'night', emoji: '🗺️', minutes: 9,
    description: 'پسری نقشهای قدیمی پیدا میکند و تصمیم میگیرد شهرش را دوباره بشناسد.',
    chapters: [
      { title: 'An Old Map', titleFa: 'یک نقشه قدیمی', paragraphs: [
        { en: 'Last summer, Ali found an old map in his grandfather’s box. It showed his city fifty years ago.', fa: 'تابستان پیش، علی در جعبه پدربزرگش نقشه قدیمی پیدا کرد. نقشه شهر او را پنجاه سال پیش نشان میداد.' },
        { en: 'Many streets had different names. A big garden stood where the station is now.', fa: 'بسیاری از خیابانها اسم دیگری داشتند. باغ بزرگی جای ایستگاه فعلی را گرفته بود.' },
        { en: 'Ali decided to walk the old streets one by one.', fa: 'علی تصمیم گرفت تکتک خیابانهای قدیمی را قدم بزند.' },
      ] },
      { title: 'What Stayed', titleFa: 'آنچه باقی ماند', paragraphs: [
        { en: 'He started at the old bakery. It was still there, but the sign was new.', fa: 'او از نانوایی قدیمی شروع کرد. هنوز سر جایش بود، ولی تابلویش تازه بود.' },
        { en: 'An old man outside told him stories about the garden and the cinema.', fa: 'پیرمردی بیرون، برای او از باغ و سینما تعریف کرد.' },
        { en: 'Ali took photos and wrote the stories in a notebook. The city felt bigger now.', fa: 'علی عکس گرفت و داستانها را در دفترچهای نوشت. شهر الان بزرگتر به نظر میرسید.' },
      ] },
    ],
    vocab: [{ en: 'map', fa: 'نقشه' }, { en: 'grandfather', fa: 'پدربزرگ' }, { en: 'decided', fa: 'تصمیم گرفت' }, { en: 'notebook', fa: 'دفترچه' }],
    questions: [
      { q: 'Where did Ali find the map?', options: ['At school', 'In a box', 'In a shop'], answer: 1, explain: 'He found it in his grandfather’s box.' },
      { q: 'What stood where the station is now?', options: ['A big garden', 'A cinema', 'A bakery'], answer: 0, explain: 'A big garden stood there.' },
      { q: 'What did Ali do with the stories?', options: ['He forgot them', 'He wrote them down', 'He sold them'], answer: 1, explain: 'He wrote them in a notebook.' },
    ],
    xp: 24,
  },
  {
    id: 'a-letter-from-grandma', level: 'a2', title: 'A Letter from Grandma', titleFa: 'نامهای از مادربزرگ', author: 'LingoUp Originals', genre: 'داستان خانوادگی', cover: 'violet', emoji: '💌', minutes: 8,
    description: 'یک نامه قدیمی که بعد از سالها دوباره خوانده میشود.',
    chapters: [
      { title: 'The Envelope', titleFa: 'پاکت نامه', paragraphs: [
        { en: 'Sara found a letter in an old book. It was from her grandmother, written in 1985.', fa: 'سارا نامهای در کتاب قدیمی پیدا کرد. از مادربزرگش بود و در سال ۱۹۸۵ نوشته شده بود.' },
        { en: 'The paper was yellow and the handwriting was small but clear.', fa: 'کاغذ زرد شده بود و خط ریز ولی واضحی داشت.' },
        { en: 'She read it slowly at the kitchen table.', fa: 'او آنرا آهسته سر میز آشپزخانه خواند.' },
      ] },
      { title: 'The Same Street', titleFa: 'همان خیابان', paragraphs: [
        { en: 'Grandma wrote about a small house, a pear tree and a street with no cars.', fa: 'مادربزرگ از خانه کوچکی، درخت گلابی و خیابانی بدون ماشین نوشته بود.' },
        { en: 'Sara lived on the same street, but now there were cars and a busy shop.', fa: 'سارا در همان خیابان زندگی میکرد، ولی حالا ماشینها و مغازهای شلوغ بود.' },
        { en: 'She took the letter to her grandmother and they read it together.', fa: 'او نامه را نزد مادربزرگ برد و با هم دوباره خواندند.' },
      ] },
    ],
    vocab: [{ en: 'letter', fa: 'نامه' }, { en: 'handwriting', fa: 'خط دست' }, { en: 'slowly', fa: 'آهسته' }, { en: 'together', fa: 'با هم' }],
    questions: [
      { q: 'When was the letter written?', options: ['In 1995', 'In 1985', 'In 2005'], answer: 1, explain: 'It was written in 1985.' },
      { q: 'What was in front of the house?', options: ['A pear tree', 'A bus stop', 'A school'], answer: 0, explain: 'There was a pear tree.' },
      { q: 'What did Sara do at the end?', options: ['She wrote a new letter', 'She read it with her grandmother', 'She left the house'], answer: 1, explain: 'They read it together.' },
    ],
    xp: 24,
  },

  {
    id: 'the-new-neighbour', level: 'b1', title: 'The New Neighbour', titleFa: 'همسایه تازه', author: 'LingoUp Originals', genre: 'داستان کوتاه', cover: 'sunset', emoji: '🏠', minutes: 10,
    description: 'همسایهای تازه وارد میشود و یک سوءتفاهم کوچک به دوستی تبدیل میشود.',
    chapters: [
      { title: 'A Strange Noise', titleFa: 'صدای عجیب', paragraphs: [
        { en: 'A new family moved into the flat above ours last week. Every evening we heard a strange noise.', fa: 'هفته پیش یک خانواده تازه به آپارتمان بالای ما اسبابکشی کردند. هر عصر صدای عجیبی میشنیدیم.' },
        { en: 'At first, I thought someone was drilling the wall. Then I realised it was music practice.', fa: 'اول فکر کردم کسی دیوار را سوراخ میکند. بعد متوجه شدم تمرین موسیقی بود.' },
        { en: 'The young girl upstairs was learning the violin, and she practised for an hour every day.', fa: 'دختر جوان بالا ویولن یاد میگرفت و هر روز یک ساعت تمرین میکرد.' },
      ] },
      { title: 'A Conversation', titleFa: 'یک گفتگو', paragraphs: [
        { en: 'One day I met her in the lift. I told her, “Your playing is getting better.”', fa: 'روزی او را در آسانسور دیدم. گفتم: «نوازنت بهتر میشود.»' },
        { en: 'She laughed and said she was nervous about a concert. I wished her good luck.', fa: 'او خندید و گفت نگران کنسرتی است. من برایش آرزوی موفقیت کردم.' },
        { en: 'Now I listen to the same sounds, but they no longer feel like noise. They feel like practice.', fa: 'حالا به همان صداها گوش میدهم، ولی دیگر مثل سر و صدا نیستند. مثل تمریناند.' },
      ] },
    ],
    vocab: [{ en: 'neighbour', fa: 'همسایه' }, { en: 'realised', fa: 'متوجه شد' }, { en: 'nervous', fa: 'عصبی' }, { en: 'concert', fa: 'کنسرت' }],
    questions: [
      { q: 'What was the strange noise?', options: ['Drilling', 'Music practice', 'A broken lift'], answer: 1, explain: 'It was violin practice.' },
      { q: 'How often did the girl practise?', options: ['Every morning', 'Once a week', 'An hour every day'], answer: 2, explain: 'She practised an hour every day.' },
      { q: 'How did the writer feel at the end?', options: ['Angry', 'Understanding', 'Bored'], answer: 1, explain: 'The sounds felt like practice, not noise.' },
    ],
    xp: 28,
  },
  {
    id: 'the-lost-phone', level: 'b1', title: 'The Lost Phone', titleFa: 'گوشی گمشده', author: 'LingoUp Originals', genre: 'داستان کوتاه', cover: 'night', emoji: '📱', minutes: 10,
    description: 'گوشیای گم میشود و یک فرد غریبه آنرا پس میدهد.',
    chapters: [
      { title: 'On the Train', titleFa: 'در قطار', paragraphs: [
        { en: 'Nima took the train home after work. He was tired and fell asleep for a few minutes.', fa: 'نیما بعد از کار سوار قطار شد. خسته بود و چند دقایقی خوابش برد.' },
        { en: 'When he woke up, his phone was gone. He looked under the seat and in his bag.', fa: 'وقتی بیدار شد، گوشیش نبود. زیر صندلی و کیفش را نگاه کرد.' },
        { en: 'A woman sitting nearby asked, “Are you looking for this?” She held a black phone.', fa: 'زنی نزدیک او پرسید: «دنبال این میگردی؟» گوشی سیاهی در دست داشت.' },
      ] },
      { title: 'A Small Test', titleFa: 'یک امتحان کوچک', paragraphs: [
        { en: 'Before she gave it back, she asked him to unlock it. Nima smiled; it was a sensible question.', fa: 'قبل از پس دادن، از او خواست گوشی را باز کند. نیما خندید؛ سؤال منطقی بود.' },
        { en: 'He thanked her and offered to buy her a coffee, but she refused.', fa: 'او تشکر کرد و پیشنهاد داد قهوهای بخرد، ولی زن نپذیرفت.' },
        { en: '“Just help someone else one day,” she said. Nima promised he would.', fa: 'گفت: «روزی به کس دیگری کمک کن.» نیما قول داد.' },
      ] },
    ],
    vocab: [{ en: 'fell asleep', fa: 'خوابش برد' }, { en: 'nearby', fa: 'نزدیک' }, { en: 'sensible', fa: 'منطقی' }, { en: 'refused', fa: 'نپذیرفت' }],
    questions: [
      { q: 'Where did Nima lose his phone?', options: ['At work', 'On the train', 'At a café'], answer: 1, explain: 'He lost it on the train.' },
      { q: 'Why did the woman ask him to unlock it?', options: ['To check the owner', 'To use it', 'To call someone'], answer: 0, explain: 'It was a sensible way to check the owner.' },
      { q: 'What did she ask in return?', options: ['Money', 'A coffee', 'To help someone else'], answer: 2, explain: 'She asked him to help someone else one day.' },
    ],
    xp: 28,
  },

  {
    id: 'the-library-on-the-corner', level: 'b2', title: 'The Library on the Corner', titleFa: 'کتابخانه سر گوشه', author: 'LingoUp Originals', genre: 'داستان شهری', cover: 'violet', emoji: '📚', minutes: 12,
    description: 'کتابخانهای کوچک که تبدیل به جای ملاقات محله میشود.',
    chapters: [
      { title: 'A Quiet Room', titleFa: 'اتاقی آرام', paragraphs: [
        { en: 'The library on the corner was smaller than a classroom, but it held thousands of stories.', fa: 'کتابخانه سر گوشه کوچکتر از یک کلاس بود، ولی هزاران داستان در آن جا میگرفت.' },
        { en: 'Mrs. Farhad had worked there for thirty years. She remembered which books each child borrowed.', fa: 'خانم فرهاد سی سال آنجا کار کرده بود. به یاد داشت هر بچه کدام کتاب را امانت گرفته است.' },
        { en: 'People came not only to read, but also to sit somewhere warm and talk quietly.', fa: 'مردم نه تنها برای خواندن میآمدند، بلکه برای نشستن جای گرم و حرف آهسته هم.' },
      ] },
      { title: 'The Reading Club', titleFa: 'باشگاه کتابخوانی', paragraphs: [
        { en: 'When the council planned to close it, the neighbours organised a reading club.', fa: 'وقتی شهرداری قصد بستن آنرا داشت، همسایهها باشگاه کتابخوانی تشکیل دادند.' },
        { en: 'Every Thursday they read a chapter aloud and discussed it over tea.', fa: 'هر پنجشنبه فصلی را بلند میخواندند و روی چای دربارهاش بحث میکردند.' },
        { en: 'The library stayed open. Its future was secured not by a big budget, but by habit.', fa: 'کتابخانه باز ماند. آیندهاش نه با بودجهای بزرگ، بلکه با عادت تضمین شد.' },
      ] },
    ],
    vocab: [{ en: 'borrow', fa: 'امانت گرفتن' }, { en: 'council', fa: 'شهرداری' }, { en: 'organised', fa: 'سازماندهی کرد' }, { en: 'secured', fa: 'تضمین شد' }],
    questions: [
      { q: 'How long had Mrs. Farhad worked there?', options: ['Ten years', 'Thirty years', 'Three years'], answer: 1, explain: 'She had worked there for thirty years.' },
      { q: 'Why did people visit the library?', options: ['Only to study', 'To read and meet', 'To buy books'], answer: 1, explain: 'They came to read and to sit and talk.' },
      { q: 'What saved the library?', options: ['A big budget', 'A reading club', 'A new building'], answer: 1, explain: 'The neighbours organised a reading club.' },
    ],
    xp: 32,
  },
  {
    id: 'the-last-train', level: 'b2', title: 'The Last Train', titleFa: 'آخرین قطار', author: 'LingoUp Originals', genre: 'داستان کوتاه', cover: 'night', emoji: '🚆', minutes: 12,
    description: 'یک سفر شبانه و تصمیمی که فقط یک بار میشود گرفت.',
    chapters: [
      { title: 'Platform Three', titleFa: 'سکوی سه', paragraphs: [
        { en: 'The last train was delayed, and the station was almost empty. Leila sat on a cold bench with her ticket in her hand.', fa: 'آخرین قطار تأخیر داشت و ایستگاه تقریباً خالی بود. لیلا روی نیمکت سردی نشسته بود و بلیتش در دستش بود.' },
        { en: 'She had decided to leave the city, but saying goodbye had been harder than she expected.', fa: 'تصمیم به ترک شهر گرفته بود، ولی خداحافظی سختتر از آنچه انتظار داشت بود.' },
        { en: 'An old man beside her asked whether the train would come. She smiled and said she did not know.', fa: 'پیرمردی کنارش پرسید قطار میآید یا نه. او لبخند زد و گفت نمیدانم.' },
      ] },
      { title: 'The Decision', titleFa: 'تصمیم', paragraphs: [
        { en: 'When the train finally arrived, Leila stood up. Then she looked at the city lights beyond the platform.', fa: 'وقتی قطار بالاخره رسید، لیلا بلند شد. سپس به چراغهای شهر آنسوی سکو نگاه کرد.' },
        { en: 'She realised that leaving was easy; building a new life elsewhere was the difficult part.', fa: 'متوجه شد رفتن آسان است؛ ساختن زندگی تازه در جای دیگر سخت است.' },
        { en: 'She kept the ticket as a reminder that a decision can change without becoming a failure.', fa: 'بلیت را نگه داشت تا یادش بماند تصمیم میتواند عوض شود بدون اینکه شکست باشد.' },
      ] },
    ],
    vocab: [{ en: 'delayed', fa: 'به تأخیر افتاده' }, { en: 'platform', fa: 'سکو' }, { en: 'realised', fa: 'متوجه شد' }, { en: 'reminder', fa: 'یادآور' }],
    questions: [
      { q: 'Why was the station empty?', options: ['It was early', 'It was late and the train was delayed', 'It was closed'], answer: 1, explain: 'It was the last train and it was delayed.' },
      { q: 'What was hard for Leila?', options: ['Saying goodbye', 'Buying a ticket', 'Finding the platform'], answer: 0, explain: 'Saying goodbye was harder than expected.' },
      { q: 'What did the ticket become?', options: ['A failure', 'A reminder', 'A gift'], answer: 1, explain: 'She kept it as a reminder.' },
    ],
    xp: 32,
  },

  {
    id: 'a-house-with-two-doors', level: 'c1', title: 'A House with Two Doors', titleFa: 'خانهای با دو در', author: 'LingoUp Originals', genre: 'داستان روانشناختی', cover: 'berry', emoji: '🚪', minutes: 14,
    description: 'خانهای که دو در دارد و هر در یک زندگی را وعده میدهد.',
    chapters: [
      { title: 'The Front Door', titleFa: 'در جلو', paragraphs: [
        { en: 'Every morning, Reza left through the front door and became a different person.', fa: 'هر صبح، رضا از در جلو بیرون میرفت و آدم دیگری میشد.' },
        { en: 'At work he was precise, calm and careful with his words. At home he was quiet in a different way.', fa: 'در محل کار دقیق، آرام و در کلامش محتاط بود. در خانه به شکلی دیگر ساکت بود.' },
        { en: 'He had never told anyone that the two doors felt like two separate lives.', fa: 'هرگز به کسی نگفته بود که آن دو در مثل دو زندگی جدیاند.' },
      ] },
      { title: 'The Side Door', titleFa: 'در کناری', paragraphs: [
        { en: 'One evening he tried the side door, which he had never used. It opened into the garden.', fa: 'یک عصر در کناری را امتحان کرد که هرگز از آن استفاده نکرده بود. به باغ باز میشد.' },
        { en: 'There was no path, only grass and the smell of wet earth. He stood there for a long time.', fa: 'راهی نبود، فقط علف و بوی خاک مرطوب. مدت زیادی همانجا ایستاد.' },
        { en: 'Perhaps identity is not one door but the freedom to choose which one to open each day.', fa: 'شاید هویت یک در نیست، بلکه آزادی انتخاب هر روز است که کدام را باز کنی.' },
      ] },
    ],
    vocab: [{ en: 'precise', fa: 'دقیق' }, { en: 'careful', fa: 'محتاط' }, { en: 'identity', fa: 'هویت' }, { en: 'freedom', fa: 'آزادی' }],
    questions: [
      { q: 'How was Reza at work?', options: ['Loud', 'Precise and calm', 'Careless'], answer: 1, explain: 'He was precise, calm and careful.' },
      { q: 'Where did the side door open?', options: ['To the garden', 'To the street', 'To an office'], answer: 0, explain: 'It opened into the garden.' },
      { q: 'What does the story suggest about identity?', options: ['It is fixed', 'It involves choice', 'It is a secret'], answer: 1, explain: 'It is the freedom to choose.' },
    ],
    xp: 36,
  },
  {
    id: 'the-quiet-river', level: 'c1', title: 'The Quiet River', titleFa: 'رودخانه آرام', author: 'LingoUp Originals', genre: 'داستان طبیعت', cover: 'ocean', emoji: '🌊', minutes: 14,
    description: 'روستایی که رودخانهاش تغییر میکند و آنچه درباره خانه بودن یاد میگیرند.',
    chapters: [
      { title: 'Where the Water Went', titleFa: 'آب به کجا رفت', paragraphs: [
        { en: 'For generations, the village had grown beside a quiet river. Then, one summer, the water began to disappear.', fa: 'نسلها بود که روستا کنار رودخانهای آرام رشد کرده بود. سپس یک تابستان، آب شروع به ناپدید شدن کرد.' },
        { en: 'The older people remembered a similar year, but nobody had written it down.', fa: 'مردم مسن سال مشابهی را به خاطر داشتند، ولی کسی آنرا ننوشته بود.' },
        { en: 'The children walked along the dry bed and collected smooth stones.', fa: 'بچهها در بستر خشک قدم میزدند و سنگهای صاف جمع میکردند.' },
      ] },
      { title: 'What Remained', titleFa: 'آنچه باقی ماند', paragraphs: [
        { en: 'When the rain finally returned, the river did not follow the same path.', fa: 'وقتی بالاخره باران آمد، رودخانه همان مسیر پیشین را دنبال نکرد.' },
        { en: 'The villagers had to decide whether to rebuild their homes or move the village entirely.', fa: 'روستاییان باید تصمیم میگرفتند خانهها را بازسازی کنند یا کل روستا را جابهجا کنند.' },
        { en: 'They chose to stay, but to build lightly, so the river could pass through when it wished.', fa: 'ماندن را انتخاب کردند، ولی سبک ساختند تا رودخانه هر وقت خواست بگذرد.' },
      ] },
    ],
    vocab: [{ en: 'generation', fa: 'نسل' }, { en: 'disappear', fa: 'ناپدید شدن' }, { en: 'similar', fa: 'مشابه' }, { en: 'entirely', fa: 'کاملاً' }],
    questions: [
      { q: 'What happened one summer?', options: ['The river froze', 'The water disappeared', 'The village grew'], answer: 1, explain: 'The water began to disappear.' },
      { q: 'What did the children collect?', options: ['Smooth stones', 'Dry fish', 'Old maps'], answer: 0, explain: 'They collected smooth stones.' },
      { q: 'What did the villagers decide?', options: ['To leave forever', 'To stay and build lightly', 'To dam the river'], answer: 1, explain: 'They stayed but built lightly.' },
    ],
    xp: 36,
  },

  {
    id: 'the-map-of-returning', level: 'c2', title: 'The Map of Returning', titleFa: 'نقشه بازگشت', author: 'LingoUp Originals', genre: 'داستان ادبی', cover: 'night', emoji: '🧭', minutes: 16,
    description: 'بازگشتی که به مکانی که میشناختیم انجام نمیشود.',
    chapters: [
      { title: 'A Familiar Street', titleFa: 'خیابانی آشنا', paragraphs: [
        { en: 'After twenty years away, Mina returned to the street where she had grown up. Every corner was recognisable, yet none of it felt like home.', fa: 'پس از بیست سال دوری، مینا به خیابانی که در آن بزرگ شده بود بازگشت. هر گوشهای آشنا بود، ولی هیچکدام حس خانه را نداشت.' },
        { en: 'The house still stood, but the tree in front had been cut down and the windows were different.', fa: 'خانه هنوز سرپا بود، ولی درخت جلوی آن بریده شده و پنجرهها عوض شده بود.' },
        { en: 'She realised that returning is never a simple reversal of leaving; the person who arrives is not the person who departed.', fa: 'متوجه شد بازگشت هرگز معکوس سادهای برای رفتن نیست؛ کسی که میرسد همان کسی نیست که رفته است.' },
      ] },
      { title: 'Drawing a New Map', titleFa: 'کشیدن نقشهای تازه', paragraphs: [
        { en: 'She walked without a plan, following the smell of bread and the sound of a familiar language.', fa: 'بدون نقشه قدم زد، بوی نان و صدای زبانی آشنا را دنبال کرد.' },
        { en: 'In a small café, she listened to strangers argue about football and the price of rent.', fa: 'در کافهای کوچکی، به غریبههایی گوش داد که درباره فوتبال و اجاره بحث میکردند.' },
        { en: 'Home, she understood at last, was not a place to recover but a relation to rebuild.', fa: 'بالاخره فهمید خانه جایی برای بازیافتن نیست، بلکه رابطهای است که باید دوباره ساخت.' },
      ] },
    ],
    vocab: [{ en: 'recognisable', fa: 'قابل تشخیص' }, { en: 'reversal', fa: 'معکوس' }, { en: 'departed', fa: 'رفته است' }, { en: 'relation', fa: 'رابطه' }],
    questions: [
      { q: 'How long had Mina been away?', options: ['Two years', 'Twenty years', 'Ten years'], answer: 1, explain: 'She had been away for twenty years.' },
      { q: 'What had changed in front of the house?', options: ['The street', 'The tree was cut down', 'The door'], answer: 1, explain: 'The tree had been cut down.' },
      { q: 'What did she understand about home?', options: ['It is a relation to rebuild', 'It never changes', 'It is only a building'], answer: 0, explain: 'It was a relation to rebuild.' },
    ],
    xp: 40,
  },
  {
    id: 'the-weight-of-small-things', level: 'c2', title: 'The Weight of Small Things', titleFa: 'وزن چیزهای کوچک', author: 'LingoUp Originals', genre: 'داستان ادبی', cover: 'berry', emoji: '⚖️', minutes: 16,
    description: 'چگونه کوچکترین عادتها زندگی را شکل میدهند.',
    chapters: [
      { title: 'A Cup of Tea', titleFa: 'یک فنجان چای', paragraphs: [
        { en: 'Davood had always believed that important changes required important decisions. His life proved otherwise.', fa: 'داوود همیشه باور داشت تغییرات مهم نیازمند تصمیمهای مهماند. زندگیاش خلاف آنرا ثابت کرد.' },
        { en: 'Each morning he made tea for his neighbour, who lived alone and rarely left the flat.', fa: 'هر صبح برای همسایهای چای درست میکرد که تنها زندگی میکرد و به ندرت بیرون میرفت.' },
        { en: 'It took two minutes. It cost almost nothing. It lasted thirty years.', fa: 'دو دقیقه طول میکشید. تقریباً هیچ هزینهای نداشت. سی سال دوام آورد.' },
      ] },
      { title: 'The Measure', titleFa: 'معیار', paragraphs: [
        { en: 'When the neighbour died, Davood found a drawer full of the sugar packets he had brought over the years.', fa: 'وقتی همسایه درگذشت، داوود کشویی پر از بستههای شکری را پیدا کرد که سالها برایش آورده بود.' },
        { en: 'He had never thought of them as gifts. To the neighbour, they had been a calendar of kindness.', fa: 'هرگز آنها را هدیه نگرفته بود. برای همسایه، تقویمی از مهربانی بودند.' },
        { en: 'We measure our lives in dramatic moments, but we build them in the quiet ones.', fa: 'زندگی را با لحظههای دراماتیک میسنجیم، ولی آنرا در لحظههای آرام میسازیم.' },
      ] },
    ],
    vocab: [{ en: 'rarely', fa: 'به ندرت' }, { en: 'proved', fa: 'ثابت کرد' }, { en: 'calendar', fa: 'تقویم' }, { en: 'kindness', fa: 'مهربانی' }],
    questions: [
      { q: 'What did Davood do every morning?', options: ['Bought a house', 'Made tea for his neighbour', 'Wrote a letter'], answer: 1, explain: 'He made tea for his neighbour.' },
      { q: 'What was in the drawer?', options: ['Old letters', 'Sugar packets', 'Photographs'], answer: 1, explain: 'It was full of sugar packets.' },
      { q: 'What is the main idea?', options: ['Big decisions matter most', 'Small repeated acts build a life', 'Tea is expensive'], answer: 1, explain: 'We build our lives in quiet, repeated moments.' },
    ],
    xp: 40,
  },
]
