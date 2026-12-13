// 되레: 룩 이름, 설명, 옷 목록을 여기서 고치면 모든 화면에 반영됩니다. (숫자는 옷 길이 cm, 옷장에서 크기를 맞출 때 씁니다)
const LOOKS = {
  spring: [
    { t: '트위드 재킷과 쉬폰 원피스', d: '브레이드를 두른 트위드 재킷. 안에는 끝단으로 갈수록 로즈빛이 번지는 쉬폰을 층층이 쌓았습니다.', at: '8% 20%', g: [['sp1-top', '트위드 재킷', 58], ['sp1-bottom', '티어드 쉬폰 원피스', 122]] },
    { t: '크롭 재킷과 자수 랩스커트', d: '앞을 여미는 랩스커트의 가장자리를 따라 덩굴과 둥근 꽃 문양을 수놓았습니다.', at: '47% 40%', g: [['sp2-top', '크롭 재킷', 55], ['sp2-inner', '레이스 슬리브리스 탑', 42], ['sp2-bottom', '자수 랩스커트', 90]] },
    { t: '리브 니트와 매화 스커트', d: '사선으로 여민 니트에 매듭 장식 하나. 주름치마에는 매화 가지가 자랍니다.', at: '92% 30%', g: [['sp3-top', '리브 니트', 57], ['sp3-bottom', '매화 스커트', 84]] },
    { t: '랩 니트와 당초문 원피스', d: '저고리처럼 여며 묶은 니트 사이로 꽃 자수가 보입니다. 치마 끝에는 덩굴무늬를 띠로 둘렀습니다.', at: '34% 60%', g: [['sp4-top', '매듭 랩 니트', 66], ['sp4-bottom', '당초문 원피스', 114]] },
    { t: '자카드 재킷과 쉬폰 팬츠', d: '꽃무늬가 도드라진 짧은 재킷. 허리의 매듭 장식 아래로 쉬폰이 길게 떨어집니다.', at: '66% 10%', g: [['sp5-top', '자카드 재킷', 55], ['sp5-inner', '레이스 캐미솔', 46], ['sp5-bottom', '쉬폰 와이드 팬츠', 104]] },
  ],
  summer: [
    { t: '레이스 블라우스와 벌룬 팬츠', d: '가슴의 마름모 안에 연꽃을 넣었습니다. 바지 끝은 단추로 모아 둥글게 부풉니다.', at: '60% 20%', g: [['su1-top', '연꽃 레이스 블라우스', 50], ['su1-bottom', '커프스 벌룬 팬츠', 100]] },
    { t: '랩 블라우스와 핀턱 슬랙스', d: '옆에서 한 번 묶는 블라우스. 세이지색 바지가 바닥까지 곧게 내려갑니다.', at: '30% 10%', g: [['su2-top', '슬리브리스 랩 블라우스', 64], ['su2-bottom', '세이지 핀턱 슬랙스', 104]] },
    { t: '연꽃 레이스 투피스', d: '꽃 줄기를 세로로 이어 줄무늬를 만들었습니다. 줄이 몸의 선을 따라갑니다.', at: '96% 60%', g: [['su3-top', '연꽃 레이스 카라티', 42], ['su3-bottom', '연꽃 펜슬 스커트', 70]] },
    { t: '페플럼 블라우스와 새틴 스커트', d: '윤이 나는 스커트 끝에 창살을 닮은 레이스를 둘렀습니다.', at: '44% 50%', g: [['su4-top', '세이지 페플럼 블라우스', 64], ['su4-bottom', '창살 새틴 스커트', 90]] },
    { t: '스윗하트넥 탑과 머메이드 스커트', d: '산과 물결을 닮은 레이스 아래로 얇은 천을 비스듬히 여러 겹 달았습니다.', at: '14% 10%', g: [['su5-top', '스윗하트넥 레이스 탑', 46], ['su5-bottom', '티어드 머메이드 스커트', 98]] },
  ],
};
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const img = id => `assets/${id}.webp`, pre = (s, i) => (s === 'spring' ? 'sp' : 'su') + (i + 1);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches, small = matchMedia('(max-width: 860px)');
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
const ITEM = {}; for (const s in LOOKS) LOOKS[s].forEach((l, i) => l.g.forEach(([id, n, cm]) => ITEM[id] = { id, n, cm, s, i }));

