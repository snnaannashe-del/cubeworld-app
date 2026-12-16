/* ═══════════════════════════════════════════════════════════════════════
   СОЗДАТЬ ИГРУ: проект с файлами прямо в кубе.

       CW.открыть('ugame-editor');            новый проект
       CW.открыть('ugame-editor', {ид: 12});  поправить свою игру

   Анна: «если я создаю проект или приложение, я делаю папку, называю её
   и там создаю или добавляю файлы». Так и устроено (v=1154):

     слева — проект: название, описание, значок и СПИСОК ФАЙЛОВ.
             «+ Файл» создаёт пустой, «Загрузить» добавляет готовые
             (код, картинки, звук). Звёздочка — главный файл, с него
             игра начинается: index.html, main.py или main.js;
     справа — открытый файл и кнопки «Запустить» и «Проверить».
             Игра идёт тут же, под кодом, в той же песочнице, что и у
             игроков.

   Галка в шапке — опубликовать: проверка идёт ещё раз на сервере (её из
   браузера не обойти), и игра встаёт в «Новые».

   Окно широкое, как у документов: редактору кода в 8,5 см тесно —
   Анна прислала снимок, где «Запустить» и «Проверить» уехали за край.
   Анна: «на компе можно шире, а моб версия такая как есть» — на
   телефоне два столбца встают друг под друга.

   Публикаций в сутки: бесплатный 1, Сильвер 2, Голд 3 — считает сервер.
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('ugame-editor', function (данные) {
  'use strict';
  данные = данные || {};
  var ид = данные.ид || null;
  var П = null;

  var ЗНАКИ = ['джойстик', 'ракета', 'мяч', 'призрак', 'звезда', 'кубок', 'меч', 'кости'];
  var ЦВЕТА = ['#a78bfa', '#4a9eff', '#34d399', '#fbbf24', '#fb923c', '#f472b6', '#22d3ee', '#f87171'];
  var выбранЗнак = ЗНАКИ[0], выбранЦвет = ЦВЕТА[0];

  var ТЕКСТ = /\.(js|mjs|py|html?|svg|css|json|txt|md|csv)$/i;
  var ДАННЫЕ = /\.(png|jpe?g|gif|webp|mp3|wav|ogg)$/i;
  var ГЛАВНЫЙ = /\.(m?js|py|html?)$/i;
  var ИМЯ = /^[A-Za-z0-9А-Яа-яЁё_][A-Za-z0-9А-Яа-яЁё_.\- ]{0,59}$/;

  /* Проект: файлы {name, text} или {name, b64}, открытый и главный. */
  var файлы = [], открыт = '', главный = '';

  var М = CW.модалка({
    имя: 'игра-редактор',
    знак: 'код',
    знакЦвет: '#a78bfa',
    заголовок: ид ? Т('Править проект') : Т('Создать проект'),
    широкое: true,
    мимо: false,                     /* код жалко потерять случайным касанием */
    главная: { зн: 'галка', подсказка: ид ? Т('Сохранить') : Т('Опубликовать'), делать: опубликовать },
    при_закрытии: function () {
      черновик(true);
      if (сцена.__cwВыйти) try { сцена.__cwВыйти(); } catch (е) {}
      if (П) П.стоп(); П = null;
    }
  });

  var стол = CW.эл('div', 'уи-стол');
  var лево = CW.эл('div', 'уи-лево');
  var право = CW.эл('div', 'уи-право');
  стол.appendChild(лево); стол.appendChild(право);
  М.тело.appendChild(стол);

  /* ── ЛЕВО: ПРОЕКТ ─────────────────────────────────────────────── */
  var предел = CW.эл('div', 'уи-предел');
  лево.appendChild(предел);

  var Ф = CW.поля(лево, [
    { имя: 'kind', подпись: 'Что это', вид: 'фишки', значение: 'game',
      пункты: [{ знач: 'game', подпись: 'Игра' }, { знач: 'app', подпись: 'Приложение' }] },
    { имя: 'title', подпись: 'Название проекта', обяз: true, предел: 60 },
    { имя: 'descr', подпись: 'Описание', вид: 'много', строк: 2, предел: 500,
      намёк: 'Во что играть и как' }
  ]);

  /* Значок и цвет — это вид карточки проекта в магазине: какой
     картинкой и каким цветом она стоит среди других. Два ряда, каждый
     в одну линию (Анна: «поставь цвета в одну линию»). В конце ряда
     значков — своя картинка, в конце ряда цветов — радужный кружок с
     полной палитрой (Анна: «где большой выбор»). */
  var подписьЗнаков = CW.эл('div', 'уи-подпись');
  подписьЗнаков.textContent = Т('Значок и цвет карточки в магазине');
  лево.appendChild(подписьЗнаков);
  var знаки = CW.эл('div', 'уи-знаки');
  лево.appendChild(знаки);
  var цвета = CW.эл('div', 'уи-знаки уи-цвета');
  лево.appendChild(цвета);

  var шапкаФайлов = CW.эл('div', 'уи-файлы-шапка');
  шапкаФайлов.innerHTML = '<b>' + CW.безопасно(Т('Файлы')) + '</b>';
  шапкаФайлов.appendChild(мал('плюс', Т('Файл'), показатьНовый));
  шапкаФайлов.appendChild(мал('папка', Т('Загрузить'), function () { выбор.value = ''; выбор.click(); }));
  лево.appendChild(шапкаФайлов);

  var новый = CW.эл('div', 'уи-новый');
  новый.style.display = 'none';
  var новоеИмя = document.createElement('input');
  новоеИмя.placeholder = 'level.js, style.css, helpers.py';
  новоеИмя.maxLength = 60;
  новоеИмя.onkeydown = function (е) {
    if (е.key === 'Enter') создатьФайл();
    if (е.key === 'Escape') { е.stopPropagation(); новый.style.display = 'none'; }
  };
  новый.appendChild(новоеИмя);
  новый.appendChild(мал('галка', '', создатьФайл));
  лево.appendChild(новый);

  var список = CW.эл('div', 'уи-список');
  лево.appendChild(список);

  /* Нетронутая заготовка: с чего начать. */
  var начало = CW.эл('div', 'уи-начало');
  лево.appendChild(начало);

  /* v=1157 · БИБЛИОТЕКИ PYTHON. Готовые пакеты Pyodide (numpy, pandas,
     matplotlib, pygame-ce…) подключаются сами по import. Остальные чистые
     пакеты с PyPI пишутся сюда — это просто файл requirements.txt проекта,
     его же можно править руками. Ставит их песочница через наш сервер. */
  var пип = CW.эл('div', 'уи-пип');
  пип.innerHTML = '<div class="уи-начало-подпись">pip</div>';
  var пипПоле = document.createElement('input');
  пипПоле.placeholder = 'rich, python-dateutil';
  пипПоле.maxLength = 300;
  пипПоле.spellcheck = false;
  пипПоле.onchange = пипЗаписать;
  пипПоле.onkeydown = function (е) { if (е.key === 'Enter') { е.preventDefault(); пипЗаписать(); } };
  пип.appendChild(пипПоле);
  var пипНамёк = CW.эл('div', 'уи-пип-намёк');
  пипНамёк.textContent = Т('numpy, pandas, matplotlib, pygame-ce подключаются сами по import. Сюда — другие пакеты PyPI через запятую.');
  пип.appendChild(пипНамёк);
  лево.appendChild(пип);

  var ПАКЕТ = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}((==|>=|<=|~=|>|<)[A-Za-z0-9.*+!-]{1,30})?$/;
  function пипЗаписать() {
    var список = пипПоле.value.replace(/\s*(==|>=|<=|~=|>|<)\s*/g, '$1').split(/[,\s]+/)
      .map(function (х) { return х.trim(); }).filter(Boolean);
    var плохие = список.filter(function (х) { return !ПАКЕТ.test(х); });
    if (плохие.length) { CW.сказать(Т.с('Не похоже на пакет: {имя}', { имя: плохие.join(', ') })); return; }
    var ф = найти('requirements.txt');
    if (!список.length) {
      if (ф) { файлы = файлы.filter(function (х) { return х !== ф; }); if (открыт === 'requirements.txt') открыть(главный); }
    } else if (ф) ф.text = список.join('\n') + '\n';
    else файлы.push({ name: 'requirements.txt', text: список.join('\n') + '\n' });
    рисоватьСписок();
  }

  var выбор = document.createElement('input');
  выбор.type = 'file';
  выбор.multiple = true;
  выбор.accept = '.js,.mjs,.py,.html,.htm,.css,.json,.txt,.md,.csv,.svg,.png,.jpg,.jpeg,.gif,.webp,.mp3,.wav,.ogg';
  выбор.style.display = 'none';
  выбор.onchange = загрузить;
  лево.appendChild(выбор);

  /* ── ПРАВО: ОТКРЫТЫЙ ФАЙЛ И ЗАПУСК ───────────────────────────── */
  var полоса = CW.эл('div', 'уи-полоса');
  var имяФайла = CW.эл('div', 'уи-имя-файла');
  полоса.appendChild(имяФайла);
  var кнГлавный = мал('звезда', Т('Сделать главным'), function () { главный = открыт; рисоватьСписок(); рисоватьПолосу(); });
  var кнУбрать = мал('урна', Т('Удалить файл'), убратьФайл);
  полоса.appendChild(кнГлавный);
  полоса.appendChild(кнУбрать);
  право.appendChild(полоса);

  /* v=1164 · Анна: «нигде не вижу номера строки». Редактор — три слоя:
     слева столбик номеров, под текстом — раскрашенная копия кода, сверху
     — само поле ввода с прозрачными буквами (курсор и выделение свои).
     Все три листаются вместе. */
  var редактор = CW.эл('div', 'уи-редактор');
  var номера = CW.эл('pre', 'уи-номера');
  var подсветка = CW.эл('pre', 'уи-подсветка');
  var код = CW.эл('textarea', 'уи-код');
  редактор.appendChild(номера);
  редактор.appendChild(подсветка);
  редактор.appendChild(код);
  код.setAttribute('wrap', 'off');
  код.addEventListener('scroll', листать, { passive: true });
  function листать() {
    подсветка.scrollTop = код.scrollTop; подсветка.scrollLeft = код.scrollLeft;
    номера.scrollTop = код.scrollTop;
  }
  var строкБыло = 0;
  function перерисоватьКод() {
    var т = код.value;
    var н = т.split('\n').length;
    if (н !== строкБыло) {
      var а = [];
      for (var и = 1; и <= н; и++) а.push(и);
      номера.textContent = а.join('\n') + '\n ';
      строкБыло = н;
    }
    подсветка.innerHTML = CW.раскраситьКод ? CW.раскраситьКод(т, открыт) + '\n ' : CW.безопасно(т) + '\n ';
    листать();
  }
  код.spellcheck = false;
  код.setAttribute('autocapitalize', 'off');
  код.setAttribute('autocomplete', 'off');
  код.onkeydown = function (е) {
    if (е.key !== 'Tab' || е.shiftKey) return;
    е.preventDefault();
    var н = код.selectionStart, к = код.selectionEnd;
    код.value = код.value.slice(0, н) + '  ' + код.value.slice(к);
    код.selectionStart = код.selectionEnd = н + 2;
    записать();
    перерисоватьКод();
  };
  код.oninput = function () { записать(); перерисоватьКод(); черновикПотом(); };
  право.appendChild(редактор);

  var картинка = CW.эл('div', 'уи-картинка');
  картинка.style.display = 'none';
  право.appendChild(картинка);

  /* v=1162 · ОДИН ПУЛЬТ (Анна: «сделай один блок для всех кнопок» и
     «где кнопка, чтобы игра остановилась и не показывалась»). Все кнопки
     в одной плашке: значок и короткая подпись под ним. Первая —
     «Запустить»; пока игра идёт, она становится «Стоп»: игра
     останавливается и прячется. Пауза, Сброс и Весь экран без игры
     тусклые, но стоят на месте: пульт не прыгает. */
  var ряд = CW.эл('div', 'уи-пульт');
  var кнПуск = клетка('пуск', Т('Запустить'), function () { if (П) остановить(); else запустить(); }, 'главная');
  var кнПауза = клетка('пауза', Т('Пауза'), пауза);
  var кнСброс = клетка('повтор', Т('Сброс'), запустить);
  var кнЭкран = клетка('развернуть', Т('Весь экран'), function () {
    if (!П) запустить();
    if (П) CW.весьЭкранИгры(сцена);
  });
  var кнКонсоль = клетка('код', Т('Консоль'), function () { показатьКонсоль(консоль.style.display === 'none'); });
  ряд.appendChild(кнПуск);
  ряд.appendChild(кнПауза);
  ряд.appendChild(кнСброс);
  ряд.appendChild(кнЭкран);
  ряд.appendChild(кнКонсоль);
  /* Анна: «а где пип забивать?» — кнопка в пульте ведёт к полю. */
  ряд.appendChild(клетка('ящик', 'pip', function () {
    if (!/\.py$/i.test(главный || '')) {
      CW.сказать(Т('pip — для проектов на Python: слева в «Начать с:» выбери Python'), 5000);
      return;
    }
    try { пип.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (е) {}
    setTimeout(function () { try { пипПоле.focus(); } catch (е) {} }, 250);
  }));
  ряд.appendChild(клетка('щит', Т('Проверить'), проверить));
  ряд.appendChild(клетка('дискета', Т('Черновик'), function () {
    if (черновик()) CW.сказать(Т('Черновик сохранён на этом устройстве'), 2500);
  }));
  if (ид) ряд.appendChild(клетка('урна', Т('Удалить'), удалить, 'опасно'));
  право.appendChild(ряд);
  /* v=1163 · слайдер: пока справа есть спрятанные кнопки, край тает. */
  function крайПульта() {
    ряд.classList.toggle('дальше', ряд.scrollLeft + ряд.clientWidth < ряд.scrollWidth - 4);
  }
  ряд.addEventListener('scroll', крайПульта, { passive: true });
  if (window.ResizeObserver) new ResizeObserver(крайПульта).observe(ряд);
  setTimeout(крайПульта, 50);
  var наПаузе = false;
  пультИгры();
  function клетка(зн, подпись, делать, вид) {
    var б = CW.эл('button', 'уи-клетка' + (вид ? ' ' + вид : ''));
    б.type = 'button';
    б.title = подпись;
    б.innerHTML = CW.значок(зн, 18) + '<span>' + CW.безопасно(подпись) + '</span>';
    б.onclick = делать;
    return б;
  }
  function поставить(б, зн, подпись) {
    б.title = подпись;
    б.innerHTML = CW.значок(зн, 18) + '<span>' + CW.безопасно(подпись) + '</span>';
  }
  function пультИгры() {
    var идёт = !!П;
    поставить(кнПуск, идёт ? 'стоп' : 'пуск', идёт ? Т('Стоп') : Т('Запустить'));
    кнПуск.classList.toggle('стоп', идёт);
    поставить(кнПауза, наПаузе ? 'пуск' : 'пауза', наПаузе ? Т('Дальше') : Т('Пауза'));
    кнПауза.classList.toggle('горит', наПаузе);
    [кнПауза, кнСброс, кнЭкран].forEach(function (б) { б.disabled = !идёт; });
  }
  function пауза() {
    if (!П || !П.пауза) return;
    наПаузе = !наПаузе;
    П.пауза(наПаузе);
    пультИгры();
  }
  function остановить() {
    if (сцена.__cwВыйти) try { сцена.__cwВыйти(); } catch (е) {}
    if (П) П.стоп();
    П = null;
    наПаузе = false;
    сцена.style.display = 'none';
    сказатьИтог('', '');
    пультИгры();
  }

  var итог = CW.эл('div', 'уи-итог');
  право.appendChild(итог);
  var сцена = CW.эл('div', 'уи-поле уи-сцена');
  сцена.style.display = 'none';
  право.appendChild(сцена);
  /* Консоль: всё, что игра пишет — console.log, print() в Python,
     ошибки (красным, со строкой). Открывается сама при первой ошибке. */
  var консоль = CW.эл('div', 'уи-консоль');
  консоль.style.display = 'none';
  var шапкаКонсоли = CW.эл('div', 'уи-консоль-шапка');
  шапкаКонсоли.innerHTML = '<span>' + CW.безопасно(Т('Консоль')) + ' <b class="беды"></b></span>';
  шапкаКонсоли.appendChild(мал('урна', Т('Очистить'), function () { журнал.textContent = ''; бед = 0; счётБед(); }));
  шапкаКонсоли.appendChild(мал('крест', '', function () { показатьКонсоль(false); }));
  консоль.appendChild(шапкаКонсоли);
  var журнал = CW.эл('pre', 'уи-журнал');
  /* Пустая консоль объясняет сама себя (Анна: «не пойму, как пользоваться»). */
  журнал.setAttribute('data-пусто', Т('Здесь появится то, что пишет игра: console.log() в JS, print() в Python и ошибки красным. Нажми «Запустить».'));
  консоль.appendChild(журнал);
  право.insertBefore(консоль, сцена);   /* над игрой: ошибку видно сразу */
  var бед = 0;
  function счётБед() {
    шапкаКонсоли.querySelector('.беды').textContent = бед ? Т.с('ошибок: {н}', { н: бед }) : '';
  }
  function показатьКонсоль(да) {
    консоль.style.display = да ? '' : 'none';
    кнКонсоль.classList.toggle('горит', !!да);
  }
  /* Ошибка с местом — ссылка: нажал, и редактор открыл файл на этой
     строке. У Python место берём из трассировки: File "<exec>", line N. */
  function вКонсоль(т, беда, место) {
    var строка = document.createElement('div');
    if (беда) { строка.className = 'беда'; бед++; счётБед(); показатьКонсоль(true); }
    if (!место && беда) {
      var все = String(т).match(/File "<exec>", line (\d+)/g);
      if (все) место = { файл: главный, строка: Number(/(\d+)$/.exec(все[все.length - 1])[1]) };
    }
    строка.textContent = (беда ? '✖ ' : '') + т;
    if (место && место.строка) {
      var куда = document.createElement('a');
      куда.href = '#';
      куда.className = 'уи-где';
      куда.textContent = ' ' + Т.с('{файл}, строка {н}', { файл: место.файл || главный, н: место.строка });
      куда.onclick = function (е) { е.preventDefault(); кСтроке(место.файл || главный, место.строка); };
      строка.appendChild(куда);
    }
    журнал.appendChild(строка);
    while (журнал.childNodes.length > 500) журнал.removeChild(журнал.firstChild);
    журнал.scrollTop = журнал.scrollHeight;
  }

  /* Черновик живёт в этом браузере: localStorage, отдельно для нового
     проекта и для каждого своего. Пишется кнопкой, сам при закрытии окна
     и через пару секунд после правки. После публикации стирается. */
  var ЧЕРНОВИК = 'cw_уи_черновик_' + (ид || 'новый');
  var черновикТаймер = null;
  function черновик(тихо) {
    try {
      записать();
      if (тихо && нетронут() && !String(Ф.взять('title') || '').trim()) return false;
      localStorage.setItem(ЧЕРНОВИК, JSON.stringify({
        t: Date.now(), title: Ф.взять('title') || '', descr: Ф.взять('descr') || '',
        kind: Ф.взять('kind') || 'game', icon: выбранЗнак, color: выбранЦвет,
        files: файлы, main: главный
      }));
      return true;
    } catch (е) {
      if (!тихо) CW.сказать(Т('Черновик не поместился в память браузера: убери большие файлы'), 5000);
      return false;
    }
  }
  function черновикПотом() {
    clearTimeout(черновикТаймер);
    черновикТаймер = setTimeout(function () { черновик(true); }, 2500);
  }
  function черновикВзять() {
    try { return JSON.parse(localStorage.getItem(ЧЕРНОВИК) || 'null'); } catch (е) { return null; }
  }
  function черновикСтереть() { try { localStorage.removeItem(ЧЕРНОВИК); } catch (е) {} }
  function черновикПоставить(ч) {
    Ф.поставить({ title: ч.title || '', descr: ч.descr || '', kind: ч.kind || 'game' });
    var к = Ф.узлы.kind;
    if (к) [].slice.call(к.children).forEach(function (д, и) {
      д.classList.toggle('выбрана', ['game', 'app'][и] === (ч.kind || 'game'));
    });
    файлы = (ч.files || []).filter(function (ф) { return ф && ф.name; });
    главный = ч.main || (файлы[0] && файлы[0].name) || '';
    if (ч.icon) выбранЗнак = ч.icon;
    if (ч.color) выбранЦвет = ч.color;
    рисоватьЗнаки();
    открыть(главный);
    var строка = CW.эл('div', 'уи-черновик');
    var когда = new Date(ч.t || Date.now());
    строка.textContent = Т.с('Открыт черновик от {когда}', { когда: когда.toLocaleString() }) + ' · ';
    var отбросить = document.createElement('a');
    отбросить.href = '#';
    отбросить.textContent = Т('Отбросить');
    отбросить.onclick = function (е) {
      е.preventDefault();
      черновикСтереть();
      М.закрыть();
      CW.открыть('ugame-editor', ид ? { ид: ид } : {});
    };
    строка.appendChild(отбросить);
    лево.insertBefore(строка, лево.firstChild.nextSibling);
  }

  рисоватьЗнаки();
  М.открыть();

  CW.нужен('shared/песочница-игр.js').then(function () {
    if (ид) {
      return CW.спросить('/ugames/' + ид).then(function (г) {
        Ф.поставить({ title: г.title || '', descr: г.descr || '', kind: г.kind || 'game' });
        var к = Ф.узлы.kind;
        if (к) [].slice.call(к.children).forEach(function (д, и) {
          д.classList.toggle('выбрана', ['game', 'app'][и] === (г.kind || 'game'));
        });
        файлы = (г.files || []).map(function (ф) {
          return ф.b64 != null ? { name: ф.name, b64: ф.b64 } : { name: ф.name, text: ф.text || '' };
        });
        главный = г.main || (файлы[0] && файлы[0].name) || '';
        выбранЗнак = г.icon || выбранЗнак; выбранЦвет = г.color || выбранЦвет;
        рисоватьЗнаки();
        открыть(главный);
        var ч = черновикВзять();
        if (ч && ч.files && ч.files.length) черновикПоставить(ч);
        if (г.status === 'скрыта') {
          сказатьИтог(Т('Игра скрыта по жалобам. Поправь и сохрани: она пройдёт проверку заново.'), 'плохо');
        }
      });
    }
    var ч = черновикВзять();
    if (ч && ч.files && ч.files.length) { черновикПоставить(ч); return; }
    начатьС('js');
  }).catch(function (е) { сказатьИтог((е && е.message) || Т('Не открылось'), 'плохо'); });

  CW.спросить('/ugames/limits', { тихо: true }).then(function (л) {
    if (!л) return;
    предел.textContent = Т.с('Публикаций сегодня: {было} из {всего}', { было: л.used, всего: л.limit })
      + (л.ai ? '' : ' · ' + Т('ИИ-проверка выключена, работают правила'));
  });

  /* ── ПРОЕКТ ───────────────────────────────────────────────────── */
  var ЗАГОТОВКА_ИМЯ = { js: 'main.js', python: 'main.py', html: 'index.html' };

  function начатьС(я) {
    var з = CW.заготовкаИгры || {};
    файлы = [{ name: ЗАГОТОВКА_ИМЯ[я], text: з[я] || '' }];
    главный = ЗАГОТОВКА_ИМЯ[я];
    открыть(главный);
  }

  /* Заготовку, которую не трогали, можно заменить другой одним нажатием. */
  function нетронут() {
    var з = CW.заготовкаИгры || {};
    return файлы.length === 1 && Object.keys(ЗАГОТОВКА_ИМЯ).some(function (я) {
      return файлы[0].name === ЗАГОТОВКА_ИМЯ[я] && (файлы[0].text || '').trim() === (з[я] || '').trim();
    });
  }

  function найти(имя) {
    for (var и = 0; и < файлы.length; и++) if (файлы[и].name === имя) return файлы[и];
    return null;
  }

  function открыть(имя) {
    открыт = имя;
    var ф = найти(имя);
    if (ф && ф.b64 != null) {
      редактор.style.display = 'none';
      картинка.style.display = '';
      var тип = CW.типФайлаИгры ? CW.типФайлаИгры(имя) : '';
      var адрес = 'data:' + тип + ';base64,' + ф.b64;
      картинка.innerHTML = /^audio\//.test(тип)
        ? '<audio controls src="' + адрес + '"></audio>'
        : '<img alt="" src="' + адрес + '">';
    } else {
      картинка.style.display = 'none';
      картинка.innerHTML = '';
      редактор.style.display = '';
      код.value = ф ? (ф.text || '') : '';
      код.scrollTop = 0; код.scrollLeft = 0;
      перерисоватьКод();
    }
    рисоватьСписок();
    рисоватьПолосу();
  }

  function кСтроке(имя, н) {
    if (найти(имя) && имя !== открыт) открыть(имя);
    var т = код.value, нач = 0;
    for (var и = 1; и < н; и++) { var п = т.indexOf('\n', нач); if (п < 0) break; нач = п + 1; }
    var кон = т.indexOf('\n', нач); if (кон < 0) кон = т.length;
    try { код.focus(); код.setSelectionRange(нач, кон); } catch (е) {}
    var высота = parseFloat(getComputedStyle(код).lineHeight) || 18;
    код.scrollTop = Math.max(0, (н - 3) * высота);
    листать();
    try { редактор.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (е) {}
  }

  function записать() {
    var ф = найти(открыт);
    if (ф && ф.b64 == null) ф.text = код.value;
  }

  function рисоватьСписок() {
    список.innerHTML = '';
    файлы.forEach(function (ф) {
      var с = CW.эл('button', 'уи-файл' + (ф.name === открыт ? ' открыт' : ''));
      с.type = 'button';
      с.innerHTML = CW.значок(ф.b64 != null ? 'картинка' : 'код', 14)
        + '<span>' + CW.безопасно(ф.name) + '</span>'
        + (ф.name === главный ? '<i title="' + CW.безопасно(Т('главный файл')) + '">' + CW.значок('звезда', 12) + '</i>' : '');
      с.onclick = function () { открыть(ф.name); };
      список.appendChild(с);
    });
    начало.innerHTML = '';
    if (нетронут()) {
      var п = CW.эл('div', 'уи-начало-подпись');
      п.textContent = Т('Начать с:');
      начало.appendChild(п);
      [['js', 'JavaScript'], ['python', 'Python ' + (CW.питонВерсия || '3.14')], ['html', 'HTML']].forEach(function (в) {
        var б = CW.эл('button', 'ок-фишка' + (файлы[0].name === ЗАГОТОВКА_ИМЯ[в[0]] ? ' выбрана' : ''));
        б.type = 'button';
        б.textContent = в[1];
        б.onclick = function () { начатьС(в[0]); };
        начало.appendChild(б);
      });
    }
    рисоватьПип();
  }

  function рисоватьПип() {
    var питон = /\.py$/i.test(главный || '');
    пип.style.display = питон ? '' : 'none';
    if (!питон || document.activeElement === пипПоле) return;
    var ф = найти('requirements.txt');
    пипПоле.value = ф ? String(ф.text || '').split(/\r?\n/).map(function (х) { return х.replace(/#.*$/, '').trim(); })
      .filter(Boolean).join(', ') : '';
  }

  function рисоватьПолосу() {
    имяФайла.textContent = открыт || '';
    кнГлавный.style.display = (открыт && ГЛАВНЫЙ.test(открыт) && открыт !== главный) ? '' : 'none';
    кнУбрать.style.display = (файлы.length > 1) ? '' : 'none';
  }

  function показатьНовый() {
    новый.style.display = '';
    новоеИмя.value = '';
    новоеИмя.focus();
  }

  function создатьФайл() {
    var имя = новоеИмя.value.trim();
    if (!ИМЯ.test(имя) || !ТЕКСТ.test(имя)) {
      CW.сказать(Т('Имя с расширением: .js, .py, .html, .css, .json, .txt'));
      return;
    }
    if (найти(имя)) { CW.сказать(Т('Такой файл уже есть')); return; }
    файлы.push({ name: имя, text: '' });
    новый.style.display = 'none';
    if (!главный && ГЛАВНЫЙ.test(имя)) главный = имя;
    открыть(имя);
  }

  function убратьФайл() {
    if (файлы.length < 2) return;
    файлы = файлы.filter(function (ф) { return ф.name !== открыт; });
    if (главный === открыт) главный = выбратьГлавный();
    открыть(главный || файлы[0].name);
  }

  function загрузить() {
    var взятые = [].slice.call(выбор.files || []);
    if (!взятые.length) return;
    var сменитьЗаготовку = нетронут();
    var ждём = взятые.length, первый = '';
    взятые.forEach(function (ф) {
      var имя = ф.name.replace(/[^A-Za-z0-9А-Яа-яЁё_.\- ]/g, '_').slice(0, 60);
      var текст = ТЕКСТ.test(имя), данные = ДАННЫЕ.test(имя);
      if (!текст && !данные) { CW.сказать(Т.с('Такие файлы в игре нельзя: {имя}', { имя: ф.name })); готово(); return; }
      if (ф.size > 1024 * 1024) { CW.сказать(Т.с('Файл больше 1 МБ: {имя}', { имя: ф.name })); готово(); return; }
      var ч = new FileReader();
      ч.onload = function () {
        if (сменитьЗаготовку) { файлы = []; главный = ''; сменитьЗаготовку = false; }
        var запись = текст ? { name: имя, text: String(ч.result || '') }
                           : { name: имя, b64: String(ч.result || '').split(',')[1] || '' };
        var было = найти(имя);
        if (было) { delete было.text; delete было.b64; for (var к in запись) было[к] = запись[к]; }
        else файлы.push(запись);
        if (!первый) первый = имя;
        готово();
      };
      ч.onerror = готово;
      if (текст) ч.readAsText(ф); else ч.readAsDataURL(ф);
    });
    function готово() {
      if (--ждём > 0) return;
      if (!файлы.length) { начатьС('js'); return; }
      if (!главный || !найти(главный)) главный = выбратьГлавный();
      if (!String(Ф.взять('title') || '').trim() && первый) {
        Ф.поставить({ title: первый.replace(/\.[^.]+$/, '').slice(0, 60) });
      }
      открыть(первый || главный || файлы[0].name);
      сказатьИтог(Т.с('Файлов в проекте: {н}', { н: файлы.length }), '');
    }
  }

  function выбратьГлавный() {
    var порядок = ['index.html', 'main.py', 'main.js', 'game.js', 'game.py'];
    for (var и = 0; и < порядок.length; и++) if (найти(порядок[и])) return порядок[и];
    var г = файлы.filter(function (ф) { return ГЛАВНЫЙ.test(ф.name); })[0];
    return г ? г.name : '';
  }

  function языкГлавного() {
    return /\.py$/i.test(главный) ? 'python' : (/\.html?$/i.test(главный) ? 'html' : 'js');
  }

  /* ── ЗНАЧОК И ЦВЕТ ─────────────────────────────────────────────── */
  /* Последний квадрат ряда значков — своя картинка. Её режем по
     центру в квадрат 256×256 и сохраняем JPEG (так она весит 15–40 КБ
     и одинаково выглядит в магазине на любом экране). Брать можно
     PNG, JPG, WebP, GIF; первый кадр GIF станет обложкой. */
  var выборФото = document.createElement('input');
  выборФото.type = 'file';
  выборФото.accept = 'image/png,image/jpeg,image/webp,image/gif';
  выборФото.style.display = 'none';
  лево.appendChild(выборФото);
  выборФото.onchange = function () {
    var ф = выборФото.files && выборФото.files[0];
    if (!ф) return;
    if (!/^image\/(png|jpeg|webp|gif)$/.test(ф.type)) { CW.сказать(Т('Нужна картинка PNG, JPG или WebP')); return; }
    квадрат(ф, 256).then(function (адрес) {
      выбранЗнак = адрес; рисоватьЗнаки();
    }, function () { CW.сказать(Т('Не удалось открыть картинку')); });
  };

  function квадрат(файл, бок) {
    return new Promise(function (готово, беда) {
      var ч = new FileReader();
      ч.onerror = беда;
      ч.onload = function () {
        var и = new Image();
        и.onerror = беда;
        и.onload = function () {
          var с = Math.min(и.width, и.height);
          var х = document.createElement('canvas');
          х.width = х.height = бок;
          var к = х.getContext('2d');
          к.fillStyle = '#fff'; к.fillRect(0, 0, бок, бок);
          к.drawImage(и, (и.width - с) / 2, (и.height - с) / 2, с, с, 0, 0, бок, бок);
          var к2 = 0.86, адрес = х.toDataURL('image/jpeg', к2);
          while (адрес.length > 100000 && к2 > 0.4) { к2 -= 0.12; адрес = х.toDataURL('image/jpeg', к2); }
          готово(адрес);
        };
        и.src = ч.result;
      };
      ч.readAsDataURL(файл);
    });
  }

  function фотоЛи(з) { return /^data:image\//.test(String(з || '')); }

  function рисоватьЗнаки() {
    знаки.innerHTML = '';
    ЗНАКИ.forEach(function (з) {
      var б = CW.эл('button', 'уи-знак' + (з === выбранЗнак ? ' выбран' : ''));
      б.type = 'button'; б.title = з;
      б.innerHTML = CW.значок(з, 16);
      б.style.color = выбранЦвет;
      б.onclick = function () { выбранЗнак = з; рисоватьЗнаки(); };
      знаки.appendChild(б);
    });
    var фото = CW.эл('button', 'уи-знак уи-фото-кн' + (фотоЛи(выбранЗнак) ? ' выбран' : ''));
    фото.type = 'button';
    фото.title = Т('Своя картинка');
    if (фотоЛи(выбранЗнак)) фото.innerHTML = '<img alt="" src="' + выбранЗнак + '">';
    else фото.innerHTML = CW.значок('картинка', 16);
    фото.onclick = function () { выборФото.value = ''; выборФото.click(); };
    знаки.appendChild(фото);

    /* Цвет красит значок карточки (у своей картинки цвета нет — она
       и так цветная). Восемь готовых и радужный: он открывает полную
       палитру, ту же, что у кубов и групп. */
    цвета.innerHTML = '';
    var свой = ЦВЕТА.indexOf(выбранЦвет) < 0;
    ЦВЕТА.forEach(function (ц) {
      var б = CW.эл('button', 'уи-цвет' + (ц === выбранЦвет ? ' выбран' : ''));
      б.type = 'button';
      б.style.background = ц;
      б.onclick = function () { выбранЦвет = ц; рисоватьЗнаки(); };
      цвета.appendChild(б);
    });
    var р = CW.эл('button', 'уи-цвет уи-радуга' + (свой ? ' выбран' : ''));
    р.type = 'button';
    р.title = Т('Свой цвет');
    if (свой) р.style.setProperty('--свой', выбранЦвет);
    р.onclick = function () {
      CW.нужен('shared/выбор-знака.js').then(function () {
        CW.цветОкном({
          цвет: выбранЦвет,
          меняется: function (ц) { выбранЦвет = String(ц).toLowerCase(); рисоватьЗнаки(); }
        });
      });
    };
    цвета.appendChild(р);
  }

  /* ── ЗАПУСК, ПРОВЕРКА, ПУБЛИКАЦИЯ ─────────────────────────────── */
  function запустить() {
    if (!CW.песочницаИгры) return;
    записать();
    if (!главный) { CW.сказать(Т('Отметь главный файл звёздочкой')); return; }
    if (П) П.стоп();
    журнал.textContent = '';
    бед = 0; счётБед();
    сцена.style.display = '';
    наПаузе = false;
    П = CW.песочницаИгры(сцена, (найти(главный) || {}).text || '', языкГлавного(), {
      файлы: файлы, главный: главный,
      журнал: вКонсоль,
      очки: function (n) { сказатьИтог(Т.с('Очки: {н}', { н: n }), ''); }
    });
    пультИгры();
    try { сцена.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (е) {}
  }

  function тело() {
    записать();
    return {
      title: String(Ф.взять('title') || '').trim(),
      descr: String(Ф.взять('descr') || '').trim(),
      lang: языкГлавного(),
      code: (найти(главный) || {}).text || '',
      icon: выбранЗнак,
      color: выбранЦвет,
      files: файлы,
      main: главный,
      kind: Ф.взять('kind') === 'app' ? 'app' : 'game'
    };
  }

  function годно() {
    if (!Ф.проверить()) return false;
    if (!главный) { CW.сказать(Т('Отметь главный файл звёздочкой')); return false; }
    if (!String((найти(главный) || {}).text || '').trim()) { CW.сказать(Т('Главный файл пустой')); return false; }
    return true;
  }

  function проверить() {
    if (!годно()) return;
    сказатьИтог(Т('Проверяю…'), '');
    М.занят(true);
    CW.спросить('/ugames/check', { способ: 'POST', тело: тело(), сроком: 60000 }).then(function (о) {
      М.занят(false);
      if (о && о.ok) {
        сказатьИтог(о.ai ? Т('Чисто: правила и ИИ ничего не нашли') : Т('Чисто: правила ничего не нашли'), 'хорошо');
      } else {
        сказатьИтог(Т('Не пройдёт: ') + причины(о && о.reasons), 'плохо');
      }
    }).catch(function (е) {
      М.занят(false);
      сказатьИтог((е && е.message) || Т('Проверка не ответила'), 'плохо');
    });
  }

  function опубликовать() {
    if (!годно()) return;
    сказатьИтог(Т('Проверяю и публикую…'), '');
    М.занят(true);
    CW.спросить(ид ? '/ugames/' + ид : '/ugames', {
      способ: ид ? 'PUT' : 'POST', тело: тело(), сроком: 90000
    }).then(function () {
      М.занят(false);
      CW.сказать(ид ? Т('Игра сохранена') : Т('Игра опубликована: она в «Новых»'));
      черновикСтереть();
      ЧЕРНОВИК = 'cw_уи_черновик_—';          /* закрытие окна не пишет заново */
      М.закрыть();
      CW.открыть('games', { вкладка: 'mine' });
    }).catch(function (е) {
      М.занят(false);
      var д = е && е.тело && е.тело.detail;
      if (д && д.reasons) { сказатьИтог(Т('Не пройдёт: ') + причины(д.reasons), 'плохо'); return; }
      сказатьИтог((е && е.message) || Т('Не опубликовалось'), 'плохо');
    });
  }

  function удалить() {
    if (!ид) return;
    CW.открыть('delete', {
      что: String(Ф.взять('title') || ''),
      чего: 'игру',
      ещё: Т('Оценки и запуски исчезнут вместе с ней'),
      навсегда: true,
      делать: function () {
        return CW.спросить('/ugames/' + ид, { способ: 'DELETE' }).then(function () {
          CW.сказать(Т('Игра удалена'));
          М.закрыть();
          CW.открыть('games', { вкладка: 'mine' });
        });
      }
    });
  }

  /* ── мелочи ─────────────────────────────────────────────────────── */
  function кнопка(зн, подпись, делать, главная) {
    var б = CW.эл('button', 'кнопка уи-кн' + (главная ? ' главная' : ''));
    б.type = 'button';
    б.innerHTML = CW.значок(зн, 15) + '<span>' + CW.безопасно(подпись) + '</span>';
    б.onclick = делать;
    return б;
  }
  function мал(зн, подпись, делать) {
    var б = CW.эл('button', 'уи-мал');
    б.type = 'button';
    б.innerHTML = CW.значок(зн, 13) + (подпись ? '<span>' + CW.безопасно(подпись) + '</span>' : '');
    б.onclick = делать;
    return б;
  }
  /* Причины отказа приходят по-русски («main.js: ходит в интернет»):
     имя файла оставляем, саму причину переводим. Слова модели
     переводить нечем — их показываем как есть. */
  function причины(список) {
    return (список || []).map(function (р) {
      var м = /^(.+?\.[A-Za-z0-9]+: )?(.*)$/.exec(String(р));
      return (м[1] || '') + Т(м[2]);
    }).join(', ');
  }

  function сказатьИтог(т, вид) {
    итог.textContent = т;
    итог.className = 'уи-итог' + (вид ? ' ' + вид : '');
  }

  return М;
});
