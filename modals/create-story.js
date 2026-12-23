/* ═══════════════════════════════════════════════════════════════════════
   ДОБАВИТЬ СТОРИС — РЕДАКТОР ВО ВЕСЬ КАДР, КАК В ИНСТЕ.        v=1197

   Анна, со снимком из Инсты рядом с нашим окном: «надо улучшить до
   скрин как в инсте, весь набор. И давай про музыку поговорим… чтобы
   она сама подставлялась под картинку».

   Раньше здесь было маленькое окно: рамка с превью, кнопка «Камера» и
   строка подписи. Теперь снимок или ролик стоит на весь кадр 9:16, а
   справа столбик дел, ровно как у Инсты:

       Текст        надпись поверх кадра: цвет, подложка, тянуть, крутить
       Стикеры      наши смайлы, GIF, стикеры, мемы, аватары (медиатека)
       Аудио        музыка: сама подбирается под цвета снимка (shared/
                    музыка-подбор.js), отрезок выбирается ползунком
       Упомянуть    @человек — плашка на кадре, по нажатию откроет его
       Рисовать     кисть, маркер, неон, ластик, отмена
       Скачать      готовый кадр себе в галерею

   Внизу подпись, «Ваша история», «Близкие друзья» и стрелка.

   ── ЧТО УЕЗЖАЕТ НА СЕРВЕР ─────────────────────────────────────────
   Снимок — уже готовым кадром 1080×1920: надписи, стикеры и рисунок
   впечатаны в него. Так история выглядит одинаково везде, и старые
   программы, которые ничего не знают про слои, покажут её правильно.

   Ролик впечатать нельзя (это значило бы пережать видео в браузере),
   поэтому всё, что поверх, уезжает отдельной прозрачной картинкой
   (extra.layer) и ложится на ролик при показе.

   Музыка и упоминания — в extra: {music, mentions}. Сам звук не
   впечатывается никуда: при показе он играет рядом с кадром.

       CW.открыть('create-story');
       CW.открыть('create-story', {файл: ф});   // файл уже выбран
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('create-story', function (данные) {
  'use strict';
  данные = данные || {};

  var Ш = 1080, В = 1920;              /* мерка готового кадра */
  var файл = null, показ = null;       /* файл и его objectURL */
  var ролик = false, ДЛИНА = 0;
  var СЛОИ = [];                       /* надписи, стикеры, отметки */
  /* v=1285 · Анни: «история зависает на "Публикуется… 4.0 МБ / 4.0 МБ"».
     Заранее начатая заливка (см. залитьЗаранее) лежит здесь. Раньше
     строка «var ЗАЛИВКА = null» стояла НИЖЕ вызова принять(данные.файл):
     принять запускал заливку, а следом эта строка её обнуляла. Файл,
     выбранный через «+» в «Чатах», при выкладке ехал на сервер второй
     раз, две заливки по 4 МБ шли разом, и на телефоне выкладка висела. */
  var ЗАЛИВКА = null;
  var ВЕРХ = 1;                        /* z-index верхнего слоя */
  var ТРЕК = null;                     /* музыка {t,a,u,s,d,…} */
  var ТРЕКСАМ = false;                 /* трек подставлен сам, человек его не выбирал */
  var МАЗКИ = [];                      /* рисунок: [{цвет, толщина, вид, точки:[[x,y]…]}] */
  var ЗАКРЫТО = false;

  var М = CW.модалка({
    имя: 'новая-сторис',
    шапка: false,
    поля: false,
    при_закрытии: function () { ЗАКРЫТО = true; отпустить(); if (CW.песни) CW.песни.стоп(); }
  });
  стили();

  /* ── РАЗМЕТКА ──────────────────────────────────────────────────── */
  var корень = эл('div', 'рс-корень');
  var кадр = эл('div', 'рс-кадр');
  var медиа = эл('div', 'рс-медиа');
  var холст = document.createElement('canvas');
  холст.className = 'рс-холст';
  var слой = эл('div', 'рс-слой');
  кадр.appendChild(медиа);
  кадр.appendChild(холст);
  кадр.appendChild(слой);
  корень.appendChild(кадр);
  М.тело.appendChild(корень);
  М.тело.classList.add('рс-тело');

  /* Пустой кадр: выбрать файл или снять своей камерой. */
  var пусто = эл('div', 'рс-пусто');
  var кнФайл = кнопка('рс-большая', CW.значок('картинка', 22), Т('Выбери снимок или ролик'));
  var кнКамера = кнопка('рс-большая', CW.значок('камера', 22), Т('Камера'));
  пусто.appendChild(кнФайл);
  пусто.appendChild(кнКамера);
  пусто.appendChild(эл('span', 'рс-намёк', Т('Вертикальный 9:16, так его увидят')));
  кадр.appendChild(пусто);

  var поле = document.createElement('input');
  поле.type = 'file';
  поле.accept = 'image/*,video/*';
  поле.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
  document.body.appendChild(поле);
  кнФайл.onclick = function () { поле.click(); };
  кнКамера.onclick = function () { CW.открыть('камера', { потом: принять }); };
  поле.onchange = function () {
    var ф = поле.files && поле.files[0];
    поле.value = '';
    принять(ф);
  };

  /* Крестик и строка «сколько ушло» — сверху слева. */
  var верх = эл('div', 'рс-верх');
  var крест = кнопка('рс-круг', CW.значок('крест', 18), '');
  крест.title = Т('Закрыть');
  крест.onclick = function () { М.закрыть(); };
  var ход = эл('span', 'рс-ход');
  var песняМесто = эл('div', 'рс-песня');
  верх.appendChild(крест);
  верх.appendChild(песняМесто);
  кадр.appendChild(верх);
  кадр.appendChild(ход);

  /* Столбик дел справа. */
  var дела = эл('div', 'рс-дела');
  var ДЕЛА = [
    ['текст',    '<b style="font-size:17px;font-family:Georgia,serif">Aa</b>', 'Текст',     новыйТекст],
    ['стикеры',  CW.значок('улыбка', 19),  'Стикеры',   стикеры],
    ['аудио',    '<b style="font-size:19px">♫</b>', 'Аудио', аудио],
    ['отметить', '<b style="font-size:18px">@</b>', 'Упомянуть', отметить],
    ['рисовать', CW.значок('кисть', 19) || '✎', 'Рисовать', рисовать],
    ['скачать',  CW.значок('скачать', 19) || '⤓', 'Скачать', скачать]
  ];
  ДЕЛА.forEach(function (д) {
    var б = кнопка('рс-дело', '<span class="рс-подпись-дела"></span><span class="рс-круг">' + д[1] + '</span>', '');
    б.querySelector('.рс-подпись-дела').textContent = Т(д[2]);
    б.dataset.дело = д[0];
    б.onclick = function () { if (файл) д[3](); };
    дела.appendChild(б);
  });
  кадр.appendChild(дела);

  /* Подпись внизу кадра. */
  /* v=1288 · Анна: «до 800 символов и не одной линией, а как у
     комментариев и чата». Поле растёт вместе с текстом вверх от низа
     кадра, дальше прокрутка. Enter ставит новую строку. */
  var подпись = document.createElement('textarea');
  подпись.rows = 1;
  подпись.className = 'рс-подпись';
  подпись.maxLength = 800;
  подпись.placeholder = Т('Добавьте подпись…');
  подпись.setAttribute('data-без-смайлов', '');
  подпись.addEventListener('input', ростПодписи);
  кадр.appendChild(подпись);

  /* Урна: появляется, пока тянут слой. */
  var урна = эл('div', 'рс-урна');
  урна.innerHTML = CW.значок('урна', 22);
  кадр.appendChild(урна);

  /* Нижний ряд: кому показать и стрелка. */
  var низ = эл('div', 'рс-низ');
  var кнВсем = кнопка('рс-кому', '<span class="рс-лицо cw-кружок"></span><span></span>', '');
  кнВсем.querySelector('span:last-child').textContent = Т('Ваша история');
  var кнБлизким = кнопка('рс-кому', '<span class="рс-звезда">★</span><span></span>', '');
  кнБлизким.querySelector('span:last-child').textContent = Т('Близкие друзья');
  var кнСписок = кнопка('рс-круг рс-мал', '⋯', '');
  кнСписок.title = Т('Изменить список');
  var кнДальше = кнопка('рс-дальше', '→', '');
  кнДальше.title = Т('Выложить сторис');
  низ.appendChild(кнВсем);
  низ.appendChild(кнБлизким);
  низ.appendChild(кнСписок);
  низ.appendChild(кнДальше);
  корень.appendChild(низ);
  try {
    var я = CW.ясныйЯ && CW.ясныйЯ();
    if (я && CW.лицоЧеловека) CW.лицоЧеловека(кнВсем.querySelector('.рс-лицо'), я.id, я.avatar_ver);
  } catch (е) {}
  /* v=1258 · Анни: «это окно не реагирует ни на что». Пока кадра нет,
     нижний ряд был выключен целиком (pointer-events:none), и нажатие
     на него не давало вообще ничего. Теперь без кадра «Ваша история» и
     стрелка сразу открывают выбор снимка, «Близкие друзья» и «⋯» —
     список близких (уровень карты «Близкие друзья» проходится и без
     истории). */
  function безКадра() {
    if (файл) return false;
    CW.сказать(Т('Сперва выбери снимок или ролик'));
    поле.click();
    return true;
  }
  кнВсем.onclick = function () { if (!безКадра()) выложить('all'); };
  кнДальше.onclick = function () { if (!безКадра()) выложить('all'); };
  кнБлизким.onclick = function () {
    if (!файл) { близкие(); return; }
    CW.спросить('/close-friends', { тихо: true }).then(function (о) {
      if (о && о.items && о.items.length) выложить('close');
      else близкие(function (есть) { if (есть) выложить('close'); });
    }).catch(function () { выложить('close'); });
  };
  кнСписок.onclick = function () { близкие(); };

  М.открыть();
  размер();
  window.addEventListener('resize', размер);
  if (данные.файл) принять(данные.файл); else готовность();
  /* v=1258 · с карты миссий, уровень «Близкие друзья»: сразу список. */
  if (данные.близкие) близкие();

  /* ── МЕРКА КАДРА ───────────────────────────────────────────────── */
  function размер() {
    if (ЗАКРЫТО) { window.removeEventListener('resize', размер); return; }
    var р = корень.getBoundingClientRect();
    var высота = Math.max(200, р.height - низ.offsetHeight - 8);
    var ширина = Math.min(р.width, высота * 9 / 16);
    высота = ширина * 16 / 9;
    кадр.style.width = ширина + 'px';
    кадр.style.height = высота + 'px';
    кадр.style.setProperty('--рс-ш', ширина + 'px');
    холст.width = Math.round(ширина * (window.devicePixelRatio || 1));
    холст.height = Math.round(высота * (window.devicePixelRatio || 1));
    нарисоватьМазки();
    СЛОИ.forEach(поставить);
    ростПодписи();
  }
  /* Потолок - шесть строк (Анна: «6 рядков»), дальше прокрутка. На
     низком экране - не больше 45% кадра, чтобы не закрыть кнопки. */
  function ростПодписи() {
    var мера = getComputedStyle(подпись);
    var шесть = Math.ceil((parseFloat(мера.lineHeight) || 20) * 6
      + parseFloat(мера.paddingTop) + parseFloat(мера.paddingBottom)) + 2;
    var потолок = Math.max(60, Math.min(шесть, Math.round((кадр.clientHeight || 600) * 0.45)));
    подпись.style.height = 'auto';
    if (!подпись.scrollHeight) return;            /* ещё спрятано */
    var рамка = подпись.offsetHeight - подпись.clientHeight;
    подпись.style.height = Math.min(потолок, подпись.scrollHeight + рамка) + 'px';
    /* Счётчик времени ролика стоит над полем и поднимается с ним. */
    кадр.style.setProperty('--рс-поле', подпись.offsetHeight + 'px');
  }
  function шир() { return кадр.clientWidth || 360; }

  function готовность() {
    var есть = !!файл;
    пусто.style.display = есть ? 'none' : '';
    дела.style.display = есть ? '' : 'none';
    подпись.style.display = есть ? '' : 'none';
    низ.classList.toggle('нельзя', !есть);
    if (есть) ростПодписи();
  }

  /* ── ФАЙЛ ─────────────────────────────────────────────────────── */
  function принять(ф) {
    if (!ф) return;
    отпустить();
    файл = ф;
    ролик = /^video\//.test(ф.type || '');
    ДЛИНА = 0;
    показ = URL.createObjectURL(ф);
    медиа.innerHTML = '';
    var узел;
    if (ролик) {
      узел = document.createElement('video');
      узел.muted = true; узел.loop = true; узел.playsInline = true; узел.autoplay = true;
      узел.setAttribute('playsinline', '');
      узел.addEventListener('loadedmetadata', function () {
        var с = Number(узел.duration);
        if (с && isFinite(с) && с > 0) ДЛИНА = Math.round(с);
      }, { once: true });
    } else {
      /* Подложка — тот же снимок, размытый: лежачий кадр не стоит на
         чёрных полях, как и в Инсте. */
      var фон = document.createElement('img');
      фон.className = 'рс-фон';
      фон.src = показ;
      медиа.appendChild(фон);
      узел = document.createElement('img');
    }
    узел.className = 'рс-сам';
    узел.src = показ;
    медиа.appendChild(узел);
    готовность();
    залитьЗаранее(ф);
    /* ── МУЗЫКА САМА ──
       Анна: «чтобы она сама подставлялась под картинку». Пока человек
       смотрит на кадр, под его цвета уже подобран трек и играет. Не
       понравился — «Аудио» и другой, или «Без музыки». */
    if (!ТРЕК && CW.нужен) {
      CW.нужен('shared/музыка-подбор.js').then(function () {
        return CW.песни.подобрать(узел, ролик ? 15 : 15);
      }).then(function (т) {
        if (!т || ТРЕК || ЗАКРЫТО || файл !== ф) return;
        ТРЕКСАМ = true;
        поставитьТрек(т);
      }).catch(function () {});
    }
  }

  /* ── КАК В TIKTOK. v=1037 ──
     Исходный файл едет в хранилище СРАЗУ, как только выбран. Если в
     кадр ничего не добавят — выложим именно его, без ожидания. */
  function весом(б) {
    б = Number(б) || 0;
    if (б >= 1048576) return (б / 1048576).toFixed(1) + ' ' + Т('МБ');
    return Math.max(1, Math.round(б / 1024)) + ' ' + Т('КБ');
  }
  function залить(ф, вид, сказать) {
    return CW.залить(ф, вид, function (п, сделано, объём, ещё) {
      if (!сказать) return;
      var текст = (ещё && ещё.сжатие != null)
        ? Т('Сжимаю…') + ' ' + Math.round(ещё.сжатие * 100) + '%'
        : (объём ? весом(сделано) + ' / ' + весом(объём) : '');
      if (!текст) return;
      if (ЗАКРЫТО) CW.сказать(Т('Публикуется…') + ' ' + текст, 120000);
      else ход.textContent = текст;
    });
  }
  function залитьЗаранее(ф) {
    var о = залить(ф, ролик ? 'clip' : 'image', true);
    о.__файл = ф;
    о.then(function () { if (ЗАЛИВКА === о) ход.textContent = ''; }, function () {});
    ЗАЛИВКА = о;
  }

  /* ── СЛОИ: НАДПИСИ, СТИКЕРЫ, ОТМЕТКИ ───────────────────────────────
     Место и размер слоя — в долях кадра: x, y от 0 до 1, р — размер
     в долях ширины. Тогда тот же слой встаёт на то же место и в окне
     любого размера, и в готовом кадре 1080×1920. */
  function добавитьСлой(с) {
    с.x = с.x == null ? 0.5 : с.x;
    с.y = с.y == null ? 0.42 : с.y;
    с.м = с.м || 1;   /* масштаб */
    с.п = с.п || 0;   /* поворот, градусы */
    var у = эл('div', 'рс-вещь рс-' + с.вид);
    с.узел = у;
    нарисоватьСлой(с);
    слой.appendChild(у);
    СЛОИ.push(с);
    поставить(с);
    тянуть(с);
    return с;
  }

  function нарисоватьСлой(с) {
    var у = с.узел;
    у.innerHTML = '';
    if (с.вид === 'текст') {
      var т = эл('span', 'рс-текст-сам' + (с.фон ? ' с-фоном' : ''));
      т.textContent = с.текст;
      т.style.color = с.фон ? контраст(с.цвет) : с.цвет;
      if (с.фон) т.style.background = с.цвет;
      у.appendChild(т);
    } else if (с.вид === 'смайл') {
      у.textContent = с.текст;
    } else if (с.вид === 'картинка') {
      var к = document.createElement('img');
      к.src = с.адрес; к.alt = ''; к.draggable = false;
      у.appendChild(к);
    } else if (с.вид === 'отметка') {
      у.textContent = '@' + с.имя;
    }
  }

  function поставить(с) {
    var ш = шир();
    var у = с.узел;
    у.style.left = (с.x * 100) + '%';
    у.style.top = (с.y * 100) + '%';
    var база = с.вид === 'текст' ? 0.075 : с.вид === 'смайл' ? 0.2 : с.вид === 'отметка' ? 0.055 : 0;
    if (база) у.style.fontSize = (база * ш) + 'px';
    if (с.вид === 'картинка') у.style.width = (0.4 * ш) + 'px';
    у.style.transform = 'translate(-50%,-50%) rotate(' + с.п + 'deg) scale(' + с.м + ')';
  }

  function убратьСлой(с) {
    СЛОИ = СЛОИ.filter(function (х) { return х !== с; });
    if (с.узел) с.узел.remove();
  }

  /* Тянуть одним пальцем, растягивать и крутить двумя, колесом мыши —
     масштаб. Брошенный на урну слой уходит. Короткое нажатие по
     надписи — править её. */
  function тянуть(с) {
    var у = с.узел;
    var пальцы = {};
    var начало = null;
    у.addEventListener('pointerdown', function (е) {
      if (РИСУЕМ) return;
      е.preventDefault(); е.stopPropagation();
      try { у.setPointerCapture(е.pointerId); } catch (ж) {}
      пальцы[е.pointerId] = [е.clientX, е.clientY];
      начало = снимок();
      у.classList.add('тянут');
      /* Наверх — порядком в списке и z-index, а не переносом узла:
         перенос в DOM снимает захват указателя, и слой не тянется. */
      СЛОИ = СЛОИ.filter(function (х) { return х !== с; }).concat([с]);
      у.style.zIndex = String(++ВЕРХ);
    });
    у.addEventListener('pointermove', function (е) {
      if (!пальцы[е.pointerId] || !начало) return;
      пальцы[е.pointerId] = [е.clientX, е.clientY];
      var т = Object.keys(пальцы).map(function (к) { return пальцы[к]; });
      var р = кадр.getBoundingClientRect();
      if (т.length >= 2 && начало.т.length >= 2) {
        var д0 = расст(начало.т[0], начало.т[1]), д1 = расст(т[0], т[1]);
        var у0 = угол(начало.т[0], начало.т[1]), у1 = угол(т[0], т[1]);
        с.м = Math.max(0.3, Math.min(6, начало.м * (д1 / (д0 || 1))));
        с.п = начало.п + (у1 - у0);
        var ц0 = середина(начало.т), ц1 = середина(т);
        с.x = начало.x + (ц1[0] - ц0[0]) / р.width;
        с.y = начало.y + (ц1[1] - ц0[1]) / р.height;
      } else {
        var к = начало.т[0];
        с.x = Math.max(-0.1, Math.min(1.1, начало.x + (т[0][0] - к[0]) / р.width));
        с.y = Math.max(-0.1, Math.min(1.1, начало.y + (т[0][1] - к[1]) / р.height));
        урна.classList.add('видно');
        урна.classList.toggle('над', надУрной(т[0]));
      }
      начало.двигали = true;
      поставить(с);
    });
    function отпустили(е) {
      if (!пальцы[е.pointerId]) return;
      var где = пальцы[е.pointerId];
      delete пальцы[е.pointerId];
      if (Object.keys(пальцы).length) { начало = снимок(); return; }
      у.classList.remove('тянут');
      урна.classList.remove('видно', 'над');
      var двигали = начало && начало.двигали;
      начало = null;
      if (надУрной(где)) { убратьСлой(с); return; }
      if (!двигали && с.вид === 'текст') новыйТекст(с);
    }
    у.addEventListener('pointerup', отпустили);
    у.addEventListener('pointercancel', отпустили);
    у.addEventListener('wheel', function (е) {
      е.preventDefault();
      if (е.shiftKey) с.п += е.deltaY > 0 ? 5 : -5;
      else с.м = Math.max(0.3, Math.min(6, с.м * (е.deltaY > 0 ? 0.92 : 1.08)));
      поставить(с);
    }, { passive: false });
    function снимок() {
      return { x: с.x, y: с.y, м: с.м, п: с.п,
               т: Object.keys(пальцы).map(function (к) { return пальцы[к].slice(); }) };
    }
  }
  function расст(а, б) { return Math.hypot(а[0] - б[0], а[1] - б[1]); }
  function угол(а, б) { return Math.atan2(б[1] - а[1], б[0] - а[0]) * 180 / Math.PI; }
  function середина(т) { return [(т[0][0] + т[1][0]) / 2, (т[0][1] + т[1][1]) / 2]; }
  function надУрной(т) {
    var р = урна.getBoundingClientRect();
    return т && т[0] > р.left - 16 && т[0] < р.right + 16 && т[1] > р.top - 16 && т[1] < р.bottom + 16;
  }

  /* ── ТЕКСТ ─────────────────────────────────────────────────────── */
  var ЦВЕТА = ['#ffffff', '#000000', '#f87171', '#fb923c', '#facc15', '#4ade80',
               '#38bdf8', '#4a6cf7', '#a78bfa', '#f472b6'];
  function контраст(ц) {
    var r = parseInt(ц.slice(1, 3), 16), g = parseInt(ц.slice(3, 5), 16), b = parseInt(ц.slice(5, 7), 16);
    return (r * 0.299 + g * 0.587 + b * 0.114) > 160 ? '#000000' : '#ffffff';
  }

  function новыйТекст(бывший) {
    if (кадр.querySelector('.рс-правка')) return;   /* одна правка за раз */
    var с = бывший || { вид: 'текст', текст: '', цвет: '#ffffff', фон: false };
    var правка = эл('div', 'рс-правка');
    var верхП = эл('div', 'рс-правка-верх');
    var кнФон = кнопка('рс-круг', '<b>A</b>', '');
    кнФон.title = Т('Фон');
    var кнГотово = кнопка('рс-готово', '', Т('Готово'));
    верхП.appendChild(кнФон);
    верхП.appendChild(кнГотово);
    var т = document.createElement('textarea');
    т.className = 'рс-правка-поле';
    т.rows = 2;
    т.maxLength = 200;
    т.value = с.текст;
    т.setAttribute('data-без-смайлов', '');
    var цвета = палитра(с.цвет, function (ц) { с.цвет = ц; вид(); });
    правка.appendChild(верхП);
    правка.appendChild(т);
    правка.appendChild(цвета);
    кадр.appendChild(правка);
    if (бывший) бывший.узел.style.visibility = 'hidden';
    function вид() {
      т.style.color = с.фон ? контраст(с.цвет) : с.цвет;
      т.style.background = с.фон ? с.цвет : 'transparent';
      кнФон.classList.toggle('тут', !!с.фон);
    }
    кнФон.onclick = function () { с.фон = !с.фон; вид(); };
    кнГотово.onclick = готово;
    т.addEventListener('keydown', function (е) { if (е.key === 'Escape') готово(); });
    function готово() {
      с.текст = т.value.trim();
      правка.remove();
      if (бывший) {
        бывший.узел.style.visibility = '';
        if (!с.текст) { убратьСлой(бывший); return; }
        нарисоватьСлой(бывший); поставить(бывший);
        return;
      }
      if (с.текст) добавитьСлой(с);
    }
    вид();
    try { т.focus(); } catch (е) {}
  }

  function палитра(было, сделать) {
    var п = эл('div', 'рс-палитра');
    ЦВЕТА.forEach(function (ц) {
      var б = кнопка('рс-цвет' + (ц === было ? ' тут' : ''), '', '');
      б.style.background = ц;
      б.onclick = function () {
        [].forEach.call(п.children, function (к) { к.classList.toggle('тут', к === б); });
        сделать(ц);
      };
      п.appendChild(б);
    });
    return п;
  }

  /* ── СТИКЕРЫ: ТА ЖЕ ПАНЕЛЬ, ЧТО У СМАЙЛОВ ───────────────────────── */
  function стикеры() {
    var лист = листок(Т('Стикеры'));
    лист.тело.classList.add('смайлы-панель', 'видно', 'рс-смайлы');
    var н = {
      эмодзи: function (тело) {
        CW.наборСмайлов(тело, function (смайл) { взятьСмайл(смайл); });
      },
      смайл: function (смайл) { взятьСмайл(смайл); },
      медиа: function (о) {
        лист.закрыть();
        /* Картинку берём с разрешением на чтение: иначе её нельзя
           впечатать в готовый кадр, и браузер откажет на выкладке. */
        var к = new Image();
        к.crossOrigin = 'anonymous';
        к.onload = function () { добавитьСлой({ вид: 'картинка', адрес: о.адрес, картинка: к, y: 0.45 }); };
        к.onerror = function () { CW.сказать(Т('Этот стикер не накладывается, выбери другой')); };
        к.src = о.адрес;
      }
    };
    function взятьСмайл(смайл) {
      лист.закрыть();
      if (CW.запомнитьСмайл) CW.запомнитьСмайл(смайл);
      добавитьСлой({ вид: 'смайл', текст: смайл, y: 0.45 });
    }
    var нужно = [];
    if (!CW.наборСмайлов) нужно.push('shared/chat.js');
    if (!CW.медиатека) нужно.push('shared/медиатека.js');
    Promise.all(нужно.map(function (ф) { return CW.нужен(ф); })).then(function () {
      CW.медиатека.собрать(лист.тело, н);
    }).catch(function () {
      лист.закрыть();
      CW.сказать(Т('Смайлы не приехали: обнови страницу'));
    });
  }

  /* ── АУДИО ─────────────────────────────────────────────────────── */
  function аудио() {
    CW.нужен('shared/музыка-подбор.js').then(function () {
      var узел = медиа.querySelector('.рс-сам');
      return CW.песни.выбрать({ картинка: узел, трек: ТРЕК, длина: 15, безДлины: ролик });
    }).then(function (т) {
      if (!т) { if (ТРЕК) CW.песни.играть(ТРЕК); return; }
      if (т.убрать) { ТРЕК = null; песняМесто.innerHTML = ''; CW.песни.стоп(); return; }
      ТРЕКСАМ = false;
      поставитьТрек(т);
    }).catch(function () { CW.сказать(Т('Музыка не приехала: обнови страницу')); });
  }

  function поставитьТрек(т) {
    ТРЕК = т;
    песняМесто.innerHTML = '';
    var п = CW.песни.плашка(т);
    п.onclick = аудио;
    песняМесто.appendChild(п);
    if (ТРЕКСАМ) {
      var х = кнопка('рс-круг рс-мал', '×', '');
      х.title = Т('Без музыки');
      х.onclick = function () { ТРЕК = null; песняМесто.innerHTML = ''; CW.песни.стоп(); };
      песняМесто.appendChild(х);
    }
    CW.песни.играть(т);
  }

  /* ── УПОМЯНУТЬ ─────────────────────────────────────────────────── */
  function отметить() {
    var лист = листок(Т('Упомянуть'));
    var поиск = document.createElement('input');
    поиск.type = 'search';
    поиск.className = 'рс-поиск';
    поиск.placeholder = Т('Поиск');
    поиск.setAttribute('data-без-смайлов', '');
    var список = эл('div', 'рс-люди');
    лист.тело.appendChild(поиск);
    лист.тело.appendChild(список);
    var ждать = null;
    поиск.addEventListener('input', function () {
      clearTimeout(ждать);
      ждать = setTimeout(искать, 300);
    });
    function искать() {
      var q = поиск.value.trim().replace(/^@/, '');
      if (!q) { подписки(); return; }
      CW.спросить('/users/search?q=' + encodeURIComponent(q), { тихо: true })
        .then(показать).catch(function () { показать([]); });
    }
    function подписки() {
      var я = CW.ясныйЯ && CW.ясныйЯ();
      if (!я) { показать([]); return; }
      CW.спросить('/follow/' + я.id + '/following', { тихо: true })
        .then(function (о) { показать(Array.isArray(о) ? о : (о && о.items) || []); })
        .catch(function () { показать([]); });
    }
    function показать(люди) {
      список.innerHTML = '';
      if (!люди.length) { список.appendChild(эл('div', 'рс-тихо', Т('Ничего не нашлось'))); return; }
      люди.slice(0, 40).forEach(function (ч) {
        var с = строкаЧеловека(ч);
        с.onclick = function () {
          лист.закрыть();
          if (СЛОИ.filter(function (х) { return х.вид === 'отметка'; }).length >= 10) {
            CW.сказать(Т('Не больше десяти отметок')); return;
          }
          var имя = ч.username || ч.display_name || ('#' + ч.id);
          добавитьСлой({ вид: 'отметка', кто: ч.id, имя: String(имя).replace(/^@/, ''), y: 0.6 });
        };
        список.appendChild(с);
      });
    }
    подписки();
    setTimeout(function () { try { поиск.focus(); } catch (е) {} }, 50);
  }

  function строкаЧеловека(ч) {
    var с = эл('div', 'рс-человек');
    var лицо = эл('span', 'рс-лицо cw-кружок');
    с.appendChild(лицо);
    try { CW.лицоЧеловека(лицо, ч.id || ч.user_id, ч.avatar_ver); } catch (е) {}
    var про = эл('span', 'рс-про');
    про.appendChild(эл('b', '', ч.display_name || ('#' + (ч.id || ч.user_id))));
    if (ч.username) про.appendChild(эл('span', '', '@' + ч.username));
    с.appendChild(про);
    return с;
  }

  /* ── БЛИЗКИЕ ДРУЗЬЯ ────────────────────────────────────────────── */
  function близкие(потом) {
    var лист = листок(Т('Близкие друзья'), function () {
      if (потом) потом(Object.keys(ВСПИСКЕ).length > 0);
    });
    var поиск = document.createElement('input');
    поиск.type = 'search';
    поиск.className = 'рс-поиск';
    поиск.placeholder = Т('Поиск');
    поиск.setAttribute('data-без-смайлов', '');
    var список = эл('div', 'рс-люди');
    лист.тело.appendChild(эл('div', 'рс-тихо рс-слева',
      Т('Историю для близких друзей видят только те, кого ты отметишь здесь.')));
    лист.тело.appendChild(поиск);
    лист.тело.appendChild(список);
    var ВСПИСКЕ = {};
    var СВОИ = [];
    CW.спросить('/close-friends', { тихо: true }).then(function (о) {
      ((о && о.items) || []).forEach(function (ч) { ВСПИСКЕ[ч.user_id] = 1; });
      var я = CW.ясныйЯ && CW.ясныйЯ();
      return я ? CW.спросить('/follow/' + я.id + '/followers', { тихо: true }) : [];
    }).then(function (о) {
      СВОИ = Array.isArray(о) ? о : (о && о.items) || [];
      показать(СВОИ);
    }).catch(function () { показать([]); });
    var ждать = null;
    поиск.addEventListener('input', function () {
      clearTimeout(ждать);
      ждать = setTimeout(function () {
        var q = поиск.value.trim().replace(/^@/, '');
        if (!q) { показать(СВОИ); return; }
        CW.спросить('/users/search?q=' + encodeURIComponent(q), { тихо: true })
          .then(показать).catch(function () { показать([]); });
      }, 300);
    });
    function показать(люди) {
      список.innerHTML = '';
      if (!люди.length) { список.appendChild(эл('div', 'рс-тихо', Т('Ничего не нашлось'))); return; }
      люди.slice(0, 100).forEach(function (ч) {
        var кто = ч.id || ч.user_id;
        var с = строкаЧеловека(ч);
        var метка = эл('span', 'рс-галка' + (ВСПИСКЕ[кто] ? ' тут' : ''), '★');
        с.appendChild(метка);
        с.onclick = function () {
          var стало = !ВСПИСКЕ[кто];
          метка.classList.toggle('тут', стало);
          CW.спросить('/close-friends', { способ: 'POST', тело: { user_id: кто, on: стало }, тихо: true })
            .then(function () { if (стало) ВСПИСКЕ[кто] = 1; else delete ВСПИСКЕ[кто]; })
            .catch(function () { метка.classList.toggle('тут', !стало); CW.сказать(Т('Не вышло')); });
        };
        список.appendChild(с);
      });
    }
  }

  /* ── РИСОВАТЬ ──────────────────────────────────────────────────── */
  var РИСУЕМ = false;
  function рисовать() {
    РИСУЕМ = true;
    кадр.classList.add('рисуем');
    var перо = { цвет: '#ffffff', толщина: 0.012, вид: 'кисть' };
    var панель = эл('div', 'рс-кисти');
    var верхП = эл('div', 'рс-правка-верх');
    var кнОтмена = кнопка('рс-круг', '↶', '');
    кнОтмена.title = Т('Отменить');
    var виды = эл('div', 'рс-виды');
    [['кисть', '✎'], ['маркер', '▮'], ['неон', '✦'], ['ластик', '⌫']].forEach(function (в) {
      var б = кнопка('рс-круг' + (в[0] === перо.вид ? ' тут' : ''), в[1], '');
      б.onclick = function () {
        перо.вид = в[0];
        [].forEach.call(виды.children, function (к) { к.classList.toggle('тут', к === б); });
      };
      виды.appendChild(б);
    });
    var толщина = document.createElement('input');
    толщина.type = 'range'; толщина.min = '4'; толщина.max = '50'; толщина.value = '12';
    толщина.className = 'рс-толщина';
    толщина.oninput = function () { перо.толщина = Number(толщина.value) / 1000; };
    var кнГотово = кнопка('рс-готово', '', Т('Готово'));
    верхП.appendChild(кнОтмена);
    верхП.appendChild(виды);
    верхП.appendChild(кнГотово);
    панель.appendChild(верхП);
    панель.appendChild(толщина);
    панель.appendChild(палитра(перо.цвет, function (ц) { перо.цвет = ц; }));
    кадр.appendChild(панель);
    кнОтмена.onclick = function () { МАЗКИ.pop(); нарисоватьМазки(); };
    кнГотово.onclick = function () {
      РИСУЕМ = false;
      кадр.classList.remove('рисуем');
      панель.remove();
      холст.onpointerdown = холст.onpointermove = холст.onpointerup = null;
    };
    var мазок = null;
    холст.onpointerdown = function (е) {
      if (!РИСУЕМ) return;
      е.preventDefault();
      try { холст.setPointerCapture(е.pointerId); } catch (ж) {}
      мазок = { цвет: перо.цвет, толщина: перо.толщина, вид: перо.вид, точки: [точка(е)] };
      МАЗКИ.push(мазок);
      нарисоватьМазки();
    };
    холст.onpointermove = function (е) {
      if (!мазок) return;
      мазок.точки.push(точка(е));
      нарисоватьМазки();
    };
    холст.onpointerup = холст.onpointercancel = function () { мазок = null; };
  }
  function точка(е) {
    var р = холст.getBoundingClientRect();
    return [(е.clientX - р.left) / р.width, (е.clientY - р.top) / р.height];
  }

  /* Мазки хранятся в долях кадра — один рисунок рисуется и в окне, и
     в готовом кадре 1080×1920. */
  function мазкиНа(к, ш, в) {
    МАЗКИ.forEach(function (м) {
      if (!м.точки.length) return;
      к.save();
      к.lineCap = 'round'; к.lineJoin = 'round';
      к.lineWidth = м.толщина * ш * (м.вид === 'маркер' ? 2.2 : 1);
      к.strokeStyle = м.цвет;
      к.globalAlpha = м.вид === 'маркер' ? 0.5 : 1;
      к.globalCompositeOperation = м.вид === 'ластик' ? 'destination-out' : 'source-over';
      if (м.вид === 'неон') { к.shadowColor = м.цвет; к.shadowBlur = м.толщина * ш * 2.5; к.strokeStyle = '#ffffff'; }
      к.beginPath();
      к.moveTo(м.точки[0][0] * ш, м.точки[0][1] * в);
      if (м.точки.length === 1) к.lineTo(м.точки[0][0] * ш + 0.1, м.точки[0][1] * в);
      for (var i = 1; i < м.точки.length; i++) к.lineTo(м.точки[i][0] * ш, м.точки[i][1] * в);
      к.stroke();
      к.restore();
    });
  }
  function нарисоватьМазки() {
    var к = холст.getContext('2d');
    к.clearRect(0, 0, холст.width, холст.height);
    мазкиНа(к, холст.width, холст.height);
  }

  /* ── ГОТОВЫЙ КАДР ──────────────────────────────────────────────────
     Рисуем на холсте 1080×1920 то же, что видно в окне: снимок (или
     ничего — у ролика), рисунок и слои. */
  function впечатать(сМедиа) {
    var х = document.createElement('canvas');
    х.width = Ш; х.height = В;
    var к = х.getContext('2d');
    if (сМедиа) {
      var сам = медиа.querySelector('.рс-сам');
      if (сам && сам.naturalWidth) {
        var w = сам.naturalWidth, h = сам.naturalHeight;
        /* фон — тот же снимок, растянутый и размытый */
        var покрыть = Math.max(Ш / w, В / h);
        к.save();
        к.filter = 'blur(40px) brightness(0.7)';
        к.drawImage(сам, (Ш - w * покрыть) / 2, (В - h * покрыть) / 2, w * покрыть, h * покрыть);
        к.restore();
        /* сам снимок: почти стоячий — во весь кадр, иначе целиком */
        var вписать = (Math.abs(w / h - 9 / 16) < 0.08) ? покрыть : Math.min(Ш / w, В / h);
        к.drawImage(сам, (Ш - w * вписать) / 2, (В - h * вписать) / 2, w * вписать, h * вписать);
      } else {
        к.fillStyle = '#000'; к.fillRect(0, 0, Ш, В);
      }
    }
    /* рисунок — на своём прозрачном холсте: иначе ластик стёр бы снимок */
    var хр = document.createElement('canvas');
    хр.width = Ш; хр.height = В;
    мазкиНа(хр.getContext('2d'), Ш, В);
    к.drawImage(хр, 0, 0);
    СЛОИ.forEach(function (с) { слойНа(к, с); });
    return х;
  }

  function слойНа(к, с) {
    к.save();
    к.translate(с.x * Ш, с.y * В);
    к.rotate(с.п * Math.PI / 180);
    к.scale(с.м, с.м);
    к.textAlign = 'center';
    к.textBaseline = 'middle';
    var шрифт = '-apple-system, "Segoe UI", Roboto, Arial, sans-serif';
    if (с.вид === 'текст') {
      var кегль = 0.075 * Ш;
      к.font = '700 ' + кегль + 'px ' + шрифт;
      var строки = String(с.текст).split('\n');
      var выс = кегль * 1.25;
      var ширина = Math.max.apply(null, строки.map(function (л) { return к.measureText(л).width; }));
      var верхТ = -выс * строки.length / 2;
      if (с.фон) {
        к.fillStyle = с.цвет;
        скруглить(к, -ширина / 2 - кегль * 0.35, верхТ - кегль * 0.15, ширина + кегль * 0.7,
                  выс * строки.length + кегль * 0.3, кегль * 0.3);
        к.fill();
      } else {
        к.shadowColor = 'rgba(0,0,0,.45)'; к.shadowBlur = кегль * 0.15;
      }
      к.fillStyle = с.фон ? контраст(с.цвет) : с.цвет;
      строки.forEach(function (л, i) { к.fillText(л, 0, верхТ + выс * (i + 0.5)); });
    } else if (с.вид === 'смайл') {
      var к2 = 0.2 * Ш;
      к.font = к2 + 'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      к.fillText(с.текст, 0, 0);
    } else if (с.вид === 'картинка' && с.картинка) {
      var ш = 0.4 * Ш, в = ш * (с.картинка.naturalHeight / (с.картинка.naturalWidth || 1));
      к.drawImage(с.картинка, -ш / 2, -в / 2, ш, в);
    } else if (с.вид === 'отметка') {
      var к3 = 0.055 * Ш;
      к.font = '700 ' + к3 + 'px ' + шрифт;
      var т = '@' + с.имя, шт = к.measureText(т).width;
      к.fillStyle = 'rgba(255,255,255,.95)';
      скруглить(к, -шт / 2 - к3 * 0.5, -к3 * 0.8, шт + к3, к3 * 1.6, к3 * 0.35);
      к.fill();
      к.fillStyle = '#7c3aed';
      к.fillText(т, 0, 0);
    }
    к.restore();
  }

  function скруглить(к, x, y, w, h, r) {
    к.beginPath();
    к.moveTo(x + r, y);
    к.arcTo(x + w, y, x + w, y + h, r);
    к.arcTo(x + w, y + h, x, y + h, r);
    к.arcTo(x, y + h, x, y, r);
    к.arcTo(x, y, x + w, y, r);
    к.closePath();
  }

  function вФайл(холстик, тип, имя) {
    return new Promise(function (готово, беда) {
      try {
        холстик.toBlob(function (б) {
          if (!б) { беда(new Error(Т('Не удалось собрать кадр'))); return; }
          готово(new File([б], имя, { type: тип }));
        }, тип, 0.9);
      } catch (е) { беда(е); }
    });
  }

  function чтоПоверх() { return СЛОИ.length > 0 || МАЗКИ.length > 0; }

  /* ── СКАЧАТЬ ───────────────────────────────────────────────────── */
  function скачать() {
    var готов = ролик
      ? Promise.resolve(файл)
      : вФайл(впечатать(true), 'image/jpeg', 'cubeworld-story.jpg');
    готов.then(function (ф) {
      var а = document.createElement('a');
      var адрес = URL.createObjectURL(ф);
      а.href = адрес;
      а.download = ф.name || 'cubeworld-story';
      document.body.appendChild(а);
      а.click();
      а.remove();
      setTimeout(function () { URL.revokeObjectURL(адрес); }, 4000);
      CW.сказать(Т('Сохранено'));
    }).catch(function (е) { CW.сказать((е && е.message) || Т('Не вышло')); });
  }

  /* ── ВЫЛОЖИТЬ ──────────────────────────────────────────────────────
     Окно закрывается сразу, а история догружается в фоне и появляется
     сама — как было с v=1037. */
  function выложить(кому) {
    if (!файл) { CW.сказать(Т('Сперва выбери снимок или ролик')); return; }
    var ф = файл, этоРолик = ролик, длина = ДЛИНА || 15;
    var надпись = подпись.value.trim();
    var трек = ТРЕК;
    var отметки = СЛОИ.filter(function (с) { return с.вид === 'отметка'; }).map(function (с) {
      return { id: с.кто, x: Math.round(с.x * 1000) / 1000, y: Math.round(с.y * 1000) / 1000, n: с.имя };
    });
    var потом = данные.потом;

    /* Что уйдёт как сам кадр и что — слоем поверх ролика. */
    var кадрГотов, слойГотов = Promise.resolve('');
    if (!этоРолик && чтоПоверх()) {
      кадрГотов = вФайл(впечатать(true), 'image/jpeg', 'story.jpg').then(function (сф) {
        return залить(сф, 'image', true);
      });
    } else {
      кадрГотов = (ЗАЛИВКА && ЗАЛИВКА.__файл === ф) ? ЗАЛИВКА : залить(ф, этоРолик ? 'clip' : 'image', true);
      if (этоРолик && чтоПоверх()) {
        слойГотов = вФайл(впечатать(false), 'image/png', 'story-layer.png').then(function (сф) {
          return залить(сф, 'image', false);
        }).then(function (о) { return о.адрес; });
      }
    }
    /* Ошибка сборки кадра (чужая картинка без разрешения) — до закрытия. */
    CW.сказать(Т('Публикуется…'), 4000);
    ЗАКРЫТО = true;
    if (CW.песни) CW.песни.стоп();
    М.убрать();

    Promise.all([кадрГотов, слойГотов]).then(function (пара) {
      var о = пара[0], слойАдрес = пара[1];
      var пачка = new FormData();
      пачка.append('url', о.адрес);
      var тип = этоРолик ? (ф.type || 'video/mp4') : 'image/jpeg';
      if (!этоРолик && !чтоПоверх()) тип = ф.type || 'image/jpeg';
      пачка.append('mime', тип);
      пачка.append('size', String(о.размер || 0));
      /* Снимок с музыкой идёт столько, сколько отрезок песни. */
      пачка.append('secs', String(этоРолик ? длина : (трек ? Math.round(трек.d || 15) : 5)));
      if (надпись) пачка.append('caption', надпись);
      var ещё = {};
      if (трек) ещё.music = { id: трек.id, t: трек.t, a: трек.a, u: трек.u, s: трек.s, d: трек.d,
                              l: трек.l, c: трек.c, lic: трек.lic, src: трек.src };
      if (отметки.length) ещё.mentions = отметки;
      if (слойАдрес) ещё.layer = слойАдрес;
      if (Object.keys(ещё).length) пачка.append('extra', JSON.stringify(ещё));
      пачка.append('audience', кому === 'close' ? 'close' : 'all');
      return CW.спросить('/stories', { способ: 'POST', тело: пачка, сроком: 60000 });
    }).then(function (с) {
      CW.сказать(кому === 'close' ? Т('Сторис выложена для близких друзей')
                                  : Т('Сторис выложена: сутки её будет видно'));
      if (потом) потом(с);
    }).catch(function (е) {
      CW.сказать(е && е.сеть ? Т('Нет связи с сервером')
                             : ((е && е.message) || Т('Не выложилось')), 6000);
    });
  }

  /* ── ЛИСТОК СНИЗУ (стикеры, люди, близкие друзья) ─────────────── */
  function листок(заголовок, приЗакрытии) {
    var фон = эл('div', 'рс-лист-фон');
    var лист = эл('div', 'рс-лист');
    var шапка = эл('div', 'рс-лист-шапка');
    шапка.appendChild(эл('b', '', заголовок));
    var х = кнопка('рс-круг', CW.значок('крест', 16), '');
    шапка.appendChild(х);
    var тело = эл('div', 'рс-лист-тело');
    лист.appendChild(шапка);
    лист.appendChild(тело);
    фон.appendChild(лист);
    корень.appendChild(фон);
    var закрыто = false;
    function закрыть() {
      if (закрыто) return;
      закрыто = true;
      фон.remove();
      if (приЗакрытии) приЗакрытии();
    }
    х.onclick = закрыть;
    фон.addEventListener('pointerdown', function (е) { if (е.target === фон) закрыть(); });
    return { тело: тело, закрыть: закрыть };
  }

  /* ── МЕЛОЧИ ────────────────────────────────────────────────────── */
  function эл(тег, класс, текст) {
    var у = document.createElement(тег);
    if (класс) у.className = класс;
    if (текст != null) у.textContent = текст;
    return у;
  }
  function кнопка(класс, внутри, текст) {
    var б = document.createElement('button');
    б.type = 'button';
    б.className = класс;
    if (внутри) б.innerHTML = внутри;
    if (текст) б.appendChild(document.createTextNode(текст));
    return б;
  }
  function отпустить() {
    if (показ) { try { URL.revokeObjectURL(показ); } catch (е) {} показ = null; }
  }

  function стили() {
    if (document.getElementById('рс-стили')) return;
    var с = document.createElement('style');
    с.id = 'рс-стили';
    с.textContent = [
      '.ок-подложка[data-окно="новая-сторис"]>.ок-окно{width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;border-radius:0!important;background:#000!important;padding:0!important;overflow:hidden!important;box-shadow:none!important}',
      '@media (min-width:700px){.ок-подложка[data-окно="новая-сторис"]>.ок-окно{width:min(480px,96vw)!important;height:min(900px,96vh)!important;border-radius:22px!important}}',
      '.ок-тело.рс-тело{padding:0!important;height:100%;overflow:hidden}',
      '.рс-корень{position:relative;width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;background:#000;padding-top:env(safe-area-inset-top);box-sizing:border-box}',
      '.рс-кадр{position:relative;flex:0 0 auto;border-radius:16px;overflow:hidden;background:#111;touch-action:none;user-select:none;-webkit-user-select:none}',
      '.рс-медиа,.рс-холст,.рс-слой{position:absolute;inset:0;width:100%;height:100%}',
      '.рс-медиа{overflow:hidden}',
      '.рс-фон{position:absolute;inset:-40px;width:calc(100% + 80px);height:calc(100% + 80px);object-fit:cover;filter:blur(24px) brightness(.7)}',
      '.рс-сам{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}',
      'video.рс-сам{object-fit:cover}',
      '.рс-холст{pointer-events:none;z-index:2}',
      '.рс-кадр.рисуем .рс-холст{pointer-events:auto;cursor:crosshair}',
      '.рс-кадр.рисуем .рс-дела,.рс-кадр.рисуем .рс-подпись,.рс-кадр.рисуем .рс-верх{display:none!important}',
      '.рс-слой{z-index:3;pointer-events:none}',
      '.рс-вещь{position:absolute;pointer-events:auto;cursor:grab;touch-action:none;white-space:pre;line-height:1.25;text-align:center;transform-origin:center}',
      '.рс-вещь.тянут{cursor:grabbing}',
      '.рс-текст-сам{display:inline-block;font-weight:700;color:#fff;text-shadow:0 1px 6px rgba(0,0,0,.45);padding:.1em .35em;border-radius:.3em;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}',
      '.рс-текст-сам.с-фоном{text-shadow:none}',
      '.рс-смайл{line-height:1}',
      '.рс-картинка img{width:100%;display:block;pointer-events:none}',
      '.рс-отметка{background:rgba(255,255,255,.95);color:#7c3aed;font-weight:700;padding:.3em .5em;border-radius:.35em;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}',
      /* v=1258 · Пустой кадр лежал поверх крестика (z-index 6 против 5) и
         глотал нажатие на него: окно без снимка нельзя было закрыть. Сам
         пустой слой нажатий не ловит, ловят только его кнопки. */
      '.рс-пусто{pointer-events:none}.рс-пусто>*{pointer-events:auto}',
      '.рс-пусто{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;z-index:6}',
      '.рс-большая{display:flex;align-items:center;gap:10px;width:min(280px,90%);justify-content:center;padding:14px;border-radius:14px;border:1px solid #2a3042;background:#1d2130;color:#e9edf6;font-size:15px;cursor:pointer}',
      '.рс-намёк{color:#8b93a7;font-size:13px;text-align:center}',
      '.рс-верх{position:absolute;left:10px;right:150px;top:10px;z-index:5;display:flex;align-items:center;gap:8px;min-width:0}',
      '.рс-песня{display:flex;align-items:center;gap:6px;min-width:0;cursor:pointer}',
      '.рс-песня .песня-плашка{max-width:100%;min-width:0}',
      '@media (max-width:380px){.рс-верх{right:60px}}',
      '.рс-ход{position:absolute;left:14px;bottom:calc(var(--рс-поле,40px) + 20px);z-index:5;color:rgba(255,255,255,.85);font-size:11px;text-shadow:0 1px 4px #000;white-space:nowrap;pointer-events:none}',
      '.рс-круг{width:38px;height:38px;flex:0 0 38px;border-radius:50%;border:0;background:rgba(0,0,0,.4);color:#fff;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}',
      '.рс-круг.тут{background:#fff;color:#000}',
      '.рс-круг.рс-мал{width:30px;height:30px;flex-basis:30px;font-size:15px}',
      '.рс-дела{position:absolute;right:10px;top:10px;z-index:5;display:flex;flex-direction:column;gap:10px;align-items:flex-end}',
      '.рс-дело{display:flex;align-items:center;gap:8px;background:none;border:0;padding:0;color:#fff;cursor:pointer}',
      '.рс-подпись-дела{font-size:13px;text-shadow:0 1px 4px rgba(0,0,0,.8);white-space:nowrap}',
      '@media (max-width:380px){.рс-подпись-дела{display:none}}',
      '.рс-подпись{position:absolute;left:12px;right:12px;bottom:12px;z-index:5;box-sizing:border-box;display:block;background:rgba(0,0,0,.45);border:1px solid transparent;border-radius:14px;color:#fff;padding:10px 14px;font-size:14px;line-height:1.4;font-family:inherit;resize:none;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;user-select:text;-webkit-user-select:text;scrollbar-width:none;outline:none;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}',
      '.рс-подпись::-webkit-scrollbar{display:none}',
      '.рс-подпись:focus{background:rgba(0,0,0,.72);border-color:var(--синий,#4a6cf7)}',
      '.рс-подпись::placeholder{color:rgba(255,255,255,.75);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.рс-урна{position:absolute;left:50%;bottom:64px;transform:translateX(-50%) scale(.8);z-index:7;width:52px;height:52px;border-radius:50%;border:2px solid #fff;color:#fff;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:.15s;background:rgba(0,0,0,.35)}',
      '.рс-урна.видно{opacity:1}',
      '.рс-урна.над{transform:translateX(-50%) scale(1.15);background:#ef4444;border-color:#ef4444}',
      '.рс-низ{flex:0 0 auto;width:100%;max-width:520px;display:flex;align-items:center;gap:8px;padding:10px 10px calc(10px + env(safe-area-inset-bottom));box-sizing:border-box}',
      '.рс-низ.нельзя .рс-кому:first-child,.рс-низ.нельзя .рс-дальше{opacity:.45}',
      '.рс-кому{flex:1;min-width:0;display:flex;align-items:center;gap:8px;padding:8px 12px;border-radius:999px;border:0;background:#1d2130;color:#e9edf6;font-size:13px;cursor:pointer;white-space:nowrap;overflow:hidden}',
      '.рс-кому span:last-child{overflow:hidden;text-overflow:ellipsis}',
      '.рс-лицо{width:26px;height:26px;flex:0 0 26px;border-radius:50%;overflow:hidden;background:#2a3042;display:inline-flex}',
      '.рс-звезда{width:26px;height:26px;flex:0 0 26px;border-radius:50%;background:#22c55e;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:14px}',
      '.рс-дальше{width:44px;height:44px;flex:0 0 44px;border-radius:50%;border:0;background:#4a6cf7;color:#fff;font-size:20px;cursor:pointer}',
      '.рс-правка,.рс-кисти{position:absolute;inset:0;z-index:8;display:flex;flex-direction:column;gap:12px;padding:12px;box-sizing:border-box}',
      '.рс-правка{background:rgba(0,0,0,.55)}',
      '.рс-кисти{bottom:auto;background:linear-gradient(rgba(0,0,0,.55),transparent)}',
      '.рс-правка-верх{display:flex;align-items:center;gap:8px}',
      '.рс-готово{margin-inline-start:auto;background:none;border:0;color:#fff;font-weight:700;font-size:16px;cursor:pointer;padding:8px}',
      '.рс-правка-поле{margin:auto 0;background:transparent;border:0;outline:none;resize:none;text-align:center;font-weight:700;font-size:calc(var(--рс-ш,360px) * .075);line-height:1.25;color:#fff;border-radius:.3em;padding:.1em .35em;align-self:center;width:90%;font-family:-apple-system,"Segoe UI",Roboto,Arial,sans-serif}',
      '.рс-палитра{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}',
      '.рс-цвет{width:26px;height:26px;border-radius:50%;border:2px solid rgba(255,255,255,.85);cursor:pointer;padding:0}',
      '.рс-цвет.тут{transform:scale(1.25);border-color:#fff;box-shadow:0 0 0 2px rgba(0,0,0,.4)}',
      '.рс-виды{display:flex;gap:6px}',
      '.рс-толщина{width:100%}',
      '.рс-лист-фон{position:absolute;inset:0;z-index:20;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center}',
      '.рс-лист{width:100%;max-width:520px;height:min(70%,560px);background:#12141c;color:#e9edf6;border-radius:18px 18px 0 0;display:flex;flex-direction:column;overflow:hidden}',
      '.рс-лист-шапка{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;font-size:15px}',
      '.рс-лист-тело{flex:1;min-height:0;display:flex;flex-direction:column;padding:0 12px 12px;overflow:hidden}',
      '.рс-лист-тело.смайлы-панель{position:static!important;width:auto!important;height:auto!important;padding:0 6px 6px!important;border:0!important;box-shadow:none!important}',
      '.рс-поиск{width:100%;box-sizing:border-box;background:#1d2130;border:1px solid #2a3042;border-radius:10px;color:inherit;padding:7px 12px;font-size:15px;line-height:20px;outline:none;margin-bottom:8px}',
      '.рс-люди{flex:1;overflow-y:auto}',
      '.рс-человек{display:flex;align-items:center;gap:10px;padding:8px 4px;border-radius:10px;cursor:pointer}',
      '.рс-человек:hover{background:#1a1e2b}',
      '.рс-человек .рс-лицо{width:40px;height:40px;flex-basis:40px}',
      '.рс-про{flex:1;min-width:0;display:flex;flex-direction:column}',
      '.рс-про b{font-size:14px}',
      '.рс-про span{font-size:12px;color:#8b93a7}',
      '.рс-галка{width:28px;height:28px;border-radius:50%;border:1px solid #3a4157;display:flex;align-items:center;justify-content:center;color:transparent}',
      '.рс-галка.тут{background:#22c55e;border-color:#22c55e;color:#fff}',
      '.рс-тихо{color:#8b93a7;text-align:center;padding:20px 8px;font-size:13px}',
      '.рс-тихо.рс-слева{text-align:start;padding:0 0 10px}'
    ].join('\n');
    document.head.appendChild(с);
  }

  return М;
});
