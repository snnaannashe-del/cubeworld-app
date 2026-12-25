/* ══════════════════════════════════════════════════════════════════════
   ВЫКЛАДКА НА CLOUDFLARE: СЖАТЬ ФАЙЛЫ И ДАТЬ КАЖДОМУ СВОЮ МЕТКУ.
   v=1110. Анна: «ускорить загрузку приложения».

   Запускает Cloudflare при каждой выкладке (Pages → Settings → Build →
   Build command: sh build/deploy.sh). Работает над КОПИЕЙ репозитория,
   которую Cloudflare достал для выкладки. Файлы в самом репозитории
   остаются как есть: с комментариями и понятные.

   Что делает:
   1. Сжимает .js, .css и .html: убирает комментарии и лишние пробелы.
      Примерно половина каждого файла у нас - комментарии, человеку в
      телефон они не нужны.
   2. Даёт каждому файлу метку по его содержимому: ?v=a1b2c3d4e5 вместо
      ?v=20261213-1114. Раньше номер сборки стоял у всех файлов сразу, и
      новая сборка заставляла заново качать всё. Теперь заново качается
      только то, что правда поменялось.
   3. Подставляет список «путь → метка» в shared/api.js (CW.метки, для
      окон и словарей, которые грузятся на ходу) и в sw.js (ФАЙЛЫ, чтобы
      склад служебного слоя не стирался целиком).
   4. Кладёт номер сборки в каждую страницу: <meta name="cw-sborka">.
      По нему sw.js понимает, что страница устарела.

   Если хоть один файл не сжался - выкладка падает, и на сайте остаётся
   прошлая сборка. Наполовину сжатый сайт хуже несжатого.

   Проверить у себя:  cd build && npm ci && node deploy.mjs --куда=/tmp/сайт
   (с --куда копирует сайт в эту папку и сжимает там, репозиторий не трогает)
   ══════════════════════════════════════════════════════════════════════ */

import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { minify as terser } from 'terser';
import { minify as htmlMinify } from 'html-minifier-terser';
import CleanCSS from 'clean-css';

const ЗДЕСЬ = path.dirname(fileURLToPath(import.meta.url));
const ИСТОЧНИК = path.resolve(ЗДЕСЬ, '..');
const аргКуда = process.argv.find((а) => а.startsWith('--куда='));
const КОРЕНЬ = аргКуда ? path.resolve(аргКуда.slice('--куда='.length)) : ИСТОЧНИК;

/* Папки, которые на сайт не идут или которые не трогаем. */
const МИМО = new Set(['.git', '.github', 'node_modules', 'build', 'native', 'apps', '.кладовка']);
/* (apps - большие установщики, их метки не нужны: sw.js их не складывает.) */

const сборка = JSON.parse(await fs.readFile(path.join(ИСТОЧНИК, 'сборка.json'), 'utf8'))['сборка'];
if (!/^[0-9]{8}-[0-9]+$/.test(сборка || '')) throw new Error('В сборка.json нет номера сборки');

if (КОРЕНЬ !== ИСТОЧНИК) {
  await fs.rm(КОРЕНЬ, { recursive: true, force: true });
  await fs.cp(ИСТОЧНИК, КОРЕНЬ, {
    recursive: true,
    filter: (и) => {
      const отн = path.relative(ИСТОЧНИК, и);
      const первая = отн.split(path.sep)[0];
      return !(первая === '.git' || первая === 'node_modules' || (первая === 'build' && отн.includes('node_modules')));
    },
  });
}

async function всеФайлы(папка, отн = '') {
  const итог = [];
  for (const з of await fs.readdir(папка, { withFileTypes: true })) {
    if (!отн && МИМО.has(з.name)) continue;
    if (з.name === 'node_modules') continue;
    const п = path.join(папка, з.name);
    const о = отн ? отн + '/' + з.name : з.name;
    if (з.isDirectory()) итог.push(...await всеФайлы(п, о));
    else if (з.isFile()) итог.push(о);
  }
  return итог;
}

