const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- Section switching (Work / Play / About) ---------- */
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');
function showSection(id) {
  if (!document.getElementById(id)) id = 'work';
  sections.forEach(s => s.classList.toggle('active', s.id === id));
  navLinks.forEach(l => l.classList.toggle('active', l.dataset.section === id));
}
navLinks.forEach(l => l.addEventListener('click', () => {
  history.replaceState(null, '', '#' + l.dataset.section);
  showSection(l.dataset.section);
  window.scrollTo(0, 0);
}));
showSection(location.hash.slice(1) || 'work');

/* ---------- Sentinel terminal (sample run) ---------- */
const term = document.getElementById('term');
const termScript = [
  ['cmd', 'sentinel research hype'],
  ['ask', '? What is your current view on HYPE?  › skip'],
  ['ask', '? Thesis to test  › long'],
  ['ask', '? Spend limit  › $1.00'],
  ['dim', '  pulling data snapshot…'],
  ['ok',  '  ✓ valuation vs. 6 comparable tokens'],
  ['ok',  '  ✓ bull vs. bear debate'],
  ['ok',  '  ✓ every number linked to its source'],
  ['res', '  CALL: LONG   CONVICTION: 4/5   COST: $0.82'],
  ['dim', '  saved → reports/hype.md  +  hype.pdf'],
  ['', ''],
  ['cmd', 'sentinel score'],
  ['ask', '? Facts correct (1–5)  › 5'],
  ['ask', '? Would you use it (1–5)  › 4'],
  ['ask', '? Agree with the call  › yes'],
  ['ok',  '  ✓ score sent to AI Labs'],
];
function addLine(cls) {
  const d = document.createElement('div');
  d.className = 'ln ' + cls; term.appendChild(d); return d;
}
async function runTerm() {
  while (true) {
    term.innerHTML = '';
    for (const [cls, text] of termScript) {
      const d = addLine(cls);
      if (cls === 'cmd') {
        const cur = document.createElement('span'); cur.className = 'cursor';
        d.appendChild(cur);
        await sleep(500);
        for (const ch of text) { cur.before(ch); await sleep(55); }
        await sleep(350); cur.remove();
      } else {
        d.textContent = text || ' ';
        await sleep(cls === 'dim' ? 700 : 420);
      }
    }
    const end = addLine('cmd');
    end.appendChild(Object.assign(document.createElement('span'), { className: 'cursor' }));
    await sleep(5000);
  }
}
if (reduce) termScript.forEach(([c, t]) => addLine(c).textContent = t || ' ');
else runTerm();

/* ---------- Simmer market (simulated random walk) ---------- */
let pts = Array.from({ length: 40 }, (_, i) => 55 + Math.sin(i / 4) * 4 + i * 0.15);
const start = pts[0];
function drawSpark() {
  const min = Math.min(...pts) - 3, max = Math.max(...pts) + 3;
  const xy = pts.map((p, i) => [i / (pts.length - 1) * 300, 100 - (p - min) / (max - min) * 100]);
  const d = xy.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  document.getElementById('lineP').setAttribute('d', d);
  document.getElementById('area').setAttribute('d', d + ' L300 100 L0 100 Z');
  const cur = pts[pts.length - 1], diff = cur - start;
  document.getElementById('prob').textContent = Math.round(cur);
  const del = document.getElementById('delta');
  del.textContent = (diff >= 0 ? '▲ ' : '▼ ') + Math.abs(diff).toFixed(1) + ' today';
  del.className = 'delta ' + (diff >= 0 ? 'up' : 'down');
}
drawSpark();
if (!reduce) setInterval(() => {
  const last = pts[pts.length - 1];
  pts.push(Math.max(5, Math.min(95, last + (Math.random() - 0.48) * 2.2)));
  pts.shift(); drawSpark();
}, 1200);

