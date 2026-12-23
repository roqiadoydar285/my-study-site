{
const $ = id => document.getElementById(id);
const ar = s => String(s).replace(/(\d)\.(\d)/g, '$1٫$2').replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/%/g, '٪');
const hl = s => ar(s).replace(/\*(.+?)\*/g, '<mark>$1</mark>');

const P = {
  search:'M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12M15 15l6 6',
  scale:'M12 3v18M7 21h10M4 7h16M4 7l-3 7h6zM20 7l-3 7h6z',
  bulb:'M9 18h6M10 21h4M8 15a7 7 0 1 1 8 0v1H8z',
  globe:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M2 12h20M12 2c5 5 5 15 0 20M12 2c-5 5-5 15 0 20',
  book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
  flag:'M5 22V3M5 4h13l-3 4 3 4H5',
  chart:'M3 3v18h18M8 17v-5M13 17V7M18 17v-8',
  link:'M10 14a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-2 2M14 10a4 4 0 0 0-6 0l-4 4a4 4 0 0 0 6 6l2-2',
  gear:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3',
  target:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10M12 11v2',
  person:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-9 16-9 16 0',
  clock:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M12 7v5l4 2',
  school:'M12 3L1 9l11 6 11-6zM5 12v6c4 3 10 3 14 0v-6M23 9v7',
  puzzle:'M4 8h5a2.500 2.500 0 1 1 5 0h6v5a2.500 2.500 0 1 0 0 4v4H4z',
  heart:'M12 21C2 14 1 8 4 5s7-1 8 2c1-3 5-5 8-2s2 9-8 16',
  shield:'M12 2l9 3c0 9-3 14-9 17C6 19 3 14 3 5zM8 12l3 3 5-6',
  coin:'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20M15 8c-2-2-6-1-6 1 0 3 6 2 6 5 0 3-4 3-6 1M12 5v14',
  lang:'M3 4h18v13H11l-5 4v-4H3zM8 9h8M8 13h5',
  home:'M2 12L12 3l10 9M5 10v11h14V10M10 21v-6h4v6'
};
const icon = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[n] || P.book}"/></svg>`;

// قراءة المحتوى
const L = [], groups = [];
let les, st;
for (const line of window.COURSE.join('\n').split('\n')) {
  if (!line.trim()) continue;
  const rest = line.slice(line.indexOf(' ') + 1), tag = line.split(' ')[0];
  if (tag === '##') groups.push({ t: rest, l: [] });
  else if (tag === '==') { const [t, p] = rest.split(' ~ '); les = { t, p, s: [] }; groups[groups.length - 1].l.push(L.length); L.push(les); }
  else if (tag === '--') { const [k, p, t] = rest.split(' ~ '); st = { k, p, t, i: [] }; les.s.push(st); }
  else if (tag === '?') { st = { k: 'q', t: rest, o: [] }; les.s.push(st); }
  else if (tag === '+') st.o.unshift(rest);
  else if (tag === '-') st.o.push(rest);
  else if (tag === '=') st.why = rest;
  else if (tag === '>') st.n = rest;
  else if (tag === '!') st.w = rest;
  else if (tag === ':') (st.c = st.c || []).push({ h: rest, i: [] });
  else (st.c ? st.c[st.c.length - 1].i : st.i).push(line.split('|'));
}

// الأسئلة الإضافية، وبعدها اختبار التفاصيل من كل كارت في المحطة
let to;
for (const line of window.EXTRA.split('\n')) {
  if (line[0] === '@') to = L[line.slice(1) - 1];
  else if (line) { const [p, t, ...o] = line.split('|'); to.s.push({ k: 'q', t, o, why: `راجعي صفحة ${p}.` }); }
}
for (const l of L) {
  const deck = [];
  l.s.forEach((s, a) => {
    if (s.k === 'q') return;
    (s.c || [{ i: s.i }]).forEach((c, b) => {
      const from = s.t + (c.h ? ': ' + c.h : '');
      const bars = s.k === 'bars', names = c.i.map(x => bars ? x[0] : x[1]);
      if (!bars && c.i.length > 2) deck.push({ id: `${a}-${b}`, from, ask: `اذكري الـ${c.i.length}`, list: names });
      c.i.forEach((x, i) => x[2] && deck.push({ id: `${a}-${b}-${i}`, from, ask: names[i], text: x[2] }));
    });
  });
  l.nq = l.s.filter(s => s.k === 'q').length;
  l.nc = l.s.length - l.nq;
  l.s.push({ k: 'deck', deck });
}

// الحفظ على الجهاز
let S = { done: {}, at: {}, wrong: {}, known: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem('tarbia') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('tarbia', JSON.stringify(S)); } catch (e) {} };