/* 봄: 창문 */
$('#springLooks').innerHTML = LOOKS.spring.map((l, i) => `<li class="w${i + 1}"><button class="win" type="button" data-look="spring-${i}" aria-label="봄 ${i + 1}번, ${l.t} 자세히 보기"><span class="out" style="background-position:${l.at}"></span>
  <span class="fig"><img class="sk" src="${img(pre('spring', i) + '-sketch')}" alt=""><img class="ph" src="${img(pre('spring', i) + '-look')}" alt=""></span><img class="frame" src="assets/frame-${i % 3}.webp" alt=""></button>
  <div class="cap"><h3>${l.t}</h3><p>${l.d}</p><p class="soon">출시 예정</p></div></li>`).join('');

/* 여름: 커튼 뒤에 나란히 선 다섯 명 */
$('#summerLooks').innerHTML = `<div class="panes" aria-hidden="true">${[0, 1, 2].map(i => `<span><i class="out" style="background-position:${['20% 30%', '50% 55%', '90% 35%'][i]}"></i><img src="assets/frame-${[2, 0, 1][i]}.webp" alt=""></span>`).join('')}</div><ol>${LOOKS.summer.map((l, i) => `<li><button type="button" data-look="summer-${i}" aria-label="여름 ${i + 1}번, ${l.t} 자세히 보기"><span class="fig"><img class="sk" src="${img(pre('summer', i) + '-sketch')}" alt=""><img class="ph" src="${img(pre('summer', i) + '-look')}" alt=""></span></button><div class="cap"><h3>${l.t}</h3><p>${l.d}</p><p class="soon">출시 예정</p></div></li>`).join('')}</ol>`;

/* 옷장 */
$('#hang').innerHTML = Object.values(ITEM).map(g => `<li><button type="button" data-look="${g.s}-${g.i}" data-item="${g.id}"><span class="swing"><span class="hook"></span><img src="${img(g.id)}" alt="" style="--cm:${g.cm}" loading="lazy"></span><span class="tag">${g.n}</span></button></li>`).join('');
const rail = $('#rail'); let grab = null, moved = 0;
rail.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') { grab = [e.clientX, rail.scrollLeft]; moved = 0; } });
addEventListener('pointermove', e => { if (grab) { moved = Math.abs(e.clientX - grab[0]); rail.scrollLeft = grab[1] - (e.clientX - grab[0]); } });
addEventListener('pointerup', () => { grab = null; });
rail.addEventListener('dragstart', e => e.preventDefault());
rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } }, true);

/* 손으로 찢은 종이 가장자리 */
let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
function torn(el, sides, depth, step) {
  const w = el.offsetWidth, h = el.offsetHeight, P = [], edge = (n, f, on) => { const k = Math.max(2, Math.round(n / step)); let d = depth / 2; for (let i = 0; i < k; i++) { d = clamp(d + (rnd() - .5) * depth * .8, 0, depth); P.push(f(i / k, on ? d : 0)); } };
  edge(w, (t, d) => [t * w, d], sides.includes('t')); edge(h, (t, d) => [w - d, t * h], sides.includes('r')); edge(w, (t, d) => [w - t * w, h - d], sides.includes('b')); edge(h, (t, d) => [d, h - t * h], sides.includes('l'));
  el.style.clipPath = `polygon(${P.map(p => p.map(v => v.toFixed(1) + 'px').join(' ')).join(',')})`;
}
const tear = () => torn($('.river div'), 'lr', 22, 9);

