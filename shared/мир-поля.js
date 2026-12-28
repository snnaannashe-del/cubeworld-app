/* ══════════════════════════════════════════════════════════════════════
   МИР ПО ИМЕНИ НА МЕСТЕ КОСМОСА                             (v=1372)

       shared/мир-поля.js, стоит только на world.html, перед мир3д.js

   Анни: «добавить тут кнопку, которая открывает менюшку, и заливка
   работает с камерой, в играх, в стримах, как поля» и «чтобы они все
   улетали и растягивались немного как галактика».

   ── Что умеет ──
       CW.мирПоля.поставить(имя)   включить мир; null - вернуть туманность
       CW.мирПоля.кнопка(после)    кнопка для «Танцев с кубами» и эфира
   Остальное зовёт только shared/мир3д.js.

   ── Как устроено ──
   Сам мир - шейдер титулки (shared/обложка.js) без 15-мерного куба: куб
   закрывал бы персонажа. Шестое свойство имени, которое на титулке
   выбирает вид куба, здесь выбирает вид галактики, поэтому миров
   столько же: 16 в шестой степени.

   Рисует его та же видеокарта, что и кубы, в маленькую картинку: сперва
   мир, потом растянутые от середины следы. Картинка ложится задником в
   сцену, поэтому камера, игра и эфир получают её вместе с кубами.
   Не успевает устройство - картинка уменьшается, потом рисуется через
   кадр. Нужен WebGL 2; нет его - остаётся туманность.
   ══════════════════════════════════════════════════════════════════════ */
