/* ═══════════════════════════════════════════════════════════════════════
   КАРТА МИССИЙ — путь через вселенную CubeWorld, уровень за уровнем.

       cubeworld-app/modals/missions.js
       CW.открыть('missions');
       CW.открыть('missions', { первый: true });   первый вход: приветствие
       CW.открыть('missions', { дух: true });      сразу выбор духа
       CW.открыть('missions', { гость: true });    титулка до входа

   v=1202 · Анна: «люди не понимают, что делать при входе… карта, и
   пошаговое ознакомление с CubeWorld через неё, как в GTA выполняем
   миссии… Ты выбираешь как один куб, он же как дух, туда можно вставить
   аватар, или фото, или видео… и он летает по вселенной cube-world и
   узнаёт её… чтобы это было как уровни прохождения игры».

   ── Как выглядит ───────────────────────────────────────────────────
   Сверху — твой дух (куб, который вертится) и звание. Ниже — путь через
   космос: 25 зон, 125 планет-уровней — от ключа на
   титулке до «Разума и Духа CubeWorld». Пройденные — золотые с галочкой,
   текущий — светится, и над ним висит дух; пропущенные — серые.
   Замков нет: любой уровень можно начать сразу. Открыв карту, дух перелетает с прошлого уровня на текущий.

   Нажал планету — снизу карточка: что сделать и кнопка «Начать», которая
   ведёт прямо туда, где это делается.

   Что и чем засчитывается — shared/миссии.js; считает сервер.
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('missions', function (данные) {
  'use strict';
  данные = данные || {};

  стили();

  var М = CW.стойка({
    имя: 'missions',
    знак: 'ракета',
    знакЦвет: '#f59e0b',
    заголовок: Т('Карта миссий'),
    поля: false,
    кнопки: данные.гость ? [] : [{ имя: 'дух', зн: 'призрак', подсказка: Т('Цвет и прозрачность'),
               делать: function () { выборДуха(); } }]
  });
  М.тело.classList.add('мс');
  М.тело.innerHTML = '<div class="пусто-строка">' + (CW.ждём ? CW.ждём.текст() : '…') + '</div>';
  М.открыть();

  var Р = null;          /* разобранный ответ сервера */
  var выбран = -1;       /* открытая карточка уровня */

  /* v=1252 · Правило проекта: всё всплывающее закрывается и крестиком,
     и нажатием мимо. Карточка уровня — тоже: нажал в пустое место карты
     (не на карточку и не на другую планету) — карточка спряталась. */
  М.тело.addEventListener('click', function (е) {
    var к = М.тело.querySelector('.мс-карточка');
    if (!к || к.hidden) return;
    var т = е.target;
    if (!т || !М.тело.contains(т)) return;   /* кнопку карточки уже перерисовали */
    if (т && т.closest && (т.closest('.мс-карточка') || т.closest('.мс-планета'))) return;
    к.hidden = true; выбран = -1;
  });

  CW.нужен('shared/миссии.js').then(function () {
    /* Гость (титулка до входа): сервера спрашивать не о чем — показываем
       весь путь, а первый урок учит входить по ключу. */
    if (данные.гость) return CW.миссии.разобрать({ done: [], skipped: [] });
    return CW.миссии.узнать();
  }).then(function (р) {
    Р = р;
    собрать();
    /* Первый вход: сразу карточка текущего уровня — после ключа это
       «Выбери аватара». */
    if (данные.дух && !данные.гость) setTimeout(выборДуха, 0);
    else if (данные.первый && !данные.гость) setTimeout(function () { карточка(Р.текущий); }, 900);
  }).catch(function () {
    М.пусто({ знак: 'внимание', заголовок: Т('Карта не загрузилась'),
              текст: Т('Проверь связь и открой карту ещё раз.') });
  });

  /* ═══ СБОРКА ═══ */
  function собрать() {
    CW.миссии.запомнитьПройденное(Р);
    var д = Р.данные || {};
    var доля = Math.round(Р.сделано * 100 / Р.всего);

    М.тело.innerHTML =
        '<div class="мс-верх">'
      +   '<div class="мс-дух-место"></div>'
      +   '<div class="мс-кто">'
      +     '<div class="мс-звание">' + CW.безопасно(Т(Р.звание)) + '</div>'
      +     '<div class="мс-подпись">'
      +       CW.безопасно(Т.с('Пройдено {н} из {всего}', { н: Р.сделано, всего: Р.всего }))
      +       (данные.гость ? ''
               : ' · ' + CW.безопасно(Т.с('личный уровень {н}', { н: д.level || 1 }))
                 + ' · ' + (д.xp || 0) + ' XP')
      +     '</div>'
      +     '<div class="мс-полоса"><i style="width:' + доля + '%"></i></div>'
      +   '</div>'
      + '</div>'
      + (данные.первый || данные.гость
          ? '<div class="мс-привет">'
            + CW.безопасно(Т('Добро пожаловать в CubeWorld! Это твоя карта: пройди все уровни, узнай вселенную и стань Духом и Разумом в теле человека во вселенной CubeWorldSpace.'))
            + ' ' + CW.безопасно(Т('Что уже умеешь, засчитается само, а знакомое можно пропустить.'))
            + '</div>'
          : '')
      + '<div class="мс-путь"></div>'
      + '<div class="мс-карточка" hidden></div>';

    var верхДух = М.тело.querySelector('.мс-дух-место');
    верхДух.appendChild(CW.миссии.кубДуха(64));
    if (!данные.гость) {
      верхДух.onclick = function () { менюДуха(верхДух); };
      верхДух.title = Т('Твой дух');
    }

    рисоватьПуть();
  }

  /* ═══ ПУТЬ ═══
     Сверху вниз. Перед первым уровнем каждой зоны — табличка зоны.
     Планеты стоят змейкой: середина, право, середина, лево. */
  var ШАГ = 104, ТАБЛИЧКА = 62, ВЕРХ = 24;
  var ЗМЕЙКА = [50, 76, 50, 24];

  function рисоватьПуть() {
    var путь = М.тело.querySelector('.мс-путь');
    путь.innerHTML = '';
    var точки = [];
    var y = ВЕРХ, зона = '';
    var цветЗоны = {};
    CW.миссии.ЗОНЫ.forEach(function (з) { цветЗоны[з.к] = з; });

    Р.уровни.forEach(function (у, и) {
      var м = у.м;
      if (м.зона !== зона) {
        зона = м.зона;
        var з = цветЗоны[зона];
        var т = document.createElement('div');
        т.className = 'мс-зона';
        т.style.top = y + 'px';
        т.style.setProperty('--цвет', з.цвет);
        var номерЗоны = CW.миссии.ЗОНЫ.indexOf(з) + 1;
        т.innerHTML = '<span class="зн">' + CW.значок(з.знак, 16) + '</span>'
                    + '<span>' + CW.безопасно(Т.с('Зона {н}', { н: номерЗоны })) + ' · '
                    + CW.безопасно(Т(з.имя)) + '</span>';
        путь.appendChild(т);
        y += ТАБЛИЧКА;
      }
      var x = ЗМЕЙКА[и % ЗМЕЙКА.length];
      var cy = y + ШАГ / 2 - 8;
      точки.push({ x: x, y: cy, у: у, цвет: цветЗоны[м.зона].цвет });

      var п = document.createElement('button');
      п.type = 'button';
      п.className = 'мс-планета'
        + (у.готов ? ' готов' : '')
        + (у.мимо ? ' мимо' : '')
        + (и === Р.текущий ? ' сейчас' : '')
        + (!у.готов && !у.мимо && и > Р.текущий && Р.текущий >= 0 ? ' впереди' : '')
        + (м.финал ? ' финал' : '');
      п.style.left = x + '%';
      п.style.top = cy + 'px';
      п.style.setProperty('--цвет', цветЗоны[м.зона].цвет);
      п.setAttribute('aria-label', Т.с('Уровень {н}', { н: у.номер }) + ': ' + Т(м.имя));
      п.innerHTML =
          '<span class="шар">' + CW.значок(м.знак, 22) + '</span>'
        + '<span class="номер">' + у.номер + '</span>'
        + (у.готов ? '<span class="галка">' + CW.значок('галка', 12) + '</span>' : '')
        + '<span class="имя">' + CW.безопасно(Т(м.имя)) + '</span>';
      п.onclick = function () { карточка(и); };
      путь.appendChild(п);
      y += ШАГ;
    });

    var высота = y + 40;
    путь.style.height = высота + 'px';

    /* Линия пути: пройденная часть сплошная и светится, дальше пунктир. */
    var ш = путь.clientWidth || 360;
    function X(п) { return п.x * ш / 100; }
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'мс-линия');
    svg.setAttribute('width', ш);
    svg.setAttribute('height', высота);
    svg.setAttribute('viewBox', '0 0 ' + ш + ' ' + высота);
    for (var и = 1; и < точки.length; и++) {
      var а = точки[и - 1], б = точки[и];
      var ср = (а.y + б.y) / 2;
      var d = 'M' + X(а) + ' ' + а.y + ' C' + X(а) + ' ' + ср + ' ' + X(б) + ' ' + ср + ' ' + X(б) + ' ' + б.y;
      var л = document.createElementNS(svgNS, 'path');
      л.setAttribute('d', d);
      var прош = function (у) { return у.готов || у.мимо; };
      var пройден = прош(а.у) && (прош(б.у) || б.у === (Р.уровни[Р.текущий] || {}));
      л.setAttribute('class', пройден ? 'пройден' : 'впереди');
      if (пройден) {
        л.style.stroke = б.цвет;
        /* Свечение — широкая полупрозрачная линия под основной, а не
           фильтр тени: фильтр на длинной картинке тормозил прокрутку. */
        var с = л.cloneNode();
        с.setAttribute('class', 'свет');
        svg.appendChild(с);
      }
      svg.appendChild(л);
    }
    путь.insertBefore(svg, путь.firstChild);

    /* Звёзды — один раз, фоном пути. */
    var небо = document.createElement('div');
    небо.className = 'мс-звёзды';
    /* v=1205 · Анна: «на компе слайдер висит, не крутит, потом дёргается».
       Звёзды были 70 градиентами на всю высоту пути (больше 10 000 точек),
       и браузер перерисовывал их при каждой прокрутке. Теперь — одна
       маленькая картинка, нарисованная один раз и повторённая плиткой. */
    небо.style.backgroundImage = 'url("' + плиткаЗвёзд() + '")';
    путь.insertBefore(небо, путь.firstChild);

    /* Дух над текущим уровнем (или над последним, если пройдено всё). */
    var цель = Р.текущий >= 0 ? Р.текущий : точки.length - 1;
    var откуда = Math.max(0, цель - 1);
    var дух = document.createElement('div');
    дух.className = 'мс-летун';
    дух.appendChild(CW.миссии.кубДуха(40));
    путь.appendChild(дух);
    function встать(т) {
      /* Сбоку сверху от планеты, а не над ней: над первой планетой зоны
         висит табличка зоны, и дух ложился бы на неё. */
      /* v=1245 · Сбоку с внешней стороны змейки: у правой планеты справа,
         у левой слева. У средней - с той стороны, где НЕ стоит прошлая
         планета: иначе дух ложился на подпись прошлого уровня (на
         первом уровне закрывал «Войти ключом»). */
      var и = точки.indexOf(т), пред = и > 0 ? точки[и - 1] : null;
      var слева = т.x < 50 || (т.x === 50 && пред && пред.x > 50);
      дух.style.transform = 'translate(' + (X(т) + (слева ? -78 : 34)) + 'px,' + (т.y - 64) + 'px)';
    }
    встать(точки[откуда]);
    /* Перелёт: дух стартует с прошлого уровня и летит к текущему. */
    requestAnimationFrame(function () {
      setTimeout(function () { дух.classList.add('летит'); встать(точки[цель]); }, 450);
    });

    /* Прокрутить к текущему уровню. */
    if (цель > 1) setTimeout(function () {
      var пл = путь.querySelectorAll('.мс-планета')[цель];
      if (пл && пл.scrollIntoView) {
        try { пл.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (е) { пл.scrollIntoView(); }
      }
    }, 250);

    if (Р.текущий < 0) {
      var финал = document.createElement('div');
      финал.className = 'мс-победа';
      финал.textContent = Т('Весь путь пройден. Ты Разум и Дух CubeWorld!');
      путь.appendChild(финал);
    }
  }

  /* ═══ КАРТОЧКА УРОВНЯ ═══
     Что сделать и одна главная кнопка. Под ней — «Пропустить, уже
     знаю»: Анна: «ты можешь проходить, а можешь пользоваться, если уже
     знаешь». Пропуск двигает путь дальше, но опыта за него нет. */
  var плиткаГотова = '';
  function плиткаЗвёзд() {
    if (плиткаГотова) return плиткаГотова;
    var х = document.createElement('canvas');
    х.width = 360; х.height = 480;
    var к = х.getContext('2d');
    for (var и = 0; и < 26; и++) {
      к.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.6 + 0.25).toFixed(2) + ')';
      к.beginPath();
      к.arc(Math.random() * 360, Math.random() * 480, Math.random() * 0.9 + 0.4, 0, Math.PI * 2);
      к.fill();
    }
    плиткаГотова = х.toDataURL('image/png');
    return плиткаГотова;
  }

  function карточка(и) {
    var к = М.тело.querySelector('.мс-карточка');
    if (!к) return;
    if (выбран === и && !к.hidden) { к.hidden = true; выбран = -1; return; }
    выбран = и;
    var у = Р.уровни[и], м = у.м;
    var состояние = у.готов ? Т('Пройдено')
                  : у.мимо ? Т('Пропущено')
                  : и === Р.текущий ? Т('Текущая миссия') : Т('Впереди');
    var главная = '', вторая = '';
    if (данные.гость) {
      главная = м.к === 'key_login'
        ? '<button type="button" class="мс-к-начать" data-д="войти">' + CW.значок('ключик', 16) + ' ' + CW.безопасно(Т('Войти по ключу')) + '</button>'
        : '<div class="мс-к-тихо">' + CW.безопасно(Т('Войди по ключу, и путь начнётся.')) + '</div>';
    } else if (у.готов) {
      if (м.идти && м.вид !== 'урок') главная = '<button type="button" class="мс-к-начать тихая" data-д="идти">' + CW.безопасно(Т('Открыть ещё раз')) + '</button>';
    } else if (м.вид === 'урок') {
      главная = '<button type="button" class="мс-к-начать" data-д="понял">' + CW.значок('галка', 16) + ' ' + CW.безопасно(Т('Понятно')) + '</button>';
    } else if (м.идти) {
      главная = '<button type="button" class="мс-к-начать" data-д="идти">' + CW.значок('ракета', 16) + ' ' + CW.безопасно(Т('Начать')) + '</button>';
    }
    if (!данные.гость && !у.готов && м.к === 'photo') {
      вторая += '<button type="button" class="мс-к-начать тихая" data-д="аноним">' + CW.значок('маска', 16) + ' ' + CW.безопасно(Т('Остаться анонимным')) + '</button>';
    }
    if (!данные.гость && !у.готов && !у.мимо && !м.финал && м.вид !== 'урок' && м.к !== 'photo') {
      вторая = '<button type="button" class="мс-к-мимо" data-д="мимо">' + CW.безопасно(м.к === 'look' ? Т('Пропустить') : Т('Пропустить, уже знаю')) + '</button>';
    }
    к.innerHTML =
        '<div class="мс-к-верх">'
      +   '<span class="мс-к-номер">' + CW.безопасно(Т.с('Уровень {н}', { н: у.номер })) + '</span>'
      +   '<span class="мс-к-сост' + (у.готов ? ' готов' : '') + '">' + CW.безопасно(состояние) + '</span>'
      +   '<button type="button" class="мс-к-закрыть" aria-label="' + CW.безопасно(Т('Закрыть')) + '">' + CW.значок('крест', 16) + '</button>'
      + '</div>'
      + '<div class="мс-к-имя">' + CW.безопасно(Т(м.имя)) + '</div>'
      + '<div class="мс-к-текст">' + CW.безопасно(Т(м.текст)) + '</div>'
      + главная + вторая;
    к.hidden = false;
    к.querySelector('.мс-к-закрыть').onclick = function () { к.hidden = true; выбран = -1; };
    Array.prototype.forEach.call(к.querySelectorAll('[data-д]'), function (кн) {
      кн.onclick = function () {
        var д = кн.getAttribute('data-д');
        if (д === 'войти') { войтиНаТитулке(); return; }
        if (д === 'понял') { отметить(м, 'заглянул'); return; }
        if (д === 'аноним') { отметить(м, 'заглянул'); return; }
        if (д === 'мимо') { отметить(м, 'пропустить'); return; }
        начать(м, у);
      };
    });
  }

  /* Урок прочитан или уровень пропущен: пишем серверу и сразу
     перерисовываем путь — дух перелетает на следующий уровень. */
  function отметить(м, как) {
    var д = Р.данные || {};
    CW.миссии[как](Р, м.к);
    if (как === 'заглянул') {
      д.done = (д.done || []).concat([м.к]);
      if (д.xp != null) д.xp = Number(д.xp) + 40;
      CW.сказать(Т.с('Уровень пройден: {имя}', { имя: Т(м.имя) }));
    } else {
      д.skipped = (д.skipped || []).concat([м.к]);
    }
    Р = CW.миссии.разобрать(д);
    выбран = -1;
    собрать();
  }

  function войтиНаТитулке() {
    М.закрыть();
    var вход = document.getElementById('вход');
    if (вход) {
      вход.classList.add('раскрыт');
      var поле = document.getElementById('ключ');
      if (поле) setTimeout(function () { try { поле.focus(); } catch (е) {} }, 200);
    }
  }

  function начать(м, у) {
    if (м.идти === 'дух') { выборДуха(); return; }
    if (!м.идти) return;
    /* «Загляни в раздел» засчитывается самим заходом. А где карта только
       показывает кнопку (м.указка, v=1293), — когда её нажали. */
    if (м.вид === 'v' && !у.готов && !м.указка) CW.миссии.заглянул(Р, м.к);
    /* Окно из окна: крестик того окна возвращает на карту. */
    CW.вернутьсяВ(function () { CW.открыть('missions'); });
    М.закрыть();
    try {
      var п = м.идти();
      Promise.resolve(п).then(function () { CW.вернутьсяВ(null); }, function () { CW.вернутьсяВ(null); });
    } catch (е) { CW.вернутьсяВ(null); }
  }

  /* ═══ ДУХ ═══
     Куб с аватаром, ползунки и меню веером живут в shared/миссии.js:
     тот же дух летает и по миру. Здесь — только перерисовать карту,
     когда дух выбран: уровень «Твой дух-куб» засчитывается сразу. */
  function выборДуха() {
    CW.миссии.выборДуха(духВыбран);
  }
  function духВыбран(д) {
    if (!Р) return;
    Р.данные.spirit = JSON.stringify(д);
    if ((Р.данные.done || []).indexOf('spirit') < 0) Р.данные.done = (Р.данные.done || []).concat(['spirit']);
    Р = CW.миссии.разобрать(Р.данные);
    данные.первый = false;
    собрать();
  }
  /* Нажатие на куб в шапке — то же меню, что у летающего духа. Пункт,
     который уводит в другое окно, закрывает карту и оставляет дорогу
     назад. */
  function менюДуха(узел) {
    CW.миссии.меню(узел, {
      вКарте: true,
      послеВыбора: духВыбран,
      передДелом: function () {
        CW.вернутьсяВ(function () { CW.открыть('missions'); });
        М.закрыть();
      }
    });
  }

  /* ═══ ВИД ═══ */
  function стили() {
    if (document.getElementById('мс-стили')) return;
    var с = document.createElement('style');
    с.id = 'мс-стили';
    с.textContent = [
      '.мс{padding:0!important;background:radial-gradient(120% 60% at 50% 0%,#1c1f4a 0%,#0b0d22 55%,#05060f 100%);color:#e8ecff;}',
      '.мс-верх{display:flex;align-items:center;gap:14px;padding:16px 16px 12px;position:sticky;top:0;z-index:5;background:#141737;border-bottom:1px solid rgba(255,255,255,.06);}',
      '.мс-дух-место{cursor:pointer;flex:0 0 auto;padding:6px;}',
      '.мс-кто{flex:1;min-width:0;}',
      '.мс-звание{font-weight:800;font-size:17px;background:linear-gradient(90deg,#fde68a,#f59e0b,#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent;}',
      '.мс-подпись{font-size:12.5px;opacity:.75;margin:3px 0 8px;}',
      '.мс-полоса{height:7px;border-radius:7px;background:rgba(255,255,255,.1);overflow:hidden;}',
      '.мс-полоса i{display:block;height:100%;border-radius:7px;background:linear-gradient(90deg,#22d3ee,#a78bfa,#f59e0b);transition:width .8s;}',
      '.мс-привет{margin:12px 16px 0;padding:12px 14px;border-radius:14px;background:rgba(34,211,238,.1);border:1px solid rgba(34,211,238,.3);font-size:14px;line-height:1.4;}',
      '.мс-путь{position:relative;margin:0 6px;contain:layout paint;}',
      '.мс-звёзды{position:absolute;inset:0;pointer-events:none;opacity:.9;background-repeat:repeat;background-size:360px 480px;}',
      '.мс-линия{position:absolute;left:0;top:0;pointer-events:none;}',
      '.мс-линия path{fill:none;stroke-width:5;stroke-linecap:round;}',
      '.мс-линия path.впереди{stroke:rgba(255,255,255,.18);stroke-dasharray:2 11;}',
      '.мс-линия path.пройден{opacity:.9;}',
      '.мс-линия path.свет{stroke-width:13;opacity:.22;}',
      '.мс-зона{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;white-space:nowrap;padding:7px 14px;border-radius:999px;font-size:13px;font-weight:700;letter-spacing:.02em;color:var(--цвет);background:rgba(10,12,30,.85);border:1px solid var(--цвет);box-shadow:0 0 18px -6px var(--цвет);z-index:2;}',
      '.мс-зона .зн{display:flex;}',
      '.мс-планета{position:absolute;transform:translate(-50%,-50%);width:64px;height:64px;padding:0;border:0;background:none;color:#fff;cursor:pointer;z-index:3;-webkit-tap-highlight-color:transparent;}',
      '.мс-планета .шар{position:absolute;inset:0;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 32% 28%,#fff8 0,var(--цвет) 30%,#0b0d22 100%);box-shadow:0 0 0 3px rgba(255,255,255,.12),0 8px 22px -6px var(--цвет);transition:transform .2s;}',
      '.мс-планета:active .шар{transform:scale(.92);}',
      '.мс-планета .номер{position:absolute;left:-6px;top:-6px;min-width:22px;height:22px;border-radius:11px;background:#0b0d22;border:2px solid var(--цвет);font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;padding:0 4px;}',
      '.мс-планета .галка{position:absolute;right:-4px;top:-4px;width:22px;height:22px;border-radius:50%;background:#f59e0b;color:#1a1300;display:flex;align-items:center;justify-content:center;box-shadow:0 0 10px #f59e0b;}',
      '.мс-планета .имя{position:absolute;top:70px;left:50%;transform:translateX(-50%);width:130px;font-size:12px;font-weight:600;line-height:1.2;text-align:center;text-shadow:0 1px 4px #000;}',
      '.мс-планета.готов .шар{box-shadow:0 0 0 3px #f59e0b,0 0 22px -2px #f59e0b;}',
      '.мс-планета.сейчас .шар{box-shadow:0 0 0 3px #fff,0 0 22px 4px var(--цвет);}',
      '.мс-планета.сейчас .шар::after{content:"";position:absolute;inset:-8px;border-radius:50%;border:3px solid #fff8;box-shadow:0 0 26px 8px var(--цвет);animation:мс-пульс 1.6s ease-in-out infinite;will-change:transform,opacity;pointer-events:none;}',
      '.мс-планета.впереди .шар{filter:saturate(.45) brightness(.8);}',
      '.мс-планета.впереди .имя{opacity:.7;}',
      '.мс-планета.мимо .шар{background:radial-gradient(circle at 32% 28%,#fff3 0,#3a3f63 35%,#0b0d22 100%);box-shadow:0 0 0 2px rgba(255,255,255,.18);color:#ffffffaa;}',
      '.мс-планета.мимо .имя{opacity:.55;}',
      '.мс-планета.финал{width:78px;height:78px;}',
      '.мс-планета.финал .имя{top:84px;}',
      '@keyframes мс-пульс{0%,100%{transform:scale(.9);opacity:.15;}50%{transform:scale(1.08);opacity:.9;}}',
      '.мс-летун{position:absolute;left:0;top:0;z-index:4;pointer-events:none;}',
      '.мс-летун.летит{transition:transform 1.4s cubic-bezier(.45,0,.2,1);}',
      '.мс-летун .дх{animation:мс-парит 2.4s ease-in-out infinite;}',
      '@keyframes мс-парит{0%,100%{translate:0 0;}50%{translate:0 -7px;}}',
      '.мс-карточка{position:sticky;bottom:0;z-index:6;margin:0 10px 10px;padding:14px 16px 16px;border-radius:18px;background:#171a3c;border:1px solid rgba(255,255,255,.12);box-shadow:0 -10px 30px rgba(0,0,0,.5);}',
      '.мс-карточка[hidden]{display:none;}',
      '.мс-к-верх{display:flex;align-items:center;gap:8px;}',
      '.мс-к-номер{font-size:12px;font-weight:700;opacity:.7;}',
      '.мс-к-сост{font-size:11.5px;padding:3px 9px;border-radius:999px;background:rgba(255,255,255,.08);}',
      '.мс-к-сост.готов{background:#f59e0b33;color:#fbbf24;}',
      '.мс-к-закрыть{margin-inline-start:auto;border:0;background:none;color:inherit;opacity:.6;cursor:pointer;padding:4px;display:flex;}',
      '.мс-к-имя{font-size:18px;font-weight:800;margin:8px 0 4px;}',
      '.мс-к-текст{font-size:14px;line-height:1.45;opacity:.85;}',
      '.мс-к-начать{margin-top:12px;width:100%;height:44px;border:0;border-radius:12px;font-weight:800;font-size:15px;color:#1a1300;background:linear-gradient(90deg,#fde68a,#f59e0b);display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;}',
      '.мс-к-xp{font-size:11.5px;font-weight:800;color:#fbbf24;}',
      '.мс-к-мимо{margin-top:8px;width:100%;height:36px;border:0;border-radius:10px;background:none;color:inherit;opacity:.65;font-size:13px;cursor:pointer;}',
      '.мс-к-мимо:hover{opacity:1;background:rgba(255,255,255,.06);}',
      '.мс-к-тихо{margin-top:12px;font-size:13px;opacity:.7;}',
      '.мс-к-начать.тихая{background:rgba(255,255,255,.1);color:inherit;font-weight:600;}',
      '.мс-победа{position:absolute;left:16px;right:16px;bottom:6px;text-align:center;font-weight:800;color:#fbbf24;}',
      '@media (prefers-reduced-motion:reduce){.мс-летун .дх,.мс-планета.сейчас .шар::after{animation:none;}.мс-летун.летит{transition:none;}}'
    ].join('\n');
    document.head.appendChild(с);
  }

  return М;
});