/* ── НАСТРОЙКИ СЖАТИЯ ──
   Осторожные. Имена верхнего уровня не трогаем: наши файлы видят друг
   друга через общие имена (CW, окно…). Имена функций тоже оставляем:
   по ним кое-где пишутся сообщения об ошибках. Сжимаются только
   внутренние переменные, комментарии и пробелы. */
const ТЕРСЕР = {
  ecma: 2020,
  compress: { passes: 1, keep_fnames: true, keep_classnames: true, drop_console: false },
  mangle: { keep_fnames: true, keep_classnames: true },
  format: { comments: false, ascii_only: false },
  module: false,
  toplevel: false,
};
const ЦСС = new CleanCSS({ level: 1, returnPromise: false, inline: false, rebase: false });

async function сжатьJS(текст, имя) {
  const р = await terser(текст, ТЕРСЕР);
  if (!р || typeof р.code !== 'string') throw new Error('Не сжался ' + имя);
  return р.code;
}

function сжатьCSS(текст, имя) {
  const р = ЦСС.minify(текст);
  if (р.errors && р.errors.length) throw new Error('Не сжался ' + имя + ': ' + р.errors.join('; '));
  return р.styles;
}

async function сжатьHTML(текст, имя) {
  try {
    return await htmlMinify(текст, {
      caseSensitive: true,
      collapseWhitespace: true,
      conservativeCollapse: true,
      removeComments: true,
      keepClosingSlash: true,
      minifyCSS: { level: 1 },
      minifyJS: ТЕРСЕР,
      decodeEntities: false,
      removeAttributeQuotes: false,
      removeRedundantAttributes: false,
      removeScriptTypeAttributes: false,
      removeOptionalTags: false,
      sortAttributes: false,
      sortClassName: false,
    });
  } catch (е) {
    throw new Error('Не сжался ' + имя + ': ' + (е && е.message));
  }
}

/* v=1340 · Пока выкладка расходится по сети Cloudflare, часть узлов ещё
   отдаёт прежний файл, и он запоминается там на неделю под НОВЫМ адресом.
   Так вышло с 1338. Этим файлам даём другой адрес при том же содержимом:
   запомнить под ним неверное уже нечего. Случится снова - смени слово. */
const ДРУГОЙ_АДРЕС = '1351';
const КОМУ_ДРУГОЙ = new Set(['shared/window.css', 'shared/window.js', 'shared/style.css',
  'shared/theme.js', 'shared/поток.js', 'shared/жесты.js',
  /* v=1351 · то же случилось с api.js из 1350: под новым адресом старый список */
  'shared/api.js', 'shared/миссии.js', 'shared/айфон/голос.js']);
const метка = (буфер) => createHash('sha256').update(буфер).digest('hex').slice(0, 10);

/* Адрес «…?v=20261213-1114» внутри файла: путь до «?v=». */
const АДРЕС_СО_ШТАМПОМ = /([A-Za-z0-9_\-./%Ѐ-ӿ]+)\?v=([0-9]{8}-[0-9]+)/g;

function перешить(текст, откуда, метки) {
  return текст.replace(АДРЕС_СО_ШТАМПОМ, (весь, адрес, штамп) => {
    if (адрес.includes('//')) return весь;
    let путь;
    try {
      const чистый = decodeURIComponent(адрес);
      путь = чистый.startsWith('/')
        ? чистый.slice(1)
        : path.posix.normalize(path.posix.join(path.posix.dirname(откуда), чистый));
    } catch (е) { return весь; }
    const м = метки.get(путь);
    return м ? адрес + '?v=' + м : весь;
  });
}

const размеры = { было: 0, стало: 0, былоGz: 0, сталоGz: 0, файлов: 0 };
const gz = (б) => zlib.gzipSync(б, { level: 9 }).length;
function учесть(было, стало) {
  размеры.было += Buffer.byteLength(было);
  размеры.стало += Buffer.byteLength(стало);
  размеры.былоGz += gz(Buffer.from(было));
  размеры.сталоGz += gz(Buffer.from(стало));
  размеры.файлов += 1;
}

const файлы = await всеФайлы(КОРЕНЬ);
const читать = (о) => fs.readFile(path.join(КОРЕНЬ, о), 'utf8');
const писать = (о, т) => fs.writeFile(path.join(КОРЕНЬ, о), т);