/* ---------- Spotify EQ ---------- */
const eq = document.getElementById('eq');
for (let i = 0; i < 18; i++) {
  const s = document.createElement('span');
  s.style.animationDuration = (0.5 + Math.random() * 0.7).toFixed(2) + 's';
  s.style.animationDelay = (-Math.random()).toFixed(2) + 's';
  eq.appendChild(s);
}

/* ---------- Sorcerer funnel (animate when visible) ---------- */
const funnel = document.getElementById('funnel');
new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return;
  funnel.querySelectorAll('.b').forEach((b, i) =>
    setTimeout(() => b.style.width = b.dataset.w + '%', i * 180));
  o.disconnect();
}).observe(funnel);

/* ---------- Email: drafts per day count up 40 → 81 ---------- */
const inbox = document.getElementById('inbox');
function countUp() {
  let n = 40;
  inbox.textContent = n;
  const t = setInterval(() => {
    n = Math.min(81, n + Math.max(1, Math.ceil((81 - n) / 8)));
    inbox.textContent = n;
    if (n === 81) { clearInterval(t); setTimeout(countUp, 4000); }
  }, 70);
}
reduce ? inbox.textContent = 81 : setTimeout(countUp, 1200);

/* ---------- Podcast: waveform playhead + transcript lines ---------- */
const wave = document.getElementById('wave');
const bars = Array.from({ length: 48 }, (_, i) => {
  const s = document.createElement('span');
  s.style.height = (20 + Math.abs(Math.sin(i * 1.7) * 60) + Math.random() * 20) + '%';
  wave.appendChild(s); return s;
});
const podLines = document.getElementById('podLines');
const transcript = [
  ['00:12', 'Host: So what made you start the company?'],
  ['00:19', 'Guest: Honestly, we were the customer first.'],
  ['00:31', 'Host: And the first ten users?'],
];
const lineEls = transcript.map(([ts, txt]) => {
  const d = document.createElement('div');
  d.innerHTML = `<b>${ts}</b>${txt}`; podLines.appendChild(d); return d;
});
async function runPod() {
  while (true) {
    bars.forEach(b => b.classList.remove('on')); lineEls.forEach(l => l.classList.remove('show'));
    for (let i = 0; i < bars.length; i++) {
      bars[i].classList.add('on');
      const li = Math.floor(i / (bars.length / lineEls.length));
      if (lineEls[li]) lineEls[li].classList.add('show');
      await sleep(110);
    }
    await sleep(3000);
  }
}
if (reduce) { bars.forEach(b => b.classList.add('on')); lineEls.forEach(l => l.classList.add('show')); }
else runPod();

/* ---------- Research board: notes scatter → cluster ---------- */
const board = document.getElementById('board');
const notes = [
  ['"I never know which playlist to pick"', 0], ['"Covers all look the same"', 0], ['"I rename playlists a lot"', 0],
  ['"Too many tabs open"', 1], ['"I lose track of sources"', 1], ['"Copy-paste into notes"', 1],
  ['"Want a summary first"', 2], ['"Skim, then deep dive"', 2],
];
const noteColors = ['#ffe59a', '#bfe3ff', '#ffc9c0'];
['IDENTITY', 'ORGANIZING', 'SKIMMING'].forEach((l, i) => {
  const el = document.createElement('div');
  el.className = 'cluster-label'; el.textContent = l;
  el.style.left = (4 + i * 33) + '%'; el.style.top = '14px';
  board.appendChild(el);
});
const noteEls = notes.map(([txt, c]) => {
  const n = document.createElement('div');
  n.className = 'note'; n.textContent = txt; n.style.background = noteColors[c];
  board.appendChild(n); return { n, c };
});
function scatter() {
  board.classList.remove('sorted');
  noteEls.forEach(({ n }) => {
    n.style.left = (4 + Math.random() * 74) + '%';
    n.style.top = (8 + Math.random() * 70) + '%';
    n.style.transform = `rotate(${(Math.random() * 14 - 7).toFixed(1)}deg)`;
  });
}
function cluster() {
  board.classList.add('sorted');
  const count = [0, 0, 0];
  noteEls.forEach(({ n, c }) => {
    const k = count[c]++;
    n.style.left = `${4 + c * 33}%`;
    n.style.top = `${40 + k * 58}px`;
    n.style.transform = 'rotate(0deg)';
  });
}
scatter();
if (reduce) cluster();
else (function loop() { setTimeout(() => { cluster(); setTimeout(() => { scatter(); loop(); }, 3500); }, 2200); })();

