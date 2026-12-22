/* ═══════════════════════════════════════════════════════════════════════
   ФОРМЫ, ХОЛСТ И ПОИСК ГОЛОСОМ

   v=1303 · Анни: «надо чтобы так работало в группах, создавать арты,
   маркет и так далее, на всех языках». Привозит этот файл сам голосовой
   помощник (shared/голос.js).

       «название Закат»       вписывает в поле открытого окна
       «описание …», «цена 50», «теги …»
       «срок сутки»           выбирает из выпадающего списка
       «кисть», «слои»        нажимает кнопку с таким названием
       «красный»              цвет на холсте
       «размер 40»            ползунок
       «готово»               главная кнопка окна: выложить, создать
       «отмена»               возвращает поле, как было
       «найди кроссовки»      общий поиск; на маркете — поиск маркета
       «найди кроссовки в маркете»

   ── Почему отдельно от окон ────────────────────────────────────────
   Окон для создания больше десятка, и у каждого свои поля. Учить каждое
   слушать — значит забыть одно. Здесь разбор смотрит на то, что видно:
   подпись поля и название кнопки уже переведены, их и произносят.

   ── Деньги и удаление ──────────────────────────────────────────────
   Работает только в окнах из списка СВОИ. Перевод, вывод, обмен,
   покупка, корзина, подарки и удаление сюда не входят нарочно: их
   подтверждают пальцем. Публикация уходит по отдельному слову, как
   «отправь» в чате, и по нему одному, а не внутри фразы.
   ═══════════════════════════════════════════════════════════════════════ */
