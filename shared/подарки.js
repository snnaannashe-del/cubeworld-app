/* ═══════════════════════════════════════════════════════════════════════
   ПОДАРКИ: ЧЕМ ИХ РИСОВАТЬ.  shared/подарки.js

       CW.подарки.вид('rose')       → {зн: 'цветок', цвет: '#fb7185'}
       CW.подарки.картинка('rose')  → '<svg …>' цветная картинка
       CW.подарки.плитка('rose')    → '<span class="знак …">…</span>'

   Сам каталог подарков — серверный: имена и цены назначает он, и
   спорить с ним окну нечем. Здесь только одно: как показать каждый
   подарок.

   Почему не смайлом, который и так приходит с сервера. Смайл рисует
   операционная система: на Маке он один, на телефоне другой, на
   Windows третий, и полка подарков выглядит разномастной. Наши
   картинки нарисованы одной рукой и одинаковы везде.

   Сборка 1223. Анна: «у нас же теперь картинок стало много, давай
   модифицируем их, сделаем красивые яркие». Прежде подарок был
   одноцветным контурным значком, таким же, как кнопки меню, и полка
   выглядела списком настроек, а не витриной. Теперь у каждого
   подарка своя объёмная цветная картинка: заливки с переходом, блик,
   тёмная обводка, как у наклейки. Рисованы в SVG, поэтому чёткие на
   любом экране и ничего не весят.

   Чего нет в наборе — того нет: подарок без своей картинки
   показывается прежним значком ящика. Выдумывать похожий (рыбу вместо
   торта) нельзя: человек нажмёт не то, что хотел.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* Значок и цвет остаются: по цвету окрашено свечение под картинкой,
     а значок нужен тем, кто рисует подарок мелко в одну краску. */
  var ВИДЫ = {
    rose:      { зн: 'цветок',   цвет: '#fb7185' },
    heart:     { зн: 'сердце',   цвет: '#f87171' },
    thumb:     { зн: 'палец-вверх', цвет: '#fbbf24' },
    star:      { зн: 'звезда',   цвет: '#fbbf24' },
    cupcake:   { зн: 'кекс',     цвет: '#f0abfc' },
    coffee:    { зн: 'чашка',    цвет: '#d6a06a' },
    icecream:  { зн: 'рожок',    цвет: '#7dd3fc' },
    pizza:     { зн: 'ломтик',   цвет: '#fb923c' },
    balloon:   { зн: 'шарик',    цвет: '#f472b6' },
    butterfly: { зн: 'бабочка',  цвет: '#60a5fa' },
    rainbow:   { зн: 'радуга',   цвет: '#a78bfa' },
    firework:  { зн: 'салют',    цвет: '#e879f9' },
    guitar:    { зн: 'нота',     цвет: '#34d399' },
    mic:       { зн: 'микрофон', цвет: '#c084fc' },
    crown:     { зн: 'корона',   цвет: '#facc15' },
    diamond:   { зн: 'алмаз',    цвет: '#38bdf8' },
    rocket:    { зн: 'ракета',   цвет: '#f87171' },
    bolt:      { зн: 'молния',   цвет: '#fde047' },
    fire:      { зн: 'огонь',    цвет: '#fb923c' },
    trophy:    { зн: 'кубок',    цвет: '#4ade80' },
    cake:      { зн: 'торт',     цвет: '#fda4af' },
    champ:     { зн: 'бутылка',  цвет: '#fcd34d' },
    car:       { зн: 'машина',   цвет: '#ef4444' },
    yacht:     { зн: 'катер',    цвет: '#22d3ee' },
    heli:      { зн: 'вертолёт', цвет: '#94a3b8' },
    plane:     { зн: 'самолёт',  цвет: '#60a5fa' },
    castle:    { зн: 'крепость', цвет: '#d8b4fe' },
    island:    { зн: 'остров',   цвет: '#2dd4bf' },
    space:     { зн: 'галактика', цвет: '#818cf8' },
    legend:    { зн: 'куб',      цвет: '#67e8f9' }
  };

  /* ── ПЕРЕХОДЫ ЦВЕТА ──
     У каждой картинки свои переходы, и у каждой копии картинки на
     странице свои имена: полка в эфире и полка в истории могут быть
     открыты разом, и одинаковые id у двух SVG путают браузер (Safari
     красит вторую копию переходом первой, а скрытую — пустотой). Знак
     § в рисунке заменяется приставкой, своей у каждой копии. */
  function Л(имя, верх, низ, x2, y2) {
    return '<linearGradient id="§' + имя + '" x1="0" y1="0" x2="' + (x2 == null ? 0 : x2)
      + '" y2="' + (y2 == null ? 1 : y2) + '"><stop offset="0" stop-color="' + верх
      + '"/><stop offset="1" stop-color="' + низ + '"/></linearGradient>';
  }
  function К(имя, середина, край, cx, cy) {
    return '<radialGradient id="§' + имя + '" cx="' + (cx == null ? 0.38 : cx) + '" cy="'
      + (cy == null ? 0.32 : cy) + '" r="0.75"><stop offset="0" stop-color="' + середина
      + '"/><stop offset="1" stop-color="' + край + '"/></radialGradient>';
  }
  function з(имя) { return 'url(#§' + имя + ')'; }
  /* Блик: белое пятно поверх, оно и делает рисунок объёмным. */
  function блик(cx, cy, rx, ry, наклон) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry
      + '" fill="#fff" opacity=".55"' + (наклон ? ' transform="rotate(' + наклон + ' ' + cx + ' ' + cy + ')"' : '')
      + '/>';
  }

  /* Каждый рисунок: [переходы, тело] в поле 48 × 48. */
  var РИСУНКИ = {
    rose: [
      К('a', '#ff8fa8', '#d9163f') + Л('b', '#6ee7a0', '#16a34a'),
      '<path d="M24 26 C24 33 23 38 24 45" stroke="#15803d" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<path d="M24 37 C19 32 13 33 11 36 C15 40 21 40 24 37Z" fill="' + з('b') + '" stroke="#166534" stroke-width="1.2"/>'
      + '<path d="M24 34 C28 30 34 30 37 32 C34 37 28 37 24 34Z" fill="' + з('b') + '" stroke="#166534" stroke-width="1.2"/>'
      + '<path d="M11 15 C11 8 17 4 24 6 C31 4 37 8 37 15 C37 23 31 28 24 28 C17 28 11 23 11 15Z" fill="' + з('a') + '" stroke="#9f1239" stroke-width="1.4"/>'
      + '<path d="M24 23 C19 23 16 19 17 15 C18 11 23 10 25 13 C27 16 24 18 22 16" stroke="#9f1239" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
      + '<path d="M15 12 C17 8 21 8 23 10" stroke="#9f1239" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
      + '<path d="M33 12 C31 9 28 9 27 10" stroke="#9f1239" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
      + блик(17, 11, 3, 1.6, -30)
    ],
    heart: [
      К('a', '#ff8a9e', '#e0123a'),
      '<path d="M24 42 C10 32 4 25 4 16 C4 9 9 5 15 5 C19 5 22 7 24 11 C26 7 29 5 33 5 C39 5 44 9 44 16 C44 25 38 32 24 42Z" fill="' + з('a') + '" stroke="#9f1239" stroke-width="1.6"/>'
      + блик(13, 13, 4.5, 2.6, -35) + '<circle cx="20" cy="9.5" r="1.3" fill="#fff" opacity=".7"/>'
    ],
    thumb: [
      Л('a', '#ffe27a', '#f59e0b') + Л('b', '#60a5fa', '#1d4ed8'),
      '<rect x="4" y="20" width="10" height="23" rx="2.5" fill="' + з('b') + '" stroke="#1e3a8a" stroke-width="1.4"/>'
      + '<path d="M14 22 L21 9 C22 6 26 5 27 9 C28 12 26 17 25 20 L38 20 C42 20 44 23 43 27 L40 39 C39 42 37 43 34 43 L14 43Z" fill="' + з('a') + '" stroke="#b45309" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M30 27 L41 27 M30 33 L40 33 M30 38 L38 38" stroke="#d97706" stroke-width="1.3" stroke-linecap="round"/>'
      + '<circle cx="9" cy="37" r="1.6" fill="#bfdbfe"/>' + блик(19, 16, 1.8, 4, 30)
    ],
    star: [
      Л('a', '#fff27a', '#f59e0b'),
      '<path d="M24 3 L30 16.5 L44.5 17.8 L33.5 27.4 L36.8 41.7 L24 34.2 L11.2 41.7 L14.5 27.4 L3.5 17.8 L18 16.5Z" fill="' + з('a') + '" stroke="#b45309" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M24 9 L28 18.5 L24 30 L20 18.5Z" fill="#fff" opacity=".35"/>'
      + блик(19, 17, 3, 1.5, -20)
      + '<path d="M41 4 L42 7 L45 8 L42 9 L41 12 L40 9 L37 8 L40 7Z" fill="#fff59d"/>'
    ],
    cupcake: [
      К('a', '#ffd1f0', '#e879c9') + Л('b', '#5eead4', '#0d9488'),
      '<path d="M10 25 L38 25 L34 44 L14 44Z" fill="' + з('b') + '" stroke="#115e59" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M17 25 L19 44 M24 25 L24 44 M31 25 L29 44" stroke="#99f6e4" stroke-width="1.6"/>'
      + '<path d="M8 25 C5 21 9 16 13 17 C12 11 18 8 22 11 C24 7 31 8 31 13 C36 12 40 17 37 21 C41 23 39 27 36 27 L12 27 C8 27 6 26 8 25Z" fill="' + з('a') + '" stroke="#a21caf" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<circle cx="15" cy="21" r="1" fill="#facc15"/><circle cx="22" cy="17" r="1" fill="#22d3ee"/><circle cx="29" cy="22" r="1" fill="#4ade80"/><circle cx="33" cy="17" r="1" fill="#fff"/>'
      + '<circle cx="25" cy="8" r="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.2"/><path d="M26 4 C27 2 29 1 31 1" stroke="#15803d" stroke-width="1.4" fill="none"/>'
      + блик(23.6, 6.8, 1.2, .8) + блик(15, 15, 2.5, 1.3, -30)
    ],
    coffee: [
      Л('a', '#ffffff', '#cbd5e1') + Л('b', '#c08457', '#6b3a1f'),
      '<path d="M15 4 C13 7 17 8 15 11 M22 3 C20 6 24 7 22 10 M29 4 C27 7 31 8 29 11" stroke="#e2e8f0" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".85"/>'
      + '<ellipse cx="22" cy="42" rx="19" ry="4" fill="#94a3b8" stroke="#475569" stroke-width="1.2"/>'
      + '<path d="M35 20 C43 19 44 31 34 32" stroke="#e11d48" stroke-width="3.2" fill="none"/>'
      + '<path d="M7 16 L37 16 L34 36 C33 40 30 41 27 41 L17 41 C14 41 11 40 10 36Z" fill="#f43f5e" stroke="#9f1239" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<ellipse cx="22" cy="16" rx="15" ry="3.6" fill="' + з('b') + '" stroke="#9f1239" stroke-width="1.4"/>'
      + '<path d="M18 16 C20 14 24 18 26 16" stroke="#fde7c7" stroke-width="1.2" fill="none"/>'
      + '<path d="M16 25 C16 22 19 21 21 23 C23 21 26 22 26 25 C26 28 21 31 21 31 C21 31 16 28 16 25Z" fill="#fff" opacity=".9"/>'
      + блик(11, 24, 1.3, 4, 10)
    ],
    icecream: [
      Л('a', '#fcd38a', '#d9893a') + К('b', '#ffc4dc', '#f0569a') + К('c', '#b6f7dc', '#2dc58c'),
      '<path d="M13 24 L35 24 L24 46Z" fill="' + з('a') + '" stroke="#92400e" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M16 27 L29 40 M21 25 L32 31 M32 27 L19 40 M27 25 L16 31" stroke="#b45309" stroke-width="1.1" opacity=".8"/>'
      + '<circle cx="18" cy="21" r="8" fill="' + з('c') + '" stroke="#047857" stroke-width="1.3"/>'
      + '<circle cx="30" cy="21" r="8" fill="' + з('b') + '" stroke="#be185d" stroke-width="1.3"/>'
      + '<circle cx="24" cy="12" r="8" fill="' + з('b') + '" stroke="#be185d" stroke-width="1.3"/>'
      + '<circle cx="24" cy="4.5" r="3" fill="#ef4444" stroke="#991b1b" stroke-width="1"/>'
      + '<path d="M19 9 L20 10 M27 8 L28 9.5 M22 15 L23.5 15.5 M28 13 L29 12" stroke="#7c3aed" stroke-width="1.4" stroke-linecap="round"/>'
      + блик(20, 9, 2.4, 1.3, -30) + блик(14, 18, 2, 1.1, -30)
    ],
    pizza: [
      Л('a', '#ffe680', '#f7b733') + Л('b', '#e9a25a', '#b4642a'),
      '<path d="M5 12 C17 3 31 3 43 12 L24 45Z" fill="' + з('a') + '" stroke="#b45309" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M4 11 C16 1 32 1 44 11 L42 15 C30 6 18 6 6 15Z" fill="' + з('b') + '" stroke="#7c2d12" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M31 20 C33 25 30 26 32 30" stroke="#fbbf24" stroke-width="2.4" fill="none" stroke-linecap="round"/>'
      + '<circle cx="17" cy="17" r="3.6" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>'
      + '<circle cx="29" cy="15" r="3.2" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>'
      + '<circle cx="24" cy="28" r="3" fill="#dc2626" stroke="#7f1d1d" stroke-width="1"/>'
      + '<path d="M19 24 l2 1 M33 22 l1.5 1.2 M23 36 l1.5 .5" stroke="#15803d" stroke-width="2" stroke-linecap="round"/>'
      + блик(16, 16, 1.2, .7) + блик(28, 14, 1.1, .6)
    ],
    balloon: [
      К('a', '#ff9ccf', '#e11d74'),
      '<path d="M24 34 C22 38 27 40 24 44 C22 46 25 47 24 47" stroke="#e2e8f0" stroke-width="1.3" fill="none"/>'
      + '<path d="M24 3 C34 3 40 11 40 19 C40 28 32 34 24 34 C16 34 8 28 8 19 C8 11 14 3 24 3Z" fill="' + з('a') + '" stroke="#9d174d" stroke-width="1.5"/>'
      + '<path d="M21 36 L27 36 L24 33Z" fill="#be185d" stroke="#9d174d" stroke-width="1.2" stroke-linejoin="round"/>'
      + блик(16, 12, 3.6, 2, -40) + '<circle cx="14" cy="18" r="1.2" fill="#fff" opacity=".6"/>'
    ],
    butterfly: [
      Л('a', '#7dd3fc', '#6d28d9', 1, 1) + Л('b', '#f0abfc', '#4f46e5', 1, 1),
      '<path d="M23 20 C17 6 7 3 4 8 C2 13 7 21 22 23Z" fill="' + з('a') + '" stroke="#312e81" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M25 20 C31 6 41 3 44 8 C46 13 41 21 26 23Z" fill="' + з('a') + '" stroke="#312e81" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M22 25 C12 25 7 31 9 36 C11 41 18 39 23 28Z" fill="' + з('b') + '" stroke="#312e81" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M26 25 C36 25 41 31 39 36 C37 41 30 39 25 28Z" fill="' + з('b') + '" stroke="#312e81" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<circle cx="11" cy="11" r="2.6" fill="#fde047"/><circle cx="37" cy="11" r="2.6" fill="#fde047"/>'
      + '<circle cx="14" cy="33" r="1.8" fill="#fff" opacity=".8"/><circle cx="34" cy="33" r="1.8" fill="#fff" opacity=".8"/>'
      + '<rect x="22" y="15" width="4" height="22" rx="2" fill="#1e1b4b"/>'
      + '<path d="M23 15 C21 10 19 8 17 7 M25 15 C27 10 29 8 31 7" stroke="#1e1b4b" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
    ],
    rainbow: [
      '',
      '<path d="M4 34 A20 20 0 0 1 44 34" stroke="#ef4444" stroke-width="4" fill="none"/>'
      + '<path d="M8 34 A16 16 0 0 1 40 34" stroke="#f97316" stroke-width="4" fill="none"/>'
      + '<path d="M12 34 A12 12 0 0 1 36 34" stroke="#facc15" stroke-width="4" fill="none"/>'
      + '<path d="M16 34 A8 8 0 0 1 32 34" stroke="#22c55e" stroke-width="4" fill="none"/>'
      + '<path d="M20 34 A4 4 0 0 1 28 34" stroke="#3b82f6" stroke-width="4" fill="none"/>'
      + '<path d="M2 39 C0 34 5 31 8 33 C9 29 15 29 16 33 C19 32 21 35 19 39Z" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>'
      + '<path d="M29 39 C27 34 32 31 35 33 C36 29 42 29 43 33 C46 32 48 35 46 39Z" fill="#fff" stroke="#94a3b8" stroke-width="1.2"/>'
      + '<path d="M9 16 A16 16 0 0 1 16 11" stroke="#fff" stroke-width="1.4" fill="none" opacity=".6" stroke-linecap="round"/>'
    ],
    firework: [
      К('a', '#ffffff', '#fde047', 0.5, 0.5),
      (function () {
        var цвета = ['#f43f5e', '#f59e0b', '#facc15', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7', '#ec4899'];
        var s = '';
        for (var i = 0; i < 16; i++) {
          var у = i * Math.PI / 8, д = (i % 2) ? 14 : 20, н = (i % 2) ? 6 : 7;
          var x1 = 24 + Math.cos(у) * н, y1 = 22 + Math.sin(у) * н;
          var x2 = 24 + Math.cos(у) * д, y2 = 22 + Math.sin(у) * д;
          s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1)
             + '" stroke="' + цвета[i % 8] + '" stroke-width="2.6" stroke-linecap="round"/>';
          if (!(i % 2)) s += '<circle cx="' + (24 + Math.cos(у) * 22.5).toFixed(1) + '" cy="' + (22 + Math.sin(у) * 22.5).toFixed(1)
             + '" r="1.6" fill="' + цвета[(i + 3) % 8] + '"/>';
        }
        return s + '<circle cx="24" cy="22" r="5" fill="' + з('a') + '"/>'
          + '<path d="M24 47 C23 41 25 36 24 30" stroke="#fbbf24" stroke-width="1.6" fill="none" stroke-dasharray="2 2"/>';
      })()
    ],
    guitar: [
      К('a', '#ffb067', '#c2410c') + Л('b', '#92400e', '#451a03'),
      '<path d="M27 21 L41 5" stroke="#451a03" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M27 21 L41 5" stroke="' + з('b') + '" stroke-width="3" stroke-linecap="round"/>'
      + '<rect x="38" y="1" width="8" height="7" rx="2" transform="rotate(45 42 4.5)" fill="#1c1917"/>'
      + '<path d="M22 14 C27 13 31 17 30 22 C33 25 33 31 29 34 C28 41 20 46 13 42 C6 46 0 38 5 33 C2 27 6 21 12 22 C13 18 17 14 22 14Z" fill="' + з('a') + '" stroke="#7c2d12" stroke-width="1.5"/>'
      + '<circle cx="19" cy="29" r="4" fill="#3b1a07" stroke="#fde68a" stroke-width="1.2"/>'
      + '<path d="M10 38 L14 42 L18 38 L14 34Z" fill="#451a03"/>'
      + '<path d="M13 37 L38 8 M15 39 L40 10" stroke="#f5f5f4" stroke-width=".7"/>'
      + блик(13, 25, 3, 1.5, -40)
    ],
    mic: [
      К('a', '#ffffff', '#8b95a5') + Л('b', '#c084fc', '#6d28d9'),
      '<path d="M22 26 L16 44 C15.5 46 18 47 19 45 L27 28Z" fill="' + з('b') + '" stroke="#3b0764" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M20 25 L29 30 L27 33 L18 28Z" fill="#fbbf24" stroke="#92400e" stroke-width="1.1"/>'
      + '<circle cx="29" cy="15" r="12" fill="' + з('a') + '" stroke="#475569" stroke-width="1.5"/>'
      + '<path d="M20 9 L38 21 M18 15 L35 26 M23 5 L40 16 M29 4 L39 10 M18 21 L28 27" stroke="#64748b" stroke-width="1" opacity=".75"/>'
      + '<path d="M24 4 L19 22 M31 3 L24 26 M37 7 L31 27" stroke="#64748b" stroke-width="1" opacity=".75"/>'
      + блик(24, 9, 3.4, 2, -35)
      + '<path d="M42 30 L44 34 M45 26 L47 27 M40 35 L40 38" stroke="#f0abfc" stroke-width="1.6" stroke-linecap="round"/>'
    ],
    crown: [
      Л('a', '#fff27a', '#f59e0b'),
      '<path d="M5 15 L14 26 L24 8 L34 26 L43 15 L39 38 L9 38Z" fill="' + з('a') + '" stroke="#a16207" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<rect x="8" y="37" width="32" height="6" rx="2" fill="#f59e0b" stroke="#a16207" stroke-width="1.4"/>'
      + '<circle cx="5" cy="14" r="2.6" fill="#fde047" stroke="#a16207" stroke-width="1.2"/>'
      + '<circle cx="24" cy="7" r="2.6" fill="#fde047" stroke="#a16207" stroke-width="1.2"/>'
      + '<circle cx="43" cy="14" r="2.6" fill="#fde047" stroke="#a16207" stroke-width="1.2"/>'
      + '<path d="M24 25 L28 30 L24 35 L20 30Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.1"/>'
      + '<circle cx="14" cy="31" r="2.6" fill="#3b82f6" stroke="#1e3a8a" stroke-width="1.1"/>'
      + '<circle cx="34" cy="31" r="2.6" fill="#22c55e" stroke="#14532d" stroke-width="1.1"/>'
      + блик(14, 34, 1, .6) + блик(23.3, 28.5, 1, .6) + '<path d="M10 20 L13 30" stroke="#fff" stroke-width="1.6" opacity=".55" stroke-linecap="round"/>'
    ],
    diamond: [
      Л('a', '#cffafe', '#22d3ee') + Л('b', '#67e8f9', '#0369a1') + Л('c', '#a5f3fc', '#0e7490'),
      '<path d="M4 17 L13 6 L35 6 L44 17 L24 43Z" fill="' + з('b') + '" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M4 17 L44 17 L35 6 L13 6Z" fill="' + з('a') + '"/>'
      + '<path d="M13 6 L18 17 L24 6 L30 17 L35 6" fill="none" stroke="#0e7490" stroke-width="1.1"/>'
      + '<path d="M4 17 L24 43 L18 17Z M44 17 L24 43 L30 17Z" fill="' + з('c') + '"/>'
      + '<path d="M18 17 L24 43 L30 17" fill="none" stroke="#0e7490" stroke-width="1.1"/>'
      + '<path d="M4 17 L13 6 L35 6 L44 17 L24 43Z M4 17 L44 17" fill="none" stroke="#0c4a6e" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M15 9 L19 9 L16 14Z" fill="#fff" opacity=".85"/>'
      + '<path d="M42 31 L43 34 L46 35 L43 36 L42 39 L41 36 L38 35 L41 34Z" fill="#fff"/>'
    ],
    rocket: [
      Л('a', '#ffffff', '#cbd5e1', 1, 0) + Л('b', '#fde047', '#f97316'),
      '<path d="M14 34 C10 38 9 43 6 45 C11 45 14 41 17 37 Z" fill="' + з('b') + '"/>'
      + '<path d="M17 37 C13 41 12 45 10 47" stroke="#ef4444" stroke-width="2" fill="none" stroke-linecap="round"/>'
      + '<path d="M12 26 L6 28 L4 34 L13 32Z M22 36 L20 42 L14 44 L16 35Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M13 35 C11 26 19 12 31 6 C36 4 41 4 44 4 C44 7 44 12 42 17 C36 29 22 37 13 35Z" fill="' + з('a') + '" stroke="#334155" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M34 5 C38 4 41 4 44 4 C44 7 44 10 43 14 C40 12 36 9 34 5Z" fill="#ef4444" stroke="#7f1d1d" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<circle cx="29" cy="19" r="5" fill="#38bdf8" stroke="#334155" stroke-width="1.8"/>'
      + блик(27.5, 17.5, 1.8, 1, -40)
    ],
    bolt: [
      Л('a', '#fff27a', '#f97316'),
      '<path d="M28 2 L8 27 L21 27 L16 46 L40 18 L26 18 L33 2Z" fill="' + з('a') + '" stroke="#9a3412" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M28 6 L14 24" stroke="#fff" stroke-width="2" opacity=".6" stroke-linecap="round"/>'
      + '<path d="M40 30 L42 33 M44 26 L47 26 M6 14 L4 11 M8 9 L7 5" stroke="#fde047" stroke-width="1.8" stroke-linecap="round"/>'
    ],
    fire: [
      Л('a', '#fb923c', '#dc2626') + Л('b', '#fff7ae', '#fbbf24'),
      '<path d="M24 46 C13 46 7 39 7 30 C7 21 14 16 15 8 C20 12 21 17 21 20 C24 15 25 8 29 2 C33 10 41 17 41 30 C41 39 35 46 24 46Z" fill="' + з('a') + '" stroke="#991b1b" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M24 45 C18 45 15 41 15 36 C15 31 19 29 20 24 C23 27 24 30 24 32 C26 29 28 25 29 22 C32 27 34 31 34 36 C34 41 30 45 24 45Z" fill="' + з('b') + '"/>'
      + блик(13, 28, 1.6, 4, 15)
    ],
    trophy: [
      Л('a', '#fff27a', '#eab308') + Л('b', '#a16207', '#713f12'),
      '<path d="M12 9 C3 9 3 22 14 23 M36 9 C45 9 45 22 34 23" stroke="#ca8a04" stroke-width="3" fill="none"/>'
      + '<path d="M11 5 L37 5 L36 16 C35 25 30 29 24 29 C18 29 13 25 12 16Z" fill="' + з('a') + '" stroke="#a16207" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M21 29 L27 29 L28 36 L20 36Z" fill="#eab308" stroke="#a16207" stroke-width="1.3"/>'
      + '<rect x="13" y="36" width="22" height="9" rx="2" fill="' + з('b') + '" stroke="#422006" stroke-width="1.3"/>'
      + '<rect x="18" y="39" width="12" height="3.4" rx="1" fill="#fde047"/>'
      + '<path d="M24 10 L25.6 13.6 L29.4 14 L26.5 16.6 L27.4 20.4 L24 18.4 L20.6 20.4 L21.5 16.6 L18.6 14 L22.4 13.6Z" fill="#fff" opacity=".85"/>'
      + '<path d="M15 8 L16 18" stroke="#fff" stroke-width="2" opacity=".55" stroke-linecap="round"/>'
    ],
    cake: [
      Л('a', '#ffd6e3', '#f472a6') + Л('b', '#fff1f5', '#fbcfe8'),
      '<rect x="4" y="30" width="40" height="14" rx="3" fill="' + з('a') + '" stroke="#9d174d" stroke-width="1.4"/>'
      + '<rect x="10" y="19" width="28" height="12" rx="3" fill="' + з('a') + '" stroke="#9d174d" stroke-width="1.4"/>'
      + '<path d="M10 22 C10 19 12 19 14 19 L34 19 C36 19 38 19 38 22 C36 25 34 22 32 25 C30 22 28 26 26 23 C24 26 22 22 20 25 C18 22 16 26 14 23 C12 25 11 23 10 22Z" fill="' + з('b') + '"/>'
      + '<path d="M4 33 C4 30 6 30 8 30 L40 30 C42 30 44 30 44 33 C42 36 40 32 37 36 C35 32 32 37 30 33 C28 37 25 32 23 36 C21 32 18 37 16 33 C14 37 11 32 9 36 C7 33 5 35 4 33Z" fill="' + з('b') + '"/>'
      + '<circle cx="12" cy="39" r="1.3" fill="#22d3ee"/><circle cx="20" cy="40" r="1.3" fill="#facc15"/><circle cx="28" cy="39" r="1.3" fill="#4ade80"/><circle cx="36" cy="40" r="1.3" fill="#a78bfa"/>'
      + '<rect x="16" y="10" width="3" height="9" rx="1" fill="#38bdf8"/><rect x="22.5" y="9" width="3" height="10" rx="1" fill="#facc15"/><rect x="29" y="10" width="3" height="9" rx="1" fill="#a78bfa"/>'
      + '<path d="M17.5 4 C19 6 19 8 17.5 9 C16 8 16 6 17.5 4Z M24 3 C25.5 5 25.5 7 24 8 C22.5 7 22.5 5 24 3Z M30.5 4 C32 6 32 8 30.5 9 C29 8 29 6 30.5 4Z" fill="#fb923c" stroke="#fde047" stroke-width=".8"/>'
    ],
    champ: [
      Л('a', '#4ade80', '#14532d', 1, 0) + Л('b', '#fff27a', '#d97706'),
      '<path d="M20 14 L28 14 L28 20 C33 23 34 26 34 31 L34 43 C34 45 33 46 31 46 L17 46 C15 46 14 45 14 43 L14 31 C14 26 15 23 20 20Z" fill="' + з('a') + '" stroke="#052e16" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M19.5 7 L28.5 7 L28.5 20 L19.5 20Z" fill="' + з('b') + '" stroke="#92400e" stroke-width="1.3"/>'
      + '<rect x="14" y="30" width="20" height="10" fill="#fef3c7" stroke="#92400e" stroke-width="1.2"/>'
      + '<path d="M18 35 L30 35" stroke="#b91c1c" stroke-width="2"/>'
      + '<rect x="20.5" y="1" width="7" height="6" rx="1.5" fill="#d6a06a" stroke="#78350f" stroke-width="1.1"/>'
      + '<circle cx="35" cy="5" r="1.8" fill="#fde68a"/><circle cx="39" cy="10" r="1.3" fill="#fde68a"/><circle cx="12" cy="6" r="1.5" fill="#fde68a"/><circle cx="9" cy="11" r="1" fill="#fde68a"/>'
      + '<path d="M17 24 L17 42" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>'
    ],
    car: [
      Л('a', '#ff6b6b', '#c81e1e') + Л('b', '#bae6fd', '#38bdf8'),
      '<path d="M3 32 C3 27 5 25 9 24 L14 23 L19 15 C20 14 22 13 24 13 L33 13 C35 13 36 14 37 15 L41 23 C44 24 46 26 46 30 L46 34 C46 35 45 36 44 36 L5 36 C4 36 3 35 3 34Z" fill="' + з('a') + '" stroke="#7f1d1d" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M17 23 L21 16 L28 16 L28 23Z M31 23 L31 16 L35 16 L38 23Z" fill="' + з('b') + '" stroke="#7f1d1d" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<rect x="40" y="26" width="5" height="3" rx="1" fill="#fde047"/><rect x="3" y="27" width="3.5" height="3" rx="1" fill="#fb923c"/>'
      + '<circle cx="13" cy="36" r="6" fill="#1f2937" stroke="#030712" stroke-width="1.2"/><circle cx="13" cy="36" r="2.6" fill="#cbd5e1"/>'
      + '<circle cx="36" cy="36" r="6" fill="#1f2937" stroke="#030712" stroke-width="1.2"/><circle cx="36" cy="36" r="2.6" fill="#cbd5e1"/>'
      + '<path d="M8 27 L38 27" stroke="#fff" stroke-width="1.6" opacity=".45" stroke-linecap="round"/>'
    ],
    yacht: [
      Л('a', '#ffffff', '#e2e8f0') + Л('b', '#38bdf8', '#1d4ed8'),
      '<path d="M24 3 L24 30" stroke="#78350f" stroke-width="2"/>'
      + '<path d="M26 5 C33 12 38 20 40 28 L26 28Z" fill="' + з('a') + '" stroke="#475569" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M22 9 C18 15 13 22 10 28 L22 28Z" fill="#f43f5e" stroke="#881337" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M4 30 L44 30 L38 39 L11 39Z" fill="#fff" stroke="#334155" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M7 34 L41 34" stroke="#0ea5e9" stroke-width="2.2"/>'
      + '<path d="M1 41 C5 38 8 38 12 41 C16 44 19 44 24 41 C29 38 32 38 36 41 C40 44 43 44 47 41 L47 47 L1 47Z" fill="' + з('b') + '" stroke="#1e3a8a" stroke-width="1.2"/>'
      + '<path d="M24 3 L30 5 L24 7Z" fill="#facc15"/>'
    ],
    heli: [
      Л('a', '#fde047', '#f59e0b') + Л('b', '#bae6fd', '#38bdf8'),
      '<path d="M5 6 L43 6" stroke="#cbd5e1" stroke-width="2.6" stroke-linecap="round"/><rect x="22" y="6" width="4" height="7" fill="#94a3b8"/>'
      + '<path d="M30 22 L45 19 L45 24 L30 27Z" fill="' + з('a') + '" stroke="#92400e" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M43 14 L43 29" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>'
      + '<path d="M6 25 C6 17 12 12 20 12 L28 12 C32 12 34 16 34 21 L34 28 C34 32 31 34 27 34 L14 34 C9 34 6 30 6 25Z" fill="' + з('a') + '" stroke="#92400e" stroke-width="1.5"/>'
      + '<path d="M8 23 C8 18 12 15 18 15 L20 15 L20 24 Z" fill="' + з('b') + '" stroke="#92400e" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="M12 34 L11 40 M28 34 L29 40 M5 40 L36 40" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/>'
      + блик(12, 18, 2.2, 1.2, -30)
    ],
    plane: [
      Л('a', '#ffffff', '#cbd5e1') + Л('b', '#60a5fa', '#1d4ed8'),
      '<path d="M21 21 L27 21 L22 11 L18 11Z" fill="#1e40af" stroke="#1e3a8a" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="M9 23 L4 9 L10 9 L17 22Z" fill="' + з('b') + '" stroke="#1e3a8a" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M4 26 C4 22 8 21 12 21 L37 21 C42 21 46 23.5 46 26 C46 28.5 42 31 37 31 L12 31 C8 31 4 30 4 26Z" fill="' + з('a') + '" stroke="#334155" stroke-width="1.5"/>'
      + '<path d="M39 23 C42 23 44 24 45 25.5 L39 25.5Z" fill="#38bdf8" stroke="#334155" stroke-width="1"/>'
      + '<path d="M6 28.5 L44 28.5" stroke="#ef4444" stroke-width="1.8"/>'
      + '<path d="M19 27 L30 27 L21 43 L15 43Z" fill="' + з('b') + '" stroke="#1e3a8a" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<circle cx="15" cy="25" r="1.3" fill="#38bdf8"/><circle cx="20" cy="25" r="1.3" fill="#38bdf8"/><circle cx="25" cy="25" r="1.3" fill="#38bdf8"/><circle cx="30" cy="25" r="1.3" fill="#38bdf8"/><circle cx="35" cy="25" r="1.3" fill="#38bdf8"/>'
      + '<path d="M2 15 L9 15 M1 19 L6 19" stroke="#e0f2fe" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>'
      + блик(20, 22.5, 8, .9)
    ],
    castle: [
      Л('a', '#f5d0fe', '#c084fc') + Л('b', '#f472b6', '#be185d'),
      '<path d="M6 20 L6 45 L42 45 L42 20" fill="' + з('a') + '" stroke="#581c87" stroke-width="1.5"/>'
      + '<path d="M14 16 L14 45 L34 45 L34 16Z" fill="' + з('a') + '" stroke="#581c87" stroke-width="1.5"/>'
      + '<path d="M3 21 L9 9 L15 21Z M33 21 L39 9 L45 21Z" fill="' + з('b') + '" stroke="#831843" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M13 16 L24 2 L35 16Z" fill="' + з('b') + '" stroke="#831843" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M9 9 L9 4 L13 5.5 L9 7" fill="#facc15" stroke="#a16207" stroke-width=".8"/><path d="M39 9 L39 4 L43 5.5 L39 7" fill="#facc15" stroke="#a16207" stroke-width=".8"/>'
      + '<path d="M19 45 L19 35 C19 31 29 31 29 35 L29 45Z" fill="#7c2d12" stroke="#431407" stroke-width="1.3"/>'
      + '<rect x="21" y="20" width="6" height="7" rx="3" fill="#fde047" stroke="#581c87" stroke-width="1.1"/>'
      + '<rect x="8" y="26" width="3.5" height="5" rx="1.5" fill="#fde047"/><rect x="36.5" y="26" width="3.5" height="5" rx="1.5" fill="#fde047"/>'
    ],
    island: [
      Л('a', '#67e8f9', '#0284c7') + Л('b', '#fde68a', '#f59e0b') + Л('c', '#4ade80', '#15803d'),
      '<circle cx="39" cy="9" r="5" fill="#fde047" stroke="#f59e0b" stroke-width="1.2"/>'
      + '<path d="M1 37 C6 34 10 34 14 37 C18 40 22 40 26 37 C30 34 34 34 38 37 C42 40 45 40 47 38 L47 47 L1 47Z" fill="' + з('a') + '" stroke="#075985" stroke-width="1.2"/>'
      + '<path d="M7 40 C10 31 34 31 39 40Z" fill="' + з('b') + '" stroke="#b45309" stroke-width="1.3"/>'
      + '<path d="M23 35 C22 27 21 20 24 13" stroke="#92400e" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<path d="M24 13 C18 8 11 10 9 15 C15 12 19 13 24 13Z M24 13 C30 8 37 9 39 14 C33 12 29 12 24 13Z M24 13 C21 7 23 3 27 2 C26 6 25 9 24 13Z M24 13 C17 14 14 19 15 23 C18 18 21 16 24 13Z M24 13 C31 14 34 18 33 22 C30 18 28 16 24 13Z" fill="' + з('c') + '" stroke="#14532d" stroke-width="1.1" stroke-linejoin="round"/>'
      + '<circle cx="23" cy="15" r="1.6" fill="#78350f"/><circle cx="26" cy="15.5" r="1.6" fill="#78350f"/>'
    ],
    space: [
      К('a', '#c4b5fd', '#4338ca') + Л('b', '#f0abfc', '#f59e0b', 1, 0),
      '<path d="M5 6 L6 9 L9 10 L6 11 L5 14 L4 11 L1 10 L4 9Z M41 36 L42 38 L44 39 L42 40 L41 42 L40 40 L38 39 L40 38Z" fill="#fef08a"/>'
      + '<circle cx="40" cy="7" r="1.2" fill="#fff"/><circle cx="8" cy="40" r="1" fill="#fff"/><circle cx="44" cy="20" r=".9" fill="#fff"/>'
      + '<path d="M9 30 C4 34 5 37 12 35" stroke="' + з('b') + '" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<circle cx="24" cy="24" r="13" fill="' + з('a') + '" stroke="#1e1b4b" stroke-width="1.5"/>'
      + '<path d="M14 19 C19 18 25 21 34 18 M12 26 C19 25 27 29 36 26" stroke="#a5b4fc" stroke-width="1.6" fill="none" opacity=".75"/>'
      + '<path d="M12 35 C22 32 34 25 40 17 C44 12 41 10 36 13" stroke="' + з('b') + '" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + блик(18, 17, 3.4, 1.8, -35)
    ],
    legend: [
      Л('a', '#a5f3fc', '#22d3ee') + Л('b', '#818cf8', '#6d28d9') + Л('c', '#f0abfc', '#c026d3'),
      '<path d="M24 3 L43 13 L43 35 L24 45 L5 35 L5 13Z" fill="#67e8f9" opacity=".25"/>'
      + '<path d="M24 6 L41 15 L24 24 L7 15Z" fill="' + з('a') + '" stroke="#164e63" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M7 15 L24 24 L24 44 L7 34Z" fill="' + з('b') + '" stroke="#1e1b4b" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M41 15 L24 24 L24 44 L41 34Z" fill="' + з('c') + '" stroke="#4a044e" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M15.5 10.5 L32.5 19.5 M32.5 10.5 L15.5 19.5" stroke="#ecfeff" stroke-width="1" opacity=".7"/>'
      + '<path d="M7 24.5 L24 34 L41 24.5 M15.5 19.5 L15.5 39 M32.5 19.5 L32.5 39" stroke="#fff" stroke-width="1" opacity=".35"/>'
      + '<path d="M24 11 L25 14 L28 15 L25 16 L24 19 L23 16 L20 15 L23 14Z" fill="#fff"/>'
      + '<path d="M44 4 L45 6.5 L47.5 7.5 L45 8.5 L44 11 L43 8.5 L40.5 7.5 L43 6.5Z M4 38 L5 40 L7 41 L5 42 L4 44 L3 42 L1 41 L3 40Z" fill="#fef08a"/>'
    ]
  };

  var НОМЕР = 0;

  /* Цветная картинка подарка, строкой SVG. Нет картинки — пусто, и
     тогда вызывающий показывает значок. */
  function картинка(ключ, размер) {
    var р = РИСУНКИ[String(ключ || '')];
    if (!р) return '';
    var п = 'пд' + (++НОМЕР) + '-';
    размер = размер || 40;
    return ('<svg class="пд-картинка" viewBox="0 0 48 48" width="' + размер + '" height="' + размер
      + '" aria-hidden="true" focusable="false"><defs>' + р[0] + '</defs>' + р[1] + '</svg>')
      .replace(/§/g, п);
  }

  CW.подарки = {
    вид: function (ключ) {
      return ВИДЫ[String(ключ || '')] || { зн: 'ящик', цвет: 'var(--текст2)' };
    },
    картинка: картинка,
    /* Готовое место под картинку для плитки полки: свечение цвета
       подарка и сама картинка. Подарок, которого нет в наборе,
       получает прежний одноцветный значок. */
    плитка: function (ключ) {
      var вид = this.вид(ключ);
      var к = картинка(ключ, 40);
      if (!к) {
        return '<span class="знак" style="color:' + вид.цвет + '">'
          + CW.значок(вид.зн, 26) + '</span>';
      }
      return '<span class="знак цвет" style="--пд-цвет:' + вид.цвет + '">' + к + '</span>';
    }
  };
})();
