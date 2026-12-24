/* ═══════════════════════════════════════════════════════════════════════
   ПРИГЛАШЕНИЯ.

   Главное здесь — ссылка, и она должна копироваться одним нажатием.
   Код, который надо переписывать руками, приглашениями не пользуются.

   Сколько приглашено и сколько заработано показываем рядом со ссылкой,
   а не отдельной страницей: человек делится охотнее, когда видит, что
   с прошлых раз что-то вышло.

       CW.открыть('invites');
   ═══════════════════════════════════════════════════════════════════════ */
CW.модаль('invites', function (данные) {
  'use strict';
  данные = данные || {};

  var М = CW.модалка({
    имя: 'приглашения',
    знак: 'звено',
    заголовок: Т('Приглашения'),
    подзаголовок: Т('спрашиваю…')
  });
  М.открыть();
  CW.ждём(М.тело);

  CW.спросить('/me/referral', { тихо: true })
    .then(нарисовать)
    .catch(function (е) {
      М.пусто({ знак: 'внимание', заголовок: Т('Не открылось'),
                текст: (е && е.сеть) ? 'Нет связи с сервером'
                                     : ((е && е.message) || 'Сервер не ответил') });
    });

  function нарисовать(д) {
    д = д || {};
    var код = д.code || '';
    var ссылка = location.origin + (location.pathname.indexOf('/windows/') >= 0
                   ? location.pathname.replace(/\/windows\/.*$/, '/') : '/')
               + 'index.html?ref=' + encodeURIComponent(код);

    М.имя(Т('Приглашения'),
          код ? Т.с('твой код · {код}', { код: код }) : Т('кода пока нет'));
    М.тело.innerHTML = '';

    /* ── ссылка ── */
    var поле = document.createElement('div');
    поле.className = 'ок-поле';
    поле.innerHTML = '<label>' + CW.безопасно(Т('Твоя ссылка')) + '</label>';
    var ряд = document.createElement('div');
    ряд.style.cssText = 'display:flex;gap:8px';
    var вход = document.createElement('input');
    вход.type = 'text';
    вход.readOnly = true;
    вход.value = ссылка;
    вход.onclick = function () { this.select(); };
    ряд.appendChild(вход);
    var кн = document.createElement('button');
    кн.className = 'кнопка главная';
    кн.style.flex = '0 0 auto';
    кн.textContent = Т('Копировать');
    кн.onclick = function () { скопировать(ссылка); };
    ряд.appendChild(кн);
    поле.appendChild(ряд);
    М.тело.appendChild(поле);

    /* v=1275 · «Поделиться»: на телефоне — меню системы (мессенджеры),
       где его нет — просто копируем. */
    var делись = document.createElement('button');
    делись.className = 'кнопка главная';
    делись.style.cssText = 'width:100%;margin-top:10px';
    делись.textContent = Т('Поделиться');
    делись.onclick = function () { поделиться(ссылка); };
    if (!код) { кн.disabled = true; делись.disabled = true; }
    М.тело.appendChild(делись);

    /* ── что вышло ── */
    var счёты = document.createElement('div');
    счёты.className = 'оц-счёты';
    [[д.invited || 0, Т('приглашено')],
     [д.active || 0, Т('прижилось')],
     [Math.round(Number(д.earned || 0)), Т('CUBE заработано')]
    ].forEach(function (п) {
      var к = document.createElement('div');
      к.className = 'оц-счёт';
      к.innerHTML = '<b>' + п[0] + '</b><span>' + CW.безопасно(п[1]) + '</span>';
      счёты.appendChild(к);
    });
    М.тело.appendChild(счёты);

    /* v=1275 · Бонус за вход по приглашению: по N CUBE обоим, сразу.
       Числа и остаток на сегодня приходят от сервера. */
    var мне = Number(д.welcome_inviter || 0), ему = Number(д.welcome_friend || 0);
    var про = document.createElement('div');
    про.className = 'подсказ';
    про.style.cssText = 'margin-top:12px;line-height:1.65';
    var строки = [];
    if (мне || ему) {
      строки.push(Т.с('Приведи друга, и получите по {н} CUBE', { н: число(Math.max(мне, ему)) }) + '.');
      строки.push(Т.с('Когда друг впервые пополнит счёт, вы оба получите CUBE в подарок: тебе {мне}, другу {ему}.',
                      { мне: число(мне), ему: число(ему) }));
      if (д.inviter_ready === false) строки.push(Т('Ссылка заработает, когда ты сам хоть раз пополнишь счёт.'));
    }
    if (Number(д.paid_share || 0)) {
      строки.push(Т.с('А когда друг оплатит тариф, тебе придёт ещё {н}% от его оплаты.', { н: Number(д.paid_share) }));
    } else if (Number(д.paid_cube || 0)) {
      строки.push(Т.с('А когда друг оплатит тариф, тебе придёт ещё {н} CUBE.', { н: число(д.paid_cube) }));
    }
    if (мне || ему) {
      строки.push(Т.с('Подарков за друзей на сегодня осталось: {н} из {всего}.',
                      { н: Number(д.welcome_left || 0), всего: Number(д.welcome_per_day || 0) }));
    }
    про.textContent = строки.join(' ');
    if (строки.length) М.тело.appendChild(про);

    /* ── кто пришёл ── */
    var друзья = д.friends || [];
    if (друзья.length) {
      var зг = document.createElement('div');
      зг.className = 'по-раздел';
      зг.style.padding = '18px 0 6px';
      зг.textContent = Т('Пришли по ссылке');
      М.тело.appendChild(зг);

      друзья.slice(0, 20).forEach(function (ч) {
        var с = document.createElement('div');
        с.className = 'ок-строка';
        с.appendChild(CW.кружок({ размер: 34, кто: ч.id, снимок: ч.avatar_url,
                                  версия: ч.avatar_ver }));
        var т = document.createElement('div');
        т.className = 'текст';
        т.innerHTML = '<b>' + CW.безопасно(CW.имяЧеловека(ч)) + '</b>'
                    + '<span>' + CW.безопасно(состояние(ч)) + '</span>';
        if (CW.лица) CW.лица.подписать(т.querySelector('b'), ч.id, CW.имяЧеловека(ч));
        с.appendChild(т);
        М.тело.appendChild(с);
      });
    }
  }

  function скопировать(текст) {
    CW.вбуфер(текст, Т('Ссылка скопирована'));
  }

  function поделиться(ссылка) {
    var текст = Т('Заходи в CubeWorld по моей ссылке: когда пополнишь счёт, мы оба получим CUBE в подарок.');
    if (navigator.share) {
      navigator.share({ title: 'CubeWorld', text: текст, url: ссылка })
        .catch(function () {});
    } else {
      скопировать(ссылка);
    }
  }

  function число(ч) {
    return String(Math.round(Number(ч || 0) * 100) / 100);
  }

  /* Что с другом: бонус за вход, оплата тарифа, отсев. */
  function состояние(ч) {
    if (ч.subscribed === 1) return Т('тариф оплачен');
    if (ч.welcome === 1) return Т('подарок получен');
    if (ч.welcome === 5) return Т('ждёт твоего пополнения');
    if (ч.welcome === 2 || ч.blocked) return Т('не засчитано');
    if (ч.welcome === 3) return Т('сверх предела на день');
    return Т('ждёт пополнения');
  }

  return М;
});
