/* ══════════════════════════════════════════════════════════════════════
   ОБЛОЖКА ТИТУЛКИ: ЖИВОЙ 3D-МИР И 15-МЕРНЫЙ КУБ ВНУТРИ НЕГО

       shared/обложка.js: титулка index.html; сам мир без куба ещё
       и фоном в world.html, см. shared/мир-поля.js

   Анни: «сделать такую обложку на странице индекс, чтобы работало и для
   моб, и для комп», потом: «добавить на сайт эту иконку, ничего не ломая».

   ── Что умеет ──
       CW.обложка(холст, {имя, место})  завести мир; null - 3D нет
           .мир(имя)    другой мир: одно имя всегда даёт один и тот же
           .взгляд(x,y) мышь слегка поворачивает камеру
           .крутить(dx,dy)  повернуть куб

   ── Как устроено ──
   Мир рисует шейдер в небольшую картинку; её размер сам подстраивается
   под скорость устройства. Куб рисуется поверх в полном размере, поэтому
   его линии чёткие и там, где мир пришлось упростить. В прозрачности
   картинки лежит расстояние до стены: по нему куб прячется за предметами.

   Приезжает после загрузки страницы. Пока его нет, или если 3D на
   устройстве не работает, на титулке остаётся прежнее звёздное небо.
   ══════════════════════════════════════════════════════════════════════ */
