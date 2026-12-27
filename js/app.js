{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const root = document.documentElement;

/* ---------- Lumos and Nox ---------- */
const lightBtn = $('#light');
function setLight(mode) {
  root.dataset.mode = mode;
  lightBtn.textContent = mode === 'lumos' ? 'Nox' : 'Lumos';
  lightBtn.setAttribute('aria-label', mode === 'lumos' ? 'Nox: switch to night' : 'Lumos: switch to daylight');
  try { localStorage.setItem('mode', mode); } catch {}
}
setLight(root.dataset.mode || 'nox');
lightBtn.onclick = () => setLight(root.dataset.mode === 'lumos' ? 'nox' : 'lumos');

/* ---------- Toast ---------- */
const toast = $('#toast');
let toastTimer;
function say(html, ms = 7000) {
  toast.innerHTML = html;
  toast.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('on'), ms);
}

/* ---------- Wand light ---------- */
const cv = $('#wand'), cx = cv.getContext('2d');
let sparks = [], running = false;
function fit() { const d = Math.min(devicePixelRatio || 1, 2); cv.width = innerWidth * d; cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); }
fit(); addEventListener('resize', fit);
function spark(x, y, n, power, colour) {
  if (calm.matches) return;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, v = Math.random() * power;
    sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - power * .3, life: 1, r: 1 + Math.random() * 2.2, colour });
  }
  if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
  if (!running) { running = true; requestAnimationFrame(tick); }
}
function tick() {
  cx.clearRect(0, 0, innerWidth, innerHeight);
  sparks = sparks.filter(p => (p.life -= .024) > 0);
  for (const p of sparks) {
    p.x += p.vx; p.y += p.vy; p.vy += .05;
    cx.globalAlpha = p.life; cx.fillStyle = p.colour;
    cx.beginPath(); cx.arc(p.x, p.y, p.r * p.life + .3, 0, 6.283); cx.fill();
  }
  cx.globalAlpha = 1;
  if (sparks.length) requestAnimationFrame(tick); else running = false;
}
const glow = () => root.dataset.mode === 'lumos' ? '#a86a12' : '#a9f5dc';
if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => spark(e.clientX, e.clientY, 1, .7, glow()), { passive: true });

/* ---------- Spells typed anywhere ---------- */
const SPELLS = {
  lumos() { setLight('lumos'); say('Lumos. The sun is up over the case.'); },
  nox() { setLight('nox'); say('Nox. Night falls, and the creatures wake.'); },
  revelio() { asleep = false; run(); },
  accio() { $('#contact').scrollIntoView(); say('Accio CV. Both versions are right here.'); },
};
let typed = '';
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.length > 1 || e.target.closest?.('input,textarea')) return;
  typed = (typed + e.key.toLowerCase()).slice(-10);
  for (const s in SPELLS) if (typed.endsWith(s)) { typed = ''; spark(innerWidth / 2, innerHeight / 2, 70, 7, glow()); SPELLS[s](); }
});
$$('[data-spell]').forEach(b => b.onclick = () => SPELLS[b.dataset.spell]());

/* ---------- The Gilt Snaffler ---------- */
const thief = $('#thief');
let asleep = false, caught = 0, timer, leftToRight = true;
function plan(ms) { clearTimeout(timer); if (!asleep) timer = setTimeout(run, ms); }
function run() {
  if (asleep) return;
  clearTimeout(timer);
  thief.hidden = false; thief.classList.remove('go');
  const from = leftToRight ? -110 : innerWidth + 10, to = leftToRight ? innerWidth + 10 : -110;
  thief.style.setProperty('--flip', leftToRight ? 1 : -1);
  leftToRight = !leftToRight;
  thief.style.transition = 'none';
  if (calm.matches) { thief.style.transform = `translateX(${innerWidth - 120}px)`; return; }
  thief.style.transform = `translateX(${from}px)`;
  thief.getBoundingClientRect();
  thief.classList.add('go');
  const secs = Math.max(6, innerWidth / 130);
  thief.style.transition = `transform ${secs}s linear`;
  thief.style.transform = `translateX(${to}px)`;
  timer = setTimeout(() => { thief.hidden = true; plan(24000); }, secs * 1000);
}
thief.onclick = () => {
  const b = thief.getBoundingClientRect(), a = ARTICLES[Math.floor(Math.random() * ARTICLES.length)];
  spark(b.left + b.width / 2, b.top + 20, 60, 6, '#e8b94f');
  thief.hidden = true; caught++;
  say(`<b>Caught${caught > 1 ? ` ${caught} times` : ''}!</b> It had pocketed an article: <a href="${SUBSTACK + a[1]}">${esc(a[0])}</a> <button type="button" id="sleep">Let it sleep</button>`, 12000);
  $('#sleep').onclick = () => { asleep = true; clearTimeout(timer); say('The Snaffler is curled up in the case. Type “revelio” to wake it.'); };
  plan(30000);
};
plan(6000);

