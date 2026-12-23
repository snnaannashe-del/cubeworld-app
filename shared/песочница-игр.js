/* ═══════════════════════════════════════════════════════════════════════
   ПЕСОЧНИЦА ДЛЯ ИГР ОТ АВТОРОВ.

       cubeworld-app/shared/песочница-игр.js

       var п = CW.песочницаИгры(узел, код, 'js' | 'python' | 'html', {
         журнал: function (строка, беда) {},   // console.log и ошибки
         очки:   function (n) {},              // cube.score(n) из игры
         файлы:  [{name, text} | {name, b64}], // проект целиком (v=1154)
         главный: 'index.html',
         склад:  'игра-12'                     // своё место для cube.save (v=1183)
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
   принимаем от неё ровно четыре вещи: строку журнала, ошибку, очки и
   просьбу к своему складу (cube.save / cube.load, v=1183).

   ── Свой склад у игры (v=1183) ────────────────────────────────────
   Анна: «добавить приложениям сохранение, чтобы аккаунты не
   пропадали». У рамки своего хранилища нет (адрес пустой), поэтому
   храним за неё мы, в localStorage приложения, на этом устройстве:

       await cube.save("ключ", значение)   // строка, число, список, объект
       await cube.load("ключ")             // значение или null
       await cube.remove("ключ")
       await cube.keys()                   // ["ключ", ...]

   У каждой игры своё отделение (по её номеру в магазине) и у каждого
   человека своё (по его номеру): чужая игра чужого отделения не видит,
   об отделении она вообще ничего не знает. На игру не больше 256 КБ.
   На сервер ничего не уходит. В Python то же: from js import cube,
   await cube.save("k", "v").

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
  /* v=1157 · наш вход в PyPI для pip (см. main.py, «БИБЛИОТЕКИ PYTHON»). */
  var ПИП = (CW.адрес || 'https://api.cube-world.space') + '/pypi/simple/{package_name}/';

  var ПРАВИЛА = "default-src 'none'; "
    + "script-src 'unsafe-inline' 'unsafe-eval' 'wasm-unsafe-eval' data: blob: https://cdn.jsdelivr.net; "
    + "connect-src https://cdn.jsdelivr.net " + (CW.адрес || 'https://api.cube-world.space') + "/pypi/ data: blob:; "
    + "img-src data: blob:; media-src data: blob:; "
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
    'console.warn=function(){L.apply(null,arguments);P({cw:"журнал",t:"⚠ "+S(arguments).slice(0,2000)})};',
    'console.error=function(){L.apply(null,arguments);P({cw:"журнал",t:S(arguments).slice(0,2000),беда:1})};',
    /* v=1164 · ошибка говорит файл и строку В ФАЙЛЕ автора, а не в
       собранной странице: карта __cwKarta — с какой строки страницы
       начинается каждый файл. */
    'window.onerror=function(m,f,l){var k=window.__cwKarta||[],ф="",с=l||0;for(var i=0;i<k.length;i++)if(l>=k[i][0]){ф=k[i][1];с=l-k[i][0]+1}',
    '  P({cw:"журнал",t:String(m),беда:1,файл:ф,строка:с})};',
    'window.onunhandledrejection=function(e){P({cw:"журнал",t:String(e&&e.reason),беда:1})};',
    'var out=function(t){var o=document.getElementById("out");if(!o){o=document.createElement("pre");o.id="out";document.body.appendChild(o)}',
    '  o.textContent+=t+"\\n";if(o.textContent.length>20000)o.textContent=o.textContent.slice(-15000);o.scrollTop=o.scrollHeight;',
    '  if(!arguments[1])P({cw:"журнал",t:String(t).slice(0,2000)})};',
    'window.cube=window.куб={score:function(n){P({cw:"очки",n:+n||0})},print:function(t){out(t)}};',
    /* v=1183 · склад: просьба уходит наружу с номером, ответ приходит
       с тем же номером и будит обещание. */
    'var SN=0,SW={};',
    'addEventListener("message",function(e){if(e.source!==parent)return;var d=e.data||{};if(d.cw!=="склад-ответ"||!SW[d.n])return;',
    '  var w=SW[d.n];delete SW[d.n];d.беда?w[1](new Error(d.беда)):w[0](d.v===undefined?null:d.v)});',
    'var SK=function(op,k,v){return new Promise(function(ok,no){var n=++SN;SW[n]=[ok,no];',
    '  try{P({cw:"склад",n:n,op:op,k:k==null?"":String(k),v:v===undefined?null:JSON.stringify(v)})}catch(x){delete SW[n];no(x)}})};',
    'cube.save=function(k,v){return SK("save",k,v)};cube.load=function(k){return SK("load",k)};',
    'cube.remove=function(k){return SK("remove",k)};cube.keys=function(){return SK("keys")};',
    'window.куб.сохранить=cube.save;window.куб.взять=cube.load;window.куб.убрать=cube.remove;window.куб.ключи=cube.keys;',
    'window.__cwOut=out;',
    'window.куб.очки=window.cube.score;window.куб.печать=out;',
    'function fit(){var c=document.getElementById("screen");if(c){c.width=innerWidth;c.height=innerHeight}}',
    'addEventListener("resize",fit);document.addEventListener("DOMContentLoaded",fit);',
    'window.__cwFit=fit;',
    /* v=1312 · Игра заводит звук сама, и после звонка или другого
       приложения он молчал до перезапуска игры. Помним её звуковые узлы
       и будим касанием и возвратом. Узел, который игра усыпила сама
       (выключила звук), не трогаем. */
    'var AK=window.AudioContext||window.webkitAudioContext,AC=[];',
    'if(AK&&window.Reflect&&Reflect.construct){',
    '  var NK=function AudioContext(){var c=Reflect.construct(AK,arguments,new.target||NK),s=false;AC.push(c);',
    '    var u=c.suspend,r=c.resume;c.suspend=function(){s=true;return u.call(c)};c.resume=function(){s=false;return r.call(c)};',
    '    c.__cwW=function(){if(s||c.state==="running"||c.state==="closed")return;try{var p=r.call(c);if(p&&p.catch)p.catch(function(){})}catch(x){}};return c};',
    '  NK.prototype=AK.prototype;Object.setPrototypeOf(NK,AK);window.AudioContext=NK;if(window.webkitAudioContext)window.webkitAudioContext=NK;',
    '  var WK=function(){if(!document.hidden)AC.forEach(function(c){c.__cwW()})};',
    '  ["pointerup","touchend","click","keydown"].forEach(function(t){addEventListener(t,WK,true)});',
    '  document.addEventListener("visibilitychange",WK)}',
    /* v=1157 · ПАУЗА (Анна: «кнопка пауза ещё»). Пока стоит пауза,
       кадры (requestAnimationFrame) и таймеры не идут, а копятся; звук
       молчит; касания ловит полупрозрачная заслонка. Снимаем — всё
       копленое выпускается, игра едет дальше с того же места. */
    'var Z=false,QR=[],QT=[],rAF=window.requestAnimationFrame.bind(window),sT=window.setTimeout.bind(window),sI=window.setInterval.bind(window);',
    'window.requestAnimationFrame=function(f){return rAF(function(t){if(Z)QR.push(f);else f(t)})};',
    'window.setTimeout=function(f,ms){var a=[].slice.call(arguments,2);return sT(function(){if(Z)QT.push(function(){typeof f==="function"?f.apply(null,a):0});else if(typeof f==="function")f.apply(null,a)},ms)};',
    'window.setInterval=function(f,ms){var a=[].slice.call(arguments,2);return sI(function(){if(!Z&&typeof f==="function")f.apply(null,a)},ms)};',
    'var M=[];',
    'addEventListener("message",function(e){if(e.source!==parent)return;var d=e.data||{};if(d.cw!=="пауза")return;',
    '  Z=!!d.on;var w=document.getElementById("__cwZ");',
    '  if(Z){if(!w){w=document.createElement("div");w.id="__cwZ";w.textContent="\u275A\u275A";',
    '    w.style.cssText="position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(7,8,18,.55);color:#fff;font:700 40px system-ui;letter-spacing:4px";',
    '    (document.body||document.documentElement).appendChild(w)}',
    '    M=[].filter.call(document.querySelectorAll("audio,video"),function(m){return !m.paused});M.forEach(function(m){m.pause()})}',
    '  else{if(w)w.remove();M.forEach(function(m){try{m.play()}catch(x){}});M=[];',
    '    var r=QR;QR=[];r.forEach(function(f){rAF(f)});var q=QT;QT=[];q.forEach(function(f){sT(f,0)})}',
    '});',
    '})();'
  ].join('');            /* одной строкой: номера строк автора не сдвигаются */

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
      + 'window.__cwKarta=__CW_KARTA__;'
      + 'window.__cwFiles=' + свёрток + ';'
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
      var карта = JSON.stringify([[1, главный || 'index.html']]);
      /* v=1239 · Проверка безопасности, шаг 3. Наши правила (CSP) раньше
         вставали сразу за первым «<head» в коде автора. Всё, что автор
         ставил ДО него (<script> перед <html>, или «<head» в комментарии
         ниже настоящего скрипта), работало без правил: игра ходила в сеть
         куда угодно. Теперь наша голова идёт самой первой, а страница
         автора — следом как есть: браузер сам переносит её <meta>, <link>,
         <style> и <script> из второго <head> в нашу голову, уже под правилами. */
      return ('<!doctype html><html><head>' + голова(файлы) + '</head>' + свой)
        .replace('__CW_KARTA__', карта);
    }
    var тело;
    if (язык === 'python') {
      var строка = JSON.stringify(String(код || '')).replace(/</g, '\\u003c');
      тело = '<script>(function(){'
        + 'cube.print(' + стр('Загружаю Python') + '+" ' + CW.питонВерсия + '…");'
        + 'var s=document.createElement("script");s.src="' + ПИТОН + '";'
        + 's.onload=async function(){try{'
        + 'var py=await loadPyodide({stdout:function(t){cube.print(t)},stderr:function(t){__cwOut(t,1);console.error(t)}});'
        + 'document.getElementById("out").textContent="";'
        /* v=1157 · Библиотеки. Холст отдаём pygame-ce. Из requirements.txt
           ставим через micropip: сперва готовые пакеты Pyodide, потом
           чистые пакеты PyPI через наш сервер (/pypi/). Потом по import'ам
           в .py проекта подгружаем готовые пакеты Pyodide: numpy, pandas… */
        + 'var all=' + строка + ';for(var n in __cwFiles.t){if(/\\.py$/i.test(n))all+="\\n"+__cwFiles.t[n]}'
        /* pygame-ce рисует в наш холст #screen. */
        + 'if(/(^|\\n)\\s*(import|from)\\s+pygame/.test(all)){try{py.canvas.setCanvas2D(document.getElementById("screen"))}catch(e){}}'
        + 'var req=String(__cwFiles.t["requirements.txt"]||"").split(/\\r?\\n/).map(function(x){return x.replace(/#.*$/,"").trim()}).filter(Boolean);'
        + 'if(req.length){cube.print("pip: "+req.join(", "));await py.loadPackage("micropip",{messageCallback:function(){}});'
        + 'var mp=py.pyimport("micropip");mp.set_index_urls(py.toPy(["PYODIDE",' + JSON.stringify(ПИП) + ']));'
        + 'await mp.install(py.toPy(req));cube.print("pip: OK")}'
        + 'await py.loadPackagesFromImports(all,{messageCallback:function(m){if(/^Loaded|^Loading/.test(m))cube.print(m)},errorCallback:function(m){__cwOut(m,1);console.error(m)}});'
        + 'document.getElementById("out").textContent="";'
        /* Файлы проекта — на диск Python: open() и import работают. */
        + 'for(var n in __cwFiles.t){py.FS.writeFile(n,__cwFiles.t[n])}'
        + 'for(var n in __cwFiles.a){if(__cwFiles.t[n]==null){var b=atob(__cwFiles.a[n].split(",")[1]),u=new Uint8Array(b.length);'
        + 'for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);py.FS.writeFile(n,u)}}'
        + 'await py.runPythonAsync(' + строка + ');'
        + '}catch(e){__cwOut(String(e&&e.message||e),1);console.error(String(e&&e.message||e))}};'
        + 's.onerror=function(){console.error(' + стр('Python не загрузился: проверь связь') + ')};'
        + 'document.head.appendChild(s);})();<\/script>';
    } else {
      /* Остальные .js проекта — по порядку перед главным: так в них
         можно держать уровни, рисовалки и помощников. */
      тело = '<script>window.__cwFit();<\/script>';
      файлы.forEach(function (ф) {
        if (ф.name !== главный && /\.m?js$/i.test(ф.name) && ф.text != null) {
          тело += '<script>/*cw:' + ф.name + '*/' + вСкрипт(ф.text) + '\n<\/script>';
        }
      });
      тело += '<script>/*cw:' + (главный || 'main.js') + '*/' + вСкрипт(код) + '\n<\/script>';
    }
    var док = '<!doctype html><html><head>' + голова(файлы) + '<style>' + ВИД + '</style></head>'
      + '<body><canvas id="screen"></canvas><pre id="out"></pre>' + тело + '</body></html>';
    /* С какой строки страницы начинается каждый файл (только для JS). */
    var карта = [], с = док.indexOf('</head>');
    if (язык !== 'python') {
      var ш = /<script>\/\*cw:([^*]+)\*\//g, м2;
      ш.lastIndex = с;
      while ((м2 = ш.exec(док))) карта.push([док.slice(0, м2.index).split('\n').length, м2[1]]);
    }
    return док.replace('__CW_KARTA__', JSON.stringify(карта));
  }

  /* ── СКЛАД ИГРЫ (v=1183) ──
     Одна запись localStorage на игру и человека: «cw-склад:<кто>:<игра>»,
     внутри объект {ключ: значение}. Значение приходит из рамки уже
     строкой JSON: так в склад попадают только данные, не объекты рамки. */
  var СКЛАД_ПРЕДЕЛ = 256 * 1024;
  function складИгры(отделение, д) {
    if (!отделение) throw new Error('storage is not available here');
    /* v=1187 · Анна: «если у человека много аккаунтов, у каждого свой?»
       Да: отделение по номеру аккаунта. Пока аккаунт не известен, склад
       не открываем, чтобы данные не легли в общее «гостевое» место. */
    var я = (CW.ясныйЯ && CW.ясныйЯ()) || {};
    if (!я.id) throw new Error('sign in to CubeWorld to save data');
    var имя = 'cw-склад:' + я.id + ':' + отделение;
    var всё = {};
    try { всё = JSON.parse(localStorage.getItem(имя) || '{}') || {}; } catch (е) { всё = {}; }
    var к = String(д.k || '');
    if (д.op === 'keys') return Object.keys(всё);
    if (!к || к.length > 200) throw new Error('bad key');
    if (д.op === 'load') return Object.prototype.hasOwnProperty.call(всё, к) ? JSON.parse(всё[к]) : null;
    if (д.op === 'remove') delete всё[к];
    else if (д.op === 'save') {
      if (typeof д.v !== 'string') throw new Error('bad value');
      всё[к] = д.v;
    } else throw new Error('bad op');
    var текст = JSON.stringify(всё);
    if (текст.length > СКЛАД_ПРЕДЕЛ) throw new Error('storage is full (256 KB)');
    if (текст === '{}') localStorage.removeItem(имя); else localStorage.setItem(имя, текст);
    return true;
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
      if (д.cw === 'журнал' && о.журнал) о.журнал(String(д.t || '').slice(0, 2000), !!д.беда,
        д.строка ? { файл: String(д.файл || ''), строка: Number(д.строка) || 0 } : null);
      else if (д.cw === 'очки' && о.очки) о.очки(Number(д.n) || 0);
      else if (д.cw === 'склад') {
        var ответ = { cw: 'склад-ответ', n: д.n };
        try { ответ.v = складИгры(о.склад, д); } catch (о2) { ответ.беда = String(о2 && о2.message || о2); }
        try { рамка.contentWindow.postMessage(ответ, '*'); } catch (е2) {}
      }
    }
    окно.addEventListener('message', слушать);
    узел.innerHTML = '';
    узел.appendChild(рамка);
    /* Фокус в игру: стрелки и пробел должны доставаться ей, а не окну. */
    setTimeout(function () { try { рамка.focus(); } catch (е) {} }, 60);

    return {
      рамка: рамка,
      пауза: function (вкл) {
        try { рамка.contentWindow.postMessage({ cw: 'пауза', on: !!вкл }, '*'); } catch (е) {}
      },
      стоп: function () {
        окно.removeEventListener('message', слушать);
        рамка.srcdoc = '';
        if (рамка.parentNode) рамка.parentNode.removeChild(рамка);
      }
    };
  };

  /* ── ПОДСВЕТКА КОДА (v=1164) ──
     Простая и быстрая: комментарии, строки, числа, слова языка, имена
     функций, а в HTML — теги и атрибуты. Без сторонних библиотек: код
     раскрашивается на каждое нажатие клавиши. Файлы больше 60 КБ не
     красим — там важнее скорость. */
  var СЛОВА = {
    js: 'break case catch class const continue debugger default delete do else export extends false finally for function if import in instanceof let new null of return static super switch this throw true try typeof undefined var void while with yield async await',
    py: 'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case self print range len'
  };
  var НАБОР = {};
  Object.keys(СЛОВА).forEach(function (я) {
    НАБОР[я] = {}; СЛОВА[я].split(' ').forEach(function (с) { НАБОР[я][с] = 1; });
  });
  function экранHTML(т) { return т.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function обёртка(класс, т) { return '<span class="кс-' + класс + '">' + экранHTML(т) + '</span>'; }

  var ЛЕКС = {
    js: /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(`(?:\\[\s\S]|[^`\\])*`?|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b|\b0x[\da-f]+\b)|([A-Za-z_$][\w$]*)(\s*\()?/gi,
    py: /(#[^\n]*)|("""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|[rbfu]{0,2}"(?:\\.|[^"\\\n])*"?|[rbfu]{0,2}'(?:\\.|[^'\\\n])*'?)|(\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b)|([A-Za-z_][\w]*)(\s*\()?/gi
  };

  function код(т, я) {
    var ш = ЛЕКС[я], вых = '', было = 0, м;
    ш.lastIndex = 0;
    while ((м = ш.exec(т))) {
      if (м[0] === '') { ш.lastIndex++; continue; }
      вых += экранHTML(т.slice(было, м.index));
      if (м[1]) вых += обёртка('ком', м[1]);
      else if (м[2]) вых += обёртка('стр', м[2]);
      else if (м[3]) вых += обёртка('чис', м[3]);
      else if (м[4]) {
        if (НАБОР[я][м[4]]) вых += обёртка('сл', м[4]);
        else if (м[5]) вых += обёртка('фн', м[4]);
        else вых += экранHTML(м[4]);
        if (м[5]) вых += экранHTML(м[5]);
      }
      было = м.index + м[0].length;
    }
    return вых + экранHTML(т.slice(было));
  }

  function разметка(т) {
    var вых = '', было = 0, м;
    var ш = /(<!--[\s\S]*?(?:-->|$))|(<script\b[^>]*>)([\s\S]*?)(<\/script\s*>|$)|(<style\b[^>]*>)([\s\S]*?)(<\/style\s*>|$)|(<\/?[A-Za-z][^>]*>?)/gi;
    function тег(т2) {
      return т2.replace(/^(<\/?)([\w-]+)([\s\S]*?)(\/?>)?$/, function (в, а, имя, атр, кон) {
        var ат = экранHTML(атр || '').replace(/([\w:-]+)(=)(&quot;[^&]*&quot;|"[^"]*"|'[^']*'|[^\s"']+)?/g, function (в2, н, р, з) {
          return '<span class="кс-атр">' + н + '</span>' + р + (з ? '<span class="кс-стр">' + з + '</span>' : '');
        });
        return экранHTML(а) + '<span class="кс-тег">' + экранHTML(имя) + '</span>' + ат + экранHTML(кон || '');
      });
    }
    while ((м = ш.exec(т))) {
      if (м[0] === '') { ш.lastIndex++; continue; }
      вых += экранHTML(т.slice(было, м.index));
      if (м[1]) вых += обёртка('ком', м[1]);
      else if (м[2]) вых += тег(м[2]) + код(м[3], 'js') + (м[4] ? тег(м[4]) : '');
      else if (м[5]) вых += тег(м[5]) + экранHTML(м[6]) + (м[7] ? тег(м[7]) : '');
      else if (м[8]) вых += тег(м[8]);
      было = м.index + м[0].length;
    }
    return вых + экранHTML(т.slice(было));
  }

  CW.раскраситьКод = function (т, имя) {
    т = String(т || '');
    if (т.length > 60000) return экранHTML(т);
    var р = расш(имя);
    try {
      if (р === 'js' || р === 'mjs' || р === 'json') return код(т, 'js');
      if (р === 'py') return код(т, 'py');
      if (р === 'html' || р === 'htm' || р === 'svg') return разметка(т);
    } catch (е) {}
    return экранHTML(т);
  };

  /* ── НА ВЕСЬ ЭКРАН (v=1157) ──
     Где браузер умеет полноэкранный режим (компьютер, Android) — он.
     На айфоне его для блоков нет, там поле игры просто растягиваем
     поверх всего экрана. Рамку при этом не трогаем и не переносим:
     перенос перезапустил бы игру. Выход — кнопка «×» в углу или Esc. */
  CW.весьЭкранИгры = function (узел, потом) {
    var д = документ;
    var полный = д.fullscreenElement || д.webkitFullscreenElement;
    if (полный === узел || узел.classList.contains('пи-весь')) { выйти(); return; }
    var крестик = д.createElement('button');
    крестик.type = 'button';
    крестик.className = 'пи-весь-выход';
    крестик.setAttribute('aria-label', Т('Свернуть'));
    крестик.innerHTML = CW.значок ? CW.значок('свернуть', 18) : '×';
    крестик.onclick = function (е) { е.stopPropagation(); выйти(); };
    узел.appendChild(крестик);
    function поКлавише(е) { if (е.key === 'Escape' && узел.classList.contains('пи-весь')) { е.stopPropagation(); е.preventDefault(); выйти(); } }
    function сменилось() {
      if (!(д.fullscreenElement || д.webkitFullscreenElement) && !узел.classList.contains('пи-весь')) убрать();
    }
    function убрать() {
      д.removeEventListener('keydown', поКлавише, true);
      д.removeEventListener('fullscreenchange', сменилось);
      д.removeEventListener('webkitfullscreenchange', сменилось);
      if (крестик.parentNode) крестик.parentNode.removeChild(крестик);
      узел.classList.remove('пи-весь', 'пи-полный');
      if (потом) потом(false);
    }
    function выйти() {
      if (узел.classList.contains('пи-весь')) { убрать(); return; }
      try { (д.exitFullscreen || д.webkitExitFullscreen).call(д); } catch (е) { убрать(); }
    }
    узел.__cwВыйти = выйти;
    var просить = узел.requestFullscreen || узел.webkitRequestFullscreen;
    д.addEventListener('fullscreenchange', сменилось);
    д.addEventListener('webkitfullscreenchange', сменилось);
    function запас() { узел.classList.add('пи-весь'); д.addEventListener('keydown', поКлавише, true); }
    if (просить) {
      try {
        var п = просить.call(узел);
        узел.classList.add('пи-полный');
        if (п && п.catch) п.catch(запас);
      } catch (е) { запас(); }
    } else запас();
    if (потом) потом(true);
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
      '// ' + строка('Холст #screen растянут на всю игру. cube.score(n) показывает очки.'),
      'const c = document.getElementById("screen");',
      'const g = c.getContext("2d");',
      'let x = 60, y = 60, dx = 3, dy = 2, score = 0;',
      'console.log(' + стр('Игра запущена. Нажимай на шарик!') + ');',
      'c.addEventListener("pointerdown", () => { score++; cube.score(score); dx *= 1.1; dy *= 1.1; console.log(' + стр('Попал! Очки:') + ', score); });',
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
      '# ' + строка('Холст тот же: from js import document. cube.score(n) показывает очки.'),
      'import asyncio, random',
      'from js import document, cube',
      '',
      'c = document.getElementById("screen")',
      'g = c.getContext("2d")',
      'print(' + стр('Случайные числа от 1 до 10: смотри, как считает Python') + ')',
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
      '    console.log(' + стр('Страница готова') + ');',
      '    b.onclick = () => { n++; b.textContent = ' + JSON.stringify(жми) + ' + ": " + n; cube.score(n); console.log(' + стр('Нажатий:') + ', n); };',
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