/* 룩 펼쳐 보기 */
const look = $('#look'), pickBox = $('#pick');
function openLook(k, focus) {
  const [s, n] = k.split('-'), i = +n, l = LOOKS[s][i], list = LOOKS[s].length; look.dataset.season = s;
  $('#lookIn').innerHTML = `<div class="pair"><img src="${img(pre(s, i) + '-sketch')}" alt="${l.t} 스케치"><img src="${img(pre(s, i) + '-look')}" alt="${l.t} 착장"></div>
  <div class="about"><h2 id="lookTitle">${l.t}</h2><p>${l.d}</p><p class="soon">2027 S/S 출시 예정</p>
  <ul>${l.g.map(([id, nm]) => `<li class="${id === focus ? 'on' : ''}"><img src="${img(id)}" alt=""><span>${nm}</span><button type="button" data-pick="${id}" aria-pressed="${picks.includes(id)}" aria-label="${nm} 찜하기">${picks.includes(id) ? '찜했어요' : '찜하기'}</button></li>`).join('')}</ul>
  <p class="turn"><button type="button" data-look="${s}-${(i + list - 1) % list}">이전 룩</button><button type="button" data-look="${s}-${(i + 1) % list}">다음 룩</button></p></div>`;
  if (!look.open) openBox(look); look.scrollTop = 0; $('.on', look)?.scrollIntoView({ block: 'nearest' });
}
let picks = []; try { picks = JSON.parse(localStorage.getItem('dere-pick') || '[]').filter(i => ITEM[i]); } catch { picks = []; }
function drawPick() {
  $('#count').textContent = picks.length;
  $('#pickIn').innerHTML = picks.length ? `<ul>${picks.map(id => `<li><img src="${img(id)}" alt=""><div><h3>${ITEM[id].n}</h3><p>출시 예정</p><button type="button" data-pick="${id}" aria-label="${ITEM[id].n} 빼기">빼기</button></div></li>`).join('')}</ul>` : '<p>아직 비어 있습니다. 창문을 열고 마음에 드는 옷을 찜해 보세요.</p>';
}
const key = $('#key');
function openBox(d) { d.showModal(); d.append(key); d.addEventListener('close', () => document.body.append(key), { once: true }); }
document.addEventListener('click', e => {
  const t = e.target, a = t.closest('[data-look]'), p = t.closest('[data-pick]');
  if (a) openLook(a.dataset.look, a.dataset.item);
  if (p) { const id = p.dataset.pick, on = !picks.includes(id); picks = on ? [...picks, id] : picks.filter(x => x !== id); try { localStorage.setItem('dere-pick', JSON.stringify(picks)); } catch {} drawPick(); if (look.contains(p)) { p.setAttribute('aria-pressed', on); p.textContent = on ? '찜했어요' : '찜하기'; } }
  if (t.closest('[data-open-pick]')) { drawPick(); openBox(pickBox); }
  if (t.closest('[data-close]') || t.matches('dialog')) t.closest('dialog').close();
});
$('#knock').addEventListener('click', () => scrollTo({ top: $('#door').offsetHeight - innerHeight, behavior: still ? 'auto' : 'smooth' }));
drawPick();

/* 휴대폰에서는 화면 가운데로 온 창문이 저절로 바뀐다 */
const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('near', e.isIntersecting)), { rootMargin: '-38% 0px -38% 0px' }), ioX = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('near', e.isIntersecting)), { rootMargin: '0px -42% 0px -42%' });
if (!matchMedia('(hover: hover)').matches) { $$('.win').forEach(w => io.observe(w)); $$('.lineup li').forEach(w => ioX.observe(w)); }

