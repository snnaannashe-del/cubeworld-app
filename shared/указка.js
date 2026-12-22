/* ═══════════════════════════════════════════════════════════════════════
   УКАЗКА: КАРТА МИССИЙ ПРИВЕЛА НА СТРАНИЦУ И ПОКАЗЫВАЕТ, КУДА ЖАТЬ.

       cubeworld-app/shared/указка.js
       CW.указкаПоставить(ключ, шаги)   запомнить путь (shared/ui.js)

   v=1293 · Анни: «не делай лишних окон, когда мы открываем по карте,
   просто открой ту страницу и подсвети где надо». С 41 уровня карта не
   открывает окон сама: она ведёт на страницу, где стоит нужная кнопка,
   и вокруг кнопки мигает обводка. Дальше человек идёт обычным путём.

   Шаг: { с: 'страница', г: ['что подсветить', 'а нет его — это'],
          если: 'подсвечивать, только когда на странице есть это',
          конец: true — нажал сюда, и путь пройден (у последнего и так) }.
   Горит самый дальний шаг, который сейчас виден: открыл человек «Игры» —
   обводка сама переехала с кнопки «Игры» на вкладку внутри. Нажал
   последний шаг — указка гаснет, а уровень «загляни» засчитывается.

   Путь лежит в памяти вкладки, поэтому переживает переход со страницы
   на страницу (список чатов → переписка). Ушёл в сторону или прошло
   десять минут — путь забыт.

   Обводка — отдельный узел поверх всего, а не тень самой кнопки: в рядах
   с прокруткой тень обрезается краем ряда. Нажатия она не ловит.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW = окно.CW || {};
  var ПАМЯТЬ = 'cw_указка', СРОК = 10 * 60 * 1000;

  var путь = null;
  try { путь = JSON.parse(окно.sessionStorage.getItem(ПАМЯТЬ) || 'null'); } catch (е) {}
  if (!путь || !путь.шаги || Date.now() - путь.когда > СРОК) { забыть(); return; }

  /* Cloudflare отдаёт страницы и без «.html». */
  var тут = decodeURIComponent(окно.location.pathname || '').replace(/\.html$/, '').split('/').pop();
  var шаги = путь.шаги.filter(function (ш) { return ш.с === тут; });
  if (!шаги.length) { забыть(); return; }
  var последний = путь.шаги[путь.шаги.length - 1];

  var обводка = null, цель = null, шагЦели = null, было = '', крутили = new WeakMap();
  var нажато = { шаг: -1, когда: 0 };
  var часы = setInterval(смотреть, 150);
  документ.addEventListener('click', нажали, true);
  окно.addEventListener('scroll', поставить, true);
  окно.addEventListener('resize', поставить);
  смотреть();

  function забыть() {
    try { окно.sessionStorage.removeItem(ПАМЯТЬ); } catch (е) {}
  }
  function погасить() {
    clearInterval(часы);
    документ.removeEventListener('click', нажали, true);
    окно.removeEventListener('scroll', поставить, true);
    окно.removeEventListener('resize', поставить);
    if (обводка && обводка.parentNode) обводка.parentNode.removeChild(обводка);
    обводка = цель = null;
    забыть();
  }

  /* Кнопка под открытым окном на месте, но нажать её нельзя: такую не
     подсвечиваем. Поэтому спрашиваем браузер, что лежит сверху. Летающий
     дух не в счёт: он пролетит мимо. */
  function сверху(у) {
    var р = у.getBoundingClientRect();
    var слои = документ.elementsFromPoint(р.left + р.width / 2, р.top + Math.min(р.height / 2, 60));
    for (var и = 0; и < слои.length; и++) {
      if (у === слои[и] || у.contains(слои[и])) return true;
      if (!слои[и].closest('.дх-летун')) return false;
    }
    return false;
  }
  /* Кнопка есть, но уехала за край экрана или своей прокрутки. */
  function заКраем(у) {
    var р = у.getBoundingClientRect();
    var x = р.left + р.width / 2, y = р.top + Math.min(р.height / 2, 60);
    if (x < 0 || y < 0 || x > окно.innerWidth || y > окно.innerHeight) return true;
    for (var п = у.parentElement; п && п !== документ.body; п = п.parentElement) {
      if (п.scrollHeight <= п.clientHeight + 1 && п.scrollWidth <= п.clientWidth + 1) continue;
      var к = п.getBoundingClientRect();
      if (x < к.left || x > к.right || y < к.top || y > к.bottom) return true;
    }
    return false;
  }
  /* Подкручиваем к кнопке, пока она не показалась (окно ещё может
     выезжать), но не больше четырёх раз и ни разу после: дальше листает
     человек, спорить с его пальцем нельзя. */
  function доступна(у) {
    var р = у.getBoundingClientRect();
    if (р.width < 4 || р.height < 4) return false;
    if (окно.getComputedStyle(у).visibility === 'hidden') return false;
    var раз = крутили.get(у) || 0;
    if (!сверху(у) && раз < 4 && заКраем(у)) {
      крутили.set(у, раз + 1);
      try { у.scrollIntoView({ block: 'center', inline: 'center' }); } catch (е) {}
    }
    if (!сверху(у)) return false;
    крутили.set(у, 4);
    return true;
  }
  function найти(ш) {
    if (ш.если && !документ.querySelector(ш.если)) return null;
    for (var и = 0; и < ш.г.length; и++) {
      var узлы = документ.querySelectorAll(ш.г[и]);
      for (var н = 0; н < узлы.length && н < 40; н++) if (доступна(узлы[н])) return узлы[н];
    }
    return null;
  }

  function смотреть() {
    if (Date.now() - путь.когда > СРОК) { погасить(); return; }
    var нашли = null, ш = null;
    /* Шаг только что нажали, а следующее окно ещё едет: назад, к уже
       пройденной кнопке, обводка в эти две секунды не прыгает. */
    var нижний = Date.now() - нажато.когда < 2000 ? нажато.шаг + 1 : 0;
    for (var и = шаги.length - 1; и >= нижний && !нашли; и--) { ш = шаги[и]; нашли = найти(ш); }
    /* Окно ещё выезжает — ждём, пока кнопка встанет на место: иначе
       обводка мигает мимо неё. */
    var р = нашли && нашли.getBoundingClientRect();
    var где = р ? [р.left, р.top, р.width].map(Math.round).join() : '';
    var стоит = где === было;
    было = где;
    if (нашли && нашли !== цель && !стоит) { цель = шагЦели = null; поставить(); return; }
    цель = нашли; шагЦели = нашли ? ш : null;
    поставить();
  }

  function поставить() {
    if (!цель || !цель.isConnected) { if (обводка) обводка.hidden = true; return; }
    if (!обводка) {
      обводка = документ.createElement('div');
      обводка.className = 'cw-указка-обводка';
      обводка.setAttribute('aria-hidden', 'true');
      документ.body.appendChild(обводка);
    }
    var р = цель.getBoundingClientRect(), зазор = 3;
    обводка.hidden = false;
    обводка.style.left = (р.left - зазор) + 'px';
    обводка.style.top = (р.top - зазор) + 'px';
    обводка.style.width = (р.width + зазор * 2) + 'px';
    обводка.style.height = (р.height + зазор * 2) + 'px';
    var край = parseFloat(окно.getComputedStyle(цель).borderTopLeftRadius) || 10;
    обводка.style.borderRadius = (Math.min(край, р.height / 2) + зазор) + 'px';
  }

  function нажали(е) {
    if (!цель || !цель.contains(е.target)) return;
    if (шагЦели !== последний && !шагЦели.конец) {
      нажато = { шаг: шаги.indexOf(шагЦели), когда: Date.now() };
      цель = шагЦели = null;
      поставить();
      return;
    }
    if (путь.загляни && CW.миссияСама) CW.миссияСама(путь.к);
    погасить();
  }
})(window, document);
