/* ═══════════════════════════════════════════════════════════════════════
   ГДЕ В КАДРЕ ЛАДОНЬ.  v=1323

   Отдельный поток: ищет на кадре камеры руку и отвечает, где она.
   Заводит его shared/листание.js. Листать по любому движению в кадре
   нельзя: телефон в руке качается, лицо и плечи тоже движутся, и лента
   ходила сама.

   Распознаёт MediaPipe Hand Landmarker (Google, Apache 2.0). Все его
   файлы лежат у нас, в lib/рука. Кадры наружу не уходят: и поток, и
   модель работают в самом телефоне.

     сюда   {дело: 'завести', где: 'https://…/lib/рука/', в: '?v=…'}
            {кадр: ArrayBuffer, ш, в, т}
     отсюда {готов: true} · {беда: 'текст'}
            {т, рука: [[x, y] × 21] | null}      доли кадра

   Старый айфон не умеет считать картинку в отдельном потоке. Тогда этот
   же файл подключают на страницу, и работает self.CWРУКА.
   ═══════════════════════════════════════════════════════════════════════ */
(function (я) {
  'use strict';
  var поток = typeof я.importScripts === 'function' && typeof я.document === 'undefined';
  var глаз = null, былоТ = 0;

  function завести(где, в) {
    return Promise.resolve().then(function () {
      if (!поток) return import(где + 'vision.mjs' + в);
      я.exports = я.exports || {};
      я.importScripts(где + 'vision.min.js' + в);
      return я.exports;
    }).then(function (М) {
      return М.HandLandmarker.createFromOptions(
        { wasmLoaderPath: где + 'wasm.min.js' + в, wasmBinaryPath: где + 'wasm.wasm' + в },
        { baseOptions: { modelAssetPath: где + 'hand.task' + в, delegate: 'CPU' },
          runningMode: 'VIDEO', numHands: 1,
          minHandDetectionConfidence: 0.35, minHandPresenceConfidence: 0.35,
          minTrackingConfidence: 0.35 });
    }).then(function (г) { глаз = г; });
  }

  function смотреть(картинка, т) {
    if (!глаз) return null;
    былоТ = Math.max(былоТ + 1, Math.round(т));      /* время идёт только вперёд */
    var о = глаз.detectForVideo(картинка, былоТ);
    var р = о.landmarks && о.landmarks[0];
    return р ? р.map(function (п) { return [п.x, п.y]; }) : null;
  }

  if (!поток) { я.CWРУКА = { завести: завести, смотреть: смотреть }; return; }

  я.onmessage = function (с) {
    var д = с.data || {};
    if (д.дело === 'завести') {
      /* Без WebGL в потоке распознаватель не поднимется: скажем сразу. */
      var можно = false;
      try { можно = !!new OffscreenCanvas(1, 1).getContext('webgl2'); } catch (е) {}
      if (!можно) { я.postMessage({ беда: 'нет webgl в потоке' }); return; }
      завести(д.где, д.в).then(function () { я.postMessage({ готов: true }); },
        function (е) { я.postMessage({ беда: String((е && е.message) || е) }); });
      return;
    }
    if (д.кадр) {
      var р = null;
      try { р = смотреть(new ImageData(new Uint8ClampedArray(д.кадр), д.ш, д.в), д.т); }
      catch (е) { я.postMessage({ беда: String((е && е.message) || е) }); return; }
      я.postMessage({ т: д.т, рука: р });
    }
  };
})(self);
