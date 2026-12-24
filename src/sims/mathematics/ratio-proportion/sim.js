import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { get as storeGet, set as storeSet } from '../../../lib/store.js';
import { getLocale, tr } from '../../../i18n/index.js';
import { MAX, RECIPES, ORDERS, colour, compare, share } from './model.js';
// All pictures were rendered with Blender for this sim.
import thingsUrl from './things.webp';
import tableUrl from './table.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const POUR = 1.1, STIR = 0.7, SHOW = 0.8, END = POUR + STIR + SHOW; // seconds of the three parts of mixing

// place of every picture in things.webp: x, y, width, height
const PIC = { 'c-blue': [0, 0, 104, 119], 'c-yellow': [108, 0, 104, 119], 'c-syrup': [216, 0, 104, 119], 'c-water': [324, 0, 104, 119], 'c-empty': [432, 0, 104, 119], jar: [0, 124, 209, 378], tumbler: [214, 124, 130, 218], brush: [350, 124, 193, 224], board: [0, 514, 497, 288] };
const MODES = {
  paint: { a: { en: 'blue', id: 'biru' }, b: { en: 'yellow', id: 'kuning' }, cupA: 'blue', cupB: 'yellow', all: { en: 'paint', id: 'cat' }, colA: '#2f5fc4', colB: '#f7cf2e', more: { en: 'bluer', id: 'lebih biru' }, less: { en: 'yellower', id: 'lebih kuning' } },
  juice: { a: { en: 'syrup', id: 'sirup' }, b: { en: 'water', id: 'air' }, cupA: 'syrup', cupB: 'water', all: { en: 'juice', id: 'minuman' }, colA: '#ee7a12', colB: '#bfe3f2', more: { en: 'stronger', id: 'lebih pekat' }, less: { en: 'weaker', id: 'lebih encer' } },
};
const rgb = (c, k = 1, a = 1) => `rgba(${c.map((v) => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k)))).join(',')},${a})`;
const cups = (n) => T(n === 1 ? '1 cup' : `${n} cups`, `${n} gelas`);

