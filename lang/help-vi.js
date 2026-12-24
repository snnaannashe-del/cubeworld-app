/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-vi.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('vi', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Bài đăng, video và clip tròn. Bình luận và cảm xúc cũng mở từ đây.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Trò chuyện riêng, tin nhắn thoại và video tròn, mục đã lưu.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Cộng đồng công khai: trò chuyện chung, dòng sự kiện, thành viên.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Tín hiệu giao dịch: hướng, điểm vào, mục tiêu và cắt lỗ. Giá do máy chủ tự theo dõi.',
  'Объявления и обмен между людьми.':
    'Rao vặt và trao đổi giữa mọi người.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Mức thưởng, swap và mọi thứ mang CUBE về.',
  'Баланс CUBE, пополнение, вывод и история.':
    'Số dư CUBE của bạn, nạp, rút và lịch sử.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'Chuyện gì đang xảy ra với khối và bài đăng của bạn, bằng con số.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE là đồng tiền nội bộ của nền tảng. Máy chủ cộng nó mỗi ngày một lần cho hoạt động: ngày hoạt động, bài đăng và bình luận của bạn, những người bạn mời. Trong swap giá CUBE cố định: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'Máy chủ chốt phần thưởng mỗi ngày một lần. Được tính: một ngày hoạt động trực tuyến, bài đăng và bình luận của bạn từ 10 nghìn lượt xem, người được mời đã trả phí đăng ký, và phần cộng thêm cho một tuần, một tháng và một năm liên tiếp. Mức chính xác luôn được cập nhật trong mục Kiếm tiền.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'Để không gì có thể bị thổi phồng bằng gian lận, máy chủ giữ hạn mức mỗi ngày: 20 cuộc trò chuyện mới, 500 lượt thích, 50 bình luận, 500 lượt theo dõi. Lượt xem hoàn toàn không thể thổi phồng, chỉ tính từ lần hiển thị thật. Hôm nay còn bao nhiêu thì xem trong Kiếm tiền.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'Swap đổi tiền mã hóa lấy CUBE và ngược lại: 16 đồng và các mạng của chúng, tỷ giá lấy tại thời điểm yêu cầu, CUBE tính theo $0.50. Nạp và rút đi qua nhà cung cấp thanh toán; khóa sàn hay khóa ví của ai chúng tôi đều không nhận và không giữ. Chỉ rút được phần đã kiếm, không rút được phần được tặng.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'Ví hiển thị số dư CUBE, lịch sử và các nút nạp, rút. Nạp và rút đều qua swap.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Chìa khóa mở ra khả năng: Free là nền, Silver là mở rộng, Gold cho nhiều khối hơn và thống kê. Chìa khóa mua bằng CUBE. Gói Premium cho bạn một phần quỹ thưởng theo đóng góp trong tháng.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'Tín hiệu là hướng, điểm vào, mục tiêu và cắt lỗ. Máy chủ tự theo dõi giá và đóng tín hiệu tại mục tiêu hoặc cắt lỗ. Chúng tôi không hỏi khóa sàn: bạn tự giao dịch, ở chỗ của mình.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'Cảm xúc dưới bài đăng mang CUBE về cho tác giả. Mỗi ngày có thể thả đến 500 lượt thích, quá đó máy chủ đơn giản là không tính nữa.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'Khối là không gian của riêng bạn: trò chuyện, dòng tin, phòng riêng và đồng hồ đếm đời. Tạo bằng dấu «+» trong thế giới. Mời người bằng đường dẫn hoặc bằng chìa khóa của khối.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'Khối là một thế giới riêng bên trong nền tảng: có tên, ảnh bìa, trò chuyện, dòng tin và thời gian sống của nó. Khối hiện trên bản đồ, có thể đi quanh và có thể tham gia.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Nhóm là cộng đồng công khai: trò chuyện chung, dòng sự kiện và danh sách thành viên. Bạn có thể lập nhóm của mình trong mục Nhóm.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'Trò chơi với khối mở bằng nút trên bản đồ. Các hành động chia thành cú đẩy (nổ, ném, tung lên, pháo hoa, hỗn loạn) và chế độ (thả rơi hoặc không trọng lực, chọn một trong hai, nam châm, lốc xoáy, đóng băng). Chế độ cộng dồn và giữ nguyên cho tới khi tắt. Tất cả đều chạy bằng nút, bằng cử chỉ trước máy ảnh và bằng giọng nói.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'Trong trò chơi có thể bật cử chỉ: vung sang bên là ném, lên trên là tung, xuống dưới là thả rơi, lòng bàn tay đưa tới là nổ, vẽ vòng tròn là lốc xoáy, hai tay là hỗn loạn. Hình từ máy ảnh không đi đâu cả, mọi thứ được tính ngay trên máy của bạn.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Vật thể không chỉ là khối: tinh thể, tam giác, khối tám mặt, hình cầu, kim tự tháp, lăng trụ, ngôi sao, khối hai mươi mặt, vòng, đô la, euro, nhân dân tệ. Có thể đặt ảnh của bạn hoặc video của bạn dài tới 15 giây; ảnh dọc 9:16 sẽ bị cắt từ giữa thành hình vuông.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'Trò chơi có tám nhân vật: mèo, người bên cạnh, chó, robot, ma, gấu trúc, ếch và người ngoài hành tinh. Có thể vuốt ve, cù và lắc chúng, chúng đáp lại bằng tiếng và bằng động tác. Hành động riêng của bạn thêm bằng một nút: tên, khẩu lệnh, mô tả và làm bằng gì (tay, chân, đầu hay cả người).',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'Giao diện đổi màu và độ trong của cửa sổ: Màu 1 là tiêu đề và các thanh, Màu 2 là chính cửa sổ, Màu 3 là ảnh bìa và khung trang cá nhân. Hình nền cho trò chuyện cũng chọn ở đó, có thể đặt ảnh của bạn theo 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Bằng giọng nói hầu như làm được mọi thứ: các mục, trò chơi, hình dạng, nhân vật, hơn chín mươi lệnh. Danh sách đầy đủ bằng cả hai mươi thứ tiếng nằm ở trang Lệnh thoại: mở từ Giao diện hoặc nói «lệnh thoại». Công tắc trả lời thành tiếng hay im lặng cũng ở đó.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Tài liệu mở từ trình đơn tài khoản → Tài liệu. Có bảy bản: điều khoản sử dụng, chính sách riêng tư, quy tắc cộng đồng, phần thưởng và hạn mức, swap và thanh toán, đăng ký và chìa khóa, máy ảnh và micro. Bằng giọng nói cũng được, chỉ cần nói «tài liệu».',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Mời bạn bè bằng liên kết của bạn: khi họ nạp tiền lần đầu, cả hai đều nhận thưởng CUBE, và khi họ trả tiền gói đăng ký, bạn cũng nhận CUBE. Thưởng chỉ áp dụng nếu chính bạn đã nạp tiền ít nhất một lần. Liên kết nằm trong «Giới thiệu» và dưới nút «Mời bạn bè».",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'Trang cá nhân là tủ kính của bạn: ảnh bìa, mô tả và các tác phẩm. Dáng vẻ của bìa và khung đổi bằng Màu 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'Thống kê cho thấy chuyện gì đang xảy ra với khối và bài đăng của bạn: lượt xem, cảm xúc, người tìm đến.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'Trong trang cá nhân có thể giấu tên và ảnh đại diện, thay vào đó là một số vô danh. Nhưng điều đó giấu bạn khỏi người khác, không phải khỏi máy chủ: địa chỉ IP của một kết nối thì trang nào trên mạng cũng thấy, trang của chúng tôi cũng vậy. Trong ứng dụng không có gì giấu được IP.',
  'Маркетплейс: объявления и обмен между людьми.':
    'Chợ là rao vặt và trao đổi giữa mọi người.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'Bài đăng, bình luận, quảng cáo, tên và mô tả đều qua kiểm tra. Thứ rõ ràng bị cấm thì không được đăng, thứ còn tranh cãi chuyển cho người xem xét. Kiểm tra này không đụng tới chợ.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Chào bạn. Tôi là trợ lý của nền tảng: tôi trả lời về khối, phần thưởng, ví, trò chơi và cài đặt, và tôi cũng tìm khối, người và nhóm. Hãy hỏi bằng lời, ví dụ «kiếm tiền thế nào», «tìm khối Art», «@anna là ai». Còn phần còn lại của thế giới thì có thẻ NET ngay bên cạnh.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE và tiền',
  'Что такое CUBE?':
    'CUBE là gì?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE là điểm nội bộ của nền tảng. Máy chủ cộng chúng mỗi ngày một lần cho hoạt động. Trong swap giá cố định: 1 CUBE = $0.50. Đây không phải chứng khoán và cũng không phải lời hứa thu nhập.',
  'Как заработать?':
    'Kiếm tiền thế nào?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Máy chủ tính và chốt ngày mỗi 24 giờ một lần: ngày hoạt động trực tuyến, bài đăng và bình luận của bạn từ 10 nghìn lượt xem, cảm xúc dưới bài của bạn, người được mời đã trả phí đăng ký, và phần cộng thêm cho một tuần, một tháng và một năm liên tiếp. Mức chính xác nằm trong Kiếm tiền.',
  'Какие лимиты в сутки?':
    'Mỗi ngày có hạn mức nào?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 cuộc trò chuyện mới, 500 lượt thích, 50 bình luận, 500 lượt theo dõi. Lượt xem hoàn toàn không thể thổi phồng. Tính theo ngày UTC; chạm hạn mức thì hành động chỉ đơn giản là không được tính, và không có hình phạt nào.',
  'Что считается накруткой?':
    'Thế nào bị coi là gian lận?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Hàng loạt tài khoản, thích và theo dõi tự động, mua lượt xem, bắt tay nhau để thả cảm xúc qua lại. Phần thưởng kiếm theo cách đó sẽ bị thu lại.',
  'Как работает свайп?':
    'Swap hoạt động ra sao?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'Swap đổi tiền mã hóa lấy CUBE và ngược lại: 16 đồng và các mạng của chúng. Tỷ giá tiền mã hóa lấy tại thời điểm yêu cầu, CUBE tính theo $0.50. Nhận và gửi đi qua nhà cung cấp thanh toán.',
  'Как пополнить кошелёк?':
    'Nạp ví thế nào?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Qua swap: bạn tạo một yêu cầu, nhận địa chỉ và số tiền, rồi gửi chuyển khoản từ ví của mình. Quan trọng là đồng tiền và mạng phải khớp với yêu cầu, nếu không thì không lấy lại được.',
  'Как вывести деньги?':
    'Rút tiền thế nào?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'Yêu cầu rút được tạo về địa chỉ của bạn, phí mạng do người nhận trả. Chúng tôi kiểm tra và gửi bằng tay, thường trong vòng một ngày làm việc.',
  'Почему вывести можно не всё?':
    'Vì sao không rút được tất cả?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Chỉ rút được phần đã kiếm. CUBE được tặng hoặc thưởng thì tiêu được trong nền tảng nhưng không rút được; nếu không thì chỉ cần tặng nhau rồi đổi ra tiền là xong.',
  'Какие монеты поддерживаются?':
    'Hỗ trợ những đồng nào?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 đồng và các mạng của chúng: BTC, ETH, USDT, USDC, BNB và mười một đồng nữa trong nhóm dẫn đầu về khối lượng. Danh sách đầy đủ kèm mạng nằm trong cửa sổ swap.',
  'Что если отправил не в ту сеть?':
    'Nếu tôi gửi nhầm mạng thì sao?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'Giao dịch trên chuỗi khối không thể đảo ngược. Hãy viết cho hỗ trợ ngay: đôi khi giúp được, nhưng không thể hứa. Vì thế mạng trong yêu cầu và trong ví phải khớp nhau.',
  'Берёте ли вы ключи от бирж?':
    'Các bạn có lấy khóa sàn không?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Không. Khóa sàn, cụm từ khôi phục hay quyền vào ví, chúng tôi đều không hỏi và không nhận. Nếu ai đó nhân danh nền tảng hỏi những thứ ấy thì đó là kẻ lừa đảo.',
  'Платите ли вы налоги за меня?':
    'Các bạn có nộp thuế hộ tôi không?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Không. Bạn nợ nhà nước những gì thì bạn tự quyết và tự nộp. Chúng tôi không phải đại lý thuế.',
  'Ключи и подписка':
    'Chìa khóa và đăng ký',
  'Какие бывают ключи?':
    'Có những chìa khóa nào?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free là nền, Silver là mở rộng, Gold cho nhiều khối hơn và thống kê. Chìa khóa nâng bằng CUBE trong Cửa hàng chìa khóa.',
  'Что даёт Premium?':
    'Premium cho gì?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'Phần trong quỹ thưởng, phát trực tiếp, tín hiệu của mình, phân tích khối, tạo tệp, bán trên chợ, tiền thưởng và quà, nhiều khối hơn và nhiều chỗ hơn. Danh sách đầy đủ ở «Tài liệu».',
  'Сколько стоит подписка?':
    'Đăng ký giá bao nhiêu?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Bạc là 14 CUBE mỗi tháng hoặc 120 CUBE một năm. Vàng là 30 CUBE mỗi tháng hoặc 252 CUBE một năm. Con số chính xác luôn có trong cửa sổ gói.',
  'Как отменить подписку?':
    'Hủy đăng ký thế nào?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'Bất cứ lúc nào: nó chạy hết kỳ đã trả rồi không gia hạn. Khoản đã trả cho kỳ hiện tại không hoàn lại, trừ khi luật buộc phải hoàn.',
  'Я потерял ключ: что делать?':
    'Tôi mất chìa khóa, phải làm sao?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Không khôi phục được. Chúng tôi không hỏi thư điện tử cũng không hỏi điện thoại, nên không có gì để xác nhận tài khoản là của bạn. Chìa khóa chính là tài khoản; hãy giữ ở nơi bạn không làm mất.',
  'Можно ли передать ключ другому?':
    'Tôi có thể đưa chìa khóa cho người khác không?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Được, nhưng mọi việc làm bằng chìa khóa đó đều coi như bạn làm.',
  'Кубы и группы':
    'Khối và nhóm',
  'Что такое куб?':
    'Khối là gì?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'Khối là một thế giới riêng bên trong nền tảng: có tên, ảnh bìa, trò chuyện, dòng tin, phòng riêng và thời gian sống. Khối hiện trên bản đồ và có thể tham gia.',
  'Как создать куб?':
    'Tạo khối thế nào?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Bằng dấu «+» trong thế giới hoặc trong Vũ trụ của tôi. Bạn đặt tên, ảnh bìa, loại và thời gian sống. Mời người bằng đường dẫn hoặc bằng chìa khóa của khối.',
  'Что такое таймер жизни куба?':
    'Đồng hồ đếm đời của khối là gì?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'Khối sống đúng khoảng thời gian đã đặt rồi đóng lại. Thời hạn chọn lúc tạo, từ một giờ đến một năm.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'Nhóm là gì?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Cộng đồng công khai: trò chuyện chung, dòng sự kiện và danh sách thành viên.',
  'Как найти куб или человека?':
    'Tìm một khối hay một người thế nào?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Hãy viết ngay ở đây: «tìm khối Art», «@anna», «nhóm nhiếp ảnh». Tôi sẽ tìm trong nền tảng và đưa ra các thẻ: khối, người, nhóm và những buổi phát đang diễn ra ngay lúc này.',
  'Лента и посты':
    'Dòng tin và bài đăng',
  'Как выложить пост?':
    'Đăng bài thế nào?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Bằng nút tạo trong dòng tin. Được phép video, ảnh, tiêu đề và mô tả.',
  'Почему пост не опубликовался?':
    'Vì sao bài của tôi không được đăng?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'Nội dung không qua được vòng kiểm tra trước khi đăng. Thông báo có nêu lý do: hàng cấm, lừa đảo, đe dọa và tương tự. Quy tắc nằm trong Tài liệu, còn nếu đó là nhầm lẫn thì hãy viết cho hỗ trợ.',
  'Что дают реакции?':
    'Cảm xúc mang lại gì?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'Cảm xúc dưới bài đăng mang CUBE về cho tác giả. Mỗi ngày có thể thả đến 500 lượt thích.',
  'Как пожаловаться на пост?':
    'Báo cáo một bài đăng thế nào?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Dưới mỗi bài đăng và mỗi tin nhắn đều có nút báo cáo. Báo cáo được chuyển cho người xem xét.',
  'Сколько просмотров нужно для начисления?':
    'Cần bao nhiêu lượt xem để được thưởng?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'Từ 10 nghìn lần hiển thị thật: bài đăng và bình luận của bạn bắt đầu mang CUBE về từ ngưỡng đó.',
  'Игра с кубами':
    'Trò chơi với khối',
  'Как играть кубами?':
    'Chơi với khối thế nào?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'Nút trò chơi nằm trên bản đồ. Các khối bay bên trong những bức tường và không ra khỏi được. Hành động thì bấm bằng nút, ra hiệu bằng tay trước máy ảnh, hoặc nói thành lời.',
  'Что такое режимы и толчки?':
    'Chế độ và cú đẩy là gì?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Cú đẩy gồm nổ, ném, tung lên, pháo hoa và hỗn loạn: chạy một lần và tác động lên tất cả. Chế độ giữ nguyên cho tới khi tắt và cộng dồn: trọng lực (thả rơi HOẶC không trọng lực), nam châm, lốc xoáy, đóng băng.',
  'Как работают жесты рукой?':
    'Cử chỉ tay hoạt động ra sao?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'Vung sang bên là ném, lên trên là tung, xuống dưới là thả rơi, lòng bàn tay đưa tới là nổ, vẽ vòng tròn là lốc xoáy, hai tay là hỗn loạn. Các khung hình được xử lý ngay trên máy của bạn và không đi đâu cả.',
  'Какие есть формы?':
    'Có những hình dạng nào?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Khối lập phương, tinh thể, tam giác, khối tám mặt, hình cầu, kim tự tháp, lăng trụ, ngôi sao, khối hai mươi mặt, vòng, đô la, euro, nhân dân tệ, và ảnh của chính bạn. Thêm nữa là «lẫn lộn», mỗi vật một hình dạng.',
  'Как поставить свою картинку?':
    'Đặt ảnh của mình thế nào?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'Trong trò chơi → Hình dạng vật thể → ô «Của tôi». Ảnh vuông là hợp nhất; ảnh dọc 9:16 sẽ bị cắt từ giữa. Bấm «Của tôi» lần nữa để thay.',
  'Можно ли поставить видео?':
    'Dùng video được không?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Được, tối đa 15 giây. Dài hơn thì không nhận. Video vẫn còn sau khi tải lại trang.',
  'Кто такие персонажи?':
    'Các nhân vật là ai?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Tám nhân vật: mèo, người bên cạnh, chó, robot, ma, gấu trúc, ếch, người ngoài hành tinh. Có thể vuốt ve, cù và lắc chúng, chúng đáp lại bằng tiếng và động tác.',
  'Как добавить своё действие?':
    'Thêm hành động của mình thế nào?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Bằng một nút trong mục nhân vật: tên, khẩu lệnh, mô tả và làm bằng gì (tay, chân, đầu hay cả người). Còn bản thân hành động thì chọn trong mười sáu hiệu ứng có sẵn.',
  'Как крутятся предметы?':
    'Vật thể xoay thế nào?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Năm chế độ: thuận trục, ngược trục, lộn qua đỉnh, lộn qua đáy, và lung tung. Vòng xoay từ cú ném được cộng thêm vào chế độ đã chọn.',
  'Как начать эфир?':
    'Bắt đầu buổi phát thế nào?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'Nút «Phát trực tiếp» trong dòng tin, hoặc lệnh thoại «phát trực tiếp». Bạn chọn tiêu đề và chế độ, thế là đang lên sóng. Người xem nhận hình trực tiếp từ bạn.',
  'Какие режимы эфира?':
    'Có những chế độ phát nào?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Máy ảnh và khối: cảnh nằm trên hình máy ảnh, cử chỉ vẫn chạy. Chỉ khối: cảnh không có máy ảnh. Phát sạch: chỉ máy ảnh, không bình luận, không cảm xúc, không quà.',
  'Сколько зрителей выдержит эфир?':
    'Một buổi phát chịu được bao nhiêu người xem?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'Hình đi thẳng từ người phát tới từng người xem, nên phụ thuộc vào đường truyền của người phát: với đường nhà, mười đến mười lăm người xem thoải mái. Phòng lớn hơn thì cần máy chủ trung chuyển.',
  'Что такое подарки?':
    'Quà là gì?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Ba mươi món quà, từ Hoa hồng giá 1 CUBE đến Khối huyền thoại giá 1000. Quà là chuyển CUBE cho người phát trọn vẹn; nền tảng không lấy phần nào.',
  'Как закончить эфир?':
    'Kết thúc buổi phát thế nào?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'Nút «Kết thúc» ở đầu cửa sổ, thấy được ở mọi chế độ. Đóng cửa sổ bằng dấu × không dừng buổi phát: nó vẫn chạy cho tới khi bạn bấm «Kết thúc».',
  'Голос и языки':
    'Giọng nói và ngôn ngữ',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Có những lệnh thoại nào?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Hơn chín mươi: các mục, cửa sổ, tạo mới, dòng tin, trò chơi, hình dạng, nhân vật, điều khiển. Danh sách đầy đủ kèm ô tìm nằm ở trang Lệnh thoại: trình đơn tài khoản → Lệnh thoại, hoặc trong Giao diện, hoặc chỉ cần nói «lệnh thoại».',
  'На каких языках работает голос?':
    'Giọng nói chạy được bằng những thứ tiếng nào?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'Hai mươi thứ tiếng: Nga, Anh (cả giọng Ấn Độ), Ukraina, Đức, Pháp (và giọng Canada), Tây Ban Nha (và giọng Mỹ Latinh), Ý, Bồ Đào Nha, Ba Lan, Thổ Nhĩ Kỳ, Ả Rập (và giọng vùng Vịnh), Việt, Trung, Nhật, Hàn, Hindi. Ngôn ngữ chọn ở trang lệnh và trong Giao diện.',
  'Как включить микрофон?':
    'Bật micro thế nào?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'Nút micro nằm ở thanh trên cùng. Bấm thì nó nghe, bấm lần nữa thì dừng.',
  'Как выключить озвучку?':
    'Tắt trả lời thành tiếng thế nào?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'Ở trang Lệnh thoại có công tắc giữa trả lời thành tiếng và trả lời im lặng. Dù thế nào giọng nói vẫn nghe; chỉ khác ở cách trả lời.',
  'Куда уходит мой голос?':
    'Giọng của tôi đi đâu?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Lệnh giọng nói thường do chính trình duyệt nhận dạng. Chrome và các trình duyệt dựa trên nó gửi âm thanh tới máy chủ của Google; bộ nhận dạng của họ được làm như vậy và nền tảng không quyết định gì ở đó. Nếu trình duyệt không nhận dạng được giọng nói hoặc bộ nhận dạng của nó không hoạt động (điều này xảy ra trên iPhone), âm thanh được gửi từng đoạn ngắn qua máy chủ của chúng tôi tới OpenAI và được chuyển thành văn bản ở đó. Chúng tôi không lưu lại âm thanh. Nếu điều đó không hợp với bạn thì đừng bật micro: mọi thứ đều có nút bấm.',
  'Как поменять тему?':
    'Đổi chủ đề thế nào?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Giao diện → Chủ đề: tối, sáng, hoặc «Máy ảnh», khi đó hình từ máy ảnh làm nền.',
  'Что такое Цвет 1, 2 и 3?':
    'Màu 1, 2 và 3 là gì?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'Màu 1 là tiêu đề, thanh nhập và các thẻ. Màu 2 là chính cửa sổ: nền của trò chuyện và danh sách bình luận. Màu 3 là ảnh bìa và khung trang cá nhân. Mỗi màu có thanh trượt độ trong riêng.',
  'Как поставить обои?':
    'Đặt hình nền thế nào?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Giao diện → Hình nền: một bộ có sẵn hoặc ảnh 9:16 của bạn. Màu 2 phủ lên hình nền như một lớp sắc, còn thanh trượt quyết định đậm nhạt.',
  'Правила и безопасность':
    'Quy tắc và an toàn',
  'Что нельзя выкладывать?':
    'Không được đăng những gì?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Nội dung liên quan đến trẻ em, đe dọa và kêu gọi bạo lực, kích động thù ghét, lừa đảo, hàng cấm, tác phẩm của người khác khi không có quyền, mạo danh, thư rác và hoạt động giả tạo. Đầy đủ trong Quy tắc cộng đồng.',
  'Как работает модерация?':
    'Việc kiểm duyệt diễn ra thế nào?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'Bài đăng, bình luận, tin nhắn nhóm, tên và mô tả được kiểm tra trên máy chủ trước khi đăng. Thứ rõ ràng bị cấm thì không được đăng, thứ còn tranh cãi chuyển cho người xem xét. Chợ và trò chuyện riêng thì không bị kiểm tra.',
  'Виден ли мой IP?':
    'IP của tôi có bị nhìn thấy không?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Có, máy chủ thấy nó, cũng như bất kỳ trang nào trên mạng: không có IP thì nó không biết gửi câu trả lời về đâu. Chế độ ẩn giấu tên và ảnh khỏi người khác, chứ không giấu khỏi máy chủ.',
  'Что вы храните обо мне?':
    'Các bạn lưu gì về tôi?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'Chìa khóa tài khoản, trang cá nhân do chính bạn điền, nội dung của bạn, các bộ đếm theo ngày và dữ liệu kỹ thuật của kết nối. Không thư điện tử, không điện thoại, không mật khẩu, không khóa ví.',
  'Куда жаловаться?':
    'Khiếu nại ở đâu?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Về một nội dung thì bằng nút báo cáo ngay dưới nó. Về mọi thứ khác thì qua hỗ trợ bên trong nền tảng.',
  'Где документы?':
    'Tài liệu ở đâu?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Trình đơn tài khoản → Tài liệu. Có bảy bản: điều khoản, chính sách riêng tư, quy tắc cộng đồng, phần thưởng và hạn mức, swap và thanh toán, đăng ký và chìa khóa, máy ảnh và micro.',
  'Что такое карта?':
    'Bản đồ là gì?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'Bản đồ của nền tảng: 177 quốc gia và 1150 thành phố với tọa độ thật, vị trí mặt trời tính theo giờ hiện tại, phần đêm và bình minh đúng chỗ của chúng trên bầu trời. Hai mươi kiểu xem: từ vũ trụ, Trái Đất ban đêm, ngày và đêm, đường phố của OpenStreetMap, thời tiết, động đất, múi giờ, khối và buổi phát của chúng ta. Mở từ trình đơn tài khoản hoặc bằng lời «bản đồ».',
  'Как проложить маршрут на карте?':
    'Vẽ lộ trình trên bản đồ thế nào?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Chạm điểm đầu trên bản đồ, rồi điểm cuối, và chọn một trong hai mươi con đường. Vòng tròn lớn và đường tà hành, đúng như cách người ta thật sự bay và đi biển. Chỉ trên đất liền và chỉ trên mặt nước: một phép tìm đường thật qua các lục địa, không đặt một bước nào sang phần kia. Theo bóng tối và theo ánh sáng: bám theo phần đêm. Đi ngang các khối, buổi phát và con người: qua những ghim của chúng ta. Lộ trình theo đường phố do máy ngoài OSRM tính; nếu nó không trả lời, chúng tôi nói thẳng.',
  'Видно ли меня на карте?':
    'Tôi có hiện trên bản đồ không?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Chỉ khi chính bạn cắm ghim «tôi ở đây». Nó sống nửa giờ rồi tự xóa, tọa độ được làm tròn tới một cây số ngay trước khi gửi lên máy chủ, còn «gỡ tôi khỏi bản đồ» là xóa bản ghi chứ không phải giấu đi. Không có cái ghim ấy thì bạn hoàn toàn không có trên bản đồ.',
  'Есть ли на карте спутник и пробки?':
    'Bản đồ có ảnh vệ tinh và tình hình giao thông không?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Không. Ảnh vệ tinh và giao thông do các nhà cung cấp trả phí đưa ra kèm khóa. Chỗ cho những lớp ấy đã sẵn sàng: đặt khóa vào là chúng bật lên. Khi chưa có khóa, bản đồ nói thẳng điều đó thay vì vẽ ra một lời nói dối đẹp đẽ.',
  'Что такое забег по улице?':
    'Chạy trên phố là gì?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Một cú nhảy vào bên trong bản đồ: góc nhìn thứ nhất, những ngôi nhà và khúc rẽ thật của chính con phố bạn. Bạn tự chạy: vuốt ngang để đổi làn, ở ngã tư để rẽ, vuốt lên để nhảy, vuốt xuống để trượt. Bạn nhặt khối và né rào chắn cùng những tia sáng. Dọc đường bạn gặp buổi phát, khối và tủ kính của người khác. Cũng có kiểu đi dạo thong thả bằng cần điều khiển. Mở từ trình đơn tài khoản, từ bản đồ bằng nút «Ra phố», hoặc bằng lời «chạy».',
  'Откуда берутся дома в забеге?':
    'Nhà cửa trong phần chạy lấy từ đâu?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Từ OpenStreetMap: đường viền nhà và số tầng thật, đường sá thật với bề rộng và khúc rẽ của chúng. Chúng tôi tính một tầng là ba mét; thiếu số tầng thì lấy chiều cao từ diện tích nền nhà. Không có ảnh chụp phố, thứ đó do các nhà cung cấp trả phí đưa ra. Nếu máy chủ bản đồ bận, trò chơi nói thật điều đó và dựng lên một khu phố của chúng ta.',
  'Что такое шопинг в маркетплейсе?':
    'Mua sắm trong chợ là gì?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'Mục thứ hai của chợ, dành cho đồ vật chứ không phải tệp: mười sáu loại từ quần áo tới nghệ thuật, một thẻ có thương hiệu, cỡ, màu, thông số và tới hai mươi tấm ảnh. Trên mỗi thẻ có một hình xoay mang tên thương hiệu, là một trong hai mươi hình dạng. Mục này không đụng tới tiền: trả tiền và giao hàng là việc giữa người với người, vì thế mới ghi «nhắn cho người bán» chứ không phải «mua bằng CUBE».',
  'Игры, чаты и новое':
    'Trò chơi, trò chuyện và cái mới',
  'Сколько игр в зале?':
    'Trong sảnh có bao nhiêu trò chơi?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Tám, và trò nào cũng chơi được: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Điều khiển bằng ngón tay và bằng bàn phím.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Trò chơi có cho CUBE không?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Không. Trò chơi cho điểm và kỷ lục cá nhân, chúng nằm trong trình duyệt của bạn. Còn CUBE thì máy chủ cộng cho lượt xem và từ quỹ chung; đúc tiền trong trình duyệt sẽ là nói dối.',
  'Как играть в DataMine?':
    'Chơi DataMine thế nào?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Một bàn tám nhân tám. Chạm vào ô là đào dữ liệu lên; con số cho biết bên cạnh có bao nhiêu virus. Nhấn giữ thì cắm cờ. Ba mạng, rồi sang lớp mới.',
  'Как играть в CipherBreak?':
    'Chơi CipherBreak thế nào?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Đoán một mã gồm bốn ký hiệu. Sau mỗi lần thử, vòng tròn đặc nghĩa là ký hiệu đúng chỗ, vòng tròn rỗng nghĩa là nó có trong mã nhưng ở chỗ khác. Tám lần thử.',
  'Как играть в Phantom Escape?':
    'Chơi Phantom Escape thế nào?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Gom năm chìa khóa rồi ra cửa. Các bóng ma bám theo bạn bằng đường ngắn nhất, và mỗi tầng chúng lại đông hơn.',
  'Как играть в Block Trade?':
    'Chơi Block Trade thế nào?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'Một phút rưỡi, trong tay có 1000. Mua rẻ, bán đắt. Điểm của bạn là tất cả phần vượt quá một nghìn.',
  'Как играть в TrustChain?':
    'Chơi TrustChain thế nào?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Chạm các khối theo thứ tự tăng dần khi đồng hồ còn chạy. Sai một lần là chuỗi đứt. Mỗi vòng chuỗi lại dài thêm.',
  'Как играть в CubeBuilder?':
    'Chơi CubeBuilder thế nào?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'Tấm ván chạy ngang, chạm một cái là nó rơi xuống. Phần thừa ra sẽ rụng, và tấm ván hẹp dần. Hụt mất tháp là xong.',
  'Что показывает строка курсов?':
    'Dải giá hiển thị gì?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Ba mươi đồng tiền cùng giá và mức thay đổi trong ngày. Dữ liệu đi qua máy chủ của chúng tôi, nơi giữ lại nửa phút. Dải không bò: màn hình chứa vừa một số nguyên ô và chúng đổi sau vài giây.',
  'Что значит число кубов в шапке?':
    'Con số khối ở thanh đầu nghĩa là gì?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Hiện trong thế giới của bạn có bao nhiêu khối, chính những cái bạn thấy trước mặt. Không phải tổng số khối trên nền tảng.',
  'Можно ли войти вторым аккаунтом?':
    'Tôi đăng nhập bằng tài khoản thứ hai được không?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Được. Trình đơn tài khoản → Thêm tài khoản: chìa khóa hiện tại vẫn nằm trong danh sách, và bạn quay lại nó bằng một chạm từ chính trình đơn ấy. Nhớ được tới tám cái.',
  'Зачем «Сохранить» в окне игры?':
    'Nút Lưu trong cửa sổ trò chơi để làm gì?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Nó nhớ hình dạng vật thể, nhân vật, cử chỉ và kích thước. Lần sau vào, mọi thứ vẫn y như lúc bạn rời đi.',
  'Чем режим отличается от толчка?':
    'Chế độ khác cú đẩy ở chỗ nào?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'Chế độ giữ nguyên cho tới khi bạn chạm lần nữa để tắt, và vẫn sáng. Cú đẩy chạy một lần và không sáng; nó chỉ để lại một vạch mảnh cho biết nó được bấm sau cùng.',
  'Почему кубы больше не исчезают?':
    'Vì sao các khối không còn biến mất?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Những khối mẫu trong tủ kính trước đây sống ngắn, năm phút và mười lăm phút. Giờ chúng được ít nhất nửa ngày và được khởi động lại trước khi hết hạn. Còn khối thật thì sống đúng bằng khoảng thời gian đặt lúc tạo.',
  'Как сделать фото прямо в чат?':
    'Chụp ảnh thẳng vào cuộc trò chuyện thế nào?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'Cái kẹp giấy → Máy ảnh sẽ mở phần chụp của chính chúng tôi. Một chạm là chụp ảnh, nhấn giữ là quay video tới một phút. Thư viện là mục bên cạnh, Ảnh hoặc video.',
  'Что такое галерея переписки?':
    'Thư viện của cuộc trò chuyện là gì?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'Kính lúp ở đầu cuộc trò chuyện mở ô tìm và một ngăn phía trên: ảnh, video, âm thanh và đường dẫn của chính cuộc trò chuyện đó. Nó được gom từ các tin nhắn và không có gì đi đâu cả.',
  'Как удалить сразу несколько сообщений?':
    'Xóa nhiều tin nhắn cùng lúc thế nào?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'Nhấn giữ một tin nhắn sẽ bật chế độ chọn, sau đó đánh dấu những cái bạn muốn và bấm Xóa ở thanh dưới. Tối đa một trăm mỗi lần.',
  'Можно ли изменить своё сообщение?':
    'Tôi sửa được tin nhắn của mình không?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Được, tin của bạn và chỉ tin bằng chữ: trình đơn tin nhắn → Sửa. Bên cạnh sẽ hiện dấu «đã sửa». Cuộc trò chuyện không đóng lại khi bạn sửa.',
  'Что такое сторис?':
    'Tin ngắn trong ngày là gì?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Những bài ngắn sống một ngày, nằm trên danh sách trò chuyện: một tấm ảnh hoặc một video tới một phút. Xem lần lượt từng cái, sau một ngày chúng tự biến mất.',
  'Сколько фото можно в группу?':
    'Một nhóm chứa được bao nhiêu ảnh?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Tối đa bảy ảnh, hoặc một video tới một phút. Thêm vào đó là một biểu tượng trong bộ có sẵn và các thẻ dưới phần mô tả.',
  'Что такое теги группы?':
    'Thẻ của nhóm là gì?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Vài từ cách nhau bằng dấu phẩy, nhờ chúng mà nhóm được tìm thấy khi tìm kiếm.',
  'Видно ли участников группы?':
    'Thành viên nhóm có hiện ra không?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Chủ nhóm quyết định lúc tạo: danh sách thành viên có thể cho mọi người thấy, hoặc chỉ để chủ nhóm thấy.',
  'Почему поле ссылки на видео убрали?':
    'Vì sao bỏ ô nhập đường dẫn video?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Đường dẫn của nơi khác bị hỏng khi người ta xóa ở đầu bên kia, và nền tảng không thể chịu trách nhiệm cho chuyện đó. Video được tải lên dưới dạng tệp vào kho của chính chúng tôi.',
  'Сколько длится видео в посте?':
    'Video trong bài đăng dài được bao nhiêu?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Hiện giờ là tệp tới 50 MB. Trên máy chủ lớn hơn sẽ có các bậc: 15 giây, một phút, ba phút và mười lăm.',
  'Что делает кнопка «Чаевые автору»?':
    'Nút Thưởng cho tác giả làm gì?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Nó chuyển CUBE từ số dư của bạn tới tác giả bài đăng trọn vẹn, nền tảng không giữ phần nào. Mức là 1, 5, 10, 25 hoặc do bạn tự đặt.',
  'Как пожаловаться на видео?':
    'Báo cáo một video thế nào?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'Ba chấm dưới video → Báo cáo: bạn chọn lý do và có thể thêm lời của mình. Nó được chuyển tới người xem xét.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Chia sẻ một bài đăng thế nào?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'Ba chấm dưới video → Chia sẻ. Bạn nhận một đường dẫn và gửi được cho bất kỳ ai.',
  'Куда девается «Сохранить»?':
    'Nút Lưu cất đồ vào đâu?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'Vào trang cá nhân của bạn, trên ngăn đã lưu, dưới biểu tượng dấu trang bên dưới các thẻ của trang.',
  'Что видно в моём профиле?':
    'Trang cá nhân của tôi hiện những gì?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'Hai thẻ: Shorts cho video ngắn, Bài đăng cho tất cả phần còn lại. Chạm vào một thẻ thì nó mở ra như trong dòng tin. Sửa và xóa thì chỉ tác giả mới thấy.',
  'Как изменить профиль?':
    'Sửa trang cá nhân thế nào?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'Nút bút chì trong trang của chính bạn: tên, @tên người dùng, mô tả, loại tài khoản, trạng thái, đường dẫn và địa chỉ.',
  'Чем бизнес-аккаунт отличается?':
    'Tài khoản doanh nghiệp khác ở chỗ nào?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Công khai nghĩa là mọi người đều thấy bạn. Ẩn nghĩa là tên và ảnh được giấu khỏi người khác. Doanh nghiệp thì thêm phần mô tả công việc, các đường dẫn và một địa chỉ.',
  'Что показывает «онлайн» в шапке?':
    'Chữ «trực tuyến» ở thanh đầu cho thấy gì?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Theo máy chủ thì hiện có bao nhiêu người đang ở trên nền tảng. Nó làm mới mỗi nửa phút.',
  'Закрывается ли игра вместе с эфиром?':
    'Trò chơi có đóng cùng với buổi phát không?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Có. Nếu buổi phát có khối thì trò chơi tự tắt khi buổi phát kết thúc; nếu không thì các vật vẫn bay trên một bản đồ trống.',
  'Есть ли смайлы в эфире?':
    'Trong buổi phát có biểu tượng cảm xúc không?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Có, nút biểu tượng cạnh thanh nhập chứa cả bộ chung, đúng bộ như trong trò chuyện.',
  'Что такое «Все вопросы»?':
    '«Tất cả câu hỏi» là gì?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'Sách hướng dẫn đầy đủ của trợ lý: hơn một trăm câu hỏi kèm câu trả lời, xếp theo mục, có tìm theo tiêu đề.',
  'Куда делась кнопка NET?':
    'Nút NET đi đâu rồi?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'Đã bỏ. Nền tảng không tìm trong internet rộng lớn, còn cái nút thì hứa là có. Trợ lý trả lời về nền tảng và tìm khối, người, nhóm và buổi phát.',
  'Почему звук повторялся дважды?':
    'Vì sao âm thanh lặp lại hai lần?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'Có hai đoạn mã khác nhau cùng nói và không đoạn nào cắt lời đoạn kia. Giờ mỗi câu hủy câu trước, và cùng một đoạn chữ không được đọc hai lần liên tiếp.',
  'Как выключить голос совсем?':
    'Tắt hẳn giọng nói thế nào?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'Ở trang Lệnh thoại có công tắc giữa trả lời thành tiếng và trả lời im lặng. Giờ nó tắt thật: trước đây nó chỉ cai quản một lối vào và giọng nói đi vòng qua.',
  'Что хранится только в моём браузере?':
    'Những gì chỉ nằm trong trình duyệt của tôi?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Kỷ lục trò chơi, cài đặt trò chơi với khối, ngôn ngữ đã chọn, chủ đề và hình nền, cùng danh sách tài khoản của bạn. Không thứ nào trong đó đi lên máy chủ.',
  'Почему просят подтвердить удаление?':
    'Vì sao tôi bị hỏi xác nhận khi xóa?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Vì không thể hoàn lại. Trong trò chuyện còn hỏi thêm là gỡ bản nào, chỉ của bạn hay của tất cả.',
  'Что такое «У всех» при удалении?':
    '«Cho tất cả» khi xóa nghĩa là gì?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '«Cho tôi» chỉ giấu tin nhắn khỏi màn hình của bạn. «Cho tất cả» là nhờ máy chủ gỡ nó cả ở phía người kia.',
  'Сколько живёт сообщение с таймером?':
    'Tin nhắn có hạn sống được bao lâu?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'Đúng bằng khoảng bạn chọn: năm phút, một giờ, một ngày, một tuần, hoặc mãi mãi. Nút ∞ cạnh thanh nhập.',
  'Как переслать сообщение?':
    'Chuyển tiếp một tin nhắn thế nào?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Trình đơn tin nhắn → Chuyển tiếp. Bạn chọn gửi cho ai.',
  'Что делает «В избранное»?':
    'Nút Lưu vào mục yêu thích làm gì?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Nó đặt tin nhắn vào mục Đã lưu, cuốn sổ của riêng bạn với ghi chú và những thứ giữ lại.',
  'Как найти сообщение в переписке?':
    'Tìm một tin nhắn trong cuộc trò chuyện thế nào?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'Kính lúp ở đầu cuộc trò chuyện: nó tìm trong chữ, còn các mũi tên nhảy giữa những chỗ khớp. Ngăn ảnh, video, âm thanh và đường dẫn cũng ở ngay đó.',
  'Что такое «Пригласить в группу»?':
    '«Mời vào nhóm» là gì?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'Một đường dẫn trong phần thông tin nhóm: ai mở nó thì vào nhóm.',
  'Можно ли выйти из группы?':
    'Tôi rời nhóm được không?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Được, bằng một nút trong phần thông tin nhóm. Chủ nhóm rời đi thì bản thân nhóm cũng không bị xóa.',
  'Сколько форм у предметов?':
    'Vật thể có bao nhiêu hình dạng?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Hai mươi, thêm ảnh hoặc video của bạn phủ lên chúng, và chế độ lẫn lộn.',
  'Что такое шопинг?':
    'Mua sắm là gì?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'Mục thứ hai của chợ, dành cho đồ vật: mười sáu loại, một thẻ có thương hiệu và tới hai mươi tấm ảnh, cùng một hình xoay mang tên thương hiệu. Trả tiền và giao hàng là việc giữa người với người.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Hãy hỏi bằng lời: ví dụ «kiếm tiền thế nào» hoặc «tìm khối Art».',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'Tìm gì đây? Hãy viết đại loại «tìm khối Art» hoặc «@anna».',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'Về «{что}» thì tôi không có câu trả lời. Thứ tôi biết là nền tảng này: CUBE và phần thưởng, hạn mức, swap, ví, chìa khóa, tín hiệu, khối và nhóm, trò chơi với khối, buổi phát, giao diện và lệnh thoại.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "Phần thưởng đến bằng CUBE mỗi ngày một lần với Silver và Gold; với VIP chỉ là luyện tập: một ngày hoạt động trực tuyến, bài đăng và bình luận của bạn từ 10.000 lượt xem, người được mời đã trả gói, và thưởng cho một tuần, một tháng và một năm liên tục. Mức chính xác có trong «Kiếm tiền».",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Cuộc trò chuyện mới 20, bài đăng 50, bình luận 50, lượt thích 500, lượt theo dõi 500. Lượt xem hoàn toàn không thể thổi phồng. Đếm theo ngày UTC: chạm giới hạn thì hành động đơn giản không được tính, không bị phạt.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Qua swap: bạn đổi CUBE kiếm được sang tiền mã hóa và nhập địa chỉ của mình. Yêu cầu từ 5 $, tối đa 2000 $ mỗi ngày; phí mạng do người nhận trả. Chúng tôi kiểm tra thủ công rồi gửi, thường trong một ngày làm việc. Không có chi trả bằng đô la vào thẻ.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP miễn phí: 3 khối, bảng tin, trò chơi, trò chuyện và nhóm. Silver 14 CUBE mỗi tháng: 11 khối, tín hiệu, chợ, phát trực tiếp và thưởng CUBE. Gold 30 CUBE mỗi tháng: 33 khối và mọi thứ cùng lúc.",
  "Что даёт подписка?":
    "Gói đăng ký mang lại gì?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver và Gold mở thưởng CUBE thật (với VIP chỉ là luyện tập), tín hiệu, chợ, phát trực tiếp và nhiều khối hơn. Từ Silver lên Gold có thể chuyển ngay: phần Silver còn lại được quy đổi thành ngày Gold. Từ Gold xuống Silver chỉ khi Gold hết hạn.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "Cảm xúc cho tác giả biết bạn thích bài đăng. Chúng không mang lại CUBE: bài đăng và bình luận được trả từ 10.000 lượt xem. Mỗi ngày bạn có thể thích tối đa 500 lần.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Ba mươi món quà, từ Hoa hồng giá 1 CUBE đến Khối huyền thoại giá 1000. Một nửa giá quà thuộc về người phát, một nửa ở lại với nền tảng.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Không. Trò chơi cho điểm và kỷ lục cá nhân, lưu trong trình duyệt của bạn. CUBE do máy chủ cộng cho hoạt động và lượt xem: vẽ đồng xu trong trình duyệt sẽ là nói dối.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "Có gì mới trong cửa sổ Trò chơi?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Sáu thẻ: Trò chơi, Ứng dụng, Nghệ thuật, Nhạc, Mới và Của tôi. Trò chơi và ứng dụng do chính mọi người làm, ở Nghệ thuật các họa sĩ đăng tác phẩm, ở Nhạc các nhạc sĩ đăng beat và bài hát. Dấu cộng ở đầu cửa sổ tạo cái mới cho thẻ bạn đang đứng.",
  "Игры, арт и музыка":
    "Trò chơi, nghệ thuật và âm nhạc",
  "Как сделать свою игру или приложение?":
    "Làm sao tạo trò chơi hoặc ứng dụng của riêng tôi?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Cửa sổ Trò chơi, dấu cộng ở đầu, Tạo dự án. Chọn trò chơi hoặc ứng dụng, đặt tên, mô tả, biểu tượng và màu. Thêm tệp JavaScript, Python hoặc HTML và đánh dấu sao tệp chính. Chạy bật dự án ngay tại chỗ, Kiểm tra cho mã qua quy tắc và AI, dấu tích để đăng.",
  "Безопасно ли запускать чужие игры?":
    "Chạy trò chơi của người khác có an toàn không?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Có. Trò chơi chạy trong hộp cát đóng kín và không chạm được tới tài khoản, ví, trò chuyện hay internet. Trước khi phát hành, máy kiểm tra mã: đào coin, đánh cắp khóa và mật khẩu, cố thoát khỏi trò chơi đều không qua được.",
  "Как игра попадает в общий магазин?":
    "Trò chơi vào cửa hàng chung bằng cách nào?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Ban đầu nó nằm ở Mới. Nó chuyển sang cửa hàng khi có 3 lượt thích và ít nhất 70% đánh giá tốt. 5 báo cáo từ những người khác nhau sẽ ẩn trò chơi: chỉ tác giả thấy cho đến khi sửa và qua kiểm tra lại.",
  "Сколько можно выкладывать в сутки?":
    "Mỗi ngày tôi được đăng bao nhiêu?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Trò chơi và ứng dụng, tác phẩm Nghệ thuật và bài Nhạc: mỗi loại 1 với Vip, 3 với Silver, 5 với Gold mỗi ngày. Đếm theo ngày UTC và đặt lại lúc nửa đêm.",
  "Что такое раздел «Арт»?":
    "Mục Nghệ thuật là gì?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "Một thẻ trong cửa sổ Trò chơi dành cho họa sĩ: tác phẩm dạng ô và các tuyển tập Mới, Phổ biến, Của tôi, Bản nháp. Mỗi tác phẩm có thích, tip, quà và Remix.",
  "Как нарисовать и выложить работу?":
    "Làm sao vẽ và đăng tác phẩm?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "Ở thẻ Nghệ thuật bấm dấu cộng: một khung vẽ mở ra với cọ, lớp, bảng màu, tẩy, đổ màu, hoàn tác và lực nhấn. Bạn cũng có thể tải lên ảnh, GIF hoặc hoạt ảnh có sẵn. Bản nháp chỉ lưu trong trình duyệt này, không gửi lên máy chủ.",
  "Что делает «Повторить»?":
    "Remix làm gì?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Mở phiên bản của riêng bạn từ tác phẩm người khác: ở Nghệ thuật là khung vẽ phủ lên ảnh đó, ở Nhạc là phòng thu với nhịp của bài đó.",
  "Что такое раздел «Музыка»?":
    "Mục Nhạc là gì?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "Một thẻ trong cửa sổ Trò chơi với beat và bài hát của tác giả: Tất cả, Beat, Bài hát, Mới, Đã thích và Của tôi. Bạn có thể nghe, thích, gửi tip hoặc quà, thêm vào trình phát của mình hoặc tải về.",
  "Как сделать минус или песню?":
    "Làm sao làm beat hoặc bài hát?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "Ở thẻ Nhạc bấm dấu cộng: phòng thu mở ra. Pad 4×4 cho trống, bass, hợp âm và giọng, lưới nhịp 16 bước với tám mẫu, piano hai quãng tám, trang bài hát để thu giọng trên beat kèm hiệu ứng hoặc trên mp3 của bạn, và trang âm thanh cho nhịp độ và âm lượng các track. Bản nháp tự lưu, dấu tích trộn bài thành mp3 hoặc wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Ai có thể gửi tip hoặc quà cho tác giả?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Bất kỳ ai, cả Vip: không cần gói. Trò chơi, ứng dụng, tác phẩm và bài nhạc đều có nút Tip và Quà.",
  "Играет ли музыка при переходе между разделами?":
    "Nhạc có tiếp tục khi chuyển mục không?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Có. Bài hát tiếp tục ở trang mới từ đúng giây đó, có khoảng dừng ngắn khi tải trang. Nút STOP hoặc dấu X sẽ dừng hẳn.",
  "Что такое соцсети в кубе?":
    "Mạng xã hội trong khối là gì?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "Nút Mạng xã hội có hình quả địa cầu trên thanh thế giới. Chọn nền tảng, thêm liên kết kênh bằng + rồi xem ngay trong khối. Từ khối chỉ có thể viết vào kênh Telegram của chính bạn có bot CubeWorld làm quản trị. Kênh riêng tư không được hỗ trợ.",
  "Соцсети, смайлы и чаты":
    "Mạng xã hội, emoji và trò chuyện",
  "Какие соцсети открыты на моём тарифе?":
    "Gói của tôi mở những mạng xã hội nào?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "Với Vip: Instagram, Telegram, VK và YouTube. Silver và Gold mở cả 23 nền tảng: thêm Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky và nhiều nữa.",
  "Где GIF, стикеры и мемы?":
    "GIF, nhãn dán và meme ở đâu?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "Nút 🙂 ở góc dưới bên phải mọi ô bạn gõ chữ: bài đăng, mô tả, Về tôi và các ô khác. Ở đó có emoji, GIF, nhãn dán, meme và avatar. Ô mã cố ý không có: emoji sẽ làm hỏng mã.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Tôi có thể chuyển tiếp tin nhắn vào Đã lưu không?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Có. Trong cửa sổ Chuyển tiếp, dòng đầu tiên luôn là Đã lưu, sổ ghi chú cá nhân của bạn.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Avatar của tôi",
  "Что такое «Мой аватар»?":
    "“Avatar của tôi” là gì?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Nhân vật làm từ khối vuông của bạn. Bạn chọn cơ thể rồi mặc đồ: 84 món trong tủ miễn phí, đồ trong “Sưu tầm” và của nhà sáng tạo thì mua được, còn món của riêng bạn thì bạn tự làm.",
  "Где открыть «Мой аватар»?":
    "Mở “Avatar của tôi” ở đâu?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Cửa sổ “Trò chơi”, biểu tượng hình người đầu tiên trong hàng thẻ. “Tôi trong thế giới ảo” mở ra: bên trái là nhân vật, bên phải là tủ đồ.",
  "Как одеть аватара?":
    "Mặc đồ cho avatar thế nào?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Chọn một mục trong tủ và chạm vào món đồ: đã mặc. Chạm lần nữa: đã cởi. Mỗi chỗ một món. Món đang mặc có các màu và “Màu riêng”.",
  "Как поменять тело, кожу, глаза и лицо?":
    "Đổi cơ thể, da, mắt và khuôn mặt thế nào?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Mục “Cơ thể”: nhân vật nam hoặc nữ, 11 màu da, 7 màu mắt, 6 biểu cảm và Má hồng.",
  "Что делают кубик и «Начать заново»?":
    "Khối vuông và “Làm lại từ đầu” làm gì?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "Khối vuông phía trên ghép phong cách ngẫu nhiên từ tủ đồ. “Làm lại từ đầu” trả về diện mạo mặc định.",
  "Сохраняется ли мой аватар?":
    "Avatar của tôi có được lưu không?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Có, tự động, sau mỗi thay đổi. Diện mạo nằm trong trình duyệt và trên máy chủ, nên avatar giống nhau trên điện thoại và máy tính.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Tủ có bao nhiêu món, có miễn phí không?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 món trong tám mục: tóc, mũ nón, gương mặt, áo, quần, giày dép, phụ kiện và trên tay. Tất cả miễn phí và hợp cả nhân vật nam lẫn nữ.",
  "Что такое «Коллекции»?":
    "“Sưu tầm” là gì?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "Mục nằm trước “Từ nhà sáng tạo”: 30 dòng, mỗi dòng 28 món, 840 món trả phí. Bậc từ Mini đến Thần thoại, giá từ 0.2 đến 10 000 CUBE. Tiền thuộc về nền tảng.",
  "Как купить вещь для аватара?":
    "Mua món đồ cho avatar thế nào?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Chạm vào món đồ, rồi “Thử” để xem miễn phí, hoặc “Mua với N CUBE”. Món đã mua ở lại mãi mãi và ghi “Đã mua”.",
  "Как создать свою вещь?":
    "Tự làm món đồ thế nào?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "“Từ nhà sáng tạo”, “Tạo món đồ”. Chọn mẫu gốc, màu chính, màu thứ hai và họa tiết, vẽ huy hiệu 10×10, đặt tên và giá. “Tự mặc thử” giữ nó cho bạn, “Đăng lên cửa hàng” cho mọi người thấy.",
  "Как поставить цену своей вещи?":
    "Đặt giá cho món đồ của tôi thế nào?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "Khi đăng, chọn “Miễn phí” hoặc “Bán bằng CUBE”, từ 1 đến 100 000. Sau đó nút đồng xu trên thẻ ở mục “Của tôi” đổi giá.",
  "Сколько вещей можно выкладывать в сутки?":
    "Mỗi ngày tôi được đăng bao nhiêu món?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 món mỗi ngày. Bộ đếm tính theo ngày UTC và đặt lại lúc nửa đêm.",
  "Кому идут деньги за вещи?":
    "Tiền bán món đồ về tay ai?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "Với đồ của nhà sáng tạo, chia đôi: một nửa cho người làm, một nửa cho nền tảng. Quà cũng vậy. Tip cho món đồ đến tay người làm đầy đủ. Với Sưu tầm, tất cả về nền tảng.",
  "Что будет, если на вещь пожалуются?":
    "Điều gì xảy ra nếu món đồ bị báo cáo?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 báo cáo từ những người khác nhau ẩn món đồ: chỉ người làm thấy. Bạn có thể xóa món của mình bằng nút thùng rác.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Tin và nhạc",
  "Цены у авторов":
    "Giá của tác giả",
  "Карта миссий":
    "Bản đồ nhiệm vụ",
  "Дух":
    "Linh hồn",
  "Как сделать историю?":
    "Làm tin thế nào?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "Dấu cộng trên thanh tin hoặc nói «story». Khung 9:16 toàn màn hình mở ra: bên phải «Văn bản», «Nhãn dán», «Âm thanh», «Nhắc đến», «Vẽ», «Tải xuống», bên dưới chú thích, «Tin của bạn» hoặc «Bạn thân» và mũi tên. Tin tồn tại một ngày.",
  "Как добавить музыку к истории?":
    "Thêm nhạc vào tin thế nào?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "Nút «Âm thanh»: tìm kiếm và tâm trạng, dùng thanh trượt chọn đoạn. Không cần tìm, bản nhạc tự được chọn theo màu ảnh. «Không nhạc» bỏ nhạc.",
  "Что такое «Близкие друзья»?":
    "«Bạn thân» là gì?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "Tin chỉ dành cho những người trong danh sách của bạn. Lần đầu nút sẽ đề nghị chọn người, sau đó «Sửa danh sách». Với họ, tin có nhãn «Bạn thân» và viền xanh lá.",
  "Как отметить человека в истории?":
    "Nhắc đến ai đó trong tin thế nào?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "Nút «Nhắc đến», tối đa mười thẻ mỗi tin. Người xem chạm vào thẻ và tới trang người đó.",
  "Можно ли сохранить свою историю себе?":
    "Tôi có thể lưu tin của mình không?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Có, nút «Tải xuống» trong trình chỉnh sửa lưu khung hoàn chỉnh vào thiết bị.",
  "Как добавить музыку к посту или шорту?":
    "Thêm nhạc vào bài đăng hoặc short thế nào?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "Khi tạo bài đăng hoặc short, nút «Nhạc», cùng cửa sổ như ở tin. Trên bảng tin, bản nhạc phát cùng bài đăng.",
  "Можно ли продавать свою игру, арт или трек?":
    "Tôi có thể bán trò chơi, nghệ thuật hay bản nhạc của mình không?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Có. Khi đăng chọn «Miễn phí» hoặc «Bán bằng CUBE», từ 1 đến 100.000. Không cần gói thuê bao, gói Vip cũng được.",
  "Почему работа размыта или не играет?":
    "Vì sao tác phẩm bị mờ hoặc không phát?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "Đó là tác phẩm trả phí. Nghệ thuật mờ đến khi mua, bản nhạc không có tiếng, trò chơi không chạy. Nút «Mua với N CUBE» mở nó cho bạn mãi mãi.",
  "Как поменять цену своей работы?":
    "Đổi giá tác phẩm của tôi thế nào?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Nghệ thuật và bản nhạc: bằng nút giá trong cửa sổ tác phẩm. Trò chơi và ứng dụng: trong trình chỉnh sửa. Ai đã mua vẫn giữ.",
  "Кому идут деньги за покупку работы?":
    "Ai nhận tiền khi tác phẩm được mua?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Chia đôi: một nửa cho tác giả, một nửa cho nền tảng. Quà cho tác phẩm cũng chia như vậy. Tip đến tay tác giả đầy đủ.",
  "Что такое карта миссий?":
    "Bản đồ nhiệm vụ là gì?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "Giới thiệu CubeWorld từng bước, như chơi hết một trò chơi: 125 cấp-hành tinh trong 25 vùng, từ chìa khóa đến danh hiệu «Trí tuệ và Linh hồn CubeWorld». Mỗi cấp có giải thích và nút «Bắt đầu» đưa bạn thẳng tới đó.",
  "Где открыть карту миссий?":
    "Mở bản đồ nhiệm vụ ở đâu?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "Tên lửa trên trang chủ, tên lửa trong thế giới giữa quả địa cầu và «Trò chơi», đầu các mục, menu linh hồn hoặc nói «nhiệm vụ». Sau khi có chìa khóa, bản đồ tự mở.",
  "Как засчитывается уровень?":
    "Cấp được tính thế nào?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "Máy chủ thấy chính việc làm: bài đăng, nhóm, buổi phát, bản nhạc. Cấp làm quen được tính khi bạn ghé xem qua «Bắt đầu», bài học bằng «Đã hiểu». Việc bạn làm trước đó tự được tính.",
  "Можно ли пропустить уровень?":
    "Tôi có thể bỏ qua một cấp không?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Có, «Bỏ qua, tôi biết rồi». Con đường đi tiếp nhưng không có kinh nghiệm và vàng. Làm việc đó sau thì cấp được tính.",
  "Какие есть звания?":
    "Có những danh hiệu nào?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Tia lửa từ 0 cấp, Khách từ 5, Linh hồn từ 15, Cư dân từ 30, Bậc thầy từ 45, Nhà sáng tạo từ 60, Ngôi sao từ 75, Huyền thoại từ 90. Cả 125 cấp cho danh hiệu «Trí tuệ và Linh hồn CubeWorld».",
  "Что значит «Портфолио: лицо или аноним»?":
    "«Hồ sơ: lộ mặt hoặc ẩn danh» nghĩa là gì?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "Đó là bạn với tư cách một con người. Đặt ảnh hoặc video vào hồ sơ để mọi người nhận ra, hoặc bấm «Giữ ẩn danh». Cả hai cách đều tính cấp.",
  "Что за уровень «Тренажёр Kvarc»?":
    "Cấp «Trình luyện Kvarc» là gì?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "Kvarc là trình mô phỏng sàn tiền mã hóa trong «Kiếm tiền». Mở nó và học phần hướng dẫn, sau đó nó tự dẫn bạn.",
  "Что такое дух?":
    "Linh hồn là gì?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "Đó là thiên thần hộ mệnh của bạn. Avatar của bạn bên trong một hình bằng kính. Nó bay trên mọi trang và phía trên cửa sổ, chạm vào là mở menu. Khách chưa có chìa khóa thấy nó trên trang chủ.",
  "Как поменять форму духа?":
    "Đổi hình dạng linh hồn thế nào?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Menu linh hồn → «Màu và độ trong suốt». Có 20 hình dạng trong thanh trượt, từ lập phương và cầu tới trái tim và tia chớp. Bên trong «Avatar của tôi bên trong» hoặc «Chỉ ánh sáng».",
  "Как поменять цвет и прозрачность духа?":
    "Đổi màu và độ trong của linh hồn thế nào?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Menu linh hồn → «Màu và độ trong suốt», hai thanh trượt, «Xong». Lựa chọn cũng lưu trên máy chủ, thiết bị khác vẫn cùng linh hồn.",
  "Как передвинуть духа?":
    "Di chuyển linh hồn thế nào?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Kéo nó bằng ngón tay hoặc chuột tới đâu tùy ý. Vị trí được ghi nhớ.",
  "Что в меню духа?":
    "Menu linh hồn có gì?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Chạm vào linh hồn: «Bản đồ nhiệm vụ», «Mặc đồ cho avatar», «Màu và độ trong suốt», «Hồ sơ năng lực», «Nhạc», «Ẩn linh hồn». Khách dùng được bản đồ, màu và nhạc.",
  "Как спрятать или вернуть духа?":
    "Ẩn hoặc gọi lại linh hồn thế nào?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "«Ẩn linh hồn» trong menu của nó. Gọi lại: mở bản đồ nhiệm vụ, chạm linh hồn ở trên cùng và chọn «Cho bay».",
  "Что за иконка аватара в профиле?":
    "Biểu tượng avatar trong hồ sơ là gì?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "Biểu tượng đầu tiên ở đầu hồ sơ. Nó mở hình 3D của người đó, có thể xoay. Trong hồ sơ của bạn có nút «Sửa avatar».",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Tôi có thể tặng tip hoặc quà cho ai đó chỉ vì muốn thế không?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Có: trong hồ sơ người khác, biểu tượng avatar → «Tip» hoặc «Quà». Không phải cho bài đăng hay tác phẩm, chỉ vì muốn thế. Tip đến tay người đó đầy đủ, quà chia đôi với nền tảng.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Đưa avatar của tôi vào «Nhảy cùng khối» thế nào?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "«Nhảy cùng khối» → «Nhân vật» → ô đầu tiên «Avatar của tôi». Nó đứng giữa thế giới thay cho gấu trúc, các khối bay quanh. Vuốt ve, cù, đánh, cử chỉ, hành động riêng và giọng nói đều hoạt động, hiện trong 2D, 3D và khi phát trực tiếp.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Gửi CUBE cho tác giả. Tip là khoản trả riêng: đến tay tác giả đầy đủ, nền tảng không giữ lại gì. Số tiền 1, 5, 10, 25 hoặc tự nhập.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Nhắn cho bạn bè bằng giọng nói thế nào?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Bật micrô và nói “mở trò chuyện với …” kèm tên bạn, rồi “viết cho …” và nội dung. Nội dung nằm trong ô và chỉ được gửi khi bạn nói riêng từ “gửi”. Từ “hủy” sẽ xóa nó. Tên viết bằng chữ Latinh và chữ Kirin đều được hiểu.",
  "Как стереть текст голосом?":
    "Làm sao xóa văn bản bằng giọng nói?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Dùng được trong trò chuyện, nhóm và mục “Đã lưu”. “xóa văn bản” làm trống ô nhập, “xóa từ cuối” bỏ một từ, “khôi phục văn bản” đưa phần đã xóa trở lại. Tin nhắn đã gửi không bao giờ bị xóa bằng giọng nói. Để viết cho chính mình, hãy nói “viết vào yêu thích” rồi nội dung.",
  "Как писать в группу голосом?":
    "Viết vào nhóm bằng giọng nói thế nào?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Nói “mở nhóm …” kèm tên nhóm của bạn, hoặc “viết vào nhóm …”, tên nhóm và nội dung. Từ nói riêng “gửi” sẽ gửi đi.",
  "Как создавать голосом арты, товары и посты?":
    "Tạo tranh, sản phẩm và bài đăng bằng giọng nói thế nào?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Mở cửa sổ tạo mới và nói tên ô rồi giá trị: “tên …”, “mô tả …”, “giá 50”. Nút được nhấn bằng tên của nó, khung vẽ còn hiểu cả màu sắc. Từ nói riêng “xong” sẽ đăng. Tiền và việc xóa không bao giờ xác nhận bằng giọng nói, chỉ bằng ngón tay.",
  "Как искать голосом?":
    "Tìm kiếm bằng giọng nói thế nào?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Nói “tìm kiếm” và thứ bạn cần. Ở trang chợ, câu này tìm sản phẩm.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Gần như mọi thứ đều dùng được bằng giọng nói: các mục, trò chuyện, nhóm, biểu mẫu, tìm kiếm, trò chơi với khối. Danh sách đầy đủ ở trang lệnh giọng nói, mở từ Giao diện hoặc bằng giọng nói. Ở đó cũng chọn được trả lời thành tiếng hay im lặng.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "Bằng cả 33 ngôn ngữ của ứng dụng. Ngôn ngữ nói được chọn ở trang lệnh và trong Giao diện; khi chưa chọn thì trùng với ngôn ngữ ứng dụng.",
});
