// تايمر بومودورو: تركيز ثم راحة، وراحة طويلة بعد 4 جلسات
{
const $ = id => document.getElementById(id), KEY = 'tarbia-pomo';
const REST = { 15: 3, 25: 5, 50: 10 }, title = document.title;
const ar = s => String(s).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
let T = { len: 25, mode: 'focus', n: 0, run: false, end: 0, left: 25 * 60 }, audio, hush;
try { T = Object.assign(T, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(T)); } catch (e) {} };
const total = () => 60 * (T.mode === 'focus' ? T.len : T.mode === 'long' ? 15 : REST[T.len]);

function beep() {
  if (!audio) return;
  [660, 880, 1100].forEach((f, i) => {
    const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .28;
    o.frequency.value = f; g.gain.setValueAtTime(.18, t); g.gain.exponentialRampToValueAtTime(.001, t + .5);
    o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .5);
  });
}
function say(m) { $('toast').textContent = m; clearTimeout(hush); hush = setTimeout(() => $('toast').textContent = '', 8000); }

// finished: الوقت خلص فعلا، مش تخطي
function change(finished) {
  const late = finished && Date.now() - T.end > 60000;
  if (T.mode === 'focus') {
    if (finished) T.n++;
    T.mode = finished && T.n % 4 === 0 ? 'long' : 'rest';
    T.left = total(); T.run = finished && !late; T.end = Date.now() + T.left * 1000;
    if (finished) say(ar(`الجلسة خلصت. راحة ${total() / 60} دقايق، قومي اتحركي`));
  } else {
    T.mode = 'focus'; T.left = total(); T.run = false;
    if (finished) say('الراحة خلصت. دوسي ابدئي لما تكوني جاهزة');
  }
  if (finished) beep();
  save(); draw();
}
function draw() {
  const s = T.run ? Math.max(0, Math.ceil((T.end - Date.now()) / 1000)) : T.left;
  const t = ar(`${String(Math.floor(s / 60)).padStart(2, 0)}:${String(s % 60).padStart(2, 0)}`);
  $('ptime').textContent = t;
  $('psnow').style.height = (1 - s / total()) * 100 + '%';
  $('pomo').className = T.mode === 'focus' ? '' : 'rest';
  $('pmode').textContent = { focus: 'تركيز', rest: 'راحة', long: 'راحة طويلة' }[T.mode];
  $('pgo').textContent = T.run ? 'وقفي' : T.left < total() ? 'كملي' : 'ابدئي';
  $('plen').textContent = ar(`${T.len} د`);
  $('plen').disabled = T.run || T.mode !== 'focus';
  const on = T.mode === 'long' ? 4 : T.n % 4;
  $('pdots').innerHTML = [0, 1, 2, 3].map(i => `<i class="${i < on ? 'on' : ''}"></i>`).join('');
  document.title = T.run ? `${t} ${title}` : title;
}
function tick() { if (T.run) T.end <= Date.now() ? change(true) : draw(); }

$('pgo').onclick = () => {
  try { audio = audio || new AudioContext(); audio.resume(); } catch (e) {}
  if (T.run) { T.left = Math.max(1, Math.ceil((T.end - Date.now()) / 1000)); T.run = false; }
  else { T.end = Date.now() + T.left * 1000; T.run = true; }
  save(); draw();
};
$('plen').onclick = () => { T.len = { 15: 25, 25: 50, 50: 15 }[T.len]; T.left = total(); save(); draw(); };
$('pskip').onclick = () => change(false);
setInterval(tick, 500);
document.addEventListener('visibilitychange', tick);
draw(); tick();
}