/* ---------- Expedition map ---------- */
const pins = $$('[data-pin]'), stops = $$('[data-stop]');
function mark(id) {
  pins.forEach(p => p.classList.toggle('on', p.dataset.pin === id));
  stops.forEach(s => s.classList.toggle('on', s.dataset.stop === id));
}
pins.forEach(p => {
  const go = () => { mark(p.dataset.pin); $(`[data-stop="${p.dataset.pin}"]`).scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' }); };
  p.onclick = go;
  p.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } };
});
stops.forEach(s => s.onpointerenter = () => mark(s.dataset.stop));

/* ---------- Articles ---------- */
const list = $('#articles'), filters = $('#filters'), more = $('#more');
const date = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
let topic = 'All', open = false;
function drawArticles() {
  const rows = ARTICLES.filter(a => topic === 'All' || a[3] === topic), shown = open || topic !== 'All' ? rows : rows.slice(0, 7);
  list.innerHTML = shown.map(a => `<li><a href="${SUBSTACK + a[1]}"><b>${esc(a[0])}</b><span>${esc(a[4])}</span></a><time datetime="${a[2]}">${date(a[2])}</time></li>`).join('');
  more.hidden = shown.length === rows.length;
  more.textContent = `Show all ${rows.length} articles`;
  $$('button', filters).forEach(b => b.setAttribute('aria-pressed', b.textContent === topic));
}
filters.innerHTML = ['All', ...new Set(ARTICLES.map(a => a[3]))].map(t => `<button type="button">${t}</button>`).join('');
filters.onclick = e => { if (e.target.matches('button')) { topic = e.target.textContent; drawArticles(); } };
more.onclick = () => { open = true; drawArticles(); };
drawArticles();

/* ---------- Ask the journal: BM25 retrieval, no server and no LLM ---------- */
const STOP = new Set('a an and are as at be been by can did do does for from had has have he his her how i in is it its me my of on or she so tell that the their them they this to was were what when where which who why with you your sahil gopani about any know knows use used'.split(' '));
const SAME = { ai: 'llm', llms: 'llm', job: 'developer', work: 'developer', worked: 'developer', experience: 'developer', study: 'msc', studies: 'msc', studied: 'msc', degree: 'msc', university: 'msc', hire: 'email', reach: 'email', speak: 'language', spoken: 'language', languages: 'language', agents: 'agent', agentic: 'agent', trained: 'train', training: 'train', evaluated: 'evaluate', evaluating: 'evaluate', evaluation: 'evaluate', measure: 'evaluate', measured: 'evaluate', embeddings: 'embed', embedded: 'embed', embedding: 'embed', vectors: 'vector', databases: 'database', db: 'database', quantization: 'quantize', quantized: 'quantize', tariffs: 'price', prices: 'price', pricing: 'price', rates: 'price' };
const stem = w => SAME[w] || (w.length > 4 ? w.replace(/(?<!s)s$/, '') : w);
const words = s => s.toLowerCase().replace(/[^a-z0-9+#.\- ]/g, ' ').split(/[\s.\-]+/).filter(w => w && !STOP.has(w)).map(stem);
const notes = [
  ...FACTS.map(f => ({ title: f[0], text: f[1], url: f[2], label: f[3], boost: 1.5 })),
  ...ARTICLES.map(a => ({ title: a[0], text: a[4], url: SUBSTACK + a[1], label: 'Read the article', boost: 1 })),
].map(n => ({ ...n, terms: [...words(n.title), ...words(n.title), ...words(n.text)] }));
const avg = notes.reduce((t, n) => t + n.terms.length, 0) / notes.length;
const df = {};
notes.forEach(n => new Set(n.terms).forEach(t => df[t] = (df[t] || 0) + 1));
function search(q) {
  const terms = [...new Set(words(q))];
  return notes.map(n => {
    let score = 0; const hit = [];
    for (const t of terms) {
      const f = n.terms.filter(x => x === t).length;
      if (!f) continue;
      hit.push(t);
      score += Math.log(1 + (notes.length - df[t] + .5) / (df[t] + .5)) * f * 2.2 / (f + 1.2 * (.25 + .75 * n.terms.length / avg));
    }
    return { ...n, score: score * n.boost, hit };
  }).filter(n => n.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
}
const out = $('#answers'), box = $('#q');
function ask(q) {
  const found = search(q);
  out.innerHTML = found.length
    ? found.map((n, i) => `<li${i ? '' : ' class="best"'}><h3>${esc(n.title)}</h3><p>${esc(n.text)}</p><p class="meta"><a href="${esc(n.url)}">${esc(n.label)}</a><span>Matched: ${n.hit.map(esc).join(', ')} · score ${n.score.toFixed(1)}</span></p></li>`).join('')
    : `<li class="best"><h3>Nothing in the journal matches that</h3><p>This search only knows what is on this site and in the articles. Try “RAG”, “nextbike” or “security”, or <a href="#contact">ask me directly</a>.</p></li>`;
}
$('#ask-form').onsubmit = e => { e.preventDefault(); if (box.value.trim()) ask(box.value); };
$$('#tries button').forEach(b => b.onclick = () => { box.value = b.textContent; ask(b.textContent); });
ask(box.value);
}
