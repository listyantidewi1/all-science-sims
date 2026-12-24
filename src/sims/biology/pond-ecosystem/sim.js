import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { PARTS, ORDER, EATEN, COUNTED } from './data.js';
import { START, NORMAL, CELLS, STEP, pond, step, daylight } from './model.js';
import { SHEET, SHORE } from './sheet.js';
import lifeUrl from './life.webp';
import pondUrl from './pond.webp';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const WIDE = [830, 540], PHONE = [360, 540]; // the sheets the places below are given on
const METRE = 286; // one metre in the cut, on both sheets
const LEVEL = 194, FLOOR = 506; // the surface of the water and the bottom on both sheets
const MAX_DAYS = 360, MONTH = 30, FAST = 5, SLOW = 1.5; // days a second for a month, hours a second for one day
const DOTS = 6; // double balls drawn for 1 mg of oxygen per litre
const GASP = 3.2; // below this many mg/l small fish come up to the surface
/** Where the parts are: middle, foot, width; `label` = middle and top of the name, where it is not under the foot. */
const PLACES = {
  wide: {
    heron: { x: 64, foot: 184, w: 112 }, algae: { x: 224, lens: 288, r: 46 }, fleas: { x: 362, lens: 288, r: 46 }, oxygen: { x: 772, foot: 262, w: 84 },
    small: { x: 572, foot: 286, w: 66, rx: 92, ry: 30 }, big: { x: 494, foot: 424, w: 172, rx: 40 },
    stone: { x: 252, foot: 510, w: 104 }, bacteria: { x: 368, lens: 460, r: 38, label: 510 }, leaves: { x: 482, foot: 512, w: 112 }, snail: { x: 612, foot: 508, w: 78 }, plants: { x: 738, foot: 512, w: 128 },
  },
  phone: {
    heron: { x: 46, foot: 184, w: 90 }, algae: { x: 320, lens: 246, r: 33 }, fleas: { x: 228, lens: 246, r: 33 }, oxygen: { x: 318, foot: 347, w: 58 },
    small: { x: 122, foot: 290, w: 48, rx: 38, ry: 20 }, big: { x: 200, foot: 404, w: 122, rx: 20 },
    stone: { x: 38, foot: 336, w: 54 }, bacteria: { x: 42, lens: 468, r: 34, label: 511 }, leaves: { x: 138, foot: 512, w: 80 }, snail: { x: 226, foot: 508, w: 58 }, plants: { x: 308, foot: 512, w: 82 },
  },
};
const PRESETS = [
  { value: 'clean', label: { en: 'Nothing: a normal pond', id: 'Tidak ada: kolam biasa' }, set: {} },
  { value: 'nobig', label: { en: 'All snakeheads are gone', id: 'Semua ikan gabus hilang' }, set: {}, gone: 'big' },
  { value: 'cloudy', label: { en: 'Trees shade the pond', id: 'Pohon menaungi kolam' }, set: { sun: 20 } },
  { value: 'nofleas', label: { en: 'All water fleas are gone', id: 'Semua kutu air hilang' }, set: {}, gone: 'fleas' },
  { value: 'fert', label: { en: 'Fertiliser is washed in', id: 'Pupuk hanyut ke kolam' }, set: { fert: 2 } },
  { value: 'nosmall', label: { en: 'All small fish are gone', id: 'Semua ikan wader hilang' }, set: {}, gone: 'small' },
  { value: 'hot', label: { en: 'Hot weeks', id: 'Cuaca panas berminggu-minggu' }, set: { temp: 34 } },
  { value: 'own', label: { en: 'My own settings', id: 'Pengaturanku sendiri' } },
];
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = (v) => { const t = clamp(v); return t * t * (3 - 2 * t); };
const mixed = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`;

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const name = (k) => tr(PARTS[k].name), Name = (k) => name(k)[0].toUpperCase() + name(k).slice(1);
  const div = (css = '') => { const d = document.createElement('div'); d.style.cssText = css; return d; };
  const main = div(), picture = div('position:relative'), below = div('display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4)');
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const cv = createCanvas(picture, { aspect: (w) => (w < 600 ? PHONE[0] / PHONE[1] : WIDE[0] / WIDE[1]) });
  cv.canvas.setAttribute('role', 'img');

  const set = { ...NORMAL }, state = { picked: null, sorted: {}, wrong: null, arrows: false, run: null, tab: 'weeks', gone: null, note: '' };
  let p, past, day24, normalDay, low, before, now = 0, dirty = true, sizeP = -1, sizeG = -1, acc = 0;

  const pics = {};
  for (const [k, url] of Object.entries({ life: lifeUrl, pond: pondUrl })) {
    const img = new Image();
    img.onload = () => { pics[k] = img; dirty = true; };
    img.src = url;
  }

  // ---- The pond as numbers
  const shown = { algae: (v) => Math.round((v * CELLS) / 10) * 10, plants: (v) => Math.round(v), fleas: (v) => Math.round(v * 10), small: (v) => (v >= 100 ? Math.round(v / 10) * 10 : Math.round(v)), big: (v) => Math.round(v) };
  const trend = (k) => { const r = p[k] / START[k]; return r >= 1.15 ? ' ▲' : r <= 0.85 ? ' ▼' : ''; };
  /** Half an hour in the pond. */
  function tick() {
    before = p.oxygen;
    step(p, set);
    const hour = (p.day % 1) * 24;
    day24.push({ day: p.day, hour, oxygen: p.oxygen });
    while (day24[0].day < p.day - 1 + STEP / 2) day24.shift();
    low = day24.reduce((a, b) => (b.oxygen < a.oxygen ? b : a));
    if (Math.abs(hour - 8) < 1e-6) past.push({ ...p, low: low.oxygen });
  }
  function newPond(gone = null) {
    p = pond(); before = p.oxygen; past = []; day24 = []; acc = 0;
    // the day before the start, in the normal pond
    const q = { ...p, day: p.day - 1 };
    for (let i = 0; i < 48; i++) { step(q, NORMAL); day24.push({ day: q.day, hour: (q.day % 1 + 1) % 1 * 24, oxygen: q.oxygen }); }
    normalDay = day24.map((o) => ({ ...o })).sort((a, b) => a.hour - b.hour);
    low = day24.reduce((a, b) => (b.oxygen < a.oxygen ? b : a));
    state.gone = p.gone = gone; state.changed = false;
    past.push({ ...p, low: low.oxygen });
    if (gone) p[gone] = 0;
    state.run = null;
    dirty = true;
  }
  const dayNumber = () => Math.floor(p.day - 8 / 24 + 1e-6);
  const clock = (h) => { const m = Math.round(((h % 24) + 24) % 24 * 2) / 2 % 24; return `${String(Math.floor(m)).padStart(2, '0')}${T(':', '.')}${m % 1 ? '30' : '00'}`; };

  // ---- Where everything stands
  const narrow = () => cv.width < 600;
  const boxes = {};
  let F = 1; // units of the picture for 1 of the sheet
  const gasping = () => smooth((GASP - p.oxygen) / 1.1);
  function layout() {
    const phone = narrow(), at = PLACES[phone ? 'phone' : 'wide'];
    F = cv.width / (phone ? PHONE : WIDE)[0];
    const lab = phone ? 19 : Math.max(20, 22 * F);
    for (const [k, q] of Object.entries(at)) {
      const x = q.x * F, b = (boxes[k] = { x, q });
      if (q.lens) Object.assign(b, { w: 2 * q.r * F, top: (q.lens - q.r) * F, foot: (q.lens + q.r) * F });
      else { const s = SHEET[k === 'small' ? 'wader' : k === 'big' ? 'gabus' : k === 'plants' ? 'plants' : k === 'stone' ? 'stones' : k], w = q.w * F; Object.assign(b, { w, foot: q.foot * F, top: q.foot * F - (s ? (w * s.h) / s.w : 40 * F) }); }
      b.label = q.label ? q.label * F : b.foot + 4 * F;
      b.bottom = b.label + lab; b.lab = lab; b.half = Math.max(b.w / 2, 24);
    }
    const up = gasping(), s = boxes.small, move = up * (s.top - (LEVEL + 12) * F), g = boxes.big, pl = boxes.plants, tall = 1.45 * pl.w * clamp(Math.sqrt(p.plants / START.plants), 0.3, 1.2);
    for (const k of ['top', 'foot', 'label', 'bottom']) g[k] -= up * 40 * F; // short of oxygen: up to the surface
    // few fish swim close together; `reach` and `mid`: where an arrow meets the things that are drawn, not their boxes
    s.n = shown.small(p.small) ? clamp(Math.round(p.small / 100), 1, 14) : 0; s.spread = clamp(Math.sqrt(s.n) / 2.8, 0.42, 1); s.reach = (s.q.rx * 0.72 * s.spread + s.q.w * 0.42) * F;
    pl.top = pl.foot - tall; pl.mid = pl.foot - tall * 0.42; pl.reach = pl.w * 0.24;
    Object.assign(s, { half: (s.q.rx + 10) * F, top: s.top - s.q.ry * F - move, foot: s.foot + s.q.ry * F - move }); s.label = s.foot + 4 * F; s.bottom = s.label + lab;
    const h = daylight(hourNow()), hour = hourNow(), day = hour >= 6 && hour <= 18, a = day ? (hour - 6) / 12 : ((hour + 6) % 24) / 12;
    const x = (phone ? 118 + 200 * a : 170 + 590 * a) * F, y = (106 - 74 * (day ? h : Math.sin(Math.PI * a)) ** 0.6) * F;
    boxes.sun = { x, y, w: 40 * F, half: Math.max(48, 40 * F), top: y - 22 * F, foot: y + 20 * F, label: y + 22 * F, lab, bottom: y + 22 * F + lab, day };
  }
  const hourNow = () => ((state.run?.kind === 'month' ? 8 : ((p.day % 1) * 24 + (state.run?.kind === 'day' && !anim.reduceMotion ? clamp(acc / STEP) * 0.5 : 0))) % 24);
  const oxygenNow = () => (state.run?.kind === 'day' && !anim.reduceMotion ? before + (p.oxygen - before) * clamp(acc / STEP) : p.oxygen);

  // ---- Drawing
  function pill(ctx, text, x, y, h, { back = 'rgba(255,255,255,.93)', ink = '#14202e', from = 2 } = {}) {
    const px = narrow() ? 12 : Math.max(12, h * 0.6);
    y = Math.min(y, cv.height - h - 2);
    ctx.font = `700 ${px}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const w = ctx.measureText(text).width + px * 0.9, left = clamp(x - w / 2, from, cv.width - w - 2);
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(left, y, w, h, h / 2); ctx.fill();
    ctx.fillStyle = ink; ctx.fillText(text, left + w / 2, y + h / 2 + 0.5);
    ctx.textBaseline = 'alphabetic';
  }
  /** The sheet in the light of the hour: darker and bluer at night. Painted again only when the light has changed. */
  const lit = document.createElement('canvas');
  function lightSheet(light) {
    const f = pics.life, key = Math.round(light * 16) / 16;
    if (!f || lit._key === key) return;
    lit._key = key; lit.width = f.width; lit.height = f.height;
    const c = lit.getContext('2d'); c.drawImage(f, 0, 0);
    c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(12,20,52,${0.5 * (1 - key)})`; c.fillRect(0, 0, f.width, f.height);
  }
  /** A thing from the sheet; `flip` −1 … 1 turns it round, `tilt` in radians. */
  function sprite(ctx, id, x, foot, w, { flip = 1, tilt = 0, alpha = 1, over = false, tall = 1 } = {}) {
    const s = SHEET[id], h = ((w * s.h) / s.w) * tall;
    ctx.save(); ctx.translate(x, foot - h / 2); ctx.rotate(tilt * Math.sign(flip)); ctx.scale(Math.sign(flip) * Math.max(0.3, Math.abs(flip)), over ? -1 : 1); ctx.globalAlpha *= alpha;
    if (pics.life) ctx.drawImage(lit, s.x, s.y, s.w, s.h, -w / 2, -h / 2, w, h);
    else { ctx.fillStyle = s.plain; ctx.beginPath(); ctx.ellipse(0, 0, w / 2, h / 2, 0, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  /** The picture of the place in the light of the hour; its sky is open. Painted again only when the light has changed. */
  const placed = document.createElement('canvas');
  function ground(ctx, light) {
    const W = cv.width, H = cv.height, k = Math.min(2, window.devicePixelRatio || 1), key = `${W}x${H}x${k}x${Math.round(light * 60)}x${!!pics.pond}`;
    if (placed._key !== key) {
      placed._key = key; placed.width = Math.round(W * k); placed.height = Math.round(H * k);
      const c = placed.getContext('2d'); c.scale(k, k);
      if (pics.pond) { const f = pics.pond; c.drawImage(f, 0, 0, Math.min(f.width, (f.height * W) / H), f.height, 0, 0, W, H); }
      else { c.fillStyle = '#7d9a55'; c.fillRect(0, 104 * F, W, 60 * F); c.fillStyle = '#6b4c32'; c.fillRect(0, 150 * F, W, H); c.fillStyle = '#8fb3a6'; c.fillRect(48 * F, 130 * F, W, 64 * F); water(c); c.fill(); }
      c.globalCompositeOperation = 'source-atop'; c.fillStyle = `rgba(12,20,52,${(0.74 * (1 - light)).toFixed(3)})`; c.fillRect(0, 0, W, H);
    }
    ctx.drawImage(placed, 0, 0, W, H);
  }
  function water(ctx) { // the shape of the water in the cut: everything but the bank and the mud
    const W = cv.width; ctx.beginPath(); ctx.moveTo(W + 2, LEVEL * F);
    for (const [x, z] of SHORE) { const X = (x + 1.45) * METRE * F, Y = (LEVEL - z * METRE) * F; ctx.lineTo(X, Math.max(LEVEL * F, Y)); }
    ctx.lineTo(W + 2, FLOOR * F); ctx.closePath();
  }
  const shoreAt = (z) => { let x = -1.45; for (const [sx, sz] of SHORE) if (sz > z) x = Math.max(x, sx); return x; };
  function ball2(ctx, x, y, r, t) { // a double ball: one of the drawn oxygen particles
    ctx.fillStyle = 'rgba(232,248,255,.95)'; ctx.strokeStyle = 'rgba(14,60,96,.85)'; ctx.lineWidth = Math.max(0.8, 0.2 * r);
    for (const e of [-1, 1]) { ctx.beginPath(); ctx.arc(x + e * r * 0.85 * Math.cos(t), y + e * r * 0.85 * Math.sin(t), r, 0, 7); ctx.fill(); ctx.stroke(); }
  }
  function lens(ctx, k) {
    const b = boxes[k], q = b.q, x = b.x, y = q.lens * F, r = q.r * F, s = SHEET[k === 'fleas' ? 'flea' : k];
    const a = k === 'bacteria' ? -0.8 : 0.9, hx = x + Math.cos(a) * r, hy = y + Math.sin(a) * r;
    ctx.lineCap = 'round'; for (const [c, w] of [['#2b2119', 9], ['#7a5230', 5.5]]) { ctx.strokeStyle = c; ctx.lineWidth = w * F; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + Math.cos(a) * r * 0.5, hy + Math.sin(a) * r * 0.5); ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.clip();
    ctx.fillStyle = k === 'bacteria' ? '#6b4a30' : '#cfe0bd'; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    if (pics.life && !(k === 'fleas' && !shown.fleas(p.fleas))) ctx.drawImage(pics.life, s.x, s.y, s.w, s.h, x - r, y - r, 2 * r, 2 * r);
    if (pics.life && k === 'algae') { const more = p.algae / START.algae; ctx.globalCompositeOperation = 'darken'; for (const [least, turn] of [[2, 1.9], [6, 3.6], [12, 5.2]]) if (more > least) { ctx.save(); ctx.translate(x, y); ctx.rotate(turn); ctx.drawImage(pics.life, s.x, s.y, s.w, s.h, -r, -r, 2 * r, 2 * r); ctx.restore(); } ctx.globalCompositeOperation = 'source-over'; } // many algae: a crowded picture
    const g = ctx.createLinearGradient(x - r, y - r, x + r * 0.4, y + r * 0.6); g.addColorStop(0, 'rgba(255,255,255,.42)'); g.addColorStop(0.45, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
    for (const [c, w, d] of [['#1f2a33', 5, 0], ['#aebcc6', 2.4, 0], ['rgba(255,255,255,.8)', 1, -1]]) { ctx.strokeStyle = c; ctx.lineWidth = w * F; ctx.beginPath(); ctx.arc(x, y, r + (1 + d) * F, 0, 7); ctx.stroke(); }
  }
  const eatenNow = () => EATEN.filter((e) => !COUNTED.some((c) => e.includes(c.k) && !shown[c.k](p[c.k]))); // no arrow to or from a kind that is gone
  const mid = (b) => b.mid ?? (b.top + b.foot) / 2;
  function edge(b, tx, ty, gap) { // where the line from the middle of a thing to (tx, ty) leaves it; downwards it passes the name first
    const cy = mid(b), dx = tx - b.x, dy = ty - cy, L = Math.hypot(dx, dy) || 1, k = Math.min((b.reach ?? b.w / 2) / Math.abs(dx || 1e-6), (dy > 0 ? b.bottom - cy : cy - b.top) / Math.abs(dy || 1e-6)) + gap / L;
    return [b.x + dx * k, cy + dy * k];
  }
  function arrow(ctx, a, b) {
    const A = boxes[a], B = boxes[b], f = narrow() ? 0.8 : F, head = 14 * f;
    let P, Q, c;
    if (b === 'heron') { P = [A.x - (narrow() ? 0 : A.reach * 0.8), A.top + 4 * F]; Q = [B.x + B.w * 0.53, B.top + 15 * F]; c = narrow() ? [P[0] + 2 * F, Q[1] + 34 * F] : [Q[0] + 110 * F, Q[1] + 58 * F]; } // to its beak
    else if (a === 'snail' && b === 'big' && !narrow()) { P = [A.x - 14 * F, A.top - 2 * F]; Q = [B.x + 60 * F, B.foot - 2 * F]; c = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; } // beside the name
    else { P = edge(A, B.x, mid(B), 2); Q = edge(B, A.x, mid(A), 3); c = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2]; }
    const t = Math.atan2(Q[1] - c[1], Q[0] - c[0]), end = [Q[0] - Math.cos(t) * head * 0.8, Q[1] - Math.sin(t) * head * 0.8];
    ctx.save(); ctx.lineCap = ctx.lineJoin = 'round';
    const line = () => { ctx.beginPath(); ctx.moveTo(...P); ctx.quadraticCurveTo(...c, ...end); ctx.stroke(); };
    const tip = (g) => { ctx.beginPath(); ctx.moveTo(Q[0] + Math.cos(t) * g, Q[1] + Math.sin(t) * g); for (const s of [2.6, -2.6]) ctx.lineTo(Q[0] + Math.cos(t + s) * (head + g), Q[1] + Math.sin(t + s) * (head + g)); ctx.closePath(); ctx.fill(); };
    ctx.strokeStyle = ctx.fillStyle = 'rgba(24,18,6,.9)'; ctx.lineWidth = 7 * f; line(); tip(2.4);
    ctx.strokeStyle = ctx.fillStyle = '#ffc21a'; ctx.lineWidth = 3.8 * f; line(); tip(0);
    ctx.restore();
  }
  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height, hour = hourNow(), light = smooth((Math.sin((Math.PI * (hour - 6)) / 12) + 0.08) / 0.3), y0 = LEVEL * F, O = oxygenNow(), up = gasping(), still = anim.reduceMotion;
    layout();
    // 1. the place
    const s = boxes.sun, low1 = smooth((daylight(hour) - 0.02) / 0.25), dusk = s.day ? low1 * (1 - low1) * 4 : 0;
    { const g = ctx.createLinearGradient(0, 0, 0, 118 * F); g.addColorStop(0, mixed([10, 16, 44], [92, 156, 214], light)); g.addColorStop(1, mixed([34, 44, 86], [206, 230, 240], light)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
    if (dusk > 0) { const g = ctx.createLinearGradient(0, 0, 0, y0); g.addColorStop(0, 'rgba(255,140,60,0)'); g.addColorStop(0.7, `rgba(255,140,60,${0.6 * dusk})`); g.addColorStop(1, 'rgba(255,140,60,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, y0); }
    if (!s.day) { for (let i = 1; i < 46; i++) { ctx.fillStyle = `rgba(255,255,255,${0.35 + 0.5 * halton(i, 5)})`; ctx.beginPath(); ctx.arc(halton(i, 2) * W, halton(i, 3) * 84 * F, (0.5 + halton(i, 7)) * F, 0, 7); ctx.fill(); } }
    { // sun or moon
      const r = (s.day ? 15 : 12) * F, alpha = s.day ? clamp(0.25 + low1) : 1, g = ctx.createRadialGradient(s.x, s.y, r * 0.8, s.x, s.y, r * 4); g.addColorStop(0, s.day ? `rgba(255,236,150,${0.75 * alpha})` : 'rgba(220,230,255,.3)'); g.addColorStop(1, 'rgba(255,236,150,0)');
      ctx.fillStyle = g; ctx.fillRect(s.x - 4 * r, s.y - 4 * r, 8 * r, 8 * r); ctx.fillStyle = s.day ? `rgba(255,248,214,${alpha})` : '#eef1f8'; ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, 7); ctx.fill();
      if (!s.day) { ctx.fillStyle = 'rgba(150,160,185,.45)'; for (const [dx, dy, q] of [[-4, -3, 3], [3, 2, 4], [-2, 5, 2]]) { ctx.beginPath(); ctx.arc(s.x + dx * F, s.y + dy * F, q * F, 0, 7); ctx.fill(); } }
    }
    ground(ctx, light);
    // 2. the water: green with algae, rays of light, oxygen
    const green = 1 - Math.exp(-Math.max(0, p.algae - 6) / 95), sun = set.sun / 100;
    ctx.save(); water(ctx); ctx.clip();
    if (light > 0.02) for (let i = 0; i < 7; i++) { const x = (0.12 + 0.14 * i + (still ? 0 : 0.012 * Math.sin(now * 0.35 + i * 2))) * W, w = (16 + 14 * halton(i + 1, 3)) * F, g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, `rgba(255,252,214,${0.20 * light * sun})`); g.addColorStop(clamp(0.9 - 0.75 * green, 0.15), 'rgba(255,252,214,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + w, y0); ctx.lineTo(x + w * 2 + 60 * F, H); ctx.lineTo(x + 60 * F, H); ctx.fill(); }
    { const g = ctx.createLinearGradient(0, y0, 0, FLOOR * F), c = mixed([24, 40, 30], [74, 134, 38], 0.25 + 0.75 * light); const a = (v) => c.replace('rgb', 'rgba').replace(')', `,${v.toFixed(3)})`); g.addColorStop(0, a(0.62 * green)); g.addColorStop(1, a(0.94 * green)); ctx.fillStyle = g; ctx.fillRect(0, y0, W, H); }
    ctx.restore();
    const depth = (FLOOR - LEVEL) * F;
    for (let i = 1, n = Math.round(O * DOTS); i <= n; i++) {
      const y = y0 + (0.03 + 0.92 * halton(i, 3)) * depth, z = -(y / F - LEVEL) / METRE, from = (shoreAt(z) + 1.45) * METRE * F + 10 * F;
      const x = from + (W - from - 8 * F) * halton(i, 2) + (still ? 0 : 5 * F * Math.sin(now * 0.4 + i)), yy = y + (still ? 0 : 3 * F * Math.sin(now * 0.33 + i * 1.7));
      ball2(ctx, x, yy, 2.5 * F, i * 1.3);
    }
    { const b = boxes.oxygen, y = (b.top + b.foot) / 2; for (const [dx, dy, t] of [[-0.24, 0.1, 0.5], [0.22, 0.2, 2.2], [0.04, -0.24, 1.2]]) ball2(ctx, b.x + dx * b.w, y + dy * 36 * F, 5.5 * F, t); }
    // 3. what lives and lies there
    lightSheet(light);
    const base = (b, half) => { ctx.fillStyle = 'rgba(20,14,6,.30)'; ctx.beginPath(); ctx.ellipse(b.x, b.foot - 3 * F, half * b.w, 5 * F, 0, 0, 7); ctx.fill(); };
    const grown = clamp(Math.sqrt(p.plants / START.plants), 0.16, 1.2), pl = boxes.plants;
    sprite(ctx, 'plants', pl.x - pl.w * 0.20, pl.foot, pl.w * 0.72 * (0.6 + 0.4 * grown), { tall: grown * 0.86 / (0.6 + 0.4 * grown), flip: -1 }); sprite(ctx, 'plants', pl.x + pl.w * 0.16, pl.foot, pl.w * 0.78 * (0.6 + 0.4 * grown), { tall: grown / (0.6 + 0.4 * grown) });
    if (!narrow()) base(boxes.stone, 0.46); // on a phone it sits in the bank
    sprite(ctx, 'stones', boxes.stone.x, boxes.stone.foot, boxes.stone.w);
    base(boxes.leaves, 0.42); sprite(ctx, 'leaves', boxes.leaves.x, boxes.leaves.foot, boxes.leaves.w);
    base(boxes.snail, 0.42); sprite(ctx, 'snail', boxes.snail.x + (still ? 0 : 6 * F * Math.sin(now * 0.12)), boxes.snail.foot, boxes.snail.w, { flip: -1 });
    const swim = (x, rx, i, v) => { const t = (still ? 0 : now * v) + i * 2.4; return [x + rx * Math.sin(t), clamp(-Math.cos(t) * 8, -1, 1) || 1]; }; // seen from the side nearly all the time, a turn is short
    const g = boxes.big, many = shown.big(p.big) ? Math.max(1, Math.round(p.big / 4)) : 0;
    for (let i = many - 1; i >= 0; i--) { const [x, f] = swim(g.x + i * 26 * F, g.q.rx * F, i * 1.3 + 0.4, 0.16), y = g.foot - i * 26 * F; sprite(ctx, 'gabus', x, y, g.w * (i ? 0.72 : 1), { flip: f, alpha: i ? 0.92 : 1 }); }
    const f0 = boxes.small, n = f0.n;
    for (let i = 0; i < n; i++) {
      const hx = f0.x + (halton(i + 1, 2) * 2 - 1) * f0.q.rx * F * 0.72 * f0.spread, [x, f] = swim(hx, 0.28 * f0.q.rx * F, i, 0.35 + 0.1 * halton(i + 1, 5)), y = f0.foot - f0.q.ry * F + (halton(i + 1, 3) * 2 - 1) * f0.q.ry * F * f0.spread * (1 - 0.65 * up);
      sprite(ctx, 'wader', x, y, f0.w * (0.84 + 0.3 * halton(i + 2, 3)), { flip: f, tilt: 0.42 * up + (still ? 0 : 0.05 * Math.sin(now * 2 + i)) });
    }
    const dead = p.lost > 3 ? clamp(Math.ceil(p.lost / 45), 1, 6) : 0;
    for (let i = 0; i < dead; i++) sprite(ctx, 'wader', (narrow() ? 128 + 42 * i : 250 + 86 * i) * F, (LEVEL + 9) * F + (still ? 0 : 1.2 * F * Math.sin(now * 1.1 + i)), f0.w, { flip: i % 2 ? 1 : -1, over: true, alpha: 0.85 });
    if (green > 0.05) { ctx.save(); water(ctx); ctx.clip(); ctx.fillStyle = `rgba(74,134,38,${0.34 * green * (0.4 + 0.6 * light)})`; ctx.fillRect(0, y0, W, H); ctx.restore(); }
    // a branch gives the shade; on a phone the thick end of the branch is left out, so that the heron stays in sight
    if (sun < 0.98) { const w = W * (narrow() ? 1.9 : 1), b = SHEET.branch, h = (w * b.h) / b.w, drop = clamp((1 - sun) / 0.8); if (pics.life) ctx.drawImage(lit, b.x, b.y, b.w, b.h, narrow() ? -0.45 * W : 0, -h * (1 - 0.67 * drop), w, h); }
    sprite(ctx, 'heron', boxes.heron.x, boxes.heron.foot, boxes.heron.w, { flip: -1 }); // in front of the branch
    if (sun < 0.98) { ctx.fillStyle = `rgba(8,24,10,${0.34 * (1 - sun) * light})`; ctx.fillRect(0, 0, W, H); }
    for (const k of ['algae', 'fleas', 'bacteria']) lens(ctx, k);
    // 4. arrows and names
    for (const [a, b] of eatenNow()) if (state.arrows || state.picked === a || state.picked === b) arrow(ctx, a, b);
    for (const k of ORDER) {
      const b = boxes[k], counted = COUNTED.some((c) => c.k === k), on = state.picked === k; let text = k === 'sun' && !b.day ? T('no sunlight', 'tanpa cahaya matahari') : name(k), look = {};
      if (counted) { if (shown[k](p[k])) text += trend(k); else { text += T(': gone', ': habis'); look = { back: 'rgba(70,20,16,.94)', ink: '#fff' }; } }
      if (on) look = { back: '#1c3fd6', ink: '#fff' };
      if (k === 'sun') look.from = (narrow() ? 98 : 124) * F; // not on the heron
      pill(ctx, text, b.x, b.label, b.lab, look);
    }
  }

  // ---- The two graphs
  const chart = div();
  below.append(chart); // in the page first, so that it is measured only once
  const cg = createCanvas(chart, { aspect: (w) => w / (state.tab === 'day' ? 250 : 322) });
  cg.canvas.setAttribute('role', 'img');
  const write = (ctx, s, x, y, align = 'left', { color = '#14202e', bold = false, px = 12 } = {}) => { ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(s, x, y); };
  function drawWeeks(ctx, W, H) {
    const small = W < 600, l = small ? 122 : 178, r = W - (small ? 56 : 76), t0 = 30, h = 43, days = p.day - 8 / 24, end = Math.max(2 * MONTH, Math.ceil(days / MONTH - 1e-6) * MONTH), X = (d) => l + ((r - l) * d) / end;
    const rows = [...COUNTED.map((c) => ({ ...c, get: (q) => q[c.k], text: (v) => num(shown[c.k](v), 0), first: START[c.k] })), { k: 'low', name: { en: 'Oxygen', id: 'Oksigen' }, unit: { en: 'mg/L, lowest of the day', id: 'mg/L, terendah sehari' }, color: '#14202e', get: (q) => q.low, text: (v) => num(v, 1), first: past[0].low }];
    write(ctx, T('Start', 'Awal'), l - 6, 18, 'right', { bold: true, px: 11 }); write(ctx, T('Now', 'Kini'), W - 8, 18, 'right', { bold: true });
    rows.forEach((q, i) => {
      const top = t0 + i * h, foot = top + h - 9, now_ = { ...p, low: low.oxygen }, high = Math.max(q.first * 1.6, ...past.map(q.get), q.get(now_)) * 1.04, Y = (v) => foot - ((foot - top) * v) / high;
      ctx.fillStyle = i % 2 ? '#fffef9' : '#f2f1e6'; ctx.fillRect(0, top - 4, W, h);
      write(ctx, tr(q.name), 8, top + 13, 'left', { bold: true, color: q.color }); write(ctx, tr(q.unit), 8, top + 27, 'left', { px: small ? 10 : 11, color: '#4a5563' });
      ctx.strokeStyle = 'rgba(20,32,46,.45)'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(l, Y(q.first)); ctx.lineTo(r, Y(q.first)); ctx.stroke(); ctx.setLineDash([]); // as at the start
      ctx.beginPath(); ctx.moveTo(l, foot); for (const o of past) ctx.lineTo(X(o.day - 8 / 24), Y(q.get(o))); const lx = X(days), ly = Y(q.get(now_)); ctx.lineTo(lx, ly);
      ctx.strokeStyle = q.color; ctx.lineWidth = 2.4; ctx.lineJoin = 'round'; ctx.save(); ctx.beginPath(); past.forEach((o, j) => (j ? ctx.lineTo : ctx.moveTo).call(ctx, X(o.day - 8 / 24), Y(q.get(o)))); ctx.lineTo(lx, ly); ctx.stroke(); ctx.lineTo(lx, foot); ctx.lineTo(l, foot); ctx.globalAlpha = 0.16; ctx.fillStyle = q.color; ctx.fill(); ctx.restore();
      ctx.fillStyle = q.color; ctx.beginPath(); ctx.arc(lx, ly, 3.4, 0, 7); ctx.fill();
      write(ctx, q.text(q.first), l - 6, small ? top + 13 : Y(q.first) + 4, 'right', { px: 11 });
      write(ctx, q.text(q.get(now_)), W - 8, top + 20, 'right', { bold: true, px: 14, color: q.color });
    });
    const y = t0 + rows.length * h;
    ctx.strokeStyle = 'rgba(20,32,46,.6)'; ctx.beginPath(); ctx.moveTo(l, y - 4); ctx.lineTo(r, y - 4); ctx.stroke();
    for (let d = 0; d <= end; d += end > 240 ? 90 : end > 120 ? 60 : end > 60 ? 30 : small ? 20 : 10) { ctx.beginPath(); ctx.moveTo(X(d), y - 4); ctx.lineTo(X(d), y); ctx.stroke(); write(ctx, d === end ? T(`${d} days`, `${d} hari`) : String(d), X(d), y + 13, 'center'); }
  }
  function drawDay(ctx, W, H) {
    const l = 34, r = W - 12, t = 34, b = H - 26, top = 14, X = (h) => l + ((r - l) * ((h + 18) % 24)) / 24, Y = (v) => b - ((b - t) * v) / top; // the day runs from 6 to 6
    ctx.fillStyle = '#dfe4f2'; ctx.fillRect(X(18), t, r - X(18), b - t); ctx.fillStyle = 'rgba(214,60,40,.14)'; ctx.fillRect(l, Y(2.2), r - l, b - Y(2.2));
    write(ctx, T('Oxygen in the water (mg/L)', 'Oksigen di dalam air (mg/L)'), 8, 18, 'left', { bold: true });
    for (let v = 0; v <= top; v += 2) { ctx.strokeStyle = 'rgba(20,32,46,.14)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(l, Y(v)); ctx.lineTo(r, Y(v)); ctx.stroke(); write(ctx, String(v), l - 6, Y(v) + 4, 'right'); }
    for (const h of [6, 9, 12, 15, 18, 21, 24, 27, 30]) { const x = h === 30 ? r : X(h % 24); if (W < 600 && h % 6) continue; write(ctx, clock(h), clamp(x, l + 8, r - 14), b + 17, 'center'); }
    write(ctx, T('day', 'siang'), l + 6, t + 14); write(ctx, T('night', 'malam'), X(18) + 6, t + 14); write(ctx, T('here small fish suffocate', 'di sini ikan wader mati lemas'), l + 6, b - 6, 'left', { color: '#8c1d10', px: 11.5 });
    const trace = (list, color, w, dash) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.setLineDash(dash); ctx.lineJoin = 'round'; ctx.beginPath(); let last = -1; for (const o of list) { const x = X(o.hour); if (last < 0 || x < last) ctx.moveTo(x, Y(o.oxygen)); else ctx.lineTo(x, Y(o.oxygen)); last = x; } ctx.stroke(); ctx.setLineDash([]); };
    const byX = (a, c) => X(a.hour) - X(c.hour), cut = day24.at(-1);
    trace([...normalDay].sort(byX), '#0f7a5a', 2, [6, 5]);
    const run = day24.filter((o) => Math.floor(o.day - 0.25 + 1e-6) === Math.floor(cut.day - 0.25 + 1e-6)), old = day24.filter((o) => !run.includes(o));
    const h = hourNow();
    trace(old, 'rgba(28,63,214,.45)', 2.4, []); trace(state.run && run.length ? [...run, { hour: h, oxygen: oxygenNow() }] : run, '#1c3fd6', 3, []); ctx.fillStyle = '#1c3fd6'; ctx.beginPath(); ctx.arc(X(h), Y(oxygenNow()), 5, 0, 7); ctx.fill();
  }
  function drawGraph() { const ctx = cg.ctx, W = cg.width, H = cg.height; ctx.fillStyle = '#fffef9'; ctx.fillRect(0, 0, W, H); if (state.tab === 'day') drawDay(ctx, W, H); else drawWeeks(ctx, W, H); }

  // ---- Buttons over the parts: the same for finger, mouse and keyboard
  const spots = {};
  for (const k of ORDER) {
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'position:absolute;margin:0;padding:0;border:0;background:transparent;border-radius:12px;cursor:pointer;touch-action:pan-y pinch-zoom';
    b.addEventListener('click', () => { state.picked = state.picked === k ? null : k; state.wrong = null; said(); });
    picture.appendChild(b);
    spots[k] = b;
  }
  function placeSpots() {
    layout();
    for (const [k, b] of Object.entries(spots)) { const q = boxes[k]; Object.assign(b.style, { left: `${q.x - q.half}px`, top: `${q.top - 2}px`, width: `${2 * q.half}px`, height: `${q.bottom - q.top + 4}px` }); }
  }

  // ---- Under the picture
  const style = 'border:1px solid var(--color-border);border-radius:var(--radius-2);padding:var(--space-3)';
  const card = div(`${style};min-height:${window.innerWidth < 600 ? 0 : 128}px`), cardText = div(), judge = row(), verdict = div('font-weight:600'), status = div('display:grid;gap:4px'), clockLine = div('font-variant-numeric:tabular-nums'), now1 = document.createElement('strong'), now2 = document.createElement('span'), say = div();
  clockLine.append(now1, ' ', now2);
  verdict.setAttribute('role', 'status'); say.setAttribute('role', 'status');
  const answer = (alive) => button({ label: alive ? { en: 'Alive', id: 'Hidup' } : { en: 'Not alive', id: 'Tidak hidup' }, onClick: () => { const k = state.picked; if (!k) return; if (PARTS[k].alive === alive) { state.sorted[k] = true; state.wrong = null; } else state.wrong = k; said(); (state.sorted[k] ? spots[k] : judge.firstChild).focus?.({ preventScroll: true }); } });
  judge.append(answer(true).el, answer(false).el);
  card.append(cardText, judge, verdict);
  status.append(clockLine, say);
  const put = (el, html) => { if (el._html !== html) { el._html = html; el.innerHTML = html; } };
  const tell = (words) => { if (verdict.textContent !== words) verdict.textContent = words; }; // a screen reader reads every new text aloud
  const list = (ks) => ks.map(name).join(T(' and ', ' dan '));

  function cardWords() {
    const k = state.picked, done = Object.keys(state.sorted).length, alive = ORDER.filter((q) => PARTS[q].alive).length;
    judge.hidden = !k || !!state.sorted[k]; judge.style.display = judge.hidden ? 'none' : '';
    for (const b of judge.children) b.style.minHeight = '40px';
    if (!k) {
      put(cardText, `${narrow() ? '' : `<strong>${T('Look into the pond', 'Lihat ke dalam kolam')}</strong>`}<p style="margin:${narrow() ? 0 : 4}px 0 0">${T('Tap a part of the picture. Read about it, then decide: is it alive or not?', 'Ketuk salah satu bagian gambar. Baca keterangannya, lalu tentukan: hidup atau tidak hidup?')}</p>`);
      tell(done === ORDER.length ? T(`All ${done} parts are sorted: ${alive} are alive, ${done - alive} are not. Living parts are also called biotic, non-living parts abiotic.`, `Ke-${done} bagian sudah kamu kelompokkan: ${alive} hidup, ${done - alive} tidak hidup. Bagian yang hidup disebut juga biotik, yang tidak hidup abiotik.`) : done ? T(`Sorted: ${done} of ${ORDER.length}`, `Sudah dikelompokkan: ${done} dari ${ORDER.length}`) : '');
      return;
    }
    const food = EATEN.filter(([, b]) => b === k).map(([a]) => a), by = EATEN.filter(([a]) => a === k).map(([, b]) => b);
    const web = [food.length ? T(`Food in this picture: ${list(food)}.`, `Makanan di gambar ini: ${list(food)}.`) : '', by.length ? T(`Eaten here by: ${list(by)}.`, `Di sini dimakan oleh: ${list(by)}.`) : ''].filter(Boolean).join(' ');
    put(cardText, `<strong>${Name(k)}</strong><p style="margin:4px 0">${tr(PARTS[k].about)}${web ? ` ${web}` : ''}</p>${state.sorted[k] ? '' : `<p style="margin:0 0 6px;font-weight:600">${T('Alive or not alive?', 'Hidup atau tidak hidup?')}</p>`}`);
    tell(state.sorted[k] ? `${PARTS[k].alive ? T('Alive.', 'Hidup.') : T('Not alive.', 'Tidak hidup.')} ${tr(PARTS[k].why)} (${done === ORDER.length ? T(`All ${done} sorted: ${alive} alive, ${done - alive} not alive`, `Semua ${done} sudah dikelompokkan: ${alive} hidup, ${done - alive} tidak hidup`) : T(`${done} of ${ORDER.length} sorted`, `${done} dari ${ORDER.length} sudah dikelompokkan`)})` : state.wrong === k ? `${T('Think again.', 'Pikirkan lagi.')} ${tr(PARTS[k].why)}` : '');
  }
  function whatHappens() {
    const O = p.oxygen, kinds = COUNTED.filter((c) => !shown[c.k](p[c.k]) && c.k !== state.gone).map((c) => c.k);
    if (state.note) return state.note;
    if (kinds.includes('small')) return low.oxygen < 2.2 || past.some((q) => q.low < 2.2) ? T('The small fish are gone: before sunrise there was too little oxygen in the water. Snakeheads breathe air at the surface, but now they lack food.', 'Ikan wader sudah habis: menjelang matahari terbit oksigen di air terlalu sedikit. Ikan gabus dapat menghirup udara di permukaan, tetapi sekarang kekurangan makanan.') : T('The small fish are gone: they found too little food.', 'Ikan wader sudah habis: makanannya terlalu sedikit.');
    if (p.small && O < 2.2) return T('There is hardly any oxygen in the water. The small fish hang at the surface and gasp. Some of them suffocate.', 'Hampir tidak ada oksigen di dalam air. Ikan wader megap-megap di permukaan. Sebagian mati lemas.');
    if (p.small && O < GASP) return T('Little oxygen: the small fish come up. The water right under the surface has the most.', 'Oksigen sedikit: ikan wader naik ke permukaan. Air tepat di bawah permukaan paling banyak oksigennya.');
    if (state.run?.kind === 'day') return daylight(hourNow()) > 0.05 ? T('The sun shines: algae and water plants make oxygen. All living things use it up at the same time.', 'Matahari bersinar: alga dan tumbuhan air menghasilkan oksigen. Pada saat yang sama semua makhluk hidup memakainya.') : T('It is dark: nobody makes oxygen now, but all living things go on breathing.', 'Gelap: sekarang tidak ada yang menghasilkan oksigen, tetapi semua makhluk hidup tetap bernapas.');
    return '';
  }
  function said() {
    dirty = true;
    cardWords();
    const running = !!state.run && !state.run.paused, month = running && state.run.kind === 'month';
    const O = `\u00a0mg/L`, at = month ? '' : `, ${clock(hourNow())}`;
    now1.textContent = `${T('Day', 'Hari ke-')}${T(' ', '')}${dayNumber()}${at}${month ? '' : ` · ${T('oxygen', 'oksigen')} ${num(oxygenNow(), 1)}${O}`}.`;
    now2.textContent = `${T('Lowest in the last 24 hours:', 'Terendah dalam 24 jam terakhir:')} ${num(low.oxygen, 1)}${O}${month ? '' : ` ${T('at', 'pukul')}\u00a0${clock(low.hour)}`}.`;
    const over = !state.run && dayNumber() >= MAX_DAYS ? T('360 days are over. Press Start again for a new pond.', 'Sudah 360 hari. Tekan Mulai lagi untuk kolam baru.') : '', words = [whatHappens(), over].filter(Boolean).join(' '); if (say.textContent !== words) say.textContent = words;
    say.setAttribute('aria-live', month ? 'off' : 'polite');
    dayB.el.disabled = monthB.el.disabled = !!state.run; if (!state.run && dayNumber() >= MAX_DAYS) monthB.el.disabled = dayB.el.disabled = true;
    pauseB.el.disabled = !state.run; pauseB.label = state.run?.paused ? { en: 'Go on', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' };
    for (const b of [dayB, monthB, pauseB]) b.el.style.opacity = b.el.disabled ? '0.45' : '';
    for (const [k, b] of Object.entries(tabs)) { b.setAttribute('aria-pressed', String(state.tab === k)); b.classList.toggle('btn--primary', state.tab === k); }
    legend.style.display = state.tab === 'day' ? '' : 'none';
    for (const [k, b] of Object.entries(spots)) { const c = COUNTED.find((q) => q.k === k), label = `${Name(k)}${c ? `: ${num(shown[k](p[k]), 0)} ${tr(c.unit)}` : ''}`; if (!running && b.getAttribute('aria-label') !== label) b.setAttribute('aria-label', label); b.setAttribute('aria-pressed', String(state.picked === k)); }
    if (!running) {
      const label = `${T('A pond cut open like an aquarium: heron on the bank, water plants, snail, dead leaves and stone on the bottom, small fish and snakeheads in the water; magnifying glasses show algae, water fleas and bacteria.', 'Kolam yang dibelah seperti akuarium: burung blekok di tepi, tumbuhan air, keong, daun mati, dan batu di dasar, ikan wader dan ikan gabus di air; kaca pembesar menunjukkan alga, kutu air, dan bakteri.')} ${clockLine.textContent} ${COUNTED.map((c) => `${tr(c.name)} ${num(shown[c.k](p[c.k]), 0)} ${tr(c.unit)}`).join(', ')}.${state.arrows ? ` ${T('Arrows', 'Panah')}: ${eatenNow().map(([a, b]) => `${name(a)} → ${name(b)}`).join('; ')}.` : ''}`;
      if (cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
      cg.canvas.setAttribute('aria-label', state.tab === 'day' ? `${T('Graph of the oxygen during one day. Highest', 'Grafik oksigen selama satu hari. Tertinggi')} ${num(Math.max(...day24.map((o) => o.oxygen)), 1)} mg/L, ${T('lowest', 'terendah')} ${num(low.oxygen, 1)} mg/L ${T('at', 'pukul')} ${clock(low.hour)}` : `${T('Graphs over the days. Start and now: ', 'Grafik dari hari ke hari. Awal dan kini: ')}${COUNTED.map((c) => `${tr(c.name)} ${num(shown[c.k](START[c.k]), 0)}, ${num(shown[c.k](p[c.k]), 0)}`).join('; ')}`);
    }
  }

  // ---- Controls
  const settings = div('display:grid;gap:var(--space-3)');
  const presetS = select({
    label: { en: 'What changes in the pond?', id: 'Apa yang berubah di kolam?' }, key: 'preset', value: 'clean', options: PRESETS.map(({ value, label }) => ({ value, label })),
    onChange: (v) => {
      const q = PRESETS.find((o) => o.value === v);
      if (v === 'own') { state.note = T('Move the sliders. The pond goes on from today.', 'Geser pengaturnya. Kolam berlanjut dari hari ini.'); said(); return; }
      Object.assign(set, NORMAL, q.set); sunS.value = set.sun; fertS.value = set.fert; tempS.value = set.temp;
      newPond(q.gone); state.note = v === 'clean' ? T('A normal pond, day 0.', 'Kolam biasa, hari ke-0.') : T('A new pond, day 0. Now let some days pass.', 'Kolam baru, hari ke-0. Sekarang lewatkan beberapa hari.');
      said();
    },
  });
  const moved = (k) => (v) => { set[k] = v; if (p.day > 8 / 24 + 1e-6) state.changed = true; if (!state.gone) presetS.value = (p.day < 8 / 24 + 1e-6 && PRESETS.find((q) => q.set && !q.gone && Object.keys(NORMAL).every((n) => set[n] === (q.set[n] ?? NORMAL[n])))?.value) || 'own'; state.note = ''; said(); };
  const sunS = slider({ label: { en: 'Sunlight that reaches the pond', id: 'Cahaya matahari yang sampai ke kolam' }, key: 'sun', min: 10, max: 100, step: 10, value: NORMAL.sun, format: (v) => `${v} %`, onInput: moved('sun') });
  const fertS = slider({ label: { en: 'Fertiliser washed in each week', id: 'Pupuk yang hanyut tiap minggu' }, key: 'pollution', min: 0, max: 3, step: 0.5, value: NORMAL.fert, format: (v) => `${v} kg`, onInput: moved('fert') });
  const tempS = slider({ label: { en: 'Water temperature', id: 'Suhu air' }, key: 'temp', min: 22, max: 36, step: 1, value: NORMAL.temp, format: (v) => `${v} °C`, onInput: moved('temp') });
  const arrowsT = toggle({ label: { en: 'Show who eats whom', id: 'Tunjukkan siapa memakan siapa' }, key: 'arrows', value: false, onChange: (v) => { state.arrows = v; said(); } });
  settings.append(sunS.el, fertS.el, tempS.el);
  const go = (kind) => () => {
    state.note = ''; acc = 0; state.tab = kind === 'day' ? 'day' : 'weeks';
    state.run = { kind, left: kind === 'day' ? 48 : 48 * MONTH, wait: 0 };
    if (kind === 'month' && anim.reduceMotion) { while (state.run.left-- > 0) tick(); state.run = null; }
    fit(); said();
  };
  const dayB = button({ label: { en: '▶ One day and night', id: '▶ Satu hari satu malam' }, onClick: go('day') });
  const monthB = button({ label: { en: '▶ 30 days', id: '▶ 30 hari' }, primary: true, onClick: go('month') });
  const pauseB = button({ label: { en: 'Pause', id: 'Jeda' }, onClick: () => { if (state.run) state.run.paused = !state.run.paused; said(); } });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { presetS.apply('clean'); state.arrows = false; arrowsT.value = false; state.picked = null; state.wrong = null; state.sorted = {}; state.note = ''; state.tab = 'weeks'; fit(); said(); } });
  for (const b of [dayB, monthB, pauseB, againB]) b.el.style.minHeight = '44px';
  const tabs = {}, tabRow = row(), legend = div('font-size:var(--type-sm)');
  for (const [k, label] of [['weeks', { en: 'Day after day', id: 'Dari hari ke hari' }], ['day', { en: 'Oxygen in one day', id: 'Oksigen dalam sehari' }]]) { const b = button({ label, onClick: () => { state.tab = k; fit(); said(); } }); b.el.style.minHeight = '40px'; tabs[k] = b.el; tabRow.append(b.el); }
  legend.textContent = T('Thick blue line: this pond in the last 24 hours (paler: before the last sunrise). Green dashes: a normal pond.', 'Garis biru tebal: kolam ini dalam 24 jam terakhir (lebih pucat: sebelum matahari terbit terakhir). Garis hijau putus-putus: kolam biasa.');
  const note = div('font-size:var(--type-sm);color:var(--color-muted)');
  note.textContent = T(`The pond measures 20 m × 20 m; you see only a small piece of it. One fish drawn stands for 100 small fish or 4 snakeheads. Each double ball stands for oxygen: ${DOTS} of them for 1 mg in a litre. The small fish and the snail are drawn too large. In the magnifying glasses everything is drawn very much larger still: a water flea is about 1 mm long, and for most algae and bacteria you need a microscope. The numbers come from a simple model: a real pond changes in the same directions, but not with exactly these numbers.`, `Kolam ini berukuran 20 m × 20 m; yang terlihat hanya sebagian kecilnya. Satu ikan pada gambar mewakili 100 ikan wader atau 4 ikan gabus. Bola kembar kecil menggambarkan oksigen: ${DOTS} buah untuk 1 mg dalam satu liter. Ikan wader dan keong digambar terlalu besar. Isi kaca pembesar digambar jauh lebih besar lagi: panjang kutu air hanya sekitar 1 mm, dan untuk melihat kebanyakan alga dan bakteri diperlukan mikroskop. Angkanya berasal dari model sederhana: kolam sungguhan berubah ke arah yang sama, tetapi angkanya tidak persis seperti ini.`);
  const runRow = row(monthB, dayB, pauseB, againB);
  below.append(card, runRow, status, tabRow, chart, legend, note);
  // The settings stand beside the picture; where there is no column beside it (phone, embedded page), they stand under it.
  const column = window.matchMedia('(min-width: 1024px)');
  const placeSettings = () => {
    const beside = column.matches && !document.body.classList.contains('is-embed');
    if (beside) { ctrlPanel.prepend(presetS.el, settings, arrowsT.el); status.prepend(clockLine); } else { below.prepend(clockLine); // time and oxygen in sight together with the picture
      below.insertBefore(arrowsT.el, card); below.insertBefore(presetS.el, runRow); below.insertBefore(settings, runRow); }
    ctrlPanel.style.display = beside ? '' : 'none';
  };
  placeSettings();
  column.addEventListener('change', placeSettings);
  /** The two graphs have different heights: let the canvas measure itself again. */
  function fit() { chart.style.paddingBottom = chart.style.paddingBottom === '0px' ? '0.1px' : '0px'; const w = chart.clientWidth; if (!w) return; chart.style.width = `${w - 1}px`; requestAnimationFrame(() => { chart.style.width = ''; dirty = true; }); }

  const lab = labPanel({
    title: { en: 'Lab: fertiliser in the pond', id: 'Lab: pupuk di kolam' },
    filename: 'pond-ecosystem-data.csv',
    sheetRows: 5,
    graph: { x: 'fert', y: 'fish' },
    predict: {
      en: 'Rain washes fertiliser from a rice field into the pond, every week for two months. Fertiliser makes algae grow. How many small fish will live in the pond after that: more, just as many, or fewer? Is a little fertiliser different from a lot? Say why you think so.',
      id: 'Selama dua bulan, setiap minggu hujan menghanyutkan pupuk dari sawah ke kolam. Pupuk membuat alga tumbuh. Setelah itu, apakah ikan wader di kolam menjadi lebih banyak, tetap, atau lebih sedikit? Apakah sedikit pupuk berbeda dengan banyak pupuk? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Press Start again. Leave the fertiliser at 0 kg. Press “30 days” twice, so that 60 days pass, then press Record.', id: 'Tekan Mulai lagi. Biarkan pupuk tetap 0 kg. Tekan “30 hari” dua kali supaya lewat 60 hari, lalu tekan Catat.' },
      { en: 'Press Start again and set the fertiliser to 0.5 kg. Let 60 days pass and record.', id: 'Tekan Mulai lagi dan atur pupuk ke 0,5 kg. Lewatkan 60 hari lalu catat.' },
      { en: 'Do the same with 1 kg, 2 kg and 3 kg. Change nothing else.', id: 'Lakukan hal yang sama dengan 1 kg, 2 kg, dan 3 kg. Jangan ubah yang lain.' },
      { en: 'After the last record press “One day and night”. Watch the fish and the oxygen graph.', id: 'Setelah catatan terakhir tekan “Satu hari satu malam”. Amati ikan dan grafik oksigennya.' },
    ],
    columns: [
      { key: 'fert', label: { en: 'Fertiliser (kg)', id: 'Pupuk (kg)' }, format: (v) => v.toFixed(1) },
      { key: 'cells', label: { en: 'Algae in a drop', id: 'Alga setetes' } },
      { key: 'low', label: { en: 'Lowest oxygen (mg/L)', id: 'Oksigen terendah (mg/L)' }, format: (v) => v.toFixed(1) },
      { key: 'fish', label: { en: 'Small fish', id: 'Ikan wader' } },
    ],
    conclude: {
      en: 'What does a little fertiliser do to the small fish, and what does a lot do? Use numbers from at least three rows. At what time of day is the danger greatest, and why?',
      id: 'Apa pengaruh sedikit pupuk dan banyak pupuk pada ikan wader? Gunakan angka dari paling sedikit tiga baris. Pukul berapa bahayanya paling besar, dan mengapa?',
    },
    source: () => {
      if (state.gone || set.sun !== NORMAL.sun || set.temp !== NORMAL.temp) throw new Error(T('Only the fertiliser may change here. Press Start again.', 'Hanya pupuk yang boleh berubah. Tekan Mulai lagi.'));
      if (state.run || Math.abs(p.day - 8 / 24 - 2 * MONTH) > 0.01) throw new Error(dayNumber() >= 2 * MONTH && !state.run ? T('It must be exactly 60 days. Press Start again.', 'Harus tepat 60 hari. Tekan Mulai lagi.') : T('Let 60 days pass first: “30 days” twice.', 'Lewatkan 60 hari dulu: “30 hari” dua kali.'));
      if (state.changed) throw new Error(T('Start again and set the fertiliser on day 0.', 'Tekan Mulai lagi dan atur pupuk pada hari ke-0.'));
      return { fert: set.fert, cells: shown.algae(p.algae), low: Math.round(low.oxygen * 10) / 10, fish: shown.small(p.small) };
    },
  });
  ctrlPanel.appendChild(lab.el);
  if (window.innerWidth < 600) { const t = lab.el.querySelector('.lab-table'); t.style.fontSize = '11px'; for (const th of t.querySelectorAll('th')) th.style.whiteSpace = 'normal'; } // the whole table is in sight on a phone

  let clockAt = 0; // the runs follow the clock, so that a slow computer shows fewer pictures and not a slower pond
  const anim = loop((_, t) => {
    const at = performance.now(), dt = Math.min(0.3, (at - (clockAt || at)) / 1000);
    clockAt = at; now = t;
    const r = state.run;
    if (r && !r.paused) {
      if (r.kind === 'month') { acc += dt * FAST; while (acc >= STEP && r.left > 0) { acc -= STEP; tick(); r.left--; } }
      else if (anim.reduceMotion) { r.wait += dt; if (r.wait > 0.7) { r.wait = 0; for (let i = 0; i < 6 && r.left > 0; i++) { tick(); r.left--; } } }
      else { acc += (dt * SLOW) / 24; while (acc >= STEP && r.left > 0) { acc -= STEP; tick(); r.left--; } }
      if (r.left <= 0) { state.run = null; acc = 0; }
      said();
    }
    if (sizeP !== cv.resizes) { sizeP = cv.resizes; dirty = true; }
    if (sizeG !== cg.resizes) { sizeG = cg.resizes; dirty = true; }
    if (!anim.reduceMotion || dirty) { draw(); if (dirty) placeSpots(); }
    if (dirty) drawGraph();
    dirty = false;
  });
  newPond();
  said();
  anim.start();
  return () => { anim.stop(); column.removeEventListener('change', placeSettings); cv.destroy(); cg.destroy(); };
}
