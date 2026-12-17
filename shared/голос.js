/* ═══════════════════════════════════════════════════════════════════════
   ГОЛОСОВОЙ ПОМОЩНИК.

   Нажал микрофон — и говоришь командами подряд, не нажимая кнопку перед
   каждой. Распознавание делает сам браузер.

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
   Так устроено их распознавание, и площадка на это не влияет. Поэтому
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
    ['bg-BG', 'Болгарский',           'bg',  '🇧🇬', 'bg'],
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
  CW.голос.ЯЗЫКИ = ЯЗЫКИ.map(function (я) { return { код: я[0], имя: я[1], флаг: я[3] }; });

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
      слова: { ru:['избранн','заметки'], en:['saved messages','favourites','favorites'], uk:['обран','збережен'], de:['favoriten','gespeichert'], fr:['favoris','enregistré'], es:['favoritos','guardado'], it:['preferiti','salvati'], pt:['favoritos','salvos'], pl:['ulubion','zapisan'], tr:['favoriler','kaydedilen'], ar:['المفضلة','المحفوظات'], vi:['yêu thích','đã lưu'], zh:['收藏','已保存'], ja:['お気に入り','保存済み'], ko:['즐겨찾기','저장됨'], hi:['पसंदीदा','सहेजे'] },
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
      слова: { ru:['коллекци','вещи для аватар'], en:['collectibles','collections'], uk:['колекці'], de:['sammlerstücke','kollektionen'], fr:['collections'], es:['colecciones'], it:['collezionismo','collezioni'], pt:['coleções'], pl:['kolekcje'], tr:['koleksiyon'], ar:['مجموعات','المجموعات'], vi:['sưu tầm','bộ sưu tập'], zh:['收藏品','系列'], ja:['コレクション'], ko:['컬렉션'], hi:['संग्रह','कलेक्शन'],
               nl:['verzamelingen','collecties'], cs:['sbírky','kolekce'], hu:['gyűjtemények','kollekciók'], ro:['colecții','colectii'], bg:['колекции'], el:['συλλογές'], sv:['samlarobjekt','kollektioner'], nb:['samleobjekter','kolleksjoner'], da:['samleobjekter','kollektioner'], fi:['keräily','kokoelmat'], id:['koleksi'], zht:['收藏品','系列'] },
      делать: function () { CW.открыть('avatar', { раздел: 'коллекции' }); return 'Открываю коллекции'; } },
    { к: 'spirit', раздел: 'Окна', имя: 'Твой дух',
      слова: { ru:['мой дух','дух','форма духа','цвет духа'], en:['my spirit','spirit'], uk:['мій дух','дух'], de:['mein geist','geist'], fr:['mon esprit','esprit'], es:['mi espíritu','espíritu'], it:['mio spirito','spirito'], pt:['meu espírito','espírito'], pl:['mój duch','duch'], tr:['ruhum','ruh'], ar:['روحي','الروح','روح'], vi:['linh hồn'], zh:['我的灵魂','灵魂'], ja:['スピリット'], ko:['영혼','스피릿'], hi:['आत्मा','स्पिरिट'],
               nl:['mijn geest','geest'], cs:['můj duch','duch'], hu:['szellemem','szellem'], ro:['spiritul meu','spirit'], bg:['моят дух','дух'], el:['πνεύμα'], sv:['min ande','ande'], nb:['min ånd','ånd'], da:['min ånd','ånd'], fi:['oma henki','henki'], id:['roh saya','roh'], zht:['我的靈魂','靈魂'] },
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

  /* Другие куски добавляют свои команды сюда: игра, формы, персонаж.
     Слова у них русские и английские: своих слов для «вихря» и
     «хоровода» на тридцати трёх языках никто не писал. Но название
     команды переведено (lang/voice-<язык>.js), а название — это тоже
     фраза, которую человек скажет вслух. Поэтому см. словаДля(). */
  CW.голос.добавить = function (к) {
    if (!к || !к.к || typeof к.делать !== 'function') return false;
    for (var i = 0; i < КОМАНДЫ.length; i++) {
      if (КОМАНДЫ[i].к === к.к) { КОМАНДЫ[i] = к; сказатьВсем(); return true; }
    }
    КОМАНДЫ.push(к);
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
    return String(т || '').toLowerCase().replace(/ё/g, 'е').replace(/[. !?;:]/g, ' ').trim();
  }

  /* ── СЛОВО ИЩЕМ СЛОВОМ, А НЕ КУСКОМ СТРОКИ ────────────────────────
     v=760. Замерено на стенде: «включи музыку» открывало МАГАЗИН
     КЛЮЧЕЙ, потому что в слове «вКЛЮЧИ» сидит «ключи». Начало слова
     команды должно совпасть с началом слова в сказанном; конец
     свободен, слова у нас записаны основами («лент», «оформлен»). */
  var ИЕРОГЛИФ = /[\u3040-\u30ff\u3400-\u9fff\uf900-\ufaff]/;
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
      и = т.indexOf(ф, и + 1);
    }
    return false;
  }

  CW.голос.разобрать = function (текст) {
    var т = ровно(текст);
    if (!т) return null;
    var я = короткий(CW.голос.язык());
    var лучший = null, длина = 0;

    /* Сперва в выбранном языке — своими словами и переведённым
       названием, как в списке на экране. Не нашлось — английский и
       русский: человек мог сказать «stop» при русском распознавании, и
       это понятно. */
    [я, 'en', 'ru'].forEach(function (яз, шаг) {
      if (лучший && шаг) return;
      КОМАНДЫ.forEach(function (к) {
        var слова = шаг ? ((к.слова && к.слова[яз]) || []) : словаДля(к, яз);
        слова.forEach(function (с) {
          var ф = ровно(с);
          if (ф.length > длина && естьСловом(т, ф)) { длина = ф.length; лучший = к; }
        });
      });
    });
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
        музыке(false);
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
    хотим = true;
    пометить(true);
    сделано = {};
    запустить();
    сСловарём(function () { показать('Слушаю. Скажи команду из списка', true); });
    сказатьВсем();
    return true;
  };

  CW.голос.выключить = function (молча, напереход) {
    хотим = false; поднимаем = false;
    серверомСнять();
    музыке(false);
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
    var первый = '';
    for (var i = 0; i < сколько; i++) {
      var т = '';
      try { т = (рез[i] && рез[i].transcript) || ''; } catch (е) {}
      т = т.trim();
      if (!т) continue;
      if (!первый) первый = т;
      if (CW.голос.разобрать(т)) return { текст: т, узнали: true };
    }
    return { текст: первый, узнали: false };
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
      if (!CW.нужен) return;
      CW.нужен('shared/музыка.js').then(function () {
        if (CW.музыка && CW.музыка.уступить) CW.музыка.уступить('голос');
      }).catch(function () {});
      return;
    }
    if (CW.музыка && CW.музыка.вернуть) {
      try { CW.музыка.вернуть('голос'); } catch (е) {}
    }
  }

  var ПИШЕМ = null;          /* MediaRecorder */
  var ПИШЕМКУСОК = 4000;     /* длина куска, мс */
  var СЕРВЕРОМ = false;      /* слушаем через сервер прямо сейчас */
  var СЕРВЕРМОЖЕТ = null;    /* умеет ли площадка расшифровывать: null пока не спросили */

  function серверМожет() {
    if (СЕРВЕРМОЖЕТ !== null) return Promise.resolve(СЕРВЕРМОЖЕТ);
    if (!CW.спросить) return Promise.resolve(false);
    return CW.спросить('/voice/ready', { тихо: true, сроком: 6000 })
      .then(function (о) { СЕРВЕРМОЖЕТ = !!(о && о.ready); return СЕРВЕРМОЖЕТ; })
      .catch(function () { СЕРВЕРМОЖЕТ = false; return false; });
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
        з.ondataavailable = function (с) { if (с.data && с.data.size) части.push(с.data); };
        з.onstop = function () {
          if (!СЕРВЕРОМ || ПИШЕМ !== з) return;
          var вид = з.mimeType || тип || 'audio/webm';
          /* Кусок, на который попал наш собственный ответ, не шлём. */
          var нашГолос = РЕЧЕЙ !== речейБыло || глухо() || началиКогда < ТИХО_ДО;
          if (части.length && !нашГолос) кусокНаСервер(new окно.Blob(части, { type: вид }), вид);
          if (!кусокЗаписи()) серверомСнять();
        };
        з.onerror = function () { серверомСнять(); };
        try { з.start(); } catch (е) { return false; }
        ПИШЕМ = з;
        setTimeout(function () {
          try { if (ПИШЕМ === з && з.state !== 'inactive') з.stop(); } catch (е) {}
        }, ПИШЕМКУСОК);
        return true;
      }
      СЕРВЕРОМ = true;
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
    }).catch(function () { return false; });
  }

  function серверомСнять() {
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
  function серверомПопробовать() {
    if (!хотим || СЕРВЕРОМ) return;
    серверМожет().then(function (может) {
      if (!может || !хотим || СЕРВЕРОМ) return;
      серверомЗавести().then(function (вышло) {
        if (вышло) {
          сСловарём(function () { показать('Слушаю через сервер', true); });
        }
      });
    });
  }

  CW.голос.серверомИдёт = function () { return СЕРВЕРОМ; };

  function запустить() {
    var Р = Распознавание();
    /* Нет браузерного распознавания вовсе - сразу на сервер. */
    if (!Р && хотим) { серверомПопробовать(); return; }
    if (!Р || !хотим || слушает || поднимаем) return;
    /* Один поток на страницу, и ни одним больше: прежний снимаем до
       того, как завести новый. */
    снятьПоток();
    поднимаем = true;
    поднялиКогда = Date.now();
    слышалиКогда = Date.now();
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
    рек.onaudiostart = function () { слышалиКогда = Date.now(); };
    рек.onspeechstart = function () { слышалиКогда = Date.now(); };

    рек.onresult = function (е) {
      слышалиКогда = Date.now();
      for (var i = е.resultIndex; i < е.results.length; i++) {
        var рез = е.results[i];
        var в = изВариантов(рез);
        if (!в.текст) continue;
        if (рез.isFinal) выполнить(в.текст, i);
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
        серверомПопробовать();
        if (!СЕРВЕРМОЖЕТ) {
          хотим = false;
          говорить('Браузер не дал микрофон. Разреши его в настройках сайта');
        }
      } else if (код === 'network') {
        сСловарём(function () { показать('Сеть не отвечает: распознавание идёт через неё', true); });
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
  function выполнить(текст, номер) {
    if (глухо()) return;             /* v=929 · это мы сами себя слышим */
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
      поднимаем = false;         /* подъём не состоялся, пробуем заново */
    }
    if (слушает && теперь - слышалиКогда > ЖИВЫМ_НЕ_ДОЛЬШЕ) {
      слушает = false;
      снятьПоток();              /* оглохший поток снимаем сами */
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
    }
  });

  /* ── САМ ПОДНИМАЕТСЯ ПОСЛЕ ПЕРЕХОДА ──
     Файл приехал, а микрофон был включён до перехода — значит человек
     его не выключал, и ждать от него второго нажатия неправильно. */
  if (CW.голос.слушалРаньше() && !CW.голос.беда()) {
    setTimeout(function () {
      if (!хотим) { хотим = true; сделано = {}; запустить(); сказатьВсем(); }
    }, 300);
  }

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
  CW.голос.слова = (CW.довезти ? CW.довезти('voice') : Promise.resolve());

})(window, document);