const card = (x, tag = 'div') => `<${tag} class="card">${icon(x[0])}<div><h3>${ar(x[1])}</h3>${x[2] ? `<p>${hl(x[2])}</p>` : ''}</div></${tag}>`;
const cards = a => a.map(x => card(x)).join('');
const draw = {
  cards: s => `<div class="grid">${cards(s.i)}</div>`,
  map: s => `<div class="hub">${ar(s.t)}</div><div class="grid map">${cards(s.i)}</div>`,
  time: s => `<ol class="time">${s.i.map(x => `<li>${card(x)}</li>`).join('')}</ol>`,
  flow: s => `<ol class="grid flow">${s.i.map(x => card(x, 'li')).join('')}</ol>`,
  vs: s => `<div class="vs">${s.c.map(c => `<section><h3>${ar(c.h)}</h3><div class="grid">${cards(c.i)}</div></section>`).join('')}</div>`,
  bars: s => s.i.map(x => `<div class="row"><div><span>${ar(x[0])}</span><span class="val">${ar(x[2])}</span></div><span class="track"><i style="width:${+x[1]}%"></i></span></div>`).join('')
};

let steps = [], n = 0, cur = -1;   // cur: رقم المحطة أو 'review'
let answered = {};
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function home() {
  cur = -1; $('lesson').hidden = true; $('home').hidden = false;
  const d = L.filter((_, i) => S.done[i]).length;
  $('bar').style.width = d / L.length * 100 + '%';
  $('count').textContent = ar(`خلصتي ${d} من ${L.length} محطة`);
  $('go').textContent = d === L.length ? 'من الأول' : d || Object.keys(S.at).length ? 'كملي من مكانك' : 'ابدئي';
  $('trail').innerHTML = groups.map(g => `<h2>${g.t}</h2><ol class="stops">${g.l.map(i => `<li><button data-l="${i}" class="${S.done[i] ? 'done' : ''}"><b>${ar(i + 1)}</b><span>${ar(L[i].t)}<small>${ar(`ص ${L[i].p}`)}${S.done[i] ? '، خلصت' : S.at[i] ? ar(`، وقفتي عند ${S.at[i] + 1} من ${L[i].s.length}`) : ar(`، ${L[i].nc} شاشات و${L[i].nq} سؤال`)}</small></span></button></li>`).join('')}</ol>`).join('');
}

function open(id) {
  cur = id; answered = {}; qFor = null;
  if (id === 'review') {
    const all = [];
    L.forEach(l => l.s.forEach(s => s.k === 'q' && all.push(s)));
    shuffle(all); all.sort((a, b) => (S.wrong[b.t] ? 1 : 0) - (S.wrong[a.t] ? 1 : 0));
    steps = all; n = 0; $('lname').textContent = 'مراجعة: اللي غلطتي فيه الأول';
  } else {
    steps = L[id].s; n = S.done[id] ? 0 : Math.min(S.at[id] || 0, steps.length - 1);
    $('lname').textContent = ar(`${id + 1}. ${L[id].t}`);
  }
  $('home').hidden = true; $('lesson').hidden = false;
  $('dots').innerHTML = steps.length > 50 ? '' : steps.map(() => '<i></i>').join('');
  show();
}

function show() {
  const s = steps[n];
  if (cur !== 'review') { S.at[cur] = n; save(); }
  [...$('dots').children].forEach((d, i) => d.className = i <= n ? 'on' : '');
  $('pos').textContent = ar(`${n + 1} من ${steps.length}`);
  $('prev').disabled = !n;
  $('next').textContent = n < steps.length - 1 ? 'التالي' : 'خلصت';
  $('hide').hidden = s.k === 'q' || s.k === 'deck';
  if (s.k === 'deck') recall(s);
  else if (s.k === 'q') {
    s.mix = s.mix || shuffle([...s.o]);
    $('stage').innerHTML = `<h2>${ar(s.t)}</h2><div class="opts">${s.mix.map((o, i) => `<button data-o="${i}">${ar(o)}</button>`).join('')}</div><div id="why"></div>`;
    if (n in answered) mark(s, answered[n]);
  } else {
    $('stage').innerHTML = `${s.k === 'map' ? '' : `<h2>${ar(s.t)}</h2>`}<p class="pg">${ar(`صفحة ${s.p}`)}</p>${s.n ? `<p class="intro">${hl(s.n)}</p>` : ''}${draw[s.k](s)}${s.w ? `<div class="warn">${icon('flag')}<p>${hl(s.w)}</p></div>` : ''}`;
  }
  scrollTo(0, 0);
}

