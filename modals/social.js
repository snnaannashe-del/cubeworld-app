/* ═══════════════════════════════════════════════════════════════════════
   СОЦСЕТИ: чужие площадки прямо в кубе.

       CW.открыть('social');

   Анна: «нажимаем иконку, меню телеграм и ютуб, нажимаю на ютуб, ввожу
   ссылку группы и всё, я смотрю дальше с куба эту группу постоянно».
   Потом добавились остальные площадки и Forbes.

   Два шага, и оба в одном окне:

       1. Сетка площадок.  Нажал — открылась площадка.
       2. Площадка.        Сверху её каналы кнопками, последней «+».
                           Ниже — то, что в выбранном канале.

   ── ЧТО УМЕЕТ КАЖДАЯ ───────────────────────────────────────────────
   Лента (сервер читает её сам, см. social.py в бэкенде):
       Telegram, YouTube, Reddit, Rutube, GitHub, RSS, Forbes.
   Рамка (площадка сама показывает свой плеер или пост по ссылке):
       Twitch, TikTok, Instagram, X, Spotify, SoundCloud, VK.
   Писать из куба можно только в свои каналы Telegram: туда админом
   добавляется бот CubeWorld. Остальное — просмотр.

   Закрытые каналы не поддерживаются нарочно: Анна сказала, что они ей
   не нужны.

   ── ГДЕ ЖИВЁТ СПИСОК КАНАЛОВ ────────────────────────────────────────
   В личных настройках на сервере (/me/prefs, ключ «соцсети») и копией
   в браузере. Так он едет на другое устройство вместе с человеком.
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('social', function (данные) {
  'use strict';

  var КЛЮЧ = 'соцсети';

  /* лента: сервер отдаёт записи. рамка: показываем чужой плеер. */
  var ПЛОЩАДКИ = [
    { к: 'telegram',   имя: 'Telegram',   цвет: '#2AABEE', вид: 'лента',
      пример: 't.me/durov' },
    { к: 'youtube',    имя: 'YouTube',    цвет: '#FF0033', вид: 'лента',
      пример: 'youtube.com/@channel' },
    { к: 'twitch',     имя: 'Twitch',     цвет: '#9146FF', вид: 'рамка',
      пример: 'twitch.tv/name' },
    { к: 'tiktok',     имя: 'TikTok',     цвет: '#25F4EE', вид: 'рамка',
      пример: 'tiktok.com/@user' },
    { к: 'instagram',  имя: 'Instagram',  цвет: '#E1306C', вид: 'рамка',
      пример: 'instagram.com/p/…' },
    { к: 'x',          имя: 'X',          цвет: '#E7E9EA', вид: 'рамка',
      пример: 'x.com/user/status/…' },
    { к: 'reddit',     имя: 'Reddit',     цвет: '#FF4500', вид: 'лента',
      пример: 'reddit.com/r/programming' },
    { к: 'spotify',    имя: 'Spotify',    цвет: '#1DB954', вид: 'рамка',
      пример: 'open.spotify.com/playlist/…' },
    { к: 'soundcloud', имя: 'SoundCloud', цвет: '#FF5500', вид: 'рамка',
      пример: 'soundcloud.com/artist/track' },
    { к: 'vk',         имя: 'VK',         цвет: '#0077FF', вид: 'рамка',
      пример: 'vk.com/video-1_2' },
    { к: 'rutube',     имя: 'Rutube',     цвет: '#00A1E7', вид: 'лента',
      пример: 'rutube.ru/channel/123/' },
    { к: 'rss',        имя: 'RSS',        цвет: '#F99000', вид: 'лента',
      пример: 'site.com/feed' },
    { к: 'github',     имя: 'GitHub',     цвет: '#C9D1D9', вид: 'лента',
      пример: 'github.com/owner/repo' },
    /* v=1134 · ещё девять площадок, просмотр. Лента — через общий RSS
       сервера (адрес ленты строим здесь, в ленте()), рамка — их плеер. */
    { к: 'bluesky',    имя: 'Bluesky',    цвет: '#1185FE', вид: 'лента',
      пример: 'bsky.app/profile/name.bsky.social' },
    { к: 'mastodon',   имя: 'Mastodon',   цвет: '#6364FF', вид: 'лента',
      пример: 'mastodon.social/@user' },
    { к: 'threads',    имя: 'Threads',    цвет: '#E7E9EA', вид: 'рамка',
      пример: 'threads.net/@user/post/…' },
    { к: 'pinterest',  имя: 'Pinterest',  цвет: '#E60023', вид: 'лента',
      пример: 'pinterest.com/user/board' },
    { к: 'linkedin',   имя: 'LinkedIn',   цвет: '#0A66C2', вид: 'рамка',
      пример: 'linkedin.com/posts/…-activity-…' },
    { к: 'ok',         имя: 'OK',         цвет: '#EE8208', вид: 'рамка',
      пример: 'ok.ru/video/123' },
    { к: 'bilibili',   имя: 'Bilibili',   цвет: '#00AEEC', вид: 'рамка',
      пример: 'bilibili.com/video/BV…' },
    { к: 'naver',      имя: 'Naver Blog', цвет: '#03C75A', вид: 'лента',
      пример: 'blog.naver.com/id' },
    { к: 'kick',       имя: 'Kick',       цвет: '#53FC18', вид: 'рамка',
      пример: 'kick.com/name' },
    { к: 'forbes',     имя: 'Forbes',     цвет: '#E5E5E5', вид: 'лента',
      пример: '', сразу: true }
  ];

  var СПИСОК = читать();          /* { telegram: [{src, title}], … } */
  var мои = null;                 /* привязанные каналы Telegram */
  var бот = '';

  /* ── ОКНО ЖИВЁТ МЕЖДУ СТРАНИЦАМИ (v=1144) ──
     Анна: «сделать всё такое же как на стриме, можно переходить между
     страницами, и если играла музыка на ютубе — не оборвалась».
     Как у эфира (shared/эфир.js): окно пишет себя в память вкладки
     (sessionStorage «cw_соцсети»), и следующая страница открывает его
     заново — на той же площадке, том же канале, свёрнутым на том же
     месте. Ролик YouTube продолжается с той секунды, где был: время
     нам сообщает сам плеер (enablejsapi). Закрыл окно — память стёрта. */
  var ПАМЯТЬ = 'cw_соцсети';
  function память() {
    try { return JSON.parse(sessionStorage.getItem(ПАМЯТЬ) || 'null'); } catch (е) { return null; }
  }
  function помнить(что) {
    try {
      var з = память() || {};
      for (var к in что) if (Object.prototype.hasOwnProperty.call(что, к)) з[к] = что[к];
      з.открыто = 1;
      sessionStorage.setItem(ПАМЯТЬ, JSON.stringify(з));
    } catch (е) {}
  }
  var былое = (данные && данные.вернуть) || память();
  if (!былое || !былое.открыто) былое = null;

  var М = CW.модалка({ имя: 'соцсети', знак: 'глобус', заголовок: Т('Соцсети'),
    при_закрытии: function () {
      try { sessionStorage.removeItem(ПАМЯТЬ); } catch (е) {}
    } });
  М.открыть();
  /* Что показать первым — в самом конце файла: там уже заведены все
     переменные окна (свёрнуто, кубик, плеер), а var выше их сбросил бы. */

  CW.спросить('/me/prefs?keys=' + encodeURIComponent(КЛЮЧ), { тихо: true })
    .then(function (д) {
      var с = д && д.prefs && д.prefs[КЛЮЧ] && д.prefs[КЛЮЧ].v;
      if (!с) return;
      try { var о = JSON.parse(с); if (о && typeof о === 'object') { СПИСОК = о; вБраузер(); } } catch (е) {}
      if (М.тело.querySelector('.сс-сетка')) сетка();
    }).catch(function () {});

  /* ── хранение ── */
  function читать() {
    try { return JSON.parse(localStorage.getItem('cw-' + КЛЮЧ) || '{}') || {}; }
    catch (е) { return {}; }
  }
  function вБраузер() {
    try { localStorage.setItem('cw-' + КЛЮЧ, JSON.stringify(СПИСОК)); } catch (е) {}
  }
  function сохранить() {
    вБраузер();
    var т = {};
    т[КЛЮЧ] = { v: JSON.stringify(СПИСОК), t: Date.now() };
    CW.спросить('/me/prefs', { способ: 'POST', тело: { prefs: т }, тихо: true })
      .catch(function () {});
  }

  function э(тег, класс, текст) {
    var у = document.createElement(тег);
    if (класс) у.className = класс;
    if (текст != null) у.textContent = текст;
    return у;
  }

  /* ═════════════ СВЕРНУТЬ / РАЗВЕРНУТЬ (v=1134) ═════════════
     Анна: «как стримы сворачиваются и разворачиваются». Свёрнутое окно
     — одна шапка в углу экрана поверх мира: ролик или лента не
     пропадают, страница под ними снова жмётся. Нажатие по шапке
     разворачивает обратно. Классы те же, что у эфира (.свёрнут). */
  var свёрнуто = false;

  function шапка(ш) {
    ш.кнопки = [{ имя: 'свернуть', зн: свёрнуто ? 'развернуть' : 'свернуть',
                  подсказка: Т(свёрнуто ? 'Развернуть' : 'Свернуть'),
                  делать: function () { свернуть(!свёрнуто); } }];
    ш.нажатие = function () { if (свёрнуто) свернуть(false); };
    М.шапку(ш);
  }

  /* v=1136 · Анна: «я говорил сделать как в стрим». Свёрнутое окно —
     тот же кубик 92 на 92, что у эфира: стрелка слева вверху, круг
     посередине, внизу подпись. Нажал на кубик — окно развернулось. */
  var кубик = null;
  function завестиКубик() {
    if (кубик) return кубик;
    кубик = э('button', 'сс-кубик');
    кубик.type = 'button';
    кубик.title = Т('Развернуть');
    кубик.innerHTML = '<span class="сс-кубик-стрелка">' + CW.рисунок('M6.5 9.5 12 15l5.5-5.5') + '</span>'
      + '<span class="сс-кубик-лицо">' + CW.значок('глобус') + '</span>'
      + '<span class="сс-кубик-имя"></span>';
    М.окно.appendChild(кубик);
    тащитьКубик(кубик);
    return кубик;
  }

  /* ── КУБИК ДВИГАЕТСЯ ПАЛЬЦЕМ И МЫШЬЮ (v=1138) ──
     Анна: «кнопка должна двигаться на всех устройствах, посмотри как в
     стрим». Это то же, что у эфира (modals/live.js, перетаскивание):
     нажали и повели дальше четырёх точек — едем сдвигом (transform),
     отпустили — записали left и top один раз и запомнили место.
     Нажали и не повели — окно разворачивается. */
  var МЕСТО = 'cw-соцсети-место';

  function поставитьТуда(x, y) {
    М.окно.classList.add('перенесён');
    М.окно.style.left = x + 'px';
    М.окно.style.top = y + 'px';
  }

  function тащитьКубик(узел) {
    var тащим = false, ехало = false;
    var сдвигX = 0, сдвигY = 0, взялиX = 0, взялиY = 0;
    var начX = 0, начY = 0, ш = 0, в = 0, кудаX = 0, кудаY = 0;

    узел.addEventListener('pointerdown', function (е) {
      if (!свёрнуто) return;
      var р = М.окно.getBoundingClientRect();
      сдвигX = е.clientX - р.left; сдвигY = е.clientY - р.top;
      взялиX = е.clientX; взялиY = е.clientY; ехало = false;
      начX = р.left; начY = р.top; ш = р.width; в = р.height;
      тащим = true;
      М.окно.classList.add('тащим');
      try { узел.setPointerCapture(е.pointerId); } catch (ошб) {}
      е.preventDefault();
    });

    function ведём(е) {
      if (!тащим) return;
      if (!ехало && Math.abs(е.clientX - взялиX) + Math.abs(е.clientY - взялиY) < 4) return;
      if (!ехало) { ехало = true; поставитьТуда(начX, начY); }
      кудаX = Math.min(Math.max(6, е.clientX - сдвигX), innerWidth - ш - 6);
      кудаY = Math.min(Math.max(6, е.clientY - сдвигY), innerHeight - в - 6);
      М.окно.style.transform = 'translate3d(' + (кудаX - начX) + 'px,' + (кудаY - начY) + 'px,0)';
    }
    document.addEventListener('pointermove', ведём);
    if ('onpointerrawupdate' in window) document.addEventListener('pointerrawupdate', ведём);

    function отпустили() {
      if (!тащим) return;
      тащим = false;
      М.окно.classList.remove('тащим');
      if (!ехало) { свернуть(false); return; }
      М.окно.style.transform = '';
      поставитьТуда(кудаX, кудаY);
      try { localStorage.setItem(МЕСТО, JSON.stringify({ x: Math.round(кудаX), y: Math.round(кудаY) })); } catch (е) {}
    }
    document.addEventListener('pointerup', отпустили);
    document.addEventListener('pointercancel', function () {
      if (!тащим) return;
      if (!ехало) { тащим = false; М.окно.classList.remove('тащим'); return; }
      отпустили();
    });
  }

  function свернуть(надо) {
    var подложка = М.тело.closest ? М.тело.closest('.ок-подложка') : null;
    if (!подложка) return;
    свёрнуто = !!надо;
    if (свёрнуто) {
      var имя = М.шапка.querySelector('.ок-имя b');
      завестиКубик().querySelector('.сс-кубик-имя').textContent = имя ? имя.textContent : '';
    }
    помнить({ свёрнут: свёрнуто ? 1 : 0 });
    подложка.classList.toggle('свёрнут', свёрнуто);
    подложка.classList.toggle('сс-свёрнут', свёрнуто);
    /* Развернули — окно встаёт на своё место посередине; свернули —
       кубик возвращается туда, куда его утащили в прошлый раз. */
    М.окно.style.transform = '';
    if (!свёрнуто) {
      М.окно.classList.remove('перенесён');
      М.окно.style.left = ''; М.окно.style.top = '';
    } else {
      var где = null;
      try { где = JSON.parse(localStorage.getItem(МЕСТО) || 'null'); } catch (е) {}
      if (где && где.x != null && где.y != null) {
        поставитьТуда(Math.min(Math.max(6, Number(где.x)), innerWidth - 98),
                      Math.min(Math.max(6, Number(где.y)), innerHeight - 98));
      }
    }
    var б = М.кнопки && М.кнопки['свернуть'];
    if (б) {
      б.innerHTML = CW.значок(свёрнуто ? 'развернуть' : 'свернуть');
      б.title = Т(свёрнуто ? 'Развернуть' : 'Свернуть');
    }
  }

  /* ═════════════ ШАГ 1. СЕТКА ПЛОЩАДОК ═════════════ */
  function сетка() {
    помнить({ п: null, номер: null, видео: null, t: 0 });
    шапка({ знак: 'глобус', заголовок: Т('Соцсети'), подзаголовок: '' });
    М.тело.innerHTML = '';
    /* v=1134 · Анна: короткое описание над площадками. */
    М.тело.appendChild(э('div', 'сс-описание',
      Т('Подключай любые виджеты со своими социальными сетями и смотри только свой контент без рекламы.')));
    var с = э('div', 'сс-сетка');
    ПЛОЩАДКИ.forEach(function (п) {
      var б = э('button', 'сс-плитка');
      б.type = 'button';
      var буква = э('span', 'сс-буква', п.имя.charAt(0));
      буква.style.color = п.цвет;
      буква.style.borderColor = п.цвет;
      б.appendChild(буква);
      б.appendChild(э('span', 'сс-имя', п.имя));
      var сколько = (СПИСОК[п.к] || []).length;
      if (заперто(п)) { б.classList.add('сс-заперто'); б.appendChild(э('span', 'сс-замок', '🔒')); }
      else if (сколько) б.appendChild(э('span', 'сс-счёт', String(сколько)));
      б.onclick = function () { площадка(п); };
      с.appendChild(б);
    });
    М.тело.appendChild(с);
  }

  /* ── ТАРИФ (v=1167) ──
     Анна: «ТГ, ВК, ЮТУБ, Инста бесплатно, полный список Сильвер и Голд».
     На Випе открыты четыре площадки, остальные стоят с замком и ведут к
     тарифам. Сервер держит то же правило для лент (/social/feed), так
     что замок здесь не единственный. Пока профиль не приехал, тариф не
     знаем и не запираем: платный не должен видеть замок зря. */
  var БЕСПЛАТНО = { instagram: 1, telegram: 1, vk: 1, youtube: 1 };
  function заперто(п) {
    if (БЕСПЛАТНО[п.к]) return false;
    var я = CW.ясныйЯ && CW.ясныйЯ();
    if (!я) return false;
    return String(я.plan || 'free').toLowerCase() === 'free';
  }
  function замок() {
    var к = э('div', 'сс-пусто');
    к.appendChild(э('div', '', Т('Эта площадка открыта на Сильвере и Голде. На Випе бесплатно: Instagram, Telegram, VK и YouTube.')));
    var б = э('button', 'кнопка главная', Т('Выбрать тариф'));
    б.type = 'button';
    б.onclick = function () { if (CW.открыть) CW.открыть('premium'); };
    к.appendChild(б);
    М.тело.appendChild(к);
  }

  if (CW.кто && !(CW.ясныйЯ && CW.ясныйЯ())) {
    CW.кто().then(function () {
      if (М.тело.querySelector('.сс-сетка')) сетка();
    }).catch(function () {});
  }

  /* ═════════════ ШАГ 2. ПЛОЩАДКА ═════════════ */
  function площадка(п, выбрать) {
    помнить({ п: п.к, номер: выбрать || 0, видео: null, t: 0 });
    шапка({ знак: 'глобус', заголовок: п.имя, подзаголовок: '',
              назад: сетка });
    М.тело.innerHTML = '';

    if (заперто(п)) { замок(); return; }

    if (п.сразу) {                       /* Forbes: ссылка не нужна */
      var куда = э('div', 'сс-вид');
      М.тело.appendChild(куда);
      лента(п, '', куда);
      return;
    }

    if (п.к === 'telegram' && !мои) {
      узнатьМои().then(function () { if (слитьМои()) площадка(п, выбрать); });
    }
    var каналы = СПИСОК[п.к] || [];
    var ряд = э('div', 'сс-каналы');
    М.тело.appendChild(ряд);
    var вид = э('div', 'сс-вид');
    М.тело.appendChild(вид);

    var номер = выбрать != null ? выбрать : 0;
    каналы.forEach(function (к, i) {
      var б = э('button', 'сс-канал' + (i === номер ? ' горит' : ''));
      б.type = 'button';
      б.title = к.src;
      б.appendChild(э('span', 'сс-канал-имя', к.title || к.src));
      /* v=1140 · Анна: строчек под каналом не надо. «Убрать из списка»
         переехало крестиком на сам выбранный канал. */
      if (i === номер) {
        var крест = э('span', 'сс-канал-крест');
        крест.innerHTML = CW.рисунок('M6 6 18 18M18 6 6 18');
        крест.title = Т('Убрать из списка');
        крест.onclick = function (е) {
          е.stopPropagation();
          каналы.splice(i, 1);
          СПИСОК[п.к] = каналы;
          сохранить();
          площадка(п, 0);
        };
        б.appendChild(крест);
      }
      б.onclick = function () { площадка(п, i); };
      ряд.appendChild(б);
    });
    var плюс = э('button', 'сс-канал сс-плюс');
    плюс.type = 'button';
    плюс.innerHTML = CW.значок('плюс');
    плюс.title = Т('Добавить канал');
    плюс.onclick = function () { добавить(п, вид); };
    ряд.appendChild(плюс);

    if (!каналы.length) { добавить(п, вид); return; }

    var к = каналы[номер] || каналы[0];

    if (п.вид === 'лента') лента(п, к.src, вид, к);
    else рамка(п, к.src, вид);
  }

  /* ── добавить канал по ссылке ── */
  function добавить(п, куда) {
    куда.innerHTML = '';
    var ф = э('form', 'сс-добавить');
    ф.appendChild(э('div', 'сс-подсказка', Т('Вставь ссылку')));
    var поле = э('input', 'поле-ввода');
    поле.type = 'url';
    поле.placeholder = п.пример;
    поле.autocomplete = 'off';
    ф.appendChild(поле);
    var ок = э('button', 'кнопка главная', Т('Добавить'));
    ок.type = 'submit';
    ф.appendChild(ок);
    if (п.к === 'telegram') {
      ф.appendChild(э('div', 'сс-мелко', Т('Только открытые каналы')));
      var свой = э('button', 'кнопка', Т('Подключить свой канал'));
      свой.type = 'button';
      var место = э('div', 'сс-писать');
      свой.onclick = function () { подключить(место); };
      ф.appendChild(свой);
      ф.appendChild(место);
    }
    ф.onsubmit = function (е) {
      е.preventDefault();
      var src = (поле.value || '').trim();
      if (!src) { поле.focus(); return; }
      /* v=1136 · Ссылка-приглашение t.me/+… — это закрытый канал. По
         ссылке его не прочесть, зато можно подключить своим: сразу
         ведём туда, а не говорим «нужна публичная ссылка». */
      if (п.к === 'telegram' && /t(elegram)?\.me\/(\+|joinchat\/)/i.test(src)) {
        подключить(место);
        return;
      }
      var каналы = СПИСОК[п.к] = СПИСОК[п.к] || [];
      for (var i = 0; i < каналы.length; i++) {
        if (каналы[i].src === src) { площадка(п, i); return; }
      }
      if ((п.вид === 'рамка' && !рамкаАдрес(п.к, src))
          || (/^(bluesky|mastodon|pinterest|naver)$/.test(п.к) && !лентаАдрес(п.к, src))) {
        CW.сказать(Т('Ссылка не подходит'));
        return;
      }
      каналы.push({ src: src, title: подпись(п.к, src) });
      сохранить();
      площадка(п, каналы.length - 1);
    };
    куда.appendChild(ф);
    setTimeout(function () { поле.focus(); }, 50);
  }

  function подпись(к, src) {
    var с = String(src).replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/+$/, '');
    if (к === 'telegram' && /^id:/i.test(String(src))) return String(src);
    if (к === 'telegram') return '@' + с.replace(/^(t\.me|telegram\.me)\/(s\/)?/i, '').replace(/^@/, '').split(/[/?]/)[0];
    var ч = с.split(/[?#]/)[0].split('/');
    return (ч.length > 1 ? ч.slice(1).join('/') : ч[0]).slice(0, 32) || с.slice(0, 32);
  }

  /* ═════════════ ЛЕНТА ═════════════ */
  var последняя = null;            /* v=1150 · чтобы обновить ленту после поста */
  function лента(п, src, куда, канал) {
    последняя = [п, src, куда, канал];
    куда.innerHTML = '';
    CW.ждём(куда);
    var вид = п.к, откуда = src || '';
    var ч = лентаАдрес(п.к, откуда);
    if (ч) { вид = 'rss'; откуда = ч; }
    var путь = '/social/feed?kind=' + encodeURIComponent(вид) + '&src=' + encodeURIComponent(откуда);
    CW.спросить(путь).then(function (д) {
      куда.innerHTML = '';
      if (канал && д && д.title && канал.title !== д.title) {
        канал.title = д.title;
        сохранить();
        var кн = М.тело.querySelector('.сс-канал.горит .сс-канал-имя');
        if (кн) кн.textContent = д.title;
      }
      if (п.к === 'telegram') писать(д.handle || '', куда);
      var записи = (д && д.items) || [];
      if (!записи.length) {
        куда.appendChild(э('div', 'пусто-строка',
          /^id:/i.test(src || '') ? Т('Здесь появятся новые посты канала') : Т('Пока пусто')));
        return;
      }
      записи.forEach(function (з) { куда.appendChild(запись(п, з)); });
    }).catch(function (е) {
      куда.innerHTML = '';
      куда.appendChild(э('div', 'пусто-строка', Т((е && е.message) || 'Не открылось')));
      if (п.к === 'telegram') {
        var свой = э('button', 'кнопка главная', Т('Подключить свой канал'));
        свой.type = 'button';
        var место = э('div', 'сс-писать');
        свой.onclick = function () { подключить(место); };
        куда.appendChild(свой);
        куда.appendChild(место);
      }
    });
  }

  /* Площадки, у которых есть своя RSS-лента: адрес строим по ссылке. */
  function лентаАдрес(к, src) {
    var с = String(src || '').trim(), м;
    if (к === 'bluesky') {
      м = с.match(/bsky\.app\/profile\/([^/?#]+)/i) || с.match(/^@?([A-Za-z0-9.-]+\.[A-Za-z]{2,})$/);
      return м ? 'https://bsky.app/profile/' + м[1] + '/rss' : null;
    }
    if (к === 'mastodon') {
      м = с.match(/^(?:https?:\/\/)?([A-Za-z0-9.-]+\.[A-Za-z]{2,})\/@([A-Za-z0-9_]+)/i);
      if (!м) { м = с.match(/^@?([A-Za-z0-9_]+)@([A-Za-z0-9.-]+\.[A-Za-z]{2,})$/); if (м) м = [0, м[2], м[1]]; }
      return м ? 'https://' + м[1] + '/@' + м[2] + '.rss' : null;
    }
    if (к === 'pinterest') {
      м = с.match(/pinterest\.[a-z.]+\/([A-Za-z0-9_.-]+)(?:\/([A-Za-z0-9_.-]+))?/i);
      if (!м) return null;
      return м[2] ? 'https://www.pinterest.com/' + м[1] + '/' + м[2] + '.rss'
                  : 'https://www.pinterest.com/' + м[1] + '/feed.rss';
    }
    if (к === 'naver') {
      м = с.match(/blog\.naver\.com\/([A-Za-z0-9_-]+)/i) || с.match(/^([A-Za-z0-9_-]{3,})$/);
      return м ? 'https://rss.blog.naver.com/' + м[1] + '.xml' : null;
    }
    return null;
  }

  function запись(п, з) {
    var к = э('div', 'сс-запись');
    if (з.image) {
      var кар = э('div', 'сс-картинка');
      var img = document.createElement('img');
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';
      img.src = з.image;
      img.alt = '';
      img.onerror = function () { кар.remove(); };
      кар.appendChild(img);
      if (з.video && п.к !== 'telegram') кар.appendChild(э('span', 'сс-пуск', '▶'));
      к.appendChild(кар);
      if (з.video && (п.к === 'youtube' || п.к === 'rutube')) {
        кар.onclick = function () { включить(кар, з.video); };
      }
    }
    if (з.photo && !з.image) к.appendChild(э('div', 'сс-мелко', '📷 ' + Т('Фото')));
    if (з.title) к.appendChild(э('div', 'сс-заголовок', з.title));
    if (з.text) к.appendChild(э('div', 'сс-текст', з.text));
    var низ = э('div', 'сс-низ');
    if (з.date) низ.appendChild(э('span', '', когда(з.date)));
    if (з.link) {
      var а = э('a', 'сс-ссылка', Т('Открыть'));
      а.href = з.link;
      а.target = '_blank';
      а.rel = 'noopener noreferrer';
      низ.appendChild(а);
    }
    к.appendChild(низ);
    return к;
  }

  function включить(кар, видео, с, сам) {
    с = Math.max(0, Math.floor(Number(с) || 0));
    var ютуб = видео.indexOf('rutube:') !== 0;
    var адрес = !ютуб
      ? 'https://rutube.ru/play/embed/' + encodeURIComponent(видео.slice(7)) + (с ? '?t=' + с : '')
      : 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(видео)
        + '?autoplay=' + (сам === false ? 0 : 1) + '&playsinline=1&enablejsapi=1'
        + (с ? '&start=' + с : '')
        + '&origin=' + encodeURIComponent(location.origin);
    кар.innerHTML = '';
    кар.onclick = null;
    кар.classList.add('играет');
    var ф = фрейм(адрес);
    ф.loading = 'eager';
    кар.appendChild(ф);
    помнить({ видео: видео, t: с, играет: 1 });
    if (ютуб) слушатьПлеер(ф, видео);
  }

  /* Плеер YouTube сам шлёт нам время и состояние, если попросить:
     «listening». Пишем в память секунду и «играет ли», чтобы на
     следующей странице продолжить с того же места. */
  var плеер = null;
  function слушатьПлеер(ф, видео) {
    плеер = { ф: ф, видео: видео };
    function позвать() {
      try { ф.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'сс', channel: 'widget' }), '*'); } catch (е) {}
    }
    ф.addEventListener('load', function () { позвать(); setTimeout(позвать, 800); });
  }
  window.addEventListener('message', function (е) {
    if (!плеер || е.source !== плеер.ф.contentWindow) return;
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(е.origin)) return;
    var д = е.data;
    if (typeof д === 'string') { try { д = JSON.parse(д); } catch (ош) { return; } }
    var и = д && д.info;
    if (!и || !плеер.ф.isConnected) return;
    var что = {};
    if (typeof и.currentTime === 'number') что.t = Math.floor(и.currentTime);
    if (typeof и.playerState === 'number') что.играет = и.playerState === 1 || и.playerState === 3 ? 1 : 0;
    if (что.t != null || что.играет != null) { что.видео = плеер.видео; помнить(что); }
  });

  function когда(д) {
    var т = new Date(д);
    if (isNaN(т.getTime())) return '';
    try { return т.toLocaleString(CW.язык ? CW.язык() : undefined,
                                  { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
    catch (е) { return т.toLocaleString(); }
  }

  /* ═════════════ РАМКА: ЧУЖОЙ ПЛЕЕР ═════════════ */
  function фрейм(адрес, высокий) {
    var ф = document.createElement('iframe');
    ф.src = адрес;
    ф.className = 'сс-рамка' + (высокий ? ' высокая' : '');
    ф.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write';
    ф.allowFullscreen = true;
    ф.referrerPolicy = 'strict-origin-when-cross-origin';
    ф.loading = 'lazy';
    return ф;
  }

  function рамкаАдрес(к, src) {
    var с = String(src || '').trim();
    var м;
    if (к === 'twitch') {
      м = с.match(/twitch\.tv\/(?:videos\/(\d+)|([A-Za-z0-9_]{3,25}))/i);
      if (!м) return null;
      var родитель = location.hostname || 'cube-world.space';
      return м[1] ? 'https://player.twitch.tv/?video=' + м[1] + '&parent=' + родитель
                  : 'https://player.twitch.tv/?channel=' + м[2] + '&parent=' + родитель;
    }
    if (к === 'tiktok') {
      м = с.match(/tiktok\.com\/.*\/video\/(\d+)/i);
      if (м) return 'https://www.tiktok.com/player/v1/' + м[1];
      /* v=1133 · Профиль целиком: tiktok.com/@имя, хвост ?_r=…&_t=…
         от кнопки «Поделиться» отбрасываем. Отдельного адреса-плеера
         у профиля нет, TikTok показывает его своим embed.js. */
      м = с.match(/tiktok\.com\/@([A-Za-z0-9_.]{2,24})/i);
      return м ? 'tiktok-профиль:' + м[1] : null;
    }
    if (к === 'instagram') {
      м = с.match(/instagram\.com\/(?:[A-Za-z0-9_.]+\/)?(p|reel|tv)\/([A-Za-z0-9_-]+)/i);
      return м ? 'https://www.instagram.com/' + м[1] + '/' + м[2] + '/embed' : null;
    }
    if (к === 'x') {
      м = с.match(/(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/i);
      return м ? 'https://platform.twitter.com/embed/Tweet.html?id=' + м[1] + '&theme=dark' : null;
    }
    if (к === 'spotify') {
      м = с.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode|show|artist)\/([A-Za-z0-9]+)/i);
      return м ? 'https://open.spotify.com/embed/' + м[1] + '/' + м[2] : null;
    }
    if (к === 'soundcloud') {
      if (!/^https?:\/\/(www\.|m\.|on\.)?soundcloud\.com\//i.test(с)) return null;
      return 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(с) + '&visual=true';
    }
    if (к === 'threads') {
      м = с.match(/threads\.(?:net|com)\/@([A-Za-z0-9_.]+)\/post\/([A-Za-z0-9_-]+)/i);
      return м ? 'https://www.threads.net/@' + м[1] + '/post/' + м[2] + '/embed' : null;
    }
    if (к === 'linkedin') {
      м = с.match(/urn:li:(activity|share|ugcPost):(\d+)/i) || с.match(/(activity)[-:](\d{10,})/i);
      return м ? 'https://www.linkedin.com/embed/feed/update/urn:li:' + м[1] + ':' + м[2] : null;
    }
    if (к === 'ok') {
      м = с.match(/ok\.ru\/(?:video|live|videoembed)\/(\d+)/i);
      return м ? 'https://ok.ru/videoembed/' + м[1] : null;
    }
    if (к === 'bilibili') {
      м = с.match(/bilibili\.com\/video\/(BV[A-Za-z0-9]+)/i);
      return м ? 'https://player.bilibili.com/player.html?bvid=' + м[1] + '&autoplay=0' : null;
    }
    if (к === 'kick') {
      м = с.match(/kick\.com\/([A-Za-z0-9_-]{2,30})/i);
      return м ? 'https://player.kick.com/' + м[1] : null;
    }
    if (к === 'vk') {
      м = с.match(/(?:vk\.com|vkvideo\.ru)\/(?:.*[?&]z=)?(?:video|clip)(-?\d+)_(\d+)/i);
      return м ? 'https://vk.com/video_ext.php?oid=' + м[1] + '&id=' + м[2] : null;
    }
    return null;
  }

  function рамка(п, src, куда) {
    куда.innerHTML = '';
    var адрес = рамкаАдрес(п.к, src);
    if (!адрес) {
      куда.appendChild(э('div', 'пусто-строка', Т('Ссылка не подходит')));
      return;
    }
    var высокий = п.к === 'tiktok' || п.к === 'instagram' || п.к === 'x'
                || п.к === 'threads' || п.к === 'linkedin';
    if (адрес.indexOf('tiktok-профиль:') === 0) {
      /* Профиль TikTok — их собственная вставка (blockquote + embed.js)
         в отдельной рамке, чтобы чужой скрипт не жил на нашей странице. */
      var имя = адрес.slice(15);
      var ф = фрейм('about:blank', true);
      ф.removeAttribute('src');
      ф.setAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox');
      /* v=1136 · вставка TikTok сама ставит своей рамке высоту по
         сообщению от страницы, а в закрытой рамке оно не доходит, и
         профиль обрезался полоской. Растягиваем её на всю нашу рамку. */
      ф.srcdoc = '<!doctype html><html><head><style>html,body{margin:0;height:100%;background:#fff}'
        + 'blockquote.tiktok-embed{max-width:none!important;min-width:0!important;width:100%!important;height:100%!important;margin:0!important}'
        + 'iframe{width:100%!important;height:100vh!important;max-height:none!important;border:0}</style></head><body>'
        + '<blockquote class="tiktok-embed" cite="https://www.tiktok.com/@' + имя + '" data-unique-id="' + имя
        + '" data-embed-type="creator">'
        + '<section><a target="_blank" href="https://www.tiktok.com/@' + имя + '">@' + имя + '</a></section></blockquote>'
        + '<script async src="https://www.tiktok.com/embed.js"><\/script></body></html>';
      куда.appendChild(ф);
    } else {
      куда.appendChild(фрейм(адрес, высокий));
    }
    var а = э('a', 'сс-ссылка', Т('Открыть'));
    а.href = src.indexOf('http') === 0 ? src : 'https://' + src;
    а.target = '_blank';
    а.rel = 'noopener noreferrer';
    var низ = э('div', 'сс-низ');
    низ.appendChild(а);
    куда.appendChild(низ);
  }

  /* ═════════════ TELEGRAM: ПИСАТЬ В СВОЙ КАНАЛ ═════════════
     Если канал привязан к этому человеку — над лентой поле «Написать».
     Если нет — тихая строчка «Это мой канал», под ней как привязать. */
  function писать(имя, куда) {
    if (!имя) return;
    var коробка = э('div', 'сс-писать');
    куда.insertBefore(коробка, куда.firstChild);
    узнатьМои().then(function () {
      var мой = (мои || []).some(function (м) { return м.handle === имя.toLowerCase(); });
      if (мой) полеПоста(имя, коробка);
      /* Чужой канал — ничего не пишем: и так понятно (Анна, v=1140). */
    });
  }

  function узнатьМои() {
    if (мои) return Promise.resolve(мои);
    return CW.спросить('/social/tg/channels', { тихо: true }).then(function (д) {
      мои = (д && д.channels) || [];
      бот = (д && д.bot) || '';
      return мои;
    }).catch(function () { мои = []; return мои; });
  }

  /* ── ПОЛЕ ПОСТА: ТЕКСТ, КНОПКИ, СКРЕПКА, СМАЙЛЫ (v=1166) ──
     Анна: «тут должно быть 3 кнопки: ряд кнопок, скрепка, смайлы —
     всё работать». В углу поля три значка:
       ▢ кнопки  — то же окно «Добавить кнопку», что в переписке
                   (shared/кнопки-сообщения.js). В Telegram уходят
                   кнопками под постом: ссылка или «скопировать текст».
       📎 скрепка — фото, видео, GIF, звук или файл (до 45 МБ).
       🙂 смайлы  — общая панель у любого поля (shared/ui.js). GIF из
                   неё встаёт в поле адресом, а уходит в Telegram
                   анимацией, а не ссылкой. */
  var ГИФ = /(^|\s)(https:\/\/\S+?(?:\.gif|\.mp4|\.webm)(?:\?\S*)?|https:\/\/(?:media\d*\.giphy\.com|i\.giphy\.com|media\.tenor\.com|c\.tenor\.com)\/\S+)(?=\s|$)/i;

  function кнопкиДляТелеграма(ждут) {
    if (!ждут || !ждут.сп || !ждут.сп.length) return [];
    var вряд = Math.max(1, Math.min(8, Number(ждут.вряд) || 2));
    var ряды = [], ряд = [], пропало = 0;
    ждут.сп.forEach(function (к) {
      var подпись = ((к.зн ? к.зн + ' ' : '') + (к.имя || '')).trim();
      var знач = String(к.знач || '').trim();
      var одна = null;
      if (к.дело === 'ссылка' && знач) {
        одна = { text: подпись || знач, url: /^(https?:|tg:)/i.test(знач) ? знач : 'https://' + знач };
      } else if (к.дело === 'копия' && знач) {
        одна = { text: подпись || знач, copy: знач };
      } else {
        пропало++;
      }
      if (!одна) return;
      ряд.push(одна);
      if (ряд.length >= вряд) { ряды.push(ряд); ряд = []; }
    });
    if (ряд.length) ряды.push(ряд);
    if (пропало) CW.сказать(Т('В Telegram работают только кнопки-ссылки и «копировать»'), 5000);
    return ряды;
  }

  function полеПоста(имя, коробка) {
    коробка.innerHTML = '';
    var т = э('textarea', 'поле-ввода сс-пост');
    т.rows = 3;
    т.maxLength = 4000;
    т.placeholder = Т('Написать в канал');
    коробка.appendChild(т);

    /* Значки «кнопки» и «скрепка» встают в угол поля рядом со 🙂. */
    var угол = э('div', 'сс-угол');
    var ряд = э('div', 'сс-ряд');
    угол.appendChild(ряд);
    var кн = э('button', 'сс-у-поля');
    кн.type = 'button';
    кн.title = Т('Добавить кнопку');
    кн.innerHTML = CW.рисунок('M3.5 8h6.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H3.5A1.5 1.5 0 0 1 2 14.5v-5A1.5 1.5 0 0 1 3.5 8zM14 8h6.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H14a1.5 1.5 0 0 1-1.5-1.5v-5A1.5 1.5 0 0 1 14 8z');
    var скр = э('button', 'сс-у-поля');
    скр.type = 'button';
    скр.title = Т('Прикрепить файл');
    скр.innerHTML = CW.значок('скрепка', 18);
    ряд.appendChild(кн);
    ряд.appendChild(скр);
    коробка.insertBefore(угол, т.nextSibling);
    /* v=1167 · Анна: «очень криво расставил». 🙂 вешаем сами и
       переносим в тот же ряд, чтобы все три стояли на одной линии,
       одного размера и с одинаковым шагом. */
    if (CW.смайлыКПолю) {
      CW.смайлыКПолю(т);
      var якорь = т.nextSibling && т.nextSibling.classList
                  && т.nextSibling.classList.contains('смайлы-якорь') ? т.nextSibling : null;
      var см = якорь && якорь.querySelector('.смайлы-у-поля');
      if (см) {
        см.classList.add('сс-у-поля');
        ряд.appendChild(см);
        якорь.remove();
      }
    }

    var выбор = document.createElement('input');
    выбор.type = 'file';
    выбор.style.display = 'none';
    коробка.appendChild(выбор);
    var файл = null;
    var лента0 = э('div', 'сс-вложение');
    коробка.appendChild(лента0);
    function показатьФайл() {
      лента0.innerHTML = '';
      if (!файл) return;
      var ч = э('span', 'сс-вложение-имя', '📎 ' + файл.name);
      var х = э('button', 'сс-канал-крест');
      х.type = 'button';
      х.innerHTML = CW.рисунок('M6 6 18 18M18 6 6 18');
      х.title = Т('Убрать');
      х.onclick = function () { файл = null; выбор.value = ''; показатьФайл(); };
      лента0.appendChild(ч);
      лента0.appendChild(х);
    }
    скр.onclick = function () { выбор.click(); };
    выбор.onchange = function () {
      var ф = выбор.files && выбор.files[0];
      if (!ф) return;
      if (ф.size > 45 * 1024 * 1024) { CW.сказать(Т('Файл больше 45 МБ')); выбор.value = ''; return; }
      файл = ф;
      показатьФайл();
    };

    /* Полка ждущих кнопок — та же, что над строкой ввода в переписке. */
    var полка = э('div', 'сс-полка');
    коробка.appendChild(полка);
    function кнопкиГотовы() {
      return CW.кнопкиСообщения ? Promise.resolve()
        : CW.нужен('shared/кнопки-сообщения.js');
    }
    кнопкиГотовы().then(function () {
      if (CW.кнопкиСообщения) { CW.кнопкиСообщения.очистить(); CW.кнопкиСообщения.копить(полка); }
    }).catch(function () {});
    кн.onclick = function () {
      кнопкиГотовы().then(function () {
        CW.кнопкиСообщения.копить(полка);
        CW.кнопкиСообщения.добавить({ одна: true });
      }).catch(function () { CW.сказать(Т('Не вышло')); });
    };

    var б = э('button', 'кнопка главная', Т('Опубликовать'));
    б.type = 'button';
    б.onclick = function () {
      var текст = (т.value || '').trim();
      var ждут = CW.кнопкиСообщения ? CW.кнопкиСообщения.забрать() : null;
      var кнопки = кнопкиДляТелеграма(ждут);
      var гиф = '';
      if (!файл) {
        var м = текст.match(ГИФ);
        if (м) { гиф = м[2]; текст = текст.replace(м[2], '').trim(); }
      }
      if (!текст && !файл && !гиф) { т.focus(); return; }
      if (!текст && кнопки.length && !файл && !гиф) { т.focus(); return; }
      б.disabled = true;
      var дело;
      if (файл) {
        var ф = new FormData();
        ф.append('channel', имя);
        ф.append('text', текст);
        ф.append('buttons', JSON.stringify(кнопки));
        ф.append('file', файл, файл.name);
        CW.сказать(Т('Загружаю…'), 120000);
        дело = CW.спросить('/social/tg/post-file', { способ: 'POST', тело: ф, сроком: 180000 });
      } else {
        дело = CW.послать('/social/tg/post', { channel: имя, text: текст, buttons: кнопки, gif: гиф });
      }
      дело.then(function () {
          т.value = '';
          файл = null; выбор.value = ''; показатьФайл();
          if (CW.кнопкиСообщения) CW.кнопкиСообщения.очистить();
          CW.сказать(Т('Опубликовано'));
          /* v=1150 · Свой пост сразу виден в ленте куба. */
          if (последняя && последняя[2].isConnected) лента.apply(null, последняя);
        })
        .catch(function (е) { CW.сказать(Т((е && е.message) || 'Не вышло')); })
        .then(function () { б.disabled = false; });
    };
    коробка.appendChild(б);
  }

  /* ═════════════ ОДНА КНОПКА: СВОЙ КАНАЛ (v=1134) ═════════════
     Анна: «можно по нажатию на одну кнопку?» Можно. Кнопка открывает
     Telegram со ссылкой «добавить бота в канал админом»: там выбирают
     канал и жмут «Добавить». Сервер в это время ждёт, и как только бот
     стал админом, канал записывается за этим человеком. Так работают и
     закрытые каналы: бот получает их новые посты сам. */
  function подключить(коробка) {
    коробка.innerHTML = '';
    CW.ждём(коробка);
    мои = null;
    узнатьМои().then(function () {
      return CW.послать('/social/tg/claim', {});
    }).then(function (д) {
      коробка.innerHTML = '';
      if (д && д.link) window.open(д.link, '_blank', 'noopener');
      коробка.appendChild(э('div', 'сс-мелко',
        Т('Откроется Telegram: выбери канал и добавь бота. Потом вернись сюда.')));
      var ещё = э('a', 'сс-ссылка', 'Telegram');
      ещё.href = д.link; ещё.target = '_blank'; ещё.rel = 'noopener noreferrer';
      коробка.appendChild(ещё);
      /* v=1141 · На айфоне окно Telegram «Добавить в канал» у Анны
         пришло пустым. Запасной путь руками: в самом канале
         «Администраторы → Добавить администратора» и найти бота по
         имени. Имя показываем и даём скопировать одним нажатием. */
      if (д && д.bot) {
        var руками = э('div', 'сс-мелко', Т('Добавь бота админом в канал с правом публиковать:') + ' ');
        var имяБота = э('button', 'сс-бот', '@' + д.bot);
        имяБота.type = 'button';
        имяБота.onclick = function () {
          try { navigator.clipboard.writeText('@' + д.bot); CW.сказать(Т('Скопировано')); } catch (е) {}
        };
        руками.appendChild(имяБота);
        коробка.appendChild(руками);
      }
      var проверить = э('button', 'кнопка главная', Т('Готово, проверить'));
      проверить.type = 'button';
      проверить.onclick = function () {
        проверить.disabled = true;
        /* v=1142 · Сравниваем привязки на сервере, а не длину списка:
           если канал уже стоял в списке как чужой (по ссылке), список
           не растёт, и раньше выходило «Новых каналов пока нет», хотя
           канал привязался. */
        var прежние = (мои || []).map(function (м) { return м.handle; });
        мои = null;
        узнатьМои().then(function () {
          var новый = (мои || []).filter(function (м) { return прежние.indexOf(м.handle) < 0; })[0];
          слитьМои();
          if (новый) {
            CW.сказать(Т('Канал привязан'));
            var src = новый.handle.indexOf('id:') === 0 ? новый.handle : 't.me/' + новый.handle;
            var список = СПИСОК.telegram || [];
            var где = список.length - 1;
            список.forEach(function (к, i) {
              if (к.src.toLowerCase() === src || подпись('telegram', к.src).toLowerCase() === '@' + новый.handle) где = i;
            });
            площадка(ПЛОЩАДКИ[0], где);
          } else {
            проверить.disabled = false;
            CW.сказать(Т('Новых каналов пока нет'));
            разбор(коробка);
          }
        });
      };
      коробка.appendChild(проверить);
    }).catch(function (е) {
      коробка.innerHTML = '';
      коробка.appendChild(э('div', 'пусто-строка', Т((е && е.message) || 'Не вышло')));
    });
  }

  /* v=1143 · Если канал не нашёлся, показываем, что сервер слышал от
     Telegram: доходит ли вебхук и приходило ли «бот стал админом». */
  function разбор(коробка) {
    CW.спросить('/social/tg/channels?diag=1', { тихо: true }).then(function (д) {
      var о = (д && д.diag) || {};
      var в = о.webhook || {};
      var строки = [];
      if (в.error) строки.push('webhook: ' + в.error);
      else строки.push('webhook: ' + (в.host || '—') + ' · pending ' + в.pending
        + ' · ' + ((в.allowed || []).join(',') || 'all')
        + (в.last_error ? ' · ' + в.last_error + ' (' + в.last_error_ago + 's)' : ''));
      строки.push('waiting: ' + о.waiting);
      var с = о.events || [];
      if (!с.length) строки.push('events: 0');
      с.slice(0, 5).forEach(function (е) {
        строки.push(е.ago + 's · ' + е.kind + ' · ' + (е.status || '') + ' · post=' + е.can_post + ' · ' + е.result);
      });
      var старое = коробка.querySelector('.сс-разбор');
      if (старое) старое.remove();
      var б = э('pre', 'сс-мелко сс-разбор', строки.join('\n'));
      б.style.whiteSpace = 'pre-wrap';
      б.style.userSelect = 'text';
      коробка.appendChild(б);
      /* v=1145 · Публичный канал проверяем напрямую: сервер спрашивает
         Telegram, админ ли там бот, и если да — привязывает. Так видно,
         в каком канале бот на самом деле стоит. */
      var свои = (мои || []).map(function (м) { return м.handle; });
      (СПИСОК.telegram || []).forEach(function (к) {
        var имя = '';
        try { имя = подпись('telegram', к.src).replace(/^@/, '').toLowerCase(); } catch (е) {}
        if (!имя || к.src.indexOf('id:') === 0 || /\/\+|joinchat/i.test(к.src)) return;
        if (!/^[a-z][a-z0-9_]{3,31}$/.test(имя) || свои.indexOf(имя) >= 0) return;
        /* v=1146 · Без «тихо»: тихий запрос при ошибке отдаёт null, а
           не отказ, и раньше любая ошибка показывалась как «OK». */
        CW.спросить('/social/tg/bind', { способ: 'POST', тело: { channel: '@' + имя } })
          .then(function (д) {
            if (!д || !д.ok) { б.textContent += '\n@' + имя + ': ?'; return; }
            б.textContent += '\n@' + имя + ': ' + Т('Канал привязан');
            CW.сказать(Т('Канал привязан'));
            мои = null;
            /* v=1149 · Привязали — сразу показываем этот канал заново:
               его ленту и поле для поста, без кнопок подключения. */
            узнатьМои().then(function () {
              слитьМои();
              var список = СПИСОК.telegram || [];
              var где = 0;
              список.forEach(function (к2, i) {
                if (подпись('telegram', к2.src).toLowerCase() === '@' + имя) где = i;
              });
              площадка(ПЛОЩАДКИ[0], где);
            });
          })
          .catch(function (е) { б.textContent += '\n@' + имя + ': ' + ((е && е.message) || '?'); });
      });
    }).catch(function () {});
  }

  /* Привязанные каналы сами стоят в списке Telegram: подключил кнопкой —
     и он уже там, вставлять ссылку не надо. */
  function слитьМои() {
    var каналы = СПИСОК.telegram = СПИСОК.telegram || [];
    var добавили = false;
    (мои || []).forEach(function (м) {
      var src = м.handle.indexOf('id:') === 0 ? м.handle : 't.me/' + м.handle;
      var есть = каналы.some(function (к) {
        return к.src.toLowerCase() === src
            || (м.handle.indexOf('id:') !== 0
                && подпись('telegram', к.src).toLowerCase() === '@' + м.handle);
      });
      if (!есть) {
        каналы.push({ src: src, title: м.title || src });
        добавили = true;
      }
    });
    if (добавили) сохранить();
    return добавили;
  }

  /* ── ПЕРВЫЙ ПОКАЗ (v=1144) ── */
  try { sessionStorage.removeItem(ПАМЯТЬ); } catch (е) {}
  помнить({});
  if (былое && былое.п) {
    var былаяП = ПЛОЩАДКИ.filter(function (п) { return п.к === былое.п; })[0];
    if (былаяП) {
      площадка(былаяП, былое.номер || 0);
      if (былое.видео) {
        var вид0 = М.тело.querySelector('.сс-вид');
        var кар0 = э('div', 'сс-картинка сс-сейчас');
        if (вид0) М.тело.insertBefore(кар0, вид0); else М.тело.appendChild(кар0);
        включить(кар0, былое.видео, былое.t || 0, былое.играет !== 0);
      }
    } else сетка();
  } else сетка();
  if (былое && былое.свёрнут) свернуть(true);
});
