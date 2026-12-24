import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { KINDS, ORDER, ARROWS, ENERGY } from './data.js';
import { EATS, FEW, start, step } from './model.js';
import livingUrl from './living.webp';
import fieldUrl from './field.webp';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const PARTS = { // places in living.webp (renders/food-web/pack.py)
  rice: { x: 0, w: 253, h: 230 },
  hopper: { x: 257, w: 334, h: 170 },
  rat: { x: 595, w: 451, h: 128 },
  frog: { x: 1050, w: 272, h: 165 },
  snake: { x: 1326, w: 279, h: 215 },
  eagle: { x: 1609, w: 487, h: 175 },
  remains: { x: 2100, w: 434, h: 125 },
  decomposer: { x: 2538, w: 342, h: 150 },
};
const ALL = Object.keys(KINDS), RUN = 10, LAST = 40, SPEED = 1.5; // years in one go, at most, and per second
const SHADOW = { rice: [0, 0.12], hopper: [0.05, 0.34], rat: [-0.1, 0.36], frog: [0.02, 0.42], snake: [-0.18, 0.3], remains: [0, 0.46] }; // middle and half width, in parts of the picture
/** How many ways lead from the rice up to a kind. */
const ways = (k) => (k === 'rice' ? 1 : Object.keys(EATS[k]).reduce((n, food) => n + ways(food), 0)), CHAINS = ways('eagle');
const key = (a, b) => `${a}>${b}`;
const WEB = new Set(ARROWS.map(([a, b]) => key(a, b)));
// where the second, third … animal of a group stands: parts of the width of one, and how far behind
const PLACES = [[0, 0.35], [-0.62, 0.62], [0.6, 0.75], [0.22, -0.02], [-0.34, 0], [0.92, 0.2], [-0.95, 0.2], [-0.1, 1], [0.55, 1.15]];

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const name = (k) => tr(KINDS[k].name), small = (k) => name(k).toLowerCase();
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div'), chart = document.createElement('div');
  picture.style.position = 'relative';
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const cv = createCanvas(picture, { aspect: (w) => (w < 600 ? 360 / 566 : 830 / 562) });
  cv.canvas.setAttribute('role', 'img');

  const state = { mode: 'build', from: null, arrows: new Set(), wrong: null, path: ['rice'], chains: [], removed: null, back: [], year: 0, until: 0, playing: false };
  let field = start(), past = [], dirty = true, size = -1, talk = ['', ''];

  const pics = {};
  for (const [k, url] of Object.entries({ living: livingUrl, field: fieldUrl })) {
    const img = new Image();
    img.onload = () => { pics[k] = img; dirty = true; };
    img.src = url;
  }

  // ---- Where everything stands
  const narrow = () => cv.width < 600;
  const boxes = {};
  function layout() {
    const W = cv.width, H = cv.height, s = narrow() ? 1 : W / 830, k = narrow() ? 0.58 * (W / 360) : s;
    for (const id of ALL) {
      const q = KINDS[id], p = PARTS[id], w = q.w * k, h = (w * p.h) / p.w, label = narrow() ? 19 : 23 * s;
      const half = Math.max(w / 2, narrow() ? 42 : 60 * s), x = q.x * W, y = q.y * H;
      boxes[id] = { x, y, w, h, half, top: y - h, label, bottom: y + label + 5 };
    }
  }

  // ---- Drawing
  function pill(ctx, text, x, y, h, { back = 'rgba(255,255,255,.94)', ink = '#14202e', bold = true } = {}) {
    const px = narrow() ? 12 : Math.max(12, h * 0.6);
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(text).width + px, left = Math.max(2, Math.min(cv.width - w - 2, x - w / 2));
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(left, y, w, h, h / 2); ctx.fill();
    ctx.fillStyle = ink; ctx.fillText(text, left + w / 2, y + h / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';
  }
  function sprite(ctx, id, x, foot, w, alpha = 1) {
    const p = PARTS[id], h = (w * p.h) / p.w;
    if (id === 'snake') x += 0.13 * w; // its thin tail makes the picture wide on one side: the body belongs in the middle
    ctx.globalAlpha = alpha;
    if (id !== 'eagle' && id !== 'decomposer' && alpha === 1) { ctx.fillStyle = 'rgba(40,24,10,.26)'; ctx.beginPath(); const [dx, half] = SHADOW[id]; ctx.ellipse(x + w * dx, foot - h * 0.06, w * half, Math.max(2.5, h * 0.06), 0, 0, 7); ctx.fill(); }
    if (pics.living) ctx.drawImage(pics.living, p.x, 0, p.w, p.h, x - w / 2, foot - h, w, h);
    else { ctx.fillStyle = KINDS[id].color; ctx.beginPath(); ctx.ellipse(x, foot - h / 2, w / 2, h / 2, 0, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  /** The point where the line from the middle of a box to (tx, ty) leaves the box. */
  function edge(b, tx, ty, gap) {
    const cy = (b.top + b.bottom) / 2, dx = tx - b.x, dy = ty - cy, L = Math.hypot(dx, dy) || 1, kx = (b.half * 0.94) / Math.abs(dx || 1e-6), ky = (b.bottom - cy) / Math.abs(dy || 1e-6), k = Math.min(kx, ky) + gap / L;
    return [b.x + dx * k, cy + dy * k];
  }
  function arrow(ctx, a, b, { color = '#ffc21a', wide = 4, dash = null, alpha = 1, cross = false } = {}) {
    const A = boxes[a], B = boxes[b], mid = (q) => (q.top + q.bottom) / 2, f = narrow() ? 0.8 : cv.width / 830, lw = wide * f, head = (7 + 2 * wide) * f;
    let p, q, c;
    if (a === 'decomposer' && b === 'rice') { p = [A.x - A.half * 0.94, A.y - A.h * 0.24]; q = [B.x - B.half * 0.2, B.bottom + 4]; c = [q[0], p[1]]; }
    else { p = edge(A, B.x, mid(B), 2); q = edge(B, A.x, mid(A), 3); c = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; }
    const t = Math.atan2(q[1] - c[1], q[0] - c[0]), end = [q[0] - Math.cos(t) * head * 0.8, q[1] - Math.sin(t) * head * 0.8];
    ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = dash ? 'butt' : 'round'; ctx.lineJoin = 'round';
    const line = () => { ctx.beginPath(); ctx.moveTo(...p); ctx.quadraticCurveTo(...c, ...end); ctx.stroke(); };
    const tip = (g) => { ctx.beginPath(); ctx.moveTo(q[0] + Math.cos(t) * g, q[1] + Math.sin(t) * g); for (const s of [2.6, -2.6]) ctx.lineTo(q[0] + Math.cos(t + s) * (head + g), q[1] + Math.sin(t + s) * (head + g)); ctx.closePath(); ctx.fill(); };
    ctx.strokeStyle = ctx.fillStyle = 'rgba(30,18,4,.85)'; ctx.lineWidth = lw + 3; line(); tip(2);
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = lw; if (dash) ctx.setLineDash(dash.map((d) => d * f)); line(); ctx.setLineDash([]); tip(0);
    if (cross) { const m = [0, 1].map((i) => (p[i] + 2 * c[i] + q[i]) / 4), r = 9 * f; ctx.lineCap = 'round'; for (const [col, wd] of [['#fff', 8], ['#c4180c', 4]]) { ctx.strokeStyle = col; ctx.lineWidth = wd * f; ctx.beginPath(); ctx.moveTo(m[0] - r, m[1] - r); ctx.lineTo(m[0] + r, m[1] + r); ctx.moveTo(m[0] + r, m[1] - r); ctx.lineTo(m[0] - r, m[1] + r); ctx.stroke(); } }
    ctx.restore();
  }
  const points = (v) => (v > 0 ? Math.max(1, Math.round(100 * v)) : 0);
  const sign = (v) => (v >= 105 ? ' ▲' : v <= 95 ? ' ▼' : '');

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height, m = state.mode;
    layout();
    if (pics.field) {
      const f = pics.field, k = Math.max(W / f.width, H / f.height), w = f.width * k, h = f.height * k;
      ctx.drawImage(f, (W - w) / 2, 0, w, h);
      if (m === 'change' && field.rice < 0.98) { ctx.globalAlpha = 1 - field.rice; ctx.drawImage(f, 0, f.height * 0.44, f.width, f.height * 0.2, (W - w) / 2, h * 0.217, w, h * 0.185); ctx.globalAlpha = 1; } // less rice: bare earth shows where the rice stood
    }
    else { ctx.fillStyle = '#a9d2ea'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#9db04a'; ctx.fillRect(0, H * 0.21, W, H * 0.16); ctx.fillStyle = '#a98560'; ctx.fillRect(0, H * 0.37, W, H); }
    // arrows
    for (const [a, b] of ARROWS) {
      const food = b !== 'rice', on = m === 'energy' && state.path.some((p, i) => p === a && state.path[i + 1] === b);
      if (m === 'build' && !state.arrows.has(key(a, b))) continue;
      const gone = m === 'change' && (!field[b] || (a !== 'remains' && !field[a]));
      arrow(ctx, a, b, { color: food ? (on ? '#ff8a00' : '#ffc21a') : '#7fe3d2', dash: food ? null : [9, 6], wide: on ? 7 : 4, alpha: gone ? 0.22 : m === 'energy' && !on ? 0.5 : 1 });
    }
    if (m === 'build' && state.wrong) arrow(ctx, ...state.wrong, { color: '#ff5a4a', dash: [7, 6], cross: true });
    // living things
    for (const id of ['eagle', 'rat', 'snake', 'frog', 'rice', 'hopper', 'decomposer', 'remains']) {
      const b = boxes[id];
      let text = name(id), back, ink;
      if (m === 'change' && id !== 'remains') {
        const v = field[id], shown = points(v), n = v > 0 ? Math.min(PLACES.length, Math.max(1, Math.round(3 * v))) : 0;
        if (id === 'decomposer') sprite(ctx, id, b.x, b.y, b.w * (n ? Math.min(1.1, 0.6 + 0.4 * v) : 1), n ? 1 : 0.18);
        else if (!n) sprite(ctx, id, b.x, b.y, b.w * 0.8, 0.2);
        else {
          const w = b.w * (id === 'rice' ? 0.62 : id === 'snake' ? 0.54 : 0.48), h = (w * PARTS[id].h) / PARTS[id].w;
          PLACES.slice(0, n).map(([x, up], i) => ({ x: Math.max(w / 2 + 2, Math.min(W - w / 2 - 2, b.x + x * w * 0.98)), y: b.y - up * h * 0.62, i })).sort((p, q) => p.y - q.y).forEach((p) => sprite(ctx, id, p.x, p.y, w * (1 - 0.08 * Math.max(0, PLACES[p.i][1]))));
        }
        text += ` ${shown}${sign(shown)}`;
        if (!shown) { back = 'rgba(70,20,16,.92)'; ink = '#fff'; text = `${name(id)}: ${T('gone', 'habis')}`; }
      } else if (m === 'change') sprite(ctx, id, b.x, b.y, b.w * Math.max(0.35, Math.min(1.18, 0.55 + 0.45 * Math.sqrt(field.litter)))); // the heap of dead remains grows when nobody lives on it
      else {
        const at = state.path.indexOf(id);
        sprite(ctx, id, b.x, b.y, b.w);
        if (m === 'energy' && at >= 0) { text += ` ${num(ENERGY / 10 ** at, 0)}`; back = '#ff8a00'; ink = '#231400'; }
      }
      if (m === 'build' && state.from === id) { ctx.strokeStyle = '#1c3fd6'; ctx.lineWidth = 4; ctx.setLineDash([]); ctx.beginPath(); ctx.roundRect(b.x - b.half - 2, b.top - 6, 2 * b.half + 4, b.bottom - b.top + 10, 12); ctx.stroke(); back = '#1c3fd6'; ink = '#fff'; }
      pill(ctx, text, b.x - (narrow() && id === 'decomposer' ? 0.05 * W : 0), b.y + 4, b.label, { back, ink });
    }
  }

  // ---- The graph of the years
  const COLORS = Object.fromEntries(ORDER.map((k) => [k, KINDS[k].color]));
  chart.style.display = 'none';
  const cg = createCanvas(chart, { aspect: (w) => (w < 600 ? w / 250 : w / 230) });
  cg.canvas.setAttribute('role', 'img');
  let sizeG = -1;
  function drawGraph() {
    const ctx = cg.ctx, W = cg.width, H = cg.height, px = 12, l = 38, r = W - (W < 600 ? 98 : 116), t = 30, b = H - 24;
    ctx.fillStyle = '#fffef9'; ctx.fillRect(0, 0, W, H);
    const end = Math.max(RUN, state.until, Math.ceil(state.year / RUN - 1e-6) * RUN), top = Math.max(2, Math.ceil(Math.max(...past.flatMap((q) => ORDER.map((k) => q[k]))) + 0.02));
    const X = (y) => l + ((r - l) * y) / end, Y = (v) => b - ((b - t) * v) / top;
    const text = (s, x, y, align, color = '#14202e', bold = false) => { ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(s, x, y); };
    text(T('How many there are (100 = as at the start)', 'Banyaknya (100 = seperti di awal)'), 10, 18, 'left', '#14202e', true);
    ctx.lineWidth = 1;
    for (let v = 0; v <= top; v++) { ctx.strokeStyle = v === 1 ? 'rgba(20,32,46,.55)' : 'rgba(20,32,46,.15)'; ctx.beginPath(); ctx.moveTo(l, Y(v)); ctx.lineTo(r, Y(v)); ctx.stroke(); text(String(100 * v), l - 6, Y(v) + 4, 'right'); }
    for (let y = 0; y <= end; y += end > 20 ? 10 : end > 10 ? 5 : 2) text(y === end ? T(`${y} years`, `${y} tahun`) : String(y), X(y), b + 16, 'center');
    for (const k of ORDER) {
      ctx.strokeStyle = COLORS[k]; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.beginPath();
      for (const q of past) ctx.lineTo(X(q.year), Y(q[k])); ctx.lineTo(X(state.year), Y(field[k])); ctx.stroke();
      ctx.fillStyle = COLORS[k]; ctx.beginPath(); ctx.arc(X(state.year), Y(field[k]), 3.4, 0, 7); ctx.fill();
    }
    // the names travel with the ends of the lines, pushed apart where they would touch
    const names = ORDER.map((k) => ({ k, y: Y(field[k]) })).sort((p, q) => p.y - q.y), GAP = 14.5;
    for (let n = 0; n < 40; n++) for (let i = 1; i < names.length; i++) { const over = GAP - (names[i].y - names[i - 1].y); if (over > 0) { names[i].y += over / 2; names[i - 1].y -= over / 2; } }
    const low = names.at(-1).y - (b - 3), high = t - names[0].y; for (const q of names) q.y += high > 0 ? high : low > 0 ? -low : 0;
    for (const q of names) { ctx.strokeStyle = COLORS[q.k]; ctx.globalAlpha = 0.6; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(state.year) + 4, Y(field[q.k])); ctx.lineTo(X(state.year) + 9, q.y); ctx.stroke(); ctx.globalAlpha = 1; text(name(q.k), X(state.year) + 12, q.y + 4, 'left', COLORS[q.k], true); }
  }

  // ---- Buttons over the living things: the same for finger, mouse and keyboard
  const spots = {};
  for (const id of [...ORDER.slice(0, 5), 'remains', ...ORDER.slice(5)]) {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'position:absolute;margin:0;padding:0;border:0;background:transparent;border-radius:12px;cursor:pointer;touch-action:pan-y pinch-zoom';
    b.addEventListener('click', () => tap(id));
    picture.appendChild(b);
    spots[id] = b;
  }
  function placeSpots() {
    layout();
    for (const [id, b] of Object.entries(spots)) { const q = boxes[id]; b.style.left = `${q.x - q.half}px`; b.style.top = `${q.top - 2}px`; b.style.width = `${2 * q.half}px`; b.style.height = `${q.bottom - q.top + 4}px`; }
  }

  function tap(id) {
    if (state.mode === 'build') link(id);
    else if (state.mode === 'energy') follow(id);
    else if (id === 'remains') { state.hint = true; talk = [name(id), tr(KINDS.remains.clue)]; said(); return; }
    else if (!field[id] && state.year > 0) { bringBack(id); return; }
    else { removeS.apply(state.removed === id ? 'nobody' : id); return; }
    said();
  }

  // ---- 1. Build the web
  const eat = (b, a) => T(`${name(b)} ${b === 'rice' ? 'eats' : 'eat'} ${small(a)}.`, `${name(b)} memakan ${small(a)}.`);
  function link(id) {
    const a = state.from;
    state.wrong = null;
    if (!a) { state.from = id; talk = [T(`From: ${small(id)}. Who eats them? Tap the eater.`, `Dari: ${small(id)}. Siapa yang memakannya? Ketuk pemakannya.`).replace('eats them', id === 'rice' ? 'eats it' : 'eats them'), tr(KINDS[id].clue)]; if (id === 'remains') talk[0] = T('From: dead remains. Who lives on them? Tap it.', 'Dari: sisa makhluk hidup. Siapa yang hidup dari sisa itu? Ketuklah.'); if (id === 'decomposer') talk[0] = T('From: decomposers. Who needs what they make? Tap it.', 'Dari: pengurai. Siapa yang memerlukan hasil kerjanya? Ketuklah.'); return; }
    state.from = null;
    if (a === id) { talk = [T('Nothing chosen.', 'Tidak ada yang dipilih.'), T('Tap what gets eaten first, then the eater.', 'Ketuk dulu yang dimakan, lalu pemakannya.')]; return; }
    const k = key(a, id), have = state.arrows.has(k);
    if (WEB.has(k)) {
      state.arrows.add(k);
      if (id === 'rice') talk = [T('Right: decomposers feed the soil.', 'Benar: pengurai menyuburkan tanah.'), T('The rice takes up the nutrients with its roots. This arrow is dashed because nutrients carry no energy.', 'Padi menyerap zat hara dengan akarnya. Panah ini putus-putus karena zat hara tidak membawa energi.')];
      else if (a === 'remains') talk = [T('Right: decomposers live on dead remains.', 'Benar: pengurai hidup dari sisa makhluk hidup.'), T('Everything in the field dies one day and lands here. We leave those arrows out, so that the picture stays clear.', 'Semua makhluk hidup di sawah suatu hari mati dan sampai di sini. Panahnya tidak digambar supaya gambarnya tetap jelas.')];
      else talk = [T(`Right: ${eat(id, a).toLowerCase()}`, `Benar: ${eat(id, a).toLowerCase()}`), T(`The arrow shows the way of the energy: from the ${small(a)} to the ${small(id)}.`, `Panah menunjukkan arah energi: dari ${small(a)} ke ${small(id)}.`)];
      if (have) talk[0] = T('This arrow is already there.', 'Panah ini sudah ada.');
      else if (state.arrows.size === ARROWS.length) talk = [T(`The web is complete: ${ARROWS.length} arrows.`, `Jaringnya sudah lengkap: ${ARROWS.length} panah.`), T('Every arrow points from what is eaten to the eater. Now choose “2. Follow the energy” or “3. Take one kind away”.', 'Setiap panah mengarah dari yang dimakan ke pemakannya. Sekarang pilih “2. Ikuti energinya” atau “3. Hilangkan satu jenis”.')];
      return;
    }
    state.wrong = [a, id];
    if (a === 'decomposer' && id === 'remains') talk = [T('The other way round.', 'Arahnya terbalik.'), T('The decomposers live on the dead remains. Start at the dead remains.', 'Pengurai hidup dari sisa makhluk hidup. Mulailah dari sisa makhluk hidup.')];
    else if (WEB.has(key(id, a)) && id !== 'decomposer' && a !== 'rice') talk = [T('The other way round.', 'Arahnya terbalik.'), T(`This arrow says that ${eat(id, a).toLowerCase().slice(0, -1)}. Start at what gets eaten.`, `Panah ini berarti ${eat(id, a).toLowerCase().slice(0, -1)}. Mulailah dari yang dimakan.`)];
    else if (a === 'remains' && id === 'rice') talk = [T('There is one more in between.', 'Masih ada satu di antaranya.'), T('The roots of the rice cannot use straw and dead animals. Who turns them into nutrients first?', 'Akar padi tidak bisa memakai jerami dan bangkai secara langsung. Siapa yang lebih dulu mengubahnya menjadi zat hara?')];
    else if (id === 'rice') talk = [T('Rice eats nobody.', 'Padi tidak memakan siapa pun.'), tr(KINDS.rice.clue)];
    else if (id === 'decomposer') talk = [T('True, but not here.', 'Benar, tetapi tidak dari sini.'), T(`Decomposers live on dead ${small(a)} too. In this picture they find them in the dead remains, so start the arrow there.`, `Pengurai juga hidup dari ${small(a)} yang mati. Dalam gambar ini ${small(a)} mati masuk ke sisa makhluk hidup, jadi mulailah panahnya dari sana.`)];
    else if (id === 'remains') talk = [T('We leave this arrow out.', 'Panah ini tidak digambar.'), T('Everything dies one day, so such an arrow would start everywhere. Better: who lives on the dead remains?', 'Semua makhluk hidup suatu hari mati, jadi panah seperti itu akan ada di mana-mana. Lebih baik: siapa yang hidup dari sisa makhluk hidup?')];
    else talk = [T(`${name(id)} do not eat ${small(a)} here.`, `Di sini ${small(id)} tidak memakan ${small(a)}.`), tr(KINDS[id].clue)];
  }

  // ---- 2. Follow the energy
  function follow(id) {
    const at = state.path.indexOf(id), last = state.path.at(-1);
    if (at >= 0) state.path = state.path.slice(0, at + 1);
    else if (id === 'decomposer' || id === 'remains') { talk = [T('Another way for the energy', 'Jalan lain bagi energi'), T('Energy in dead remains goes to the decomposers. Here we follow the living food of the animals.', 'Energi dalam sisa makhluk hidup berpindah ke pengurai. Di sini kita mengikuti makanan hewan yang masih hidup.')]; return; }
    else if (!EATS[id]?.[last]) { talk = [T(`No arrow leads from the ${small(last)} to the ${small(id)}.`, `Tidak ada panah dari ${small(last)} ke ${small(id)}.`), T('Follow one of the arrows.', 'Ikuti salah satu panah.')]; return; }
    else state.path.push(id);
    tellEnergy();
  }
  function tellEnergy() {
    const n = state.path.length - 1, here = state.path[n], left = num(ENERGY / 10 ** n, 0), before = num(ENERGY / 10 ** (n - 1), 0);
    if (!n) talk = [T(`${left} units of energy are in the rice.`, `Di dalam padi ada ${left} satuan energi.`), T('They came from the sun. Follow an arrow: tap an animal that eats rice.', 'Energi itu berasal dari matahari. Ikuti panah: ketuk hewan yang memakan padi.')];
    else {
      talk = [T(`About ${left} of ${before} units arrive in the ${small(here)}.`, `Dari ${before} satuan, sekitar ${left} sampai ke ${small(here)}.`), T('The rest was used up by living and moving and went away as heat, or it was never eaten.', 'Sisanya terpakai untuk hidup dan bergerak lalu menjadi panas, atau tidak pernah dimakan.')];
      if (here === 'eagle') {
        const chain = state.path.join('>');
        if (!state.chains.includes(chain)) state.chains.push(chain);
        talk[1] += state.chains.length === CHAINS ? T(' Now you have found every chain from the rice to the eagles.', ' Sekarang semua rantai dari padi sampai elang sudah kamu temukan.') : T(' Nobody here eats the eagles: the chain ends. Tap the rice and try another way.', ' Di sini tidak ada yang memakan elang: rantainya berakhir. Ketuk padi dan coba jalan lain.');
      }
    }
  }

  // ---- 3. Take one kind away
  function newField(removed) {
    Object.assign(state, { removed, back: [], year: 0, until: 0, playing: false });
    field = start();
    if (removed) field[removed] = 0;
    past = [{ year: 0, ...start() }, { year: 0, ...field }];
  }
  function bringBack(id) {
    if (field[id] || !state.year) return;
    field[id] = FEW; state.back = [...state.back.filter((k) => k !== id), id];
    past.push({ year: state.year, ...field });
    said();
  }
  function tellChange() {
    const lost = state.removed, w = lost && small(lost), y = Math.floor(state.year + 1e-6), years = y ? T(`${y} ${y === 1 ? 'year' : 'years'}`, `${y} tahun`) : T('less than 1 year', 'kurang dari 1 tahun');
    if (!state.year) return lost
      ? [T(`All ${w} ${lost === 'rice' ? 'is' : 'are'} gone.`, `Semua ${w} hilang.`), T('Everything else is as at the start. Press “Let 10 years pass”.', 'Yang lain masih seperti di awal. Tekan “Lewatkan 10 tahun”.')]
      : [T('The field is in balance.', 'Sawahnya seimbang.'), T('100 means: as many as at the start. Tap a kind in the picture to take it away, or choose it in the list.', '100 berarti: sebanyak di awal. Ketuk satu jenis di gambar untuk menghilangkannya, atau pilih di daftar.')];
    const now = Object.fromEntries(ORDER.map((k) => [k, points(field[k])])), list = (test) => ORDER.filter((k) => test(now[k])).map(small).join(', ');
    const more = list((v) => v >= 105), fewer = list((v) => v > 0 && v <= 95), none = list((v) => !v);
    const head = state.playing ? T(`${years} later`, `${years} kemudian`).replace(/^./, (c) => c.toUpperCase()) : !lost && !state.back.length ? T(`After ${years}`, `Setelah ${years}`)
      : state.back.length ? T(`After ${years}. Brought back: ${state.back.map(small).join(', ')}.`, `Setelah ${years}. Yang dikembalikan: ${state.back.map(small).join(', ')}.`) : T(`After ${years} without ${w}`, `Setelah ${years} tanpa ${w}`);
    if (state.playing) return [head, T('Watch the lines and the numbers.', 'Amati garis dan angkanya.')];
    const parts = [more && T(`More than at the start: ${more}.`, `Lebih banyak daripada di awal: ${more}.`), fewer && T(`Fewer: ${fewer}.`, `Lebih sedikit: ${fewer}.`), none && T(`Gone: ${none}.`, `Habis: ${none}.`)].filter(Boolean);
    const last = state.year >= LAST - 1e-6 ? T(` The calculation ends after ${LAST} years. Press “Start again”.`, ` Hitungannya berhenti setelah ${LAST} tahun. Tekan “Mulai lagi”.`) : '';
    return [head, (parts.join(' ') || T('All numbers are about the same as at the start.', 'Semua angka kira-kira sama seperti di awal.')) + last];
  }

  // ---- Under the picture
  const say = document.createElement('div'), sayMore = document.createElement('div'), sayBox = document.createElement('div');
  sayBox.setAttribute('role', 'status');
  sayBox.style.cssText = 'display:grid;gap:4px;min-height:4.4em;align-content:start';
  say.style.cssText = 'font-weight:700;font-size:var(--type-md)';
  sayBox.append(say, sayMore);
  const strip = document.createElement('div'), table = document.createElement('table'), note = document.createElement('div'), backs = document.createElement('div');
  table.style.cssText = 'width:100%;border-collapse:collapse;font-size:var(--type-sm)';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  backs.className = 'ctrl-row';
  note.textContent = T(
    'Not to scale: a grasshopper is much smaller than an eagle. Yellow arrows show the way of the energy, the dashed arrow shows nutrients. In a real rice field many more kinds live together, and each eats more kinds of food. The numbers come from a calculation with estimates; in a real field they are different.',
    'Tidak sesuai skala: belalang jauh lebih kecil daripada elang. Panah kuning menunjukkan arah energi, panah putus-putus menunjukkan zat hara. Di sawah sebenarnya hidup jauh lebih banyak jenis, dan makanan setiap jenis lebih beragam. Angkanya hasil hitungan dengan perkiraan; di sawah sebenarnya angkanya berbeda.',
  );

  /** Squares whose areas are the energy: 10,000 → 100 × 100, and a tenth of it each time. */
  function stripOf() {
    const x = [4, 118, 184, 244, 300], cells = state.path.map((id, i) => {
      const side = 100 / Math.sqrt(10) ** i, c = i ? x[i] + 26 : 54;
      return `<rect x="${(c - side / 2).toFixed(2)}" y="${(106 - side).toFixed(2)}" width="${side.toFixed(2)}" height="${side.toFixed(2)}" fill="#ff8a00"/><text x="${c}" y="122" text-anchor="middle" font-weight="700">${num(ENERGY / 10 ** i, 0)}</text><text x="${c}" y="138" text-anchor="middle" class="fw-name">${name(id)}</text>`;
    });
    const list = state.chains.map((c) => { const p = c.split('>'); return `<li>${p.map((k) => name(k)).join(' → ')}: <b>${num(ENERGY / 10 ** (p.length - 1), 0)}</b></li>`; });
    return `<svg viewBox="0 0 356 144" role="img" aria-label="${T('Squares show the energy at each step: ', 'Kotak menunjukkan energi di setiap langkah: ')}${state.path.map((id, i) => `${name(id)} ${num(ENERGY / 10 ** i, 0)}`).join(', ')}" style="width:100%;max-width:440px;display:block"><g font-size="12.5" fill="currentColor" font-family="${FONT}">${cells.join('')}</g></svg>
      <p style="margin:4px 0 0;font-size:var(--type-sm)">${T('The area of a square shows the energy. Rule of thumb: about a tenth goes on at each step.', 'Luas kotak menunjukkan banyaknya energi. Patokan kasar: sekitar sepersepuluh diteruskan di setiap langkah.')}</p>
      ${list.length ? `<p style="margin:var(--space-2) 0 0;font-weight:600">${T('Your food chains from the rice to the eagles:', 'Rantai makananmu dari padi sampai elang:')} ${list.length}</p><ul style="margin:0;padding-left:1.2em">${list.join('')}</ul>` : ''}`;
  }
  function tableOf() {
    const sep = narrow() ? ',<br>' : ', ', gap = narrow() ? ' ' : '\u00a0', val = (k) => `${small(k)}${gap}${points(field[k])}`, hunters = (k) => Object.keys(EATS).filter((h) => EATS[h][k]);
    const food = (k) => (k === 'rice' ? `${T('nutrients', 'zat hara')}${gap}${points(field.soil)}` : k === 'decomposer' ? `${T('dead remains', 'sisa makhluk hidup')}${gap}${points(field.litter)}` : Object.keys(EATS[k]).map(val).join(sep));
    const rows = ORDER.map((k) => [name(k), `${points(field[k])}${sign(points(field[k]))}`, food(k), hunters(k).map(val).join(sep) || '–']);
    const td = 'text-align:left;padding:5px 6px 5px 0;vertical-align:top;border-bottom:1px solid var(--color-border)';
    return `<tr>${[T('Kind', 'Jenis'), T('Now', 'Kini'), T('Lives on', 'Hidup dari'), T('Eaten by', 'Dimakan oleh')].map((h) => `<th scope="col" style="${td}">${h}</th>`).join('')}</tr>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td style="${td}${i === 1 ? ';font-weight:700;white-space:nowrap' : ''}">${c}</td>` : `<th scope="row" style="${td};font-weight:600">${c}</th>`)).join('')}</tr>`).join('')}`;
  }
  const set = (el, k, v) => { if (el[`_${k}`] !== v) { el[`_${k}`] = v; el[k] = v; } };

  function said() {
    dirty = true;
    const m = state.mode, words = m === 'change' && !state.hint ? tellChange() : talk;
    state.hint = false;
    sayBox.setAttribute('aria-live', state.playing ? 'off' : 'polite'); // the years are not read out one by one
    set(say, 'textContent', words[0]); set(sayMore, 'textContent', words[1]);
    count.hidden = m !== 'build'; count.textContent = T(`Arrows: ${state.arrows.size} of ${ARROWS.length}`, `Panah: ${state.arrows.size} dari ${ARROWS.length}`);
    strip.hidden = m !== 'energy'; table.style.display = chart.style.display = m === 'change' ? '' : 'none'; removeS.el.hidden = m !== 'change'; removeS.el.style.display = m === 'change' ? '' : 'none';
    if (m === 'energy') set(strip, 'innerHTML', stripOf());
    if (m === 'change') set(table, 'innerHTML', tableOf());
    showB.el.style.display = m === 'build' ? '' : 'none'; showB.el.disabled = state.arrows.size === ARROWS.length;
    stepB.el.style.display = m === 'energy' ? '' : 'none'; stepB.el.disabled = state.path.length < 2;
    playB.el.style.display = m === 'change' ? '' : 'none'; playB.el.disabled = !state.playing && state.year >= LAST - 1e-6;
    set(playB, 'label', state.playing ? T('Pause', 'Jeda') : state.until > state.year + 1e-6 ? T('Go on', 'Lanjutkan') : T('Let 10 years pass', 'Lewatkan 10 tahun'));
    // one button for each kind that is gone
    const gone = m === 'change' && state.year > 0 && !state.playing ? ORDER.filter((k) => !field[k]) : [];
    if (backs._gone !== gone.join()) {
      backs._gone = gone.join(); backs.textContent = '';
      for (const k of gone) { const b = button({ label: T(`Bring a few ${small(k)} back`, `Kembalikan beberapa ${small(k)}`).replace('a few rice', 'a little rice').replace('beberapa padi', 'sedikit padi'), onClick: () => { bringBack(k); playB.el.focus(); } }); b.el.style.minHeight = '40px'; backs.appendChild(b.el); }
    }
    backs.style.display = gone.length ? '' : 'none';
    for (const [id, b] of Object.entries(spots)) {
      const v = id === 'remains' ? null : points(field[id]);
      const label = m === 'build' ? `${name(id)}${state.from === id ? T(', chosen', ', dipilih') : ''}` : m === 'energy' ? name(id) : id === 'remains' ? name(id) : !v && state.year > 0 ? T(`${name(id)}: gone. Bring a few back`, `${name(id)}: habis. Kembalikan beberapa`) : `${name(id)} ${v}. ${state.removed === id ? T('Start again with them', 'Mulai lagi dengan jenis ini') : T('Start again without them', 'Mulai lagi tanpa jenis ini')}`;
      if (b.getAttribute('aria-label') !== label) b.setAttribute('aria-label', label);
      b.setAttribute('aria-pressed', String(m === 'build' ? state.from === id : m === 'energy' ? state.path.includes(id) : state.removed === id));
    }
    const arrows = ARROWS.filter(([a, b]) => m !== 'build' || state.arrows.has(key(a, b))).map(([a, b]) => `${name(a)} → ${name(b)}`).join('; ');
    const label = `${T('A rice field with frogs, eagles, rice, decomposers, rats, snakes, grasshoppers and dead remains. Arrows: ', 'Sawah dengan katak, elang, padi, pengurai, tikus, ular, belalang, dan sisa makhluk hidup. Panah: ')}${arrows || T('none yet', 'belum ada')}.${state.playing ? '' : ` ${words[0]} ${m === 'change' ? words[1] : ''}`}`;
    if (!state.playing && cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
    if (m === 'change' && !state.playing) cg.canvas.setAttribute('aria-label', `${T('Graph over the years. Now: ', 'Grafik selama beberapa tahun. Sekarang: ')}${ORDER.map((k) => `${name(k)} ${points(field[k])}`).join(', ')}`);
  }

  // ---- Controls
  const greet = () => { talk = state.mode === 'build' ? [T('Who eats whom? Tap what gets eaten, then the eater.', 'Siapa memakan siapa? Ketuk yang dimakan, lalu pemakannya.'), T('Every arrow starts at the food and ends at the one that lives on it. Tap a living thing to read about it.', 'Setiap panah berawal dari makanan dan berakhir pada yang memakannya. Ketuk makhluk hidup untuk membaca keterangannya.')] : talk; if (state.mode === 'energy') tellEnergy(); };
  const modeS = select({
    label: { en: 'What do you want to do?', id: 'Apa yang ingin kamu lakukan?' }, key: 'mode', value: 'build',
    options: [{ value: 'build', label: { en: '1. Build the web', id: '1. Susun jaringnya' } }, { value: 'energy', label: { en: '2. Follow the energy', id: '2. Ikuti energinya' } }, { value: 'change', label: { en: '3. Take one kind away', id: '3. Hilangkan satu jenis' } }],
    onChange: (v) => { state.mode = v; state.from = state.wrong = null; state.playing = false; greet(); said(); },
  });
  const removeS = select({
    label: { en: 'Take away', id: 'Hilangkan' }, key: 'remove', value: 'nobody',
    options: [{ value: 'nobody', label: { en: 'nobody', id: 'tidak ada' } }, ...['snake', 'rice', 'frog', 'eagle', 'hopper', 'decomposer', 'rat'].map((k) => ({ value: k, label: { en: KINDS[k].name.en.toLowerCase(), id: KINDS[k].name.id.toLowerCase() } }))],
    onChange: (v) => { if (state.mode !== 'change') { state.mode = 'change'; modeS.value = 'change'; } newField(v === 'nobody' ? null : v); said(); },
  });
  const count = document.createElement('div');
  count.style.fontWeight = '600';
  const showB = button({ label: { en: 'Show all arrows', id: 'Tampilkan semua panah' }, onClick: () => { state.arrows = new Set(WEB); state.from = state.wrong = null; talk = [T('These are all the arrows.', 'Inilah semua panahnya.'), T('Read some of them aloud: “Rats eat rice.” Then choose “2. Follow the energy” or “3. Take one kind away”.', 'Bacalah beberapa dengan lantang: “Tikus memakan padi.” Lalu pilih “2. Ikuti energinya” atau “3. Hilangkan satu jenis”.')]; said(); } });
  const stepB = button({ label: { en: 'One step back', id: 'Mundur satu langkah' }, onClick: () => { if (state.path.length > 1) state.path.pop(); tellEnergy(); said(); } });
  const playB = button({
    label: { en: 'Let 10 years pass', id: 'Lewatkan 10 tahun' }, primary: true,
    onClick: () => {
      if (state.playing) state.playing = false;
      else {
        if (state.until <= state.year + 1e-6) state.until = Math.min(LAST, Math.round(state.year / RUN) * RUN + RUN);
        state.playing = true;
        if (anim.reduceMotion) { while (state.playing) pass(0.1); }
      }
      said();
    },
  });
  const againB = button({
    label: { en: 'Start again', id: 'Mulai lagi' },
    onClick: () => {
      if (state.mode === 'build') { state.arrows.clear(); state.from = state.wrong = null; } else if (state.mode === 'energy') { state.path = ['rice']; state.chains = []; } else { removeS.value = 'nobody'; newField(null); }
      greet(); said();
    },
  });
  for (const b of [showB, stepB, playB, againB]) b.el.style.minHeight = '44px';
  removeS.el.style.maxWidth = '340px'; // it belongs to the button that lets time pass
  below.append(sayBox, count, removeS.el, row(playB, stepB, showB, againB), backs, strip, chart, table, note);
  // The main choice stands beside the picture; where there is no column beside it (phone, embedded page), it stands under it.
  const column = window.matchMedia('(min-width: 1024px)');
  const placeMode = () => {
    const beside = column.matches && !document.body.classList.contains('is-embed');
    if (beside) ctrlPanel.prepend(modeS.el); else below.insertBefore(modeS.el, removeS.el);
    ctrlPanel.style.display = beside ? '' : 'none';
  };
  placeMode();
  column.addEventListener('change', placeMode);

  /** Let some time pass in the field; a year ends exactly at a whole number of tenths. */
  let rest = 0;
  function pass(years) {
    rest += years;
    while (rest > 0.0499 && state.playing) {
      rest -= 0.05;
      step(field, 0.05);
      state.year = Math.round((state.year + 0.05) * 20) / 20;
      past.push({ year: state.year, ...field });
      if (state.year >= state.until - 1e-6) { state.playing = false; rest = 0; }
    }
  }

  const lab = labPanel({
    title: { en: 'Lab: a rice field without …', id: 'Lab: sawah tanpa …' },
    filename: 'food-web-data.csv',
    sheetRows: 5,
    graph: false,
    predict: {
      en: 'A farmer is afraid of snakes and drives all of them away. After 10 years: will there be more, fewer or just as many rats? And frogs, grasshoppers and rice? Say why you think so.',
      id: 'Seorang petani takut ular dan mengusir semuanya. Setelah 10 tahun: apakah tikus menjadi lebih banyak, lebih sedikit, atau sama? Bagaimana dengan katak, belalang, dan padi? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Choose “3. Take one kind away” and press Start again. Take nobody away. Press “Let 10 years pass” and wait, then press Record. In the table, – stands for nobody. 100 means: as many as at the start.', id: 'Pilih “3. Hilangkan satu jenis” dan tekan Mulai lagi. Jangan hilangkan apa pun. Tekan “Lewatkan 10 tahun” dan tunggu, lalu tekan Catat. Di tabel, – berarti tidak ada yang hilang. 100 berarti: sebanyak di awal.' },
      { en: 'Under “Take away” choose the snakes. Everything else starts at 100 again. Let 10 years pass and record.', id: 'Pada “Hilangkan” pilih ular. Yang lain mulai lagi dari 100. Lewatkan 10 tahun dan catat.' },
      { en: 'Do the same with the eagles, then with the frogs. Only one kind is missing each time.', id: 'Lakukan hal yang sama dengan elang, lalu dengan katak. Setiap kali hanya satu jenis yang tidak ada.' },
      { en: 'Circle every number that is 95 or lower. Follow the arrows in the picture and find out how the change got there.', id: 'Lingkari setiap angka yang 95 atau kurang. Ikuti panah di gambar dan cari tahu bagaimana perubahan itu sampai ke sana.' },
    ],
    columns: [
      { key: 'without', label: { en: 'Without', id: 'Tanpa' } },
      { key: 'rat', label: { en: 'Rats', id: 'Tikus' } },
      { key: 'frog', label: { en: 'Frogs', id: 'Katak' } },
      { key: 'rice', label: { en: 'Rice', id: 'Padi' } },
      { key: 'hopper', label: { en: 'Hoppers', id: 'Belalang' } },
    ],
    conclude: {
      en: 'The farmer wants more rice. Which animals should stay in the field? Use the numbers from at least two rows. Which number did you not expect, and which arrows explain it?',
      id: 'Petani ingin padinya banyak. Hewan mana yang sebaiknya tetap ada di sawah? Gunakan angka dari paling sedikit dua baris. Angka mana yang tidak kamu duga, dan panah mana yang menjelaskannya?',
    },
    source: () => {
      if (state.mode !== 'change') throw new Error(T('First choose “3. Take one kind away”.', 'Pilih dulu “3. Hilangkan satu jenis”.'));
      if (state.back.length) throw new Error(T('Some came back. Press Start again for this lab.', 'Ada yang sudah kembali. Tekan Mulai lagi untuk lab ini.'));
      if (state.playing || Math.abs(state.year - RUN) > 1e-6) throw new Error(state.year > RUN ? T('Press Start again: this lab needs exactly 10 years.', 'Tekan Mulai lagi: lab ini memerlukan tepat 10 tahun.') : T('Let 10 years pass first.', 'Lewatkan 10 tahun dulu.'));
      return { without: state.removed === 'hopper' ? T('hoppers', 'belalang') : state.removed ? small(state.removed) : '–', rat: points(field.rat), frog: points(field.frog), rice: points(field.rice), hopper: points(field.hopper) };
    },
  });
  ctrlPanel.appendChild(lab.el);
  if (window.innerWidth < 600) lab.el.querySelector('.lab-table').style.fontSize = '11px'; // so that the button that deletes a row is in sight on a phone

  const anim = loop((dt) => {
    if (state.playing) { pass(dt * SPEED); said(); }
    if (size !== cv.resizes) { size = cv.resizes; dirty = true; placeSpots(); }
    if (sizeG !== cg.resizes) { sizeG = cg.resizes; dirty = true; }
    if (!dirty) return;
    dirty = false;
    draw();
    if (state.mode === 'change') drawGraph();
  });
  newField(null);
  greet();
  said();
  anim.start();
  return () => { anim.stop(); column.removeEventListener('change', placeMode); cv.destroy(); cg.destroy(); };
}
