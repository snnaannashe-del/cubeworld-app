/* ═══════════════════════════════════════════════════════════════════════
   КАРТОЧКА ТРЕКА.  v=1174 · раздел «Музыка»

       CW.открыть('utrack', {ид: 12, трек: {…}});

   Слушать, лайк, чаевые автору (целиком ему), подарок (50% автору,
   50% площадке), «Повторить» — открыть студию с ритмом этого трека и
   собрать свой, «В плеер» — положить на полку своего проигрывателя,
   скачать. Свой трек можно удалить, на чужой — пожаловаться.
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('utrack', function (данные) {
  'use strict';
  данные = данные || {};
  var ид = данные.ид || (данные.трек && данные.трек.id);
  var т = данные.трек || null;
  var звук = null, засчитано = false, уступили = false;

  var М = CW.модалка({
    имя: 'трек',
    знак: 'нота',
    знакЦвет: '#f472b6',
    заголовок: т ? т.title : Т('Трек'),
    при_закрытии: function () {
      if (звук) { try { звук.pause(); звук.removeAttribute('src'); звук.load(); } catch (е) {} }
      вернутьМузыку();
    }
  });
  М.открыть();
  стиль();
  if (т) рисовать();
  else М.тело.innerHTML = '<div class="муз-ждём">' + CW.безопасно(Т('Загружаю трек…')) + '</div>';

  CW.спросить('/utracks/' + ид).then(function (о) {
    т = о;
    if (!звук || звук.paused) рисовать();
  }).catch(function (е) {
    if (!т) М.пусто({ знак: 'внимание', заголовок: Т('Трека нет'), текст: (е && е.message) || Т('Сервер не ответил') });
  });

  function стиль() {
    if (document.querySelector('link[data-студия]')) return;
    var л = document.createElement('link');
    л.rel = 'stylesheet';
    л.href = CW.свежий(CW.путь('shared/студия.css'));
    л.setAttribute('data-студия', '1');
    document.head.appendChild(л);
  }
  function мс(сек) {
    сек = Math.max(0, Math.round(сек || 0));
    return Math.floor(сек / 60) + ':' + (сек % 60 < 10 ? '0' : '') + (сек % 60);
  }
  function вернутьМузыку() {
    if (уступили && CW.музыка && CW.музыка.вернуть) { try { CW.музыка.вернуть('трек'); } catch (е) {} }
    уступили = false;
  }


  /* v=1185 · рейтинг автора в этом разделе: то же окно, что у продавца,
     только открывается на своей полке. */
  function рейтингАвтора(раздел, автор) {
    if (!автор || !автор.id) return;
    CW.нужен('shared/продавец.js').then(function () {
      CW.продавец.окно(автор.id, { раздел: раздел });
    }).catch(function () { CW.сказать(Т('Не получилось'), 3000); });
  }

  var меняемЦену = false;
  function рисовать() {
    var песня = т.kind === 'song';
    М.имя(т.title, (т.author && т.author.name) || '');
    М.тело.innerHTML = '';
    var шапка = CW.кусок('тр-шапка');
    шапка.innerHTML = '<div class="тр-обложка" style="background:' + CW.безопасно(т.color || '#f472b6') + '">'
      + CW.значок(песня ? 'микрофон' : 'нота', 30) + '</div>'
      + '<div><div class="тр-кто">' + CW.безопасно((т.author && т.author.name) || Т('автор')) + '</div>'
      + '<div class="тр-бирки"><span class="тр-бирка">' + CW.безопасно(песня ? Т('Песня', 'студия') : Т('Минус')) + '</span>'
      + (т.bpm ? '<span class="тр-бирка">' + т.bpm + ' BPM</span>' : '')
      + '<span class="тр-бирка">' + мс(т.duration) + '</span>'
      + '<span class="тр-бирка">▶ ' + (т.plays || 0) + '</span>'
      + (т.remix_of ? '<span class="тр-бирка">' + CW.безопасно(Т('повтор')) + '</span>' : '')
      + '</div></div>';
    М.тело.appendChild(шапка);

    /* v=1197 · платный трек до покупки: сервер не отдаёт звук — панель
       «Купить», а слушать, скачать и повторить можно после. */
    if (т.locked) {
      CW.цены.панель(М.тело, т, '/utracks/' + т.id, function () {
        CW.спросить('/utracks/' + т.id).then(function (о) { т = о; звук = null; рисовать(); });
      });
      if (т.descr) М.тело.appendChild(CW.эл('div', 'тр-описание', т.descr));
      return;
    }
    if (т.mine && меняемЦену) {
      CW.цены.сменить(М.тело, т, '/utracks/' + т.id, function () { меняемЦену = false; рисовать(); });
    }

    /* проигрыватель */
    var плеер = CW.кусок('тр-плеер');
    var игр = document.createElement('button');
    игр.type = 'button';
    игр.className = 'муз-кн муз-играть';
    игр.innerHTML = CW.значок('играть', 22);
    игр.title = Т('Слушать');
    var дорога = CW.кусок('тр-дорожка', '<em></em>');
    var время = CW.эл('span', 'тр-время', '0:00 / ' + мс(т.duration));
    плеер.appendChild(игр); плеер.appendChild(дорога); плеер.appendChild(время);
    М.тело.appendChild(плеер);
    if (!звук) {
      звук = document.createElement('audio');
      звук.preload = 'none';
      звук.src = CW.файл ? CW.файл(т.audio_url) : т.audio_url;
    }
    function вид() {
      игр.innerHTML = CW.значок(звук.paused ? 'играть' : 'пауза', 22);
      игр.classList.toggle('идёт', !звук.paused);
    }
    игр.onclick = function () {
      if (звук.paused) {
        if (CW.музыка && CW.музыка.уступить) { try { уступили = CW.музыка.уступить('трек') || уступили; } catch (е) {} }
        var пп = звук.play();
        if (пп && пп.catch) пп.catch(function () { CW.сказать(Т('Трек не играет: проверь связь'), 3000); });
        if (!засчитано) {
          засчитано = true;
          CW.спросить('/utracks/' + т.id + '/play', { способ: 'POST', тихо: true }).catch(function () {});
        }
      } else { звук.pause(); вернутьМузыку(); }
    };
    звук.onplay = звук.onpause = вид;
    звук.onended = function () { вид(); вернутьМузыку(); };
    звук.ontimeupdate = function () {
      var всего = звук.duration || т.duration || 1;
      дорога.querySelector('em').style.width = Math.min(100, звук.currentTime / всего * 100) + '%';
      время.textContent = мс(звук.currentTime) + ' / ' + мс(всего);
    };
    дорога.onclick = function (е) {
      var р = дорога.getBoundingClientRect();
      var всего = звук.duration || т.duration;
      if (!всего) return;
      try { звук.currentTime = Math.max(0, Math.min(1, (е.clientX - р.left) / р.width)) * всего; } catch (ж) {}
    };
    вид();

    if (т.descr) М.тело.appendChild(CW.эл('div', 'тр-описание', т.descr));

    var ряд = CW.кусок('тр-кнопки');
    function кн(зн, текст, делать, класс) {
      var б = document.createElement('button');
      б.type = 'button';
      б.className = 'кнопка' + (класс ? ' ' + класс : '');
      б.innerHTML = CW.значок(зн, 15) + '<span>' + CW.безопасно(текст) + '</span>';
      б.onclick = function () { делать(б); };
      ряд.appendChild(б);
      return б;
    }
    if (!т.mine) {
      кн('сердце', String(т.likes || 0), лайк, т.my_like ? 'горит' : '');
      кн('монета', Т('Чаевые'), function () { деньги('tip'); });
      кн('салют', Т('Подарок'), function () { деньги('gift'); });
    } else {
      кн('сердце', String(т.likes || 0), function () { CW.сказать(Т('Лайки ставят слушатели'), 2000); });
    }
    if (т.mine) кн('монета', CW.цены.подпись(т), function () { меняемЦену = !меняемЦену; рисовать(); });
    if (т.project) кн('повтор', Т('Повторить', 'трек'), повторить);
    кн('нота', Т('В плеер'), вПлеер);
    кн('скачать', Т('Скачать'), скачать);
    if (т.author && т.author.id) кн('звезда', Т('Рейтинг'), function () { рейтингАвтора('music', т.author); });
    if (т.mine) кн('урна', Т('Удалить'), удалить, 'опасная');
    else кн('внимание', Т('Пожаловаться'), пожаловаться);
    М.тело.appendChild(ряд);
    var итог = CW.кусок('тр-итог');
    М.тело.appendChild(итог);
    CW.спросить('/utracks/' + т.id + '/gifts', { тихо: true }).then(function (о) { показатьИтог(итог, о); }).catch(function () {});
  }
  function показатьИтог(узел, о) {
    if (!о || (!о.tips && !о.gifts)) { узел.textContent = ''; return; }
    узел.textContent = Т.с('Чаевых {ч} CUBE · подарков {п}', { ч: о.tips || 0, п: о.gifts || 0 });
  }

  function лайк(б) {
    var да = !т.my_like;
    б.disabled = true;
    CW.спросить('/utracks/' + т.id + '/like', { способ: 'POST', тело: { v: да ? 1 : 0 } }).then(function (о) {
      б.disabled = false;
      if (о && о.track) { т.my_like = о.track.my_like; т.likes = о.track.likes; }
      б.classList.toggle('горит', !!т.my_like);
      б.querySelector('span').textContent = String(т.likes || 0);
    }).catch(function (е) {
      б.disabled = false;
      CW.сказать((е && е.message) || Т('Не вышло'), 3000);
    });
  }
  function деньги(вид) {
    CW.открыть('ugame-money', { ид: т.id, путь: '/utracks/' + т.id, вид: вид, имя: т.title,
      готово: function (итог) { var у = М.тело.querySelector('.тр-итог'); if (у) показатьИтог(у, итог); } });
  }
  function повторить() {
    if (звук) звук.pause();
    М.закрыть();
    CW.открыть('music-studio', { проект: т.project, основа: т.id, имя: т.title });
  }
  function вПлеер() {
    CW.нужен('shared/музыка.js').then(function () {
      if (!CW.музыка) throw new Error('');
      CW.музыка.добавить({ имя: т.title + ((т.author && т.author.name) ? ' — ' + т.author.name : ''),
                           адрес: т.audio_url, сколько: Math.round(т.duration || 0) });
      CW.сказать(Т('Трек лежит в твоём плеере'), 2500);
    }).catch(function () { CW.сказать(Т('Плеер не открылся'), 3000); });
  }
  function скачать() {
    var а = document.createElement('a');
    а.href = CW.файл ? CW.файл(т.audio_url) : т.audio_url;
    а.download = (т.title || 'track').replace(/[\\\/:*?"<>|]+/g, ' ') + '.mp3';
    а.target = '_blank';
    а.rel = 'noopener';
    document.body.appendChild(а);
    а.click();
    setTimeout(function () { if (а.parentNode) а.parentNode.removeChild(а); }, 1000);
  }
  var ждёмУдаления = 0;
  function удалить(б) {
    if (!ждёмУдаления) {
      б.querySelector('span').textContent = Т('Точно удалить?');
      ждёмУдаления = setTimeout(function () { ждёмУдаления = 0; б.querySelector('span').textContent = Т('Удалить'); }, 3000);
      return;
    }
    clearTimeout(ждёмУдаления); ждёмУдаления = 0;
    М.занят(true);
    CW.спросить('/utracks/' + т.id, { способ: 'DELETE' }).then(function () {
      М.занят(false);
      CW.сказать(Т('Трек удалён'), 2000);
      М.закрыть();
    }).catch(function (е) {
      М.занят(false);
      CW.сказать((е && е.message) || Т('Не вышло'), 3000);
    });
  }
  var ждёмЖалобы = 0;
  function пожаловаться(б) {
    if (!ждёмЖалобы) {
      б.querySelector('span').textContent = Т('Точно пожаловаться?');
      ждёмЖалобы = setTimeout(function () { ждёмЖалобы = 0; б.querySelector('span').textContent = Т('Пожаловаться'); }, 3000);
      return;
    }
    clearTimeout(ждёмЖалобы); ждёмЖалобы = 0;
    CW.спросить('/utracks/' + т.id + '/report', { способ: 'POST', тело: { reason: 'трек' } }).then(function () {
      CW.сказать(Т('Жалоба отправлена'), 2500);
      б.disabled = true;
    }).catch(function (е) { CW.сказать((е && е.message) || Т('Не вышло'), 3000); });
  }

  return М;
});
