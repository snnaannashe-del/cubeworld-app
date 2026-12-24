/* ═══════════════════════════════════════════════════════════════════════
   HELP (ENGLISH) — справочник помощника по-английски

       lang/help-en.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов — всё, что знает shared/помощник.js. В общий
   словарь это не положено нарочно: тридцать килобайт на язык, а
   помощник открывается в двух окнах из двадцати одного.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: по-русски их
   список лежит в самом справочнике, а на других языках вопрос
   узнаётся по словам этого перевода.

   Везёт этот файл то окно, которому он нужен:

       CW.довезти('help').then(нарисовать);
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('en', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Posts, videos and round clips. Comments and reactions open from here too.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Private chats, voice messages and round videos, saved items.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Public communities: a shared chat, a feed of events, the members.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Trading signals: direction, entry, target and stop. The server watches the price itself.',
  'Объявления и обмен между людьми.':
    'Listings and trade between people.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Reward rates, the swap and everything CUBE comes for.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Your CUBE balance, top-ups, withdrawals and history.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'What is happening to your cubes and posts, in numbers.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE is the platform\'s internal currency. The server credits it once a day for activity: an active day, your own posts and comments, people you invited. Inside the swap the CUBE price is fixed: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'The server closes the rewards once a day. What counts: an active day online, your own posts and comments from 10 thousand views, invited people who paid for a subscription, and bonuses for a week, a month and a year in a row. The exact rates are always current in Earn.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'So that nothing can be inflated by faking, the server keeps daily limits: 20 new chats, 500 likes, 50 comments, 500 follows. Views cannot be faked at all, they are counted only from real impressions. How much is left today is shown in Earn.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'The swap exchanges crypto for CUBE and back: 16 coins and their networks, the rate is taken at the moment of the request, CUBE is counted at $0.50. Deposits and withdrawals go through a payment provider; we do not take or keep anyone\'s exchange or wallet keys. Only what you earned can be withdrawn, not what was credited as a gift.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'The wallet shows your CUBE balance, the history and the top-up and withdrawal buttons. Topping up and withdrawing go through the swap.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'A key unlocks features: Free is the basics, Silver is extended, Gold gives more cubes and analytics. Keys are bought with CUBE. A Premium subscription gives a share of the reward pool according to your contribution for the month.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'A signal is a direction, an entry point, a target and a stop. The server watches the price itself and closes the signal at the target or the stop. We do not ask for exchange keys: you trade yourself, at your own place.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'A reaction under a post brings the author CUBE. You can give up to 500 likes a day; beyond that the server simply stops counting them.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'A cube is your own space: a chat, a feed, private rooms and a life timer. You create one with the “+” in the world. People are invited by a link or by the cube key.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'A cube is a separate world inside the platform: it has its own name, cover, chat, feed and lifetime. Cubes are visible on the map, you can walk around them and join them.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Groups are public communities: a shared chat, a feed of events and a list of members. You can create your own in the Groups section.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'The cube game opens with a button on the map. The actions split into pushes (blast, throws, toss up, fireworks, chaos) and modes (drop or weightless, one of the two, magnet, whirl, freeze). Modes stack and hold until they are switched off. All of it works by button, by a gesture in front of the camera and by voice.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'In the game you can switch on gestures: a swing sideways for a throw, up to toss, down to drop, palm forward for a blast, a circle for a whirl, both hands for chaos. The camera image goes nowhere, everything is computed right on your device.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'The objects are not only cubes: a crystal, a triangle, an octahedron, a sphere, a pyramid, a prism, a star, an icosahedron, a ring, a dollar, a euro, a yuan. You can put your own picture or your own video of up to 15 seconds; a vertical 9:16 one is cropped from the centre into a square.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'The game has eight characters: a cat, a neighbour, a dog, a robot, a ghost, a panda, a frog and an alien. You can pet them, tickle them and shake them up, and they answer with voice and movement. Your own action is added with a button: a name, a command, a description and what to do it with, a hand, a foot, the head or the whole body.',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Appearance changes the colour and transparency of the windows: Colour 1 is the headers and bars, Colour 2 is the window itself, Colour 3 is the portfolio cover and frame. Chat wallpapers are picked in the same place, and you can put your own in 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Almost everything works by voice: the sections, the game, the shapes, the characters, more than ninety commands. The full list in all twenty languages is on the Voice commands page: it opens from Appearance or by saying “voice commands”. The switch for answering aloud or silently is there too.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'The documents open from your account menu → Documents. There are seven: the terms of use, the privacy policy, the community rules, rewards and limits, swap and payments, subscription and keys, camera and microphone. By voice as well, just say “documents”.',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Invite a friend with your link: when they top up for the first time, you both get free CUBE, and when they pay for a subscription, you get CUBE too. The gift works if you have topped up at least once yourself. The link is in Referrals and under the Invite a friend button.",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'The portfolio is the showcase of a profile: a cover, a description and the work. The look of the cover and the frame is changed with Colour 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Analytics shows what is happening to your cubes and posts: views, reactions, people coming in.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'In your profile you can hide your name and avatar; an anonymous number is shown instead. But that hides you from other people, not from the server: the IP address of a connection is visible to any site on the internet, ours included. There is nothing in the app that hides an IP.',
  'Маркетплейс: объявления и обмен между людьми.':
    'The marketplace is listings and trade between people.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Posts, comments, ads, names and descriptions go through a check. Clearly forbidden things are not published, borderline ones go to a human for review. The marketplace is not touched by this check.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Hello. I am the platform\'s helper: I answer about cubes, rewards, the wallet, the game and the settings, and I also find cubes, people and groups. Ask in words, for example “how do I earn”, “find the cube Art”, “who is @anna”. For the rest of the world there is the NET tab next door.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE and money',
  'Что такое CUBE?':
    'What is CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE are the platform\'s internal points. The server credits them once a day for activity. Inside the swap the price is fixed: 1 CUBE = $0.50. It is not a security and not a promise of income.',
  'Как заработать?':
    'How do I earn?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'The server counts and closes the day once every 24 hours: an active day online, your own posts and comments from 10 thousand views, reactions under your posts, invited people who paid for a subscription, and bonuses for a week, a month and a year in a row. The exact rates are in Earn.',
  'Какие лимиты в сутки?':
    'What are the daily limits?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 new chats, 500 likes, 50 comments, 500 follows. Views cannot be faked at all. The count runs on UTC days; if you hit the limit the action simply does not count, and there is no punishment for it.',
  'Что считается накруткой?':
    'What counts as faking?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Batches of accounts, automatic likes and follows, buying views, arranging mutual reactions. Rewards obtained that way are taken back.',
  'Как работает свайп?':
    'How does the swap work?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'The swap exchanges crypto for CUBE and back: 16 coins and their networks. The crypto rate is taken at the moment of the request, CUBE is counted at $0.50. Receiving and sending go through a payment provider.',
  'Как пополнить кошелёк?':
    'How do I top up the wallet?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Through the swap: you create a request, get an address and an amount, and send the transfer from your own wallet. It matters that the coin and the network match the request, otherwise the transfer cannot be recovered.',
  'Как вывести деньги?':
    'How do I withdraw money?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'A withdrawal request is created to your address, and the network fee is paid by the recipient. We check and send it by hand, usually within a working day.',
  'Почему вывести можно не всё?':
    'Why can I not withdraw everything?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Only what you earned can be withdrawn. CUBE credited as a gift or a bonus can be spent inside the platform but not withdrawn; otherwise it would be enough to hand out gifts and cash them out.',
  'Какие монеты поддерживаются?':
    'Which coins are supported?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 coins and their networks: BTC, ETH, USDT, USDC, BNB and eleven more from the top by turnover. The full list with the networks is in the swap window.',
  'Что если отправил не в ту сеть?':
    'What if I sent it to the wrong network?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'A transfer on a blockchain cannot be reversed. Write to support straight away: sometimes it can be helped, but that cannot be promised. This is why the network in the request and in your wallet have to match.',
  'Берёте ли вы ключи от бирж?':
    'Do you take exchange keys?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'No. We neither ask for nor accept exchange keys, seed phrases or access to your wallet. If someone asks for that on behalf of the platform, they are a scammer.',
  'Платите ли вы налоги за меня?':
    'Do you pay my taxes?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'No. What you owe the state is yours to work out and to pay. We are not a tax agent.',
  'Ключи и подписка':
    'Keys and subscription',
  'Какие бывают ключи?':
    'What keys are there?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free is the basics, Silver is extended, Gold gives more cubes and analytics. A key is upgraded with CUBE in the Key shop.',
  'Что даёт Premium?':
    'What does Premium give?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'A share of the reward fund, live streams, your own signals, cube analytics, file creation, selling on the marketplace, tips and gifts, more cubes and more room for files. The full list is in «Documents».',
  'Сколько стоит подписка?':
    'How much is the subscription?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Silver is 14 CUBE a month or 120 CUBE for a year. Gold is 30 CUBE a month or 252 CUBE for a year. The exact figures are always in the subscription window.',
  'Как отменить подписку?':
    'How do I cancel the subscription?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'At any time: it runs out the period you paid for and is not renewed. What was paid for the current period is not refunded, except where a refund is required by law.',
  'Я потерял ключ: что делать?':
    'I lost my key, what do I do?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'It cannot be recovered. We ask for neither an email nor a phone number, so we have no way to confirm the account is yours. The key is the account; keep it somewhere you will not lose it.',
  'Можно ли передать ключ другому?':
    'Can I give my key to someone else?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'You can, but everything done under it counts as done by you.',
  'Кубы и группы':
    'Cubes and groups',
  'Что такое куб?':
    'What is a cube?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'A cube is a separate world inside the platform: its own name, cover, chat, feed, private rooms and lifetime. Cubes are visible on the map and you can join them.',
  'Как создать куб?':
    'How do I create a cube?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'With the “+” in the world or in My Universe. You set a name, a cover, the type and the lifetime. People are invited by a link or by the cube key.',
  'Что такое таймер жизни куба?':
    'What is the cube life timer?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'A cube lives for a set time and then closes. The period is chosen when you create it, from an hour to a year.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'What are groups?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Public communities: a shared chat, a feed of events and a list of members.',
  'Как найти куб или человека?':
    'How do I find a cube or a person?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Write it right here: “find the cube Art”, “@anna”, “photo group”. I will search the platform and show cards: cubes, people, groups and streams that are live right now.',
  'Лента и посты':
    'Feed and posts',
  'Как выложить пост?':
    'How do I publish a post?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'With the create button in the feed. A video, a picture, a title and a description are all allowed.',
  'Почему пост не опубликовался?':
    'Why was my post not published?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'The text did not pass the check before publishing. The message shows the reason: forbidden goods, fraud, threats and so on. The rules are in Documents, and if it is a mistake, write to support.',
  'Что дают реакции?':
    'What do reactions give?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'A reaction under a post brings the author CUBE. You can give up to 500 likes a day.',
  'Как пожаловаться на пост?':
    'How do I report a post?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'There is a report button under every post and message. A report goes to a human for review.',
  'Сколько просмотров нужно для начисления?':
    'How many views are needed for a reward?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'From 10 thousand real impressions: your own posts and comments start bringing CUBE from that threshold.',
  'Игра с кубами':
    'The cube game',
  'Как играть кубами?':
    'How do I play with cubes?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'The game button is on the map. The cubes fly inside walls and cannot leave them. Actions are pressed with a button, shown with a hand in front of the camera, or said out loud.',
  'Что такое режимы и толчки?':
    'What are modes and pushes?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Pushes are blast, throws, toss up, fireworks and chaos: one-off and they work on top of everything. Modes hold until they are switched off and they stack: gravity (drop OR weightless), magnet, whirl, freeze.',
  'Как работают жесты рукой?':
    'How do hand gestures work?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'A swing sideways is a throw, up is a toss, down is a drop, palm forward is a blast, a circle is a whirl, both hands is chaos. The frames are processed right on your device and go nowhere.',
  'Какие есть формы?':
    'What shapes are there?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'A cube, a crystal, a triangle, an octahedron, a sphere, a pyramid, a prism, a star, an icosahedron, a ring, a dollar, a euro, a yuan, and your own picture. Plus “mixed up”, where every object has its own shape.',
  'Как поставить свою картинку?':
    'How do I use my own picture?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'In the game → Object shape → the “Mine” tile. A square works best; a vertical 9:16 one is cropped from the centre. Tap “Mine” again to replace it.',
  'Можно ли поставить видео?':
    'Can I use a video?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Yes, up to 15 seconds. Longer than that is refused. The video survives a page reload.',
  'Кто такие персонажи?':
    'Who are the characters?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Eight characters: a cat, a neighbour, a dog, a robot, a ghost, a panda, a frog, an alien. You can pet them, tickle them and shake them up, and they answer with voice and movement.',
  'Как добавить своё действие?':
    'How do I add my own action?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'With a button in the characters section: a name, a command, a description and what to do it with, a hand, a foot, the head or the whole body. The action itself is picked from sixteen ready effects.',
  'Как крутятся предметы?':
    'How do the objects spin?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Five modes: along the axis, against the axis, over the top, under the bottom, and all over the place. The spin from a throw is added on top of the chosen mode.',
  'Как начать эфир?':
    'How do I start a stream?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'The Stream button in the feed, or the voice command “stream”. You choose a title and a mode, and you are live. Viewers get the picture straight from you.',
  'Какие режимы эфира?':
    'What stream modes are there?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Camera and cubes: the scene on top of the camera image, with gestures working. Cubes only: the scene without the camera. Clean stream: just the camera, with no comments, reactions or gifts.',
  'Сколько зрителей выдержит эфир?':
    'How many viewers can a stream hold?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'The picture goes straight from the host to every viewer, so it is limited by the host\'s connection: on a home line ten to fifteen people watch comfortably. A bigger room needs a relay server.',
  'Что такое подарки?':
    'What are gifts?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Thirty gifts, from a Rose for 1 CUBE to a Legend Cube for 1000. A gift is a transfer of CUBE to the host in full; the platform takes no share.',
  'Как закончить эфир?':
    'How do I end a stream?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'The End stream button in the window header, visible in every mode. Closing the window with the cross does not stop the stream: it keeps going until you press End.',
  'Голос и языки':
    'Voice and languages',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'What voice commands are there?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'More than ninety: sections, windows, creating, the feed, the game, shapes, characters, controls. The full list with a search is on the Voice commands page: your account menu → Voice commands, or in Appearance, or just say “voice commands”.',
  'На каких языках работает голос?':
    'Which languages does voice work in?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'In twenty: Russian, English (Indian English too), Ukrainian, German, French (and Canadian), Spanish (and Latin American), Italian, Portuguese, Polish, Turkish, Arabic (and Gulf Arabic), Vietnamese, Chinese, Japanese, Korean, Hindi. The language is chosen on the commands page and in Appearance.',
  'Как включить микрофон?':
    'How do I switch the microphone on?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'The microphone button is in the top bar. Press it and it listens, press again and it stops.',
  'Как выключить озвучку?':
    'How do I switch off the spoken replies?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'On the Voice commands page there is a switch between answering aloud and answering silently. Voice listens either way; only the reply differs.',
  'Куда уходит мой голос?':
    'Where does my voice go?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Voice commands are usually recognised by the browser itself. Chrome and browsers based on it send the sound to Google\'s servers; that is how their recognition is built and the platform has no say in it. If the browser cannot recognise speech, or its recognition fails (this happens on iPhone), the sound goes in short pieces through our server to OpenAI, where it is turned into text. We do not keep the sound itself. If that does not suit you, do not switch the microphone on: everything is there as buttons too.',
  'Как поменять тему?':
    'How do I change the theme?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Appearance → Theme: dark, light, or Camera, where the picture from your camera is the background.',
  'Что такое Цвет 1, 2 и 3?':
    'What are Colour 1, 2 and 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Colour 1 is the headers, input bars and tabs. Colour 2 is the window itself: the chat background and the comment list. Colour 3 is the portfolio cover and frame. Each one has its own transparency slider.',
  'Как поставить обои?':
    'How do I set a wallpaper?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Appearance → Wallpaper: a set of ready ones or your own picture in 9:16. Colour 2 lies over the wallpaper as a tint, and the slider decides how strongly.',
  'Правила и безопасность':
    'Rules and safety',
  'Что нельзя выкладывать?':
    'What may not be posted?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Material involving children, threats and calls for violence, stirring up hatred, fraud, forbidden goods, other people\'s work without the right to it, impersonation, spam and faked activity. In full, in the Community rules.',
  'Как работает модерация?':
    'How does moderation work?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Posts, comments, group messages, names and descriptions are checked on the server before publishing. Clearly forbidden things are not published, borderline ones go to a human for review. The marketplace and private chats are not checked.',
  'Виден ли мой IP?':
    'Is my IP visible?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Yes, the server sees it, as does any site on the internet: without an IP it would not know where to send the answer. Hidden mode hides your name and avatar from other people, but not from the server.',
  'Что вы храните обо мне?':
    'What do you store about me?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'The account key, the profile you filled in yourself, your content, the daily counters and technical connection data. No email, no phone number, no passwords and no wallet keys.',
  'Куда жаловаться?':
    'Where do I complain?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'About a piece of content, with the report button under it. About anything else, through support inside the platform.',
  'Где документы?':
    'Where are the documents?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Your account menu → Documents. There are seven: the terms, the privacy policy, the community rules, rewards and limits, swap and payments, subscription and keys, camera and microphone.',
  'Что такое карта?':
    'What is the map?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'The platform\'s map: 177 countries and 1150 cities with real coordinates, the sun\'s position computed for the current time, the night side and the dawn exactly where they are in the sky. Twenty views: from space, Earth at night, day and night, OpenStreetMap streets, weather, earthquakes, time zones, our cubes and streams. It opens from your account menu or by saying “map”.',
  'Как проложить маршрут на карте?':
    'How do I draw a route on the map?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Tap the start on the map, then the end, and pick one of twenty roads. The great circle and the loxodrome, the way people really fly and sail. Land only and water only, a real path search over the continents with not a single step into the other element. Along the shadow and along the light, following the night side. Past cubes, streams and people, through our pins. The street route is computed by the external OSRM engine; if it does not answer, we say so.',
  'Видно ли меня на карте?':
    'Am I visible on the map?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Only if you dropped the “I am here” pin yourself. It lives for half an hour and erases itself, the coordinates are rounded to a kilometre before they are even sent to the server, and “remove myself from the map” deletes the record rather than hiding it. Without that pin you are not on the map at all.',
  'Есть ли на карте спутник и пробки?':
    'Does the map have satellite imagery and traffic?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'No. Satellite imagery and traffic are served by paid providers with a key. The place for those layers is ready: put in a key and they switch on. While there is no key the map says so plainly instead of drawing a pretty lie.',
  'Что такое забег по улице?':
    'What is the street run?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'A jump inside the map: a first-person view, the real buildings and turns of your own street. You run yourself: swipe sideways to change lane, and at a crossing to turn, up to jump, down to slide. You collect cubes and dodge barriers and beams. Along the way you come across other people\'s streams, cubes and shopping displays. There is a calm walk with a joystick too. It opens from your account menu, from the map with the To the street button, or by saying “run”.',
  'Откуда берутся дома в забеге?':
    'Where do the buildings in the run come from?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'From OpenStreetMap: real building outlines and floor counts, real roads with their widths and turns. We count a floor as three metres; if the floor count is missing, the height is taken from the building\'s footprint. There are no street photographs, those are served by paid providers. If the map server is busy, the game says so honestly and builds our own block.',
  'Что такое шопинг в маркетплейсе?':
    'What is shopping in the marketplace?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'The second section of the marketplace, for things rather than files: sixteen categories from clothes to art, a card with the brand, sizes, colours, specifications and up to twenty photos. Every card has a spinning figure with the brand name on it, any of twenty shapes. The section does not touch money: payment and delivery are between people, which is why it says “message the seller” rather than “buy with CUBE”.',
  'Игры, чаты и новое':
    'Games, chats and what is new',
  'Сколько игр в зале?':
    'How many games are in the arcade?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Eight, and all of them are playable: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. They are controlled by finger and by keyboard.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Do the games give CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'No. The games give points and a personal record, kept in your browser. CUBE is credited by the server for views and out of the shared pool; minting coins in a browser would be a lie.',
  'Как играть в DataMine?':
    'How do I play DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'An eight by eight field. You tap a cell and dig the data; the number shows how many viruses are next to it. A long press plants a flag. Three lives, then a new layer.',
  'Как играть в CipherBreak?':
    'How do I play CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Work out a code of four symbols. After an attempt a filled circle means the symbol is in the right place, an empty one means it is in the code but elsewhere. Eight attempts.',
  'Как играть в Phantom Escape?':
    'How do I play Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Collect five keys and leave through the door. The ghosts follow you by the shortest path, and there are more of them on every floor.',
  'Как играть в Block Trade?':
    'How do I play Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'A minute and a half, with 1000 in hand. Buy cheaper, sell dearer. Your score is everything above the thousand.',
  'Как играть в TrustChain?':
    'How do I play TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Tap the blocks in ascending order while the clock runs. One mistake and the chain breaks. Every round the chain gets longer.',
  'Как играть в CubeBuilder?':
    'How do I play CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'The slab moves sideways and a tap drops it. Whatever hangs over falls away, and the slab gets narrower. Miss the tower and it is over.',
  'Что показывает строка курсов?':
    'What does the ticker show?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Thirty coins with their price and the daily change. The data comes through our server, which holds a half-minute cache. The strip does not crawl: a whole number of cells fits the screen and they change every few seconds.',
  'Что значит число кубов в шапке?':
    'What does the cube count in the header mean?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'How many cubes are in your world right now, the ones you see in front of you. Not the total number of cubes on the platform.',
  'Можно ли войти вторым аккаунтом?':
    'Can I sign in with a second account?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Yes. Your account menu → Add an account: the current key stays in the list, and you can switch back to it with one tap from the same menu. Up to eight are remembered.',
  'Зачем «Сохранить» в окне игры?':
    'What is Save for in the game window?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'It remembers the object shape, the character, the gestures and the size. Next time you come in, everything is where you left it.',
  'Чем режим отличается от толчка?':
    'How is a mode different from a push?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'A mode holds until you switch it off with a second tap, and it stays lit. A push fires once and does not light up; it only keeps a thin mark saying it was pressed last.',
  'Почему кубы больше не исчезают?':
    'Why do the cubes no longer disappear?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'The demo cubes in the showcase used to have short lives, five and fifteen minutes. Now they get at least half a day, and they are restarted before they run out. Real cubes live exactly as long as they were given when created.',
  'Как сделать фото прямо в чат?':
    'How do I take a photo straight into a chat?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'The paperclip → Camera opens our own capture. A tap takes a photo, a long press records video of up to a minute. The gallery is the neighbouring item, Photo or video.',
  'Что такое галерея переписки?':
    'What is the chat gallery?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'The magnifier in a chat header opens the search and a shelf above it: photos, videos, audio and links from that chat. It is gathered from the messages themselves and nothing goes anywhere.',
  'Как удалить сразу несколько сообщений?':
    'How do I delete several messages at once?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'A long press on a message turns on selection, then you tick the ones you want and press Delete in the bottom bar. Up to a hundred at a time.',
  'Можно ли изменить своё сообщение?':
    'Can I edit my own message?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Yes, your own and only text ones: the message menu → Edit. An “edited” mark appears next to it. The chat does not close while you do it.',
  'Что такое сторис?':
    'What are stories?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Short posts that last a day, above the list of chats: a photo or a video of up to a minute. They are watched one after another and disappear by themselves after a day.',
  'Сколько фото можно в группу?':
    'How many photos can go in a group?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Up to seven photos, or one video of up to a minute. Plus an icon from the set and tags under the description.',
  'Что такое теги группы?':
    'What are group tags?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'A few words separated by commas, by which the group is found in search.',
  'Видно ли участников группы?':
    'Are group members visible?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'The owner decides when creating it: the member list can be shown to everyone or kept visible to the owner alone.',
  'Почему поле ссылки на видео убрали?':
    'Why was the video link field removed?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Someone else\'s link broke when it was deleted at the other end, and the platform could not answer for that. A video is uploaded as a file into our own storage.',
  'Сколько длится видео в посте?':
    'How long can a video in a post be?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'For now a file of up to 50 MB. On a bigger server there will be steps: 15 seconds, a minute, three minutes and fifteen.',
  'Что делает кнопка «Чаевые автору»?':
    'What does the Tip the author button do?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'It transfers CUBE from your balance to the author of the post in full, with no share for the platform. The amount is 1, 5, 10, 25 or your own.',
  'Как пожаловаться на видео?':
    'How do I report a video?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'The three dots under the video → Report: you pick a reason and can add your own words. It goes to a human reviewer.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'How do I share a post?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'The three dots under the video → Share. You get a link you can send to anyone.',
  'Куда девается «Сохранить»?':
    'Where does Save put things?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'Into your profile, onto the saved shelf, under the bookmark icon below the profile tabs.',
  'Что видно в моём профиле?':
    'What is visible in my profile?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'Two tabs: Shorts for your short videos, Posts for everything else. Tapping a card opens it just as in the feed. Edit and delete are visible only to the author.',
  'Как изменить профиль?':
    'How do I edit my profile?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'The pencil button in your own profile: name, @username, description, account type, status, links and address.',
  'Чем бизнес-аккаунт отличается?':
    'How is a business account different?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Public means everyone sees you. Hidden means your name and avatar are hidden from other people. Business adds a description of your business, links and an address.',
  'Что показывает «онлайн» в шапке?':
    'What does “online” in the header show?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'How many people are on the platform right now according to the server. It refreshes every half minute.',
  'Закрывается ли игра вместе с эфиром?':
    'Does the game close together with the stream?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Yes. If the stream had cubes in it, the game switches itself off when the stream ends; otherwise the objects kept flying over an empty map.',
  'Есть ли смайлы в эфире?':
    'Are there emoji in a stream?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Yes, the emoji button next to the input bar holds the whole shared collection, the same one as in chats.',
  'Что такое «Все вопросы»?':
    'What is All questions?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'The helper\'s full reference: more than a hundred questions with answers, sorted into sections, with a search by title.',
  'Куда делась кнопка NET?':
    'Where did the NET button go?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'It was removed. The platform does not search the wider internet, and the button promised that it did. The helper answers about the platform and finds cubes, people, groups and streams.',
  'Почему звук повторялся дважды?':
    'Why did the sound repeat twice?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'Two different pieces of code were speaking and neither cut the other off. Now every phrase cancels the previous one, and the same text is not repeated twice in a row.',
  'Как выключить голос совсем?':
    'How do I switch voice off completely?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'On the Voice commands page there is a switch between answering aloud and answering silently. It now switches it off for real: before, it only governed one entry point and the voice went around it.',
  'Что хранится только в моём браузере?':
    'What is stored only in my browser?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Game records, the cube game settings, the chosen language, the theme and the wallpaper, and the list of your own accounts. None of that goes to the server.',
  'Почему просят подтвердить удаление?':
    'Why am I asked to confirm a deletion?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Because it cannot be undone. In chats you are also asked whose copy to remove, yours only or everyone\'s.',
  'Что такое «У всех» при удалении?':
    'What does “For everyone” mean when deleting?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '“For me” hides the message from your own screen. “For everyone” asks the server to remove it from the other person as well.',
  'Сколько живёт сообщение с таймером?':
    'How long does a timed message live?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'As long as you chose: five minutes, an hour, a day, a week or forever. The ∞ button next to the input bar.',
  'Как переслать сообщение?':
    'How do I forward a message?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'The message menu → Forward. You choose who to.',
  'Что делает «В избранное»?':
    'What does Save to favourites do?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'It puts the message into Saved, your own notebook with notes and kept things.',
  'Как найти сообщение в переписке?':
    'How do I find a message in a chat?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'The magnifier in the chat header: it searches the text and the arrows jump between matches. The shelf with photos, videos, audio and links is in the same place.',
  'Что такое «Пригласить в группу»?':
    'What is Invite to the group?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'A link from the group information: whoever opens it joins the group.',
  'Можно ли выйти из группы?':
    'Can I leave a group?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Yes, with a button in the group information. If the owner leaves, the group itself is not deleted.',
  'Сколько форм у предметов?':
    'How many shapes do the objects have?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Twenty, plus your own picture or video on top of them, and the mixed-up mode.',
  'Что такое шопинг?':
    'What is shopping?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'The second section of the marketplace, for things: sixteen categories, a card with the brand and up to twenty photos, and a spinning figure with the brand name. Payment and delivery are between people.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Ask in words: for example “how do I earn” or “find the cube Art”.',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'What should I look for? Write something like “find the cube Art” or “@anna”.',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'I have no answer about “{что}”. What I know is the platform: CUBE and rewards, limits, the swap, the wallet, keys, signals, cubes and groups, the cube game, streams, appearance and voice commands.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Rewards come in CUBE once a day on Silver and Gold; on VIP they are practice only: an active day online, your posts and comments from 10,000 views, invited friends who paid for a subscription, and bonuses for a week, a month and a year in a row. Exact rates are in “Earn”.",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "New chats 20, posts 50, comments 50, likes 500, follows 500. Views cannot be inflated at all. The count runs by UTC days: hit a limit and the action simply isn’t counted, there is no penalty.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Through the swap: you exchange earned CUBE for crypto and enter your address. From $5 per request, up to $2000 a day; the network fee is paid by the recipient. We check by hand and send, usually within a working day. There are no dollar payouts to a card.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP is free: 3 cubes, feed, games, chats and groups. Silver is 14 CUBE a month: 11 cubes, signals, market, streams and CUBE rewards. Gold is 30 CUBE a month: 33 cubes and everything at once.",
  "Что даёт подписка?":
    "What does a subscription give?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver and Gold unlock real CUBE rewards (on VIP they are practice only), signals, the market, streams and more cubes. You can move from Silver to Gold right away: the rest of Silver turns into Gold days. From Gold to Silver only when Gold ends.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Reactions show the author that you liked the post. They don’t earn CUBE: posts and comments are paid from 10,000 views. You can give up to 500 likes a day.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Thirty gifts, from a Rose for 1 CUBE to a Legend Cube for 1000. Half of a gift’s price goes to the host, half stays with the platform.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "No. Games give points and a personal record, kept in your browser. CUBE is credited by the server for activity and views: drawing coins in the browser would be a lie.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "What's new in the Games window?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Six tabs: Games, Apps, Art, Music, New and Mine. Games and apps are made by people themselves, artists post their works in Art, and musicians post beats and songs in Music. The plus in the header creates something new for the tab you are on.",
  "Игры, арт и музыка":
    "Games, art and music",
  "Как сделать свою игру или приложение?":
    "How do I make my own game or app?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Games window, plus in the header, Create project. Choose a game or an app, give it a name, a description, an icon and a colour. Add files in JavaScript, Python or HTML and mark the main one with a star. Run starts the project right there, Check runs the code through the rules and AI, and the tick publishes it.",
  "Безопасно ли запускать чужие игры?":
    "Is it safe to run other people's games?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Yes. A game runs in a closed sandbox and cannot reach your account, wallet, chats or the internet. Before release a machine checks the code: mining, stealing keys and passwords and attempts to break out of the game are not let through.",
  "Как игра попадает в общий магазин?":
    "How does a game get into the main store?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "First it sits in New. It moves to the store once it has 3 likes and at least 70% good ratings. 5 reports from different people hide the game: only the author sees it until they fix it and pass the check again.",
  "Сколько можно выкладывать в сутки?":
    "How much can I publish per day?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Games and apps, works in Art and tracks in Music: 1 each on Vip, 3 each on Silver, 5 each on Gold per day. The count runs by UTC days and resets at midnight.",
  "Что такое раздел «Арт»?":
    "What is the Art section?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "A tab in the Games window for artists: works as tiles and the New, Popular, Mine and Drafts collections. Every work has a like, a tip, a gift and Remix.",
  "Как нарисовать и выложить работу?":
    "How do I draw and post a work?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "On the Art tab press the plus: a canvas opens with brushes, layers, a palette, an eraser, fill, undo and pen pressure. You can also upload a ready picture, GIF or animation. Drafts are kept only in this browser and never go to the server.",
  "Что делает «Повторить»?":
    "What does Remix do?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "It opens your own version of someone else's work: in Art a canvas over that picture, in Music the studio with that track's beat.",
  "Что такое раздел «Музыка»?":
    "What is the Music section?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "A tab in the Games window with authors' beats and songs: All, Beats, Songs, New, Liked and Mine. You can listen to a track, like it, send a tip or a gift, add it to your player or download it.",
  "Как сделать минус или песню?":
    "How do I make a beat or a song?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "On the Music tab press the plus: the studio opens. 4×4 pads for drums, bass, chords and voice, a 16-step beat grid with eight patterns, a two-octave piano, a song sheet to record your voice over the beat with effects or under your own mp3, and a sound sheet for tempo and track volume. The draft saves itself, and the tick mixes the track to mp3 or wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Who can send an author a tip or a gift?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Anyone, on Vip too: no plan is needed for that. Games, apps, works and tracks all have Tip and Gift buttons.",
  "Играет ли музыка при переходе между разделами?":
    "Does music keep playing when I switch sections?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Yes. The song continues on the new page from the same second, with a short pause while the page loads. The STOP button or the cross stops it for good.",
  "Что такое соцсети в кубе?":
    "What are socials in the cube?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "The Socials button with a globe in the world bar. Pick a platform, add a channel link with +, and then watch it right in the cube. You can post from the cube only to your own Telegram channels where the CubeWorld bot is an admin. Private channels are not supported.",
  "Соцсети, смайлы и чаты":
    "Socials, emoji and chats",
  "Какие соцсети открыты на моём тарифе?":
    "Which socials are open on my plan?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "On Vip: Instagram, Telegram, VK and YouTube. Silver and Gold open all 23 platforms: also Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky and more.",
  "Где GIF, стикеры и мемы?":
    "Where are GIFs, stickers and memes?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "The 🙂 button in the bottom right corner of any field where you write text: posts, descriptions, About me and others. It has emoji, GIFs, stickers, memes and avatars. Code fields don't have it on purpose: an emoji would break the code.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Can I forward a message to my Saved?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Yes. In the Forward window the first row is always Saved, your personal notebook.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "My avatar",
  "Что такое «Мой аватар»?":
    "What is “My avatar”?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Your figure made of cubes. You choose a body and dress it: the 84 wardrobe items are free, items from Collectibles and from creators can be bought, and you can make your own item.",
  "Где открыть «Мой аватар»?":
    "Where do I open “My avatar”?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "The Games window, the first icon with a little person in the row of tabs. The window “Me in the virtual world” opens: the figure on the left, the wardrobe on the right.",
  "Как одеть аватара?":
    "How do I dress my avatar?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Pick a wardrobe section and tap an item: it is on. Tap it again: it is off. One place holds one item. A worn item has paints and Custom color.",
  "Как поменять тело, кожу, глаза и лицо?":
    "How do I change the body, skin, eyes and face?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "The Body section: a male or female character, 11 skin colors, 7 eye colors, 6 facial expressions and Blush.",
  "Что делают кубик и «Начать заново»?":
    "What do the cube and Start over do?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "The cube at the top builds a random look from the wardrobe items. Start over brings back the default look.",
  "Сохраняется ли мой аватар?":
    "Is my avatar saved?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Yes, by itself, on every change. The look is kept both in the browser and on the server, so your avatar is the same on your phone and your computer.",
  "Сколько вещей в шкафу и они бесплатные?":
    "How many items are in the wardrobe, and are they free?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 items in eight sections: hair, hats, face, top, bottom, shoes, accessories and in hands. All are free and fit both the male and the female character.",
  "Что такое «Коллекции»?":
    "What are Collectibles?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "A section before From creators: 30 lines of 28 items, 840 paid items in all. Ranks from Mini to Mythic, prices from 0.2 to 10,000 CUBE. The money goes to the platform.",
  "Как купить вещь для аватара?":
    "How do I buy an avatar item?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Tap the item, then Try on to see it for free, or Buy for N CUBE. A bought item stays forever and says Bought.",
  "Как создать свою вещь?":
    "How do I create my own item?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "From creators, Create an item. Choose a base, main color, second color and pattern, draw a 10×10 badge, give it a name and a price. Wear it myself keeps it to you; Publish to the shop shows it to everyone.",
  "Как поставить цену своей вещи?":
    "How do I set a price for my item?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "When publishing, choose Free or For CUBE, from 1 to 100,000. Later the coin button on the card in the Mine tab changes the price.",
  "Сколько вещей можно выкладывать в сутки?":
    "How many items can I publish a day?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 items a day. The count runs by UTC days and resets at midnight.",
  "Кому идут деньги за вещи?":
    "Who gets the money for items?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "For items from creators, half and half: half to the creator, half to the platform. Same for gifts for items. Tips for an item reach the creator in full. For Collectibles everything goes to the platform.",
  "Что будет, если на вещь пожалуются?":
    "What happens if an item is reported?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 reports from different people hide the item: only the creator sees it. You can delete your own item with the bin button.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Stories and music",
  "Цены у авторов":
    "Author prices",
  "Карта миссий":
    "Mission map",
  "Дух":
    "Spirit",
  "Как сделать историю?":
    "How do I make a story?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Tap the plus in the stories bar or say “story”. A full-screen 9:16 frame opens: on the right “Text”, “Stickers”, “Audio”, “Mention”, “Draw”, “Download”, at the bottom a caption, “Your story” or “Close friends” and an arrow. A story lives for one day.",
  "Как добавить музыку к истории?":
    "How do I add music to a story?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "The “Audio” button: search and moods, and a slider to pick the segment. You don't have to search: a track is picked to match the colors of the photo. “No music” removes it.",
  "Что такое «Близкие друзья»?":
    "What is “Close friends”?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "A story only for people on your list. The first time, the button asks you to choose people; after that use “Edit list”. For them the story has a “Close friends” label and a green ring.",
  "Как отметить человека в истории?":
    "How do I tag someone in a story?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "The “Mention” button, up to ten tags per story. A viewer taps the tag and goes to that person.",
  "Можно ли сохранить свою историю себе?":
    "Can I save my story for myself?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Yes, the “Download” button in the editor saves the finished frame to your device.",
  "Как добавить музыку к посту или шорту?":
    "How do I add music to a post or a short?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "When creating a post or a short, use the “Music” button, the same window as for stories. In the feed the track plays together with the post.",
  "Можно ли продавать свою игру, арт или трек?":
    "Can I sell my game, art or track?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Yes. When publishing, choose “Free” or “For CUBE”, from 1 to 100,000. No plan is needed, it works on Vip too.",
  "Почему работа размыта или не играет?":
    "Why is a work blurred or not playing?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "It is a paid work. Art is blurred until bought, a track has its sound locked, a game does not start. The “Buy for N CUBE” button opens it to you for good.",
  "Как поменять цену своей работы?":
    "How do I change the price of my work?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Art and tracks: with the price button in your work's window. Games and apps: in the editor. Anyone who already bought it keeps it.",
  "Кому идут деньги за покупку работы?":
    "Who gets the money when a work is bought?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Half and half: half to the author, half to the platform. Gifts for works are split the same way. Tips reach the author in full.",
  "Что такое карта миссий?":
    "What is the mission map?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "A step-by-step introduction to CubeWorld, like playing through a game: 125 planet levels in 25 zones, from your key to the rank “Mind and Spirit of CubeWorld”. Each level has an explanation and a “Start” button that takes you straight there.",
  "Где открыть карту миссий?":
    "Where do I open the mission map?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "The rocket on the title page, the rocket in the world between the globe and “Games”, the section header, the spirit's menu or the voice command “missions”. After you get a key, the map opens by itself.",
  "Как засчитывается уровень?":
    "How is a level counted?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "The server sees the actual deed: a post, a group, a stream, a track. Introduction levels count once you look in through “Start”, lessons with “Got it”. Things you did earlier count by themselves.",
  "Можно ли пропустить уровень?":
    "Can I skip a level?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Yes, “Skip, I know this”. The path moves on, but a skip gives no experience and no gold. Do the deed later and the level counts.",
  "Какие есть звания?":
    "What ranks are there?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Spark from 0 levels, Guest from 5, Spirit from 15, Resident from 30, Master from 45, Creator from 60, Star from 75, Legend from 90. All 125 levels give the rank “Mind and Spirit of CubeWorld”.",
  "Что значит «Портфолио: лицо или аноним»?":
    "What does “Portfolio: face or anonymous” mean?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "This is you as a person. Put a photo or video in your profile so people recognise you, or press “Stay anonymous”. Either way counts the level.",
  "Что за уровень «Тренажёр Kvarc»?":
    "What is the “Kvarc trainer” level?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc is a crypto exchange simulator in “Earn”. Open it and go through its tutorial; from there it guides you itself.",
  "Что такое дух?":
    "What is the spirit?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "It is your guardian angel. Your avatar inside a glass shape. It flies across every page and above windows, and a tap opens its menu. A guest without a key sees it on the title page.",
  "Как поменять форму духа?":
    "How do I change the spirit's shape?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Spirit menu → “Color and transparency”. There are 20 shapes in a slider, from cube and ball to heart and lightning. Inside, “My avatar inside” or “Just light”.",
  "Как поменять цвет и прозрачность духа?":
    "How do I change the spirit's color and transparency?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Spirit menu → “Color and transparency”, two sliders, “Done”. The choice is stored on the server too, so your spirit is the same on another device.",
  "Как передвинуть духа?":
    "How do I move the spirit?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Drag it with a finger or the mouse anywhere. The spot is remembered.",
  "Что в меню духа?":
    "What is in the spirit's menu?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Tap the spirit: “Mission map”, “Dress your avatar”, “Color and transparency”, “Portfolio”, “Music”, “Hide spirit”. A guest can use the map, the color and the music.",
  "Как спрятать или вернуть духа?":
    "How do I hide or bring back the spirit?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "“Hide spirit” in its menu. To bring it back, open the mission map, tap the spirit at the top and choose “Let it fly”.",
  "Что за иконка аватара в профиле?":
    "What is the avatar icon in a profile?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "The first icon in the profile header. It opens the person's 3D figure, which you can spin. In your own profile it has an “Edit avatar” button.",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Can I give someone a tip or a gift just because?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Yes: in someone's profile, avatar icon → “Tip” or “Gift”. Not for a post or a work, just because. A tip reaches the person in full, a gift is split half and half with the platform.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "How do I put my avatar in “Dances with cubes”?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "“Dances with cubes” → “Character” → the first tile, “My avatar”. It stands in the middle of the world instead of the panda, with the cubes flying around. Pet, tickle, hit, gestures, your own actions and voice all work, and it is visible in 2D, 3D and on a live stream.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Sends CUBE to the author. A tip is a personal payment: it reaches the author in full, the platform takes nothing from it. Amount 1, 5, 10, 25 or your own.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "How do I write to a friend by voice?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Switch the microphone on and say “open chat with …” with your friend’s name, then “write to …” and the text. The text goes into the field and is sent only by the separate word “send”. The word “cancel” erases it. Names are understood in both Latin and Cyrillic letters.",
  "Как стереть текст голосом?":
    "How do I erase text by voice?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "This works in chats, groups and “Saved”. “clear text” empties the field, “delete last word” removes one word, “restore text” brings back what was erased. Messages already sent are never deleted by voice. To write to yourself, say “write to favorites” and the text.",
  "Как писать в группу голосом?":
    "How do I write to a group by voice?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Say “open group …” with the name of your group, or “write to group …”, the name and the text. The separate word “send” sends it.",
  "Как создавать голосом арты, товары и посты?":
    "How do I create art, products and posts by voice?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Open the creation window and say the field label and the value: “title …”, “description …”, “price 50”. Buttons are pressed by their names, and the canvas understands colours too. The separate word “done” publishes. Money and deletion are never confirmed by voice, only with your finger.",
  "Как искать голосом?":
    "How do I search by voice?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Say “find” and what you need. On the marketplace page this searches the products.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Almost everything works by voice: sections, chats, groups, forms, search, the game with cubes. The full list is on the Voice commands page: open it from Appearance or say “voice commands”. The switch between answering aloud and silently is there too.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "In all 33 languages of the app. The speech language is chosen on the commands page and in Appearance; until you choose, it is the same as the app language.",
});
