/* ═══════════════════════════════════════════════════════════════════════
   СЕТКА ЭФИРА — участники видят и слышат друг друга.
   /home/claude/новое/cubeworld-app/shared/эфир-сетка.js

       CW.эфирСетка.завести({
         эфир: 7,                     номер эфира
         я: 12,                       свой номер
         поток: поток,                своя камера и микрофон
         пришёл:  function (ид, поток, имя) {},   чужой кадр появился
         ушёл:    function (ид) {}                чужой кадр пропал
       });
       CW.эфирСетка.участники([{user_id, display_name}, …]);
       CW.эфирСетка.поток(новыйПоток);
       CW.эфирСетка.закрыть();

   ── ЗАЧЕМ ОТДЕЛЬНЫЙ ФАЙЛ, А НЕ ЗВОНКИ ──────────────────────────────
   Звонки (shared/звонки.js) умеют ровно то же — сетку «каждый с
   каждым», — но вокруг их сетки обёрнут целый звонок: входящее окно,
   трель, карточка в переписке, «не ответили». Эфиру из всего этого не
   нужно ничего: участника зовут не трелью, а приглашением в эфир, и
   отвечает он не трубкой, а тем, что открыл эфир у себя.

   Поэтому здесь только сетка и ничего больше. Письма ходят тем же
   путём (stream_sig через сокет) и тем же порядком, что у звонков, —
   этот путь уже проверен, и выдумывать второй было бы глупостью.

   ── КТО КОМУ ПРЕДЛАГАЕТ ────────────────────────────────────────────
   Решает номер: меньший предлагает, больший отвечает. Иначе оба
   предлагают разом и соединение ломается (это зовут «glare»).

   ── ЧЕГО ЗДЕСЬ НЕТ ─────────────────────────────────────────────────
   Зритель в эту сетку не входит. Девять участников — это уже
   тридцать шесть соединений; добавить к ним сотню зрителей нельзя
   никакой сеткой, для этого нужен медиасервер. Зритель видит счёт,
   разговор и подарки — и окно эфира говорит ему об этом прямо.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW = окно.CW || {};
  var Т = CW.Т || function (с) { return с; };

  var ЗАПАСНЫЕ = [{ urls: 'stun:stun.l.google.com:19302' },
                  { urls: 'stun:global.stun.twilio.com:3478' }];
  var ЛЕДЯНЫЕ = ЗАПАСНЫЕ;
  var спрошено = null;

  function адресаЛьда() {
    if (спрошено) return спрошено;
    спрошено = CW.спросить('/webrtc/ice', { тихо: true }).then(function (о) {
      var ряд = о && о.iceServers;
      if (Array.isArray(ряд) && ряд.length) ЛЕДЯНЫЕ = ряд;
      return ЛЕДЯНЫЕ;
    }).catch(function () { return ЛЕДЯНЫЕ; });
    return спрошено;
  }

  var С = null;            /* {эфир, я, поток, связи:{ид:{пс,поток,имя}}, …} */
  var слушаем = false;

  function письмо(кому, вид, что) {
    if (!CW.сокет) return;
    CW.сокет.послать({ type: 'stream_sig', to: String(кому),
                       sid: 'эфир-' + (С ? С.эфир : 0),
                       kind: вид, data: что || null });
  }

  /* ── v=963 · СВЯЗЬ МЕЖДУ ВЕДУЩИМИ ДОГОВАРИВАЕТСЯ ЗАНОВО САМА ──
     Было три беды, и все три давали одно: «второго ведущего не видно».

     1. Соединение заводилось раньше, чем приезжали адреса
        ретранслятора (/webrtc/ice), то есть на одних STUN. Между двумя
        телефонами на мобильной связи так почти никогда не сходится.
        Теперь связь заводится только после ответа об адресах.
     2. Камеру часто включают ПОСЛЕ того, как связь заведена. Дорожка
        добавлялась в живое соединение, но нового договора никто не
        делал, и картинка не уходила вовсе. Теперь любая смена дорожек
        сама зовёт переговоры (negotiationneeded), а встречные
        предложения разводит правило «вежливой стороны».
     3. Адреса, пришедшие раньше предложения, выбрасывались. Теперь
        они ждут в очереди. */
  function связьС(ид, имя) {
    ид = String(ид);
    if (!С) return null;
    if (С.связи[ид]) return С.связи[ид];

    var пс;
    try { пс = new окно.RTCPeerConnection({ iceServers: ЛЕДЯНЫЕ }); }
    catch (е) { return null; }

    var с = С.связи[ид] = { пс: пс, имя: имя || '', поток: new окно.MediaStream(),
                            дорожки: {}, предлагаем: false, мимо: false,
                            ждут: [], вежлив: Number(С.я) > Number(ид) };
    var мой = С;

    пс.onnegotiationneeded = function () {
      if (С !== мой || С.связи[ид] !== с) return;
      с.предлагаем = true;
      пс.createOffer().then(function (о) {
        if (пс.signalingState !== 'stable') return;
        return пс.setLocalDescription(о).then(function () {
          письмо(ид, 'эфс-offer', { sdp: пс.localDescription.sdp,
                                    type: пс.localDescription.type });
        });
      }).catch(function () {}).then(function () { с.предлагаем = false; });
    };

    if (С.поток) {
      С.поток.getTracks().forEach(function (д) {
        try { с.дорожки[д.kind] = пс.addTrack(д, С.поток); } catch (е) {}
      });
    }

    пс.onicecandidate = function (е) {
      if (е.candidate) письмо(ид, 'эфс-ice',
        е.candidate.toJSON ? е.candidate.toJSON() : е.candidate);
    };

    пс.ontrack = function (е) {
      var п = (е.streams && е.streams[0]) || с.поток;
      if (п !== с.поток) с.поток = п;
      else { try { с.поток.addTrack(е.track); } catch (ош) {} }
      if (С && С.пришёл) С.пришёл(ид, с.поток, с.имя);
    };

    пс.onconnectionstatechange = function () {
      var в = пс.connectionState;
      if (в === 'failed' || в === 'closed') убрать(ид);
    };

    return с;
  }

  function адресаВОчередь(с) {
    var ряд = с.ждут; с.ждут = [];
    ряд.forEach(function (д) {
      try { с.пс.addIceCandidate(new окно.RTCIceCandidate(д)).catch(function () {}); }
      catch (е) {}
    });
  }

  /* Предлагать больше не нужно руками: связь сама зовёт переговоры,
     как только в ней есть что отдавать. Оставлено для «привета» от
     стороны без камеры: пустое предложение с приёмом, чтобы она
     получила нашу картинку, даже если своей у неё нет. */
  function предложить(ид) {
    var с = связьС(ид);
    if (!с || с.пс.signalingState !== 'stable' || с.предлагаем) return;
    try {
      if (!с.пс.getTransceivers || !с.пс.getTransceivers().length) {
        с.пс.addTransceiver('video', { direction: 'recvonly' });
        с.пс.addTransceiver('audio', { direction: 'recvonly' });
        return;                    /* дальше сработает negotiationneeded */
      }
    } catch (е) {}
  }

  function убрать(ид) {
    ид = String(ид);
    if (!С || !С.связи[ид]) return;
    try { С.связи[ид].пс.close(); } catch (е) {}
    delete С.связи[ид];
    if (С.ушёл) С.ушёл(ид);
  }

  /* Весть могла прийти раньше адресов ретранслятора: ждём их, порядок
     вестей при этом сохраняется (все ждут одно и то же обещание). */
  function пришло(п) {
    if (!С || !п || п.type !== 'stream_sig') return;
    адресаЛьда().then(function () { разобрать(п); });
  }

  function разобрать(п) {
    if (!С || !п || п.type !== 'stream_sig') return;
    if (String(п.sid || '') !== 'эфир-' + С.эфир) return;   /* чужой эфир */
    var вид = String(п.kind || '');
    if (вид.indexOf('эфс-') !== 0) return;                  /* не наше */
    var от = String(п.from);
    var д = п.data || {};

    if (вид === 'эфс-привет') {
      /* «Я в кадре». Если у нас осталась мёртвая связь с ним (он
         перезашёл, сеть сменилась) - заводим новую. */
      var было = С.связи[от];
      if (было && /^(failed|closed|disconnected)$/.test(было.пс.connectionState)) убрать(от);
      связьС(от, п.from_name || '');
      if (Number(С.я) < Number(от)) предложить(от);
      return;
    }

    if (вид === 'эфс-пока') { убрать(от); return; }

    var с = связьС(от, п.from_name || '');
    if (!с) return;

    if (вид === 'эфс-offer' || вид === 'эфс-answer') {
      var пс = с.пс;
      var встреча = вид === 'эфс-offer'
                    && (с.предлагаем || пс.signalingState !== 'stable');
      с.мимо = !с.вежлив && встреча;
      if (с.мимо) return;                      /* наше предложение главнее */
      if (вид === 'эфс-answer' && пс.signalingState !== 'have-local-offer') return;
      var откат = (встреча && с.вежлив)
        ? пс.setLocalDescription({ type: 'rollback' }).catch(function () {})
        : Promise.resolve();
      откат
        .then(function () { return пс.setRemoteDescription(new окно.RTCSessionDescription(д)); })
        .then(function () {
          адресаВОчередь(с);
          if (вид !== 'эфс-offer') return;
          return пс.createAnswer()
            .then(function (о) { return пс.setLocalDescription(о); })
            .then(function () {
              письмо(от, 'эфс-answer', { sdp: пс.localDescription.sdp,
                                         type: пс.localDescription.type });
            });
        }).catch(function () {});
      return;
    }

    if (вид === 'эфс-ice') {
      if (!с.пс.remoteDescription) { if (!с.мимо) с.ждут.push(д); return; }
      try { с.пс.addIceCandidate(new окно.RTCIceCandidate(д)).catch(function () {}); }
      catch (е) {}
    }
  }

  CW.эфирСетка = {
    завести: function (н) {
      н = н || {};
      CW.эфирСетка.закрыть();
      С = { эфир: Number(н.эфир || 0), я: Number(н.я || 0),
            поток: н.поток || null, связи: {},
            пришёл: н.пришёл || null, ушёл: н.ушёл || null };
      if (!слушаем && CW.сокет) {
        слушаем = true;
        CW.сокет.завести();
        CW.сокет.слушать('stream_sig', пришло);
      }
      адресаЛьда();
      return С;
    },

    /* Кто сейчас в кадре. Зовётся на каждое обновление списка: новых
       приветствуем, пропавших отпускаем. Себя в списке пропускаем —
       с собой не соединяются. */
    участники: function (ряд) {
      if (!С) return;
      var мой = С;
      /* Связи заводим только с адресами ретранслятора на руках. v=963 */
      адресаЛьда().then(function () {
        if (С !== мой) return;
        var есть = {};
        (ряд || []).forEach(function (у) {
          var ид = String((у && (у.user_id || у.id)) || '');
          if (!ид || Number(ид) === Number(С.я)) return;
          if (String(у.state || 'в эфире') !== 'в эфире') return;
          есть[ид] = true;
          if (С.связи[ид]) { С.связи[ид].имя = у.display_name || С.связи[ид].имя; return; }
          /* Новый. Здороваемся — дальше договорятся сами. */
          связьС(ид, у.display_name || '');
          письмо(ид, 'эфс-привет', null);
          if (Number(С.я) < Number(ид)) предложить(ид);
        });
        Object.keys(С.связи).forEach(function (ид) {
          if (!есть[ид]) убрать(ид);
        });
      });
    },

    /* Свой поток сменился (включили камеру, пересели на экран):
       заменяем дорожки в живых соединениях, без нового договора. */
    поток: function (п) {
      if (!С) return;
      С.поток = п || null;
      Object.keys(С.связи).forEach(function (ид) {
        var с = С.связи[ид];
        if (!с.пс.getSenders) return;
        var свои = {};
        с.пс.getSenders().forEach(function (о) {
          if (о.track) свои[о.track.kind] = о;
        });
        ((п && п.getTracks()) || []).forEach(function (д) {
          if (свои[д.kind] && свои[д.kind].replaceTrack) {
            свои[д.kind].replaceTrack(д).catch(function () {});
          } else {
            try { с.пс.addTrack(д, п); } catch (е) {}
          }
        });
      });
    },

    чужие: function () {
      if (!С) return [];
      return Object.keys(С.связи).map(function (ид) {
        return { ид: ид, имя: С.связи[ид].имя, поток: С.связи[ид].поток };
      });
    },

    закрыть: function () {
      if (!С) return;
      Object.keys(С.связи).forEach(function (ид) {
        письмо(ид, 'эфс-пока', null);
        try { С.связи[ид].пс.close(); } catch (е) {}
      });
      С = null;
    }
  };

})(window, document);
