/* ═══════════════════════════════════════════════════════════════════════
   ПЕСОЧНИЦА ДЛЯ ИГР ОТ АВТОРОВ.

       cubeworld-app/shared/песочница-игр.js

       var п = CW.песочницаИгры(узел, код, 'js' | 'python' | 'html', {
         журнал: function (строка, беда) {},   // console.log и ошибки
         очки:   function (n) {},              // cube.score(n) из игры
         файлы:  [{name, text} | {name, b64}], // проект целиком (v=1154)
         главный: 'index.html'
       });
       п.стоп();

   ── Почему игре ничего не достанется ──────────────────────────────
   Игру писал чужой человек, и проверка могла её пропустить. Поэтому
   она живёт в рамке sandbox="allow-scripts" БЕЗ allow-same-origin: у
   рамки пустой чужой адрес. До ключа входа, кошелька, переписки,
   файлов и хранилища приложения ей не дотянуться: браузер просто не
   даёт. Выйти из рамки (top, parent), открыть окно, отправить форму,
   увести страницу на другой сайт — тоже нельзя.

   Сеть закрыта правилом CSP внутри рамки: можно только скачать сам
   Python (Pyodide) с cdn.jsdelivr.net, и больше никуда. Камера,
   микрофон и место человека рамке не разрешены.

   С приложением игра говорит одним способом — postMessage, и мы
   принимаем от неё ровно три вещи: строку журнала, ошибку и очки.

   ── Языки ─────────────────────────────────────────────────────────
     js      код встаёт в страницу с холстом #screen во всю рамку;
     python  Pyodide (Python 3.14) в браузере, print пишет на экран,
             холст тот же: from js import document;
     html    своя страница целиком, сверху ей добавляем наши правила.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW = окно.CW || {};

  /* Последний Pyodide на 16.12.2026 — 314.0.8 (Python 3.14). */
  var ПИТОН = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/pyodide.js';
  CW.питонВерсия = '3.14';

  var ПРАВИЛА = "default-src 'none'; "
    + "script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' data: blob: https://cdn.jsdelivr.net; "
    + "connect-src https://cdn.jsdelivr.net data: blob:; img-src data: blob:; media-src data: blob:; "
    + "style-src 'unsafe-inline' data:; font-src data:; worker-src blob:";

  /* ── ФАЙЛЫ ПРОЕКТА (v=1154) ──
     Игра бывает папкой: index.html, game.js, hero.png, level.txt. Сети в
     рамке нет, поэтому файлы едут внутрь готовыми адресами data:, а не
     ссылками на сервер. В HTML ссылки на свои файлы (src="game.js",
     href="style.css") подменяем на эти адреса; в JS и Python файлы
     доступны через cube.file(имя) и cube.text(имя); Python ещё и видит
     их на своём диске: open("level.txt"), import helpers. */
  var ТИПЫ = { js: 'text/javascript', mjs: 'text/javascript', css: 'text/css',
    html: 'text/html', htm: 'text/html', svg: 'image/svg+xml', json: 'application/json',
    txt: 'text/plain', md: 'text/plain', csv: 'text/csv', py: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif',
    webp: 'image/webp', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg' };
  function расш(имя) { var м = /\.([^.]+)$/.exec(String(имя || '')); return м ? м[1].toLowerCase() : ''; }
  function вБазу64(текст) {
    var б = new TextEncoder().encode(String(текст || '')), с = '';
    for (var и = 0; и < б.length; и += 0x8000) с += String.fromCharCode.apply(null, б.subarray(и, и + 0x8000));
    return btoa(с);
  }
  function адресФайла(ф) {
    var тип = ТИПЫ[расш(ф.name)] || 'application/octet-stream';
    if (ф.b64 != null) return 'data:' + тип + ';base64,' + ф.b64;
    return 'data:' + тип + ';charset=utf-8;base64,' + вБазу64(ф.text);
  }
  CW.типФайлаИгры = function (имя) { return ТИПЫ[расш(имя)] || ''; };
  function экран(имя) { return String(имя).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* Помощник внутри рамки: журнал наружу, очки наружу, холст по рамке. */
  var ПОМОЩНИК = [
    '(function(){',
    'var P=function(m){try{parent.postMessage(m,"*")}catch(e){}};',
    'var S=function(a){return Array.prototype.map.call(a,function(x){',
    '  try{return typeof x==="string"?x:JSON.stringify(x)}catch(e){return String(x)}}).join(" ")};',
    'var L=console.log.bind(console);',
    'console.log=console.info=function(){L.apply(null,arguments);P({cw:"журнал",t:S(arguments).slice(0,2000)})};',
    'console.warn=console.error=function(){L.apply(null,arguments);P({cw:"журнал",t:S(arguments).slice(0,2000),беда:1})};',
    'window.onerror=function(m,f,l){P({cw:"журнал",t:String(m)+(l?" (строка "+l+")":""),беда:1})};',
    'window.onunhandledrejection=function(e){P({cw:"журнал",t:String(e&&e.reason),беда:1})};',
    'var out=function(t){var o=document.getElementById("out");if(!o){o=document.createElement("pre");o.id="out";document.body.appendChild(o)}',
    '  o.textContent+=t+"\\n";if(o.textContent.length>20000)o.textContent=o.textContent.slice(-15000);o.scrollTop=o.scrollHeight};',
    'window.cube=window.куб={score:function(n){P({cw:"очки",n:+n||0})},print:out};',
    'window.куб.очки=window.cube.score;window.куб.печать=out;',
    'function fit(){var c=document.getElementById("screen");if(c){c.width=innerWidth;c.height=innerHeight}}',
    'addEventListener("resize",fit);document.addEventListener("DOMContentLoaded",fit);',
    'window.__cwFit=fit;',
    '})();'
  ].join('\n');

  var ВИД = 'html,body{margin:0;height:100%;background:#070812;color:#e5e7eb;'
    + 'font:13px system-ui,-apple-system,sans-serif;overflow:hidden}'
    + '#screen{display:block;width:100%;height:100%;touch-action:none}'
    + '#out{position:absolute;left:0;right:0;bottom:0;max-height:45%;overflow:auto;margin:0;'
    + 'padding:6px 9px;font:12px ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;'
    + 'background:rgba(0,0,0,.6)}#out:empty{display:none}';

  function голова(файлы) {
    var адреса = {}, тексты = {};
    (файлы || []).forEach(function (ф) {
      адреса[ф.name] = адресФайла(ф);
      if (ф.text != null) тексты[ф.name] = ф.text;
    });
    var свёрток = JSON.stringify({ a: адреса, t: тексты }).replace(/</g, '\\u003c');
    return '<meta charset="utf-8">'
      + '<meta http-equiv="Content-Security-Policy" content="' + ПРАВИЛА + '">'
      + '<meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<script>' + ПОМОЩНИК
      + '\nwindow.__cwFiles=' + свёрток + ';'
      + 'cube.file=куб.файл=function(n){return __cwFiles.a[n]||""};'
      + 'cube.text=куб.текст=function(n){return __cwFiles.t[n]==null?"":__cwFiles.t[n]};'
      + 'cube.files=куб.файлы=function(){return Object.keys(__cwFiles.a)};'
      + '<\/script>';
  }

  /* Ссылки HTML на свои файлы — на готовые адреса data:. */
  function подменитьСсылки(html, файлы) {
    (файлы || []).forEach(function (ф) {
      var ш = new RegExp('((?:src|href|poster|data)\\s*=\\s*)(["\'])(?:\\./)?' + экран(ф.name) + '\\2', 'gi');
      html = html.replace(ш, function (всё, перед, к) { return перед + к + адресФайла(ф) + к; });
    });
    return html;
  }

  /* Код автора внутри <script>: «</script» закрыл бы тег раньше времени. */
  function вСкрипт(код) { return String(код || '').replace(/<\/(script)/gi, '<\\/$1'); }

  function страница(код, язык, файлы, главный) {
    файлы = файлы || [];
    if (язык === 'html') {
      var свой = подменитьСсылки(String(код || ''), файлы.filter(function (ф) { return ф.name !== главный; }));
      var м = /<head[^>]*>/i.exec(свой);
      if (м) return свой.slice(0, м.index + м[0].length) + голова(файлы) + свой.slice(м.index + м[0].length);
      return '<!doctype html><html><head>' + голова(файлы) + '</head><body>' + свой + '</body></html>';
    }
    var тело;
    if (язык === 'python') {
      var строка = JSON.stringify(String(код || '')).replace(/</g, '\\u003c');
      тело = '<script>(function(){'
        + 'cube.print("Загружаю Python ' + CW.питонВерсия + '…");'
        + 'var s=document.createElement("script");s.src="' + ПИТОН + '";'
        + 's.onload=async function(){try{'
        + 'var py=await loadPyodide({stdout:function(t){cube.print(t)},stderr:function(t){cube.print(t);console.error(t)}});'
        + 'document.getElementById("out").textContent="";'
        /* Файлы проекта — на диск Python: open() и import работают. */
        + 'for(var n in __cwFiles.t){py.FS.writeFile(n,__cwFiles.t[n])}'
        + 'for(var n in __cwFiles.a){if(__cwFiles.t[n]==null){var b=atob(__cwFiles.a[n].split(",")[1]),u=new Uint8Array(b.length);'
        + 'for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);py.FS.writeFile(n,u)}}'
        + 'await py.runPythonAsync(' + строка + ');'
        + '}catch(e){cube.print(String(e&&e.message||e));console.error(String(e&&e.message||e))}};'
        + 's.onerror=function(){cube.print("Python не загрузился: проверь связь");console.error("Python не загрузился")};'
        + 'document.head.appendChild(s);})();<\/script>';
    } else {
      /* Остальные .js проекта — по порядку перед главным: так в них
         можно держать уровни, рисовалки и помощников. */
      тело = '<script>window.__cwFit();<\/script>';
      файлы.forEach(function (ф) {
        if (ф.name !== главный && /\.m?js$/i.test(ф.name) && ф.text != null) {
          тело += '<script>' + вСкрипт(ф.text) + '\n<\/script>';
        }
      });
      тело += '<script>' + вСкрипт(код) + '\n<\/script>';
    }
    return '<!doctype html><html><head>' + голова(файлы) + '<style>' + ВИД + '</style></head>'
      + '<body><canvas id="screen"></canvas><pre id="out"></pre>' + тело + '</body></html>';
  }

  CW.песочницаИгры = function (узел, код, язык, о) {
    о = о || {};
    var рамка = документ.createElement('iframe');
    рамка.className = 'пи-рамка';
    рамка.setAttribute('sandbox', 'allow-scripts');
    рамка.setAttribute('allow', "camera 'none'; microphone 'none'; geolocation 'none'; "
      + "display-capture 'none'; payment 'none'; usb 'none'; clipboard-read 'none'");
    рамка.setAttribute('referrerpolicy', 'no-referrer');
    рамка.setAttribute('title', Т('Игра'));
    рамка.srcdoc = страница(код, язык, о.файлы, о.главный);

    function слушать(е) {
      if (е.source !== рамка.contentWindow) return;   /* только наша рамка */
      var д = е.data || {};
      if (д.cw === 'журнал' && о.журнал) о.журнал(String(д.t || '').slice(0, 2000), !!д.беда);
      else if (д.cw === 'очки' && о.очки) о.очки(Number(д.n) || 0);
    }
    окно.addEventListener('message', слушать);
    узел.innerHTML = '';
    узел.appendChild(рамка);
    /* Фокус в игру: стрелки и пробел должны доставаться ей, а не окну. */
    setTimeout(function () { try { рамка.focus(); } catch (е) {} }, 60);

    return {
      рамка: рамка,
      стоп: function () {
        окно.removeEventListener('message', слушать);
        рамка.srcdoc = '';
        if (рамка.parentNode) рамка.parentNode.removeChild(рамка);
      }
    };
  };

  /* ── ЗАГОТОВКИ: с чего начать, когда кода ещё нет ──
     v=1156 · Надписи и комментарии заготовки — на языке человека
     (Анна видела английское окно и русский код). Поэтому заготовка
     собирается в миг, когда её берут, через Т(). Строки, что попадают
     в код, проходят через JSON.stringify: кавычка в переводе не
     сломает программу. */
  function т(фраза) { return (typeof окно.Т === 'function') ? окно.Т(фраза) : фраза; }
  function стр(фраза) { return JSON.stringify(т(фраза)); }
  function строка(фраза) { return т(фраза).replace(/[\r\n]+/g, ' '); }

  var ЗАГОТОВКИ = {
    js: function () { return [
      '// ' + строка('Холст #screen растянут на всю игру. cube.score(n) — показать очки.'),
      'const c = document.getElementById("screen");',
      'const g = c.getContext("2d");',
      'let x = 60, y = 60, dx = 3, dy = 2, score = 0;',
      'c.addEventListener("pointerdown", () => { score++; cube.score(score); dx *= 1.1; dy *= 1.1; });',
      'function step() {',
      '  x += dx; y += dy;',
      '  if (x < 20 || x > c.width - 20) dx = -dx;',
      '  if (y < 20 || y > c.height - 20) dy = -dy;',
      '  g.fillStyle = "#070812"; g.fillRect(0, 0, c.width, c.height);',
      '  g.fillStyle = "#a78bfa"; g.beginPath(); g.arc(x, y, 20, 0, Math.PI * 2); g.fill();',
      '  g.fillStyle = "#fff"; g.font = "16px sans-serif"; g.fillText(' + стр('Нажми на шарик') + ' + ": " + score, 12, 24);',
      '  requestAnimationFrame(step);',
      '}',
      'step();'
    ].join('\n'); },
    python: function () { return [
      '# Python ' + CW.питонВерсия + ' · ' + строка('print() пишет на экран.'),
      '# ' + строка('Холст тот же: from js import document. cube.score(n) — очки.'),
      'import asyncio, random',
      'from js import document, cube',
      '',
      'c = document.getElementById("screen")',
      'g = c.getContext("2d")',
      'print(' + стр('Случайные числа от 1 до 10 — смотри, как считает Python') + ')',
      'for i in range(10):',
      '    n = random.randint(1, 10)',
      '    g.fillStyle = "#070812"; g.fillRect(0, 0, c.width, c.height)',
      '    g.fillStyle = "#4ade80"; g.font = "48px sans-serif"',
      '    g.fillText(str(n), c.width / 2 - 14, c.height / 2)',
      '    cube.score(i + 1)',
      '    await asyncio.sleep(0.5)',
      'print(' + стр('Готово!') + ')'
    ].join('\n'); },
    html: function () {
      var жми = т('Нажми меня').replace(/[<>&"]/g, '');
      return [
      '<!doctype html>',
      '<html><head><meta charset="utf-8"><style>',
      '  body { margin:0; height:100vh; display:grid; place-items:center;',
      '         background:#070812; color:#fff; font:16px sans-serif; }',
      '  button { font-size:20px; padding:12px 22px; border-radius:12px; }',
      '</style></head><body>',
      '  <button id="b">' + жми + ': 0</button>',
      '  <script>',
      '    let n = 0;',
      '    b.onclick = () => { n++; b.textContent = ' + JSON.stringify(жми) + ' + ": " + n; cube.score(n); };',
      '  <\/script>',
      '</body></html>'
    ].join('\n'); }
  };

  /* Снаружи по-прежнему CW.заготовкаИгры.js / .python / .html — только
     каждый раз свежая, на текущем языке. */
  CW.заготовкаИгры = {};
  Object.keys(ЗАГОТОВКИ).forEach(function (я) {
    Object.defineProperty(CW.заготовкаИгры, я, { enumerable: true, get: ЗАГОТОВКИ[я] });
  });

})(window, document);