(function (win) {
'use strict';

/* ── Мир: шесть разрядов по шестнадцать свойств, всего 96 ──
   предмет: шары, бублики, кристаллы, кресты, колонны, каркасы, шестигранники, чаши,
            кубы, капсулы, пирамиды, сцепленные кольца, звёзды, кораллы, пагоды, кубы с ходами
   краски:  закат, океан, джунгли, конфета, огонь, лёд, золото, ультрафиолет,
            CubeWorld, неон, лес, лаванда, аркада, серебро, коралл, сияние севера
   порядок: спираль, теснота, гиганты, пол и потолок, волны, столбы, труба, строгий,
            качка, кольца, калейдоскоп, наклон, россыпь, кирпичи, зигзаг, планеты
   кожа:    дыры, полоски, сетка, металл, шахматы, разрезы, рябь, неон,
            горох, круги, переход, плитка, мрамор, радужная плёнка, мультфильм, блёстки
   воздух:  туман, звёзды, вращение, пульс, прыжки, скорость, радуга, сияние,
            дождь, бегущий свет, снег, качели, сполохи, мигание, крен, контровой свет
   куб:     16 видов одного и того же 15-мерного куба с разных сторон (FIG) */
const PAL = ['ff5e3a ffb347 7b2d8b','0b3c8c 18b7c9 d8fff5','0f5d2a 7bc043 f4e04d','ff6fb5 fff0a5 7fd8ff',
  '8c0f0f ff6a00 ffe14d','5aa9e6 dff6ff a7b8ff','6b4300 e0a526 fff1b0','3a0ca3 b517ff ff3dcb',
  '0a1f8f 0095f6 7fd4ff',
  'ff3864 2de2e6 f6f740','1b5e3f 52b788 ffd6a5','5a189a b57bff f0d9ff','f72585 4361ee 4cc9f0',
  '4a5266 9aa5b8 ffffff','ff5c8a ff9e7a ffe3c2','5b2be0 00d9f5 00f5a0'].map(p => p.split(' ').map(c => [0,2,4].map(i => parseInt(c.substr(i,2),16)/255)));
/* Мир самой главной: каркасы, фирменный синий, строгий порядок, неон, звёздная ночь */
const HOME = [5, 8, 7, 7, 1, 0];
/* Имя целиком превращается в шесть чисел: меняется одна буква, меняется весь мир,
   а одно и то же имя всегда даёт один и тот же мир */
function parse(name) {
  name = (name || '').trim().toLowerCase();
  if (!name || name === 'cubeworld') return {v: HOME, pal: HOME[1]};
  const v = HOME.map((_, k) => {
    let h = 2166136261 ^ (k * 0x9E3779B1);
    for (const ch of name) h = Math.imul(h ^ ch.codePointAt(0), 16777619);
    h = Math.imul(h ^ h >>> 15, 0x85EBCA6B); h = Math.imul(h ^ h >>> 13, 0xC2B2AE35);
    return (h ^ h >>> 16) & 15;
  });
  return {v, pal: v[1]};
}

/* ── Шейдер мира. Свойства подставляются числами, поэтому видеокарта
      получает только нужные ветки, и всё собирается и рисуется быстрее ── */
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const WORLD = `precision highp float;uniform vec2 R,M,O;uniform float t;uniform vec3 C1,C2,C3;
float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
mat2 r(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float bx(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
vec2 path(float z){return vec2(sin(z*.13)*2.2,cos(z*.1)*1.6);}
float g;vec3 L;
float shp(vec3 q,float s){
#if S==0
return length(q)-s*1.15;
#elif S==1
return length(vec2(length(q.xz)-s*.95,q.y))-s*.36;
#elif S==2
return (abs(q.x)+abs(q.y)+abs(q.z)-s*1.6)*.577;
#elif S==3
return min(bx(q,vec3(s*1.3,s*.3,s*.3)),min(bx(q,vec3(s*.3,s*1.3,s*.3)),bx(q,vec3(s*.3,s*.3,s*1.3))));
#elif S==4
return max(length(q.xz)-s*.8,abs(q.y)-s*1.2);
#elif S==5
vec3 a=abs(q);float m=s*.72;return max(bx(q,vec3(s)),-min(max(a.x,a.y)-m,min(max(a.y,a.z)-m,max(a.x,a.z)-m)));
#elif S==6
vec3 a=abs(q);return max(max(a.x*.866+a.z*.5,a.z)-s,a.y-s*.45);
#elif S==7
return max(length(q-vec3(0,s*.5,0))-s*1.2,-(length(q-vec3(0,s*1.1,0))-s*1.1));
#elif S==9
q.y-=clamp(q.y,-s*.8,s*.8);return length(q)-s*.55;
#elif S==10
return (max(max(-q.x-q.y-q.z,q.x+q.y-q.z),max(-q.x+q.y+q.z,q.x-q.y+q.z))-s*1.1)*.577;
#elif S==11
return min(length(vec2(length(q.xz-vec2(s*.4,0))-s*.75,q.y))-s*.17,length(vec2(length(q.xy+vec2(s*.4,0))-s*.75,q.z))-s*.17);
#elif S==12
vec3 a=abs(q);return min(min(a.x*.3+a.y+a.z,a.x+a.y*.3+a.z),a.x+a.y+a.z*.3)*.65-s*.36;
#elif S==13
vec3 e=q*4.5/s;return max(length(q)-s*1.25,(abs(dot(sin(e),cos(e.yzx)))-.45)*s*.13);
#elif S==14
float y=clamp(floor(q.y/(s*.5)+.5),-2.,2.);return (max(length(q.xz)-s*(1.05-.2*y),abs(q.y-y*s*.5)-s*.13))*.8;
#elif S==15
vec3 a=abs(q),e=abs(mod(q+s,s*.6667)-s*.3333);float m=s*.17;return max(bx(q,vec3(s)),m-min(max(e.x,e.y),min(max(e.y,e.z),max(e.x,e.z))));
#else
return bx(q,vec3(s*.9))-s*.1;
#endif
}
float map(vec3 p){float pz=p.z,tube=length(p.xy-path(pz)),c=3.,k=1.;
#ifdef GAL
p.z*=GST;
#endif
#if Q==0
p.xy*=r(p.z*.09);
#elif Q==1
c=2.;
#elif Q==2
c=5.5;
#elif Q==3
p.y=abs(p.y-path(pz).y)-1.3;
#elif Q==4
p.y+=sin(p.x*.5+p.z*.35)*1.1;k=.75;
#elif Q==6
vec2 w=p.xy-path(pz);float an=atan(w.y,w.x);p.xy=vec2(an*2.865,length(w)-4.);k=.7;
#elif Q==8
p.xy*=r(sin(p.z*.12)*.9);k=.85;
#elif Q==9
p.xy-=path(pz);p.xy*=r(floor(p.z/3.)*.52);
#elif Q==10
vec2 w=p.xy-path(pz);float an=abs(mod(atan(w.y,w.x),1.0472)-.5236);p.xy=length(w)*vec2(cos(an),sin(an));p.x+=t*.4;k=.85;
#elif Q==11
p.x+=p.y*.6;p.y+=p.z*.35;k=.75;
#elif Q==12
c=1.7;
#elif Q==13
p.x+=1.5*mod(floor(p.y/3.),2.);p.z+=1.5*mod(floor(p.y/3.),2.);
#elif Q==14
p.x+=abs(mod(p.z,10.)-5.)*.7;k=.75;
#elif Q==15
c=8.;
#endif
#if A==8
p.y+=t*1.3;
#endif
vec3 i=floor(p/c),q=mod(p,c)-c*.5;float n=h(mod(i,97.)),s=c*(.1+.17*n);
#if Q==5
q.y=0.;n=h(vec3(i.x,3.,mod(i.z,97.)));s=c*(.1+.12*n);
#elif Q!=7&&Q!=9&&Q!=13
q.xz*=r(n*6.);q.xy*=r(n*4.);
#endif
#if A==2
q.xz*=r(t*(.6+n));q.x+=c*.1;
#elif A==3
s*=.75+.3*sin(t*2.5+n*20.);
#elif A==4
q.y+=sin(t*2.+n*20.)*c*.13;
#elif A==11
q.xy*=r(sin(t*1.4+n*6.)*.8);
#endif
#if Q==1||Q==6||Q==12
float em0=.25;
#elif A==1
float em0=.72;
#else
float em0=.5;
#endif
bool em=h(mod(i,89.)+7.)<em0;
#if Q==3
em=i.y!=0.;
#elif Q==5
em=n<.35;
#elif Q==6
if(i.y!=0.)em=true;
#endif
float d=em?c*.2:min(shp(q,s),c*.3);
#if X==0
d=max(d,-(length(q)-s*1.1));
#elif X==5
d=max(d,-(abs(q.y)-s*.12));
#elif X==6
d-=.025*sin(q.x*22.)*sin(q.y*22.)*sin(q.z*22.);
#endif
L=q/s;g=n;
#if Q==6
float ro=2.2;
#else
float ro=1.5;
#endif
return max(d,ro-tube)*k;}
vec3 pal(float x){
#if A==6
x=fract(x+t*.15);
#endif
return x<.5?mix(C1,C2,x*2.):mix(C2,C3,x*2.-1.);}
void main(){vec2 u=(gl_FragCoord.xy*2.-R)/R.y-O;
#if A==5
float z=t*4.;
#else
float z=t*1.5;
#endif
#if A==14
u*=r(sin(t*.25)*.6);
#endif
#ifdef GAL
z=-z*GSP;float gr=length(u);u*=r(GSW*exp(-gr*1.4)*(1.+.25*sin(t*.31))+t*.04*sign(GSW));u*=1.-.3*exp(-gr*gr*2.);
#endif
vec3 o=vec3(path(z),z),f=normalize(vec3(path(z+2.),z+2.)-o);
vec3 a=normalize(cross(vec3(0,1,0),f)),v=cross(f,a);vec3 d=normalize(f*1.3+a*u.x+v*u.y);d.xz*=r(M.x);d.yz*=r(M.y);
float k=0.,hit=0.;vec3 gl=vec3(0);
for(int i=0;i<STEPS;i++){float s=map(o+d*k);gl+=pal(g)*.012/(.06+abs(s));if(s<.003*k+.001){hit=1.;break;}if(k>40.)break;k+=s*.7;}
#if A==0
float sk=.75,fog=.13,gw=.12;
#elif A==1
float sk=.03,fog=.055,gw=.03;
#elif A==7
float sk=.16,fog=.055,gw=.6;
#elif A==10
float sk=.45,fog=.09,gw=.08;
#elif A==12||A==15
float sk=.07,fog=.05,gw=.08;
#else
float sk=.16,fog=.055,gw=.12;
#endif
vec3 sky=mix(C1,C3,clamp(.5+.5*u.y,0.,1.))*sk,c=sky;
#ifdef GAL
sky+=mix(C2,C3,.6)*exp(-gr*gr*6.)*.22;c=sky;
#endif
#if A==12
float au=sin(d.x*5.+sin(d.y*3.+t*.5)*2.+t*.3);sky+=pal(.5+.5*sin(d.x*2.+t*.2))*pow(.5+.5*au,4.)*smoothstep(-.5,.7,d.y)*.7;c=sky;
#elif A==15
sky+=mix(C2,C3,.5)*exp(-dot(u,u)*1.6)*.9;c=sky;
#endif
#if A==1
vec3 y=floor(d*70.);float sr=h(y+50.);c+=vec3(.8,.9,1.)*step(.985,sr)*smoothstep(.34,.0,length(fract(d*70.)-.5))*(.5+.5*sin(t*1.5+sr*4e3));
#endif
if(hit>.5){vec3 p=o+d*k;float w=map(p),n=g;vec3 l0=L;vec2 q=vec2(.01,0);
vec3 N=normalize(vec3(map(p+q.xyy),map(p+q.yxy),map(p+q.yyx))-w+1e-6);
vec3 H=normalize(vec3(.5,.8,-.6));float l=max(dot(N,H),0.),fr=pow(clamp(1.+dot(N,d),0.,1.),3.);c=pal(n);
#if X==1
c*=.35+.9*step(0.,sin(l0.y*14.));
#elif X==4
c*=.3+.9*step(0.,sin(l0.x*7.)*sin(l0.y*7.)*sin(l0.z*7.));
#endif
#if X==8
vec3 dt=fract(l0*2.5)-.5;c=mix(c,pal(fract(n+.5))*1.3,smoothstep(.36,.3,length(dt)));
#elif X==9
c*=.35+.9*smoothstep(-.2,.2,sin(length(l0.xz)*16.));
#elif X==10
c=pal(clamp(l0.y*.5+.5,0.,1.))*1.1;
#elif X==11
vec3 bk=l0*3.;bk.x+=.5*mod(floor(bk.y),2.);bk=abs(fract(bk)-.5);c*=1.05-.8*smoothstep(.42,.47,max(bk.x,bk.y));
#elif X==12
c=mix(c,vec3(1),.75*pow(.5+.5*sin(l0.x*4.+3.*sin(l0.y*3.+2.*sin(l0.z*4.))),5.));
#elif X==13
c=pal(fract(dot(N,d)*1.6+n+t*.08))*1.15;fr*=2.;
#elif X==14
l=floor(l*3.+.6)/3.;c*=step(.28,-dot(N,d))*.95+.05;
#elif X==15
c=c*.6+vec3(1.3)*step(.93,h(floor(l0*13.)+3.))*(.5+.5*sin(t*4.+h(floor(l0*13.))*40.));
#endif
#if A==1||A==12
l*=.45;
#elif A==15
l*=.25;fr*=3.;
#elif A==9
l*=.25+1.6*pow(.5+.5*sin(p.z*.7-t*3.),4.);
#elif A==13
l*=.2+1.2*step(.35,fract(t*.35+n*7.));
#endif
vec3 B=c*(.12+1.05*l)+c*fr*.5;
#if X==2
vec3 m=abs(fract(l0*2.)-.5);B=B*.35+pal(1.-n)*1.6*smoothstep(.42,.49,max(m.x,max(m.y,m.z)));
#elif X==3
vec3 b=reflect(d,N);B=c*.25+mix(c,vec3(1),.4)*pow(max(dot(b,H),0.),12.)*1.6+c*(.5+.5*sin(b.y*9.+b.x*5.))*.8;
#elif X==7
B=c*.06+c*pow(clamp(1.+dot(N,d),0.,1.),1.5)*2.6;
#endif
c=mix(B,sky,1.-exp(-k*fog));}
c+=gl*gw;
#if A==10
for(int j=1;j<4;j++){float e=float(j);vec2 y=u*(4.+3.*e)+vec2(sin(t*.4+e)*1.5,t*(1.6-.2*e));vec2 ce=floor(y);vec2 ow=vec2(h(vec3(ce,e)),h(vec3(ce,e+9.)))*.6-.3;c+=.75*smoothstep(.13,.02,length(fract(y)-.5-ow))*step(.45,h(vec3(ce,e+4.)));}
#endif
gl_FragColor=vec4(pow(c*1.25/(1.+c*.35),vec3(.95)),clamp(k/12.,0.,1.));}`;
const COPY = `precision highp float;uniform sampler2D T;uniform vec2 R,S;
void main(){vec2 u=gl_FragCoord.xy/R;float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5;
vec2 q=.45/S;vec3 c=texture2D(T,u+q).rgb+texture2D(T,u-q).rgb+texture2D(T,u+vec2(q.x,-q.y)).rgb+texture2D(T,u+vec2(-q.x,q.y)).rgb;gl_FragColor=vec4(c*.25+n/200.,1.);}`;

/* ── Куб: каждая вершина это 15 знаков ±1. Место на экране равно сумме
      15 осей, взятых со своими знаками; сами оси вращаются в 15 измерениях ── */
const N = 15, COUNT = 1 << N;
const CV = `precision highp float;attribute vec4 a0,a1,a2,a3;uniform vec3 P[15];uniform vec3 K;uniform vec2 O;uniform float asp,pt;varying float dz;
void main(){vec3 p=K;
p+=a0.x*P[0]+a0.y*P[1]+a0.z*P[2]+a0.w*P[3]+a1.x*P[4]+a1.y*P[5]+a1.z*P[6]+a1.w*P[7];
p+=a2.x*P[8]+a2.y*P[9]+a2.z*P[10]+a2.w*P[11]+a3.x*P[12]+a3.y*P[13]+a3.z*P[14];
dz=p.z;gl_Position=vec4((p.x*1.3+O.x*p.z)/asp,p.y*1.3+O.y*p.z,0.,p.z);gl_PointSize=pt/p.z;}`;
const CF = `precision highp float;uniform sampler2D T;uniform vec2 R;uniform vec3 c1,c2;uniform vec2 near;uniform float al,dot_;varying float dz;
void main(){float wall=texture2D(T,gl_FragCoord.xy/R).a*12.,s=wall<dz-.1?.1:1.;
if(dot_>.5){vec2 q=gl_PointCoord*2.-1.;s*=max(0.,1.-dot(q,q));}
float f=clamp((near.y-dz)/(near.y-near.x),0.,1.);gl_FragColor=vec4(mix(c1,c2,f)*al*s*(.25+.95*f*f),1.);}`;
/* Яркая оболочка: линии настоящей толщины, концы считает процессор */
const SV = `attribute vec4 a;varying float dz;varying float e;void main(){dz=a.z;e=a.w;gl_Position=vec4(a.xy,0.,1.);}`;
const SF = `precision highp float;uniform sampler2D T;uniform vec2 R;uniform vec3 c1,c2;uniform vec2 near;uniform float al;varying float dz;varying float e;
void main(){float wall=texture2D(T,gl_FragCoord.xy/R).a*12.,s=wall<dz-.1?.12:1.;
float f=clamp((near.y-dz)/(near.y-near.x),0.,1.),x=abs(e),l=smoothstep(.34,.16,x)+.28*(1.-x)*(1.-x);
gl_FragColor=vec4(mix(c1,c2,f)*l*al*s*(.16+.95*f*f),1.);}`;

/* сколько раз знак меняется по кругу: 2 перемены = одна сплошная дуга */
const turns = m => { let x = (m ^ ((m >> 1) | ((m & 1) << (N-1)))), c = 0; while (x) { x &= x-1; c++; } return c; };

function edges(maxTurns) {
  const out = [];
  for (let m = 0; m < COUNT; m++) {
    if (turns(m) > maxTurns) continue;
    for (let b = 0; b < N; b++) if (!(m >> b & 1) && turns(m | 1 << b) <= maxTurns) out.push(m, m | 1 << b);
  }
  return new Uint16Array(out);
}

win.CW = win.CW || {};
/* Тот же мир для фона в «Мире кубов»: рисует shared/мир-поля.js. Метка GAL
   в шейдере включает полёт вдаль, растяжение и закрутку галактикой. */
win.CW.обложкаМир = {имя: parse, краски: PAL, шейдер: WORLD, вершины: VS};
win.CW.обложка = function (cv, opt) {
  opt = opt || {};
  const box = cv.parentElement;
  /* видеокарты нет и рисовал бы процессор - остаётся звёздное небо */
  const gl = cv.getContext('webgl', {alpha:false, antialias:false, depth:false, failIfMajorPerformanceCaveat:true});
  if (!gl) return null;
  const phone = Math.min(screen.width, screen.height) < 700;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const par = gl.getExtension('KHR_parallel_shader_compile');

  function build(vs, fs) {
    const p = gl.createProgram();
    for (const [k, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const o = gl.createShader(k); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(p, o); gl.deleteShader(o); }
    gl.linkProgram(p); return p;
  }
  function uni(p) {
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(p) || gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)).join());
    const u = {p}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--;) { const n = gl.getActiveUniform(p, i).name; u[n.replace('[0]','')] = gl.getUniformLocation(p, n); }
    return u;
  }

  let copy, cube, shell, tri, vb, eb, eCount, sb, sPairs, sData, tex, fb, W = 0, H = 0, w = 0, h = 0;
  let world = null, wait = null, state, fit = null;
  let scale = 1, dead = false;

  function init() {
    copy = uni(build(VS, COPY)); cube = uni(build(CV, CF)); shell = uni(build(SV, SF));
    tri = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tri); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
    const s = new Int8Array(COUNT * 16);
    for (let m = 0; m < COUNT; m++) for (let b = 0; b < N; b++) s[m*16+b] = m >> b & 1 ? 1 : -1;
    vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, s, gl.STATIC_DRAW);
    const e = edges(phone ? 4 : 6); eCount = e.length;
    eb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, e, gl.STATIC_DRAW);
    sPairs = edges(2); sData = new Float32Array(sPairs.length / 2 * 24); sb = gl.createBuffer();
    tex = gl.createTexture(); fb = gl.createFramebuffer(); w = h = 0; world = wait = null; load();
  }
  function size() {
    const d = Math.min(win.devicePixelRatio || 1, 2), a = Math.max(1, Math.round(box.clientWidth * d)), b = Math.max(1, Math.round(box.clientHeight * d));
    if (a !== W || b !== H) { W = cv.width = a; H = cv.height = b; }
    /* мир: не больше заданного числа точек, как бы ни был велик экран */
    const cap = phone ? 260e3 : 630e3, css = box.clientWidth * box.clientHeight;
    const k = scale * Math.min(1, Math.sqrt(cap / css)), x = Math.max(80, box.clientWidth * k | 0), y = Math.max(80, box.clientHeight * k | 0);
    if (x !== w || y !== h) {
      w = x; h = y; drawn = false; gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR],[gl.TEXTURE_MAG_FILTER, gl.LINEAR],[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    }
  }
  function load() {
    if (!copy) return;
    if (wait) gl.deleteProgram(wait.p);
    const v = state.v, src = `#define S ${v[0]}\n#define Q ${v[2]}\n#define X ${v[3]}\n#define A ${v[4]}\n#define STEPS ${phone ? 64 : 80}\n` + WORLD;
    wait = {p: build(VS, src), pal: PAL[state.pal], fig: v[5], speed: v[4] === 5 ? 4 : 1.5};
  }
  /* новый мир подменяет старый, только когда видеокарта его собрала */
  function swap() {
    if (!wait || (par && !gl.getProgramParameter(wait.p, par.COMPLETION_STATUS_KHR))) return;
    const n = wait; wait = null; n.u = uni(n.p); if (world) gl.deleteProgram(world.p); world = n; figure(n.fig); drawn = false; slow = 0; document.documentElement.classList.add('мир-готов');
  }

  /* ── 15 осей куба ── */
  /* Все виды это честные проекции одного куба: строки ряда Фурье перпендикулярны
     друг другу при любых разных номерах. Первая строка 1 даёт 15 лучей, 3 даёт 5,
     5 даёт 3. [номер круга, номер третьей оси, сила раскачки] */
  const FIG = [[1,0,.8],[1,2,.6],[1,3,.6],[1,4,.6],[1,5,.6],[1,6,.6],[1,7,.6],[1,0,.15],[3,0,.5],[3,1,.5],[3,2,.6],[3,5,.5],[5,0,.5],[5,1,.6],[5,3,.6],[1,0,1.5]];
  let base, sway;
  function figure(n) {
    const [m, z, a] = FIG[n], q = Math.sqrt(2/N), w = 2*Math.PI/N, ord = [...Array(N).keys()].sort((x, y) => m*x % N - m*y % N || x - y); base = [[], [], []]; sway = a;
    /* оси по порядку их углов, тогда яркие рёбра ложатся на край фигуры */
    for (const k of ord) { base[0].push(Math.cos(w*m*k)*q); base[1].push(Math.sin(w*m*k)*q); base[2].push(z ? Math.cos(w*z*k)*q : 1/Math.sqrt(N)); }
  }
  const P = new Float32Array(45);
  let mx = 0, my = 0, tx = 0, ty = 0, sx = 0, sy = 0;
  function axes(t, size) {
    const b = base.map(r => r.slice());
    /* волна: от ровной звезды к полному 15-мерному вращению и обратно */
    const calm = .5 - .5*Math.cos(t*.2), am = calm*calm*sway;
    for (let j = 0; j < 14; j++) {
      const i = (j*4) % N, q = (i + 3 + j % 5) % N, a = am * Math.sin(t*(.11 + .017*j) + j*1.7), c = Math.cos(a), s = Math.sin(a);
      for (const r of b) { const x = r[i], y = r[q]; r[i] = x*c - y*s; r[q] = x*s + y*c; }
    }
    const ay = t*.22 + sx, ax = 1.12 + .3*Math.sin(t*.17) + sy, cy = Math.cos(ay), sn = Math.sin(ay), cx = Math.cos(ax), sn2 = Math.sin(ax);
    for (let k = 0; k < N; k++) {
      const x0 = b[0][k], y0 = b[2][k], z0 = b[1][k];
      const x = x0*cy + z0*sn, z = -x0*sn + z0*cy;
      P[k*3] = x*size; P[k*3+1] = (y0*cx - z*sn2)*size; P[k*3+2] = (y0*sn2 + z*cx)*size;
    }
  }
  const path = z => [Math.sin(z*.13)*2.2, Math.cos(z*.1)*1.6];
  const norm = v => { const l = Math.hypot(v[0], v[1], v[2]); return [v[0]/l, v[1]/l, v[2]/l]; };
  const cross = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const dot = (a, b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  /* где в глазах камеры стоит точка пути на расстоянии dist впереди */
  function place(z, dist) {
    const o = [...path(z), z], q = path(z+2), f = norm([q[0]-o[0], q[1]-o[1], 2]), a = norm(cross([0,1,0], f)), v = cross(f, a), e = path(z+dist);
    let [x, y, k] = [e[0]-o[0], e[1]-o[1], dist];
    let c = Math.cos(my), s = Math.sin(my); [y, k] = [y*c + k*s, -y*s + k*c];
    c = Math.cos(mx); s = Math.sin(mx); [x, k] = [x*c + k*s, -x*s + k*c];
    const p = [x, y, k];
    /* вбок куб уходит лишь слегка, чтобы не вылезал за край экрана */
    return [dot(p, a)*.25, dot(p, v)*.25, dot(p, f)];
  }

  let typing = 0, T = 0, last = 0, drawn = false, seen = true, raf = 0, n = 0, slow = 0, freeze = 0, fps = 0, mean = 16, was = 0, steps = 0, fixed = false;
  function draw() {
    size(); swap(); if (!world) return;
    /* страница говорит, где на раме свободное место под куб: середина и
       радиус в точках. Ход к нему плавный, чтобы куб не прыгал, когда
       раскрывается поле ключа */
    const m = opt.место(), bh = box.clientHeight, want = [(m.x*2 - box.clientWidth)/bh, 1 - m.y*2/bh, m.r*2/bh];
    fit = !fit || still ? want : fit.map((v, i) => i === 1 && !m.плавно ? want[1] : v + (want[i] - v)*.12);
    const O = [fit[0], fit[1]];
    gl.disable(gl.BLEND); gl.activeTexture(gl.TEXTURE0);
    if (!drawn || freeze === 0 || (freeze === 1 && n % 2 === 0)) {
      const u = world.u; gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, w, h); gl.useProgram(u.p); full(u.p);
      gl.uniform2f(u.R, w, h); gl.uniform2f(u.M, mx, my); gl.uniform2f(u.O, O[0], O[1]); gl.uniform1f(u.t, T);
      gl.uniform3fv(u.C1, world.pal[0]); gl.uniform3fv(u.C2, world.pal[1]); gl.uniform3fv(u.C3, world.pal[2]);
      gl.drawArrays(gl.TRIANGLES, 0, 3); drawn = true; world.z = T * world.speed;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.useProgram(copy.p); full(copy.p); gl.uniform2f(copy.R, W, H); gl.uniform2f(copy.S, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3);
    drawCube(O, fit[2]);
  }
  function full(p) { gl.bindBuffer(gl.ARRAY_BUFFER, tri); attrs(p, [['p', 2, gl.FLOAT, 0, 0]]); }

  function attrs(p, list) {
    const locs = list.map(x => gl.getAttribLocation(p, x[0]));
    for (let i = 0; i < 4; i++) locs.includes(i) ? gl.enableVertexAttribArray(i) : gl.disableVertexAttribArray(i);
    list.forEach((x, i) => gl.vertexAttribPointer(locs[i], x[1], x[2], false, x[3], x[4]));
  }
  function drawCube(O, big) {
    const asp = W/H, dist = 3.6;
    const rad = Math.min(1.42, big * dist / 1.3), sz = rad / 3.6;
    axes(T, sz); const K = place(world.z, dist), near = [dist - rad, dist + rad];
    const c1 = world.pal[1].map(x => x*.8 + .05), c2 = world.pal[2].map(x => x*.45 + .55);
    const set = u => { gl.useProgram(u.p); gl.uniform2f(u.R, W, H); gl.uniform3fv(u.c1, c1); gl.uniform3fv(u.c2, c2); gl.uniform2fv(u.near, near); };
    const px = H / 900, dim = Math.min(1, rad*1.3/dist*H/2 / 330);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    set(cube); gl.uniform3fv(cube.P, P); gl.uniform3fv(cube.K, K); gl.uniform2f(cube.O, O[0], O[1]); gl.uniform1f(cube.asp, asp);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb); attrs(cube.p, [0,1,2,3].map(i => ['a'+i, 4, gl.BYTE, 16, i*4]));
    gl.uniform1f(cube.dot_, 0); gl.uniform1f(cube.al, (phone ? .05 : .022) * dim); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, eb); gl.drawElements(gl.LINES, eCount, gl.UNSIGNED_SHORT, 0);
    gl.uniform1f(cube.dot_, 1); gl.uniform1f(cube.pt, Math.max(7.5, 8.5*px)); gl.uniform1f(cube.al, .15 * dim); gl.drawArrays(gl.POINTS, 0, COUNT);
    /* оболочка */
    const at = m => { let x = K[0], y = K[1], z = K[2]; for (let b = 0; b < N; b++) { const s = m >> b & 1 ? 1 : -1; x += s*P[b*3]; y += s*P[b*3+1]; z += s*P[b*3+2]; } return [(x*1.3/z + O[0])*H/2, (y*1.3/z + O[1])*H/2, z]; };
    const memo = {}, get = m => memo[m] || (memo[m] = at(m)); let j = 0;
    for (let i = 0; i < sPairs.length; i += 2) {
      const a = get(sPairs[i]), b = get(sPairs[i+1]); let dx = b[0]-a[0], dy = b[1]-a[1]; const l = Math.hypot(dx, dy) || 1, q = Math.max(3.5, 5*px);
      const nx = -dy/l*q, ny = dx/l*q, V = (p, s) => { sData[j++] = (p[0]+nx*s)*2/W; sData[j++] = (p[1]+ny*s)*2/H; sData[j++] = p[2]; sData[j++] = s; };
      V(a,1); V(a,-1); V(b,1); V(b,1); V(a,-1); V(b,-1);
    }
    set(shell); gl.uniform1f(shell.al, .95); gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, sData, gl.DYNAMIC_DRAW);
    attrs(shell.p, [['a', 4, gl.FLOAT, 0, 0]]); gl.drawArrays(gl.TRIANGLES, 0, j/4);
  }

  /* ── Время: следим за скоростью и упрощаем мир, пока кадры не станут плавными ── */
  function loop(now) {
    raf = 0; if (!seen || document.hidden || dead) return;
    const dt = last ? now - last : 16; last = now;
    if (dt < 250 && world) {
      fps = fps ? fps*.95 + 50/dt : 1000/dt;
      mean += (dt - mean) * .1;
      slow = fixed ? 0 : dt > 27 ? slow + 1 : Math.max(0, slow - .5);
      if (slow > 20) {
        slow = 0;
        /* два упрощения не помогли, значит кадры держит само устройство
           (на айфоне так делает режим экономии): возвращаем чёткость */
        if (steps === 2 && mean > was*.93 && mean < 40) { scale = 1; fixed = true; }
        else { if (!steps++) was = mean; if (scale > .4) scale *= .8; else if (freeze < 3) freeze++; }
      }
    }
    T += Math.min(dt, 60) / 1000; n++;
    /* совсем слабое устройство: мир стоит, куб рисуется через два кадра */
    if (freeze === 3 && n % 3) return go();
    mx += (tx - mx)*.06; my += (ty - my)*.06;
    draw(); go();
  }
  function go() { if (!raf && seen && !document.hidden && !dead && !(still && world && drawn && !wait)) raf = requestAnimationFrame(loop); }
  function wake() { last = 0; go(); }

  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); dead = true; document.documentElement.classList.remove('мир-готов'); });
  cv.addEventListener('webglcontextrestored', () => { dead = false; init(); wake(); });
  document.addEventListener('visibilitychange', wake);
  new ResizeObserver(() => { if (still && world) draw(); else wake(); }).observe(box);
  state = parse(opt.имя); 
  try { init(); } catch (e) { console.error(e); return null; }
  if (!opt.вручную) go();

  return {
    /* пока имя печатают, ждём паузу: собирать мир на каждую букву тяжело */
    мир(name) { state = parse(name); clearTimeout(typing); typing = setTimeout(() => { load(); wake(); }, 160); },
    взгляд(x, y) { tx = x*.22; ty = y*.12; },
    крутить(dx, dy) { sx += dx*.006; sy = Math.max(-1, Math.min(1, sy + dy*.004)); if (still) draw(); },
    /* окно ключа закрывает мир целиком - рисовать под ним незачем */
    пауза(да) { seen = !да; if (seen) wake(); },
    кадр(t) { T = t; drawn = false; draw(); gl.finish(); return cv.toDataURL('image/jpeg', .9); }
  };
};
})(window);
