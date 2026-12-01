/* ═══════════════════════════════════════════════════════════════════════
   ЧАТ E2E: НАСТОЯЩЕЕ ШИФРОВАНИЕ.   shared/е2е.js

   v=636. Анна: «кнопка „Чат E2E", открывается отдельная переписка с тем
   же человеком, внутри всё как в обычном чате».

   ── Что здесь происходит, по-человечески ────────────────────────────

   У каждого устройства свой тайный ключ. Он заводится один раз, лежит в
   памяти этого браузера и НИКУДА не уезжает: ни на сервер, ни в запас,
   ни в переписку. Наружу уходит только открытый ключ, которым можно
   запереть сообщение, но нельзя отпереть.

   Чтобы написать человеку, спрашиваем открытые ключи всех его устройств
   и запираем сообщение для каждого отдельно, а заодно и для своих
   устройств — иначе своё же отправленное не прочитать.

   Внутри: ECDH на кривой P-256 (общий секрет без пересылки секрета) и
   AES-GCM 256 (сам текст). Оба умеет сам браузер — чужих библиотек не
   тянем, и в нашем коде нет ни одной строчки самодельной математики:
   самодельная криптография ломается, а эта проверена годами.

   ── Честная цена ────────────────────────────────────────────────────

   Тайный ключ только на устройстве, поэтому:

       • новое устройство прежнюю переписку НЕ прочитает;
       • очистил память браузера — прежнее не прочитать и здесь;
       • мы не можем прочитать её тоже: ни по жалобе, ни по просьбе.

   Это не упущение, а то самое, что значит E2E. Врать про это нельзя:
   когда-то в программе был нарисованный значок «E2E», и мы его убрали
   именно потому, что он ничего не шифровал.

   ── Как зовут ───────────────────────────────────────────────────────

       CW.нужен('shared/е2е.js').then(function () {
         return CW.е2е.завести();          свой ключ (заведёт и объявит)
       });

       CW.е2е.запечатать(кому, 'привет')   → строка для отправки
       CW.е2е.распечатать(строка)          → текст или null
       CW.е2е.моё()                        → есть ли у этого устройства ключ
       CW.е2е.забыть()                     → стереть ключ с устройства
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW = окно.CW || {};

  var КЛЮЧ_ПАМЯТИ = 'cw_е2е';        /* + ':' + номер человека */
  var КРИПТО = окно.crypto && окно.crypto.subtle ? окно.crypto.subtle : null;

  var МОЙ = null;        /* {личный: CryptoKey, открытый: jwk-строка} */
  var ЗАПАС = {};        /* номер человека → {когда, ключи:[{device_id, pub}]} */
  var ЗАПАС_СРОК = 120000;

  function номерМой() {
    var я = CW.ясныйЯ && CW.ясныйЯ();
    return (я && я.id) ? String(я.id) : '';
  }

  function имяПамяти() { return КЛЮЧ_ПАМЯТИ + ':' + номерМой(); }

  /* ── перевод между строкой и байтами ────────────────────────────── */
  function вБайты(с) { return new окно.TextEncoder().encode(с); }
  function изБайт(б) { return new окно.TextDecoder().decode(б); }

  function в64(буфер) {
    var б = new Uint8Array(буфер), с = '';
    for (var и = 0; и < б.length; и++) с += String.fromCharCode(б[и]);
    return окно.btoa(с);
  }

  function из64(с) {
    var строка = окно.atob(String(с || ''));
    var б = new Uint8Array(строка.length);
    for (var и = 0; и < строка.length; и++) б[и] = строка.charCodeAt(и);
    return б;
  }

  /* ── свой ключ ───────────────────────────────────────────────────
     Заводится один раз на устройство. Второй заход берёт готовый из
     памяти браузера: заводить новый значило бы потерять всё, что было
     написано этому устройству раньше. */
  function завести() {
    if (!КРИПТО) return Promise.reject(new Error(Т('Этот браузер не умеет шифровать')));
    if (МОЙ) return Promise.resolve(МОЙ);

    var лежит = null;
    try { лежит = окно.localStorage.getItem(имяПамяти()); } catch (е) {}

    if (лежит) {
      var п;
      try { п = JSON.parse(лежит); } catch (е) { п = null; }
      if (п && п.личный && п.открытый) {
        return КРИПТО.importKey('jwk', п.личный, { name: 'ECDH', namedCurve: 'P-256' },
                                true, ['deriveKey'])
          .then(function (личный) {
            МОЙ = { личный: личный, открытый: п.открытый };
            return объявить().then(function () { return МОЙ; });
          })
          .catch(function () { return новый(); });
      }
    }
    return новый();
  }

  function новый() {
    return КРИПТО.generateKey({ name: 'ECDH', namedCurve: 'P-256' }, true, ['deriveKey'])
      .then(function (пара) {
        return Promise.all([
          КРИПТО.exportKey('jwk', пара.privateKey),
          КРИПТО.exportKey('jwk', пара.publicKey)
        ]).then(function (обе) {
          var открытый = JSON.stringify({ kty: обе[1].kty, crv: обе[1].crv,
                                          x: обе[1].x, y: обе[1].y });
          try {
            окно.localStorage.setItem(имяПамяти(),
              JSON.stringify({ личный: обе[0], открытый: открытый }));
          } catch (е) {}
          МОЙ = { личный: пара.privateKey, открытый: открытый };
          return объявить().then(function () { return МОЙ; });
        });
      });
  }

  /* Открытый ключ кладём на сервер под меткой устройства: по ней
     собеседник узнает, для скольких устройств запечатывать. */
  function объявить() {
    if (!МОЙ) return Promise.resolve();
    return CW.спросить('/me/e2e-key', { способ: 'POST', тело: { pub: МОЙ.открытый },
                                        тихо: true })
      .catch(function () { /* нет связи — объявим в следующий раз */ });
  }

  function моё() {
    try { return !!окно.localStorage.getItem(имяПамяти()); } catch (е) { return false; }
  }

  function забыть() {
    try { окно.localStorage.removeItem(имяПамяти()); } catch (е) {}
    МОЙ = null;
    return CW.спросить('/me/e2e-key', { способ: 'DELETE', тихо: true })
      .catch(function () {});
  }

  /* ── чужие открытые ключи ────────────────────────────────────────
     Держим их недолго: человек мог завести новое устройство, и писать
     ему во вчерашние ключи значит писать в пустоту. */
  function ключиЧеловека(кто) {
    var ид = String(кто);
    var есть = ЗАПАС[ид];
    if (есть && (Date.now() - есть.когда) < ЗАПАС_СРОК) {
      return Promise.resolve(есть.ключи);
    }
    return CW.спросить('/e2e/keys/' + ид, { тихо: true }).then(function (д) {
      var ключи = (д && д.keys) || [];
      ЗАПАС[ид] = { когда: Date.now(), ключи: ключи };
      return ключи;
    });
  }

  /* ── общий секрет с одним устройством ───────────────────────────── */
  function общийКлюч(чужойJwk) {
    var jwk;
    try { jwk = JSON.parse(чужойJwk); } catch (е) { return Promise.reject(new Error('ключ')); }
    return КРИПТО.importKey('jwk', jwk, { name: 'ECDH', namedCurve: 'P-256' }, false, [])
      .then(function (чужой) {
        return КРИПТО.deriveKey({ name: 'ECDH', public: чужой }, МОЙ.личный,
                                { name: 'AES-GCM', length: 256 }, false,
                                ['encrypt', 'decrypt']);
      });
  }

  /* ── запечатать ──────────────────────────────────────────────────
     Текст шифруем ОДИН раз случайным ключом сообщения, а сам этот ключ
     запечатываем отдельно для каждого устройства. Иначе длинное письмо
     на четыре устройства уезжало бы вчетверо толще. */
  function запечатать(кому, текст) {
    return завести().then(function () {
      return Promise.all([ключиЧеловека(кому), ключиЧеловека(номерМой())]);
    }).then(function (обе) {
      var все = (обе[0] || []).concat(обе[1] || []);
      if (!все.length) {
        throw new Error(Т('У собеседника пока нет ключа для E2E'));
      }
      var ключСообщения = окно.crypto.getRandomValues(new Uint8Array(32));
      var соль = окно.crypto.getRandomValues(new Uint8Array(12));

      return КРИПТО.importKey('raw', ключСообщения, { name: 'AES-GCM' }, false, ['encrypt'])
        .then(function (к) {
          return КРИПТО.encrypt({ name: 'AES-GCM', iv: соль }, к, вБайты(текст));
        })
        .then(function (шифр) {
          var замки = все.map(function (у) {
            var своя = окно.crypto.getRandomValues(new Uint8Array(12));
            return общийКлюч(у.pub)
              .then(function (общий) {
                return КРИПТО.encrypt({ name: 'AES-GCM', iv: своя }, общий, ключСообщения);
              })
              .then(function (запертый) {
                return { д: у.device_id, с: в64(своя), к: в64(запертый) };
              })
              .catch(function () { return null; });
          });
          return Promise.all(замки).then(function (готовые) {
            готовые = готовые.filter(Boolean);
            if (!готовые.length) throw new Error(Т('Не вышло запечатать сообщение'));
            return 'e2e1:' + окно.btoa(unescape(encodeURIComponent(JSON.stringify({
              от: МОЙ.открытый,
              с: в64(соль),
              т: в64(шифр),
              з: готовые
            }))));
          });
        });
    });
  }

  /* ── распечатать ─────────────────────────────────────────────────
     Перебираем замки: какой-то из них наш. Не нашлось — значит писали
     не этому устройству (человек завёл ключ позже), и честно говорим
     об этом, а не делаем вид, что сообщения нет. */
  function распечатать(строка) {
    строка = String(строка || '');
    if (строка.indexOf('e2e1:') !== 0) return Promise.resolve(null);
    if (!КРИПТО) return Promise.resolve(null);

    var пакет;
    try {
      пакет = JSON.parse(decodeURIComponent(escape(окно.atob(строка.slice(5)))));
    } catch (е) { return Promise.resolve(null); }
    if (!пакет || !пакет.з || !пакет.от) return Promise.resolve(null);

    return завести().then(function () {
      return общийКлюч(пакет.от);
    }).then(function (общий) {
      var шаг = Promise.resolve(null);
      пакет.з.forEach(function (з) {
        шаг = шаг.then(function (уже) {
          if (уже) return уже;
          return КРИПТО.decrypt({ name: 'AES-GCM', iv: из64(з.с) }, общий, из64(з.к))
            .then(function (ключСообщения) {
              return КРИПТО.importKey('raw', ключСообщения, { name: 'AES-GCM' },
                                      false, ['decrypt']);
            })
            .then(function (к) {
              return КРИПТО.decrypt({ name: 'AES-GCM', iv: из64(пакет.с) }, к, из64(пакет.т));
            })
            .then(function (текст) { return изБайт(текст); })
            .catch(function () { return null; });
        });
      });
      return шаг;
    }).catch(function () { return null; });
  }

  CW.е2е = {
    завести: завести,
    запечатать: запечатать,
    распечатать: распечатать,
    моё: моё,
    забыть: забыть,
    умеет: !!КРИПТО
  };

})(window, document);
