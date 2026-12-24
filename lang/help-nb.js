/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-nb.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('nb', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Innlegg, videoer og runde klipp. Herfra åpnes både kommentarene og reaksjonene.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Personlige samtaler, talemeldinger og runde videoer, det lagrede.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Offentlige fellesskap: felles chat, strøm av hendelser, medlemmer.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Handelssignaler: retning, inngang, mål og stopp. Prisen følger serveren selv.',
  'Объявления и обмен между людьми.':
    'Annonser og bytte mellom folk.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Satsene for belønninger, swappen og alt som gir CUBE.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Saldoen din i CUBE, innskudd, uttak og historikk.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'Hva som skjer med kubene og innleggene dine, i tall.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE er plattformens interne valuta. Serveren godskriver den én gang om dagen for aktivitet: en aktiv dag, egne innlegg og kommentarer, de du har invitert. Inne i swappen er prisen på CUBE fast: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'Serveren gjør opp belønningene én gang om dagen. Det som teller: en aktiv dag på nett, egne innlegg og kommentarer fra 10 tusen visninger, inviterte som har betalt for abonnement, og bonuser for en uke, en måned og et år på rad. De nøyaktige satsene er alltid ferske i avsnittet Tjen.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'For at ingenting skal kunne blåses opp med juks holder serveren daglige grenser: 20 nye chatter, 500 likes, 50 kommentarer, 500 følginger. Visninger kan ikke blåses opp i det hele tatt, de teller bare fra ekte visninger. Hvor mye som er igjen i dag, ser du i Tjen.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'Swappen veksler krypto til CUBE og tilbake: 16 valutaer og nettverkene deres, kursen tas i det øyeblikket forespørselen gjøres, CUBE regnes til $0.50. Innskudd og uttak går gjennom en betalingsleverandør; børsnøkler eller lommeboknøkler tar vi ikke imot og lagrer ikke. Bare det du har tjent kan tas ut, ikke det som er gitt i gave.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'Lommeboken viser saldoen i CUBE, historikken og knappene for innskudd og uttak. Innskudd og uttak skjer gjennom swappen.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Nøkkelen åpner muligheter: Free er grunnlaget, Silver er utvidet, Gold gir flere kuber og statistikk. Nøkler kjøpes med CUBE. Premium-abonnementet gir en andel av belønningspotten etter bidraget ditt i måneden.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'Et signal er retning, inngangspunkt, mål og stopp. Serveren følger prisen selv og lukker signalet ved målet eller ved stoppet. Børsnøkler ber vi ikke om: du handler selv, med ditt eget.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'En reaksjon under et innlegg gir forfatteren CUBE. Per dag kan det gis opptil 500 likes, lenger enn det teller serveren dem rett og slett ikke.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'En kube er ditt eget rom: chat, strøm, private rom og en livstimer. Den lages med «+» i verdenen. Folk inviterer du med en lenke eller med nøkkelen til kuben.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'En kube er en egen verden inne i plattformen: eget navn, forside, chat, strøm og levetid. Kuber er synlige på kartet, du kan gå blant dem og gå inn i dem.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Grupper er offentlige fellesskap: felles chat, strøm av hendelser og en liste over medlemmer. Din egen kan du lage i avsnittet Grupper.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'Spillet med kubene åpnes med en knapp på kartet. Handlingene deles i støt (sprengning, kast, oppkast, fyrverkeri, kaos) og moduser (fall eller vektløshet, det ene eller det andre, magnet, virvel, frysing). Moduser legges sammen og holder til du slår dem av. Alt dette virker med knapp, med gest foran kameraet og med stemmen.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'I spillet kan du slå på gestene: en bevegelse til siden er et kast, oppover et oppkast, nedover et fall, håndflaten fram en sprengning, en sirkel en virvel, og begge hendene kaos. Bildet fra kameraet går ingen steder, alt regnes ut på din egen enhet.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Gjenstandene er ikke bare kuber: krystall, trekant, oktaeder, kule, pyramide, prisme, stjerne, ikosaeder, ring, dollar, euro, yuan. Du kan legge inn eget bilde eller egen video på opptil 15 sekunder; et stående 9:16 beskjæres fra midten til et kvadrat.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'I spillet finnes åtte figurer: katt, nabo, hund, robot, spøkelse, panda, frosk og romvesen. Du kan klappe dem, kile dem og riste dem, og de svarer med stemme og bevegelse. Din egen handling legger du til med en knapp: navn, kommando, beskrivelse og hva den gjøres med (hånden, foten, hodet eller hele kroppen).',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Utseendet endrer farge og gjennomsiktighet på vinduene: Farge 1 er titlene og radene, Farge 2 er selve vinduet, Farge 3 er forsiden og rammen i profilen. Bakgrunnene til chattene velges på samme sted, egne legges inn i 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Med stemmen virker nesten alt: avsnittene, spillet, formene, figurene, over nitti kommandoer. Hele listen på alle tjue språk er på siden Stemmekommandoer: den åpnes fra Utseende eller ved å si «stemmekommandoer». Bryteren mellom svar høyt og svar stille er der også.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Dokumentene åpnes fra kontomenyen → Dokumenter. De er sju: vilkårene, personvernerklæringen, reglene for fellesskapet, belønninger og grenser, swap og betalinger, abonnement og nøkler, kamera og mikrofon. Det går med stemmen også, si «dokumenter».',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Inviter en venn med lenken din: når vennen fyller på for første gang, får dere begge en CUBE-bonus, og når vennen betaler for et abonnement, får du også CUBE. Bonusen gjelder hvis du selv har fylt på minst én gang. Lenken finner du under «Vervinger» og under knappen «Inviter en venn».",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'Profilen er utstillingsvinduet ditt: forside, beskrivelse og arbeider. Utseendet på forsiden og rammen endres med Farge 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Statistikken viser hva som skjer med kubene og innleggene dine: visninger, reaksjoner, strømmen av folk.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'I profilen kan du skjule navn og bilde, i stedet kommer et anonymt nummer. Men det skjuler deg for andre folk, ikke for serveren: IP-adressen til en forbindelse ser hvert nettsted på internett, og vårt også. Noe som skjuler IP-adressen finnes ikke i appen.',
  'Маркетплейс: объявления и обмен между людьми.':
    'Markedet er annonser og bytte mellom folk.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Innlegg, kommentarer, annonser, navn og beskrivelser blir sjekket. Det som er klart forbudt blir ikke publisert, det tvilsomme går til et menneske. Markedet rører den sjekken ikke.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Hei. Jeg er plattformens hjelper: jeg svarer om kuber, belønninger, lommeboken, spillet og innstillingene, og jeg finner også kuber, folk og grupper. Spør meg med ord, for eksempel «hvordan tjener jeg», «finn kuben Art», «hvem er @anna». For resten av verden finnes NET-fanen ved siden av.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE og penger',
  'Что такое CUBE?':
    'Hva er CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE er plattformens interne poeng. Serveren godskriver dem én gang om dagen for aktivitet. Inne i swappen er prisen fast: 1 CUBE = $0.50. Det er ikke et verdipapir og ikke et løfte om inntekt.',
  'Как заработать?':
    'Hvordan tjener jeg?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Serveren teller og gjør opp dagen én gang per 24 timer: en aktiv dag på nett, egne innlegg og kommentarer fra 10 tusen visninger, reaksjoner under innleggene dine, inviterte som har betalt for abonnement, og bonuser for en uke, en måned og et år på rad. De nøyaktige satsene er i Tjen.',
  'Какие лимиты в сутки?':
    'Hvilke daglige grenser finnes?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 nye chatter, 500 likes, 50 kommentarer, 500 følginger. Visninger kan ikke blåses opp i det hele tatt. Tellingen går på UTC-døgn; når du grensen teller handlingen rett og slett ikke, og noen straff for det finnes ikke.',
  'Что считается накруткой?':
    'Hva regnes som juks?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Bunter av kontoer, automatiske likes og følginger, kjøpte visninger, avtaler om gjensidige reaksjoner. Belønninger som er fått slik, blir tatt tilbake.',
  'Как работает свайп?':
    'Hvordan virker swappen?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'Swappen veksler krypto til CUBE og tilbake: 16 valutaer og nettverkene deres. Kryptokursen tas i det øyeblikket forespørselen gjøres, CUBE regnes til $0.50. Innskudd og uttak går gjennom en betalingsleverandør.',
  'Как пополнить кошелёк?':
    'Hvordan fyller jeg opp lommeboken?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Gjennom swappen: du lager en forespørsel, får en adresse og et beløp og sender overføringen fra din egen lommebok. Det er viktig at valutaen og nettverket stemmer med forespørselen, ellers kan ikke overføringen hentes tilbake.',
  'Как вывести деньги?':
    'Hvordan tar jeg ut penger?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'Det lages en uttaksforespørsel til adressen din, og nettverksgebyret betales av mottakeren. Vi sjekker og sender for hånd, oftest i løpet av en arbeidsdag.',
  'Почему вывести можно не всё?':
    'Hvorfor kan jeg ikke ta ut alt?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Bare det du har tjent kan tas ut. CUBE som er godskrevet som gave eller bonus kan brukes inne i plattformen men ikke tas ut; ellers ville det holdt å dele ut gaver og løse dem inn.',
  'Какие монеты поддерживаются?':
    'Hvilke valutaer støttes?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 valutaer og nettverkene deres: BTC, ETH, USDT, USDC, BNB og elleve til fra toppen etter omsetning. Hele listen med nettverkene er i swap-vinduet.',
  'Что если отправил не в ту сеть?':
    'Hva om jeg sendte til feil nettverk?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'En overføring i en blokkjede kan ikke snus. Skriv til støtten med en gang: noen ganger går det an å gjøre noe, men det kan ingen love. Derfor må nettverket i forespørselen og i lommeboken din være det samme.',
  'Берёте ли вы ключи от бирж?':
    'Tar dere imot børsnøkler?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Nei. Vi ber ikke om og tar ikke imot børsnøkler, seed-fraser eller tilgang til lommeboken din. Om noen ber om det på plattformens vegne, er det en bedrager.',
  'Платите ли вы налоги за меня?':
    'Betaler dere skattene mine?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Nei. Det du skylder staten, finner du ut av og betaler selv. Vi er ingen skatteagent.',
  'Ключи и подписка':
    'Nøkler og abonnement',
  'Какие бывают ключи?':
    'Hvilke nøkler finnes?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free er grunnlaget, Silver er utvidet, Gold gir flere kuber og analyse. Nøkkelen oppgraderes med CUBE i nøkkelbutikken.',
  'Что даёт Premium?':
    'Hva gir Premium?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'En andel i belønningsfondet, sendinger, egne signaler, kubeanalyse, å lage filer, salg på torget, tips og gaver, flere kuber og mer plass. Hele lista står i «Dokumenter».',
  'Сколько стоит подписка?':
    'Hva koster abonnementet?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Sølv koster 14 CUBE i måneden eller 120 CUBE i året. Gull 30 CUBE i måneden eller 252 CUBE i året. De nøyaktige tallene står alltid i abonnementsvinduet.',
  'Как отменить подписку?':
    'Hvordan sier jeg opp abonnementet?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'Når som helst: det løper ut perioden du har betalt for og fornyes ikke. Det som er betalt for den gjeldende perioden, betales ikke tilbake, bortsett fra der loven krever det.',
  'Я потерял ключ: что делать?':
    'Jeg har mistet nøkkelen min, hva gjør jeg?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Den kan ikke hentes tilbake. Vi ber verken om e-post eller telefonnummer, så vi har ingen måte å bekrefte at kontoen er din. Nøkkelen er kontoen; ta vare på den et sted du ikke mister den.',
  'Можно ли передать ключ другому?':
    'Kan jeg gi nøkkelen min til noen andre?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Det kan du, men alt som gjøres med den regnes som gjort av deg.',
  'Кубы и группы':
    'Kuber og grupper',
  'Что такое куб?':
    'Hva er en kube?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'En kube er en egen verden inne i plattformen: eget navn, forside, chat, strøm, private rom og levetid. Kuber er synlige på kartet og du kan gå inn i dem.',
  'Как создать куб?':
    'Hvordan lager jeg en kube?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Med «+» i verdenen eller i Mitt univers. Du setter navn, forside, type og levetid. Folk inviterer du med en lenke eller med nøkkelen til kuben.',
  'Что такое таймер жизни куба?':
    'Hva er livstimeren til kuben?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'En kube lever en bestemt tid og lukker seg så. Tiden velges når du lager den, fra en time til et år.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'Hva er grupper?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Offentlige fellesskap: en felles chat, en strøm av hendelser og en liste over medlemmer.',
  'Как найти куб или человека?':
    'Hvordan finner jeg en kube eller en person?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Skriv det her: «finn kuben Art», «@anna», «fotogruppe». Jeg søker i plattformen og viser kort: kuber, folk, grupper og sendinger som går akkurat nå.',
  'Лента и посты':
    'Strøm og innlegg',
  'Как выложить пост?':
    'Hvordan publiserer jeg et innlegg?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Med lag-knappen i strømmen. Video, bilde, tittel og beskrivelse er alle tillatt.',
  'Почему пост не опубликовался?':
    'Hvorfor ble ikke innlegget mitt publisert?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'Teksten kom ikke gjennom sjekken før publisering. Meldingen sier grunnen: forbudte varer, svindel, trusler og annet. Reglene er i Dokumenter, og er det en feil, skriv til støtten.',
  'Что дают реакции?':
    'Hva gir reaksjonene?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'En reaksjon under et innlegg gir forfatteren CUBE. Per dag kan det gis opptil 500 likes.',
  'Как пожаловаться на пост?':
    'Hvordan melder jeg et innlegg?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Under hvert innlegg og hver melding er det en meldeknapp. En melding går til et menneske.',
  'Сколько просмотров нужно для начисления?':
    'Hvor mange visninger trengs for en belønning?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'Fra 10 tusen ekte visninger: egne innlegg og kommentarer begynner å gi CUBE fra den terskelen.',
  'Игра с кубами':
    'Spillet med kubene',
  'Как играть кубами?':
    'Hvordan spiller man med kubene?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'Spillknappen er på kartet. Kubene flyr inne i vegger og kan ikke komme ut. Handlingene trykkes med en knapp, vises med hånden foran kameraet eller sies høyt.',
  'Что такое режимы и толчки?':
    'Hva er moduser og støt?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Støt er sprengning, kast, oppkast, fyrverkeri og kaos: de går én gang og virker over alt. Moduser holder til du slår dem av, og de legges sammen: gravitasjon (fall ELLER vektløshet), magnet, virvel, frysing.',
  'Как работают жесты рукой?':
    'Hvordan virker håndgestene?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'En bevegelse til siden er et kast, oppover et oppkast, nedover et fall, håndflaten fram en sprengning, en sirkel en virvel, begge hendene kaos. Bildene bearbeides på din egen enhet og går ingen steder.',
  'Какие есть формы?':
    'Hvilke former finnes?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Kube, krystall, trekant, oktaeder, kule, pyramide, prisme, stjerne, ikosaeder, ring, dollar, euro, yuan, og ditt eget bilde. Pluss «blandet», der hver gjenstand har sin egen form.',
  'Как поставить свою картинку?':
    'Hvordan legger jeg inn mitt eget bilde?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'I spillet → Form på gjenstanden → ruten «Min». Kvadratisk er best; et stående 9:16 beskjæres fra midten. Trykk «Min» igjen for å bytte det.',
  'Можно ли поставить видео?':
    'Går det med video?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Det går, opptil 15 sekunder. Lenger tas ikke imot. Videoen tåler at siden lastes om.',
  'Кто такие персонажи?':
    'Hvem er figurene?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Åtte figurer: katt, nabo, hund, robot, spøkelse, panda, frosk, romvesen. Du kan klappe dem, kile dem og riste dem, og de svarer med stemme og bevegelse.',
  'Как добавить своё действие?':
    'Hvordan legger jeg til min egen handling?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Med en knapp i avsnittet for figurene: navn, kommando, beskrivelse og hva den gjøres med (hånden, foten, hodet eller hele kroppen). Selve handlingen velges blant seksten ferdige effekter.',
  'Как крутятся предметы?':
    'Hvordan roterer gjenstandene?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Fem moduser: langs aksen, mot aksen, over toppen, under bunnen, og hulter til bulter. Rotasjonen fra et kast legges til den valgte modusen.',
  'Как начать эфир?':
    'Hvordan starter jeg en sending?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'Knappen Sending i strømmen eller stemmekommandoen «sending». Du velger tittel og modus, og du er i lufta. Seerne får bildet rett fra deg.',
  'Какие режимы эфира?':
    'Hvilke sendingsmoduser finnes?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Kamera og kuber: scenen oppå kamerabildet, med gestene i gang. Bare kuber: scenen uten kamera. Rein sending: bare kameraet, uten kommentarer, reaksjoner og gaver.',
  'Сколько зрителей выдержит эфир?':
    'Hvor mange seere tåler en sending?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'Bildet går rett fra den som sender til hver seer, så det kommer an på forbindelsen hans: på en hjemmelinje ser ti til femten folk greit. En større sal krever en relé-server.',
  'Что такое подарки?':
    'Hva er gavene?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Tretti gaver, fra en Rose for 1 CUBE til en Legendekube for 1000. En gave er en overføring av CUBE til den som sender, i sin helhet; plattformen tar ingenting.',
  'Как закончить эфир?':
    'Hvordan avslutter jeg en sending?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'Knappen Avslutt sendingen i tittelen på vinduet, synlig i hver modus. Å lukke vinduet med krysset stopper ikke sendingen: den går til du trykker Avslutt.',
  'Голос и языки':
    'Stemme og språk',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Hvilke stemmekommandoer finnes?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Mer enn nitti: avsnitt, vinduer, oppretting, strømmen, spillet, former, figurer, styring. Hele listen med søk er på siden Stemmekommandoer: kontomenyen → Stemmekommandoer, eller i Utseende, eller si bare «stemmekommandoer».',
  'На каких языках работает голос?':
    'Hvilke språk virker stemmen på?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'På tjue: russisk, engelsk (og den indiske), ukrainsk, tysk, fransk (og den kanadiske), spansk (og den latinamerikanske), italiensk, portugisisk, polsk, tyrkisk, arabisk (og den fra Gulfen), vietnamesisk, kinesisk, japansk, koreansk, hindi. Språket velges på kommandosiden og i Utseende.',
  'Как включить микрофон?':
    'Hvordan slår jeg på mikrofonen?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'Mikrofonknappen er i den øverste raden. Trykker du på den, lytter den; trykker du igjen, stopper den.',
  'Как выключить озвучку?':
    'Hvordan slår jeg av svarene med stemme?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'På siden Stemmekommandoer er det en bryter mellom svar høyt og svar stille. Stemmen lytter i begge tilfeller; bare svaret er forskjellig.',
  'Куда уходит мой голос?':
    'Hvor går stemmen min?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Talekommandoer gjenkjennes vanligvis av nettleseren selv. Chrome og nettlesere bygget på den sender lyden til Googles servere; slik er gjenkjenningen deres laget, og plattformen bestemmer ingenting om det. Hvis nettleseren ikke kan gjenkjenne tale, eller gjenkjenningen svikter (det skjer på iPhone), går lyden i korte biter gjennom serveren vår til OpenAI, der den gjøres om til tekst. Selve lyden lagrer vi ikke. Passer det deg ikke, så slå ikke på mikrofonen: alt finnes med knapper også.',
  'Как поменять тему?':
    'Hvordan bytter jeg tema?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Utseende → Tema: mørkt, lyst, eller Kamera, der bildet fra kameraet ditt er bakgrunn.',
  'Что такое Цвет 1, 2 и 3?':
    'Hva er Farge 1, 2 og 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Farge 1 er titlene, skriveradene og fanene. Farge 2 er selve vinduet: bakgrunnen i chatten og kommentarlisten. Farge 3 er forsiden og rammen i profilen. Hver av dem har sin egen glidebryter for gjennomsiktighet.',
  'Как поставить обои?':
    'Hvordan legger jeg inn en bakgrunn?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Utseende → Bakgrunn: et ferdig sett eller ditt eget bilde i 9:16. Farge 2 legger seg over bakgrunnen som en tone, og glidebryteren bestemmer hvor sterkt.',
  'Правила и безопасность':
    'Regler og sikkerhet',
  'Что нельзя выкладывать?':
    'Hva kan ikke publiseres?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Materiale med barn, trusler og oppfordringer til vold, oppfordring til hat, svindel, forbudte varer, andres arbeid uten rett til det, å utgi seg for en annen, spam og falsk aktivitet. I sin helhet i Reglene for fellesskapet.',
  'Как работает модерация?':
    'Hvordan virker moderasjonen?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Innlegg, kommentarer, gruppemeldinger, navn og beskrivelser sjekkes på serveren før publisering. Det som er klart forbudt blir ikke publisert, det tvilsomme går til et menneske. Markedet og de personlige samtalene sjekkes ikke.',
  'Виден ли мой IP?':
    'Er IP-en min synlig?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Ja, serveren ser den, som hvert nettsted på internett: uten IP ville den ikke vite hvor svaret skal sendes. Den skjulte modusen skjuler navnet og bildet ditt for andre folk, men ikke for serveren.',
  'Что вы храните обо мне?':
    'Hva lagrer dere om meg?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'Nøkkelen til kontoen, profilen du har fylt ut selv, innholdet ditt, de daglige tellerne og de tekniske dataene om forbindelsen. Verken e-post, telefonnummer, passord eller lommeboknøkler.',
  'Куда жаловаться?':
    'Hvor klager jeg?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Om et innhold, med meldeknappen under det. Om alt annet, gjennom støtten inne i plattformen.',
  'Где документы?':
    'Hvor er dokumentene?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Kontomenyen → Dokumenter. De er sju: vilkårene, personvernerklæringen, reglene for fellesskapet, belønninger og grenser, swap og betalinger, abonnement og nøkler, kamera og mikrofon.',
  'Что такое карта?':
    'Hva er kartet?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'Plattformens kart: 177 land og 1150 byer med ekte koordinater, solens posisjon regnet ut for den gjeldende tiden, nattsiden og morgengryet nøyaktig der de er på himmelen. Tjue visninger: fra rommet, jorden om natten, dag og natt, gatene i OpenStreetMap, været, jordskjelvene, tidssonene, kubene og sendingene våre. Det åpnes fra kontomenyen eller ved å si «kart».',
  'Как проложить маршрут на карте?':
    'Hvordan tegner jeg en rute på kartet?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Trykk på starten på kartet, så på slutten, og velg en av tjue veier. Storsirkelen og loksodromen, slik man virkelig flyr og seiler. Bare over land og bare over vann: et ekte veisøk gjennom kontinentene uten et eneste skritt i det andre elementet. Langs skyggen og langs lyset: langs nattsiden. Forbi kuber, sendinger og folk: gjennom nålene våre. Ruten langs gatene regnes ut av den eksterne motoren OSRM; svarer den ikke, sier vi det.',
  'Видно ли меня на карте?':
    'Er jeg synlig på kartet?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Bare om du selv har satt ut nålen «jeg er her». Den lever en halvtime og sletter seg selv, koordinatene rundes av til kilometeren alt før de går til serveren, og «fjern meg fra kartet» sletter oppføringen i stedet for å skjule den. Uten den nålen finnes du ikke på kartet i det hele tatt.',
  'Есть ли на карте спутник и пробки?':
    'Har kartet satellitt og trafikk?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Nei. Satellittbilder og trafikk gis av betalte leverandører med en nøkkel. Plassen for de lagene er klar: du setter inn en nøkkel og de slås på. Så lenge det ikke finnes nøkkel, sier kartet det rett ut i stedet for å tegne en pen løgn.',
  'Что такое забег по улице?':
    'Hva er gateløpet?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Et sprang inne i kartet: førstepersonsvisning, de ekte husene og svingene i din egen gate. Du løper selv: sveip til siden for å bytte fil, i et kryss for å svinge, oppover for å hoppe, nedover for å gli. Du samler kuber og unngår hindre og stråler. På veien møter du andres sendinger, kuber og utstillingsvinduer. Det finnes også en rolig tur med styrespak. Det åpnes fra kontomenyen, fra kartet med knappen Ut i gata, eller ved å si «løp».',
  'Откуда берутся дома в забеге?':
    'Hvor kommer husene i løpet fra?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Fra OpenStreetMap: ekte husformer og antall etasjer, ekte veier med bredden og svingene sine. En etasje regner vi som tre meter; mangler antallet etasjer, tas høyden fra husets grunnflate. Gatebilder finnes ikke, dem gir betalte leverandører. Er kartserveren opptatt, sier spillet det ærlig og bygger vårt eget kvartal.',
  'Что такое шопинг в маркетплейсе?':
    'Hva er shoppingen på markedet?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'Markedets andre avsnitt, for ting og ikke for filer: seksten kategorier fra klær til kunst, et kort med merket, størrelser, farger, egenskaper og opptil tjue bilder. På hvert kort roterer en figur med navnet på merket, hvilken som helst av tjue former. Avsnittet rører ikke pengene: betaling og levering skjer mellom folkene, derfor står det «skriv til selgeren» og ikke «kjøp med CUBE».',
  'Игры, чаты и новое':
    'Spill, chatter og nytt',
  'Сколько игр в зале?':
    'Hvor mange spill er det i hallen?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Åtte, og alle kan spilles: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. De styres med fingeren og med tastaturet.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Gir spillene CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Nei. Spillene gir poeng og en personlig rekord, som ligger i nettleseren din. CUBE godskrives av serveren for visninger og fra den felles potten; å prege mynter i en nettleser ville vært en løgn.',
  'Как играть в DataMine?':
    'Hvordan spiller man DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Et felt åtte ganger åtte. Du trykker på en rute og graver fram dataene; tallet viser hvor mange virus som er ved siden av. Et langt trykk setter et flagg. Tre liv, så et nytt lag.',
  'Как играть в CipherBreak?':
    'Hvordan spiller man CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Gjett en kode på fire tegn. Etter et forsøk betyr en fylt ring at tegnet står på plassen sin, en tom at det er i koden men et annet sted. Åtte forsøk.',
  'Как играть в Phantom Escape?':
    'Hvordan spiller man Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Samle fem nøkler og gå ut gjennom døren. Spøkelsene jager deg langs den korteste veien, og i hver etasje er de flere.',
  'Как играть в Block Trade?':
    'Hvordan spiller man Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'Ett og et halvt minutt, med 1000 i hånden. Kjøp billigere, selg dyrere. Resultatet ditt er alt over tusenlappen.',
  'Как играть в TrustChain?':
    'Hvordan spiller man TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Trykk på blokkene i stigende rekkefølge mens klokken går. Én feil og kjeden brytes. For hver runde blir kjeden lenger.',
  'Как играть в CubeBuilder?':
    'Hvordan spiller man CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'Platen går til siden, og et trykk slipper den. Det som stikker ut faller av, og platen blir smalere. Bommer du på tårnet, er det slutt.',
  'Что показывает строка курсов?':
    'Hva viser kursraden?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Tretti valutaer med pris og endringen for dagen. Dataene kommer gjennom serveren vår, som holder et halvt minutt i minnet. Raden kryper ikke: et helt antall ruter går inn på skjermen, og de byttes med noen sekunders mellomrom.',
  'Что значит число кубов в шапке?':
    'Hva betyr antallet kuber i tittelen?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Hvor mange kuber som er i verdenen din nå, de du ser foran deg. Ikke det samlede antallet kuber i plattformen.',
  'Можно ли войти вторым аккаунтом?':
    'Kan jeg logge inn med en andre konto?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Det kan du. Kontomenyen → Legg til konto: den gjeldende nøkkelen blir liggende i listen, og du går tilbake til den med ett trykk fra samme meny. Opptil åtte huskes.',
  'Зачем «Сохранить» в окне игры?':
    'Hva er Lagre til i spillvinduet?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Det husker formen på gjenstanden, figuren, gestene og størrelsen. Neste gang du kommer inn, er alt der du forlot det.',
  'Чем режим отличается от толчка?':
    'Hvordan er en modus forskjellig fra et støt?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'En modus holder til du slår den av med et andre trykk, og den lyser videre. Et støt går én gang og lyser ikke; det etterlater bare et tynt merke om at det ble trykket sist.',
  'Почему кубы больше не исчезают?':
    'Hvorfor forsvinner ikke kubene lenger?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Visningskubene i utstillingsvinduet levde kort, fem og femten minutter. Nå får de minst et halvt døgn og startes på nytt før de tar slutt. Ekte kuber lever nøyaktig så lenge de fikk da de ble laget.',
  'Как сделать фото прямо в чат?':
    'Hvordan tar jeg bilde rett i chatten?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'Binders → Kamera åpner vårt eget kamera. Ett trykk tar et bilde, et langt trykk spiller inn video i opptil ett minutt. Galleriet er punktet ved siden av, Bilde eller video.',
  'Что такое галерея переписки?':
    'Hva er galleriet i chatten?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'Lupen i tittelen på chatten åpner søket, og over det en hylle: bilder, videoer, lyd og lenker fra den chatten. Den samles fra meldingene selv, og ingenting går noen steder.',
  'Как удалить сразу несколько сообщений?':
    'Hvordan sletter jeg flere meldinger på en gang?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'Et langt trykk på en melding slår på utvalget, så krysser du av dem du vil og trykker Slett i den nederste raden. Opptil hundre om gangen.',
  'Можно ли изменить своё сообщение?':
    'Kan jeg rette min egen melding?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Det kan du, dine egne og bare tekstmeldinger: menyen til meldingen → Rediger. Ved siden av vises merket «redigert». Chatten lukkes ikke mens du gjør det.',
  'Что такое сторис?':
    'Hva er historiene?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Korte innlegg som lever et døgn, over listen med chatter: et bilde eller en video i opptil ett minutt. De ses én etter én og forsvinner av seg selv etter et døgn.',
  'Сколько фото можно в группу?':
    'Hvor mange bilder får plass i en gruppe?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Opptil sju bilder, eller én video i opptil ett minutt. Pluss et ikon fra settet og etiketter under beskrivelsen.',
  'Что такое теги группы?':
    'Hva er etikettene til gruppen?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Noen ord, skilt med komma, som gruppen finnes med i søket.',
  'Видно ли участников группы?':
    'Er medlemmene i gruppen synlige?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Eieren bestemmer når den lages: medlemslisten kan vises for alle eller bli synlig bare for eieren.',
  'Почему поле ссылки на видео убрали?':
    'Hvorfor fjernet dere feltet for videolenke?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'En annens lenke gikk i stykker når den ble slettet i den andre enden, og plattformen kunne ikke svare for det. En video lastes opp som en fil i vårt eget lager.',
  'Сколько длится видео в посте?':
    'Hvor lang kan videoen i et innlegg være?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Foreløpig en fil på opptil 50 MB. På en større server blir det trinn: 15 sekunder, ett minutt, tre minutter og femten.',
  'Что делает кнопка «Чаевые автору»?':
    'Hva gjør knappen Tips til forfatteren?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Den overfører CUBE fra saldoen din til forfatteren av innlegget i sin helhet, uten andel for plattformen. Beløpet er 1, 5, 10, 25 eller ditt eget.',
  'Как пожаловаться на видео?':
    'Hvordan melder jeg en video?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'De tre punktene under videoen → Meld: du velger en grunn og kan legge til egne ord. Det går til et levende menneske.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Hvordan deler jeg et innlegg?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'De tre punktene under videoen → Del. Du får en lenke du kan sende til hvem du vil.',
  'Куда девается «Сохранить»?':
    'Hvor legger Lagre tingene?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'I profilen din, på hyllen med det lagrede, under bokmerkeikonet nedenfor fanene i profilen.',
  'Что видно в моём профиле?':
    'Hva er synlig i profilen min?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'To faner: Shorts for de korte videoene, Innlegg for alt annet. Et trykk på et kort åpner det akkurat som i strømmen. Rediger og slett ser bare forfatteren.',
  'Как изменить профиль?':
    'Hvordan redigerer jeg profilen min?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'Blyantknappen i din egen profil: navn, @brukernavn, beskrivelse, kontotype, status, lenker og adresse.',
  'Чем бизнес-аккаунт отличается?':
    'Hvordan er en bedriftskonto forskjellig?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Offentlig betyr at alle ser deg. Skjult betyr at navnet og bildet ditt er skjult for andre folk. Bedrift legger til en beskrivelse av virksomheten din, lenker og en adresse.',
  'Что показывает «онлайн» в шапке?':
    'Hva viser «på nett» i tittelen?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Hvor mange folk som er i plattformen nå ifølge serveren. Det oppdateres hvert halve minutt.',
  'Закрывается ли игра вместе с эфиром?':
    'Lukkes spillet sammen med sendingen?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Ja. Hadde sendingen kuber i seg, slår spillet seg av selv når den er slutt; ellers ville gjenstandene flydd over et tomt kart.',
  'Есть ли смайлы в эфире?':
    'Finnes det emoji i en sending?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Det finnes, emoji-knappen ved siden av skriveraden holder hele det felles settet, det samme som i chattene.',
  'Что такое «Все вопросы»?':
    'Hva er Alle spørsmål?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'Hjelperens fullstendige håndbok: mer enn hundre spørsmål med svar, sortert i avsnitt, med søk på tittelen.',
  'Куда делась кнопка NET?':
    'Hvor ble NET-knappen av?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'Vi fjernet den. Plattformen søker ikke i det store internettet, og knappen lovet at den gjorde det. Hjelperen svarer om plattformen og finner kuber, folk, grupper og sendinger.',
  'Почему звук повторялся дважды?':
    'Hvorfor ble lyden gjentatt to ganger?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'To forskjellige biter kode snakket, og ingen av dem avbrøt den andre. Nå avbryter hver frase den forrige, og samme tekst gjentas ikke to ganger på rad.',
  'Как выключить голос совсем?':
    'Hvordan slår jeg av stemmen helt?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'På siden Stemmekommandoer er det en bryter mellom svar høyt og svar stille. Nå slår den av for ordentlig: før styrte den bare én inngang, og stemmen gikk rundt den.',
  'Что хранится только в моём браузере?':
    'Hva lagres bare i nettleseren min?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Spillrekordene, innstillingene for spillet med kubene, det valgte språket, temaet og bakgrunnen, og listen over kontoene dine. Ingenting av det går til serveren.',
  'Почему просят подтвердить удаление?':
    'Hvorfor ber dere om bekreftelse for en sletting?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Fordi den ikke kan tas tilbake. I chattene spør vi også hvis kopi som skal bort, bare din eller alles.',
  'Что такое «У всех» при удалении?':
    'Hva betyr «For alle» ved sletting?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '«For meg» skjuler meldingen bare fra din egen skjerm. «For alle» ber serveren fjerne den hos den andre personen også.',
  'Сколько живёт сообщение с таймером?':
    'Hvor lenge lever en melding med frist?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'Så lenge du har valgt: fem minutter, en time, et døgn, en uke eller for alltid. Knappen ∞ ved siden av skriveraden.',
  'Как переслать сообщение?':
    'Hvordan videresender jeg en melding?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Menyen til meldingen → Videresend. Du velger til hvem.',
  'Что делает «В избранное»?':
    'Hva gjør Lagre i favoritter?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Det legger meldingen i Lagret, din egen notatbok med notater og lagrede ting.',
  'Как найти сообщение в переписке?':
    'Hvordan finner jeg en melding i en chat?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'Lupen i tittelen på chatten: den søker i teksten, og pilene hopper mellom treffene. Hyllen med bilder, videoer, lyd og lenker er på samme sted.',
  'Что такое «Пригласить в группу»?':
    'Hva er Inviter til gruppen?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'En lenke fra opplysningene om gruppen: den som åpner den, går inn i gruppen.',
  'Можно ли выйти из группы?':
    'Kan jeg gå ut av en gruppe?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Det kan du, med en knapp i opplysningene om gruppen. Går eieren ut, slettes ikke selve gruppen.',
  'Сколько форм у предметов?':
    'Hvor mange former har gjenstandene?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Tjue, pluss ditt eget bilde eller video oppå dem, og modusen «blandet».',
  'Что такое шопинг?':
    'Hva er shoppingen?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'Markedets andre avsnitt, for ting: seksten kategorier, et kort med merket og opptil tjue bilder, og en roterende figur med navnet på merket. Betaling og levering skjer mellom folkene.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Spør med ord: for eksempel «hvordan tjener jeg» eller «finn kuben Art».',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'Hva skal jeg se etter? Skriv noe som «finn kuben Art» eller «@anna».',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'Om «{что}» har jeg ikke noe svar. Det jeg kan, er plattformen: CUBE og belønninger, grenser, swappen, lommeboken, nøklene, signalene, kubene og gruppene, spillet med kubene, sendingene, utseendet og stemmekommandoene.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Belønninger kommer i CUBE én gang i døgnet med Silver og Gold; med VIP er de bare for øvelse: en aktiv dag på nett, egne innlegg og kommentarer fra 10 000 visninger, inviterte som har betalt abonnement, og bonuser for en uke, en måned og et år på rad. Nøyaktige satser står under «Tjen».",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Nye samtaler 20, innlegg 50, kommentarer 50, likerklikk 500, følginger 500. Visninger kan ikke blåses opp. Det telles i UTC-døgn: når du når grensen, teller handlingen bare ikke, det er ingen straff.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Via swappen: du bytter opptjente CUBE til krypto og oppgir adressen din. Fra 5 $ per forespørsel, opptil 2000 $ i døgnet; nettverksgebyret betales av mottakeren. Vi sjekker manuelt og sender, vanligvis innen en arbeidsdag. Det finnes ingen dollarutbetalinger til kort.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP er gratis: 3 kuber, feed, spill, chatter og grupper. Silver koster 14 CUBE i måneden: 11 kuber, signaler, marked, direktesendinger og CUBE-belønninger. Gold koster 30 CUBE i måneden: 33 kuber og alt på én gang.",
  "Что даёт подписка?":
    "Hva gir et abonnement?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver og Gold åpner ekte CUBE-belønninger (med VIP er de for øvelse), signaler, markedet, direktesendinger og flere kuber. Fra Silver til Gold kan du bytte med en gang: resten av Silver gjøres om til Gold-dager. Fra Gold til Silver først når Gold går ut.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Reaksjoner viser forfatteren at du likte innlegget. De gir ikke CUBE: innlegg og kommentarer betales fra 10 000 visninger. Du kan gi opptil 500 likerklikk om dagen.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Tretti gaver, fra Rosen til 1 CUBE til Legendekuben til 1000. Halvparten av prisen går til verten, halvparten blir hos plattformen.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Nei. Spill gir poeng og en personlig rekord, lagret i nettleseren din. CUBE godskrives av serveren for aktivitet og visninger: å tegne mynter i nettleseren ville vært løgn.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "Hva er nytt i vinduet Spill?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Seks faner: Spill, Apper, Kunst, Musikk, Nytt og Mine. Spill og apper lager folk selv, i Kunst legger kunstnere ut verkene sine, og i Musikk legger musikere ut beats og sanger. Plusset øverst lager noe nytt for fanen du står på.",
  "Игры, арт и музыка":
    "Spill, kunst og musikk",
  "Как сделать свою игру или приложение?":
    "Hvordan lager jeg mitt eget spill eller min egen app?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Vinduet Spill, pluss øverst, Opprett prosjekt. Velg spill eller app, gi navn, beskrivelse, ikon og farge. Legg til filer i JavaScript, Python eller HTML og merk hovedfilen med en stjerne. Kjør starter prosjektet med en gang, Sjekk sender koden gjennom regler og KI, haken publiserer.",
  "Безопасно ли запускать чужие игры?":
    "Er det trygt å kjøre andres spill?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Ja. Et spill kjører i en lukket sandkasse og når ikke kontoen, lommeboken, chattene eller internett. Før utgivelse sjekker en maskin koden: mining, tyveri av nøkler og passord og forsøk på å bryte ut av spillet slipper ikke gjennom.",
  "Как игра попадает в общий магазин?":
    "Hvordan havner et spill i den felles butikken?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Først står det i Nytt. Det flytter til butikken når det har 3 likerklikk og minst 70 % gode vurderinger. 5 rapporter fra ulike personer skjuler spillet: bare forfatteren ser det til det er rettet og har bestått sjekken på nytt.",
  "Сколько можно выкладывать в сутки?":
    "Hvor mye kan jeg publisere per dag?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Spill og apper, verk i Kunst og låter i Musikk: 1 av hver på Vip, 3 på Silver, 5 på Gold per dag. Det telles etter UTC-døgn og nullstilles ved midnatt.",
  "Что такое раздел «Арт»?":
    "Hva er seksjonen Kunst?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "En fane i vinduet Spill for kunstnere: verk som fliser og utvalgene Nytt, Populære, Mine og Utkast. Hvert verk har liker, tips, gave og Remiks.",
  "Как нарисовать и выложить работу?":
    "Hvordan tegner og publiserer jeg et verk?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "På fanen Kunst trykker du på pluss: et lerret åpnes med pensler, lag, palett, viskelær, fyll, angre og trykk. Du kan også laste opp et ferdig bilde, en GIF eller en animasjon. Utkast lagres bare i denne nettleseren og sendes ikke til serveren.",
  "Что делает «Повторить»?":
    "Hva gjør Remiks?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Den åpner din egen versjon av andres verk: i Kunst et lerret over bildet, i Musikk studioet med låtens beat.",
  "Что такое раздел «Музыка»?":
    "Hva er seksjonen Musikk?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "En fane i vinduet Spill med forfatteres beats og sanger: Alle, Beats, Sanger, Nytt, Likt og Mine. En låt kan du høre på, like, sende tips eller gave, legge i spilleren din eller laste ned.",
  "Как сделать минус или песню?":
    "Hvordan lager jeg et beat eller en sang?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "På fanen Musikk trykker du på pluss: studioet åpnes. 4×4-pads for trommer, bass, akkorder og stemme, et rytmerutenett på 16 steg med åtte mønstre, et piano på to oktaver, et sangark for å spille inn stemmen over beatet med effekter eller til din egen mp3, og et lydark for tempo og volum på sporene. Utkastet lagres av seg selv, haken mikser låten til mp3 eller wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Hvem kan sende en forfatter tips eller en gave?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Hvem som helst, også på Vip: det trengs ingen plan. Spill, apper, verk og låter har alle knappene Tips og Gave.",
  "Играет ли музыка при переходе между разделами?":
    "Spiller musikken videre når jeg bytter seksjon?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Ja. Sangen fortsetter på den nye siden fra samme sekund, med en kort pause mens siden lastes. STOPP-knappen eller krysset stopper den helt.",
  "Что такое соцсети в кубе?":
    "Hva er sosiale medier i kuben?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "Knappen Sosiale medier med en globus i verdenslinjen. Du velger en plattform, legger til en kanallenke med + og ser den så rett i kuben. Du kan bare skrive fra kuben i dine egne Telegram-kanaler der CubeWorld-boten er admin. Private kanaler støttes ikke.",
  "Соцсети, смайлы и чаты":
    "Sosiale medier, emoji og chatter",
  "Какие соцсети открыты на моём тарифе?":
    "Hvilke sosiale medier er åpne på planen min?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "På Vip Instagram, Telegram, VK og YouTube. Silver og Gold åpner alle 23 plattformer: også Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky og flere.",
  "Где GIF, стикеры и мемы?":
    "Hvor er GIF-er, klistremerker og memes?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "Knappen 🙂 nederst til høyre i alle felt der du skriver tekst: innlegg, beskrivelser, Om meg og andre. Der er emoji, GIF-er, klistremerker, memes og avatarer. Kodefelt har den ikke med vilje: en emoji ville ødelagt koden.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Kan jeg videresende en melding til mine Lagrede?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Ja. I vinduet Videresend er første rad alltid Lagrede, din personlige notatbok.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Min avatar",
  "Что такое «Мой аватар»?":
    "Hva er «Min avatar»?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Figuren din av kuber. Du velger en kropp og kler den på: garderobens 84 plagg er gratis, plagg fra «Samleobjekter» og fra skapere kan kjøpes, og et eget plagg kan du lage selv.",
  "Где открыть «Мой аватар»?":
    "Hvor åpner jeg «Min avatar»?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Vinduet «Spill», det første ikonet med en liten figur i raden av faner. «Meg i den virtuelle verden» åpnes: figuren til venstre, garderoben til høyre.",
  "Как одеть аватара?":
    "Hvordan kler jeg på avataren?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Velg en avdeling i garderoben og trykk på et plagg: det er på. Trykk igjen: av. Ett sted har ett plagg. Plagget du har på har farger og «Egen farge».",
  "Как поменять тело, кожу, глаза и лицо?":
    "Hvordan endrer jeg kropp, hud, øyne og ansikt?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Avdelingen «Kropp»: mannlig eller kvinnelig figur, 11 hudfarger, 7 øyefarger, 6 ansiktsuttrykk og Rouge.",
  "Что делают кубик и «Начать заново»?":
    "Hva gjør kuben og «Begynn på nytt»?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "Kuben øverst setter sammen en tilfeldig stil fra garderoben. «Begynn på nytt» henter tilbake standardstilen.",
  "Сохраняется ли мой аватар?":
    "Blir avataren min lagret?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Ja, av seg selv, ved hver endring. Stilen ligger i nettleseren og på serveren, så avataren er lik på telefon og datamaskin.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Hvor mange plagg er det i garderoben, og er de gratis?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 plagg i åtte avdelinger: hår, luer, ansikt, overdel, underdel, sko, tilbehør og i hendene. Alle er gratis og passer både den mannlige og den kvinnelige figuren.",
  "Что такое «Коллекции»?":
    "Hva er «Samleobjekter»?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "En avdeling før «Fra skapere»: 30 serier med 28 plagg, 840 betalte. Rang fra Mini til Mytisk, priser fra 0.2 til 10 000 CUBE. Pengene går til plattformen.",
  "Как купить вещь для аватара?":
    "Hvordan kjøper jeg et plagg til avataren?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Trykk på plagget, deretter «Prøv» for å se det gratis, eller «Kjøp for N CUBE». Et kjøpt plagg blir for alltid og viser «Kjøpt».",
  "Как создать свою вещь?":
    "Hvordan lager jeg mitt eget plagg?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "«Fra skapere», «Lag et plagg». Velg grunnform, hovedfarge, andre farge og mønster, tegn et merke på 10×10, gi navn og pris. «Ta det på meg» beholder det for deg, «Publiser i butikken» viser det for alle.",
  "Как поставить цену своей вещи?":
    "Hvordan setter jeg pris på plagget mitt?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "Ved publisering velger du «Gratis» eller «For CUBE», fra 1 til 100 000. Senere endrer myntknappen på kortet i fanen «Mine» prisen.",
  "Сколько вещей можно выкладывать в сутки?":
    "Hvor mange plagg kan jeg publisere per døgn?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 plagg per døgn. Tellingen går per UTC-døgn og nullstilles ved midnatt.",
  "Кому идут деньги за вещи?":
    "Hvem får pengene for plagg?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "For plagg fra skapere halvt om halvt: halvparten til skaperen, halvparten til plattformen. Det samme med gaver. Tips for et plagg går i sin helhet til skaperen. For Samleobjekter går alt til plattformen.",
  "Что будет, если на вещь пожалуются?":
    "Hva skjer hvis et plagg blir rapportert?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 rapporter fra ulike personer skjuler plagget: bare skaperen ser det. Ditt eget plagg kan du slette med søppelbøtteknappen.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Historier og musikk",
  "Цены у авторов":
    "Forfatternes priser",
  "Карта миссий":
    "Oppdragskart",
  "Дух":
    "Ånd",
  "Как сделать историю?":
    "Hvordan lager jeg en historie?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Plusset i historielinjen eller med stemmen «historie». Et 9:16-bilde åpnes i fullskjerm: til høyre «Tekst», «Klistremerker», «Lyd», «Nevn», «Tegne», «Last ned», nederst en bildetekst, «Din historie» eller «Nære venner» og en pil. En historie lever ett døgn.",
  "Как добавить музыку к истории?":
    "Hvordan legger jeg musikk på en historie?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "Knappen «Lyd»: søk og stemninger, med en glidebryter velger du delen. Du trenger ikke søke, en låt velges etter fargene i bildet. «Ingen musikk» fjerner den.",
  "Что такое «Близкие друзья»?":
    "Hva er «Nære venner»?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "En historie bare for personer på listen din. Første gang ber knappen deg velge personer, deretter «Rediger liste». Hos dem har historien merket «Nære venner» og en grønn ring.",
  "Как отметить человека в истории?":
    "Hvordan nevner jeg noen i en historie?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "Knappen «Nevn», opptil ti per historie. Den som ser, trykker på den og kommer til personen.",
  "Можно ли сохранить свою историю себе?":
    "Kan jeg lagre historien min selv?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Ja, knappen «Last ned» i redigereren lagrer det ferdige bildet på enheten.",
  "Как добавить музыку к посту или шорту?":
    "Hvordan legger jeg musikk på et innlegg eller en short?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "Når du lager et innlegg eller en short, knappen «Musikk», samme vindu som for historier. I strømmen spilles låten med innlegget.",
  "Можно ли продавать свою игру, арт или трек?":
    "Kan jeg selge spillet, kunsten eller låten min?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Ja. Velg ved publisering «Gratis» eller «For CUBE», fra 1 til 100 000. Det trengs ikke abonnement, det går også med Vip.",
  "Почему работа размыта или не играет?":
    "Hvorfor er et verk uskarpt eller spilles ikke?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "Det er et betalt verk. Kunst er uskarp til den er kjøpt, en låt har ikke lyd, et spill starter ikke. Knappen «Kjøp for N CUBE» åpner det for deg for alltid.",
  "Как поменять цену своей работы?":
    "Hvordan endrer jeg prisen på verket mitt?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Kunst og låter: med prisknappen i verkets vindu. Spill og apper: i redigereren. Den som allerede har kjøpt, beholder det.",
  "Кому идут деньги за покупку работы?":
    "Hvem får pengene når et verk kjøpes?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Halvt om halvt: halvparten til forfatteren, halvparten til plattformen. Gaver til verk deles likt. Tips går i sin helhet til forfatteren.",
  "Что такое карта миссий?":
    "Hva er oppdragskartet?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "En trinnvis introduksjon til CubeWorld, som å spille gjennom et spill: 125 planetnivåer i 25 soner, fra nøkkelen til rangtittelen «CubeWorlds Sinn og Ånd». Hvert nivå har en forklaring og en «Start»-knapp som tar deg dit.",
  "Где открыть карту миссий?":
    "Hvor åpner jeg oppdragskartet?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "Raketten på startsiden, raketten i verden mellom globusen og «Spill», toppen av seksjonene, åndens meny eller med stemmen «oppdrag». Etter nøkkelen åpner kartet seg selv.",
  "Как засчитывается уровень?":
    "Hvordan telles et nivå?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "Serveren ser selve handlingen: et innlegg, en gruppe, en sending, en låt. Introduksjonsnivåer teller når du har tittet inn via «Start», leksjoner med «Skjønner». Det du har gjort før, teller av seg selv.",
  "Можно ли пропустить уровень?":
    "Kan jeg hoppe over et nivå?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Ja, «Hopp over, kan det». Veien går videre, men uten erfaring og gull. Gjør du handlingen senere, telles nivået.",
  "Какие есть звания?":
    "Hvilke rangtitler finnes?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Gnist fra 0 nivåer, Gjest fra 5, Ånd fra 15, Beboer fra 30, Mester fra 45, Skaper fra 60, Stjerne fra 75, Legende fra 90. Alle 125 nivåer gir rangtittelen «CubeWorlds Sinn og Ånd».",
  "Что значит «Портфолио: лицо или аноним»?":
    "Hva betyr «Portefølje: ansikt eller anonym»?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "Det er deg som menneske. Legg et bilde eller en video i profilen så folk kjenner deg igjen, eller trykk «Forbli anonym». Begge veier teller nivået.",
  "Что за уровень «Тренажёр Kvarc»?":
    "Hva er nivået «Kvarc-trener»?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc er en kryptobørssimulator under «Tjen». Åpne den og gå gjennom opplæringen, deretter guider den deg selv.",
  "Что такое дух?":
    "Hva er ånden?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "Den er din skytsengel. Avataren din inni en glassform. Den flyr over alle sider og over vinduer, et trykk åpner menyen. En gjest uten nøkkel ser den på startsiden.",
  "Как поменять форму духа?":
    "Hvordan endrer jeg åndens form?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Åndens meny → «Farge og gjennomsiktighet». Der er det 20 former i en glidebryter, fra kube og kule til hjerte og lyn. Inni «Min avatar inni» eller «Bare lys».",
  "Как поменять цвет и прозрачность духа?":
    "Hvordan endrer jeg åndens farge og gjennomsiktighet?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Åndens meny → «Farge og gjennomsiktighet», to glidebrytere, «Ferdig». Valget lagres også på serveren, ånden er den samme på en annen enhet.",
  "Как передвинуть духа?":
    "Hvordan flytter jeg ånden?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Dra den med fingeren eller musa hvor du vil. Stedet huskes.",
  "Что в меню духа?":
    "Hva er i åndens meny?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Trykk på ånden: «Oppdragskart», «Kle avataren», «Farge og gjennomsiktighet», «Portefølje», «Musikk», «Skjul ånden». En gjest kan bruke kartet, fargen og musikken.",
  "Как спрятать или вернуть духа?":
    "Hvordan skjuler jeg ånden eller henter den tilbake?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "«Skjul ånden» i menyen dens. Hente tilbake: åpne oppdragskartet, trykk på ånden øverst og velg «La den fly».",
  "Что за иконка аватара в профиле?":
    "Hva er avatarikonet i en profil?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "Det første ikonet i toppen av profilen. Det åpner personens 3D-figur, som du kan snurre. I din egen profil er knappen «Rediger avatar» der.",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Kan jeg gi noen tips eller en gave bare sånn?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Ja: i en annens profil, avatarikonet → «Tips» eller «Gave». Ikke for et innlegg eller verk, bare sånn. Tips går i sin helhet til personen, en gave deles halvt med plattformen.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Hvordan setter jeg avataren min i «Dans med kuber»?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "«Dans med kuber» → «Figur» → første rute «Min avatar». Den står midt i verden i stedet for pandaen, med kubene rundt. Klappe, kile, slå, håndbevegelser, egne handlinger og stemme virker, og den synes i 2D, 3D og i sending.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Sender CUBE til forfatteren. Tips er en personlig betaling: det går i sin helhet til forfatteren, plattformen tar ingenting. Beløp 1, 5, 10, 25 eller eget.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Hvordan skriver jeg til en venn med stemmen?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Slå på mikrofonen og si «åpne chatten med …» med navnet på vennen, så «skriv til …» og teksten. Teksten havner i feltet og sendes først med det egne ordet «send». Ordet «avbryt» sletter den. Navn forstås med både latinske og kyrilliske bokstaver.",
  "Как стереть текст голосом?":
    "Hvordan sletter jeg tekst med stemmen?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Det virker i chatter, grupper og «Lagrede». «tøm teksten» tømmer feltet, «slett siste ord» fjerner ett ord, «gjenopprett teksten» henter tilbake det som ble slettet. Meldinger som allerede er sendt, slettes aldri med stemmen. Vil du skrive til deg selv, si «skriv i favoritter» og teksten.",
  "Как писать в группу голосом?":
    "Hvordan skriver jeg i en gruppe med stemmen?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Si «åpne gruppen …» med navnet på gruppen din, eller «skriv i gruppen …», navnet og teksten. Det egne ordet «send» sender.",
  "Как создавать голосом арты, товары и посты?":
    "Hvordan lager jeg kunst, varer og innlegg med stemmen?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Åpne vinduet for å opprette og si navnet på feltet og verdien: «navn …», «beskrivelse …», «pris 50». Knapper trykkes med navnet sitt, og lerretet forstår også farger. Det egne ordet «ferdig» publiserer. Penger og sletting bekreftes aldri med stemmen, bare med fingeren.",
  "Как искать голосом?":
    "Hvordan søker jeg med stemmen?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Si «finn» og det du trenger. På markedssiden søker du etter varer slik.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Nesten alt virker med stemmen: seksjoner, chatter, grupper, skjemaer, søk, spillet med kuber. Hele listen er på siden med talekommandoer, som åpnes fra Utseende eller med stemmen. Der velger du også høyt eller stille svar.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "På alle appens 33 språk. Talespråket velges på kommandosiden og i Utseende; til da er det samme språk som appen.",
});
