/* ═══════════════════════════════════════════════════════════════════════
   ХОЛСТ ХУДОЖНИКА.  v=1171

       CW.открыть('art-canvas');                          новый рисунок
       CW.открыть('art-canvas', {черновик: 'ч…'});        дорисовать
       CW.открыть('art-canvas', {основа: адрес, родитель: 12, имя: 'Кот'});
                                                          «Повторить»

   Анна: «добавили программирование — давай раздел арт как для
   художников». Это сам холст: кисть, карандаш, ластик, заливка,
   пипетка, палитра, слои и отмена. Рисуют пальцем, мышью и стилусом;
   стилус давит — линия толще, мышь и палец рисуют ровной толщиной.

       CW.открыть('art-canvas', {видео: адрес или файл, имя: 'Кот'});
                                                          видео на холсте (v=1319)

   ── СЛОИ ──────────────────────────────────────────────────────────
   Каждый слой — свой <canvas> полного размера, стопкой друг на друге.
   Нижний — «Фон», белый: рисунок потом смотрят на тёмном экране, и
   чёрные линии на прозрачном листе там пропали бы. Фон можно спрятать
   глазом — тогда работа уйдёт с прозрачностью.

   Пока ведёшь линию, она рисуется на отдельном холсте «штрих» прямо
   над выбранным слоем, а на слой ложится, когда палец поднят. Так
   полупрозрачная кисть не темнеет там, где линия сама себя пересекла.

   ── ВИДЕО (v=1319) ────────────────────────────────────────────────
   Анна: «там и видео можно до 15 сек». Видео — тоже слой: его холст
   сам обновляется кадрами ролика, рисуют на слоях над ним и под ним.
   На холсте одно видео, от длинного берём первые 15 секунд. Готовая
   работа тогда не картинка, а ролик: слои пишутся вместе со звуком
   (MediaRecorder), столько же времени, сколько идёт видео.

   ── ОТМЕНА ────────────────────────────────────────────────────────
   Перед каждым мазком снимаем слой целиком, а после мазка оставляем от
   снимка только прямоугольник, который мазок задел. Сорок отмен на
   полный слой 1080×1350 съели бы двести мегабайт; сорок прямоугольников
   под мазки — единицы.

   ── ЧЕРНОВИК ──────────────────────────────────────────────────────
   Слои уходят в черновик по отдельности (shared/арт.js, IndexedDB).
   Закрыл окно, ничего не сохранив, — черновик сохранится сам.
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('art-canvas', function (данные) {
  'use strict';
  данные = данные || {};

  var документ = document, окно = window;
  function э(тег, класс) { return CW.эл(тег, класс); }

  var ФОРМАТЫ = [
    { к: '1:1',  w: 1080, h: 1080 },
    { к: '4:5',  w: 1080, h: 1350 },
    { к: '9:16', w: 1080, h: 1920 },
    { к: '16:9', w: 1920, h: 1080 }
  ];
  var ПАЛИТРА = ['#000000', '#ffffff', '#6b7280', '#ef4444', '#f97316', '#fbbf24',
                 '#facc15', '#84cc16', '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6',
                 '#6366f1', '#a855f7', '#ec4899', '#f43f5e', '#92400e', '#fcd5b5'];
  var ОТМЕН = 40, СЛОЁВ = 12, ВИДЕО_СЕК = 15;

  var W = 0, H = 0;
  var слои = [];          /* [{холст, имя, видим, прозрачность, видео}] снизу вверх */
  var выбран = 0;
  var инструмент = 'кисть';
  var размер = 12, непрозрачность = 1, цвет = '#000000';
  var недавние = [];
  var назад = [], вперёд = [];
  var изменено = false;
  var ид = данные.черновик || null;
  var родитель = данные.родитель || null;
  var имяРаботы = данные.имя || '';
  var ролики = [];        /* [{узел, файл, адрес}] — все открытые видео */
  var кадрИд = 0, закрыто = false;
  var бросаемСборку = null;   /* пока пишется ролик: как его прервать */

  var М = CW.стойка({
    имя: 'арт-холст',
    знак: 'кисть',
    знакЦвет: '#f472b6',
    заголовок: Т('Холст'),
    полуторное: true,
    поля: false,
    кнопки: [
      { имя: 'черновик', зн: 'сохранить', подсказка: Т('Сохранить в черновики'),
        делать: function () { сохранить(true); } },
      { имя: 'опубликовать', зн: 'послать', подсказка: Т('Опубликовать'), делать: опубликовать }
    ],
    при_закрытии: function () {
      if (изменено && W) сохранить(false);
      закрыто = true;
      if (бросаемСборку) бросаемСборку();
      окно.cancelAnimationFrame(кадрИд);
      ролики.forEach(function (в) {
        try { в.узел.pause(); в.узел.removeAttribute('src'); в.узел.load(); в.узел.remove(); } catch (е) {}
        URL.revokeObjectURL(в.адрес);
      });
      документ.removeEventListener('keydown', клавиши);
    }
  });
  М.подложка.classList.add('арт-окно');

  var верх = э('div', 'арт-панель');
  var свойства = э('div', 'арт-свойства');
  var сцена = э('div', 'арт-сцена');
  var лист = э('div', 'арт-лист');
  var штрих = документ.createElement('canvas');
  штрих.className = 'арт-штрих';
  var ловец = э('div', 'арт-ловец');
  var слоиОкно = э('div', 'арт-слои');
  сцена.appendChild(лист);
  М.тело.appendChild(верх);
  М.тело.appendChild(свойства);
  М.тело.appendChild(сцена);
  М.тело.appendChild(слоиОкно);
  М.открыть();
  документ.addEventListener('keydown', клавиши);

  CW.нужен('shared/арт.js').then(начать).catch(function () {
    М.пусто({ знак: 'внимание', заголовок: Т('Холст не открылся'),
              текст: Т('Проверь связь и открой ещё раз.') });
  });

  function начать() {
    if (данные.черновик) {
      CW.арт.черновики.взять(данные.черновик).then(function (ч) {
        if (!ч) { выбратьФормат(); return; }
        открытьЧерновик(ч);
      }).catch(function () { выбратьФормат(); });
      return;
    }
    if (данные.видео) {
      (typeof данные.видео === 'string' ? взятьСвоё(данные.видео) : Promise.resolve(данные.видео))
        .then(открытьВидео).then(function (в) {
        var к = Math.min(1, 1920 / Math.max(в.узел.videoWidth, в.узел.videoHeight));
        создать(Math.max(2, Math.round(в.узел.videoWidth * к)), Math.max(2, Math.round(в.узел.videoHeight * к)));
        выбран = 0;
        слойВидео(в, Т('Основа'));
        выбран = слои.length - 1;
        изменено = true;
        перерисоватьСлои();
        сказатьДлинное(в);
      }).catch(function () {
        CW.сказать(Т('Видео не открылось'), 4000);
        выбратьФормат();
      });
      return;
    }
    if (данные.основа) {
      свояКопия(данные.основа).then(function (и) {
        var к = Math.min(1, 1920 / Math.max(и.naturalWidth, и.naturalHeight));
        создать(Math.max(1, Math.round(и.naturalWidth * к)), Math.max(1, Math.round(и.naturalHeight * к)));
        слои[0].холст.getContext('2d').drawImage(и, 0, 0, W, H);
        слои[0].имя = Т('Основа');
        изменено = true;
        перерисоватьСлои();
      }).catch(function () {
        CW.сказать(Т('Картинка работы не загрузилась'), 4000);
        выбратьФормат();
      });
      return;
    }
    выбратьФормат();
  }

  /* Картинку с сервера берём байтами, а не <img src>: иначе холст
     считает её чужой и не отдаст готовую работу (toBlob падает). */
  function свояКопия(адрес) { return взятьСвоё(адрес).then(картинкаИз); }

  function взятьСвоё(адрес) {
    var полный = CW.файл(адрес);
    function взять(а) {
      return fetch(а, { mode: 'cors', credentials: 'omit' })
        .then(function (о) { if (!о.ok) throw new Error('http'); return о.blob(); });
    }
    /* Зона доставки не всегда отдаёт файл чужой странице; тогда тот же
       файл берём через наш /media/ (CW.свойПуть), у него разрешение есть. */
    return взять(полный).catch(function (е) {
      var запас = CW.свойПуть ? CW.свойПуть(полный) : '';
      if (!запас) throw е;
      return взять(запас);
    });
  }

  function картинкаИз(капля) {
    return new Promise(function (дать, беда) {
      var и = new Image();
      var а = URL.createObjectURL(капля);
      и.onload = function () { дать(и); setTimeout(function () { URL.revokeObjectURL(а); }, 1000); };
      и.onerror = function () { URL.revokeObjectURL(а); беда(new Error('img')); };
      и.src = а;
    });
  }

  /* ── ВЫБОР ФОРМАТА ───────────────────────────────────────────────── */
  function выбратьФормат() {
    сцена.innerHTML = '';
    var выбор = э('div', 'арт-форматы');
    var з = э('div', 'арт-форматы-з');
    з.textContent = Т('Какой холст?');
    выбор.appendChild(з);
    var ряд = э('div', 'арт-форматы-ряд');
    ФОРМАТЫ.forEach(function (ф) {
      var б = э('button', 'арт-формат');
      б.type = 'button';
      var рамка = э('span', 'арт-формат-рамка');
      var к = 46 / Math.max(ф.w, ф.h);
      рамка.style.width = Math.round(ф.w * к) + 'px';
      рамка.style.height = Math.round(ф.h * к) + 'px';
      б.appendChild(рамка);
      var п = э('span');
      п.textContent = ф.к;
      б.appendChild(п);
      б.onclick = function () {
        сцена.innerHTML = '';
        сцена.appendChild(лист);
        создать(ф.w, ф.h);
      };
      ряд.appendChild(б);
    });
    выбор.appendChild(ряд);
    сцена.appendChild(выбор);
  }

  function новыйХолст() {
    var х = документ.createElement('canvas');
    х.width = W; х.height = H;
    return х;
  }

  function создать(ш, в) {
    W = ш; H = в;
    if (!лист.parentNode) { сцена.innerHTML = ''; сцена.appendChild(лист); }
    var фон = новыйХолст();
    var к = фон.getContext('2d');
    к.fillStyle = '#ffffff';
    к.fillRect(0, 0, W, H);
    слои = [{ холст: фон, имя: Т('Фон'), видим: true, прозрачность: 1 }];
    выбран = 0;
    добавитьСлой(true);
    штрих.width = W; штрих.height = H;
    собрать();
  }

  function открытьЧерновик(ч) {
    W = ч.w; H = ч.h;
    ид = ч.ид;
    родитель = ч.родитель || null;
    имяРаботы = ч.имя || '';
    Promise.all((ч.слои || []).map(function (с) {
      return картинкаИз(с.капля).then(function (и) {
        var х = новыйХолст();
        х.getContext('2d').drawImage(и, 0, 0);
        var слой = { холст: х, имя: с.имя, видим: с.видим !== false, прозрачность: с.прозрачность == null ? 1 : с.прозрачность };
        if (!с.видео) return слой;
        /* Видео не открылось — остаётся его последний кадр картинкой. */
        return открытьВидео(с.видео).then(function (в) { слой.видео = в; return слой; },
                                          function () { return слой; });
      });
    })).then(function (готовые) {
      if (!готовые.length) { создать(W || 1080, H || 1350); return; }
      слои = готовые;
      выбран = Math.max(0, Math.min(ч.выбран || слои.length - 1, слои.length - 1));
      штрих.width = W; штрих.height = H;
      собрать();
    }).catch(function () {
      CW.сказать(Т('Черновик не открылся'), 4000);
      выбратьФормат();
    });
  }

  /* ── ПАНЕЛИ ──────────────────────────────────────────────────────── */
  function собрать() {
    перерисоватьСлои();
    рисоватьПанель();
    рисоватьСвойства();
    подогнать();
    ловец.onpointerdown = вниз;
    ловец.onpointermove = веду;
    ловец.onpointerup = ловец.onpointercancel = вверх;
    ловец.oncontextmenu = function (е) { е.preventDefault(); };
  }

  /* Лист вписываем в сцену по меньшей стороне: CSS aspect-ratio сам
     этого не умеет, когда ограничены и ширина, и высота. */
  function подогнать() {
    var р = сцена.getBoundingClientRect();
    if (!р.width || !р.height) { setTimeout(подогнать, 60); return; }
    var к = Math.min((р.width - 16) / W, (р.height - 16) / H);
    лист.style.width = Math.floor(W * к) + 'px';
    лист.style.height = Math.floor(H * к) + 'px';
  }
  /* Панели над листом переносятся в два ряда на узком экране, и место
     под лист меняется не только с окном: следим за самой сценой. */
  if (окно.ResizeObserver) new окно.ResizeObserver(function () { if (W) подогнать(); }).observe(сцена);
  else окно.addEventListener('resize', подогнать);

  function кнопка(зн, подсказка, делать, класс) {
    var б = э('button', 'арт-кн' + (класс ? ' ' + класс : ''));
    б.type = 'button';
    б.title = подсказка;
    б.setAttribute('aria-label', подсказка);
    б.innerHTML = зн.length <= 2 ? '<b>' + зн + '</b>' : CW.значок(зн, 18);
    б.onclick = делать;
    return б;
  }

  var ИНСТРУМЕНТЫ = [
    ['кисть', 'кисть', 'Кисть'],
    ['карандаш', 'карандаш', 'Карандаш'],
    ['ластик', 'ластик', 'Ластик'],
    ['заливка', 'заливка', 'Заливка'],
    ['пипетка', 'пипетка', 'Пипетка']
  ];

  function рисоватьПанель() {
    верх.innerHTML = '';
    ИНСТРУМЕНТЫ.forEach(function (и) {
      верх.appendChild(кнопка(и[1], Т(и[2]), function () {
        инструмент = и[0]; рисоватьПанель(); рисоватьСвойства();
      }, инструмент === и[0] ? 'выбран' : ''));
    });
    верх.appendChild(э('span', 'арт-раздел'));
    var отм = кнопка('↶', Т('Отменить'), отменить);
    отм.disabled = !назад.length;
    верх.appendChild(отм);
    var верн = кнопка('↷', Т('Вернуть'), вернуть);
    верн.disabled = !вперёд.length;
    верх.appendChild(верн);
    верх.appendChild(э('span', 'арт-раздел'));
    верх.appendChild(кнопка('картинка', Т('Картинка или видео в новый слой'), файлВСлой));
    верх.appendChild(кнопка('слои', Т('Слои'), function () {
      слоиОкно.classList.toggle('открыто');
      рисоватьСлоиОкно();
    }, слоиОкно.classList.contains('открыто') ? 'выбран' : ''));
  }

  function рисоватьСвойства() {
    свойства.innerHTML = '';
    if (инструмент !== 'пипетка') {
      свойства.appendChild(ползунок(Т('Размер'), 1, 200, размер, function (з) { размер = з; },
                                    инструмент === 'заливка'));
      свойства.appendChild(ползунок(Т('Непрозрачность'), 5, 100, Math.round(непрозрачность * 100),
                                    function (з) { непрозрачность = з / 100; }));
    }
    var пал = э('div', 'арт-палитра');
    var свой = документ.createElement('input');
    свой.type = 'color';
    свой.className = 'арт-свой-цвет';
    свой.value = цвет;
    свой.title = Т('Свой цвет');
    свой.setAttribute('aria-label', Т('Свой цвет'));
    свой.oninput = function () { взятьЦвет(свой.value, true); };
    пал.appendChild(свой);
    недавние.concat(ПАЛИТРА.filter(function (ц) { return недавние.indexOf(ц) < 0; })).forEach(function (ц) {
      var б = э('button', 'арт-цвет' + (ц === цвет ? ' выбран' : ''));
      б.type = 'button';
      б.style.background = ц;
      б.title = ц;
      б.setAttribute('aria-label', ц);
      б.onclick = function () { взятьЦвет(ц); };
      пал.appendChild(б);
    });
    свойства.appendChild(пал);
  }

  function взятьЦвет(ц, тихо) {
    цвет = ц;
    if (ПАЛИТРА.indexOf(ц) < 0) {
      недавние = [ц].concat(недавние.filter(function (х) { return х !== ц; })).slice(0, 6);
    }
    if (инструмент === 'ластик' || инструмент === 'пипетка') инструмент = 'кисть';
    if (!тихо) { рисоватьПанель(); рисоватьСвойства(); }
  }

  function ползунок(подпись, от, до, значение, менять, скрыть) {
    var р = э('label', 'арт-ползунок');
    if (скрыть) р.style.display = 'none';
    var п = э('span');
    п.textContent = подпись;
    var ч = э('b');
    ч.textContent = значение;
    var в = документ.createElement('input');
    в.type = 'range'; в.min = от; в.max = до; в.value = значение;
    в.oninput = function () { ч.textContent = в.value; менять(Number(в.value)); };
    р.appendChild(п); р.appendChild(в); р.appendChild(ч);
    return р;
  }

  /* ── СЛОИ ────────────────────────────────────────────────────────── */
  function перерисоватьСлои() {
    лист.innerHTML = '';
    слои.forEach(function (с, и) {
      с.холст.className = 'арт-слой';
      с.холст.style.opacity = с.прозрачность;
      с.холст.style.display = с.видим ? '' : 'none';
      лист.appendChild(с.холст);
      if (и === выбран) лист.appendChild(штрих);
    });
    лист.appendChild(ловец);
    вестиВидео();
    if (слоиОкно.classList.contains('открыто')) рисоватьСлоиОкно();
  }

  function снимокСписка() {
    return { тип: 'слои', слои: слои.map(function (с) {
      return { холст: с.холст, имя: с.имя, видим: с.видим, прозрачность: с.прозрачность, видео: с.видео };
    }), выбран: выбран };
  }

  function запомнитьСписок() {
    назад.push(снимокСписка());
    if (назад.length > ОТМЕН) назад.shift();
    вперёд = [];
    изменено = true;
  }

  function добавитьСлой(тихо) {
    if (слои.length >= СЛОЁВ) { CW.сказать(Т.с('Слоёв не больше {н}', { н: СЛОЁВ })); return null; }
    if (!тихо) запомнитьСписок();
    var с = { холст: новыйХолст(), имя: Т.с('Слой {н}', { н: слои.length }), видим: true, прозрачность: 1 };
    слои.splice(выбран + 1, 0, с);
    выбран = выбран + 1;
    if (!тихо) { перерисоватьСлои(); рисоватьПанель(); }
    return с;
  }

  function рисоватьСлоиОкно() {
    слоиОкно.innerHTML = '';
    var шапка = э('div', 'арт-слои-шапка');
    var з = э('b');
    з.textContent = Т('Слои');
    шапка.appendChild(з);
    шапка.appendChild(кнопка('плюс', Т('Новый слой'), function () { добавитьСлой(); }));
    шапка.appendChild(кнопка('крест', Т('Закрыть'), function () {
      слоиОкно.classList.remove('открыто'); рисоватьПанель();
    }));
    слоиОкно.appendChild(шапка);
    for (var и = слои.length - 1; и >= 0; и--) слоиОкно.appendChild(строкаСлоя(и));
  }

  function строкаСлоя(и) {
    var с = слои[и];
    var р = э('div', 'арт-слой-строка' + (и === выбран ? ' выбран' : ''));
    var мини = документ.createElement('canvas');
    мини.width = 40; мини.height = Math.max(1, Math.round(40 * H / W));
    мини.className = 'арт-мини';
    мини.getContext('2d').drawImage(с.холст, 0, 0, мини.width, мини.height);
    р.appendChild(мини);
    var имя = э('span', 'арт-слой-имя');
    имя.textContent = с.имя;
    р.appendChild(имя);
    р.onclick = function () { выбран = и; перерисоватьСлои(); };
    var глаз = кнопка(с.видим ? 'глаз' : 'глазнет', с.видим ? Т('Спрятать') : Т('Показать'), function (е) {
      е.stopPropagation(); запомнитьСписок(); с.видим = !с.видим; перерисоватьСлои(); рисоватьПанель();
    });
    р.appendChild(глаз);
    var выше = кнопка('вверх', Т('Выше'), function (е) {
      е.stopPropagation();
      if (и >= слои.length - 1) return;
      запомнитьСписок();
      слои.splice(и, 1); слои.splice(и + 1, 0, с); выбран = и + 1;
      перерисоватьСлои(); рисоватьПанель();
    });
    выше.disabled = и >= слои.length - 1;
    р.appendChild(выше);
    var ниже = кнопка('вниз', Т('Ниже'), function (е) {
      е.stopPropagation();
      if (и <= 0) return;
      запомнитьСписок();
      слои.splice(и, 1); слои.splice(и - 1, 0, с); выбран = и - 1;
      перерисоватьСлои(); рисоватьПанель();
    });
    ниже.disabled = и <= 0;
    р.appendChild(ниже);
    var урна = кнопка('урна', Т('Удалить слой'), function (е) {
      е.stopPropagation();
      if (слои.length <= 1) return;
      запомнитьСписок();
      слои.splice(и, 1);
      выбран = Math.max(0, Math.min(выбран, слои.length - 1));
      перерисоватьСлои(); рисоватьПанель();
    });
    урна.disabled = слои.length <= 1;
    р.appendChild(урна);
    var прозр = документ.createElement('input');
    прозр.type = 'range'; прозр.min = 0; прозр.max = 100; прозр.value = Math.round(с.прозрачность * 100);
    прозр.className = 'арт-слой-прозр';
    прозр.title = Т('Непрозрачность');
    прозр.setAttribute('aria-label', Т('Непрозрачность'));
    прозр.onclick = function (е) { е.stopPropagation(); };
    прозр.onpointerdown = function () { запомнитьСписок(); };
    прозр.oninput = function () { с.прозрачность = Number(прозр.value) / 100; с.холст.style.opacity = с.прозрачность; };
    р.appendChild(прозр);
    return р;
  }

  /* ── ОТМЕНА ──────────────────────────────────────────────────────── */
  function отменить() { шаг(назад, вперёд); }
  function вернуть() { шаг(вперёд, назад); }

  function шаг(откуда, куда) {
    var з = откуда.pop();
    if (!з) return;
    if (з.тип === 'слои') {
      куда.push(снимокСписка());
      слои = з.слои.map(function (с) { return { холст: с.холст, имя: с.имя, видим: с.видим, прозрачность: с.прозрачность, видео: с.видео }; });
      выбран = Math.min(з.выбран, слои.length - 1);
    } else {
      var к = з.холст.getContext('2d');
      var сейчас = к.getImageData(з.x, з.y, з.ш, з.в);
      к.putImageData(з.данные, з.x, з.y);
      куда.push({ тип: 'пиксели', холст: з.холст, x: з.x, y: з.y, ш: з.ш, в: з.в, данные: сейчас });
    }
    изменено = true;
    перерисоватьСлои();
    рисоватьПанель();
  }

  function запомнитьПиксели(холст, до, рамка) {
    var x = Math.max(0, Math.floor(рамка[0])), y = Math.max(0, Math.floor(рамка[1]));
    var x2 = Math.min(W, Math.ceil(рамка[2])), y2 = Math.min(H, Math.ceil(рамка[3]));
    if (x2 <= x || y2 <= y) return;
    var ш = x2 - x, в = y2 - y;
    var кус = new ImageData(ш, в);
    for (var ряд = 0; ряд < в; ряд++) {
      var с = ((y + ряд) * W + x) * 4;
      кус.data.set(до.data.subarray(с, с + ш * 4), ряд * ш * 4);
    }
    назад.push({ тип: 'пиксели', холст: холст, x: x, y: y, ш: ш, в: в, данные: кус });
    if (назад.length > ОТМЕН) назад.shift();
    вперёд = [];
    изменено = true;
    рисоватьПанель();
  }

  /* ── РИСОВАНИЕ ───────────────────────────────────────────────────── */
  var пальцы = {};
  var ведём = null;      /* {ид, до, рамка, точки, кисть} */

  function точка(е) {
    var р = ловец.getBoundingClientRect();
    var д = е.pressure;
    /* Мышь и палец давления не знают: браузер даёт им 0.5 всегда.
       Ровная толщина для них честнее, чем вечное «полнажима». */
    var стилус = е.pointerType === 'pen';
    return {
      x: (е.clientX - р.left) * W / р.width,
      y: (е.clientY - р.top) * H / р.height,
      д: стилус ? Math.max(0.05, д || 0) : 1
    };
  }

  function вниз(е) {
    if (!W) return;
    пальцы[е.pointerId] = 1;
    /* Второй палец на экране — не рисование, а жест: бросаем линию. */
    if (Object.keys(пальцы).length > 1) { бросить(); return; }
    var с = слои[выбран];
    if (!с) return;
    if (!с.видим) { CW.сказать(Т('Слой спрятан: включи глаз в слоях')); return; }
    if (с.видео && инструмент !== 'пипетка') { CW.сказать(Т('На самом видео рисовать нельзя: выбери слой над ним')); return; }
    е.preventDefault();
    try { ловец.setPointerCapture(е.pointerId); } catch (ж) {}
    var т = точка(е);
    if (инструмент === 'пипетка') { пипетка(т); return; }
    if (инструмент === 'заливка') { залить(т); return; }
    var к = с.холст.getContext('2d');
    ведём = { ид: е.pointerId, до: к.getImageData(0, 0, W, H), рамка: [т.x, т.y, т.x, т.y],
              прошлая: т, середина: { x: т.x, y: т.y }, был: false };
    var кс = штрих.getContext('2d');
    кс.clearRect(0, 0, W, H);
    штрих.style.opacity = инструмент === 'ластик' ? 0 : непрозрачность;
    мазок(т, т, т);
  }

  function веду(е) {
    if (!ведём || е.pointerId !== ведём.ид) return;
    е.preventDefault();
    var все = (е.getCoalescedEvents && е.getCoalescedEvents()) || [];
    if (!все.length) все = [е];
    все.forEach(function (о) {
      var т = точка(о);
      var п = ведём.прошлая;
      var середина = { x: (п.x + т.x) / 2, y: (п.y + т.y) / 2, д: (п.д + т.д) / 2 };
      мазок(ведём.середина, п, середина);
      ведём.середина = середина;
      ведём.прошлая = т;
    });
  }

  function толщина(д) {
    if (инструмент === 'карандаш') return Math.max(1, размер / 3);
    if (инструмент === 'ластик') return размер * 1.5;
    return Math.max(0.6, размер * (0.25 + 0.75 * д));
  }

  /* Кусок линии: кривая от прошлой середины к новой через прошлую точку.
     Так линия гладкая, а не ломаная из отрезков между событиями мыши. */
  function мазок(от, через, до) {
    var т = толщина(через.д == null ? 1 : через.д);
    var р = ведём.рамка, пол = т / 2 + 2;
    [от, через, до].forEach(function (п) {
      р[0] = Math.min(р[0], п.x - пол); р[1] = Math.min(р[1], п.y - пол);
      р[2] = Math.max(р[2], п.x + пол); р[3] = Math.max(р[3], п.y + пол);
    });
    var ластик = инструмент === 'ластик';
    var к = ластик ? слои[выбран].холст.getContext('2d') : штрих.getContext('2d');
    к.save();
    к.lineCap = 'round';
    к.lineJoin = 'round';
    к.lineWidth = т;
    if (ластик) {
      к.globalCompositeOperation = 'destination-out';
      к.strokeStyle = 'rgba(0,0,0,' + непрозрачность + ')';
    } else {
      к.strokeStyle = цвет;
    }
    к.beginPath();
    к.moveTo(от.x, от.y);
    if (от === через && через === до) к.lineTo(до.x + 0.01, до.y);
    else к.quadraticCurveTo(через.x, через.y, до.x, до.y);
    к.stroke();
    к.restore();
    ведём.был = true;
  }

  function вверх(е) {
    delete пальцы[е.pointerId];
    if (!ведём || е.pointerId !== ведём.ид) return;
    var п = ведём.прошлая;
    мазок(ведём.середина, п, п);
    var с = слои[выбран];
    if (инструмент !== 'ластик') {
      var к = с.холст.getContext('2d');
      к.save();
      к.globalAlpha = непрозрачность;
      к.drawImage(штрих, 0, 0);
      к.restore();
      штрих.getContext('2d').clearRect(0, 0, W, H);
    }
    запомнитьПиксели(с.холст, ведём.до, ведём.рамка);
    ведём = null;
  }

  function бросить() {
    if (!ведём) return;
    var с = слои[выбран];
    с.холст.getContext('2d').putImageData(ведём.до, 0, 0);
    штрих.getContext('2d').clearRect(0, 0, W, H);
    ведём = null;
  }

  function пипетка(т) {
    var х = документ.createElement('canvas');
    х.width = 1; х.height = 1;
    var к = х.getContext('2d');
    слои.forEach(function (с) {
      if (!с.видим) return;
      к.globalAlpha = с.прозрачность;
      к.drawImage(с.холст, Math.floor(т.x), Math.floor(т.y), 1, 1, 0, 0, 1, 1);
    });
    var д = к.getImageData(0, 0, 1, 1).data;
    var ц = '#' + [д[0], д[1], д[2]].map(function (ч) { return ('0' + ч.toString(16)).slice(-2); }).join('');
    инструмент = 'кисть';
    взятьЦвет(ц);
  }

  /* Заливка по похожему цвету. Границы берём со ВСЕХ видимых слоёв, а
     краску кладём в выбранный: так раскрашивают контур, нарисованный
     на другом слое, — линии сверху, цвет снизу. Допуск небольшой, чтобы
     залить и сглаженный край линии, но не перелиться через неё. */
  function залить(т) {
    var с = слои[выбран];
    var к = с.холст.getContext('2d');
    var до = к.getImageData(0, 0, W, H);
    var картина = к.getImageData(0, 0, W, H);
    var д = картина.data;
    var образ = плоская().getContext('2d').getImageData(0, 0, W, H).data;
    var x0 = Math.floor(т.x), y0 = Math.floor(т.y);
    if (x0 < 0 || y0 < 0 || x0 >= W || y0 >= H) return;
    var н = (y0 * W + x0) * 4;
    var r0 = образ[н], g0 = образ[н + 1], b0 = образ[н + 2], a0 = образ[н + 3];
    var ц = parseInt(цвет.slice(1), 16);
    var R = (ц >> 16) & 255, G = (ц >> 8) & 255, B = ц & 255;
    var A = Math.round(255 * непрозрачность);
    var ДОПУСК = 48;
    function похож(и) {
      return Math.abs(образ[и] - r0) + Math.abs(образ[и + 1] - g0) + Math.abs(образ[и + 2] - b0)
           + Math.abs(образ[и + 3] - a0) <= ДОПУСК;
    }
    var был = new Uint8Array(W * H);
    var стопка = [x0, y0];
    var рамка = [x0, y0, x0 + 1, y0 + 1];
    while (стопка.length) {
      var y = стопка.pop(), x = стопка.pop();
      var л = x;
      while (л >= 0 && !был[y * W + л] && похож((y * W + л) * 4)) л--;
      л++;
      var верхний = false, нижний = false;
      for (var и = л; и < W && !был[y * W + и] && похож((y * W + и) * 4); и++) {
        был[y * W + и] = 1;
        var п = (y * W + и) * 4;
        /* Поверх старого цвета, как кладут краску, а не вместо него:
           полупрозрачная заливка не должна стирать то, что было. */
        var а = A / 255, ост = д[п + 3] / 255 * (1 - а), всего = а + ост;
        д[п] = Math.round((R * а + д[п] * ост) / (всего || 1));
        д[п + 1] = Math.round((G * а + д[п + 1] * ост) / (всего || 1));
        д[п + 2] = Math.round((B * а + д[п + 2] * ост) / (всего || 1));
        д[п + 3] = Math.round(всего * 255);
        if (y > 0) {
          var вв = (y - 1) * W + и;
          if (!был[вв] && похож(вв * 4)) { if (!верхний) { стопка.push(и, y - 1); верхний = true; } }
          else верхний = false;
        }
        if (y < H - 1) {
          var вн = (y + 1) * W + и;
          if (!был[вн] && похож(вн * 4)) { if (!нижний) { стопка.push(и, y + 1); нижний = true; } }
          else нижний = false;
        }
        if (и < рамка[0]) рамка[0] = и;
        if (и + 1 > рамка[2]) рамка[2] = и + 1;
      }
      if (y < рамка[1]) рамка[1] = y;
      if (y + 1 > рамка[3]) рамка[3] = y + 1;
    }
    к.putImageData(картина, 0, 0);
    запомнитьПиксели(с.холст, до, рамка);
  }

  function файлВСлой() {
    if (!W) return;
    CW.взятьФайл('image/*,video/*', function (ф) {
      if (/^video\//.test(ф.type) || /\.(mp4|mov|m4v|webm)$/i.test(ф.name || '')) видеоВСлой(ф);
      else картинкаВСлой(ф);
    });
  }

  function картинкаВСлой(ф) {
    картинкаИз(ф).then(function (и) {
      if (закрыто) return;
      var с = добавитьСлой();
      if (!с) return;
      с.имя = Т('Картинка');
      var к = Math.min(W / и.naturalWidth, H / и.naturalHeight, 1);
      var ш = и.naturalWidth * к, вс = и.naturalHeight * к;
      с.холст.getContext('2d').drawImage(и, (W - ш) / 2, (H - вс) / 2, ш, вс);
      перерисоватьСлои();
    }).catch(function () { CW.сказать(Т('Картинка не открылась')); });
  }

  /* ── ВИДЕО ───────────────────────────────────────────────────────── */
  function слойСВидео() {
    return слои.filter(function (с) { return с.видео; })[0] || null;
  }

  function видеоВСлой(ф) {
    if (слойСВидео()) { CW.сказать(Т('На холсте может быть только одно видео')); return; }
    if (слои.length >= СЛОЁВ) { CW.сказать(Т.с('Слоёв не больше {н}', { н: СЛОЁВ })); return; }
    открытьВидео(ф).then(function (в) {
      if (закрыто || слойСВидео()) return;
      запомнитьСписок();
      слойВидео(в, Т('Видео'));
      /* Сразу даём чистый слой над видео: на нём и рисуют. */
      if (выбран === слои.length - 1 && слои.length < СЛОЁВ) добавитьСлой(true);
      else if (выбран < слои.length - 1) выбран++;
      перерисоватьСлои();
      рисоватьПанель();
      сказатьДлинное(в);
    }).catch(function () { CW.сказать(Т('Видео не открылось'), 4000); });
  }

  function сказатьДлинное(в) {
    if (в.узел.duration > ВИДЕО_СЕК + 0.5) {
      CW.сказать(Т.с('Видео длинное: в работу войдут первые {н} секунд', { н: ВИДЕО_СЕК }), 5000);
    }
  }

  function слойВидео(в, имя) {
    var с = { холст: новыйХолст(), имя: имя, видим: true, прозрачность: 1, видео: в };
    слои.splice(выбран + 1, 0, с);
    выбран = выбран + 1;
    кадрВидео(с);
    return с;
  }

  /* Проигрыватель стоит в странице, хоть его и не видно: у айфона ролик
     вне страницы кадров не отдаёт. */
  function открытьВидео(файл) {
    return new Promise(function (дать, беда) {
      var узел = документ.createElement('video');
      var в = { узел: узел, файл: файл, адрес: URL.createObjectURL(файл) };
      ролики.push(в);
      узел.muted = true; узел.setAttribute('muted', '');
      узел.playsInline = true; узел.setAttribute('playsinline', '');
      узел.loop = true;
      узел.preload = 'auto';
      узел.style.cssText = 'position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;pointer-events:none;z-index:-1';
      документ.body.appendChild(узел);
      var срок = setTimeout(нет, 20000);
      function нет() { clearTimeout(срок); беда(new Error('video')); }
      узел.onerror = нет;
      узел.onloadeddata = function () {
        clearTimeout(срок);
        if (узел.videoWidth && узел.videoHeight) дать(в); else нет();
      };
      узел.src = в.адрес;
      играть(узел);
    });
  }

  function играть(узел) {
    var п = узел.play();
    if (п && п.catch) п.catch(function () {});
  }

  function кадрВидео(с) {
    var у = с.видео.узел;
    if (у.readyState < 2) return;
    var к = Math.min(W / у.videoWidth, H / у.videoHeight);
    var ш = у.videoWidth * к, вс = у.videoHeight * к;
    var х = с.холст.getContext('2d');
    х.clearRect(0, 0, W, H);
    х.drawImage(у, (W - ш) / 2, (H - вс) / 2, ш, вс);
  }

  /* Играет только видео, которое сейчас стоит на холсте и не спрятано. */
  function вестиВидео() {
    окно.cancelAnimationFrame(кадрИд);
    if (закрыто || бросаемСборку) return;
    var с = слойСВидео();
    var идёт = с && с.видим ? с.видео : null;
    ролики.forEach(function (в) {
      if (в === идёт) { if (в.узел.paused) играть(в.узел); } else в.узел.pause();
    });
    if (!идёт) return;
    (function шагВидео() {
      if (идёт.узел.currentTime >= ВИДЕО_СЕК) идёт.узел.currentTime = 0;
      кадрВидео(с);
      кадрИд = окно.requestAnimationFrame(шагВидео);
    })();
  }

  function клавиши(е) {
    if (!W || /^(INPUT|TEXTAREA)$/.test((е.target && е.target.tagName) || '')) return;
    var м = е.ctrlKey || е.metaKey;
    if (м && (е.key === 'z' || е.key === 'Z' || е.key === 'я' || е.key === 'Я')) {
      е.preventDefault();
      if (е.shiftKey) вернуть(); else отменить();
    } else if (м && (е.key === 'y' || е.key === 'н')) {
      е.preventDefault(); вернуть();
    } else if (!м && !е.altKey) {
      var по = { b: 'кисть', и: 'кисть', p: 'карандаш', з: 'карандаш', e: 'ластик', у: 'ластик',
                 g: 'заливка', п: 'заливка', i: 'пипетка', ш: 'пипетка' }[е.key];
      if (по) { инструмент = по; рисоватьПанель(); рисоватьСвойства(); }
    }
  }

  /* ── ГОТОВАЯ РАБОТА ──────────────────────────────────────────────── */
  function плоская(ш, в, какие) {
    var х = документ.createElement('canvas');
    х.width = ш || W; х.height = в || H;
    var к = х.getContext('2d');
    (какие || слои).forEach(function (с) {
      if (!с.видим) return;
      к.globalAlpha = с.прозрачность;
      к.drawImage(с.холст, 0, 0, х.width, х.height);
    });
    return х;
  }

  function вКаплю(холст, тип, качество) {
    return new Promise(function (дать, беда) {
      холст.toBlob(function (б) { if (б) дать(б); else беда(new Error('blob')); }, тип || 'image/png', качество);
    });
  }

  function сохранить(громко) {
    if (!W) return Promise.resolve();
    var к = 320 / Math.max(W, H);
    var превью = плоская(Math.round(W * к), Math.round(H * к)).toDataURL('image/jpeg', 0.8);
    return Promise.all(слои.map(function (с) { return вКаплю(с.холст); })).then(function (капли) {
      return CW.арт.черновики.сохранить({
        ид: ид, имя: имяРаботы, w: W, h: H, превью: превью, выбран: выбран, родитель: родитель,
        слои: слои.map(function (с, и) {
          return { капля: капли[и], имя: с.имя, видим: с.видим, прозрачность: с.прозрачность,
                   видео: с.видео ? с.видео.файл : null };
        })
      });
    }).then(function (новый) {
      ид = новый;
      изменено = false;
      CW.сказать(Т('Сохранено в черновики'), 2500);
      return новый;
    }).catch(function () {
      if (громко) CW.сказать(Т('Черновик не сохранился'), 4000);
    });
  }

  /* ── РАБОТА С ВИДЕО ──────────────────────────────────────────────── */
  function видЗаписи() {
    var МР = окно.MediaRecorder;
    if (!МР || !МР.isTypeSupported) return '';
    /* mp4 первым: его играют все. */
    return ['video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4;codecs=avc1', 'video/mp4',
            'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm']
      .filter(function (в) { return МР.isTypeSupported(в); })[0] || '';
  }

  /* Звук берём из файла целиком, а не с проигрывателя: айфон не даёт
     играть вслух без нажатия. Узел заводим прямо в нажатии. Нет звука
     в ролике — работа выйдет без звука. */
  function звукВидео(файл) {
    var АК = окно.AudioContext || окно.webkitAudioContext;
    var узел = null;
    try { узел = new АК(); узел.resume(); } catch (е) { return Promise.resolve(null); }
    return файл.arrayBuffer().then(function (байты) {
      return new Promise(function (дать) {
        var п = узел.decodeAudioData(байты, дать, function () { дать(null); });
        if (п && п.catch) п.catch(function () { дать(null); });
      });
    }).catch(function () { return null; }).then(function (дорожка) {
      if (дорожка && узел.state === 'running') return { узел: узел, дорожка: дорожка };
      узел.close();
      return null;
    });
  }

  /* Слои под видео и над ним за время записи не меняются: сводим их в
     два холста и на каждый кадр кладём три картинки, а не двенадцать. */
  function собратьВидео(с, наХоде) {
    var вид = видЗаписи();
    if (!вид || !HTMLCanvasElement.prototype.captureStream) {
      return Promise.reject(new Error(Т('Этот браузер не умеет записывать видео')));
    }
    var у = с.видео.узел, место = слои.indexOf(с);
    var к = Math.min(1, 1920 / Math.max(W, H));
    var ш = Math.max(2, Math.round(W * к / 2) * 2), в = Math.max(2, Math.round(H * к / 2) * 2);
    var низ = плоская(ш, в, слои.slice(0, место)), верхние = плоская(ш, в, слои.slice(место + 1));
    var холст = документ.createElement('canvas');
    холст.width = ш; холст.height = в;
    var х = холст.getContext('2d');
    var всего = Math.min(ВИДЕО_СЕК, isFinite(у.duration) && у.duration > 0 ? у.duration : ВИДЕО_СЕК);
    var звук = null, голос = null, писарь = null, срок = 0, ид = 0, обложка = null, конец = false;

    function кадр() {
      кадрВидео(с);
      х.globalAlpha = 1;
      х.fillStyle = '#ffffff';
      х.fillRect(0, 0, ш, в);
      х.drawImage(низ, 0, 0);
      х.globalAlpha = с.прозрачность;
      х.drawImage(с.холст, 0, 0, ш, в);
      х.globalAlpha = 1;
      х.drawImage(верхние, 0, 0);
    }

    function спрятали() { if (документ.hidden && бросаемСборку) бросаемСборку(); }

    return new Promise(function (дать, беда) {
      function сорвалось() { беда(new Error(Т('Видео не собралось. Не сворачивай CubeWorld и попробуй ещё раз.'))); }
      бросаемСборку = сорвалось;
      окно.cancelAnimationFrame(кадрИд);
      документ.addEventListener('visibilitychange', спрятали);
      срок = setTimeout(сорвалось, всего * 2000 + 20000);
      звукВидео(с.видео.файл).then(function (з) {
        звук = з;
        if (конец) return;
        у.pause();
        у.loop = false;
        return new Promise(function (готово) {
          if (у.currentTime === 0) { готово(); return; }
          у.onseeked = function () { у.onseeked = null; готово(); };
          у.currentTime = 0;
        });
      }).then(function () {
        if (конец) return;
        кадр();
        var поток = холст.captureStream(30);
        if (звук) {
          var куда = звук.узел.createMediaStreamDestination();
          голос = звук.узел.createBufferSource();
          голос.buffer = звук.дорожка;
          голос.connect(куда);
          куда.stream.getAudioTracks().forEach(function (д) { поток.addTrack(д); });
        }
        var куски = [];
        писарь = new окно.MediaRecorder(поток, { mimeType: вид, videoBitsPerSecond: 6000000, audioBitsPerSecond: 128000 });
        писарь.ondataavailable = function (е) { if (е.data && е.data.size) куски.push(е.data); };
        писарь.onerror = сорвалось;
        писарь.onstop = function () {
          if (конец) return;
          var тип = вид.split(';')[0];
          var капля = new Blob(куски, { type: тип });
          if (!капля.size || !обложка) { сорвалось(); return; }
          /* Без длины в шапке webm не перематывается. */
          (тип === 'video/webm'
            ? CW.нужен('shared/видеостол.js').then(function () { return CW.видеостол.починитьДлину(капля, всего); })
            : Promise.resolve(капля)
          ).then(function (готовый) {
            return обложка.then(function (о) {
              дать({ ролик: new File([готовый], 'art.' + тип.slice(6), { type: тип }), обложка: о, w: ш, h: в });
            });
          }).catch(сорвалось);
        };
        return у.play().then(function () {
          if (конец) return;
          писарь.start(1000);
          if (голос) голос.start(0, у.currentTime, всего);
          (function шагЗаписи() {
            if (конец) return;
            кадр();
            var т = у.currentTime;
            /* Обложка — не самый первый кадр: он часто чёрный. */
            if (!обложка && (т >= Math.min(0.5, всего / 2) || у.ended)) обложка = вКаплю(холст, 'image/jpeg', 0.92);
            наХоде(Math.min(1, т / всего));
            if (у.ended || т >= всего) {
              у.pause();
              setTimeout(function () { if (!конец) писарь.stop(); }, 150);
              return;
            }
            ид = окно.requestAnimationFrame(шагЗаписи);
          })();
        });
      }).catch(сорвалось);
    }).finally(function () {
      конец = true;
      бросаемСборку = null;
      clearTimeout(срок);
      окно.cancelAnimationFrame(ид);
      документ.removeEventListener('visibilitychange', спрятали);
      try { if (писарь && писарь.state !== 'inactive') писарь.stop(); } catch (е) {}
      if (звук) звук.узел.close();
      у.loop = true;
      вестиВидео();
    });
  }

  function опубликовать() {
    if (!W || бросаемСборку) return;
    var видео = слойСВидео();
    if (видео && видео.видим) { опубликоватьВидео(видео); return; }
    вКаплю(плоская()).then(function (капля) {
      выложить({ файл: капля, вид: 'drawing', w: W, h: H });
    }).catch(function () { CW.сказать(Т('Работа не собралась'), 4000); });
  }

  function опубликоватьВидео(с) {
    бросить();
    М.занят(true);
    собратьВидео(с, function (доля) {
      М.имя(null, Т('Собираю видео…') + ' ' + Math.round(доля * 100) + '%');
    }).then(function (о) {
      if (!закрыто) выложить({ файл: о.обложка, видео: о.ролик, вид: 'video', w: о.w, h: о.h });
    }).catch(function (е) {
      if (!закрыто) CW.сказать(е.message, 6000);
    }).then(function () {
      if (закрыто) return;
      М.занят(false);
      М.имя(null, '');
    });
  }

  function выложить(что) {
    var черновик = ид;
    что.родитель = родитель;
    что.имя = имяРаботы;
    что.готово = function () {
      изменено = false;
      if (черновик) CW.арт.черновики.убрать(черновик).catch(function () {});
      ид = null;
      М.закрыть();
    };
    CW.открыть('art-publish', что);
  }

  return М;
});
