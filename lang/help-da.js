/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-da.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('da', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Opslag, videoer og runde klip. Herfra åbnes både kommentarerne og reaktionerne.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Personlige samtaler, talebeskeder og runde videoer, det gemte.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Offentlige fællesskaber: fælles chat, strøm af begivenheder, medlemmer.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Handelssignaler: retning, indgang, mål og stop. Prisen følger serveren selv.',
  'Объявления и обмен между людьми.':
    'Annoncer og bytte mellem mennesker.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Satserne for belønninger, swappen og alt, der giver CUBE.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Din saldo i CUBE, indbetalinger, udbetalinger og historik.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'Hvad der sker med dine kuber og opslag, i tal.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE er platformens interne valuta. Serveren tilskriver den en gang om dagen for aktivitet: en aktiv dag, egne opslag og kommentarer, dem du har inviteret. Inde i swappen er prisen på CUBE fast: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'Serveren gør belønningerne op en gang om dagen. Det, der tæller: en aktiv dag online, egne opslag og kommentarer fra 10 tusind visninger, inviterede, der har betalt for abonnement, og bonusser for en uge, en måned og et år i træk. De præcise satser er altid friske i afsnittet Tjen.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'For at intet skal kunne pustes op med snyd holder serveren daglige grænser: 20 nye chats, 500 likes, 50 kommentarer, 500 følgninger. Visninger kan slet ikke pustes op, de tæller kun fra ægte visninger. Hvor meget der er tilbage i dag, kan du se i Tjen.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'Swappen veksler krypto til CUBE og tilbage: 16 valutaer og deres netværk, kursen tages i det øjeblik, anmodningen laves, CUBE regnes til $0.50. Indbetalinger og udbetalinger går gennem en betalingsudbyder; børsnøgler eller tegnebogsnøgler tager vi ikke imod og gemmer ikke. Kun det, du har tjent, kan tages ud, ikke det, der er givet i gave.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'Tegnebogen viser saldoen i CUBE, historikken og knapperne til indbetaling og udbetaling. Indbetaling og udbetaling sker gennem swappen.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Nøglen åbner muligheder: Free er grundlaget, Silver er udvidet, Gold giver flere kuber og statistik. Nøgler købes med CUBE. Premium-abonnementet giver en andel af belønningspuljen efter dit bidrag i måneden.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'Et signal er retning, indgangspunkt, mål og stop. Serveren følger prisen selv og lukker signalet ved målet eller ved stoppet. Børsnøgler beder vi ikke om: du handler selv, med dit eget.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'En reaktion under et opslag giver forfatteren CUBE. Om dagen kan der gives op til 500 likes, længere end det tæller serveren dem simpelt hen ikke.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'En kube er dit eget rum: chat, strøm, private rum og en livstimer. Den laves med «+» i verdenen. Folk inviterer du med et link eller med kubens nøgle.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'En kube er en egen verden inde i platformen: eget navn, forside, chat, strøm og levetid. Kuber er synlige på kortet, du kan gå mellem dem og gå ind i dem.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Grupper er offentlige fællesskaber: fælles chat, strøm af begivenheder og en liste over medlemmer. Din egen kan du lave i afsnittet Grupper.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'Spillet med kuberne åbnes med en knap på kortet. Handlingerne deles i stød (sprængning, kast, opkast, fyrværkeri, kaos) og tilstande (fald eller vægtløshed, det ene eller det andet, magnet, hvirvel, frysning). Tilstande lægges sammen og holder, indtil du slukker dem. Alt det virker med knap, med gestus foran kameraet og med stemmen.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'I spillet kan du tænde gestusserne: en bevægelse til siden er et kast, opad et opkast, nedad et fald, håndfladen frem en sprængning, en cirkel en hvirvel, og begge hænder kaos. Billedet fra kameraet går ingen steder, alt regnes ud på din egen enhed.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Genstandene er ikke kun kuber: krystal, trekant, oktaeder, kugle, pyramide, prisme, stjerne, ikosaeder, ring, dollar, euro, yuan. Du kan lægge dit eget billede eller din egen video på op til 15 sekunder ind; en lodret 9:16 beskæres fra midten til et kvadrat.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'I spillet er der otte figurer: kat, nabo, hund, robot, spøgelse, panda, frø og rumvæsen. Du kan klappe dem, kilde dem og ryste dem, og de svarer med stemme og bevægelse. Din egen handling tilføjer du med en knap: navn, kommando, beskrivelse og hvad den gøres med (hånden, foden, hovedet eller hele kroppen).',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Udseendet ændrer vinduernes farve og gennemsigtighed: Farve 1 er titlerne og linjerne, Farve 2 er selve vinduet, Farve 3 er forsiden og rammen i profilen. Baggrundene til chatterne vælges på samme sted, egne lægges ind i 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Med stemmen virker næsten alt: afsnittene, spillet, formerne, figurerne, over halvfems kommandoer. Hele listen på alle tyve sprog er på siden Stemmekommandoer: den åbnes fra Udseende eller ved at sige «stemmekommandoer». Omskifteren mellem svar højt og svar stille er der også.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Dokumenterne åbnes fra kontomenuen → Dokumenter. De er syv: vilkårene, privatlivspolitikken, fællesskabets regler, belønninger og grænser, swap og betalinger, abonnement og nøgler, kamera og mikrofon. Det går med stemmen også, sig «dokumenter».',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Inviter en ven med dit link: når vennen fylder op for første gang, får I begge en CUBE-bonus, og når vennen betaler for et abonnement, får du også CUBE. Bonussen gælder, hvis du selv har fyldt op mindst én gang. Linket findes under »Henvisninger« og under knappen »Inviter en ven«.",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'Profilen er dit udstillingsvindue: forside, beskrivelse og arbejder. Udseendet af forsiden og rammen ændres med Farve 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Statistikken viser, hvad der sker med dine kuber og opslag: visninger, reaktioner, strømmen af mennesker.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'I profilen kan du skjule navn og billede, i stedet kommer et anonymt nummer. Men det skjuler dig for andre mennesker, ikke for serveren: IP-adressen på en forbindelse ser hvert websted på internettet, og vores også. Noget, der skjuler IP-adressen, findes ikke i appen.',
  'Маркетплейс: объявления и обмен между людьми.':
    'Markedet er annoncer og bytte mellem mennesker.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Opslag, kommentarer, annoncer, navne og beskrivelser bliver tjekket. Det, der er klart forbudt, bliver ikke udgivet, det tvivlsomme går til et menneske. Markedet rører det tjek ikke.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Hej. Jeg er platformens hjælper: jeg svarer om kuber, belønninger, tegnebogen, spillet og indstillingerne, og jeg finder også kuber, mennesker og grupper. Spørg mig med ord, for eksempel «hvordan tjener jeg», «find kuben Art», «hvem er @anna». For resten af verden er der NET-fanen ved siden af.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE og penge',
  'Что такое CUBE?':
    'Hvad er CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE er platformens interne point. Serveren tilskriver dem en gang om dagen for aktivitet. Inde i swappen er prisen fast: 1 CUBE = $0.50. Det er ikke et værdipapir og ikke et løfte om indtægt.',
  'Как заработать?':
    'Hvordan tjener jeg?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Serveren tæller og gør dagen op en gang per 24 timer: en aktiv dag online, egne opslag og kommentarer fra 10 tusind visninger, reaktioner under dine opslag, inviterede, der har betalt for abonnement, og bonusser for en uge, en måned og et år i træk. De præcise satser er i Tjen.',
  'Какие лимиты в сутки?':
    'Hvilke daglige grænser er der?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 nye chats, 500 likes, 50 kommentarer, 500 følgninger. Visninger kan slet ikke pustes op. Tællingen går på UTC-døgn; når du grænsen, tæller handlingen simpelt hen ikke, og nogen straf for det findes ikke.',
  'Что считается накруткой?':
    'Hvad regnes som snyd?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Bunker af konti, automatiske likes og følgninger, købte visninger, aftaler om gensidige reaktioner. Belønninger, der er fået på den måde, bliver taget tilbage.',
  'Как работает свайп?':
    'Hvordan virker swappen?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'Swappen veksler krypto til CUBE og tilbage: 16 valutaer og deres netværk. Kryptokursen tages i det øjeblik, anmodningen laves, CUBE regnes til $0.50. Indbetalinger og udbetalinger går gennem en betalingsudbyder.',
  'Как пополнить кошелёк?':
    'Hvordan fylder jeg tegnebogen op?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Gennem swappen: du laver en anmodning, får en adresse og et beløb og sender overførslen fra din egen tegnebog. Det er vigtigt, at valutaen og netværket passer med anmodningen, ellers kan overførslen ikke hentes tilbage.',
  'Как вывести деньги?':
    'Hvordan hæver jeg penge?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'Der laves en udbetalingsanmodning til din adresse, og netværksgebyret betales af modtageren. Vi tjekker og sender i hånden, oftest i løbet af en arbejdsdag.',
  'Почему вывести можно не всё?':
    'Hvorfor kan jeg ikke hæve alt?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Kun det, du har tjent, kan tages ud. CUBE, der er tilskrevet som gave eller bonus, kan bruges inde i platformen men ikke tages ud; ellers havde det været nok at dele gaver ud og veksle dem.',
  'Какие монеты поддерживаются?':
    'Hvilke valutaer understøttes?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 valutaer og deres netværk: BTC, ETH, USDT, USDC, BNB og elleve mere fra toppen efter omsætning. Hele listen med netværkene er i swap-vinduet.',
  'Что если отправил не в ту сеть?':
    'Hvad hvis jeg sendte til det forkerte netværk?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'En overførsel i en blokkæde kan ikke vendes. Skriv til supporten med det samme: nogle gange kan der gøres noget, men det kan ingen love. Derfor skal netværket i anmodningen og i din tegnebog være det samme.',
  'Берёте ли вы ключи от бирж?':
    'Tager I imod børsnøgler?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Nej. Vi beder ikke om og tager ikke imod børsnøgler, seed-fraser eller adgang til din tegnebog. Hvis nogen beder om det på platformens vegne, er det en bedrager.',
  'Платите ли вы налоги за меня?':
    'Betaler I mine skatter?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Nej. Det, du skylder staten, finder du ud af og betaler selv. Vi er ikke nogen skatteagent.',
  'Ключи и подписка':
    'Nøgler og abonnement',
  'Какие бывают ключи?':
    'Hvilke nøgler er der?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free er grundlaget, Silver er udvidet, Gold giver flere kuber og analyse. Nøglen opgraderes med CUBE i nøglebutikken.',
  'Что даёт Premium?':
    'Hvad giver Premium?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'En andel i belønningsfonden, udsendelser, egne signaler, terningeanalyse, oprettelse af filer, salg på markedet, drikkepenge og gaver, flere terninger og mere plads. Hele listen står i «Dokumenter».',
  'Сколько стоит подписка?':
    'Hvad koster abonnementet?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Sølv koster 14 CUBE om måneden eller 120 CUBE om året. Guld 30 CUBE om måneden eller 252 CUBE om året. De præcise tal står altid i abonnementsvinduet.',
  'Как отменить подписку?':
    'Hvordan opsiger jeg abonnementet?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'Når som helst: det løber den periode ud, du har betalt for, og fornyes ikke. Det, der er betalt for den igangværende periode, betales ikke tilbage, undtagen hvor loven kræver det.',
  'Я потерял ключ: что делать?':
    'Jeg har mistet min nøgle, hvad gør jeg?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Den kan ikke hentes tilbage. Vi beder hverken om e-mail eller telefonnummer, så vi har ingen måde at bekræfte, at kontoen er din. Nøglen er kontoen; gem den et sted, hvor du ikke mister den.',
  'Можно ли передать ключ другому?':
    'Kan jeg give min nøgle til en anden?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Det kan du, men alt, der gøres med den, regnes som gjort af dig.',
  'Кубы и группы':
    'Kuber og grupper',
  'Что такое куб?':
    'Hvad er en kube?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'En kube er en egen verden inde i platformen: eget navn, forside, chat, strøm, private rum og levetid. Kuber er synlige på kortet, og du kan gå ind i dem.',
  'Как создать куб?':
    'Hvordan laver jeg en kube?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Med «+» i verdenen eller i Mit univers. Du sætter navn, forside, type og levetid. Folk inviterer du med et link eller med kubens nøgle.',
  'Что такое таймер жизни куба?':
    'Hvad er kubens livstimer?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'En kube lever en bestemt tid og lukker så. Tiden vælges, når du laver den, fra en time til et år.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'Hvad er grupper?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Offentlige fællesskaber: en fælles chat, en strøm af begivenheder og en liste over medlemmer.',
  'Как найти куб или человека?':
    'Hvordan finder jeg en kube eller en person?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Skriv det her: «find kuben Art», «@anna», «fotogruppe». Jeg søger i platformen og viser kort: kuber, mennesker, grupper og udsendelser, der kører lige nu.',
  'Лента и посты':
    'Strøm og opslag',
  'Как выложить пост?':
    'Hvordan udgiver jeg et opslag?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Med opret-knappen i strømmen. Video, billede, titel og beskrivelse er alle tilladt.',
  'Почему пост не опубликовался?':
    'Hvorfor blev mit opslag ikke udgivet?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'Teksten kom ikke gennem tjekket før udgivelse. Beskeden siger grunden: forbudte varer, svindel, trusler og andet. Reglerne er i Dokumenter, og er det en fejl, så skriv til supporten.',
  'Что дают реакции?':
    'Hvad giver reaktionerne?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'En reaktion under et opslag giver forfatteren CUBE. Om dagen kan der gives op til 500 likes.',
  'Как пожаловаться на пост?':
    'Hvordan anmelder jeg et opslag?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Under hvert opslag og hver besked er der en anmeldeknap. En anmeldelse går til et menneske.',
  'Сколько просмотров нужно для начисления?':
    'Hvor mange visninger skal der til for en belønning?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'Fra 10 tusind ægte visninger: egne opslag og kommentarer begynder at give CUBE fra den grænse.',
  'Игра с кубами':
    'Spillet med kuberne',
  'Как играть кубами?':
    'Hvordan spiller man med kuberne?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'Spilleknappen er på kortet. Kuberne flyver inde i vægge og kan ikke komme ud. Handlingerne trykkes med en knap, vises med hånden foran kameraet eller siges højt.',
  'Что такое режимы и толчки?':
    'Hvad er tilstande og stød?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Stød er sprængning, kast, opkast, fyrværkeri og kaos: de går en gang og virker over alt. Tilstande holder, indtil du slukker dem, og de lægges sammen: tyngdekraft (fald ELLER vægtløshed), magnet, hvirvel, frysning.',
  'Как работают жесты рукой?':
    'Hvordan virker håndgestusserne?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'En bevægelse til siden er et kast, opad et opkast, nedad et fald, håndfladen frem en sprængning, en cirkel en hvirvel, begge hænder kaos. Billederne behandles på din egen enhed og går ingen steder.',
  'Какие есть формы?':
    'Hvilke former er der?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Kube, krystal, trekant, oktaeder, kugle, pyramide, prisme, stjerne, ikosaeder, ring, dollar, euro, yuan, og dit eget billede. Plus «blandet», hvor hver genstand har sin egen form.',
  'Как поставить свою картинку?':
    'Hvordan lægger jeg mit eget billede ind?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'I spillet → Genstandens form → feltet «Mit». Kvadratisk er bedst; et lodret 9:16 beskæres fra midten. Tryk på «Mit» igen for at skifte det.',
  'Можно ли поставить видео?':
    'Går det med video?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Det går, op til 15 sekunder. Længere tages ikke imod. Videoen tåler, at siden hentes igen.',
  'Кто такие персонажи?':
    'Hvem er figurerne?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Otte figurer: kat, nabo, hund, robot, spøgelse, panda, frø, rumvæsen. Du kan klappe dem, kilde dem og ryste dem, og de svarer med stemme og bevægelse.',
  'Как добавить своё действие?':
    'Hvordan tilføjer jeg min egen handling?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Med en knap i afsnittet for figurerne: navn, kommando, beskrivelse og hvad den gøres med (hånden, foden, hovedet eller hele kroppen). Selve handlingen vælges blandt seksten færdige effekter.',
  'Как крутятся предметы?':
    'Hvordan roterer genstandene?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Fem tilstande: langs aksen, mod aksen, over toppen, under bunden, og hulter til bulter. Rotationen fra et kast lægges til den valgte tilstand.',
  'Как начать эфир?':
    'Hvordan starter jeg en udsendelse?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'Knappen Udsendelse i strømmen eller stemmekommandoen «udsendelse». Du vælger titel og tilstand, og du er i luften. Seerne får billedet direkte fra dig.',
  'Какие режимы эфира?':
    'Hvilke udsendelsestilstande er der?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Kamera og kuber: scenen oven på kamerabilledet, med gestusserne i gang. Kun kuber: scenen uden kamera. Ren udsendelse: kun kameraet, uden kommentarer, reaktioner og gaver.',
  'Сколько зрителей выдержит эфир?':
    'Hvor mange seere kan en udsendelse holde?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'Billedet går direkte fra den, der sender, til hver seer, så det afhænger af hans forbindelse: på en hjemmelinje ser ti til femten mennesker uden besvær. En større sal kræver en relæserver.',
  'Что такое подарки?':
    'Hvad er gaverne?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Tredive gaver, fra en Rose for 1 CUBE til en Legendekube for 1000. En gave er en overførsel af CUBE til den, der sender, i sin helhed; platformen tager ingenting.',
  'Как закончить эфир?':
    'Hvordan afslutter jeg en udsendelse?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'Knappen Afslut udsendelsen i vinduets titel, synlig i hver tilstand. At lukke vinduet med krydset stopper ikke udsendelsen: den kører, indtil du trykker Afslut.',
  'Голос и языки':
    'Stemme og sprog',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Hvilke stemmekommandoer er der?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Mere end halvfems: afsnit, vinduer, oprettelse, strømmen, spillet, former, figurer, styring. Hele listen med søgning er på siden Stemmekommandoer: kontomenuen → Stemmekommandoer, eller i Udseende, eller sig bare «stemmekommandoer».',
  'На каких языках работает голос?':
    'Hvilke sprog virker stemmen på?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'På tyve: russisk, engelsk (og det indiske), ukrainsk, tysk, fransk (og det canadiske), spansk (og det latinamerikanske), italiensk, portugisisk, polsk, tyrkisk, arabisk (og det fra Golfen), vietnamesisk, kinesisk, japansk, koreansk, hindi. Sproget vælges på kommandosiden og i Udseende.',
  'Как включить микрофон?':
    'Hvordan tænder jeg mikrofonen?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'Mikrofonknappen er i den øverste linje. Trykker du på den, lytter den; trykker du igen, stopper den.',
  'Как выключить озвучку?':
    'Hvordan slukker jeg svarene med stemme?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'På siden Stemmekommandoer er der en omskifter mellem svar højt og svar stille. Stemmen lytter i begge tilfælde; kun svaret er forskelligt.',
  'Куда уходит мой голос?':
    'Hvor går min stemme hen?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Stemmekommandoer genkendes som regel af browseren selv. Chrome og browsere bygget på den sender lyden til Googles servere; sådan er deres genkendelse bygget, og platformen bestemmer ingenting om det. Hvis browseren ikke kan genkende tale, eller dens genkendelse svigter (det sker på iPhone), går lyden i korte stykker gennem vores server til OpenAI, hvor den bliver til tekst. Selve lyden gemmer vi ikke. Passer det dig ikke, så tænd ikke mikrofonen: alt findes med knapper også.',
  'Как поменять тему?':
    'Hvordan skifter jeg tema?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Udseende → Tema: mørkt, lyst, eller Kamera, hvor billedet fra dit kamera er baggrund.',
  'Что такое Цвет 1, 2 и 3?':
    'Hvad er Farve 1, 2 og 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Farve 1 er titlerne, skrivelinjerne og fanerne. Farve 2 er selve vinduet: chattens baggrund og kommentarlisten. Farve 3 er profilens forside og ramme. Hver af dem har sin egen skyder til gennemsigtighed.',
  'Как поставить обои?':
    'Hvordan lægger jeg en baggrund ind?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Udseende → Baggrund: et færdigt sæt eller dit eget billede i 9:16. Farve 2 lægger sig over baggrunden som en tone, og skyderen bestemmer, hvor stærkt.',
  'Правила и безопасность':
    'Regler og sikkerhed',
  'Что нельзя выкладывать?':
    'Hvad må ikke udgives?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Materiale med børn, trusler og opfordringer til vold, opildning til had, svindel, forbudte varer, andres arbejde uden ret til det, at udgive sig for en anden, spam og foregivet aktivitet. I sin helhed i Fællesskabets regler.',
  'Как работает модерация?':
    'Hvordan virker moderationen?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Opslag, kommentarer, gruppebeskeder, navne og beskrivelser tjekkes på serveren før udgivelse. Det, der er klart forbudt, bliver ikke udgivet, det tvivlsomme går til et menneske. Markedet og de personlige samtaler tjekkes ikke.',
  'Виден ли мой IP?':
    'Er min IP synlig?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Ja, serveren ser den, som hvert websted på internettet: uden IP ville den ikke vide, hvor svaret skal sendes. Den skjulte tilstand skjuler dit navn og billede for andre mennesker, men ikke for serveren.',
  'Что вы храните обо мне?':
    'Hvad gemmer I om mig?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'Kontoens nøgle, profilen du selv har udfyldt, dit indhold, de daglige tællere og forbindelsens tekniske data. Hverken e-mail, telefonnummer, adgangskoder eller tegnebogsnøgler.',
  'Куда жаловаться?':
    'Hvor klager jeg?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Om et indhold, med anmeldeknappen under det. Om alt andet, gennem supporten inde i platformen.',
  'Где документы?':
    'Hvor er dokumenterne?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Kontomenuen → Dokumenter. De er syv: vilkårene, privatlivspolitikken, fællesskabets regler, belønninger og grænser, swap og betalinger, abonnement og nøgler, kamera og mikrofon.',
  'Что такое карта?':
    'Hvad er kortet?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'Platformens kort: 177 lande og 1150 byer med ægte koordinater, solens position regnet ud for det aktuelle tidspunkt, natsiden og daggryet præcis der, hvor de er på himlen. Tyve visninger: fra rummet, Jorden om natten, dag og nat, OpenStreetMaps gader, vejret, jordskælvene, tidszonerne, vores kuber og udsendelser. Det åbnes fra kontomenuen eller ved at sige «kort».',
  'Как проложить маршрут на карте?':
    'Hvordan tegner jeg en rute på kortet?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Tryk på begyndelsen på kortet, så på slutningen, og vælg en af tyve veje. Storcirklen og loksodromen, sådan som man virkelig flyver og sejler. Kun over land og kun over vand: en ægte vejsøgning gennem kontinenterne uden et enkelt skridt i det andet element. Langs skyggen og langs lyset: langs natsiden. Forbi kuber, udsendelser og mennesker: gennem vores nåle. Ruten langs gaderne regnes ud af den eksterne maskine OSRM; svarer den ikke, siger vi det.',
  'Видно ли меня на карте?':
    'Er jeg synlig på kortet?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Kun hvis du selv har sat nålen «jeg er her». Den lever en halv time og sletter sig selv, koordinaterne rundes af til kilometeren, allerede før de går til serveren, og «fjern mig fra kortet» sletter posten i stedet for at skjule den. Uden den nål er du slet ikke på kortet.',
  'Есть ли на карте спутник и пробки?':
    'Har kortet satellit og trafik?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Nej. Satellitbilleder og trafik gives af betalte udbydere med en nøgle. Pladsen til de lag er klar: du sætter en nøgle ind, og de tændes. Så længe der ikke er nogen nøgle, siger kortet det lige ud i stedet for at tegne en smuk løgn.',
  'Что такое забег по улице?':
    'Hvad er gadeløbet?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Et spring inde i kortet: førstepersonsvisning, de ægte huse og sving i din egen gade. Du løber selv: stryg til siden for at skifte vognbane, i et kryds for at dreje, opad for at hoppe, nedad for at glide. Du samler kuber og undgår forhindringer og stråler. På vejen møder du andres udsendelser, kuber og udstillingsvinduer. Der er også en rolig gåtur med joystick. Det åbnes fra kontomenuen, fra kortet med knappen Ud på gaden, eller ved at sige «løb».',
  'Откуда берутся дома в забеге?':
    'Hvor kommer husene i løbet fra?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Fra OpenStreetMap: ægte husformer og antal etager, ægte veje med deres bredde og sving. En etage regner vi som tre meter; mangler antallet af etager, tages højden fra husets grundflade. Gadebilleder findes ikke, dem giver betalte udbydere. Er kortserveren travl, siger spillet det ærligt og bygger vores eget kvarter.',
  'Что такое шопинг в маркетплейсе?':
    'Hvad er shoppingen på markedet?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'Markedets andet afsnit, for ting og ikke for filer: seksten kategorier fra tøj til kunst, et kort med mærket, størrelser, farver, egenskaber og op til tyve billeder. På hvert kort roterer en figur med mærkets navn, hvilken som helst af tyve former. Afsnittet rører ikke pengene: betaling og levering sker mellem menneskerne, derfor står der «skriv til sælgeren» og ikke «køb med CUBE».',
  'Игры, чаты и новое':
    'Spil, chats og nyt',
  'Сколько игр в зале?':
    'Hvor mange spil er der i hallen?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Otte, og de kan alle spilles: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. De styres med fingeren og med tastaturet.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Giver spillene CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Nej. Spillene giver point og en personlig rekord, som ligger i din browser. CUBE tilskrives af serveren for visninger og fra den fælles pulje; at præge mønter i en browser ville være en løgn.',
  'Как играть в DataMine?':
    'Hvordan spiller man DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Et felt otte gange otte. Du trykker på et felt og graver dataene frem; tallet viser, hvor mange virusser der er ved siden af. Et langt tryk sætter et flag. Tre liv, så et nyt lag.',
  'Как играть в CipherBreak?':
    'Hvordan spiller man CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Gæt en kode på fire tegn. Efter et forsøg betyder en fyldt ring, at tegnet står på sin plads, en tom, at det er i koden men et andet sted. Otte forsøg.',
  'Как играть в Phantom Escape?':
    'Hvordan spiller man Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Saml fem nøgler og gå ud gennem døren. Spøgelserne jager dig ad den korteste vej, og på hver etage er de flere.',
  'Как играть в Block Trade?':
    'Hvordan spiller man Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'Halvandet minut, med 1000 i hånden. Køb billigere, sælg dyrere. Dit resultat er alt over tusindet.',
  'Как играть в TrustChain?':
    'Hvordan spiller man TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Tryk på blokkene i stigende rækkefølge, mens uret går. En fejl, og kæden brydes. For hver runde bliver kæden længere.',
  'Как играть в CubeBuilder?':
    'Hvordan spiller man CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'Pladen går til siden, og et tryk slipper den. Det, der stikker ud, falder af, og pladen bliver smallere. Rammer du ikke tårnet, er det slut.',
  'Что показывает строка курсов?':
    'Hvad viser kurslinjen?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Tredive valutaer med pris og ændringen for dagen. Dataene kommer gennem vores server, som holder et halvt minut i hukommelsen. Linjen kravler ikke: et helt antal felter går ind på skærmen, og de skiftes med nogle sekunders mellemrum.',
  'Что значит число кубов в шапке?':
    'Hvad betyder antallet af kuber i titlen?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Hvor mange kuber der er i din verden nu, dem du ser foran dig. Ikke det samlede antal kuber i platformen.',
  'Можно ли войти вторым аккаунтом?':
    'Kan jeg logge ind med en anden konto?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Det kan du. Kontomenuen → Tilføj konto: den nuværende nøgle bliver liggende i listen, og du går tilbage til den med et tryk fra samme menu. Op til otte huskes.',
  'Зачем «Сохранить» в окне игры?':
    'Hvad er Gem til i spilvinduet?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Det husker genstandens form, figuren, gestusserne og størrelsen. Næste gang du kommer ind, er alt, hvor du forlod det.',
  'Чем режим отличается от толчка?':
    'Hvordan er en tilstand forskellig fra et stød?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'En tilstand holder, indtil du slukker den med et andet tryk, og den lyser videre. Et stød går en gang og lyser ikke; det efterlader kun et tyndt mærke om, at det blev trykket sidst.',
  'Почему кубы больше не исчезают?':
    'Hvorfor forsvinder kuberne ikke længere?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Udstillingsvinduets visningskuber levede kort, fem og femten minutter. Nu får de mindst et halvt døgn og startes forfra, før de slipper op. Ægte kuber lever præcis så længe, de fik, da de blev lavet.',
  'Как сделать фото прямо в чат?':
    'Hvordan tager jeg et billede direkte i chatten?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'Clipsen → Kamera åbner vores eget kamera. Et tryk tager et billede, et langt tryk optager video i op til et minut. Galleriet er punktet ved siden af, Billede eller video.',
  'Что такое галерея переписки?':
    'Hvad er chattens galleri?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'Lupen i chattens titel åbner søgningen, og over den en hylde: billeder, videoer, lyd og links fra den chat. Den samles fra beskederne selv, og ingenting går nogen steder.',
  'Как удалить сразу несколько сообщений?':
    'Hvordan sletter jeg flere beskeder på én gang?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'Et langt tryk på en besked tænder udvalget, så sætter du flueben ved dem, du vil, og trykker Slet i den nederste linje. Op til hundrede ad gangen.',
  'Можно ли изменить своё сообщение?':
    'Kan jeg rette min egen besked?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Det kan du, dine egne og kun tekstbeskeder: beskedens menu → Rediger. Ved siden af vises mærket «redigeret». Chatten lukkes ikke, mens du gør det.',
  'Что такое сторис?':
    'Hvad er historierne?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Korte opslag, der lever et døgn, over listen med chats: et billede eller en video i op til et minut. De ses én efter én og forsvinder af sig selv efter et døgn.',
  'Сколько фото можно в группу?':
    'Hvor mange billeder er der plads til i en gruppe?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Op til syv billeder, eller én video i op til et minut. Plus et ikon fra sættet og etiketter under beskrivelsen.',
  'Что такое теги группы?':
    'Hvad er gruppens etiketter?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Nogle ord, skilt med kommaer, som gruppen findes med i søgningen.',
  'Видно ли участников группы?':
    'Er gruppens medlemmer synlige?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Ejeren bestemmer, når den laves: medlemslisten kan vises for alle eller blive synlig kun for ejeren.',
  'Почему поле ссылки на видео убрали?':
    'Hvorfor fjernede I feltet til videolink?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Et fremmed link gik i stykker, når det blev slettet i den anden ende, og platformen kunne ikke svare for det. En video lægges op som en fil i vores eget lager.',
  'Сколько длится видео в посте?':
    'Hvor lang kan videoen i et opslag være?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Indtil videre en fil på op til 50 MB. På en større server bliver der trin: 15 sekunder, et minut, tre minutter og femten.',
  'Что делает кнопка «Чаевые автору»?':
    'Hvad gør knappen Drikkepenge til forfatteren?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Den overfører CUBE fra din saldo til opslagets forfatter i sin helhed, uden andel til platformen. Beløbet er 1, 5, 10, 25 eller dit eget.',
  'Как пожаловаться на видео?':
    'Hvordan anmelder jeg en video?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'De tre punkter under videoen → Anmeld: du vælger en grund og kan tilføje dine egne ord. Det går til et levende menneske.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Hvordan deler jeg et opslag?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'De tre punkter under videoen → Del. Du får et link, du kan sende til hvem du vil.',
  'Куда девается «Сохранить»?':
    'Hvor lægger Gem tingene?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'I din profil, på hylden med det gemte, under bogmærkeikonet under profilens faner.',
  'Что видно в моём профиле?':
    'Hvad er synligt i min profil?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'To faner: Shorts til de korte videoer, Opslag til alt andet. Et tryk på et kort åbner det præcis som i strømmen. Rediger og slet ser kun forfatteren.',
  'Как изменить профиль?':
    'Hvordan redigerer jeg min profil?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'Blyantknappen i din egen profil: navn, @brugernavn, beskrivelse, kontotype, status, links og adresse.',
  'Чем бизнес-аккаунт отличается?':
    'Hvordan er en virksomhedskonto forskellig?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Offentlig betyder, at alle ser dig. Skjult betyder, at dit navn og billede er skjult for andre mennesker. Virksomhed tilføjer en beskrivelse af din virksomhed, links og en adresse.',
  'Что показывает «онлайн» в шапке?':
    'Hvad viser «online» i titlen?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Hvor mange mennesker der er i platformen nu ifølge serveren. Det opdateres hvert halve minut.',
  'Закрывается ли игра вместе с эфиром?':
    'Lukkes spillet sammen med udsendelsen?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Ja. Havde udsendelsen kuber i sig, slukker spillet sig selv, når den slutter; ellers ville genstandene flyve over et tomt kort.',
  'Есть ли смайлы в эфире?':
    'Er der emoji i en udsendelse?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Der er, emoji-knappen ved siden af skrivelinjen holder hele det fælles sæt, det samme som i chatterne.',
  'Что такое «Все вопросы»?':
    'Hvad er Alle spørgsmål?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'Hjælperens fuldstændige håndbog: mere end hundrede spørgsmål med svar, sorteret i afsnit, med søgning på titlen.',
  'Куда делась кнопка NET?':
    'Hvor blev NET-knappen af?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'Vi fjernede den. Platformen søger ikke i det store internet, og knappen lovede, at den gjorde det. Hjælperen svarer om platformen og finder kuber, mennesker, grupper og udsendelser.',
  'Почему звук повторялся дважды?':
    'Hvorfor blev lyden gentaget to gange?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'To forskellige stykker kode talte, og ingen af dem afbrød den anden. Nu afbryder hver sætning den forrige, og den samme tekst gentages ikke to gange i træk.',
  'Как выключить голос совсем?':
    'Hvordan slukker jeg stemmen helt?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'På siden Stemmekommandoer er der en omskifter mellem svar højt og svar stille. Nu slukker den for alvor: før styrede den kun én indgang, og stemmen gik rundt om den.',
  'Что хранится только в моём браузере?':
    'Hvad gemmes kun i min browser?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Spillerekorderne, indstillingerne til spillet med kuberne, det valgte sprog, temaet og baggrunden, og listen over dine konti. Ingenting af det går til serveren.',
  'Почему просят подтвердить удаление?':
    'Hvorfor beder I om bekræftelse for en sletning?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Fordi den ikke kan tages tilbage. I chatterne spørger vi også, hvis kopi der skal væk, kun din eller alles.',
  'Что такое «У всех» при удалении?':
    'Hvad betyder «For alle» ved sletning?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '«For mig» skjuler beskeden kun fra din egen skærm. «For alle» beder serveren om at fjerne den hos den anden person også.',
  'Сколько живёт сообщение с таймером?':
    'Hvor længe lever en besked med frist?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'Så længe du har valgt: fem minutter, en time, et døgn, en uge eller for altid. Knappen ∞ ved siden af skrivelinjen.',
  'Как переслать сообщение?':
    'Hvordan videresender jeg en besked?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Beskedens menu → Videresend. Du vælger til hvem.',
  'Что делает «В избранное»?':
    'Hvad gør Gem i favoritter?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Det lægger beskeden i Gemt, din egen notesbog med noter og gemte ting.',
  'Как найти сообщение в переписке?':
    'Hvordan finder jeg en besked i en chat?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'Lupen i chattens titel: den søger i teksten, og pilene hopper mellem fundene. Hylden med billeder, videoer, lyd og links er på samme sted.',
  'Что такое «Пригласить в группу»?':
    'Hvad er Inviter til gruppen?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'Et link fra gruppens oplysninger: den, der åbner det, kommer ind i gruppen.',
  'Можно ли выйти из группы?':
    'Kan jeg gå ud af en gruppe?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Det kan du, med en knap i gruppens oplysninger. Går ejeren ud, slettes selve gruppen ikke.',
  'Сколько форм у предметов?':
    'Hvor mange former har genstandene?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Tyve, plus dit eget billede eller video oven på dem, og tilstanden «blandet».',
  'Что такое шопинг?':
    'Hvad er shoppingen?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'Markedets andet afsnit, for ting: seksten kategorier, et kort med mærket og op til tyve billeder, og en roterende figur med mærkets navn. Betaling og levering sker mellem menneskerne.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Spørg med ord: for eksempel «hvordan tjener jeg» eller «find kuben Art».',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'Hvad skal jeg søge efter? Skriv noget som «find kuben Art» eller «@anna».',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'Om «{что}» har jeg ikke noget svar. Det, jeg kan, er platformen: CUBE og belønninger, grænser, swappen, tegnebogen, nøglerne, signalerne, kuberne og grupperne, spillet med kuberne, udsendelserne, udseendet og stemmekommandoerne.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Belønninger kommer i CUBE én gang i døgnet med Silver og Gold; med VIP er de kun til øvelse: en aktiv dag online, dine opslag og kommentarer fra 10.000 visninger, inviterede, der har betalt abonnement, og bonusser for en uge, en måned og et år i træk. De præcise satser står under »Tjen«.",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Nye chats 20, opslag 50, kommentarer 50, likes 500, følg 500. Visninger kan slet ikke pustes op. Der tælles i UTC-døgn: rammer du grænsen, tæller handlingen bare ikke, der er ingen straf.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Via swappen: du bytter optjente CUBE til krypto og angiver din adresse. Fra 5 $ pr. anmodning, op til 2000 $ i døgnet; netværksgebyret betales af modtageren. Vi tjekker manuelt og sender, som regel inden for en arbejdsdag. Der er ingen dollarudbetalinger til kort.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP er gratis: 3 terninger, feed, spil, chats og grupper. Silver koster 14 CUBE om måneden: 11 terninger, signaler, marked, livestreams og CUBE-belønninger. Gold koster 30 CUBE om måneden: 33 terninger og det hele på én gang.",
  "Что даёт подписка?":
    "Hvad giver et abonnement?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver og Gold åbner for rigtige CUBE-belønninger (med VIP er de til øvelse), signaler, markedet, livestreams og flere terninger. Fra Silver til Gold kan du skifte med det samme: resten af Silver regnes om til Gold-dage. Fra Gold til Silver først når Gold udløber.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Reaktioner viser forfatteren, at du kunne lide opslaget. De giver ikke CUBE: opslag og kommentarer betales fra 10.000 visninger. Du kan give op til 500 likes om dagen.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Tredive gaver, fra Rosen til 1 CUBE til Legende-terningen til 1000. Halvdelen af prisen går til værten, halvdelen bliver hos platformen.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Nej. Spil giver point og en personlig rekord, gemt i din browser. CUBE krediteres af serveren for aktivitet og visninger: at tegne mønter i browseren ville være løgn.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "Hvad er nyt i vinduet Spil?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Seks faner: Spil, Apps, Kunst, Musik, Nyt og Mine. Spil og apps laver folk selv, i Kunst lægger kunstnere deres værker op, og i Musik lægger musikere beats og sange op. Plusset i toppen opretter noget nyt til den fane, du står på.",
  "Игры, арт и музыка":
    "Spil, kunst og musik",
  "Как сделать свою игру или приложение?":
    "Hvordan laver jeg mit eget spil eller min egen app?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Vinduet Spil, plus i toppen, Opret projekt. Vælg spil eller app, giv navn, beskrivelse, ikon og farve. Tilføj filer i JavaScript, Python eller HTML og marker hovedfilen med en stjerne. Kør starter projektet med det samme, Tjek sender koden gennem regler og AI, fluebenet udgiver.",
  "Безопасно ли запускать чужие игры?":
    "Er det sikkert at køre andres spil?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Ja. Et spil kører i en lukket sandkasse og kan ikke nå din konto, tegnebog, chats eller internettet. Før udgivelse tjekker en maskine koden: mining, tyveri af nøgler og adgangskoder og forsøg på at bryde ud af spillet slipper ikke igennem.",
  "Как игра попадает в общий магазин?":
    "Hvordan kommer et spil i den fælles butik?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Først står det under Nyt. Det flytter til butikken, når det har 3 likes og mindst 70 % gode bedømmelser. 5 anmeldelser fra forskellige personer skjuler spillet: kun forfatteren ser det, indtil det er rettet og har bestået tjekket igen.",
  "Сколько можно выкладывать в сутки?":
    "Hvor meget kan jeg udgive om dagen?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Spil og apps, værker i Kunst og numre i Musik: 1 af hver på Vip, 3 på Silver, 5 på Gold om dagen. Der tælles efter UTC-døgn, og det nulstilles ved midnat.",
  "Что такое раздел «Арт»?":
    "Hvad er sektionen Kunst?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "En fane i vinduet Spil for kunstnere: værker som fliser og udvalgene Nyt, Populære, Mine og Kladder. Hvert værk har like, drikkepenge, gave og Remix.",
  "Как нарисовать и выложить работу?":
    "Hvordan tegner og udgiver jeg et værk?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "På fanen Kunst trykker du på plus: et lærred åbner med pensler, lag, palet, viskelæder, udfyldning, fortryd og tryk. Du kan også uploade et færdigt billede, en GIF eller en animation. Kladder gemmes kun i denne browser og sendes ikke til serveren.",
  "Что делает «Повторить»?":
    "Hvad gør Remix?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Den åbner din egen version af en andens værk: i Kunst et lærred oven på billedet, i Musik studiet med nummerets beat.",
  "Что такое раздел «Музыка»?":
    "Hvad er sektionen Musik?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "En fane i vinduet Spil med forfatteres beats og sange: Alle, Beats, Sange, Nyt, Synes godt om og Mine. Et nummer kan du lytte til, like, sende drikkepenge eller en gave, lægge i din afspiller eller downloade.",
  "Как сделать минус или песню?":
    "Hvordan laver jeg et beat eller en sang?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "På fanen Musik trykker du på plus: studiet åbner. 4×4-pads til trommer, bas, akkorder og stemme, et rytmegitter på 16 trin med otte mønstre, et klaver på to oktaver, et sangark til at optage din stemme over beatet med effekter eller til din egen mp3 og et lydark til tempo og sporenes lydstyrke. Kladden gemmer sig selv, fluebenet mikser nummeret til mp3 eller wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Hvem kan sende en forfatter drikkepenge eller en gave?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Alle, også på Vip: det kræver ingen plan. Spil, apps, værker og numre har alle knapperne Drikkepenge og Gave.",
  "Играет ли музыка при переходе между разделами?":
    "Spiller musikken videre, når jeg skifter sektion?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Ja. Sangen fortsætter på den nye side fra samme sekund, med en kort pause mens siden indlæses. STOP-knappen eller krydset stopper den helt.",
  "Что такое соцсети в кубе?":
    "Hvad er sociale medier i kuben?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "Knappen Sociale medier med en globus i verdensbjælken. Du vælger en platform, tilføjer et kanallink med + og ser den derefter direkte i kuben. Du kan kun skrive fra kuben i dine egne Telegram-kanaler, hvor CubeWorld-botten er admin. Private kanaler understøttes ikke.",
  "Соцсети, смайлы и чаты":
    "Sociale medier, emoji og chats",
  "Какие соцсети открыты на моём тарифе?":
    "Hvilke sociale medier er åbne på min plan?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "På Vip Instagram, Telegram, VK og YouTube. Silver og Gold åbner alle 23 platforme: også Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky og flere.",
  "Где GIF, стикеры и мемы?":
    "Hvor er GIF'er, klistermærker og memes?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "Knappen 🙂 nederst til højre i ethvert felt, hvor du skriver: opslag, beskrivelser, Om mig og andre. Der er emoji, GIF'er, klistermærker, memes og avatarer. Kodefelter har den ikke med vilje: en emoji ville ødelægge koden.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Kan jeg videresende en besked til mine Gemte?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Ja. I vinduet Videresend er første række altid Gemte, din personlige notesbog.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Min avatar",
  "Что такое «Мой аватар»?":
    "Hvad er „Min avatar“?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Din figur af klodser. Du vælger en krop og klæder den på: garderobens 84 ting er gratis, ting fra „Samleobjekter“ og fra skabere kan købes, og din egen ting kan du selv lave.",
  "Где открыть «Мой аватар»?":
    "Hvor åbner jeg „Min avatar“?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Vinduet „Spil“, det første ikon med en lille figur i rækken af faner. „Mig i den virtuelle verden“ åbner: figuren til venstre, garderoben til højre.",
  "Как одеть аватара?":
    "Hvordan klæder jeg min avatar på?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Vælg et afsnit i garderoben og tryk på en ting: den er på. Tryk igen: af. Ét sted har én ting. Tingen, du har på, har farver og „Egen farve“.",
  "Как поменять тело, кожу, глаза и лицо?":
    "Hvordan ændrer jeg krop, hud, øjne og ansigt?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Afsnittet „Krop“: mandlig eller kvindelig figur, 11 hudfarver, 7 øjenfarver, 6 ansigtsudtryk og Rouge.",
  "Что делают кубик и «Начать заново»?":
    "Hvad gør klodsen og „Start forfra“?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "Klodsen øverst sætter et tilfældigt look sammen fra garderoben. „Start forfra“ henter standardlooket tilbage.",
  "Сохраняется ли мой аватар?":
    "Bliver min avatar gemt?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Ja, af sig selv, ved hver ændring. Looket ligger i browseren og på serveren, så din avatar er den samme på telefon og computer.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Hvor mange ting er der i garderoben, og er de gratis?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 ting i otte afsnit: hår, huer, ansigt, overdel, underdel, sko, tilbehør og i hænderne. Alle er gratis og passer både til den mandlige og den kvindelige figur.",
  "Что такое «Коллекции»?":
    "Hvad er „Samleobjekter“?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "Et afsnit før „Fra skabere“: 30 serier med 28 ting, 840 betalte. Rang fra Mini til Mytisk, priser fra 0.2 til 10 000 CUBE. Pengene går til platformen.",
  "Как купить вещь для аватара?":
    "Hvordan køber jeg en ting til min avatar?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Tryk på tingen, derefter „Prøv“ for at se den gratis, eller „Køb for N CUBE“. En købt ting bliver for altid og viser „Købt“.",
  "Как создать свою вещь?":
    "Hvordan laver jeg min egen ting?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "„Fra skabere“, „Lav en ting“. Vælg grundform, hovedfarve, anden farve og mønster, tegn et mærke på 10×10, giv navn og pris. „Tag den på“ beholder den til dig, „Udgiv i butikken“ viser den for alle.",
  "Как поставить цену своей вещи?":
    "Hvordan sætter jeg pris på min ting?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "Ved udgivelse vælger du „Gratis“ eller „For CUBE“, fra 1 til 100 000. Senere ændrer mønt-knappen på kortet under fanen „Mine“ prisen.",
  "Сколько вещей можно выкладывать в сутки?":
    "Hvor mange ting kan jeg udgive pr. døgn?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 ting pr. døgn. Der tælles i UTC-døgn, og tælleren nulstilles ved midnat.",
  "Кому идут деньги за вещи?":
    "Hvem får pengene for ting?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "For ting fra skabere halv-halv: halvdelen til skaberen, halvdelen til platformen. Det samme med gaver. Drikkepenge for en ting går fuldt ud til skaberen. For Samleobjekter går alt til platformen.",
  "Что будет, если на вещь пожалуются?":
    "Hvad sker der, hvis en ting bliver anmeldt?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 anmeldelser fra forskellige personer skjuler tingen: kun skaberen ser den. Din egen ting kan du slette med skraldespandsknappen.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Historier og musik",
  "Цены у авторов":
    "Forfatteres priser",
  "Карта миссий":
    "Missionskort",
  "Дух":
    "Ånd",
  "Как сделать историю?":
    "Hvordan laver jeg en historie?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Plusset i historiebjælken eller med stemmen »historie«. Et 9:16-billede åbnes i fuld skærm: til højre »Tekst«, »Klistermærker«, »Lyd«, »Nævn«, »Tegne«, »Hent«, nederst en billedtekst, »Din historie« eller »Nære venner« og en pil. En historie lever et døgn.",
  "Как добавить музыку к истории?":
    "Hvordan lægger jeg musik på en historie?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "Knappen »Lyd«: søgning og stemninger, med en skyder vælger du delen. Du behøver ikke søge, et nummer vælges efter fotoets farver. »Ingen musik« fjerner det.",
  "Что такое «Близкие друзья»?":
    "Hvad er »Nære venner«?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "En historie kun for personer på din liste. Første gang beder knappen dig vælge personer, derefter »Rediger liste«. Hos dem har historien mærket »Nære venner« og en grøn ring.",
  "Как отметить человека в истории?":
    "Hvordan nævner jeg nogen i en historie?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "Knappen »Nævn«, op til ti pr. historie. Den, der ser, trykker på den og kommer til personen.",
  "Можно ли сохранить свою историю себе?":
    "Kan jeg gemme min historie selv?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Ja, knappen »Hent« i editoren gemmer det færdige billede på enheden.",
  "Как добавить музыку к посту или шорту?":
    "Hvordan lægger jeg musik på et opslag eller en short?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "Når du laver et opslag eller en short, knappen »Musik«, samme vindue som ved historier. I strømmen spiller nummeret med opslaget.",
  "Можно ли продавать свою игру, арт или трек?":
    "Kan jeg sælge mit spil, min kunst eller mit nummer?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Ja. Vælg ved udgivelse »Gratis« eller »For CUBE«, fra 1 til 100.000. Der kræves intet abonnement, det virker også med Vip.",
  "Почему работа размыта или не играет?":
    "Hvorfor er et værk sløret eller spiller ikke?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "Det er et betalt værk. Kunst er sløret, indtil den er købt, et nummer har ingen lyd, et spil starter ikke. Knappen »Køb for N CUBE« åbner det for dig for altid.",
  "Как поменять цену своей работы?":
    "Hvordan ændrer jeg prisen på mit værk?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Kunst og numre: med prisknappen i værkets vindue. Spil og apps: i editoren. Den, der allerede har købt, beholder det.",
  "Кому идут деньги за покупку работы?":
    "Hvem får pengene, når et værk købes?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Halvt om halvt: halvdelen til forfatteren, halvdelen til platformen. Gaver til værker deles ens. Drikkepenge går fuldt ud til forfatteren.",
  "Что такое карта миссий?":
    "Hvad er missionskortet?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "En trinvis introduktion til CubeWorld, som at spille et spil igennem: 125 planetniveauer i 25 zoner, fra nøglen til rangtitlen »CubeWorlds Sind og Ånd«. Hvert niveau har en forklaring og en »Start«-knap, der fører dig derhen.",
  "Где открыть карту миссий?":
    "Hvor åbner jeg missionskortet?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "Raketten på forsiden, raketten i verden mellem globussen og »Spil«, toppen af sektionerne, åndens menu eller med stemmen »missioner«. Efter nøglen åbner kortet sig selv.",
  "Как засчитывается уровень?":
    "Hvordan tælles et niveau?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "Serveren ser selve handlingen: et opslag, en gruppe, en udsendelse, et nummer. Introduktionsniveauer tæller, når du har kigget ind via »Start«, lektioner med »Forstået«. Det, du har gjort før, tæller af sig selv.",
  "Можно ли пропустить уровень?":
    "Kan jeg springe et niveau over?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Ja, »Spring over, kender det«. Vejen fortsætter, men uden erfaring og guld. Gør du handlingen senere, tælles niveauet.",
  "Какие есть звания?":
    "Hvilke rangtitler findes der?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Gnist fra 0 niveauer, Gæst fra 5, Ånd fra 15, Beboer fra 30, Mester fra 45, Skaber fra 60, Stjerne fra 75, Legende fra 90. Alle 125 niveauer giver rangtitlen »CubeWorlds Sind og Ånd«.",
  "Что значит «Портфолио: лицо или аноним»?":
    "Hvad betyder »Portfolio: ansigt eller anonym«?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "Det er dig som menneske. Læg et foto eller en video i profilen, så folk kan genkende dig, eller tryk »Forbliv anonym«. Begge veje tæller niveauet.",
  "Что за уровень «Тренажёр Kvarc»?":
    "Hvad er niveauet »Kvarc-træner«?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc er en kryptobørssimulator under »Tjen«. Åbn den og gå gennem introduktionen, så guider den dig selv.",
  "Что такое дух?":
    "Hvad er ånden?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "Den er din skytsengel. Din avatar inde i en glasform. Den flyver over alle sider og over vinduer, et tryk åbner menuen. En gæst uden nøgle ser den på forsiden.",
  "Как поменять форму духа?":
    "Hvordan ændrer jeg åndens form?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Åndens menu → »Farve og gennemsigtighed«. Der er 20 former i en skyder, fra kube og kugle til hjerte og lyn. Indeni »Min avatar indeni« eller »Bare lys«.",
  "Как поменять цвет и прозрачность духа?":
    "Hvordan ændrer jeg åndens farve og gennemsigtighed?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Åndens menu → »Farve og gennemsigtighed«, to skydere, »Færdig«. Valget gemmes også på serveren, ånden er den samme på en anden enhed.",
  "Как передвинуть духа?":
    "Hvordan flytter jeg ånden?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Træk den med fingeren eller musen, hvorhen du vil. Stedet huskes.",
  "Что в меню духа?":
    "Hvad er der i åndens menu?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Tryk på ånden: »Missionskort«, »Klæd avataren på«, »Farve og gennemsigtighed«, »Portefølje«, »Musik«, »Skjul ånden«. En gæst kan bruge kortet, farven og musikken.",
  "Как спрятать или вернуть духа?":
    "Hvordan skjuler jeg ånden eller henter den tilbage?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "»Skjul ånden« i dens menu. Hent tilbage: åbn missionskortet, tryk på ånden øverst og vælg »Lad den flyve«.",
  "Что за иконка аватара в профиле?":
    "Hvad er avatarikonet i en profil?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "Det første ikon i toppen af profilen. Det åbner personens 3D-figur, som du kan dreje. I din egen profil er knappen »Rediger avatar« der.",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Kan jeg give nogen drikkepenge eller en gave bare sådan?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Ja: i en andens profil, avatarikonet → »Drikkepenge« eller »Gave«. Ikke for et opslag eller værk, bare sådan. Drikkepenge går fuldt ud til personen, en gave deles halvt med platformen.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Hvordan sætter jeg min avatar i »Dans med terninger«?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "»Dans med terninger« → »Figur« → første felt »Min avatar«. Den står midt i verden i stedet for pandaen, med terningerne omkring. Ae, kilde, slå, håndbevægelser, egne handlinger og stemme virker, og den ses i 2D, 3D og i udsendelser.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Sender CUBE til forfatteren. Drikkepenge er en personlig betaling: de går fuldt ud til forfatteren, platformen tager intet af dem. Beløb 1, 5, 10, 25 eller dit eget.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Hvordan skriver jeg til en ven med stemmen?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Tænd mikrofonen og sig „åbn chatten med …“ med vennens navn, derefter „skriv til …“ og teksten. Teksten lander i feltet og sendes først med det særskilte ord „send“. Ordet „annuller“ sletter den. Navne forstås med både latinske og kyrilliske bogstaver.",
  "Как стереть текст голосом?":
    "Hvordan sletter jeg tekst med stemmen?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Det virker i chats, grupper og “Gemte”. “ryd teksten” tømmer feltet, “slet det sidste ord” fjerner ét ord, “gendan teksten” henter det slettede tilbage. Beskeder, der allerede er sendt, slettes aldrig med stemmen. Vil du skrive til dig selv, så sig “skriv i favoritter” og teksten.",
  "Как писать в группу голосом?":
    "Hvordan skriver jeg i en gruppe med stemmen?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Sig „åbn gruppen …“ med navnet på din gruppe eller „skriv i gruppen …“, navnet og teksten. Det særskilte ord „send“ sender.",
  "Как создавать голосом арты, товары и посты?":
    "Hvordan laver jeg kunst, varer og opslag med stemmen?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Åbn oprettelsesvinduet og sig feltets navn og værdien: „navn …“, „beskrivelse …“, „pris 50“. Knapper trykkes med deres navn, og lærredet forstår også farver. Det særskilte ord „færdig“ udgiver. Penge og sletning bekræftes aldrig med stemmen, kun med fingeren.",
  "Как искать голосом?":
    "Hvordan søger jeg med stemmen?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Sig „find“ og det, du mangler. På markedssiden søger du varer sådan.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Næsten alt virker med stemmen: sektioner, chats, grupper, formularer, søgning, spillet med terninger. Hele listen er på siden med talekommandoer, som åbnes fra Udseende eller med stemmen. Der vælger du også højt eller stille svar.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "På alle appens 33 sprog. Talesproget vælges på kommandosiden og i Udseende; indtil da er det appens sprog.",
});