// كارت كارت: افتكري، اظهري، واحكمي. «لسه» بيرجع في الآخر
let seen = false, queue = [], qFor = null;
function recall(s) {
  const k = S.known[cur] = S.known[cur] || {};
  if (qFor !== s) { queue = s.deck.filter(c => !k[c.id]); qFor = s; seen = false; }
  const qs = steps.map((x, i) => x.k === 'q' ? i : -1).filter(i => i >= 0 && i in answered);
  const good = qs.filter(i => steps[i].mix[answered[i]] === steps[i].o[0]).length;
  const c = queue[0], ok = s.deck.length - queue.length;
  $('stage').innerHTML = `<h2>اختبار التفاصيل</h2>
    <p class="intro">${ar(qs.length ? `الأسئلة: ${good} صح من ${qs.length}. ` : '')}كل كارت في المحطة، واحد واحد. قولي الإجابة بنفسك وبعدها اظهريها.</p>
    <div class="track known"><i style="width:${ok / s.deck.length * 100}%"></i></div><p class="pg">${ar(`عرفتي ${ok} من ${s.deck.length}`)}</p>
    ${c ? `<div class="flash"><p class="pg">${ar(c.from)}</p><h3>${ar(c.ask)}</h3>${seen ? (c.list ? `<ul>${c.list.map(x => `<li>${ar(x)}</li>`).join('')}</ul>` : `<p>${hl(c.text)}</p>`) : ''}</div>
    <div class="acts">${seen ? '<button data-r="yes" class="main">عرفتها</button><button data-r="no">لسه</button>' : '<button data-r="see" class="main">اظهري الإجابة</button>'}</div>`
    : '<div class="flash"><h3>حفظتي كل تفاصيل المحطة.</h3></div><div class="acts"><button data-r="again">من الأول</button></div>'}`;
}
function judge(r) {
  const s = steps[n];
  if (r === 'see') seen = true;
  else if (r === 'again') { S.known[cur] = {}; qFor = null; }
  else { const c = queue.shift(); if (r === 'yes') S.known[cur][c.id] = 1; else queue.push(c); seen = false; }
  save(); recall(s);
  const b = document.querySelector('[data-r]'); if (b) b.focus({ preventScroll: true });
}

function mark(s, i) {
  const ok = s.mix[i] === s.o[0];
  document.querySelectorAll('.opts button').forEach((b, j) => {
    b.disabled = true;
    if (s.mix[j] === s.o[0]) b.className = 'yes'; else if (j === i) b.className = 'no';
  });
  $('why').innerHTML = `<p class="why"><strong>${ok ? 'صح.' : 'لأ، الصح: ' + ar(s.o[0]) + '.'}</strong> ${ar(s.why)}</p>`;
}

function next() {
  if (n < steps.length - 1) { n++; show(); return; }
  if (cur !== 'review') { S.done[cur] = 1; delete S.at[cur]; save(); }
  location.hash = 'map';
}
const prev = () => { if (n) { n--; show(); } };

function route() {
  const h = location.hash.slice(1), m = /^s(\d+)$/.exec(h);
  if (h === 'review') open('review');
  else if (m && L[m[1] - 1]) open(m[1] - 1);
  else home();
}

$('trail').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) location.hash = 's' + (+b.dataset.l + 1); });
$('go').onclick = () => { const i = L.findIndex((_, i) => !S.done[i]); location.hash = 's' + (Math.max(i, 0) + 1); };
$('rev').onclick = () => location.hash = 'review';
$('back').onclick = () => location.hash = 'map';
$('next').onclick = next;
$('prev').onclick = prev;
$('hide').onclick = () => {
  const on = $('stage').classList.toggle('quizme');
  $('hide').setAttribute('aria-pressed', on); $('hide').textContent = on ? 'اظهري الشرح' : 'اخفي الشرح';
};
$('stage').addEventListener('click', e => {
  const d = e.target.closest('[data-r]'); if (d) { judge(d.dataset.r); return; }
  const b = e.target.closest('[data-o]');
  if (b && !b.disabled) {
    const s = steps[n], i = +b.dataset.o;
    answered[n] = i;
    if (s.mix[i] === s.o[0]) delete S.wrong[s.t]; else S.wrong[s.t] = 1;
    save(); mark(s, i); return;
  }
  const c = e.target.closest('.card,.row'); if (c) c.classList.toggle('open');
});
addEventListener('keydown', e => {
  if (cur === -1) return;
  if (e.key === 'ArrowLeft') next(); else if (e.key === 'ArrowRight') prev();
});
addEventListener('hashchange', route);

$('snow').innerHTML = Array.from({ length: 34 }, () => {
  const z = 3 + Math.random() * 6;
  return `<i style="left:${Math.random() * 100}%;width:${z}px;height:${z}px;opacity:${.4 + Math.random() * .5};animation-duration:${9 + Math.random() * 12}s;animation-delay:-${Math.random() * 20}s"></i>`;
}).join('');
route();
}
