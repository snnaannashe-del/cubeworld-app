/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-sv.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('sv', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Inlägg, videor och runda klipp. Härifrån öppnas både kommentarerna och reaktionerna.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Personliga samtal, röstmeddelanden och runda videor, det sparade.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Offentliga gemenskaper: gemensam chatt, flöde av händelser, medlemmar.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Handelssignaler: riktning, ingång, mål och stopp. Priset följer servern själv.',
  'Объявления и обмен между людьми.':
    'Annonser och byten mellan människor.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Belöningssatserna, swappen och allt som ger CUBE.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Ditt saldo i CUBE, insättningar, uttag och historik.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'Vad som händer med dina kuber och inlägg, i siffror.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE är plattformens interna valuta. Servern krediterar den en gång om dagen för aktivitet: en aktiv dag, egna inlägg och kommentarer, de du bjudit in. Inne i swappen är priset på CUBE fast: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'Servern stänger belöningarna en gång om dagen. Det som räknas: en aktiv dag online, egna inlägg och kommentarer från 10 tusen visningar, inbjudna som betalat för ett abonnemang, och bonusar för en vecka, en månad och ett år i rad. De exakta satserna är alltid färska i avsnittet Tjäna.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'För att ingenting ska kunna blåsas upp med fusk håller servern dagliga gränser: 20 nya chattar, 500 gillningar, 50 kommentarer, 500 följningar. Visningar kan inte blåsas upp alls, de räknas bara från riktiga visningar. Hur mycket som är kvar idag syns i Tjäna.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'Swappen växlar krypto till CUBE och tillbaka: 16 valutor och deras nätverk, kursen tas i det ögonblick begäran görs, CUBE räknas till $0.50. Insättningar och uttag går genom en betalleverantör; börsnycklar eller plånboksnycklar tar vi inte emot och sparar inte. Bara det du tjänat kan tas ut, inte det som getts i gåva.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'Plånboken visar saldot i CUBE, historiken och knapparna för insättning och uttag. Insättning och uttag sker genom swappen.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Nyckeln öppnar möjligheter: Free är grunden, Silver är utökat, Gold ger fler kuber och statistik. Nycklar köps med CUBE. Premium-abonnemanget ger en andel av belöningspotten efter ditt bidrag under månaden.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'En signal är riktning, ingångspunkt, mål och stopp. Servern följer priset själv och stänger signalen vid målet eller vid stoppet. Börsnycklar ber vi inte om: du handlar själv, med ditt eget.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'En reaktion under ett inlägg ger upphovsmannen CUBE. Per dag kan upp till 500 gillningar ges, längre än så räknar servern dem helt enkelt inte.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'En kub är ditt eget rum: chatt, flöde, privata rum och en livstimer. Den skapas med ”+” i världen. Folk bjuder du in med en länk eller med kubens nyckel.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'En kub är en egen värld inne i plattformen: eget namn, omslag, chatt, flöde och livstid. Kuber syns på kartan, du kan gå bland dem och gå in i dem.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Grupper är offentliga gemenskaper: gemensam chatt, flöde av händelser och en lista över medlemmar. Din egen kan du skapa i avsnittet Grupper.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'Spelet med kuberna öppnas med en knapp på kartan. Handlingarna delas i stötar (sprängning, kast, uppkast, fyrverkeri, kaos) och lägen (fall eller tyngdlöshet, det ena eller det andra, magnet, virvel, frysning). Lägen läggs ihop och håller tills du släcker dem. Allt detta fungerar med knapp, med gest framför kameran och med rösten.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'I spelet kan du tända gesterna: en rörelse i sidled är ett kast, uppåt ett uppkast, nedåt ett fall, handflatan framåt en sprängning, en cirkel en virvel, och båda händerna kaos. Bilden från kameran går ingenstans, allt räknas ut på din egen enhet.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Föremålen är inte bara kuber: kristall, triangel, oktaeder, sfär, pyramid, prisma, stjärna, ikosaeder, ring, dollar, euro, yuan. Du kan lägga in en egen bild eller en egen video på upp till 15 sekunder; en lodrät 9:16 beskärs från mitten till en kvadrat.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'I spelet finns åtta figurer: katt, granne, hund, robot, spöke, panda, groda och utomjording. Du kan klappa dem, kittla dem och skaka om dem, och de svarar med röst och rörelse. Din egen handling lägger du till med en knapp: namn, kommando, beskrivning och vad den görs med (handen, foten, huvudet eller hela kroppen).',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Utseendet ändrar fönstrens färg och genomskinlighet: Färg 1 är rubrikerna och raderna, Färg 2 är själva fönstret, Färg 3 är omslaget och ramen i profilen. Bakgrunderna till chattarna väljs på samma ställe, egna läggs in i 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Med rösten fungerar nästan allt: avsnitten, spelet, formerna, figurerna, över nittio kommandon. Hela listan på alla tjugo språk finns på sidan Röstkommandon: den öppnas från Utseende eller genom att säga ”röstkommandon”. Omkopplaren mellan svar högt och svar tyst finns där också.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Dokumenten öppnas från kontomenyn → Dokument. De är sju: användarvillkoren, integritetspolicyn, gemenskapens regler, belöningar och gränser, swap och betalningar, abonnemang och nycklar, kamera och mikrofon. Det går med rösten också, säg ”dokument”.',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Bjud in en vän med din länk: när vännen fyller på för första gången får ni båda en CUBE-bonus, och när vännen betalar för en prenumeration får du också CUBE. Bonusen gäller om du själv har fyllt på minst en gång. Länken finns under ”Värvningar” och under knappen ”Bjud in en vän”.",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'Profilen är ditt skyltfönster: omslag, beskrivning och arbeten. Omslagets och ramens utseende ändras med Färg 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Statistiken visar vad som händer med dina kuber och inlägg: visningar, reaktioner, flödet av människor.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'I profilen kan du gömma namn och bild, i stället kommer ett anonymt nummer. Men det gömmer dig för andra människor, inte för servern: IP-adressen för en anslutning ser varje sajt på internet, och vår också. Något som gömmer IP-adressen finns inte i appen.',
  'Маркетплейс: объявления и обмен между людьми.':
    'Marknaden är annonser och byten mellan människor.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Inlägg, kommentarer, annonser, namn och beskrivningar granskas. Det som är klart förbjudet publiceras inte, det tveksamma går till en människa. Marknaden rör den granskningen inte.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Hej. Jag är plattformens hjälpare: jag svarar om kuber, belöningar, plånboken, spelet och inställningarna, och jag hittar också kuber, människor och grupper. Fråga mig med ord, till exempel ”hur tjänar jag”, ”hitta kuben Art”, ”vem är @anna”. För resten av världen finns NET-fliken intill.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE och pengar',
  'Что такое CUBE?':
    'Vad är CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE är plattformens interna poäng. Servern krediterar dem en gång om dagen för aktivitet. Inne i swappen är priset fast: 1 CUBE = $0.50. Det är inget värdepapper och inget löfte om inkomst.',
  'Как заработать?':
    'Hur tjänar jag?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Servern räknar och stänger dagen en gång per 24 timmar: en aktiv dag online, egna inlägg och kommentarer från 10 tusen visningar, reaktioner under dina inlägg, inbjudna som betalat för ett abonnemang, och bonusar för en vecka, en månad och ett år i rad. De exakta satserna finns i Tjäna.',
  'Какие лимиты в сутки?':
    'Vilka dagliga gränser finns?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 nya chattar, 500 gillningar, 50 kommentarer, 500 följningar. Visningar kan inte blåsas upp alls. Räkningen går på UTC-dygn; når du gränsen räknas handlingen helt enkelt inte, och något straff för det finns inte.',
  'Что считается накруткой?':
    'Vad räknas som fusk?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Buntar av konton, automatiska gillningar och följningar, köpta visningar, uppgörelser om ömsesidiga reaktioner. Belöningar som fåtts så tas tillbaka.',
  'Как работает свайп?':
    'Hur fungerar swappen?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'Swappen växlar krypto till CUBE och tillbaka: 16 valutor och deras nätverk. Kryptokursen tas i det ögonblick begäran görs, CUBE räknas till $0.50. Insättningar och uttag går genom en betalleverantör.',
  'Как пополнить кошелёк?':
    'Hur fyller jag på plånboken?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Genom swappen: du skapar en begäran, får en adress och ett belopp och skickar överföringen från din egen plånbok. Det är viktigt att valutan och nätverket stämmer med begäran, annars går överföringen inte att få tillbaka.',
  'Как вывести деньги?':
    'Hur tar jag ut pengar?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'En uttagsbegäran skapas till din adress, och nätverksavgiften betalas av mottagaren. Vi kontrollerar och skickar för hand, oftast inom en arbetsdag.',
  'Почему вывести можно не всё?':
    'Varför kan jag inte ta ut allt?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Bara det du tjänat kan tas ut. CUBE som krediterats som gåva eller bonus kan användas inne i plattformen men inte tas ut; annars hade det räckt att dela ut gåvor och lösa in dem.',
  'Какие монеты поддерживаются?':
    'Vilka valutor stöds?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 valutor och deras nätverk: BTC, ETH, USDT, USDC, BNB och elva till från toppen efter omsättning. Hela listan med nätverken finns i swap-fönstret.',
  'Что если отправил не в ту сеть?':
    'Vad händer om jag skickade till fel nätverk?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'En överföring i en blockkedja går inte att vända. Skriv till supporten direkt: ibland går det att göra något, men det kan ingen lova. Därför måste nätverket i begäran och i din plånbok vara detsamma.',
  'Берёте ли вы ключи от бирж?':
    'Tar ni emot börsnycklar?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Nej. Vi ber inte om och tar inte emot börsnycklar, seed-fraser eller åtkomst till din plånbok. Om någon ber om det i plattformens namn är det en bedragare.',
  'Платите ли вы налоги за меня?':
    'Betalar ni mina skatter?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Nej. Det du är skyldig staten reder du ut och betalar själv. Vi är inget skatteombud.',
  'Ключи и подписка':
    'Nycklar och abonnemang',
  'Какие бывают ключи?':
    'Vilka nycklar finns?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free är grunden, Silver är utökat, Gold ger fler kuber och analys. Nyckeln uppgraderas med CUBE i nyckelbutiken.',
  'Что даёт Premium?':
    'Vad ger Premium?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'En andel i belöningsfonden, sändningar, egna signaler, kubanalys, att skapa filer, försäljning på torget, dricks och gåvor, fler kuber och mer plats. Hela listan finns i «Dokument».',
  'Сколько стоит подписка?':
    'Vad kostar abonnemanget?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Silver kostar 14 CUBE i månaden eller 120 CUBE om året. Guld 30 CUBE i månaden eller 252 CUBE om året. De exakta siffrorna står alltid i abonnemangsfönstret.',
  'Как отменить подписку?':
    'Hur avslutar jag abonnemanget?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'När som helst: det löper ut den period du betalat för och förnyas inte. Det som betalats för den pågående perioden betalas inte tillbaka, utom där lagen kräver det.',
  'Я потерял ключ: что делать?':
    'Jag har tappat min nyckel, vad gör jag?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Den går inte att få tillbaka. Vi ber varken om e-post eller telefonnummer, så vi har inget sätt att bekräfta att kontot är ditt. Nyckeln är kontot; förvara den där du inte tappar den.',
  'Можно ли передать ключ другому?':
    'Kan jag ge min nyckel till någon annan?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Det kan du, men allt som görs med den räknas som gjort av dig.',
  'Кубы и группы':
    'Kuber och grupper',
  'Что такое куб?':
    'Vad är en kub?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'En kub är en egen värld inne i plattformen: eget namn, omslag, chatt, flöde, privata rum och livstid. Kuber syns på kartan och du kan gå in i dem.',
  'Как создать куб?':
    'Hur skapar jag en kub?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Med ”+” i världen eller i Mitt universum. Du anger namn, omslag, typ och livstid. Folk bjuder du in med en länk eller med kubens nyckel.',
  'Что такое таймер жизни куба?':
    'Vad är kubens livstimer?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'En kub lever en bestämd tid och stänger sedan. Tiden väljs när du skapar den, från en timme till ett år.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'Vad är grupper?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Offentliga gemenskaper: en gemensam chatt, ett flöde av händelser och en lista över medlemmar.',
  'Как найти куб или человека?':
    'Hur hittar jag en kub eller en person?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Skriv det här: ”hitta kuben Art”, ”@anna”, ”fotogrupp”. Jag söker i plattformen och visar kort: kuber, människor, grupper och sändningar som pågår just nu.',
  'Лента и посты':
    'Flöde och inlägg',
  'Как выложить пост?':
    'Hur publicerar jag ett inlägg?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Med skapa-knappen i flödet. Video, bild, rubrik och beskrivning är alla tillåtna.',
  'Почему пост не опубликовался?':
    'Varför publicerades inte mitt inlägg?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'Texten klarade inte granskningen före publicering. Meddelandet visar skälet: förbjudna varor, bedrägeri, hot och annat. Reglerna finns i Dokument, och om det är ett fel, skriv till supporten.',
  'Что дают реакции?':
    'Vad ger reaktionerna?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'En reaktion under ett inlägg ger upphovsmannen CUBE. Per dag kan upp till 500 gillningar ges.',
  'Как пожаловаться на пост?':
    'Hur anmäler jag ett inlägg?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Under varje inlägg och varje meddelande finns en anmälningsknapp. En anmälan går till en människa för granskning.',
  'Сколько просмотров нужно для начисления?':
    'Hur många visningar behövs för en belöning?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'Från 10 tusen riktiga visningar: egna inlägg och kommentarer börjar ge CUBE från den gränsen.',
  'Игра с кубами':
    'Spelet med kuberna',
  'Как играть кубами?':
    'Hur spelar man med kuberna?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'Spelknappen finns på kartan. Kuberna flyger inne i väggar och kan inte komma ut. Handlingarna trycks med en knapp, visas med handen framför kameran eller sägs högt.',
  'Что такое режимы и толчки?':
    'Vad är lägen och stötar?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Stötar är sprängning, kast, uppkast, fyrverkeri och kaos: de går en gång och verkar över allt. Lägen håller tills du släcker dem och de läggs ihop: gravitation (fall ELLER tyngdlöshet), magnet, virvel, frysning.',
  'Как работают жесты рукой?':
    'Hur fungerar handgesterna?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'En rörelse i sidled är ett kast, uppåt ett uppkast, nedåt ett fall, handflatan framåt en sprängning, en cirkel en virvel, båda händerna kaos. Bildrutorna bearbetas på din egen enhet och går ingenstans.',
  'Какие есть формы?':
    'Vilka former finns?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Kub, kristall, triangel, oktaeder, sfär, pyramid, prisma, stjärna, ikosaeder, ring, dollar, euro, yuan, och din egen bild. Plus ”blandat”, där varje föremål har sin egen form.',
  'Как поставить свою картинку?':
    'Hur lägger jag in min egen bild?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'I spelet → Föremålets form → rutan ”Min”. Kvadratisk är bäst; en lodrät 9:16 beskärs från mitten. Tryck på ”Min” igen för att byta den.',
  'Можно ли поставить видео?':
    'Går det med video?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Det går, upp till 15 sekunder. Längre tas inte emot. Videon klarar en omladdning av sidan.',
  'Кто такие персонажи?':
    'Vilka är figurerna?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Åtta figurer: katt, granne, hund, robot, spöke, panda, groda, utomjording. Du kan klappa dem, kittla dem och skaka om dem, och de svarar med röst och rörelse.',
  'Как добавить своё действие?':
    'Hur lägger jag till min egen handling?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Med en knapp i avsnittet för figurerna: namn, kommando, beskrivning och vad den görs med (handen, foten, huvudet eller hela kroppen). Själva handlingen väljs bland sexton färdiga effekter.',
  'Как крутятся предметы?':
    'Hur roterar föremålen?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Fem lägen: längs axeln, mot axeln, över toppen, under botten och huller om buller. Rotationen från ett kast läggs till det valda läget.',
  'Как начать эфир?':
    'Hur startar jag en sändning?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'Knappen Sändning i flödet eller röstkommandot ”sändning”. Du väljer rubrik och läge och är i luften. Tittarna får bilden direkt från dig.',
  'Какие режимы эфира?':
    'Vilka sändningslägen finns?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Kamera och kuber: scenen ovanpå kamerabilden, med gesterna i gång. Bara kuber: scenen utan kamera. Ren sändning: bara kameran, utan kommentarer, reaktioner och gåvor.',
  'Сколько зрителей выдержит эфир?':
    'Hur många tittare klarar en sändning?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'Bilden går direkt från den som sänder till varje tittare, så det beror på hans anslutning: på en hemmalinje ser tio till femton personer bekvämt. En större sal kräver en reläserver.',
  'Что такое подарки?':
    'Vad är gåvorna?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Trettio gåvor, från en Ros för 1 CUBE till en Legendkub för 1000. En gåva är en överföring av CUBE till den som sänder i sin helhet; plattformen tar ingenting.',
  'Как закончить эфир?':
    'Hur avslutar jag en sändning?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'Knappen Avsluta sändningen i fönstrets rubrik, syns i varje läge. Att stänga fönstret med krysset stoppar inte sändningen: den fortsätter tills du trycker Avsluta.',
  'Голос и языки':
    'Röst och språk',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Vilka röstkommandon finns?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Mer än nittio: avsnitt, fönster, skapande, flödet, spelet, former, figurer, styrning. Hela listan med sökning finns på sidan Röstkommandon: kontomenyn → Röstkommandon, eller i Utseende, eller säg bara ”röstkommandon”.',
  'На каких языках работает голос?':
    'Vilka språk fungerar rösten på?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'På tjugo: ryska, engelska (och den indiska), ukrainska, tyska, franska (och den kanadensiska), spanska (och den latinamerikanska), italienska, portugisiska, polska, turkiska, arabiska (och den från Gulfen), vietnamesiska, kinesiska, japanska, koreanska, hindi. Språket väljs på kommandosidan och i Utseende.',
  'Как включить микрофон?':
    'Hur sätter jag på mikrofonen?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'Mikrofonknappen finns i den övre raden. Trycker du på den lyssnar den, trycker du igen slutar den.',
  'Как выключить озвучку?':
    'Hur stänger jag av svaren med röst?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'På sidan Röstkommandon finns en omkopplare mellan svar högt och svar tyst. Rösten lyssnar i båda fallen; bara svaret skiljer sig.',
  'Куда уходит мой голос?':
    'Vart går min röst?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Röstkommandon känns oftast igen av webbläsaren själv. Chrome och webbläsare byggda på den skickar ljudet till Googles servrar; så är deras igenkänning byggd och plattformen bestämmer ingenting om det. Om webbläsaren inte kan känna igen tal, eller om dess igenkänning slutar fungera (det händer på iPhone), går ljudet i korta bitar genom vår server till OpenAI, där det görs om till text. Själva ljudet sparar vi inte. Passar det dig inte, sätt inte på mikrofonen: allt finns med knappar också.',
  'Как поменять тему?':
    'Hur byter jag tema?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Utseende → Tema: mörkt, ljust, eller Kamera, där bilden från din kamera är bakgrund.',
  'Что такое Цвет 1, 2 и 3?':
    'Vad är Färg 1, 2 och 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Färg 1 är rubrikerna, skrivraderna och flikarna. Färg 2 är själva fönstret: chattens bakgrund och kommentarslistan. Färg 3 är profilens omslag och ram. Var och en har sin egen genomskinlighetsreglage.',
  'Как поставить обои?':
    'Hur lägger jag in en bakgrund?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Utseende → Bakgrund: en färdig uppsättning eller din egen bild i 9:16. Färg 2 lägger sig över bakgrunden som en ton, och reglaget bestämmer hur starkt.',
  'Правила и безопасность':
    'Regler och säkerhet',
  'Что нельзя выкладывать?':
    'Vad får inte publiceras?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Material med barn, hot och uppmaningar till våld, hets mot folkgrupp, bedrägerier, förbjudna varor, andras arbete utan rätt till det, att utge sig för någon annan, spam och låtsad aktivitet. I sin helhet i Gemenskapens regler.',
  'Как работает модерация?':
    'Hur fungerar granskningen?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Inlägg, kommentarer, gruppmeddelanden, namn och beskrivningar granskas på servern före publicering. Det som är klart förbjudet publiceras inte, det tveksamma går till en människa. Marknaden och de personliga samtalen granskas inte.',
  'Виден ли мой IP?':
    'Syns min IP?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Ja, servern ser den, som varje sajt på internet: utan IP skulle den inte veta vart svaret ska skickas. Det gömda läget gömmer ditt namn och din bild för andra människor, men inte för servern.',
  'Что вы храните обо мне?':
    'Vad sparar ni om mig?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'Kontots nyckel, profilen du fyllt i själv, ditt innehåll, de dagliga räknarna och anslutningens tekniska uppgifter. Varken e-post, telefonnummer, lösenord eller plånboksnycklar.',
  'Куда жаловаться?':
    'Var klagar jag?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Om ett innehåll, med anmälningsknappen under det. Om allt annat, genom supporten inne i plattformen.',
  'Где документы?':
    'Var finns dokumenten?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Kontomenyn → Dokument. De är sju: villkoren, integritetspolicyn, gemenskapens regler, belöningar och gränser, swap och betalningar, abonnemang och nycklar, kamera och mikrofon.',
  'Что такое карта?':
    'Vad är kartan?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'Plattformens karta: 177 länder och 1150 städer med riktiga koordinater, solens läge räknat för den aktuella tiden, nattsidan och gryningen exakt där de är på himlen. Tjugo vyer: från rymden, jorden om natten, dag och natt, OpenStreetMaps gator, vädret, jordbävningarna, tidszonerna, våra kuber och sändningar. Den öppnas från kontomenyn eller genom att säga ”karta”.',
  'Как проложить маршрут на карте?':
    'Hur ritar jag en rutt på kartan?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Tryck på början på kartan, sedan på slutet, och välj en av tjugo vägar. Storcirkeln och loxodromen, så som man verkligen flyger och seglar. Bara över land och bara över vatten: en riktig vägsökning genom kontinenterna utan ett enda steg i det andra elementet. Längs skuggan och längs ljuset: längs nattsidan. Förbi kuber, sändningar och människor: genom våra nålar. Rutten längs gatorna räknas av den externa motorn OSRM; svarar den inte, säger vi det.',
  'Видно ли меня на карте?':
    'Syns jag på kartan?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Bara om du själv satt ut nålen ”jag är här”. Den lever en halvtimme och raderar sig själv, koordinaterna rundas av till kilometern redan innan de går till servern, och ”ta bort mig från kartan” raderar posten i stället för att gömma den. Utan den nålen finns du inte på kartan alls.',
  'Есть ли на карте спутник и пробки?':
    'Har kartan satellit och trafik?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Nej. Satellitbilder och trafik ges av betalda leverantörer med en nyckel. Platsen för de lagren är klar: du sätter in en nyckel och de tänds. Så länge det inte finns någon nyckel säger kartan det rakt ut i stället för att rita en vacker lögn.',
  'Что такое забег по улице?':
    'Vad är gatuloppet?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Ett hopp inne i kartan: vy i första person, de riktiga husen och kurvorna på din egen gata. Du springer själv: svep i sidled för att byta fil, i en korsning för att svänga, uppåt för att hoppa, nedåt för att glida. Du samlar kuber och väjer för hinder och strålar. På vägen möter du andras sändningar, kuber och skyltfönster. Det finns också en lugn promenad med joystick. Det öppnas från kontomenyn, från kartan med knappen Ut på gatan, eller genom att säga ”lopp”.',
  'Откуда берутся дома в забеге?':
    'Varifrån kommer husen i loppet?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Från OpenStreetMap: riktiga husformer och antal våningar, riktiga vägar med sin bredd och sina kurvor. En våning räknar vi som tre meter; saknas antalet våningar tas höjden från husets fotavtryck. Gatufotografier finns inte, dem ger betalda leverantörer. Är kartservern upptagen säger spelet det ärligt och bygger vårt eget kvarter.',
  'Что такое шопинг в маркетплейсе?':
    'Vad är shoppingen på marknaden?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'Marknadens andra avsnitt, för saker och inte för filer: sexton kategorier från kläder till konst, ett kort med märket, storlekar, färger, egenskaper och upp till tjugo foton. På varje kort roterar en figur med märkets namn, vilken som helst av tjugo former. Avsnittet rör inte pengarna: betalning och leverans sker mellan människorna, därför står det ”skriv till säljaren” och inte ”köp med CUBE”.',
  'Игры, чаты и новое':
    'Spel, chattar och nytt',
  'Сколько игр в зале?':
    'Hur många spel finns i hallen?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Åtta, och alla går att spela: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. De styrs med fingret och med tangentbordet.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Ger spelen CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Nej. Spelen ger poäng och ett personligt rekord, som ligger i din webbläsare. CUBE krediteras av servern för visningar och ur den gemensamma potten; att prägla mynt i en webbläsare vore en lögn.',
  'Как играть в DataMine?':
    'Hur spelar man DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Ett fält åtta gånger åtta. Du trycker på en ruta och gräver fram data; siffran visar hur många virus som finns intill. Ett långt tryck sätter en flagga. Tre liv, sedan ett nytt lager.',
  'Как играть в CipherBreak?':
    'Hur spelar man CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Gissa en kod på fyra tecken. Efter ett försök betyder en ifylld ring att tecknet står på sin plats, en tom att det finns i koden men någon annanstans. Åtta försök.',
  'Как играть в Phantom Escape?':
    'Hur spelar man Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Samla fem nycklar och gå ut genom dörren. Spökena jagar dig längs den kortaste vägen, och på varje våning är de fler.',
  'Как играть в Block Trade?':
    'Hur spelar man Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'En och en halv minut, med 1000 i handen. Köp billigare, sälj dyrare. Ditt resultat är allt över tusenlappen.',
  'Как играть в TrustChain?':
    'Hur spelar man TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Tryck på blocken i stigande ordning medan klockan går. Ett fel och kedjan brister. Varje runda blir kedjan längre.',
  'Как играть в CubeBuilder?':
    'Hur spelar man CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'Plattan går i sidled, och ett tryck släpper den. Det som sticker ut faller av, och plattan blir smalare. Missar du tornet är det slut.',
  'Что показывает строка курсов?':
    'Vad visar kursraden?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Trettio valutor med pris och dagens förändring. Uppgifterna kommer genom vår server, som håller en halv minut i minnet. Raden kryper inte: ett helt antal rutor går in på skärmen och de byts med några sekunders mellanrum.',
  'Что значит число кубов в шапке?':
    'Vad betyder antalet kuber i rubriken?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Hur många kuber som finns i din värld just nu, de du ser framför dig. Inte det totala antalet kuber i plattformen.',
  'Можно ли войти вторым аккаунтом?':
    'Kan jag logga in med ett andra konto?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Det kan du. Kontomenyn → Lägg till konto: den nuvarande nyckeln ligger kvar i listan, och du går tillbaka till den med ett tryck från samma meny. Upp till åtta minns.',
  'Зачем «Сохранить» в окне игры?':
    'Vad är Spara till för i spelfönstret?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Det minns föremålets form, figuren, gesterna och storleken. Nästa gång du kommer in är allt där du lämnade det.',
  'Чем режим отличается от толчка?':
    'Hur skiljer sig ett läge från en stöt?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'Ett läge håller tills du släcker det med ett andra tryck, och det lyser kvar. En stöt går en gång och lyser inte; den lämnar bara ett tunt märke om att den tryckts senast.',
  'Почему кубы больше не исчезают?':
    'Varför försvinner kuberna inte längre?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Skyltfönstrets visningskuber levde kort, fem och femton minuter. Nu får de minst ett halvt dygn och startas om innan de tar slut. Riktiga kuber lever exakt så länge de fick när de skapades.',
  'Как сделать фото прямо в чат?':
    'Hur fotograferar jag direkt i chatten?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'Gemet → Kamera öppnar vår egen kamera. Ett tryck tar ett foto, ett långt tryck spelar in video upp till en minut. Galleriet är punkten intill, Foto eller video.',
  'Что такое галерея переписки?':
    'Vad är chattens galleri?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'Förstoringsglaset i chattens rubrik öppnar sökningen, och ovanför den en hylla: foton, videor, ljud och länkar från den chatten. Den samlas ur själva meddelandena och ingenting går någonstans.',
  'Как удалить сразу несколько сообщений?':
    'Hur raderar jag flera meddelanden på en gång?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'Ett långt tryck på ett meddelande sätter på markeringen, sedan kryssar du av dem du vill och trycker Radera i den nedre raden. Upp till hundra åt gången.',
  'Можно ли изменить своё сообщение?':
    'Kan jag rätta mitt eget meddelande?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Det kan du, dina egna och bara textmeddelanden: meddelandets meny → Redigera. Intill visas märket ”redigerat”. Chatten stängs inte medan du gör det.',
  'Что такое сторис?':
    'Vad är historierna?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Korta inlägg som lever ett dygn, ovanför listan med chattar: ett foto eller en video på upp till en minut. De ses en efter en och försvinner av sig själva efter ett dygn.',
  'Сколько фото можно в группу?':
    'Hur många foton får plats i en grupp?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Upp till sju foton, eller en video på upp till en minut. Plus en ikon ur uppsättningen och etiketter under beskrivningen.',
  'Что такое теги группы?':
    'Vad är gruppens etiketter?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Några ord, åtskilda med komman, som gruppen hittas med i sökningen.',
  'Видно ли участников группы?':
    'Syns gruppens medlemmar?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Ägaren bestämmer när den skapas: medlemslistan kan visas för alla eller förbli synlig bara för ägaren.',
  'Почему поле ссылки на видео убрали?':
    'Varför tog ni bort fältet för videolänk?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Någon annans länk gick sönder när den togs bort i andra änden, och plattformen kunde inte svara för det. En video laddas upp som en fil i vårt eget lager.',
  'Сколько длится видео в посте?':
    'Hur lång får videon i ett inlägg vara?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Just nu en fil på upp till 50 MB. På en större server blir det steg: 15 sekunder, en minut, tre minuter och femton.',
  'Что делает кнопка «Чаевые автору»?':
    'Vad gör knappen Dricks till upphovsmannen?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Den överför CUBE från ditt saldo till inläggets upphovsman i sin helhet, utan andel för plattformen. Beloppet är 1, 5, 10, 25 eller ditt eget.',
  'Как пожаловаться на видео?':
    'Hur anmäler jag en video?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'De tre punkterna under videon → Anmäl: du väljer ett skäl och kan lägga till egna ord. Det går till en levande människa.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Hur delar jag ett inlägg?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'De tre punkterna under videon → Dela. Du får en länk du kan skicka till vem du vill.',
  'Куда девается «Сохранить»?':
    'Vart lägger Spara saker?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'I din profil, på hyllan med det sparade, under bokmärkesikonen nedanför profilens flikar.',
  'Что видно в моём профиле?':
    'Vad syns i min profil?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'Två flikar: Shorts för de korta videorna, Inlägg för allt annat. Ett tryck på ett kort öppnar det precis som i flödet. Redigera och radera ser bara upphovsmannen.',
  'Как изменить профиль?':
    'Hur redigerar jag min profil?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'Pennknappen i din egen profil: namn, @användarnamn, beskrivning, kontotyp, status, länkar och adress.',
  'Чем бизнес-аккаунт отличается?':
    'Hur skiljer sig ett företagskonto?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Offentligt betyder att alla ser dig. Gömt betyder att ditt namn och din bild är gömda för andra människor. Företag lägger till en beskrivning av din verksamhet, länkar och en adress.',
  'Что показывает «онлайн» в шапке?':
    'Vad visar ”online” i rubriken?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Hur många människor som är i plattformen just nu enligt servern. Det uppdateras varje halvminut.',
  'Закрывается ли игра вместе с эфиром?':
    'Stängs spelet tillsammans med sändningen?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Ja. Hade sändningen kuber i sig stänger spelet av sig självt när den tar slut; annars hade föremålen flugit över en tom karta.',
  'Есть ли смайлы в эфире?':
    'Finns det emoji i en sändning?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Det finns, emoji-knappen intill skrivraden håller hela den gemensamma uppsättningen, samma som i chattarna.',
  'Что такое «Все вопросы»?':
    'Vad är Alla frågor?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'Hjälparens fullständiga handbok: mer än hundra frågor med svar, sorterade i avsnitt, med sökning på rubriken.',
  'Куда делась кнопка NET?':
    'Vart tog NET-knappen vägen?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'Vi tog bort den. Plattformen söker inte i det stora internet, och knappen lovade att den gjorde det. Hjälparen svarar om plattformen och hittar kuber, människor, grupper och sändningar.',
  'Почему звук повторялся дважды?':
    'Varför upprepades ljudet två gånger?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'Två olika bitar kod talade och ingen av dem avbröt den andra. Nu avbryter varje fras den förra, och samma text upprepas inte två gånger i rad.',
  'Как выключить голос совсем?':
    'Hur stänger jag av rösten helt?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'På sidan Röstkommandon finns en omkopplare mellan svar högt och svar tyst. Nu stänger den av på riktigt: förut styrde den bara en ingång och rösten gick runt den.',
  'Что хранится только в моём браузере?':
    'Vad sparas bara i min webbläsare?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Spelrekorden, inställningarna för spelet med kuberna, det valda språket, temat och bakgrunden, och listan över dina konton. Inget av det går till servern.',
  'Почему просят подтвердить удаление?':
    'Varför ber ni om bekräftelse för en radering?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Därför att den inte går att ta tillbaka. I chattarna frågar vi också vems kopia som ska bort, bara din eller allas.',
  'Что такое «У всех» при удалении?':
    'Vad betyder ”För alla” vid radering?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '”För mig” gömmer meddelandet bara från din egen skärm. ”För alla” ber servern att ta bort det hos den andra människan också.',
  'Сколько живёт сообщение с таймером?':
    'Hur länge lever ett meddelande med tidsgräns?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'Så länge du valt: fem minuter, en timme, ett dygn, en vecka eller för alltid. Knappen ∞ intill skrivraden.',
  'Как переслать сообщение?':
    'Hur vidarebefordrar jag ett meddelande?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Meddelandets meny → Vidarebefordra. Du väljer till vem.',
  'Что делает «В избранное»?':
    'Vad gör Spara i favoriter?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Det lägger meddelandet i Sparat, din egen anteckningsbok med noteringar och sparade saker.',
  'Как найти сообщение в переписке?':
    'Hur hittar jag ett meddelande i en chatt?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'Förstoringsglaset i chattens rubrik: det söker i texten, och pilarna hoppar mellan träffarna. Hyllan med foton, videor, ljud och länkar finns på samma ställe.',
  'Что такое «Пригласить в группу»?':
    'Vad är Bjud in till gruppen?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'En länk ur gruppens uppgifter: den som öppnar den går in i gruppen.',
  'Можно ли выйти из группы?':
    'Kan jag gå ur en grupp?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Det kan du, med en knapp i gruppens uppgifter. Går ägaren ur raderas inte själva gruppen.',
  'Сколько форм у предметов?':
    'Hur många former har föremålen?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Tjugo, plus din egen bild eller video ovanpå dem, och läget ”blandat”.',
  'Что такое шопинг?':
    'Vad är shoppingen?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'Marknadens andra avsnitt, för saker: sexton kategorier, ett kort med märket och upp till tjugo foton, och en roterande figur med märkets namn. Betalning och leverans sker mellan människorna.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Fråga med ord: till exempel ”hur tjänar jag” eller ”hitta kuben Art”.',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'Vad ska jag söka efter? Skriv något som ”hitta kuben Art” eller ”@anna”.',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'Om «{что}» har jag inget svar. Det jag kan är plattformen: CUBE och belöningar, gränser, swappen, plånboken, nycklarna, signalerna, kuberna och grupperna, spelet med kuberna, sändningarna, utseendet och röstkommandona.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Belöningar kommer i CUBE en gång per dygn med Silver och Gold; med VIP är de bara för övning: en aktiv dag online, egna inlägg och kommentarer från 10 000 visningar, inbjudna som betalat prenumeration och bonusar för en vecka, en månad och ett år i rad. Exakta satser finns under ”Tjäna”.",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Nya chattar 20, inlägg 50, kommentarer 50, gilla 500, följningar 500. Visningar går inte att blåsa upp. Räkningen sker per UTC-dygn: når du gränsen räknas handlingen bara inte, det blir inget straff.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Via swappen: du växlar intjänade CUBE till krypto och anger din adress. Från 5 $ per begäran, upp till 2000 $ per dygn; nätverksavgiften betalas av mottagaren. Vi kontrollerar manuellt och skickar, oftast inom en arbetsdag. Det finns inga dollarutbetalningar till kort.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP är gratis: 3 kuber, flöde, spel, chattar och grupper. Silver kostar 14 CUBE i månaden: 11 kuber, signaler, marknad, livesändningar och CUBE-belöningar. Gold kostar 30 CUBE i månaden: 33 kuber och allt på en gång.",
  "Что даёт подписка?":
    "Vad ger en prenumeration?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver och Gold låser upp riktiga CUBE-belöningar (med VIP är de för övning), signaler, marknaden, livesändningar och fler kuber. Från Silver till Gold kan du byta direkt: resten av Silver räknas om till Gold-dagar. Från Gold till Silver först när Gold tar slut.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Reaktioner visar författaren att du gillade inlägget. De ger inga CUBE: inlägg och kommentarer betalas från 10 000 visningar. Du kan ge upp till 500 gilla per dag.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Trettio gåvor, från Rosen för 1 CUBE till Legendkuben för 1000. Hälften av priset går till värden, hälften stannar hos plattformen.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Nej. Spel ger poäng och ett personligt rekord, sparat i din webbläsare. CUBE krediteras av servern för aktivitet och visningar: att rita mynt i webbläsaren vore att ljuga.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "Vad är nytt i fönstret Spel?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Sex flikar: Spel, Appar, Konst, Musik, Nytt och Mina. Spel och appar gör folk själva, i Konst lägger konstnärer upp sina verk och i Musik lägger musiker upp beats och låtar. Plusset överst skapar något nytt för fliken du står på.",
  "Игры, арт и музыка":
    "Spel, konst och musik",
  "Как сделать свою игру или приложение?":
    "Hur gör jag mitt eget spel eller min egen app?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Fönstret Spel, plus överst, Skapa projekt. Välj spel eller app, ge namn, beskrivning, ikon och färg. Lägg till filer i JavaScript, Python eller HTML och markera huvudfilen med en stjärna. Kör startar projektet direkt, Kolla kör koden genom regler och AI, bocken publicerar.",
  "Безопасно ли запускать чужие игры?":
    "Är det säkert att köra andras spel?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Ja. Ett spel körs i en stängd sandlåda och når inte ditt konto, din plånbok, dina chattar eller internet. Före release kontrollerar en maskin koden: mining, stöld av nycklar och lösenord och försök att ta sig ut ur spelet släpps inte igenom.",
  "Как игра попадает в общий магазин?":
    "Hur hamnar ett spel i den gemensamma butiken?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Först står det i Nytt. Det flyttas till butiken när det fått 3 gillanden och minst 70 % bra betyg. 5 anmälningar från olika personer döljer spelet: bara upphovspersonen ser det tills det är rättat och har klarat kontrollen igen.",
  "Сколько можно выкладывать в сутки?":
    "Hur mycket kan jag publicera per dag?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Spel och appar, verk i Konst och låtar i Musik: 1 av varje på Vip, 3 på Silver, 5 på Gold per dag. Det räknas per UTC-dygn och nollställs vid midnatt.",
  "Что такое раздел «Арт»?":
    "Vad är avdelningen Konst?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "En flik i fönstret Spel för konstnärer: verk som rutor och urvalen Nytt, Populära, Mina och Utkast. Varje verk har gilla, dricks, gåva och Remix.",
  "Как нарисовать и выложить работу?":
    "Hur ritar och publicerar jag ett verk?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "På fliken Konst trycker du på plus: en duk öppnas med penslar, lager, palett, suddgummi, fyllning, ångra och tryckkänslighet. Du kan också ladda upp en färdig bild, GIF eller animation. Utkast sparas bara i den här webbläsaren och skickas inte till servern.",
  "Что делает «Повторить»?":
    "Vad gör Remix?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Den öppnar din egen version av någon annans verk: i Konst en duk ovanpå bilden, i Musik studion med låtens beat.",
  "Что такое раздел «Музыка»?":
    "Vad är avdelningen Musik?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "En flik i fönstret Spel med upphovspersoners beats och låtar: Alla, Beats, Låtar, Nytt, Gillade och Mina. En låt kan du lyssna på, gilla, skicka dricks eller gåva till, lägga i din spelare eller ladda ner.",
  "Как сделать минус или песню?":
    "Hur gör jag ett beat eller en låt?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "På fliken Musik trycker du på plus: studion öppnas. 4×4-pads för trummor, bas, ackord och röst, ett rytmrutnät på 16 steg med åtta mönster, ett piano på två oktaver, ett låtblad för att spela in rösten över beatet med effekter eller till din egen mp3, och ett ljudblad för tempo och spårens volym. Utkastet sparas av sig självt, bocken mixar låten till mp3 eller wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Vem kan skicka dricks eller en gåva till en upphovsperson?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Vem som helst, även på Vip: ingen plan behövs. Spel, appar, verk och låtar har alla knapparna Dricks och Gåva.",
  "Играет ли музыка при переходе между разделами?":
    "Fortsätter musiken när jag byter avdelning?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Ja. Låten fortsätter på den nya sidan från samma sekund, med en kort paus medan sidan laddas. STOPP-knappen eller krysset stoppar den helt.",
  "Что такое соцсети в кубе?":
    "Vad är sociala medier i kuben?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "Knappen Sociala medier med en jordglob i världsfältet. Du väljer en plattform, lägger till en kanallänk med + och tittar sedan på den direkt i kuben. Från kuben kan du bara skriva i dina egna Telegram-kanaler där CubeWorld-boten är admin. Privata kanaler stöds inte.",
  "Соцсети, смайлы и чаты":
    "Sociala medier, emoji och chattar",
  "Какие соцсети открыты на моём тарифе?":
    "Vilka sociala medier är öppna i min plan?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "På Vip Instagram, Telegram, VK och YouTube. Silver och Gold öppnar alla 23 plattformar: även Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky med flera.",
  "Где GIF, стикеры и мемы?":
    "Var finns GIF:ar, klistermärken och memes?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "Knappen 🙂 nere till höger i varje fält där du skriver text: inlägg, beskrivningar, Om mig och andra. Där finns emoji, GIF:ar, klistermärken, memes och avatarer. Kodfält saknar den med flit: en emoji skulle förstöra koden.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Kan jag vidarebefordra ett meddelande till mitt Sparat?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Ja. I fönstret Vidarebefordra är första raden alltid Sparat, din personliga anteckningsbok.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Min avatar",
  "Что такое «Мой аватар»?":
    "Vad är ”Min avatar”?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Din figur av kuber. Du väljer en kropp och klär den: garderobens 84 plagg är gratis, plagg från ”Samlarobjekt” och från kreatörer kan köpas, och ett eget plagg kan du göra själv.",
  "Где открыть «Мой аватар»?":
    "Var öppnar jag ”Min avatar”?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Fönstret ”Spel”, den första ikonen med en liten figur i raden av flikar. ”Jag i den virtuella världen” öppnas: figuren till vänster, garderoben till höger.",
  "Как одеть аватара?":
    "Hur klär jag min avatar?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Välj en avdelning i garderoben och tryck på ett plagg: det är på. Tryck igen: av. En plats har ett plagg. Plagget du har på dig har färger och ”Egen färg”.",
  "Как поменять тело, кожу, глаза и лицо?":
    "Hur ändrar jag kropp, hud, ögon och ansikte?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Avdelningen ”Kropp”: manlig eller kvinnlig figur, 11 hudfärger, 7 ögonfärger, 6 ansiktsuttryck och Rouge.",
  "Что делают кубик и «Начать заново»?":
    "Vad gör kuben och ”Börja om”?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "Kuben högst upp sätter ihop en slumpad look ur garderoben. ”Börja om” tar tillbaka standardlooken.",
  "Сохраняется ли мой аватар?":
    "Sparas min avatar?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Ja, av sig själv, vid varje ändring. Looken ligger i webbläsaren och på servern, så din avatar är densamma på telefon och dator.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Hur många plagg finns i garderoben, och är de gratis?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 plagg i åtta avdelningar: hår, mössor, ansikte, överdel, underdel, skor, tillbehör och i händerna. Alla är gratis och passar både den manliga och den kvinnliga figuren.",
  "Что такое «Коллекции»?":
    "Vad är ”Samlarobjekt”?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "En avdelning före ”Från kreatörer”: 30 serier med 28 plagg, 840 betalplagg. Rang från Mini till Mytisk, priser från 0.2 till 10 000 CUBE. Pengarna går till plattformen.",
  "Как купить вещь для аватара?":
    "Hur köper jag ett plagg till avataren?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Tryck på plagget och sedan ”Prova” för att se det gratis, eller ”Köp för N CUBE”. Ett köpt plagg stannar för alltid och visar ”Köpt”.",
  "Как создать свою вещь?":
    "Hur gör jag ett eget plagg?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "”Från kreatörer”, ”Skapa plagg”. Välj grund, huvudfärg, andra färg och mönster, rita ett märke på 10×10, ge namn och pris. ”Ta på mig” behåller det åt dig, ”Publicera i butiken” visar det för alla.",
  "Как поставить цену своей вещи?":
    "Hur sätter jag pris på mitt plagg?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "Vid publicering väljer du ”Gratis” eller ”För CUBE”, från 1 till 100 000. Senare ändrar myntknappen på kortet under fliken ”Mina” priset.",
  "Сколько вещей можно выкладывать в сутки?":
    "Hur många plagg kan jag publicera per dygn?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 plagg per dygn. Räkningen går per UTC-dygn och nollställs vid midnatt.",
  "Кому идут деньги за вещи?":
    "Vem får pengarna för plagg?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "För plagg från kreatörer hälften var: hälften till kreatören, hälften till plattformen. Likadant gåvor. Dricks för ett plagg går i sin helhet till kreatören. För Samlarobjekt går allt till plattformen.",
  "Что будет, если на вещь пожалуются?":
    "Vad händer om ett plagg anmäls?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 anmälningar från olika personer döljer plagget: bara kreatören ser det. Ditt eget plagg kan du radera med papperskorgsknappen.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Berättelser och musik",
  "Цены у авторов":
    "Upphovsmäns priser",
  "Карта миссий":
    "Uppdragskarta",
  "Дух":
    "Ande",
  "Как сделать историю?":
    "Hur gör jag en berättelse?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Pluset i berättelseraden eller med rösten ”berättelse”. En 9:16-bild öppnas i helskärm: till höger ”Text”, ”Dekaler”, ”Ljud”, ”Nämn”, ”Rita”, ”Ladda ner”, längst ner en bildtext, ”Din berättelse” eller ”Nära vänner” och en pil. En berättelse lever ett dygn.",
  "Как добавить музыку к истории?":
    "Hur lägger jag musik på en berättelse?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "Knappen ”Ljud”: sök och stämningar, med ett reglage väljer du delen. Du behöver inte söka, en låt väljs efter fotots färger. ”Ingen musik” tar bort den.",
  "Что такое «Близкие друзья»?":
    "Vad är ”Nära vänner”?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "En berättelse bara för personer på din lista. Första gången ber knappen dig välja personer, sedan ”Redigera lista”. Hos dem har berättelsen etiketten ”Nära vänner” och en grön ring.",
  "Как отметить человека в истории?":
    "Hur nämner jag någon i en berättelse?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "Knappen ”Nämn”, upp till tio per berättelse. Den som tittar trycker på den och kommer till personen.",
  "Можно ли сохранить свою историю себе?":
    "Kan jag spara min berättelse själv?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Ja, knappen ”Ladda ner” i redigeraren sparar den färdiga bilden på enheten.",
  "Как добавить музыку к посту или шорту?":
    "Hur lägger jag musik på ett inlägg eller en short?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "När du skapar ett inlägg eller en short, knappen ”Musik”, samma fönster som för berättelser. I flödet spelas låten med inlägget.",
  "Можно ли продавать свою игру, арт или трек?":
    "Kan jag sälja mitt spel, min konst eller min låt?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Ja. Välj vid publicering ”Gratis” eller ”För CUBE”, från 1 till 100 000. Inget abonnemang behövs, det går även med Vip.",
  "Почему работа размыта или не играет?":
    "Varför är ett verk suddigt eller spelas inte?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "Det är ett betalt verk. Konst är suddig tills den köpts, en låt saknar ljud, ett spel startar inte. Knappen ”Köp för N CUBE” öppnar det för dig för alltid.",
  "Как поменять цену своей работы?":
    "Hur ändrar jag priset på mitt verk?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Konst och låtar: med prisknappen i verkets fönster. Spel och appar: i redigeraren. Den som redan köpt behåller det.",
  "Кому идут деньги за покупку работы?":
    "Vem får pengarna när ett verk köps?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Hälften var: hälften till upphovsmannen, hälften till plattformen. Gåvor till verk delas likadant. Dricks går i sin helhet till upphovsmannen.",
  "Что такое карта миссий?":
    "Vad är uppdragskartan?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "En steg-för-steg-introduktion till CubeWorld, som att spela igenom ett spel: 125 planetnivåer i 25 zoner, från nyckeln till rangen ”CubeWorlds Förnuft och Ande”. Varje nivå har en förklaring och en ”Starta”-knapp som tar dig dit.",
  "Где открыть карту миссий?":
    "Var öppnar jag uppdragskartan?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "Raketen på startsidan, raketen i världen mellan jordgloben och ”Spel”, sektionernas sidhuvud, andens meny eller med rösten ”uppdrag”. Efter nyckeln öppnas kartan av sig själv.",
  "Как засчитывается уровень?":
    "Hur räknas en nivå?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "Servern ser själva handlingen: ett inlägg, en grupp, en sändning, en låt. Introduktionsnivåer räknas när du tittat in via ”Starta”, lektioner med ”Uppfattat”. Det du gjort tidigare räknas av sig självt.",
  "Можно ли пропустить уровень?":
    "Kan jag hoppa över en nivå?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Ja, ”Hoppa över, kan det”. Vägen går vidare, men utan erfarenhet och guld. Gör du handlingen senare räknas nivån.",
  "Какие есть звания?":
    "Vilka rang finns?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Gnista från 0 nivåer, Gäst från 5, Ande från 15, Invånare från 30, Mästare från 45, Skapare från 60, Stjärna från 75, Legend från 90. Alla 125 nivåer ger rangen ”CubeWorlds Förnuft och Ande”.",
  "Что значит «Портфолио: лицо или аноним»?":
    "Vad betyder ”Portfolio: ansikte eller anonym”?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "Det är du som människa. Lägg ett foto eller en video i profilen så att folk känner igen dig, eller tryck ”Förbli anonym”. Båda vägarna räknar nivån.",
  "Что за уровень «Тренажёр Kvarc»?":
    "Vad är nivån ”Kvarc-tränare”?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc är en kryptobörssimulator under ”Tjäna”. Öppna den och gå igenom introduktionen, sedan guidar den dig själv.",
  "Что такое дух?":
    "Vad är anden?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "Den är din skyddsängel. Din avatar inuti en glasform. Den flyger över alla sidor och ovanför fönster, ett tryck öppnar menyn. En gäst utan nyckel ser den på startsidan.",
  "Как поменять форму духа?":
    "Hur ändrar jag andens form?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Andens meny → ”Färg och genomskinlighet”. Där finns 20 former i ett reglage, från kub och kula till hjärta och blixt. Inuti ”Min avatar inuti” eller ”Bara ljus”.",
  "Как поменять цвет и прозрачность духа?":
    "Hur ändrar jag andens färg och genomskinlighet?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Andens meny → ”Färg och genomskinlighet”, två reglage, ”Klart”. Valet sparas även på servern, anden är densamma på en annan enhet.",
  "Как передвинуть духа?":
    "Hur flyttar jag anden?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Dra den med fingret eller musen vart du vill. Platsen kommer man ihåg.",
  "Что в меню духа?":
    "Vad finns i andens meny?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Tryck på anden: ”Uppdragskarta”, ”Klä avataren”, ”Färg och genomskinlighet”, ”Portfolio”, ”Musik”, ”Göm anden”. En gäst kan använda kartan, färgen och musiken.",
  "Как спрятать или вернуть духа?":
    "Hur gömmer jag anden eller tar tillbaka den?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "”Göm anden” i dess meny. Ta tillbaka: öppna uppdragskartan, tryck på anden högst upp och välj ”Låt den flyga”.",
  "Что за иконка аватара в профиле?":
    "Vad är avatarikonen i en profil?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "Den första ikonen i profilens sidhuvud. Den öppnar personens 3D-figur, som du kan snurra. I din egen profil finns knappen ”Redigera avatar” där.",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Kan jag ge någon dricks eller en gåva bara sådär?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Ja: i någon annans profil, avatarikonen → ”Dricks” eller ”Gåva”. Inte för ett inlägg eller verk, bara sådär. Dricks går i sin helhet till personen, en gåva delas lika med plattformen.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Hur sätter jag min avatar i ”Dans med kuber”?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "”Dans med kuber” → ”Figur” → första rutan ”Min avatar”. Den står mitt i världen i stället för pandan, med kuberna runt omkring. Klappa, kittla, slå, gester, egna handlingar och röst fungerar, och den syns i 2D, 3D och i sändning.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Skickar CUBE till skaparen. Dricks är en personlig betalning: den går i sin helhet till skaparen, plattformen tar ingenting. Belopp 1, 5, 10, 25 eller eget.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Hur skriver jag till en vän med rösten?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Slå på mikrofonen och säg ”öppna chatten med …” med vännens namn, sedan ”skriv till …” och texten. Texten hamnar i fältet och skickas först med det separata ordet ”skicka”. Ordet ”avbryt” raderar den. Namn förstås med både latinska och kyrilliska bokstäver.",
  "Как стереть текст голосом?":
    "Hur raderar jag text med rösten?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Det fungerar i chattar, grupper och ”Sparat”. ”rensa texten” tömmer fältet, ”radera sista ordet” tar bort ett ord, ”återställ texten” hämtar tillbaka det raderade. Meddelanden som redan skickats raderas aldrig med rösten. Vill du skriva till dig själv, säg ”skriv i favoriter” och texten.",
  "Как писать в группу голосом?":
    "Hur skriver jag i en grupp med rösten?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Säg ”öppna gruppen …” med namnet på din grupp, eller ”skriv i gruppen …”, namnet och texten. Det separata ordet ”skicka” skickar.",
  "Как создавать голосом арты, товары и посты?":
    "Hur skapar jag konst, varor och inlägg med rösten?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Öppna skaparfönstret och säg fältets namn och värdet: ”namn …”, ”beskrivning …”, ”pris 50”. Knappar trycks med sitt namn, och duken förstår även färger. Det separata ordet ”klart” publicerar. Pengar och radering bekräftas aldrig med rösten, bara med fingret.",
  "Как искать голосом?":
    "Hur söker jag med rösten?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Säg ”hitta” och vad du behöver. På marknadssidan söker du varor så.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Nästan allt fungerar med rösten: avdelningar, chattar, grupper, formulär, sökning, spelet med kuber. Hela listan finns på sidan med röstkommandon, som öppnas från Utseende eller med rösten. Där väljer du också högt eller tyst svar.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "På appens alla 33 språk. Talspråket väljs på kommandosidan och i Utseende; tills dess är det samma som appens språk.",
});