export function mount(rootEl) {
  const main = document.createElement('div'), picture = document.createElement('div'), below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4) var(--space-4)';
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const START = { mode: 'paint', ra: 1, rb: 3, a: 1, b: 3, help: 'bars', equal: false };
  const st = { ...START };
  let t = -1, order = null, note = '', stretch = 0, dirty = true; // t = seconds since "Mix", -1 = the cups are still full
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const M = () => MODES[st.mode], total = () => st.a + st.b, done = () => t >= END;
  const recipeColour = () => colour(st.mode, share(st.ra, st.rb)), myColour = () => colour(st.mode, share(st.a, st.b));
  const same = () => compare(st.a, st.b, st.ra, st.rb);

  // Until the pictures are there, and if they fail, plain shapes are drawn.
  const pics = {};
  for (const [name, url] of Object.entries({ things: thingsUrl, table: tableUrl })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = url;
  }

  // ---- Layout. s = pixels for one centimetre; cups and jar have the same scale, so the jar really holds what the cups held.
  function layout(W) {
    if (W >= 600) {
      const s = Math.min(9, W / 96), sceneH = Math.round(s * 34), step = s * 4.95, bw = Math.min(s * 34, W * 0.37);
      return { W, big: true, s, sceneH, step, ga: [s * 3.6, s * 13.4], gb: [s * 3.6, s * 29.8], rise: s * 5.9, tagA: [s * 1.2, s * 14.3], tagB: [s * 1.2, Math.min(s * 30.7, sceneH - 25)], jar: [W * 0.462, s * 27.8], bw, board: [W - bw - s * 2, s * 5.5], help: sceneH, helpH: 132, H: sceneH + 132 };
    }
    const s = W / 63, sceneH = Math.round(s * 46.4), step = s * 4.85, bw = W * 0.66;
    return { W, big: false, s, sceneH, step, ga: [s * 3.4, s * 41.2], gb: [W - s * 3.4 - step * 5, s * 41.2], rise: s * 5.6, tagA: [s * 1, s * 42.2], tagB: [W - s * 3.4 - step * 5 - s * 2.4, s * 42.2], jar: [s * 8.6, s * 22.6], bw, board: [W - bw - s * 1.4, s * 1.4], help: sceneH, helpH: 128, H: sceneH + 128 };
  }
  const cv = createCanvas(picture, { aspect: (w) => w / layout(w).H });
  cv.canvas.setAttribute('role', 'img');
  let L = layout(600);

  const write = (ctx, text, x, y, px, { align = 'center', color = '#0f172a', bold = true } = {}) => { ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`; ctx.textAlign = align; ctx.fillStyle = color; ctx.fillText(text, x, y); };
  /** Words on a dark plate, so that they can be read on wood, too. x = left, middle or right end of the plate. */
  function tag(ctx, text, x, y, { align = 'left', px = L.big ? 14 : 12.5, dot = null } = {}) {
    ctx.font = `700 ${px}px ${FONT}`;
    const w = ctx.measureText(text).width + (dot ? px * 1.35 : 0) + px, h = px * 1.6, l = align === 'left' ? x : align === 'right' ? x - w : x - w / 2;
    ctx.fillStyle = 'rgba(15,23,42,0.88)'; ctx.beginPath(); ctx.roundRect(l, y, w, h, 6); ctx.fill();
    if (dot) { ctx.fillStyle = dot; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(l + px * 0.95, y + h / 2, px * 0.42, 0, 7); ctx.fill(); ctx.stroke(); }
    ctx.textAlign = 'left'; ctx.fillStyle = '#fff'; ctx.fillText(text, l + px / 2 + (dot ? px * 1.35 : 0), y + px * 1.16);
    return w;
  }
  function put(ctx, name, x, y, w) {
    if (!pics.things) return false;
    const [sx, sy, sw, sh] = PIC[name];
    ctx.drawImage(pics.things, sx, sy, sw, sh, x, y, w, (w * sh) / sw);
    return true;
  }
  const shadow = (ctx, x, y, rx, ry, a = 0.42) => { ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); const g = ctx.createRadialGradient(0, 0, rx * 0.55, 0, 0, rx); g.addColorStop(0, `rgba(20,10,4,${a})`); g.addColorStop(1, 'rgba(20,10,4,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore(); };

  // ---- One measuring cup, foot in the middle at x, y
  function drawCup(ctx, kind, x, y) {
    const s = L.s, w = s * 5.8;
    shadow(ctx, x + s * 0.5, y + s * 0.15, s * 3.1, s * 1.4);
    if (put(ctx, `c-${kind}`, x - w / 2, y - (w * 119 / 104) * 0.803, w)) return;
    ctx.fillStyle = { blue: '#2f5fc4', yellow: '#f7cf2e', syrup: '#ee7a12', water: '#bfe3f2', empty: 'rgba(255,255,255,0.25)' }[kind]; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x - s * 2.4, y - s * 3.9); ctx.lineTo(x + s * 2.4, y - s * 3.9); ctx.lineTo(x + s * 1.9, y); ctx.lineTo(x - s * 1.9, y); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  /** Twelve places in two rows; the first six stand in front. The full ones are emptied from the back. */
  function drawCups(ctx, n, kind, [x0, y0], poured) {
    for (let r = 1; r >= 0; r--) for (let i = 0; i < 6; i++) { const k = r * 6 + i; if (k < n) drawCup(ctx, k >= n - poured ? 'empty' : kind, x0 + i * L.step, y0 - r * L.rise); }
  }

  // ---- Clear vessel with something in it: jar (inside radius 5 cm) or glass (3 cm). layers: [[height in cm, colour], …] from below
  const JAR = { name: 'jar', w: 11.6, fx: 0.5, fy: 0.8762, r: 5, px: [209, 378], h: 17.2 }, GLASS = { name: 'tumbler', w: 7.2, fx: 0.5, fy: 0.8762, r: 3, px: [130, 218], h: 9.6 };
  const FLAT = 0.4226, TALL = 0.9063;                    // seen from 25 degrees above: how flat a circle looks, how tall a height
  function drawVessel(ctx, V, x, y, s, layers) {
    const r = V.r * s, ry = r * FLAT;
    shadow(ctx, x + s * 0.8, y + s * 0.2, (V.r + 1.4) * s, (V.r + 1.4) * s * 0.45, 0.5);
    const w = V.w * s, glass = (a) => { ctx.globalAlpha = a; const ok = put(ctx, V.name, x - w / 2, y - ((w * V.px[1]) / V.px[0]) * V.fy, w); ctx.globalAlpha = 1; return ok; }, full = layers.some(([h]) => h > 0.01);
    const seen = glass(1);                               // the glass once behind and once, only faintly, in front of what is in it
    let low = y - 0.35 * TALL * s;
    for (const [h, c, clear] of layers) {
      if (h <= 0.01) continue;
      const top = low - h * TALL * s, g = ctx.createLinearGradient(x - r, 0, x + r, 0), a = clear ? 0.93 : 1;
      g.addColorStop(0, rgb(c, 0.72, a)); g.addColorStop(0.16, rgb(c, 0.96, a)); g.addColorStop(0.3, rgb(c, 1.12, a)); g.addColorStop(0.5, rgb(c, 1, a)); g.addColorStop(0.84, rgb(c, 0.9, a)); g.addColorStop(1, rgb(c, 0.64, a));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - r, top); ctx.lineTo(x - r, low); ctx.ellipse(x, low, r, ry, 0, Math.PI, 0, true); ctx.lineTo(x + r, top); ctx.closePath(); ctx.fill();
      ctx.fillStyle = rgb(c, 1.18, a); ctx.beginPath(); ctx.ellipse(x, top, r, ry, 0, 0, 7); ctx.fill(); ctx.strokeStyle = rgb(c, 0.75, 0.6); ctx.lineWidth = 1; ctx.stroke();
      low = top;
    }
    if (seen) { if (full) glass(0.42); } else { ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(x, y - V.h * TALL * s, r, ry, 0, 0, 7); ctx.moveTo(x - r, y - V.h * TALL * s); ctx.lineTo(x - r, y); ctx.ellipse(x, y, r, ry, 0, Math.PI, 0, true); ctx.lineTo(x + r, y - V.h * TALL * s); ctx.stroke(); }
  }
  const HIGH = 0.65;                                     // a cup of 51 cubic centimetres stands 0.65 cm high in the jar

  function drawJar(ctx) {
    const [x, y] = L.jar, p = Math.max(0, Math.min(1, t / POUR)), n = total() * p, inA = Math.min(st.a, n), inB = Math.max(0, n - st.a), k = Math.max(0, Math.min(1, (t - POUR) / STIR));
    const A = colour(st.mode, 1), B = colour(st.mode, 0), mix = myColour(), to = (c) => c.map((v, i) => v + (mix[i] - v) * k), clear = st.mode === 'juice';
    drawVessel(ctx, JAR, x, y, L.s, t < 0 ? [] : k >= 1 ? [[total() * HIGH, mix, clear]] : [[inA * HIGH, to(A), clear], [inB * HIGH, to(B), clear]]);
    if (k > 0 && k < 1) {                                // a stirring stick
      const q = Math.sin(k * 22) * L.s * 2.6, top = y - L.s * 21; ctx.strokeStyle = '#7c4a21'; ctx.lineWidth = L.s * 0.9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + q * 0.2 + L.s * 1.5, top); ctx.lineTo(x + q, y - total() * HIGH * TALL * L.s - L.s * 0.2); ctx.stroke(); ctx.strokeStyle = '#c08a52'; ctx.lineWidth = L.s * 0.55; ctx.stroke(); ctx.lineCap = 'butt';
    }
    if (t >= POUR) tag(ctx, cups(total()), x, L.big ? Math.min(y + L.s * 2.5, L.sceneH - 25) : y + L.s * 2.2, { align: 'center' });
  }

  // ---- The comparison: two halves of a painted board, or two glasses that stand side by side
  function drawCompare(ctx) {
    const [x, y] = L.board, w = L.bw, h = (w * 288) / 497, p = Math.max(0, Math.min(1, (t - POUR - STIR) / SHOW)), left = `${T('Recipe', 'Resep')} ${st.ra} : ${st.rb}`, right = `${T('Yours', 'Milikmu')} ${st.a} : ${st.b}`;
    let ty;
    if (st.mode === 'paint') {
      const mid = Math.round(x + w / 2), x0 = x + w * 0.062, x1 = x + w * 0.938, y0 = y + h * 0.112, y1 = y + h * 0.896;
      ctx.fillStyle = 'rgba(20,10,4,0.35)'; ctx.beginPath(); ctx.roundRect(x + w * 0.02, y + h * 0.05, w * 0.975, h * 0.95, 6); ctx.fill();
      if (!put(ctx, 'board', x, y, w)) { ctx.fillStyle = '#c98f56'; ctx.fillRect(x, y, w, h); ctx.fillStyle = '#fff'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0); }
      ctx.save(); ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = rgb(recipeColour()); ctx.fillRect(x0, y0, (p >= 1 && same() === 0 ? x1 : mid) - x0, y1 - y0); // the same colour: one piece, without a seam
      const rows = 5, rh = (y1 - y0) / rows; let tip = null;
      ctx.fillStyle = rgb(myColour());
      if (p >= 1) { if (same() !== 0) ctx.fillRect(mid, y0, x1 - mid, y1 - y0); }
      else for (let i = 0; i < rows; i++) { const q = Math.max(0, Math.min(1, p * rows - i)), l = (x1 - mid) * q; if (q > 0) { ctx.fillRect(mid, y0 + i * rh, l, rh + 0.5); tip = [mid + l, y0 + (i + 0.6) * rh]; } }
      ctx.restore();
      if (tip && p < 1) { const bs = w / 27.6, bw = 13.8 * bs; put(ctx, 'brush', tip[0] - bw * 0.1159, tip[1] - ((bw * 224) / 193) * 0.925, bw); }
      if (t < 0) write(ctx, '?', x + w * 0.72, y + h * 0.6, h * 0.34, { color: '#94a3b8' });
      ty = y + h + L.s * 0.6;
      tag(ctx, left, mid - 4, ty, { align: 'right' }); tag(ctx, right, mid + 4, ty);
      return;
    }
    const g = w / 20.5, gx = x + w / 2, gy = y + h * 0.9, card = h * 1.02, full = 7.6;   // white card behind, so that the colours can be compared
    ctx.fillStyle = 'rgba(20,10,4,0.35)'; ctx.fillRect(x + w * 0.05, y + 5, w * 0.93, card * 0.86); ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1; ctx.beginPath(); ctx.rect(x + w * 0.03, y, w * 0.94, card * 0.86); ctx.fill(); ctx.stroke();
    drawVessel(ctx, GLASS, gx - g * 3.25, gy, g, [[full, recipeColour(), true]]); drawVessel(ctx, GLASS, gx + g * 3.25, gy, g, [[full * p, myColour(), true]]);
    if (t < 0) write(ctx, '?', gx + g * 3.25, y + h * 0.66, h * 0.3, { color: '#94a3b8' });
    ty = y + h + L.s * 0.6;
    tag(ctx, left, gx - 4, ty, { align: 'right' }); tag(ctx, right, gx + 4, ty);
  }

  function drawScene(ctx) {
    const { W, sceneH: H } = L;
    if (pics.table) { const img = pics.table, k = Math.max(W / img.width, H / img.height), w = W / k, h = H / k; ctx.drawImage(img, (img.width - w) / 2, L.big ? 0 : img.height - h, w, h, 0, 0, W, H); } else { ctx.fillStyle = '#e7e2d8'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#8a5a3a'; ctx.fillRect(0, H * 0.17, W, H); }
    const p = t < 0 ? 0 : Math.min(1, t / POUR), n = Math.round(p * total());
    drawCompare(ctx);
    drawCups(ctx, st.a, M().cupA, L.ga, Math.min(st.a, n)); drawCups(ctx, st.b, M().cupB, L.gb, Math.max(0, n - st.a));
    tag(ctx, `A: ${st.a} ${tr(M().a)}`, ...L.tagA, { dot: M().colA }); tag(ctx, `B: ${st.b} ${tr(M().b)}`, ...L.tagB, { dot: M().colB });
    drawJar(ctx);
  }

  // ---- Under the scene: bars or a double number line
  function drawBars(ctx) {
    const { W, help: y, big } = L, l = big ? 96 : 66, room = W - l - (big ? 26 : 12), most = Math.max(total(), st.ra + st.rb, 8), unit = Math.min(big ? 34 : 24, room / most), hBar = big ? 32 : 28;
    write(ctx, st.equal ? T('Both bars drawn equally long', 'Kedua batang digambar sama panjang') : T('One box is one cup', 'Satu kotak adalah satu gelas'), l, y + (big ? 22 : 20), big ? 13 : 12, { align: 'left', color: '#334155' });
    [[st.ra, st.rb, T('Recipe', 'Resep')], [st.a, st.b, T('Yours', 'Milikmu')]].forEach(([a, b, name], i) => {
      const top = y + (big ? 34 : 30) + i * (hBar + (big ? 12 : 10)), n = a + b, u = unit + (room / n - unit) * stretch;
      write(ctx, name, l - 10, top + hBar * 0.65, big ? 14 : 12.5, { align: 'right' });
      for (let k = 0; k < n; k++) { ctx.fillStyle = k < a ? M().colA : M().colB; ctx.fillRect(l + k * u, top, u, hBar); ctx.strokeStyle = 'rgba(15,23,42,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(l + k * u, top, u, hBar); }
      ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.strokeRect(l, top, n * u, hBar); ctx.beginPath(); ctx.moveTo(l + a * u, top - 3); ctx.lineTo(l + a * u, top + hBar + 3); ctx.lineWidth = 3; ctx.stroke();
      for (const [v, x] of [[a, l + (a * u) / 2], [b, l + (a + b / 2) * u]]) { const px = big ? 14 : 12.5; ctx.font = `700 ${px}px ${FONT}`; const w = ctx.measureText(v).width + 6; ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.beginPath(); ctx.roundRect(x - w / 2, top + hBar / 2 - px * 0.62, w, px * 1.24, 4); ctx.fill(); write(ctx, v, x, top + hBar / 2 + px * 0.36, px); }
    });
  }
  function drawLines(ctx) {
    const { W, help: y, big } = L, l = big ? 96 : 66, r = W - (big ? 34 : 20), px = big ? 13 : 12, pa = st.a / st.ra, pb = st.b / st.rb, K = Math.max(4, Math.ceil(Math.max(pa, pb))), at = (v) => l + ((r - l) * v) / K, y1 = y + (big ? 48 : 46), y2 = y + (big ? 92 : 88), every = (r - l) / K < 24 ? 2 : 1;
    write(ctx, T('Recipe once, twice, three times …', 'Resep satu kali, dua kali, tiga kali …'), l - (big ? 0 : 56), y + 18, px, { align: 'left', color: '#334155' });
    for (let k = 0; k <= K; k++) { ctx.strokeStyle = 'rgba(15,23,42,0.25)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(at(k), y1); ctx.lineTo(at(k), y2); ctx.stroke(); }
    for (const [yy, one, name, col, side] of [[y1, st.ra, tr(M().a), M().colA, -1], [y2, st.rb, tr(M().b), M().colB, 1]]) {
      ctx.lineCap = 'round'; for (const [c, w] of [['#0f172a', 6], [col, 3.5]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(l, yy); ctx.lineTo(r, yy); ctx.stroke(); } ctx.lineCap = 'butt';
      write(ctx, name, l - 10, yy + 5, px, { align: 'right' });
      for (let k = 0; k <= K; k++) { ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(at(k), yy - 5); ctx.lineTo(at(k), yy + 5); ctx.stroke(); if (k % every === 0) write(ctx, k * one, at(k), yy + (side < 0 ? -9 : 20), px, { color: '#334155' }); }
    }
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(at(pa), y1); ctx.lineTo(at(pb), y2); ctx.stroke();
    for (const [v, yy] of [[pa, y1], [pb, y2]]) { ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(at(v), yy, 5.5, 0, 7); ctx.fill(); ctx.stroke(); }
    write(ctx, `${T('Red: yours', 'Merah: milikmu')}, ${st.a} : ${st.b}`, r + (big ? 20 : 12), y + (big ? 126 : 122), px, { align: 'right', color: '#b91c1c' });
  }

  function draw() {
    const ctx = cv.ctx;
    L = layout(cv.width);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, L.W, L.sceneH); ctx.clip(); drawScene(ctx); ctx.restore();
    ctx.fillStyle = '#eef2f6'; ctx.fillRect(0, L.help, L.W, L.H - L.help);
    if (st.help === 'lines') drawLines(ctx); else drawBars(ctx);
  }

  // ---- What happens
  function mix() { t = still ? END : 0; note = ''; refresh(); }
  /** After a change the cups are full again and the right half is empty, so that an old colour cannot be mixed up with new numbers. */
  function changed() { t = -1; note = ''; names(); refresh(); }
  function both(text, f) {
    const a = f(st.a), b = f(st.b);
    if (!Number.isInteger(a) || !Number.isInteger(b)) note = T(`${text} does not work here: ${st.a} and ${st.b} cannot both be divided into whole cups.`, `${text} tidak bisa di sini: ${st.a} dan ${st.b} tidak dua-duanya bisa dibagi ${text.slice(1)} tanpa sisa.`);
    else if (a > MAX || b > MAX) note = T(`${text} does not work here: there is room for ${MAX} cups of each kind, and you would need ${Math.max(a, b)}.`, `${text} tidak bisa di sini: tempatnya hanya untuk ${MAX} gelas tiap jenis, padahal kamu perlu ${Math.max(a, b)}.`);
    else if (a < 1 || b < 1) note = T(`${text} does not work here: at least 1 cup of each kind must be left.`, `${text} tidak bisa di sini: tiap jenis harus tersisa paling sedikit 1 gelas.`);
    else { st.a = a; st.b = b; aS.value = a; bS.value = b; changed(); return; }
    refresh();
  }
  function setRecipe(ra, rb) { st.ra = ra; st.rb = rb; recipeS.value = `${ra}:${rb}`; }
  const filled = () => done() && same() === 0 && total() === order.total;
  /** Starts an order, goes on to the next one after a right answer, or gives up the present one. */
  function newOrder() {
    if (order && !filled()) order = null;
    else {
      const free = ORDERS.filter((o) => o.ra !== st.ra || o.rb !== st.rb), o = free[Math.floor(Math.random() * free.length)];
      order = { ...o }; setRecipe(o.ra, o.rb);
    }
    changed();
  }

  // ---- Under the picture
  const orderBox = document.createElement('div'), say = document.createElement('div'), info = document.createElement('div');
  orderBox.setAttribute('aria-live', 'polite'); say.setAttribute('aria-live', 'polite');
  orderBox.style.cssText = 'border-left:4px solid #f59e0b;padding:var(--space-2) var(--space-3);background:var(--color-surface-2, rgba(245,158,11,0.12));border-radius:6px;font-weight:600';
  say.style.cssText = 'font-weight:600;min-height:4.3em';
  info.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  const mixB = button({ label: { en: 'Mix and compare', id: 'Campur dan bandingkan' }, primary: true, onClick: mix }).el;
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { Object.assign(st, START); order = null; modeS.value = st.mode; aS.value = st.a; bS.value = st.b; helpS.value = st.help; equalT.value = false; setRecipe(1, 3); changed(); } }).el;
  const orderB = button({ label: '', onClick: newOrder }).el;
  const near = document.createElement('div');
  near.style.cssText = 'display:grid;gap:var(--space-3)';
  const buttons = row(mixB, againB);
  below.append(buttons, near, orderBox, say, info);

  const apart = () => Math.abs(share(st.a, st.b) - share(st.ra, st.rb));
  const much = () => (apart() < 0.06 ? T('a little ', 'sedikit ') : '');
  function sentence() {
    const a = tr(M().a), b = tr(M().b), now = T(`${cups(st.a)} of ${a} and ${cups(st.b)} of ${b}`, `${cups(st.a)} ${a} dan ${cups(st.b)} ${b}`);
    if (note) return note;
    if (t < 0) return T(`${now} are ready. Will it look like the recipe? Guess first, then press “Mix and compare”.`, `${now} sudah siap. Apakah hasilnya akan seperti resep? Tebak dulu, lalu tekan “Campur dan bandingkan”.`);
    if (!done()) return T('Mixing …', 'Sedang mencampur …');
    const c = same(), parts = T(`Of your ${total()} cups, ${st.a} ${st.a === 1 ? 'is' : 'are'} ${a}. In the recipe it is ${st.ra} of ${st.ra + st.rb}.`, `Dari ${total()} gelas milikmu, ${st.a} gelas ${a}. Di resep: ${st.ra} dari ${st.ra + st.rb}.`);
    const verdict = c === 0 ? (st.mode === 'paint' ? T('The same colour as the recipe. You cannot see where the halves of the board meet.', 'Warnanya sama dengan resep. Batas kedua bagian papan tidak terlihat.') : T('The same as the recipe: both glasses have the same colour, and both would taste the same.', 'Sama dengan resep: warna di kedua gelas kaca sama, dan rasanya juga akan sama.'))
      : T(`Not the same: yours is ${much()}${tr(c > 0 ? M().more : M().less)} than the recipe.`, `Tidak sama: milikmu ${much()}${tr(c > 0 ? M().more : M().less)} daripada resep.`) + (apart() < 0.035 ? ` ${T('The eye can hardly see it, but the numbers show it.', 'Mata hampir tidak bisa melihatnya, tetapi angkanya menunjukkannya.')}` : '');
    return `${verdict} ${parts}`;
  }
  function orderText() {
    const want = T(`Order: ${order.total} cups of ${tr(M().all)}, exactly like the recipe ${order.ra} : ${order.rb}.`, `Pesanan: ${order.total} gelas ${tr(M().all)}, persis seperti resep ${order.ra} : ${order.rb}.`);
    if (!done()) return want;
    const okC = same() === 0, okN = total() === order.total;
    if (filled()) return `${want} ${T('Yours is right.', 'Milikmu tepat.')}`;
    if (okC) return `${want} ${T(`The mixture is right, but you have ${total()} cups.`, `Campurannya tepat, tetapi kamu punya ${total()} gelas.`)}`;
    return `${want} ${okN ? T('The number of cups is right, but the mixture is not.', 'Jumlah gelasnya tepat, tetapi campurannya belum.') : T('Not yet right. How many cups does the recipe make once? How often does that fit into the order?', 'Belum tepat. Berapa gelas hasil satu kali resep? Berapa kali itu masuk ke dalam pesanan?')}`;
  }
  let told = '';
  function tell() {
    const text = sentence(), key = [text, order && orderText(), st.help, st.equal].join('|');
    if (key === told) return;
    told = key;
    if (say.textContent !== text) say.textContent = text;
    orderBox.hidden = !order; const o = order ? orderText() : ''; if (orderBox.textContent !== o) orderBox.textContent = o;
    orderB.textContent = !order ? T('New order', 'Pesanan baru') : filled() ? T('Next order', 'Pesanan berikutnya') : T('End the order', 'Akhiri pesanan');
    info.textContent = `${T('Every cup holds the same amount. ', 'Setiap gelas berisi sama banyak. ')}${st.mode === 'paint' ? T('The colours are made simple for the screen: evenly from yellow through green to blue. Real paints often mix differently.', 'Warnanya disederhanakan untuk layar: berubah merata dari kuning melalui hijau ke biru. Cat sungguhan sering bercampur dengan cara lain.') : T('The colour is worked out from how much light the syrup lets through.', 'Warnanya dihitung dari banyaknya cahaya yang diteruskan sirup.')}`;
    const seen = !done() ? T('Yours is not mixed yet.', 'Milikmu belum dicampur.') : same() === 0 ? T('Both look the same.', 'Keduanya tampak sama.') : T(`Yours is ${tr(same() > 0 ? M().more : M().less)}.`, `Milikmu ${tr(same() > 0 ? M().more : M().less)}.`);
    const where = st.mode === 'paint' ? T('A board, the left half in the colour of the recipe', 'Sebuah papan, bagian kiri berwarna seperti resep') : T('Two glasses, the left one with the recipe', 'Dua gelas kaca, yang kiri berisi resep');
    cv.canvas.setAttribute('aria-label', `${T(`On a table: ${cups(st.a)} of ${tr(M().a)}, ${cups(st.b)} of ${tr(M().b)} and a mixing jar.`, `Di atas meja: ${cups(st.a)} ${tr(M().a)}, ${cups(st.b)} ${tr(M().b)}, dan sebuah wadah pencampur.`)} ${where} ${st.ra} : ${st.rb}. ${seen}`);
  }
  function refresh() { dirty = true; tell(); }

  // ---- Controls
  const modeS = select({ label: { en: 'What do you mix?', id: 'Apa yang kamu campur?' }, key: 'mode', value: START.mode, options: [{ value: 'paint', label: { en: 'Paint: blue and yellow', id: 'Cat: biru dan kuning' } }, { value: 'juice', label: { en: 'Juice: syrup and water', id: 'Minuman: sirup dan air' } }], onChange: (v) => { st.mode = v; changed(); } });
  const recipeS = select({ label: { en: 'Recipe (A : B)', id: 'Resep (A : B)' }, key: 'recipe', value: '1:3', options: RECIPES.map(([a, b]) => ({ value: `${a}:${b}`, label: `${a} : ${b}` })), onChange: (v) => { [st.ra, st.rb] = v.split(':').map(Number); order = null; changed(); } });
  const aS = slider({ label: { en: 'A', id: 'A' }, key: 'a', min: 1, max: MAX, value: START.a, format: (v) => cups(v), onInput: (v) => { st.a = v; changed(); } });
  const bS = slider({ label: { en: 'B', id: 'B' }, key: 'b', min: 1, max: MAX, value: START.b, format: (v) => cups(v), onInput: (v) => { st.b = v; changed(); } });
  const bothBox = document.createElement('div'), bothName = document.createElement('div');
  bothBox.setAttribute('role', 'group'); bothName.textContent = T('Change both parts at once', 'Ubah kedua bagian sekaligus'); bothName.style.cssText = 'color:var(--color-muted);font-size:var(--type-sm);margin-bottom:var(--space-2)'; bothBox.setAttribute('aria-label', bothName.textContent);
  const bothRow = document.createElement('div'); bothRow.style.cssText = 'display:grid;grid-template-columns:repeat(6,1fr);gap:6px';
  for (const [text, f] of [['+1', (v) => v + 1], ['−1', (v) => v - 1], ['×2', (v) => v * 2], ['÷2', (v) => v / 2], ['×3', (v) => v * 3], ['÷3', (v) => v / 3]]) {
    const el = button({ label: text, onClick: () => both(text, f) }).el; el.style.cssText = 'min-height:44px;padding:0;min-width:0;display:flex;align-items:center;justify-content:center'; el.setAttribute('aria-label', `${bothName.textContent}: ${text}`); bothRow.appendChild(el);
  }
  bothBox.append(bothName, bothRow);
  const helpS = select({ label: { en: 'Drawing under the table', id: 'Gambar di bawah meja' }, key: 'help', value: START.help, options: [{ value: 'bars', label: { en: 'Bars', id: 'Batang' } }, { value: 'lines', label: { en: 'Double number line', id: 'Garis bilangan ganda' } }], onChange: (v) => { st.help = v; equalT.el.hidden = v !== 'bars'; refresh(); } });
  const equalT = toggle({ label: { en: 'Draw both bars equally long', id: 'Gambar kedua batang sama panjang' }, key: 'equal', value: false, onChange: (v) => { st.equal = v; refresh(); } });
  /** The sliders are named after what is in the cups. */
  function names() {
    for (const [s, letter, what] of [[aS, 'A', M().a], [bS, 'B', M().b]]) { const text = `${letter}: ${tr(what)}`; s.el.querySelector('label').textContent = text; s.el.querySelector('input').setAttribute('aria-label', text); }
    equalT.el.hidden = st.help !== 'bars';
  }
  names();
  ctrlPanel.append(aS.el, bS.el, bothBox, recipeS.el, modeS.el, helpS.el, equalT.el);

  // ---- Lab. Every row keeps its settings in `set`, so that a row saved in one language can be read in the other. Rows of the
  // older version have the simplified ratio instead of the colour.
  const result = ([mode, ra, rb], a, b) => {
    const c = compare(a, b, ra, rb), m = MODES[mode], r = `${ra}\u00a0:\u00a0${rb}`, word = c === 0 ? T(`like ${r}`, `seperti ${r}`) : `${tr(c > 0 ? m.more : m.less)} ${T('than', 'daripada')} ${r}`;
    return mode === 'juice' ? `${T('juice', 'minuman')}: ${word}` : word;
  };
  const FILE = 'ratio-proportion-lab.csv', KEPT = `lab.${FILE}`, before = storeGet(KEPT, null);
  if (Array.isArray(before?.rows) && before.rows.length) {
    const old = before.rows.some((r) => r?.ratio !== undefined);
    storeSet(KEPT, { ...before, ...(old ? { checks: [] } : {}), rows: before.rows.map((r) => {
      if (Array.isArray(r?.set) && MODES[r.set[0]]) return { ...r, colour: result(r.set, r.a, r.b) };
      return r?.ratio === undefined ? r : { a: r.a, b: r.b, total: r.total, colour: T(`ratio ${r.ratio}`, `rasio ${r.ratio}`) };
    }) });
  }
  const lab = labPanel({
    title: { en: 'Lab: more paint, the same colour?', id: 'Lab: cat lebih banyak, warnanya tetap?' },
    filename: FILE,
    predict: { en: 'A recipe for green: 1 cup of blue, 3 cups of yellow. Rani needs more of this green and adds 2 cups to each part: 3 blue, 5 yellow. Budi takes each part 3 times: 3 blue, 9 yellow. Whose green looks like the recipe: Rani’s, Budi’s, both or neither? Why?', id: 'Resep warna hijau: 1 gelas biru, 3 gelas kuning. Rani perlu lebih banyak hijau ini dan menambah 2 gelas pada tiap bagian: 3 biru, 5 kuning. Budi mengambil tiap bagian 3 kali: 3 biru, 9 kuning. Hijau siapa yang seperti resep: Rani, Budi, keduanya, atau tidak ada? Mengapa?' },
    procedure: [
      { en: 'Press “Start again”. Press “Mix and compare” and record.', id: 'Tekan “Mulai lagi”. Tekan “Campur dan bandingkan”, lalu catat.' },
      { en: 'Set Rani’s cups: 3 blue, 5 yellow. Mix and record. Then Budi’s: 3 blue, 9 yellow.', id: 'Atur gelas Rani: 3 biru, 5 kuning. Campur dan catat. Lalu gelas Budi: 3 biru, 9 kuning.' },
      { en: 'Find another mixture that looks like the recipe, and one that is yellower. Record both.', id: 'Temukan satu campuran lain yang seperti resep, dan satu yang lebih kuning. Catat keduanya.' },
      { en: 'Choose the recipe 2 : 3. Make exactly 20 cups that look like it. Record.', id: 'Pilih resep 2 : 3. Buat tepat 20 gelas yang warnanya seperti resep itu. Catat.' },
    ],
    columns: [
      { key: 'a', label: { en: 'Part A', id: 'Bagian A' } },
      { key: 'b', label: { en: 'Part B', id: 'Bagian B' } },
      { key: 'total', label: { en: 'Total', id: 'Total' } },
      { key: 'colour', label: { en: 'Result', id: 'Hasil' } },
    ],
    graph: { x: 'a', y: 'b' },
    sheetRows: 6,
    conclude: { en: 'What do all rows that look like 1 : 3 have in common? What did adding the same number to both parts do? Use numbers from your table.', id: 'Apa persamaan semua baris yang seperti 1 : 3? Apa akibatnya kalau kedua bagian ditambah bilangan yang sama? Pakai angka dari tabelmu.' },
    source: () => {
      if (!done()) throw new Error(t < 0 ? T('First press “Mix and compare”.', 'Tekan dulu “Campur dan bandingkan”.') : T('Wait until it is mixed.', 'Tunggu sampai selesai dicampur.'));
      const set = [st.mode, st.ra, st.rb];
      return { a: st.a, b: st.b, total: total(), colour: result(set, st.a, st.b), set };
    },
  });
  // On a phone the table is only 326 px wide: its cells may take two lines there, so that nothing has to be scrolled.
  const narrow = document.createElement('style');
  narrow.textContent = '.rp-lab .lab-table th,.rp-lab .lab-table td{white-space:normal;font-family:var(--font-sans)}.rp-lab .lab-table-wrap{max-height:none}@media (max-width:640px){.rp-lab .lab-table th,.rp-lab .lab-table td{padding:5px 4px;line-height:1.25}}';
  lab.el.classList.add('rp-lab'); lab.el.appendChild(narrow);
  ctrlPanel.appendChild(lab.el);

  // Where the panel stands below the picture (phone, tablet), the cups are set directly under the picture.
  function arrange() {
    const beside = ctrlPanel.getBoundingClientRect().left > main.getBoundingClientRect().left + 50;
    if (beside === (aS.el.parentElement === ctrlPanel)) return;
    if (beside) { ctrlPanel.prepend(aS.el, bS.el, bothBox, recipeS.el); buttons.append(orderB); near.replaceChildren(); } else near.append(aS.el, bS.el, bothBox, recipeS.el, row(orderB));
  }
  buttons.append(orderB);
  arrange();

  refresh();
  let size = 0;
  const animator = loop((dt) => {
    if (t >= 0 && t < END) { t = Math.min(END, t + dt); dirty = true; }
    const goal = st.equal ? 1 : 0;
    if (stretch !== goal) { stretch = still ? goal : goal > stretch ? Math.min(1, stretch + dt * 2) : Math.max(0, stretch - dt * 2); dirty = true; }
    if (cv.resizes !== size) { size = cv.resizes; dirty = true; arrange(); }
    if (dirty) { dirty = false; draw(); }
    tell();
  });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
