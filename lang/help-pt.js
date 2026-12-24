/* ═══════════════════════════════════════════════════════════════════════
   HELP — справочник помощника

       lang/help-pt.js      (машинка — shared/lang.js, CW.довезти('help'))

   Сто двенадцать вопросов с ответами, короткие ответы по словам и
   названия разделов. Везёт это окно помощника, а не все страницы:
   тридцать килобайт на язык.

   Слова, по которым вопрос УЗНАЁТСЯ, здесь не нужны: вопрос узнаётся
   по словам самого перевода.

   Ключ — русская фраза из кода, её трогать нельзя. Правится только
   правая сторона.
   ═══════════════════════════════════════════════════════════════════════ */
CW.словарь('pt', {

  /* ── разделы программы и короткие ответы по словам ── */
  'Посты, видео и кружки. Отсюда же открываются комментарии и реакции.':
    'Publicações, vídeos e clipes redondos. Daqui abrem-se também os comentários e as reações.',
  'Личная переписка, голосовые и видеокружки, избранное.':
    'Conversas privadas, mensagens de voz e vídeos redondos, guardados.',
  'Публичные сообщества: общий чат, лента событий, участники.':
    'Comunidades públicas: um chat comum, um feed de eventos, os membros.',
  'Торговые сигналы: направление, вход, цель и стоп. Сервер сам следит за ценой.':
    'Sinais de trading: direção, entrada, alvo e stop. O servidor vigia o preço sozinho.',
  'Объявления и обмен между людьми.':
    'Anúncios e troca entre pessoas.',
  'Ставки начислений, свайп и всё, за что приходит CUBE.':
    'Taxas de recompensa, o swap e tudo por que chega CUBE.',
  'Баланс CUBE, пополнение, вывод и история.':
    'O teu saldo de CUBE, carregamentos, levantamentos e histórico.',
  'Что происходит с твоими кубами и постами в цифрах.':
    'O que se passa com os teus cubos e publicações, em números.',
  'CUBE: внутренняя валюта площадки. Её начисляет сервер раз в сутки за активность: активный день, свои посты и комментарии, приглашённые. В свайпе цена CUBE закреплена: 1 CUBE = $0.50.':
    'CUBE é a moeda interna da plataforma. O servidor credita-a uma vez por dia por atividade: dia ativo, as tuas publicações e comentários, as pessoas que convidaste. Dentro do swap o preço do CUBE está fixado: 1 CUBE = $0.50.',
  'Начисления сервер закрывает раз в сутки. Считаются: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки всегда свежие в разделе «Заработать».':
    'O servidor fecha as recompensas uma vez por dia. Conta: um dia ativo online, as tuas publicações e comentários a partir de 10 mil visualizações, convidados que pagaram a subscrição, e acréscimos por uma semana, um mês e um ano seguidos. As taxas exatas estão sempre atualizadas em Ganhar.',
  'Чтобы накрутками ничего нельзя было надуть, сервер держит суточные пределы: новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе, они считаются только по настоящим показам. Сколько осталось сегодня, видно в «Заработать».':
    'Para que nada possa ser inflado com batota, o servidor mantém limites diários: 20 conversas novas, 500 gostos, 50 comentários, 500 seguimentos. As visualizações não se inflam de maneira nenhuma, contam-se só por exibições reais. Quanto resta hoje vê-se em Ganhar.',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети, курс берётся на момент заявки, CUBE считается по $0.50. Приём и вывод идут через платёжного провайдера, чужие ключи от бирж и кошельков мы не берём и не храним. Вывести можно только заработанное, а не то, что начислено в подарок.':
    'O swap troca cripto por CUBE e ao contrário: 16 moedas e as suas redes, a cotação é tomada no momento do pedido, o CUBE conta-se a $0.50. As entradas e os levantamentos passam por um fornecedor de pagamentos; não aceitamos nem guardamos chaves de corretoras ou de carteiras de ninguém. Só se pode levantar o que foi ganho, não o que foi creditado de presente.',
  'Кошелёк показывает баланс CUBE, историю и кнопки пополнения и вывода. Пополнение и вывод, через свайп.':
    'A carteira mostra o teu saldo de CUBE, o histórico e os botões de carregar e levantar. Carregar e levantar faz-se pelo swap.',
  'Ключ открывает возможности: Free, база, Silver, расширенно, Gold, больше кубов и аналитика. Ключи покупаются за CUBE. Подписка Premium даёт долю в фонде наград по вкладу за месяц.':
    'Uma chave abre possibilidades: Free é o básico, Silver é alargado, Gold dá mais cubos e estatísticas. As chaves compram-se com CUBE. A subscrição Premium dá uma parte do fundo de recompensas conforme o teu contributo do mês.',
  'Сигнал: это направление, точка входа, цель и стоп. Сервер сам следит за ценой и закрывает сигнал по цели или стопу. Ключи от бирж мы не просим: торгуешь ты сам, у себя.':
    'Um sinal é uma direção, um ponto de entrada, um alvo e um stop. O servidor vigia o preço sozinho e fecha o sinal no alvo ou no stop. Não pedimos chaves de corretoras: negoceias tu, no teu sítio.',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500, дальше сервер их просто не считает.':
    'Uma reação debaixo de uma publicação traz CUBE ao autor. Podem dar-se até 500 gostos por dia; a partir daí o servidor simplesmente deixa de os contar.',
  'Куб: твоё пространство: чат, лента, приватные комнаты и таймер жизни. Создаётся через «+» в мире. Людей зовут по ссылке или ключу куба.':
    'Um cubo é o teu próprio espaço: chat, feed, salas privadas e um temporizador de vida. Cria-se com o «+» no mundo. As pessoas são convidadas por ligação ou pela chave do cubo.',
  'Куб: это отдельный мир внутри площадки: у него своё имя, обложка, чат, лента и срок жизни. Кубы видно на карте, по ним можно ходить и в них можно вступать.':
    'Um cubo é um mundo à parte dentro da plataforma: tem o seu nome, capa, chat, feed e tempo de vida. Os cubos veem-se no mapa, pode andar-se por eles e pode entrar-se neles.',
  'Группы: публичные сообщества: общий чат, лента событий и список участников. Создать свою можно в разделе «Группы».':
    'Os grupos são comunidades públicas: um chat comum, um feed de eventos e uma lista de membros. Podes criar o teu na secção Grupos.',
  'Игра с кубами открывается кнопкой на карте. Действия делятся на толчки (взрыв, броски, подбросить, фейерверк, хаос) и режимы (уронить или невесомость, одно из двух, магнит, вихрь, заморозка). Режимы складываются и держатся, пока их не снимут. Всё это работает кнопкой, жестом перед камерой и голосом.':
    'O jogo com cubos abre-se com um botão no mapa. As ações dividem-se em empurrões (explosão, lançamentos, atirar ao ar, fogo de artifício, caos) e modos (deixar cair ou sem gravidade, um dos dois, íman, remoinho, congelar). Os modos somam-se e mantêm-se até serem desligados. Tudo isto funciona com o botão, com um gesto à frente da câmara e com a voz.',
  'В игре можно включить жесты: взмах в сторону, бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Картинка с камеры никуда не уходит, всё считается прямо на твоём устройстве.':
    'No jogo podem ligar-se os gestos: um movimento para o lado é lançar, para cima é atirar ao ar, para baixo é deixar cair, a palma para a frente é a explosão, um círculo é o remoinho, as duas mãos são o caos. A imagem da câmara não vai para lado nenhum, tudo é calculado no teu próprio aparelho.',
  'Предметы бывают не только кубами: кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань. Можно поставить свою картинку или своё видео до 15 секунд, вертикальное 9:16 обрежется по центру в квадрат.':
    'Os objetos não são só cubos: cristal, triângulo, octaedro, esfera, pirâmide, prisma, estrela, icosaedro, anel, dólar, euro, yuan. Podes pôr a tua própria imagem ou o teu próprio vídeo até 15 segundos; um vertical 9:16 é cortado a partir do centro num quadrado.',
  'В игре есть восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка и пришелец. Их можно гладить, щекотать и тормошить, они отвечают голосом и движением. Своё действие добавляется кнопкой: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом.':
    'O jogo tem oito personagens: um gato, um vizinho, um cão, um robô, um fantasma, um panda, uma rã e um extraterrestre. Pode fazer-se-lhes festas, cócegas e sacudi-los, e respondem com voz e movimento. A tua própria ação acrescenta-se com um botão: um nome, um comando, uma descrição e com que a fazer, com a mão, o pé, a cabeça ou o corpo todo.',
  'Оформление меняет цвет и прозрачность окон: Цвет 1, шапки и строки, Цвет 2, само окно, Цвет 3, обложка и рамка портфолио. Обои для переписки выбираются там же, можно поставить свои в 9:16.':
    'O aspeto muda a cor e a transparência das janelas: a Cor 1 são os cabeçalhos e as barras, a Cor 2 é a própria janela, a Cor 3 é a capa e a moldura do portefólio. Os fundos das conversas escolhem-se no mesmo sítio, e podes pôr os teus em 9:16.',
  'Голосом работает почти всё: разделы, игра, формы, персонажи, больше девяноста команд. Полный список на всех двадцати языках, на странице «Голосовые команды»: открывается из «Оформления» или голосом «голосовые команды». Там же переключатель, отвечать вслух или молча.':
    'Quase tudo funciona por voz: as secções, o jogo, as formas, as personagens, mais de noventa comandos. A lista completa nas vinte línguas está na página Comandos de voz: abre-se a partir de Aspeto ou dizendo «comandos de voz». O interruptor para responder em voz alta ou em silêncio também está lá.',
  'Документы открываются из кабинета: меню аккаунта → «Документы». Их семь: пользовательское соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон. Можно и голосом, скажи «документы».':
    'Os documentos abrem-se a partir do menu da conta → Documentos. São sete: as condições de utilização, a política de privacidade, as regras da comunidade, recompensas e limites, swap e pagamentos, subscrição e chaves, câmara e microfone. Também por voz, basta dizer «documentos».',
  "Пригласи друга по своей ссылке: когда он впервые пополнит счёт, вы оба получите CUBE в подарок, а когда он оплатит подписку, CUBE придут и тебе. Подарок работает, если ты сам хоть раз пополнял счёт. Ссылка в «Рефералах» и под кнопкой «Позвать друга».":
    "Convide um amigo com o seu link: quando ele recarregar pela primeira vez, vocês dois recebem um bónus de CUBE, e quando ele pagar uma assinatura, você também recebe CUBE. O bónus funciona se você já recarregou pelo menos uma vez. O link está em «Indicações» e no botão «Convidar um amigo».",
  'Портфолио: витрина профиля: обложка, описание и работы. Оформление обложки и рамки меняется Цветом 3.':
    'O portefólio é a montra do perfil: capa, descrição e trabalhos. O aspeto da capa e da moldura muda-se com a Cor 3.',
  'Аналитика показывает, что происходит с кубами и постами: просмотры, реакции, приток людей.':
    'As estatísticas mostram o que se passa com os teus cubos e publicações: visualizações, reações, gente que chega.',
  'В профиле можно скрыть имя и аватар, вместо них будет анонимный номер. Но это прячет тебя от других людей, а не от сервера: IP-адрес соединения видит любой сайт в интернете, и наш тоже. Ничего, что прячет IP, в приложении нет.':
    'No perfil podes esconder o teu nome e a tua foto; em vez deles fica um número anónimo. Mas isso esconde-te das outras pessoas, não do servidor: o endereço IP de uma ligação é visto por qualquer site da internet, o nosso também. Na aplicação não há nada que esconda o IP.',
  'Маркетплейс: объявления и обмен между людьми.':
    'O mercado são anúncios e troca entre pessoas.',
  'Посты, комментарии, реклама, имена и описания проходят проверку. Явно запрещённое не публикуется, спорное уходит на ручной разбор. Маркетплейс эта проверка не трогает.':
    'As publicações, os comentários, a publicidade, os nomes e as descrições passam por uma verificação. O claramente proibido não é publicado, o duvidoso vai para análise manual. O mercado não é tocado por esta verificação.',
  'Привет. Я помощник площадки: отвечаю про кубы, начисления, кошелёк, игру и настройки, а ещё ищу кубы, людей и группы. Спроси словами, например, «как заработать», «найди куб Art», «кто такой @anna». Про остальной мир, вкладка NET рядом.':
    'Olá. Sou o ajudante da plataforma: respondo sobre os cubos, as recompensas, a carteira, o jogo e as definições, e também encontro cubos, pessoas e grupos. Pergunta por palavras, por exemplo «como ganhar», «encontra o cubo Art», «quem é o @anna». Para o resto do mundo há o separador NET aqui ao lado.',

  /* ── CUBE и деньги · ключи и подписка ── */
  'CUBE и деньги':
    'CUBE e dinheiro',
  'Что такое CUBE?':
    'O que é o CUBE?',
  'CUBE: внутренние баллы площадки. Их начисляет сервер раз в сутки за активность. В свайпе цена закреплена: 1 CUBE = $0.50. Это не ценная бумага и не обещание дохода.':
    'CUBE são os pontos internos da plataforma. O servidor credita-os uma vez por dia por atividade. No swap o preço está fixado: 1 CUBE = $0.50. Não é um valor mobiliário nem uma promessa de rendimento.',
  'Как заработать?':
    'Como se ganha?',
  'Считает сервер и закрывает день раз в сутки: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, реакции под твоими постами, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки, в «Заработать».':
    'Conta o servidor e fecha o dia uma vez em cada 24 horas: dia ativo online, as tuas publicações e comentários a partir de 10 mil visualizações, reações debaixo das tuas publicações, convidados que pagaram a subscrição, e acréscimos por uma semana, um mês e um ano seguidos. As taxas exatas estão em Ganhar.',
  'Какие лимиты в сутки?':
    'Que limites há por dia?',
  'Новых чатов 20, лайков 500, комментариев 50, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC; упёрся, действие просто не засчитывается, наказания за это нет.':
    '20 conversas novas, 500 gostos, 50 comentários, 500 seguimentos. As visualizações não se inflam de maneira nenhuma. A contagem vai por dias UTC; se chegares ao limite, a ação simplesmente não conta, e não há castigo por isso.',
  'Что считается накруткой?':
    'O que conta como batota?',
  'Пачки аккаунтов, автоматические лайки и подписки, покупка просмотров, сговор ради взаимных реакций. Начисления, полученные так, списываются.':
    'Lotes de contas, gostos e seguimentos automáticos, compra de visualizações, combinações para reagir uns aos outros. As recompensas obtidas assim são retiradas.',
  'Как работает свайп?':
    'Como funciona o swap?',
  'Свайп меняет крипту на CUBE и обратно: 16 монет и их сети. Курс крипты берётся на момент заявки, CUBE считается по $0.50. Приём и отправка, через платёжного провайдера.':
    'O swap troca cripto por CUBE e ao contrário: 16 moedas e as suas redes. A cotação da cripto é tomada no momento do pedido, o CUBE conta-se a $0.50. Receber e enviar passa por um fornecedor de pagamentos.',
  'Как пополнить кошелёк?':
    'Como carrego a carteira?',
  'Через свайп: создаёшь заявку, получаешь адрес и сумму, отправляешь перевод со своего кошелька. Важно, чтобы монета и сеть совпали с заявкой, иначе перевод не вернуть.':
    'Pelo swap: crias um pedido, recebes um endereço e um valor, e envias a transferência da tua própria carteira. É importante que a moeda e a rede coincidam com o pedido, senão a transferência não se recupera.',
  'Как вывести деньги?':
    'Como levanto dinheiro?',
  'Заявка на вывод создаётся на твой адрес, комиссию сети платит получатель. Вручную проверяем и отправляем, обычно в течение рабочего дня.':
    'O pedido de levantamento é criado para o teu endereço, e a comissão da rede é paga por quem recebe. Verificamos e enviamos à mão, normalmente dentro de um dia útil.',
  'Почему вывести можно не всё?':
    'Porque não posso levantar tudo?',
  'Выводится только заработанное. CUBE, начисленные в подарок или бонусом, тратятся внутри площадки, но не выводятся, иначе достаточно было бы раздать подарки и вывести их деньгами.':
    'Só se levanta o que foi ganho. Os CUBE creditados de presente ou como bónus gastam-se dentro da plataforma mas não se levantam; senão bastava distribuir presentes e tirá-los em dinheiro.',
  'Какие монеты поддерживаются?':
    'Que moedas são aceites?',
  '16 монет и их сети: BTC, ETH, USDT, USDC, BNB и ещё одиннадцать из первой десятки по обороту. Полный список и сети, в окне свайпа.':
    '16 moedas e as suas redes: BTC, ETH, USDT, USDC, BNB e mais onze das primeiras por volume. A lista completa com as redes está na janela do swap.',
  'Что если отправил не в ту сеть?':
    'E se enviei pela rede errada?',
  'Перевод в блокчейне необратим. Напиши в поддержку сразу: иногда помочь можно, но обещать этого нельзя. Поэтому сеть в заявке и в кошельке должны совпадать.':
    'Uma transferência na cadeia de blocos não se desfaz. Escreve ao apoio já: às vezes dá para ajudar, mas não se pode prometer. Por isso a rede do pedido e a da tua carteira têm de coincidir.',
  'Берёте ли вы ключи от бирж?':
    'Aceitam chaves de corretoras?',
  'Нет. Ни ключей от бирж, ни seed-фраз, ни доступа к кошельку мы не просим и не принимаем. Если кто-то от имени площадки просит такое, это мошенник.':
    'Não. Não pedimos nem aceitamos chaves de corretoras, nem frases-semente, nem acesso à tua carteira. Se alguém pedir isso em nome da plataforma, é um burlão.',
  'Платите ли вы налоги за меня?':
    'Pagam os meus impostos?',
  'Нет. Что должен государству, решаешь и платишь сам. Мы не налоговый агент.':
    'Não. O que deves ao Estado decides e pagas tu. Não somos agente fiscal.',
  'Ключи и подписка':
    'Chaves e subscrição',
  'Какие бывают ключи?':
    'Que chaves existem?',
  'Free: база, Silver: расширенно, Gold, больше кубов и аналитика. Ключ повышается за CUBE в «Магазине ключей».':
    'Free é o básico, Silver é alargado, Gold dá mais cubos e estatísticas. A chave sobe com CUBE na Loja de chaves.',
  'Что даёт Premium?':
    'O que dá o Premium?',
  'Долю в фонде наград, эфиры, свои сигналы, аналитику куба, создание файлов, продажу на маркетплейсе, чаевые и подарки, больше кубов и больше места под файлы. Полный список в «Документах».':
    'Uma parte do fundo de prémios, diretos, os teus sinais, análise do cubo, criação de ficheiros, venda no mercado, gorjetas e presentes, mais cubos e mais espaço. A lista completa está em «Documentos».',
  'Сколько стоит подписка?':
    'Quanto custa a subscrição?',
  'Сильвер: 14 CUBE в месяц или 120 CUBE за год. Голд: 30 CUBE в месяц или 252 CUBE за год. Точные цифры всегда в окне подписки.':
    'Prata custa 14 CUBE por mês ou 120 CUBE por ano. Ouro, 30 CUBE por mês ou 252 CUBE por ano. Os números exatos estão sempre na janela da subscrição.',
  'Как отменить подписку?':
    'Como cancelo a subscrição?',
  'В любой момент: она доработает оплаченный срок и не продлится. Оплаченное за текущий срок не возвращается, кроме случаев, когда возврат требует закон.':
    'A qualquer momento: cumpre o prazo pago e não se renova. O que foi pago pelo prazo atual não é devolvido, exceto quando a lei exige a devolução.',
  'Я потерял ключ: что делать?':
    'Perdi a minha chave, o que faço?',
  'Восстановить нельзя. Ни почты, ни телефона мы не спрашиваем, и убедиться, что аккаунт твой, нам нечем. Ключ, это и есть аккаунт, храни его там, где не потеряешь.':
    'Não se pode recuperar. Não pedimos nem email nem telefone, por isso não temos como confirmar que a conta é tua. A chave é a conta; guarda-a onde não a percas.',
  'Можно ли передать ключ другому?':
    'Posso dar a minha chave a outra pessoa?',
  'Можно, но всё, что сделают под ним, считается сделанным тобой.':
    'Podes, mas tudo o que fizerem com ela conta como feito por ti.',
  'Кубы и группы':
    'Cubos e grupos',
  'Что такое куб?':
    'O que é um cubo?',
  'Куб: отдельный мир внутри площадки: своё имя, обложка, чат, лента, приватные комнаты и срок жизни. Кубы видно на карте, в них можно вступать.':
    'Um cubo é um mundo à parte dentro da plataforma: nome próprio, capa, chat, feed, salas privadas e tempo de vida. Os cubos veem-se no mapa e pode entrar-se neles.',
  'Как создать куб?':
    'Como crio um cubo?',
  'Через «+» в мире или в «Моей вселенной». Задаёшь имя, обложку, тип и срок жизни. Людей зовут по ссылке или ключу куба.':
    'Com o «+» no mundo ou no Meu universo. Defines o nome, a capa, o tipo e o tempo de vida. As pessoas são convidadas por ligação ou pela chave do cubo.',
  'Что такое таймер жизни куба?':
    'O que é o temporizador de vida do cubo?',
  'Куб живёт заданное время и потом закрывается. Срок выбирается при создании, от часа до года.':
    'Um cubo vive um tempo definido e depois fecha. O prazo escolhe-se ao criá-lo, de uma hora a um ano.',

  /* ── лента, игра, эфиры ── */
  'Что такое группы?':
    'O que são os grupos?',
  'Публичные сообщества: общий чат, лента событий и список участников.':
    'Comunidades públicas: um chat comum, um feed de eventos e uma lista de membros.',
  'Как найти куб или человека?':
    'Como encontro um cubo ou uma pessoa?',
  'Напиши прямо здесь: «найди куб Art», «@anna», «группа фото». Я поищу по площадке и покажу карточками, кубы, людей, группы и эфиры, которые идут прямо сейчас.':
    'Escreve aqui mesmo: «encontra o cubo Art», «@anna», «grupo de fotografia». Procuro na plataforma e mostro cartões: cubos, pessoas, grupos e diretos que estão a acontecer agora mesmo.',
  'Лента и посты':
    'Feed e publicações',
  'Как выложить пост?':
    'Como publico uma publicação?',
  'Кнопкой создания в ленте. Можно видео, картинку, заголовок и описание.':
    'Com o botão de criar no feed. São permitidos um vídeo, uma imagem, um título e uma descrição.',
  'Почему пост не опубликовался?':
    'Porque é que a minha publicação não foi publicada?',
  'Текст не прошёл проверку перед публикацией. Причину показывает сообщение, запрещённые товары, мошенничество, угрозы и так далее. Правила, в «Документах», а если это ошибка, напиши в поддержку.':
    'O texto não passou a verificação antes de publicar. A mensagem indica o motivo: produtos proibidos, fraude, ameaças e assim por diante. As regras estão em Documentos, e se for um engano, escreve ao apoio.',
  'Что дают реакции?':
    'O que dão as reações?',
  'Реакция под постом приносит автору CUBE. Лайков в сутки можно поставить до 500.':
    'Uma reação debaixo de uma publicação traz CUBE ao autor. Podem dar-se até 500 gostos por dia.',
  'Как пожаловаться на пост?':
    'Como denuncio uma publicação?',
  'Кнопка жалобы есть под каждым постом и сообщением. Жалоба уходит на разбор человеком.':
    'Debaixo de cada publicação e de cada mensagem há um botão de denúncia. A denúncia vai para análise manual.',
  'Сколько просмотров нужно для начисления?':
    'Quantas visualizações são precisas para receber?',
  'От 10 тысяч настоящих показов, свои посты и комментарии начинают приносить CUBE с этого порога.':
    'A partir de 10 mil exibições reais: as tuas publicações e comentários começam a trazer CUBE a partir desse limiar.',
  'Игра с кубами':
    'O jogo com cubos',
  'Как играть кубами?':
    'Como se joga com os cubos?',
  'Кнопка игры на карте. Кубы летают внутри стен и не могут из них выйти. Действия нажимаются кнопкой, показываются рукой перед камерой или говорятся голосом.':
    'O botão do jogo está no mapa. Os cubos voam dentro de paredes e não conseguem sair delas. As ações carregam-se num botão, mostram-se com a mão à frente da câmara, ou dizem-se em voz alta.',
  'Что такое режимы и толчки?':
    'O que são modos e empurrões?',
  'Толчки: взрыв, броски, подбросить, фейерверк, хаос, разовые и работают поверх всего. Режимы держатся, пока их не снимут, и складываются: тяжесть (уронить ИЛИ невесомость), магнит, вихрь, заморозка.':
    'Os empurrões são explosão, lançamentos, atirar ao ar, fogo de artifício e caos: vão uma vez e funcionam por cima de tudo. Os modos mantêm-se até serem desligados e somam-se: gravidade (deixar cair OU sem gravidade), íman, remoinho, congelar.',
  'Как работают жесты рукой?':
    'Como funcionam os gestos com a mão?',
  'Взмах в сторону: бросок, вверх, подбросить, вниз, уронить, ладонь вперёд, взрыв, круг, вихрь, обе руки, хаос. Кадры разбираются прямо в твоём устройстве и никуда не уходят.':
    'Um movimento para o lado é um lançamento, para cima é atirar ao ar, para baixo é deixar cair, a palma para a frente é a explosão, um círculo é o remoinho, as duas mãos são o caos. Os fotogramas são tratados no teu próprio aparelho e não vão para lado nenhum.',
  'Какие есть формы?':
    'Que formas existem?',
  'Куб, кристалл, треугольник, октаэдр, шар, пирамида, призма, звезда, икосаэдр, кольцо, доллар, евро, юань, и своя картинка. Плюс «вразнобой», когда у каждого предмета своя форма.':
    'Cubo, cristal, triângulo, octaedro, esfera, pirâmide, prisma, estrela, icosaedro, anel, dólar, euro, yuan, e a tua própria imagem. Mais o «misturado», em que cada objeto tem a sua forma.',
  'Как поставить свою картинку?':
    'Como ponho a minha própria imagem?',
  'В игре → «Форма предметов» → плитка «Своя». Лучше квадрат; вертикальное 9:16 обрежется по центру. Нажми по «Своей» ещё раз, чтобы заменить.':
    'No jogo → Forma do objeto → o quadrado «Minha». O melhor é uma quadrada; uma vertical 9:16 é cortada a partir do centro. Carrega em «Minha» outra vez para a trocar.',
  'Можно ли поставить видео?':
    'Pode usar-se um vídeo?',
  'Да, до 15 секунд. Длиннее: откажет. Видео переживает перезагрузку страницы.':
    'Pode, até 15 segundos. Mais comprido não é aceite. O vídeo sobrevive a um recarregamento da página.',
  'Кто такие персонажи?':
    'Quem são as personagens?',
  'Восемь персонажей: кот, сосед, пёс, робот, призрак, панда, лягушка, пришелец. Их можно гладить, щекотать и тормошить, отвечают голосом и движением.':
    'Oito personagens: um gato, um vizinho, um cão, um robô, um fantasma, um panda, uma rã, um extraterrestre. Pode fazer-se-lhes festas, cócegas e sacudi-los, e respondem com voz e movimento.',
  'Как добавить своё действие?':
    'Como acrescento a minha própria ação?',
  'Кнопкой в разделе персонажей: название, команда, описание и чем выполнять, рукой, ногой, головой или всем телом. Само действие выбирается из шестнадцати готовых эффектов.':
    'Com um botão na secção das personagens: um nome, um comando, uma descrição e com que a fazer, com a mão, o pé, a cabeça ou o corpo todo. A ação em si escolhe-se entre dezasseis efeitos prontos.',
  'Как крутятся предметы?':
    'Como giram os objetos?',
  'Пять режимов: по оси, против оси, через верх, через низ и вразнос. Раскрут от броска добавляется поверх выбранного режима.':
    'Cinco modos: a favor do eixo, contra o eixo, por cima, por baixo, e à toa. O giro de um lançamento soma-se ao modo escolhido.',
  'Как начать эфир?':
    'Como começo um direto?',
  'Кнопка «Стримить» в ленте или голосом «стрим». Выбираешь название и режим, и ты в эфире. Зрители видят картинку напрямую от тебя.':
    'O botão Direto no feed, ou o comando de voz «direto». Escolhes um título e um modo, e estás no ar. Os espectadores recebem a imagem diretamente de ti.',
  'Какие режимы эфира?':
    'Que modos de direto existem?',
  'Камера и кубы: сцена поверх картинки с камеры, жесты работают. Только кубы, сцена без камеры. Чистый эфир, одна камера, без комментариев, реакций и подарков.':
    'Câmara e cubos: a cena por cima da imagem da câmara, com os gestos a funcionar. Só cubos: a cena sem câmara. Direto limpo: só a câmara, sem comentários, reações nem presentes.',
  'Сколько зрителей выдержит эфир?':
    'Quantos espectadores aguenta um direto?',
  'Картинка идёт напрямую от ведущего каждому зрителю, поэтому упирается в его интернет: на домашнем канале спокойно смотрят человек десять-пятнадцать. Для зала побольше нужен пересылающий сервер.':
    'A imagem vai diretamente do autor para cada espectador, por isso depende da ligação do autor: numa linha de casa dez a quinze pessoas veem com à-vontade. Uma sala maior precisa de um servidor repetidor.',
  'Что такое подарки?':
    'O que são os presentes?',
  'Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Подарок, это перевод CUBE ведущему целиком, доли площадки нет.':
    'Trinta presentes, de uma Rosa por 1 CUBE a um Cubo Lenda por 1000. Um presente é uma transferência de CUBE para o autor por inteiro; a plataforma não fica com nada.',
  'Как закончить эфир?':
    'Como termino um direto?',
  'Кнопка «Закончить эфир» в шапке окна, она на виду в любом режиме. Закрыть окно крестиком эфир не останавливает: он продолжается, пока не нажмёшь «Закончить».':
    'O botão Terminar direto no cabeçalho da janela, visível em todos os modos. Fechar a janela na cruz não para o direto: continua até carregares em Terminar.',
  'Голос и языки':
    'Voz e línguas',

  /* ── голос, оформление, правила, карта, забег, шопинг ── */
  'Какие есть голосовые команды?':
    'Que comandos de voz existem?',
  'Больше девяноста: разделы, окна, создание, лента, игра, формы, персонажи, управление. Полный список с поиском, на странице «Голосовые команды»: кабинет → Голосовые команды, или в «Оформлении», или скажи «голосовые команды».':
    'Mais de noventa: secções, janelas, criar, o feed, o jogo, as formas, as personagens, os controlos. A lista completa com pesquisa está na página Comandos de voz: menu da conta → Comandos de voz, ou em Aspeto, ou diz simplesmente «comandos de voz».',
  'На каких языках работает голос?':
    'Em que línguas funciona a voz?',
  'На двадцати: русский, английский (в том числе индийский), украинский, немецкий, французский (и канадский), испанский (и латиноамериканский), итальянский, португальский, польский, турецкий, арабский (и залива), вьетнамский, китайский, японский, корейский, хинди. Язык выбирается на странице команд и в «Оформлении».':
    'Em vinte: russo, inglês (também o da Índia), ucraniano, alemão, francês (e o do Canadá), espanhol (e o da América Latina), italiano, português, polaco, turco, árabe (e o do Golfo), vietnamita, chinês, japonês, coreano, hindi. A língua escolhe-se na página de comandos e em Aspeto.',
  'Как включить микрофон?':
    'Como ligo o microfone?',
  'Кнопка микрофона в верхней строке. Нажал, слушает, нажал ещё раз, перестал.':
    'O botão do microfone está na barra de cima. Carregas e ele ouve, carregas outra vez e para.',
  'Как выключить озвучку?':
    'Como desligo as respostas faladas?',
  'На странице «Голосовые команды» есть переключатель «Отвечает вслух / Отвечает молча». Голос слушает в обоих случаях, разница только в ответе.':
    'Na página Comandos de voz há um interruptor entre responder em voz alta e responder em silêncio. A voz ouve à mesma; só a resposta muda.',
  'Куда уходит мой голос?':
    'Para onde vai a minha voz?',
  'Голосовые команды обычно распознаёт сам браузер. Chrome и браузеры на его основе отправляют звук на серверы Google, так устроено их распознавание, и площадка на это не влияет. Если браузер не умеет распознавать речь или его распознавание отказало (так бывает на iPhone), звук короткими кусками идёт через наш сервер в OpenAI, и там его превращают в текст. Сам звук мы у себя не храним. Не подходит, не включай микрофон, всё то же есть кнопками.':
    'Os comandos de voz são normalmente reconhecidos pelo próprio navegador. O Chrome e os navegadores baseados nele enviam o som para os servidores da Google; é assim que o reconhecimento deles é feito e a plataforma não manda nisso. Se o navegador não souber reconhecer a fala ou o reconhecimento dele falhar (acontece no iPhone), o som passa em pedaços curtos pelo nosso servidor para a OpenAI, onde é transformado em texto. O som em si não o guardamos. Se não te serve, não ligues o microfone: está tudo também em botões.',
  'Как поменять тему?':
    'Como mudo o tema?',
  'Оформление → Тема: тёмная, светлая или «Камера», когда фоном идёт картинка с твоей камеры.':
    'Aspeto → Tema: escuro, claro, ou Câmara, em que o fundo é a imagem da tua câmara.',
  'Что такое Цвет 1, 2 и 3?':
    'O que são a Cor 1, 2 e 3?',
  'Цвет 1: шапки, строки ввода и вкладки. Цвет 2, само окно: фон переписки и список комментариев. Цвет 3, обложка и рамка Портфолио. У каждого свой ползунок прозрачности.':
    'A Cor 1 são os cabeçalhos, as barras de escrita e os separadores. A Cor 2 é a própria janela: o fundo do chat e a lista de comentários. A Cor 3 é a capa e a moldura do portefólio. Cada uma tem o seu controlo de transparência.',
  'Как поставить обои?':
    'Como ponho um fundo?',
  'Оформление → Обои: набор готовых или своя картинка в 9:16. Цвет 2 ложится поверх обоев подкраской, ползунок решает, насколько сильно.':
    'Aspeto → Fundo: um conjunto de fundos prontos ou a tua própria imagem em 9:16. A Cor 2 fica por cima do fundo como um tom, e o controlo decide com que força.',
  'Правила и безопасность':
    'Regras e segurança',
  'Что нельзя выкладывать?':
    'O que não se pode publicar?',
  'Материалы с детьми, угрозы и призывы к расправе, разжигание ненависти, мошенничество, запрещённые товары, чужое без права, выдачу себя за другого, спам и накрутки. Полностью, в «Правилах сообщества».':
    'Material com menores, ameaças e apelos à violência, incitamento ao ódio, fraude, produtos proibidos, obra alheia sem direito a ela, fazer-se passar por outro, spam e atividade falsa. Por inteiro, nas Regras da comunidade.',
  'Как работает модерация?':
    'Como funciona a moderação?',
  'Посты, комментарии, сообщения в группах, названия и описания проходят проверку на сервере перед публикацией. Явно запрещённое не публикуется, спорное уходит на разбор человеком. Маркетплейс и личная переписка не проверяются.':
    'As publicações, os comentários, as mensagens de grupo, os nomes e as descrições são verificados no servidor antes de serem publicados. O claramente proibido não é publicado, o duvidoso vai para análise manual. O mercado e as conversas privadas não são verificados.',
  'Виден ли мой IP?':
    'O meu IP é visível?',
  'Да, серверу виден: как и любому сайту в интернете: без IP он не знает, куда слать ответ. Скрытый режим прячет имя и аватар от других людей, но не от сервера.':
    'Sim, o servidor vê-o, tal como qualquer site da internet: sem IP não saberia para onde mandar a resposta. O modo escondido esconde o teu nome e a tua foto das outras pessoas, mas não do servidor.',
  'Что вы храните обо мне?':
    'O que guardam sobre mim?',
  'Ключ аккаунта, профиль, который ты сам заполнил, твой контент, счётчики за сутки и технические данные соединения. Почты, телефона, паролей и ключей от кошельков, нет.':
    'A chave da conta, o perfil que preencheste, o teu conteúdo, os contadores diários e os dados técnicos da ligação. Nem email, nem telefone, nem palavras-passe, nem chaves de carteiras.',
  'Куда жаловаться?':
    'Onde me queixo?',
  'На материал: кнопкой жалобы под ним. По остальному, через поддержку внутри площадки.':
    'Sobre um conteúdo, no botão de denúncia que está por baixo. Sobre tudo o resto, pelo apoio dentro da plataforma.',
  'Где документы?':
    'Onde estão os documentos?',
  'Кабинет → «Документы». Семь штук: соглашение, политика конфиденциальности, правила сообщества, начисления и лимиты, свайп и платежи, подписка и ключи, камера и микрофон.':
    'Menu da conta → Documentos. São sete: as condições, a política de privacidade, as regras da comunidade, recompensas e limites, swap e pagamentos, subscrição e chaves, câmara e microfone.',
  'Что такое карта?':
    'O que é o mapa?',
  'Карта площадки: 177 стран и 1150 городов с настоящими координатами, положение солнца считается на текущее время, ночная сторона и рассвет там же, где в небе. Двадцать видов: из космоса, ночь Земли, день и ночь, улицы OpenStreetMap, погода, землетрясения, часовые пояса, наши кубы и эфиры. Открывается из кабинета или голосом «карта».':
    'O mapa da plataforma: 177 países e 1150 cidades com coordenadas reais, a posição do sol calculada para a hora atual, o lado noturno e o nascer do dia exatamente onde estão no céu. Vinte vistas: do espaço, a Terra de noite, dia e noite, as ruas do OpenStreetMap, o tempo, os sismos, os fusos horários, os nossos cubos e diretos. Abre-se no menu da conta ou dizendo «mapa».',
  'Как проложить маршрут на карте?':
    'Como traço um percurso no mapa?',
  'Нажми по карте начало, потом конец, и выбери одну из двадцати дорог. По большому кругу и локсодрома, как летают и ходят по-настоящему. Только по суше и только по воде, настоящий поиск пути по материкам, ни шагу в чужую стихию. По тени и по свету, вдоль ночной стороны. Мимо кубов, эфиров и людей, через наши метки. Путь по улицам считает внешний движок OSRM; не ответил, так и скажем.':
    'Toca no início no mapa, depois no fim, e escolhe um dos vinte caminhos. O círculo máximo e a loxodromia, a maneira como de facto se voa e se navega. Só por terra e só por água, uma procura real de caminho pelos continentes sem um único passo no outro elemento. Pela sombra e pela luz, a seguir o lado noturno. Por cubos, diretos e pessoas, pelos nossos pinos. O percurso por ruas é calculado pelo motor externo OSRM; se não responder, dizemo-lo.',
  'Видно ли меня на карте?':
    'Estou visível no mapa?',
  'Только если ты сам поставил метку «Я здесь». Она живёт полчаса и стирается сама, координаты округляются до километра ещё до отправки на сервер, а «убрать себя с карты» удаляет строку, а не прячет её. Без этой метки тебя на карте нет вовсе.':
    'Só se tiveres posto tu mesmo o pino «estou aqui». Vive meia hora e apaga-se sozinho, as coordenadas são arredondadas a um quilómetro ainda antes de serem enviadas para o servidor, e «tirar-me do mapa» apaga o registo em vez de o esconder. Sem esse pino não estás no mapa de todo.',
  'Есть ли на карте спутник и пробки?':
    'O mapa tem imagens de satélite e trânsito?',
  'Нет. Спутниковые снимки и пробки отдают платные провайдеры по ключу. Место под эти слои готово, впишешь ключ, и они включатся. Пока ключа нет, карта пишет об этом прямо, а не рисует красивое враньё.':
    'Não. As imagens de satélite e o trânsito são servidos por fornecedores pagos com uma chave. O lugar para essas camadas está pronto: põe-se uma chave e ligam-se. Enquanto não houver chave, o mapa di-lo com clareza em vez de desenhar uma mentira bonita.',
  'Что такое забег по улице?':
    'O que é a corrida pela rua?',
  'Прыжок внутрь карты: вид от первого лица, настоящие дома и повороты твоей улицы. Бежишь сам, свайп вбок, сменить полосу, а на перекрёстке свернуть, вверх, прыжок, вниз, подкат. Собираешь кубики, уворачиваешься от барьеров и балок. По дороге попадаются чужие эфиры, кубы и витрины шопинга. Есть и спокойная прогулка с джойстиком. Открывается из кабинета, с карты кнопкой «На улицу» или голосом «забег».':
    'Um salto para dentro do mapa: vista na primeira pessoa, os edifícios e as curvas reais da tua própria rua. Corres tu: deslizas para o lado para mudar de faixa, e num cruzamento para virar, para cima para saltar, para baixo para escorregar. Apanhas cubos e desvias-te de barreiras e raios. Pelo caminho encontras diretos, cubos e montras de outras pessoas. Há também um passeio calmo com comando. Abre-se no menu da conta, no mapa com o botão Para a rua, ou dizendo «corrida».',
  'Откуда берутся дома в забеге?':
    'De onde vêm os edifícios da corrida?',
  'Из OpenStreetMap: настоящие контуры зданий и этажность, настоящие дороги с их шириной и поворотами. Этаж считаем по три метра; если этажность не указана, высота берётся по размеру пятна дома. Фотографий улиц нет, их отдают платные провайдеры. Если сервер карт занят, игра честно скажет и построит наш квартал.':
    'Do OpenStreetMap: contornos e número de pisos reais, estradas reais com as suas larguras e curvas. Contamos um piso como três metros; se faltar o número de pisos, a altura é tirada da área do edifício. Não há fotografias das ruas, essas são servidas por fornecedores pagos. Se o servidor do mapa estiver ocupado, o jogo di-lo com honestidade e constrói um bairro nosso.',
  'Что такое шопинг в маркетплейсе?':
    'O que são as compras no mercado?',
  'Второй раздел маркетплейса: для вещей, а не для файлов: шестнадцать разделов от одежды до искусства, карточка с брендом, размерами, цветами, характеристиками и до двадцати снимков. У каждой карточки крутится фигура с именем бренда, любая из двадцати форм. Денег раздел не трогает: расчёт и доставка между людьми, поэтому там «написать продавцу», а не «купить за CUBE».':
    'A segunda secção do mercado, para coisas em vez de ficheiros: dezasseis categorias, da roupa à arte, um cartão com a marca, tamanhos, cores, características e até vinte fotografias. Cada cartão tem uma figura a girar com o nome da marca, qualquer uma das vinte formas. A secção não toca no dinheiro: o pagamento e a entrega são entre pessoas, por isso diz «escrever ao vendedor» e não «comprar com CUBE».',
  'Игры, чаты и новое':
    'Jogos, conversas e novidades',
  'Сколько игр в зале?':
    'Quantos jogos há na sala?',
  'Восемь, и все играются: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Управление и пальцем, и клавишами.':
    'Oito, e todos se podem jogar: CryptoTetris, CubeRun, DataMine, CipherBreak, Phantom Escape, Block Trade, TrustChain, CubeBuilder. Jogam-se com o dedo e com o teclado.',

  /* ── игры зала, чаты, группы, посты ── */
  'Дают ли игры CUBE?':
    'Os jogos dão CUBE?',
  'Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за просмотры и из общего котла, рисовать монеты в браузере значило бы врать.':
    'Não. Os jogos dão pontos e um recorde pessoal, guardados no teu navegador. O CUBE é creditado pelo servidor por visualizações e do fundo comum; cunhar moedas num navegador seria mentira.',
  'Как играть в DataMine?':
    'Como se joga o DataMine?',
  'Поле восемь на восемь. Нажимаешь клетку, копаешь данные, число показывает, сколько вирусов рядом. Долгое нажатие ставит флажок. Три жизни, дальше новый слой.':
    'Um campo de oito por oito. Tocas numa célula e escavas os dados; o número mostra quantos vírus estão ao lado. Uma pressão longa põe uma bandeira. Três vidas, depois uma camada nova.',
  'Как играть в CipherBreak?':
    'Como se joga o CipherBreak?',
  'Собери код из четырёх знаков. После попытки полный кружок, знак на своём месте, пустой, есть в коде, но не там. Восемь попыток.':
    'Descobre um código de quatro símbolos. Depois de uma tentativa, um círculo cheio significa que o símbolo está no sítio certo, um vazio que está no código mas noutro lugar. Oito tentativas.',
  'Как играть в Phantom Escape?':
    'Como se joga o Phantom Escape?',
  'Собери пять ключей и уйди в дверь. Призраки идут за тобой кратчайшим путём, с каждым этажом их больше.':
    'Junta cinco chaves e sai pela porta. Os fantasmas seguem-te pelo caminho mais curto, e em cada piso há mais.',
  'Как играть в Block Trade?':
    'Como se joga o Block Trade?',
  'Полторы минуты, на руках 1000. Покупай дешевле, продавай дороже. Счёт, всё, что сверх тысячи.':
    'Minuto e meio, com 1000 na mão. Compra mais barato, vende mais caro. A tua pontuação é tudo o que passar dos mil.',
  'Как играть в TrustChain?':
    'Como se joga o TrustChain?',
  'Нажимай блоки по возрастанию номера, пока идёт время. Ошибся, цепь рвётся. Каждый круг цепь длиннее.':
    'Toca nos blocos por ordem crescente enquanto o relógio corre. Um erro e a cadeia parte-se. A cada ronda a cadeia fica mais comprida.',
  'Как играть в CubeBuilder?':
    'Como se joga o CubeBuilder?',
  'Плита ходит вбок, нажатие её роняет. Что свесилось, отваливается, и плита становится уже. Промахнулся мимо башни, конец.':
    'A laje anda de lado e um toque larga-a. O que ficar de fora cai, e a laje fica mais estreita. Se falhares a torre, acabou.',
  'Что показывает строка курсов?':
    'O que mostra a fita de preços?',
  'Тридцать монет с ценой и суточным изменением. Данные идут через наш сервер, он держит кэш полминуты. Лента не ползёт: на экране целое число ячеек, они меняются раз в несколько секунд.':
    'Trinta moedas com o preço e a variação do dia. Os dados chegam pelo nosso servidor, que guarda meio minuto em cache. A fita não se arrasta: no ecrã cabe um número inteiro de células e elas mudam de poucos em poucos segundos.',
  'Что значит число кубов в шапке?':
    'O que significa o número de cubos no cabeçalho?',
  'Сколько кубов сейчас в твоём мире, тех, что ты видишь перед собой. Не общее число кубов площадки.':
    'Quantos cubos estão agora mesmo no teu mundo, os que vês à tua frente. Não o número total de cubos da plataforma.',
  'Можно ли войти вторым аккаунтом?':
    'Posso entrar com uma segunda conta?',
  'Да. Кабинет → «Добавить аккаунт»: нынешний ключ остаётся в списке, и вернуться к нему можно одним нажатием из того же меню. Помнится до восьми.':
    'Posso. Menu da conta → Acrescentar uma conta: a chave atual fica na lista, e podes voltar a ela com um toque no mesmo menu. São lembradas até oito.',
  'Зачем «Сохранить» в окне игры?':
    'Para que serve Guardar na janela do jogo?',
  'Запоминает форму предметов, персонажа, жесты и размер. При следующем входе всё стоит на своих местах.':
    'Lembra a forma do objeto, a personagem, os gestos e o tamanho. Da próxima vez que entrares, está tudo onde o deixaste.',
  'Чем режим отличается от толчка?':
    'Em que é que um modo é diferente de um empurrão?',
  'Режим держится, пока не снимешь вторым нажатием, и горит. Толчок срабатывает разом и не горит, у него остаётся только тонкая отметка «нажато последним».':
    'Um modo mantém-se até o desligares com um segundo toque, e fica aceso. Um empurrão vai uma vez e não acende; só deixa uma marca fina de ter sido o último carregado.',
  'Почему кубы больше не исчезают?':
    'Porque é que os cubos já não desaparecem?',
  'У показательных кубов витрины жизнь была короткой, пять и пятнадцать минут. Теперь им не меньше полусуток, и перед концом они заводятся заново. Настоящие кубы живут столько, сколько им отмерено при создании.':
    'Os cubos de mostra da montra viviam pouco, cinco e quinze minutos. Agora têm pelo menos meio dia, e são reiniciados antes de se esgotarem. Os cubos a sério vivem exatamente o que lhes foi dado ao criá-los.',
  'Как сделать фото прямо в чат?':
    'Como tiro uma fotografia diretamente para uma conversa?',
  'Скрепка → «Камера»: открывается своя съёмка. Нажатие, снимок, долгое нажатие, видео до минуты. Галерея, это соседний пункт «Фото или видео».':
    'O clipe → Câmara abre a nossa própria captura. Um toque tira uma fotografia, uma pressão longa grava vídeo até um minuto. A galeria é a opção ao lado, Foto ou vídeo.',
  'Что такое галерея переписки?':
    'O que é a galeria da conversa?',
  'Лупа в шапке переписки открывает поиск и над ним полку: фото, видео, аудио и ссылки из этой переписки. Собирается из самих сообщений, ничего никуда не уходит.':
    'A lupa no cabeçalho de uma conversa abre a pesquisa e uma prateleira por cima: fotografias, vídeos, áudios e ligações dessa conversa. É reunida a partir das próprias mensagens e nada vai para lado nenhum.',
  'Как удалить сразу несколько сообщений?':
    'Como apago várias mensagens de uma vez?',
  'Долгое нажатие по сообщению включает выбор, дальше отмечаешь нужные и жмёшь «Удалить» в нижней полоске. За раз до ста штук.':
    'Uma pressão longa numa mensagem liga a seleção, depois marcas as que quiseres e carregas em Apagar na barra de baixo. Até cem de cada vez.',
  'Можно ли изменить своё сообщение?':
    'Posso editar a minha própria mensagem?',
  'Да, своё и текстовое: меню сообщения → «Изменить». Рядом с ним появится пометка «изменено». Переписка при этом не закрывается.':
    'Podes, as tuas e só as de texto: menu da mensagem → Editar. Ao lado aparece a marca «editada». A conversa não se fecha enquanto o fazes.',
  'Что такое сторис?':
    'O que são as histórias?',
  'Короткие записи на сутки над списком переписок: фото или видео до минуты. Смотрятся по очереди, через сутки пропадают сами.':
    'Publicações curtas que duram um dia, por cima da lista de conversas: uma fotografia ou um vídeo até um minuto. Veem-se umas a seguir às outras e desaparecem sozinhas ao fim de um dia.',
  'Сколько фото можно в группу?':
    'Quantas fotografias cabem num grupo?',
  'До семи снимков или одно видео до минуты. Плюс значок из набора и теги под описанием.':
    'Até sete fotografias, ou um vídeo até um minuto. Mais um ícone do conjunto e etiquetas debaixo da descrição.',
  'Что такое теги группы?':
    'O que são as etiquetas do grupo?',
  'Несколько слов через запятую, по которым группу находят в поиске.':
    'Umas quantas palavras separadas por vírgulas, pelas quais o grupo é encontrado na pesquisa.',
  'Видно ли участников группы?':
    'Os membros do grupo são visíveis?',
  'Решает владелец при создании: список участников можно показать всем или оставить видным только ему.':
    'Decide o dono ao criá-lo: a lista de membros pode ser mostrada a todos ou ficar visível só para o dono.',
  'Почему поле ссылки на видео убрали?':
    'Porque foi tirado o campo de ligação para vídeo?',
  'Чужая ссылка ломалась, когда её удаляли на той стороне, и платформа за это не отвечала. Видео загружается файлом в наше хранилище.':
    'Uma ligação alheia partia-se quando a apagavam do outro lado, e a plataforma não podia responder por isso. Um vídeo é carregado como ficheiro para o nosso próprio armazenamento.',
  'Сколько длится видео в посте?':
    'Quanto pode durar um vídeo numa publicação?',
  'Пока файл до 50 МБ. На большом сервере будут ступени: 15 секунд, минута, три минуты и пятнадцать.':
    'Por agora um ficheiro até 50 MB. Num servidor maior haverá degraus: 15 segundos, um minuto, três minutos e quinze.',
  'Что делает кнопка «Чаевые автору»?':
    'O que faz o botão Gorjeta ao autor?',
  'Переводит CUBE с твоего баланса автору публикации целиком, без доли площадки. Сумма, 1, 5, 10, 25 или своя.':
    'Transfere CUBE do teu saldo para o autor da publicação por inteiro, sem parte para a plataforma. O valor é 1, 5, 10, 25 ou o teu.',
  'Как пожаловаться на видео?':
    'Como denuncio um vídeo?',
  'Три точки под видео → «Пожаловаться»: выбираешь причину, можно дописать своими словами. Уходит проверяющему человеку.':
    'Os três pontos debaixo do vídeo → Denunciar: escolhes um motivo e podes acrescentar as tuas palavras. Vai para análise manual.',

  /* ── профиль, переписки, прочее ── */
  'Как поделиться публикацией?':
    'Como partilho uma publicação?',
  'Три точки под видео → «Поделиться». Получишь ссылку, которую можно отправить кому угодно.':
    'Os três pontos debaixo do vídeo → Partilhar. Recebes uma ligação que podes mandar a quem quiseres.',
  'Куда девается «Сохранить»?':
    'Onde é que o Guardar põe as coisas?',
  'В профиль, на полку сохранённого, значок закладки под вкладками профиля.':
    'No teu perfil, na prateleira de guardados, debaixo do ícone do marcador por baixo dos separadores do perfil.',
  'Что видно в моём профиле?':
    'O que se vê no meu perfil?',
  'Две вкладки: Shorts: твои короткие видео, Посты, всё остальное. Нажатие по карточке разворачивает её так же, как в ленте. Изменить и удалить видно только автору.':
    'Dois separadores: Shorts para os teus vídeos curtos, Publicações para tudo o resto. Ao tocar num cartão, abre-se tal como no feed. Editar e apagar só o autor é que vê.',
  'Как изменить профиль?':
    'Como edito o meu perfil?',
  'Кнопка с карандашом в своём профиле: имя, @ник, описание, тип аккаунта, статус, ссылки и адрес.':
    'O botão do lápis no teu próprio perfil: nome, @utilizador, descrição, tipo de conta, estado, ligações e morada.',
  'Чем бизнес-аккаунт отличается?':
    'Em que é diferente uma conta de empresa?',
  'Публичный: тебя видно всем. Скрытый, имя и аватар прячутся от других людей. Бизнес, добавляются описание дела, ссылки и адрес.':
    'Pública quer dizer que toda a gente te vê. Escondida quer dizer que o teu nome e a tua foto estão escondidos das outras pessoas. Empresa acrescenta uma descrição do teu negócio, ligações e uma morada.',
  'Что показывает «онлайн» в шапке?':
    'O que mostra o «online» no cabeçalho?',
  'Сколько людей сейчас на площадке по данным сервера. Обновляется раз в полминуты.':
    'Quanta gente está agora mesmo na plataforma segundo o servidor. Atualiza-se a cada meio minuto.',
  'Закрывается ли игра вместе с эфиром?':
    'O jogo fecha-se junto com o direto?',
  'Да. Если шёл эфир с кубами, при его завершении игра выключается сама, иначе предметы продолжали летать на пустой карте.':
    'Fecha. Se o direto tinha cubos, o jogo desliga-se sozinho quando o direto acaba; senão os objetos continuavam a voar sobre um mapa vazio.',
  'Есть ли смайлы в эфире?':
    'Há emojis num direto?',
  'Да, кнопка со смайлом рядом со строкой, там вся общая коллекция, та же, что в чатах.':
    'Há, o botão de emojis ao lado da barra de escrita tem a coleção comum toda, a mesma das conversas.',
  'Что такое «Все вопросы»?':
    'O que é Todas as perguntas?',
  'Полный справочник помощника: больше сотни вопросов с ответами, разложенных по разделам, с поиском по названию.':
    'O manual completo do ajudante: mais de cem perguntas com respostas, arrumadas por secções, com pesquisa por título.',
  'Куда делась кнопка NET?':
    'Para onde foi o botão NET?',
  'Убрана. Поиск по чужому интернету площадка не делает, а кнопка это обещала. Помощник отвечает про площадку и ищет кубы, людей, группы и эфиры.':
    'Foi tirado. A plataforma não procura na internet grande, e o botão prometia que sim. O ajudante responde sobre a plataforma e encontra cubos, pessoas, grupos e diretos.',
  'Почему звук повторялся дважды?':
    'Porque é que o som se repetia duas vezes?',
  'Говорили два разных куска кода, и ни один не обрывал другой. Теперь перед каждой фразой предыдущая отменяется, а один и тот же текст подряд не повторяется.':
    'Falavam dois pedaços de código diferentes e nenhum cortava o outro. Agora cada frase cancela a anterior, e o mesmo texto não se repete duas vezes seguidas.',
  'Как выключить голос совсем?':
    'Como desligo a voz por completo?',
  'На странице «Голосовые команды» переключатель «Отвечает вслух / Отвечает молча». Теперь он выключает по-настоящему: раньше он правил только одну точку входа, а голос шёл мимо неё.':
    'Na página Comandos de voz há um interruptor entre responder em voz alta e responder em silêncio. Agora desliga a sério: antes mandava só numa entrada e a voz dava a volta.',
  'Что хранится только в моём браузере?':
    'O que é guardado só no meu navegador?',
  'Рекорды игр, настройки игры с кубами, выбранный язык, тема и обои, список своих аккаунтов. Всё это не уходит на сервер.':
    'Os recordes dos jogos, as definições do jogo com cubos, a língua escolhida, o tema e o fundo, e a lista das tuas próprias contas. Nada disso vai para o servidor.',
  'Почему просят подтвердить удаление?':
    'Porque me pedem para confirmar que apago?',
  'Потому что вернуть нельзя. В переписках спрашивается ещё и у кого убрать, только у себя или у всех.':
    'Porque não se pode desfazer. Nas conversas perguntam ainda que cópia tirar, só a tua ou a de todos.',
  'Что такое «У всех» при удалении?':
    'O que quer dizer «Para todos» ao apagar?',
  '«У себя» прячет сообщение с твоего экрана. «У всех» просит сервер убрать его у собеседника тоже.':
    '«Para mim» esconde a mensagem do teu próprio ecrã. «Para todos» pede ao servidor que a tire também à outra pessoa.',
  'Сколько живёт сообщение с таймером?':
    'Quanto vive uma mensagem com prazo?',
  'Сколько выбрал: пять минут, час, сутки, неделя или навсегда. Кнопка с ∞ рядом со строкой ввода.':
    'O que tiveres escolhido: cinco minutos, uma hora, um dia, uma semana ou para sempre. O botão ∞ ao lado da barra de escrita.',
  'Как переслать сообщение?':
    'Como reencaminho uma mensagem?',
  'Меню сообщения → «Переслать». Выбираешь, кому.':
    'Menu da mensagem → Reencaminhar. Escolhes para quem.',
  'Что делает «В избранное»?':
    'O que faz Guardar nos favoritos?',
  'Кладёт сообщение в «Избранное», твой личный блокнот с заметками и сохранённым.':
    'Põe a mensagem em Guardados, o teu próprio caderno com notas e coisas guardadas.',
  'Как найти сообщение в переписке?':
    'Como encontro uma mensagem numa conversa?',
  'Лупа в шапке переписки: ищет по тексту и прыгает стрелками между совпадениями. Там же полка с фото, видео, аудио и ссылками.':
    'A lupa no cabeçalho da conversa: procura no texto e as setas saltam entre ocorrências. A prateleira com fotografias, vídeos, áudios e ligações está no mesmo sítio.',
  'Что такое «Пригласить в группу»?':
    'O que é Convidar para o grupo?',
  'Ссылка из сведений о группе: кто откроет, попадёт в неё.':
    'Uma ligação da informação do grupo: quem a abrir entra no grupo.',
  'Можно ли выйти из группы?':
    'Posso sair de um grupo?',
  'Да, кнопкой в сведениях о группе. Владелец при этом группу не удаляет.':
    'Posso, com um botão na informação do grupo. Se o dono sair, o grupo não é apagado.',
  'Сколько форм у предметов?':
    'Quantas formas têm os objetos?',
  'Двадцать, плюс своя картинка или видео сверху и режим «вразнобой».':
    'Vinte, mais a tua própria imagem ou vídeo por cima delas, e o modo misturado.',
  'Что такое шопинг?':
    'O que são as compras?',
  'Второй раздел маркетплейса: для вещей: шестнадцать разделов, карточка с брендом и до двадцати снимков, крутящаяся фигура с именем бренда. Расчёт и доставка между людьми.':
    'A segunda secção do mercado, para coisas: dezasseis categorias, um cartão com a marca e até vinte fotografias, e uma figura a girar com o nome da marca. O pagamento e a entrega são entre pessoas.',
  'Спроси словами: например, «как заработать» или «найди куб Art».':
    'Pergunta por palavras: por exemplo «como ganhar» ou «encontra o cubo Art».',
  'Что искать? Напиши, например, «найди куб Art» или «@anna».':
    'O que procuro? Escreve algo como «encontra o cubo Art» ou «@anna».',

  /* ── ответа нет ── */
  'Про «{что}» у меня ответа нет. Я знаю площадку: CUBE и начисления, лимиты, свайп, кошелёк, ключи, сигналы, кубы и группы, игру с кубами, эфиры, оформление и голосовые команды.':
    'Não tenho resposta sobre «{что}». O que sei é a plataforma: CUBE e recompensas, limites, o swap, a carteira, as chaves, os sinais, os cubos e os grupos, o jogo com cubos, os diretos, o aspeto e os comandos de voz.',

  /* ── v=919 · исправленные ответы ── */
  "Начисления приходят в CUBE раз в сутки на Сильвере и Голде, на Випе они тренировочные: активный день в сети, свои посты и комментарии от 10 тысяч просмотров, приглашённые, оплатившие подписку, и надбавки за неделю, месяц и год подряд. Точные ставки в «Заработать».":
    "As recompensas chegam em CUBE uma vez por dia no Silver e no Gold; no VIP são só de treino: um dia ativo online, os seus posts e comentários a partir de 10 000 visualizações, convidados que pagaram uma assinatura e bónus por uma semana, um mês e um ano seguidos. As taxas exatas estão em «Ganhar».",
  "Новых переписок 20, публикаций 50, комментариев 50, лайков 500, подписок 500. Просмотры не накручиваются вовсе. Счёт идёт по суткам UTC: если упёрся, действие просто не засчитывается, наказания за это нет.":
    "Novas conversas 20, publicações 50, comentários 50, gostos 500, seguimentos 500. As visualizações não podem ser inflacionadas. A contagem é por dias UTC: atingiu o limite, a ação simplesmente não conta, sem castigo.",
  "Через свайп: меняешь заработанные CUBE на крипту и указываешь свой адрес. Заявка от $5, до $2000 в сутки, комиссию сети платит получатель. Проверяем вручную и отправляем, обычно в течение рабочего дня. Выплат в долларах на карту нет.":
    "Pelo swap: troca os CUBE ganhos por cripto e indica o seu endereço. A partir de 5 $ por pedido, até 2000 $ por dia; a taxa de rede é paga por quem recebe. Verificamos à mão e enviamos, normalmente num dia útil. Não há pagamentos em dólares para cartão.",
  "Вип бесплатный: 3 куба, лента, игры, чаты и группы. Сильвер стоит 14 CUBE в месяц: 11 кубов, сигналы, маркет, эфиры и начисления CUBE. Голд стоит 30 CUBE в месяц: 33 куба и всё сразу.":
    "VIP é gratuito: 3 cubos, feed, jogos, conversas e grupos. Silver custa 14 CUBE por mês: 11 cubos, sinais, mercado, diretos e recompensas em CUBE. Gold custa 30 CUBE por mês: 33 cubos e tudo de uma vez.",
  "Что даёт подписка?":
    "O que dá uma assinatura?",
  "Сильвер и Голд открывают настоящие начисления CUBE (на Випе они тренировочные), сигналы, маркет, эфиры и больше кубов. С Сильвера на Голд можно перейти сразу: остаток Сильвера пересчитается в дни Голда. С Голда на Сильвер можно перейти, когда Голд закончится.":
    "Silver e Gold abrem recompensas reais em CUBE (no VIP são de treino), sinais, o mercado, diretos e mais cubos. Do Silver para o Gold pode passar já: o resto do Silver vira dias de Gold. Do Gold para o Silver só quando o Gold terminar.",
  "Реакции показывают автору, что пост понравился. CUBE за них не начисляются: платятся посты и комментарии от 10 тысяч просмотров. Лайков в сутки можно поставить до 500.":
    "As reações mostram ao autor que gostou do post. Não dão CUBE: pagam-se posts e comentários a partir de 10 000 visualizações. Pode dar até 500 gostos por dia.",
  "Тридцать подарков от Розы за 1 CUBE до Куба-легенды за 1000. Половина стоимости подарка уходит ведущему, половина остаётся площадке.":
    "Trinta presentes, da Rosa por 1 CUBE ao Cubo lenda por 1000. Metade do preço vai para quem transmite, metade fica com a plataforma.",
  "Нет. Игры дают очки и личный рекорд, он хранится в твоём браузере. CUBE начисляет сервер за активность и просмотры: рисовать монеты в браузере значило бы врать.":
    "Não. Os jogos dão pontos e um recorde pessoal, guardado no seu navegador. Os CUBE são creditados pelo servidor por atividade e visualizações: desenhar moedas no navegador seria mentir.",

  /* ── v=1184 · Игры, арт и музыка; соцсети, смайлы и чаты ── */
  "Что нового в окне «Игры»?":
    "O que há de novo na janela Jogos?",
  "Шесть вкладок: «Игры», «Приложения», «Арт», «Музыка», «Новые» и «Мои». Игры и приложения делают сами люди, в «Арт» художники выкладывают работы, в «Музыку» музыканты выкладывают минусы и песни. Плюс в шапке создаёт новое для той вкладки, на которой ты стоишь.":
    "Seis separadores: Jogos, Aplicações, Arte, Música, Novos e Meus. Os jogos e as aplicações são feitos pelas próprias pessoas, em Arte os artistas publicam as suas obras e em Música os músicos publicam instrumentais e canções. O mais no topo cria algo novo para o separador onde estás.",
  "Игры, арт и музыка":
    "Jogos, arte e música",
  "Как сделать свою игру или приложение?":
    "Como faço o meu próprio jogo ou aplicação?",
  "Окно «Игры», плюс в шапке, «Создать проект». Выбери игру или приложение, дай название, описание, значок и цвет. Добавь файлы на JavaScript, Python или HTML и звёздочкой отметь главный. «Запустить» включает проект тут же, «Проверить» прогоняет код через правила и ИИ, галка публикует.":
    "Janela Jogos, mais no topo, Criar projeto. Escolhe jogo ou aplicação, dá nome, descrição, ícone e cor. Adiciona ficheiros em JavaScript, Python ou HTML e marca o principal com uma estrela. Executar arranca o projeto ali mesmo, Verificar passa o código pelas regras e pela IA, o visto publica.",
  "Безопасно ли запускать чужие игры?":
    "É seguro executar jogos de outras pessoas?",
  "Да. Игра работает в закрытой песочнице и не дотягивается до аккаунта, кошелька, переписки и интернета. Перед выходом код проверяет машина: майнинг, кражу ключей и паролей и попытки выбраться из игры она не пропускает.":
    "Sim. O jogo corre numa sandbox fechada e não chega à tua conta, carteira, conversas nem à internet. Antes de sair, uma máquina verifica o código: mineração, roubo de chaves e palavras-passe e tentativas de sair do jogo não passam.",
  "Как игра попадает в общий магазин?":
    "Como é que um jogo chega à loja geral?",
  "Сначала она стоит в «Новых». В магазин она переходит, когда наберёт 3 лайка и не меньше 70 % хороших оценок. 5 жалоб от разных людей прячут игру: её видит только автор, пока не поправит и не пройдёт проверку заново.":
    "Primeiro fica em Novos. Passa para a loja quando junta 3 gostos e pelo menos 70 % de avaliações boas. 5 denúncias de pessoas diferentes escondem o jogo: só o autor o vê até o corrigir e passar de novo na verificação.",
  "Сколько можно выкладывать в сутки?":
    "Quanto posso publicar por dia?",
  "Игр и приложений, работ в «Арт» и треков в «Музыку»: на Випе по 1, на Сильвере по 3, на Голде по 5 в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Jogos e aplicações, obras em Arte e faixas em Música: 1 de cada no Vip, 3 no Silver, 5 no Gold por dia. A contagem é por dias UTC e recomeça à meia-noite.",
  "Что такое раздел «Арт»?":
    "O que é a secção Arte?",
  "Вкладка в окне «Игры» для художников: работы плиткой и подборки «Новые», «Популярные», «Мои» и «Черновики». У каждой работы есть лайк, чаевые, подарок и «Повторить».":
    "Um separador da janela Jogos para artistas: obras em mosaico e as coleções Novos, Populares, Meus e Rascunhos. Cada obra tem gosto, gorjeta, presente e Remix.",
  "Как нарисовать и выложить работу?":
    "Como desenho e publico uma obra?",
  "На вкладке «Арт» нажми плюс: откроется холст с кистями, слоями, палитрой, ластиком, заливкой, отменой и нажимом. Можно и загрузить готовую картинку, гифку или анимацию. Черновики хранятся только в этом браузере, на сервер они не уходят.":
    "No separador Arte carrega no mais: abre-se uma tela com pincéis, camadas, paleta, borracha, preenchimento, anular e pressão. Também podes carregar uma imagem, um GIF ou uma animação já prontos. Os rascunhos ficam só neste navegador e não vão para o servidor.",
  "Что делает «Повторить»?":
    "O que faz o Remix?",
  "Открывает твою версию чужой работы: в «Арт» холст поверх этой картинки, в «Музыке» студию с ритмом этого трека.":
    "Abre a tua versão da obra de outra pessoa: em Arte uma tela por cima dessa imagem, em Música o estúdio com o ritmo dessa faixa.",
  "Что такое раздел «Музыка»?":
    "O que é a secção Música?",
  "Вкладка в окне «Игры» с минусами и песнями авторов: «Все», «Минусы», «Песни», «Новые», «Понравилось» и «Мои». Трек можно послушать, лайкнуть, отправить чаевые или подарок, положить себе в плеер или скачать.":
    "Um separador da janela Jogos com instrumentais e canções de autores: Todos, Instrumentais, Canções, Novos, Gostei e Meus. Uma faixa pode ser ouvida, receber gosto, gorjeta ou presente, ir para o teu leitor ou ser descarregada.",
  "Как сделать минус или песню?":
    "Como faço um instrumental ou uma canção?",
  "На вкладке «Музыка» нажми плюс: откроется студия. «Пэды» 4×4 для барабанов, баса, аккордов и голоса, «Ритм» на 16 шагов с восемью узорами, «Пианино» на две октавы, «Песня» для записи голоса поверх минуса с эффектами и своего mp3, «Звук» для темпа и громкости дорожек. Черновик сохраняется сам, галка сводит трек в mp3 или wav.":
    "No separador Música carrega no mais: abre-se o estúdio. Pads 4×4 para bateria, baixo, acordes e voz, uma grelha rítmica de 16 passos com oito padrões, um piano de duas oitavas, uma folha de canção para gravar a tua voz sobre o instrumental com efeitos ou sobre o teu próprio mp3, e uma folha de som para o tempo e o volume das pistas. O rascunho grava-se sozinho e o visto mistura a faixa em mp3 ou wav.",
  "Кто может отправить автору чаевые или подарок?":
    "Quem pode enviar uma gorjeta ou um presente a um autor?",
  "Любой, и на Випе тоже: тариф для этого не нужен. Кнопки «Чаевые» и «Подарок» есть у игр, приложений, работ и треков.":
    "Qualquer pessoa, também no Vip: não é preciso plano. Jogos, aplicações, obras e faixas têm os botões Gorjeta e Presente.",
  "Играет ли музыка при переходе между разделами?":
    "A música continua quando mudo de secção?",
  "Да. Песня продолжается на новой странице с той же секунды, с короткой заминкой на загрузку. Совсем её останавливает кнопка СТОП или крестик.":
    "Sim. A canção continua na nova página a partir do mesmo segundo, com uma pausa curta enquanto carrega. O botão STOP ou a cruz param-na de vez.",
  "Что такое соцсети в кубе?":
    "O que são as redes sociais no cubo?",
  "Кнопка «Соцсети» с глобусом в полосе мира. Выбираешь площадку, кнопкой «+» добавляешь ссылку на канал и дальше смотришь его прямо в кубе. Писать из куба можно только в свои каналы Telegram, куда админом добавлен бот CubeWorld. Закрытые каналы не поддерживаются.":
    "O botão Redes sociais com um globo na barra do mundo. Escolhes uma plataforma, adicionas a ligação de um canal com + e passas a vê-lo diretamente no cubo. Publicar a partir do cubo só é possível nos teus próprios canais do Telegram onde o bot CubeWorld é administrador. Canais privados não são suportados.",
  "Соцсети, смайлы и чаты":
    "Redes sociais, emojis e conversas",
  "Какие соцсети открыты на моём тарифе?":
    "Que redes estão abertas no meu plano?",
  "На Випе Instagram, Telegram, VK и YouTube. Сильвер и Голд открывают все 23 площадки: ещё Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky и другие.":
    "No Vip: Instagram, Telegram, VK e YouTube. Silver e Gold abrem as 23 plataformas: também Twitch, TikTok, X, Reddit, Spotify, SoundCloud, Rutube, RSS, GitHub, Bluesky e outras.",
  "Где GIF, стикеры и мемы?":
    "Onde estão os GIF, autocolantes e memes?",
  "Кнопка 🙂 в правом нижнем углу поля, где пишешь текст: в постах, описаниях, «О себе» и других. Там смайлы, GIF, стикеры, мемы и аватары. В полях для кода её нет нарочно: смайл сломал бы код.":
    "O botão 🙂 no canto inferior direito de qualquer campo onde escreves: publicações, descrições, Sobre mim e outros. Lá há emojis, GIF, autocolantes, memes e avatares. Os campos de código não o têm de propósito: um emoji estragaria o código.",
  "Можно ли переслать сообщение себе в «Избранное»?":
    "Posso reencaminhar uma mensagem para os meus Guardados?",
  "Да. В окне «Переслать» первой строкой всегда стоит «Избранное», твой личный блокнот.":
    "Sim. Na janela Reencaminhar a primeira linha é sempre Guardados, o teu bloco de notas pessoal.",
  /* ── Мой аватар (v=1202) ── */
  "Мой аватар":
    "Meu avatar",
  "Что такое «Мой аватар»?":
    "O que é «Meu avatar»?",
  "Твоя фигурка из кубиков. Выбираешь тело и одеваешь её: 84 вещи шкафа бесплатны, вещи из «Коллекций» и от авторов можно купить, а свою вещь можно сделать самому.":
    "Sua figura feita de cubos. Você escolhe um corpo e o veste: as 84 peças do guarda-roupa são grátis, as de «Coleções» e de criadores podem ser compradas, e a sua própria peça você mesmo cria.",
  "Где открыть «Мой аватар»?":
    "Onde abro «Meu avatar»?",
  "Окно «Игры», первая иконка с человечком в ряду вкладок. Откроется окно «Я в виртуальном мире»: слева фигурка, справа шкаф.":
    "Janela «Jogos», primeiro ícone com um bonequinho na fileira de abas. Abre «Eu no mundo virtual»: a figura à esquerda, o guarda-roupa à direita.",
  "Как одеть аватара?":
    "Como visto meu avatar?",
  "Выбери раздел шкафа и нажми вещь: она надета. Нажми ещё раз: снята. На одном месте одна вещь. У надетой вещи есть краски и «Свой цвет».":
    "Escolha uma seção do guarda-roupa e toque numa peça: vestida. Toque de novo: tirada. Cada lugar leva uma peça. A peça vestida tem cores e «Cor própria».",
  "Как поменять тело, кожу, глаза и лицо?":
    "Como mudo corpo, pele, olhos e rosto?",
  "Раздел «Тело»: мужской или женский персонаж, 11 цветов кожи, 7 цветов глаз, 6 выражений лица и румянец.":
    "Seção «Corpo»: personagem masculino ou feminino, 11 cores de pele, 7 de olhos, 6 expressões e Blush.",
  "Что делают кубик и «Начать заново»?":
    "O que fazem o cubo e «Começar de novo»?",
  "Кубик наверху собирает случайный образ из вещей шкафа. «Начать заново» возвращает вид по умолчанию.":
    "O cubo no topo monta um visual aleatório com o guarda-roupa. «Começar de novo» traz o visual padrão.",
  "Сохраняется ли мой аватар?":
    "Meu avatar é salvo?",
  "Да, сам, при каждом изменении. Вид лежит и в браузере, и на сервере, поэтому на телефоне и на компьютере аватар одинаковый.":
    "Sim, sozinho, a cada mudança. O visual fica no navegador e no servidor, então seu avatar é igual no celular e no computador.",
  "Сколько вещей в шкафу и они бесплатные?":
    "Quantas peças há no guarda-roupa, e são grátis?",
  "84 вещи в восьми разделах: волосы, шапки, лицо, верх, низ, обувь, аксессуары и в руках. Все бесплатные и подходят и мужскому, и женскому персонажу.":
    "84 peças em oito seções: cabelo, chapéus, rosto, parte de cima, parte de baixo, calçado, acessórios e nas mãos. Todas grátis e servem ao personagem masculino e ao feminino.",
  "Что такое «Коллекции»?":
    "O que são «Coleções»?",
  "Раздел перед «От авторов»: 30 линеек по 28 вещей, всего 840 платных. Ранги от «Мелочи» до «Мифической», цены от 0.2 до 10 000 CUBE. Деньги идут площадке.":
    "Uma seção antes de «De criadores»: 30 linhas de 28 peças, 840 pagas. Categorias de Mini a Mítica, preços de 0.2 a 10 000 CUBE. O dinheiro vai para a plataforma.",
  "Как купить вещь для аватара?":
    "Como compro uma peça para o avatar?",
  "Нажми вещь, затем «Примерить», чтобы посмотреть бесплатно, или «Купить за N CUBE». Купленная вещь остаётся навсегда, на ней написано «Куплено».":
    "Toque na peça e depois em «Provar» para ver de graça, ou «Comprar por N CUBE». A peça comprada fica para sempre e diz «Comprado».",
  "Как создать свою вещь?":
    "Como crio minha própria peça?",
  "«От авторов», «Создать вещь». Выбери основу, основной цвет, второй цвет и узор, нарисуй значок 10×10, дай название и цену. «Надеть себе» оставляет её тебе, «Выложить в магазин» показывает всем.":
    "«De criadores», «Criar peça». Escolha base, cor principal, segunda cor e estampa, desenhe um emblema 10×10, dê nome e preço. «Vestir em mim» deixa com você, «Publicar na loja» mostra para todos.",
  "Как поставить цену своей вещи?":
    "Como coloco preço na minha peça?",
  "При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Потом цену меняет кнопка с монетой на карточке во вкладке «Мои».":
    "Ao publicar, escolha «Grátis» ou «Por CUBE», de 1 a 100 000. Depois, o botão de moeda no cartão da aba «Meus» muda o preço.",
  "Сколько вещей можно выкладывать в сутки?":
    "Quantas peças posso publicar por dia?",
  "Вип 3, Сильвер 10, Голд 20 вещей в сутки. Счёт идёт по суткам UTC и обнуляется в полночь.":
    "Vip 3, Silver 10, Gold 20 peças por dia. A contagem é por dias UTC e zera à meia-noite.",
  "Кому идут деньги за вещи?":
    "Quem recebe o dinheiro das peças?",
  "За вещи от авторов пополам: половина автору, половина площадке. Так же подарки за вещи. Чаевые за вещь приходят автору целиком. За вещи из «Коллекций» всё идёт площадке.":
    "Nas peças de criadores, meio a meio: metade para o criador, metade para a plataforma. O mesmo vale para presentes. As gorjetas por uma peça vão inteiras para o criador. Nas Coleções tudo vai para a plataforma.",
  "Что будет, если на вещь пожалуются?":
    "O que acontece se uma peça for denunciada?",
  "5 жалоб от разных людей скрывают вещь: её видит только автор. Свою вещь можно удалить кнопкой с урной.":
    "5 denúncias de pessoas diferentes ocultam a peça: só o criador a vê. Você pode excluir sua peça com o botão da lixeira.",
  /* ── Истории, цены, карта миссий, дух (v=1212) ── */
  "Истории и музыка":
    "Stories e música",
  "Цены у авторов":
    "Preços dos autores",
  "Карта миссий":
    "Mapa de missões",
  "Дух":
    "Espírito",
  "Как сделать историю?":
    "Como faço uma story?",
  "Плюс в полосе историй или голосом «история». Откроется кадр 9:16 на весь экран: справа «Текст», «Стикеры», «Аудио», «Упомянуть», «Рисовать», «Скачать», внизу подпись, «Ваша история» или «Близкие друзья» и стрелка. История живёт сутки.":
    "O mais na barra de stories ou por voz «story». Abre-se um quadro 9:16 em ecrã inteiro: à direita «Texto», «Autocolantes», «Áudio», «Mencionar», «Desenhar», «Transferir», em baixo uma legenda, «A tua história» ou «Melhores amigos» e uma seta. Uma story dura um dia.",
  "Как добавить музыку к истории?":
    "Como adiciono música a uma story?",
  "Кнопка «Аудио»: поиск и настроения, ползунком выбираешь отрезок. Трек можно не искать, он сам подбирается под цвета снимка. «Без музыки» убирает его.":
    "O botão «Áudio»: pesquisa e estados de espírito, e um controlo para escolher o trecho. Não é preciso procurar, a faixa é escolhida conforme as cores da foto. «Sem música» retira-a.",
  "Что такое «Близкие друзья»?":
    "O que é «Melhores amigos»?",
  "История только для людей из твоего списка. В первый раз кнопка предложит выбрать людей, дальше «Изменить список». У них такая история с меткой «Близкие друзья» и зелёным ободком.":
    "Uma story só para as pessoas da tua lista. Na primeira vez o botão pede para as escolheres, depois «Editar lista». Para elas a story tem a etiqueta «Melhores amigos» e um anel verde.",
  "Как отметить человека в истории?":
    "Como menciono alguém numa story?",
  "Кнопка «Упомянуть», до десяти отметок на историю. Кто смотрит, нажимает на отметку и попадает к этому человеку.":
    "O botão «Mencionar», até dez menções por story. Quem vê toca na menção e vai ter a essa pessoa.",
  "Можно ли сохранить свою историю себе?":
    "Posso guardar a minha story para mim?",
  "Да, кнопка «Скачать» в редакторе сохраняет готовый кадр на устройство.":
    "Sim, o botão «Transferir» no editor guarda a imagem final no dispositivo.",
  "Как добавить музыку к посту или шорту?":
    "Como adiciono música a um post ou short?",
  "При создании поста или шорта кнопка «Музыка», то же окно, что у историй. В ленте трек играет вместе с постом.":
    "Ao criar um post ou short, o botão «Música», a mesma janela das stories. No feed a faixa toca com o post.",
  "Можно ли продавать свою игру, арт или трек?":
    "Posso vender o meu jogo, arte ou faixa?",
  "Да. При выкладке выбери «Бесплатно» или «За CUBE», от 1 до 100 000. Тариф не нужен, на Випе тоже можно.":
    "Sim. Ao publicar escolhe «Grátis» ou «Por CUBE», de 1 a 100 000. Não é preciso plano, também no Vip.",
  "Почему работа размыта или не играет?":
    "Porque é que uma obra está desfocada ou não toca?",
  "Это платная работа. Арт до покупки размыт, у трека закрыт звук, игра не запускается. Кнопка «Купить за N CUBE» открывает её тебе насовсем.":
    "É uma obra paga. A arte fica desfocada até à compra, uma faixa não tem som, um jogo não arranca. O botão «Comprar por N CUBE» abre-a para ti para sempre.",
  "Как поменять цену своей работы?":
    "Como mudo o preço da minha obra?",
  "Арт и трек: кнопкой с ценой в окне своей работы. Игра или приложение: в редакторе. Кто уже купил, у того работа остаётся.":
    "Arte e faixas: com o botão do preço na janela da tua obra. Jogos e apps: no editor. Quem já comprou fica com ela.",
  "Кому идут деньги за покупку работы?":
    "Quem recebe o dinheiro quando uma obra é comprada?",
  "Пополам: половина автору, половина площадке. Так же делятся подарки к работам. Чаевые приходят автору целиком.":
    "Metade-metade: metade para o autor, metade para a plataforma. Presentes para obras dividem-se igual. As gorjetas vão inteiras para o autor.",
  "Что такое карта миссий?":
    "O que é o mapa de missões?",
  "Пошаговое знакомство с CubeWorld, как прохождение игры: 125 уровней-планет в 25 зонах, от ключа до звания «Разум и Дух CubeWorld». У каждого уровня объяснение и кнопка «Начать», которая ведёт прямо туда.":
    "Uma introdução ao CubeWorld passo a passo, como avançar num jogo: 125 níveis-planeta em 25 zonas, da chave até à patente «Mente e Espírito do CubeWorld». Cada nível tem uma explicação e um botão «Começar» que te leva lá.",
  "Где открыть карту миссий?":
    "Onde abro o mapa de missões?",
  "Ракета на титульной странице, ракета в мире между глобусом и «Играми», шапка разделов, меню духа или голосом «миссии». После ключа карта открывается сама.":
    "O foguete na página inicial, o foguete no mundo entre o globo e «Jogos», o cabeçalho das secções, o menu do espírito ou por voz «missões». Depois da chave o mapa abre-se sozinho.",
  "Как засчитывается уровень?":
    "Como é contado um nível?",
  "Сервер видит само дело: пост, группу, эфир, трек. Уровни-знакомства засчитываются, когда заглянул по кнопке «Начать», уроки кнопкой «Понятно». Сделанное раньше засчитывается само.":
    "O servidor vê a ação em si: um post, um grupo, um direto, uma faixa. Os níveis de apresentação contam quando espreitas com «Começar», as lições com «Percebi». O que já fizeste antes conta sozinho.",
  "Можно ли пропустить уровень?":
    "Posso saltar um nível?",
  "Да, «Пропустить, уже знаю». Путь пойдёт дальше, но опыта и золота за пропуск нет. Сделаешь дело потом, и уровень засчитается.":
    "Sim, «Saltar, já sei». O caminho continua, mas sem experiência nem ouro. Se fizeres a ação depois, o nível conta.",
  "Какие есть звания?":
    "Que patentes existem?",
  "Искра с 0 уровней, Гость с 5, Дух с 15, Житель с 30, Мастер с 45, Творец с 60, Звезда с 75, Легенда с 90. За все 125 уровней звание «Разум и Дух CubeWorld».":
    "Faísca a partir de 0 níveis, Convidado a partir de 5, Espírito de 15, Habitante de 30, Mestre de 45, Criador de 60, Estrela de 75, Lenda de 90. Os 125 níveis dão a patente «Mente e Espírito do CubeWorld».",
  "Что значит «Портфолио: лицо или аноним»?":
    "O que quer dizer «Portfólio: rosto ou anônimo»?",
  "Это ты как человек. Поставь фото или видео в профиль, чтобы тебя узнавали, или нажми «Остаться анонимным». Оба пути засчитывают уровень.":
    "És tu como pessoa. Põe uma foto ou vídeo no perfil para te reconhecerem, ou carrega em «Ficar anônimo». Os dois caminhos contam o nível.",
  "Что за уровень «Тренажёр Kvarc»?":
    "O que é o nível «Treinador Kvarc»?",
  "Kvarc: симулятор криптобиржи в «Заработать». Открой его и пройди обучение, дальше он ведёт сам.":
    "O Kvarc é um simulador de corretora de criptomoedas em «Ganhar». Abre-o e faz o tutorial; a partir daí ele guia-te sozinho.",
  "Что такое дух?":
    "O que é o espírito?",
  "Это твой ангел-хранитель. Твой аватар внутри стеклянной фигуры. Он летает по всем страницам и поверх окон, нажатие открывает меню. Гость без ключа видит его на титульной странице.":
    "É o teu anjo da guarda. O teu avatar dentro de uma forma de vidro. Voa por todas as páginas e por cima das janelas, e um toque abre o menu. Um convidado sem chave vê-o na página inicial.",
  "Как поменять форму духа?":
    "Como mudo a forma do espírito?",
  "Меню духа → «Цвет и прозрачность». Там 20 форм в слайдере: от куба и шара до сердца и молнии. Внутри «Мой аватар внутри» или «Просто свет».":
    "Menu do espírito → «Cor e transparência». Há 20 formas num carrossel, do cubo e da esfera até ao coração e ao relâmpago. Dentro, «Meu avatar dentro» ou «Só luz».",
  "Как поменять цвет и прозрачность духа?":
    "Como mudo a cor e a transparência do espírito?",
  "Меню духа → «Цвет и прозрачность», два ползунка, «Готово». Выбор хранится и на сервере, на другом устройстве дух тот же.":
    "Menu do espírito → «Cor e transparência», dois controlos, «Pronto». A escolha fica também no servidor, o espírito é o mesmo noutro dispositivo.",
  "Как передвинуть духа?":
    "Como mudo o espírito de sítio?",
  "Перетащи его пальцем или мышью в любое место. Место запоминается.":
    "Arrasta-o com o dedo ou o rato para onde quiseres. O sítio fica guardado.",
  "Что в меню духа?":
    "O que há no menu do espírito?",
  "Нажми на духа: «Карта миссий», «Одеть аватара», «Цвет и прозрачность», «Портфолио», «Музыка», «Спрятать духа». Гостю открыты карта, цвет и музыка.":
    "Toca no espírito: «Mapa de missões», «Vestir o avatar», «Cor e transparência», «Portefólio», «Música», «Esconder espírito». Um convidado pode usar o mapa, a cor e a música.",
  "Как спрятать или вернуть духа?":
    "Como escondo ou trago de volta o espírito?",
  "«Спрятать духа» в его меню. Вернуть: открой карту миссий, нажми на духа вверху и выбери «Пусть летает».":
    "«Esconder espírito» no menu dele. Para o trazer de volta: abre o mapa de missões, toca no espírito lá em cima e escolhe «Deixar voar».",
  "Что за иконка аватара в профиле?":
    "O que é o ícone do avatar no perfil?",
  "Первая иконка в шапке профиля. Открывает объёмную фигурку человека, её можно крутить. В своём профиле там кнопка «Изменить аватар».":
    "O primeiro ícone no cabeçalho do perfil. Abre a figura 3D da pessoa, que podes girar. No teu perfil há o botão «Editar avatar».",
  "Можно ли дать чаевые или подарок человеку просто так?":
    "Posso dar uma gorjeta ou um presente a alguém só porque sim?",
  "Да: в чужом профиле иконка аватара → «Чаевые» или «Подарок». Не за пост и не за работу, просто так. Чаевые приходят человеку целиком, подарок делится пополам с площадкой.":
    "Sim: no perfil de outra pessoa, ícone do avatar → «Gorjeta» ou «Presente». Não por um post nem por uma obra, só porque sim. A gorjeta vai inteira para a pessoa, o presente divide-se meio a meio com a plataforma.",
  "Как поставить свой аватар в «Танцах с кубами»?":
    "Como ponho o meu avatar em «Danças com os cubos»?",
  "«Танцы с кубами» → «Персонаж» → первая плитка «Мой аватар». Он встанет посреди мира вместо панды, кубы полетят вокруг. Погладить, пощекотать, побить, жесты, свои действия и голос работают, его видно в 2D, 3D и в эфире.":
    "«Danças com os cubos» → «Personagem» → primeiro bloco «Meu avatar». Fica no meio do mundo em vez do panda, com os cubos a voar à volta. Festas, cócegas, bater, gestos, as tuas ações e a voz funcionam, e vê-se em 2D, 3D e no direto.",
  /* v=1264 · чаевые автору целиком, подарки 50/50 */
  "Отправляет CUBE автору. Чаевые это личный платёж: они приходят автору целиком, площадка с них ничего не берёт. Сумма 1, 5, 10, 25 или своя.":
    "Envia CUBE ao autor. A gorjeta é um pagamento pessoal: chega inteira ao autor, a plataforma não fica com nada. Valor 1, 5, 10, 25 ou o teu.",
  /* v=1304 · голос: чаты, группы, формы, поиск */
  "Как написать другу голосом?":
    "Como escrever a um amigo por voz?",
  "Включи микрофон и скажи «открой чат с …» с именем друга, потом «напиши …» и текст. Текст встанет в поле, а уйдёт только по отдельному слову «отправь». Слово «отмена» стирает его. Имя понимается и русскими, и латинскими буквами.":
    "Liga o microfone e diz “abre a conversa com …” com o nome do amigo, depois “escreve para …” e o texto. O texto fica no campo e só segue com a palavra separada “envia”. A palavra “cancela” apaga-o. Os nomes são entendidos em letras latinas e cirílicas.",
  "Как стереть текст голосом?":
    "Como apago texto com a voz?",
  "Работает в чатах, группах и в «Избранном». «Очистить текст» делает поле пустым, «удали последнее слово» убирает одно слово, «верни текст» возвращает стёртое. Уже отправленные сообщения голосом не удаляются. Чтобы написать себе, скажи «напиши в избранное» и текст.":
    "Funciona nas conversas, nos grupos e em «Guardados». «apaga o texto» esvazia o campo, «apaga a última palavra» tira uma palavra, «recupera o texto» traz de volta o que foi apagado. As mensagens já enviadas nunca são apagadas por voz. Para escreveres a ti próprio, diz «escreve nos favoritos» e o texto.",
  "Как писать в группу голосом?":
    "Como escrever num grupo por voz?",
  "Скажи «открой группу …» с названием своей группы или «напиши в группу …», название и текст. Отправляет отдельное слово «отправь».":
    "Diz “abre o grupo …” com o nome do teu grupo, ou “escreve no grupo …”, o nome e o texto. A palavra separada “envia” envia.",
  "Как создавать голосом арты, товары и посты?":
    "Como criar arte, produtos e posts por voz?",
  "Открой окно создания и говори подпись поля и значение: «название …», «описание …», «цена 50». Кнопки нажимаются своим названием, на холсте понимаются и цвета. Публикует отдельное слово «готово». Деньги и удаление голосом не подтверждаются, только пальцем.":
    "Abre a janela de criação e diz o nome do campo e o valor: “nome …”, “descrição …”, “preço 50”. Os botões são premidos pelo nome, e a tela entende também as cores. A palavra separada “pronto” publica. Dinheiro e exclusão nunca se confirmam por voz, só com o dedo.",
  "Как искать голосом?":
    "Como procurar por voz?",
  "Скажи «найди» и что нужно найти. На странице маркетплейса так ищутся товары.":
    "Diz “encontra” e o que precisas. Na página do mercado isto procura produtos.",
  "Голосом работает почти всё: разделы, чаты, группы, формы, поиск, игра с кубами. Полный список на странице «Голосовые команды»: она открывается из «Оформления» или фразой «голосовые команды». Там же переключатель, отвечать вслух или молча.":
    "Quase tudo funciona por voz: secções, conversas, grupos, formulários, pesquisa, o jogo com cubos. A lista completa está na página de comandos de voz, aberta pela Aparência ou por voz. Ali escolhe-se também responder em voz alta ou em silêncio.",
  "На всех 33 языках программы. Язык речи выбирается на странице команд и в «Оформлении», а пока не выбран, он тот же, что язык программы.":
    "Nas 33 línguas da aplicação. A língua da fala escolhe-se na página de comandos e na Aparência; enquanto não escolheres, é a da aplicação.",
});
