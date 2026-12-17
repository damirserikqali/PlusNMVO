// Тексты лендингов +N: 4 клиентских сегмента × 3 языка. ЦП собраны по шаблону курса:
// [продукт] — это [что], который помогает [сегмент] в ситуации [контекст] решать [боль] при помощи [решение] и даёт [выгода].
window.LP = {
ru: {
  common: {
    "nav.all": "Все сегменты", "nav.site": "О проекте",
    "vp.eyebrow": "Ценностное предложение", "ba.title": "Было и стало", "ba.before": "Сейчас", "ba.after": "С +N",
    "steps.title": "Как это работает", "price.title": "Сколько стоит", "live.title": "Пилот прямо сейчас", "live.more": "Вся статистика →",
    "live.plans": "планов опубликовано", "live.filled": "мест закрыто через +N", "live.fill": "заполняемость мест", "live.venues": "заведений-партнёров",
    "faq.title": "Частые вопросы", "other.title": "Другие сегменты", "proof": "Опрос ЦА 1–3 октября 2026: 14 респондентов, оценка идеи 4,4 из 5"
  },
  organizers: {
    "meta.title": "+N для организаторов — добери людей на игру",
    "eyebrow": "Организаторам квизов, футбола, CS2 и настолок",
    "title": "Добери 1–3 человека на игру без рассылок по пяти чатам",
    "lead": "Кто-то слился за час до квиза или футбола? Опубликуй план за 30 секунд — его увидят люди рядом, которые свободны сегодня.",
    "cta": "Создать план", "href": "/",
    "vp": "<span class='k'>+N</span> — это <span class='k'>веб-приложение</span>, которое помогает <span class='k'>организаторам квизов, футбола, CS2 и настолок в Алматы</span> в ситуации, когда <span class='k'>за день или за час до игры не хватает 1–3 человек</span>, решать <span class='k'>проблему сорванной брони и рассылок по пяти чатам</span> при помощи <span class='k'>ленты планов рядом, кнопки «Иду» и рейтинга надёжности</span> и даёт <span class='k'>опубликованный за 30 секунд план, который бесплатно видят свободные люди рядом</span>.",
    "before": ["Пишешь в 5 WhatsApp- и Telegram-чатов и ждёшь ответа часами", "Кто-то сливается в последний момент, бронь приходится отменять", "Не знаешь, придёт ли незнакомый человек"],
    "after": ["Один план вместо пяти рассылок — его видят все, кто свободен рядом", "Сразу видно, сколько мест осталось и кто уже идёт", "Рейтинг надёжности: у каждого видно, сколько раз он пришёл"],
    "steps": [["Опиши план", "Квиз, футбол или CS2, место, время и сколько людей не хватает."], ["Люди нажимают «Иду»", "Ты видишь, кто присоединился, и их контакты."], ["Отметь, кто пришёл", "Так растёт рейтинг надёжности, и следующие игры собираются быстрее."]],
    "shot": "app-create.jpg",
    "price": [["Всегда", "0 ₸", "Публиковать планы и добирать людей — бесплатно."], ["По желанию", "500 ₸", "Поднять план в топ ленты, если игра уже скоро."]],
    "faq": [["Кто увидит мой контакт?", "Только те, кто нажал «Иду» на твой план. Остальные видят план без контакта."], ["Нужна регистрация?", "Нет. Достаточно имени, приложение работает прямо в браузере телефона."], ["А если человек не придёт?", "Отметь «Не пришёл» — его рейтинг надёжности упадёт, и другие организаторы это увидят."]],
    "final": "Не хватает людей? Найди свой +N"
  },
  players: {
    "meta.title": "+N для свободных людей — присоединяйся к компании рядом",
    "eyebrow": "Студентам, новым в городе и всем, у кого свободный вечер",
    "title": "Свободный вечер? Присоединись к компании рядом сегодня",
    "lead": "Квиз, футбол, CS2, караоке и настолки, где тебя уже ждут. Включи «Я свободен сейчас» — и увидишь планы на ближайшие 4 часа.",
    "cta": "Смотреть планы рядом", "href": "/",
    "vp": "<span class='k'>+N</span> — это <span class='k'>веб-приложение</span>, которое помогает <span class='k'>молодым людям 18–30 лет в Алматы</span> в ситуации, когда <span class='k'>вечер свободен, а друзья заняты или ты недавно переехал</span>, решать <span class='k'>проблему «некуда и не с кем пойти»</span> при помощи <span class='k'>ленты планов рядом с фильтром «Я свободен сейчас»</span> и даёт <span class='k'>место в готовой компании на ближайшие 4 часа в один клик — бесплатно</span>.",
    "before": ["Друзья заняты, а вечер свободен", "Переехал в Алматы — мало знакомых для игр", "Неловко проситься в чужую компанию"],
    "after": ["Видишь, кому прямо сейчас не хватает людей", "Тебя ждут: в каждом плане написано, сколько мест свободно", "Присоединяешься в один клик, без регистрации"],
    "steps": [["Включи «Я свободен сейчас»", "Покажем планы на ближайшие 4 часа в твоём районе."], ["Нажми «Иду»", "Получишь контакт организатора, а в заведении-партнёре — код гостя."], ["Приходи и играй", "Чем чаще приходишь, тем выше рейтинг и тем охотнее тебя берут."]],
    "shot": "app-feed.jpg",
    "price": [["Всегда", "0 ₸", "Смотреть планы и присоединяться — бесплатно. Платишь только за свою игру в заведении, как обычно."]],
    "faq": [["Это безопасно?", "Встречи проходят в публичных местах: квиз-барах, на полях, в клубах. Рейтинг надёжности показывает, кто приходит на встречи."], ["Нужно хорошо играть?", "Нет. В описании плана организатор пишет уровень, например «играем средне, главное — весело»."], ["Сколько стоит?", "Пользоваться +N бесплатно. Саму игру или вход оплачиваешь на месте, как обычно."]],
    "final": "Свободен сегодня? Тебя уже ждут"
  },
  venues: {
    "meta.title": "+N для заведений — заполняем пустые места на играх",
    "eyebrow": "Квиз-барам, мини-полям, караоке, компьютерным клубам и антикафе",
    "title": "Пустые места на играх — это выручка. Мы её возвращаем",
    "lead": "Команды приходят неполными и отменяют бронь в последний момент. +N приводит людей рядом, которые свободны сегодня, и подтверждает каждого гостя кодом на входе.",
    "cta": "Начать бесплатный пилот", "href": "/venues.html#form",
    "vp": "<span class='k'>+N</span> — это <span class='k'>сервис</span>, который помогает <span class='k'>квиз-барам, мини-полям, караоке и компьютерным клубам Алматы</span> в ситуации, когда <span class='k'>команды приходят неполными или отменяют бронь в последний момент</span>, решать <span class='k'>проблему пустых мест и потерянной выручки</span> при помощи <span class='k'>ленты +N, где люди рядом видят ваши свободные места, и личных кодов гостя для подтверждения визита</span> и даёт <span class='k'>дополнительных гостей с оплатой только 5% с их чека и бесплатный 7-дневный пилот</span>.",
    "before": ["Пустые места на играх каждую неделю", "Отмены брони в последний момент", "Реклама стоит денег, даже если никто не пришёл"],
    "after": ["Свободные места видят люди в вашем районе, которые свободны сегодня", "Каждый гость подтверждён кодом на входе", "Платите 5% только за тех, кто реально пришёл"],
    "steps": [["Публикуете игру", "В кабинете +N указываете игру и сколько мест свободно."], ["Люди нажимают «Иду»", "Каждый получает личный 4-значный код гостя."], ["Отмечаете код на входе", "Визит подтверждён, комиссия 5% считается автоматически."]],
    "shot": "venue-panel.jpg",
    "price": [["Старт", "0 ₸", "Пилот 7 дней и отчёт, сколько гостей мы привели."], ["Основной тариф", "5%", "С чека только подтверждённых гостей +N. Счёт раз в месяц, оплата через Kaspi."], ["По желанию", "10 000 ₸", "В месяц: ваши игры первыми в ленте с отметкой «Топ»."]],
    "faq": [["Как вы понимаете, что гость от вас?", "У каждого, кто нажал «Иду» на игру в вашем заведении, есть личный код. Без кода визит не засчитывается."], ["Если гость не пришёл?", "Вы ничего не платите. Комиссия начисляется только за подтверждённые визиты."], ["Нужен договор?", "На пилот — нет. После пилота заключаем простой договор: 5% с чека подтверждённых гостей."]],
    "final": "Попробуйте 7 дней бесплатно"
  },
  communities: {
    "meta.title": "+N для сообществ — полные составы на ваших играх",
    "eyebrow": "Квиз-проектам, любительским лигам и студенческим клубам",
    "title": "Свободные столы и места в составах — заполним без рекламы",
    "lead": "Публикуйте свободные места на своих играх в +N: одиночки и пары рядом присоединятся и соберутся в команды.",
    "cta": "Опубликовать игру", "href": "/",
    "vp": "<span class='k'>+N</span> — это <span class='k'>платформа</span>, которая помогает <span class='k'>квиз-проектам, любительским лигам и студенческим клубам Алматы</span> в ситуации, когда <span class='k'>на игре остаются свободные столы или командам не хватает игроков</span>, решать <span class='k'>проблему неполных составов и дорогой рекламы</span> при помощи <span class='k'>публикации свободных мест в ленте +N и рейтинга надёжности участников</span> и даёт <span class='k'>полные составы без бюджета на рекламу: публикация бесплатна, продвижение — от 500 ₸</span>.",
    "before": ["Пустые столы — меньше команд и выручки с игры", "Командам не хватает игроков, и они не приходят вовсе", "Таргет стоит дорого и не попадает в людей рядом"],
    "after": ["Одиночки и пары находят вас и собираются в команды", "Свободные места видят люди в вашем районе", "Публикация бесплатна, платите только за продвижение, если нужно"],
    "steps": [["Опубликуйте игру", "Дата, место и сколько мест или игроков не хватает."], ["Люди нажимают «Иду»", "Видите участников и их контакты, пишете им напрямую."], ["Отмечайте, кто пришёл", "Надёжные игроки поднимаются в рейтинге — следующие игры собираются быстрее."]],
    "shot": "app-list.jpg",
    "price": [["Всегда", "0 ₸", "Публиковать игры и свободные места."], ["По желанию", "500 ₸", "Поднять игру в топ ленты."], ["Для площадок", "5%", "Если у вас своя площадка — подключим её как заведение-партнёр."]],
    "faq": [["Подходит для регулярных игр?", "Да. Публикуйте каждую игру отдельным планом, а надёжные участники будут возвращаться."], ["Можно набрать целую команду?", "Да. Укажите, сколько не хватает — до 10 человек на план."], ["Как с нами связаться для партнёрства?", "Оставьте сообщение на сайте проекта в разделе «Контакты»."]],
    "final": "Соберите полный состав на следующую игру"
  }
},

en: {
  common: {
    "nav.all": "All segments", "nav.site": "About the project",
    "vp.eyebrow": "Value proposition", "ba.title": "Before and after", "ba.before": "Now", "ba.after": "With +N",
    "steps.title": "How it works", "price.title": "Pricing", "live.title": "The pilot right now", "live.more": "All statistics →",
    "live.plans": "plans posted", "live.filled": "spots filled through +N", "live.fill": "fill rate", "live.venues": "partner venues",
    "faq.title": "FAQ", "other.title": "Other segments", "proof": "Audience survey, 1–3 October 2026: 14 respondents, idea score 4.4 out of 5"
  },
  organizers: {
    "meta.title": "+N for organizers — fill the empty spots in your game",
    "eyebrow": "For organizers of quizzes, football, CS2 and board games",
    "title": "Fill 1–3 spots for your game without posting in five chats",
    "lead": "Someone dropped out an hour before the quiz or football game? Post a plan in 30 seconds — people nearby who are free today will see it.",
    "cta": "Create a plan", "href": "/",
    "vp": "<span class='k'>+N</span> is a <span class='k'>web app</span> that helps <span class='k'>organizers of quizzes, football, CS2 and board games in Almaty</span> when <span class='k'>they are 1–3 people short a day or an hour before the game</span> to solve <span class='k'>the problem of cancelled bookings and posting in five chats</span> through <span class='k'>a feed of plans nearby, an \"I'm in\" button and a reliability rating</span>, and gives them <span class='k'>a plan posted in 30 seconds that free people nearby see at no cost</span>.",
    "before": ["You post in 5 WhatsApp and Telegram chats and wait for hours", "Someone drops out at the last minute and the booking is cancelled", "You don't know if a stranger will actually show up"],
    "after": ["One plan instead of five posts — everyone free nearby sees it", "You see how many spots are left and who's coming", "Reliability rating: you can see how often each person showed up"],
    "steps": [["Describe the plan", "Quiz, football or CS2, place, time and how many people are missing."], ["People tap \"I'm in\"", "You see who joined and their contacts."], ["Mark who came", "That builds the reliability rating, so your next games fill faster."]],
    "shot": "app-create.jpg",
    "price": [["Always", "0 ₸", "Posting plans and filling spots is free."], ["Optional", "500 ₸", "Boost your plan to the top of the feed when the game is soon."]],
    "faq": [["Who sees my contact?", "Only people who tapped \"I'm in\" on your plan. Everyone else sees the plan without your contact."], ["Do I need to sign up?", "No. A name is enough, and the app works right in your phone's browser."], ["What if someone doesn't show up?", "Mark them as \"didn't come\" — their reliability rating drops and other organizers see it."]],
    "final": "Missing people? Find your +N"
  },
  players: {
    "meta.title": "+N for free people — join a group nearby",
    "eyebrow": "For students, newcomers to the city and anyone with a free evening",
    "title": "Free tonight? Join a group nearby today",
    "lead": "Quizzes, football, CS2, karaoke and board games where people are already waiting for you. Turn on \"I'm free now\" to see plans for the next 4 hours.",
    "cta": "See plans nearby", "href": "/",
    "vp": "<span class='k'>+N</span> is a <span class='k'>web app</span> that helps <span class='k'>young people aged 18–30 in Almaty</span> when <span class='k'>their evening is free but friends are busy, or they've just moved to the city</span> to solve <span class='k'>the \"nowhere to go and no one to go with\" problem</span> through <span class='k'>a feed of plans nearby with an \"I'm free now\" filter</span>, and gives them <span class='k'>a spot in a ready group within the next 4 hours in one tap — for free</span>.",
    "before": ["Your friends are busy but your evening is free", "You moved to Almaty and don't know many people to play with", "It feels awkward to ask to join a stranger's group"],
    "after": ["You see who's missing people right now", "You're expected: each plan shows how many spots are open", "Join in one tap, no sign-up"],
    "steps": [["Turn on \"I'm free now\"", "We show plans for the next 4 hours in your district."], ["Tap \"I'm in\"", "You get the organizer's contact and, at a partner venue, a guest code."], ["Show up and play", "The more often you show up, the higher your rating and the more groups welcome you."]],
    "shot": "app-feed.jpg",
    "price": [["Always", "0 ₸", "Browsing and joining plans is free. You pay only for your own game at the venue, as usual."]],
    "faq": [["Is it safe?", "Meetups happen in public places: quiz bars, pitches, clubs. The reliability rating shows who shows up."], ["Do I need to be good at it?", "No. Organizers describe the level in the plan, e.g. \"average level, it's all about fun\"."], ["How much does it cost?", "Using +N is free. You pay for the game or entry on site, as usual."]],
    "final": "Free today? People are waiting for you"
  },
  venues: {
    "meta.title": "+N for venues — we fill empty seats at your games",
    "eyebrow": "For quiz bars, five-a-side pitches, karaoke, computer clubs and anti-cafés",
    "title": "Empty seats at your games are lost revenue. We bring it back",
    "lead": "Teams arrive short and cancel bookings at the last minute. +N brings people nearby who are free today and confirms every guest with a code at the door.",
    "cta": "Start a free pilot", "href": "/venues.html#form",
    "vp": "<span class='k'>+N</span> is a <span class='k'>service</span> that helps <span class='k'>quiz bars, five-a-side pitches, karaoke and computer clubs in Almaty</span> when <span class='k'>teams arrive short or cancel bookings at the last minute</span> to solve <span class='k'>the problem of empty seats and lost revenue</span> through <span class='k'>the +N feed, where people nearby see your open seats, and personal guest codes that confirm each visit</span>, and gives them <span class='k'>extra guests for only 5% of their bill, plus a free 7-day pilot</span>.",
    "before": ["Empty seats at your games every week", "Last-minute booking cancellations", "Advertising costs money even if nobody comes"],
    "after": ["People nearby who are free today see your open seats", "Every guest is confirmed with a code at the door", "You pay 5% only for guests who actually came"],
    "steps": [["Post a game", "In the +N venue panel, add the game and how many seats are open."], ["People tap \"I'm in\"", "Each gets a personal 4-digit guest code."], ["Enter the code at the door", "The visit is confirmed and the 5% commission is calculated automatically."]],
    "shot": "venue-panel.jpg",
    "price": [["Start", "0 ₸", "A 7-day pilot and a report on how many guests we brought."], ["Main plan", "5%", "Of the bill, only for confirmed +N guests. Monthly invoice, payment via Kaspi."], ["Optional", "10,000 ₸", "Per month: your games first in the feed with a \"Top\" badge."]],
    "faq": [["How do you know a guest came through you?", "Everyone who taps \"I'm in\" on a game at your venue has a personal code. Without the code, the visit doesn't count."], ["What if a guest doesn't come?", "You pay nothing. Commission is charged only for confirmed visits."], ["Do we need a contract?", "Not for the pilot. After it, we sign a simple service agreement: 5% of the bill for confirmed guests."]],
    "final": "Try it free for 7 days"
  },
  communities: {
    "meta.title": "+N for communities — full line-ups at your games",
    "eyebrow": "For quiz projects, amateur leagues and student clubs",
    "title": "Empty tables and gaps in line-ups — filled without ads",
    "lead": "Post the open spots at your games on +N: solo players and pairs nearby join and team up.",
    "cta": "Post a game", "href": "/",
    "vp": "<span class='k'>+N</span> is a <span class='k'>platform</span> that helps <span class='k'>quiz projects, amateur leagues and student clubs in Almaty</span> when <span class='k'>tables stay empty or teams are short of players</span> to solve <span class='k'>the problem of incomplete line-ups and expensive advertising</span> through <span class='k'>posting open spots in the +N feed and a participant reliability rating</span>, and gives them <span class='k'>full line-ups without an ad budget: posting is free, boosts start at 500 KZT</span>.",
    "before": ["Empty tables mean fewer teams and less revenue per game", "Teams short of players don't show up at all", "Targeted ads are expensive and miss people nearby"],
    "after": ["Solo players and pairs find you and form teams", "People in your district see your open spots", "Posting is free; pay only for a boost if you need it"],
    "steps": [["Post a game", "Date, place and how many spots or players are missing."], ["People tap \"I'm in\"", "You see the participants and their contacts and message them directly."], ["Mark who came", "Reliable players rise in the rating, so your next games fill faster."]],
    "shot": "app-list.jpg",
    "price": [["Always", "0 ₸", "Posting games and open spots."], ["Optional", "500 ₸", "Boost a game to the top of the feed."], ["For venues", "5%", "If you have your own venue, we connect it as a partner venue."]],
    "faq": [["Does it work for regular games?", "Yes. Post each game as a separate plan, and reliable players will keep coming back."], ["Can we recruit a whole team?", "Yes. Specify how many are missing — up to 10 people per plan."], ["How do we contact you about a partnership?", "Leave a message in the Contacts section of the project website."]],
    "final": "Get a full line-up for your next game"
  }
},

kz: {
  common: {
    "nav.all": "Барлық сегменттер", "nav.site": "Жоба туралы",
    "vp.eyebrow": "Құндылық ұсынысы", "ba.title": "Бұрын және қазір", "ba.before": "Қазір", "ba.after": "+N-мен",
    "steps.title": "Қалай жұмыс істейді", "price.title": "Бағасы", "live.title": "Пилот дәл қазір", "live.more": "Толық статистика →",
    "live.plans": "жоспар жарияланды", "live.filled": "орын +N арқылы толды", "live.fill": "орындардың толуы", "live.venues": "серіктес мекеме",
    "faq.title": "Жиі қойылатын сұрақтар", "other.title": "Басқа сегменттер", "proof": "2026 жылғы 1–3 қазандағы сауалнама: 14 респондент, идея бағасы 5-тен 4,4"
  },
  organizers: {
    "meta.title": "+N ұйымдастырушыларға — ойынға адам жина",
    "eyebrow": "Квиз, футбол, CS2 және үстел ойындарын ұйымдастырушыларға",
    "title": "Бес чатқа жазбай-ақ ойынға 1–3 адам жина",
    "lead": "Квизге немесе футболға бір сағат қалғанда біреу бас тартты ма? Жоспарды 30 секундта жарияла — оны бүгін бос жүрген жақын маңдағы адамдар көреді.",
    "cta": "Жоспар құру", "href": "/",
    "vp": "<span class='k'>+N</span> — бұл <span class='k'>Алматыдағы квиз, футбол, CS2 және үстел ойындарын ұйымдастырушыларға</span> <span class='k'>ойынға бір күн немесе бір сағат қалғанда 1–3 адам жетпей қалған</span> жағдайда <span class='k'>брондың бұзылуы мен бес чатқа хабарлама жазу мәселесін</span> <span class='k'>жақын маңдағы жоспарлар таспасы, «Барамын» батырмасы және сенімділік рейтингі</span> арқылы шешуге көмектесетін <span class='k'>веб-қосымша</span>. Ол <span class='k'>30 секундта жарияланған және жақын маңдағы бос адамдарға тегін көрінетін жоспар</span> береді.",
    "before": ["5 WhatsApp және Telegram чатына жазып, сағаттап жауап күтесің", "Біреу соңғы сәтте бас тартады, броньды жоюға тура келеді", "Бейтаныс адам келе ме, жоқ па — белгісіз"],
    "after": ["Бес хабарламаның орнына бір жоспар — оны жақын маңдағы барлық бос адамдар көреді", "Қанша орын қалғаны және кім келетіні бірден көрінеді", "Сенімділік рейтингі: әр адамның қанша рет келгені көрінеді"],
    "steps": [["Жоспарды сипатта", "Квиз, футбол немесе CS2, орны, уақыты және қанша адам жетпейді."], ["Адамдар «Барамын» басады", "Кім қосылғанын және олардың байланысын көресің."], ["Кім келгенін белгіле", "Осылай сенімділік рейтингі өседі, келесі ойындар тезірек жиналады."]],
    "shot": "app-create.jpg",
    "price": [["Әрқашан", "0 ₸", "Жоспар жариялау және адам жинау — тегін."], ["Қалауыңша", "500 ₸", "Ойын жақын болса, жоспарды таспаның басына көтеру."]],
    "faq": [["Менің байланысымды кім көреді?", "Тек жоспарыңа «Барамын» басқандар. Қалғандары жоспарды байланыссыз көреді."], ["Тіркелу керек пе?", "Жоқ. Аты жеткілікті, қосымша телефонның браузерінде жұмыс істейді."], ["Адам келмесе ше?", "«Келмеді» деп белгіле — оның сенімділік рейтингі төмендейді, басқа ұйымдастырушылар мұны көреді."]],
    "final": "Адам жетпей ме? Өз +N-іңді тап"
  },
  players: {
    "meta.title": "+N бос адамдарға — жақын жердегі компанияға қосыл",
    "eyebrow": "Студенттерге, қалаға жаңа келгендерге және кеші бос барлық адамдарға",
    "title": "Кешің бос па? Жақын жердегі компанияға бүгін қосыл",
    "lead": "Сені күтіп отырған квиз, футбол, CS2, караоке және үстел ойындары. «Қазір боспын» батырмасын қос — алдағы 4 сағаттағы жоспарларды көресің.",
    "cta": "Жақын маңдағы жоспарлар", "href": "/",
    "vp": "<span class='k'>+N</span> — бұл <span class='k'>Алматыдағы 18–30 жастағы жастарға</span> <span class='k'>кеші бос, ал достары бос емес немесе қалаға жақында көшіп келген</span> жағдайда <span class='k'>«баратын жер де, бірге баратын адам да жоқ» мәселесін</span> <span class='k'>«Қазір боспын» сүзгісі бар жақын маңдағы жоспарлар таспасы</span> арқылы шешуге көмектесетін <span class='k'>веб-қосымша</span>. Ол <span class='k'>алдағы 4 сағатта дайын компаниядан бір басумен орын береді — тегін</span>.",
    "before": ["Достарың бос емес, ал кешің бос", "Алматыға көшіп келдің — ойнайтын таныстар аз", "Бөтен компанияға қосылуды сұрау ыңғайсыз"],
    "after": ["Дәл қазір кімге адам жетпейтінін көресің", "Сені күтеді: әр жоспарда қанша орын бос екені жазылған", "Тіркелусіз, бір басумен қосыласың"],
    "steps": [["«Қазір боспын» қос", "Сенің ауданыңдағы алдағы 4 сағаттағы жоспарларды көрсетеміз."], ["«Барамын» бас", "Ұйымдастырушының байланысын, ал серіктес мекемеде қонақ кодын аласың."], ["Кел де, ойна", "Неғұрлым жиі келсең, рейтингің соғұрлым жоғары болады, сені соғұрлым қуана қабылдайды."]],
    "shot": "app-feed.jpg",
    "price": [["Әрқашан", "0 ₸", "Жоспарларды көру және қосылу — тегін. Мекемедегі өз ойыныңды ғана әдеттегідей төлейсің."]],
    "faq": [["Бұл қауіпсіз бе?", "Кездесулер қоғамдық орындарда өтеді: квиз-барларда, алаңдарда, клубтарда. Сенімділік рейтингі кім келетінін көрсетеді."], ["Жақсы ойнау керек пе?", "Жоқ. Ұйымдастырушы жоспарда деңгейін жазады, мысалы «орташа ойнаймыз, бастысы — көңілді»."], ["Қанша тұрады?", "+N-ді пайдалану тегін. Ойынды немесе кіруді орнында әдеттегідей төлейсің."]],
    "final": "Бүгін боссың ба? Сені күтіп отыр"
  },
  venues: {
    "meta.title": "+N мекемелерге — ойындардағы бос орындарды толтырамыз",
    "eyebrow": "Квиз-барларға, мини-алаңдарға, караокеге, компьютерлік клубтарға және антикафелерге",
    "title": "Ойындардағы бос орындар — бұл табыс. Біз оны қайтарамыз",
    "lead": "Командалар толық емес келеді және броньды соңғы сәтте жояды. +N бүгін бос жүрген жақын маңдағы адамдарды әкеледі және әр қонақты кіре берістегі кодпен растайды.",
    "cta": "Тегін пилотты бастау", "href": "/venues.html#form",
    "vp": "<span class='k'>+N</span> — бұл <span class='k'>Алматыдағы квиз-барларға, мини-алаңдарға, караоке мен компьютерлік клубтарға</span> <span class='k'>командалар толық емес келетін немесе броньды соңғы сәтте жоятын</span> жағдайда <span class='k'>бос орындар мен жоғалған табыс мәселесін</span> <span class='k'>жақын маңдағы адамдар бос орындарыңызды көретін +N таспасы және келуді растайтын жеке қонақ кодтары</span> арқылы шешуге көмектесетін <span class='k'>сервис</span>. Ол <span class='k'>чектің тек 5%-ы үшін қосымша қонақтар және тегін 7 күндік пилот</span> береді.",
    "before": ["Ойындарда апта сайын бос орындар", "Броньның соңғы сәтте жойылуы", "Ешкім келмесе де, жарнама ақша тұрады"],
    "after": ["Бос орындарыңызды бүгін бос жүрген жақын маңдағы адамдар көреді", "Әр қонақ кіре берісте кодпен расталады", "Тек шынымен келгендер үшін 5% төлейсіз"],
    "steps": [["Ойынды жариялайсыз", "+N кабинетінде ойынды және қанша орын бос екенін көрсетесіз."], ["Адамдар «Барамын» басады", "Әрқайсысы жеке 4 таңбалы қонақ кодын алады."], ["Кодты кіре берісте белгілейсіз", "Келу расталады, 5% комиссия автоматты түрде есептеледі."]],
    "shot": "venue-panel.jpg",
    "price": [["Бастау", "0 ₸", "7 күндік пилот және қанша қонақ әкелгеніміз туралы есеп."], ["Негізгі тариф", "5%", "Тек расталған +N қонақтарының чегінен. Айына бір рет шот, Kaspi арқылы төлем."], ["Қалауыңызша", "10 000 ₸", "Айына: ойындарыңыз «Топ» белгісімен таспаның басында."]],
    "faq": [["Қонақ сізден келгенін қалай білесіздер?", "Мекемеңіздегі ойынға «Барамын» басқан әр адамның жеке коды бар. Кодсыз келу есептелмейді."], ["Қонақ келмесе ше?", "Сіз ештеңе төлемейсіз. Комиссия тек расталған келулер үшін алынады."], ["Шарт керек пе?", "Пилотқа — жоқ. Пилоттан кейін қарапайым шарт жасасамыз: расталған қонақтар чегінен 5%."]],
    "final": "7 күн тегін байқап көріңіз"
  },
  communities: {
    "meta.title": "+N қауымдастықтарға — ойындарыңызда толық құрам",
    "eyebrow": "Квиз-жобаларға, әуесқой лигаларға және студенттік клубтарға",
    "title": "Бос үстелдер мен құрамдағы орындарды жарнамасыз толтырамыз",
    "lead": "Ойындарыңыздағы бос орындарды +N-де жариялаңыз: жақын маңдағы жалғыз ойыншылар мен жұптар қосылып, командаға жиналады.",
    "cta": "Ойынды жариялау", "href": "/",
    "vp": "<span class='k'>+N</span> — бұл <span class='k'>Алматыдағы квиз-жобаларға, әуесқой лигаларға және студенттік клубтарға</span> <span class='k'>ойында бос үстелдер қалатын немесе командаларға ойыншы жетпейтін</span> жағдайда <span class='k'>толық емес құрам мен қымбат жарнама мәселесін</span> <span class='k'>бос орындарды +N таспасында жариялау және қатысушылардың сенімділік рейтингі</span> арқылы шешуге көмектесетін <span class='k'>платформа</span>. Ол <span class='k'>жарнама бюджетінсіз толық құрам береді: жариялау тегін, жарнама — 500 ₸-ден</span>.",
    "before": ["Бос үстелдер — командалар да, ойыннан түсетін табыс та азаяды", "Ойыншысы жетпейтін командалар мүлде келмейді", "Таргет қымбат және жақын маңдағы адамдарға жетпейді"],
    "after": ["Жалғыз ойыншылар мен жұптар сізді тауып, командаға жиналады", "Бос орындарыңызды ауданыңыздағы адамдар көреді", "Жариялау тегін, қажет болса ғана жарнамаға төлейсіз"],
    "steps": [["Ойынды жариялаңыз", "Күні, орны және қанша орын немесе ойыншы жетпейді."], ["Адамдар «Барамын» басады", "Қатысушылар мен олардың байланысын көріп, тікелей жазасыз."], ["Кім келгенін белгілеңіз", "Сенімді ойыншылар рейтингте көтеріледі, келесі ойындар тезірек жиналады."]],
    "shot": "app-list.jpg",
    "price": [["Әрқашан", "0 ₸", "Ойындар мен бос орындарды жариялау."], ["Қалауыңызша", "500 ₸", "Ойынды таспаның басына көтеру."], ["Алаңдар үшін", "5%", "Өз алаңыңыз болса, оны серіктес мекеме ретінде қосамыз."]],
    "faq": [["Тұрақты ойындарға жарай ма?", "Иә. Әр ойынды жеке жоспар ретінде жариялаңыз, сенімді қатысушылар қайта келеді."], ["Тұтас команда жинауға бола ма?", "Иә. Қанша адам жетпейтінін көрсетіңіз — бір жоспарға 10 адамға дейін."], ["Серіктестік бойынша қалай байланысамыз?", "Жоба сайтының «Байланыс» бөлімінде хабарлама қалдырыңыз."]],
    "final": "Келесі ойынға толық құрам жинаңыз"
  }
}
};
