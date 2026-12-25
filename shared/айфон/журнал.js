/* ═══════════════════════════════════════════════════════════════════
   ЖУРНАЛ МИКРОФОНА. ВРЕМЕННЫЙ. v=1359

   Анна: «точка не горит, когда попал на страницу лента и потом в
   следующее окно». В браузере на компьютере это не повторяется, а
   чинить по догадке уже пробовали шесть раз. Поэтому айфон сам пишет,
   что с микрофоном происходило, пока включён голос.

   Что пишем: «начал», «слышит звук», «оборвалось», «ролик пошёл» и время.
   Слов, звука и адресов не пишем. Наружу ничего не уходит: журнал лежит
   в памяти вкладки и пропадает вместе с ней.

   Как посмотреть: подержать кнопку голоса над духом (shared/миссии.js).
   На сам голос журнал не влияет: только смотрит. Нашли причину - файл
   удалить вместе с его строками в window.js, миссии.js и айфон/голос.js.
   ═══════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW;
  if (!CW || CW.журнал) return;
  var ГДЕ = 'cw_журнал-голоса', ПРЕДЕЛ = 220;
  var ряд = [];

  function сессия() {
    var с = окно.navigator.audioSession;
    return с ? (с.type || '?') + '/' + (с.state || '?') : 'нет';
  }
  /* Режим звука дописываем, только когда он сменился: строка короче. */
  var БЫЛА = '';
  function режим() {
    var с = сессия();
    if (с === БЫЛА) return '';
    БЫЛА = с;
    return ' · ' + с;
  }
  /* Строка: [когда, что, сколько раз подряд]. */
  function прочесть() {
    try { ряд = JSON.parse(окно.sessionStorage.getItem(ГДЕ) || '[]'); } catch (е) {}
  }
  function пиши(что) {
    прочесть();      /* пишут двое: страница в рамке и та, что под ней */
    var был = ряд[ряд.length - 1];
    if (был && был[1] === что) { был[2]++; }
    else ряд.push([Date.now(), что, 1]);
    if (ряд.length > ПРЕДЕЛ) ряд = ряд.slice(-ПРЕДЕЛ);
    try { окно.sessionStorage.setItem(ГДЕ, JSON.stringify(ряд)); } catch (е) {}
  }
  function включён() {
    try { return окно.sessionStorage.getItem('cw_голос-слушал') === '1'; } catch (е) { return false; }
  }
  function если(что) { if (включён()) пиши(что); }

  var НОМЕР = 0;
  var ИМЕНА = { start: 'начал', audiostart: 'микрофон есть', soundstart: 'звук', speechstart: 'речь',
    speechend: 'речь кончилась', soundend: 'звук кончился', audioend: 'микрофон отдан',
    nomatch: 'не разобрал', end: 'конец' };
  CW.журнал = {
    пиши: пиши,
    /* Зовёт shared/айфон/голос.js на каждый новый поток распознавания. */
    слух: function (рек) {
      var н = '#' + (++НОМЕР) + ' ';
      пиши(н + 'прошу' + режим());
      Object.keys(ИМЕНА).forEach(function (к) {
        рек.addEventListener(к, function () {
          пиши(н + ИМЕНА[к] + (к === 'audiostart' ? режим() : ''));
        });
      });
      рек.addEventListener('result', function () { пиши(н + 'СЛОВА'); });
      рек.addEventListener('error', function (е) { пиши(н + 'ОТКАЗ ' + ((е && е.error) || '?')); });
    },
    открыть: открыть
  };

  var раздел = (окно.location.pathname.split('/').pop() || 'index').replace('.html', '');
  если('== ' + раздел + (окно.parent !== окно ? ' (рамка)' : ''));
  окно.addEventListener('pagehide', function () { если('ушли'); });
  окно.addEventListener('pageshow', function (е) { if (е.persisted) если('вернулись'); });
  документ.addEventListener('visibilitychange', function () { если(документ.hidden ? 'спрятана' : 'видна'); });
  try {
    окно.navigator.audioSession.addEventListener('statechange', function () { если('сессия ' + сессия()); });
  } catch (е) {}

  /* Ролики и песни на странице, и те, что играют без узла в разметке. */
  function кто(у) { return (у.tagName === 'VIDEO' ? 'ролик' : 'песня') + (у.muted || !у.volume ? ' немой' : ' СО ЗВУКОМ'); }
  ['playing', 'pause'].forEach(function (к) {
    документ.addEventListener(к, function (е) {
      var у = е.target;
      if (у && /^(VIDEO|AUDIO)$/.test(у.tagName)) если(кто(у) + (к === 'playing' ? ' пошёл' : ' встал'));
    }, true);
  });
  if (окно.HTMLMediaElement) {
    var играть = окно.HTMLMediaElement.prototype.play;
    окно.HTMLMediaElement.prototype.play = function () {
      if (!this.isConnected) если(кто(this) + ' вне страницы');
      return играть.apply(this, arguments);
    };
  }
  var Узел = окно.AudioContext || окно.webkitAudioContext;
  if (Узел && Узел.prototype.resume) {
    var будить = Узел.prototype.resume;
    Узел.prototype.resume = function () {
      if (this.state !== 'running') если('звук кнопок будим');
      return будить.apply(this, arguments);
    };
  }

  function дух(вид) {
    [].forEach.call(документ.querySelectorAll('.дх-летун'), function (д) { д.style.visibility = вид; });
  }
  function открыть() {
    пиши('открыли журнал · ' + сессия() + ' · голос '
      + (CW.голос && CW.голос.идёт() ? 'горит' : 'погас') + (CW.голос && CW.голос.слышит() ? ', слушает' : ', не слушает'));
    var М = CW.модалка({ имя: 'журнал-голоса', знак: 'микрофон', заголовок: 'Журнал микрофона', при_закрытии: function () { дух(''); },
      подзаголовок: 'Сделай снимок экрана и пришли' });
    var т = документ.createElement('div');
    т.style.cssText = 'columns:2;column-gap:8px;font:9px/11px ui-monospace,Menlo,monospace;overflow-wrap:anywhere';
    /* Столько влезает на один экран в две колонки. */
    var видно = ряд.slice(-Math.max(40, Math.floor((окно.innerHeight - 230) / 11 * 2 * 0.7)));
    var от = видно.length ? видно[0][0] : 0;
    видно.forEach(function (с) {
      var д = документ.createElement('div');
      д.textContent = ((с[0] - от) / 1000).toFixed(1) + ' ' + с[1] + (с[2] > 1 ? ' ×' + с[2] : '');
      if (с[1].indexOf('==') === 0) д.style.fontWeight = '700';
      т.appendChild(д);
    });
    М.тело.appendChild(т);
    дух('hidden');      /* стоит поверх окна и закрывал бы строки */
    М.открыть();
  }
})(window, document);