/* 1. Сжать .js и .css (кроме уже сжатых *.min.*). api.js и sw.js - позже,
   когда в них впишется список меток. */
const ПОЗЖЕ = new Set(['shared/api.js', 'sw.js']);
const текстыJS = new Map();
for (const о of файлы) {
  if (/\.min\.(js|css)$/i.test(о) || ПОЗЖЕ.has(о)) continue;
  if (/\.js$/i.test(о)) {
    const было = await читать(о);
    const стало = await сжатьJS(было, о);
    учесть(было, стало);
    текстыJS.set(о, стало);
  } else if (/\.css$/i.test(о)) {
    const было = await читать(о);
    const стало = сжатьCSS(было, о);
    учесть(было, стало);
    await писать(о, стало);
  }
}
for (const [о, т] of текстыJS) await писать(о, т);

/* 2. Метки всех файлов, кроме страниц. api.js и sw.js получат список меток
   ниже, их метки считаем после. */
const метки = new Map();
for (const о of файлы) {
  if (!/\.(js|css|png|jpe?g|webp|gif|svg|ico|woff2?|ttf|webmanifest)$/i.test(о)) continue;
  if (о === 'shared/api.js' || о === 'sw.js') continue;
  const соль = КОМУ_ДРУГОЙ.has(о) ? Buffer.from(ДРУГОЙ_АДРЕС) : Buffer.alloc(0);
  метки.set(о, метка(Buffer.concat([await fs.readFile(path.join(КОРЕНЬ, о)), соль])));
}
/* В CSS могут быть адреса со штампом (картинки): перешиваем и пересчитываем. */
for (const о of файлы) {
  if (!/\.css$/i.test(о)) continue;
  const т = await читать(о);
  const н = перешить(т, о, метки);
  if (н !== т) { await писать(о, н); метки.set(о, метка(Buffer.from(КОМУ_ДРУГОЙ.has(о) ? н + ДРУГОЙ_АДРЕС : н))); }
}

/* 3. Список «путь → метка» для того, что грузится на ходу (.js, .css). */
const список = {};
for (const [о, м] of метки) if (/\.(js|css)$/i.test(о)) список['/' + о] = м;
const списокJSON = JSON.stringify(список);

{
  const т = await читать('shared/api.js');
  let н = т.replace(/CW\.метки = null;/, 'CW.метки = ' + списокJSON + ';');
  if (н === т) throw new Error('В shared/api.js не нашлось места для меток (CW.метки = null;)');
  /* v=1209 · Номер сборки в api.js берём из сборка.json, а не из исходника.
     Анни: «страница index обновляется со второй или третьей попытки».
     В исходнике стояло 1199, а сборка.json уже говорил 1207: каждая
     новая вкладка через 3 секунды видела «сборка не та», стирала склад,
     снимала служебный слой и перечитывалась сама. Слой заводился со
     штампом 1199, а страницы несли 1207 - копию со склада он считал
     чужой и каждый раз ждал сеть. Номер правили руками в двух местах и
     забывали; теперь источник один - сборка.json. */
  const НОМЕР = /CW\.сборка = '[0-9]{8}-[0-9]+';/;
  if (!НОМЕР.test(н)) throw new Error("В shared/api.js не нашлось номера сборки (CW.сборка = '…';)");
  н = н.replace(НОМЕР, "CW.сборка = '" + сборка + "';");
  const сж = await сжатьJS(н, 'shared/api.js');
  учесть(т, сж);
  await писать('shared/api.js', сж);
  метки.set('shared/api.js', метка(Buffer.from(сж + ДРУГОЙ_АДРЕС)));
}

/* В sw.js - всё, что слой может положить на склад: файлы и картинки. */
{
  const всё = {};
  for (const [о, м] of метки) всё['/' + о] = м;
  const т = await читать('sw.js');
  const н = т.replace(/var ФАЙЛЫ = null;/, 'var ФАЙЛЫ = ' + JSON.stringify(всё) + ';');
  if (н === т) throw new Error('В sw.js не нашлось места для меток (var ФАЙЛЫ = null;)');
  const сж = await сжатьJS(н, 'sw.js');
  учесть(т, сж);
  await писать('sw.js', сж);
}

