/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-pl.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('pl', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Posty, filmy i okrągłe klipy. Stąd otwierają się też komentarze i reakcje.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Prywatne rozmowy, wiadomości głosowe i okrągłe filmy, zapisane.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Publiczne społeczności: wspólny czat, strumień wydarzeń, uczestnicy.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Sygnały handlowe: kierunek, wejście, cel i stop. Serwer sam pilnuje ceny.',
  'Объявления и обмен между людьми.':
    'Ogłoszenia i wymiana między ludźmi.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Stawki naliczeń, swap i wszystko, za co przychodzi CUBE.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Twoje saldo CUBE, doładowania, wypłaty i historia.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'Co dzieje się z twoimi kostkami i postami, w liczbach.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE to wewnętrzna waluta platformy. Serwer nalicza ją raz na dobę za aktywność: aktywny dzień, własne posty i komentarze, zaproszeni ludzie. W swapie cena CUBE jest ustalona: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'Serwer zamyka naliczenia raz na dobę. Liczą się: aktywny dzień w sieci, własne posty i komentarze od 10 tysięcy wyświetleń, zaproszeni, którzy opłacili subskrypcję, oraz dodatki za tydzień, miesiąc i rok z rzędu. Dokładne stawki są zawsze aktualne w Zarabiaj.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'Żeby niczego nie dało się napompować oszustwem, serwer trzyma limity dobowe: 20 nowych czatów, 500 polubień, 50 komentarzy, 500 obserwacji. Wyświetleń nie da się napompować wcale, liczą się tylko prawdziwe odsłony. Ile zostało dzisiaj, widać w Zarabiaj.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'Swap zamienia krypto na CUBE i z powrotem: 16 monet i ich sieci, kurs bierze się w chwili zlecenia, CUBE liczy się po $0.50. Wpłaty i wypłaty idą przez dostawcę płatności; cudzych kluczy do giełd i portfeli nie bierzemy i nie przechowujemy. Wypłacić można tylko zarobione, a nie to, co naliczono w prezencie.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'Portfel pokazuje saldo CUBE, historię oraz przyciski doładowania i wypłaty. Doładowanie i wypłata idą przez swap.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Klucz otwiera możliwości: Free to podstawa, Silver to rozszerzenie, Gold daje więcej kostek i statystyki. Klucze kupuje się za CUBE. Subskrypcja Premium daje udział w funduszu nagród według twojego wkładu z miesiąca.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'Sygnał to kierunek, punkt wejścia, cel i stop. Serwer sam pilnuje ceny i zamyka sygnał na celu albo na stopie. Kluczy do giełd nie prosimy: handlujesz sam, u siebie.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'Reakcja pod postem przynosi autorowi CUBE. Dziennie można dać do 500 polubień, dalej serwer po prostu przestaje je liczyć.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'Kostka to twoja własna przestrzeń: czat, strumień, prywatne pokoje i licznik życia. Tworzy się ją przez «+» w świecie. Ludzi zaprasza się linkiem albo kluczem kostki.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'Kostka to osobny świat wewnątrz platformy: ma swoją nazwę, okładkę, czat, strumień i czas życia. Kostki widać na mapie, można wokół nich chodzić i można do nich wchodzić.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Grupy to publiczne społeczności: wspólny czat, strumień wydarzeń i lista uczestników. Swoją można założyć w dziale Grupy.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'Gra z kostkami otwiera się przyciskiem na mapie. Działania dzielą się na pchnięcia (wybuch, rzuty, podrzut, fajerwerki, chaos) i tryby (upuszczenie albo brak wagi, jedno z dwóch, magnes, wir, zamrożenie). Tryby sumują się i trzymają, dopóki się ich nie zdejmie. Wszystko to działa przyciskiem, gestem przed kamerą i głosem.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'W grze można włączyć gesty: ruch w bok to rzut, w górę to podrzut, w dół to upuszczenie, dłoń do przodu to wybuch, koło to wir, obie ręce to chaos. Obraz z kamery nigdzie nie wychodzi, wszystko liczy się na twoim urządzeniu.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Przedmioty to nie tylko kostki: kryształ, trójkąt, ośmiościan, kula, piramida, pryzmat, gwiazda, dwudziestościan, pierścień, dolar, euro, juan. Można wstawić własny obrazek albo własny film do 15 sekund; pionowy 9:16 zostanie przycięty od środka do kwadratu.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'W grze jest osiem postaci: kot, sąsiad, pies, robot, duch, panda, żaba i obcy. Można je głaskać, łaskotać i potrząsać nimi, a one odpowiadają głosem i ruchem. Własne działanie dodaje się przyciskiem: nazwa, komenda, opis i czym je wykonać, dłonią, stopą, głową albo całym ciałem.',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Wygląd zmienia kolor i przezroczystość okien: Kolor 1 to nagłówki i paski, Kolor 2 to samo okno, Kolor 3 to okładka i ramka portfolio. Tła rozmów wybiera się w tym samym miejscu, swoje można wstawić w 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Głosem działa prawie wszystko: działy, gra, kształty, postacie, ponad dziewięćdziesiąt komend. Pełna lista we wszystkich dwudziestu językach jest na stronie Komendy głosowe: otwiera się z Wyglądu albo słowami «komendy głosowe». Przełącznik odpowiadania na głos lub po cichu jest tam samo.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Dokumenty otwierają się z menu konta → Dokumenty. Jest ich siedem: warunki korzystania, polityka prywatności, zasady społeczności, naliczenia i limity, swap i płatności, subskrypcja i klucze, kamera i mikrofon. Można też głosem, powiedz «dokumenty».',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Zaproś znajomego swoim linkiem: gdy pierwszy raz doładuje konto, oboje dostaniecie bonus CUBE, a gdy opłaci subskrypcję, ty też dostaniesz CUBE. Bonus działa, jeśli sam choć raz doładowałeś konto. Link jest w „Poleceniach” i pod przyciskiem „Zaproś znajomego”.",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'Portfolio to witryna profilu: okładka, opis i prace. Wygląd okładki i ramki zmienia Kolor 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Statystyki pokazują, co dzieje się z twoimi kostkami i postami: wyświetlenia, reakcje, napływ ludzi.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'W profilu można ukryć imię i zdjęcie, zamiast nich będzie anonimowy numer. Ale to chowa cię przed innymi ludźmi, a nie przed serwerem: adres IP połączenia widzi każda strona w internecie, nasza też. Niczego, co ukrywa IP, w aplikacji nie ma.',
  'Маркетплейс: объявления и обмен между людьми.':
    'Marketplace to ogłoszenia i wymiana między ludźmi.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Posty, komentarze, reklamy, nazwy i opisy przechodzą sprawdzenie. Wyraźnie zakazane nie zostaje opublikowane, wątpliwe idzie do ręcznego rozpatrzenia. Marketplace\'u to sprawdzenie nie dotyczy.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Cześć. Jestem pomocnikiem platformy: odpowiadam o kostkach, naliczeniach, portfelu, grze i ustawieniach, a także znajduję kostki, ludzi i grupy. Pytaj słowami, na przykład «jak zarobić», «znajdź kostkę Art», «kto to @anna». O reszcie świata jest zakładka NET obok.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE i pieniądze',
  'Что такое CUBE?':
    'Czym jest CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE to wewnętrzne punkty platformy. Serwer nalicza je raz na dobę za aktywność. W swapie cena jest ustalona: 1 CUBE = $0.50. To nie papier wartościowy ani obietnica dochodu.',
  'Как заработать?':
    'Jak zarobić?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Liczy serwer i zamyka dzień raz na 24 godziny: aktywny dzień w sieci, własne posty i komentarze od 10 tysięcy wyświetleń, reakcje pod twoimi postami, zaproszeni, którzy opłacili subskrypcję, oraz dodatki za tydzień, miesiąc i rok z rzędu. Dokładne stawki są w Zarabiaj.',
  'Какие лимиты в сутки?':
    'Jakie są limity dobowe?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 nowych czatów, 500 polubień, 50 komentarzy, 500 obserwacji. Wyświetleń nie da się napompować wcale. Liczy się po dobach UTC; po osiągnięciu limitu działanie po prostu się nie liczy, i nie ma za to kary.',
  'Что считается накруткой?':
    'Co liczy się jako oszustwo?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Paczki kont, automatyczne polubienia i obserwacje, kupowanie wyświetleń, zmowy dla wzajemnych reakcji. Naliczenia zdobyte w ten sposób są odbierane.',
  'Как работает свайп?':
    'Jak działa swap?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'Swap zamienia krypto na CUBE i z powrotem: 16 monet i ich sieci. Kurs krypto bierze się w chwili zlecenia, CUBE liczy się po $0.50. Odbiór i wysyłka idą przez dostawcę płatności.',
  'Как пополнить кошелёк?':
    'Jak doładować portfel?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Przez swap: tworzysz zlecenie, dostajesz adres i kwotę, i wysyłasz przelew ze swojego portfela. Ważne, żeby moneta i sieć zgadzały się ze zleceniem, inaczej przelewu nie da się odzyskać.',
  'Как вывести деньги?':
    'Jak wypłacić pieniądze?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'Zlecenie wypłaty tworzy się na twój adres, a prowizję sieci płaci odbiorca. Sprawdzamy i wysyłamy ręcznie, zwykle w ciągu dnia roboczego.',
  'Почему вывести можно не всё?':
    'Dlaczego nie da się wypłacić wszystkiego?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Wypłaca się tylko zarobione. CUBE naliczone w prezencie albo jako bonus wydaje się wewnątrz platformy, ale nie wypłaca; inaczej wystarczyłoby rozdać prezenty i zamienić je na pieniądze.',
  'Какие монеты поддерживаются?':
    'Jakie monety są obsługiwane?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 monet i ich sieci: BTC, ETH, USDT, USDC, BNB i jeszcze jedenaście z pierwszych pod względem obrotu. Pełna lista z sieciami jest w oknie swapu.',
  'Что если отправил не в ту сеть?':
    'A jeśli wysłałem do złej sieci?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'Przelewu w łańcuchu bloków nie da się cofnąć. Napisz od razu do wsparcia: czasem da się pomóc, ale obiecać tego nie można. Dlatego sieć w zleceniu i w portfelu muszą się zgadzać.',
  'Берёте ли вы ключи от бирж?':
    'Bierzecie klucze do giełd?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Nie. Ani kluczy do giełd, ani fraz seed, ani dostępu do portfela nie prosimy i nie przyjmujemy. Jeśli ktoś prosi o to w imieniu platformy, to oszust.',
  'Платите ли вы налоги за меня?':
    'Płacicie moje podatki?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Nie. Co jesteś winien państwu, ustalasz i płacisz sam. Nie jesteśmy płatnikiem podatku.',
  'Ключи и подписка':
    'Klucze i subskrypcja',
  'Какие бывают ключи?':
    'Jakie są klucze?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free to podstawa, Silver to rozszerzenie, Gold daje więcej kostek i statystyki. Klucz podnosi się za CUBE w Sklepie kluczy.',
  'Что даёт Premium?':
    'Co daje Premium?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'Udział w funduszu nagród, transmisje, własne sygnały, analizę kostki, tworzenie plików, sprzedaż na targowisku, napiwki i prezenty, więcej kostek i więcej miejsca. Pełna lista jest w «Dokumentach».',
  'Сколько стоит подписка?':
    'Ile kosztuje subskrypcja?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Srebro to 14 CUBE miesięcznie albo 120 CUBE za rok. Złoto: 30 CUBE miesięcznie albo 252 CUBE za rok. Dokładne liczby zawsze są w oknie subskrypcji.',
  'Как отменить подписку?':
    'Jak anulować subskrypcję?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'W dowolnej chwili: dochodzi do końca opłaconego okresu i się nie przedłuża. Opłaty za bieżący okres nie zwracamy, poza przypadkami, gdy zwrotu wymaga prawo.',
  'Я потерял ключ: что делать?':
    'Zgubiłem klucz, co robić?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Nie da się go odzyskać. Nie pytamy ani o pocztę, ani o telefon, więc nie mamy czym sprawdzić, że konto jest twoje. Klucz to konto; trzymaj go tam, gdzie go nie zgubisz.',
  'Можно ли передать ключ другому?':
    'Czy mogę oddać klucz komuś innemu?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Możesz, ale wszystko, co ktoś pod nim zrobi, liczy się jako zrobione przez ciebie.',
  'Кубы и группы':
    'Kostki i grupy',
  'Что такое куб?':
    'Czym jest kostka?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'Kostka to osobny świat wewnątrz platformy: własna nazwa, okładka, czat, strumień, prywatne pokoje i czas życia. Kostki widać na mapie i można do nich wchodzić.',
  'Как создать куб?':
    'Jak stworzyć kostkę?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Przez «+» w świecie albo w Moim wszechświecie. Ustawiasz nazwę, okładkę, typ i czas życia. Ludzi zaprasza się linkiem albo kluczem kostki.',
  'Что такое таймер жизни куба?':
    'Czym jest licznik życia kostki?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'Kostka żyje zadany czas, a potem się zamyka. Okres wybiera się przy tworzeniu, od godziny do roku.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'Czym są grupy?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Publiczne społeczności: wspólny czat, strumień wydarzeń i lista uczestników.',
  'Как найти куб или человека?':
    'Jak znaleźć kostkę albo osobę?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Napisz to tutaj: «znajdź kostkę Art», «@anna», «grupa fotograficzna». Poszukam na platformie i pokażę karty: kostki, ludzi, grupy i transmisje, które trwają teraz.',
  'Лента и посты':
    'Strumień i posty',
  'Как выложить пост?':
    'Jak opublikować post?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Przyciskiem tworzenia w strumieniu. Wolno dodać film, obrazek, tytuł i opis.',
  'Почему пост не опубликовался?':
    'Dlaczego mój post nie został opublikowany?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'Tekst nie przeszedł sprawdzenia przed publikacją. Komunikat podaje powód: zakazane towary, oszustwo, groźby i tak dalej. Zasady są w Dokumentach, a jeśli to pomyłka, napisz do wsparcia.',
  'Что дают реакции?':
    'Co dają reakcje?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'Reakcja pod postem przynosi autorowi CUBE. Dziennie można dać do 500 polubień.',
  'Как пожаловаться на пост?':
    'Jak zgłosić post?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Pod każdym postem i każdą wiadomością jest przycisk zgłoszenia. Zgłoszenie idzie do ręcznego rozpatrzenia.',
  'Сколько просмотров нужно для начисления?':
    'Ile wyświetleń trzeba, żeby dostać naliczenie?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'Od 10 tysięcy prawdziwych odsłon: własne posty i komentarze zaczynają przynosić CUBE od tego progu.',
  'Игра с кубами':
    'Gra z kostkami',
  'Как играть кубами?':
    'Jak grać z kostkami?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'Przycisk gry jest na mapie. Kostki latają wewnątrz ścian i nie mogą z nich wylecieć. Działania naciska się przyciskiem, pokazuje dłonią przed kamerą albo mówi na głos.',
  'Что такое режимы и толчки?':
    'Czym są tryby i pchnięcia?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Pchnięcia to wybuch, rzuty, podrzut, fajerwerki i chaos: idą raz i działają ponad wszystkim. Tryby trzymają się, dopóki się ich nie zdejmie, i sumują się: grawitacja (upuszczenie ALBO brak wagi), magnes, wir, zamrożenie.',
  'Как работают жесты рукой?':
    'Jak działają gesty dłonią?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'Ruch w bok to rzut, w górę to podrzut, w dół to upuszczenie, dłoń do przodu to wybuch, koło to wir, obie ręce to chaos. Klatki przetwarzane są na twoim urządzeniu i nigdzie nie wychodzą.',
  'Какие есть формы?':
    'Jakie są kształty?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Kostka, kryształ, trójkąt, ośmiościan, kula, piramida, pryzmat, gwiazda, dwudziestościan, pierścień, dolar, euro, juan, i twój własny obrazek. Plus «na wyrywki», gdzie każdy przedmiot ma swój kształt.',
  'Как поставить свою картинку?':
    'Jak wstawić własny obrazek?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'W grze → Kształt przedmiotu → kafelek «Mój». Najlepiej kwadratowy; pionowy 9:16 zostanie przycięty od środka. Naciśnij «Mój» jeszcze raz, żeby go wymienić.',
  'Можно ли поставить видео?':
    'Czy można użyć filmu?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Można, do 15 sekund. Dłuższy nie zostanie przyjęty. Film przeżywa przeładowanie strony.',
  'Кто такие персонажи?':
    'Kim są postacie?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Osiem postaci: kot, sąsiad, pies, robot, duch, panda, żaba, obcy. Można je głaskać, łaskotać i potrząsać nimi, a one odpowiadają głosem i ruchem.',
  'Как добавить своё действие?':
    'Jak dodać własne działanie?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Przyciskiem w dziale postaci: nazwa, komenda, opis i czym je wykonać, dłonią, stopą, głową albo całym ciałem. Samo działanie wybiera się z szesnastu gotowych efektów.',
  'Как крутятся предметы?':
    'Jak obracają się przedmioty?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Pięć trybów: zgodnie z osią, przeciw osi, przez górę, przez dół, i na wyrywki. Obrót z rzutu dodaje się do wybranego trybu.',
  'Как начать эфир?':
    'Jak zacząć transmisję?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'Przycisk Transmisja w strumieniu albo komenda głosowa «transmisja». Wybierasz tytuł i tryb, i jesteś na antenie. Widzowie dostają obraz prosto od ciebie.',
  'Какие режимы эфира?':
    'Jakie są tryby transmisji?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Kamera i kostki: scena na obrazie z kamery, z działającymi gestami. Tylko kostki: scena bez kamery. Czysta transmisja: sama kamera, bez komentarzy, reakcji i prezentów.',
  'Сколько зрителей выдержит эфир?':
    'Ilu widzów wytrzyma transmisja?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'Obraz idzie prosto od autora do każdego widza, więc zależy od łącza autora: na domowym łączu dziesięć do piętnastu osób ogląda wygodnie. Większa sala potrzebuje serwera przekaźnikowego.',
  'Что такое подарки?':
    'Czym są prezenty?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Trzydzieści prezentów, od Róży za 1 CUBE do Kostki Legendy za 1000. Prezent to przelew CUBE do autora w całości; platforma nie bierze nic.',
  'Как закончить эфир?':
    'Jak zakończyć transmisję?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'Przycisk Zakończ transmisję w nagłówku okna, widoczny w każdym trybie. Zamknięcie okna krzyżykiem nie kończy transmisji: trwa, dopóki nie naciśniesz Zakończ.',
  'Голос и языки':
    'Głos i języki',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Jakie są komendy głosowe?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Ponad dziewięćdziesiąt: działy, okna, tworzenie, strumień, gra, kształty, postacie, sterowanie. Pełna lista z wyszukiwaniem jest na stronie Komendy głosowe: menu konta → Komendy głosowe, albo w Wyglądzie, albo powiedz po prostu «komendy głosowe».',
  'На каких языках работает голос?':
    'W jakich językach działa głos?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'W dwudziestu: rosyjski, angielski (także indyjski), ukraiński, niemiecki, francuski (i kanadyjski), hiszpański (i latynoamerykański), włoski, portugalski, polski, turecki, arabski (i zatokowy), wietnamski, chiński, japoński, koreański, hindi. Język wybiera się na stronie komend i w Wyglądzie.',
  'Как включить микрофон?':
    'Jak włączyć mikrofon?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'Przycisk mikrofonu jest w górnym pasku. Naciskasz i słucha, naciskasz znowu i przestaje.',
  'Как выключить озвучку?':
    'Jak wyłączyć odpowiedzi na głos?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'Na stronie Komendy głosowe jest przełącznik między odpowiadaniem na głos a odpowiadaniem po cichu. Głos słucha tak czy inaczej; zmienia się tylko odpowiedź.',
  'Куда уходит мой голос?':
    'Dokąd idzie mój głos?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Polecenia głosowe zwykle rozpoznaje sama przeglądarka. Chrome i przeglądarki na nim oparte wysyłają dźwięk na serwery Google; tak jest zbudowane ich rozpoznawanie i platforma nic o tym nie decyduje. Jeśli przeglądarka nie umie rozpoznawać mowy albo jej rozpoznawanie zawiedzie (na iPhonie to się zdarza), dźwięk idzie w krótkich kawałkach przez nasz serwer do OpenAI i tam jest zamieniany na tekst. Samego dźwięku u siebie nie przechowujemy. Jeśli ci to nie pasuje, nie włączaj mikrofonu: wszystko jest też na przyciskach.',
  'Как поменять тему?':
    'Jak zmienić motyw?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Wygląd → Motyw: ciemny, jasny albo Kamera, gdzie tłem jest obraz z twojej kamery.',
  'Что такое Цвет 1, 2 и 3?':
    'Czym są Kolor 1, 2 i 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Kolor 1 to nagłówki, paski pisania i zakładki. Kolor 2 to samo okno: tło czatu i lista komentarzy. Kolor 3 to okładka i ramka portfolio. Każdy ma własny suwak przezroczystości.',
  'Как поставить обои?':
    'Jak ustawić tło?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Wygląd → Tło: zestaw gotowych teł albo twój obrazek w 9:16. Kolor 2 kładzie się na tle jako odcień, a suwak decyduje, jak mocno.',
  'Правила и безопасность':
    'Zasady i bezpieczeństwo',
  'Что нельзя выкладывать?':
    'Czego nie wolno publikować?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Materiałów z dziećmi, gróźb i wezwań do przemocy, podżegania do nienawiści, oszustw, zakazanych towarów, cudzej pracy bez prawa do niej, podszywania się, spamu i udawanej aktywności. W całości w Zasadach społeczności.',
  'Как работает модерация?':
    'Jak działa moderacja?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Posty, komentarze, wiadomości w grupach, nazwy i opisy są sprawdzane na serwerze przed publikacją. Wyraźnie zakazane nie zostaje opublikowane, wątpliwe idzie do człowieka. Marketplace i prywatne rozmowy nie są sprawdzane.',
  'Виден ли мой IP?':
    'Czy moje IP jest widoczne?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Tak, serwer je widzi, jak każda strona w internecie: bez IP nie wiedziałby, dokąd wysłać odpowiedź. Tryb ukryty chowa imię i zdjęcie przed innymi ludźmi, ale nie przed serwerem.',
  'Что вы храните обо мне?':
    'Co o mnie przechowujecie?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'Klucz konta, profil, który sam wypełniłeś, twoje treści, liczniki dobowe i techniczne dane połączenia. Ani poczty, ani telefonu, ani haseł, ani kluczy do portfeli.',
  'Куда жаловаться?':
    'Gdzie się poskarżyć?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Na treść: przyciskiem zgłoszenia pod nią. Na wszystko inne: przez wsparcie wewnątrz platformy.',
  'Где документы?':
    'Gdzie są dokumenty?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Menu konta → Dokumenty. Jest ich siedem: warunki, polityka prywatności, zasady społeczności, naliczenia i limity, swap i płatności, subskrypcja i klucze, kamera i mikrofon.',
  'Что такое карта?':
    'Czym jest mapa?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'Mapa platformy: 177 krajów i 1150 miast z prawdziwymi współrzędnymi, położenie słońca policzone na bieżącą godzinę, nocna strona i świt dokładnie tam, gdzie są na niebie. Dwadzieścia widoków: z kosmosu, Ziemia nocą, dzień i noc, ulice z OpenStreetMap, pogoda, trzęsienia ziemi, strefy czasowe, nasze kostki i transmisje. Otwiera się z menu konta albo słowem «mapa».',
  'Как проложить маршрут на карте?':
    'Jak wytyczyć trasę na mapie?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Dotknij początku na mapie, potem końca, i wybierz jedną z dwudziestu dróg. Koło wielkie i loksodroma, tak jak naprawdę się lata i pływa. Tylko po lądzie i tylko po wodzie, prawdziwe szukanie drogi przez kontynenty bez jednego kroku w drugi żywioł. Przez cień i przez światło, śladem nocnej strony. Obok kostek, transmisji i ludzi, przez nasze pinezki. Trasę ulicami liczy zewnętrzny silnik OSRM; jeśli nie odpowie, mówimy o tym.',
  'Видно ли меня на карте?':
    'Czy widać mnie na mapie?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Tylko jeśli sam postawiłeś pinezkę «jestem tutaj». Żyje pół godziny i kasuje się sama, współrzędne zaokrąglane są do kilometra jeszcze przed wysłaniem na serwer, a «zdejmij mnie z mapy» usuwa wpis, zamiast go chować. Bez tej pinezki nie ma cię na mapie wcale.',
  'Есть ли на карте спутник и пробки?':
    'Czy mapa ma zdjęcia satelitarne i ruch drogowy?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Nie. Zdjęcia satelitarne i ruch dostarczają płatni dostawcy z kluczem. Miejsce na te warstwy jest gotowe: wpisuje się klucz i włączają się. Dopóki klucza nie ma, mapa mówi o tym wprost, zamiast rysować ładne kłamstwo.',
  'Что такое забег по улице?':
    'Czym jest bieg po ulicy?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Skok do wnętrza mapy: widok z pierwszej osoby, prawdziwe budynki i zakręty twojej ulicy. Biegniesz sam: przesuwasz w bok, żeby zmienić pas, a na skrzyżowaniu, żeby skręcić, w górę, żeby skoczyć, w dół, żeby się ześlizgnąć. Zbierasz kostki i omijasz barierki i promienie. Po drodze trafiasz na cudze transmisje, kostki i witryny. Jest też spokojny spacer z joystickiem. Otwiera się z menu konta, z mapy przyciskiem Na ulicę, albo słowem «bieg».',
  'Откуда берутся дома в забеге?':
    'Skąd biorą się budynki w biegu?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Z OpenStreetMap: prawdziwe obrysy i liczby pięter, prawdziwe drogi z ich szerokościami i zakrętami. Liczymy piętro jako trzy metry; jeśli brakuje liczby pięter, wysokość bierzemy z obrysu budynku. Zdjęć ulic nie ma, te dostarczają płatni dostawcy. Jeśli serwer mapy jest zajęty, gra mówi o tym uczciwie i buduje naszą własną dzielnicę.',
  'Что такое шопинг в маркетплейсе?':
    'Czym są zakupy w marketplace?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'Drugi dział marketplace\'u, na rzeczy zamiast plików: szesnaście kategorii od ubrań po sztukę, karta z marką, rozmiarami, kolorami, parametrami i do dwudziestu zdjęć. Na każdej karcie kręci się figura z nazwą marki, dowolny z dwudziestu kształtów. Dział nie dotyka pieniędzy: zapłata i dostawa są między ludźmi, dlatego jest napisane «napisz do sprzedającego», a nie «kup za CUBE».',
  'Игры, чаты и новое':
    'Gry, czaty i nowości',
  'Сколько игр в зале?':
    'Ile gier jest w salonie?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Osiem i we wszystkie da się grać: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Steruje się nimi palcem i klawiaturą.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Czy gry dają CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Nie. Gry dają punkty i rekord osobisty, trzymane w twojej przeglądarce. CUBE nalicza serwer za wyświetlenia i z wspólnego funduszu; bicie monet w przeglądarce byłoby kłamstwem.',
  'Как играть в DataMine?':
    'Jak grać w DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Pole osiem na osiem. Dotykasz komórki i wykopujesz dane; liczba pokazuje, ile wirusów jest obok. Długie przytrzymanie stawia flagę. Trzy życia, potem nowa warstwa.',
  'Как играть в CipherBreak?':
    'Jak grać w CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Odgadnij kod z czterech symboli. Po próbie pełne kółko znaczy, że symbol jest na swoim miejscu, puste, że jest w kodzie, ale gdzie indziej. Osiem prób.',
  'Как играть в Phantom Escape?':
    'Jak grać w Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Zbierz pięć kluczy i wyjdź drzwiami. Duchy idą za tobą najkrótszą drogą, a na każdym piętrze jest ich więcej.',
  'Как играть в Block Trade?':
    'Jak grać w Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'Półtorej minuty, z 1000 w ręku. Kupuj taniej, sprzedawaj drożej. Twój wynik to wszystko ponad tysiąc.',
  'Как играть в TrustChain?':
    'Jak grać w TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Dotykaj bloków rosnąco, dopóki idzie zegar. Jeden błąd i łańcuch pęka. Z każdą rundą łańcuch się wydłuża.',
  'Как играть в CubeBuilder?':
    'Jak grać w CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'Płyta jedzie w bok, a dotknięcie ją upuszcza. To, co wystaje, odpada, a płyta się zwęża. Chybisz wieżę i koniec.',
  'Что показывает строка курсов?':
    'Co pokazuje pasek kursów?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Trzydzieści monet z ceną i zmianą dnia. Dane idą przez nasz serwer, który trzyma pół minuty w pamięci. Pasek nie pełznie: na ekran wchodzi całkowita liczba komórek i zmieniają się co kilka sekund.',
  'Что значит число кубов в шапке?':
    'Co znaczy liczba kostek w nagłówku?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Ile kostek jest teraz w twoim świecie, tych, które widzisz przed sobą. Nie całkowita liczba kostek na platformie.',
  'Можно ли войти вторым аккаунтом?':
    'Czy mogę wejść na drugie konto?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Tak. Menu konta → Dodaj konto: obecny klucz zostaje na liście i wracasz do niego jednym dotknięciem z tego samego menu. Pamiętanych jest do ośmiu.',
  'Зачем «Сохранить» в окне игры?':
    'Po co jest Zapisz w oknie gry?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Zapamiętuje kształt przedmiotu, postać, gesty i rozmiar. Następnym razem wszystko jest tam, gdzie zostawiłeś.',
  'Чем режим отличается от толчка?':
    'Czym tryb różni się od pchnięcia?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'Tryb trzyma się, dopóki nie zdejmiesz go drugim dotknięciem, i zostaje zapalony. Pchnięcie idzie raz i się nie zapala; zostawia tylko cienki ślad, że było naciśnięte ostatnie.',
  'Почему кубы больше не исчезают?':
    'Dlaczego kostki już nie znikają?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Pokazowe kostki w witrynie żyły krótko, pięć i piętnaście minut. Teraz dostają co najmniej pół doby i są uruchamiane od nowa, zanim się skończą. Prawdziwe kostki żyją dokładnie tyle, ile im dano przy tworzeniu.',
  'Как сделать фото прямо в чат?':
    'Jak zrobić zdjęcie prosto do rozmowy?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'Spinacz → Kamera otwiera nasze własne ujęcie. Dotknięcie robi zdjęcie, długie przytrzymanie nagrywa film do minuty. Galeria to sąsiednia pozycja, Zdjęcie albo film.',
  'Что такое галерея переписки?':
    'Czym jest galeria rozmowy?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'Lupka w nagłówku rozmowy otwiera wyszukiwanie, a nad nim półkę: zdjęcia, filmy, audio i linki z tej rozmowy. Zbiera się z samych wiadomości i nic nigdzie nie wychodzi.',
  'Как удалить сразу несколько сообщений?':
    'Jak usunąć kilka wiadomości naraz?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'Długie przytrzymanie wiadomości włącza zaznaczanie, potem zaznaczasz te, które chcesz, i naciskasz Usuń na dolnym pasku. Do stu naraz.',
  'Можно ли изменить своё сообщение?':
    'Czy mogę poprawić własną wiadomość?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Tak, własne i tylko tekstowe: menu wiadomości → Edytuj. Obok pojawia się znak «edytowane». Rozmowa się przy tym nie zamyka.',
  'Что такое сторис?':
    'Czym są relacje?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Krótkie posty, które żyją dobę, nad listą rozmów: zdjęcie albo film do minuty. Ogląda się je jedna po drugiej i po dobie znikają same.',
  'Сколько фото можно в группу?':
    'Ile zdjęć mieści się w grupie?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Do siedmiu zdjęć albo jeden film do minuty. Plus ikona z zestawu i tagi pod opisem.',
  'Что такое теги группы?':
    'Czym są tagi grupy?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Kilka słów oddzielonych przecinkami, po których grupę znajduje wyszukiwarka.',
  'Видно ли участников группы?':
    'Czy widać uczestników grupy?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Decyduje właściciel przy tworzeniu: listę uczestników można pokazać wszystkim albo zostawić widoczną tylko dla właściciela.',
  'Почему поле ссылки на видео убрали?':
    'Dlaczego usunięto pole z linkiem do filmu?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Cudzy link psuł się, gdy go kasowano po drugiej stronie, a platforma nie mogła za to odpowiadać. Film wgrywa się jako plik do naszego własnego magazynu.',
  'Сколько длится видео в посте?':
    'Jak długi może być film w poście?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Na razie plik do 50 MB. Na większym serwerze będą stopnie: 15 sekund, minuta, trzy minuty i piętnaście.',
  'Что делает кнопка «Чаевые автору»?':
    'Co robi przycisk Napiwek dla autora?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Przelewa CUBE z twojego salda do autora posta w całości, bez udziału platformy. Kwota to 1, 5, 10, 25 albo własna.',
  'Как пожаловаться на видео?':
    'Jak zgłosić film?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'Trzy kropki pod filmem → Zgłoś: wybierasz powód i możesz dopisać własne słowa. Trafia do człowieka.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Jak udostępnić post?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'Trzy kropki pod filmem → Udostępnij. Dostajesz link, który możesz wysłać komukolwiek.',
  'Куда девается «Сохранить»?':
    'Gdzie Zapisz kładzie rzeczy?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'Do twojego profilu, na półkę zapisanych, pod ikoną zakładki poniżej zakładek profilu.',
  'Что видно в моём профиле?':
    'Co widać w moim profilu?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'Dwie zakładki: Shorty na twoje krótkie filmy, Posty na całą resztę. Dotknięcie karty otwiera ją tak jak w strumieniu. Edycję i usuwanie widzi tylko autor.',
  'Как изменить профиль?':
    'Jak edytować profil?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'Przycisk z ołówkiem we własnym profilu: imię, @nazwa, opis, typ konta, status, linki i adres.',
  'Чем бизнес-аккаунт отличается?':
    'Czym różni się konto firmowe?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Publiczne znaczy, że widzą cię wszyscy. Ukryte znaczy, że imię i zdjęcie są schowane przed innymi ludźmi. Firmowe dodaje opis twojej działalności, linki i adres.',
  'Что показывает «онлайн» в шапке?':
    'Co pokazuje «online» w nagłówku?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Ilu ludzi jest teraz na platformie według serwera. Odświeża się co pół minuty.',
  'Закрывается ли игра вместе с эфиром?':
    'Czy gra zamyka się razem z transmisją?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Tak. Jeśli w transmisji były kostki, gra wyłącza się sama po jej końcu; inaczej przedmioty latałyby dalej nad pustą mapą.',
  'Есть ли смайлы в эфире?':
    'Czy w transmisji są emoji?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Tak, przycisk emoji obok paska pisania ma cały wspólny zbiór, ten sam co w rozmowach.',
  'Что такое «Все вопросы»?':
    'Czym są Wszystkie pytania?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'Pełny podręcznik pomocnika: ponad sto pytań z odpowiedziami, poukładanych w działy, z wyszukiwaniem po tytule.',
  'Куда делась кнопка NET?':
    'Gdzie podział się przycisk NET?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'Został usunięty. Platforma nie szuka w wielkim internecie, a przycisk obiecywał, że szuka. Pomocnik odpowiada o platformie i znajduje kostki, ludzi, grupy i transmisje.',
  'Почему звук повторялся дважды?':
    'Dlaczego dźwięk powtarzał się dwa razy?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'Mówiły dwa różne kawałki kodu i żaden nie przerywał drugiemu. Teraz każda fraza anuluje poprzednią, a ten sam tekst nie powtarza się dwa razy z rzędu.',
  'Как выключить голос совсем?':
    'Jak całkiem wyłączyć głos?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'Na stronie Komendy głosowe jest przełącznik między odpowiadaniem na głos a odpowiadaniem po cichu. Teraz wyłącza naprawdę: wcześniej rządził tylko jednym wejściem, a głos je omijał.',
  'Что хранится только в моём браузере?':
    'Co jest trzymane tylko w mojej przeglądarce?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Rekordy gier, ustawienia gry z kostkami, wybrany język, motyw i tło oraz lista twoich kont. Nic z tego nie idzie na serwer.',
  'Почему просят подтвердить удаление?':
    'Dlaczego pytacie o potwierdzenie usunięcia?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Bo nie da się tego cofnąć. W rozmowach pytamy jeszcze, którą kopię zdjąć, tylko twoją czy wszystkich.',
  'Что такое «У всех» при удалении?':
    'Co znaczy «Dla wszystkich» przy usuwaniu?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '«Dla mnie» chowa wiadomość z twojego ekranu. «Dla wszystkich» prosi serwer, żeby zdjął ją także u drugiej osoby.',
  'Сколько живёт сообщение с таймером?':
    'Jak długo żyje wiadomość z terminem?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'Tyle, ile wybrałeś: pięć minut, godzina, doba, tydzień albo na zawsze. Przycisk ∞ obok paska pisania.',
  'Как переслать сообщение?':
    'Jak przesłać wiadomość dalej?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Menu wiadomości → Prześlij dalej. Wybierasz komu.',
  'Что делает «В избранное»?':
    'Co robi Zapisz w ulubionych?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Wkłada wiadomość do Zapisanych, twojego własnego zeszytu z notatkami i schowanymi rzeczami.',
  'Как найти сообщение в переписке?':
    'Jak znaleźć wiadomość w rozmowie?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'Lupka w nagłówku rozmowy: szuka w tekście, a strzałki skaczą między trafieniami. Półka ze zdjęciami, filmami, audio i linkami jest w tym samym miejscu.',
  'Что такое «Пригласить в группу»?':
    'Czym jest Zaproś do grupy?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'Link z informacji o grupie: kto go otworzy, wchodzi do grupy.',
  'Можно ли выйти из группы?':
    'Czy mogę wyjść z grupy?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Tak, przyciskiem w informacjach o grupie. Jeśli wyjdzie właściciel, sama grupa nie znika.',
  'Сколько форм у предметов?':
    'Ile kształtów mają przedmioty?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Dwadzieścia, plus twój obrazek albo film na nich, i tryb na wyrywki.',
  'Что такое шопинг?':
    'Czym są zakupy?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'Drugi dział marketplace\'u, na rzeczy: szesnaście kategorii, karta z marką i do dwudziestu zdjęć, i kręcąca się figura z nazwą marki. Zapłata i dostawa są między ludźmi.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Pytaj słowami: na przykład «jak zarobić» albo «znajdź kostkę Art».',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'Czego szukać? Napisz coś takiego jak «znajdź kostkę Art» albo «@anna».',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'O «{что}» nie mam odpowiedzi. Znam platformę: CUBE i naliczenia, limity, swap, portfel, klucze, sygnały, kostki i grupy, grę z kostkami, transmisje, wygląd i komendy głosowe.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Nagrody przychodzą w CUBE raz na dobę w Silver i Gold; w VIP są tylko treningowe: aktywny dzień w sieci, własne posty i komentarze od 10 000 wyświetleń, zaproszeni, którzy opłacili subskrypcję, i premie za tydzień, miesiąc i rok z rzędu. Dokładne stawki są w „Zarabiaj”.",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Nowe rozmowy 20, posty 50, komentarze 50, polubienia 500, obserwacje 500. Wyświetleń nie da się nabić. Licznik idzie według dób UTC: gdy limit jest osiągnięty, akcja po prostu się nie liczy, kary nie ma.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Przez swap: wymieniasz zarobione CUBE na kryptowalutę i podajesz swój adres. Od 5 $ za wniosek, do 2000 $ na dobę; opłatę sieci płaci odbiorca. Sprawdzamy ręcznie i wysyłamy, zwykle w ciągu dnia roboczego. Wypłat w dolarach na kartę nie ma.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP jest darmowy: 3 kostki, feed, gry, czaty i grupy. Silver to 14 CUBE miesięcznie: 11 kostek, sygnały, rynek, transmisje i nagrody CUBE. Gold to 30 CUBE miesięcznie: 33 kostki i wszystko naraz.",
  "Что даёт подписка?":
    "Co daje subskrypcja?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver i Gold otwierają prawdziwe nagrody CUBE (w VIP są treningowe), sygnały, rynek, transmisje i więcej kostek. Z Silver na Gold można przejść od razu: reszta Silver zamieni się w dni Gold. Z Gold na Silver dopiero, gdy Gold się skończy.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Reakcje pokazują autorowi, że post ci się spodobał. Nie dają CUBE: płatne są posty i komentarze od 10 000 wyświetleń. Dziennie możesz dać do 500 polubień.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Trzydzieści prezentów, od Róży za 1 CUBE do Legendarnej kostki za 1000. Połowa ceny trafia do prowadzącego, połowa zostaje platformie.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Nie. Gry dają punkty i osobisty rekord, przechowywany w twojej przeglądarce. CUBE nalicza serwer za aktywność i wyświetlenia: rysowanie monet w przeglądarce byłoby kłamstwem.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "Co nowego w oknie Gry?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Sześć zakładek: Gry, Aplikacje, Sztuka, Muzyka, Nowe i Moje. Gry i aplikacje tworzą sami ludzie, w Sztuce artyści publikują swoje prace, a w Muzyce muzycy publikują podkłady i piosenki. Plus w nagłówku tworzy coś nowego dla zakładki, na której jesteś.",
  "Игры, арт и музыка":
    "Gry, sztuka i muzyka",
  "Как сделать свою игру или приложение?":
    "Jak zrobić własną grę lub aplikację?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Okno Gry, plus w nagłówku, Utwórz projekt. Wybierz grę lub aplikację, nadaj nazwę, opis, ikonę i kolor. Dodaj pliki w JavaScript, Python lub HTML i oznacz główny gwiazdką. Uruchom włącza projekt od razu, Sprawdź przepuszcza kod przez reguły i AI, a ptaszek publikuje.",
  "Безопасно ли запускать чужие игры?":
    "Czy uruchamianie cudzych gier jest bezpieczne?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Tak. Gra działa w zamkniętej piaskownicy i nie sięga do konta, portfela, czatów ani internetu. Przed publikacją kod sprawdza maszyna: kopanie kryptowalut, kradzież kluczy i haseł oraz próby wyjścia z gry nie przechodzą.",
  "Как игра попадает в общий магазин?":
    "Jak gra trafia do ogólnego sklepu?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Najpierw stoi w Nowych. Do sklepu przechodzi, gdy zbierze 3 polubienia i co najmniej 70% dobrych ocen. 5 zgłoszeń od różnych osób ukrywa grę: widzi ją tylko autor, dopóki jej nie poprawi i ponownie nie przejdzie sprawdzenia.",
  "Сколько можно выкладывать в сутки?":
    "Ile mogę publikować dziennie?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Gier i aplikacji, prac w Sztuce i utworów w Muzyce: po 1 na Vip, po 3 na Silver, po 5 na Gold dziennie. Licznik działa według dób UTC i zeruje się o północy.",
  "Что такое раздел «Арт»?":
    "Czym jest dział Sztuka?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "Zakładka w oknie Gry dla artystów: prace w kafelkach i zestawy Nowe, Popularne, Moje i Szkice. Każda praca ma polubienie, napiwek, prezent i Remiks.",
  "Как нарисовать и выложить работу?":
    "Jak narysować i opublikować pracę?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "W zakładce Sztuka naciśnij plus: otworzy się płótno z pędzlami, warstwami, paletą, gumką, wypełnianiem, cofaniem i naciskiem. Możesz też wgrać gotowy obrazek, GIF lub animację. Szkice są przechowywane tylko w tej przeglądarce i nie trafiają na serwer.",
  "Что делает «Повторить»?":
    "Co robi Remiks?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Otwiera twoją wersję cudzej pracy: w Sztuce płótno na tym obrazku, w Muzyce studio z rytmem tego utworu.",
  "Что такое раздел «Музыка»?":
    "Czym jest dział Muzyka?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "Zakładka w oknie Gry z podkładami i piosenkami autorów: Wszystkie, Podkłady, Piosenki, Nowe, Polubione i Moje. Utworu można posłuchać, polubić go, wysłać napiwek lub prezent, dodać do swojego odtwarzacza albo pobrać.",
  "Как сделать минус или песню?":
    "Jak zrobić podkład lub piosenkę?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "W zakładce Muzyka naciśnij plus: otworzy się studio. Pady 4×4 na perkusję, bas, akordy i głos, siatka rytmu na 16 kroków z ośmioma wzorami, pianino na dwie oktawy, arkusz piosenki do nagrania głosu na podkład z efektami albo na własne mp3 i arkusz dźwięku do tempa i głośności ścieżek. Szkic zapisuje się sam, a ptaszek miksuje utwór do mp3 lub wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Kto może wysłać autorowi napiwek lub prezent?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Każdy, także na Vip: plan nie jest do tego potrzebny. Gry, aplikacje, prace i utwory mają przyciski Napiwek i Prezent.",
  "Играет ли музыка при переходе между разделами?":
    "Czy muzyka gra dalej, gdy zmieniam dział?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Tak. Piosenka gra dalej na nowej stronie od tej samej sekundy, z krótką przerwą na wczytanie. Całkiem zatrzymuje ją przycisk STOP albo krzyżyk.",
  "Что такое соцсети в кубе?":
    "Czym są media społecznościowe w kostce?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "Przycisk Social media z globusem na pasku świata. Wybierasz platformę, plusem dodajesz link do kanału i oglądasz go prosto w kostce. Pisać z kostki można tylko na własnych kanałach Telegram, gdzie bot CubeWorld jest administratorem. Kanały prywatne nie są obsługiwane.",
  "Соцсети, смайлы и чаты":
    "Social media, emoji i czaty",
  "Какие соцсети открыты на моём тарифе?":
    "Jakie sieci są otwarte w moim planie?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "Na Vip: Instagram, Telegram, VK i YouTube. Silver i Gold otwierają wszystkie 23 platformy: także Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky i inne.",
  "Где GIF, стикеры и мемы?":
    "Gdzie są GIF-y, naklejki i memy?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "Przycisk 🙂 w prawym dolnym rogu każdego pola, w którym piszesz: posty, opisy, O mnie i inne. Są tam emoji, GIF-y, naklejki, memy i awatary. W polach kodu celowo go nie ma: emoji zepsułoby kod.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Czy mogę przesłać wiadomość do swoich Zapisanych?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Tak. W oknie Przesłać pierwszy wiersz to zawsze Zapisane, twój osobisty notatnik.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Mój awatar",
  "Что такое «Мой аватар»?":
    "Czym jest „Mój awatar”?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Twoją figurką z kostek. Wybierasz ciało i je ubierasz: 84 rzeczy z szafy są darmowe, rzeczy z „Kolekcji” i od twórców można kupić, a własną rzecz zrobisz sam.",
  "Где открыть «Мой аватар»?":
    "Gdzie otworzyć „Mój awatar”?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Okno „Gry”, pierwsza ikona z ludzikiem w rzędzie zakładek. Otworzy się „Ja w wirtualnym świecie”: po lewej figurka, po prawej szafa.",
  "Как одеть аватара?":
    "Jak ubrać awatara?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Wybierz dział szafy i dotknij rzeczy: założona. Dotknij jeszcze raz: zdjęta. Jedno miejsce to jedna rzecz. Założona rzecz ma kolory i „Własny kolor”.",
  "Как поменять тело, кожу, глаза и лицо?":
    "Jak zmienić ciało, skórę, oczy i twarz?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Dział „Ciało”: postać męska lub kobieca, 11 kolorów skóry, 7 kolorów oczu, 6 wyrazów twarzy i Rumieńce.",
  "Что делают кубик и «Начать заново»?":
    "Co robią kostka i „Zacznij od nowa”?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "Kostka u góry składa losowy wygląd z szafy. „Zacznij od nowa” przywraca wygląd domyślny.",
  "Сохраняется ли мой аватар?":
    "Czy mój awatar się zapisuje?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Tak, sam, przy każdej zmianie. Wygląd leży w przeglądarce i na serwerze, więc awatar jest taki sam na telefonie i komputerze.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Ile rzeczy jest w szafie i czy są darmowe?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 rzeczy w ośmiu działach: włosy, czapki, twarz, góra, dół, buty, akcesoria i w rękach. Wszystkie darmowe i pasują postaci męskiej i kobiecej.",
  "Что такое «Коллекции»?":
    "Czym są „Kolekcje”?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "Dział przed „Od twórców”: 30 linii po 28 rzeczy, 840 płatnych. Rangi od Mini do Mitycznej, ceny od 0.2 do 10 000 CUBE. Pieniądze idą do platformy.",
  "Как купить вещь для аватара?":
    "Jak kupić rzecz do awatara?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Dotknij rzeczy, potem „Przymierz”, żeby zobaczyć za darmo, albo „Kup za N CUBE”. Kupiona rzecz zostaje na zawsze i ma napis „Kupiono”.",
  "Как создать свою вещь?":
    "Jak stworzyć własną rzecz?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "„Od twórców”, „Stwórz rzecz”. Wybierz podstawę, kolor główny, drugi kolor i wzór, narysuj naszywkę 10×10, nadaj nazwę i cenę. „Załóż na siebie” zostawia ją tobie, „Opublikuj w sklepie” pokazuje wszystkim.",
  "Как поставить цену своей вещи?":
    "Jak ustawić cenę swojej rzeczy?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "Przy publikacji wybierz „Bezpłatnie” albo „Za CUBE”, od 1 do 100 000. Potem cenę zmienia przycisk z monetą na karcie w zakładce „Moje”.",
  "Сколько вещей можно выкладывать в сутки?":
    "Ile rzeczy mogę publikować na dobę?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 rzeczy na dobę. Licznik idzie według dób UTC i zeruje się o północy.",
  "Кому идут деньги за вещи?":
    "Kto dostaje pieniądze za rzeczy?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "Za rzeczy od twórców po połowie: połowa dla twórcy, połowa dla platformy. Tak samo prezenty. Napiwki za rzecz trafiają w całości do twórcy. Za Kolekcje wszystko idzie do platformy.",
  "Что будет, если на вещь пожалуются?":
    "Co się stanie, gdy ktoś zgłosi rzecz?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 zgłoszeń od różnych osób ukrywa rzecz: widzi ją tylko twórca. Swoją rzecz możesz usunąć przyciskiem z koszem.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Relacje i muzyka",
  "Цены у авторов":
    "Ceny autorów",
  "Карта миссий":
    "Mapa misji",
  "Дух":
    "Duch",
  "Как сделать историю?":
    "Jak zrobić relację?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Plus na pasku relacji albo głosem „relacja”. Otworzy się kadr 9:16 na cały ekran: po prawej „Tekst”, „Naklejki”, „Audio”, „Oznacz”, „Rysować”, „Pobierz”, na dole podpis, „Twoja relacja” albo „Bliscy znajomi” i strzałka. Relacja żyje dobę.",
  "Как добавить музыку к истории?":
    "Jak dodać muzykę do relacji?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "Przycisk „Audio”: wyszukiwanie i nastroje, suwakiem wybierasz fragment. Nie trzeba szukać, utwór dobiera się sam do kolorów zdjęcia. „Bez muzyki” go usuwa.",
  "Что такое «Близкие друзья»?":
    "Co to są „Bliscy znajomi”?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "Relacja tylko dla ludzi z twojej listy. Za pierwszym razem przycisk poprosi o wybranie osób, potem „Edytuj listę”. U nich taka relacja ma etykietę „Bliscy znajomi” i zieloną obwódkę.",
  "Как отметить человека в истории?":
    "Jak oznaczyć kogoś w relacji?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "Przycisk „Oznacz”, do dziesięciu oznaczeń na relację. Oglądający dotyka oznaczenia i trafia do tej osoby.",
  "Можно ли сохранить свою историю себе?":
    "Czy mogę zapisać swoją relację u siebie?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Tak, przycisk „Pobierz” w edytorze zapisuje gotowy kadr na urządzeniu.",
  "Как добавить музыку к посту или шорту?":
    "Jak dodać muzykę do posta lub shorta?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "Przy tworzeniu posta lub shorta przycisk „Muzyka”, to samo okno co przy relacjach. W aktualnościach utwór gra razem z postem.",
  "Можно ли продавать свою игру, арт или трек?":
    "Czy mogę sprzedawać swoją grę, sztukę lub utwór?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Tak. Przy publikacji wybierz „Bezpłatnie” albo „Za CUBE”, od 1 do 100 000. Taryfa nie jest potrzebna, na Vipie też można.",
  "Почему работа размыта или не играет?":
    "Dlaczego praca jest rozmyta albo nie gra?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "To płatna praca. Sztuka do zakupu jest rozmyta, utwór nie ma dźwięku, gra się nie uruchamia. Przycisk „Kup za N CUBE” otwiera ją dla ciebie na zawsze.",
  "Как поменять цену своей работы?":
    "Jak zmienić cenę swojej pracy?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Sztuka i utwory: przyciskiem z ceną w oknie swojej pracy. Gry i aplikacje: w edytorze. Kto już kupił, ten ją zachowuje.",
  "Кому идут деньги за покупку работы?":
    "Komu idą pieniądze za zakup pracy?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Po połowie: połowa dla autora, połowa dla platformy. Tak samo dzielą się prezenty do prac. Napiwki trafiają w całości do autora.",
  "Что такое карта миссий?":
    "Co to jest mapa misji?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "Krok po kroku wprowadzenie do CubeWorld, jak przechodzenie gry: 125 poziomów-planet w 25 strefach, od klucza do rangi „Umysł i Duch CubeWorld”. Każdy poziom ma wyjaśnienie i przycisk „Zacznij”, który prowadzi prosto tam.",
  "Где открыть карту миссий?":
    "Gdzie otworzyć mapę misji?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "Rakieta na stronie tytułowej, rakieta w świecie między globusem a „Gry”, nagłówek działów, menu ducha albo głosem „misje”. Po kluczu mapa otwiera się sama.",
  "Как засчитывается уровень?":
    "Jak zalicza się poziom?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "Serwer widzi samo działanie: post, grupę, transmisję, utwór. Poziomy-zapoznania zaliczają się, gdy zajrzysz przyciskiem „Zacznij”, lekcje przyciskiem „Rozumiem”. To, co zrobiłeś wcześniej, zalicza się samo.",
  "Можно ли пропустить уровень?":
    "Czy można pominąć poziom?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Tak, „Pomiń, znam to”. Ścieżka pójdzie dalej, ale bez doświadczenia i złota. Zrobisz to później, i poziom się zaliczy.",
  "Какие есть звания?":
    "Jakie są rangi?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Iskra od 0 poziomów, Gość od 5, Duch od 15, Mieszkaniec od 30, Mistrz od 45, Twórca od 60, Gwiazda od 75, Legenda od 90. Za wszystkie 125 poziomów ranga „Umysł i Duch CubeWorld”.",
  "Что значит «Портфолио: лицо или аноним»?":
    "Co znaczy „Portfolio: twarz albo anonim”?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "To ty jako człowiek. Wstaw zdjęcie lub wideo do profilu, żeby cię rozpoznawano, albo naciśnij „Zostań anonimowy”. Obie drogi zaliczają poziom.",
  "Что за уровень «Тренажёр Kvarc»?":
    "Co to za poziom „Trener Kvarc”?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc to symulator giełdy kryptowalut w „Zarabiaj”. Otwórz go i przejdź samouczek, dalej prowadzi sam.",
  "Что такое дух?":
    "Co to jest duch?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "To twój anioł stróż. Twój awatar w szklanej bryle. Lata po wszystkich stronach i nad oknami, dotknięcie otwiera menu. Gość bez klucza widzi go na stronie tytułowej.",
  "Как поменять форму духа?":
    "Jak zmienić kształt ducha?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Menu ducha → „Kolor i przezroczystość”. Jest tam 20 kształtów w suwaku: od sześcianu i kuli do serca i błyskawicy. W środku „Mój awatar w środku” albo „Tylko światło”.",
  "Как поменять цвет и прозрачность духа?":
    "Jak zmienić kolor i przezroczystość ducha?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Menu ducha → „Kolor i przezroczystość”, dwa suwaki, „Gotowe”. Wybór zapisuje się też na serwerze, na innym urządzeniu duch jest ten sam.",
  "Как передвинуть духа?":
    "Jak przesunąć ducha?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Przeciągnij go palcem lub myszą w dowolne miejsce. Miejsce jest zapamiętywane.",
  "Что в меню духа?":
    "Co jest w menu ducha?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Dotknij ducha: „Mapa misji”, „Ubierz awatara”, „Kolor i przezroczystość”, „Portfolio”, „Muzyka”, „Ukryj ducha”. Gość może używać mapy, koloru i muzyki.",
  "Как спрятать или вернуть духа?":
    "Jak ukryć albo przywrócić ducha?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "„Ukryj ducha” w jego menu. Przywrócić: otwórz mapę misji, dotknij ducha u góry i wybierz „Niech lata”.",
  "Что за иконка аватара в профиле?":
    "Co to za ikona awatara w profilu?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "Pierwsza ikona w nagłówku profilu. Otwiera trójwymiarową postać osoby, którą można obracać. W twoim profilu jest tam przycisk „Edytuj awatara”.",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Czy mogę dać komuś napiwek albo prezent tak po prostu?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Tak: w cudzym profilu ikona awatara → „Napiwek” albo „Prezent”. Nie za post ani za pracę, tak po prostu. Napiwek trafia w całości do tej osoby, prezent dzieli się po połowie z platformą.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Jak wstawić swojego awatara do „Tańców z kostkami”?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "„Tańce z kostkami” → „Postać” → pierwszy kafelek „Mój awatar”. Stanie na środku świata zamiast pandy, kostki polecą dookoła. Głaskanie, łaskotanie, uderzanie, gesty, własne akcje i głos działają, widać go w 2D, 3D i w transmisji.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Wysyła CUBE autorowi. Napiwek to osobista płatność: trafia w całości do autora, platforma nic z niego nie bierze. Kwota 1, 5, 10, 25 lub własna.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Jak napisać do znajomego głosem?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Włącz mikrofon i powiedz „otwórz czat z …” z imieniem znajomego, potem „napisz do …” i tekst. Tekst trafi do pola, a wyśle go dopiero osobne słowo „wyślij”. Słowo „anuluj” go kasuje. Imiona są rozumiane łacinką i cyrylicą.",
  "Как стереть текст голосом?":
    "Jak usunąć tekst głosem?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Działa w czatach, grupach i w oknie „Zapisane”. „wyczyść tekst” opróżnia pole, „usuń ostatnie słowo” usuwa jedno słowo, „przywróć tekst” przywraca to, co usunięto. Wysłanych już wiadomości nie da się usunąć głosem. Żeby napisać do siebie, powiedz „napisz w ulubionych” i tekst.",
  "Как писать в группу голосом?":
    "Jak pisać głosem w grupie?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Powiedz „otwórz grupę …” z nazwą swojej grupy albo „napisz do grupy …”, nazwę i tekst. Wysyła osobne słowo „wyślij”.",
  "Как создавать голосом арты, товары и посты?":
    "Jak tworzyć głosem prace, towary i posty?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Otwórz okno tworzenia i mów nazwę pola oraz wartość: „nazwa …”, „opis …”, „cena 50”. Przyciski naciska się ich nazwą, a płótno rozumie też kolory. Publikuje osobne słowo „gotowe”. Pieniędzy i usuwania nie potwierdza się głosem, tylko palcem.",
  "Как искать голосом?":
    "Jak szukać głosem?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Powiedz „znajdź” i czego potrzebujesz. Na stronie rynku w ten sposób szuka się towarów.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Głosem działa prawie wszystko: działy, czaty, grupy, formularze, wyszukiwanie, gra z kostkami. Pełna lista jest na stronie poleceń głosowych, otwieranej z Wyglądu albo głosem. Tam też wybiera się odpowiedź na głos lub po cichu.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "We wszystkich 33 językach aplikacji. Język mowy wybiera się na stronie poleceń i w Wyglądzie; dopóki go nie wybierzesz, jest taki jak język aplikacji.",
});