(function (окно) {
  'use strict';
  var CW = окно.CW = окно.CW || {};
  var КЛЮЧ = 'cw_мир3д-мир', КЛЮЧВКЛ = 'cw_мир3д-мир-вкл';
  function Т(с) { return CW.т ? CW.т(с) : (окно.Т ? окно.Т(с) : с); }
  function взять(к) { try { return окно.localStorage.getItem(к) || ''; } catch (е) { return ''; } }
  function положить(к, з) { try { окно.localStorage.setItem(к, з); } catch (е) {} }

  var ИМЯ = взять(КЛЮЧ), ВКЛ = взять(КЛЮЧВКЛ) === '1';
  var ТЕЛЕФОН = Math.min(окно.screen.width, окно.screen.height) < 700;
  var СТОИТ = !!(окно.matchMedia && окно.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ── ДАННЫЕ МИРА ── приезжают, только когда мир выбран */
  var ДАННЫЕ = null, ЕДЕТ = null, НЕТ = false;
  function данные() {
    if (ДАННЫЕ || ЕДЕТ || НЕТ) return;
    ЕДЕТ = CW.нужен('shared/обложка.js').catch(function () {}).then(function () {
      if (CW.обложкаМир) return;
      /* в минуту выкладки Cloudflare мог запомнить прежний файл под новым
         адресом (см. index.html, v=1370): просим по другому адресу */
      return new Promise(function (готово, беда) {
        var с = document.createElement('script');
        с.src = 'shared/обложка.js?ещё=' + Date.now();
        с.onload = готово; с.onerror = беда;
        document.head.appendChild(с);
      });
    }).then(function () {
      ДАННЫЕ = CW.обложкаМир || null;
      НЕТ = !ДАННЫЕ;
    }).catch(function () { НЕТ = true; }).then(function () { ЕДЕТ = null; });
  }

  /* Следы: каждая точка собирается из точек ближе к середине, с лёгким
     поворотом, поэтому края тянутся наружу витками. */
  var СЛЕД = [
    'precision highp float;uniform sampler2D T;uniform vec2 R;uniform float tw;',
    'void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y;float l=length(u),k=.075*smoothstep(.15,1.2,l);',
    'float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);vec3 c=vec3(0);float s=0.;',
    'for(int i=0;i<10;i++){float f=(float(i)+j)/10.,a=tw*k*f,w=1.-f*.75;',
    'vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*u*(1.-k*f);',
    'c+=texture2D(T,(q*R.y/R+1.)*.5).rgb*w;s+=w;}',
    'gl_FragColor=vec4(c/s,1.);}'
  ].join('\n');

  /* ── ХОЗЯЙСТВО ВИДЕОКАРТЫ ── одно на поднятый объёмный мир */
  var Х = null;
  function завести(THREE, рис, сцена) {
    var gl = рис.getContext();
    if (!(окно.WebGL2RenderingContext && gl instanceof окно.WebGL2RenderingContext)) { НЕТ = true; return null; }
    var как = { depthBuffer: false, stencilBuffer: false,
                minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
    var мат = new THREE.ShaderMaterial({
      vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.99999,1.);}',
      /* Под камерой тёмное прозрачно, а светлое висит в комнате: видно
         и человека, и мир. */
      fragmentShader: 'uniform sampler2D T;uniform vec2 S;uniform float cam,pw;varying vec2 v;'
        + 'void main(){vec2 q=.5/S;vec3 c=(texture2D(T,v+q).rgb+texture2D(T,v-q).rgb'
        + '+texture2D(T,v+vec2(q.x,-q.y)).rgb+texture2D(T,v+vec2(-q.x,q.y)).rgb)*.25;'
        + 'float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;'
        + 'c=max(mix(vec3(dot(c,vec3(.3,.59,.11))),c,1.3),0.);c*=mix(vec3(1.),smoothstep(-.12,.8,c),.75);'
        + 'float m=max(c.r,max(c.g,c.b));'
        + 'gl_FragColor=vec4(c*mix(.8,1.,cam)+n/200.,pw*mix(1.,.08+.5*smoothstep(.12,.95,m),cam));}',
      uniforms: { T: { value: null }, S: { value: new THREE.Vector2(1, 1) },
                  cam: { value: 0 }, pw: { value: 0 } },
      side: THREE.DoubleSide, depthWrite: false, transparent: true, fog: false
    });
    var задник = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), мат);
    задник.frustumCulled = false;
    задник.renderOrder = -3;
    задник.visible = false;
    сцена.add(задник);

    var угол = gl.createBuffer(), слой = gl.createVertexArray();
    gl.bindVertexArray(слой);
    gl.bindBuffer(gl.ARRAY_BUFFER, угол);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    рис.resetState();

    return { gl: gl, рис: рис, сцена: сцена, задник: задник, мат: мат, угол: угол, слой: слой,
      а: new THREE.WebGLRenderTarget(8, 8, как), б: new THREE.WebGLRenderTarget(8, 8, как),
      параллельно: gl.getExtension('KHR_parallel_shader_compile'),
      след: null, мир: null, ждём: null, чей: null, ш: 0, в: 0, время: 0, было: 0, нарисован: false,
      доля: 1, через: 1, медленно: 0, счёт: 0, шагов: 0, среднее: 16, прежде: 16, решено: false };
  }

  function программа(gl, вершины, точки) {
    var п = gl.createProgram();
    [[gl.VERTEX_SHADER, вершины], [gl.FRAGMENT_SHADER, точки]].forEach(function (ч) {
      var ш = gl.createShader(ч[0]);
      gl.shaderSource(ш, ч[1]); gl.compileShader(ш); gl.attachShader(п, ш); gl.deleteShader(ш);
    });
    gl.bindAttribLocation(п, 0, 'p');
    gl.linkProgram(п);
    return п;
  }
  function числа(gl, п) {
    if (!gl.getProgramParameter(п, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(п) || 'мир не собрался');
    var у = { п: п };
    for (var и = gl.getProgramParameter(п, gl.ACTIVE_UNIFORMS); и--;) {
      var н = gl.getActiveUniform(п, и).name;
      у[н] = gl.getUniformLocation(п, н);
    }
    return у;
  }

  /* 16 видов галактики: сторона закрутки, растяжение, сила закрутки */
  function галактика(н) {
    return { растянуть: [0.72, 0.6, 0.5, 0.4][(н >> 1) & 3],
             крутить: (н & 1 ? -1 : 1) * (н >> 3 ? 1.15 : 0.6) };
  }
  function собрать() {
    var gl = Х.gl, м = ДАННЫЕ.имя(ИМЯ), с = м.v, г = галактика(с[5]);
    if (Х.ждём) gl.deleteProgram(Х.ждём.п);
    if (!Х.след) Х.след = { п: программа(gl, ДАННЫЕ.вершины, СЛЕД) };
    var шапка = '#define S ' + с[0] + '\n#define Q ' + с[2] + '\n#define X ' + с[3] + '\n#define A ' + с[4]
      + '\n#define STEPS ' + (ТЕЛЕФОН ? 56 : 76) + '\n#define GAL\n#define GST ' + г.растянуть.toFixed(2)
      + '\n#define GSW (' + г.крутить.toFixed(2) + ')\n#define GSP ' + (с[4] === 5 ? '.6' : '1.') + '\n';
    Х.ждём = { п: программа(gl, ДАННЫЕ.вершины, шапка + ДАННЫЕ.шейдер),
               краски: ДАННЫЕ.краски[м.pal], крутить: г.крутить };
    Х.чей = ИМЯ;
  }
  /* Новый мир подменяет прежний, только когда видеокарта его собрала:
     до того страница не стоит и видно прежнее. */
  function подменить() {
    var gl = Х.gl, ж = Х.ждём;
    if (!ж) return;
    if (Х.параллельно && !gl.getProgramParameter(ж.п, Х.параллельно.COMPLETION_STATUS_KHR)) return;
    Х.ждём = null;
    if (!Х.след.R) Х.след = числа(gl, Х.след.п);
    ж.у = числа(gl, ж.п);
    if (Х.мир) gl.deleteProgram(Х.мир.п);
    Х.мир = ж; Х.нарисован = false; Х.медленно = 0; Х.пропуск = 12;
  }

  function размер(М) {
    var предел = (ТЕЛЕФОН ? 130e3 : 400e3) * (ТЕЛЕФОН && CW.мирВЭфире ? 0.6 : 1);
    var к = Х.доля * Math.min(1, Math.sqrt(предел / (М.Ш * М.В)));
    var ш = Math.max(64, Math.round(М.Ш * к)), в = Math.max(64, Math.round(М.В * к));
    if (ш === Х.ш && в === Х.в) return;
    Х.ш = ш; Х.в = в; Х.нарисован = false;
    Х.а.setSize(ш, в); Х.б.setSize(ш, в);
    Х.мат.uniforms.S.value.set(ш, в);
  }

  /* Кадры пошли медленно - уменьшаем картинку, потом рисуем её реже. Два
     шага не помогли - дело не в нас (айфон в экономии держит 30 кадров
     сам), возвращаем чёткость и больше не трогаем. */
  function следитьЗаСкоростью(дт) {
    if (Х.решено || дт > 250) return;
    if (Х.пропуск > 0) { Х.пропуск--; return; }
    Х.среднее += (дт - Х.среднее) * 0.1;
    Х.медленно = дт > 24 ? Х.медленно + 1 : Math.max(0, Х.медленно - 0.5);
    if (Х.медленно < 18) return;
    Х.медленно = 0;
    if (Х.шагов === 2 && Х.среднее > Х.прежде * 0.93 && Х.среднее < 40) { Х.доля = 1; Х.решено = true; return; }
    if (!Х.шагов++) Х.прежде = Х.среднее;
    if (Х.доля > 0.45) Х.доля *= 0.8;
    else if (Х.через < 3) Х.через++;
    else Х.решено = true;
  }

  function рисовать(М) {
    var gl = Х.gl, рис = Х.рис, м = Х.мир, у = м.у, с = Х.след;
    рис.setRenderTarget(Х.а);
    [gl.BLEND, gl.DEPTH_TEST, gl.CULL_FACE, gl.SCISSOR_TEST, gl.STENCIL_TEST].forEach(function (ч) { gl.disable(ч); });
    gl.colorMask(true, true, true, true);
    gl.viewport(0, 0, Х.ш, Х.в);
    gl.bindVertexArray(Х.слой);
    gl.useProgram(у.п);
    gl.uniform2f(у.R, Х.ш, Х.в);
    /* мир слегка поворачивается вслед за кубами; синус - чтобы полный
       оборот роя не уводил взгляд в стену */
    gl.uniform2f(у.M, 0.3 * Math.sin(М.угол), 0.22 * Math.sin(М.наклон));
    gl.uniform2f(у.O, 0, 0);
    gl.uniform1f(у.t, Х.время);
    gl.uniform3fv(у.C1, м.краски[0]); gl.uniform3fv(у.C2, м.краски[1]); gl.uniform3fv(у.C3, м.краски[2]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    рис.resetState();

    var откуда = рис.properties.get(Х.а.texture).__webglTexture;
    рис.setRenderTarget(Х.б);
    gl.viewport(0, 0, Х.ш, Х.в);
    gl.bindVertexArray(Х.слой);
    gl.useProgram(с.п);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, откуда);
    gl.uniform1i(с.T, 0);
    gl.uniform2f(с.R, Х.ш, Х.в);
    gl.uniform1f(с.tw, м.крутить);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    рис.resetState();
    рис.setRenderTarget(null);
    Х.мат.uniforms.T.value = Х.б.texture;
    Х.нарисован = true;
  }

  /* ── ОКОШКО ── закрывается крестиком, нажатием мимо и Esc */
  var ОКНО = null;
  var СОГЛ = 'b c d f g h j k l m n p r s t v w x z br cr dr gl kr st tr sh th'.split(' '),
      ГЛАС = 'a e i o u ae io ou ia'.split(' '), КОНЕЦ = 'n r s x l th m nd'.split(' ');
  function из(а) { return а[Math.random() * а.length | 0]; }
  function наугад() {
    var н = '', к = 2 + (Math.random() * 2 | 0);
    while (к--) н += из(СОГЛ) + из(ГЛАС);
    н += из(КОНЕЦ);
    return н.charAt(0).toUpperCase() + н.slice(1);
  }
  function открыть(кнопка, после) {
    if (ОКНО) return;
    var п = document.createElement('div');
    п.className = 'мп-подложка';
    п.innerHTML = '<div class="мп-окно" role="dialog"><div class="мп-верх">'
      + '<input class="мп-имя" type="text" maxlength="40" autocomplete="off" autocapitalize="words" spellcheck="false">'
      + '<button class="мп-крестик" type="button">×</button></div>'
      + '<div class="мп-ряд"><button type="button" class="мп-свой">CubeWorld</button>'
      + '<button type="button" class="мп-наугад"></button></div></div>';
    var о = п.firstChild, поле = п.querySelector('.мп-имя'), крест = п.querySelector('.мп-крестик');
    о.setAttribute('aria-label', Т('Выбрать мир'));
    поле.setAttribute('aria-label', Т('Имя мира'));
    крест.setAttribute('aria-label', Т('Закрыть'));
    п.querySelector('.мп-наугад').textContent = Т('Случайный мир');
    document.body.appendChild(п);
    ОКНО = п;

    /* v=1373 · Анни с айфона: клавиатура закрывала окошко вместе с полем.
       На телефоне и планшете оно стоит вверху, как на титулке: туда
       клавиатура не достаёт. На компьютере - под кнопкой, а не влезло,
       над ней. */
    var вид = окно.visualViewport;
    var пальцем = окно.innerWidth < 640
      || !!(окно.matchMedia && окно.matchMedia('(pointer:coarse)').matches);
    function поставить() {
      var край = 12, к = кнопка.getBoundingClientRect();
      var ш = Math.min(пальцем ? 420 : 340, окно.innerWidth - край * 2);
      о.style.width = ш + 'px';
      о.style.left = Math.max(край, Math.min(к.left + (к.width - ш) / 2, окно.innerWidth - ш - край)) + 'px';
      var в = о.offsetHeight;
      if (пальцем) {
        п.style.setProperty('--мп-сдвиг', (вид ? Math.max(0, вид.offsetTop) : 0) + 'px');
        п.style.setProperty('--мп-предел', ((вид ? вид.height : окно.innerHeight) - в - 8) + 'px');
        return;
      }
      var y = к.bottom + 8;
      if (y + в > окно.innerHeight - край) y = к.top - в - 8;
      о.style.top = Math.max(край, y) + 'px';
    }
    п.classList.toggle('вверху', пальцем);
    поставить();
    окно.addEventListener('resize', поставить);
    if (вид) { вид.addEventListener('resize', поставить); вид.addEventListener('scroll', поставить); }

    var пауза = 0;
    function выбрать(н, сразу) {
      clearTimeout(пауза);
      /* пока имя печатают, мир на каждую букву не собираем */
      пауза = setTimeout(function () { CW.мирПоля.поставить(н); if (после) после(); }, сразу ? 0 : 250);
    }
    function закрыть() {
      окно.removeEventListener('resize', поставить);
      if (вид) { вид.removeEventListener('resize', поставить); вид.removeEventListener('scroll', поставить); }
      поле.blur();
      окно.removeEventListener('pointerup', неДальше, true);
      окно.removeEventListener('keydown', клавиша, true);
      п.remove(); ОКНО = null;
      try { кнопка.focus({ preventScroll: true }); } catch (е) {}
    }
    /* «Танцы с кубами» под нами ловят «мимо» по всему документу: нажатие
       мимо окошка закрывает окошко, а не их. */
    function неДальше(е) { if (п.contains(е.target)) е.stopPropagation(); }
    function клавиша(е) {
      if (е.key !== 'Escape') return;
      е.stopPropagation(); е.preventDefault(); закрыть();
    }
    окно.addEventListener('pointerup', неДальше, true);
    окно.addEventListener('keydown', клавиша, true);
    п.addEventListener('click', function (е) { if (е.target === п) закрыть(); });
    крест.onclick = закрыть;
    поле.value = ИМЯ || 'CubeWorld';
    поле.oninput = function () { выбрать(поле.value.trim()); };
    поле.onkeydown = function (е) { if (е.key === 'Enter') закрыть(); };
    п.querySelector('.мп-свой').onclick = function () { поле.value = 'CubeWorld'; выбрать('', true); };
    п.querySelector('.мп-наугад').onclick = function () { поле.value = наугад(); выбрать(поле.value, true); };
    /* Открыли - мир уже виден: последний выбранный или фирменный. */
    if (!ВКЛ) выбрать(ИМЯ, true);
  }

  var КНОПКИ = [];
  CW.мирПоля = {
    имя: function () { return ВКЛ ? (ИМЯ || 'CubeWorld') : null; },
    поставить: function (н) {
      if (н == null) {
        if (!ВКЛ) return;
        ВКЛ = false; положить(КЛЮЧВКЛ, '0');
        return;
      }
      н = String(н).slice(0, 40);
      ИМЯ = /^cubeworld$/i.test(н) ? '' : н; ВКЛ = true;
      положить(КЛЮЧ, ИМЯ); положить(КЛЮЧВКЛ, '1');
      /* снимок-занавес был с прежним небом */
      try { окно.sessionStorage.removeItem('cw_мир3д-снимок'); } catch (е) {}
    },

    кнопка: function (после) {
      var кн = document.createElement('button');
      кн.type = 'button';
      кн.className = 'мп-кнопка';
      кн.setAttribute('aria-haspopup', 'dialog');
      кн.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15.3a3.3 3.3 0 1 0 0-6.6 3.3 3.3 0 0 0 0 6.6zM5.1 15.2a8.5 3.6 -28 1 1 13.8-6.4a8.5 3.6 -28 1 1 -13.8 6.4z"/></svg><span></span><b></b>';
      кн.querySelector('span').textContent = Т('Выбрать мир');
      кн.onclick = function () { открыть(кн, после); };
      КНОПКИ = КНОПКИ.filter(function (к) { return к.isConnected; });
      КНОПКИ.push(кн);
      return кн;
    },
    /* Подсветить кнопки; вернуть, стоит ли сейчас мир по имени. */
    отметить: function () {
      КНОПКИ.forEach(function (кн) {
        кн.classList.toggle('тут', ВКЛ);
        кн.querySelector('b').textContent = ВКЛ ? (ИМЯ || 'CubeWorld') : '';
      });
      return ВКЛ;
    },

    /* ── ДЛЯ МИР3Д ── */
    кадр: function (THREE, рис, сцена, М, уровень) {
      if (!ВКЛ || НЕТ) return;
      if (!ДАННЫЕ) { данные(); return; }
      try {
        if (!Х) Х = завести(THREE, рис, сцена);
        if (!Х || Х.gl.isContextLost()) return;
        if (Х.чей !== ИМЯ) собрать();
        подменить();
        if (!Х.мир) return;
        размер(М);
        var т = окно.performance.now(), дт = Х.было ? т - Х.было : 16;
        Х.было = т;
        следитьЗаСкоростью(дт);
        if (!СТОИТ) Х.время += Math.min(дт, 60) / 1000 * (уровень >= 7 ? 1.5 : уровень >= 5 ? 1.25 : 1);
        if (Х.время > 3600) Х.время = 0;  /* дальше у видеокарты кончается точность */
        Х.счёт++;
        if (!Х.нарисован || (!СТОИТ && Х.счёт % Х.через === 0)) рисовать(М);
        Х.мат.uniforms.pw.value = СТОИТ ? 1 : Math.min(1, Х.мат.uniforms.pw.value + Math.min(дт, 60) / 700);
      } catch (е) {
        if (окно.console) окно.console.warn('[мир-поля] ' + ((е && е.message) || е));
        НЕТ = true;
        this.спрятать();
        try { рис.resetState(); рис.setRenderTarget(null); } catch (ж) {}
      }
    },
    /* Ставит задник и говорит, насколько он проявился: 0…1. */
    видно: function (подКам) {
      if (!Х) return 0;
      if (!ВКЛ || НЕТ || !Х.нарисован) { this.спрятать(); return 0; }
      Х.задник.visible = true;
      Х.мат.uniforms.cam.value = подКам ? 1 : 0;
      return Х.мат.uniforms.pw.value;
    },
    спрятать: function () {
      if (Х) { Х.задник.visible = false; Х.мат.uniforms.pw.value = 0; Х.было = 0; }
    },
    готов: function () { return !ВКЛ || НЕТ || !!(Х && Х.нарисован && Х.мат.uniforms.pw.value >= 1); },
    уступает: function () { return ВКЛ && !НЕТ && !!Х && !Х.решено && (Х.доля < 1 || Х.медленно > 6) && Х.через < 3; },
    убрать: function () {
      if (!Х) return;
      var gl = Х.gl;
      [Х.мир, Х.ждём, Х.след].forEach(function (п) { if (п) gl.deleteProgram(п.п); });
      gl.deleteBuffer(Х.угол); gl.deleteVertexArray(Х.слой);
      Х.а.dispose(); Х.б.dispose(); Х.мат.dispose(); Х.задник.geometry.dispose();
      Х.сцена.remove(Х.задник);
      Х = null;
    },
    разбор: function () {
      return { вкл: ВКЛ, имя: ИМЯ, нет: НЕТ, ш: Х && Х.ш, в: Х && Х.в, доля: Х && Х.доля,
               через: Х && Х.через, проявлен: Х && Х.мат.uniforms.pw.value,
               задник: !!(Х && Х.задник.visible) };
    }
  };
})(window);
