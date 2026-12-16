/* ═══════════════════════════════════════════════════════════════════════
   MP3 В ОТДЕЛЬНОМ ПОТОКЕ.  v=1174 · «Музыка»

       new Worker('lib/mp3-worker.js')
       → {левый: Float32Array, правый: Float32Array, частота, кбит}
       ← {доля: 0…1} … {готово: true, куски: [ArrayBuffer]} | {беда: '…'}

   Трек на три минуты жмётся в mp3 десятки секунд. В главном потоке
   это замёрзший экран; здесь — полоска, которая едет.
   Сам кодировщик — lame.min.js рядом (LGPL, см. lame-LICENSE.txt).
   ═══════════════════════════════════════════════════════════════════════ */
/* global lamejs, importScripts */
importScripts('lame.min.js');

function вЦелые(ф) {
  var ц = new Int16Array(ф.length);
  for (var i = 0; i < ф.length; i++) {
    var с = ф[i];
    с = с > 1 ? 1 : (с < -1 ? -1 : с);
    ц[i] = с < 0 ? с * 0x8000 : с * 0x7fff;
  }
  return ц;
}

self.onmessage = function (е) {
  try {
    var д = е.data;
    var л = вЦелые(д.левый);
    var п = д.правый ? вЦелые(д.правый) : null;
    var кодер = new lamejs.Mp3Encoder(п ? 2 : 1, д.частота, д.кбит || 160);
    var куски = [];
    var шаг = 1152, всего = л.length, было = 0;
    for (var i = 0; i < всего; i += шаг) {
      var кус = п ? кодер.encodeBuffer(л.subarray(i, i + шаг), п.subarray(i, i + шаг))
                 : кодер.encodeBuffer(л.subarray(i, i + шаг));
      if (кус.length) куски.push(new Int8Array(кус).buffer);
      var доля = i / всего;
      if (доля - было > 0.02) { было = доля; self.postMessage({ доля: доля }); }
    }
    var хвост = кодер.flush();
    if (хвост.length) куски.push(new Int8Array(хвост).buffer);
    self.postMessage({ готово: true, куски: куски }, куски);
  } catch (ж) {
    self.postMessage({ беда: String((ж && ж.message) || ж) });
  }
};
