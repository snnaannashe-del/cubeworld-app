/* ═══════════════════════════════════════════════════════════════════════
   ГОЛОСОВОЙ ПОМОЩНИК.

   Нажал микрофон — и говоришь командами подряд, не нажимая кнопку перед
   каждой. Распознаёт обычно сам браузер, а где он не может, наш сервер.

       CW.нужен('shared/голос.js').then(function () {
         CW.голос.переключить();        включить или выключить микрофон
         CW.голос.команды();            весь список — для окна
         CW.голос.добавить({…});        своя команда от другого куска
       });

   ── Чего он НЕ умеет, и мы говорим об этом прямо ───────────────────
   Свободную речь он не понимает — только слова из списка. И на телефоне
   микрофон работает ТОЛЬКО по https: по http браузер не даёт к нему
   доступ вовсе. Это правило самого браузера, обойти его нельзя, и
   честнее сказать это сразу, чем показывать кнопку, которая молчит.

   Речь уходит на серверы того, кто делал браузер: у Chrome это Google.
   Где браузер не распознаёт (бывает на айфоне), куски звука идут через
   наш сервер в OpenAI, у себя мы их не храним. В документах то же. Поэтому
   микрофон включается только кнопкой и гаснет, как только его снимут.

   ── Язык речи — свой ключ, и это важнее, чем кажется ───────────────
   В боевой программе он брался из «языка перевода сообщений». Стоило раз
   перевести чужое сообщение на английский — и распознавание начинало
   слушать английский. Человек говорит «лента», браузер слышит «lenta», и
   ни одна команда не узнаётся. Выглядит как «он меня не понимает», а на
   самом деле он слушал не тот язык. Здесь язык речи хранится отдельно и
   меняется только в окне голосовых команд.

   ── Слова отдельно от действий ─────────────────────────────────────
   Добавить язык — значит добавить набор слов, а не трогать действия.
   Сейчас слова есть у всех 33 языков программы; местные выговоры
   (Британия, Канада, Австралия, Мексика, Бразилия) берут слова своего
   основного языка.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW = окно.CW || {};

  /* ═════════════════════════════════════════════════════════════════════
     ЯЗЫКИ РЕЧИ

     Рядом с основными стоят их местные выговоры. Это не прихоть:
     распознавание слушает именно выбранный код, и «Español (España)» с
     «Español (Latinoamérica)» для него разные языки — в Мексике по
     испанскому из Испании слова узнаются заметно хуже.
     ═════════════════════════════════════════════════════════════════════ */
  /* v=964 · Анни: «везде ли по 33 языка». Список речи теперь тот же,
     что выбор языка программы (shared/lang.js), строка в строку и в том
     же порядке: [код речи, имя, слова, флаг, код программы]. Было
     двадцать строк, и у одиннадцати языков программы своей строки речи
     не было вовсе — их слушали по-английски.

     Индийский английский, канадский французский и арабский залива
     выбыли вместе с прежним списком; у кого они были выбраны, тот
     переезжает на соседний язык (СТАРЫЕ_РЕЧИ ниже), а не на русский. */
  var ЯЗЫКИ = [
    ['en-US', 'English (US)',         'en',  '🇺🇸', 'en-US'],
    ['en-GB', 'English (UK)',         'en',  '🇬🇧', 'en-GB'],
    ['en-CA', 'English (Canada)',     'en',  '🇨🇦', 'en-CA'],
    ['en-AU', 'English (Australia)',  'en',  '🇦🇺', 'en-AU'],
    ['ru-RU', 'Русский',              'ru',  '🇷🇺', 'ru'],
    ['uk-UA', 'Українська',           'uk',  '🇺🇦', 'uk'],
    ['de-DE', 'Deutsch',              'de',  '🇩🇪', 'de'],
    ['fr-FR', 'Français',             'fr',  '🇫🇷', 'fr'],
    ['es-ES', 'Español (España)',     'es',  '🇪🇸', 'es'],
    ['es-MX', 'Español (México)',     'es',  '🇲🇽', 'es-MX'],
    ['pt-PT', 'Português (Portugal)', 'pt',  '🇵🇹', 'pt'],
    ['pt-BR', 'Português (Brasil)',   'pt',  '🇧🇷', 'pt-BR'],
    ['it-IT', 'Italiano',             'it',  '🇮🇹', 'it'],
    ['nl-NL', 'Nederlands',           'nl',  '🇳🇱', 'nl'],
    ['pl-PL', 'Polski',               'pl',  '🇵🇱', 'pl'],
    ['cs-CZ', 'Čeština',              'cs',  '🇨🇿', 'cs'],
    ['hu-HU', 'Magyar',               'hu',  '🇭🇺', 'hu'],
    ['ro-RO', 'Română',               'ro',  '🇷🇴', 'ro'],
    ['bg-BG', 'Български',            'bg',  '🇧🇬', 'bg'],
    ['el-GR', 'Ελληνικά',             'el',  '🇬🇷', 'el'],
    ['sv-SE', 'Svenska',              'sv',  '🇸🇪', 'sv'],
    ['nb-NO', 'Norsk',                'nb',  '🇳🇴', 'nb'],
    ['da-DK', 'Dansk',                'da',  '🇩🇰', 'da'],
    ['fi-FI', 'Suomi',                'fi',  '🇫🇮', 'fi'],
    ['tr-TR', 'Türkçe',               'tr',  '🇹🇷', 'tr'],
    ['ar-SA', 'العربية',               'ar',  '🇸🇦', 'ar'],
    ['hi-IN', 'हिन्दी',                  'hi',  '🇮🇳', 'hi'],
    ['vi-VN', 'Tiếng Việt',           'vi',  '🇻🇳', 'vi'],
    ['id-ID', 'Bahasa Indonesia',     'id',  '🇮🇩', 'id'],
    ['zh-CN', '中文（简体）',           'zh',  '🇨🇳', 'zh-Hans'],
    ['zh-TW', '中文（繁體）',           'zht', '🇹🇼', 'zh-Hant'],
    ['ko-KR', '한국어',                 'ko',  '🇰🇷', 'ko'],
    ['ja-JP', '日本語',                 'ja',  '🇯🇵', 'ja']
  ];
  var СТАРЫЕ_РЕЧИ = { 'en-IN': 'en-US', 'fr-CA': 'fr-FR', 'ar-AE': 'ar-SA' };
  CW.голос = {};
  CW.голос.ЯЗЫКИ = ЯЗЫКИ.map(function (я) { return { код: я[0], имя: я[1], флаг: я[3], программы: я[4] }; });

  function известен(код) {
    for (var i = 0; i < ЯЗЫКИ.length; i++) if (ЯЗЫКИ[i][0] === код) return true;
    return false;
  }
  function короткий(код) {
    for (var i = 0; i < ЯЗЫКИ.length; i++) if (ЯЗЫКИ[i][0] === код) return ЯЗЫКИ[i][2];
    return 'ru';
  }

  var ПАМЯТЬ = 'cw_язык-речи', ВСЛУХ = 'cw_отвечает-вслух';
  /* ── ПОЧЕМУ МИКРОФОН ПЕРЕЖИВАЕТ ПЕРЕХОД ──
     Почти каждая команда уводит на другую страницу: «лента», «кошелёк»,
     «в мир». Страница перезагружается — и распознавание умирает вместе
     с ней. Со стороны это выглядит так: сказал одну команду, микрофон
     погас, говори снова — и так каждый раз.

     Поэтому помним, что он был включён, и поднимаем его на новой
     странице сами. Разрешение на микрофон браузер даёт не на страницу, а
     на адрес целиком, и второй раз не спрашивает.

     Флаг живёт во вкладке (sessionStorage), а не навсегда: закрыл
     вкладку — микрофон не включится сам при следующем заходе. Включать
     микрофон без спроса на новом сеансе нельзя. */
  var СЛУШАЛ = 'cw_голос-слушал';
  function пометить(да) {
    try {
      if (да) окно.sessionStorage.setItem(СЛУШАЛ, '1');
      else окно.sessionStorage.removeItem(СЛУШАЛ);
    } catch (е) {}
  }
  /* ── ПЕРЕЗАГРУЗКА — НЕ ПЕРЕХОД ──
     Пометка «микрофон был включён» живёт на время вкладки, и этого
     хватало для наших переходов. Но обычное обновление страницы (F5,
     кнопка в браузере) для вкладки тоже «та же вкладка» — и микрофон
     поднимался сам, хотя человек его не включал. Это пугает: прибор,
     который сам просыпается, выглядит как прибор, который слушает
     всегда.

     Отличаем по тому, как браузер пришёл на страницу: 'reload' — это
     обновление, и тогда пометку снимаем вовсе. Микрофон после неё
     включает только человек. */
  var ПЕРЕЗАГРУЗКА = (function () {
    try {
      var з = окно.performance && окно.performance.getEntriesByType
            ? окно.performance.getEntriesByType('navigation')[0] : null;
      if (з && з.type) return з.type === 'reload';
      /* Старые браузеры: 1 — TYPE_RELOAD. */
      return !!(окно.performance && окно.performance.navigation
                && окно.performance.navigation.type === 1);
    } catch (е) { return false; }
  })();

  /* ── СТРАНИЦУ ПЕРЕЗАПУСТИЛ САМ АЙФОН. v=1343 ──
     Анна: «несколько раз захожу в раздел лента - голосовой ломается», и
     раньше: «как сервер перезапускался». Лента тяжёлая, и айфону после
     нескольких заходов не хватает памяти: он молча открывает страницу
     заново. Для нас это выглядело как «обновил человек», и микрофон гас.
     Отличаем так: когда уходит или обновляет человек, страница успевает
     попрощаться (pagehide), а при таком перезапуске - нет. */
  var ОТКРЫТА = 'cw_голос-страница';
  (function () {
    try {
      if (ПЕРЕЗАГРУЗКА && окно.sessionStorage.getItem(ОТКРЫТА) === '1') ПЕРЕЗАГРУЗКА = false;
      окно.sessionStorage.setItem(ОТКРЫТА, '1');
    } catch (е) {}
    окно.addEventListener('pagehide', function () {
      try { окно.sessionStorage.removeItem(ОТКРЫТА); } catch (е) {}
    });
    окно.addEventListener('pageshow', function () {
      try { окно.sessionStorage.setItem(ОТКРЫТА, '1'); } catch (е) {}
    });
  })();

  CW.голос.слушалРаньше = function () {
    if (ПЕРЕЗАГРУЗКА) { пометить(false); return false; }
    try { return окно.sessionStorage.getItem(СЛУШАЛ) === '1'; } catch (е) { return false; }
  };

  /* ── КАКОЙ ЯЗЫК СЛУШАТЬ, ПОКА ЧЕЛОВЕК НЕ ВЫБРАЛ ──
     Раньше здесь всегда стоял русский. С тридцатью тремя языками это
     неверно: немец открывает окно команд и видит русские слова, которые
     надо произнести, — список для него бесполезен.

     Поэтому пока выбора нет, язык речи берётся от языка программы:
     en-US → en-US, de → de-DE, zh-Hans → zh-CN. Выбрал человек сам —
     его выбор сильнее, он лежит в своём ключе и ничем не перетирается.

     v=964: слова основных команд есть у всех тридцати трёх языков
     (у двенадцати последних — в таблице ЕЩЁ ниже), а у каждого языка
     программы есть своя строка речи. Поэтому язык речи равен языку
     программы строка в строку, без подмены английским. */
  function отЯзыкаПрограммы() {
    var я = (CW.язык && CW.язык()) || 'en-US';
    var i;
    for (i = 0; i < ЯЗЫКИ.length; i++) if (ЯЗЫКИ[i][4] === я) return ЯЗЫКИ[i][0];
    var корень = String(я).split('-')[0];
    for (i = 0; i < ЯЗЫКИ.length; i++) if (ЯЗЫКИ[i][2] === корень) return ЯЗЫКИ[i][0];
    return 'en-US';
  }

  CW.голос.язык = function (код) {
    if (код === undefined) {
      var свой = null;
      try { свой = CW.взять(ПАМЯТЬ); } catch (е) {}
      if (свой && СТАРЫЕ_РЕЧИ[свой]) свой = СТАРЫЕ_РЕЧИ[свой];
      return (свой && известен(свой)) ? свой : отЯзыкаПрограммы();
    }
    if (!известен(код)) return;
    try { CW.положить(ПАМЯТЬ, код); } catch (е) {}
    /* У запущенного распознавания язык не поменять — поднимаем заново. */
    if (хотим) { CW.голос.выключить(true); setTimeout(CW.голос.включить, 250); }
    сказатьВсем();
  };

  /* По умолчанию помощник ОТВЕЧАЕТ МОЛЧА. Голос в наушниках, когда его
     не просили, пугает сильнее, чем радует: у человека может играть
     музыка, рядом могут спать. Включается он одной кнопкой в окне
     голосовых команд и запоминается. */
  /* v=931 · Анни: на айфоне ответ вслух на новой странице молчит до
     касания (правило Apple), поэтому озвучку там пока убираем целиком:
     кнопки звука на айфоне нет, и ответы идут только строкой. Вернуть
     в будущем: CW.голос.озвучкаМожно = function () { return true; }. */
  CW.голос.озвучкаМожно = function () {
    try {
      var н = окно.navigator, уа = н.userAgent || '';
      var айфон = /iPhone|iPad|iPod/.test(уа)
               || (н.platform === 'MacIntel' && н.maxTouchPoints > 1);
      return !айфон;
    } catch (е) { return true; }
  };
  CW.голос.вслух = function (да) {
    if (!CW.голос.озвучкаМожно()) return false;
    if (да === undefined) {
      try { return CW.взять(ВСЛУХ) === '1'; } catch (е) { return false; }
    }
    try { CW.положить(ВСЛУХ, да ? '1' : ''); } catch (е) {}
    сказатьВсем();
    return !!да;
  };

  /* ═════════════════════════════════════════════════════════════════════
     ЕСТЬ ЛИ ЧЕМ СЛУШАТЬ
     ═════════════════════════════════════════════════════════════════════ */
  function Распознавание() {
    return окно.SpeechRecognition || окно.webkitSpeechRecognition || null;
  }
  CW.голос.есть = function () { return !!Распознавание(); };

  /* Микрофон требует защищённого соединения. По http его не будет —
     и лучше сказать это сразу, чем показывать молчащую кнопку. */
  CW.голос.защищено = function () {
    try {
      return окно.isSecureContext === true
          || location.protocol === 'https:'
          || location.hostname === 'localhost'
          || location.hostname === '127.0.0.1';
    } catch (е) { return false; }
  };

  CW.голос.беда = function () {
    /* Серверный слух умеет всё то же и работает там, где браузерного
       нет. Поэтому «не умеет распознавать» говорим только когда нет
       ни того, ни другого. v=760. */
    if (!CW.голос.есть() && СЕРВЕРМОЖЕТ === false
        && !(окно.MediaRecorder && окно.navigator && окно.navigator.mediaDevices)) {
      return Т('Этот браузер не умеет распознавать речь. '
      + 'Команды из списка всё равно делаются руками.');
    }
    if (!CW.голос.защищено()) return Т('Микрофон работает только по защищённому '
      + 'адресу (https). По обычному http браузер к нему не пускает.');
    return '';
  };

  /* ═════════════════════════════════════════════════════════════════════
     КОМАНДЫ
     ═════════════════════════════════════════════════════════════════════ */
  function идти(имя) {
    CW.уйти(CW.раздел(имя, CW.какойКуб ? CW.какойКуб() : null));
  }
  function вОкно(имя) {
    try { окно.sessionStorage.setItem('cw_откуда', ''); } catch (е) {}
    CW.уйти(CW.окно(имя));
  }
  function тема(какая) {
    if (CW.оформление) CW.оформление.поставить({ тема: какая });
  }
  function наверх() {
    try { окно.scrollTo({ top: 0, behavior: 'smooth' }); } catch (е) { окно.scrollTo(0, 0); }
    var т = документ.querySelector('.ок-подложка.видно .ок-тело');
    if (т) т.scrollTop = 0;
  }
  function закрытьВерхнее() {
    var п = документ.querySelectorAll('.ок-подложка.видно');
    var в = п[п.length - 1];
    if (!в) return;
    var х = в.querySelector('.ок-кн.выход');
    if (х) х.click();
  }
  /* Лента отдаёт наружу семь действий. Нет её на странице — значит
     человек не в ленте: уводим туда, а не молчим. */
  function вЛенте(что, довод, ответ) {
    if (!CW.лента) {
      if (что === 'вкладка' && довод) {
        try { CW.положить('cw_feed_tab', довод); } catch (е) {}
      }
      идти('feed');
      return 'Это в ленте: открываю ленту';
    }
    CW.лента[что](довод);
    return ответ;
  }

  /* Раздел рынка запоминаем и уходим на витрину: страница поднимет его
     из памяти сама. */
  function вРынок(режим) {
    try { CW.положить('cw_рынок', режим); } catch (е) {}
    идти('market');
  }

  function сказатьСчёт() {
    CW.спросить('/me', { тихо: true }).then(function (я) {
      if (!я) { говорить('Счёт не ответил'); return; }
      говорить(Т.с('На счету {н} CUBE', { н: Math.round(я.cube_balance || 0) }));
    });
  }

  var КОМАНДЫ = [
    { к: 'feed', раздел: 'Разделы', имя: 'Открыть ленту',
      слова: { ru:['лент','новости','видео лент'], en:['feed','shorts feed','news'], uk:['стрічк','новин'], de:['feed','neuigkeiten','startseite'], fr:['fil','actualité','accueil'], es:['feed','noticias','inicio'], it:['feed','notizie','home'], pt:['feed','notícias','início'], pl:['aktualnoś','kanał','strona główna'], tr:['akış','haberler','ana sayfa'], ar:['التغذية','الأخبار','الرئيسية'], vi:['bảng tin','tin tức','trang chủ'], zh:['动态','信息流','首页'], ja:['フィード','ニュース','ホーム'], ko:['피드','뉴스','홈'], hi:['फ़ीड','खबर','होम'] },
      делать: function () { идти('feed'); return 'Открываю ленту'; } },
    { к: 'chat', раздел: 'Разделы', имя: 'Открыть чаты',
      слова: { ru:['чат','сообщен','переписк','личк'], en:['chat','message','dm'], uk:['чат','повідомлен','листуван'], de:['chat','nachricht'], fr:['discussion','message','chat'], es:['chat','mensaje'], it:['chat','messaggio'], pt:['conversa','mensagem','chat'], pl:['czat','wiadomoś'], tr:['sohbet','mesaj'], ar:['محادثة','رسائل','دردشة'], vi:['trò chuyện','tin nhắn','chat'], zh:['聊天','消息'], ja:['チャット','メッセージ'], ko:['채팅','메시지'], hi:['चैट','संदेश'] },
      делать: function () { идти('chats'); return 'Открываю чаты'; } },
    { к: 'groups', раздел: 'Разделы', имя: 'Открыть группы',
      слова: { ru:['групп','сообществ'], en:['group','communit'], uk:['груп','спільнот'], de:['gruppe','community'], fr:['groupe','communauté'], es:['grupo','comunidad'], it:['gruppo','comunità'], pt:['grupo','comunidade'], pl:['grup','społeczno'], tr:['grup','topluluk'], ar:['مجموعة','مجموعات','مجتمع'], vi:['nhóm','cộng đồng'], zh:['群组','社区'], ja:['グループ','コミュニティ'], ko:['그룹','커뮤니티'], hi:['समूह','ग्रुप'] },
      делать: function () { идти('groups'); return 'Открываю группы'; } },
    { к: 'signals', раздел: 'Разделы', имя: 'Открыть сигналы',
      слова: { ru:['сигнал'], en:['signal'], uk:['сигнал'], de:['signal'], fr:['signal','signaux'], es:['señal','señales'], it:['segnale','segnali'], pt:['sinal','sinais'], pl:['sygnał'], tr:['sinyal'], ar:['إشارة','إشارات'], vi:['tín hiệu'], zh:['信号'], ja:['シグナル'], ko:['시그널','신호'], hi:['सिग्नल','संकेत'] },
      делать: function () { идти('signals'); return 'Открываю сигналы'; } },
    { к: 'market', раздел: 'Разделы', имя: 'Открыть маркетплейс',
      слова: { ru:['маркет','витрин','товар'], en:['market','storefront','goods'], uk:['маркет','товар'], de:['markt','marktplatz','ware'], fr:['marché','boutique','article'], es:['mercado','tienda','producto'], it:['mercato','negozio','prodotto'], pt:['mercado','loja','produto'], pl:['rynek','sklep','towar'], tr:['pazar','mağaza','ürün'], ar:['سوق','متجر','منتج'], vi:['chợ','cửa hàng','sản phẩm'], zh:['市场','商店','商品'], ja:['マーケット','ショップ','商品'], ko:['마켓','상점','상품'], hi:['बाज़ार','दुकान','सामान'] },
      делать: function () { идти('market'); return 'Открываю маркетплейс'; } },
    { к: 'earn', раздел: 'Разделы', имя: 'Открыть «Заработать»',
      слова: { ru:['заработ','награ','доход','монетизац'], en:['earn','reward','income'], uk:['заробіт','заробл','дохід','нагород'], de:['verdien','belohnung','einnahmen'], fr:['gagner','récompense','revenu'], es:['ganar','recompensa','ingreso'], it:['guadagn','ricompensa','entrate'], pt:['ganhar','recompensa','renda'], pl:['zarob','nagrod','dochód'], tr:['kazan','ödül','gelir'], ar:['اربح','ربح','مكافأة','دخل'], vi:['kiếm tiền','phần thưởng','thu nhập'], zh:['赚钱','奖励','收入'], ja:['稼ぐ','報酬','収入'], ko:['수익','보상','벌기'], hi:['कमाई','इनाम','कमाओ'] },
      делать: function () { идти('earn'); return 'Открываю «Заработать»'; } },
    { к: 'wallet', раздел: 'Разделы', имя: 'Открыть кошелёк',
      слова: { ru:['кошел','счёт','счет'], en:['wallet','account'], uk:['гаманц','гаманец','рахунок'], de:['brieftasche','geldbörse','konto'], fr:['portefeuille','compte'], es:['cartera','billetera','cuenta'], it:['portafoglio','conto'], pt:['carteira','conta'], pl:['portfel','konto'], tr:['cüzdan','hesap'], ar:['محفظة','حساب'], vi:['ví','tài khoản'], zh:['钱包','账户'], ja:['ウォレット','財布','口座'], ko:['지갑','계정'], hi:['वॉलेट','बटुआ','खाता'] },
      делать: function () { идти('wallet'); return 'Открываю кошелёк'; } },
    { к: 'analytics', раздел: 'Разделы', имя: 'Открыть аналитику',
      слова: { ru:['аналитик','статистик'], en:['analytic','statistic'], uk:['аналітик','статистик'], de:['analyse','statistik'], fr:['analyse','statistique'], es:['analítica','estadística'], it:['analisi','statistic'], pt:['análise','estatística'], pl:['analityk','statystyk'], tr:['analiz','istatistik'], ar:['تحليلات','إحصائيات'], vi:['phân tích','thống kê'], zh:['分析','统计'], ja:['分析','統計'], ko:['분석','통계'], hi:['विश्लेषण','आँकड़े'] },
      делать: function () { идти('stats'); return 'Открываю аналитику'; } },
    { к: 'refs', раздел: 'Разделы', имя: 'Рефералы',
      слова: { ru:['реферал','приглас','приглаш','пригласи'], en:['referral','invite'], uk:['запрош','реферал'], de:['einladung','empfehlung'], fr:['invitation','parrainage'], es:['invitación','referido'], it:['invito','referral'], pt:['convite','indicação'], pl:['zaproszen','polecen'], tr:['davet','referans'], ar:['دعوة','إحالة'], vi:['lời mời','giới thiệu'], zh:['邀请','推荐'], ja:['招待','紹介'], ko:['초대','추천인'], hi:['निमंत्रण','रेफरल'] },
      делать: function () { идти('refs'); return 'Открываю приглашения'; } },
    { к: 'exit', раздел: 'Разделы', имя: 'В мир',
      слова: { ru:['в мир','выйти из куба','наружу','на карту'], en:['world','exit cube','go out'], uk:['у світ','вийти з куба','на карту'], de:['zur welt','würfel verlassen'], fr:['au monde','quitter le cube'], es:['al mundo','salir del cubo'], it:['al mondo','esci dal cubo'], pt:['para o mundo','sair do cubo'], pl:['do świata','wyjdź z kostki'], tr:['dünyaya','küpten çık'], ar:['إلى العالم','اخرج من المكعب'], vi:['ra thế giới','thoát khối'], zh:['回到世界','离开方块'], ja:['ワールドへ','キューブを出る'], ko:['월드로','큐브 나가기'], hi:['दुनिया में','क्यूब से बाहर'] },
      делать: function () { CW.уйти(CW.раздел('world')); return 'Возвращаю в мир'; } },
    { к: 'profile', раздел: 'Окна', имя: 'Мой профиль',
      слова: { ru:['мой профиль','профиль','моя страница','портфолио'], en:['my profile','profile'], uk:['мій профіль','профіл','портфоліо'], de:['mein profil','profil'], fr:['mon profil','profil'], es:['mi perfil','perfil'], it:['il mio profilo','profilo'], pt:['meu perfil','perfil'], pl:['mój profil','profil'], tr:['profilim','profil'], ar:['ملفي','الملف الشخصي'], vi:['hồ sơ của tôi','hồ sơ'], zh:['我的资料','个人资料'], ja:['プロフィール','マイページ'], ko:['내 프로필','프로필'], hi:['मेरी प्रोफ़ाइल','प्रोफ़ाइल'] },
      делать: function () { вОкно('profile'); return 'Открываю профиль'; } },
    { к: 'favorites', раздел: 'Окна', имя: 'Избранное',
      слова: { ru:['избранн','заметки'], cs:['oblíben','uložen'], hu:['kedvenc','mentett'], ro:['favorite','salvate'], bg:['любими','запазени'], el:['αγαπημένα','αποθηκευμένα'], sv:['favoriter','sparat'], nb:['favoritter','lagrede'], da:['favoritter','gemte'], fi:['suosik','tallennet'], nl:['favorieten','bewaard'], id:['favorit','tersimpan'], zht:['收藏','已儲存'], en:['saved messages','favourites','favorites'], uk:['обран','збережен'], de:['favoriten','gespeichert'], fr:['favoris','enregistré'], es:['favoritos','guardado'], it:['preferiti','salvati'], pt:['favoritos','salvos'], pl:['ulubion','zapisan'], tr:['favoriler','kaydedilen'], ar:['المفضلة','المحفوظات'], vi:['yêu thích','đã lưu'], zh:['收藏','已保存'], ja:['お気に入り','保存済み'], ko:['즐겨찾기','저장됨'], hi:['पसंदीदा','सहेजे'] },
      делать: function () { вОкно('favorites'); return 'Открываю избранное'; } },
    { к: 'notifs', раздел: 'Окна', имя: 'Уведомления',
      слова: { ru:['уведомлен','оповещен','колокольчик'], en:['notification','bell'], uk:['сповіщен','дзвіночок'], de:['benachrichtigung','glocke'], fr:['notification','cloche'], es:['notificación','campana'], it:['notifica','campanella'], pt:['notificação','sino'], pl:['powiadomien','dzwonek'], tr:['bildirim','zil'], ar:['إشعارات','الجرس'], vi:['thông báo','chuông'], zh:['通知','铃铛'], ja:['通知','ベル'], ko:['알림','종'], hi:['सूचना','घंटी'] },
      делать: function () { вОкно('notifications'); return 'Открываю уведомления'; } },
    { к: 'search', раздел: 'Окна', имя: 'Поиск',
      слова: { ru:['поиск','найди','искать'], en:['search','find'], uk:['пошук','знайди','шукат'], de:['suche','finde','suchen'], fr:['recherche','cherche','trouve'], es:['buscar','búsqueda','encuentra'], it:['cerca','ricerca','trova'], pt:['buscar','pesquisa','encontre'], pl:['szukaj','wyszukiwan','znajdź'], tr:['ara','arama','bul'], ar:['بحث','ابحث'], vi:['tìm kiếm','tìm'], zh:['搜索','查找'], ja:['検索','探して'], ko:['검색','찾아'], hi:['खोज','ढूंढो'] },
      делать: function () { вОкно('search'); return 'Открываю поиск'; } },
    { к: 'look', раздел: 'Окна', имя: 'Оформление',
      слова: { ru:['оформлен','внешний вид','вид приложен'], en:['appearance','look'], uk:['оформлен','зовнішній вигляд'], de:['aussehen','darstellung','design'], fr:['apparence','affichage'], es:['apariencia','aspecto'], it:['aspetto','tema'], pt:['aparência','tema'], pl:['wygląd','motyw'], tr:['görünüm','tema'], ar:['المظهر','السمة'], vi:['giao diện','chủ đề'], zh:['外观','主题'], ja:['外観','テーマ'], ko:['모양','테마'], hi:['रूप','थीम'] },
      делать: function () { вОкно('theme'); return 'Открываю оформление'; } },
    { к: 'universe', раздел: 'Окна', имя: 'Мой Юниверс',
      слова: { ru:['вселенн','мои кубы','все кубы','карта кубов'], en:['universe','my cubes','all cubes'], uk:['всесвіт','мої куби','карта куб'], de:['universum','meine würfel','alle würfel'], fr:['univers','mes cubes','tous les cubes'], es:['universo','mis cubos','todos los cubos'], it:['universo','i miei cubi','tutti i cubi'], pt:['universo','meus cubos','todos os cubos'], pl:['wszechświat','moje kostki','wszystkie kostki'], tr:['evren','küplerim','tüm küpler'], ar:['الكون','مكعباتي','كل المكعبات'], vi:['vũ trụ','khối của tôi','tất cả khối'], zh:['宇宙','我的方块','所有方块'], ja:['ユニバース','私のキューブ','すべてのキューブ'], ko:['유니버스','내 큐브','모든 큐브'], hi:['ब्रह्मांड','मेरे क्यूब','सभी क्यूब'] },
      делать: function () { CW.открыть('universe'); return 'Открываю Юниверс'; } },
    { к: 'missions', раздел: 'Окна', имя: 'Карта миссий',
      слова: { ru:['миссии','миссий','карта миссий','уровни карты'], en:['missions','mission map','quests'], uk:['місії','карта місій'], de:['missionen','missionskarte'], fr:['missions','carte des missions'], es:['misiones','mapa de misiones'], it:['missioni','mappa missioni'], pt:['missões','mapa de missões'], pl:['misje','mapa misji'], tr:['görevler','görev haritası'], ar:['المهام','خريطة المهام'], vi:['nhiệm vụ','bản đồ nhiệm vụ'], zh:['任务','任务地图'], ja:['ミッション','ミッションマップ'], ko:['미션','미션 지도'], hi:['मिशन','मिशन मैप'] },
      делать: function () { CW.открыть('missions'); return 'Открываю карту миссий'; } },
    { к: 'games', раздел: 'Окна', имя: 'Игры',
      слова: { ru:['игр'], en:['game'], uk:['гра','ігр'], de:['spiel'], fr:['jeu','jeux'], es:['juego'], it:['gioco','giochi'], pt:['jogo','jogos'], pl:['gra','gry'], tr:['oyun'], ar:['لعبة','ألعاب'], vi:['trò chơi','game'], zh:['游戏'], ja:['ゲーム'], ko:['게임'], hi:['खेल','गेम'] },
      делать: function () { CW.открыть('games'); return 'Открываю игры'; } },
    { к: 'keyshop', раздел: 'Окна', имя: 'Ключи',
      слова: { ru:['магазин ключ','апгрейд ключ','купить ключ','улучшить ключ','ключи'], en:['key shop','upgrade key','buy key','keys'], uk:['магазин ключ','купити ключ','ключі'], de:['schlüssel kaufen','schlüsselshop','schlüssel'], fr:['acheter une clé','boutique de clés','clés'], es:['comprar llave','tienda de llaves','llaves'], it:['comprare chiave','negozio chiavi','chiavi'], pt:['comprar chave','loja de chaves','chaves'], pl:['kup klucz','sklep z kluczami','klucze'], tr:['anahtar al','anahtar mağaza','anahtarlar'], ar:['شراء مفتاح','متجر المفاتيح','مفاتيح'], vi:['mua chìa khóa','cửa hàng chìa khóa','chìa khóa'], zh:['买钥匙','钥匙商店','钥匙'], ja:['キーを買う','キーショップ','キー'], ko:['키 구매','키 상점','키'], hi:['चाबी खरीदो','चाबी की दुकान','चाबियाँ'] },
      делать: function () { CW.открыть('keys'); return 'Открываю ключи'; } },
    { к: 'premium', раздел: 'Окна', имя: 'Премиум',
      слова: { ru:['премиум'], en:['premium'], uk:['преміум'], de:['premium'], fr:['premium'], es:['premium'], it:['premium'], pt:['premium'], pl:['premium'], tr:['premium'], ar:['بريميوم','المميز'], vi:['premium'], zh:['高级会员'], ja:['プレミアム'], ko:['프리미엄'], hi:['प्रीमियम'] },
      делать: function () { CW.открыть('premium'); return 'Открываю премиум'; } },
    { к: 'help', раздел: 'Окна', имя: 'Список голосовых команд',
      слова: { ru:['что ты умеешь','список команд','помощь','команды','помоги'], en:['what can you do','commands','help'], uk:['що ти вмієш','команди','допомог'], de:['was kannst du','befehle','hilfe'], fr:['que sais-tu faire','commandes','aide'], es:['qué sabes hacer','comandos','ayuda'], it:['cosa sai fare','comandi','aiuto'], pt:['o que você sabe','comandos','ajuda'], pl:['co potrafisz','komendy','pomoc'], tr:['neler yapabilirsin','komutlar','yardım'], ar:['ماذا تستطيع','الأوامر','مساعدة'], vi:['bạn làm được gì','lệnh','trợ giúp'], zh:['你会什么','命令','帮助'], ja:['何ができる','コマンド','ヘルプ'], ko:['뭘 할 수 있어','명령어','도움말'], hi:['तुम क्या कर सकते हो','कमांड','मदद'] },
      делать: function () { вОкно('voice'); return 'Вот что я понимаю'; } },
    { к: 'createCube', раздел: 'Создать', имя: 'Создать куб',
      слова: { ru:['создать куб','новый куб','сделать куб'], en:['create cube','new cube'], uk:['створити куб','новий куб'], de:['würfel erstellen','neuer würfel'], fr:['créer un cube','nouveau cube'], es:['crear cubo','nuevo cubo'], it:['crea cubo','nuovo cubo'], pt:['criar cubo','novo cubo'], pl:['stwórz kostk','nowa kostk'], tr:['küp oluştur','yeni küp'], ar:['أنشئ مكعب','مكعب جديد'], vi:['tạo khối','khối mới'], zh:['创建方块','新方块'], ja:['キューブを作成','新しいキューブ'], ko:['큐브 만들기','새 큐브'], hi:['क्यूब बनाओ','नया क्यूब'] },
      делать: function () { CW.открыть('create-cube'); return 'Создаём куб'; } },
    { к: 'createGroup', раздел: 'Создать', имя: 'Создать группу',
      слова: { ru:['создать групп','новая групп','сделать групп'], en:['create group','new group'], uk:['створити груп','нова груп'], de:['gruppe erstellen','neue gruppe'], fr:['créer un groupe','nouveau groupe'], es:['crear grupo','nuevo grupo'], it:['crea gruppo','nuovo gruppo'], pt:['criar grupo','novo grupo'], pl:['stwórz grup','nowa grup'], tr:['grup oluştur','yeni grup'], ar:['أنشئ مجموعة','مجموعة جديدة'], vi:['tạo nhóm','nhóm mới'], zh:['创建群组','新群组'], ja:['グループを作成','新しいグループ'], ko:['그룹 만들기','새 그룹'], hi:['समूह बनाओ','नया समूह'] },
      делать: function () { CW.открыть('create-group'); return 'Создаём группу'; } },
    { к: 'createPost', раздел: 'Создать', имя: 'Создать пост',
      слова: { ru:['создать пост','новый пост','добавить контент','опубликовать'], en:['create post','new post','add content','publish'], uk:['створити пост','новий пост','опублікувати'], de:['beitrag erstellen','neuer beitrag','veröffentlichen'], fr:['créer un post','nouvelle publication','publier'], es:['crear publicación','nueva publicación','publicar'], it:['crea post','nuovo post','pubblica'], pt:['criar post','nova publicação','publicar'], pl:['nowy post','opublikuj'], tr:['gönderi oluştur','yeni gönderi','yayınla'], ar:['منشور جديد','انشر'], vi:['tạo bài','bài mới','đăng bài'], zh:['发帖','新帖子','发布'], ja:['投稿を作成','新しい投稿','公開'], ko:['게시물 작성','새 게시물','게시'], hi:['पोस्ट बनाओ','नई पोस्ट','प्रकाशित'] },
      делать: function () { CW.открыть('create-post'); return 'Создаём пост'; } },
    { к: 'newChat', раздел: 'Создать', имя: 'Новый чат',
      слова: { ru:['новый чат','новая переписка','написать кому'], en:['new chat'], uk:['новий чат'], de:['neuer chat'], fr:['nouvelle discussion'], es:['nuevo chat'], it:['nuova chat'], pt:['nova conversa'], pl:['nowy czat'], tr:['yeni sohbet'], ar:['محادثة جديدة'], vi:['trò chuyện mới'], zh:['新聊天'], ja:['新しいチャット'], ko:['새 채팅'], hi:['नई चैट'] },
      делать: function () { идти('chats'); return 'Открываю чаты'; } },
    { к: 'newSignal', раздел: 'Создать', имя: 'Новый сигнал',
      слова: { ru:['новый сигнал','создать сигнал','выставить сигнал'], en:['new signal','create signal'], uk:['новий сигнал'], de:['neues signal'], fr:['nouveau signal'], es:['nueva señal'], it:['nuovo segnale'], pt:['novo sinal'], pl:['nowy sygnał'], tr:['yeni sinyal'], ar:['إشارة جديدة'], vi:['tín hiệu mới'], zh:['新信号'], ja:['新しいシグナル'], ko:['새 시그널'], hi:['नया सिग्नल'] },
      делать: function () { CW.открыть('create-signal', {куб: CW.какойКуб && CW.какойКуб()}); return 'Создаём сигнал'; } },
    { к: 'sell', раздел: 'Создать', имя: 'Выставить товар',
      слова: { ru:['продать','выставить товар','разместить товар'], en:['sell','list item'], uk:['продат','виставити товар'], de:['verkaufen','anbieten'], fr:['vendre'], es:['vender'], it:['vendere','vendi'], pt:['vender'], pl:['sprzedaj'], tr:['satışa koy','sat'], ar:['بيع','للبيع'], vi:['bán'], zh:['出售'], ja:['出品','売る'], ko:['판매','팔기'], hi:['बेचो','बिक्री'] },
      делать: function () { CW.открыть('create-product'); return 'Выставляем товар'; } },
    { к: 'stream', раздел: 'Создать', имя: 'Начать эфир',
      слова: { ru:['стрим','эфир','трансляц'], en:['stream','go live','broadcast'], uk:['стрім','ефір','трансляц'], de:['stream','live gehen','übertragung'], fr:['direct','stream','diffusion'], es:['directo','transmisión','stream'], it:['diretta','streaming','trasmissione'], pt:['ao vivo','transmissão','stream'], pl:['transmisj','na żywo','stream'], tr:['yayın','canlı'], ar:['بث','مباشر'], vi:['phát trực tiếp','livestream','stream'], zh:['直播','开播'], ja:['配信','ライブ'], ko:['방송','라이브','스트림'], hi:['लाइव','प्रसारण','स्ट्रीम'] },
      делать: function () { CW.открыть('create-live'); return 'Начинаем эфир'; } },
    { к: 'balance', раздел: 'Управление', имя: 'Сколько на счету',
      слова: { ru:['мой баланс','сколько у меня','сколько куб','баланс'], en:['my balance','how much do i have','balance'], uk:['баланс','скільки в мене'], de:['guthaben','kontostand'], fr:['solde','mon solde'], es:['saldo','mi saldo'], it:['saldo','il mio saldo'], pt:['saldo','meu saldo'], pl:['saldo','mój stan'], tr:['bakiye','bakiyem'], ar:['الرصيد','رصيدي'], vi:['số dư'], zh:['余额'], ja:['残高'], ko:['잔액'], hi:['बैलेंस'] },
      делать: function () { сказатьСчёт(); return ''; } },
    { к: 'themeDark', раздел: 'Управление', имя: 'Тёмная тема',
      слова: { ru:['тёмн','темн','чёрн','черн','ночн'], en:['dark'], uk:['темн','чорн','нічн'], de:['dunkel','dunkl','schwarz','nacht','dunkles design'], fr:['sombre','noir','nuit'], es:['oscuro','negro','noche'], it:['scuro','nero','notte'], pt:['escuro','preto','noite'], pl:['ciemn','czarn','noc'], tr:['koyu','siyah','gece'], ar:['داكن','أسود','ليلي'], vi:['tối','đen','ban đêm'], zh:['深色','黑色','夜间'], ja:['ダーク','黒','夜'], ko:['다크','검정','야간'], hi:['डार्क','काला','रात'] },
      делать: function () { тема('тёмная'); return 'Тёмная тема'; } },
    { к: 'themeLight', раздел: 'Управление', имя: 'Светлая тема',
      слова: { ru:['светл','бел','дневн'], en:['light'], uk:['світл','біл','денн'], de:['hell','weiß','tag','helles design'], fr:['clair','blanc','jour'], es:['claro','blanco','día'], it:['chiaro','bianco','giorno'], pt:['claro','branco','dia'], pl:['jasn','biał','dzień'], tr:['açık','beyaz','gündüz'], ar:['فاتح','أبيض','نهاري'], vi:['sáng','trắng','ban ngày'], zh:['浅色','白色','日间'], ja:['ライト','白','昼'], ko:['라이트','흰색','주간'], hi:['लाइट','सफेद','दिन'] },
      делать: function () { тема('светлая'); return 'Светлая тема'; } },
    { к: 'close', раздел: 'Управление', имя: 'Закрыть окно',
      слова: { ru:['закрой','закрыть','отмена'], en:['close','dismiss'], uk:['закрий','закрит','скасуват'], de:['schließen','abbrechen'], fr:['fermer','annuler'], es:['cerrar','cancelar'], it:['chiudi','annulla'], pt:['fechar','cancelar'], pl:['zamknij','anuluj'], tr:['kapat','iptal'], ar:['إغلاق','أغلق','إلغاء'], vi:['đóng','hủy'], zh:['关闭','取消'], ja:['閉じる','キャンセル'], ko:['닫기','취소'], hi:['बंद','रद्द'] },
      делать: function () { закрытьВерхнее(); return 'Закрыла'; } },
    { к: 'back', раздел: 'Управление', имя: 'Назад',
      слова: { ru:['назад'], en:['back'], uk:['назад'], de:['zurück'], fr:['retour'], es:['atrás'], it:['indietro'], pt:['voltar'], pl:['wstecz','cofnij'], tr:['geri'], ar:['رجوع'], vi:['quay lại'], zh:['返回'], ja:['戻る'], ko:['뒤로'], hi:['वापस'] },
      делать: function () {
        /* v=921 · истории у программы больше нет (переходы заменяют
           страницу), поэтому «назад» — туда, откуда пришли. */
        var было = '';
        try { было = документ.referrer || ''; } catch (е) {}
        if (было && было.indexOf(окно.location.origin + '/') === 0 && было !== окно.location.href) CW.уйти(было);
        else окно.history.back();
        return 'Иду назад'; } },
    { к: 'top', раздел: 'Управление', имя: 'Наверх',
      слова: { ru:['наверх','в начало','к началу'], en:['scroll to top','to the top'], uk:['вгору','на початок'], de:['nach oben','zum anfang'], fr:['en haut','au début'], es:['arriba','al principio'], it:['in alto','inizio'], pt:['para cima','ao início'], pl:['do góry','na początek'], tr:['yukarı','başa'], ar:['إلى الأعلى','للبداية'], vi:['lên đầu','về đầu'], zh:['回到顶部'], ja:['一番上','先頭へ'], ko:['맨 위로','처음으로'], hi:['ऊपर','शुरू में'] },
      делать: function () { наверх(); return 'Наверх'; } },
    { к: 'logout', раздел: 'Управление', имя: 'Выйти из аккаунта',
      слова: { ru:['выйти из аккаунта','сменить ключ','выйти совсем'], en:['log out','sign out','change key'], uk:['вийти з акаунт','змінити ключ'], de:['abmelden','ausloggen','schlüssel wechseln'], fr:['déconnexion','se déconnecter','changer de clé'], es:['cerrar sesión','cambiar llave'], it:['disconnetti','cambia chiave'], pt:['sair da conta','trocar chave'], pl:['wyloguj','zmień klucz'], tr:['çıkış yap','anahtarı değiştir'], ar:['تسجيل الخروج','تغيير المفتاح'], vi:['đăng xuất','đổi khóa'], zh:['退出登录','更换钥匙'], ja:['ログアウト','キーを変更'], ko:['로그아웃','키 변경'], hi:['लॉग आउट','चाबी बदलो'] },
      делать: function () { return 'Выход: только руками: я не стану выходить за тебя'; } },
    { к: 'stop', раздел: 'Управление', имя: 'Хватит слушать',
      слова: { ru:['стоп','хватит','выключись','замолчи','спасибо'], en:['stop','enough','turn off'], uk:['стоп','досить','замовкни'], de:['stopp','genug','sei still'], fr:['stop','arrête','tais-toi'], es:['para','basta','cállate'], it:['stop','basta','zitto'], pt:['pare','chega','cala'], pl:['stop','wystarczy','cisza'], tr:['dur','yeter','sus'], ar:['توقف','كفى','اصمت'], vi:['dừng','đủ rồi','im lặng'], zh:['停','够了','安静'], ja:['ストップ','やめて','静かに'], ko:['정지','그만','조용히'], hi:['रुको','बस','चुप'] },
      делать: function () { CW.голос.выключить(); return 'Выключаю микрофон'; } },

    /* ── ДОБАВЛЕНО СВЕРХ БОЕВОЙ ТАБЛИЦЫ ──
       Окна, которых в той таблице не было, а в программе они есть.
       Слова здесь русские и английские: переводить «подарить ключ» на
       шестнадцать языков, не зная их, нечестно — а оставить команду без
       слов значит оставить её без голоса. */
    { к: 'docs', раздел: 'Окна', имя: 'Документы площадки',
      слова: { ru: ['документ', 'правила', 'соглашение', 'политика конфиденциальн', 'оферт'],
               en: ['documents', 'terms', 'privacy'] },
      делать: function () { вОкно('docs'); return 'Открываю документы'; } },

    { к: 'map', раздел: 'Окна', имя: 'Карта',
      слова: { ru: ['живая карта', 'карта площадки', 'кто сейчас'],
               en: ['live map'] },
      делать: function () { вОкно('map'); return 'Открываю живую карту'; } },

    { к: 'tariff', раздел: 'Окна', имя: 'Тарифы',
      слова: { ru: ['тариф', 'планы', 'сколько стоит'], en: ['plans', 'pricing'] },
      делать: function () { CW.уйти(CW.корень + 'tariff.html'); return 'Открываю тарифы'; } },

    { к: 'invites', раздел: 'Окна', имя: 'Мои приглашения',
      слова: { ru: ['мои приглашения', 'мой код', 'пригласительн'],
               en: ['my invites', 'invite code'] },
      делать: function () { CW.открыть('invites'); return 'Открываю приглашения'; } },

    { к: 'addAccount', раздел: 'Окна', имя: 'Добавить аккаунт',
      слова: { ru: ['добавить аккаунт', 'другой аккаунт', 'сменить аккаунт'],
               en: ['add account', 'switch account'] },
      делать: function () { CW.открыть('add-account'); return 'Открываю'; } },

    { к: 'download', раздел: 'Окна', имя: 'Скачать Cube',
      слова: { ru: ['скачать', 'установить приложение', 'на телефон'],
               en: ['download app', 'install'] },
      делать: function () { CW.открыть('download'); return 'Открываю'; } },

    { к: 'story', раздел: 'Создать', имя: 'Добавить историю',
      слова: { ru:['истори','сторис'], en:['story','stories'], uk:['історі','сторіс'], de:['story','storys'], fr:['story','stories'], es:['historia','historias'], it:['storia','storie'], pt:['story','stories','história'], pl:['relacj','story'], tr:['hikaye','hikâye'], ar:['قصة','القصص'], vi:['story','đăng tin'], zh:['快拍','故事'], ja:['ストーリー'], ko:['스토리'], hi:['स्टोरी','कहानी'] },
      делать: function () { CW.открыть('create-story'); return 'Добавляем историю'; } },

    { к: 'sellItem', раздел: 'Создать', имя: 'Выставить вещь',
      слова: { ru: ['выставить вещь', 'продать вещь', 'новая вещь'],
               en: ['sell item', 'new item'] },
      делать: function () { CW.открыть('create-item'); return 'Выставляем вещь'; } },

    { к: 'sellService', раздел: 'Создать', имя: 'Выставить услугу',
      слова: { ru: ['выставить услуг', 'предложить услуг', 'новая услуг'],
               en: ['new service', 'offer service'] },
      делать: function () { CW.открыть('create-service'); return 'Выставляем услугу'; } },

    { к: 'joinKey', раздел: 'Ключи и деньги', имя: 'Войти по ключу',
      слова: { ru: ['войти по ключ', 'ввести ключ', 'у меня ключ'],
               en: ['enter key', 'join by key'] },
      делать: function () { CW.открыть('join-by-key'); return 'Открываю вход по ключу'; } },

    { к: 'giftKey', раздел: 'Ключи и деньги', имя: 'Подарить ключ',
      слова: { ru: ['подарить ключ', 'дать ключ'], en: ['gift key'] },
      делать: function () { CW.открыть('gift-key'); return 'Открываю'; } },

    { к: 'transfer', раздел: 'Ключи и деньги', имя: 'Перевести CUBE',
      слова: { ru: ['перевест', 'отправить куб', 'перевод'],
               en: ['transfer', 'send cube'] },
      делать: function () { CW.открыть('transfer'); return 'Открываю перевод'; } },

    { к: 'withdraw', раздел: 'Ключи и деньги', имя: 'Вывести',
      слова: { ru: ['вывест', 'вывод денег', 'на кошелёк'],
               en: ['withdraw', 'cash out'] },
      делать: function () { CW.открыть('withdraw'); return 'Открываю вывод'; } },

    { к: 'swap', раздел: 'Ключи и деньги', имя: 'Свайп: обмен',
      слова: { ru: ['свайп', 'обмен', 'поменять монет'],
               en: ['swap', 'exchange'] },
      делать: function () { CW.открыть('swap'); return 'Открываю обмен'; } },

    /* ── ЛЕНТА ──
       Эти команды делают то же, что палец на самой ленте. Лента отдаёт
       наружу ровно семь действий (CW.лента); на других страницах её
       нет, и команда честно говорит, что она для ленты. */
    { к: 'tabShorts', раздел: 'Лента', имя: 'Вкладка «Шортс»',
      слова: { ru: ['шортс', 'коротк', 'ролики'], en: ['shorts'] },
      делать: function () { return вЛенте('вкладка', 'shorts', 'Шортс'); } },

    { к: 'tabPosts', раздел: 'Лента', имя: 'Вкладка «Посты»',
      слова: { ru: ['посты', 'публикац'], en: ['posts'] },
      делать: function () { return вЛенте('вкладка', 'post', 'Посты'); } },

    /* v=1330 · Анна: «шортс, постс, стрим, топ на этой странице». В ленте
       «стрим» открывает вкладку, в других местах, как и было, начинает
       эфир (см. ВЛЕНТЕ ниже). */
    { к: 'tabLive', раздел: 'Лента', имя: 'Вкладка «Стримы»',
      слова: { ru: ['стримы', 'вкладка стрим', 'кто в эфире'], en: ['streams', 'live streams', 'who is live'] },
      делать: function () { return вЛенте('вкладка', 'live', 'Стримы'); } },

    /* Вкладку переименовали в «Рек», но прежние слова оставлены: человек,
       который привык говорить «для тебя», должен попадать туда же. */
    { к: 'tabRec', раздел: 'Лента', имя: 'Вкладка «Рек»',
      слова: { ru: ['рек', 'для тебя', 'рекомендац'], en: ['rec', 'for you'] },
      делать: function () { return вЛенте('вкладка', 'rec', 'Рек'); } },

    { к: 'tabTop', раздел: 'Лента', имя: 'Вкладка «Топ»',
      слова: { ru: ['топ', 'лучшее'], en: ['top', 'best'] },
      делать: function () { return вЛенте('вкладка', 'top', 'Топ'); } },

    { к: 'next', раздел: 'Лента', имя: 'Следующая запись',
      слова: { ru: ['дальше', 'следующ', 'листай'], en: ['next'] },
      делать: function () { return вЛенте('дальше', null, 'Листаю'); } },

    { к: 'prev', раздел: 'Лента', имя: 'Предыдущая запись',
      слова: { ru: ['предыдущ', 'верни запись', 'назад запись'], en: ['previous'] },
      делать: function () { return вЛенте('назад', null, 'Назад'); } },

    { к: 'like', раздел: 'Лента', имя: 'Лайк',
      слова: { ru: ['лайк', 'нравится', 'сердечк'], en: ['like'] },
      делать: function () { return вЛенте('лайк', null, Т('Поставила лайк')); } },

    { к: 'comments', раздел: 'Лента', имя: 'Комментарии',
      слова: { ru: ['комментар', 'обсужден'], en: ['comments'] },
      делать: function () { return вЛенте('коммент', null, Т('Открываю комментарии')); } },

    { к: 'share', раздел: 'Лента', имя: 'Поделиться записью',
      слова: { ru: ['поделит', 'отправить запись'], en: ['share'] },
      делать: function () { return вЛенте('делись', null, Т('Открываю «Поделиться»')); } },

    { к: 'sound', раздел: 'Лента', имя: 'Звук в ленте',
      слова: { ru: ['звук', 'громкост', 'включи звук', 'выключи звук'],
               en: ['sound', 'mute', 'unmute'] },
      делать: function () {
        if (!CW.лента) return 'Звук переключается в ленте: открываю её';
        CW.лента.звук();
        return CW.лента.тихоЛи() ? Т('Звук выключен') : Т('Звук включён');
      } },

    /* ── МАРКЕТПЛЕЙС: два раздела ── */
    { к: 'shopOpen', раздел: 'Разделы', имя: 'Шопинг: вещи',
      слова: { ru: ['шопинг', 'магазин вещей', 'купить вещь'], en: ['shopping'] },
      делать: function () { вРынок('shop'); return 'Открываю шопинг'; } },

    { к: 'shopDigi', раздел: 'Разделы', имя: 'Цифровой маркетплейс',
      слова: { ru: ['цифровой маркет', 'цифровые товар'], en: ['digital market'] },
      делать: function () { вРынок('digital'); return 'Открываю цифровой раздел'; } },

    { к: 'themeAuto', раздел: 'Управление', имя: 'Тема как в системе',
      слова: { ru: ['как в системе', 'системная тема', 'авто тема'],
               en: ['system theme'] },
      делать: function () { тема('система'); return 'Тема как в системе'; } },

    { к: 'walletLink', раздел: 'Ключи и деньги', имя: 'Кошельки для выплат',
      слова: { ru: ['привязать кошел', 'адрес кошельк', 'мои кошельки'],
               en: ['link wallet'] },
      делать: function () { CW.открыть('wallet-link'); return 'Открываю кошельки'; } },

    /* ── ИГРЫ, АРТ, МУЗЫКА, СОЦСЕТИ (v=1184) ──
       Анна: «вспомнил, где мы не обновили: всё новое — для обоих меню».
       Вкладки окна «Игры», холст, студия и соцсети в кубе. Слова на всех
       шестнадцати языках здесь, остальные двенадцать — в ЕЩЁ ниже. */
    { к: 'art', раздел: 'Окна', имя: 'Открыть «Арт»',
      слова: { ru:['арт','художник','рисунки','картины'], en:['art','artwork','drawings'], uk:['арт','художник','малюнки'], de:['kunst','art','zeichnungen'], fr:['art','dessins','artistes'], es:['arte','dibujos','artistas'], it:['arte','disegni','artisti'], pt:['arte','desenhos','artistas'], pl:['sztuka','rysunki','artyści'], tr:['sanat','çizimler','sanatçı'], ar:['الفن','رسومات','فنانين'], vi:['nghệ thuật','tranh vẽ','họa sĩ'], zh:['艺术','画作','画廊'], ja:['アート','イラスト','絵'], ko:['아트','그림','미술'], hi:['कला','आर्ट','चित्र'] },
      делать: function () { CW.открыть('games', { вкладка: 'art' }); return 'Открываю «Арт»'; } },
    { к: 'music', раздел: 'Окна', имя: 'Открыть «Музыку»',
      слова: { ru:['музык','треки','песни','минусы'], en:['music','tracks','songs','beats'], uk:['музик','треки','пісні'], de:['musik','tracks','songs'], fr:['musique','morceaux','chansons'], es:['música','canciones','pistas'], it:['musica','canzoni','brani'], pt:['música','faixas','canções'], pl:['muzyk','utwory','piosenki'], tr:['müzik','parçalar','şarkılar'], ar:['موسيقى','أغاني','مقطوعات'], vi:['âm nhạc','bài hát','nhạc'], zh:['音乐','歌曲','曲目'], ja:['音楽','曲','ミュージック'], ko:['음악','노래','트랙'], hi:['संगीत','गाने','म्यूज़िक'] },
      делать: function () { CW.открыть('games', { вкладка: 'music' }); return 'Открываю «Музыку»'; } },
    { к: 'apps', раздел: 'Окна', имя: 'Приложения авторов',
      слова: { ru:['приложени'], en:['apps','applications'], uk:['застосунк','додатк'], de:['apps','anwendungen'], fr:['applications','applis'], es:['aplicaciones','apps'], it:['applicazioni','app'], pt:['aplicativos','apps'], pl:['aplikacje'], tr:['uygulamalar'], ar:['تطبيقات'], vi:['ứng dụng'], zh:['应用'], ja:['アプリ'], ko:['앱','애플리케이션'], hi:['ऐप्स','एप्लिकेशन'] },
      делать: function () { CW.открыть('games', { вкладка: 'apps' }); return 'Открываю приложения'; } },
    { к: 'social', раздел: 'Окна', имя: 'Соцсети в кубе',
      слова: { ru:['соцсет','телеграм','ютуб','каналы'], en:['social','socials','social media','channels'], uk:['соцмереж','канали'], de:['soziale netzwerke','social media','kanäle'], fr:['réseaux sociaux','chaînes'], es:['redes sociales','canales'], it:['social','canali'], pt:['redes sociais','canais'], pl:['media społecznościowe','kanały'], tr:['sosyal medya','kanallar'], ar:['وسائل التواصل','القنوات'], vi:['mạng xã hội','kênh'], zh:['社交网络','频道'], ja:['SNS','ソーシャル','チャンネル'], ko:['소셜','SNS','채널'], hi:['सोशल मीडिया','चैनल'] },
      делать: function () { CW.открыть('social'); return 'Открываю соцсети'; } },
    { к: 'createProject', раздел: 'Создать', имя: 'Создать игру или приложение',
      слова: { ru:['создать игру','создать приложени','новая игра','новый проект','создать проект'], en:['create game','create app','new game','new project'], uk:['створити гру','створити застосунок','новий проєкт'], de:['spiel erstellen','app erstellen','neues projekt'], fr:['créer un jeu','créer une appli','nouveau projet'], es:['crear juego','crear aplicación','nuevo proyecto'], it:['crea gioco','crea app','nuovo progetto'], pt:['criar jogo','criar aplicativo','novo projeto'], pl:['stwórz grę','stwórz aplikację','nowy projekt'], tr:['oyun oluştur','uygulama oluştur','yeni proje'], ar:['أنشئ لعبة','أنشئ تطبيق','مشروع جديد'], vi:['tạo trò chơi','tạo ứng dụng','dự án mới'], zh:['创建游戏','创建应用','新项目'], ja:['ゲームを作る','アプリを作る','新しいプロジェクト'], ko:['게임 만들기','앱 만들기','새 프로젝트'], hi:['गेम बनाओ','ऐप बनाओ','नया प्रोजेक्ट'] },
      делать: function () { CW.открыть('ugame-editor'); return 'Создаём проект'; } },
    { к: 'draw', раздел: 'Создать', имя: 'Нарисовать работу',
      слова: { ru:['нарисовать','рисовать','холст'], en:['draw','canvas','paint'], uk:['намалювати','малювати','полотно'], de:['zeichnen','malen','leinwand'], fr:['dessiner','peindre','toile'], es:['dibujar','pintar','lienzo'], it:['disegnare','dipingere','tela'], pt:['desenhar','pintar','tela'], pl:['narysuj','rysuj','płótno'], tr:['çiz','resim yap','tuval'], ar:['ارسم','الرسم','لوحة'], vi:['vẽ','bức vẽ','canvas'], zh:['画画','画布','绘画'], ja:['描く','キャンバス','お絵描き'], ko:['그리기','캔버스','그림 그리기'], hi:['चित्र बनाओ','ड्रॉ','कैनवास'] },
      делать: function () { CW.открыть('art-canvas'); return 'Открываю холст'; } },
    { к: 'studio', раздел: 'Создать', имя: 'Создать трек',
      слова: { ru:['создать трек','студия','сделать минус','записать песню','новый трек'], en:['create track','studio','make a beat','record a song','new track'], uk:['створити трек','студія','записати пісню'], de:['track erstellen','studio','beat machen','song aufnehmen'], fr:['créer un morceau','studio','faire un beat','enregistrer une chanson'], es:['crear pista','estudio','hacer un beat','grabar canción'], it:['crea brano','studio','fare un beat','registra canzone'], pt:['criar faixa','estúdio','fazer um beat','gravar música'], pl:['stwórz utwór','studio','nagraj piosenkę'], tr:['parça oluştur','stüdyo','beat yap','şarkı kaydet'], ar:['أنشئ مقطع','استوديو','سجل أغنية'], vi:['tạo bài nhạc','phòng thu','thu âm bài hát'], zh:['创建曲目','录音室','录歌','做伴奏'], ja:['曲を作る','スタジオ','ビートを作る','歌を録る'], ko:['트랙 만들기','스튜디오','비트 만들기','노래 녹음'], hi:['ट्रैक बनाओ','स्टूडियो','गाना रिकॉर्ड करो'] },
      делать: function () { CW.открыть('music-studio'); return 'Открываю студию'; } },

    /* ── АВАТАР, КОЛЛЕКЦИИ И ДУХ (v=1212) ──
       Анна: «голосовые команды все ли есть? на всех языках». Окно
       аватара, «Коллекции» в шкафу и выбор духа: слова сразу на всех
       двадцати восьми языках, ЕЩЁ для них не нужно. «Мой аватар»
       ведёт в шкаф; аватар-персонаж в «Танцах» зовётся словами
       длиннее (СЛОВА_ГЕРОЕВ ниже), поэтому они не спорят. */
    { к: 'avatar', раздел: 'Окна', имя: 'Одеть аватара',
      слова: { ru:['мой аватар','одеть аватар','аватар','гардероб','шкаф'], en:['my avatar','dress avatar','avatar','wardrobe'], uk:['мій аватар','одягнути аватар','аватар','гардероб'], de:['mein avatar','avatar anziehen','avatar','kleiderschrank'], fr:['mon avatar','habiller avatar','avatar','garde-robe'], es:['mi avatar','vestir avatar','avatar','armario'], it:['mio avatar','vesti avatar','avatar','guardaroba'], pt:['meu avatar','vestir avatar','avatar','guarda-roupa'], pl:['mój awatar','ubierz awatar','awatar','szafa'], tr:['avatarım','avatarı giydir','avatar','gardırop'], ar:['صورتي الرمزية','الصورة الرمزية','أفاتار','خزانة الملابس'], vi:['avatar của tôi','mặc đồ cho avatar','avatar','tủ đồ'], zh:['我的形象','装扮角色','虚拟形象','衣柜'], ja:['マイアバター','アバター','着せ替え','クローゼット'], ko:['내 아바타','아바타 꾸미기','아바타','옷장'], hi:['मेरा अवतार','अवतार','अलमारी'],
               nl:['mijn avatar','avatar aankleden','avatar','kledingkast'], cs:['můj avatar','obléct avatar','avatar','šatník'], hu:['avatarom','avatar öltöztetése','avatar','ruhatár'], ro:['avatarul meu','îmbracă avatarul','avatar','garderob'], bg:['моят аватар','облечи аватар','аватар','гардероб'], el:['το avatar μου','άβαταρ','avatar','ντουλάπα'], sv:['min avatar','klä avataren','avatar','garderob'], nb:['min avatar','kle avataren','avatar','garderobe'], da:['min avatar','klæd avataren','avatar','garderobe'], fi:['oma avatar','pue avatar','avatar','vaatekaappi'], id:['avatarku','dandani avatar','avatar','lemari'], zht:['我的形象','裝扮角色','虛擬形象','衣櫃'] },
      делать: function () { CW.открыть('avatar'); return 'Открываю аватара'; } },
    { к: 'collections', раздел: 'Окна', имя: 'Коллекции',
      слова: { ru:['коллекци','вещи для аватар'], en:['collectibles','collections'], uk:['колекці'], de:['sammlerstücke','kollektionen'], fr:['collections'], es:['colecciones'], it:['collezionismo','collezioni'], pt:['coleções'], pl:['kolekcje'], tr:['koleksiyon'], ar:['المقتنيات','مقتنيات','مجموعات الأزياء'], vi:['sưu tầm','bộ sưu tập'], zh:['收藏品','系列'], ja:['コレクション'], ko:['컬렉션'], hi:['संग्रह','कलेक्शन'],
               nl:['verzamelingen','collecties'], cs:['sbírky','kolekce'], hu:['gyűjtemények','kollekciók'], ro:['colecții','colectii'], bg:['колекции'], el:['συλλογές'], sv:['samlarobjekt','kollektioner'], nb:['samleobjekter','kolleksjoner'], da:['samleobjekter','kollektioner'], fi:['keräily','kokoelmat'], id:['koleksi'], zht:['收藏品','系列'] },
      делать: function () { CW.открыть('avatar', { раздел: 'коллекции' }); return 'Открываю коллекции'; } },
    { к: 'spirit', раздел: 'Окна', имя: 'Твой дух',
      слова: { ru:['мой дух','дух','форма духа','цвет духа','мой ангел','ангел-хранитель','ангел'], en:['my spirit','spirit','my angel','guardian angel','angel'], uk:['мій дух','дух','мій ангел','ангел'], de:['mein geist','geist','mein engel','schutzengel','engel'], fr:['mon esprit','esprit','mon ange','ange gardien'], es:['mi espíritu','espíritu','mi ángel','ángel'], it:['mio spirito','spirito','mio angelo','angelo'], pt:['meu espírito','espírito','meu anjo','anjo'], pl:['mój duch','duch','mój anioł','anioł'], tr:['ruhum','ruh','meleğim','melek'], ar:['روحي','الروح','روح','ملاكي','ملاك'], vi:['linh hồn','thiên thần'], zh:['我的灵魂','灵魂','我的天使','天使'], ja:['スピリット','天使'], ko:['영혼','스피릿','수호천사','천사'], hi:['आत्मा','स्पिरिट','देवदूत','फ़रिश्ता'],
               nl:['mijn geest','geest','mijn engel','engel'], cs:['můj duch','duch','můj anděl','anděl'], hu:['szellemem','szellem','angyalom','őrangyal','angyal'], ro:['spiritul meu','spirit','îngerul meu','înger'], bg:['моят дух','дух','моят ангел','ангел'], el:['πνεύμα','άγγελος','άγγελε'], sv:['min ande','ande','min ängel','ängel'], nb:['min ånd','ånd','min engel','engel'], da:['min ånd','ånd','min engel','engel'], fi:['oma henki','henki','suojelusenkeli','enkeli'], id:['roh saya','roh','malaikat'], zht:['我的靈魂','靈魂','我的天使','天使'] },
      делать: function () {
        CW.нужен('shared/миссии.js').then(function () { CW.миссии.выборДуха(); }).catch(function () {});
        return 'Открываю духа';
      } }
  ];

  /* ── СЛОВА ЕЩЁ ДВЕНАДЦАТИ ЯЗЫКОВ ── v=964 · Анни: «в голосовых
     командах везде ли по 33 языка». Было шестнадцать языков слов, и
     нидерландец, чех, венгр, румын, болгарин, грек, швед, норвежец,
     датчанин, финн, индонезиец и Тайвань слушались по-английски.
     Здесь их слова для основных команд — лежат отдельно, чтобы не
     растягивать строки таблицы выше ещё на треть. Ключ zht —
     традиционные иероглифы (Тайвань): там другие знаки, и упрощённые
     распознавание zh-TW не вернёт. */
  var ЕЩЁ = {
    /* v=1212 · карта миссий и истории — их слов у двенадцати языков не было. */
    missions:  { nl:['missies','missiekaart'], cs:['mise','mapa misí'], hu:['küldetések','küldetéstérkép'], ro:['misiuni','harta misiunilor'], bg:['мисии','карта на мисиите'], el:['αποστολές','χάρτης αποστολών'], sv:['uppdrag','uppdragskarta'], nb:['oppdrag','oppdragskart'], da:['missioner','missionskort'], fi:['tehtävät','tehtäväkartta'], id:['misi','peta misi'], zht:['任務','任務地圖'] },
    story:     { nl:['verhaal','verhalen','story'], cs:['příběh','story'], hu:['történet','story'], ro:['poveste','povești','story'], bg:['истори','стори'], el:['ιστορία','ιστορίες','story'], sv:['berättelse','story'], nb:['historie','story'], da:['historie','story'], fi:['tarina','story'], id:['cerita','story'], zht:['快拍','限時動態'] },
    feed:      { nl:['feed','nieuws','startpagina'], cs:['feed','novinky','zprávy'], hu:['hírfolyam','hírek','főoldal'], ro:['flux','noutăți','știri'], bg:['поток','новини','начало'], el:['ροή','ειδήσεις','αρχική'], sv:['flöde','nyheter','startsida'], nb:['feed','nyheter','forside'], da:['feed','nyheder','forside'], fi:['syöte','uutiset','etusivu'], id:['beranda','berita','feed'], zht:['動態','資訊','首頁'] },
    chat:      { nl:['chat','bericht'], cs:['chat','zpráv'], hu:['csevegés','üzenet','chat'], ro:['chat','mesaj','conversați'], bg:['чат','съобщени'], el:['συνομιλ','μηνύμα','chat'], sv:['chatt','meddelande'], nb:['chat','melding'], da:['chat','besked'], fi:['chat','viesti','keskustelu'], id:['obrolan','pesan','chat'], zht:['聊天','訊息'] },
    groups:    { nl:['groep','community'], cs:['skupin','komunit'], hu:['csoport','közösség'], ro:['grup','comunitat'], bg:['груп','общност'], el:['ομάδ','κοινότητ'], sv:['grupp','gemenskap'], nb:['grupp','fellesskap'], da:['grupp','fællesskab'], fi:['ryhm','yhteisö'], id:['grup','komunitas'], zht:['群組','社群'] },
    signals:   { nl:['signaal','signalen'], cs:['signál'], hu:['jelzés','szignál'], ro:['semnal'], bg:['сигнал'], el:['σήμα','σήματα'], sv:['signal'], nb:['signal'], da:['signal'], fi:['signaali'], id:['sinyal'], zht:['訊號','信號'] },
    market:    { nl:['markt','winkel','product'], cs:['trh','obchod','zboží'], hu:['piac','bolt','termék'], ro:['piață','magazin','produs'], bg:['пазар','магазин','стока'], el:['αγορά','κατάστημα','προϊόν'], sv:['marknad','butik','vara'], nb:['marked','butikk','vare'], da:['marked','butik','vare'], fi:['kauppa','markkina','tuote'], id:['pasar','toko','produk'], zht:['市場','商店','商品'] },
    earn:      { nl:['verdien','beloning','inkomen'], cs:['vydělat','odměn','příjem'], hu:['pénzkeres','kereset','jutalom','bevétel'], ro:['câștig','recompens','venit'], bg:['печел','награ','доход'], el:['κέρδ','ανταμοιβ','έσοδα'], sv:['tjäna','belöning','inkomst'], nb:['tjen','belønning','inntekt'], da:['tjen','belønning','indkomst'], fi:['ansaitse','palkkio','tulot'], id:['hasilkan','hadiah','pendapatan'], zht:['賺錢','獎勵','收入'] },
    wallet:    { nl:['portemonnee','wallet','rekening'], cs:['peněženk','účet'], hu:['pénztárca','tárca','számla'], ro:['portofel','cont'], bg:['портфейл','сметка'], el:['πορτοφόλι','λογαριασμ'], sv:['plånbok','konto'], nb:['lommebok','konto'], da:['tegnebog','pung','konto'], fi:['lompakko','tili'], id:['dompet','akun'], zht:['錢包','帳戶'] },
    analytics: { nl:['analyse','statistiek'], cs:['analytik','statistik'], hu:['analitika','statisztik'], ro:['analiz','statistic'], bg:['анализ','статистик'], el:['ανάλυσ','στατιστικ'], sv:['analys','statistik'], nb:['analyse','statistikk'], da:['analyse','statistik'], fi:['analytiikka','tilasto'], id:['analitik','statistik'], zht:['分析','統計'] },
    refs:      { nl:['uitnodig','doorverwijz'], cs:['pozvánk','doporučen'], hu:['meghívó','ajánl'], ro:['invitați','recomandăr'], bg:['покан','препоръ'], el:['πρόσκλησ','παραπομπ'], sv:['inbjudan','värvning'], nb:['invitasjon','verving'], da:['invitation','henvisning'], fi:['kutsu','suosittel'], id:['undangan','referal'], zht:['邀請','推薦'] },
    exit:      { nl:['naar de wereld','kubus verlaten'], cs:['do světa','opustit kostku'], hu:['a világba','kilépés a kockából'], ro:['în lume','ieși din cub'], bg:['към света','излез от куба'], el:['στον κόσμο','βγες από τον κύβο'], sv:['till världen','lämna kuben'], nb:['til verden','forlat kuben'], da:['til verden','forlad kuben'], fi:['maailmaan','poistu kuutiosta'], id:['ke dunia','keluar kubus'], zht:['回到世界','離開方塊'] },
    profile:   { nl:['mijn profiel','profiel'], cs:['můj profil','profil'], hu:['profilom','profil'], ro:['profilul meu','profil'], bg:['моят профил','профил'], el:['το προφίλ μου','προφίλ'], sv:['min profil','profil'], nb:['min profil','profil'], da:['min profil','profil'], fi:['oma profiili','profiili'], id:['profil saya','profil'], zht:['我的資料','個人資料'] },
    favorites: { nl:['favoriet','opgeslagen'], cs:['oblíben','uložen'], hu:['kedvenc','mentett'], ro:['favorit','salvat'], bg:['любим','запазен'], el:['αγαπημέν','αποθηκευμέν'], sv:['favorit','sparad'], nb:['favoritt','lagret'], da:['favorit','gemt'], fi:['suosik','tallenne'], id:['favorit','tersimpan'], zht:['收藏','已儲存'] },
    notifs:    { nl:['melding','notificatie','belletje'], cs:['oznámen','upozorněn','zvonek'], hu:['értesítés','csengő'], ro:['notificăr','clopoțel'], bg:['известия','звънче'], el:['ειδοποιήσ','καμπανάκι'], sv:['avisering','notis','klocka'], nb:['varsl','bjelle'], da:['notifikation','meddelelse','klokke'], fi:['ilmoitu','kello'], id:['notifikasi','lonceng'], zht:['通知','鈴鐺'] },
    search:    { nl:['zoek','vind'], cs:['hledat','hledej','najdi'], hu:['keres','találd'], ro:['caut','căutare','găsește'], bg:['търс','намери'], el:['αναζήτησ','βρες','ψάξε'], sv:['sök','hitta'], nb:['søk','finn'], da:['søg','find'], fi:['hae','haku','etsi'], id:['cari','pencarian','temukan'], zht:['搜尋','查找'] },
    look:      { nl:['uiterlijk','thema','weergave'], cs:['vzhled','motiv'], hu:['megjelenés','téma'], ro:['aspect','temă'], bg:['облик','тема','външен вид'], el:['εμφάνισ','θέμα'], sv:['utseende','tema'], nb:['utseende','tema'], da:['udseende','tema'], fi:['ulkoasu','teema'], id:['tampilan','tema'], zht:['外觀','主題'] },
    universe:  { nl:['universum','mijn kubussen'], cs:['vesmír','moje kostky'], hu:['univerzum','kockáim'], ro:['univers','cuburile mele'], bg:['вселена','моите кубове'], el:['σύμπαν','οι κύβοι μου'], sv:['universum','mina kuber'], nb:['univers','mine kuber'], da:['univers','mine kuber'], fi:['universumi','kuutioni'], id:['alam semesta','kubus saya'], zht:['宇宙','我的方塊'] },
    games:     { nl:['spel','game'], cs:['hra','hry'], hu:['játék'], ro:['joc','jocuri'], bg:['игр'], el:['παιχνίδ'], sv:['spel'], nb:['spill'], da:['spil'], fi:['peli','pelit'], id:['permainan','game'], zht:['遊戲'] },
    keyshop:   { nl:['sleutel kopen','sleutelwinkel','sleutels'], cs:['koupit klíč','obchod s klíči','klíče'], hu:['kulcs vásárlás','kulcsbolt','kulcsok'], ro:['cumpără cheie','magazin de chei','chei'], bg:['купи ключ','магазин за ключове','ключове'], el:['αγορά κλειδιού','κλειδιά'], sv:['köp nyckel','nyckelbutik','nycklar'], nb:['kjøp nøkkel','nøkkelbutikk','nøkler'], da:['køb nøgle','nøglebutik','nøgler'], fi:['osta avain','avainkauppa','avaimet'], id:['beli kunci','toko kunci','kunci'], zht:['買鑰匙','鑰匙商店','鑰匙'] },
    premium:   { nl:['premium'], cs:['premium'], hu:['prémium','premium'], ro:['premium'], bg:['премиум'], el:['premium','πρίμιουμ'], sv:['premium'], nb:['premium'], da:['premium'], fi:['premium'], id:['premium'], zht:['高級會員'] },
    help:      { nl:['wat kun je','commando','help'], cs:['co umíš','příkaz','pomoc'], hu:['mit tudsz','parancs','segítség'], ro:['ce știi','comenzi','ajutor'], bg:['какво можеш','команди','помощ'], el:['τι μπορείς','εντολές','βοήθεια'], sv:['vad kan du','kommando','hjälp'], nb:['hva kan du','kommando','hjelp'], da:['hvad kan du','kommando','hjælp'], fi:['mitä osaat','komennot','apua','ohje'], id:['apa yang bisa','perintah','bantuan'], zht:['你會什麼','命令','幫助'] },
    createCube:  { nl:['kubus maken','nieuwe kubus'], cs:['vytvořit kostk','nová kostk'], hu:['kocka létrehozása','új kocka'], ro:['creează cub','cub nou'], bg:['създай куб','нов куб'], el:['δημιούργησε κύβο','νέος κύβος'], sv:['skapa kub','ny kub'], nb:['lag kube','ny kube'], da:['opret kube','ny kube'], fi:['luo kuutio','uusi kuutio'], id:['buat kubus','kubus baru'], zht:['建立方塊','新方塊'] },
    createGroup: { nl:['groep maken','nieuwe groep'], cs:['vytvořit skupin','nová skupin'], hu:['csoport létrehozása','új csoport'], ro:['creează grup','grup nou'], bg:['създай група','нова група'], el:['δημιούργησε ομάδα','νέα ομάδα'], sv:['skapa grupp','ny grupp'], nb:['lag gruppe','ny gruppe'], da:['opret gruppe','ny gruppe'], fi:['luo ryhmä','uusi ryhmä'], id:['buat grup','grup baru'], zht:['建立群組','新群組'] },
    createPost:  { nl:['post maken','nieuw bericht','publiceren'], cs:['vytvořit příspěvek','nový příspěvek','publikovat'], hu:['bejegyzés létrehozása','új bejegyzés','közzététel'], ro:['creează postare','postare nouă','publică'], bg:['създай публикация','нова публикация','публикувай'], el:['νέα ανάρτηση','δημοσίευσ'], sv:['skapa inlägg','nytt inlägg','publicera'], nb:['nytt innlegg','lag innlegg','publiser'], da:['nyt opslag','opret opslag','udgiv'], fi:['uusi julkaisu','luo julkaisu','julkaise'], id:['buat postingan','postingan baru','terbitkan'], zht:['發文','新貼文','發佈'] },
    newChat:     { nl:['nieuwe chat'], cs:['nový chat'], hu:['új csevegés','új chat'], ro:['chat nou','conversație nouă'], bg:['нов чат'], el:['νέα συνομιλία'], sv:['ny chatt'], nb:['ny chat'], da:['ny chat'], fi:['uusi chat','uusi keskustelu'], id:['obrolan baru','chat baru'], zht:['新聊天'] },
    newSignal:   { nl:['nieuw signaal'], cs:['nový signál'], hu:['új jelzés'], ro:['semnal nou'], bg:['нов сигнал'], el:['νέο σήμα'], sv:['ny signal'], nb:['nytt signal'], da:['nyt signal'], fi:['uusi signaali'], id:['sinyal baru'], zht:['新訊號'] },
    sell:        { nl:['verkopen','verkoop'], cs:['prodat','prodej'], hu:['eladás','elad'], ro:['vinde','vânzare'], bg:['продай','продажба'], el:['πούλα','πώληση'], sv:['sälj'], nb:['selg'], da:['sælg'], fi:['myy','myynti'], id:['jual'], zht:['出售','賣'] },
    stream:      { nl:['live gaan','livestream','uitzend'], cs:['vysílání','živě','stream'], hu:['élő adás','közvetítés','stream'], ro:['live','transmisiun','stream'], bg:['излъчване','на живо','стрийм'], el:['ζωντανά','μετάδοσ','stream'], sv:['sänd','direkt','livestream'], nb:['direkte','sending','stream'], da:['live','udsendelse','stream'], fi:['lähetys','suora','striimi'], id:['siaran','langsung','live'], zht:['直播','開播'] },
    balance:     { nl:['saldo','mijn saldo'], cs:['zůstatek','kolik mám'], hu:['egyenleg'], ro:['sold','soldul meu'], bg:['баланс','колко имам'], el:['υπόλοιπο'], sv:['saldo'], nb:['saldo'], da:['saldo'], fi:['saldo'], id:['saldo'], zht:['餘額'] },
    themeDark:   { nl:['donker','zwart','nacht'], cs:['tmav','černý','noční','tmavý motiv'], hu:['sötét','fekete','éjszakai'], ro:['întunecat','negru','noapte','temă întunecată'], bg:['тъмн','тъмен','черн','нощ','тъмна тема'], el:['σκούρ','μαύρ','νυχτερ'], sv:['mörk','svart','natt','mörkt tema','mörk tema'], nb:['mørk','svart','natt','mørkt tema','mørk tema'], da:['mørk','sort','nat','mørkt tema','mørk tema'], fi:['tumma','musta','yö','tumma teema'], id:['gelap','hitam','malam'], zht:['深色','黑色','夜間'] },
    themeLight:  { nl:['licht','wit','dag'], cs:['světl','bíl','denní','světlý motiv'], hu:['világos','fehér','nappali'], ro:['lumin','deschis','alb','temă luminoasă'], bg:['светл','бял','дневн','светла тема'], el:['ανοιχτ','λευκ','ημέρ','ανοιχτό θέμα'], sv:['ljus','vit','dag','ljust tema','ljus tema'], nb:['lys','hvit','dag','lyst tema','lys tema'], da:['lys','hvid','dag','lyst tema','lys tema'], fi:['vaalea','valkoinen','päivä','vaalea teema'], id:['terang','putih','siang'], zht:['淺色','白色','日間'] },
    close:       { nl:['sluit','annuleer'], cs:['zavři','zavřít','zrušit'], hu:['bezár','mégse'], ro:['închide','anulează'], bg:['затвори','отказ'], el:['κλείσ','ακύρωσ'], sv:['stäng','avbryt'], nb:['lukk','avbryt'], da:['luk','annuller'], fi:['sulje','peruuta'], id:['tutup','batal'], zht:['關閉','取消'] },
    back:        { nl:['terug'], cs:['zpět'], hu:['vissza'], ro:['înapoi'], bg:['назад'], el:['πίσω'], sv:['tillbaka'], nb:['tilbake'], da:['tilbage'], fi:['takaisin'], id:['kembali'], zht:['返回'] },
    top:         { nl:['naar boven','naar het begin'], cs:['nahoru','na začátek'], hu:['felülre','az elejére','tetejére'], ro:['sus','la început'], bg:['нагоре','в началото'], el:['πάνω','στην αρχή'], sv:['till toppen','till början','högst upp'], nb:['til toppen','til starten'], da:['til toppen','til starten'], fi:['ylös','alkuun'], id:['ke atas','ke awal'], zht:['回到頂部'] },
    logout:      { nl:['uitloggen','afmelden','sleutel wisselen'], cs:['odhlásit','změnit klíč'], hu:['kijelentkezés','kulcscsere'], ro:['deconectare','schimbă cheia'], bg:['излез от профила','смени ключа'], el:['αποσύνδεσ','αλλαγή κλειδιού'], sv:['logga ut','byt nyckel'], nb:['logg ut','bytt nøkkel'], da:['log ud','skift nøgle'], fi:['kirjaudu ulos','vaihda avain'], id:['keluar akun','ganti kunci'], zht:['登出','更換鑰匙'] },
    stop:        { nl:['stop','genoeg','stil'], cs:['stop','dost','ticho'], hu:['állj','elég','csend'], ro:['stop','destul','taci'], bg:['стоп','стига','тихо'], el:['σταμάτα','αρκετά','σιωπή'], sv:['stopp','sluta','tyst'], nb:['stopp','nok','stille'], da:['stop','nok','stille'], fi:['seis','lopeta','hiljaa'], id:['berhenti','cukup','diam'], zht:['停','夠了','安靜'] },
    art:           { nl:['kunst','tekeningen'], cs:['umění','kresby'], hu:['művészet','rajzok'], ro:['artă','desene'], bg:['изкуство','рисунки'], el:['τέχνη','σχέδια'], sv:['konst','teckningar'], nb:['kunst','tegninger'], da:['kunst','tegninger'], fi:['taide','piirustukset'], id:['seni','gambar'], zht:['藝術','畫作','畫廊'] },
    music:         { nl:['muziek','nummers'], cs:['hudb','skladby','písně'], hu:['zene','dalok'], ro:['muzic','piese','cântece'], bg:['музик','песни'], el:['μουσικ','τραγούδια'], sv:['musik','låtar'], nb:['musikk','låter'], da:['musik','sange'], fi:['musiikki','kappaleet'], id:['musik','lagu'], zht:['音樂','歌曲'] },
    apps:          { nl:['apps','applicaties'], cs:['aplikace'], hu:['alkalmazások','appok'], ro:['aplicații'], bg:['приложения'], el:['εφαρμογές'], sv:['appar'], nb:['apper'], da:['apps'], fi:['sovellukset'], id:['aplikasi'], zht:['應用程式'] },
    social:        { nl:['sociale media','kanalen'], cs:['sociální sítě','kanály'], hu:['közösségi média','csatornák'], ro:['rețele sociale','canale'], bg:['социални мрежи','канали'], el:['κοινωνικά δίκτυα','κανάλια'], sv:['sociala medier','kanaler'], nb:['sosiale medier','kanaler'], da:['sociale medier','kanaler'], fi:['some','sosiaalinen media','kanavat'], id:['media sosial','kanal'], zht:['社群網路','頻道'] },
    createProject: { nl:['spel maken','app maken','nieuw project'], cs:['vytvořit hru','vytvořit aplikaci','nový projekt'], hu:['játék készítése','alkalmazás készítése','új projekt'], ro:['creează joc','creează aplicație','proiect nou'], bg:['създай игра','създай приложение','нов проект'], el:['φτιάξε παιχνίδι','φτιάξε εφαρμογή','νέο έργο'], sv:['skapa spel','skapa app','nytt projekt'], nb:['lag spill','lag app','nytt prosjekt'], da:['lav spil','lav app','nyt projekt'], fi:['luo peli','luo sovellus','uusi projekti'], id:['buat game','buat aplikasi','proyek baru'], zht:['建立遊戲','建立應用程式','新專案'] },
    draw:          { nl:['tekenen','schilderen','canvas'], cs:['nakreslit','kreslit','plátno'], hu:['rajzolj','festés','vászon'], ro:['desenează','pictează','pânză'], bg:['нарисувай','рисувай','платно'], el:['ζωγράφισε','σχεδίασε','καμβάς'], sv:['rita','måla','duk'], nb:['tegn','mal','lerret'], da:['tegn','mal','lærred'], fi:['piirrä','maalaa','kangas'], id:['menggambar','melukis','kanvas'], zht:['畫畫','畫布','繪畫'] },
    studio:        { nl:['track maken','studio','nummer opnemen'], cs:['vytvořit skladbu','studio','nahrát píseň'], hu:['szám készítése','stúdió','dal felvétele'], ro:['creează piesă','studio','înregistrează cântec'], bg:['създай трак','студио','запиши песен'], el:['φτιάξε κομμάτι','στούντιο','ηχογράφησε τραγούδι'], sv:['skapa låt','studio','spela in låt'], nb:['lag låt','studio','spill inn sang'], da:['lav nummer','studie','optag sang'], fi:['luo kappale','studio','äänitä laulu'], id:['buat lagu','studio','rekam lagu'], zht:['建立曲目','錄音室','錄歌'] }
  };
  КОМАНДЫ.forEach(function (к) {
    var д = ЕЩЁ[к.к];
    if (!д || !к.слова) return;
    for (var я in д) if (Object.prototype.hasOwnProperty.call(д, я)) к.слова[я] = д[я];
  });

  /* ── СЛОВА ВСЕХ ЯЗЫКОВ ДЛЯ ОСТАЛЬНЫХ КОМАНД ── v=1248 · Анни: «надо
     что бы все команды голосовой помощник понимал на всех языках и
     переключал страницу». У 27 команд (документы, карта, тарифы,
     кошелёк, вкладки ленты, шопинг…) и у всех команд карты, игры с
     кубами, форм и персонажей слова были только русские и английские.
     Немец мог сказать лишь переведённое название целиком: «Dokumente»
     не открывало ничего, нужно было «Plattformdokumente».

     Здесь их слова на остальных двадцати шести языках. Строка на
     команду, чтобы таблица не растянулась на тысячи строк:
         'uk:слово,слово|de:wort,wort|…'
     Своих слов команды они не перетирают, только дополняют. Команды,
     которые приходят позже через CW.голос.добавить() (карта, игра,
     формы, персонажи), дополняются там же, по ключу к. */
  var ВСЕМ = {
    docs: 'uk:документ,правила,угода,політика конфіденційн|de:dokumente,regeln,nutzungsbedingungen,datenschutz|fr:documents,règles,conditions,confidentialité|es:documentos,reglas,términos,privacidad|it:documenti,regole,termini,privacy|pt:documentos,regras,termos,privacidade|pl:dokument,zasady,regulamin,prywatnoś|tr:belgeler,kurallar,sözleşme,gizlilik|ar:مستندات,وثائق,قواعد,شروط,خصوصية|vi:tài liệu,quy tắc,điều khoản,quyền riêng tư|zh:文档,规则,条款,隐私|ja:ドキュメント,規約,ルール,プライバシー|ko:문서,규칙,약관,개인정보|hi:दस्तावेज़,नियम,शर्तें,गोपनीयता|nl:documenten,regels,voorwaarden,privacy|cs:dokument,pravidla,podmínky,soukromí|hu:dokumentum,szabályok,feltételek,adatvédelem|ro:documente,reguli,termeni,confidențialitate|bg:документ,правила,условия,поверителност|el:έγγραφα,κανόνες,όροι,απόρρητο|sv:dokument,regler,villkor,integritet|nb:dokumenter,regler,vilkår,personvern|da:dokumenter,regler,vilkår,privatliv|fi:asiakirjat,dokumentit,säännöt,ehdot,tietosuoja|id:dokumen,aturan,ketentuan,privasi|zht:文件,規則,條款,隱私',
    map: 'uk:жива карта,карта платформи,хто зараз|de:live-karte,live karte,karte|fr:carte en direct,carte|es:mapa en vivo,mapa|it:mappa dal vivo,mappa|pt:mapa ao vivo,mapa|pl:mapa na żywo,mapa|tr:canlı harita,harita|ar:الخريطة الحية,خريطة|vi:bản đồ trực tiếp,bản đồ|zh:实时地图,地图|ja:ライブマップ,地図,マップ|ko:라이브 지도,지도|hi:लाइव मैप,नक्शा,मैप|nl:live kaart,kaart|cs:živá mapa,mapa|hu:élő térkép,térkép|ro:hartă live,hartă,harta|bg:жива карта,карта|el:ζωντανός χάρτης,χάρτ|sv:livekarta,karta|nb:live-kart,kart|da:live-kort,kort|fi:live-kartta,kartta|id:peta langsung,peta|zht:即時地圖,地圖',
    tariff: 'uk:тариф,плани,скільки коштує|de:tarif,preise,pläne,was kostet|fr:tarifs,forfaits,prix,combien ça coûte|es:tarifas,planes,precios,cuánto cuesta|it:tariffe,piani,prezzi,quanto costa|pt:tarifas,planos,preços,quanto custa|pl:taryf,cennik,plany,ile kosztuje|tr:tarifeler,planlar,fiyatlar,ne kadar|ar:الأسعار,أسعار,الخطط,باقات,كم يكلف|vi:bảng giá,gói,giá cả|zh:资费,价格,套餐,多少钱|ja:料金,プラン,価格|ko:요금,요금제,가격|hi:टैरिफ,प्लान,कीमत,कितने का|nl:tarieven,abonnementen,prijzen,wat kost|cs:tarif,ceník,plány,kolik stojí|hu:díjcsomag,tarifa,árak,mennyibe kerül|ro:tarife,planuri,prețuri,cât costă|bg:тарифи,планове,цени,колко струва|el:τιμολόγ,πακέτα,τιμές,πόσο κοστίζει|sv:priser,abonnemang,planer,vad kostar|nb:priser,abonnement,planer,hva koster|da:priser,abonnement,planer,hvad koster|fi:hinnasto,hinnat,tilaukset,paljonko maksaa|id:tarif,paket,harga,berapa harga|zht:資費,價格,方案,多少錢',
    invites: 'uk:мої запрошення,мій код,код запрошення|de:meine einladungen,einladungscode,mein code|fr:mes invitations,code d\'invitation,mon code|es:mis invitaciones,código de invitación,mi código|it:i miei inviti,codice invito,mio codice|pt:meus convites,código de convite,meu código|pl:moje zaproszenia,kod zaproszenia,mój kod|tr:davetlerim,davet kodu,kodum|ar:دعواتي,رمز الدعوة,كودي|vi:lời mời của tôi,mã mời,mã của tôi|zh:我的邀请,邀请码,我的代码|ja:自分の招待,招待コード|ko:내 초대,초대 코드,내 코드|hi:मेरे निमंत्रण,इनवाइट कोड,मेरा कोड|nl:mijn uitnodigingen,uitnodigingscode,mijn code|cs:moje pozvánky,kód pozvánky,můj kód|hu:meghívóim,meghívókód,kódom|ro:invitațiile mele,cod de invitație,codul meu|bg:моите покани,код за покана,моят код|el:οι προσκλήσεις μου,κωδικός πρόσκλησης|sv:mina inbjudningar,inbjudningskod,min kod|nb:mine invitasjoner,invitasjonskode,min kode|da:mine invitationer,invitationskode,min kode|fi:omat kutsut,kutsukoodi,oma koodi|id:undangan saya,kode undangan,kode saya|zht:我的邀請,邀請碼,我的代碼',
    addAccount: 'uk:додати акаунт,інший акаунт,змінити акаунт|de:konto hinzufügen,anderes konto,konto wechseln|fr:ajouter un compte,autre compte,changer de compte|es:añadir cuenta,agregar cuenta,otra cuenta,cambiar de cuenta|it:aggiungi account,altro account,cambia account|pt:adicionar conta,outra conta,trocar de conta|pl:dodaj konto,inne konto,zmień konto|tr:hesap ekle,başka hesap,hesap değiştir|ar:أضف حساب,إضافة حساب,حساب آخر,تبديل الحساب|vi:thêm tài khoản,tài khoản khác,đổi tài khoản|zh:添加账户,另一个账户,切换账户|ja:アカウント追加,別のアカウント,アカウント切り替え|ko:계정 추가,다른 계정,계정 전환|hi:खाता जोड़ो,दूसरा खाता,खाता बदलो|nl:account toevoegen,ander account,account wisselen|cs:přidat účet,jiný účet,přepnout účet|hu:fiók hozzáadása,másik fiók,fiókváltás|ro:adaugă cont,alt cont,schimbă contul|bg:добави акаунт,друг акаунт,смени акаунт|el:προσθήκη λογαριασμού,άλλος λογαριασμός,αλλαγή λογαριασμού|sv:lägg till konto,annat konto,byt konto|nb:legg til konto,annen konto,bytt konto|da:tilføj konto,anden konto,skift konto|fi:lisää tili,toinen tili,vaihda tiliä|id:tambah akun,akun lain,ganti akun|zht:新增帳戶,另一個帳戶,切換帳戶',
    download: 'uk:завантажити,встановити застосунок,на телефон|de:herunterladen,app installieren,aufs handy|fr:télécharger,installer l\'application,sur le téléphone|es:descargar,instalar la app,al móvil|it:scaricare,scarica,installa l\'app,sul telefono|pt:baixar,instalar o app,descarregar,no celular|pl:pobierz,zainstaluj aplikację,na telefon|tr:indir,uygulamayı yükle,telefona|ar:تحميل,تنزيل,ثبت التطبيق,على الهاتف|vi:tải xuống,tải app,cài ứng dụng|zh:下载,安装应用,装到手机|ja:ダウンロード,アプリをインストール|ko:다운로드,앱 설치|hi:डाउनलोड,ऐप इंस्टॉल,फ़ोन पर|nl:downloaden,app installeren,op de telefoon|cs:stáhnout,nainstalovat aplikaci,do telefonu|hu:letöltés,alkalmazás telepítése,telefonra|ro:descarcă,instalează aplicația,pe telefon|bg:изтегли,инсталирай приложение,на телефона|el:λήψη,κατέβασε,εγκατάσταση εφαρμογής|sv:ladda ner,installera appen,till mobilen|nb:last ned,installer appen,på mobilen|da:download,hent appen,installer appen|fi:lataa,asenna sovellus,puhelimeen|id:unduh,pasang aplikasi,ke ponsel|zht:下載,安裝應用程式,裝到手機',
    sellItem: 'uk:виставити річ,продати річ,нова річ|de:artikel verkaufen,sache verkaufen,neuer artikel|fr:vendre un objet,mettre en vente,nouvel objet|es:vender un artículo,vender cosa,nuevo artículo|it:vendi oggetto,metti in vendita,nuovo oggetto|pt:vender item,vender objeto,novo item|pl:sprzedaj rzecz,wystaw rzecz,nowa rzecz|tr:eşya sat,ürün sat,yeni eşya|ar:بيع غرض,غرض جديد,اعرض للبيع|vi:bán đồ,đăng bán đồ,món mới|zh:卖东西,出售物品,新物品|ja:アイテムを売る,出品する,新しいアイテム|ko:물건 팔기,아이템 판매,새 아이템|hi:चीज़ बेचो,सामान बेचो,नई चीज़|nl:spullen verkopen,artikel verkopen,nieuw artikel|cs:prodat věc,nabídnout věc,nová věc|hu:tárgy eladása,eladni valamit,új tárgy|ro:vinde un obiect,pune la vânzare,obiect nou|bg:продай вещ,обяви вещ,нова вещ|el:πούλα αντικείμενο,νέο αντικείμενο|sv:sälj sak,sälj en grej,ny sak|nb:selg ting,legg ut ting,ny ting|da:sælg ting,sæt til salg,ny ting|fi:myy tavara,laita myyntiin,uusi tavara|id:jual barang,pasang barang,barang baru|zht:賣東西,出售物品,新物品',
    sellService: 'uk:виставити послуг,запропонувати послуг,нова послуг|de:dienstleistung anbieten,neue dienstleistung,service anbieten|fr:proposer un service,nouveau service,offrir un service|es:ofrecer servicio,nuevo servicio,publicar servicio|it:offri servizio,nuovo servizio|pt:oferecer serviço,novo serviço|pl:zaoferuj usług,nowa usług,wystaw usług|tr:hizmet sun,yeni hizmet|ar:اعرض خدمة,خدمة جديدة,قدم خدمة|vi:đăng dịch vụ,dịch vụ mới,cung cấp dịch vụ|zh:提供服务,新服务,发布服务|ja:サービスを出す,新しいサービス|ko:서비스 등록,새 서비스,서비스 제공|hi:सेवा दो,नई सेवा,सेवा पेश|nl:dienst aanbieden,nieuwe dienst|cs:nabídnout služb,nová služb|hu:szolgáltatás felajánlása,új szolgáltatás|ro:oferă serviciu,serviciu nou|bg:предложи услуга,нова услуга|el:προσφορά υπηρεσίας,νέα υπηρεσία|sv:erbjud tjänst,ny tjänst|nb:tilby tjeneste,ny tjeneste|da:tilbyd tjeneste,ny tjeneste,ny ydelse|fi:tarjoa palvelu,uusi palvelu|id:tawarkan jasa,jasa baru,layanan baru|zht:提供服務,新服務,發佈服務',
    joinKey: 'uk:увійти за ключ,ввести ключ,у мене ключ|de:mit schlüssel eintreten,schlüssel eingeben,ich habe einen schlüssel|fr:entrer avec une clé,saisir la clé,j\'ai une clé|es:entrar con llave,introducir llave,tengo una llave|it:entra con la chiave,inserisci chiave,ho una chiave|pt:entrar com chave,inserir chave,tenho uma chave|pl:wejdź kluczem,wpisz klucz,mam klucz|tr:anahtarla gir,anahtar gir,anahtarım var|ar:ادخل بالمفتاح,أدخل المفتاح,عندي مفتاح|vi:vào bằng chìa khóa,nhập chìa khóa,tôi có chìa khóa|zh:用钥匙进入,输入钥匙,我有钥匙|ja:キーで入る,キーを入力|ko:키로 입장,키 입력,키가 있어|hi:चाबी से अंदर,चाबी डालो,मेरे पास चाबी|nl:met sleutel binnen,sleutel invoeren,ik heb een sleutel|cs:vstoupit klíčem,zadat klíč,mám klíč|hu:belépés kulccsal,kulcs megadása,van kulcsom|ro:intră cu cheia,introdu cheia,am o cheie|bg:влез с ключ,въведи ключ,имам ключ|el:είσοδος με κλειδί,βάλε κλειδί,έχω κλειδί|sv:gå in med nyckel,ange nyckel,jag har en nyckel|nb:logg inn med nøkkel,skriv inn nøkkel,jeg har en nøkkel|da:log ind med nøgle,indtast nøgle,jeg har en nøgle|fi:kirjaudu avaimella,syötä avain,minulla on avain|id:masuk dengan kunci,masukkan kunci,saya punya kunci|zht:用鑰匙進入,輸入鑰匙,我有鑰匙',
    giftKey: 'uk:подарувати ключ,дати ключ|de:schlüssel verschenken,schlüssel schenken|fr:offrir une clé,donner une clé|es:regalar llave,dar una llave|it:regala chiave,dai una chiave|pt:presentear chave,dar uma chave|pl:podaruj klucz,daj klucz|tr:anahtar hediye et,anahtar ver|ar:أهدي مفتاح,إهداء مفتاح,أعط مفتاح|vi:tặng chìa khóa,cho chìa khóa|zh:赠送钥匙,送钥匙|ja:キーを贈る,キーをプレゼント|ko:키 선물,키 주기|hi:चाबी तोहफ़ा,चाबी दो|nl:sleutel cadeau geven,sleutel geven|cs:darovat klíč,dát klíč|hu:kulcs ajándékozása,kulcsot adni|ro:dăruiește cheie,dă o cheie|bg:подари ключ,дай ключ|el:δώρισε κλειδί,δώσε κλειδί|sv:ge bort nyckel,ge en nyckel|nb:gi bort nøkkel,gi en nøkkel|da:giv en nøgle,forær nøgle|fi:lahjoita avain,anna avain|id:hadiahkan kunci,beri kunci|zht:贈送鑰匙,送鑰匙',
    transfer: 'uk:переказ,переказати,надіслати куб|de:überweisen,überweisung,cube senden|fr:virement,transférer,envoyer des cube|es:transferir,transferencia,enviar cube|it:trasferire,trasferimento,invia cube|pt:transferir,transferência,enviar cube|pl:przelew,przelej,wyślij cube|tr:transfer,gönder cube,para gönder|ar:تحويل,حول,أرسل كيوب|vi:chuyển tiền,chuyển khoản,gửi cube|zh:转账,转给,发送cube|ja:送金,振替,キューブを送る|ko:송금,이체,큐브 보내기|hi:ट्रांसफ़र,पैसे भेजो,क्यूब भेजो|nl:overmaken,overboeking,cube sturen|cs:převod,převést,poslat cube|hu:utalás,átutal,cube küldése|ro:transfer,transferă,trimite cube|bg:превод,преведи,изпрати куб|el:μεταφορά,μετάφερε,στείλε cube|sv:överför,överföring,skicka cube|nb:overfør,overføring,send cube|da:overfør,overførsel,send cube|fi:siirto,siirrä,lähetä cube|id:transfer,kirim cube,kirim uang|zht:轉帳,轉給,發送cube',
    withdraw: 'uk:вивести,виведення,вивід коштів|de:auszahlen,auszahlung,abheben|fr:retirer,retrait,encaisser|es:retirar,retiro,cobrar|it:prelevare,prelievo,incassare|pt:sacar,levantar,saque,retirar|pl:wypłać,wypłata|tr:para çek,çekim,nakde çevir|ar:سحب,اسحب,صرف|vi:rút tiền,rút về|zh:提现,取款|ja:出金,引き出し|ko:출금,인출|hi:निकालो,पैसे निकालो,निकासी|nl:opnemen,uitbetalen,uitbetaling|cs:vybrat,výběr,vyplatit|hu:kifizetés,pénzfelvétel,kivét|ro:retrage,retragere,încasează|bg:изтегли пари,теглене,изплащане|el:ανάληψη,κάνε ανάληψη,εξαργύρωση|sv:ta ut,uttag,utbetalning|nb:ta ut,uttak,utbetaling|da:hæv,udbetaling,hævning|fi:nosta,nosto,kotiuta|id:tarik dana,penarikan,cairkan|zht:提現,取款',
    swap: 'uk:свайп,обмін,обміняти монет|de:tauschen,umtausch,swap|fr:échanger,échange,swap|es:intercambiar,cambio,swap|it:scambiare,scambio,swap|pt:trocar,troca,swap|pl:wymień,wymiana,swap|tr:takas,değiştir,swap|ar:تبديل,مبادلة,صرف العملة|vi:hoán đổi,đổi tiền,swap|zh:兑换,交换,换币|ja:スワップ,両替,交換|ko:스왑,환전,교환|hi:स्वैप,अदला बदली,सिक्के बदलो|nl:ruilen,omwisselen,swap|cs:směna,vyměnit,swap|hu:csere,váltás,swap|ro:schimb,schimbă monede,swap|bg:размяна,обмен,суап|el:ανταλλαγή,σουάπ,swap|sv:byt,växla,swap|nb:bytt,veksle,swap|da:byt,veksl,swap|fi:vaihda,vaihto,swap|id:tukar,penukaran,swap|zht:兌換,交換,換幣',
    tabShorts: 'uk:шортс,короткі,ролики|de:shorts,kurzvideos|fr:shorts,vidéos courtes|es:shorts,videos cortos|it:shorts,video brevi|pt:shorts,vídeos curtos|pl:shorts,krótkie filmy|tr:shorts,kısa videolar|ar:شورتس,فيديوهات قصيرة,مقاطع قصيرة|vi:shorts,video ngắn|zh:短视频,shorts|ja:ショート,ショート動画|ko:쇼츠,짧은 영상|hi:शॉर्ट्स,छोटे वीडियो|nl:shorts,korte video|cs:shorts,krátká videa|hu:shorts,rövid videók|ro:shorts,clipuri scurte|bg:шортс,кратки видеа|el:shorts,σύντομα βίντεο|sv:shorts,korta videor|nb:shorts,korte videoer|da:shorts,korte videoer|fi:shorts,lyhyet videot|id:shorts,video pendek|zht:短影片,shorts',
    tabPosts: 'uk:пости,публікац|de:beiträge,posts|fr:publications,posts|es:publicaciones,posts|it:post,pubblicazioni|pt:publicações,posts|pl:posty,publikacje|tr:gönderiler,paylaşımlar|ar:منشورات,المنشورات|vi:bài viết,bài đăng|zh:帖子,动态帖子|ja:投稿|ko:게시물,포스트|hi:पोस्ट्स,पोस्ट|nl:berichten,posts|cs:příspěvky|hu:bejegyzések,posztok|ro:postări|bg:публикации,постове|el:αναρτήσεις|sv:inlägg|nb:innlegg|da:opslag|fi:julkaisut,postaukset|id:postingan,kiriman|zht:貼文',
    tabLive: 'uk:стріми,хто в ефірі|de:streams,wer ist live|fr:directs,les directs,qui est en direct|es:directos,transmisiones,quién está en vivo|it:dirette,chi è in diretta|pt:diretos,transmissões,lives|pl:streamy,transmisje,kto na żywo|tr:yayınlar,canlı yayınlar|ar:البث,البثوث|vi:trực tiếp,ai đang phát|zh:直播列表,谁在直播|ja:ライブ一覧,配信一覧|ko:라이브 목록,방송 목록|hi:लाइव वीडियो,स्ट्रीम्स|nl:streams,wie is live|cs:streamy,kdo je živě|hu:adások,élő adások|ro:transmisiuni,cine e live|bg:стриймове,кой е на живо|el:μεταδόσεις|sv:sändningar,vem sänder|nb:sendinger,hvem er direkte|da:udsendelser,hvem er live|fi:lähetykset,striimit|id:siaran langsung,siapa yang live|zht:直播列表,誰在直播',
    tabRec: 'uk:рекомендац,для тебе|de:empfehlungen,für dich|fr:recommandations,pour toi|es:recomendaciones,para ti|it:consigliati,per te|pt:recomendações,para você,para ti|pl:polecane,dla ciebie|tr:öneriler,senin için|ar:مقترحات,توصيات,لك|vi:đề xuất,dành cho bạn|zh:为你推荐,推荐内容|ja:おすすめ|ko:추천,맞춤|hi:सुझाव,आपके लिए,तुम्हारे लिए|nl:aanbevolen,voor jou|cs:doporučené,pro tebe|hu:ajánlott,neked|ro:recomandări,pentru tine|bg:препоръки,за теб|el:προτάσεις,για σένα|sv:rekommenderat,för dig|nb:anbefalt,for deg|da:anbefalet,til dig|fi:suositellut,sinulle|id:rekomendasi,untukmu,untuk kamu|zht:為你推薦,推薦內容',
    tabTop: 'uk:топ,найкраще|de:top,das beste,beste|fr:top,meilleur|es:top,lo mejor|it:top,il meglio|pt:top,o melhor|pl:top,najlepsze|tr:en iyiler,popüler|ar:الأفضل,الأكثر شعبية,توب|vi:top,hay nhất|zh:热门,最佳|ja:トップ,人気|ko:탑,인기,베스트|hi:टॉप,सबसे अच्छा|nl:top,het beste|cs:top,nejlepší|hu:top,legjobb|ro:top,cele mai bune|bg:топ,най-добро|el:κορυφαία,τοπ|sv:topp,bästa|nb:topp,beste|da:top,bedste|fi:parhaat,top|id:teratas,terbaik|zht:熱門,最佳',
    next: 'uk:далі,наступн,гортай|de:weiter,nächste|fr:suivant,suivante|es:siguiente,próximo|it:successivo,prossimo,avanti|pt:próximo,seguinte|pl:dalej,następn|tr:sonraki,ileri|ar:التالي,بعده|vi:tiếp theo,kế tiếp|zh:下一个,下一条|ja:次,つぎ|ko:다음|hi:अगला,आगे|nl:volgende,verder|cs:další,dál|hu:következő,tovább|ro:următor,înainte|bg:следващ,напред|el:επόμεν|sv:nästa|nb:neste|da:næste|fi:seuraava|id:berikutnya,selanjutnya|zht:下一個,下一則',
    prev: 'uk:попередн,поверни запис|de:vorherige,zurück zum letzten|fr:précédent,précédente|es:anterior|it:precedente|pt:anterior|pl:poprzedni|tr:önceki|ar:السابق|vi:trước đó,bài trước|zh:上一个,上一条|ja:前の,ひとつ前|ko:이전|hi:पिछला|nl:vorige|cs:předchozí|hu:előző|ro:anterior|bg:предишн|el:προηγούμεν|sv:föregående|nb:forrige|da:forrige|fi:edellinen|id:sebelumnya|zht:上一個,上一則',
    like: 'uk:лайк,подобається|de:gefällt mir,like|fr:j\'aime,like|es:me gusta,like|it:mi piace,like|pt:curtir,gostei,like|pl:lubię to,polub|tr:beğen|ar:إعجاب,أعجبني,لايك|vi:thích|zh:点赞,喜欢|ja:いいね|ko:좋아요|hi:लाइक,पसंद|nl:vind ik leuk,like|cs:líbí se mi,lajk|hu:tetszik,lájk|ro:îmi place,like|bg:харесвам,лайк|el:μου αρέσει,like|sv:gilla|nb:lik,liker|da:synes godt om,like|fi:tykkää|id:suka,like|zht:按讚,喜歡',
    comments: 'uk:коментар,обговорен|de:kommentar|fr:commentaire|es:comentario|it:commenti,commento|pt:comentário|pl:komentarz|tr:yorum|ar:تعليقات,تعليق|vi:bình luận|zh:评论|ja:コメント|ko:댓글|hi:कमेंट,टिप्पणी|nl:reacties,commentaar|cs:komentář|hu:hozzászólás,komment|ro:comentari|bg:коментар|el:σχόλι|sv:kommentar|nb:kommentar|da:kommentar|fi:kommentit,kommentti|id:komentar|zht:留言,評論',
    share: 'uk:поділит,надіслати запис|de:teilen|fr:partager|es:compartir|it:condividi|pt:compartilhar,partilhar|pl:udostępnij|tr:paylaş|ar:مشاركة,شارك|vi:chia sẻ|zh:分享|ja:シェア,共有|ko:공유|hi:शेयर,साझा|nl:delen|cs:sdílet|hu:megosztás,oszd meg|ro:distribuie,partajează|bg:сподели|el:κοινοποίησ,μοιράσου|sv:dela|nb:del|da:del|fi:jaa|id:bagikan|zht:分享',
    sound: 'uk:звук,гучніст|de:ton,lautstärke,stumm|fr:son,volume,muet|es:sonido,volumen,silenciar|it:audio,volume,muto|pt:som,volume,mudo|pl:dźwięk,głośnoś,wycisz|tr:ses,sessiz|ar:الصوت,صوت,كتم|vi:âm thanh,tắt tiếng,bật tiếng|zh:声音,静音,音量|ja:音,ミュート,音量|ko:소리,음소거,볼륨|hi:आवाज़,म्यूट|nl:geluid,dempen|cs:zvuk,ztlumit,hlasitost|hu:hang,némít,hangerő|ro:sunet,volum,mut|bg:звук,заглуши|el:ήχος,σίγαση|sv:ljud,tysta|nb:lyd,demp|da:lyd,slå lyd|fi:ääni,mykistä|id:suara,bisukan|zht:聲音,靜音,音量',
    shopOpen: 'uk:шопінг,магазин речей,купити річ|de:shopping,einkaufen,sachen kaufen|fr:shopping,acheter des vêtements,boutique d\'objets|es:compras,ir de compras,comprar cosas|it:shopping,fare acquisti,comprare oggetti|pt:compras,fazer compras,comprar coisas|pl:zakupy,sklep z rzeczami|tr:alışveriş,eşya mağaza|ar:تسوق,التسوق|vi:mua sắm|zh:购物,买东西|ja:ショッピング,買い物|ko:쇼핑|hi:शॉपिंग,खरीदारी|nl:winkelen,shoppen|cs:nakupování,nákupy|hu:vásárlás,shopping|ro:cumpărături,shopping|bg:пазаруване,шопинг|el:ψώνια,αγορές|sv:shoppa,shopping|nb:shopping,handle|da:shopping,handle|fi:ostokset,shoppailu|id:belanja|zht:購物,買東西',
    shopDigi: 'uk:цифровий маркет,цифрові товар|de:digitaler markt,digitale produkte|fr:marché numérique,produits numériques|es:mercado digital,productos digitales|it:mercato digitale,prodotti digitali|pt:mercado digital,produtos digitais|pl:rynek cyfrowy,produkty cyfrowe|tr:dijital pazar,dijital ürünler|ar:السوق الرقمي,منتجات رقمية|vi:chợ số,sản phẩm số|zh:数字市场,数字商品|ja:デジタルマーケット,デジタル商品|ko:디지털 마켓,디지털 상품|hi:डिजिटल बाज़ार,डिजिटल सामान|nl:digitale markt,digitale producten|cs:digitální trh,digitální zboží|hu:digitális piac,digitális termékek|ro:piață digitală,produse digitale|bg:дигитален пазар,дигитални стоки|el:ψηφιακή αγορά,ψηφιακά προϊόντα|sv:digital marknad,digitala varor|nb:digitalt marked,digitale varer|da:digitalt marked,digitale varer|fi:digitaalinen kauppa,digituotteet|id:pasar digital,produk digital|zht:數位市場,數位商品',
    themeAuto: 'uk:як у системі,системна тема,авто тема|de:systemdesign,wie im system,automatisches design|fr:thème système,comme le système,thème automatique|es:tema del sistema,como el sistema,tema automático|it:tema di sistema,come il sistema,tema automatico|pt:tema do sistema,como o sistema,tema automático|pl:motyw systemowy,jak w systemie,motyw automatyczny|tr:sistem teması,sistem gibi,otomatik tema|ar:سمة النظام,مثل النظام,سمة تلقائية|vi:giao diện hệ thống,theo hệ thống,chủ đề tự động|zh:跟随系统,系统主题,自动主题|ja:システムと同じ,システムテーマ,自動テーマ|ko:시스템 테마,시스템과 같이,자동 테마|hi:सिस्टम थीम,सिस्टम जैसा,ऑटो थीम|nl:systeemthema,zoals het systeem,automatisch thema|cs:systémový motiv,podle systému,automatický motiv|hu:rendszertéma,mint a rendszer,automatikus téma|ro:tema sistemului,ca în sistem,temă automată|bg:системна тема,като в системата,автоматична тема|el:θέμα συστήματος,όπως το σύστημα,αυτόματο θέμα|sv:systemtema,som systemet,automatiskt tema|nb:systemtema,som systemet,automatisk tema|da:systemtema,som systemet,automatisk tema|fi:järjestelmän teema,kuten järjestelmä,automaattinen teema|id:tema sistem,ikuti sistem,tema otomatis|zht:跟隨系統,系統主題,自動主題',
    walletLink: 'uk:прив\'язати гаман,адреса гаманц,мої гаманці|de:wallet verknüpfen,wallet-adresse,meine wallets|fr:lier un portefeuille,adresse du portefeuille,mes portefeuilles|es:vincular cartera,dirección de cartera,mis carteras|it:collega portafoglio,indirizzo portafoglio,i miei portafogli|pt:vincular carteira,endereço da carteira,minhas carteiras|pl:połącz portfel,adres portfela,moje portfele|tr:cüzdan bağla,cüzdan adresi,cüzdanlarım|ar:ربط محفظة,عنوان المحفظة,محافظي|vi:liên kết ví,địa chỉ ví,ví của tôi|zh:绑定钱包,钱包地址,我的钱包|ja:ウォレット連携,ウォレットアドレス,自分のウォレット|ko:지갑 연결,지갑 주소,내 지갑|hi:वॉलेट जोड़ो,वॉलेट पता,मेरे वॉलेट|nl:wallet koppelen,walletadres,mijn wallets|cs:propojit peněženku,adresa peněženky,moje peněženky|hu:tárca összekapcsolása,tárca címe,tárcáim|ro:conectează portofel,adresa portofelului,portofelele mele|bg:свържи портфейл,адрес на портфейл,моите портфейли|el:σύνδεση πορτοφολιού,διεύθυνση πορτοφολιού,τα πορτοφόλια μου|sv:koppla plånbok,plånboksadress,mina plånböcker|nb:koble lommebok,lommebokadresse,mine lommebøker|da:tilknyt tegnebog,tegnebogsadresse,mine tegnebøger|fi:yhdistä lompakko,lompakon osoite,omat lompakot|id:hubungkan dompet,alamat dompet,dompet saya|zht:綁定錢包,錢包地址,我的錢包',
    mapSpace: 'uk:з космосу,покажи космос|de:aus dem weltall,weltraum zeigen|fr:depuis l\'espace,vue de l\'espace|es:desde el espacio,vista espacial|it:dallo spazio,vista dallo spazio|pt:do espaço,vista do espaço|pl:z kosmosu,pokaż kosmos|tr:uzaydan,uzayı göster|ar:من الفضاء,اعرض الفضاء|vi:từ vũ trụ,nhìn từ không gian|zh:从太空,太空视角|ja:宇宙から,宇宙を見せて|ko:우주에서,우주 보기|hi:अंतरिक्ष से,अंतरिक्ष दिखाओ|nl:vanuit de ruimte,toon de ruimte|cs:z vesmíru,ukaž vesmír|hu:az űrből,mutasd az űrt|ro:din spațiu,arată spațiul|bg:от космоса,покажи космоса|el:από το διάστημα,δείξε το διάστημα|sv:från rymden,visa rymden|nb:fra verdensrommet,vis rommet|da:fra rummet,vis rummet|fi:avaruudesta,näytä avaruus|id:dari luar angkasa,tampilkan angkasa|zht:從太空,太空視角',
    mapNight: 'uk:день і ніч,де ніч|de:tag und nacht,wo ist nacht|fr:jour et nuit,où est la nuit|es:día y noche,dónde es de noche|it:giorno e notte,dov\'è notte|pt:dia e noite,onde é noite|pl:dzień i noc,gdzie jest noc|tr:gece ve gündüz,gece nerede|ar:الليل والنهار,أين الليل|vi:ngày và đêm,ở đâu là đêm|zh:白天和黑夜,哪里是夜晚|ja:昼と夜,どこが夜|ko:낮과 밤,어디가 밤|hi:दिन और रात,कहाँ रात है|nl:dag en nacht,waar is het nacht|cs:den a noc,kde je noc|hu:nappal és éjszaka,hol van éjszaka|ro:zi și noapte,unde e noapte|bg:ден и нощ,къде е нощ|el:μέρα και νύχτα,πού είναι νύχτα|sv:dag och natt,var är det natt|nb:dag og natt,hvor er det natt|da:dag og nat,hvor er det nat|fi:päivä ja yö,missä on yö|id:siang dan malam,di mana malam|zht:白天和黑夜,哪裡是夜晚',
    mapStreet: 'uk:вулиці,покажи вулиці|de:straßen,straßen zeigen|fr:rues,montre les rues|es:calles,muestra las calles|it:strade,mostra le strade|pt:ruas,mostrar ruas|pl:ulice,pokaż ulice|tr:sokaklar,sokakları göster|ar:الشوارع,اعرض الشوارع|vi:đường phố,hiện đường phố|zh:街道,显示街道|ja:通り,街路|ko:거리,거리 보기|hi:सड़कें,गलियाँ|nl:straten,toon straten|cs:ulice,ukaž ulice|hu:utcák,mutasd az utcákat|ro:străzi,arată străzile|bg:улици,покажи улиците|el:δρόμοι,δείξε τους δρόμους|sv:gator,visa gator|nb:gater,vis gater|da:gader,vis gader|fi:kadut,näytä kadut|id:jalan,tampilkan jalan|zht:街道,顯示街道',
    mapLive: 'uk:ефіри на карті,хто в ефірі|de:streams auf der karte,wer ist live|fr:directs sur la carte,qui est en direct|es:directos en el mapa,quién está en directo|it:dirette sulla mappa,chi è in diretta|pt:lives no mapa,quem está ao vivo|pl:transmisje na mapie,kto nadaje|tr:haritada yayınlar,kim canlı|ar:البث على الخريطة,من في البث|vi:livestream trên bản đồ,ai đang live|zh:地图上的直播,谁在直播|ja:地図の配信,誰が配信中|ko:지도의 방송,누가 방송 중|hi:नक्शे पर लाइव,कौन लाइव है|nl:streams op de kaart,wie is live|cs:vysílání na mapě,kdo vysílá|hu:élő adások a térképen,ki van élőben|ro:live-uri pe hartă,cine e live|bg:излъчвания на картата,кой е на живо|el:μεταδόσεις στον χάρτη,ποιος είναι live|sv:sändningar på kartan,vem sänder|nb:sendinger på kartet,hvem er live|da:udsendelser på kortet,hvem er live|fi:lähetykset kartalla,kuka on livenä|id:siaran di peta,siapa yang live|zht:地圖上的直播,誰在直播',
    mapNear: 'uk:що поруч,хто поруч|de:was ist in der nähe,in der nähe|fr:qu\'y a-t-il à proximité,à proximité|es:qué hay cerca,cerca de mí|it:cosa c\'è vicino,qui vicino|pt:o que tem perto,perto de mim|pl:co jest w pobliżu,w pobliżu|tr:yakında ne var,yakınımda|ar:ماذا بالقرب,من حولي|vi:gần đây có gì,gần đây|zh:附近有什么,附近|ja:近くに何がある,近く|ko:근처에 뭐가 있어,근처|hi:पास में क्या है,आसपास|nl:wat is er in de buurt,in de buurt|cs:co je poblíž,poblíž|hu:mi van a közelben,a közelben|ro:ce e în apropiere,în apropiere|bg:какво има наблизо,наблизо|el:τι υπάρχει κοντά,κοντά μου|sv:vad finns i närheten,i närheten|nb:hva er i nærheten,i nærheten|da:hvad er i nærheden,i nærheden|fi:mitä lähellä,lähellä|id:apa yang dekat,di dekat sini|zht:附近有什麼,附近',
    mapMe: 'uk:я тут,покажи мене на карті|de:ich bin hier,zeig mich auf der karte|fr:je suis ici,montre-moi sur la carte|es:estoy aquí,muéstrame en el mapa|it:sono qui,mostrami sulla mappa|pt:estou aqui,mostre-me no mapa|pl:jestem tutaj,pokaż mnie na mapie|tr:buradayım,beni haritada göster|ar:أنا هنا,أظهرني على الخريطة|vi:tôi ở đây,hiện tôi trên bản đồ|zh:我在这里,在地图上显示我|ja:私はここ,地図に私を表示|ko:나 여기 있어,지도에 나 표시|hi:मैं यहाँ हूँ,मुझे नक्शे पर दिखाओ|nl:ik ben hier,toon mij op de kaart|cs:jsem tady,ukaž mě na mapě|hu:itt vagyok,mutass a térképen|ro:sunt aici,arată-mă pe hartă|bg:тук съм,покажи ме на картата|el:είμαι εδώ,δείξε με στον χάρτη|sv:jag är här,visa mig på kartan|nb:jeg er her,vis meg på kartet|da:jeg er her,vis mig på kortet|fi:olen täällä,näytä minut kartalla|id:saya di sini,tampilkan saya di peta|zht:我在這裡,在地圖上顯示我',
    mapHide: 'uk:прибери мене з карти,сховай мене|de:entferne mich von der karte,versteck mich|fr:retire-moi de la carte,cache-moi|es:quítame del mapa,escóndeme|it:toglimi dalla mappa,nascondimi|pt:tire-me do mapa,esconda-me|pl:usuń mnie z mapy,ukryj mnie|tr:beni haritadan kaldır,beni gizle|ar:أزلني من الخريطة,أخفني|vi:xóa tôi khỏi bản đồ,ẩn tôi|zh:把我从地图移除,隐藏我|ja:地図から消して,私を隠して|ko:지도에서 나 빼줘,나 숨겨|hi:मुझे नक्शे से हटाओ,मुझे छिपाओ|nl:haal mij van de kaart,verberg mij|cs:odeber mě z mapy,skryj mě|hu:vegyél le a térképről,rejts el|ro:scoate-mă de pe hartă,ascunde-mă|bg:махни ме от картата,скрий ме|el:βγάλε με από τον χάρτη,κρύψε με|sv:ta bort mig från kartan,dölj mig|nb:fjern meg fra kartet,skjul meg|da:fjern mig fra kortet,skjul mig|fi:poista minut kartalta,piilota minut|id:hapus saya dari peta,sembunyikan saya|zht:把我從地圖移除,隱藏我',
    mapLand: 'uk:шлях суходолом,по суші|de:landweg,über land|fr:par la terre,itinéraire terrestre|es:por tierra,ruta terrestre|it:via terra,percorso via terra|pt:por terra,rota terrestre|pl:drogą lądową,po lądzie|tr:karadan,kara yolu|ar:طريق بري,عبر البر|vi:đường bộ,đi đường bộ|zh:陆路,走陆路|ja:陸路,陸の道|ko:육로,육지로|hi:ज़मीन से,सड़क मार्ग|nl:over land,landroute|cs:po souši,cesta po souši|hu:szárazföldön,szárazföldi út|ro:pe uscat,rută terestră|bg:по суша,сухопътен път|el:από ξηρά,οδική διαδρομή|sv:landvägen,över land|nb:over land,landevei|da:over land,landvej|fi:maitse,maareitti|id:lewat darat,jalur darat|zht:陸路,走陸路',
    mapWater: 'uk:шлях водою,морський шлях|de:seeweg,auf dem wasser|fr:par la mer,itinéraire maritime|es:por mar,ruta marítima|it:via mare,rotta marittima|pt:por mar,rota marítima|pl:drogą morską,po wodzie|tr:denizden,deniz yolu|ar:طريق بحري,عبر البحر|vi:đường biển,đi đường thủy|zh:海路,走海路|ja:海路,海の道|ko:해로,바다로|hi:समुद्र से,जल मार्ग|nl:over zee,zeeroute|cs:po moři,námořní cesta|hu:tengeren,tengeri út|ro:pe mare,rută maritimă|bg:по море,морски път|el:από θάλασσα,θαλάσσια διαδρομή|sv:sjövägen,över havet|nb:sjøveien,over havet|da:søvejen,over havet|fi:meritse,merireitti|id:lewat laut,jalur laut|zht:海路,走海路',
    playOn: 'uk:увімкни гру,гра з куб,пограймо|de:spiel starten,würfelspiel,lass uns spielen|fr:lance le jeu,jouer avec les cubes,on joue|es:empieza el juego,jugar con cubos,juguemos|it:avvia il gioco,gioca con i cubi,giochiamo|pt:começar jogo,brincar com cubos,vamos jogar|pl:włącz grę,graj kostkami,zagrajmy|tr:oyunu başlat,küplerle oyna,oynayalım|ar:ابدأ اللعبة,العب بالمكعبات,لنلعب|vi:bắt đầu trò chơi,chơi với khối,chơi nào|zh:开始游戏,玩方块,一起玩|ja:ゲーム開始,キューブで遊ぶ,遊ぼう|ko:게임 시작,큐브 놀이,놀자|hi:खेल शुरू,क्यूब से खेलो,चलो खेलें|nl:start het spel,speel met kubussen,laten we spelen|cs:spusť hru,hraj s kostkami,pojďme hrát|hu:játék indítása,játssz a kockákkal,játsszunk|ro:pornește jocul,joacă cu cuburi,hai să ne jucăm|bg:пусни играта,играй с кубовете,да играем|el:ξεκίνα το παιχνίδι,παίξε με κύβους,ας παίξουμε|sv:starta spelet,lek med kuber,nu leker vi|nb:start spillet,lek med kuber,la oss leke|da:start spillet,leg med kuber,lad os lege|fi:aloita peli,leiki kuutioilla,pelataan|id:mulai permainan,main kubus,ayo main|zht:開始遊戲,玩方塊,一起玩',
    playOff: 'uk:вимкни гру,досить грати,зупини куби|de:spiel beenden,genug gespielt,würfel stoppen|fr:arrête le jeu,assez joué,stoppe les cubes|es:detén el juego,basta de jugar,para los cubos|it:ferma il gioco,basta giocare,ferma i cubi|pt:parar jogo,chega de jogar,parar cubos|pl:wyłącz grę,koniec gry,zatrzymaj kostki|tr:oyunu durdur,yeter oyun,küpleri durdur|ar:أوقف اللعبة,كفى لعب,أوقف المكعبات|vi:dừng trò chơi,chơi đủ rồi,dừng khối|zh:停止游戏,不玩了,停下方块|ja:ゲーム終了,遊びは終わり,キューブを止めて|ko:게임 종료,그만 놀자,큐브 멈춰|hi:खेल बंद,बस खेलना,क्यूब रोको|nl:stop het spel,genoeg gespeeld,stop de kubussen|cs:vypni hru,dost hraní,zastav kostky|hu:játék leállítása,elég a játékból,állítsd meg a kockákat|ro:oprește jocul,gata joaca,oprește cuburile|bg:спри играта,стига игра,спри кубовете|el:σταμάτα το παιχνίδι,φτάνει το παιχνίδι,σταμάτα τους κύβους|sv:stoppa spelet,nog lekt,stoppa kuberna|nb:stopp spillet,nok lek,stopp kubene|da:stop spillet,nok leg,stop kuberne|fi:lopeta peli,tarpeeksi pelattu,pysäytä kuutiot|id:hentikan permainan,cukup main,hentikan kubus|zht:停止遊戲,不玩了,停下方塊',
    playGest: 'uk:жести,керування рукою,увімкни жести|de:gesten,handsteuerung|fr:gestes,contrôle à la main|es:gestos,control con la mano|it:gesti,controllo con la mano|pt:gestos,controle com a mão|pl:gesty,sterowanie ręką|tr:hareketler,el kontrolü,jestler|ar:إيماءات,التحكم باليد|vi:cử chỉ,điều khiển bằng tay|zh:手势,手势控制|ja:ジェスチャー,手で操作|ko:제스처,손 제어|hi:इशारे,हाथ से नियंत्रण|nl:gebaren,handbesturing|cs:gesta,ovládání rukou|hu:gesztusok,kézi irányítás|ro:gesturi,control cu mâna|bg:жестове,управление с ръка|el:χειρονομίες,έλεγχος με το χέρι|sv:gester,handstyrning|nb:gester,håndstyring|da:gestus,håndstyring|fi:eleet,käsiohjaus|id:gestur,kontrol tangan|zht:手勢,手勢控制',
    'pl_бросок_влево': 'uk:кинь вліво,кидок вліво|de:nach links werfen,wurf nach links|fr:lance à gauche|es:lanza a la izquierda|it:lancia a sinistra|pt:jogar para a esquerda|pl:rzuć w lewo|tr:sola at|ar:ارم لليسار|vi:ném sang trái|zh:向左扔|ja:左に投げる|ko:왼쪽으로 던져|hi:बाएँ फेंको|nl:naar links gooien|cs:hoď doleva|hu:dobd balra|ro:aruncă la stânga|bg:хвърли наляво|el:ρίξε αριστερά|sv:kasta åt vänster|nb:kast til venstre|da:kast til venstre|fi:heitä vasemmalle|id:lempar ke kiri|zht:向左扔',
    'pl_бросок_вправо': 'uk:кинь вправо,кидок вправо|de:nach rechts werfen,wurf nach rechts|fr:lance à droite|es:lanza a la derecha|it:lancia a destra|pt:jogar para a direita|pl:rzuć w prawo|tr:sağa at|ar:ارم لليمين|vi:ném sang phải|zh:向右扔|ja:右に投げる|ko:오른쪽으로 던져|hi:दाएँ फेंको|nl:naar rechts gooien|cs:hoď doprava|hu:dobd jobbra|ro:aruncă la dreapta|bg:хвърли надясно|el:ρίξε δεξιά|sv:kasta åt höger|nb:kast til høyre|da:kast til højre|fi:heitä oikealle|id:lempar ke kanan|zht:向右扔',
    'pl_подбросить': 'uk:підкинь,вгору куби|de:hochwerfen,wirf hoch|fr:lance en l\'air|es:lanza hacia arriba|it:lancia in alto|pt:jogar para cima|pl:podrzuć|tr:havaya at|ar:ارم للأعلى|vi:tung lên|zh:往上抛,抛起来|ja:上に投げる|ko:위로 던져|hi:ऊपर उछालो|nl:omhoog gooien|cs:vyhoď nahoru|hu:dobd fel|ro:aruncă în sus|bg:подхвърли|el:πέτα ψηλά|sv:kasta upp|nb:kast opp|da:kast op|fi:heitä ylös|id:lempar ke atas|zht:往上拋,拋起來',
    'pl_уронить': 'uk:впусти,скинь,вниз куби|de:fallen lassen|fr:fais tomber,lâche|es:suelta,déjalos caer|it:lascia cadere|pt:solta,deixa cair|pl:upuść,zrzuć|tr:düşür,bırak|ar:أسقط|vi:thả rơi|zh:掉下来,放下|ja:落とす|ko:떨어뜨려|hi:गिराओ|nl:laat vallen|cs:pusť,shoď|hu:ejtsd le|ro:lasă să cadă|bg:изпусни|el:ρίξε κάτω|sv:släpp|nb:slipp|da:slip|fi:pudota|id:jatuhkan|zht:掉下來,放下',
    'pl_взрыв': 'uk:вибух,підірви,бум|de:explosion,explodier|fr:explosion,explose|es:explosión,explota|it:esplosione,esplodi|pt:explosão,explodir|pl:wybuch,eksplozj|tr:patlat,patlama|ar:انفجار,فجر|vi:nổ tung,vụ nổ|zh:爆炸|ja:爆発|ko:폭발|hi:धमाका,विस्फोट|nl:explosie,ontplof|cs:výbuch,vybuchni|hu:robbanás,robbantsd|ro:explozie,explodează|bg:взрив,експлозия|el:έκρηξη|sv:explosion,explodera|nb:eksplosjon,eksploder|da:eksplosion,eksploder|fi:räjähdys,räjäytä|id:ledakan,meledak|zht:爆炸',
    'pl_вихрь': 'uk:вихор,закрути,вир|de:wirbel,strudel|fr:tourbillon|es:remolino,torbellino|it:vortice,mulinello|pt:redemoinho,turbilhão|pl:wir,zakręć|tr:girdap,kasırga|ar:دوامة,إعصار|vi:xoáy,lốc xoáy|zh:旋涡,旋风|ja:渦,うず|ko:소용돌이|hi:भँवर,बवंडर|nl:draaikolk,wervel|cs:vír,víř|hu:örvény,forgószél|ro:vârtej|bg:вихър,завърти|el:δίνη,στρόβιλος|sv:virvel|nb:virvel|da:hvirvel|fi:pyörre|id:pusaran|zht:旋渦,旋風',
    'pl_хаос': 'uk:хаос,перемішай|de:chaos|fr:chaos|es:caos|it:caos|pt:caos|pl:chaos|tr:kaos|ar:فوضى|vi:hỗn loạn|zh:混乱|ja:カオス,混沌|ko:혼돈,카오스|hi:अराजकता,गड़बड़|nl:chaos|cs:chaos|hu:káosz|ro:haos|bg:хаос|el:χάος|sv:kaos|nb:kaos|da:kaos|fi:kaaos|id:kacau,kekacauan|zht:混亂',
    'pl_магнит': 'uk:магніт,збери куби,до центру|de:magnet|fr:aimant|es:imán|it:magnete,calamita|pt:ímã,íman|pl:magnes|tr:mıknatıs|ar:مغناطيس|vi:nam châm|zh:磁铁|ja:マグネット,磁石|ko:자석|hi:चुंबक|nl:magneet|cs:magnet|hu:mágnes|ro:magnet|bg:магнит|el:μαγνήτης|sv:magnet|nb:magnet|da:magnet|fi:magneetti|id:magnet|zht:磁鐵',
    'pl_невесомость': 'uk:невагоміст,літайте|de:schwerelos|fr:apesanteur|es:gravedad cero,ingravidez|it:gravità zero,assenza di peso|pt:gravidade zero|pl:nieważkoś|tr:yerçekimsiz|ar:انعدام الجاذبية|vi:không trọng lực|zh:失重,零重力|ja:無重力|ko:무중력|hi:भारहीन,शून्य गुरुत्व|nl:gewichtloos|cs:beztíž|hu:súlytalanság|ro:imponderabilitate,gravitație zero|bg:безтегловност|el:έλλειψη βαρύτητας,μηδενική βαρύτητα|sv:tyngdlös|nb:vektløs|da:vægtløs|fi:painottomuus|id:tanpa gravitasi|zht:失重,零重力',
    'pl_фейерверк': 'uk:феєрверк,салют|de:feuerwerk|fr:feu d\'artifice|es:fuegos artificiales|it:fuochi d\'artificio|pt:fogos de artifício|pl:fajerwerk|tr:havai fişek|ar:ألعاب نارية|vi:pháo hoa|zh:烟花|ja:花火|ko:불꽃놀이|hi:आतिशबाज़ी|nl:vuurwerk|cs:ohňostroj|hu:tűzijáték|ro:artificii|bg:фойерверк|el:πυροτεχνήματα|sv:fyrverkeri|nb:fyrverkeri|da:fyrværkeri|fi:ilotulitus|id:kembang api|zht:煙火',
    'pl_заморозка': 'uk:заморозь,замри|de:einfrieren,erstarren|fr:gèle,fige|es:congela,quietos|it:congela,fermi|pt:congelar,congela|pl:zamroź,zamrzyj|tr:dondur|ar:تجميد,جمد|vi:đóng băng|zh:冻结,定住|ja:フリーズ,凍結|ko:얼려,얼음|hi:जमाओ,फ़्रीज़|nl:bevriezen,bevries|cs:zmraz,zamrzni|hu:fagyaszd,dermedj|ro:îngheață|bg:замрази,замри|el:πάγωσε|sv:frys|nb:frys|da:frys|fi:jäädytä|id:bekukan|zht:凍結,定住',
    'pl_карусель': 'uk:карусель,по колу|de:karussell,im kreis|fr:carrousel,manège|es:carrusel,en círculo|it:giostra,carosello|pt:carrossel|pl:karuzel|tr:atlıkarınca,döner|ar:دوامة الخيل,كاروسيل|vi:vòng quay ngựa gỗ,băng chuyền|zh:旋转木马|ja:メリーゴーランド,カルーセル|ko:회전목마|hi:झूला,गोल गोल|nl:draaimolen,carrousel|cs:kolotoč|hu:körhinta|ro:carusel|bg:въртележка|el:καρουζέλ|sv:karusell|nb:karusell|da:karrusel|fi:karuselli|id:komidi putar,korsel|zht:旋轉木馬',
    'pl_волна': 'uk:хвиля|de:welle|fr:vague|es:ola|it:onda|pt:onda|pl:fala|tr:dalga|ar:موجة|vi:làn sóng|zh:波浪|ja:ウェーブ,波|ko:파도,웨이브|hi:लहर|nl:golf|cs:vlna|hu:hullám|ro:val|bg:вълна|el:κύμα|sv:våg|nb:bølge|da:bølge|fi:aalto|id:gelombang|zht:波浪',
    'pl_хоровод': 'uk:хоровод,станьте в коло|de:reigen,im kreis tanzen|fr:ronde|es:corro,ronda|it:girotondo|pt:ciranda,roda|pl:korowód,w kółko|tr:halay,daire dansı|ar:رقصة دائرية|vi:nhảy vòng tròn|zh:围圈跳舞,转圈舞|ja:輪になって踊る,輪踊り|ko:강강술래,원 춤|hi:गोल नाच,घेरा बनाओ|nl:kringdans|cs:kolečko,tanec v kruhu|hu:körtánc|ro:horă|bg:хоро|el:κυκλικός χορός|sv:ringdans|nb:ringdans|da:rundkreds|fi:piirileikki|id:tari lingkaran|zht:圍圈跳舞,轉圈舞',
    'pl_сальто': 'uk:сальто,перекид|de:salto|fr:salto|es:voltereta,salto mortal|it:capriola|pt:cambalhota,mortal|pl:salto,fikołek|tr:takla|ar:شقلبة|vi:lộn nhào|zh:翻跟头,空翻|ja:宙返り|ko:공중제비|hi:कलाबाज़ी|nl:salto|cs:salto,kotrmelec|hu:szaltó|ro:salt mortal,tumbă|bg:салто|el:τούμπα|sv:volt|nb:salto|da:saltomortale|fi:voltti|id:salto,jungkir balik|zht:翻跟頭,空翻',
    'pl_прыжки': 'uk:стрибки,стрибайте|de:springen,hüpfen|fr:sautez,sauts|es:salten,saltos|it:saltate,salti|pt:pulem,pulos,saltos|pl:skaczcie,skoki|tr:zıpla,zıplayın|ar:اقفزوا,قفز|vi:nhảy lên|zh:跳跃,跳起来|ja:ジャンプ|ko:점프|hi:कूदो|nl:springen|cs:skákejte,skoky|hu:ugráljatok|ro:săriți,sărituri|bg:скачайте|el:πηδήξτε|sv:hoppa|nb:hopp|da:hop|fi:hyppikää,hypyt|id:lompat|zht:跳躍,跳起來',
    'pl_бумеранг': 'uk:бумеранг,туди назад|de:bumerang|fr:boomerang|es:bumerán|it:boomerang|pt:bumerangue|pl:bumerang|tr:bumerang|ar:بومرانغ|vi:boomerang|zh:回旋镖|ja:ブーメラン|ko:부메랑|hi:बूमरैंग|nl:boemerang|cs:bumerang|hu:bumeráng|ro:bumerang|bg:бумеранг|el:μπούμερανγκ|sv:bumerang|nb:bumerang|da:boomerang|fi:bumerangi|id:bumerang|zht:迴旋鏢',
    'pl_пузыри': 'uk:бульбашки,спливайте|de:blasen|fr:bulles|es:burbujas|it:bolle|pt:bolhas|pl:bańki|tr:baloncuk|ar:فقاعات|vi:bong bóng|zh:泡泡|ja:泡,バブル|ko:거품,버블|hi:बुलबुले|nl:bellen|cs:bubliny|hu:buborék|ro:bule|bg:мехурчета|el:φυσαλίδες|sv:bubblor|nb:bobler|da:bobler|fi:kuplat|id:gelembung|zht:泡泡',
    'pl_прилёт': 'uk:приліт,здалеку|de:anflug,hereinfliegen|fr:arrivée en vol|es:llegada volando|it:arrivo in volo|pt:chegada voando|pl:przylot|tr:uçarak gel|ar:طيران للداخل|vi:bay vào|zh:飞进来|ja:飛んでくる|ko:날아와|hi:उड़कर आओ|nl:invliegen|cs:přílet|hu:berepülés|ro:sosire în zbor|bg:долитане|el:πέταγμα μέσα|sv:flyg in|nb:fly inn|da:flyv ind|fi:lennä sisään|id:terbang masuk|zht:飛進來',
    'pl_домой': 'uk:по місцях,поверни куби,на місце|de:zurück an den platz,würfel zurücksetzen|fr:à vos places,remets les cubes|es:a sus sitios,restablecer cubos|it:ai vostri posti,rimetti i cubi|pt:aos seus lugares,repor cubos|pl:na miejsca,wróć kostki|tr:yerlerinize,küpleri sıfırla|ar:إلى أماكنكم,أعد المكعبات|vi:về chỗ,đặt lại khối|zh:回到原位,重置方块|ja:元の位置,キューブを戻す|ko:제자리로,큐브 초기화|hi:अपनी जगह,क्यूब वापस|nl:terug op hun plek,kubussen terugzetten|cs:na místa,vrať kostky|hu:helyükre,kockák vissza|ro:la locurile voastre,resetează cuburile|bg:по местата,върни кубовете|el:στις θέσεις σας,επαναφορά κύβων|sv:tillbaka på plats,återställ kuber|nb:tilbake på plass,tilbakestill kuber|da:tilbage på plads,nulstil kuber|fi:paikoillenne,palauta kuutiot|id:kembali ke tempat,atur ulang kubus|zht:回到原位,重置方塊',
    'sh_куб': 'uk:форма куб,зроби куб|de:würfelform,mach würfel|fr:forme cube,en cubes|es:forma de cubo,haz cubos|it:forma cubo,fai cubi|pt:forma de cubo,faz cubos|pl:kształt kostki,zrób kostki|tr:küp şekli,küp yap|ar:شكل مكعب|vi:hình khối lập phương|zh:立方体形状,变成立方体|ja:立方体の形,キューブの形|ko:정육면체 모양,큐브 모양|hi:क्यूब आकार|nl:kubusvorm|cs:tvar kostky|hu:kocka forma|ro:formă de cub|bg:форма куб|el:σχήμα κύβου|sv:kubform|nb:kubeform|da:kubeform|fi:kuutiomuoto|id:bentuk kubus|zht:立方體形狀',
    'sh_кристалл': 'uk:кристал|de:kristall|fr:cristal|es:cristal|it:cristallo|pt:cristal|pl:kryształ|tr:kristal|ar:كريستال,بلورة|vi:pha lê,tinh thể|zh:水晶|ja:クリスタル|ko:크리스탈,수정|hi:क्रिस्टल|nl:kristal|cs:krystal|hu:kristály|ro:cristal|bg:кристал|el:κρύσταλλο|sv:kristall|nb:krystall|da:krystal|fi:kristalli|id:kristal|zht:水晶',
    'sh_треуг': 'uk:трикутник,тетраедр|de:dreieck,tetraeder|fr:triangle,tétraèdre|es:triángulo,tetraedro|it:triangolo,tetraedro|pt:triângulo,tetraedro|pl:trójkąt,czworościan|tr:üçgen,dörtyüzlü|ar:مثلث,رباعي الأسطح|vi:tam giác,tứ diện|zh:三角形,四面体|ja:三角形,四面体|ko:삼각형,사면체|hi:त्रिकोण,चतुष्फलक|nl:driehoek,viervlak|cs:trojúhelník,čtyřstěn|hu:háromszög,tetraéder|ro:triunghi,tetraedru|bg:триъгълник,тетраедър|el:τρίγωνο,τετράεδρο|sv:triangel,tetraeder|nb:trekant,tetraeder|da:trekant,tetraeder|fi:kolmio,tetraedri|id:segitiga,tetrahedron|zht:三角形,四面體',
    'sh_октаэдр': 'uk:октаедр|de:oktaeder|fr:octaèdre|es:octaedro|it:ottaedro|pt:octaedro|pl:ośmiościan,oktaedr|tr:sekizyüzlü,oktahedron|ar:ثماني الأسطح|vi:bát diện|zh:八面体|ja:八面体|ko:팔면체|hi:अष्टफलक|nl:octaëder,achtvlak|cs:osmistěn,oktaedr|hu:oktaéder|ro:octaedru|bg:октаедър|el:οκτάεδρο|sv:oktaeder|nb:oktaeder|da:oktaeder|fi:oktaedri|id:oktahedron|zht:八面體',
    'sh_шар': 'uk:куля,сфер|de:kugel,sphäre|fr:boule,sphère|es:bola,esfera|it:palla,sfera|pt:bola,esfera|pl:kula,sfer|tr:top şekli,küre|ar:كرة,كرات|vi:quả cầu,hình cầu|zh:球,球体|ja:球,ボール|ko:공,구체|hi:गेंद,गोला|nl:bal,bol|cs:koule|hu:gömb,labda|ro:sferă,minge|bg:топка,сфера|el:μπάλα,σφαίρα|sv:klot,boll|nb:kule,ball|da:kugle,bold|fi:pallo|id:bola|zht:球,球體',
    'sh_пирамида': 'uk:піраміда|de:pyramide|fr:pyramide|es:pirámide|it:piramide|pt:pirâmide|pl:piramid|tr:piramit|ar:هرم|vi:kim tự tháp,hình chóp|zh:金字塔|ja:ピラミッド|ko:피라미드|hi:पिरामिड|nl:piramide|cs:pyramid|hu:piramis|ro:piramid|bg:пирамид|el:πυραμίδ|sv:pyramid|nb:pyramide|da:pyramide|fi:pyramidi|id:piramida|zht:金字塔',
    'sh_призма': 'uk:призм|de:prisma|fr:prisme|es:prisma|it:prisma|pt:prisma|pl:pryzmat|tr:prizma|ar:منشور هندسي,موشور|vi:lăng trụ|zh:棱柱|ja:プリズム,角柱|ko:프리즘,각기둥|hi:प्रिज़्म|nl:prisma|cs:hranol|hu:prizma|ro:prismă|bg:призма|el:πρίσμα|sv:prisma|nb:prisme|da:prisme|fi:prisma|id:prisma|zht:稜柱',
    'sh_цилиндр': 'uk:циліндр|de:zylinder|fr:cylindre|es:cilindro|it:cilindro|pt:cilindro|pl:walec,cylinder|tr:silindir|ar:أسطوانة|vi:hình trụ|zh:圆柱|ja:円柱,シリンダー|ko:원기둥,실린더|hi:बेलन,सिलेंडर|nl:cilinder|cs:válec|hu:henger|ro:cilindru|bg:цилиндър|el:κύλινδρος|sv:cylinder|nb:sylinder|da:cylinder|fi:sylinteri|id:silinder,tabung|zht:圓柱',
    'sh_конус': 'uk:конус|de:kegel|fr:cône|es:cono|it:cono|pt:cone|pl:stożek|tr:koni|ar:مخروط|vi:hình nón|zh:圆锥|ja:円錐|ko:원뿔|hi:शंकु|nl:kegel|cs:kužel|hu:kúp|ro:con|bg:конус|el:κώνος|sv:kon|nb:kjegle|da:kegle|fi:kartio|id:kerucut|zht:圓錐',
    'sh_звезда': 'uk:зірк|de:stern|fr:étoile|es:estrella|it:stella|pt:estrela|pl:gwiazd|tr:yıldız|ar:نجمة,نجوم|vi:ngôi sao|zh:星星,星形|ja:星|ko:별|hi:तारा,सितारा|nl:ster|cs:hvězd|hu:csillag|ro:stea,stele|bg:звезд|el:αστέρι|sv:stjärn|nb:stjerne|da:stjerne|fi:tähti|id:bintang|zht:星星,星形',
    'sh_икоса': 'uk:ікосаедр|de:ikosaeder|fr:icosaèdre|es:icosaedro|it:icosaedro|pt:icosaedro|pl:dwudziestościan,ikosaedr|tr:yirmiyüzlü,ikosahedron|ar:عشريني الأسطح|vi:nhị thập diện|zh:二十面体|ja:二十面体|ko:이십면체|hi:विंशफलक|nl:icosaëder,twintigvlak|cs:dvacetistěn|hu:ikozaéder|ro:icosaedru|bg:икосаедър|el:εικοσάεδρο|sv:ikosaeder|nb:ikosaeder|da:ikosaeder|fi:ikosaedri|id:ikosahedron|zht:二十面體',
    'sh_алмаз': 'uk:алмаз,діамант|de:diamant|fr:diamant|es:diamante|it:diamante|pt:diamante|pl:diament|tr:elmas|ar:ماسة,ألماس|vi:kim cương|zh:钻石|ja:ダイヤ|ko:다이아몬드|hi:हीरा|nl:diamant|cs:diamant|hu:gyémánt|ro:diamant|bg:диамант|el:διαμάντι|sv:diamant|nb:diamant|da:diamant|fi:timantti|id:berlian|zht:鑽石',
    'sh_кольцо': 'uk:кільц,бублик|de:ring,donut|fr:anneau,donut|es:anillo,dona|it:anello,ciambella|pt:anel,rosquinha|pl:pierścień,obwarzanek|tr:halka,simit|ar:حلقة,دونات|vi:chiếc nhẫn,vòng tròn,bánh vòng|zh:圆环,甜甜圈|ja:リング,ドーナツ|ko:링,도넛|hi:अंगूठी,छल्ला|nl:ring,donut|cs:prsten,kobliha,kruh|hu:gyűrű,fánk|ro:inel,gogoașă|bg:пръстен,поничка|el:δαχτυλίδι,ντόνατ|sv:ring,munk|nb:ring,smultring|da:ring,donut|fi:rengas,donitsi|id:cincin,donat|zht:圓環,甜甜圈',
    'sh_сердце': 'uk:серц|de:herz|fr:cœur|es:corazón|it:cuore|pt:coração|pl:serce|tr:kalp|ar:قلب|vi:trái tim|zh:爱心,心形|ja:ハート|ko:하트|hi:दिल|nl:hart|cs:srdce|hu:szív|ro:inimă|bg:сърце|el:καρδιά|sv:hjärta|nb:hjerte|da:hjerte|fi:sydän|id:hati|zht:愛心,心形',
    'sh_крест': 'uk:хрест|de:kreuz|fr:croix|es:cruz|it:croce|pt:cruz|pl:krzyż|tr:haç|ar:صليب|vi:chữ thập|zh:十字|ja:十字|ko:십자가|hi:क्रॉस|nl:kruis|cs:kříž|hu:kereszt|ro:cruce|bg:кръст|el:σταυρός|sv:kors|nb:kors|da:kors|fi:risti|id:salib|zht:十字',
    'sh_шестерня': 'uk:шестерн|de:zahnrad|fr:engrenage,roue dentée|es:engranaje|it:ingranaggio|pt:engrenagem|pl:zębatk,koło zębate|tr:dişli|ar:ترس|vi:bánh răng|zh:齿轮|ja:歯車,ギア|ko:톱니바퀴|hi:गियर|nl:tandwiel|cs:ozubené kolo|hu:fogaskerék|ro:roată dințată|bg:зъбно колело|el:γρανάζι|sv:kugghjul|nb:tannhjul|da:tandhjul|fi:hammaspyörä|id:roda gigi|zht:齒輪',
    'sh_доллар': 'uk:долар,монет|de:dollar,münze|fr:dollar,pièce|es:dólar,moneda|it:dollaro,moneta|pt:dólar,moeda|pl:dolar,monet|tr:dolar,madeni para|ar:دولار,عملة معدنية|vi:đô la,đồng xu|zh:美元,硬币|ja:ドル,コイン|ko:달러,동전|hi:डॉलर,सिक्का|nl:dollar,munt|cs:dolar,minc|hu:dollár,érme|ro:dolar,monedă|bg:долар,монет|el:δολάριο,νόμισμα|sv:dollar,mynt|nb:dollar,mynt|da:dollar,mønt|fi:dollari,kolikko|id:dolar,koin|zht:美元,硬幣',
    'sh_евро': 'uk:євро|de:euro|fr:euro|es:euro|it:euro|pt:euro|pl:euro|tr:avro,euro|ar:يورو|vi:euro|zh:欧元|ja:ユーロ|ko:유로|hi:यूरो|nl:euro|cs:euro|hu:euró|ro:euro|bg:евро|el:ευρώ|sv:euro|nb:euro|da:euro|fi:euro|id:euro|zht:歐元',
    'sh_юань': 'uk:юань|de:yuan|fr:yuan|es:yuan|it:yuan|pt:yuan|pl:juan|tr:yuan|ar:يوان|vi:nhân dân tệ|zh:人民币,元宝|ja:人民元|ko:위안|hi:युआन|nl:yuan|cs:jüan|hu:jüan|ro:yuan|bg:юан|el:γουάν|sv:yuan|nb:yuan|da:yuan|fi:juan|id:yuan|zht:人民幣',
    'sh_биткоин': 'uk:біткоїн|de:bitcoin|fr:bitcoin|es:bitcoin|it:bitcoin|pt:bitcoin|pl:bitcoin|tr:bitcoin|ar:بيتكوين|vi:bitcoin|zh:比特币|ja:ビットコイン|ko:비트코인|hi:बिटकॉइन|nl:bitcoin|cs:bitcoin|hu:bitcoin|ro:bitcoin|bg:биткойн|el:μπιτκόιν,bitcoin|sv:bitcoin|nb:bitcoin|da:bitcoin|fi:bitcoin|id:bitcoin|zht:比特幣',
    'sh_mix': 'uk:врозкид,різні форми|de:gemischte formen,verschiedene formen|fr:formes mélangées,formes variées|es:formas mezcladas,formas distintas|it:forme miste,forme diverse|pt:formas misturadas,formas diferentes|pl:mieszane kształty,różne kształty|tr:karışık şekiller,farklı şekiller|ar:أشكال مختلطة,أشكال مختلفة|vi:hình hỗn hợp,nhiều hình|zh:混合形状,不同形状|ja:形をバラバラ,いろんな形|ko:섞인 모양,다양한 모양|hi:मिले जुले आकार,अलग आकार|nl:gemengde vormen,verschillende vormen|cs:smíšené tvary,různé tvary|hu:vegyes formák,különböző formák|ro:forme amestecate,forme diferite|bg:смесени форми,различни форми|el:ανάμεικτα σχήματα,διάφορα σχήματα|sv:blandade former,olika former|nb:blandede former,ulike former|da:blandede former,forskellige former|fi:sekalaiset muodot,eri muodot|id:bentuk campur,bentuk berbeda|zht:混合形狀,不同形狀',
    'ch_кот': 'uk:кіт,кішк,котик|de:katze,kater|fr:le chat,chaton,minou|es:gato|it:gatto|pt:gato|pl:kot|tr:kedi|ar:قطة,قط|vi:con mèo|zh:猫|ja:猫,ネコ|ko:고양이|hi:बिल्ली|nl:kat,poes|cs:kočk,kocour|hu:macska,cica|ro:pisic|bg:котк,коте|el:γάτα|sv:katt|nb:katt|da:kat|fi:kissa|id:kucing|zht:貓',
    'ch_сосед': 'uk:сусід|de:nachbar|fr:voisin|es:vecino|it:vicino di casa|pt:vizinho|pl:sąsiad|tr:komşu|ar:جار,الجار|vi:hàng xóm|zh:邻居|ja:隣人,お隣さん|ko:이웃|hi:पड़ोसी|nl:buurman|cs:soused|hu:szomszéd|ro:vecin|bg:съсед|el:γείτονα|sv:granne|nb:nabo|da:nabo|fi:naapuri|id:tetangga|zht:鄰居',
    'ch_пёс': 'uk:пес,собак|de:hund|fr:chien|es:perro|it:cane|pt:cachorro,cão|pl:pies,psa|tr:köpek|ar:كلب|vi:con chó|zh:狗|ja:犬,イヌ|ko:강아지,개|hi:कुत्ता|nl:hond|cs:pes,psa|hu:kutya|ro:câine|bg:куче|el:σκύλο|sv:hund|nb:hund|da:hund|fi:koira|id:anjing|zht:狗',
    'ch_робот': 'uk:робот|de:roboter|fr:robot|es:robot|it:robot|pt:robô|pl:robot|tr:robot|ar:روبوت|vi:người máy,rô bốt|zh:机器人|ja:ロボット|ko:로봇|hi:रोबोट|nl:robot|cs:robot|hu:robot|ro:robot|bg:робот|el:ρομπότ|sv:robot|nb:robot|da:robot|fi:robotti|id:robot|zht:機器人',
    'ch_призрак': 'uk:привид|de:geist erscheint,gespenst|fr:fantôme|es:fantasma|it:fantasma|pt:fantasma|pl:duszek,upiór|tr:hayalet|ar:شبح|vi:con ma|zh:幽灵,鬼魂|ja:おばけ,幽霊|ko:유령|hi:भूत|nl:spook|cs:strašidlo|hu:kísértet|ro:fantomă|bg:призрак|el:φάντασμα|sv:spöke|nb:spøkelse|da:spøgelse|fi:kummitus|id:hantu|zht:幽靈,鬼魂',
    'ch_панда': 'uk:панда|de:panda|fr:panda|es:panda|it:panda|pt:panda|pl:panda|tr:panda|ar:باندا|vi:gấu trúc|zh:熊猫|ja:パンダ|ko:판다|hi:पांडा|nl:panda|cs:pand|hu:panda|ro:panda|bg:панда|el:πάντα|sv:panda|nb:panda|da:panda|fi:panda|id:panda|zht:熊貓',
    'ch_лягушка': 'uk:жаб|de:frosch|fr:grenouille|es:rana|it:rana|pt:sapo,rã|pl:żab|tr:kurbağa|ar:ضفدع|vi:con ếch|zh:青蛙|ja:カエル|ko:개구리|hi:मेंढक|nl:kikker|cs:žáb|hu:béka|ro:broască|bg:жаба|el:βάτραχο|sv:groda|nb:frosk|da:frø|fi:sammakko|id:katak|zht:青蛙',
    'ch_пришелец': 'uk:прибулец,інопланетян|de:alien,außerirdisch|fr:extraterrestre,alien|es:extraterrestre,alienígena|it:alieno|pt:alienígena,extraterrestre|pl:kosmita,obcy|tr:uzaylı|ar:كائن فضائي|vi:người ngoài hành tinh|zh:外星人|ja:宇宙人,エイリアン|ko:외계인|hi:एलियन|nl:buitenaards,alien|cs:mimozemšťan|hu:földönkívüli|ro:extraterestru|bg:извънземн|el:εξωγήινο|sv:utomjording|nb:romvesen|da:rumvæsen|fi:avaruusolento|id:alien|zht:外星人',
    'ch_off': 'uk:прибери персонаж,вимкни персонаж|de:figur entfernen,figur ausschalten|fr:enlève le personnage|es:quita el personaje|it:togli il personaggio|pt:remover personagem|pl:usuń postać|tr:karakteri kaldır|ar:أزل الشخصية|vi:bỏ nhân vật|zh:移除角色|ja:キャラを消して|ko:캐릭터 제거|hi:किरदार हटाओ|nl:figuur verwijderen|cs:odeber postavu|hu:karakter eltávolítása|ro:elimină personajul|bg:махни героя|el:αφαίρεσε τον χαρακτήρα|sv:ta bort figuren|nb:fjern figuren|da:fjern figuren|fi:poista hahmo|id:hapus karakter|zht:移除角色',
    'ch_гладить': 'uk:погладь|de:streicheln,streichle|fr:caresse|es:acaricia|it:accarezza|pt:acaricie,faz carinho|pl:pogłaszcz|tr:okşa,sev|ar:ربت,داعب|vi:vuốt ve|zh:摸摸|ja:なでて|ko:쓰다듬어|hi:सहलाओ|nl:aaien|cs:pohlaď|hu:simogasd|ro:mângâie|bg:погали|el:χάιδεψε|sv:klappa|nb:klapp|da:ae|fi:silitä|id:elus|zht:摸摸',
    'ch_бить': 'uk:вдар,стукни|de:schlagen,hau|fr:frappe,tape|es:golpea,pega|it:colpisci|pt:bate,golpeie|pl:uderz|tr:vur|ar:اضرب|vi:đánh|zh:打它|ja:たたいて|ko:때려|hi:मारो|nl:slaan,sla|cs:uhoď,bouchni|hu:üsd|ro:lovește|bg:удари|el:χτύπα|sv:slå|nb:slå|da:slå|fi:lyö|id:pukul|zht:打它',
    'ch_щекот': 'uk:лоскоч|de:kitzeln,kitzle|fr:chatouille|es:haz cosquillas,cosquillas|it:solletica|pt:faz cócegas,cócegas|pl:połaskocz|tr:gıdıkla|ar:دغدغ|vi:cù lét|zh:挠痒痒|ja:くすぐって|ko:간지럽혀|hi:गुदगुदी|nl:kietelen|cs:polechtej|hu:csikizd|ro:gâdilă|bg:погъделичкай|el:γαργάλα|sv:kittla|nb:kile|da:kild|fi:kutita|id:gelitik|zht:搔癢'
  };
  function дополнить(к) {
    var строка = ВСЕМ[к.к];
    if (!строка || !к.слова) return;
    строка.split('|').forEach(function (кусок) {
      var и = кусок.indexOf(':');
      var я = кусок.slice(0, и);
      if (!к.слова[я]) к.слова[я] = кусок.slice(и + 1).split(',');
    });
  }
  КОМАНДЫ.forEach(дополнить);

  /* Другие куски добавляют свои команды сюда: игра, формы, персонаж.
     Слова у них русские и английские: своих слов для «вихря» и
     «хоровода» на тридцати трёх языках никто не писал. Но название
     команды переведено (lang/voice-<язык>.js), а название — это тоже
     фраза, которую человек скажет вслух. Поэтому см. словаДля(). */
  CW.голос.добавить = function (к) {
    if (!к || !к.к || typeof к.делать !== 'function') return false;
    /* Слова копируем: карта и игра отдают свои объекты, и дописывать
       двадцать шесть языков прямо в них незачем. */
    if (ВСЕМ[к.к] && к.слова) {
      var свои = {};
      for (var я in к.слова) if (Object.prototype.hasOwnProperty.call(к.слова, я)) свои[я] = к.слова[я];
      к = Object.assign({}, к, { слова: свои });
      дополнить(к);
    }
    for (var i = 0; i < КОМАНДЫ.length; i++) {
      if (КОМАНДЫ[i].к === к.к) { КОМАНДЫ[i] = к; сказатьВсем(); return true; }
    }
    if (к.первой) КОМАНДЫ.unshift(к); else КОМАНДЫ.push(к);
    сказатьВсем();
    return true;
  };

  /* ── КАКИЕ СЛОВА ГОВОРИТЬ НА ЭТОМ ЯЗЫКЕ ──
     Три источника, и ровно в таком порядке:

       1. свой список языка            к.слова.de
       2. если своего нет — английский к.слова.en   (не русский!)
       3. и всегда — переведённое название команды

     Третье важнее, чем кажется. Своих слов у тридцати трёх языков нет
     и не будет скоро: «хоровод» и «невесомость» на каждом языке — это
     отдельная работа. Зато НАЗВАНИЕ команды переведено, и оно само
     годится в произносимую фразу: «Wurf nach links», «throw left».
     Так у каждой команды на каждом языке есть хотя бы одно слово,
     которое человек прочтёт в списке и скажет вслух.

     Падение во второй пункт — в английский, не в русский: немец
     прочтёт английскую строку и произнесёт её, русскую кириллицу он не
     прочтёт вовсе. Русский остаётся только у русского языка.

     В СПИСКЕ на экране название показываем только тогда, когда своих
     слов у языка нет. Иначе строка выглядела бы глупо: слева «Den Feed
     öffnen», и справа оно же ещё раз пузырьком. Слушаем всё равно и
     его: сказать название вслух — самое естественное, что сделает
     человек, прочитав строку. */
  function словаДля(к, я, дляПоказа) {
    var своиЯзыка = (к.слова && к.слова[я]) || null;
    var свои = своиЯзыка || (к.слова && (к.слова.en || к.слова.ru)) || [];
    var вон = свои.slice();
    if (дляПоказа && своиЯзыка && своиЯзыка.length) return вон;

    var имя = сл(к.имя);
    if (имя && String(имя).trim()) {
      var есть = false;
      for (var i = 0; i < вон.length; i++) {
        if (ровно(вон[i]) === ровно(имя)) { есть = true; break; }
      }
      if (!есть) вон.push(String(имя).trim());
    }
    return вон;
  }

  CW.голос.словаДля = словаДля;
  CW.голос.команды = function () {
    var я = короткий(CW.голос.язык());
    return КОМАНДЫ.map(function (к) {
      return { к: к.к, раздел: сл(к.раздел), имя: сл(к.имя),
               слова: словаДля(к, я, true) };
    });
  };

  /* ═════════════════════════════════════════════════════════════════════
     РАЗБОР

     Ищем самое длинное совпадение: «новый куб» должен победить «куб».
     Слова храним огрызками («лент», «кошел») — так ловятся и «ленту», и
     «ленте», и «кошелёк».
     ═════════════════════════════════════════════════════════════════════ */
  function ровно(т) {
    /* v=1248 · Распознавание пишет апостроф то прямым ('), то
       типографским (’ ʼ): «j’aime», «прив’язати». Сводим к одному. */
    return String(т || '').toLowerCase().replace(/ё/g, 'е').replace(/[\u2019\u02bc`´]/g, "'")
      .replace(/[. !?;:،؟]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* ── СЛОВО ИЩЕМ СЛОВОМ, А НЕ КУСКОМ СТРОКИ ────────────────────────
     v=760. Замерено на стенде: «включи музыку» открывало МАГАЗИН
     КЛЮЧЕЙ, потому что в слове «вКЛЮЧИ» сидит «ключи». Начало слова
     команды должно совпасть с началом слова в сказанном; конец
     свободен, слова у нас записаны основами («лент», «оформлен»). */
  var ИЕРОГЛИФ = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/;
  var АРАБСКОЕ = /[\u0600-\u06ff]/;
  /* Длинные сначала: «وال» раньше «و». */
  var ПРИСТАВКИ = ['وال', 'بال', 'فال', 'كال', 'لل', 'ال', 'و', 'ب', 'ل', 'ف'];
  function естьСловом(т, ф) {
    if (!ф) return false;
    var и = т.indexOf(ф);
    while (и >= 0) {
      if (и === 0 || т.charAt(и - 1) === ' ') return true;
      /* v=964 · китайский и японский пишутся без пробелов: «打开钱包»
         — это «открой» и «кошелёк» слитно, и «кошелёк» не стоял в
         начале слова никогда. Перед иероглифом или каной граница слова
         не нужна. */
      if (ИЕРОГЛИФ.test(т.charAt(и - 1))) return true;
      /* v=1248 · По-арабски артикль и предлоги пишутся слитно: «المحفظة»
         — это «аль» + «кошелёк», «بالمحفظة» — «в кошельке». Слово
         команды тогда стоит не в начале слова. Пропускаем такую
         приставку, если перед ней граница слова. */
      if (АРАБСКОЕ.test(ф.charAt(0))) {
        for (var п = 0; п < ПРИСТАВКИ.length; п++) {
          var д = ПРИСТАВКИ[п], н = и - д.length;
          if (н >= 0 && т.substr(н, д.length) === д && (н === 0 || т.charAt(н - 1) === ' ')) return true;
        }
      }
      и = т.indexOf(ф, и + 1);
    }
    return false;
  }

  /* Нужны shared/голос-письмо.js: те же правила, а не вторая их копия. */
  CW.голос.ровно = ровно;
  CW.голос.короткий = короткий;

  /* Слова одной команды по её имени: shared/голос-поля.js узнаёт по ним
     «в маркете». */
  CW.голос.словаКоманды = function (имя, я) {
    for (var i = 0; i < КОМАНДЫ.length; i++) {
      if (КОМАНДЫ[i].к === имя) return (КОМАНДЫ[i].слова && КОМАНДЫ[i].слова[я]) || [];
    }
    return [];
  };

  /* ── В ЛЕНТЕ ВКЛАДКУ НАЗЫВАЮТ ОДНИМ СЛОВОМ. v=1330 ──
     Узнаём по порядку: подпись вкладки, какая на экране (на любом языке),
     и общие для всех языков «shorts, posts, stream, top» в том виде, в
     каком их пишет распознавание. Сравниваем фразу целиком: «пост» в
     начале «поставь лайк» вкладкой не считается. Поэтому же по догадке,
     пока человек не договорил, короткие слова не берём. */
  var ВЛЕНТЕ = {
    tabShorts: ['shorts', 'short', 'шортс', 'шорт', 'шорты', 'шортсы', 'шорц'],
    tabPosts:  ['posts', 'post', 'постс', 'пост', 'посты', 'поста'],
    tabLive:   ['stream', 'streams', 'live', 'стрим', 'стримс', 'стримы', 'стримз', 'эфир', 'эфиры'],
    tabTop:    ['top', 'топ', 'топы']
  };
  var ИМЯВКЛАДКИ = { shorts: 'tabShorts', post: 'tabPosts', live: 'tabLive', top: 'tabTop', rec: 'tabRec' };
  /* «Начать эфир» и в ленте начинает эфир: начало слышно по глаголу. */
  var НАЧИНАЮТ = new RegExp('(^| )(нач|запуст|выйти|вийти|поч|розпоч|start|begin|go live|live gehen|live gaan'
    + '|commenc|lanc|demarr|démarr|empez|empiez|inici|comenz|comienz|iniz|avvia|come[cç]|rozpocz|zaczn|başla|ابدأ|بدء|bắt đầu'
    + '|zač|zah[aá]j|spust|indít|kezd|încep|porn|започ|пусни|ξεκίν|sänd|börja|aloita|mulai)|开始|開始|开播|開播|始め|시작|शुरू', 'i');
  function команда(имя) {
    for (var i = 0; i < КОМАНДЫ.length; i++) if (КОМАНДЫ[i].к === имя) return КОМАНДЫ[i];
    return null;
  }
  function вкладкаСловом(т) {
    т = т.replace(/,/g, '').trim();
    var подписи = CW.лента.подписи ? CW.лента.подписи() : [];
    for (var i = 0; i < подписи.length; i++) {
      if (ровно(подписи[i].подпись) === т && ИМЯВКЛАДКИ[подписи[i].имя]) return команда(ИМЯВКЛАДКИ[подписи[i].имя]);
    }
    for (var к in ВЛЕНТЕ) if (ВЛЕНТЕ[к].indexOf(т) >= 0) return команда(к);
    return null;
  }

  CW.голос.разобрать = function (текст, догадка) {
    var т = ровно(текст);
    if (!т) return null;
    if (CW.лента && !догадка) {
      var вкладка = вкладкаСловом(т);
      if (вкладка) return вкладка;
    }
    var я = короткий(CW.голос.язык());
    var лучший = null, длина = 0;

    /* Сперва в выбранном языке — своими словами и переведённым
       названием, как в списке на экране. Не нашлось — английский и
       русский: человек мог сказать «stop» при русском распознавании, и
       это понятно. */
    [я, 'en', 'ru'].forEach(function (яз, шаг) {
      if (лучший && шаг) return;
      КОМАНДЫ.forEach(function (к) {
        if (к.особая) return;      /* v=1298 · разбирает shared/голос-письмо.js */
        var слова = шаг ? ((к.слова && к.слова[яз]) || []) : словаДля(к, яз);
        слова.forEach(function (с) {
          var ф = ровно(с);
          if (ф.length > длина && естьСловом(т, ф)) { длина = ф.length; лучший = к; }
        });
      });
    });
    if (CW.лента && лучший && лучший.к === 'stream' && !НАЧИНАЮТ.test(т)) return команда('tabLive');
    return лучший;
  };

  CW.голос.выполнить = function (текст) {
    var к = CW.голос.разобрать(текст);
    if (!к) return false;
    var ответ = к.делать();
    if (ответ) говорить(ответ);
    return true;
  };

  /* ═════════════════════════════════════════════════════════════════════
     ОТВЕТ: ВСЛУХ И СТРОКОЙ

     Строка нужна даже при включённом голосе: в тихом месте звук выключен,
     а понять, что именно услышано, всё равно надо. Больше того — строка
     показывает НЕУЗНАННОЕ: без неё «он меня не понимает» не отличить от
     «он слушает не тот язык», а это разные беды.
     ═════════════════════════════════════════════════════════════════════ */
  /* ── ПЕРЕВОД ──
     Названия команд, их разделы и ответы вслух лежат в коде по-русски:
     это исходные слова, и по ним же собран список. Наружу всё уходит
     через сл().

     Слова голосовых команд — отдельный набор (lang/voice-en.js и
     далее): их видно в одном окне, а везти их на каждую страницу
     незачем. Набор довозит то окно, которому он нужен; пока он не
     приехал, сл() отдаёт русскую фразу, и ничего не пропадает. */
  /* Одна воронка на всё, что команда показывает и говорит.

     Имя может прийти списком кусков: ['Форма: ', 'Куб']. Так сделано
     потому, что «Форма: куб» целиком в словарь не положишь — форм
     двадцать, и каждая склеивается из двух переводов. Переводим куски
     и склеиваем. */
  function сл(т) {
    if (т && т.join) {
      var вон = '';
      for (var i = 0; i < т.length; i++) вон += сл(т[i]);
      return вон;
    }
    return окно.Т ? окно.Т(т) : String(т == null ? '' : т);
  }

  /* ── ОТВЕТ ЖДЁТ СВОЙ СЛОВАРЬ ──
     Слова голоса лежат отдельным набором (lang/voice-en.js и далее), и
     он приезжает отдельным файлом. Команду при этом можно сказать
     раньше, чем он доедет: слова для УЗНАВАНИЯ лежат в самом этом
     файле, они не ждут никого. Выходило так, что на английской
     странице человек говорил «chats», а в ответ получал «Открываю
     чаты» по-русски. Анна сняла это на видео.

     Поэтому ответ ждёт словарь. Ждёт недолго: полторы секунды, и если
     тот не доехал, говорим как есть. Молчать в ответ на команду хуже,
     чем ответить не на том языке. */
  function сСловарём(делать) {
    var ждём = CW.голос.слова;
    if (!ждём || !ждём.then) { делать(); return; }
    var сделали = false;
    var разом = function () { if (!сделали) { сделали = true; делать(); } };
    окно.setTimeout(разом, 1500);
    ждём.then(разом, разом);
  }

  function говорить(текст, потом) {
    сСловарём(function () { сказатьВслух(текст, потом); });
  }

  /* ── ПОЧЕМУ ОТВЕТ ВСЛУХ МОЛЧАЛ ── v=920
     Анни: «кнопка должна давать озвучку голосовых команд — сейчас это
     не работает». Причин было три, и каждая глушила голос сама по себе:

       1. Почти каждая команда уводит на другую страницу («открой ленту»),
          а говорить мы начинали ПОСЛЕ перехода — страница выгружалась
          вместе с голосом на первом же слоге. Теперь переход ждёт, пока
          ответ договорится (не дольше нескольких секунд).
       2. Айфон не даёт говорить, пока речь хоть раз не запущена нажатием.
          Ответ приходит из распознавания, а не из нажатия, — и молчал.
          Теперь речь «будится» нажатием на динамик и на микрофон.
       3. Микрофон слышал наш собственный ответ, а Сафари сразу после
          cancel() теряет новую фразу. Пока говорим — слух на паузе, и
          фраза уходит через миг после cancel(). */
  var ГОВОРИМ = false;
  /* v=929 · Анни: «один раз сказал голосом, потом перестал нормально
     работать и переходить, даже без озвучки». Причины:
       • на айфоне слух идёт через сервер (запись кусками), и запись не
         останавливалась, пока мы говорим: наш же ответ («Открываю
         ленту») уезжал на распознавание и снова срабатывал командой —
         команды шли по кругу и сбивали переходы;
       • на новой странице айфон молча не даёт говорить до первого
         касания; ответ не начинался, а переход ждал его до восьми секунд.
     Теперь: пока говорим и ещё 0,8 с после — всё услышанное
     выбрасываем (и кусок записи, на который попал наш голос, тоже);
     речь, которая не началась за 0,7 с, считаем несостоявшейся и идём
     дальше сразу; любое касание страницы будит речь заново. */
  var ТИХО_ДО = 0;           /* до этого времени услышанное не принимаем */
  var РЕЧЕЙ = 0;             /* сколько раз начинали говорить: метка для кусков записи */
  CW.голос.говорит = function () { return ГОВОРИМ; };
  function глухо() { return ГОВОРИМ || Date.now() < ТИХО_ДО; }

  CW.голос.разбудитьРечь = function () {
    /* v=930 · одна будилка на всю программу живёт в shared/api.js. */
    if (CW.разбудитьРечь) { CW.разбудитьРечь(); return; }
    try {
      if (!окно.speechSynthesis) return;
      var у = new окно.SpeechSynthesisUtterance(' ');
      у.volume = 0;
      окно.speechSynthesis.speak(у);
    } catch (е) {}
  };

  function сказатьВслух(текст, потом) {
    текст = сл(текст);
    var готово = false, началась = false;
    function дальше() {
      if (готово) return;
      готово = true;
      ГОВОРИМ = false;
      /* Глохнем только если и правда что-то сказали: без озвучки
         слух не должен терять следующую команду. */
      if (началась) ТИХО_ДО = Date.now() + 800;
      if (хотим && !слушает && !поднимаем) setTimeout(function () { if (хотим) запустить(); }, 150);
      if (потом) { try { потом(); } catch (е) {} }
    }
    показать(текст, true);
    if (!CW.голос.вслух() || !окно.speechSynthesis) { дальше(); return; }
    try {
      var у = new окно.SpeechSynthesisUtterance(текст);
      у.lang = CW.голос.язык(); у.rate = 1.04;
      у.onend = дальше; у.onerror = дальше;
      у.onstart = function () { началась = true; РЕЧЕЙ++; };
      ГОВОРИМ = true;
      if (рек) { снятьПоток(); слушает = false; поднимаем = false; }
      окно.speechSynthesis.cancel();
      setTimeout(function () {
        try { окно.speechSynthesis.speak(у); } catch (е) { дальше(); }
      }, 60);
      /* Айфон без касания на этой странице молчит и не говорит почему. */
      setTimeout(function () {
        if (!началась && !окно.speechSynthesis.speaking) дальше();
      }, 760);
      /* Страховка: onend бывает не приходит вовсе. */
      setTimeout(дальше, Math.min(8000, 1500 + String(текст).length * 90));
    } catch (е) { дальше(); }
  }
  CW.голос.говорить = говорить;

  var часыСтроки = null;
  function показать(текст, ответ) {
    var э = документ.getElementById('гл-слышу');
    if (!э) {
      э = документ.createElement('div');
      э.id = 'гл-слышу';
      э.className = 'гл-слышу';
      документ.body.appendChild(э);
    }
    /* Наш ответ идёт через машинку, услышанное — нет. Человек сказал
       слова сам, и подменять их переводом нельзя: он не узнает, что
       микрофон разобрал. Прежде Т() не было ни там, ни там, и на
       английской странице строка отвечала по-русски. */
    э.innerHTML = (ответ ? '' : '<b>' + CW.безопасно(Т('слышу:')) + '</b> ')
                + CW.безопасно(ответ ? Т(текст) : текст);
    /* v=1298 · В переписке строка встаёт сверху: внизу она закрывала
       поле, а прочитать текст перед «отправь» обязательно. */
    э.classList.toggle('сверху', !!(CW.голос.письмо && CW.голос.письмо.строкаСверху()));
    э.classList.add('видно');
    clearTimeout(часыСтроки);
    часыСтроки = setTimeout(function () { э.classList.remove('видно'); },
                            ответ ? 4200 : 2400);
  }

  /* ═════════════════════════════════════════════════════════════════════
     НЕПРЕРЫВНОЕ СЛУШАНИЕ

     Включил — и говоришь командами подряд. Браузер сам обрывает поток
     после паузы, поэтому поднимаем его обратно, пока человек не выключил
     микрофон сам.
     ═════════════════════════════════════════════════════════════════════ */
  var рек = null, слушает = false, хотим = false, поднимаем = false;
  var сделано = {};

  /* ── ПОЧЕМУ ЗДЕСЬ ЕЩЁ ДВЕ МЕТКИ ВРЕМЕНИ ──
     Анна: «на английском после двух-трёх фраз вообще принимать не
     хочет, просто стоит на месте; включаешь, выключаешь, и опять то же».

     Поток распознавания живёт не у нас: браузер возит звук на свою
     службу и возвращает слова. Служба эта умеет умирать молча. Бывает
     два вида молчания, и оба кончались одинаково: микрофон горит, а
     слов нет.

     Первое. Поток не поднялся: start() прошёл, а ни «начал», ни
     «кончил» так и не пришло. Тогда «поднимаем» оставалось поднятым
     навсегда, а сторож ниже как раз и ждёт, пока оно опустится, и
     поэтому не чинил ничего. Метка «поднялиКогда» даёт ему право
     признать подъём несостоявшимся.

     Второе. Поток считается живым, но давно ничего не слышал. Браузер
     в этом случае «кончил» не присылает, и выглядит это так, будто
     программа оглохла. Метка «слышалиКогда» отмечает любой признак
     жизни: начало потока, звук, догадку, разобранную фразу. Молчит
     дольше срока - поднимаем заново. Человеку это ничего не стоит: он
     в это время и не говорит. */
  var поднялиКогда = 0;
  var слышалиКогда = 0;
  var САМ = false;               /* поднялся сам после перехода */
  var ЗВУКИДЁТ = false;          /* браузер подтвердил, что микрофон у него */
  var ЖИВЫМ_НЕ_ДОЛЬШЕ = 45000;   /* сколько поток может молчать */
  var ПОДЪЁМ_НЕ_ДОЛЬШЕ = 6000;   /* сколько ждём ответа на start() */

  /* Снять поток ПОЛНОСТЬЮ и наверняка.

     Прежде поток просили остановиться и тут же забывали ссылку на
     него. Но stop() не мгновенный: пока он кончается, поток ещё жив, а
     мы уже заводили второй. Браузер на второй отвечает отказом, первый
     остаётся жить без ссылки, и снять его больше нечем. Это и есть
     «включаешь, выключаешь, и опять то же».

     Поэтому: сперва снимаем обработчики, чтобы умирающий поток не
     поднял себе смену, потом abort() - он обрывает сразу, а не
     дожидается конца фразы. */
  function снятьПоток() {
    if (!рек) return;
    var п = рек;
    рек = null;
    try { п.onstart = null; п.onresult = null; п.onerror = null; п.onend = null; } catch (е) {}
    try { п.onaudiostart = null; п.onspeechstart = null; } catch (е) {}
    try { п.abort(); } catch (е) {
      try { п.stop(); } catch (е2) {}
    }
  }

  CW.голос.идёт = function () { return хотим; };
  CW.голос.слышит = function () { return слушает; };

  /* ── СЛУХ УСТУПАЕТ МИКРОФОН ЖИВОМУ ────────────────────────────────
     Возвращено из сборки 679 и только это: пока микрофон занят
     эфиром, звонком или записью, слух встаёт на паузу, а когда
     железо освободилось, распорядитель будит его сам. Без этого двое
     сидят на одном микрофоне, и на яблоке глохнут оба.

     Запрета «не поднимайся, если занято» здесь больше нет: он гасил
     слух молча и насовсем. v=760. */
  var УСТУПИЛИ = false;

  function записатьсяСлухом() {
    if (!CW.поток) return false;
    CW.поток.слух({
      пауза: function () {
        УСТУПИЛИ = хотим;
        if (!хотим) return;
        поднимаем = false;
        снятьПоток();
        серверомСнять();
        слушает = false;
        /* Музыку не возвращаем: микрофон взяли звонок или запись, и
           она на миг заиграла бы прямо в них. v=1335 */
        сказатьВсем();
      },
      продолжить: function () {
        if (!УСТУПИЛИ) return;
        УСТУПИЛИ = false;
        if (!хотим) return;
        сделано = {};
        запустить();
        сказатьВсем();
      }
    });
    return true;
  }
  if (!записатьсяСлухом()) {
    окно.setTimeout(function () {
      if (записатьсяСлухом()) return;
      if (CW.нужен) CW.нужен('shared/поток.js').then(записатьсяСлухом, function () {});
    }, 800);
  }

  /* Почему микрофон молчит, одним словом. Окно команд пишет это
     подписью: «не работает» должно иметь причину. v=760. */
  CW.голос.почему = function () {
    if (CW.поток && CW.поток.звукЗанят && CW.поток.звукЗанят() && !СЕРВЕРОМ) {
      return 'занят';
    }
    if (!Распознавание() && СЕРВЕРМОЖЕТ === false) return 'нет';
    return '';
  };

  /* v=929 · касание страницы будит речь: на айфоне без него ответ
     вслух на новой странице молчит. Будим, только когда озвучка
     включена и сейчас ничего не говорится. */
  function будитьКасанием() {
    if (!CW.голос.вслух() || ГОВОРИМ) return;
    try { if (окно.speechSynthesis && окно.speechSynthesis.speaking) return; } catch (е) {}
    CW.голос.разбудитьРечь();
  }
  документ.addEventListener('touchend', будитьКасанием, { capture: true, passive: true });
  документ.addEventListener('click', будитьКасанием, true);

  CW.голос.включить = function () {
    CW.голос.разбудитьРечь();      /* v=920 · включают нажатием — будим речь */
    var беда = CW.голос.беда();
    if (беда) { говорить(беда); return false; }
    if (хотим) return true;
    САМ = false; ЖДЁМКАСАНИЯ = false; ОГЛОХ = false;
    if (!CW.голос.слушалРаньше()) поСерверу(false);      /* включили нажатием: браузер снова в деле */
    хотим = true;
    пометить(true);
    сделано = {};
    запустить();
    сСловарём(function () { показать('Слушаю. Скажи команду из списка', true); });
    сказатьВсем();
    return true;
  };

  CW.голос.выключить = function (молча, напереход) {
    хотим = false; поднимаем = false; УСТУПИЛИ = false;
    clearTimeout(ждёмФразу);
    серверомСнять();
    /* Свернули программу или уходим - песню не будим: помощник вернётся. v=1335 */
    if (!напереход) музыке(false);
    /* Уход со страницы — не «выключил»: на новой странице микрофон
       должен подняться сам. Флаг снимаем только когда выключили сами. */
    if (!напереход) пометить(false);
    снятьПоток();
    слушает = false; сделано = {};
    if (!молча) сСловарём(function () { показать('Микрофон выключен', true); });
    сказатьВсем();
  };

  CW.голос.переключить = function () {
    if (хотим) CW.голос.выключить(); else CW.голос.включить();
  };

  /* Разбираем не один вариант, а все, что предложил браузер: короткое
     слово вроде «чат» он часто ставит первым как «чад» или «Чад», а
     нужное лежит вторым. Проверить пять строк стоит ничего. */
  function изВариантов(рез) {
    var сколько = Math.min(рез.length || 1, 5);
    var первый = '', все = [], узнанный = '';
    for (var i = 0; i < сколько; i++) {
      var т = '';
      try { т = (рез[i] && рез[i].transcript) || ''; } catch (е) {}
      т = т.trim();
      if (!т) continue;
      if (!первый) первый = т;
      все.push(т);
      if (!узнанный && CW.голос.разобрать(т, !рез.isFinal)) узнанный = т;
    }
    return { текст: узнанный || первый, узнали: !!узнанный, все: все };
  }

  /* ═════════════════════════════════════════════════════════════════════
     СЛУХ ЧЕРЕЗ НАШ СЕРВЕР

     Зачем он есть. Браузерное распознавание на айфоне живёт только до
     первого перехода: Safari разрешает заводить его из нажатия, а
     каждая команда уводит на другую страницу, где нажатия ещё не
     было. Анна: «один-два перехода и всё прекращается».

     Как устроено. Микрофон берём обычным способом, через
     распорядителя (shared/поток.js). Разрешение на микрофон у сайта
     держится и после перехода, и нажатия не требует: это другое
     правило, не то, что у распознавания. Пишем короткими кусками и
     отправляем их на нашу ручку /voice/recognize, она возвращает
     текст, а дальше всё как обычно - тот же разбор и то же действие.

     Когда включается. Только если браузерного распознавания нет или
     оно отказало. Там, где браузерное работает (Chrome, Android), всё
     остаётся по-прежнему: это быстрее и бесплатно.
     ═════════════════════════════════════════════════════════════════════ */
  /* Музыка уступает слуху и возвращается ему же: распознавание не
     должно слушать песню, а человек не должен слушать ответ сквозь
     неё. Общее правило живёт в shared/поток.js, но слух берёт
     микрофон и своим путём, поэтому говорим отсюда. v=760. */
  function музыке(уступить) {
    if (уступить) {
      if (CW.музыка && CW.музыка.уступить) { CW.музыка.уступить('голос'); return; }
      /* Проигрыватель ещё не приехал, а песню уже завела шапка страницы:
         молчать она должна сразу, до первого слова. v=1335 */
      var ранний = документ.getElementById('cw-плеер');
      if (ранний && !ранний.сНачинкой) { ранний.уступила = true; try { ранний.pause(); } catch (е) {} }
      if (!CW.нужен) return;
      CW.нужен('shared/музыка.js').then(function () {
        if (хотим && CW.музыка && CW.музыка.уступить) CW.музыка.уступить('голос');
      }).catch(function () {});
      return;
    }
    if (CW.музыка && CW.музыка.вернуть) {
      try { CW.музыка.вернуть('голос'); } catch (е) {}
    }
  }

  var ПИШЕМ = null;          /* MediaRecorder */
  var ДОРОЖКА = null, МОЛЧИТ_С = 0;      /* микрофон, который пишем, и давно ли айфон его заглушил */
  var ПИШЕМКУСОК = 4000;     /* длина куска, мс */
  var СЕРВЕРОМ = false;      /* слушаем через сервер прямо сейчас */
  var СЕРВЕРМОЖЕТ = null;    /* умеет ли площадка расшифровывать: null пока не спросили */

  function серверМожет() {
    if (СЕРВЕРМОЖЕТ !== null) return Promise.resolve(СЕРВЕРМОЖЕТ);
    if (!CW.спросить) return Promise.resolve(false);
    return CW.спросить('/voice/ready', { тихо: true, сроком: 6000 })
      .then(function (о) { СЕРВЕРМОЖЕТ = !!(о && о.ready); return СЕРВЕРМОЖЕТ; })
      .catch(function () { return false; });      /* сеть моргнула: спросим ещё раз */
  }

  function какойФормат() {
    /* v=899: mp4 первым. Распознаванию всё равно, а вот записи,
       которые где-то потом слушают, в webm на айфоне не играют. */
    var виды = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4',
                'audio/webm;codecs=opus', 'audio/webm', ''];
    for (var i = 0; i < виды.length; i++) {
      try {
        if (!виды[i]) return '';
        if (окно.MediaRecorder && окно.MediaRecorder.isTypeSupported(виды[i])) {
          return виды[i];
        }
      } catch (е) {}
    }
    return '';
  }

  function кусокНаСервер(кусок, тип) {
    if (!кусок || кусок.size < 1200) return;      /* тишина, не шлём */
    var имя = (тип.indexOf('mp4') >= 0) ? 'кусок.mp4' : 'кусок.webm';
    var форма = new окно.FormData();
    форма.append('audio', кусок, имя);
    форма.append('lang', CW.голос.язык());
    CW.спросить('/voice/recognize', { способ: 'POST', тело: форма,
                                      тихо: true, сроком: 20000 })
      .then(function (о) {
        var текст = (о && о.text) || '';
        if (!текст) return;
        слышалиКогда = Date.now();
        /* Сервер слышит, а браузер на этой странице был глух: на следующей
           не ждём, сразу сервер. v=1343 */
        if (ОГЛОХ) поСерверу(true);
        /* Номер фразы свой: сервер их не нумерует, а защита от
           повтора в «выполнить» держится на номере. */
        выполнить(текст, 'с' + Date.now());
      })
      .catch(function () {});
  }

  function серверомЗавести() {
    if (СЕРВЕРОМ || !окно.MediaRecorder) return Promise.resolve(false);
    if (!CW.медиа) return Promise.resolve(false);
    return CW.медиа('голос', { звук: true }).then(function (поток) {
      var тип = какойФормат();
      /* v=913 · Прежде писали одной записью с нарезкой start(4000). Но
         заголовок файла (webm/mp4) есть только в ПЕРВОМ куске такой
         нарезки, остальные - голые обрывки, и сервер их не разбирал:
         слышались только первые четыре секунды. Теперь каждый кусок -
         своя запись целиком: пишем 4 секунды, останавливаем, шлём
         готовый файл и сразу начинаем следующий. */
      function кусокЗаписи() {
        if (!СЕРВЕРОМ) return false;
        var з;
        try {
          з = тип ? new окно.MediaRecorder(поток, { mimeType: тип })
                  : new окно.MediaRecorder(поток);
        } catch (е) { return false; }
        var части = [], речейБыло = РЕЧЕЙ, началиКогда = Date.now();
        var пик = 0, громкоКогда = 0;
        з.ondataavailable = function (с) { if (с.data && с.data.size) части.push(с.data); };
        з.onstop = function () {
          if (!СЕРВЕРОМ || ПИШЕМ !== з) return;
          var вид = з.mimeType || тип || 'audio/webm';
          /* Кусок, на который попал наш собственный ответ, не шлём. */
          var нашГолос = РЕЧЕЙ !== речейБыло || глухо() || началиКогда < ТИХО_ДО;
          /* Полная тишина: слать нечего. Ровный ноль - это не тишина, а
             громкость не измерилась, тогда шлём, как раньше. */
          var тишина = пик > 0.00001 && пик < 0.004;
          if (части.length && !нашГолос && !тишина) кусокНаСервер(new окно.Blob(части, { type: вид }), вид);
          if (!кусокЗаписи()) серверомСнять();
        };
        з.onerror = function () { серверомСнять(); };
        try { з.start(); } catch (е) { return false; }
        ПИШЕМ = з;
        /* v=1356 · Режем не по часам, а по паузе: договорили - шлём сразу,
           а слово на границе куска больше не рвётся пополам. Громкость не
           измеряется - как раньше, каждые четыре секунды. */
        var часы = setInterval(function () {
          if (ПИШЕМ !== з || з.state === 'inactive') { clearInterval(часы); return; }
          var теперь = Date.now(), идёт = теперь - началиКогда, г = громкость();
          if (г > пик) пик = г;
          if (г > 0) {
            ПОЛ = г < ПОЛ ? г : ПОЛ * 1.01;
            if (г > Math.max(0.008, ПОЛ * 2.5)) громкоКогда = теперь;
          }
          var молчат = теперь - громкоКогда;
          var пора = (громкоКогда && молчат > 700 && идёт > 900)
            || (идёт >= ПИШЕМКУСОК && молчат > 300) || идёт >= ПИШЕМКУСОК * 2;
          if (!пора) return;
          clearInterval(часы);
          try { з.stop(); } catch (е) {}
        }, 100);
        return true;
      }
      ДОРОЖКА = поток.getAudioTracks()[0] || null; МОЛЧИТ_С = 0;
      СЕРВЕРОМ = true;
      мерить(поток);
      if (!кусокЗаписи()) {
        СЕРВЕРОМ = false;
        try { if (CW.медиаОтдать) CW.медиаОтдать('голос'); } catch (е) {}
        return false;
      }
      слушает = true; поднимаем = false;
      музыке(true);
      слышалиКогда = Date.now();
      сказатьВсем();
      return true;
    }).catch(function (е) { ПОЧЕМУНЕТ = (е && е.name) || ''; return false; });
  }

  /* ── ГРОМКОСТЬ МИКРОФОНА ── v=1356. От 0 до 1; ноль - не измеряется. */
  var МЕРА = null, ПОЛ = 0.01;
  function мерить(поток) {
    неМерить();
    try {
      var АК = окно.AudioContext || окно.webkitAudioContext;
      var у = new АК(), а = у.createAnalyser();
      а.fftSize = 1024;
      var вход = у.createMediaStreamSource(поток);
      вход.connect(а);
      МЕРА = { узел: у, вход: вход, глаз: а, проба: new Uint8Array(а.fftSize), точно: null };
      if (а.getFloatTimeDomainData) МЕРА.точно = new Float32Array(а.fftSize);
      ПОЛ = 0.01;
      if (у.state !== 'running' && у.resume) у.resume().catch(function () {});
    } catch (е) { неМерить(); }
  }
  function неМерить() {
    var м = МЕРА;
    МЕРА = null;
    if (!м) return;
    try { м.вход.disconnect(); } catch (е) {}
    if (CW.закрытьУзел) CW.закрытьУзел(м.узел);
  }
  function громкость() {
    var м = МЕРА;
    if (!м || м.узел.state !== 'running') return 0;
    var сумма = 0, и, т, н = м.проба.length;
    if (м.точно) {
      м.глаз.getFloatTimeDomainData(м.точно);
      for (и = 0; и < н; и++) сумма += м.точно[и] * м.точно[и];
    } else {
      м.глаз.getByteTimeDomainData(м.проба);
      for (и = 0; и < н; и++) { т = (м.проба[и] - 128) / 128; сумма += т * т; }
    }
    return Math.sqrt(сумма / н);
  }

  function серверомСнять() {
    неМерить();
    if (ПИШЕМ) {
      try { ПИШЕМ.ondataavailable = null; ПИШЕМ.onerror = null; ПИШЕМ.onstop = null; } catch (е) {}
      try { if (ПИШЕМ.state !== 'inactive') ПИШЕМ.stop(); } catch (е) {}
      ПИШЕМ = null;
    }
    if (СЕРВЕРОМ) {
      СЕРВЕРОМ = false;
      слушает = false;
      try { if (CW.медиаОтдать) CW.медиаОтдать('голос'); } catch (е) {}
      сказатьВсем();
    }
  }

  /* Браузерное распознавание не завелось - пробуем серверный слух.
     Зовётся и когда его нет вовсе, и когда оно отказало. */
  /* ── БРАУЗЕР НЕ СЛЫШИТ - СЛУШАЕТ СЕРВЕР. v=1341 ──
     Анна: «захожу в ленту, говорю чаты, захожу в чаты, говорю группы - и
     обрывается». После перехода телефон ведёт себя по-разному: отказывает
     в распознавании, молчит, раз за разом обрывает его или на секунду не
     отдаёт микрофон прежней страницы. Любая из этих бед раньше гасила
     помощника насовсем. Теперь все они ведут сюда, а микрофон просим
     несколько раз. Гаснем, только если его и правда запретили. */
  var ЖДЁМСЕРВЕР = false, НЕЗАВЕЛОСЬ = 0, ПОЧЕМУНЕТ = '';
  var СНОВА = [600, 1200, 2000];      /* через сколько просим микрофон ещё раз, мс */
  /* Браузер отказал на прошлой странице - откажет и на этой. Помним до
     следующего нажатия и сразу идём к серверу: лишняя попытка отнимает
     секунды и сама мешает микрофону. */
  var ПОСЕРВЕРУ = 'cw_голос-сервером';
  function поСерверу(да) {
    try {
      if (да === undefined) return окно.sessionStorage.getItem(ПОСЕРВЕРУ) === '1';
      if (да) окно.sessionStorage.setItem(ПОСЕРВЕРУ, '1');
      else окно.sessionStorage.removeItem(ПОСЕРВЕРУ);
    } catch (е) {}
    return !!да;
  }
  /* ── НА АЙФОНЕ СЛУШАЕТ ТОЛЬКО СЕРВЕР. v=1356 ──
     Анна: «в ленте как всегда проблема первоначальная». Это ошибка самого
     Safari (bugs.webkit.org 321436): стоит на странице сыграть ролику, и его
     распознавание глохнет. Оно говорит «начал», микрофон горит, а слов нет,
     ошибок тоже, и новые страницы не лечат. Запись микрофона этим не болеет,
     но рядом с распознаванием глохнет и она, поэтому его не заводим вовсе.
     Браузером слушаем только без ключа (сервер гостя не примет) и там, где
     сервер слушать не умеет. */
  var БРАУЗЕРОМ = false;
  function вошёл() {
    try { return !!окно.localStorage.getItem('cw_access_token'); } catch (е) { return false; }
  }

  var ЖДЁМКАСАНИЯ = false, ОГЛОХ = false;
  документ.addEventListener('click', function () {
    if (!ЖДЁМКАСАНИЯ || !хотим) return;
    /* Нажали точку голоса - она сама всё решит, поэтому после неё. */
    setTimeout(function () {
      if (!ЖДЁМКАСАНИЯ || !хотим) return;
      ЖДЁМКАСАНИЯ = false; САМ = false;
      поСерверу(false); запустить();
    }, 0);
  }, true);
  function занятДругим() { return УСТУПИЛИ; }

  function отказали(насовсем) {
    if (ЖДЁМСЕРВЕР || СЕРВЕРОМ) return;
    ЖДЁМСЕРВЕР = true; НЕЗАВЕЛОСЬ = 0; ПОЧЕМУНЕТ = '';
    function проба(раз) {
      return серверМожет().then(function (может) {
        if (!хотим || занятДругим()) return false;
        return может ? серверомЗавести() : false;
      }).then(function (вышло) {
        if (вышло || !хотим || занятДругим() || СЕРВЕРМОЖЕТ === false || раз >= СНОВА.length) return вышло;
        return new Promise(function (дальше) { setTimeout(дальше, СНОВА[раз]); })
          .then(function () { return хотим ? проба(раз + 1) : false; });
      });
    }
    проба(0).catch(function () { return false; }).then(function (вышло) {
      ЖДЁМСЕРВЕР = false;
      if (!хотим) { серверомСнять(); музыке(false); return; }   /* выключили, пока ждали */
      if (вышло) {
        /* Без подписи «Слушаю через сервер»: на айфоне она выскакивала после
           каждого перехода и выглядела как поломка. v=1350 */
        if (насовсем) поСерверу(true);
        return;
      }
      if (слушает || занятДругим()) return;
      /* Сервер слушать не умеет: остаётся браузер. Запрет - гаснем, а
         сбой - нет, сторож попробует снова. */
      if (СЕРВЕРМОЖЕТ === false) {
        поСерверу(false);
        if (!БРАУЗЕРОМ && Распознавание()) { БРАУЗЕРОМ = true; запустить(); return; }
      }
      if (!(ПОЧЕМУНЕТ === 'NotAllowedError' || (насовсем && СЕРВЕРМОЖЕТ === false))) return;
      /* v=1343 · Помощник пришёл с прошлой страницы, значит микрофон уже
         разрешали. Отказ здесь - «без касания не дам»: не гаснем, а берём
         его с первым касанием. */
      if (САМ) { ЖДЁМКАСАНИЯ = true; return; }
      хотим = false;
      пометить(false); поСерверу(false);
      музыке(false);
      говорить('Браузер не дал микрофон. Разреши его в настройках сайта');
      сказатьВсем();
    });
  }

  /* Три сбоя подряд без единого слова: дальше слушает сервер. */
  function неЗавелось() { if (++НЕЗАВЕЛОСЬ >= 3) отказали(); }

  function серверомПопробовать() {
    if (!хотим || СЕРВЕРОМ) return;
    серверМожет().then(function (может) {
      if (!может || !хотим || СЕРВЕРОМ) return;
      серверомЗавести();
    });
  }

  CW.голос.серверомИдёт = function () { return СЕРВЕРОМ; };

  function запустить() {
    /* Микрофон отдан звонку или записи: сторож ниже не должен поднимать
       слух посреди разговора. Вернёт его «продолжить». v=1335 */
    if (УСТУПИЛИ) return;
    /* Песню останавливаем ДО микрофона: пока она звучит, айфон
       распознавание не заводит, и ждать его «начал» бесполезно. v=1335 */
    if (хотим) музыке(true);
    if (ЖДЁМСЕРВЕР || ЖДЁМКАСАНИЯ) return;
    var Р = Распознавание();
    /* Нет браузерного распознавания вовсе - сразу на сервер. */
    if (!Р && хотим) { серверомПопробовать(); return; }
    if (!Р || !хотим || слушает || поднимаем) return;
    if (!БРАУЗЕРОМ && вошёл()) { отказали(true); return; }
    /* Один поток на страницу, и ни одним больше: прежний снимаем до
       того, как завести новый. */
    снятьПоток();
    поднимаем = true;
    поднялиКогда = Date.now();
    слышалиКогда = Date.now();
    ЗВУКИДЁТ = false;
    try { рек = new Р(); } catch (е) { хотим = false; поднимаем = false; return; }

    рек.lang = CW.голос.язык();
    рек.continuous = true;          /* не по одной фразе, а подряд */
    /* Догадки на лету нужны не для красоты: короткое слово браузер
       иногда так и не объявляет окончательным, пока не услышит
       следующую фразу, и человек в это время молча ждёт. */
    рек.interimResults = true;
    рек.maxAlternatives = 5;

    рек.onstart = function () {
      слушает = true; поднимаем = false;
      музыке(true);
      слышалиКогда = Date.now();
      сказатьВсем();
    };

    /* Любой признак того, что поток жив. Сторож ниже смотрит на него. */
    рек.onaudiostart = function () { слышалиКогда = Date.now(); ЗВУКИДЁТ = true; };
    рек.onspeechstart = function () { слышалиКогда = Date.now(); ЗВУКИДЁТ = true; };

    рек.onresult = function (е) {
      слышалиКогда = Date.now(); НЕЗАВЕЛОСЬ = 0; ЗВУКИДЁТ = true;
      for (var i = е.resultIndex; i < е.results.length; i++) {
        var рез = е.results[i];
        var в = изВариантов(рез);
        if (!в.текст) continue;
        clearTimeout(ждёмФразу);
        /* v=1298 · «Открой чат» может продолжиться: «…с Машей». Такую
           догадку придерживаем: договорит — придёт длиннее, замолчит —
           сделаем как есть. */
        var терпим = рез.isFinal ? 0 : Math.max(
          CW.голос.письмо ? CW.голос.письмо.ждать(в.текст) : 0,
          CW.голос.поля ? CW.голос.поля.ждать(в.текст) : 0);
        if (рез.isFinal) выполнить(в.текст, i, в.все);
        else if (терпим) {
          показать(в.текст, false);
          придержать(в.текст, i, терпим, в.все);
        }
        else if (в.узнали) выполнить(в.текст, i);
        else показать(в.текст, false);   /* видно, что микрофон слышит */
      }
    };

    рек.onerror = function (е) {
      var код = (е && е.error) || '';
      if (код === 'not-allowed' || код === 'service-not-allowed') {
        /* Это и есть айфон после перехода: распознавание без нажатия
           не поднять. Микрофон при этом нам доступен, поэтому уходим
           на серверный слух, а не гасим всё насовсем. v=760. */
        отказали(true);
      } else if (код === 'network') {
        сСловарём(function () { показать('Сеть не отвечает: распознавание идёт через неё', true); });
        неЗавелось();
      } else if (код === 'aborted' || код === 'audio-capture') {
        неЗавелось();
      }
      /* Молчание и обрыв — не беда: поток поднимется ниже. */
      сказатьВсем();
    };

    рек.onend = function () {
      слушает = false; поднимаем = false;
      рек = null;                 /* этот поток кончился, ссылка пуста */
      /* Номера фраз у нового потока начинаются заново, а в «сделано»
         лежат номера прежнего. Без очистки первая же фраза могла
         совпасть номером со старой и быть принята за повтор. */
      сделано = {};
      сказатьВсем();
      /* Поднимаем почти сразу: за те доли секунды, что раньше выжидались,
         человек успевал начать говорить — и начало фразы пропадало. */
      if (хотим) setTimeout(function () { if (хотим && !ГОВОРИМ) запустить(); }, 60);
    };

    try { рек.start(); } catch (е) { поднимаем = false; }
  }

  /* Одна и та же фраза прилетает дважды: сперва догадкой, потом
     окончательным разбором. Делать её два раза нельзя — «закрой» закроет
     два окна. Браузер нумерует фразы, по номеру и считаем. */
  var ждёмФразу = null;
  function придержать(текст, номер, сколько, все) {
    ждёмФразу = setTimeout(function () { if (хотим) выполнить(текст, номер, все); }, сколько);
  }

  function выполнить(текст, номер, все) {
    if (глухо()) return;             /* v=929 · это мы сами себя слышим */
    /* v=1298 · Сообщение другу: свой разбор, раньше общего. Фразу с этим
       номером он мог уже взять с догадки — второй раз не берём. */
    var бралось = сделано[номер];
    if (бралось && бралось.к === 'письмо' && Date.now() - бралось.когда < 8000) return;
    /* v=1303 · Открыта форма или холст — сперва они: «отправь» и
       «отмена» там свои. */
    if (CW.голос.поля && CW.голос.поля.услышано(текст)) {
      сделано[номер] = { к: 'письмо', когда: Date.now() };
      return;
    }
    if (CW.голос.письмо && CW.голос.письмо.услышано(текст, function () {
      обычной(текст, номер);
    }, СЕРВЕРОМ, все)) {
      сделано[номер] = { к: 'письмо', когда: Date.now() };
      return;
    }
    обычной(текст, номер);
  }

  function обычной(текст, номер) {
    var к = CW.голос.разобрать(текст);
    if (!к) { показать(текст, false); return; }
    var было = сделано[номер];
    if (было && было.к === к.к && Date.now() - было.когда < 8000) return;
    сделано[номер] = { к: к.к, когда: Date.now() };
    показать(текст, false);
    /* Переход, который просит команда, придерживаем до конца ответа. */
    var куда = null, уйти = CW.уйти;
    if (CW.голос.вслух() && окно.speechSynthesis && уйти) {
      CW.уйти = function (а) { куда = а; };
    }
    var ответ;
    try { ответ = к.делать(); } finally { CW.уйти = уйти; }
    if (ответ) говорить(ответ, куда !== null ? function () { уйти(куда); } : null);
    else if (куда !== null) уйти(куда);
  }

  /* Сторож: бывает, что поток умер, а onend не пришёл — тогда микрофон
     горит, а не слышит ничего. Теперь он лечит все три беды сразу:
     поток не поднялся, поток кончился, поток жив но оглох. */
  setInterval(function () {
    if (!хотим) return;
    var теперь = Date.now();
    if (поднимаем && теперь - поднялиКогда > ПОДЪЁМ_НЕ_ДОЛЬШЕ) {
      поднимаем = false;         /* подъём не состоялся: слушает сервер */
      снятьПоток(); отказали(true); return;
    }
    /* Телефон сказал «начал», а микрофон так и не открыл. Судим по его же
       сигналу, а не по тишине: в «Ленте» человек молчит и смотрит, и это не
       поломка. v=1350 */
    if (слушает && !СЕРВЕРОМ && !ЗВУКИДЁТ && теперь - поднялиКогда > 6000) {
      слушает = false;
      снятьПоток();
      /* Включили нажатием, а слов нет: сперва сами делаем то, что делала
         Анна, - выключить и включить. Не помогло - слушает сервер. */
      if (!САМ) { САМ = true; запустить(); return; }
      ОГЛОХ = true;
      отказали(); return;
    }
    if (слушает && !СЕРВЕРОМ && теперь - слышалиКогда > ЖИВЫМ_НЕ_ДОЛЬШЕ) {
      слушает = false;
      снятьПоток();              /* оглохший поток снимаем сами */
    }
    /* Заговорил ролик или всплыло чужое окно - айфон глушит наш микрофон,
       а запись идёт дальше и пишет тишину. Берём микрофон заново. v=1343 */
    if (СЕРВЕРОМ && ДОРОЖКА) {
      var жива = ДОРОЖКА.readyState !== 'ended' && !ДОРОЖКА.muted;
      if (жива) МОЛЧИТ_С = 0;
      else if (!МОЛЧИТ_С) МОЛЧИТ_С = теперь;
      else { МОЛЧИТ_С = 0; серверомСнять(); }
    }
    if (!слушает && !поднимаем && !ГОВОРИМ) запустить();
  }, 3000);

  документ.addEventListener('visibilitychange', function () {
    if (документ.hidden && хотим) CW.голос.выключить(true, true);
  });
  окно.addEventListener('pagehide', function () {
    if (хотим) CW.голос.выключить(true, true);
  });

  /* Вернулись во вкладку, а микрофон был включён — поднимаем. */
  документ.addEventListener('visibilitychange', function () {
    if (!документ.hidden && !хотим && CW.голос.слушалРаньше() && !CW.голос.беда()) {
      CW.голос.включить();
      САМ = true;      /* подняла программа, а не нажатие */
    }
  });

  /* ── САМ ПОДНИМАЕТСЯ ПОСЛЕ ПЕРЕХОДА ──
     Файл приехал, а микрофон был включён до перехода — значит человек
     его не выключал, и ждать от него второго нажатия неправильно. */
  if (CW.голос.слушалРаньше() && !CW.голос.беда()) {
    setTimeout(function () {
      if (!хотим) { хотим = true; САМ = true; сделано = {}; запустить(); сказатьВсем(); }
    }, 300);
  } else музыке(false);      /* не поднимемся - песне ждать некого. v=1335 */

  /* ═════════════════════════════════════════════════════════════════════
     КТО СЛЕДИТ
     ═════════════════════════════════════════════════════════════════════ */
  var слушатели = [];
  CW.голос.следить = function (fn) {
    if (typeof fn !== 'function') return function () {};
    слушатели.push(fn);
    return function () {
      var и = слушатели.indexOf(fn);
      if (и >= 0) слушатели.splice(и, 1);
    };
  };
  function сказатьВсем() {
    слушатели.forEach(function (fn) { try { fn(); } catch (е) {} });
  }

  /* ═════════════════════════════════════════════════════════════════════
     КОМАНДЫ ИГРЫ, ФОРМ И ПЕРСОНАЖА

     Их добавляем, только если эти куски есть на странице: игра живёт в
     мире, и на ленте команда «взрыв» означала бы кнопку в пустоту.

     Слова здесь русские и английские. Писать «шестерёнку» на корейском,
     не зная корейского, я не стану: лучше честные два языка, чем
     двадцать, из которых восемнадцать наугад.
     ═════════════════════════════════════════════════════════════════════ */
  (function приделать() {

    /* ── ИГРА ЖИВЁТ В МИРЕ ──
       Список команд человек читает и в окне голоса, и на ленте — там
       кубов нет, двигать нечего. Молчать в ответ нельзя: команда есть в
       списке, значит она должна что-то сделать. Поэтому уводим в мир,
       где она и работает, и говорим об этом вслух. */
    function вМире(делать) {
      return function () {
        if (!CW.игра.естьМир()) {
          CW.уйти(CW.раздел('world'));
          return 'Это делается в мире: открываю мир';
        }
        return делать();
      };
    }

    if (CW.игра) {
      CW.голос.добавить({ к: 'playOn', раздел: 'Игра с кубами', имя: 'Включить игру',
        слова: { ru: ['включи игру', 'игра с куб', 'поиграем'], en: ['start game', 'play cubes'] },
        делать: вМире(function () { CW.игра.включить(); return 'Игра включена'; }) });

      CW.голос.добавить({ к: 'playOff', раздел: 'Игра с кубами', имя: 'Выключить игру',
        слова: { ru: ['выключи игру', 'хватит играть', 'останови кубы'], en: ['stop game'] },
        делать: вМире(function () { CW.игра.выключить(); return 'Игра выключена'; }) });

      CW.голос.добавить({ к: 'playGest', раздел: 'Игра с кубами', имя: 'Жесты рукой',
        слова: { ru: ['жесты', 'управление рукой', 'включи жесты'], en: ['gestures', 'hand control'] },
        делать: вМире(function () {
          CW.нужен('shared/жесты.js').then(function () {
            return CW.жесты(!CW.жестыИдут && CW.жестыИдут() ? false : true);
          });
          return 'Переключаю жесты';
        }) });

      var СЛОВА_ИГРЫ = {
        'бросок_влево':  { ru: ['брось влево', 'кинь влево', 'бросок влево'], en: ['throw left'] },
        'бросок_вправо': { ru: ['брось вправо', 'кинь вправо', 'бросок вправо'], en: ['throw right'] },
        'подбросить':    { ru: ['подбрось', 'подкинь', 'вверх кубы'], en: ['toss up'] },
        'уронить':       { ru: ['урони', 'сбрось', 'вниз кубы'], en: ['drop'] },
        'взрыв':         { ru: ['взорви', 'взрыв', 'бум'], en: ['explode', 'boom'] },
        'вихрь':         { ru: ['закрути', 'вихрь', 'воронк'], en: ['vortex', 'swirl'] },
        'хаос':          { ru: ['хаос', 'вразнос', 'перемешай'], en: ['chaos'] },
        'магнит':        { ru: ['магнит', 'собери кубы', 'к центру'], en: ['magnet'] },
        'невесомость':   { ru: ['невесомост', 'парите', 'плавайте'], en: ['zero gravity', 'float'] },
        'фейерверк':     { ru: ['фейерверк', 'салют'], en: ['fireworks'] },
        'заморозка':     { ru: ['заморозь', 'замри', 'стоп кубы'], en: ['freeze'] },
        'карусель':      { ru: ['карусель', 'по кругу'], en: ['carousel'] },
        'волна':         { ru: ['волна', 'волной'], en: ['wave'] },
        'хоровод':       { ru: ['хоровод', 'встаньте в круг'], en: ['round dance'] },
        'сальто':        { ru: ['сальто', 'кувырок'], en: ['flip'] },
        'прыжки':        { ru: ['прыжки', 'прыгайте', 'прыгай'], en: ['jump'] },
        'бумеранг':      { ru: ['бумеранг', 'туда обратно'], en: ['boomerang'] },
        'пузыри':        { ru: ['пузыри', 'всплывайте'], en: ['bubbles'] },
        'прилёт':        { ru: ['прилёт', 'прилет', 'издалека', 'налетай'], en: ['fly in'] },
        'домой':         { ru: ['по местам', 'верни кубы', 'на место'], en: ['go home', 'reset cubes'] }
      };
      CW.игра.ДЕЙСТВИЯ.forEach(function (д) {
        var с = СЛОВА_ИГРЫ[д.к];
        if (!с) return;
        CW.голос.добавить({ к: 'pl_' + д.к, раздел: 'Действия с кубами', имя: д.имя,
          слова: с,
          делать: вМире(function () { CW.игра.сделать(д.к); return д.имя; }) });
      });
    }

    if (CW.формы) {
      var СЛОВА_ФОРМ = {
        'куб':      { ru: ['форма куб', 'сделай куб', 'кубы'], en: ['cube shape'] },
        'кристалл': { ru: ['кристал'], en: ['crystal'] },
        'треуг':    { ru: ['треугольник', 'тетраэдр'], en: ['triangle', 'tetrahedron'] },
        'октаэдр':  { ru: ['октаэдр'], en: ['octahedron'] },
        'шар':      { ru: ['шар', 'круглые', 'сферы'], en: ['ball', 'sphere'] },
        'пирамида': { ru: ['пирамид'], en: ['pyramid'] },
        'призма':   { ru: ['призм'], en: ['prism'] },
        'цилиндр':  { ru: ['цилиндр'], en: ['cylinder'] },
        'конус':    { ru: ['конус'], en: ['cone'] },
        'звезда':   { ru: ['звезд', 'звёзд'], en: ['star'] },
        'икоса':    { ru: ['икосаэдр'], en: ['icosahedron'] },
        'алмаз':    { ru: ['алмаз', 'бриллиант'], en: ['diamond'] },
        'кольцо':   { ru: ['кольц', 'бублик'], en: ['ring', 'donut'] },
        'сердце':   { ru: ['сердц'], en: ['heart'] },
        'крест':    { ru: ['крест'], en: ['cross'] },
        'шестерня': { ru: ['шестерён', 'шестерен'], en: ['gear'] },
        'доллар':   { ru: ['доллар', 'монет'], en: ['dollar', 'coin'] },
        'евро':     { ru: ['евро'], en: ['euro'] },
        'юань':     { ru: ['юань', 'юани', 'китайск'], en: ['yuan'] },
        'биткоин':  { ru: ['биткоин', 'биткойн'], en: ['bitcoin', 'btc'] }
      };
      CW.формы.СПИСОК.forEach(function (ф) {
        var с = СЛОВА_ФОРМ[ф.к];
        if (!с) return;
        /* Имя идёт двумя кусками: «Форма: » и название фигуры. Каждый
           кусок переводится отдельно, склеивает их сл(). Строчную букву
           в названии больше не делаем: по-немецки существительное пишут
           с большой, и «Form: würfel» было бы ошибкой. */
        CW.голос.добавить({ к: 'sh_' + ф.к, раздел: 'Формы',
          имя: ['Форма: ', ф.имя],
          слова: с,
          делать: вМире(function () { CW.формы.поставить(ф.к); return ф.имя; }) });
      });
      CW.голос.добавить({ к: 'sh_mix', раздел: 'Формы', имя: 'Формы вразнобой',
        слова: { ru: ['вразнобой', 'разные формы', 'перемешай формы'], en: ['mixed shapes'] },
        делать: вМире(function () {
          var ид = ((CW.игра && CW.игра.тела()) || []).map(function (т) { return т.куб.id; });
          CW.формы.вразнобой(ид);
          return 'Вразнобой';
        }) });
    }

    if (CW.персонаж) {
      var СЛОВА_ГЕРОЕВ = {
        'кот':      { ru: ['кот', 'кошк', 'котик'], en: ['cat'] },
        'сосед':    { ru: ['сосед'], en: ['neighbour', 'neighbor'] },
        'пёс':      { ru: ['пёс', 'пес', 'собак'], en: ['dog'] },
        'робот':    { ru: ['робот'], en: ['robot'] },
        'призрак':  { ru: ['призрак', 'привидение'], en: ['ghost'] },
        'панда':    { ru: ['панда'], en: ['panda'] },
        'лягушка':  { ru: ['лягушк', 'жаб'], en: ['frog'] },
        'пришелец': { ru: ['пришелец', 'инопланетян'], en: ['alien'] },
        /* v=1212 · «Мой аватар» в «Персонаже» (v=1211). Слова длиннее, чем у
           команды шкафа «мой аватар», и самое длинное совпадение побеждает. */
        'аватар':   { ru:['аватар в центр','персонаж аватар','позови аватар','аватар танцуй'], en:['avatar character','call my avatar','avatar dance'], uk:['персонаж аватар','аватар у центр'], de:['avatar als figur','avatar tanzen'], fr:['avatar personnage','avatar danse'], es:['avatar personaje','avatar baila'], it:['avatar personaggio','avatar balla'], pt:['avatar personagem','avatar dança'], pl:['awatar postać','awatar tańcz'], tr:['avatar karakter','avatar dans'], ar:['الصورة الرمزية شخصية','أفاتار يرقص'], vi:['nhân vật avatar','avatar nhảy'], zh:['形象当角色','形象跳舞'], ja:['アバターをキャラに','アバターダンス'], ko:['아바타 캐릭터','아바타 춤'], hi:['अवतार किरदार','अवतार नाचो'],
                      nl:['avatar als figuur','avatar dans'], cs:['avatar jako postava','avatar tanči'], hu:['avatar karakter','avatar táncolj'], ro:['avatar personaj','avatar dansează'], bg:['аватар персонаж','аватар танцувай'], el:['avatar χαρακτήρας','avatar χόρεψε'], sv:['avatar som figur','avatar dansa'], nb:['avatar som figur','avatar dans'], da:['avatar som figur','avatar dans'], fi:['avatar hahmoksi','avatar tanssi'], id:['avatar jadi karakter','avatar menari'], zht:['形象當角色','形象跳舞'] }
      };
      CW.персонаж.СПИСОК.forEach(function (п) {
        var с = СЛОВА_ГЕРОЕВ[п.к];
        if (!с) return;
        CW.голос.добавить({ к: 'ch_' + п.к, раздел: 'Персонажи', имя: п.имя,
          слова: с,
          /* Не склейка «имя + тут»: на других языках порядок слов
             другой, и склейка оставила бы русское слово в ответе. */
          делать: вМире(function () {
            CW.персонаж.включить(п.к);
            return Т.с('{кто} тут', { кто: сл(п.имя) });
          }) });
      });
      CW.голос.добавить({ к: 'ch_off', раздел: 'Персонажи', имя: 'Убрать персонажа',
        слова: { ru: ['убери персонаж', 'выключи персонаж'], en: ['remove character'] },
        делать: вМире(function () { CW.персонаж.включить(null); return 'Персонаж убран'; }) });

      [['гладить', 'Погладить', { ru: ['погладь', 'погладить'], en: ['pet'] }],
       ['бить',    'Побить',    { ru: ['побей', 'ударь', 'стукни'], en: ['hit'] }],
       ['щекот',   'Пощекотать',{ ru: ['пощекоч', 'щекот'], en: ['tickle'] }]
      ].forEach(function (д) {
        CW.голос.добавить({ к: 'ch_' + д[0], раздел: 'Персонажи', имя: д[1],
          слова: д[2],
          делать: вМире(function () {
            if (!CW.персонаж.кто()) return 'Сначала включи персонажа';
            CW.персонаж.реакция(д[0]);
            return '';
          }) });
      });

      /* Свои действия человека — наравне с нашими: он сам написал, какой
         фразой их звать. */
      CW.персонаж.мои().forEach(function (д, и) {
        var фраза = String(д.команда || д.имя || '').trim();
        if (!фраза) return;
        CW.голос.добавить({ к: 'my_' + и, раздел: 'Свои действия', имя: д.имя,
          слова: { ru: [фраза], en: [фраза] },
          делать: вМире(function () { CW.персонаж.сделать(д.что); return д.имя; }) });
      });
    }
  })();

  /* ── СВОИ СЛОВА ──
     Названия команд и ответы вслух лежат отдельным набором
     (lang/voice-en.js и далее). Просит его сам этот файл, а не каждое
     окно: кто позвал голос, тот получит и слова к нему.

     Обещание лежит рядом, чтобы окно команд успело дождаться словаря
     перед первой отрисовкой: иначе список нарисуется русским, а через
     миг сменится переведённым, и это мигание видно. */
  CW.голос.слова = Promise.all([
    CW.довезти ? CW.довезти('voice') : null,
    /* v=1298 · сообщение другу голосом: чат по имени, текст, «отправь». */
    CW.нужен ? CW.нужен('shared/голос-письмо.js').catch(function () {}) : null,
    /* v=1303 · формы, холст и поиск голосом. */
    CW.нужен ? CW.нужен('shared/голос-поля.js').catch(function () {}) : null
  ]);

})(window, document);
