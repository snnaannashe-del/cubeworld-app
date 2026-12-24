/* ═══════════════════════════════════════════════════════════════════════
   МУЗЫКА К ИСТОРИИ, ПОСТУ И ШОРТУ — ВЫБОР, ПОДБОР ПОД КАРТИНКУ, ЗВУК
   shared/музыка-подбор.js                                         v=1197

   Анна: «мы отлично протянули смайлы, мы можем также протянуть музыку
   и чтобы она сама подставлялась под картинку? И сразу добавить, когда
   мы выставляем пост или шорт».

       CW.песни.настроение(что)        → Promise('happy' | 'chill' | …)
                                         что: <img>, <video>, <canvas>, адрес
       CW.песни.выбрать({настроение, трек, картинка})
                                       → Promise(трек | null)  окно «Аудио»
       CW.песни.играть(трек, {тихо})   один звук на всю страницу, отрезок по кругу
       CW.песни.весёлая(длина)         → трек   сам, к посту без музыки
       CW.песни.стоп()
       CW.песни.плашка(трек)           «♪ Имя · Автор» — бегущая плашка
       CW.песни.разобрать(строка)      трек из поля music поста (или null)

   Трек — короткими ключами, как его хранит сервер:
       {id, t: имя, a: автор, u: звук, s: с какой секунды, d: сколько секунд,
        l: страница трека, c: обложка, lic: лицензия, src: откуда, o: 1 —
        оставить и звук самого ролика, v: громкость 0…1 под звуком ролика}

   Откуда треки — решает сервер (/library/music): Jamendo, если задан
   ключ, иначе Openverse только с коммерчески разрешёнными треками, плюс
   наш раздел «Музыка». Ключи живут только на сервере.

   КАК ПОДБИРАЕТСЯ ПОД КАРТИНКУ. Без нейросети и без отправки снимка
   куда-либо: картинку сжимаем до 48×48 и смотрим на свет, насыщенность и
   цвет. Тёмное — ночь; тёплое и яркое — лето и радость; красное и
   насыщенное — энергия или романтика; голубое и светлое — спокойное;
   бледное — мечтательное. Первый трек из подборки ставится сразу, а
   поменять его можно одним нажатием.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно) {
  'use strict';
  var CW = окно.CW = окно.CW || {};
  var документ = окно.document;
  function Т(с) { return окно.Т ? окно.Т(с) : с; }

  var НАСТРОЕНИЯ = [
    { имя: '',          подпись: 'Для тебя',  знак: '✨' },
    { имя: 'happy',     подпись: 'Весёлое',   знак: '😄' },
    { имя: 'summer',    подпись: 'Лето',      знак: '☀️' },
    { имя: 'chill',     подпись: 'Чилл',      знак: '🌊' },
    { имя: 'calm',      подпись: 'Спокойное', знак: '🍃' },
    { имя: 'energetic', подпись: 'Энергия',   знак: '⚡' },
    { имя: 'party',     подпись: 'Вечеринка', знак: '🪩' },
    { имя: 'romantic',  подпись: 'Романтика', знак: '💗' },
    { имя: 'dark',      подпись: 'Ночь',      знак: '🌙' },
    { имя: 'dreamy',    подпись: 'Мечты',     знак: '☁️' },
    { имя: 'epic',      подпись: 'Эпик',      знак: '🎬' }
  ];

  function э(тег, класс, текст) {
    var у = документ.createElement(тег);
    if (класс) у.className = класс;
    if (текст != null) у.textContent = текст;
    return у;
  }

  function мин(с) {
    с = Math.max(0, Math.round(Number(с) || 0));
    return Math.floor(с / 60) + ':' + ('0' + (с % 60)).slice(-2);
  }

  /* ── НАСТРОЕНИЕ КАРТИНКИ ─────────────────────────────────────────── */
  function пикселиИз(узел) {
    var х = документ.createElement('canvas');
    х.width = 48; х.height = 48;
    var к = х.getContext('2d', { willReadFrequently: true });
    к.drawImage(узел, 0, 0, 48, 48);
    return к.getImageData(0, 0, 48, 48).data;
  }

  function посчитать(д) {
    var свет = 0, сыт = 0, тёплых = 0, красных = 0, синих = 0, зелёных = 0, n = 0;
    for (var i = 0; i < д.length; i += 4) {
      var r = д[i] / 255, g = д[i + 1] / 255, b = д[i + 2] / 255;
      var мх = Math.max(r, g, b), мн = Math.min(r, g, b);
      var l = (мх + мн) / 2, с = мх - мн;
      свет += l; сыт += с; n++;
      if (с < 0.12) continue;
      var h;
      if (мх === r) h = ((g - b) / с) % 6; else if (мх === g) h = (b - r) / с + 2; else h = (r - g) / с + 4;
      h = (h * 60 + 360) % 360;
      if (h < 20 || h >= 335) красных++;
      if (h < 65 || h >= 335) тёплых++;
      else if (h >= 180 && h < 260) синих++;
      else if (h >= 65 && h < 170) зелёных++;
    }
    return { свет: свет / n, сыт: сыт / n, тёплых: тёплых / n, красных: красных / n,
             синих: синих / n, зелёных: зелёных / n };
  }

  function решить(п) {
    if (п.свет < 0.22) return п.сыт > 0.3 ? 'party' : 'dark';
    if (п.красных > 0.28 && п.сыт > 0.35) return п.свет > 0.5 ? 'romantic' : 'energetic';
    if (п.сыт > 0.45 && п.свет > 0.35 && п.свет < 0.65) return 'energetic';
    if (п.тёплых > 0.35 && п.свет > 0.55) return 'summer';
    if (п.синих > 0.3) return п.свет > 0.55 ? 'calm' : 'chill';
    if (п.зелёных > 0.3) return 'calm';
    if (п.сыт < 0.12) return п.свет > 0.6 ? 'dreamy' : 'chill';
    if (п.тёплых > 0.25) return 'happy';
    return п.свет > 0.5 ? 'happy' : 'chill';
  }

  function настроение(что) {
    return new Promise(function (готово) {
      function по(узел) {
        try { готово(решить(посчитать(пикселиИз(узел)))); }
        catch (е) { готово(''); }   /* чужая картинка без CORS — подборка «для тебя» */
      }
      if (!что) { готово(''); return; }
      if (typeof что === 'string' || (окно.Blob && что instanceof окно.Blob)) {
        var к = new Image();
        var адрес = typeof что === 'string' ? что : URL.createObjectURL(что);
        к.crossOrigin = 'anonymous';
        к.onload = function () { по(к); if (typeof что !== 'string') URL.revokeObjectURL(адрес); };
        к.onerror = function () { готово(''); };
        к.src = адрес;
        return;
      }
      if (что.tagName === 'VIDEO' && что.readyState < 2) {
        что.addEventListener('loadeddata', function () { по(что); }, { once: true });
        setTimeout(function () { готово(''); }, 4000);
        return;
      }
      if (что.tagName === 'IMG' && !что.complete) {
        что.addEventListener('load', function () { по(что); }, { once: true });
        что.addEventListener('error', function () { готово(''); }, { once: true });
        return;
      }
      по(что);
    });
  }

  /* ── ЗВУК: ОДИН НА СТРАНИЦУ ───────────────────────────────────────── */
  var звук = null, нынешний = null, сторож = null;
  var хотим = false;         /* просили ли играть: своя пауза и чужая не одно */
  function взятьЗвук() {
    if (звук) return звук;
    звук = new Audio();
    звук.preload = 'auto';
    звук.setAttribute('playsinline', '');
    /* v=1312 · Песня поста и истории продолжается после возврата в
       программу: телефон ставит её на паузу сам (shared/ui.js). */
    if (CW.беречьПлеер) CW.беречьПлеер(звук, function () { return хотим; });
    return звук;
  }

  /* Отрезок играет по кругу: от s до s+d и снова. Общая музыка
     программы (раздел «Музыка») на это время умолкает. */
  function играть(трек, н) {
    н = н || {};
    var з = взятьЗвук();
    if (!трек || !трек.u) { стоп(); return Promise.resolve(false); }
    var с = Number(трек.s) || 0, д = Number(трек.d) || 15;
    if (нынешний !== трек.u) {
      з.src = трек.u;
      нынешний = трек.u;
    }
    з.muted = !!н.тихо;
    хотим = true;
    громкость(н.громкость);
    try {
      if (CW.музыка && CW.музыка.что && CW.музыка.что().идёт) CW.музыка.пауза();
    } catch (е) {}
    function вНачало() { try { з.currentTime = с; } catch (е) {} }
    if (з.readyState >= 1) вНачало();
    else з.addEventListener('loadedmetadata', вНачало, { once: true });
    if (сторож) clearInterval(сторож);
    /* v=1199 · Анна: «почему плей не включает трек». Сторож прыгал на
       начало отрезка, пока трек ещё грузился (currentTime = 0 < с): на
       iPhone каждая такая перемотка сбрасывает загрузку, и звук не
       начинается никогда. Теперь он ждёт, пока трек узнает свою длину
       и закончит прошлую перемотку. */
    сторож = setInterval(function () {
      if (з.paused || з.readyState < 1 || з.seeking) return;
      if (з.currentTime >= с + д || з.currentTime < с - 1) вНачало();
    }, 250);
    з.onended = function () { вНачало(); з.play().catch(function () {}); };
    var п = з.play();
    return (п && п.then) ? п.then(function () { return true; }, function () { return false; })
                         : Promise.resolve(true);
  }

  function стоп() {
    хотим = false;
    if (сторож) { clearInterval(сторож); сторож = null; }
    if (звук) { try { звук.pause(); } catch (е) {} }
  }

  function пауза(как) {
    if (!звук || !нынешний) return;
    хотим = !как;
    if (как) звук.pause(); else звук.play().catch(function () {});
  }

  function тихо(как) { if (звук) звук.muted = !!как; }

  /* v=1290 · Громкость трека. iPhone менять её странице не даёт, поэтому
     возвращаем, послушался ли звук. */
  function громкость(г) {
    var з = взятьЗвук();
    г = (г > 0 && г <= 1) ? Number(г) : 1;
    try { з.volume = г; } catch (е) {}
    return Math.abs(з.volume - г) < 0.02;
  }

  /* ── ПЛАШКА ─────────────────────────────────────────────────────── */
  function плашка(трек) {
    var п = э('div', 'песня-плашка');
    п.innerHTML = '<span class="песня-нота">♪</span><span class="песня-бег"><span></span></span>';
    var текст = (трек.t || Т('Музыка')) + (трек.a ? ' · ' + трек.a : '');
    /* Текст дважды подряд: сдвиг на половину зациклен без шва. */
    п.querySelector('.песня-бег span').textContent = текст + '\u2003\u2003' + текст + '\u2003\u2003';
    п.title = текст + (трек.lic ? ' (' + трек.lic + ')' : '');
    return п;
  }

  function разобрать(строка) {
    if (!строка) return null;
    if (typeof строка === 'object') return строка.u ? строка : null;
    строка = String(строка);
    if (строка.charAt(0) !== '{') return null;
    try { var т = JSON.parse(строка); return т && т.u ? т : null; } catch (е) { return null; }
  }

  /* ── ОКНО «АУДИО» ───────────────────────────────────────────────── */
  function выбрать(н) {
    н = н || {};
    стоп();
    return new Promise(function (отдать) {
      var фон = э('div', 'песни-фон');
      var лист = э('div', 'песни-лист');
      фон.appendChild(лист);
      документ.body.appendChild(фон);

      var шапка = э('div', 'песни-шапка');
      шапка.appendChild(э('b', '', Т('Аудио')));
      var крест = э('button', 'песни-крест');
      крест.type = 'button';
      крест.innerHTML = CW.значок ? CW.значок('крест', 16) : '×';
      крест.title = Т('Закрыть');
      шапка.appendChild(крест);
      лист.appendChild(шапка);

      var поиск = э('input', 'песни-поиск');
      поиск.type = 'search';
      поиск.placeholder = Т('Поиск музыки');
      поиск.setAttribute('data-без-смайлов', '');
      поиск.autocomplete = 'off';
      лист.appendChild(поиск);

      var ряд = э('div', 'песни-ряд');
      лист.appendChild(ряд);
      var список = э('div', 'песни-список');
      лист.appendChild(список);
      var подвал = э('div', 'песни-подвал');
      лист.appendChild(подвал);

      var МОЁ = н.настроение || '';
      var выбрано = '';      /* настроение на чипе; '' — «для тебя» */
      var запрос = '';
      var стр = 1, ещё = false, едем = false, поколение = 0;
      var играет = null;

      НАСТРОЕНИЯ.forEach(function (н2) {
        var б = э('button', 'песни-чип' + (н2.имя === '' ? ' тут' : ''));
        б.type = 'button';
        /* v=1198 · Анна: «убери иконку смайлики в этом разделе» — только слово. */
        б.textContent = Т(н2.подпись);
        б.dataset.имя = н2.имя;
        б.onclick = function () {
          выбрано = н2.имя;
          [].forEach.call(ряд.children, function (к) { к.classList.toggle('тут', к === б); });
          поиск.value = ''; запрос = '';
          загрузить(true);
        };
        ряд.appendChild(б);
      });

      if (н.трек && н.трек.u) {
        var убрать = э('button', 'песни-без', Т('Без музыки'));
        убрать.type = 'button';
        убрать.onclick = function () { закрыть(null, true); };
        подвал.appendChild(убрать);
      }

      var ждать = null;
      поиск.addEventListener('input', function () {
        clearTimeout(ждать);
        ждать = setTimeout(function () { запрос = поиск.value.trim(); загрузить(true); }, 350);
      });
      поиск.addEventListener('keydown', function (е) { if (е.key === 'Enter') { запрос = поиск.value.trim(); загрузить(true); } });

      function закрыть(трек, убрали) {
        стоп();
        документ.removeEventListener('keydown', поКлавише, true);
        фон.remove();
        отдать(убрали ? { убрать: true } : (трек || null));
      }
      function поКлавише(е) { if (е.key === 'Escape') { е.stopPropagation(); закрыть(null); } }
      документ.addEventListener('keydown', поКлавише, true);
      крест.onclick = function () { закрыть(null); };
      фон.addEventListener('pointerdown', function (е) { if (е.target === фон) закрыть(null); });

      function загрузить(сначала) {
        if (сначала) { стр = 1; список.innerHTML = ''; поколение++; }
        if (едем && !сначала) return;
        едем = true;
        var моё = поколение;
        var настр = запрос ? '' : (выбрано || МОЁ || 'happy');
        var адрес = '/library/music?page=' + стр
          + (запрос ? '&q=' + encodeURIComponent(запрос) : '')
          + (настр ? '&mood=' + encodeURIComponent(настр) : '');
        if (стр === 1) список.appendChild(э('div', 'песни-тихо', Т('Ищу…')));
        CW.спросить(адрес, { тихо: true, сроком: 20000 }).then(function (о) {
          if (моё !== поколение) return;
          едем = false;
          if (стр === 1) список.innerHTML = '';
          var вещи = (о && о.items) || [];
          ещё = !!(о && о.ещё);
          if (!вещи.length && стр === 1) {
            список.appendChild(э('div', 'песни-тихо', Т('Ничего не нашлось')));
            return;
          }
          вещи.forEach(function (в) { список.appendChild(строка(в)); });
          стр++;
        }).catch(function (е) {
          if (моё !== поколение) return;
          едем = false;
          список.innerHTML = '';
          список.appendChild(э('div', 'песни-тихо',
            (е && е.message) || Т('Музыкальная библиотека не ответила')));
        });
      }
      список.addEventListener('scroll', function () {
        if (ещё && !едем && список.scrollTop + список.clientHeight > список.scrollHeight - 200) загрузить(false);
      });

      function строка(в) {
        var с = э('div', 'песни-строка');
        var обл = э('span', 'песни-обложка');
        if (в.обложка) {
          var к = э('img'); к.alt = ''; к.loading = 'lazy';
          к.src = в.обложка; к.onerror = function () { к.remove(); };
          обл.appendChild(к);
        } else обл.textContent = '♪';
        var про = э('span', 'песни-про');
        про.appendChild(э('b', '', в.имя || Т('Без названия')));
        про.appendChild(э('span', '', [в.автор, в.сек ? мин(в.сек) : ''].filter(Boolean).join(' · ')));
        var слушать = э('button', 'песни-слушать');
        слушать.type = 'button';
        слушать.innerHTML = '▶';
        слушать.title = Т('Слушать');
        слушать.onclick = function (е) {
          е.stopPropagation();
          if (играет === с) { стоп(); слушать.innerHTML = '▶'; играет = null; return; }
          [].forEach.call(список.querySelectorAll('.песни-слушать'), function (кн) { кн.innerHTML = '▶'; });
          играет = с; слушать.innerHTML = '…';
          var з = взятьЗвук();
          var ок = function () { if (играет === с) слушать.innerHTML = '❚❚'; убрать(); };
          var плохо = function () {
            if (играет !== с) return;
            слушать.innerHTML = '▶'; играет = null; убрать();
            CW.сказать(Т('Этот трек не играет, выбери другой'));
          };
          var убрать = function () { з.removeEventListener('playing', ок); з.removeEventListener('error', плохо); };
          з.addEventListener('playing', ок);
          з.addEventListener('error', плохо);
          играть(вТрек(в, начальная(в.сек), 30)).then(function (пошло) { if (!пошло) плохо(); });
        };
        с.appendChild(обл); с.appendChild(про); с.appendChild(слушать);
        с.onclick = function () { отрезок(в); };
        return с;
      }

      /* Припев обычно не в начале: как и в Инсте, начинаем с трети. */
      function начальная(сек) { return сек > 40 ? Math.round(сек * 0.3) : 0; }

      function вТрек(в, с, д) {
        return { id: в.id || '', t: в.имя || '', a: в.автор || '', u: в.адрес,
                 s: с || 0, d: д || 15, l: в.ссылка || '', c: в.обложка || '',
                 lic: в.лицензия || '', src: в.источник || '' };
      }

      /* Второй шаг: какой кусок песни взять. */
      function отрезок(в) {
        стоп(); играет = null;
        var всего = Number(в.сек) || 0;
        var длина = Math.min(н.длина || 15, всего || 15);
        var с = Math.min(начальная(всего), Math.max(0, всего - длина));
        var шаг = э('div', 'песни-отрезок');
        шаг.appendChild(э('b', 'песни-имя', в.имя || ''));
        шаг.appendChild(э('span', 'песни-автор', в.автор || ''));
        var дорожка = э('div', 'песни-дорожка');
        for (var i = 0; i < 64; i++) {
          var пал = э('i');
          пал.style.height = (25 + Math.abs(Math.sin(i * 1.7 + всего) * 60) + (i % 3) * 5) + '%';
          дорожка.appendChild(пал);
        }
        var окошко = э('div', 'песни-окошко');
        дорожка.appendChild(окошко);
        шаг.appendChild(дорожка);
        var время = э('div', 'песни-время');
        шаг.appendChild(время);

        var длины = э('div', 'песни-ряд песни-длины');
        [5, 10, 15, 30].forEach(function (д) {
          if (всего && д > всего) return;
          var б = э('button', 'песни-чип' + (д === длина ? ' тут' : ''), д + ' ' + Т('с'));
          б.type = 'button';
          б.onclick = function () {
            длина = д;
            [].forEach.call(длины.children, function (к) { к.classList.toggle('тут', к === б); });
            с = Math.min(с, Math.max(0, всего - длина));
            нарисовать(); послушать();
          };
          длины.appendChild(б);
        });
        if (!н.безДлины) шаг.appendChild(длины);

        var свой = null;
        if (н.ролик) {
          свой = э('label', 'песни-свой');
          свой.innerHTML = '<input type="checkbox"> <span></span>';
          свой.querySelector('span').textContent = Т('Оставить звук ролика');
          шаг.appendChild(свой);
        }

        var кнопки = э('div', 'песни-кнопки');
        var назад = э('button', 'кнопка', Т('Назад'));
        назад.type = 'button';
        назад.onclick = function () { стоп(); шаг.remove(); лист.classList.remove('на-отрезке'); };
        var готово = э('button', 'кнопка главная', Т('Готово'));
        готово.type = 'button';
        готово.onclick = function () {
          var т = вТрек(в, с, длина);
          if (свой && свой.querySelector('input').checked) т.o = 1;
          закрыть(т);
        };
        кнопки.appendChild(назад); кнопки.appendChild(готово);
        шаг.appendChild(кнопки);
        лист.appendChild(шаг);
        лист.classList.add('на-отрезке');

        function нарисовать() {
          if (!всего) { окошко.style.left = '0'; окошко.style.width = '100%'; время.textContent = '0:00'; return; }
          окошко.style.left = (с / всего * 100) + '%';
          окошко.style.width = (длина / всего * 100) + '%';
          время.textContent = мин(с) + ' – ' + мин(с + длина) + '  /  ' + мин(всего);
        }
        function послушать() { играть(вТрек(в, с, длина)); }

        /* Тянем окошко пальцем или мышью вдоль дорожки. */
        var тянем = false, откуда = 0, былоС = 0;
        дорожка.addEventListener('pointerdown', function (е) {
          if (!всего) return;
          тянем = true; откуда = е.clientX; былоС = с;
          try { дорожка.setPointerCapture(е.pointerId); } catch (ж) {}
          var р = дорожка.getBoundingClientRect();
          if (е.target !== окошко) {
            с = Math.max(0, Math.min(всего - длина, (е.clientX - р.left) / р.width * всего - длина / 2));
            былоС = с; нарисовать();
          }
        });
        дорожка.addEventListener('pointermove', function (е) {
          if (!тянем) return;
          var р = дорожка.getBoundingClientRect();
          с = Math.max(0, Math.min(всего - длина, былоС + (е.clientX - откуда) / р.width * всего));
          нарисовать();
        });
        function отпустили() { if (!тянем) return; тянем = false; с = Math.round(с * 10) / 10; послушать(); }
        дорожка.addEventListener('pointerup', отпустили);
        дорожка.addEventListener('pointercancel', отпустили);

        нарисовать(); послушать();
      }

      /* Своё настроение по картинке — если его не дали готовым. */
      if (!МОЁ && н.картинка) {
        настроение(н.картинка).then(function (м) { МОЁ = м; загрузить(true); });
      } else загрузить(true);
      setTimeout(function () { try { поиск.focus({ preventScroll: true }); } catch (е) {} }, 50);
    });
  }

  /* ── САМА ПОДСТАВИЛАСЬ ──
     v=1290 · Анна: «музыка сама подбирается и весёлая, а не то что щас
     сразу включается та, что я создавал». Когда библиотека не отвечала,
     сервер отдавал одни треки наших авторов, и сам собой ставился её
     собственный. Теперь сама ставится только музыка из библиотеки, а молчит
     она — весёлая из списка ниже. Свой трек человек выбирает сам, в окне. */
  function изБиблиотеки(о) {
    return ((о && о.items) || []).filter(function (в) {
      return в && в.адрес && в.источник !== 'cubeworld';
    });
  }

  function случайный(вещи, длина) {
    if (!вещи.length) return null;
    var в = вещи[Math.floor(Math.random() * вещи.length)];
    var всего = Number(в.сек) || 0;
    var д = Math.min(длина || 15, всего || 15);
    var с = всего > 40 ? Math.min(Math.round(всего * 0.3), всего - д) : 0;
    return { id: в.id || '', t: в.имя || '', a: в.автор || '', u: в.адрес, s: с, d: д,
             l: в.ссылка || '', c: в.обложка || '', lic: в.лицензия || '',
             src: в.источник || '' };
  }

  /* Истории: трек под цвета картинки, без окна. Не всегда один и тот
     же: из первых пяти — случайный. */
  function подобрать(картинка, длина) {
    return настроение(картинка).then(function (м) {
      return CW.спросить('/library/music?mood=' + encodeURIComponent(м || 'happy'), { тихо: true, сроком: 15000 })
        .then(function (о) { return случайный(изБиблиотеки(о).slice(0, 5), длина) || весёлая(длина); });
    }).catch(function () { return весёлая(длина); });
  }

  /* ── ВЕСЁЛЫЕ ТРЕКИ ДЛЯ ПОСТОВ И ШОРТОВ ──
     Свой список, а не поиск: поиск библиотеки (Openverse) без ключа
     отвечает считаные разы в день, и музыка то была бы, то нет. Все
     треки помечены в библиотеке как весёлые и без слов, с лицензией
     CC BY 3.0: можно ставить под чужое видео, нужно подписать автора
     (лента пишет имя и ведёт на страницу трека). Лицензии BY-SA и
     BY-ND сюда не брать: они запрещают или связывают такое видео.
     [номер на Jamendo, имя, автор, секунд] */
  var ВЕСЁЛЫЕ = [
    [628963, "Mona Lisa", "Josh Woodward", 241],
    [625679, "Saturday", "Josh Woodward", 267],
    [1210830, "Trip Around The World", "ANtarcticbreeze", 162],
    [1163228, "Super Power Pop Rock", "Kara Square", 188],
    [1540859, "Lucky Acoustic", "Jesse Keller", 202],
    [1670563, "Upbeat Lounge Background", "Soundrider/Dope", 244],
    [1670591, "Inspiring Progress", "Soundrider/Dope", 78],
    [1641945, "Colorfull", "OldSkool Generation", 195],
    [1763109, "Late Nights", "Lyvo", 197],
    [1594050, "Rock Street", "Felipe Ruiz", 163],
    [1561064, "Vox Vs. Uke", "ccMixter", 126],
    [1297671, "Ride", "David Amber", 190],
    [1419917, "Summer", "Christian Zell", 274],
    [1331974, "Unforgettable", "Neon NiteClub", 258],
    [1331968, "Freedom", "Neon NiteClub", 182],
    [1277168, "Sweet Friday", "howserg", 138],
    [1497577, "D-Funk Express", "Doctor Frost", 124],
    [1274442, "Nothing Better To Do", "Smiling Cynic", 188],
    [1242288, "Comecocosboy", "DANYRITHMMAN", 154],
    [1215453, "Le Surfuku", "Léo Lago", 185],
    [1425590, "Zinoeki in tha House", "Zinoeki", 378],
    [1237333, "Red Moonlight", "Pokki DJ", 176],
    [1565797, "Waiting for you", "Groove Epidemic", 296]
  ];
  var прошлая = -1;
  function весёлая(длина) {
    var н;
    do { н = Math.floor(Math.random() * ВЕСЁЛЫЕ.length); } while (н === прошлая);
    прошлая = н;
    var в = ВЕСЁЛЫЕ[н];
    return случайный([{
      id: 'jm-' + в[0], имя: в[1], автор: в[2], сек: в[3],
      адрес: 'https://prod-1.storage.jamendo.com/?trackid=' + в[0] + '&format=mp32',
      ссылка: 'https://www.jamendo.com/track/' + в[0],
      лицензия: 'CC BY 3.0', источник: 'jamendo'
    }], длина);
  }

  CW.песни = {
    настроение: настроение, выбрать: выбрать, подобрать: подобрать,
    весёлая: весёлая, громкость: громкость,
    играть: играть, стоп: стоп, пауза: пауза, тихо: тихо,
    идёт: function () { return !!(звук && !звук.paused && нынешний); },
    что: function () { return { адрес: нынешний, время: звук ? звук.currentTime : 0, тихо: звук ? звук.muted : false }; },
    плашка: плашка, разобрать: разобрать, НАСТРОЕНИЯ: НАСТРОЕНИЯ
  };

  /* ── ВИД ──────────────────────────────────────────────────────────── */
  var стиль = документ.createElement('style');
  стиль.textContent = [
    '.песни-фон{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}',
    '.песни-лист{position:relative;width:min(520px,100%);height:min(78vh,640px);background:#12141c;color:#e9edf6;border-radius:18px 18px 0 0;display:flex;flex-direction:column;padding:12px 14px calc(12px + env(safe-area-inset-bottom));box-sizing:border-box;box-shadow:0 -8px 30px rgba(0,0,0,.5)}',
    '.песни-шапка{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;font-size:16px}',
    '.песни-крест{background:none;border:0;color:inherit;cursor:pointer;padding:6px;display:flex}',
    '.песни-поиск{width:100%;box-sizing:border-box;background:#1d2130;border:1px solid #2a3042;border-radius:10px;color:inherit;padding:7px 12px;font-size:15px;line-height:20px;outline:none}',
    '.песни-ряд{display:flex;gap:6px;overflow-x:auto;overscroll-behavior-x:none;padding:10px 0;scrollbar-width:none;flex:0 0 auto}',
    '.песни-ряд::-webkit-scrollbar{display:none}',
    '.песни-чип{flex:0 0 auto;background:#1d2130;border:1px solid #2a3042;color:inherit;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;white-space:nowrap}',
    '.песни-чип.тут{background:#e9edf6;color:#12141c;border-color:#e9edf6}',
    '.песни-список{flex:1;overflow-y:auto;margin:0 -4px}',
    '.песни-строка{display:flex;align-items:center;gap:10px;padding:8px 4px;border-radius:10px;cursor:pointer}',
    '.песни-строка:hover{background:#1a1e2b}',
    '.песни-обложка{flex:0 0 44px;width:44px;height:44px;border-radius:8px;background:linear-gradient(135deg,#7c3aed,#ec4899);display:flex;align-items:center;justify-content:center;font-size:20px;overflow:hidden}',
    '.песни-обложка img{width:100%;height:100%;object-fit:cover}',
    '.песни-про{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}',
    '.песни-про b,.песни-про span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.песни-про b{font-size:14px;font-weight:600}',
    '.песни-про span{font-size:12px;color:#8b93a7}',
    '.песни-слушать{flex:0 0 36px;height:36px;border-radius:50%;border:0;background:#1d2130;color:inherit;cursor:pointer;font-size:12px}',
    '.песни-тихо{color:#8b93a7;text-align:center;padding:30px 10px;font-size:14px}',
    '.песни-подвал:empty{display:none}',
    '.песни-без{width:100%;margin-top:8px;background:none;border:1px solid #3a4157;color:#f87171;border-radius:12px;padding:10px;cursor:pointer}',
    '.песни-лист.на-отрезке>*:not(.песни-отрезок){display:none}',
    '.песни-отрезок{display:flex;flex-direction:column;gap:10px;flex:1}',
    '.песни-имя{font-size:18px;margin-top:6px}',
    '.песни-автор{color:#8b93a7;font-size:13px;margin-top:-6px}',
    '.песни-дорожка{position:relative;height:84px;display:flex;align-items:center;gap:2px;margin-top:14px;touch-action:none;cursor:grab;user-select:none}',
    '.песни-дорожка i{flex:1;background:#3a4157;border-radius:2px;pointer-events:none}',
    '.песни-окошко{position:absolute;top:0;bottom:0;border:3px solid #fff;border-radius:10px;background:rgba(255,255,255,.12);box-sizing:border-box;min-width:14px}',
    '.песни-время{text-align:center;color:#8b93a7;font-size:13px;font-variant-numeric:tabular-nums}',
    '.песни-длины{justify-content:center}',
    '.песни-свой{display:flex;align-items:center;gap:8px;font-size:14px;color:#c8cede}',
    '.песни-кнопки{display:flex;gap:8px;margin-top:auto}',
    '.песни-кнопки .кнопка{flex:1;padding:12px;border-radius:12px;border:0;cursor:pointer;background:#1d2130;color:#e9edf6;font-size:15px}',
    '.песни-кнопки .кнопка.главная{background:#4a6cf7;color:#fff}',
    '.песня-плашка{display:inline-flex;align-items:center;gap:6px;max-width:220px;background:rgba(0,0,0,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;border-radius:999px;padding:5px 12px 5px 9px;font-size:13px;line-height:1.2;overflow:hidden}',
    '.песня-нота{flex:0 0 auto;animation:песня-качнуть 1.4s ease-in-out infinite}',
    '.песня-бег{overflow:hidden;white-space:nowrap;flex:1;min-width:0;-webkit-mask-image:linear-gradient(90deg,#000 85%,transparent);mask-image:linear-gradient(90deg,#000 85%,transparent)}',
    '.песня-бег span{display:inline-block;padding-right:28px;animation:песня-бег 9s linear infinite}',
    '@keyframes песня-бег{from{transform:translateX(0)}to{transform:translateX(-50%)}}',
    '@keyframes песня-качнуть{0%,100%{transform:rotate(-10deg)}50%{transform:rotate(10deg)}}'
  ].join('\n');
  документ.head.appendChild(стиль);

})(window);