/* ---------- Briefing date ---------- */
document.getElementById('briefDate').textContent =
  new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase() + ' · 7:00 AM';

/* ---------- Marketing agent: drafts fill the review queue ---------- */
const mktList = document.getElementById('mktList');
const drafts = [
  ['weekly-shiplog', 'This week on Simmer: 4 ships, 1 new market type…'],
  ['tweet-digest', 'Best of the timeline: what agents traded this week…'],
  ['feature-built', 'New: agents can now open their own markets…'],
];
const mktRows = drafts.map(([fmt, txt]) => {
  const r = document.createElement('div');
  r.className = 'mkt-row';
  r.innerHTML = `<span class="fmt">${fmt}</span><span class="txt">${txt}</span><span class="st">QUEUED</span>`;
  mktList.appendChild(r); return r;
});
async function runMkt() {
  while (true) {
    mktRows.forEach(r => { const s = r.querySelector('.st'); s.textContent = 'QUEUED'; s.className = 'st'; });
    await sleep(1200);
    for (const r of mktRows) {
      const s = r.querySelector('.st');
      s.textContent = 'WRITING…'; await sleep(1100);
      s.textContent = '✓ READY FOR REVIEW'; s.className = 'st done'; await sleep(400);
    }
    await sleep(3500);
  }
}
if (reduce) mktRows.forEach(r => { const s = r.querySelector('.st'); s.textContent = '✓ READY FOR REVIEW'; s.className = 'st done'; });
else runMkt();

/* ---------- Play: hover preview + lightbox ---------- */
const rows = [...document.querySelectorAll('.play-row')];
const preview = document.getElementById('hoverPreview');
const previewImg = preview.querySelector('img');
rows.forEach(r => { const i = new Image(); i.src = r.dataset.src; });  // preload
rows.forEach(r => {
  r.addEventListener('mouseenter', () => { previewImg.src = r.dataset.src; preview.classList.add('on'); });
  r.addEventListener('mouseleave', () => preview.classList.remove('on'));
  r.addEventListener('mousemove', e => {
    const right = e.clientX + 170 + 150 < innerWidth;
    preview.style.left = (right ? e.clientX + 170 : e.clientX - 170) + 'px';
    preview.style.top = e.clientY + 'px';
  });
});

const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const lbCount = lb.querySelector('.lb-count');
let lbIdx = 0;
function openLb(i) {
  lbIdx = (i + rows.length) % rows.length;
  lbImg.src = rows[lbIdx].dataset.src; lbImg.alt = rows[lbIdx].dataset.alt;
  lbCount.textContent = String(lbIdx + 1).padStart(2, '0') + ' / ' + String(rows.length).padStart(2, '0');
  preview.classList.remove('on');
  lb.hidden = false; document.body.style.overflow = 'hidden';
}
function closeLb() { lb.hidden = true; document.body.style.overflow = ''; }
rows.forEach((r, i) => r.addEventListener('click', () => openLb(i)));
lb.querySelector('.lb-close').addEventListener('click', closeLb);
lb.querySelector('.prev').addEventListener('click', e => { e.stopPropagation(); openLb(lbIdx - 1); });
lb.querySelector('.next').addEventListener('click', e => { e.stopPropagation(); openLb(lbIdx + 1); });
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowLeft') openLb(lbIdx - 1);
  if (e.key === 'ArrowRight') openLb(lbIdx + 1);
});
