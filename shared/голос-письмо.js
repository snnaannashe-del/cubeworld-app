/* ═══════════════════════════════════════════════════════════════════════
   СООБЩЕНИЕ ДРУГУ ГОЛОСОМ

   v=1298 · Анни: «могу по такому же принципу открыть чат и написать
   письмо другу?» Привозит этот файл сам голосовой помощник
   (shared/голос.js), отдельно его никто не зовёт.

       «открой чат с Машей»          открывает переписку
       «напиши Маше буду в семь»     открывает и вписывает текст в поле
       «отправь»                     отправляет то, что стоит в поле
       «отмена»                      стирает вписанное голосом

   v=1302 · То же самое в группах:
       «открой группу Художники»           открывает переписку группы
       «напиши в группу Художники привет»  открывает и вписывает текст
   Ищем среди своих групп: в чужую надо вступать, это делают рукой.

   v=1307 · Анни: «в чате ещё добавить очистить текст, удалить текст…
   в чате и группах, и в избранном тоже».
       «очистить текст»              поле пустое, даже если писали пальцем
       «удали последнее слово»       убирает одно слово с конца
       «верни текст»                 возвращает стёртое: расслышать могли не то
       «напиши в избранное …»        открывает «Избранное» и вписывает текст
   Всё это только про поле. Отправленное голосом не удаляется.

   ── Само ничего не уходит ──────────────────────────────────────────
   Имя и текст распознаются с ошибками. Поэтому «напиши…» только кладёт
   текст в поле, а уходит он по отдельному слову «отправь», сказанному
   само по себе. «Напиши Маше документы отправь» — это текст, а не
   приказ отправить.

   ── Кто такой «друг» ───────────────────────────────────────────────
   Переписки, подписки и подписчики. Нашёлся один и уверенно — сразу
   открываем. Несколько или похоже, но не точно — показываем окно
   выбора: можно нажать, можно назвать номер или имя.

   v=1300 · Анни сказал «Дэн», а услышал «среди друзей такого имени
   нет» — тупик: не видно ни что расслышано, ни кого можно выбрать.
   Теперь окно выбора открывается всегда: в нём написано, что услышал
   микрофон, ниже похожие имена, за ними последние чаты.

   ── Имена ──────────────────────────────────────────────────────────
   Человек говорит «Маше», в профиле стоит «Маша» или «Masha». Обе
   стороны переводим в латиницу и сравниваем без окончаний.
   Иероглифы, арабское письмо и хинди в латиницу не переводим: там имя
   узнаётся, только если написано тем же письмом, что и услышано.

   v=1301 · «bohdan пишет верно, а не заходит»: сказано «Богданом», в
   профиле «Bohdan» — украинское «г» пишут латиницей как «h», и это
   считалось лишь похожим. Теперь имена разным письмом сверяем ещё и по
   звучанию (созвучия): Богдан — Bohdan, Джон — John, Сергей — Serhii.

   ── Шаблоны ────────────────────────────────────────────────────────
   У каждого языка свои: где-то глагол стоит впереди («напиши Маше…»),
   где-то в конце («Maşa'ya merhaba yaz»). Поля шаблона:
     [выражение, что в скобках, слабый]
       'к'   имя          'о'  имя и следом текст одной строкой
       'кт'  имя, текст   'т'  только текст (для открытой переписки)
     слабый — фраза похожа и на другое («send cube»): если человек не
     нашёлся, отдаём её обычным командам.
   Шаблоны групп лежат отдельно (ГРУППЫ) и проверяются первыми: иначе
   «напиши в группу…» ушло бы человеку по имени «в».
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW;
  if (!CW || !CW.голос || CW.голос.письмо) return;

  /* чат, пиши — что показать в списке команд; отправь, отмена — слова
     целиком; раз — как зовут первые три строки окна выбора; хвосты —
     падежные окончания имени; потом — глагол стоит в конце фразы. */
  var ЯЗЫК = {
    ru: {
      чат: ['открой чат с …', 'чат с …'], пиши: ['напиши …', 'напиши сообщение …'],
      отправь: ['отправь', 'отправить', 'отправляй', 'отправь сообщение'],
      отмена: ['отмена', 'отмени', 'сотри', 'не отправляй'],
      раз: ['один|первый|первая|первую', 'два|второй|вторая|вторую', 'три|третий|третья|третью'],
      хвосты: 'а у е ы и ю я ой ей ом ем ою ею ому ему ого его ым им ью ь й',
      связка: /^(?:сообщение|письмо)(?:\s+что)?\s+/i,
      шаблоны: [
        [/^(?:(?:открой|открыть|покажи|зайди в)\s+)?(?:чат|переписку|диалог|личку)\s+со?\s+(.+)$/i, 'к'],
        [/^(?:открой|открыть|покажи)\s+(?:чат|переписку|диалог)\s+(.+)$/i, 'к', 1],
        [/^(?:напиши|написать|отправь|отправить|пошли)\s+(?:сообщение|письмо)\s+(?:для\s+)?(.+)$/i, 'о'],
        [/^(?:напиши|написать)\s+(.+)$/i, 'о'],
        [/^(?:отправь|отправить|пошли)\s+(.+)$/i, 'о', 1]
      ]
    },
    en: {
      чат: ['open chat with …', 'chat with …'], пиши: ['write to …', 'message …'],
      отправь: ['send', 'send it', 'send message', 'send the message'],
      отмена: ['cancel', 'cancel it', 'erase', "don't send"],
      раз: ['one|first|the first', 'two|second|the second', 'three|third|the third'],
      хвосты: "'s", связка: /^(?:an?\s+(?:message|text)\s+)?(?:saying|that says)\s+|^an?\s+(?:message|text)\s+/i,
      шаблоны: [
        [/^(?:(?:open|show|start)\s+)?(?:the\s+|a\s+|my\s+)?(?:chat|conversation|messages)\s+with\s+(.+)$/i, 'к'],
        [/^open\s+(.+?)(?:'s)?\s+(?:chat|conversation)$/i, 'к', 1],
        [/^(?:send|write)\s+(?:an?\s+)?(?:message|text)\s+to\s+(.+)$/i, 'о'],
        [/^(?:write|text|message)\s+(?:to\s+)?(.+)$/i, 'о'],
        [/^send\s+(?:to\s+)?(.+)$/i, 'о', 1]
      ]
    },
    uk: {
      чат: ['відкрий чат з …', 'чат з …'], пиши: ['напиши …', 'напиши повідомлення …'],
      отправь: ['надішли', 'надіслати', 'відправ', 'відправити'],
      отмена: ['скасуй', 'скасувати', 'відміна', 'зітри'],
      раз: ['один|перший|перша|першу', 'два|другий|друга|другу', 'три|третій|третя|третю'],
      хвосты: 'а у е и і ї ю я ою ею єю ові еві єві ом ем єм ому ого им ій ь й',
      шаблоны: [
        [/^(?:(?:відкрий|відкрити|покажи)\s+)?(?:чат|переписку|листування|діалог)\s+(?:з|із|зі)\s+(.+)$/i, 'к'],
        [/^(?:напиши|написати|надішли|відправ)\s+(?:повідомлення|листа)\s+(?:для\s+)?(.+)$/i, 'о'],
        [/^(?:напиши|написати)\s+(?:до\s+)?(.+)$/i, 'о'],
        [/^(?:надішли|відправ)\s+(.+)$/i, 'о', 1]
      ]
    },
    de: {
      чат: ['öffne den Chat mit …', 'Chat mit …'], пиши: ['schreib …', 'schreibe an …'],
      отправь: ['senden', 'sende', 'abschicken', 'absenden', 'schick ab'],
      отмена: ['abbrechen', 'verwerfen', 'nicht senden'],
      раз: ['eins|erste|der erste|die erste', 'zwei|zweite|der zweite|die zweite', 'drei|dritte|der dritte|die dritte'],
      хвосты: 's',
      шаблоны: [
        [/^(?:(?:öffne|zeig|zeige)\s+)?(?:den\s+)?chat\s+mit\s+(.+?)(?:\s+öffnen)?$/i, 'к'],
        [/^(?:schreibe?|schicke?|sende)\s+(?:eine\s+)?nachricht\s+an\s+(.+)$/i, 'о'],
        [/^schreibe?\s+(?:an\s+)?(.+)$/i, 'о'],
        [/^(?:schicke?|sende)\s+(?:an\s+)?(.+)$/i, 'о', 1]
      ]
    },
    fr: {
      чат: ['ouvre la discussion avec …', 'discussion avec …'], пиши: ['écris à …', 'envoie un message à …'],
      отправь: ['envoie', 'envoyer', 'envoyez', 'envoi'],
      отмена: ['annule', 'annuler', 'efface'],
      раз: ['un|une|premier|première|le premier|la première', 'deux|deuxième|le deuxième|la deuxième', 'trois|troisième|le troisième|la troisième'],
      шаблоны: [
        [/^(?:(?:ouvre|ouvrir|montre)\s+)?(?:la\s+|le\s+)?(?:discussion|conversation|chat|tchat)\s+avec\s+(.+)$/i, 'к'],
        [/^(?:écris|écrire|envoie|envoyer)\s+(?:un\s+)?message\s+à\s+(.+)$/i, 'о'],
        [/^(?:écris|écrire)\s+(?:à\s+)?(.+)$/i, 'о'],
        [/^(?:envoie|envoyer)\s+à\s+(.+)$/i, 'о', 1]
      ]
    },
    es: {
      чат: ['abre el chat con …', 'chat con …'], пиши: ['escribe a …', 'envía un mensaje a …'],
      отправь: ['envía', 'enviar', 'envíalo', 'manda', 'mándalo'],
      отмена: ['cancela', 'cancelar', 'borra'],
      раз: ['uno|una|primero|primera|el primero|la primera', 'dos|segundo|segunda|el segundo|la segunda', 'tres|tercero|tercera|el tercero|la tercera'],
      шаблоны: [
        [/^(?:(?:abre|abrir|muestra)\s+)?(?:el\s+|la\s+)?(?:chat|conversación)\s+con\s+(.+)$/i, 'к'],
        [/^(?:escribe|envía|manda|enviar|mandar)\s+(?:un\s+)?mensaje\s+a\s+(.+)$/i, 'о'],
        [/^(?:escribe|escríbele|escribir)\s+(?:a\s+)?(.+)$/i, 'о'],
        [/^(?:envía|envíale|manda|mándale)\s+a\s+(.+)$/i, 'о', 1]
      ]
    },
    pt: {
      чат: ['abre a conversa com …', 'conversa com …'], пиши: ['escreve para …', 'envia mensagem para …'],
      отправь: ['envia', 'enviar', 'envie', 'manda', 'mandar'],
      отмена: ['cancela', 'cancelar', 'apaga', 'apagar'],
      раз: ['um|uma|primeiro|primeira|o primeiro|a primeira', 'dois|duas|segundo|segunda|o segundo|a segunda', 'três|terceiro|terceira|o terceiro|a terceira'],
      шаблоны: [
        [/^(?:(?:abre|abra|abrir|mostra)\s+)?(?:a\s+|o\s+)?(?:conversa|chat)\s+com\s+(?:[oa]\s+)?(.+)$/i, 'к'],
        [/^(?:escreve|escreva|envia|envie|manda|mande)\s+(?:uma\s+)?mensagem\s+(?:para\s+(?:[oa]\s+)?|pra\s+|pro\s+|[aà]o?\s+)(.+)$/i, 'о'],
        [/^(?:escreve|escreva|escrever)\s+(?:para\s+(?:[oa]\s+)?|pra\s+|pro\s+|[aà]o?\s+)?(.+)$/i, 'о'],
        [/^(?:envia|envie|manda|mande)\s+(?:para|pra|pro)\s+(.+)$/i, 'о', 1]
      ]
    },
    it: {
      чат: ['apri la chat con …', 'chat con …'], пиши: ['scrivi a …', 'manda un messaggio a …'],
      отправь: ['invia', 'inviare', 'invialo', 'manda', 'mandalo'],
      отмена: ['annulla', 'cancella', 'annullare'],
      раз: ['uno|una|primo|prima|il primo|la prima', 'due|secondo|seconda|il secondo|la seconda', 'tre|terzo|terza|il terzo|la terza'],
      шаблоны: [
        [/^(?:(?:apri|aprire|mostra)\s+)?(?:la\s+)?(?:chat|conversazione)\s+con\s+(.+)$/i, 'к'],
        [/^(?:scrivi|manda|invia)\s+(?:un\s+)?messaggio\s+ad?\s+(.+)$/i, 'о'],
        [/^(?:scrivi|scrivere)\s+(?:ad?\s+)?(.+)$/i, 'о'],
        [/^(?:manda|invia)\s+ad?\s+(.+)$/i, 'о', 1]
      ]
    },
    nl: {
      чат: ['open de chat met …', 'chat met …'], пиши: ['schrijf aan …', 'stuur een bericht naar …'],
      отправь: ['verstuur', 'versturen', 'verzend', 'verzenden', 'stuur'],
      отмена: ['annuleer', 'annuleren', 'wissen', 'niet versturen'],
      раз: ['een|één|eerste|de eerste', 'twee|tweede|de tweede', 'drie|derde|de derde'],
      хвосты: 's',
      шаблоны: [
        [/^(?:(?:open|toon)\s+)?(?:de\s+|het\s+)?(?:chat|gesprek)\s+met\s+(.+?)(?:\s+openen)?$/i, 'к'],
        [/^(?:schrijf|stuur)\s+(?:een\s+)?bericht(?:je)?\s+(?:aan|naar)\s+(.+)$/i, 'о'],
        [/^schrijf\s+(?:aan\s+|naar\s+)?(.+)$/i, 'о'],
        [/^stuur\s+(?:aan\s+|naar\s+)?(.+)$/i, 'о', 1]
      ]
    },
    pl: {
      чат: ['otwórz czat z …', 'czat z …'], пиши: ['napisz do …', 'napisz wiadomość do …'],
      отправь: ['wyślij', 'wysłać', 'wyślij wiadomość'],
      отмена: ['anuluj', 'skasuj', 'nie wysyłaj'],
      раз: ['jeden|pierwszy|pierwsza|pierwszą', 'dwa|drugi|druga|drugą', 'trzy|trzeci|trzecia|trzecią'],
      хвосты: 'a u e y i ą ę ie em iem owi emu ego ym im ej o',
      шаблоны: [
        [/^(?:(?:otwórz|otwórz mi|pokaż)\s+)?(?:czat|rozmowę|czata)\s+ze?\s+(.+)$/i, 'к'],
        [/^(?:napisz|wyślij)\s+wiadomość\s+do\s+(.+)$/i, 'о'],
        [/^napisz\s+(?:do\s+)?(.+)$/i, 'о'],
        [/^wyślij\s+do\s+(.+)$/i, 'о', 1]
      ]
    },
    cs: {
      чат: ['otevři chat s …', 'chat s …'], пиши: ['napiš …', 'napiš zprávu …'],
      отправь: ['odešli', 'odeslat', 'pošli', 'poslat'],
      отмена: ['zruš', 'zrušit', 'smaž', 'neposílej'],
      раз: ['jedna|jeden|první', 'dva|dvě|druhý|druhá|druhou', 'tři|třetí'],
      хвосты: 'a u e ě y i í ou ovi em em ému ého ým é',
      шаблоны: [
        [/^(?:(?:otevři|otevřít|ukaž)\s+)?(?:chat|konverzaci)\s+se?\s+(.+)$/i, 'к'],
        [/^(?:napiš|pošli|odešli)\s+zprávu\s+(?:pro\s+)?(.+)$/i, 'о'],
        [/^(?:napiš|napsat)\s+(.+)$/i, 'о'],
        [/^(?:pošli|odešli)\s+(.+)$/i, 'о', 1]
      ]
    },
    hu: {
      чат: ['nyisd meg a csevegést … nevűvel', 'csevegés …'], пиши: ['írj …', 'írj üzenetet …'],
      отправь: ['küldd el', 'küldés', 'küldd', 'elküldés'],
      отмена: ['mégse', 'mégsem', 'töröld', 'ne küldd el'],
      раз: ['egy|első|az első', 'kettő|második|a második', 'három|harmadik|a harmadik'],
      хвосты: 'nak nek val vel ának ének ával ével hoz hez höz t',
      шаблоны: [
        [/^(?:nyisd meg|mutasd|nyiss)\s+(?:a\s+)?(?:csevegést|csetet|chatet|beszélgetést)\s+(.+?)(?:\s+nevűvel)?$/i, 'к'],
        [/^(?:nyisd meg\s+)?(?:csevegés|cset|chat|beszélgetés)\s+(.+)$/i, 'к', 1],
        [/^(?:írj|küldj)\s+(?:egy\s+)?üzenetet\s+(.+)$/i, 'о'],
        [/^(?:írj|írd meg|írd)\s+(.+)$/i, 'о'],
        [/^küldd?j?\s+(.+)$/i, 'о', 1]
      ]
    },
    ro: {
      чат: ['deschide conversația cu …', 'conversația cu …'], пиши: ['scrie-i lui …', 'trimite mesaj lui …'],
      отправь: ['trimite', 'trimite-l', 'trimite mesajul'],
      отмена: ['anulează', 'renunță', 'șterge'],
      раз: ['unu|una|primul|prima', 'doi|două|al doilea|a doua', 'trei|al treilea|a treia'],
      хвосты: 'ei i a lui ului',
      шаблоны: [
        [/^(?:(?:deschide|arată)\s+)?(?:conversația|conversatia|chatul|chat|discuția)\s+cu\s+(.+)$/i, 'к'],
        [/^(?:scrie|trimite)(?:-i)?\s+(?:un\s+)?mesaj\s+(?:lui\s+|către\s+)?(.+)$/i, 'о'],
        [/^scrie(?:-i|\s+îi|\s+i)?\s+(?:lui\s+|către\s+)?(.+)$/i, 'о'],
        [/^trimite(?:-i)?\s+(?:lui|către)\s+(.+)$/i, 'о', 1]
      ]
    },
    bg: {
      чат: ['отвори чата с …', 'чат с …'], пиши: ['напиши на …', 'напиши съобщение на …'],
      отправь: ['изпрати', 'изпрати го', 'прати', 'пращай'],
      отмена: ['отказ', 'откажи', 'изтрий', 'не изпращай'],
      раз: ['едно|един|първи|първия|първата', 'две|два|втори|втория|втората', 'три|трети|третия|третата'],
      шаблоны: [
        [/^(?:(?:отвори|покажи)\s+)?(?:чата?|разговора?)\s+с(?:ъс)?\s+(.+)$/i, 'к'],
        [/^(?:напиши|изпрати|прати)\s+съобщение\s+(?:на|до)\s+(.+)$/i, 'о'],
        [/^(?:напиши|пиши)\s+(?:на\s+|до\s+)?(.+)$/i, 'о'],
        [/^(?:изпрати|прати)\s+(?:на|до)\s+(.+)$/i, 'о', 1]
      ]
    },
    el: {
      чат: ['άνοιξε τη συνομιλία με …', 'συνομιλία με …'], пиши: ['γράψε στον …', 'στείλε μήνυμα στην …'],
      отправь: ['στείλε', 'στείλε το', 'αποστολή'],
      отмена: ['ακύρωση', 'άκυρο', 'σβήσε', 'ακύρωσε'],
      раз: ['ένα|πρώτος|πρώτη|το πρώτο', 'δύο|δεύτερος|δεύτερη|το δεύτερο', 'τρία|τρίτος|τρίτη|το τρίτο'],
      хвосты: 'ς ν ο α η ε ου ος ας ης',
      шаблоны: [
        [/^(?:(?:άνοιξε|δείξε)\s+)?(?:τη\s+|την\s+|το\s+)?(?:συνομιλία|συζήτηση|τσατ|chat)\s+με\s+(?:τον?\s+|την?\s+)?(.+)$/i, 'к'],
        [/^(?:γράψε|στείλε)\s+(?:ένα\s+)?μήνυμα\s+(?:στ[οη]ν?\s+)?(.+)$/i, 'о'],
        [/^γράψε\s+(?:στ[οη]ν?\s+)?(.+)$/i, 'о'],
        [/^στείλε\s+στ[οη]ν?\s+(.+)$/i, 'о', 1]
      ]
    },
    sv: {
      чат: ['öppna chatten med …', 'chatt med …'], пиши: ['skriv till …', 'skicka meddelande till …'],
      отправь: ['skicka', 'skicka det', 'sänd'],
      отмена: ['avbryt', 'ångra', 'radera'],
      раз: ['ett|en|första|den första', 'två|andra|den andra', 'tre|tredje|den tredje'],
      хвосты: 's',
      шаблоны: [
        [/^(?:(?:öppna|visa)\s+)?(?:chatten|chatt|chat|konversationen)\s+med\s+(.+)$/i, 'к'],
        [/^(?:skriv|skicka)\s+(?:ett\s+)?meddelande\s+till\s+(.+)$/i, 'о'],
        [/^skriv\s+(?:till\s+)?(.+)$/i, 'о'],
        [/^skicka\s+till\s+(.+)$/i, 'о', 1]
      ]
    },
    nb: {
      чат: ['åpne chatten med …', 'chat med …'], пиши: ['skriv til …', 'send melding til …'],
      отправь: ['send', 'send det', 'send den', 'send meldingen'],
      отмена: ['avbryt', 'angre', 'slett'],
      раз: ['en|ett|én|første|den første', 'to|andre|den andre', 'tre|tredje|den tredje'],
      хвосты: 's',
      шаблоны: [
        [/^(?:(?:åpne|vis)\s+)?(?:chatten|chat|samtalen)\s+med\s+(.+)$/i, 'к'],
        [/^(?:skriv|send)\s+(?:en\s+)?melding\s+til\s+(.+)$/i, 'о'],
        [/^skriv\s+(?:til\s+)?(.+)$/i, 'о'],
        [/^send\s+til\s+(.+)$/i, 'о', 1]
      ]
    },
    da: {
      чат: ['åbn chatten med …', 'chat med …'], пиши: ['skriv til …', 'send besked til …'],
      отправь: ['send', 'send det', 'send den', 'send beskeden'],
      отмена: ['annuller', 'fortryd', 'slet'],
      раз: ['en|et|første|den første', 'to|anden|den anden', 'tre|tredje|den tredje'],
      хвосты: 's',
      шаблоны: [
        [/^(?:(?:åbn|vis)\s+)?(?:chatten|chat|samtalen)\s+med\s+(.+)$/i, 'к'],
        [/^(?:skriv|send)\s+(?:en\s+)?besked\s+til\s+(.+)$/i, 'о'],
        [/^skriv\s+(?:til\s+)?(.+)$/i, 'о'],
        [/^send\s+til\s+(.+)$/i, 'о', 1]
      ]
    },
    fi: {
      чат: ['avaa keskustelu …', 'keskustelu …'], пиши: ['kirjoita …', 'lähetä viesti …'],
      отправь: ['lähetä', 'lähetä se', 'lähetä viesti'],
      отмена: ['peruuta', 'peru', 'poista teksti'],
      раз: ['yksi|ensimmäinen', 'kaksi|toinen', 'kolme|kolmas'],
      хвосты: 'lle alle elle ille n an en in',
      шаблоны: [
        [/^(?:avaa|näytä)\s+(?:keskustelu|chatti|chat)\s+(.+?)(?:\s+kanssa)?$/i, 'к'],
        [/^(?:keskustelu|chatti|chat)\s+(.+?)(?:\s+kanssa)?$/i, 'к', 1],
        [/^(?:kirjoita|lähetä)\s+viesti\s+(.+)$/i, 'о'],
        [/^kirjoita\s+(.+)$/i, 'о'],
        [/^lähetä\s+(.+)$/i, 'о', 1]
      ]
    },
    tr: {
      чат: ['… ile sohbeti aç', '… ile sohbet'], пиши: ['… merhaba yaz', 'mesaj yaz …'],
      отправь: ['gönder', 'mesajı gönder', 'yolla'],
      отмена: ['iptal', 'iptal et', 'vazgeç'],
      раз: ['bir|birinci|ilk', 'iki|ikinci', 'üç|üçüncü'],
      хвосты: 'a e ya ye na ne ı i yı yi u ü yla yle la le', потом: true,
      шаблоны: [
        [/^(.+?)\s+ile\s+(?:olan\s+)?(?:sohbet|sohbeti|mesajları|konuşmayı)(?:\s+(?:aç|göster))?$/i, 'к'],
        [/^mesaj\s+(?:yaz|gönder|at)\s+(.+)$/i, 'о'],
        [/^yaz\s+(.+)$/i, 'о'],
        [/^(.+?)\s+(?:diye\s+)?(?:mesaj\s+)?yaz$/i, 'о'],
        [/^(.+?)\s+(?:diye\s+)?(?:mesaj\s+)?(?:gönder|yolla)$/i, 'о', 1]
      ]
    },
    ar: {
      чат: ['افتح المحادثة مع …', 'محادثة مع …'], пиши: ['اكتب إلى …', 'أرسل رسالة إلى …'],
      отправь: ['أرسل', 'ارسل', 'إرسال', 'أرسلها'],
      отмена: ['إلغاء', 'الغاء', 'ألغ', 'امسح'],
      раз: ['واحد|الأول|الأولى', 'اثنان|اثنين|الثاني|الثانية', 'ثلاثة|الثالث|الثالثة'],
      шаблоны: [
        [/^(?:(?:افتح|اعرض)\s+)?(?:ال)?(?:محادثة|محادثه|دردشة|دردشه)\s+مع\s+(.+)$/, 'к'],
        [/^(?:اكتب|أكتب|أرسل|ارسل)\s+رسالة\s+(?:إلى\s+|الى\s+|ل)(.+)$/, 'о'],
        [/^(?:اكتب|أكتب)\s+(?:إلى\s+|الى\s+|ل)?(.+)$/, 'о'],
        [/^(?:أرسل|ارسل)\s+(?:إلى|الى)\s+(.+)$/, 'о', 1]
      ]
    },
    hi: {
      чат: ['… के साथ चैट खोलो', '… के साथ चैट'], пиши: ['… को नमस्ते लिखो', '… को मैसेज भेजो'],
      отправь: ['भेजो', 'भेजें', 'भेज दो', 'सेंड करो'],
      отмена: ['रद्द करो', 'रद्द करें', 'कैंसिल', 'मिटाओ'],
      раз: ['एक|पहला|पहली', 'दो|दूसरा|दूसरी', 'तीन|तीसरा|तीसरी'], потом: true,
      шаблоны: [
        [/^(.+?)\s+के\s+साथ\s+(?:चैट|बातचीत)(?:\s+(?:खोलो|खोलें|खोल दो|दिखाओ))?$/, 'к'],
        [/^(.+?)\s+को\s+(?:मैसेज|संदेश)\s+(?:भेजो|भेजें|लिखो|लिखें|करो)(?:\s+(?:कि\s+)?(.+))?$/, 'кт'],
        [/^(.+?)\s+को\s+(.+?)\s+(?:लिखो|लिखें|लिख दो)$/, 'кт'],
        [/^(.+?)\s+को\s+(.+?)\s+(?:भेजो|भेजें|भेज दो)$/, 'кт', 1],
        [/^(.+?)\s+(?:लिखो|लिखें|लिख दो)$/, 'т', 1]
      ]
    },
    vi: {
      чат: ['mở trò chuyện với …', 'trò chuyện với …'], пиши: ['viết cho …', 'nhắn cho …'],
      отправь: ['gửi', 'gửi đi', 'gửi tin nhắn'],
      отмена: ['hủy', 'huỷ', 'hủy bỏ', 'xóa đi', 'đừng gửi'],
      раз: ['một|thứ nhất|đầu tiên', 'hai|thứ hai', 'ba|thứ ba'],
      шаблоны: [
        [/^(?:mở\s+)?(?:cuộc\s+)?(?:trò chuyện|chat|tin nhắn)\s+với\s+(.+)$/i, 'к'],
        [/^(?:gửi|viết|nhắn)\s+tin(?:\s+nhắn)?\s+cho\s+(.+)$/i, 'о'],
        [/^(?:viết|nhắn)\s+(?:cho\s+)?(.+)$/i, 'о'],
        [/^gửi\s+cho\s+(.+)$/i, 'о', 1]
      ]
    },
    id: {
      чат: ['buka chat dengan …', 'chat dengan …'], пиши: ['tulis ke …', 'kirim pesan ke …'],
      отправь: ['kirim', 'kirimkan', 'kirim pesan'],
      отмена: ['batal', 'batalkan', 'hapus teks', 'jangan kirim'],
      раз: ['satu|pertama|yang pertama', 'dua|kedua|yang kedua', 'tiga|ketiga|yang ketiga'],
      шаблоны: [
        [/^(?:(?:buka|tampilkan)\s+)?(?:chat|obrolan|percakapan)\s+(?:dengan|sama)\s+(.+)$/i, 'к'],
        [/^(?:kirim|tulis)\s+pesan\s+(?:ke|kepada|untuk)\s+(.+)$/i, 'о'],
        [/^tulis\s+(?:ke\s+|kepada\s+|untuk\s+)?(.+)$/i, 'о'],
        [/^kirim\s+(?:ke|kepada)\s+(.+)$/i, 'о', 1]
      ]
    },
    zh: {
      чат: ['打开和…的聊天', '和…的聊天'], пиши: ['给…写你好', '给…发消息'],
      отправь: ['发送', '发出去', '发吧'],
      отмена: ['取消', '删掉', '不要发'],
      раз: ['一|第一个|第一', '二|第二个|第二', '三|第三个|第三'],
      шаблоны: [
        [/^(?:打开|进入|开启)?(?:和|跟|与)\s*(.+?)\s*的?(?:聊天|对话|私聊)$/, 'к'],
        [/^(?:请)?(?:给|向|跟)\s*(.+?)\s*(?:发送?(?:一?[个条])?(?:消息|信息|短信)|写(?:信|消息)?)\s*(?:说|：|:|，|,)?\s*(.*)$/, 'кт'],
        [/^写(?:上|下)?\s*(.+)$/, 'т', 1]
      ]
    },
    zht: {
      чат: ['打開和…的聊天', '和…的聊天'], пиши: ['給…寫你好', '給…發訊息'],
      отправь: ['發送', '傳送', '送出', '发送'],
      отмена: ['取消', '刪掉', '不要傳'],
      раз: ['一|第一個|第一', '二|第二個|第二', '三|第三個|第三'],
      шаблоны: [
        [/^(?:打開|進入|開啟)?(?:和|跟|與)\s*(.+?)\s*的?(?:聊天|對話|私聊)$/, 'к'],
        [/^(?:請)?(?:給|向|跟)\s*(.+?)\s*(?:[發傳]送?(?:一?[個則條])?(?:訊息|消息|簡訊)|寫(?:信|訊息)?)\s*(?:說|：|:|，|,)?\s*(.*)$/, 'кт'],
        [/^寫(?:上|下)?\s*(.+)$/, 'т', 1]
      ]
    },
    ja: {
      чат: ['…とのチャットを開いて', '…とのチャット'], пиши: ['…にこんにちはと書いて', '…にメッセージ'],
      отправь: ['送信', '送信して', '送って'],
      отмена: ['キャンセル', '取り消し', '消して', '取り消して'],
      раз: ['一|一番|一番目|一つ目|最初', '二|二番|二番目|二つ目', '三|三番|三番目|三つ目'], потом: true,
      шаблоны: [
        [/^(.+?)(?:さん|ちゃん|くん|君)?との?\s*(?:チャット|会話|トーク)(?:を?(?:開いて|開く|ひらいて|見せて)(?:ください)?)?$/, 'к'],
        [/^(.+?)(?:さん|ちゃん|くん|君)?[にへ]\s*メッセージ(?:を?(?:送って|書いて|送る))?(?:ください)?\s*[、。:：]?\s*(.*)$/, 'кт'],
        [/^(.+?)(?:さん|ちゃん|くん|君)?[にへ]\s*(.+?)\s*(?:と|って)\s*(?:書いて|送って|伝えて)(?:ください)?$/, 'кт'],
        [/^(.+?)\s*(?:と|って)\s*書いて(?:ください)?$/, 'т', 1]
      ]
    },
    ko: {
      чат: ['…와 채팅 열어줘', '…랑 채팅'], пиши: ['…에게 안녕이라고 써줘', '…에게 메시지 보내줘'],
      отправь: ['보내', '보내줘', '전송', '전송해'],
      отмена: ['취소', '취소해', '지워', '지워줘'],
      раз: ['하나|일번|첫 번째|첫번째', '둘|이번|두 번째|두번째', '셋|삼번|세 번째|세번째'], потом: true,
      шаблоны: [
        [/^(.+?)(?:이랑|랑|하고|와의|과의|와|과)\s*(?:채팅|대화)(?:방)?[을를]?(?:\s*(?:열어\s?줘|열어|열기|보여\s?줘))?$/, 'к'],
        [/^(.+?)(?:에게|한테|께)\s*(?:메시지|문자)[를을]?\s*(?:보내\s?줘|보내|써\s?줘|써)\s*(.*)$/, 'кт'],
        [/^(.+?)(?:에게|한테|께)\s*(.+?)(?:이라고|라고|다고)\s*(?:써\s?줘|써|보내\s?줘|보내|전해\s?줘)$/, 'кт'],
        [/^(.+?)(?:이라고|라고)\s*(?:써\s?줘|써)$/, 'т', 1]
      ]
    }
  };

  /* Группы: [что показать в списке команд — открыть, написать; шаблоны].
     Поля шаблона те же, что выше. */
  var ГРУППЫ = {
    ru: ['открой группу …', 'напиши в группу …', [
      [/^(?:открой|открыть|покажи|зайди в|перейди в)\s+(?:(?:чат|переписку)\s+)?групп[уы]\s+(.+)$/i, 'к'],
      [/^(?:напиши|написать|отправь|отправить|пошли)\s+(?:сообщение\s+)?в\s+(?:чат\s+)?групп[уы]\s+(.+)$/i, 'о']]],
    en: ['open group …', 'write to group …', [
      [/^(?:open|show|go to)\s+(?:the\s+|my\s+)?group\s+(?:called\s+)?(.+)$/i, 'к'],
      [/^(?:write|text|message|send(?:\s+a)?(?:\s+message)?)\s+(?:to\s+|in\s+)?(?:the\s+)?group\s+(.+)$/i, 'о']]],
    uk: ['відкрий групу …', 'напиши в групу …', [
      [/^(?:відкрий|відкрити|покажи|зайди в)\s+(?:чат\s+)?груп[уи]\s+(.+)$/i, 'к'],
      [/^(?:напиши|написати|надішли|відправ)\s+(?:повідомлення\s+)?[ву]\s+групу\s+(.+)$/i, 'о']]],
    de: ['öffne Gruppe …', 'schreib in Gruppe …', [
      [/^(?:öffne|zeige?)\s+(?:die\s+)?gruppe\s+(.+)$/i, 'к'],
      [/^(?:schreibe?|sende|schicke?)\s+(?:eine\s+nachricht\s+)?(?:in|an)\s+(?:die\s+)?gruppe\s+(.+)$/i, 'о']]],
    fr: ['ouvre le groupe …', 'écris dans le groupe …', [
      [/^(?:ouvre|ouvrir|montre)\s+(?:le\s+)?groupe\s+(.+)$/i, 'к'],
      [/^(?:écris|écrire|envoie|envoyer)\s+(?:un\s+message\s+)?(?:dans\s+le|au|dans)\s+groupe\s+(.+)$/i, 'о']]],
    es: ['abre el grupo …', 'escribe en el grupo …', [
      [/^(?:abre|abrir|muestra)\s+(?:el\s+)?grupo\s+(.+)$/i, 'к'],
      [/^(?:escribe|escribir|envía|manda)\s+(?:un\s+mensaje\s+)?(?:en|al|a)\s+(?:el\s+)?grupo\s+(.+)$/i, 'о']]],
    pt: ['abre o grupo …', 'escreve no grupo …', [
      [/^(?:abre|abra|abrir|mostra)\s+(?:o\s+)?grupo\s+(.+)$/i, 'к'],
      [/^(?:escreve|escreva|escrever|envia|envie|manda|mande)\s+(?:uma\s+)?(?:mensagem\s+)?(?:no|para o|pro|ao)\s+grupo\s+(.+)$/i, 'о']]],
    it: ['apri il gruppo …', 'scrivi nel gruppo …', [
      [/^(?:apri|aprire|mostra)\s+(?:il\s+)?gruppo\s+(.+)$/i, 'к'],
      [/^(?:scrivi|scrivere|manda|invia)\s+(?:un\s+messaggio\s+)?(?:nel|al)\s+gruppo\s+(.+)$/i, 'о']]],
    nl: ['open groep …', 'schrijf in groep …', [
      [/^(?:open|toon)\s+(?:de\s+)?groep\s+(.+)$/i, 'к'],
      [/^(?:schrijf|stuur)\s+(?:een\s+bericht\s+)?(?:in|aan|naar)\s+(?:de\s+)?groep\s+(.+)$/i, 'о']]],
    pl: ['otwórz grupę …', 'napisz do grupy …', [
      [/^(?:otwórz|pokaż)\s+grupę\s+(.+)$/i, 'к'],
      [/^(?:napisz|wyślij)\s+(?:wiadomość\s+)?(?:do|na)\s+grup[yę]\s+(.+)$/i, 'о'],
      [/^napisz\s+w\s+grupie\s+(.+)$/i, 'о']]],
    cs: ['otevři skupinu …', 'napiš do skupiny …', [
      [/^(?:otevři|otevřít|ukaž)\s+skupinu\s+(.+)$/i, 'к'],
      [/^(?:napiš|napsat|pošli|odešli)\s+(?:zprávu\s+)?do\s+skupiny\s+(.+)$/i, 'о']]],
    hu: ['nyisd meg a csoportot …', 'írj a csoportba …', [
      [/^(?:nyisd meg|mutasd)\s+a(?:z)?\s+(.+?)\s+csoportot$/i, 'к'],
      [/^(?:nyisd meg|mutasd)\s+(?:a\s+)?csoportot\s+(.+)$/i, 'к'],
      [/^(?:írj|írd|küldj)\s+(?:üzenetet\s+)?a\s+csoportba\s+(.+)$/i, 'о'],
      [/^(?:írj|írd|küldj)\s+(?:üzenetet\s+)?a(?:z)?\s+(.+?)\s+csoportba\s+(.+)$/i, 'кт']]],
    ro: ['deschide grupul …', 'scrie în grupul …', [
      [/^(?:deschide|arată)\s+grupul\s+(.+)$/i, 'к'],
      [/^(?:scrie|trimite)\s+(?:un\s+)?(?:mesaj\s+)?(?:în|in|la|către)\s+grupul\s+(.+)$/i, 'о']]],
    bg: ['отвори група …', 'напиши в група …', [
      [/^(?:отвори|покажи)\s+група(?:та)?\s+(.+)$/i, 'к'],
      [/^(?:напиши|пиши|изпрати|прати)\s+(?:съобщение\s+)?(?:в(?:ъв)?|до|на)\s+група(?:та)?\s+(.+)$/i, 'о']]],
    el: ['άνοιξε την ομάδα …', 'γράψε στην ομάδα …', [
      [/^(?:άνοιξε|δείξε)\s+(?:την?\s+)?ομάδα\s+(.+)$/i, 'к'],
      [/^(?:γράψε|στείλε)\s+(?:ένα\s+)?(?:μήνυμα\s+)?στην?\s+ομάδα\s+(.+)$/i, 'о']]],
    sv: ['öppna gruppen …', 'skriv i gruppen …', [
      [/^(?:öppna|visa)\s+grupp(?:en)?\s+(.+)$/i, 'к'],
      [/^(?:skriv|skicka)\s+(?:ett\s+)?(?:meddelande\s+)?(?:i|till)\s+grupp(?:en)?\s+(.+)$/i, 'о']]],
    nb: ['åpne gruppen …', 'skriv i gruppen …', [
      [/^(?:åpne|vis)\s+grupp(?:en|a|e)\s+(.+)$/i, 'к'],
      [/^(?:skriv|send)\s+(?:en\s+)?(?:melding\s+)?(?:i|til)\s+grupp(?:en|a|e)\s+(.+)$/i, 'о']]],
    da: ['åbn gruppen …', 'skriv i gruppen …', [
      [/^(?:åbn|vis)\s+gruppen?\s+(.+)$/i, 'к'],
      [/^(?:skriv|send)\s+(?:en\s+)?(?:besked\s+)?(?:i|til)\s+gruppen?\s+(.+)$/i, 'о']]],
    fi: ['avaa ryhmä …', 'kirjoita ryhmään …', [
      [/^(?:avaa|näytä)\s+ryhmä\s+(.+)$/i, 'к'],
      [/^(?:kirjoita|lähetä)\s+(?:viesti\s+)?ryhmään\s+(.+)$/i, 'о']]],
    tr: ['… grubunu aç', '… grubuna merhaba yaz', [
      [/^(.+?)\s+grubunu\s+(?:aç|göster)$/i, 'к'],
      [/^(.+?)\s+grubuna\s+(.+?)\s+(?:diye\s+)?(?:yaz|gönder)$/i, 'кт']]],
    ar: ['افتح مجموعة …', 'اكتب في مجموعة …', [
      [/^(?:افتح|اعرض)\s+(?:ال)?مجموع[ةه]\s+(.+)$/, 'к'],
      [/^(?:اكتب|أكتب|أرسل|ارسل)\s+(?:رسالة\s+)?(?:في|إلى|الى)\s+(?:ال)?مجموع[ةه]\s+(.+)$/, 'о']]],
    hi: ['… ग्रुप खोलो', '… ग्रुप में नमस्ते लिखो', [
      [/^(.+?)\s+(?:ग्रुप|समूह)\s+(?:खोलो|खोलें|खोल दो|दिखाओ)$/, 'к'],
      [/^(.+?)\s+(?:ग्रुप|समूह)\s+(?:में|को)\s+(.+?)\s+(?:लिखो|लिखें|लिख दो|भेजो|भेजें)$/, 'кт']]],
    vi: ['mở nhóm …', 'viết vào nhóm …', [
      [/^(?:mở|xem)\s+nhóm\s+(.+)$/i, 'к'],
      [/^(?:viết|nhắn|gửi)\s+(?:tin\s+)?(?:nhắn\s+)?(?:vào|cho|trong)\s+nhóm\s+(.+)$/i, 'о']]],
    id: ['buka grup …', 'tulis di grup …', [
      [/^(?:buka|tampilkan)\s+grup\s+(.+)$/i, 'к'],
      [/^(?:tulis|kirim)\s+(?:pesan\s+)?(?:di|ke)\s+grup\s+(.+)$/i, 'о']]],
    zh: ['打开群组…', '在群组…写你好', [
      [/^(?:打开|进入)\s*群[组聊]?\s*((?![组聊]$).+)$/, 'к'],
      [/^(?:打开|进入)\s*(.+?)\s*群[组聊]?$/, 'к'],
      [/^(?:在|给|往)\s*群[组聊]?\s*(\S+?)\s*(?:里|中)?\s*(?:写|发送?(?:消息|信息)?)\s*(.+)$/, 'кт'],
      [/^(?:在|给|往)\s*(.+?)\s*群[组聊]?\s*(?:里|中)?\s*(?:写|发送?(?:消息|信息)?)\s*(.+)$/, 'кт']]],
    zht: ['打開群組…', '在群組…寫你好', [
      [/^(?:打開|進入)\s*群[組聊]?\s*((?![組聊]$).+)$/, 'к'],
      [/^(?:打開|進入)\s*(.+?)\s*群[組聊]?$/, 'к'],
      [/^(?:在|給|往)\s*群[組聊]?\s*(\S+?)\s*(?:裡|裏|中)?\s*(?:寫|[發傳]送?(?:訊息|消息)?)\s*(.+)$/, 'кт'],
      [/^(?:在|給|往)\s*(.+?)\s*群[組聊]?\s*(?:裡|裏|中)?\s*(?:寫|[發傳]送?(?:訊息|消息)?)\s*(.+)$/, 'кт']]],
    ja: ['グループ…を開いて', 'グループ…にこんにちはと書いて', [
      [/^グループ\s*((?!を).+?)\s*を?(?:開いて|開く|ひらいて|見せて)(?:ください)?$/, 'к'],
      [/^(.+?)\s*(?:の)?グループを?(?:開いて|開く|ひらいて|見せて)(?:ください)?$/, 'к'],
      [/^グループ\s*(.+?)\s*[にへ]\s*(.+?)\s*(?:と|って)\s*(?:書いて|送って)(?:ください)?$/, 'кт'],
      [/^(.+?)\s*(?:の)?グループ[にへ]\s*(.+?)\s*(?:と|って)\s*(?:書いて|送って)(?:ください)?$/, 'кт']]],
    ko: ['… 그룹 열어줘', '… 그룹에 안녕이라고 써줘', [
      [/^(.+?)\s*그룹[을를]?\s*(?:열어\s?줘|열어|열기|보여\s?줘)$/, 'к'],
      [/^그룹\s+(.+?)\s*(?:열어\s?줘|열어|열기|보여\s?줘)$/, 'к'],
      [/^(.+?)\s*그룹에\s*(.+?)(?:이라고|라고)\s*(?:써\s?줘|써|보내\s?줘|보내)$/, 'кт']]]
  };
  Object.keys(ГРУППЫ).forEach(function (я) {
    var г = ГРУППЫ[я];
    ЯЗЫК[я].гчат = [г[0]];
    ЯЗЫК[я].гпиши = [г[1]];
    ЯЗЫК[я].шаблоны = г[2].map(function (ш) { return [ш[0], ш[1], 0, true]; }).concat(ЯЗЫК[я].шаблоны);
  });

  /* v=1307 · Правка поля и «Избранное»: [очистить, последнее слово,
     вернуть, что показать для «Избранного», шаблон].
     «(а|б) (в|г)» — все сочетания; первые три идут в список команд. */
  var ПРАВКА = {
    ru: [['очистить текст', 'удалить текст', 'сотри всё', '(очисти|очистить|удали|удалить|сотри|стереть|стери|убери|убрать) (текст|весь текст|всё|поле|сообщение|написанное)', 'сотри', 'стереть', 'очисти', 'очистить'],
      ['удали последнее слово', '(удали|удалить|сотри|стереть|убери|убрать) (последнее слово|слово)'],
      ['верни текст', '(верни|вернуть) (текст|обратно|назад|всё)'],
      'напиши в избранное …', /^(?:напиши|написать|запиши|записать|отправь|отправить|добавь|сохрани)\s+(?:сообщение\s+|заметку\s+)?в\s+(?:избранн\S*|заметки)(?:[\s:,]+(.*))?$/i],
    en: [['clear text', 'delete text', 'erase all', '(clear|delete|erase|remove) (text|the text|all|all text|everything|it all|the message|message|the field)', 'erase', 'clear'],
      ['delete last word', '(delete|erase|remove|clear) (the last word|last word|a word|the word)'],
      ['restore text', '(restore|bring back) (text|the text|it)', 'undo', 'undo that'],
      'write to favorites …', /^(?:write|send|add|save|note)\s+(?:an?\s+)?(?:message\s+|note\s+)?(?:in|to|into)\s+(?:my\s+)?(?:favou?rites|saved(?:\s+messages)?)(?:[\s:,]+(.*))?$/i],
    uk: [['очистити текст', 'видалити текст', 'зітри все', '(очисти|очистити|видали|видалити|зітри|стерти|прибери) (текст|весь текст|все|усе|поле|повідомлення)', 'зітри', 'стерти', 'очисти', 'очистити'],
      ['видали останнє слово', '(видали|видалити|зітри|стерти|прибери) (останнє слово|слово)'],
      ['поверни текст', '(поверни|повернути|верни) (текст|назад|все)'],
      'напиши в обране …', /^(?:напиши|написати|запиши|надішли|відправ|додай|збережи)\s+(?:повідомлення\s+)?(?:в|у|до)\s+(?:обран\S*|збережен\S*|нотатки)(?:[\s:,]+(.*))?$/i],
    de: [['Text löschen', 'lösche den Text', 'alles löschen', '(lösche|lösch|entferne) (text|den text|alles|die nachricht)', '(den text|den ganzen text|nachricht|die nachricht|text) (löschen|entfernen|leeren)', 'alles entfernen', 'löschen'],
      ['letztes Wort löschen', '(lösche|lösch|entferne) (das letzte wort|letztes wort)', 'das letzte wort (löschen|entfernen)', 'letztes wort entfernen'],
      ['Text wiederherstellen', '(den text|text) (wiederherstellen|zurückholen)', 'stell den text wieder her', 'rückgängig', 'rückgängig machen'],
      'schreib in Favoriten …', /^(?:schreibe?|sende|schicke?|speichere?)\s+(?:eine\s+)?(?:nachricht\s+|notiz\s+)?(?:in|an|zu)\s+(?:die\s+|den\s+|meine\s+)?(?:favoriten|gespeicherten?)(?:[\s:,]+(.*))?$/i],
    fr: [['efface le texte', 'supprime le texte', 'efface tout', '(efface|effacer|supprime|supprimer|vide|vider) (le texte|texte|tout|tout le texte|le message|le champ)', 'efface', 'effacer'],
      ['efface le dernier mot', '(efface|effacer|supprime|supprimer|enlève) (le dernier mot|dernier mot)'],
      ['rétablis le texte', '(rétablis|rétablir|restaure|restaurer|remets|remettre) (le texte|texte)'],
      'écris dans les favoris …', /^(?:écris|écrire|envoie|envoyer|ajoute|enregistre)\s+(?:un\s+message\s+|une\s+note\s+)?(?:dans|aux|en)\s+(?:les\s+|mes\s+)?(?:favoris|enregistrés)(?:[\s:,]+(.*))?$/i],
    es: [['borra el texto', 'elimina el texto', 'borra todo', '(borra|borrar|elimina|eliminar|limpia|limpiar) (el texto|texto|todo|todo el texto|el mensaje|el campo)', 'borra', 'borrar'],
      ['borra la última palabra', '(borra|borrar|elimina|eliminar|quita) (la última palabra|última palabra)'],
      ['recupera el texto', '(recupera|recuperar|restaura|restaurar|devuelve) (el texto|texto)', 'deshacer', 'deshaz'],
      'escribe en favoritos …', /^(?:escribe|escribir|envía|enviar|manda|añade|guarda)\s+(?:un\s+mensaje\s+|una\s+nota\s+)?(?:en|a)\s+(?:mis\s+|los\s+)?(?:favoritos|guardados)(?:[\s:,]+(.*))?$/i],
    pt: [['apaga o texto', 'elimina o texto', 'apaga tudo', '(apaga|apagar|apague|elimina|eliminar|exclui|excluir|limpa|limpar|limpe) (o texto|texto|tudo|todo o texto|a mensagem|o campo)', 'apaga', 'apagar'],
      ['apaga a última palavra', '(apaga|apagar|apague|elimina|eliminar|exclui|excluir|tira) (a última palavra|última palavra)'],
      ['recupera o texto', '(recupera|recuperar|restaura|restaurar|devolve) (o texto|texto)', 'desfazer', 'desfaz'],
      'escreve nos favoritos …', /^(?:escreve|escreva|escrever|envia|envie|manda|mande|adiciona|guarda|salva)\s+(?:uma\s+)?(?:mensagem\s+|nota\s+)?(?:nos|para\s+os|em|aos)\s+(?:meus\s+)?(?:favoritos|guardados|salvos)(?:[\s:,]+(.*))?$/i],
    it: [['cancella il testo', 'elimina il testo', 'cancella tutto', '(cancella|cancellare|elimina|eliminare|svuota|pulisci) (il testo|testo|tutto|tutto il testo|il messaggio|il campo)', 'cancella', 'cancellare'],
      ["cancella l'ultima parola", "(cancella|cancellare|elimina|eliminare|togli) (l'ultima parola|ultima parola)"],
      ['ripristina il testo', '(ripristina|ripristinare|recupera|recuperare|rimetti) (il testo|testo)'],
      'scrivi nei preferiti …', /^(?:scrivi|scrivere|invia|manda|aggiungi|salva)\s+(?:un\s+messaggio\s+|una\s+nota\s+)?(?:nei|ai|in|tra\s+i)\s+(?:miei\s+)?(?:preferiti|salvati)(?:[\s:,]+(.*))?$/i],
    nl: [['wis de tekst', 'verwijder de tekst', 'wis alles', '(wis|verwijder) (tekst|de tekst|alles|het bericht|het veld)', '(tekst|de tekst|alles|het bericht) (wissen|verwijderen)', 'wis', 'wissen'],
      ['verwijder het laatste woord', '(wis|verwijder) (het laatste woord|laatste woord)', '(het laatste woord|laatste woord) (wissen|verwijderen)'],
      ['zet de tekst terug', '(tekst|de tekst) (terugzetten|herstellen)', 'herstel de tekst'],
      'schrijf in favorieten …', /^(?:schrijf|stuur|zet|bewaar)\s+(?:een\s+)?(?:bericht\s+|notitie\s+)?(?:in|naar|bij)\s+(?:de\s+|mijn\s+)?(?:favorieten|bewaard(?:e\s+berichten)?)(?:[\s:,]+(.*))?$/i],
    pl: [['wyczyść tekst', 'usuń tekst', 'usuń wszystko', '(wyczyść|wyczyścić|usuń|usunąć|skasuj|skasować|zmaż) (tekst|cały tekst|wszystko|wiadomość|pole)', 'skasuj', 'wyczyść'],
      ['usuń ostatnie słowo', '(usuń|usunąć|skasuj|skasować|zmaż) (ostatnie słowo|słowo)'],
      ['przywróć tekst', '(przywróć|przywrócić) (tekst|wszystko)', 'cofnij'],
      'napisz w ulubionych …', /^(?:napisz|zapisz|wyślij|dodaj)\s+(?:wiadomość\s+|notatkę\s+)?(?:w|do)\s+(?:ulubion\S*|zapisan\S*)(?:[\s:,]+(.*))?$/i],
    cs: [['vymaž text', 'smaž text', 'smaž všechno', '(vymaž|vymazat|smaž|smazat|odstraň) (text|celý text|všechno|vše|zprávu|pole)', 'smaž', 'smazat', 'vymaž', 'vymazat'],
      ['smaž poslední slovo', '(vymaž|vymazat|smaž|smazat|odstraň) (poslední slovo|slovo)'],
      ['vrať text', '(vrať|vrátit|obnov|obnovit) (text|zpět|všechno)'],
      'napiš do oblíbených …', /^(?:napiš|napsat|pošli|odešli|přidej|ulož)\s+(?:zprávu\s+|poznámku\s+)?do\s+(?:oblíben\S*|uložen\S*)(?:[\s:,]+(.*))?$/i],
    hu: [['töröld a szöveget', 'szöveg törlése', 'törölj mindent', '(töröld|törölje|töröld ki) (a szöveget|az egészet|az összeset|az üzenetet|a mezőt)', '(minden|az üzenet) törlése', 'töröld', 'törlés'],
      ['töröld az utolsó szót', 'töröld ki az utolsó szót', 'utolsó szó törlése', 'az utolsó szó törlése'],
      ['állítsd vissza a szöveget', 'szöveg visszaállítása', 'hozd vissza a szöveget', 'visszavonás'],
      'írj a kedvencekbe …', /^(?:írj|írd|írd be|küldj|küldd|mentsd)\s+(?:egy\s+)?(?:üzenetet\s+|jegyzetet\s+)?a\s+(?:kedvencekbe|kedvencekhez|mentettekbe|mentettekhez)(?:[\s:,]+(.*))?$/i],
    ro: [['șterge textul', 'elimină textul', 'șterge tot', '(șterge|sterge|elimină|curăță|golește) (textul|tot|totul|tot textul|mesajul|câmpul)', 'șterge', 'sterge'],
      ['șterge ultimul cuvânt', '(șterge|sterge|elimină) ultimul cuvânt'],
      ['readu textul', '(readu|restaurează|refă) textul'],
      'scrie în favorite …', /^(?:scrie|trimite|adaugă|salvează)\s+(?:un\s+mesaj\s+|o\s+notă\s+)?(?:în|la)\s+(?:favorite|salvate)(?:[\s:,]+(.*))?$/i],
    bg: [['изчисти текста', 'изтрий текста', 'изтрий всичко', '(изчисти|изтрий|премахни) (текста|текст|целия текст|всичко|съобщението|полето)', 'изтрий', 'изчисти'],
      ['изтрий последната дума', '(изтрий|премахни|махни) (последната дума|последна дума|думата)'],
      ['върни текста', 'върни (текст|обратно|всичко)', 'възстанови текста'],
      'напиши в любими …', /^(?:напиши|пиши|запиши|изпрати|прати|добави|запази)\s+(?:съобщение\s+|бележка\s+)?в(?:ъв)?\s+(?:любими(?:те)?|запазени(?:те)?)(?:[\s:,]+(.*))?$/i],
    el: [['σβήσε το κείμενο', 'διάγραψε το κείμενο', 'σβήσε τα όλα', '(σβήσε|διάγραψε|διέγραψε|καθάρισε) (το κείμενο|κείμενο|όλα|τα όλα|όλο το κείμενο|το μήνυμα|το πεδίο)', 'σβήσε', 'καθάρισε', '(διαγραφή|καθαρισμός) κειμένου'],
      ['σβήσε την τελευταία λέξη', '(σβήσε|διάγραψε|διέγραψε|αφαίρεσε) (την τελευταία λέξη|τελευταία λέξη)'],
      ['επανάφερε το κείμενο', '(επανάφερε|φέρε πίσω) (το κείμενο|κείμενο)', 'επαναφορά κειμένου'],
      'γράψε στα αγαπημένα …', /^(?:γράψε|στείλε|πρόσθεσε|αποθήκευσε)\s+(?:ένα\s+μήνυμα\s+|μια\s+σημείωση\s+)?στα\s+(?:αγαπημένα|αποθηκευμένα)(?:[\s:,]+(.*))?$/i],
    sv: [['rensa texten', 'radera texten', 'radera allt', '(rensa|radera|ta bort) (texten|text|allt|hela texten|meddelandet|fältet)', 'radera', 'rensa'],
      ['radera sista ordet', '(radera|ta bort) (sista ordet|det sista ordet|senaste ordet)'],
      ['återställ texten', '(återställ|hämta tillbaka) (texten|text)', 'ta tillbaka texten'],
      'skriv i favoriter …', /^(?:skriv|skicka|spara|lägg)\s+(?:ett\s+meddelande\s+|en\s+anteckning\s+|meddelande\s+)?(?:i|till)\s+(?:mina\s+)?(?:favoriter(?:na)?|sparat|sparade)(?:[\s:,]+(.*))?$/i],
    nb: [['tøm teksten', 'slett teksten', 'slett alt', '(tøm|slett|fjern|visk ut) (teksten|tekst|alt|hele teksten|meldingen|feltet)', 'slett', 'tøm'],
      ['slett siste ord', '(slett|fjern) (siste ord|det siste ordet|siste ordet)'],
      ['gjenopprett teksten', '(gjenopprett|hent tilbake) (teksten|tekst)'],
      'skriv i favoritter …', /^(?:skriv|send|lagre|legg)\s+(?:en\s+)?(?:melding\s+|et\s+notat\s+)?(?:i|til)\s+(?:mine\s+)?(?:favoritter|favorittene|lagrede)(?:[\s:,]+(.*))?$/i],
    da: [['ryd teksten', 'slet teksten', 'slet alt', '(ryd|slet|fjern) (teksten|tekst|alt|hele teksten|beskeden|feltet)', 'slet', 'ryd'],
      ['slet det sidste ord', '(slet|fjern) (sidste ord|det sidste ord)'],
      ['gendan teksten', '(gendan|hent) (teksten|tekst)', 'hent teksten tilbage'],
      'skriv i favoritter …', /^(?:skriv|send|gem|læg)\s+(?:en\s+)?(?:besked\s+|note\s+)?(?:i|til)\s+(?:mine\s+)?(?:favoritter|favoritterne|gemte)(?:[\s:,]+(.*))?$/i],
    fi: [['tyhjennä teksti', 'poista teksti', 'poista kaikki', '(tyhjennä|poista|pyyhi) (teksti|koko teksti|kaikki|viesti|kenttä)', 'tyhjennä', 'pyyhi'],
      ['poista viimeinen sana', '(poista|pyyhi) viimeinen sana'],
      ['palauta teksti', 'palauta (se|kaikki)', 'tuo teksti takaisin'],
      'kirjoita suosikkeihin …', /^(?:kirjoita|lähetä|lisää|tallenna)\s+(?:viesti\s+|muistiinpano\s+)?(?:suosikkeihin|tallennettuihin)(?:[\s:,]+(.*))?$/i],
    tr: [['metni temizle', 'metni sil', 'hepsini sil', '(metni|yazıyı|tüm metni|hepsini|her şeyi|mesajı) (temizle|sil)', 'temizle', 'sil'],
      ['son kelimeyi sil', '(son kelimeyi|son sözcüğü) (sil|kaldır)'],
      ['metni geri getir', '(metni|yazıyı) (geri getir|geri al|geri yükle)', 'geri al'],
      'favorilere merhaba yaz', /^(?:favorilere|favorilerime|kaydedilenlere)\s+(.+?)\s+(?:diye\s+)?(?:yaz|gönder|ekle|kaydet)$/i],
    ar: [['امسح النص', 'احذف النص', 'امسح الكل', '(امسح|احذف|أزل) (النص|نص|كل النص|الكل|كل شيء|الرسالة)', '(مسح|حذف) (النص|الكل)', 'امسح'],
      ['احذف آخر كلمة', '(امسح|احذف|أزل) (آخر كلمة|اخر كلمة|الكلمة الأخيرة)'],
      ['أعد النص', '(أعد|اعد|أرجع|ارجع|استعد) النص', 'استعادة النص'],
      'اكتب في المفضلة …', /^(?:اكتب|أكتب|أرسل|ارسل|أضف|احفظ)\s+(?:رسالة\s+)?(?:في|إلى|الى)\s+(?:المفضل[ةه]|المحفوظات|المحفوظ)(?:[\s:،,]+(.*))?$/],
    hi: [['टेक्स्ट साफ करो', 'टेक्स्ट मिटाओ', 'सब मिटाओ', '(टेक्स्ट|पाठ|सब|सब कुछ|सारा टेक्स्ट|मैसेज|संदेश) (साफ करो|साफ़ करो|मिटाओ|मिटाएं|मिटा दो|हटाओ|हटा दो|डिलीट करो)', 'मिटाओ', 'मिटा दो', 'साफ करो'],
      ['आखिरी शब्द मिटाओ', '(आखिरी|आख़िरी|अंतिम) शब्द (मिटाओ|मिटा दो|हटाओ|हटा दो|डिलीट करो)'],
      ['टेक्स्ट वापस लाओ', '(टेक्स्ट|पाठ) (वापस लाओ|वापस करो|वापस ला दो)'],
      'पसंदीदा में नमस्ते लिखो', /^(?:पसंदीदा|सहेजे|सेव किए)\s+(?:में|को)\s+(.+?)\s+(?:लिखो|लिखें|लिख दो|भेजो|भेजें|जोड़ो)$/],
    vi: [['xóa văn bản', 'xóa chữ', 'xóa hết', '(xóa|xoá) (văn bản|chữ|nội dung|hết|tất cả|tin nhắn|sạch)', 'xóa đi', 'xoá đi'],
      ['xóa từ cuối', '(xóa|xoá) (từ cuối|từ cuối cùng|chữ cuối)'],
      ['khôi phục văn bản', 'khôi phục (nội dung|chữ)', 'lấy lại văn bản', 'hoàn tác'],
      'viết vào yêu thích …', /^(?:viết|ghi|gửi|thêm|lưu|nhắn)\s+(?:tin nhắn\s+)?(?:vào|cho|đến)\s+(?:mục\s+)?(?:yêu thích|đã lưu)(?:[\s:,]+(.*))?$/i],
    id: [['hapus teks', 'bersihkan teks', 'hapus semua', '(hapus|bersihkan|kosongkan) (teks|teksnya|semua|semuanya|semua teks|pesan|kolom)', 'hapus', 'bersihkan'],
      ['hapus kata terakhir', 'hapus (kata terakhir|satu kata)'],
      ['kembalikan teks', '(kembalikan|pulihkan) (teks|teksnya)'],
      'tulis di favorit …', /^(?:tulis|catat|kirim|tambahkan|simpan)\s+(?:pesan\s+|catatan\s+)?(?:di|ke)\s+(?:favorit|tersimpan)(?:[\s:,]+(.*))?$/i],
    zh: [['清空文字', '删除文字', '全部删除', '(清空|清除|删除|删掉) ?(文字|文本|内容|全部|所有文字|消息|输入框)', '(全部|都)(删掉|清空|清除)', '清空', '删掉'],
      ['删除最后一个词', '(删除|删掉|去掉)最后(一个词|一个字|的词)'],
      ['恢复文字', '(恢复|还原)(文字|文本|内容)', '撤销'],
      '在收藏里写你好', /^(?:请)?(?:在|给|往|向)\s*(?:我的)?收藏(?:夹)?\s*(?:里面|里|中)?\s*(?:写(?:上|下|入)?|发送?(?:消息|信息)?|添加|加上)\s*[：:，,]?\s*(.*)$/],
    zht: [['清空文字', '刪除文字', '全部刪除', '(清空|清除|刪除|刪掉) ?(文字|文本|內容|全部|所有文字|訊息|輸入框)', '(全部|都)(刪掉|清空|清除)', '清空', '刪掉'],
      ['刪除最後一個詞', '(刪除|刪掉|去掉)最後(一個詞|一個字|的詞)'],
      ['恢復文字', '(恢復|還原|復原)(文字|文本|內容)', '復原'],
      '在收藏裡寫你好', /^(?:請)?(?:在|給|往|向)\s*(?:我的)?收藏(?:夾)?\s*(?:裡面|裡|裏|中)?\s*(?:寫(?:上|下|入)?|[發傳]送?(?:訊息|消息)?|添加|加上)\s*[：:，,]?\s*(.*)$/],
    ja: [['テキストを消して', '文字を消して', '全部消して', '(テキスト|文字|文章|全部|すべて|全て|メッセージ)(を|)(消して|消去|消去して|削除|削除して|クリア|クリアして)', '消して', '消去'],
      ['最後の言葉を消して', '最後の(言葉|単語|文字)(を|)(消して|消去して|削除|削除して)'],
      ['テキストを戻して', '(テキスト|文字|文章)を(戻して|元に戻して|復元して)', '元に戻して'],
      'お気に入りにこんにちはと書いて', /^(?:お気に入り|保存済み)[にへ]\s*(.+?)\s*(?:と|って)\s*(?:書いて|送って|入れて|メモして)(?:ください)?$/],
    ko: [['텍스트 지워줘', '글 지워줘', '전부 지워줘', '(텍스트|글|글자|내용|전부|모두|다|메시지) ?(지워|지워줘|지워 줘|삭제|삭제해|삭제해줘|삭제해 줘)', '(텍스트를|글을|내용을|메시지를) ?(지워|지워줘|지워 줘|삭제해|삭제해줘)', '지워', '지워줘', '지워 줘'],
      ['마지막 단어 지워줘', '(마지막|끝) (단어|단어를) ?(지워|지워줘|지워 줘|삭제|삭제해줘|삭제해 줘)'],
      ['텍스트 되돌려줘', '(텍스트|글|내용)(를|을|) ?(되돌려줘|되돌려 줘|되돌려|복구해줘|복구해 줘|복구)', '되돌리기', '되돌려줘'],
      '즐겨찾기에 안녕이라고 써줘', /^(?:즐겨찾기|저장함|저장됨)에\s*(.+?)(?:이라고|라고)\s*(?:써\s?줘|써|적어\s?줘|적어|보내\s?줘|보내)$/]
  };
  function сочетания(ф) {
    var м = /\(([^)]*)\)/.exec(ф);
    if (!м) return [ф];
    var вон = [];
    м[1].split('|').forEach(function (в) {
      вон = вон.concat(сочетания(ф.slice(0, м.index) + в + ф.slice(м.index + м[0].length)));
    });
    return вон;
  }
  Object.keys(ПРАВКА).forEach(function (я) {
    var п = ПРАВКА[я], н = ЯЗЫК[я];
    ['очисти', 'слово', 'верни'].forEach(function (что, и) {
      н[что] = [].concat.apply([], п[и].map(сочетания));
    });
    н.изб = [п[3]];
    н.шаблоны.unshift([п[4], 'т', 0, false, true]);
  });

  /* ═════════════════════════════════════════════════════════════════════
     ИМЕНА: ЛАТИНИЦА, ОКОНЧАНИЯ, ПОХОЖЕСТЬ
     ═════════════════════════════════════════════════════════════════════ */
  var БУКВЫ = {};
  ('а a|б b|в v|г g|д d|е e|ё e|ж zh|з z|и i|й i|к k|л l|м m|н n|о o|п p|р r|с s|т t|у u|ф f|'
  + 'х h|ц ts|ч ch|ш sh|щ sh|ъ |ы i|ь |э e|ю iu|я ia|і i|ї i|є e|ґ g|'
  + 'α a|β v|γ g|δ d|ε e|ζ z|η i|θ th|ι i|κ k|λ l|μ m|ν n|ξ ks|ο o|π p|ρ r|σ s|ς s|τ t|υ i|φ f|χ h|ψ ps|ω o|'
  + 'ł l|ı i|ø o|đ d|ß ss|æ e|œ e|ð d|þ th').split('|').forEach(function (п) {
    var и = п.split(' ');
    БУКВЫ[и[0]] = и[1] || '';
  });

  function латиницей(с) {
    с = String(с || '').toLowerCase();
    /* Польское «sz/cz/rz», чешское «š/č/ž», турецкое «ş/ç», немецкое
       «sch», французское «ch» в именах звучат как наши «ш» и «ч». */
    с = с.replace(/š|ş|ș|ś/g, 'sh').replace(/č|ç|ć/g, 'ch').replace(/ž|ż|ź/g, 'zh').replace(/ř/g, 'r');
    if (с.normalize) с = с.normalize('NFD').replace(/[\u0300-\u036f]/g, function (з) {
      return з === '\u0306' || з === '\u0308' ? з : '';
    }).normalize('NFC');
    var вон = '';
    for (var i = 0; i < с.length; i++) {
      var б = с.charAt(i);
      вон += Object.prototype.hasOwnProperty.call(БУКВЫ, б) ? БУКВЫ[б] : б;
    }
    if (вон.normalize) вон = вон.normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
    /* «ч» и «ш» считаем одним звуком: французское Macha — это Маша. */
    return вон.replace(/sch|sz|sj|tch|cz|ch/g, 'sh').replace(/kh/g, 'h')
      .replace(/ph/g, 'f').replace(/ck/g, 'k').replace(/c(?!h)/g, 'k').replace(/x/g, 'ks')
      .replace(/w/g, 'v').replace(/y|j/g, 'i').replace(/q/g, 'k')
      .replace(/(.)\1+/g, '$1');
  }

  /* ── ЗВУЧАНИЕ ──
     Одно имя разным письмом пишут по-разному, а согласные в нём те же:
     Богдан — Bohdan, Евгений — Yevhen, ボグダン — Bogdan. Ключ — первый звук
     и дальше согласные. Слишком короткий ключ (Джон, Анна) сверяем с
     гласными. У латиницы чтений бывает несколько, поэтому ключей тоже. */
  var ЗВУКИ = {};
  ('а a|б b|в v|г h|ґ h|д d|е e|ё a|є e|ж J|з z|и i|й i|і i|ї i|к k|л l|м m|н n|о o|п p|р r|с s|т t|у u|'
  + 'ф f|х h|ц s|ч S|ш S|щ S|ъ |ы i|ь |э e|ю u|я a|'
  + 'α a|β v|γ h|δ d|ε e|ζ z|η i|θ t|ι i|κ k|λ l|μ m|ν n|ξ ks|ο o|π p|ρ r|σ s|ς s|τ t|υ i|φ f|χ h|ψ ps|ω o|'
  + 'ا a|أ a|إ i|آ a|ى a|ة a|ء |ئ i|ؤ u|ب b|پ b|ت t|ث t|ج J|چ S|ح h|خ h|د d|ذ d|ر r|ز z|س s|ش S|ص s|ض d|ط t|ظ z|'
  + 'ع a|غ h|ف f|ڤ v|ق k|ك k|گ h|ل l|م m|ن n|ه h|و u|ي i|'
  + 'अ a|आ a|इ i|ई i|उ u|ऊ u|ए e|ऐ e|ओ o|औ o|ऑ o|ा a|ि i|ी i|ु u|ू u|े e|ै e|ो o|ौ o|ॉ o|ं n|ँ n|़ |् |ः |'
  + 'क k|ख k|ग h|घ h|ङ n|च S|छ S|ज J|झ J|ञ n|ट t|ठ t|ड d|ढ d|ण n|त t|थ t|द d|ध d|न n|प p|फ f|ब b|भ b|म m|'
  + 'य i|र r|ल l|व v|श S|ष S|स s|ह h|'
  + 'ア a|イ i|ウ u|エ e|オ o|ァ a|ィ i|ゥ u|ェ e|ォ o|ャ a|ュ u|ョ o|ッ |ー |ヴ v|カ ka|キ ki|ク ku|ケ ke|コ ko|'
  + 'ガ ha|ギ hi|グ hu|ゲ he|ゴ ho|サ sa|シ Si|ス su|セ se|ソ so|ザ za|ジ Ji|ズ zu|ゼ ze|ゾ zo|タ ta|チ Si|ツ su|テ te|ト to|'
  + 'ダ da|ヂ Ji|ヅ zu|デ de|ド do|ナ na|ニ ni|ヌ nu|ネ ne|ノ no|ハ ha|ヒ hi|フ fu|ヘ he|ホ ho|バ ba|ビ bi|ブ bu|ベ be|ボ bo|'
  + 'パ pa|ピ pi|プ pu|ペ pe|ポ po|マ ma|ミ mi|ム mu|メ me|モ mo|ヤ a|ユ u|ヨ o|ラ ra|リ ri|ル ru|レ re|ロ ro|ワ va|ン n')
    .split('|').forEach(function (п) { var и = п.split(' '); ЗВУКИ[и[0]] = и[1] || ''; });
  /* Корейский слог раскладывается на буквы арифметикой. */
  var КО_НАЧ = 'h k n d d r m b p s s  J J S k t p h'.split(' ');
  var КО_ГЛ = 'a e a e o e o e o a e e o u o e i u i i i'.split(' ');
  var КО_КОН = ' k k k n n n d l l l l l l l l m p p t t n t t k t p t'.split(' ');

  function буквамиЗвука(с) {
    var вон = '';
    for (var i = 0; i < с.length; i++) {
      var б = с.charAt(i), н = с.charCodeAt(i);
      if (н >= 0xAC00 && н <= 0xD7A3) {
        н -= 0xAC00;
        вон += (КО_НАЧ[Math.floor(н / 588)] || '') + (КО_ГЛ[Math.floor(н % 588 / 28)] || '') + (КО_КОН[н % 28] || '');
        continue;
      }
      if (н >= 0x3041 && н <= 0x3096) б = String.fromCharCode(н + 0x60);   /* хирагана — той же таблицей */
      вон += Object.prototype.hasOwnProperty.call(ЗВУКИ, б) ? ЗВУКИ[б] : б;
    }
    return вон;
  }
  var ЛАТИНСКОЕ = /[a-z]/;

  function созвучия(с) {
    с = String(с || '').toLowerCase();
    var ряд;
    if (ЛАТИНСКОЕ.test(с)) {
      с = с.replace(/[šşșś]/g, 'sh').replace(/[čçć]/g, 'tch').replace(/[žżź]/g, 'J').replace(/ł/g, 'l').replace(/ß/g, 'ss');
      if (с.normalize) с = с.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      с = с.replace(/ı/g, 'i').replace(/sch|sh|tch|cz|sz/g, 'S').replace(/zh|dj|dz/g, 'J')
        .replace(/kh|gh/g, 'h').replace(/ph/g, 'f').replace(/th/g, 't').replace(/ck|q/g, 'k').replace(/x/g, 'ks').replace(/w/g, 'v');
      ряд = [с];
      /* У латиницы чтений несколько: Charlie — Chris, Jan — John,
         George — Greta, Bohdan — John («h» немая). */
      [[/ch/g, 'S', 'k'], [/j/g, 'J', 'i'], [/g(?=[eiy])/g, 'h', 'J'], [/h(?![aeiouy])/g, 'h', '']].forEach(function (з) {
        var дальше = [];
        ряд.forEach(function (в) {
          var а = в.replace(з[0], з[1]), б = в.replace(з[0], з[2]);
          дальше.push(а);
          if (б !== а) дальше.push(б);
        });
        ряд = дальше;
      });
      ряд = ряд.map(function (в) { return в.replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/g/g, 'h').replace(/y/g, 'i'); });
    } else {
      ряд = [буквамиЗвука((с.normalize ? с.normalize('NFD').replace(/\u0301/g, '').normalize('NFC') : с).replace(/дж|дз|ντζ|τζ/g, 'J')
        .replace(/μπ/g, 'b').replace(/ντ/g, 'd').replace(/γκ/g, 'h').replace(/кс/g, 'ks'))];
    }
    var вон = {};
    ряд.forEach(function (в) {
      в = в.replace(/(.)\1+/g, '$1').replace(/^i(?=[aeou])/, '').replace(/([JS])i(?=[aou])/g, '$1');
      if (!/^[a-zJS]+$/.test(в)) return;
      var ключ = (в.charAt(0) === 'o' ? 'a' : в.charAt(0)) + в.slice(1).replace(/[aeiou]/g, '');
      if (ключ.length >= 3) вон[ключ] = 1;
      else if (в.length >= 3) вон['=' + в.replace(/o/g, 'a').replace(/[ey]/g, 'i').replace(/(.)\1+/g, '$1')] = 1;
    });
    return вон;
  }
  function созвучны(а, б) {
    for (var к in а) if (б[к]) return true;
    return false;
  }

  /* Слова имени: «Маша Иванова 🌸» → маша, иванова; «masha_2005» →
     masha, 2005. Эмодзи и знаки сюда не попадают. */
  var СЛОВО;
  try { СЛОВО = new RegExp('[\\p{L}\\p{M}\\p{N}]+', 'gu'); }
  catch (е) { СЛОВО = /[^\s.,!?;:@_\-()\[\]"«»'’]+/g; }
  function слова(с) {
    с = String(с || '');
    /* «𝓑𝓸𝓱𝓭𝓪𝓷» и «Ｂｏｈｄａｎ» — те же обычные буквы, только нарядные. */
    if (с.normalize) с = с.normalize('NFKC');
    return (с.replace(/([^\d\s_.\-])(\d)/g, '$1 $2')
      .replace(/([a-zа-яё]{2})([A-ZА-ЯЁ][a-zа-яё])/g, '$1 $2').match(СЛОВО)) || [];
  }

  /* Все виды слова без окончания, латиницей. Имя в профиле стоит в
     именительном падеже, у него снимаем только гласную на конце; у
     сказанного — окончания языка. */
  var ИМЕНИТ = 'а я ь й о е и ия ий ый ой ая a o e y'.split(' ');
  function основы(с, хвосты) {
    с = String(с || '').toLowerCase().replace(/ё/g, 'е');
    var вон = {}, длина = с.length <= 4 ? 2 : 3;
    вон[латиницей(с)] = 1;
    хвосты.forEach(function (х) {
      if (!х || с.length - х.length < длина) return;
      if (с.slice(-х.length) !== х) return;
      var о = латиницей(с.slice(0, -х.length));
      if (о.length >= 2) вон[о] = 1;
    });
    return вон;
  }

  /* Полное и короткое — один человек: «напиши Саше», а записан Alexander.
     Ключи — основы латиницей, как их даёт основы(). */
  var ОДНОИМ = {}, РЯД = [];
  ['саша шура александр александра alexander alexandra alex sasha', 'маша мария мари maria mary',
   'дима дмитрий dmitry dmitri', 'катя екатерина kate katya ekaterina', 'настя анастасия anastasia',
   'лена елена elena helen', 'миша михаил michael mikhail', 'коля николай nikolay nicholas',
   'ваня иван ivan', 'женя евгений евгения eugene evgeny', 'лёша леша алексей alexey',
   'серёжа сережа сергей sergey sergei', 'наташа наталья наталия natalia natalie',
   'таня татьяна tatiana', 'оля ольга olga', 'юля юлия julia yulia', 'вова володя владимир vladimir',
   'паша павел paul pavel', 'петя пётр петр peter', 'андрей андрюша andrew andrey',
   'аня анна anna ann', 'даша дарья daria', 'ира ирина irina', 'света светлана svetlana',
   'ксюша ксения ksenia', 'дэн ден денис даниил данил daniel denis dan den',
   'костя константин konstantin', 'вика виктория victoria', 'лиза елизавета elizabeth',
   'рома роман roman', 'толя анатолий anatoly', 'юра юрий yuri', 'гриша григорий grigory',
   'богдан bohdan bogdan', 'николай mykola микола', 'михаил mykhailo', 'катя kateryna', 'елена olena',
   'mike michael майк майкл', 'nick nicholas ник николас', 'tom thomas том томас', 'bob robert боб роберт',
   'bill william билл уильям', 'john джон', 'james джеймс', 'emily эмили', 'chloe хлоя', 'george джордж', 'jack джек'
  ].forEach(function (ряд, н) {
    ряд.split(' ').forEach(function (и) {
      var о = основы(и, ИМЕНИТ);
      var номер = 0, к;
      /* Имя уже есть в ряду выше («mykola» к «николай») — ряд тот же. */
      if (РЯД[н] === undefined) { for (к in о) номер = номер || ОДНОИМ[к] || 0; РЯД[н] = номер || н + 1; }
      for (к in о) if (к.length >= 3 && !ОДНОИМ[к]) ОДНОИМ[к] = РЯД[н];
    });
  });

  function расстояние(а, б) {
    if (Math.abs(а.length - б.length) > 2) return 9;
    var ряд = [], i, j;
    for (j = 0; j <= б.length; j++) ряд[j] = j;
    for (i = 1; i <= а.length; i++) {
      var угол = ряд[0];
      ряд[0] = i;
      for (j = 1; j <= б.length; j++) {
        var было = ряд[j];
        ряд[j] = Math.min(ряд[j] + 1, ряд[j - 1] + 1, угол + (а.charAt(i - 1) === б.charAt(j - 1) ? 0 : 1));
        угол = было;
      }
    }
    return ряд[б.length];
  }

  /* 2 — то самое слово, 1.5 — то же имя иначе (Саша — Александр),
     1 — похоже, 0 — мимо. */
  function сличить(сказано, вИмени, хвосты) {
    var а = основы(сказано, хвосты), б = основы(вИмени, ИМЕНИТ), к;
    for (к in а) if (б[к]) return 2;
    for (к in а) if (ОДНОИМ[к]) for (var д in б) if (ОДНОИМ[д] === ОДНОИМ[к]) return 1.5;
    /* Разным письмом или латиницей — по звучанию. Два русских имени так не
       сверяем: «Марина» и «Марьяна» записаны ясно, это разные люди. */
    if (ЛАТИНСКОЕ.test(вИмени.toLowerCase()) || ЛАТИНСКОЕ.test(String(сказано).toLowerCase())) {
      var звучит = созвучия(вИмени);
      if (созвучны(созвучия(сказано), звучит)) return 1.5;
      for (var х = 0; х < хвосты.length; х++) {
        var о = String(сказано).toLowerCase(), кон = хвосты[х];
        if (кон && о.length - кон.length >= 3 && о.slice(-кон.length) === кон
            && созвучны(созвучия(о.slice(0, -кон.length)), звучит)) return 1.5;
      }
    }
    var у = латиницей(вИмени);
    if (у.length < 3) return 0;
    /* Короткое имя с одной чужой буквой — тоже похоже: «Дэн», «Дан»,
       «дном». Само не откроется, но в списке встанет первым. */
    for (к in а) {
      if (к.length < 2) continue;
      var длиннее = Math.max(к.length, у.length);
      if ((к.length >= 4 && у.indexOf(к) === 0)
          || расстояние(к, у) <= (длиннее >= 7 ? 2 : 1)) return 1;
    }
    return 0;
  }

  /* Насколько человек подходит под сказанные слова: каждое слово должно
     найтись в имени или в нике. Ник, названный раздельно («flower 2»),
     сверяем ещё и слитно. */
  function подходит(человек, сказано, хвосты) {
    var итог = 2, свои = человек.слова.slice();
    if (!сказано.length) return 0;
    for (var i = 0; i < сказано.length; i++) {
      var лучшее = 0, которое = -1;
      for (var j = 0; j < свои.length && лучшее < 2; j++) {
        var к = сличить(сказано[i], свои[j], хвосты);
        if (к > лучшее) { лучшее = к; которое = j; }
      }
      if (которое >= 0) свои.splice(которое, 1);   /* одно слово имени — на одно сказанное */
      итог = Math.min(итог, лучшее);
      if (!итог) break;
    }
    if (итог < 2) {
      var слитно = латиницей(сказано.join(''));
      /* «Андрей и…»: имя кончилось словом раньше, лишнее слово — уже текст. */
      var раньше = латиницей(сказано.slice(0, -1).join(''));
      if (слитно.length >= 3 && раньше !== человек.слитноИмя && раньше !== человек.слитноНик && (слитно === человек.слитноИмя || слитно === человек.слитноНик)) return 2;
    }
    return итог;
  }

  /* ═════════════════════════════════════════════════════════════════════
     СВОИ ЛЮДИ
     ═════════════════════════════════════════════════════════════════════ */
  function ряды(о) {
    if (Array.isArray(о)) return о;
    return (о && (о.items || о.conversations || о.users)) || [];
  }
  function человеком(ч) {
    var ид = Number(ч && (ч.peer_id || ч.user_id || ч.id));
    if (!ид) return null;
    var имя = (CW.имяЧеловека && CW.имяЧеловека(ч)) || '';
    /* v=1300 · Список чатов ника не присылает, и человек без имени
       приходил голым номером. На экране у него стоит «@ник» из склада
       лиц — его и берём, иначе позвать такого голосом нельзя. */
    var знаем = (CW.лица && CW.лица.имя && CW.лица.имя(ид)) || '';
    if (!имя || /^\d+$/.test(имя)) имя = знаем || имя;
    var ник = String(ч.username || '').replace(/^@+/, '');
    if (!имя && !ник) return null;
    return { ид: ид, имя: имя || ('@' + ник), ник: ник,
             слова: слова(имя).concat(слова(ник), знаем && знаем !== имя ? слова(знаем) : []),
             слитноИмя: латиницей(слова(имя).join('')), слитноНик: латиницей(слова(ник).join('')) };
  }

  var ЛЮДИ = null, ЛЮДИ_КОГДА = 0;
  function люди() {
    if (ЛЮДИ && Date.now() - ЛЮДИ_КОГДА < 120000) return ЛЮДИ;
    ЛЮДИ_КОГДА = Date.now();
    /* v=1300 · Из запаса, как сам экран чатов: тогда список есть сразу и
       это ровно те люди, которых видно на экране. Раньше ждали сервер
       восемь секунд, и не успел он — отвечали «такого имени нет». */
    var тихо = function (путь) {
      return CW.спросить(путь, { тихо: true, сроком: 15000, запас: 300 }).catch(function () { return null; });
    };
    var едут = Promise.resolve(CW.кто ? CW.кто() : null).catch(function () { return null; }).then(function (я) {
      я = я || (CW.ясныйЯ && CW.ясныйЯ()) || {};
      return Promise.all([
        /* Чаты — главный список: не ответили — спрашиваем ещё раз. */
        тихо('/dm/inbox').then(function (о) { return о || тихо('/dm/inbox'); }),
        я.id ? тихо('/follow/' + я.id + '/following') : null,
        я.id ? тихо('/follow/' + я.id + '/followers') : null
      ]).then(function (о) {
        /* Не ответил никто — в следующий раз спросим заново. */
        if (!о[0]) ЛЮДИ = null;
        if (!о[0] && !о[1] && !о[2]) throw new Error('нет списка');
        var есть = {}, вон = [];
        о.forEach(function (список) {
          ряды(список).forEach(function (р) {
            var ч = человеком(р);
            if (!ч || есть[ч.ид] || ч.ид === Number(я.id)) return;
            есть[ч.ид] = 1;
            вон.push(ч);
          });
        });
        вон.безЧатов = !о[0];
        return вон;
      });
    });
    едут.catch(function () { ЛЮДИ = null; });
    ЛЮДИ = едут;
    return едут;
  }

  /* Свои группы — тем же списком, что «Мои группы» на экране. */
  var ГРУППЫ_МОИ = null, ГРУППЫ_КОГДА = 0;
  function группы() {
    if (ГРУППЫ_МОИ && Date.now() - ГРУППЫ_КОГДА < 60000) return ГРУППЫ_МОИ;
    ГРУППЫ_КОГДА = Date.now();
    var едут = CW.спросить('/groups/my', { тихо: true, сроком: 15000, запас: 300 })
      .catch(function () { return null; })
      .then(function (о) { return о || CW.спросить('/groups/my', { тихо: true, сроком: 15000 }); })
      .then(function (о) {
        if (!о) throw new Error('нет списка');
        return (Array.isArray(о) ? о : (о.groups || о.items || [])).map(function (г) {
          var имя = String(г.name || '').trim(), сл = слова(имя);
          return имя && { ид: 'г' + г.id, группа: Number(г.id), имя: имя, ник: '', слова: сл,
                          слитноИмя: латиницей(сл.join('')), слитноНик: '' };
        }).filter(Boolean);
      });
    едут.catch(function () { ГРУППЫ_МОИ = null; });
    ГРУППЫ_МОИ = едут;
    return едут;
  }

  /* Имя стоит в начале, сколько в нём слов — неизвестно: «Маше Ивановой
     буду в семь». Пробуем три слова, два, одно; берём самое длинное,
     под которое кто-то подходит точно. Похожих — только если точных нет. */
  function выделить(все, строка, толькоИмя, хвосты) {
    var куски = String(строка).trim().split(/\s+/);
    var похожие = null;
    for (var н = Math.min(4, куски.length); н >= 1; н--) {
      if (толькоИмя && н < куски.length && куски.length <= 4) break;
      var сказано = слова(куски.slice(0, н).join(' ').replace(/['’](\S+)/g, ''));
      if (!сказано.length) continue;
      var точно = [], тёзки = [], около = [];
      все.forEach(function (ч) {
        var к = подходит(ч, сказано, хвосты);
        if (к === 2) точно.push(ч);
        else if (к === 1.5) тёзки.push(ч);
        else if (к) около.push(ч);
      });
      var хвост = куски.slice(н).join(' ');
      if (точно.length || тёзки.length) {
        /* Названа вся группа целиком: «Художники», а рядом «Художники
           Киева» — это первая. Людей-тёзок так не решаем, спрашиваем. */
        var слитно = латиницей(сказано.join('')), целиком = точно.filter(function (ч) {
          return ч.группа && ч.слитноИмя === слитно;
        });
        if (целиком.length === 1) точно = целиком;
        return { люди: точно.length ? точно : тёзки, текст: хвост, точно: true };
      }
      if (около.length) похожие = { люди: около, текст: хвост, точно: false };
    }
    return похожие;
  }

  /* ═════════════════════════════════════════════════════════════════════
     РАЗБОР ФРАЗЫ
     ═════════════════════════════════════════════════════════════════════ */
  function яз() { return CW.голос.короткий(CW.голос.язык()); }
  function наборы() {
    var вон = [], были = {};
    [яз(), 'en', 'ru'].forEach(function (я) {
      if (ЯЗЫК[я] && !были[я]) { были[я] = 1; вон.push(ЯЗЫК[я]); }
    });
    return вон;
  }
  function ровно(с) { return CW.голос.ровно(с).replace(/[,…«»"]/g, '').trim(); }
  function чисто(с) {
    return String(с || '').replace(/[\u2019\u02bc`´]/g, "'").replace(/\s+/g, ' ').trim();
  }
  function хвосты(н) {
    return (н.хвосты || '').split(' ').concat(ИМЕНИТ);
  }
  function целиком(с, что) {
    var т = ровно(с);
    return наборы().some(function (н) {
      return (н[что] || []).some(function (ф) { return ровно(ф) === т; });
    });
  }

  function разобрать(текст) {
    /* «Напиши: буду в семь» — двоеточие или запятую после первых слов
       ставит распознаватель, шаблону они мешают. */
    var т = чисто(текст).replace(/^(\S+?(?:\s\S+?)?)\s*[:,]\s+/, '$1 ')
      /* Перед латинским именем и предлог бывает латинский: «чат c Bohdan». */
      .replace(/([а-яіїєґ]\s)c(o?)(?=\s)/i, function (в, до, о) { return до + (о ? 'со' : 'с'); }), сп = наборы();
    for (var i = 0; i < сп.length; i++) {
      var ш = сп[i].шаблоны;
      for (var j = 0; j < ш.length; j++) {
        var род = ш[j][1];
        /* Точка в конце — от распознавания. Из имени её убираем, а в
           тексте письма знаки оставляем как есть. */
        var без = т.replace(/[\s.!?。！？…]+$/, '');
        var м = ш[j][0].exec(род === 'о' || ш[j][4] ? т : без) || ш[j][0].exec(без);
        if (!м) continue;
        return { имя: род === 'т' ? '' : м[1], текст: род === 'т' ? (м[1] || '') : (м[2] || ''),
                 чат: род === 'к', слитно: род === 'о', толькоТекст: род === 'т',
                 слабый: !!ш[j][2], группа: !!ш[j][3], избранное: !!ш[j][4], набор: сп[i] };
      }
    }
    return null;
  }

  /* ═════════════════════════════════════════════════════════════════════
     ПОЛЕ ОТКРЫТОЙ ПЕРЕПИСКИ

     Окно переписки (windows/dm.html) кладёт себя в CW.письмоЗдесь:
     { кто, e2e, поле, кнопка }, окно группы — { группа, поле, кнопка,
     нельзя() }, «Избранное» — { избранное, поле, кнопка }.
     Нет его — значит переписка не открыта.
     ═════════════════════════════════════════════════════════════════════ */
  var НЕСЁМ = 'cw_письмо-голосом';
  var ПИСАЛИ = null;       /* { было, когда } — что стояло в поле до голоса */

  function здесь() {
    var з = CW.письмоЗдесь;
    return з && з.поле && документ.body.contains(з.поле) ? з : null;
  }
  /* Чья переписка открыта: номер человека или «г12» у группы. */
  function чья(з) { return з.избранное ? 'и' : з.группа ? 'г' + з.группа : String(з.кто); }
  var СЕБЕ = { ид: 'и', избранное: true, имя: 'Избранное' };
  function поставить(з, что) {
    з.поле.value = что;
    if (з.поле.oninput) з.поле.oninput();
    try { з.поле.scrollTop = з.поле.scrollHeight; } catch (е) {}
  }
  /* Группу смотрят и не участники: поле у них спрятано, писать некуда. */
  function нельзя(з) {
    if (!з.нельзя || !з.нельзя()) return false;
    CW.голос.говорить('Писать могут только участники группы');
    return true;
  }
  function вписать(текст) {
    var з = здесь();
    текст = чисто(текст).replace(/^[,:.\-–—\s]+/, '');
    if (!з || !текст) return false;
    if (нельзя(з)) return true;
    var было = з.поле.value;
    if (!ПИСАЛИ || !было.trim()) ПИСАЛИ = { было: было };
    УБРАЛИ = null;
    ПИСАЛИ.когда = Date.now();
    if (!было.trim()) текст = текст.charAt(0).toUpperCase() + текст.slice(1);
    поставить(з, было.trim() ? было.replace(/\s+$/, '') + ' ' + текст : текст);
    var н = ЯЗЫК[яз()] || ЯЗЫК.en;
    CW.голос.говорить(Т.с('Скажи «{слово}», и сообщение уйдёт', { слово: н.отправь[0] }));
    return true;
  }

  function открыть(ч, текст) {
    var з = здесь();
    if (з && чья(з) === String(ч.ид)) {
      if (!вписать(текст)) {
        CW.голос.говорить(ч.избранное ? 'Избранное уже открыто' : ч.группа ? Т.с('Группа уже открыта: {кто}', { кто: ч.имя })
                                   : Т.с('Чат уже открыт: {кто}', { кто: ч.имя }));
      }
      return;
    }
    try {
      if (текст) {
        окно.sessionStorage.setItem(НЕСЁМ, JSON.stringify({ кто: ч.ид, текст: текст, когда: Date.now() }));
      } else окно.sessionStorage.removeItem(НЕСЁМ);
    } catch (е) {}
    if (ч.избранное) {
      CW.голос.говорить('Открываю избранное', function () { CW.уйти(CW.окно('favorites')); });
      return;
    }
    if (ч.группа) {
      CW.голос.говорить(Т.с('Открываю группу: {кто}', { кто: ч.имя }), function () {
        CW.уйти(CW.окно('group') + '?id=' + ч.группа);
      });
      return;
    }
    CW.голос.говорить(Т.с('Открываю чат: {кто}', { кто: ч.имя }), function () {
      CW.уйти(CW.окно('dm') + '?user=' + ч.ид + '&имя=' + encodeURIComponent(ч.имя));
    });
  }

  /* Пришли в переписку с текстом — вписываем. Старше минуты или для
     другого человека — выбрасываем: чужой текст в поле хуже пустого. */
  function донести() {
    var з = здесь(), п = null;
    if (!з) return;
    try {
      п = JSON.parse(окно.sessionStorage.getItem(НЕСЁМ) || 'null');
      окно.sessionStorage.removeItem(НЕСЁМ);
    } catch (е) {}
    if (п && String(п.кто) === чья(з) && !з.e2e && Date.now() - п.когда < 60000) вписать(п.текст);
  }

  function отправить() {
    var з = здесь();
    if (!з || !з.поле.value.trim()) return false;
    if (нельзя(з)) return true;
    if (з.кнопка.disabled) return true;          /* уже уходит */
    ПИСАЛИ = УБРАЛИ = null;
    з.кнопка.click();
    CW.голос.говорить('Отправляю…');
    return true;
  }
  function стереть() {
    var з = здесь();
    /* Поле уже пустое — отправили пальцем, стирать нечего. */
    if (!з || !з.поле.value.trim()) return false;
    /* Набранное только пальцем тоже стираем: общая «отмена» закрыла бы
       переписку вместе с текстом. Вернёт его «верни текст». */
    убрать(з, ПИСАЛИ ? ПИСАЛИ.было : '');
    ПИСАЛИ = null;
    CW.голос.говорить('Текст стёрт, ничего не отправлено');
    return true;
  }

  /* v=1307 · Расслышать могли не то, а в поле бывает длинный текст,
     набранный пальцем. Поэтому стёртое помним, пока поле не тронули. */
  var УБРАЛИ = null;       /* { было, стало, когда } */
  function убрать(з, стало) {
    var т = з.поле.value;
    /* Убирают слово за словом — «верни» отдаёт всё сразу. */
    УБРАЛИ = { было: УБРАЛИ && УБРАЛИ.стало === т ? УБРАЛИ.было : т, стало: стало };
    поставить(з, стало);
  }
  function безСлова(т) {
    т = т.replace(/\s+$/, '');
    var с = /^([\s\S]*\s)?(\S+)$/.exec(т), до = (с && с[1]) || '', сл = (с && с[2]) || '';
    /* Китайский и японский пишут без пробелов: слово находит браузер, а
       где он не умеет, убираем один знак. */
    if (/[\u3040-\u30ff\u3400-\u9fff]/.test(сл)) {
      сл = сл.replace(/[。！？、，.!?,\s]+$/, '');
      var конец = 1;
      try {
        конец = Array.from(new Intl.Segmenter(яз() === 'ja' ? 'ja' : 'zh', { granularity: 'word' }).segment(сл))
          .pop().segment.length;
      } catch (е) {}
      до += сл.slice(0, -конец);
    }
    return до.replace(/\s+$/, '');
  }
  function правка(т) {
    var з = здесь(), слово;
    if (!з) return false;
    if (целиком(т, 'верни')) {
      if (!УБРАЛИ || з.поле.value !== УБРАЛИ.стало) { CW.голос.говорить('Возвращать нечего'); return true; }
      поставить(з, УБРАЛИ.было);
      УБРАЛИ = null;
      CW.голос.говорить('Текст вернулся');
      return true;
    }
    слово = целиком(т, 'слово');
    if (!слово && !целиком(т, 'очисти')) return false;
    if (нельзя(з)) return true;
    if (!з.поле.value.trim()) {
      CW.голос.говорить('Поле пустое. Отправленные сообщения голосом не удаляю');
      return true;
    }
    if (слово) {
      убрать(з, безСлова(з.поле.value));
      CW.голос.говорить('Последнее слово убрано');
      return true;
    }
    ПИСАЛИ = null;
    убрать(з, '');
    CW.голос.говорить('Текст стёрт, ничего не отправлено');
    return true;
  }

  /* ═════════════════════════════════════════════════════════════════════
     ОКНО ВЫБОРА

     Закрывается крестиком, нажатием мимо и словом «отмена».
     ═════════════════════════════════════════════════════════════════════ */
  var ВЫБОР = null;        /* { окно, люди, текст } */

  function выбрать(список, текст, слышно) {
    закрытьВыбор();
    список = список.slice(0, 8);
    var М = CW.модалка({
      имя: 'голос-кому', знак: 'микрофон',
      заголовок: список[0].группа ? Т('Какая группа?') : Т('Кому?'), подзаголовок: слышно
        ? Т('слышу:') + ' «' + слышно + '»' : Т('нажми или назови номер')
    });
    var короб = CW.эл('div', 'переслать-список');
    список.forEach(function (ч, и) {
      var с = CW.эл('button', 'переслать-строка');
      с.type = 'button';
      с.appendChild(CW.кружок(ч.группа ? { группа: ч.группа, значок: '👥' } : { кто: ч.ид }));
      var т = CW.эл('div', 'нм');
      т.innerHTML = '<b>' + (и + 1) + '. ' + CW.безопасно(ч.имя) + '</b>'
        + (ч.ник && ч.имя !== '@' + ч.ник ? '<span>@' + CW.безопасно(ч.ник) + '</span>' : '');
      с.appendChild(т);
      с.onclick = function () { взять(ч); };
      короб.appendChild(с);
    });
    М.тело.appendChild(короб);
    М.открыть();
    ВЫБОР = { окно: М, короб: короб, люди: список, текст: текст };
    CW.голос.говорить(слышно ? 'Точного имени нет. Нажми или скажи номер'
                             : 'Нашлось несколько. Скажи номер');
  }
  function живой() {
    if (ВЫБОР && !(документ.body.contains(ВЫБОР.короб) && ВЫБОР.короб.getClientRects().length)) ВЫБОР = null;
    return ВЫБОР;
  }
  function закрытьВыбор() {
    var в = ВЫБОР;
    ВЫБОР = null;
    if (в) { try { в.окно.убрать(); } catch (е) {} }
  }
  function взять(ч) {
    var текст = ВЫБОР ? ВЫБОР.текст : '';
    закрытьВыбор();
    открыть(ч, текст);
  }
  function номером(т) {
    var цифра = /^(?:№\s*)?(\d)$/.exec(т);
    if (цифра) return Number(цифра[1]);
    var вышло = 0;
    наборы().forEach(function (н) {
      (н.раз || []).forEach(function (сп, и) {
        if (!вышло && сп.split('|').some(function (с) { return ровно(с) === т; })) вышло = и + 1;
      });
    });
    return вышло;
  }

  /* ═════════════════════════════════════════════════════════════════════
     ДЕЛО
     ═════════════════════════════════════════════════════════════════════ */
  function искатьВезде(п, хв) {
    var первое = слова(п.имя.replace(/['’](\S+)/g, ''))[0] || '';
    if (первое.length < 2) return Promise.resolve([]);
    /* Сервер ищет по куску имени: самая короткая основа находит и
       «Маша», и «Машенька»; латиницей — «Masha». */
    var корень = первое.toLowerCase();
    хв.forEach(function (х) {
      var о = первое.toLowerCase();
      if (х && о.length - х.length >= 3 && о.slice(-х.length) === х
          && о.length - х.length < корень.length) корень = о.slice(0, -х.length);
    });
    var запросы = [корень];
    if (латиницей(корень) !== корень) запросы.push(латиницей(корень));
    return Promise.all(запросы.map(function (q) {
      return CW.спросить('/users/search?q=' + encodeURIComponent(q), { тихо: true, сроком: 8000 })
        .catch(function () { return []; });
    })).then(function (о) {
      var есть = {}, вон = [], я = (CW.ясныйЯ && CW.ясныйЯ()) || {};
      о.forEach(function (сп) {
        ряды(сп).forEach(function (р) {
          var ч = человеком(р);
          if (!ч || есть[ч.ид] || ч.ид === Number(я.id)) return;
          if (!подходит(ч, [первое], хв)) return;
          есть[ч.ид] = 1;
          вон.push(ч);
        });
      });
      return вон;
    });
  }

  function вГруппу(п, хв, слышно) {
    группы().then(function (все) {
      if (!все.length) { CW.голос.говорить('Своих групп пока нет'); return; }
      var н = null, из = п;
      [п].concat(п.ещё || []).forEach(function (в) {
        if (н && н.точно) return;
        var нашли = выделить(все, в.имя, !в.слитно, хв);
        if (нашли && (!н || нашли.точно)) { н = нашли; из = в; }
      });
      var т = из.слитно ? (н ? н.текст : слышно) : из.текст;
      if (п.набор.связка) т = т.replace(п.набор.связка, '');
      if (н && н.точно && н.люди.length === 1) { открыть(н.люди[0], т.trim()); return; }
      if (н && н.точно) { выбрать(н.люди, т.trim()); return; }
      var были = {};
      выбрать(((н && н.люди) || []).concat(все).filter(function (г) {
        return были[г.ид] ? false : (были[г.ид] = true);
      }), т.trim(), слышно);
    }).catch(function () { CW.голос.говорить('Список групп не приехал'); });
  }

  function сделать(п, иначе) {
    var з = здесь(), хв = хвосты(п.набор);
    if (п.избранное) { открыть(СЕБЕ, п.текст.trim()); return; }
    if (п.толькоТекст) {
      if (!з || !вписать(п.текст)) иначе();
      return;
    }
    var слышно = чисто(п.имя);
    if (п.группа) { вГруппу(п, хв, слышно); return; }
    люди().then(function (все) {
      /* Первым распознаватель ставит то, в чём уверен, но имя часто
         верное во втором варианте: «дном», а следом «Дэном». */
      var н = null;
      [п].concat(п.ещё || []).forEach(function (в) {
        if (н && н.точно) return;
        var нашли = выделить(все, в.имя, !в.слитно, хв);
        if (!нашли && в.чат && /^[сcsz]\S{3,}/i.test(в.имя)) {
          нашли = выделить(все, в.имя.slice(1), true, хв);   /* «чат сДэном» слитно */
        }
        if (нашли && (!н || нашли.точно)) { н = нашли; н.из = в; }
      });
      var текст = function (хвост) {
        var в = (н && н.из) || п, т = в.слитно ? хвост : в.текст;
        return (п.набор.связка ? т.replace(п.набор.связка, '') : т).trim();
      };
      if (н && н.точно) {
        /* Несколько подходящих, но один из них — тот, чья переписка
           сейчас открыта: пишем ему. */
        var этот = з && !п.чат && н.люди.filter(function (ч) { return String(ч.ид) === чья(з); })[0];
        if (этот || н.люди.length === 1) { открыть(этот || н.люди[0], текст(н.текст)); return; }
        выбрать(н.люди, текст(н.текст));
        return;
      }
      /* «Открой чат Художники»: человека так не зовут, а группа есть. */
      if (п.чат) {
        return группы().catch(function () { return []; }).then(function (свои) {
          var г = выделить(свои, п.имя, true, хв);
          if (г && г.точно && г.люди.length === 1) { открыть(г.люди[0], ''); return; }
          return дальше();
        });
      }
      return дальше();

      function дальше() {
      if (п.слабый && !(н && п.чат)) { иначе(); return; }
      /* В открытой переписке «напиши буду в семь» — это ей. */
      if (з && п.слитно) { вписать(п.имя); return; }
      return (н ? Promise.resolve([]) : искатьВезде(п, хв)).then(function (нашлись) {
        /* v=1301 · Ник в списке чатов не приходит, и друга, названного
           по нику, находит только общий поиск. Он среди своих и один —
           открываем сразу; чужого — только через окно выбора. */
        var свои = нашлись.filter(function (ч) {
          return все.some(function (в) { return в.ид === ч.ид; })
            && подходит(ч, слова(п.слитно ? слышно.split(' ')[0] : слышно), хв) >= 1.5;
        });
        if (свои.length === 1) {
          открыть(свои[0], п.слитно ? текст(слышно.split(' ').slice(1).join(' ')) : текст(''));
          return;
        }
        /* Похожие, потом найденные по площадке, потом последние чаты:
           список переписок сервер отдаёт от свежих к старым. */
        var были = {}, ряд = [];
        ((н && н.люди) || []).slice(0, 5).concat(нашлись.slice(0, 5), все).forEach(function (ч) {
          if (!были[ч.ид]) { были[ч.ид] = 1; ряд.push(ч); }
        });
        /* Чаты не приехали — так и говорим: «такого имени нет» было бы
           неправдой, мы его просто не видели. */
        if (все.безЧатов && !(н || нашлись.length)) { CW.голос.говорить('Список друзей не приехал'); return; }
        if (!ряд.length) { CW.голос.говорить('Среди друзей такого имени нет'); return; }
        /* Имени не нашли вовсе — может, его и не называли: «напиши буду
           в семь». Тогда текстом остаётся всё сказанное. */
        var т = н ? текст(н.текст)
              : !п.слитно ? текст('')
              : нашлись.length ? текст(слышно.split(' ').slice(1).join(' ')) : слышно;
        выбрать(ряд, т, слышно);
      });
      }
    }).catch(function () { CW.голос.говорить('Список друзей не приехал'); });
  }

  /* Главный вход: голос.js отдаёт сюда каждую законченную фразу раньше,
     чем обычным командам. true — фраза наша. «иначе» — что сделать,
     если оказалось, что всё-таки не наша. */
  CW.голос.письмо = {
    целиком: целиком,
    строкаСверху: function () { return !!(здесь() || живой()); },
    услышано: function (текст, иначе, сервером, варианты) {
      var т = ровно(текст);
      if (!т) return false;
      var в = живой();
      if (в) {
        if (целиком(т, 'отмена')) { закрытьВыбор(); return true; }
        var н = номером(т);
        if (н && в.люди[н - 1]) { взять(в.люди[н - 1]); return true; }
        var по = выделить(в.люди, т, true, хвосты(ЯЗЫК[яз()] || ЯЗЫК.en));
        if (по && по.точно && по.люди.length === 1) { взять(по.люди[0]); return true; }
      }
      if (целиком(т, 'отправь')) {
        if (отправить()) return true;
        if (!CW.голос.разобрать(текст)) { CW.голос.говорить('Отправлять пока нечего'); return true; }
        return false;
      }
      if (правка(т)) return true;
      /* Вне переписки это не письмо: иначе «Text löschen» искало бы друга
         по имени Löschen. */
      if (!здесь() && (целиком(т, 'очисти') || целиком(т, 'слово') || целиком(т, 'верни'))) return false;
      if (целиком(т, 'отмена') && стереть()) return true;

      var п = разобрать(текст);
      if (п) {
        /* «Send cube», «отправить запись» — свои команды, они важнее. */
        var к = CW.голос.разобрать(текст);
        if (п.слабый && к && к.к !== 'chat' && к.к !== 'newChat') return false;
        /* Фраза целиком — слова обычной команды: «написать кому». */
        if (к && CW.голос.словаДля(к, яз()).some(function (с) { return ровно(с) === т; })) return false;
        п.ещё = (варианты || []).filter(function (в) { return в !== текст; }).map(разобрать)
          .filter(function (в) { return в && !в.толькоТекст && в.чат === п.чат && в.группа === п.группа; });
        сделать(п, иначе);
        return true;
      }
      /* Серверный слух режет речь на куски по четыре секунды, и длинное
         письмо приходит по частям. Продолжение дописываем. */
      if (сервером && ПИСАЛИ && здесь() && Date.now() - ПИСАЛИ.когда < 9000
          && !CW.голос.разобрать(текст)) return вписать(текст);
      return false;
    },

    /* Догадка на лету: сколько ждать, прежде чем считать её фразой.
       0 — не ждать, обычная команда. «Открой чат» может продолжиться
       именем, а «напиши Маше» — текстом: сразу хватать их нельзя. */
    ждать: function (текст) {
      var т = ровно(текст);
      if (!т) return 0;
      if (целиком(т, 'отправь') || целиком(т, 'отмена')) return 1200;
      if (здесь() && (целиком(т, 'очисти') || целиком(т, 'слово') || целиком(т, 'верни'))) return 1200;
      var п = разобрать(текст);
      if (п) return п.чат ? 1500 : 2500;
      var к = CW.голос.разобрать(текст);
      if (к && (к.к === 'chat' || к.к === 'newChat' || к.к === 'groups')) return 900;
      if (к && (ЯЗЫК[яз()] || {}).потом) return 900;
      return живой() && номером(т) ? 700 : 0;
    }
  };

  /* В список команд — первыми: ради них голос и включают. Разбирает их
     этот файл, поэтому «особая»: общий разбор по словам их не видит. */
  [['msgBack', 'Вернуть стёртый текст', 'верни'], ['msgWord', 'Удалить последнее слово', 'слово'],
   ['msgClear', 'Очистить текст', 'очисти'], ['favWrite', 'Написать в избранное', 'изб'],
   ['msgCancel', 'Стереть сообщение', 'отмена'], ['msgSend', 'Отправить сообщение', 'отправь'],
   ['grpWrite', 'Написать в группу', 'гпиши'], ['grpOpen', 'Открыть группу по имени', 'гчат'],
   ['msgWrite', 'Написать другу', 'пиши'], ['msgChat', 'Открыть чат с другом', 'чат']].forEach(function (к) {
    var сл = {};
    Object.keys(ЯЗЫК).forEach(function (я) {
      /* «Сотри» теперь чистит всё поле: в строке «отмена» его не пишем. */
      сл[я] = ЯЗЫК[я][к[2]].filter(function (ф, и, все) {
        return все.indexOf(ф) === и && (к[2] !== 'отмена' || ЯЗЫК[я].очисти.indexOf(ф) < 0);
      }).slice(0, 3);
    });
    CW.голос.добавить({ к: к[0], раздел: 'Сообщения', имя: к[1], слова: сл,
                        особая: true, первой: true, делать: function () { return ''; } });
  });

  /* Окно переписки могло собраться и раньше нас, и позже. */
  документ.addEventListener('cw-письмо', донести);
  донести();
  if (CW.голос.слушалРаньше()) люди();

  CW.голос.письмо.проверка = { ЯЗЫК: ЯЗЫК, разобрать: разобрать, выделить: выделить, сличить: сличить,
                               человеком: человеком, хвосты: хвосты };
})(window, document);