(function (окно, документ) {
  'use strict';
  var CW = окно.CW;
  if (!CW || !CW.голос || CW.голос.поля) return;

  /* Поля data-окно у модалок, которые можно вести голосом. */
  var СВОИ = {
    'арт-холст': 1, 'арт-выложить': 1, 'игра-редактор': 1, 'правка-записи': 1,
    'новый-куб': 1, 'новая-группа': 1, 'новая-вещь': 1, 'новый-эфир': 1, 'новый-пост': 1,
    'новый-товар': 1, 'новая-услуга': 1, 'новый-сигнал': 1, 'новая-сторис': 1, 'игры': 1
  };
  /* Здесь списываются деньги или что-то пропадает: отвечаем, почему нет. */
  var ПАЛЬЦЕМ = {
    'перевод': 1, 'вывод': 1, 'свайп': 1, 'покупка': 1, 'корзина': 1, 'премиум': 1,
    'игра-деньги': 1, 'подарить-ключ': 1, 'удалить': 1
  };

  /* Для каждого языка: как зовут название, описание, цену и теги; слова
     «готово»; глаголы поиска — перед запросом (до) или после (после);
     двенадцать цветов в порядке ЦВЕТА. Варианты через «|». */
  var ЦВЕТА = ['#000000', '#ffffff', '#6b7280', '#ef4444', '#f97316', '#facc15',
               '#22c55e', '#06b6d4', '#3b82f6', '#a855f7', '#ec4899', '#92400e'];
  var СЛОВА = {
    ru: { назв: 'название|назови|заголовок|имя', опис: 'описание|опиши|текст', цена: 'цена|стоимость', теги: 'теги|хэштег|хештег',
          готово: 'готово|опубликуй|опубликовать|выложи|выложить|создай|создать|выставить|сохрани|сохранить',
          до: 'найди|найти|поищи|ищи|искать|поиск',
          цвет: 'чёрный белый серый красный оранжевый жёлтый зелёный голубой синий фиолетовый розовый коричневый' },
    en: { назв: 'title|name', опис: 'description|describe|text', цена: 'price|cost', теги: 'tags|hashtag',
          готово: 'done|publish|post it|create|save|ready', до: 'find|search for|search|look for',
          цвет: 'black white grey|gray red orange yellow green cyan|light~blue blue purple|violet pink brown' },
    uk: { назв: 'назва|назви|заголовок|ім\'я', опис: 'опис|опиши|текст', цена: 'ціна|вартість', теги: 'теги|хештег',
          готово: 'готово|опублікуй|опублікувати|створи|створити|збережи|зберегти', до: 'знайди|знайти|пошукай|шукай|пошук',
          цвет: 'чорний білий сірий червоний помаранчевий жовтий зелений блакитний синій фіолетовий рожевий коричневий' },
    de: { назв: 'name|titel|gruppenname', опис: 'beschreibung|text', цена: 'preis', теги: 'tags|hashtag',
          готово: 'fertig|veröffentlichen|erstellen|speichern', до: 'finde|suche nach|suche|such',
          цвет: 'schwarz weiß grau rot orange gelb grün hellblau blau lila|violett rosa|pink braun' },
    fr: { назв: 'nom|titre', опис: 'description|texte', цена: 'prix', теги: 'tags|hashtag',
          готово: 'terminé|publie|publier|créer|enregistrer|prêt', до: 'trouve|trouver|cherche|chercher|recherche',
          цвет: 'noir blanc gris rouge orange jaune vert cyan|bleu~clair bleu violet rose marron|brun' },
    es: { назв: 'nombre|título', опис: 'descripción|texto', цена: 'precio', теги: 'etiquetas|hashtag',
          готово: 'listo|publicar|publica|crear|guardar', до: 'encuentra|busca|buscar',
          цвет: 'negro blanco gris rojo naranja amarillo verde celeste azul morado|violeta rosa marrón' },
    pt: { назв: 'nome|título', опис: 'descrição|texto', цена: 'preço', теги: 'tags|hashtag|etiquetas',
          готово: 'pronto|publicar|publica|publique|criar|guardar|salvar', до: 'encontra|encontre|procura|procure|busca|buscar',
          цвет: 'preto branco cinzento|cinza vermelho laranja amarelo verde ciano|azul~claro azul roxo|violeta rosa castanho|marrom' },
    it: { назв: 'nome|titolo', опис: 'descrizione|testo', цена: 'prezzo', теги: 'tag|hashtag',
          готово: 'fatto|pronto|pubblica|pubblicare|crea|salva', до: 'trova|cerca|cercare',
          цвет: 'nero bianco grigio rosso arancione giallo verde azzurro blu viola rosa marrone' },
    nl: { назв: 'naam|titel', опис: 'beschrijving|omschrijving|tekst', цена: 'prijs', теги: 'tags|hashtag',
          готово: 'klaar|publiceren|publiceer|maken|opslaan|plaatsen', до: 'vind|zoek naar|zoek|zoeken',
          цвет: 'zwart wit grijs rood oranje geel groen lichtblauw blauw paars roze bruin' },
    pl: { назв: 'nazwa|tytuł', опис: 'opis|tekst', цена: 'cena', теги: 'tagi|hashtag',
          готово: 'gotowe|opublikuj|utwórz|zapisz|opublikować', до: 'znajdź|szukaj|wyszukaj',
          цвет: 'czarny biały szary czerwony pomarańczowy żółty zielony błękitny niebieski fioletowy różowy brązowy' },
    cs: { назв: 'název|jméno|titulek|nadpis', опис: 'popis|text', цена: 'cena', теги: 'štítky|hashtag|tagy',
          готово: 'hotovo|zveřejnit|zveřejni|vytvořit|uložit', до: 'najdi|hledej|vyhledej|hledat',
          цвет: 'černá|černý bílá|bílý šedá|šedý červená|červený oranžová|oranžový žlutá|žlutý zelená|zelený azurová|azurový modrá|modrý fialová|fialový růžová|růžový hnědá|hnědý' },
    hu: { назв: 'név|cím|csoport neve', опис: 'leírás|szöveg', цена: 'ár', теги: 'címkék|hashtag',
          готово: 'kész|közzététel|létrehozás|mentés', до: 'keresd meg|keress|keresd|keresés',
          цвет: 'fekete fehér szürke piros|vörös narancs|narancssárga sárga zöld világoskék kék lila rózsaszín barna' },
    ro: { назв: 'nume|titlu|numele', опис: 'descriere|text', цена: 'preț|pret', теги: 'etichete|hashtag',
          готово: 'gata|publică|creează|salvează', до: 'găsește|caută',
          цвет: 'negru alb gri roșu portocaliu galben verde azuriu albastru mov|violet roz maro' },
    bg: { назв: 'име|заглавие|название', опис: 'описание|текст', цена: 'цена', теги: 'етикети|хаштаг',
          готово: 'готово|публикувай|създай|запази', до: 'намери|търси|потърси',
          цвет: 'черен|черно бял|бяло сив|сиво червен|червено оранжев|оранжево жълт|жълто зелен|зелено светлосин|светлосиньо син|синьо лилав|лилаво розов|розово кафяв|кафяво' },
    el: { назв: 'όνομα|τίτλος', опис: 'περιγραφή|κείμενο', цена: 'τιμή', теги: 'ετικέτες|hashtag',
          готово: 'έτοιμο|δημοσίευση|δημιουργία|αποθήκευση|δημοσίευσε', до: 'βρες|ψάξε|αναζήτηση',
          цвет: 'μαύρο λευκό|άσπρο γκρι κόκκινο πορτοκαλί κίτρινο πράσινο γαλάζιο μπλε μωβ ροζ καφέ' },
    sv: { назв: 'namn|titel|rubrik', опис: 'beskrivning|text', цена: 'pris', теги: 'taggar|hashtagg|etiketter',
          готово: 'klart|klar|publicera|skapa|spara', до: 'hitta|sök efter|sök',
          цвет: 'svart vit grå röd orange gul grön ljusblå blå lila rosa brun' },
    nb: { назв: 'navn|tittel', опис: 'beskrivelse|tekst', цена: 'pris', теги: 'tagger|emneknagg|hashtag',
          готово: 'ferdig|publiser|opprett|lagre', до: 'finn|søk etter|søk',
          цвет: 'svart hvit grå rød oransje gul grønn lyseblå blå lilla rosa brun' },
    da: { назв: 'navn|titel', опис: 'beskrivelse|tekst', цена: 'pris', теги: 'tags|hashtag|etiketter',
          готово: 'færdig|udgiv|opret|gem|offentliggør', до: 'find|søg efter|søg',
          цвет: 'sort hvid grå rød orange gul grøn lyseblå blå lilla lyserød|pink brun' },
    fi: { назв: 'nimi|otsikko', опис: 'kuvaus|teksti', цена: 'hinta', теги: 'tunnisteet|hashtag',
          готово: 'valmis|julkaise|luo|tallenna', до: 'etsi|hae|löydä',
          цвет: 'musta valkoinen harmaa punainen oranssi keltainen vihreä vaaleansininen sininen violetti|lila pinkki|vaaleanpunainen ruskea' },
    tr: { назв: 'ad|adı|isim|başlık', опис: 'açıklama|metin', цена: 'fiyat', теги: 'etiketler|hashtag',
          готово: 'hazır|tamam|yayınla|oluştur|kaydet|yayımla', до: 'ara', после: 'bul|ara',
          цвет: 'siyah beyaz gri kırmızı turuncu sarı yeşil açık~mavi mavi mor pembe kahverengi' },
    ar: { назв: 'الاسم|اسم|العنوان|عنوان', опис: 'الوصف|وصف|النص', цена: 'السعر|سعر', теги: 'الوسوم|وسم',
          готово: 'تم|انشر|نشر|أنشئ|احفظ|جاهز', до: 'ابحث عن|ابحث|جد',
          цвет: 'أسود أبيض رمادي أحمر برتقالي أصفر أخضر سماوي أزرق بنفسجي وردي بني' },
    hi: { назв: 'नाम|शीर्षक', опис: 'विवरण|टेक्स्ट', цена: 'कीमत|क़ीमत|दाम', теги: 'टैग|हैशटैग',
          готово: 'तैयार|हो गया|प्रकाशित करो|बनाओ|सेव करो', до: 'खोजो|ढूंढो', после: 'खोजो|खोजें|ढूंढो|ढूँढो|ढूंढें',
          цвет: 'काला सफ़ेद|सफेद स्लेटी|ग्रे लाल नारंगी पीला हरा आसमानी नीला बैंगनी गुलाबी भूरा' },
    vi: { назв: 'tên|tiêu đề', опис: 'mô tả|nội dung', цена: 'giá', теги: 'thẻ|hashtag',
          готово: 'xong|đăng|đăng lên|tạo|lưu', до: 'tìm kiếm|tìm',
          цвет: 'đen|màu~đen trắng|màu~trắng xám|màu~xám đỏ|màu~đỏ cam|màu~cam vàng|màu~vàng xanh~lá|màu~xanh~lá xanh~da~trời xanh~dương|màu~xanh tím|màu~tím hồng|màu~hồng nâu|màu~nâu' },
    id: { назв: 'nama|judul', опис: 'deskripsi|teks', цена: 'harga', теги: 'tag|tagar|hashtag',
          готово: 'selesai|terbitkan|publikasikan|buat|simpan', до: 'temukan|cari',
          цвет: 'hitam putih abu-abu merah oranye|jingga kuning hijau biru~muda biru ungu merah~muda|pink cokelat|coklat' },
    zh: { назв: '名称|名字|标题', опис: '描述|简介|正文', цена: '价格', теги: '标签|话题',
          готово: '完成|发布|创建|保存|好了', до: '查找|搜索|找',
          цвет: '黑色 白色 灰色 红色 橙色 黄色 绿色 浅蓝色|天蓝色 蓝色 紫色 粉色|粉红色 棕色' },
    zht: { назв: '名稱|名字|標題', опис: '描述|簡介|內文', цена: '價格', теги: '標籤|話題',
           готово: '完成|發布|發佈|建立|儲存|好了', до: '尋找|搜尋|查找|找',
           цвет: '黑色 白色 灰色 紅色 橙色 黃色 綠色 淺藍色|天藍色 藍色 紫色 粉色|粉紅色 棕色|咖啡色' },
    ja: { назв: '名前|タイトル|名称|見出し', опис: '説明|本文', цена: '価格|値段|料金', теги: 'タグ|ハッシュタグ',
          готово: '完了|公開|公開して|作成|保存|できた', после: 'を探して|を検索して|を検索|を探す|検索', до: '検索',
          цвет: '黒 白 灰色|グレー 赤 オレンジ 黄色 緑 水色 青 紫 ピンク 茶色' },
    ko: { назв: '이름|제목', опис: '설명|내용', цена: '가격', теги: '태그|해시태그',
          готово: '완료|게시|게시해|만들기|저장|됐어|올리기', после: '찾아줘|찾아 줘|검색해줘|검색해 줘|검색|찾기', до: '검색',
          цвет: '검정|검은색 흰색|하얀색 회색 빨강|빨간색 주황|주황색 노랑|노란색 초록|초록색 하늘색 파랑|파란색 보라|보라색 분홍|분홍색 갈색' }
  };
  /* Подпись поля на экране → какое это поле. Языки письма, где слова не
     разделяют пробелом, значение пишут слитно с подписью. */
  var ВИДЫ = ['назв', 'опис', 'цена', 'теги'];
  var СЛИТНО = { zh: 1, zht: 1, ja: 1 };

  function яз() { return CW.голос.короткий(CW.голос.язык()); }
  /* Язык экрана может быть не тем, на котором говорят. */
  function языки() {
    var вон = [], экран = '';
    CW.голос.ЯЗЫКИ.forEach(function (я) { if (!экран && я.программы === (CW.язык && CW.язык())) экран = CW.голос.короткий(я.код); });
    [яз(), экран, 'en', 'ru'].forEach(function (я) { if (СЛОВА[я] && вон.indexOf(я) < 0) вон.push(я); });
    return вон;
  }
  function ровно(с) { return CW.голос.ровно(с).replace(/[,…«»"*:?？]/g, '').replace(/\s+/g, ' ').trim(); }
  function список(я, что) { return ((СЛОВА[я] || {})[что] || '').split('|').filter(Boolean); }
  function видно(э) { return !!(э && э.getClientRects().length); }

  /* ── верхнее окно ── */
  function верхнее() {
    var все = документ.querySelectorAll('.ок-подложка.видно');
    return все.length ? все[все.length - 1] : null;
  }
  function своё() {
    var о = верхнее();
    return о && СВОИ[о.dataset.окно] ? о : null;
  }

  /* ═════════════════════════════════════════════════════════════════════
     ПОЛЯ
     ═════════════════════════════════════════════════════════════════════ */
  function подписи(у) {
    var л = у.closest('.ок-поле'), вон = [];
    л = л && л.querySelector('label');
    /* В окнах «Новая вещь» и «Новая группа» подпись стоит строкой выше. */
    var выше = у.previousElementSibling;
    if (!л && выше && /-метка/.test(выше.className)) л = выше;
    [л && л.textContent, у.getAttribute('aria-label'), у.title, у.placeholder].forEach(function (с) {
      /* «Цена в CUBE, от 1», «Заметка (необязательно)», «#хэштег» */
      с = ровно(String(с || '').replace(/[(（,].*$/, '').replace(/#/g, ''));
      if (с) вон.push(с);
    });
    return вон;
  }
  function поля(о) {
    return [].filter.call(о.querySelectorAll('input,textarea,select'), function (у) {
      if (у.disabled || у.readOnly) return false;
      if (у.tagName === 'INPUT' && !/^(text|number|search|range|)$/.test(у.type)) return false;
      return видно(у) || видно(полка(у));
    });
  }
  /* Поле может лежать в закрытой полке («Цена», «Файлы»): её шапка видна,
     и перед тем как писать, полку открываем. */
  function полка(у) {
    var р = у.closest('.вщ-разд');
    return р && р.querySelector('.вщ-шапка');
  }
  function началоСлова(подпись, слово) {
    return подпись === слово || подпись.indexOf(слово + ' ') === 0
        || (/[\u3040-\u30ff\u3400-\u9fff]/.test(слово) && подпись.indexOf(слово) >= 0)
        || (' ' + подпись + ' ').indexOf(' ' + слово + ' ') >= 0;
  }
  function родаПоля(у) {
    var п = подписи(у), вон = {};
    языки().forEach(function (я) {
      ВИДЫ.forEach(function (в) {
        if (список(я, в).some(function (с) {
          с = ровно(с);
          return п.some(function (л) { return началоСлова(л, с); });
        })) вон[в] = 1;
      });
    });
    return вон;
  }
  function полеРода(о, род) {
    var все = поля(о).filter(function (у) { return у.type !== 'range' && у.tagName !== 'SELECT'; });
    /* Сперва то, чьё первое слово совпало раньше: у «Названия» группы и
       «Описания» подписи свои. Не подписано — первое короткое поле это
       название, первое длинное — описание. */
    for (var i = 0; i < все.length; i++) if (родаПоля(все[i])[род]) return все[i];
    if (род === 'назв') return все.filter(function (у) { return у.tagName === 'INPUT' && у.type !== 'number' && у.inputMode !== 'decimal'; })[0];
    if (род === 'опис') return все.filter(function (у) { return у.tagName === 'TEXTAREA'; })[0];
    return null;
  }

  /* Значение после подписи: «название Закат», «タイトルは夕焼け». */
  function после(т, слово, слитно) {
    var м = т.toLowerCase().replace(/ё/g, 'е'), с = слово.toLowerCase().replace(/ё/g, 'е');
    if (м.indexOf(с) !== 0) return null;
    var х = т.slice(слово.length);
    if (х && !слитно && !/^[\s:,.\-–—]/.test(х) && !/^[은는이가]\s/.test(х)) return null;
    х = х.replace(/^[은는이가]\s+/, '');
    if (слитно) х = х.replace(/^\s*(?:は|を|が|是|为|為)/, '');
    return х.replace(/^[\s:：、,.\-–—]+/, '').replace(/[\s.。!！]+$/, '');
  }

  var БЫЛО = null;       /* { поле, было } — для «отмена» */
  function вписать(у, что) {
    if (!видно(у) && полка(у)) полка(у).click();
    БЫЛО = { поле: у, было: у.value };
    у.value = что;
    ['input', 'change'].forEach(function (с) { у.dispatchEvent(new Event(с, { bubbles: true })); });
    try { у.scrollIntoView({ block: 'nearest' }); } catch (е) {}
  }
  function число(с) {
    с = String(с).replace(/[٠-٩]/g, function (ц) { return ц.charCodeAt(0) - 0x660; })
      .replace(/[०-९]/g, function (ц) { return ц.charCodeAt(0) - 0x966; })
      .replace(/(\d)[\s\u00a0](?=\d{3}(?:\D|$))/g, '$1');
    var м = /\d+(?:[.,]\d+)?/.exec(с);
    return м ? м[0].replace(',', '.') : '';
  }

  /* Выпадающий список: «направление лонг», «пара биткоин». */
  function изСписка(у, что) {
    var т = ровно(что), пункты = [].slice.call(у.options);
    var имя = function (о) { return ровно(о.textContent); };
    return пункты.filter(function (о) { return имя(о) === т; })[0]
        || пункты.filter(function (о) { return т.length > 1 && (' ' + имя(о)).indexOf(' ' + т) >= 0; })[0]
        /* «лонг» — а в списке «LONG ↑»: то же сличение, что у имён. */
        || (/^\S{3,}$/.test(т) && CW.голос.письмо && пункты.filter(function (о) {
          return имя(о).split(/[\s:\/.,()↑↓]+/).some(function (с) {
            return с.length > 2 && CW.голос.письмо.проверка.сличить(т, с, []) >= 1.5;
          });
        })[0]);
  }
  function положить(у, что) {
    if (у.tagName === 'SELECT') {
      var о = изСписка(у, что);
      if (!о) { CW.голос.говорить('Такого в списке нет'); return; }
      вписать(у, о.value);
      CW.голос.говорить(Т.с('Вписано: {что}', { что: о.textContent.trim() }));
      return;
    }
    if (у.type === 'number' || у.type === 'range' || у.inputMode === 'decimal') {
      что = число(что);
      if (!что) { CW.голос.говорить('Число не расслышано'); return; }
      if (у.type === 'range') что = String(Math.max(Number(у.min), Math.min(Number(у.max), Number(что))));
    } else {
      что = что.charAt(0).toUpperCase() + что.slice(1);
      if (у.maxLength > 0) что = что.slice(0, у.maxLength);
    }
    вписать(у, что);
    CW.голос.говорить(Т.с('Вписано: {что}', { что: что }));
  }

  /* Что сказано про поля. Возвращает дело или null. */
  function проПоле(о, т) {
    var все = поля(о), i, j, х;
    /* Подпись, как она написана на экране: «заметка …», «размер 40». */
    for (i = 0; i < все.length; i++) {
      var п = все[i].type === 'range' ? [ровно((все[i].parentNode.textContent || '').replace(/\d+/g, ''))].concat(подписи(все[i]))
                                      : подписи(все[i]);
      for (j = 0; j < п.length; j++) {
        х = п[j].length > 1 ? после(т, п[j], СЛИТНО[яз()]) : null;
        if (х) return положить.bind(null, все[i], х);
      }
    }
    var сп = языки();
    for (i = 0; i < сп.length; i++) {
      for (j = 0; j < ВИДЫ.length; j++) {
        var слова = список(сп[i], ВИДЫ[j]);
        for (var к = 0; к < слова.length; к++) {
          х = после(т, слова[к], СЛИТНО[сп[i]]);
          if (!х) continue;
          var у = полеРода(о, ВИДЫ[j]);
          if (!у && ВИДЫ[j] === 'цена') {
            /* Цена спрятана, пока выбрано «Бесплатно». */
            var плат = кнопка(о, ровно(Т('За CUBE')));
            if (плат && число(х)) { плат.click(); у = полеРода(о, 'цена'); }
          }
          if (у) return положить.bind(null, у, х);
        }
      }
    }
    return null;
  }

  /* ═════════════════════════════════════════════════════════════════════
     КНОПКИ
     ═════════════════════════════════════════════════════════════════════ */
  function кнопка(о, т) {
    if (!т) return null;
    var все = [].filter.call(о.querySelectorAll('button'), function (б) {
      return !б.disabled && видно(б) && !/опасная/.test(б.className);
    });
    for (var i = 0; i < все.length; i++) {
      var имена = [все[i].title, все[i].getAttribute('aria-label'), все[i].textContent];
      [].forEach.call(все[i].querySelectorAll('b,span,div'), function (э) { имена.push(э.textContent); });
      if (имена.some(function (и) { return и && ровно(и) === т; })) {
        /* «Удалить слой» и прочее безвозвратное — только пальцем. */
        if (ровно(Т('Удалить')).split(' ')[0] === т.split(' ')[0]) return null;
        return все[i];
      }
    }
    return null;
  }
  var НАЖАЛИ = 0;
  function нажать(б, назвать) {
    /* Одну фразу распознаватель иногда отдаёт дважды: «опубликовать» на
       холсте открыло окно, и второе «опубликовать» выложило бы работу
       без названия. */
    if (Date.now() - НАЖАЛИ < 2500 && /главная/.test(б.className)) return;
    НАЖАЛИ = Date.now();
    var имя = назвать || б.title || (б.querySelector('b') || б).textContent.trim();
    CW.голос.говорить(Т.с('Нажимаю: {что}', { что: имя }));
    б.click();
  }

  function цвет(о, т) {
    if (о.dataset.окно !== 'арт-холст') return null;
    var вышло = null;
    языки().forEach(function (я) {
      СЛОВА[я].цвет.split(' ').forEach(function (сл, и) {
        if (вышло) return;
        сл.split('|').forEach(function (с) {
          с = ровно(с.replace(/~/g, ' '));
          if (т === с || (т.length > с.length && т.slice(-с.length - 1) === ' ' + с && т.split(' ').length === с.split(' ').length + 1
              && ровно(Т('Цвет')).slice(0, 3) === т.slice(0, 3))) вышло = ЦВЕТА[и];
        });
      });
    });
    return вышло && [].filter.call(о.querySelectorAll('button'), function (б) {
      return (б.title || '').toLowerCase() === вышло;
    })[0];
  }
  function естьСлово(т, что) {
    return языки().some(function (я) { return список(я, что).some(function (с) { return ровно(с) === т; }); });
  }
  function словаПисьма(т, что) { return !!(CW.голос.письмо && CW.голос.письмо.целиком(т, что)); }

  /* Разбор фразы для открытого окна → дело или null. */
  function вОкне(текст) {
    var о = своё(), т = ровно(текст);
    if (!о) {
      о = верхнее();
      if (о && ПАЛЬЦЕМ[о.dataset.окно] && (естьСлово(т, 'готово') || словаПисьма(т, 'отправь')
          || [].some.call(о.querySelectorAll('.главная'), function (г) { return ровно(г.title || г.textContent) === т; }))) {
        return function () { CW.голос.говорить('Это подтверди пальцем: деньги и удаление голосом не делаю'); };
      }
      return null;
    }
    if (словаПисьма(т, 'отмена')) {
      var б0 = БЫЛО && о.contains(БЫЛО.поле) ? БЫЛО : null;
      if (б0) return function () { вписать(б0.поле, б0.было); БЫЛО = null; CW.голос.говорить('Вернулось, как было'); };
      var отм = кнопка(о, ровно(Т('Отменить')));
      if (отм) return нажать.bind(null, отм);
    }
    var б = кнопка(о, т);
    if (б) return нажать.bind(null, б);
    б = цвет(о, т);
    if (б) return нажать.bind(null, б, т);
    if (естьСлово(т, 'готово') || словаПисьма(т, 'отправь')) {
      б = [].filter.call(о.querySelectorAll('.ок-кн.главная,[data-кн="опубликовать"]'), видно)[0];
      if (б && !б.disabled) return нажать.bind(null, б);
    }
    return проПоле(о, String(текст).replace(/\s+/g, ' ').trim());
  }

  /* ═════════════════════════════════════════════════════════════════════
     ПОИСК
     ═════════════════════════════════════════════════════════════════════ */
  var НЕСЁМ = 'cw_поиск-голосом';

  function рынокЗовут(я) {
    return CW.голос.словаКоманды('market', я).concat('маркет', 'market');
  }
  function проПоиск(текст) {
    var т = String(текст).replace(/\s+/g, ' ').replace(/[\s.。!?！？]+$/, '').trim(), что = '', я = '', где = false;
    /* По-китайски место стоит впереди глагола: «在市场找鞋子». */
    if (/^在/.test(т)) {
      рынокЗовут(яз()).some(function (о) {
        var р = new RegExp('^在' + о + '[里裡上中]?');
        if (!р.test(т)) return false;
        т = т.replace(р, '');
        return (где = true);
      });
    }
    языки().some(function (к) {
      я = к;
      return список(к, 'до').some(function (с) { что = после(т, с, СЛИТНО[к]) || ''; return !!что; })
          || список(к, 'после').some(function (с) {
        var н = т.length - с.length;
        if (н < 1 || т.toLowerCase().slice(н) !== с.toLowerCase()) return false;
        if (к !== 'ja' && т.charAt(н - 1) !== ' ') return false;
        что = т.slice(0, н).trim().replace(/을$|를$/, '');
        return !!что;
      });
    });
    if (!что) return null;
    /* «в маркете» в начале или в конце запроса: искать там. Слова
       маркета — те же, что у команды «Открыть маркетплейс». */
    var основы = рынокЗовут(я);
    if (/^(zh|zht|ja)$/.test(я)) {
      основы.forEach(function (о) {
        var р = new RegExp('^(?:在|の)?' + о + '(?:里|裡|中|で|から|上)?|(?:在)?' + о + '(?:里|裡|中|で|から|上)?$');
        if (!где && р.test(что) && что.replace(р, '').trim()) { что = что.replace(р, '').trim(); где = true; }
      });
    } else {
      var к = что.split(' ');
      /* Берём слово с краю и предлог рядом с ним. */
      var наш = function (с) {
        с = ровно(с).replace(/^ال/, '');
        return основы.some(function (о) {
          о = ровно(о);
          return о.length >= (/[a-zа-яё]/i.test(о) ? 4 : 2) && с.indexOf(о) === 0;
        });
      };
      var предлог = /^(в|на|у|in|on|the|im|auf|dem|sur|le|dans|en|el|no|na|nel|sul|op|de|w|v|ve|în|pe|στο|στην|på|i|di|trên|ở|في|में)$/i;
      if (к.length > 1 && наш(к[к.length - 1])) {
        к.pop(); где = true;
        while (к.length > 1 && предлог.test(к[к.length - 1])) к.pop();
      } else {
        var с0 = 0;
        while (с0 < 2 && предлог.test(к[с0] || '')) с0++;
        if (к.length > с0 + 1 && наш(к[с0])) {
          к = к.slice(с0 + 1); где = true;
          if (к.length > 1 && к[0] === 'में') к.shift();
        }
      }
      что = к.join(' ');
    }
    if (!что) return null;
    return { что: что, рынок: где };
  }

  function искать(п) {
    var тут = документ.getElementById('поиск-рынка');
    if (тут && видно(тут) && !верхнее()) {
      вписать(тут, п.что);
      БЫЛО = null;
      CW.голос.говорить(Т.с('Ищу: {что}', { что: п.что }));
      return;
    }
    CW.голос.говорить(Т.с('Ищу: {что}', { что: п.что }), function () {
      if (п.рынок) {
        try { окно.sessionStorage.setItem(НЕСЁМ, JSON.stringify({ что: п.что, когда: Date.now() })); } catch (е) {}
        CW.уйти(CW.раздел('market', CW.какойКуб ? CW.какойКуб() : null));
      } else CW.уйти(CW.окно('search') + '?что=' + encodeURIComponent(п.что));
    });
  }
  /* Пришли на маркет с запросом: вписываем, поле ищет само. */
  function донести() {
    var тут = документ.getElementById('поиск-рынка'), п = null;
    if (!тут) return;
    try {
      п = JSON.parse(окно.sessionStorage.getItem(НЕСЁМ) || 'null');
      окно.sessionStorage.removeItem(НЕСЁМ);
    } catch (е) {}
    if (п && Date.now() - п.когда < 60000) { вписать(тут, п.что); БЫЛО = null; }
  }

  /* ═════════════════════════════════════════════════════════════════════
     ВХОД: те же два, что у голос-письмо.js
     ═════════════════════════════════════════════════════════════════════ */
  function дело(текст) {
    var д = вОкне(текст);
    if (д) return д;
    /* Команда целиком — «поиск» — открывает окно поиска, как и раньше. */
    var т = ровно(текст), к = CW.голос.разобрать(текст);
    if (к && CW.голос.словаДля(к, яз()).some(function (с) { return ровно(с) === т; })) return null;
    var п = проПоиск(текст);
    return п ? искать.bind(null, п) : null;
  }
  CW.голос.поля = {
    услышано: function (текст) {
      var д = дело(текст);
      if (!д) return false;
      д();
      return true;
    },
    /* Название и запрос договаривают: ждём паузу, а не первое слово. */
    ждать: function (текст) {
      if (дело(текст)) return 1600;
      var т = ровно(текст);
      if (своё() && ВИДЫ.some(function (в) { return естьСлово(т, в); })) return 1600;
      return языки().some(function (я) {
        return список(я, 'до').some(function (с) { return ровно(с) === т; });
      }) ? 1200 : 0;
    }
  };

  function слова(что, хвост) {
    var вон = {};
    Object.keys(СЛОВА).forEach(function (я) { вон[я] = что(СЛОВА[я]).filter(Boolean).slice(0, 4).map(function (с) { return с + (хвост || ''); }); });
    return вон;
  }
  function первое(с) { return String(с || '').split('|')[0]; }
  [['fldDone', 'Подтвердить: выложить или создать', слова(function (я) { return я.готово.split('|'); }), 'Создать'],
   ['fldColor', 'Цвет на холсте', слова(function (я) { return [3, 5, 8].map(function (и) { return первое(я.цвет.split(' ')[и]).replace(/~/g, ' '); }); }), 'Создать'],
   ['fldFill', 'Заполнить поле в открытом окне', слова(function (я) { return [первое(я.назв), первое(я.опис), первое(я.цена)]; }, ' …'), 'Создать'],
   ['findWhat', 'Найти по словам', (function () {
     var вон = {};
     Object.keys(СЛОВА).forEach(function (я) { вон[я] = СЛОВА[я].после ? ['… ' + первое(СЛОВА[я].после)] : [первое(СЛОВА[я].до) + ' …']; });
     return вон;
   })(), 'Разделы']
  ].forEach(function (к) {
    CW.голос.добавить({ к: к[0], раздел: к[3], имя: к[1], слова: к[2],
                        особая: true, делать: function () { return ''; } });
  });

  донести();
  CW.голос.поля.проверка = { СЛОВА: СЛОВА, проПоиск: проПоиск, после: после, число: число };
})(window, document);