/* 커튼: 얇은 천의 주름을 계산해 그린다 */
const cur = $('#curtain'), gl = cur.getContext('webgl', { premultipliedAlpha: true, alpha: true }); let U = null;
if (gl) {
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `precision highp float;varying vec2 v;uniform float t,o,a;uniform vec2 m;
  float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(fract(sin(i*12.99)*437.5),fract(sin((i+1.)*12.99)*437.5),f);}
  vec4 cloth(float x,float y,float side){float d=1.-y;float blow=(sin(t*.55+y*2.1+side*1.7)*.5+sin(t*.23+y*4.)*.3)*d*d*.07;float px=side<.5?m.x:1.-m.x;float push=.07*exp(-pow((y-m.y)*2.6,2.))*exp(-pow((x-px)*3.,2.))*d;
    float w=mix(.53,.008,o)+blow*mix(1.,.45,o)+push*mix(1.,.5,o)+.03*sin(y*3.+t*.3)*d;float s=x/w;if(s>1.)return vec4(0.);float q=s*a*7.+sin(y*1.7+t*.35+side*3.)*.5*d;float f=.5+.5*sin(q*3.1416+n(q*.6+side*9.)*5.);float g=.5+.5*sin(q*8.3+n(q*2.)*4.);
    float L=.80+.17*f+.05*g;float A=mix(.42,.86,pow(1.-f,1.6))*smoothstep(1.,.975,s)+.18*smoothstep(.955,.985,s)*smoothstep(1.,.99,s);A*=smoothstep(0.,.012,y-.012*sin(q*3.1));return vec4(vec3(L*1.,L*.995,L*.965)*A,A);}
  void main(){vec4 l=cloth(v.x,v.y,0.),r=cloth(1.-v.x,v.y,1.);gl_FragColor=l+r*(1.-l.a);}`));
  gl.linkProgram(pr);
  if (gl.getProgramParameter(pr, gl.LINK_STATUS)) { gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0); U = {}; for (const k of 'toam') U[k] = gl.getUniformLocation(pr, k); }
}
function drawCurtain(t, open) {
  if (!U) return; const w = Math.round(cur.clientWidth * .7), h = Math.round(cur.clientHeight * .7); if (cur.width !== w || cur.height !== h) { cur.width = w; cur.height = h; gl.viewport(0, 0, w, h); }
  const r = cur.getBoundingClientRect(); gl.uniform1f(U.t, t); gl.uniform1f(U.o, open); gl.uniform1f(U.a, clamp(w / h * 1.5, 1, 3)); gl.uniform2f(U.m, (M.x - r.left) / r.width, 1 - (M.y - r.top) / r.height); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

/* 움직임: 스크롤과 마우스가 문, 강, 빛, 커튼, 옷을 움직인다 */
const M = { x: innerWidth * .7, y: innerHeight * .4, tx: innerWidth * .7, ty: innerHeight * .4 }, fine = matchMedia('(hover: hover) and (pointer: fine)');
addEventListener('pointermove', e => { M.tx = e.clientX; M.ty = e.clientY; if (!fine.matches || e.pointerType !== 'mouse') return; document.documentElement.classList.add('has-key'); key.style.translate = `${e.clientX}px ${e.clientY}px`; key.classList.toggle('turn', !!e.target.closest?.('a,button')); }, { passive: true });
document.documentElement.addEventListener('pointerleave', () => document.documentElement.classList.remove('has-key'));
const door = $('#door'), stage = $('.stage'), garden = $('.garden'), gates = $('#gates'), G = $$('#gates img'), E = $$('#gatesEnd img'), phil = $('#philosophy'), col = $('#collection'), sum = $('#summer'), end = $('#end'), swings = $$('.swing');
let o = 0, rx = 0, sv = 0, sw = 0, tick = 0;
const prog = el => { const r = el.getBoundingClientRect(); return { r, on: r.bottom > 0 && r.top < innerHeight, in: clamp((innerHeight - r.top) / (innerHeight + r.height)) }; };
function frame(ms) {
  const t = ms / 1000, W = innerWidth, H = innerHeight, ease2 = still ? 1 : .09; M.x += (M.tx - M.x) * ease2; M.y += (M.ty - M.y) * ease2;
  const d = prog(door);
  if (d.on) {
    const g = clamp(-d.r.top / (d.r.height - H)); o += (g - o) * (still ? 1 : .14); const op = ease(clamp(o * 1.75)), zoom = ease(clamp((o - .12) / .62));
    const gh = small.matches ? Math.min(H * .62, W * 1.26 / 1.222) : H * .86, gw = gh * 1.222, cx = small.matches ? W / 2 : W * .43, top = small.matches ? H * .16 : H * .09, aw = gw * .97, l = cx - aw / 2, b = H - (top + gh), hang = gh * .1;
    const at = top + gh * .055;
    garden.style.clipPath = `inset(${mix(at, 0, zoom)}px ${mix(W - l - aw, 0, zoom)}px ${mix(b + 3, 0, zoom)}px ${mix(l, 0, zoom)}px round ${mix(aw * .5, 0, zoom)}px ${mix(aw * .5, 0, zoom)}px 0 0 / ${mix(gh * .3, 0, zoom)}px ${mix(gh * .3, 0, zoom)}px 0 0)`;
    garden.firstElementChild.style.transform = `translate(${(M.x / W - .5) * -22}px,${(M.y / H - .5) * -12}px) scale(${mix(1.16, 1.05, zoom)})`;
    gates.style.cssText = `width:${gw}px;height:${gh}px;left:${cx - gw / 2}px;top:${top}px;transform:scale(${mix(1, 2.1, zoom)});opacity:${1 - clamp((zoom - .55) / .4)}`;
    const nudge = (1 - op) * clamp(1 - Math.hypot(M.x - cx, (M.y - top - gh / 2) * .7) / (gw * .55)) * 9;
    G[0].style.transform = `rotateY(${-(op * 112 + nudge)}deg)`; G[1].style.transform = `rotateY(${op * 112 + nudge}deg)`;
    stage.style.setProperty('--out', clamp(1 - o * 3.2)); stage.style.setProperty('--in', clamp((o - .6) * 4)); stage.classList.toggle('entered', o > .5);
  }
  const p = prog(phil); if (p.on) { phil.style.setProperty('--gap', (1 - ease(clamp(p.in * 2.1))).toFixed(3)); if (!still) phil.style.setProperty('--flow', (Math.floor(t * 12) / 12 * 14).toFixed(1)); }
  const c = prog(col); if (c.on) { const L = $('#light'); L.style.transform = `translate(${(M.x / W - .5) * 9 + (c.in - .5) * 34}vw,${(M.y / H - .5) * 6 + (c.in - .5) * 55}vh) skewY(${-13 + (M.x / W - .5) * 7}deg) skewX(-8deg)`; }
  const s = prog(sum); if (s.on) drawCurtain(still ? 4 : t, ease(clamp((H * .75 - s.r.top) / (H * .95))));
  const n = prog(end); if (n.on) { const q = 1 - ease(clamp((H - n.r.top) / (n.r.height * .92))); E[0].style.transform = `rotateY(${-q * 105}deg)`; E[1].style.transform = `rotateY(${q * 105}deg)`; }
  const v = rail.scrollLeft - rx; rx = rail.scrollLeft; sw += (-sv * .02 - sw * .035 + clamp(v, -60, 60) * .012) * 1; sw *= .94; sv += sw; sv = clamp(sv, -14, 14); if (!still && Math.abs(sv) + Math.abs(sw) > .01) swings.forEach((e, i) => { e.style.rotate = (sv * (.75 + (i * 37 % 10) / 18)).toFixed(2) + 'deg'; });
  if (!still && ms - tick > 190) { tick = ms; const k = Math.floor(ms / 190) % 4; if (d.on || prog($('#spring')).r.top < H) $('#boilSeed').setAttribute('seed', k + 1); if (p.on) $('#waterSeed').setAttribute('baseFrequency', `.008 ${(.05 + .004 * Math.sin(t * .9)).toFixed(4)}`); }
  requestAnimationFrame(frame);
}
tear(); addEventListener('resize', tear); requestAnimationFrame(frame);
