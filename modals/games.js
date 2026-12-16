/* ═══════════════════════════════════════════════════════════════════════
   ЗАЛ ИГР.

       cubeworld-app/modals/games.js
       CW.открыть('games');

   Восемь игр, и все играются: CryptoTetris, CubeRun, DataMine,
   CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder.
   Открывается с кнопки «Игры» в полосе мира.

   ── Что здесь есть, кроме названий ────────────────────────────────
   Личный рекорд прямо на карточке. Без него зал — список слов: человек
   не помнит, играл ли он в CipherBreak и чем кончилось.

   ── Про CUBE честно ───────────────────────────────────────────────
   Игры дают очки и рекорд, а не монеты. Начисление CUBE живёт на
   сервере, и рисовать монеты в браузере значило бы врать: после
   перезагрузки они всё равно исчезнут. Раньше об этом была строка под
   карточками; её убрали — объяснение осталось в документах, в разделе
   про CUBE, а зал игр снова про игры.

   ── Четыре в ряд ──────────────────────────────────────────────────
   Два в ряд и четыре ряда давали окно 13,5 см высотой: выше, чем
   шире, с прокруткой. Четыре в ряд и два ряда — половина той высоты
   при той же ширине в 10 см.

   Сами игры лежат отдельными файлами в games/ и приезжают по нажатию;
   общая оболочка — shared/игры.js.

   ── Игры от авторов (v=1153) ──────────────────────────────────────
   Свой магазин: вкладки «Игры» (наши восемь и магазин игр),
   «Приложения», «Новые» и «Мои»; плюс в шапке — «Создать проект»
   (modals/ugame-editor.js): игра или приложение, папка с файлами.
   Играют в modals/ugame.js, в песочнице shared/песочница-игр.js.

   ── Арт (v=1171) ──────────────────────────────────────────────────
   Анна: «добавили программирование — давай раздел арт как для
   художников». Пятая вкладка «Арт» рядом с «Мои»: работы художников
   плиткой и свои подборки — «Новые», «Популярные», «Мои», «Черновики».
   Рисуют на холсте (modals/art-canvas.js) или загружают готовую
   картинку, гифку, анимацию (modals/art-publish.js); смотрят работу в
   modals/art.js — там лайк, чаевые, подарок и «Повторить».
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('games', function (данные) {
  'use strict';
  данные = данные || {};

  var М = CW.модалка({
    имя: 'игры',
    /* Без квадратной подложки и своего цвета — лилового. Подзаголовка
       «восемь штук» нет: восемь карточек видно и так, а строка под
       названием поднимала шапку. */
    /* Тот же джойстик, что на кнопке в полосе мира, которой это окно и
       открывают: человек нажал значок — и видит его же в шапке. Кубок
       обещал турнирную таблицу, которой тут нет. */
    знак: 'джойстик',
    знакЦвет: '#a78bfa',
    заголовок: Т('Игры'),
    /* v=1153 · «Создать игру» — главное новое действие зала: свой
       магазин игр от авторов. Плюс в шапке, как в остальных окнах. */
    кнопки: [{ имя: 'создать', зн: 'плюс', подсказка: Т('Создать проект'),
               делать: function () {
                 М.закрыть();
                 /* v=1171 · на вкладке «Арт» плюс открывает холст;
                    v=1174 · на «Музыке» — студию. */
                 CW.открыть(вкладка === 'art' ? 'art-canvas'
                          : вкладка === 'music' ? 'music-studio' : 'ugame-editor',
                            вкладка === 'music' ? { новый: true } : undefined);
               } }]
  });

  /* ── ВКЛАДКИ ──
     «Игры» — наши восемь и общий магазин игр от авторов;
     «Новые» — только что вышли и ждут первых оценок;
     «Мои» — то, что сделал сам, в любом состоянии. */
  /* v=1154 · Анна: «игры, приложения, новые, мои — такое меню». */
  var ВКЛАДКИ = [
    /* v=1175 · Анна: «игры приложения арт музыка новые мои». */
    { к: 'store', имя: Т('Игры') },
    { к: 'apps',  имя: Т('Приложения') },
    { к: 'art',   имя: Т('Арт') },
    /* v=1174 · Анна: «создать как минус или песню». Студия и треки. */
    { к: 'music', имя: Т('Музыка') },
    { к: 'new',   имя: Т('Новые') },
    { к: 'mine',  имя: Т('Мои') }
  ];
  var вкладка = ({ store: 1, apps: 1, new: 1, mine: 1, art: 1, music: 1 })[данные.вкладка] ? данные.вкладка : 'store';
  var музВкладка = 'all';
  /* v=1171 · подборка внутри «Арта». */
  var ПОДБОРКИ = [
    { к: 'new',     имя: Т('Новые') },
    { к: 'popular', имя: Т('Популярные') },
    { к: 'mine',    имя: Т('Мои') },
    { к: 'drafts',  имя: Т('Черновики') }
  ];
  var подборка = ({ new: 1, popular: 1, mine: 1, drafts: 1 })[данные.подборка] ? данные.подборка : 'new';

  var шапкаВкладок = document.createElement('div');
  шапкаВкладок.className = 'ок-фишки зи-вкладки';
  var сетка = document.createElement('div');
  сетка.className = 'зи-сетка';

  CW.нужен('shared/игры.js').then(собрать).catch(function () {
    М.пусто({ знак: 'внимание', заголовок: Т('Игры не приехали'),
              текст: Т('Проверь связь и открой зал ещё раз.') });
  });

  М.открыть();

  function собрать() {
    М.тело.innerHTML = '';
    М.тело.appendChild(шапкаВкладок);
    М.тело.appendChild(сетка);
    рисоватьВкладки();
    показать();

    /* Строки про CUBE внизу больше нет. Она объясняла, чего в зале не
       происходит, — а человек пришёл сюда играть, а не читать, за что
       начисляют монеты. Это написано в документах, в разделе про CUBE. */

    return М;
  }

  function рисоватьВкладки() {
    шапкаВкладок.innerHTML = '';
    ВКЛАДКИ.forEach(function (в) {
      var б = document.createElement('button');
      б.type = 'button';
      б.className = 'ок-фишка' + (в.к === вкладка ? ' выбрана' : '');
      б.textContent = в.имя;
      б.onclick = function () { вкладка = в.к; рисоватьВкладки(); показать(); };
      шапкаВкладок.appendChild(б);
    });
    if (М.кнопки && М.кнопки['создать']) {
      М.кнопки['создать'].title = вкладка === 'art' ? Т('Нарисовать')
                                : вкладка === 'music' ? Т('Создать трек') : Т('Создать проект');
    }
  }

  function показать() {
    сетка.innerHTML = '';
    сетка.classList.toggle('арт-сетка', вкладка === 'art');
    if (вкладка === 'art') { показатьАрт(); return; }
    if (вкладка === 'music') { показатьМузыку(); return; }
    if (вкладка === 'store') {
      CW.игрыСписок().forEach(function (и) {
        var рек = CW.рекордИгры(и.к);
        сетка.appendChild(карта(и.зн, и.цвет, и.имя,
          рек ? Т.с('рекорд {н}', { н: рек }) : Т('рекорда ещё нет'),
          Т('Играть'), function () { М.закрыть(); CW.играть(и.к); },
          { путь: '/games/' + и.к, площадке: true, имя: и.имя }));
      });
    }
    if (вкладка === 'mine') {
      сетка.appendChild(карта('плюс', '#a78bfa', Т('Создать проект'), Т('игра или приложение'),
        Т('Создать'), function () { М.закрыть(); CW.открыть('ugame-editor'); }));
    }
    var ждём = document.createElement('div');
    ждём.className = 'зи-ждём';
    ждём.textContent = Т('Загружаю игры авторов…');
    сетка.appendChild(ждём);
    var была = вкладка;
    CW.спросить('/ugames?tab=' + вкладка).then(function (о) {
      if (была !== вкладка) return;
      if (ждём.parentNode) ждём.parentNode.removeChild(ждём);
      var игры = (о && о.items) || [];
      if (!игры.length && вкладка !== 'store') {
        var пусто = document.createElement('div');
        пусто.className = 'зи-ждём';
        пусто.textContent = вкладка === 'new' ? Т('Новых пока нет')
                          : (вкладка === 'apps' ? Т('Приложений пока нет') : Т('Своих проектов пока нет'));
        сетка.appendChild(пусто);
      }
      игры.forEach(function (г) {
        var под = вкладка === 'mine' ? состояние(г)
                : ((г.author && г.author.name) || Т('автор')) + ' · ♥ ' + (г.likes || 0);
        сетка.appendChild(карта(г.icon || 'джойстик', г.color || '#a78bfa', г.title, под,
          г.kind === 'app' ? Т('Открыть') : Т('Играть'), function () { М.закрыть(); CW.открыть('ugame', { ид: г.id, игра: г }); },
          г.mine ? null : { ид: г.id, путь: '/ugames/' + г.id, имя: г.title }));
      });
    }).catch(function () {
      if (была !== вкладка) return;
      ждём.textContent = Т('Игры авторов не загрузились');
    });
  }

  /* ── МУЗЫКА (v=1174) ──
     Минусы и песни авторов. Первая карточка — студия; дальше треки с
     сервера (/utracks). Чаевые и подарок — те же монета и салют, что у
     игр: чаевые автору целиком, подарок 50/50. */
  function показатьМузыку() {
    var фишки = document.createElement('div');
    фишки.className = 'ок-фишки зи-музфишки';
    [['all', Т('Все')], ['beats', Т('Минусы')], ['songs', Т('Песни')], ['new', Т('Новые')],
     ['liked', Т('Понравилось')], ['mine', Т('Мои')]].forEach(function (ф) {
      var б = document.createElement('button');
      б.type = 'button';
      б.className = 'ок-фишка' + (музВкладка === ф[0] ? ' выбрана' : '');
      б.textContent = ф[1];
      б.onclick = function () { музВкладка = ф[0]; показать(); };
      фишки.appendChild(б);
    });
    сетка.appendChild(фишки);
    сетка.appendChild(карта('плюс', '#f472b6', Т('Создать трек'), Т('минус или песня'),
      Т('Студия'), function () { М.закрыть(); CW.открыть('music-studio'); }));
    var ждём = document.createElement('div');
    ждём.className = 'зи-ждём';
    ждём.textContent = Т('Загружаю треки…');
    сетка.appendChild(ждём);
    var была = музВкладка;
    CW.спросить('/utracks?tab=' + музВкладка).then(function (о) {
      if (вкладка !== 'music' || была !== музВкладка) return;
      if (ждём.parentNode) ждём.parentNode.removeChild(ждём);
      var треки = (о && о.items) || [];
      if (!треки.length) {
        var пусто = document.createElement('div');
        пусто.className = 'зи-ждём';
        пусто.textContent = музВкладка === 'mine' ? Т('Своих треков пока нет') : Т('Треков пока нет — сделай первый');
        сетка.appendChild(пусто);
      }
      треки.forEach(function (т) {
        var под = (т.mine ? (т.status === 'скрыта' ? Т('скрыт по жалобам') : (т.kind === 'song' ? Т('песня', 'трек') : Т('минус')))
                          : ((т.author && т.author.name) || Т('автор'))) + ' · ♥ ' + (т.likes || 0);
        сетка.appendChild(карта(т.kind === 'song' ? 'микрофон' : 'нота', т.color || '#f472b6', т.title, под,
          Т('Слушать'), function () { М.закрыть(); CW.открыть('utrack', { ид: т.id, трек: т }); },
          т.mine ? null : { ид: т.id, путь: '/utracks/' + т.id, имя: т.title }));
      });
    }).catch(function () {
      if (вкладка !== 'music' || была !== музВкладка) return;
      ждём.textContent = Т('Треки не загрузились');
    });
  }

  /* ── АРТ (v=1171) ───────────────────────────────────────────────── */
  function показатьАрт() {
    var ряд = document.createElement('div');
    ряд.className = 'ок-фишки арт-подборки';
    ПОДБОРКИ.forEach(function (п) {
      var б = document.createElement('button');
      б.type = 'button';
      б.className = 'ок-фишка' + (п.к === подборка ? ' выбрана' : '');
      б.textContent = п.имя;
      б.onclick = function () { подборка = п.к; показать(); };
      ряд.appendChild(б);
    });
    сетка.appendChild(ряд);
    /* «Нарисовать» и «Загрузить» — одной строкой над работами, каждая
       в половину ширины (v=1173, Анна: «кнопки по ширине 2, а потом
       внизу уже картины»). Художник пришёл сюда в первую очередь что-то
       выложить, а работы ниже идут ровной сеткой. */
    var действия = document.createElement('div');
    действия.className = 'арт-действия';
    [['кисть', '#f472b6', Т('Нарисовать'), Т('холст, кисти, слои'),
      function () { М.закрыть(); CW.открыть('art-canvas'); }],
     ['картинка', '#38bdf8', Т('Загрузить'), Т('картинка, GIF, анимация'), загрузитьАрт]
    ].forEach(function (д) {
      var б = document.createElement('button');
      б.type = 'button';
      б.className = 'арт-большая';
      б.innerHTML = '<span class="арт-большая-знак" style="color:' + д[1] + '">' + CW.значок(д[0], 22) + '</span>'
        + '<span class="арт-большая-текст"><b>' + CW.безопасно(д[2]) + '</b><span>'
        + CW.безопасно(д[3]) + '</span></span>';
      б.onclick = д[4];
      действия.appendChild(б);
    });
    сетка.appendChild(действия);
    var ждём = document.createElement('div');
    ждём.className = 'зи-ждём';
    ждём.textContent = Т('Загружаю работы…');
    сетка.appendChild(ждём);
    var была = подборка;
    var списокЕдет = CW.нужен('shared/арт.js').then(function () {
      if (подборка === 'drafts') return CW.арт.черновики.список();
      return CW.спросить('/art?tab=' + подборка).then(function (о) { return (о && о.items) || []; });
    });
    списокЕдет.then(function (все) {
      if (была !== подборка || вкладка !== 'art') return;
      if (ждём.parentNode) ждём.parentNode.removeChild(ждём);
      if (!все.length) {
        var пусто = document.createElement('div');
        пусто.className = 'зи-ждём';
        пусто.textContent = подборка === 'drafts' ? Т('Черновиков пока нет')
                          : (подборка === 'mine' ? Т('Своих работ пока нет') : Т('Работ пока нет'));
        сетка.appendChild(пусто);
      }
      все.forEach(function (р) {
        сетка.appendChild(подборка === 'drafts' ? плиткаЧерновика(р) : плиткаРаботы(р));
      });
    }).catch(function () {
      if (была !== подборка) return;
      ждём.textContent = подборка === 'drafts' ? Т('Черновики не открылись') : Т('Работы не загрузились');
    });
  }

  function плитка(картинка, имя, под) {
    var к = document.createElement('div');
    к.className = 'арт-плитка';
    к.setAttribute('role', 'button');
    к.tabIndex = 0;
    к.innerHTML = '<span class="арт-картинка"><img alt="" loading="lazy" src="' + CW.безопасно(картинка) + '"></span>'
      + '<span class="зи-имя">' + CW.безопасно(имя) + '</span>'
      + '<span class="зи-рек">' + CW.безопасно(под) + '</span>';
    return к;
  }

  function плиткаРаботы(р) {
    var под = подборка === 'mine'
      ? (р.status === 'скрыта' ? Т('скрыта по жалобам') : '♥ ' + (р.likes || 0))
      : ((р.author && р.author.name) || Т('автор')) + ' · ♥ ' + (р.likes || 0);
    var к = плитка(CW.файл(р.image), р.title, под);
    function открыть() { М.закрыть(); CW.открыть('art', { ид: р.id, работа: р }); }
    к.onclick = открыть;
    к.onkeydown = function (е) { if (е.key === 'Enter' || е.key === ' ') { е.preventDefault(); открыть(); } };
    if (!р.mine) {
      var ряд = document.createElement('span');
      ряд.className = 'зи-деньги';
      [['tip', 'монета', Т('Чаевые')], ['gift', 'салют', Т('Подарок')]].forEach(function (в) {
        var б = document.createElement('button');
        б.type = 'button';
        б.className = 'зи-дар';
        б.title = в[2];
        б.setAttribute('aria-label', в[2]);
        б.innerHTML = CW.значок(в[1], 14);
        б.onclick = function (е) {
          е.stopPropagation();
          CW.открыть('ugame-money', { ид: р.id, путь: '/art/' + р.id, вид: в[0], имя: р.title });
        };
        ряд.appendChild(б);
      });
      к.appendChild(ряд);
    }
    return к;
  }

  function плиткаЧерновика(ч) {
    var к = плитка(ч.превью || '', ч.имя || Т('Без названия'), '');
    var когда = к.querySelector('.зи-рек');
    try { когда.textContent = new Date(ч.t).toLocaleString(CW.язык ? CW.язык() : undefined,
      { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (е) {}
    function открыть() { М.закрыть(); CW.открыть('art-canvas', { черновик: ч.ид }); }
    к.onclick = открыть;
    к.onkeydown = function (е) { if (е.key === 'Enter' || е.key === ' ') { е.preventDefault(); открыть(); } };
    var урна = document.createElement('button');
    урна.type = 'button';
    урна.className = 'арт-урна';
    урна.title = Т('Удалить черновик');
    урна.setAttribute('aria-label', Т('Удалить черновик'));
    урна.innerHTML = CW.значок('урна', 13);
    урна.onclick = function (е) {
      е.stopPropagation();
      CW.арт.черновики.убрать(ч.ид).then(показать).catch(function () {});
    };
    к.appendChild(урна);
    return к;
  }

  function загрузитьАрт() {
    var в = document.createElement('input');
    в.type = 'file';
    в.accept = 'image/png,image/jpeg,image/webp,image/gif';
    в.onchange = function () {
      var ф = в.files && в.files[0];
      if (!ф) return;
      if (!/^image\/(png|jpeg|webp|gif)$/.test(ф.type || '')) { CW.сказать(Т('Подходят PNG, JPG, WebP и GIF')); return; }
      if (ф.size > 25 * 1024 * 1024) { CW.сказать(Т('Файл больше 25 МБ')); return; }
      var адрес = URL.createObjectURL(ф);
      var и = new Image();
      и.onload = function () {
        var ш = и.naturalWidth, вс = и.naturalHeight;
        URL.revokeObjectURL(адрес);
        CW.нужен('shared/арт.js').then(function () { return CW.арт.вид(ф); }).then(function (вид) {
          М.закрыть();
          CW.открыть('art-publish', { файл: ф, вид: вид, w: ш, h: вс,
                                      имя: String(ф.name || '').replace(/\.[^.]+$/, '').slice(0, 60) });
        });
      };
      и.onerror = function () { URL.revokeObjectURL(адрес); CW.сказать(Т('Картинка не открылась')); };
      и.src = адрес;
    };
    в.click();
  }

  function состояние(г) {
    if (г.status === 'магазин') return Т('в магазине') + ' · ♥ ' + (г.likes || 0);
    if (г.status === 'скрыта') return Т('скрыта по жалобам');
    return Т('в новых') + ' · ♥ ' + (г.likes || 0);
  }

  /* v=1157 · Анна: «где кнопки чаевые автору или подарок… для 8
     дефолтных тоже». Под «Играть» — две маленькие кнопки: монета
     (чаевые) и салют (подарок). У встроенных игр автор — CubeWorld,
     всё уходит площадке; у игр авторов — как в окне игры. На своих
     проектах их нет. Карточка теперь div: кнопка в кнопке не живёт. */
  function карта(зн, цвет, имя, под, слово, делать, деньги) {
    var к = document.createElement('div');
    к.className = 'зи-карта';
    к.setAttribute('role', 'button');
    к.tabIndex = 0;
    к.innerHTML =
        '<span class="зи-знак">' + (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+\/=]+$/.test(зн)
          ? '<img alt="" src="' + зн + '">' : CW.значок(зн)) + '</span>'
      + '<span class="зи-имя">' + CW.безопасно(имя) + '</span>'
      + '<span class="зи-рек">' + CW.безопасно(под) + '</span>'
      + '<span class="зи-играть">' + CW.безопасно(слово) + '</span>';
    к.querySelector('.зи-знак').style.color = цвет;
    к.onclick = делать;
    к.onkeydown = function (е) { if (е.key === 'Enter' || е.key === ' ') { е.preventDefault(); делать(); } };
    if (деньги) {
      var ряд = document.createElement('span');
      ряд.className = 'зи-деньги';
      [['tip', 'монета', Т('Чаевые')], ['gift', 'салют', Т('Подарок')]].forEach(function (в) {
        var б = document.createElement('button');
        б.type = 'button';
        б.className = 'зи-дар';
        б.title = в[2];
        б.setAttribute('aria-label', в[2]);
        б.innerHTML = CW.значок(в[1], 14);
        б.onclick = function (е) {
          е.stopPropagation();
          CW.открыть('ugame-money', { ид: деньги.ид, путь: деньги.путь, площадке: деньги.площадке,
                                      вид: в[0], имя: деньги.имя });
        };
        ряд.appendChild(б);
      });
      к.appendChild(ряд);
    }
    return к;
  }

  return М;
});