/* 4. Страницы: сжать, перешить адреса на метки, вписать номер сборки. */
const ШТАМП_СБОРКИ = '<meta name="cw-sborka" content="' + сборка + '">';

/* v=1244 · СЛОВАРЬ ЯЗЫКА - ЗАРАНЕЕ. Анни: «сразу ускоряй что можно».
   Словарь (lang/en.js, ~100 КБ в пути) раньше начинал качаться только
   когда shared/lang.js выполнится, то есть после всех файлов страницы:
   на первом заходе это лишние полсекунды-секунда. А у немца, японца и
   других двадцати пяти языков два словаря ехали один за другим.

   Теперь в <head> встаёт крошечная строчка: она смотрит, какие словари
   нужны (lang.js запоминает это в cw_словари), и просит браузер начать
   их качать сразу, вместе со стилями. Сам словарь вписывает в страницу,
   как и раньше, lang.js - тем же адресом, и браузер берёт уже скачанное.
   Ничего не выполняется раньше времени, порядок прежний.

   Первый заход (памяти нет): английский - его ждёт каждый, кроме
   русского. Ошиблись в догадке - лишний файл скачается и полежит в
   запасе, страница от этого не сломается. */
const МЕТКИ_СЛОВАРЕЙ = {};
for (const [о, м] of метки) {
  const н = /^lang\/([A-Za-z-]+)\.js$/.exec(о);
  if (н && !/^(help|docs)-/.test(н[1])) МЕТКИ_СЛОВАРЕЙ[н[1]] = м;
}
const СЛОВАРИ_ЗАРАНЕЕ = '<script>(function(){try{var m=' + JSON.stringify(МЕТКИ_СЛОВАРЕЙ)
  + ',s=localStorage,r=s.getItem("cw_словари"),k=s.getItem("cw_ui_lang")||s.getItem("cw_lang")||"",l;'
  + 'if(r!=null)l=r?r.split(","):[];else if(/^ru/.test(k))l=[];'
  + 'else{l=["en"];var b=k.split("-")[0];if(b&&b!="en"&&m[b])l.push(b);if(k!=b&&m[k])l.push(k)}'
  + 'l.forEach(function(n){if(!m[n])return;var e=document.createElement("link");e.rel="preload";e.as="script";'
  + 'e.href="/lang/"+n+".js?v="+m[n];document.head.appendChild(e)})}catch(e){}})()</script>';
if (!МЕТКИ_СЛОВАРЕЙ.en) throw new Error('Не нашлось метки lang/en.js для строчки «словарь заранее»');

for (const о of файлы) {
  if (!/\.html?$/i.test(о)) continue;
  const было = await читать(о);
  let стало = await сжатьHTML(было, о);
  стало = перешить(стало, о, метки);
  if (/<head[^>]*>/i.test(стало)) стало = стало.replace(/<head[^>]*>/i, (г) => г + ШТАМП_СБОРКИ);
  /* Строчку словарей - после <meta charset>: он должен стоять в первом
     килобайте страницы. Только там, где страница подключает lang.js. */
  if (/shared\/lang\.js/.test(стало)) {
    const кодировка = /<meta[^>]*charset[^>]*>/i;
    стало = кодировка.test(стало)
      ? стало.replace(кодировка, (г) => г + СЛОВАРИ_ЗАРАНЕЕ)
      : стало.replace(ШТАМП_СБОРКИ, ШТАМП_СБОРКИ + СЛОВАРИ_ЗАРАНЕЕ);
  }
  учесть(было, стало);
  await писать(о, стало);
}

/* Убрать за собой: модули сборки на сайт не нужны. */
await fs.rm(path.join(КОРЕНЬ, 'build', 'node_modules'), { recursive: true, force: true });

const мб = (ч) => (ч / 1048576).toFixed(2) + ' МБ';
console.log('Сборка ' + сборка + ': сжато файлов ' + размеры.файлов);
console.log('  как есть: ' + мб(размеры.было) + ' → ' + мб(размеры.стало));
console.log('  в пути (gzip): ' + мб(размеры.былоGz) + ' → ' + мб(размеры.сталоGz));
console.log('  меток: ' + метки.size);
