/* ═══════════════════════════════════════════════════════════════════════
   АРТ: ЧЕРНОВИКИ ХОЛСТА И ОБЩИЕ МЕЛОЧИ.  v=1170

       CW.нужен('shared/арт.js').then(function () { CW.арт… });

       CW.арт.черновики.список()       → Promise([{ид, имя, w, h, превью, t}])
       CW.арт.черновики.взять(ид)      → Promise(черновик со слоями)
       CW.арт.черновики.сохранить(ч)   → Promise(ид)
       CW.арт.черновики.убрать(ид)     → Promise()
       CW.арт.вид(файл)                → 'gif' | 'anim' | 'image'

   Анна: «давай добавим раздел арт как для художников». Холст рисует
   слоями, и черновик — это все слои по отдельности, а не плоская
   картинка: иначе, открыв его завтра, нельзя было бы поправить фон, не
   задев рисунка поверх.

   ── ГДЕ ЛЕЖАТ ЧЕРНОВИКИ ────────────────────────────────────────────
   В этом браузере, в IndexedDB. Слой 1080×1350 в PNG весит до
   мегабайта, пять слоёв — пять: localStorage (5 МБ на всё) такого не
   выдержит. На сервер черновики не уходят: незаконченную работу никто,
   кроме автора, видеть не должен, и в окне это сказано прямо.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно) {
  'use strict';
  var CW = окно.CW = окно.CW || {};
  if (CW.арт) return;

  var БАЗА = 'cw-арт', ПОЛКА = 'черновики', ПРЕДЕЛ = 30;
  var открыта = null;

  function база() {
    if (открыта) return открыта;
    открыта = new Promise(function (дать, беда) {
      if (!окно.indexedDB) { беда(new Error(Т('Браузер не хранит черновики'))); return; }
      var з = окно.indexedDB.open(БАЗА, 1);
      з.onupgradeneeded = function () {
        var б = з.result;
        if (!б.objectStoreNames.contains(ПОЛКА)) б.createObjectStore(ПОЛКА, { keyPath: 'ид' });
      };
      з.onsuccess = function () { дать(з.result); };
      з.onerror = function () { открыта = null; беда(з.error || new Error('idb')); };
    });
    return открыта;
  }

  function сделка(вид, дело) {
    return база().then(function (б) {
      return new Promise(function (дать, беда) {
        var т = б.transaction(ПОЛКА, вид);
        var п = т.objectStore(ПОЛКА);
        var итог;
        дело(п, function (з) { итог = з; });
        т.oncomplete = function () { дать(итог); };
        т.onerror = т.onabort = function () { беда(т.error || new Error('idb')); };
      });
    });
  }

  var черновики = {
    /* Список без слоёв: в нём только превью, чтобы сетка открывалась
       сразу, а не тянула тридцать мегабайт. */
    список: function () {
      return сделка('readonly', function (п, итог) {
        var все = [];
        п.openCursor().onsuccess = function (е) {
          var к = е.target.result;
          if (!к) { итог(все.sort(function (а, б) { return (б.t || 0) - (а.t || 0); })); return; }
          var ч = к.value;
          все.push({ ид: ч.ид, имя: ч.имя || '', w: ч.w, h: ч.h, превью: ч.превью || '',
                     t: ч.t || 0, родитель: ч.родитель || null });
          к.continue();
        };
      });
    },
    взять: function (ид) {
      return сделка('readonly', function (п, итог) {
        п.get(ид).onsuccess = function (е) { итог(е.target.result || null); };
      });
    },
    сохранить: function (ч) {
      ч.ид = ч.ид || ('ч' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
      ч.t = Date.now();
      return черновики.список().then(function (все) {
        /* Тридцать черновиков — и самый старый уходит: иначе браузер
           однажды сам решит, что места мало, и сотрёт всю базу. */
        var лишние = все.filter(function (х) { return х.ид !== ч.ид; }).slice(ПРЕДЕЛ - 1);
        return сделка('readwrite', function (п) {
          лишние.forEach(function (х) { п.delete(х.ид); });
          п.put(ч);
        });
      }).then(function () { return ч.ид; });
    },
    убрать: function (ид) {
      return сделка('readwrite', function (п) { п.delete(ид); });
    }
  };

  /* Какой вид у загруженного файла: гифка, анимация (webp или png с
     кадрами) или просто картинка. Смотрим байты, а не имя: имя файла
     ничего не обещает. */
  function вид(файл) {
    var тип = String((файл && файл.type) || '').toLowerCase();
    if (тип === 'image/gif') return Promise.resolve('gif');
    if (!/^image\/(webp|png|apng)$/.test(тип) || !файл.slice) return Promise.resolve('image');
    return файл.slice(0, 256 * 1024).arrayBuffer().then(function (буф) {
      var б = new Uint8Array(буф), т = '';
      for (var i = 0; i < б.length; i++) т += String.fromCharCode(б[i]);
      if (тип === 'image/webp') return т.indexOf('ANIM') > 0 ? 'anim' : 'image';
      return т.indexOf('acTL') > 0 ? 'anim' : 'image';
    }).catch(function () { return 'image'; });
  }

  CW.арт = { черновики: черновики, вид: вид };
})(window);
