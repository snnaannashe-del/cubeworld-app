/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-ro.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('ro', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Postări, videoclipuri și clipuri rotunde. Tot de aici se deschid comentariile și reacțiile.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Conversații private, mesaje vocale și clipuri rotunde, cele salvate.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Comunități publice: chat comun, flux de evenimente, membri.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Semnale de tranzacționare: direcție, intrare, țintă și stop. Prețul îl urmărește serverul singur.',
  'Объявления и обмен между людьми.':
    'Anunțuri și schimb între oameni.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Ratele recompenselor, swapul și tot ce aduce CUBE.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Soldul tău de CUBE, alimentări, retrageri și istoric.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'Ce se întâmplă cu cuburile și postările tale, în cifre.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE este moneda internă a platformei. Serverul o acordă o dată pe zi pentru activitate: zi activă, postările și comentariile tale, oamenii pe care i-ai invitat. În swap prețul CUBE este fix: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'Serverul închide recompensele o dată pe zi. Se numără: o zi activă online, postările și comentariile tale de la 10 mii de vizualizări, invitații care au plătit abonamentul, și sporurile pentru o săptămână, o lună și un an la rând. Ratele exacte sunt mereu la zi în secțiunea Câștigă.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'Ca să nu se poată umfla nimic prin trucuri, serverul ține limite zilnice: 20 de chaturi noi, 500 de aprecieri, 50 de comentarii, 500 de urmăriri. Vizualizările nu se pot umfla deloc, se numără doar din afișări reale. Cât a mai rămas azi se vede în Câștigă.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'Swapul schimbă cripto în CUBE și înapoi: 16 monede și rețelele lor, cursul se ia în clipa cererii, CUBE se socotește la $0.50. Intrările și retragerile trec printr-un furnizor de plăți; cheile de la burse sau portofele ale nimănui nu le luăm și nu le păstrăm. Se poate retrage doar ce ai câștigat, nu ce a fost dat cadou.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'Portofelul arată soldul de CUBE, istoricul și butoanele de alimentare și retragere. Alimentarea și retragerea se fac prin swap.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Cheia deschide posibilități: Free este baza, Silver este extins, Gold dă mai multe cuburi și statistici. Cheile se cumpără cu CUBE. Abonamentul Premium dă o parte din fondul de recompense după contribuția ta din lună.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'Semnalul înseamnă direcție, punct de intrare, țintă și stop. Serverul urmărește singur prețul și închide semnalul la țintă sau la stop. Chei de la burse nu cerem: tranzacționezi tu, la tine.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'Reacția de sub o postare aduce CUBE autorului. Se pot da până la 500 de aprecieri pe zi, mai departe serverul pur și simplu nu le mai numără.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'Cubul este spațiul tău: chat, flux, camere private și un cronometru de viață. Se creează cu «+» în lume. Oamenii se cheamă prin link sau prin cheia cubului.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'Cubul este o lume aparte în interiorul platformei: are numele său, coperta, chatul, fluxul și durata de viață. Cuburile se văd pe hartă, se poate umbla printre ele și se poate intra în ele.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Grupurile sunt comunități publice: chat comun, flux de evenimente și listă de membri. Al tău îl poți crea în secțiunea Grupuri.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'Jocul cu cuburi se deschide cu un buton de pe hartă. Acțiunile se împart în împingeri (explozie, aruncări, aruncat în sus, artificii, haos) și moduri (lăsat să cadă sau fără greutate, unul din două, magnet, vârtej, înghețare). Modurile se adună și țin până le scoți. Toate merg cu butonul, cu un gest în fața camerei și cu vocea.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'În joc se pot porni gesturile: o mișcare în lateral e aruncare, în sus e aruncat în sus, în jos e lăsat să cadă, palma înainte e explozie, un cerc e vârtej, ambele mâini e haos. Imaginea de la cameră nu pleacă nicăieri, totul se calculează chiar pe dispozitivul tău.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Obiectele nu sunt doar cuburi: cristal, triunghi, octaedru, sferă, piramidă, prismă, stea, icosaedru, inel, dolar, euro, yuan. Poți pune imaginea ta sau un videoclip al tău de până la 15 secunde; cel vertical 9:16 se taie din centru în pătrat.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'În joc sunt opt personaje: pisică, vecin, câine, robot, fantomă, panda, broască și extraterestru. Pot fi mângâiate, gâdilate și scuturate, și răspund prin voce și mișcare. Acțiunea ta se adaugă cu un buton: nume, comandă, descriere și cu ce se face (cu mâna, piciorul, capul sau tot corpul).',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Aspectul schimbă culoarea și transparența ferestrelor: Culoarea 1 sunt titlurile și barele, Culoarea 2 este fereastra însăși, Culoarea 3 este coperta și rama portofoliului. Fundalurile conversațiilor se aleg în același loc, ale tale pot fi puse în 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Cu vocea merge aproape tot: secțiunile, jocul, formele, personajele, peste nouăzeci de comenzi. Lista completă în toate cele douăzeci de limbi este pe pagina Comenzi vocale: se deschide din Aspect sau spunând «comenzi vocale». Comutatorul pentru răspuns cu voce sau în tăcere este tot acolo.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Documentele se deschid din meniul contului → Documente. Sunt șapte: condițiile de utilizare, politica de confidențialitate, regulile comunității, recompense și limite, swap și plăți, abonament și chei, cameră și microfon. Merge și cu vocea, spune «documente».',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Invită un prieten cu linkul tău: când își alimentează contul prima dată, primiți amândoi un bonus CUBE, iar când plătește un abonament, primești și tu CUBE. Bonusul funcționează dacă ți-ai alimentat și tu contul măcar o dată. Linkul e în „Recomandări” și sub butonul „Invită un prieten”.",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'Portofoliul este vitrina profilului: copertă, descriere și lucrări. Înfățișarea copertei și a ramei se schimbă cu Culoarea 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Statisticile arată ce se întâmplă cu cuburile și postările tale: vizualizări, reacții, oamenii care vin.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'În profil poți ascunde numele și poza, în locul lor va fi un număr anonim. Dar asta te ascunde de ceilalți oameni, nu de server: adresa IP a unei conexiuni o vede orice site de pe internet, și al nostru la fel. Ceva care să ascundă IP-ul nu există în aplicație.',
  'Маркетплейс: объявления и обмен между людьми.':
    'Marketplace-ul înseamnă anunțuri și schimb între oameni.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Postările, comentariile, reclamele, numele și descrierile trec printr-o verificare. Ce este clar interzis nu se publică, ce este discutabil merge la o verificare umană. Marketplace-ul nu este atins de această verificare.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Bună. Sunt asistentul platformei: răspund despre cuburi, recompense, portofel, joc și setări, și găsesc de asemenea cuburi, oameni și grupuri. Întreabă în cuvinte, de pildă «cum câștig», «caută cubul Art», «cine e @anna». Despre restul lumii este fila NET de alături.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE și bani',
  'Что такое CUBE?':
    'Ce este CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE sunt punctele interne ale platformei. Serverul le acordă o dată pe zi pentru activitate. În swap prețul este fix: 1 CUBE = $0.50. Nu este titlu de valoare și nu este o promisiune de venit.',
  'Как заработать?':
    'Cum câștig?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Socotește serverul și închide ziua o dată la 24 de ore: zi activă online, postările și comentariile tale de la 10 mii de vizualizări, reacțiile de sub postările tale, invitații care au plătit abonamentul, și sporurile pentru o săptămână, o lună și un an la rând. Ratele exacte sunt în Câștigă.',
  'Какие лимиты в сутки?':
    'Ce limite sunt pe zi?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 de chaturi noi, 500 de aprecieri, 50 de comentarii, 500 de urmăriri. Vizualizările nu se pot umfla deloc. Socoteala merge pe zile UTC; dacă ai atins limita, acțiunea pur și simplu nu se numără, și nu există pedeapsă pentru asta.',
  'Что считается накруткой?':
    'Ce se consideră trucaj?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Pachete de conturi, aprecieri și urmăriri automate, cumpărarea de vizualizări, înțelegeri pentru reacții reciproce. Recompensele obținute astfel se retrag.',
  'Как работает свайп?':
    'Cum funcționează swapul?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'Swapul schimbă cripto în CUBE și înapoi: 16 monede și rețelele lor. Cursul criptomonedei se ia în clipa cererii, CUBE se socotește la $0.50. Primirea și trimiterea trec printr-un furnizor de plăți.',
  'Как пополнить кошелёк?':
    'Cum alimentez portofelul?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Prin swap: creezi o cerere, primești o adresă și o sumă, și trimiți transferul din propriul portofel. Contează ca moneda și rețeaua să coincidă cu cererea, altfel transferul nu se mai poate recupera.',
  'Как вывести деньги?':
    'Cum retrag banii?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'Cererea de retragere se creează spre adresa ta, iar comisionul rețelei îl plătește cel care primește. Verificăm și trimitem manual, de obicei într-o zi lucrătoare.',
  'Почему вывести можно не всё?':
    'De ce nu pot retrage tot?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Se retrage doar ce ai câștigat. CUBE acordați cadou sau ca bonus se cheltuiesc în interiorul platformei, dar nu se retrag; altfel ar fi de ajuns să împarți cadouri și să le prefaci în bani.',
  'Какие монеты поддерживаются?':
    'Ce monede sunt acceptate?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 monede și rețelele lor: BTC, ETH, USDT, USDC, BNB și încă unsprezece din primele după rulaj. Lista completă cu rețele este în fereastra swapului.',
  'Что если отправил не в ту сеть?':
    'Și dacă am trimis pe rețeaua greșită?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'Un transfer în blockchain nu se poate întoarce. Scrie imediat la suport: uneori se poate ajuta, dar nu se poate promite. De aceea rețeaua din cerere și cea din portofel trebuie să coincidă.',
  'Берёте ли вы ключи от бирж?':
    'Luați cheile de la burse?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Nu. Nici chei de la burse, nici fraze seed, nici acces la portofelul tău nu cerem și nu primim. Dacă cineva cere așa ceva în numele platformei, este un escroc.',
  'Платите ли вы налоги за меня?':
    'Plătiți impozitele mele?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Nu. Ce datorezi statului hotărăști și plătești singur. Nu suntem agent fiscal.',
  'Ключи и подписка':
    'Chei și abonament',
  'Какие бывают ключи?':
    'Ce chei există?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free este baza, Silver este extins, Gold dă mai multe cuburi și statistici. Cheia se ridică cu CUBE în Magazinul de chei.',
  'Что даёт Premium?':
    'Ce dă Premium?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'O parte din fondul de premii, transmisiuni, semnalele tale, analiza cubului, crearea de fișiere, vânzarea în piață, bacșiș și cadouri, mai multe cuburi și mai mult loc. Lista întreagă este în «Documente».',
  'Сколько стоит подписка?':
    'Cât costă abonamentul?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Argint costă 14 CUBE pe lună sau 120 CUBE pe an. Aur: 30 CUBE pe lună sau 252 CUBE pe an. Cifrele exacte sunt mereu în fereastra abonamentului.',
  'Как отменить подписку?':
    'Cum anulez abonamentul?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'Oricând: duce la capăt perioada plătită și nu se prelungește. Ce s-a plătit pentru perioada curentă nu se întoarce, în afara cazurilor în care legea cere restituirea.',
  'Я потерял ключ: что делать?':
    'Mi-am pierdut cheia, ce fac?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Nu se poate recupera. Nu cerem nici e-mail, nici telefon, deci nu avem cu ce verifica dacă acel cont este al tău. Cheia este contul; ține-o unde n-o pierzi.',
  'Можно ли передать ключ другому?':
    'Pot da cheia altcuiva?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Poți, dar tot ce se face cu ea se socotește făcut de tine.',
  'Кубы и группы':
    'Cuburi și grupuri',
  'Что такое куб?':
    'Ce este un cub?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'Cubul este o lume aparte în interiorul platformei: nume propriu, copertă, chat, flux, camere private și durată de viață. Cuburile se văd pe hartă și se poate intra în ele.',
  'Как создать куб?':
    'Cum creez un cub?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Cu «+» în lume sau în Universul meu. Stabilești numele, coperta, tipul și durata de viață. Oamenii se cheamă prin link sau prin cheia cubului.',
  'Что такое таймер жизни куба?':
    'Ce este cronometrul de viață al cubului?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'Cubul trăiește timpul stabilit, apoi se închide. Durata se alege la creare, de la o oră la un an.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'Ce sunt grupurile?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Comunități publice: chat comun, flux de evenimente și listă de membri.',
  'Как найти куб или человека?':
    'Cum găsesc un cub sau o persoană?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Scrie chiar aici: «caută cubul Art», «@anna», «grup de fotografie». Caut pe platformă și arăt cartonașe: cuburi, oameni, grupuri și transmisiuni care merg chiar acum.',
  'Лента и посты':
    'Flux și postări',
  'Как выложить пост?':
    'Cum public o postare?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Cu butonul de creare din flux. Sunt permise un videoclip, o imagine, un titlu și o descriere.',
  'Почему пост не опубликовался?':
    'De ce nu mi s-a publicat postarea?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'Textul nu a trecut verificarea dinaintea publicării. Mesajul spune motivul: mărfuri interzise, escrocherie, amenințări și altele. Regulile sunt în Documente, iar dacă e o greșeală, scrie la suport.',
  'Что дают реакции?':
    'Ce aduc reacțiile?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'Reacția de sub o postare aduce CUBE autorului. Se pot da până la 500 de aprecieri pe zi.',
  'Как пожаловаться на пост?':
    'Cum raportez o postare?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Sub fiecare postare și fiecare mesaj există un buton de raportare. Raportul merge la o verificare umană.',
  'Сколько просмотров нужно для начисления?':
    'Câte vizualizări sunt necesare pentru recompensă?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'De la 10 mii de afișări reale: postările și comentariile tale încep să aducă CUBE de la acest prag.',
  'Игра с кубами':
    'Jocul cu cuburi',
  'Как играть кубами?':
    'Cum mă joc cu cuburile?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'Butonul jocului este pe hartă. Cuburile zboară între pereți și nu pot ieși. Acțiunile se apasă cu butonul, se arată cu mâna în fața camerei sau se spun cu voce tare.',
  'Что такое режимы и толчки?':
    'Ce sunt modurile și împingerile?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Împingerile sunt explozia, aruncările, aruncatul în sus, artificiile și haosul: merg o dată și lucrează peste tot. Modurile țin până le scoți și se adună: gravitația (lăsat să cadă SAU fără greutate), magnet, vârtej, înghețare.',
  'Как работают жесты рукой?':
    'Cum funcționează gesturile mâinii?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'O mișcare în lateral e aruncare, în sus e aruncat în sus, în jos e lăsat să cadă, palma înainte e explozie, un cerc e vârtej, ambele mâini e haos. Cadrele se prelucrează chiar pe dispozitivul tău și nu pleacă nicăieri.',
  'Какие есть формы?':
    'Ce forme există?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Cub, cristal, triunghi, octaedru, sferă, piramidă, prismă, stea, icosaedru, inel, dolar, euro, yuan, și imaginea ta. În plus «amestecat», unde fiecare obiect are forma lui.',
  'Как поставить свою картинку?':
    'Cum pun imaginea mea?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'În joc → Forma obiectului → căsuța «A mea». Cel mai bine merge una pătrată; cea verticală 9:16 se taie din centru. Apasă «A mea» din nou ca s-o schimbi.',
  'Можно ли поставить видео?':
    'Se poate folosi un videoclip?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Da, de până la 15 secunde. Mai lung nu se primește. Videoclipul rezistă și la reîncărcarea paginii.',
  'Кто такие персонажи?':
    'Cine sunt personajele?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Opt personaje: pisică, vecin, câine, robot, fantomă, panda, broască, extraterestru. Pot fi mângâiate, gâdilate și scuturate, și răspund prin voce și mișcare.',
  'Как добавить своё действие?':
    'Cum adaug acțiunea mea?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Cu un buton în secțiunea personajelor: nume, comandă, descriere și cu ce se face (cu mâna, piciorul, capul sau tot corpul). Acțiunea în sine se alege din șaisprezece efecte gata făcute.',
  'Как крутятся предметы?':
    'Cum se rotesc obiectele?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Cinci moduri: în sensul axei, împotriva axei, peste vârf, pe dedesubt, și de-a valma. Rotirea din aruncare se adaugă peste modul ales.',
  'Как начать эфир?':
    'Cum încep o transmisiune?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'Butonul Transmisiune din flux sau comanda vocală «transmisiune». Alegi un titlu și un mod, și ești în direct. Privitorii primesc imaginea direct de la tine.',
  'Какие режимы эфира?':
    'Ce moduri de transmisiune există?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Cameră și cuburi: scena peste imaginea camerei, cu gesturile funcționând. Doar cuburi: scena fără cameră. Transmisiune curată: doar camera, fără comentarii, reacții și cadouri.',
  'Сколько зрителей выдержит эфир?':
    'Câți privitori duce o transmisiune?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'Imaginea merge direct de la cel care transmite la fiecare privitor, deci atârnă de conexiunea lui: pe o linie de acasă se uită comod zece-cincisprezece oameni. O sală mai mare are nevoie de un server de retransmisie.',
  'Что такое подарки?':
    'Ce sunt cadourile?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Treizeci de cadouri, de la Trandafir cu 1 CUBE până la Cubul Legendă cu 1000. Cadoul este un transfer de CUBE către cel care transmite, în întregime; platforma nu ia nimic.',
  'Как закончить эфир?':
    'Cum închei transmisiunea?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'Butonul Încheie transmisiunea din antetul ferestrei, se vede în orice mod. Închiderea ferestrei cu crucea nu oprește transmisiunea: merge până apeși Încheie.',
  'Голос и языки':
    'Voce și limbi',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Ce comenzi vocale există?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Peste nouăzeci: secțiuni, ferestre, creare, flux, joc, forme, personaje, control. Lista completă cu căutare este pe pagina Comenzi vocale: meniul contului → Comenzi vocale, sau în Aspect, sau spune pur și simplu «comenzi vocale».',
  'На каких языках работает голос?':
    'În ce limbi funcționează vocea?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'În douăzeci: rusă, engleză (și cea din India), ucraineană, germană, franceză (și cea din Canada), spaniolă (și cea latino-americană), italiană, portugheză, poloneză, turcă, arabă (și cea din Golf), vietnameză, chineză, japoneză, coreeană, hindi. Limba se alege pe pagina comenzilor și în Aspect.',
  'Как включить микрофон?':
    'Cum pornesc microfonul?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'Butonul microfonului este în bara de sus. Îl apeși și ascultă, îl apeși din nou și se oprește.',
  'Как выключить озвучку?':
    'Cum opresc răspunsurile cu voce?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'Pe pagina Comenzi vocale există un comutator între răspuns cu voce și răspuns în tăcere. Vocea ascultă oricum; diferă doar răspunsul.',
  'Куда уходит мой голос?':
    'Unde ajunge vocea mea?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Comenzile vocale le recunoaște de obicei browserul însuși. Chrome și navigatoarele clădite pe el trimit sunetul la serverele Google; așa este făcută recunoașterea lor, iar platforma nu hotărăște nimic acolo. Dacă browserul nu știe să recunoască vorbirea sau recunoașterea lui nu merge (se întâmplă pe iPhone), sunetul trece în bucăți scurte prin serverul nostru către OpenAI, unde este transformat în text. Sunetul în sine nu îl păstrăm. Dacă asta nu-ți convine, nu porni microfonul: totul există și ca butoane.',
  'Как поменять тему?':
    'Cum schimb tema?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Aspect → Temă: întunecată, deschisă, sau «Cameră», unde fundalul este imaginea camerei tale.',
  'Что такое Цвет 1, 2 и 3?':
    'Ce sunt Culoarea 1, 2 și 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Culoarea 1 sunt titlurile, barele de scris și filele. Culoarea 2 este fereastra însăși: fundalul chatului și lista de comentarii. Culoarea 3 este coperta și rama portofoliului. Fiecare are cursorul ei de transparență.',
  'Как поставить обои?':
    'Cum pun un fundal?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Aspect → Fundal: un set gata făcut sau imaginea ta în 9:16. Culoarea 2 stă peste fundal ca o nuanță, iar cursorul hotărăște cât de tare.',
  'Правила и безопасность':
    'Reguli și siguranță',
  'Что нельзя выкладывать?':
    'Ce nu se poate publica?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Materiale cu copii, amenințări și îndemnuri la violență, ațâțarea urii, escrocherii, mărfuri interzise, munca altuia fără drept asupra ei, pretinderea de a fi altcineva, spam și activitate prefăcută. Pe larg, în Regulile comunității.',
  'Как работает модерация?':
    'Cum funcționează moderarea?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Postările, comentariile, mesajele din grupuri, numele și descrierile se verifică pe server înainte de publicare. Ce este clar interzis nu se publică, ce este discutabil merge la un om. Marketplace-ul și conversațiile private nu se verifică.',
  'Виден ли мой IP?':
    'Se vede IP-ul meu?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Da, serverul îl vede, ca orice site de pe internet: fără IP n-ar ști unde să trimită răspunsul. Modul ascuns ascunde numele și poza de ceilalți oameni, dar nu de server.',
  'Что вы храните обо мне?':
    'Ce păstrați despre mine?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'Cheia contului, profilul completat de tine, conținutul tău, contoarele zilnice și datele tehnice ale conexiunii. Nici e-mail, nici telefon, nici parole, nici chei de portofele.',
  'Куда жаловаться?':
    'Unde mă plâng?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Despre un conținut, cu butonul de raportare de sub el. Despre orice altceva, prin suportul din interiorul platformei.',
  'Где документы?':
    'Unde sunt documentele?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Meniul contului → Documente. Sunt șapte: condițiile, politica de confidențialitate, regulile comunității, recompense și limite, swap și plăți, abonament și chei, cameră și microfon.',
  'Что такое карта?':
    'Ce este harta?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'Harta platformei: 177 de țări și 1150 de orașe cu coordonate reale, poziția soarelui calculată pentru ora curentă, partea de noapte și zorii exact acolo unde sunt pe cer. Douăzeci de priveliști: din spațiu, Pământul noaptea, zi și noapte, străzile OpenStreetMap, vremea, cutremurele, fusurile orare, cuburile și transmisiunile noastre. Se deschide din meniul contului sau cu cuvântul «hartă».',
  'Как проложить маршрут на карте?':
    'Cum trasez un traseu pe hartă?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Atinge începutul pe hartă, apoi sfârșitul, și alege una din cele douăzeci de căi. Cercul mare și loxodroma, adică așa cum se zboară și se navighează cu adevărat. Doar pe uscat și doar pe apă: o căutare adevărată de drum peste continente, fără un singur pas în celălalt element. Pe umbră și pe lumină: urmând partea de noapte. Pe lângă cuburi, transmisiuni și oameni: prin acele noastre. Traseul pe străzi îl calculează motorul extern OSRM; dacă nu răspunde, o spunem.',
  'Видно ли меня на карте?':
    'Mă vede cineva pe hartă?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Doar dacă ai înfipt tu însuți acul «sunt aici». El trăiește o jumătate de oră și se șterge singur, coordonatele se rotunjesc la un kilometru încă înainte de a fi trimise pe server, iar «scoate-mă de pe hartă» șterge înregistrarea în loc s-o ascundă. Fără acel ac nu ești pe hartă deloc.',
  'Есть ли на карте спутник и пробки?':
    'Are harta imagini din satelit și trafic?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Nu. Imaginile din satelit și traficul le dau furnizori cu plată, pe bază de cheie. Locul pentru aceste straturi este pregătit: pui o cheie și se aprind. Cât timp nu există cheie, harta o spune pe față în loc să deseneze o minciună frumoasă.',
  'Что такое забег по улице?':
    'Ce este alergarea pe stradă?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Un salt în interiorul hărții: vedere la persoana întâi, clădirile și cotiturile adevărate ale străzii tale. Alergi tu: tragi în lateral ca să schimbi banda, la intersecție ca să virezi, în sus ca să sari, în jos ca să aluneci. Aduni cuburi și ocolești bariere și raze. Pe drum dai peste transmisiuni, cuburi și vitrine ale altora. Există și o plimbare liniștită cu joystick. Se deschide din meniul contului, de pe hartă cu butonul În stradă, sau cu cuvântul «alergare».',
  'Откуда берутся дома в забеге?':
    'De unde sunt clădirile din alergare?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Din OpenStreetMap: contururi și număr de etaje reale, drumuri reale cu lățimile și cotiturile lor. Socotim un etaj drept trei metri; dacă numărul de etaje lipsește, înălțimea se ia din amprenta clădirii. Fotografii ale străzilor nu există, acelea le dau furnizori cu plată. Dacă serverul hărții e ocupat, jocul o spune cinstit și ridică un cartier al nostru.',
  'Что такое шопинг в маркетплейсе?':
    'Ce este cumpărăturile în marketplace?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'A doua secțiune a marketplace-ului, pentru lucruri și nu pentru fișiere: șaisprezece categorii de la haine la artă, un cartonaș cu marca, mărimile, culorile, caracteristicile și până la douăzeci de fotografii. Pe fiecare cartonaș se rotește o figură cu numele mărcii, oricare dintre cele douăzeci de forme. Secțiunea nu atinge banii: plata și livrarea sunt între oameni, de aceea scrie «scrie vânzătorului», nu «cumpără cu CUBE».',
  'Игры, чаты и новое':
    'Jocuri, chaturi și noutăți',
  'Сколько игр в зале?':
    'Câte jocuri sunt în sală?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Opt, și toate se pot juca: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Se joacă cu degetul și cu tastatura.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Jocurile dau CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Nu. Jocurile dau puncte și un record personal, păstrate în navigatorul tău. CUBE îl acordă serverul pentru vizualizări și din fondul comun; a bate monedă într-un navigator ar fi o minciună.',
  'Как играть в DataMine?':
    'Cum se joacă DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Un teren de opt pe opt. Atingi o căsuță și sapi datele; cifra arată câți viruși sunt alături. O apăsare lungă pune un steag. Trei vieți, apoi un strat nou.',
  'Как играть в CipherBreak?':
    'Cum se joacă CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Ghicește un cod din patru simboluri. După o încercare, cercul plin înseamnă că simbolul e la locul lui, cel gol că e în cod, dar în altă parte. Opt încercări.',
  'Как играть в Phantom Escape?':
    'Cum se joacă Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Adună cinci chei și ieși pe ușă. Fantomele te urmăresc pe drumul cel mai scurt, iar la fiecare etaj sunt mai multe.',
  'Как играть в Block Trade?':
    'Cum se joacă Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'Un minut și jumătate, cu 1000 în mână. Cumpără mai ieftin, vinde mai scump. Scorul tău e tot ce trece de o mie.',
  'Как играть в TrustChain?':
    'Cum se joacă TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Atinge blocurile în ordine crescătoare cât timp merge ceasul. O greșeală și lanțul se rupe. Cu fiecare rundă lanțul se lungește.',
  'Как играть в CubeBuilder?':
    'Cum se joacă CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'Placa merge în lateral, iar o atingere o lasă să cadă. Ce iese în afară cade, iar placa se îngustează. Dacă ratezi turnul, s-a terminat.',
  'Что показывает строка курсов?':
    'Ce arată banda cursurilor?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Treizeci de monede cu prețul și schimbarea zilei. Datele vin prin serverul nostru, care ține o jumătate de minut în memorie. Banda nu se târăște: pe ecran încap un număr întreg de căsuțe, iar ele se schimbă la câteva secunde.',
  'Что значит число кубов в шапке?':
    'Ce înseamnă numărul de cuburi din antet?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Câte cuburi sunt acum în lumea ta, cele pe care le vezi în fața ta. Nu numărul total de cuburi de pe platformă.',
  'Можно ли войти вторым аккаунтом?':
    'Pot intra cu un al doilea cont?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Poți. Meniul contului → Adaugă un cont: cheia de acum rămâne în listă, iar la ea te întorci cu o atingere din același meniu. Se țin minte până la opt.',
  'Зачем «Сохранить» в окне игры?':
    'La ce folosește Salvează din fereastra jocului?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Ține minte forma obiectului, personajul, gesturile și mărimea. Data viitoare găsești totul acolo unde ai lăsat.',
  'Чем режим отличается от толчка?':
    'Prin ce se deosebește un mod de o împingere?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'Modul ține până îl stingi cu a doua atingere și rămâne aprins. Împingerea merge o dată și nu se aprinde; lasă doar un semn subțire că ea a fost apăsată ultima.',
  'Почему кубы больше не исчезают?':
    'De ce nu mai dispar cuburile?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Cuburile de pildă din vitrină trăiau puțin, cinci și cincisprezece minute. Acum primesc cel puțin o jumătate de zi și sunt pornite din nou înainte să se termine. Cuburile adevărate trăiesc exact cât li s-a dat la creare.',
  'Как сделать фото прямо в чат?':
    'Cum fac o fotografie direct în conversație?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'Agrafa → Cameră deschide filmarea noastră. O atingere face o fotografie, o apăsare lungă înregistrează un videoclip de până la un minut. Galeria este punctul de alături, Fotografie sau videoclip.',
  'Что такое галерея переписки?':
    'Ce este galeria conversației?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'Lupa din antetul conversației deschide căutarea și, deasupra ei, un raft: fotografii, videoclipuri, sunete și linkuri din acea conversație. Se adună chiar din mesaje și nimic nu pleacă nicăieri.',
  'Как удалить сразу несколько сообщений?':
    'Cum șterg mai multe mesaje deodată?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'O apăsare lungă pe un mesaj pornește selecția, apoi bifezi ce vrei și apeși Șterge în bara de jos. Până la o sută odată.',
  'Можно ли изменить своё сообщение?':
    'Pot să-mi modific propriul mesaj?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Poți, pe ale tale și doar cele de text: meniul mesajului → Modifică. Alături apare semnul «modificat». Conversația nu se închide în timpul ăsta.',
  'Что такое сторис?':
    'Ce sunt poveștile?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Postări scurte care trăiesc o zi, deasupra listei de conversații: o fotografie sau un videoclip de până la un minut. Se privesc una după alta și după o zi dispar singure.',
  'Сколько фото можно в группу?':
    'Câte fotografii încap într-un grup?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Până la șapte fotografii, sau un videoclip de până la un minut. Plus o pictogramă din set și etichete sub descriere.',
  'Что такое теги группы?':
    'Ce sunt etichetele grupului?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Câteva cuvinte despărțite prin virgule, după care grupul este găsit la căutare.',
  'Видно ли участников группы?':
    'Se văd membrii grupului?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Hotărăște proprietarul la creare: lista de membri poate fi arătată tuturor sau lăsată vizibilă doar proprietarului.',
  'Почему поле ссылки на видео убрали?':
    'De ce a fost scos câmpul cu linkul video?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Linkul altcuiva se strica atunci când era șters la celălalt capăt, iar platforma nu putea răspunde pentru asta. Videoclipul se încarcă drept fișier în depozitul nostru.',
  'Сколько длится видео в посте?':
    'Cât de lung poate fi un videoclip într-o postare?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Deocamdată un fișier de până la 50 MB. Pe un server mai mare vor fi trepte: 15 secunde, un minut, trei minute și cincisprezece.',
  'Что делает кнопка «Чаевые автору»?':
    'Ce face butonul Bacșiș autorului?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Transferă CUBE din soldul tău autorului postării în întregime, fără parte pentru platformă. Suma este 1, 5, 10, 25 sau a ta.',
  'Как пожаловаться на видео?':
    'Cum raportez un videoclip?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'Cele trei puncte de sub videoclip → Raportează: alegi un motiv și poți adăuga propriile cuvinte. Ajunge la un om.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Cum distribui o postare?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'Cele trei puncte de sub videoclip → Distribuie. Primești un link pe care îl poți trimite oricui.',
  'Куда девается «Сохранить»?':
    'Unde pune lucrurile butonul Salvează?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'În profilul tău, pe raftul salvatelor, sub pictograma semnului de carte de sub filele profilului.',
  'Что видно в моём профиле?':
    'Ce se vede în profilul meu?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'Două file: Shorts pentru videoclipurile scurte, Postări pentru tot restul. Atingerea unui cartonaș îl deschide la fel ca în flux. Modificarea și ștergerea le vede doar autorul.',
  'Как изменить профиль?':
    'Cum îmi modific profilul?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'Butonul cu creionul din propriul profil: nume, @nume de utilizator, descriere, tipul contului, starea, linkuri și adresă.',
  'Чем бизнес-аккаунт отличается?':
    'Prin ce se deosebește un cont de afaceri?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Public înseamnă că te văd toți. Ascuns înseamnă că numele și poza îți sunt ascunse de ceilalți. De afaceri adaugă o descriere a activității tale, linkuri și o adresă.',
  'Что показывает «онлайн» в шапке?':
    'Ce arată «online» din antet?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Câți oameni sunt acum pe platformă după server. Se împrospătează la fiecare jumătate de minut.',
  'Закрывается ли игра вместе с эфиром?':
    'Se închide jocul odată cu transmisiunea?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Da. Dacă în transmisiune erau cuburi, jocul se stinge singur când se încheie transmisiunea; altfel obiectele ar zbura mai departe peste o hartă goală.',
  'Есть ли смайлы в эфире?':
    'Există emoji în transmisiune?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Există, butonul de emoji de lângă bara de scris are toată colecția comună, aceeași ca în conversații.',
  'Что такое «Все вопросы»?':
    'Ce este Toate întrebările?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'Îndrumarul complet al asistentului: peste o sută de întrebări cu răspunsuri, așezate pe secțiuni, cu căutare după titlu.',
  'Куда делась кнопка NET?':
    'Unde a dispărut butonul NET?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'A fost scos. Platforma nu caută în internetul cel mare, iar butonul promitea că o face. Asistentul răspunde despre platformă și găsește cuburi, oameni, grupuri și transmisiuni.',
  'Почему звук повторялся дважды?':
    'De ce se repeta sunetul de două ori?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'Vorbeau două bucăți diferite de cod și niciuna n-o întrerupea pe cealaltă. Acum fiecare frază o anulează pe cea dinainte, iar același text nu se repetă de două ori la rând.',
  'Как выключить голос совсем?':
    'Cum opresc vocea cu totul?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'Pe pagina Comenzi vocale există un comutator între răspuns cu voce și răspuns în tăcere. Acum chiar o oprește: înainte stăpânea doar o intrare, iar vocea o ocolea.',
  'Что хранится только в моём браузере?':
    'Ce se păstrează doar în navigatorul meu?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Recordurile la jocuri, setările jocului cu cuburi, limba aleasă, tema și fundalul, și lista conturilor tale. Nimic din toate astea nu ajunge pe server.',
  'Почему просят подтвердить удаление?':
    'De ce mi se cere să confirm ștergerea?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Pentru că nu se mai poate întoarce. În conversații se mai întreabă și ce copie să fie scoasă, doar a ta sau a tuturor.',
  'Что такое «У всех» при удалении?':
    'Ce înseamnă «Pentru toți» la ștergere?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '«Pentru mine» ascunde mesajul doar de pe ecranul tău. «Pentru toți» cere serverului să-l scoată și la celălalt om.',
  'Сколько живёт сообщение с таймером?':
    'Cât trăiește un mesaj cu termen?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'Cât ai ales: cinci minute, o oră, o zi, o săptămână sau pentru totdeauna. Butonul ∞ de lângă bara de scris.',
  'Как переслать сообщение?':
    'Cum redirecționez un mesaj?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Meniul mesajului → Redirecționează. Alegi către cine.',
  'Что делает «В избранное»?':
    'Ce face Salvează la favorite?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Pune mesajul în Salvate, caietul tău cu însemnări și lucruri păstrate.',
  'Как найти сообщение в переписке?':
    'Cum găsesc un mesaj în conversație?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'Lupa din antetul conversației: caută în text, iar săgețile sar între potriviri. Raftul cu fotografii, videoclipuri, sunete și linkuri este tot acolo.',
  'Что такое «Пригласить в группу»?':
    'Ce este Invită în grup?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'Un link din informațiile grupului: cine îl deschide intră în grup.',
  'Можно ли выйти из группы?':
    'Pot ieși dintr-un grup?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Poți, cu un buton din informațiile grupului. Dacă iese proprietarul, grupul în sine nu se șterge.',
  'Сколько форм у предметов?':
    'Câte forme au obiectele?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Douăzeci, plus imaginea sau videoclipul tău peste ele, și modul amestecat.',
  'Что такое шопинг?':
    'Ce sunt cumpărăturile?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'A doua secțiune a marketplace-ului, pentru lucruri: șaisprezece categorii, un cartonaș cu marca și până la douăzeci de fotografii, și o figură care se rotește cu numele mărcii. Plata și livrarea sunt între oameni.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Întreabă în cuvinte: de pildă «cum câștig» sau «caută cubul Art».',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'Ce să caut? Scrie ceva de felul «caută cubul Art» sau «@anna».',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'Despre «{что}» nu am un răspuns. Ce cunosc este platforma: CUBE și recompensele, limitele, swapul, portofelul, cheile, semnalele, cuburile și grupurile, jocul cu cuburi, transmisiunile, aspectul și comenzile vocale.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Recompensele vin în CUBE o dată pe zi cu Silver și Gold; cu VIP sunt doar de exercițiu: o zi activă online, postările și comentariile tale de la 10 000 de vizualizări, invitații care au plătit abonament și bonusuri pentru o săptămână, o lună și un an la rând. Ratele exacte sunt în „Câștigă”.",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Conversații noi 20, postări 50, comentarii 50, aprecieri 500, urmăriri 500. Vizualizările nu pot fi umflate deloc. Numărătoarea merge pe zile UTC: ai atins limita, acțiunea pur și simplu nu se numără, fără pedeapsă.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Prin swap: schimbi CUBE câștigați pe cripto și indici adresa ta. Cerere de la 5 $, până la 2000 $ pe zi; comisionul rețelei îl plătește destinatarul. Verificăm manual și trimitem, de obicei într-o zi lucrătoare. Plăți în dolari pe card nu există.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP e gratuit: 3 cuburi, flux, jocuri, chaturi și grupuri. Silver costă 14 CUBE pe lună: 11 cuburi, semnale, piață, transmisiuni și recompense CUBE. Gold costă 30 CUBE pe lună: 33 de cuburi și totul deodată.",
  "Что даёт подписка?":
    "Ce oferă un abonament?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver și Gold deschid recompense CUBE reale (cu VIP sunt de exercițiu), semnale, piața, transmisiuni și mai multe cuburi. De la Silver la Gold poți trece imediat: restul de Silver se transformă în zile de Gold. De la Gold la Silver doar când se termină Gold.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Reacțiile îi arată autorului că ți-a plăcut postarea. Nu aduc CUBE: se plătesc postările și comentariile de la 10 000 de vizualizări. Poți da până la 500 de aprecieri pe zi.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Treizeci de cadouri, de la Trandafirul de 1 CUBE la Cubul legendă de 1000. Jumătate din preț merge la gazdă, jumătate rămâne platformei.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Nu. Jocurile dau puncte și un record personal, păstrat în browserul tău. CUBE îi creditează serverul pentru activitate și vizualizări: să desenăm monede în browser ar fi o minciună.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "Ce e nou în fereastra Jocuri?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Șase file: Jocuri, Aplicații, Artă, Muzică, Noi și Ale mele. Jocurile și aplicațiile le fac oamenii înșiși, în Artă artiștii își publică lucrările, iar în Muzică muzicienii publică negative și cântece. Plusul din antet creează ceva nou pentru fila pe care te afli.",
  "Игры, арт и музыка":
    "Jocuri, artă și muzică",
  "Как сделать свою игру или приложение?":
    "Cum îmi fac propriul joc sau propria aplicație?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Fereastra Jocuri, plusul din antet, Creează proiect. Alege joc sau aplicație, dă nume, descriere, pictogramă și culoare. Adaugă fișiere în JavaScript, Python sau HTML și marchează-l pe cel principal cu o stea. Rulează pornește proiectul pe loc, Verifică trece codul prin reguli și AI, bifa îl publică.",
  "Безопасно ли запускать чужие игры?":
    "E sigur să rulez jocurile altora?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Da. Jocul rulează într-un sandbox închis și nu ajunge la cont, portofel, conversații sau internet. Înainte de lansare, o mașină verifică codul: mineritul, furtul de chei și parole și încercările de a ieși din joc nu trec.",
  "Как игра попадает в общий магазин?":
    "Cum ajunge un joc în magazinul general?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Mai întâi stă la Noi. Trece în magazin când adună 3 aprecieri și cel puțin 70 % note bune. 5 raportări de la oameni diferiți ascund jocul: îl vede doar autorul până îl corectează și trece din nou verificarea.",
  "Сколько можно выкладывать в сутки?":
    "Cât pot publica pe zi?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Jocuri și aplicații, lucrări în Artă și piese în Muzică: câte 1 pe Vip, câte 3 pe Silver, câte 5 pe Gold pe zi. Numărătoarea merge pe zile UTC și se resetează la miezul nopții.",
  "Что такое раздел «Арт»?":
    "Ce este secțiunea Artă?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "O filă din fereastra Jocuri pentru artiști: lucrări sub formă de dale și selecțiile Noi, Populare, Ale mele și Ciorne. Fiecare lucrare are apreciere, bacșiș, cadou și Remix.",
  "Как нарисовать и выложить работу?":
    "Cum desenez și public o lucrare?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "În fila Artă apasă plusul: se deschide o pânză cu pensule, straturi, paletă, radieră, umplere, anulare și presiune. Poți și să încarci o imagine, un GIF sau o animație gata făcute. Ciornele rămân doar în acest browser și nu ajung pe server.",
  "Что делает «Повторить»?":
    "Ce face Remix?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Deschide versiunea ta a lucrării altcuiva: în Artă o pânză peste acea imagine, în Muzică studioul cu ritmul acelei piese.",
  "Что такое раздел «Музыка»?":
    "Ce este secțiunea Muzică?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "O filă din fereastra Jocuri cu negative și cântece ale autorilor: Toate, Negative, Cântece, Noi, Apreciate și Ale mele. O piesă se poate asculta, aprecia, poți trimite bacșiș sau cadou, o poți pune în player sau descărca.",
  "Как сделать минус или песню?":
    "Cum fac un negativ sau un cântec?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "În fila Muzică apasă plusul: se deschide studioul. Pad-uri 4×4 pentru tobe, bas, acorduri și voce, o grilă de ritm cu 16 pași și opt modele, un pian de două octave, o foaie de cântec pentru a înregistra vocea peste negativ cu efecte sau peste propriul mp3 și o foaie de sunet pentru tempo și volumul pistelor. Ciorna se salvează singură, bifa mixează piesa în mp3 sau wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Cine poate trimite unui autor bacșiș sau un cadou?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Oricine, și pe Vip: nu e nevoie de abonament. Jocurile, aplicațiile, lucrările și piesele au toate butoanele Bacșiș și Cadou.",
  "Играет ли музыка при переходе между разделами?":
    "Muzica merge mai departe când schimb secțiunea?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Da. Cântecul continuă pe pagina nouă din aceeași secundă, cu o scurtă pauză la încărcare. Butonul STOP sau crucea îl opresc de tot.",
  "Что такое соцсети в кубе?":
    "Ce sunt rețelele sociale în cub?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "Butonul Rețele sociale cu un glob în bara lumii. Alegi o platformă, adaugi linkul unui canal cu + și apoi îl urmărești direct în cub. Din cub poți scrie doar în propriile canale Telegram unde botul CubeWorld e administrator. Canalele private nu sunt suportate.",
  "Соцсети, смайлы и чаты":
    "Rețele sociale, emoji și conversații",
  "Какие соцсети открыты на моём тарифе?":
    "Ce rețele sunt deschise în abonamentul meu?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "Pe Vip Instagram, Telegram, VK și YouTube. Silver și Gold deschid toate cele 23 de platforme: în plus Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky și altele.",
  "Где GIF, стикеры и мемы?":
    "Unde sunt GIF-urile, stickerele și memele?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "Butonul 🙂 din colțul din dreapta jos al oricărui câmp în care scrii: postări, descrieri, Despre mine și altele. Acolo sunt emoji, GIF-uri, stickere, meme și avatare. Câmpurile de cod nu îl au intenționat: un emoji ar strica codul.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Pot redirecționa un mesaj în Salvate?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Da. În fereastra Redirecționează primul rând este mereu Salvate, carnetul tău personal.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Avatarul meu",
  "Что такое «Мой аватар»?":
    "Ce este „Avatarul meu”?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Figurina ta din cuburi. Alegi un corp și îl îmbraci: cele 84 de obiecte din garderobă sunt gratuite, obiectele din „Colecții” și de la creatori se pot cumpăra, iar propriul obiect îl poți face singur.",
  "Где открыть «Мой аватар»?":
    "Unde deschid „Avatarul meu”?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Fereastra „Jocuri”, prima pictogramă cu un omuleț din rândul de file. Se deschide „Eu în lumea virtuală”: în stânga figurina, în dreapta garderoba.",
  "Как одеть аватара?":
    "Cum îmi îmbrac avatarul?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Alege o secțiune din garderobă și atinge un obiect: e îmbrăcat. Atinge-l din nou: scos. Un loc ține un obiect. Obiectul îmbrăcat are culori și „Culoare proprie”.",
  "Как поменять тело, кожу, глаза и лицо?":
    "Cum schimb corpul, pielea, ochii și fața?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Secțiunea „Corp”: personaj masculin sau feminin, 11 culori de piele, 7 de ochi, 6 expresii și Fard.",
  "Что делают кубик и «Начать заново»?":
    "Ce fac cubul și „Ia-o de la capăt”?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "Cubul de sus compune un look aleatoriu din garderobă. „Ia-o de la capăt” readuce aspectul implicit.",
  "Сохраняется ли мой аватар?":
    "Se salvează avatarul meu?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Da, singur, la fiecare schimbare. Aspectul stă în browser și pe server, așa că avatarul e la fel pe telefon și pe computer.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Câte obiecte are garderoba și sunt gratuite?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 de obiecte în opt secțiuni: păr, pălării, față, sus, jos, încălțăminte, accesorii și în mâini. Toate gratuite și se potrivesc personajului masculin și celui feminin.",
  "Что такое «Коллекции»?":
    "Ce sunt „Colecții”?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "O secțiune înainte de „De la creatori”: 30 de linii a câte 28 de obiecte, 840 plătite. Ranguri de la Mini la Mitică, prețuri de la 0.2 la 10 000 CUBE. Banii merg la platformă.",
  "Как купить вещь для аватара?":
    "Cum cumpăr un obiect pentru avatar?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Atinge obiectul, apoi „Probează” ca să-l vezi gratuit, sau „Cumpără cu N CUBE”. Obiectul cumpărat rămâne pentru totdeauna și scrie pe el „Cumpărat”.",
  "Как создать свою вещь?":
    "Cum îmi creez propriul obiect?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "„De la creatori”, „Creează un obiect”. Alege baza, culoarea principală, a doua culoare și modelul, desenează un ecuson 10×10, dă-i nume și preț. „Îmbracă-l” îl păstrează pentru tine, „Publică în magazin” îl arată tuturor.",
  "Как поставить цену своей вещи?":
    "Cum pun preț obiectului meu?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "La publicare alege „Gratuit” sau „Pe CUBE”, de la 1 la 100 000. Mai târziu prețul îl schimbă butonul cu monedă de pe card, în fila „Ale mele”.",
  "Сколько вещей можно выкладывать в сутки?":
    "Câte obiecte pot publica pe zi?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 de obiecte pe zi. Numărătoarea merge pe zile UTC și se resetează la miezul nopții.",
  "Кому идут деньги за вещи?":
    "Cine primește banii pentru obiecte?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "Pentru obiectele de la creatori, jumătate-jumătate: jumătate creatorului, jumătate platformei. La fel cadourile. Bacșișurile pentru un obiect ajung întregi la creator. Pentru Colecții totul merge la platformă.",
  "Что будет, если на вещь пожалуются?":
    "Ce se întâmplă dacă un obiect e raportat?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 raportări de la oameni diferiți ascund obiectul: îl vede doar creatorul. Propriul obiect îl poți șterge cu butonul coș.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Povești și muzică",
  "Цены у авторов":
    "Prețurile autorilor",
  "Карта миссий":
    "Harta misiunilor",
  "Дух":
    "Spirit",
  "Как сделать историю?":
    "Cum fac o poveste?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Plusul din bara de povești sau vocal „poveste”. Se deschide un cadru 9:16 pe tot ecranul: în dreapta „Text”, „Abțibilduri”, „Audio”, „Menționează”, „Desenează”, „Descarcă”, jos o descriere, „Povestea ta” sau „Prieteni apropiați” și o săgeată. O poveste trăiește o zi.",
  "Как добавить музыку к истории?":
    "Cum adaug muzică la o poveste?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "Butonul „Audio”: căutare și stări, cu un glisor alegi fragmentul. Nu trebuie să cauți, piesa se alege singură după culorile fotografiei. „Fără muzică” o scoate.",
  "Что такое «Близкие друзья»?":
    "Ce înseamnă „Prieteni apropiați”?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "O poveste doar pentru oamenii din lista ta. Prima dată butonul îți cere să-i alegi, apoi „Editează lista”. La ei povestea are eticheta „Prieteni apropiați” și un cerc verde.",
  "Как отметить человека в истории?":
    "Cum menționez pe cineva într-o poveste?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "Butonul „Menționează”, până la zece mențiuni pe poveste. Cine privește atinge mențiunea și ajunge la acea persoană.",
  "Можно ли сохранить свою историю себе?":
    "Îmi pot salva povestea pentru mine?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Da, butonul „Descarcă” din editor salvează cadrul gata făcut pe dispozitiv.",
  "Как добавить музыку к посту или шорту?":
    "Cum adaug muzică la o postare sau un short?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "Când creezi o postare sau un short, butonul „Muzică”, aceeași fereastră ca la povești. În flux piesa cântă împreună cu postarea.",
  "Можно ли продавать свою игру, арт или трек?":
    "Îmi pot vinde jocul, arta sau piesa?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Da. La publicare alege „Gratuit” sau „Pe CUBE”, de la 1 la 100 000. Nu e nevoie de abonament, merge și pe Vip.",
  "Почему работа размыта или не играет?":
    "De ce o lucrare e încețoșată sau nu cântă?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "E o lucrare plătită. Arta e încețoșată până la cumpărare, piesa nu are sunet, jocul nu pornește. Butonul „Cumpără cu N CUBE” ți-o deschide pentru totdeauna.",
  "Как поменять цену своей работы?":
    "Cum schimb prețul lucrării mele?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Artă și piese: cu butonul de preț din fereastra lucrării tale. Jocuri și aplicații: în editor. Cine a cumpărat deja o păstrează.",
  "Кому идут деньги за покупку работы?":
    "Cine primește banii când se cumpără o lucrare?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Jumătate-jumătate: jumătate autorului, jumătate platformei. Cadourile pentru lucrări se împart la fel. Bacșișurile ajung întregi la autor.",
  "Что такое карта миссий?":
    "Ce este harta misiunilor?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "O cunoaștere pas cu pas a CubeWorld, ca parcurgerea unui joc: 125 niveluri-planetă în 25 de zone, de la cheie la rangul „Mintea și Spiritul CubeWorld”. Fiecare nivel are o explicație și butonul „Începe”, care te duce direct acolo.",
  "Где открыть карту миссий?":
    "Unde deschid harta misiunilor?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "Racheta de pe pagina de start, racheta din lume între glob și „Jocuri”, antetul secțiunilor, meniul spiritului sau vocal „misiuni”. După cheie harta se deschide singură.",
  "Как засчитывается уровень?":
    "Cum se ia în calcul un nivel?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "Serverul vede fapta însăși: o postare, un grup, o transmisiune, o piesă. Nivelurile de cunoaștere se iau în calcul când arunci o privire cu „Începe”, lecțiile cu „Am înțeles”. Ce ai făcut înainte se ia în calcul singur.",
  "Можно ли пропустить уровень?":
    "Pot sări peste un nivel?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Da, „Sari, știu deja”. Drumul merge mai departe, dar fără experiență și aur. Dacă faci fapta mai târziu, nivelul se ia în calcul.",
  "Какие есть звания?":
    "Ce ranguri există?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Scânteie de la 0 niveluri, Oaspete de la 5, Spirit de la 15, Locuitor de la 30, Maestru de la 45, Creator de la 60, Stea de la 75, Legendă de la 90. Toate cele 125 niveluri dau rangul „Mintea și Spiritul CubeWorld”.",
  "Что значит «Портфолио: лицо или аноним»?":
    "Ce înseamnă „Portofoliu: chip sau anonim”?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "Ești tu ca om. Pune o fotografie sau un video în profil ca să fii recunoscut, sau apasă „Rămâi anonim”. Ambele căi iau în calcul nivelul.",
  "Что за уровень «Тренажёр Kvarc»?":
    "Ce este nivelul „Antrenor Kvarc”?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc e un simulator de bursă cripto în „Câștigă”. Deschide-l și parcurge tutorialul, apoi te ghidează singur.",
  "Что такое дух?":
    "Ce este spiritul?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "Este îngerul tău păzitor. Avatarul tău într-o formă de sticlă. Zboară pe toate paginile și deasupra ferestrelor, o atingere îi deschide meniul. Un oaspete fără cheie îl vede pe pagina de start.",
  "Как поменять форму духа?":
    "Cum schimb forma spiritului?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Meniul spiritului → „Culoare și transparență”. Acolo sunt 20 de forme într-un glisor, de la cub și sferă la inimă și fulger. Înăuntru „Avatarul meu înăuntru” sau „Doar lumină”.",
  "Как поменять цвет и прозрачность духа?":
    "Cum schimb culoarea și transparența spiritului?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Meniul spiritului → „Culoare și transparență”, două glisoare, „Gata”. Alegerea se păstrează și pe server, pe alt dispozitiv spiritul e același.",
  "Как передвинуть духа?":
    "Cum mut spiritul?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Trage-l cu degetul sau cu mouse-ul oriunde. Locul e reținut.",
  "Что в меню духа?":
    "Ce e în meniul spiritului?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Atinge spiritul: „Harta misiunilor”, „Îmbracă avatarul”, „Culoare și transparență”, „Portofoliu”, „Muzică”, „Ascunde spiritul”. Un oaspete poate folosi harta, culoarea și muzica.",
  "Как спрятать или вернуть духа?":
    "Cum ascund sau aduc înapoi spiritul?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "„Ascunde spiritul” din meniul lui. Ca să-l aduci înapoi: deschide harta misiunilor, atinge spiritul de sus și alege „Lasă-l să zboare”.",
  "Что за иконка аватара в профиле?":
    "Ce e pictograma de avatar din profil?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "Prima pictogramă din antetul profilului. Deschide figura 3D a persoanei, pe care o poți roti. În profilul tău e acolo butonul „Editează avatarul”.",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Pot da cuiva bacșiș sau un cadou pur și simplu?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Da: în profilul altcuiva, pictograma de avatar → „Bacșiș” sau „Cadou”. Nu pentru o postare sau o lucrare, pur și simplu. Bacșișul ajunge întreg la persoană, cadoul se împarte pe jumătate cu platforma.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Cum îmi pun avatarul în „Dansuri cu cuburi”?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "„Dansuri cu cuburi” → „Personaj” → prima pătrățică „Avatarul meu”. Stă în mijlocul lumii în locul ursului panda, cu cuburile zburând în jur. Mângâie, gâdilă, lovește, gesturi, acțiunile tale și vocea merg, se vede în 2D, 3D și în transmisiune.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Trimite CUBE autorului. Bacșișul e o plată personală: ajunge întreg la autor, platforma nu păstrează nimic din el. Suma 1, 5, 10, 25 sau proprie.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Cum scriu unui prieten prin voce?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Pornește microfonul și spune „deschide conversația cu …” cu numele prietenului, apoi „scrie-i lui …” și textul. Textul ajunge în câmp și pleacă doar cu cuvântul separat „trimite”. Cuvântul „anulează” îl șterge. Numele sunt înțelese cu litere latine și chirilice.",
  "Как стереть текст голосом?":
    "Cum șterg textul cu vocea?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Merge în conversații, în grupuri și în „Salvate”. „șterge textul” golește câmpul, „șterge ultimul cuvânt” scoate un cuvânt, „readu textul” aduce înapoi ce s-a șters. Mesajele deja trimise nu se șterg niciodată prin voce. Ca să-ți scrii ție, spune „scrie în favorite” și textul.",
  "Как писать в группу голосом?":
    "Cum scriu într-un grup prin voce?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Spune „deschide grupul …” cu numele grupului tău sau „scrie în grupul …”, numele și textul. Îl trimite cuvântul separat „trimite”.",
  "Как создавать голосом арты, товары и посты?":
    "Cum creez lucrări, produse și postări prin voce?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Deschide fereastra de creare și spune numele câmpului și valoarea: „nume …”, „descriere …”, „preț 50”. Butoanele se apasă cu numele lor, iar pânza înțelege și culorile. Cuvântul separat „gata” publică. Banii și ștergerea nu se confirmă niciodată prin voce, doar cu degetul.",
  "Как искать голосом?":
    "Cum caut prin voce?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Spune „găsește” și ce îți trebuie. Pe pagina pieței așa se caută produse.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Aproape totul merge prin voce: secțiuni, conversații, grupuri, formulare, căutare, jocul cu cuburi. Lista completă este pe pagina comenzilor vocale, deschisă din Aspect sau prin voce. Tot acolo alegi răspunsul cu voce tare sau în tăcere.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "În toate cele 33 de limbi ale aplicației. Limba vorbirii se alege pe pagina comenzilor și în Aspect; până atunci este limba aplicației.",
});
