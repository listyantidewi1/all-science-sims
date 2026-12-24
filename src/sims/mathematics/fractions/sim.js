import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
// Rendered with Blender for this sim, seen straight from above.
import pizzaPic from './pizza.webp';
import platePic from './plate.webp';
import chocPic from './choc.webp';
import foilPic from './foil.webp';
import woodPic from './wood.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
const COLOR = { A: '#1d4ed8', B: '#c2410c', R: '#15803d' };
const MOST = 20;   // parts and top number: as in the first version of this sim, so that old links still work
const FINE = 60;   // more cuts than this in one whole cannot be seen
const STRIP = 24;  // cm: the length of the paper strip. 2, 3, 4, 6, 8 and 12 parts are whole centimetres
const gcd = (a, b) => (b ? gcd(b, a % b) : a), lcm = (a, b) => (a * b) / gcd(a, b);
const text = (f) => `${f.n}/${f.d}`;
const WHOLE = { pizza: ['pizza', 'pizza'], chocolate: ['bar', 'batang cokelat'], strip: ['strip', 'pita'] };

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:8px;padding:var(--space-3) var(--space-3) var(--space-4);justify-items:center;text-align:center';
  const sum = document.createElement('div'), message = document.createElement('div'), note = document.createElement('div');
  sum.style.cssText = 'display:flex;justify-content:center;align-items:flex-start;gap:clamp(8px,3vw,22px);width:100%';
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'text-wrap:balance;font-size:1.05rem;line-height:1.45;min-height:2.9em;display:grid;align-content:center;max-width:640px';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-sm);min-height:1.5em;text-wrap:balance';
  words.append(sum, message, note);
  main.append(canvasWrap, words);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { op: 'compare', thing: 'pizza', A: { n: 1, d: 2 }, B: { n: 1, d: 3 }, same: false, guess: null, open: { A: 1, B: 1 }, full: false };
  let dirty = true;
  const cv = createCanvas(canvasWrap, { aspect: (w) => w / (w < 560 ? 340 : clamp(w * 0.5, 300, 540)) });
  cv.canvas.setAttribute('role', 'img');
  cv.canvas.style.cursor = 'pointer';
  const pics = {};
  for (const [name, src] of Object.entries({ pizza: pizzaPic, plate: platePic, choc: chocPic, foil: foilPic, wood: woodPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; thumbs(); dirty = true; };
    img.src = src;
  }

  // ================= Numbers =================
  const value = (f) => f.n / f.d, order = () => Math.sign(state.A.n * state.B.d - state.B.n * state.A.d), SIGN = { '-1': '<', 0: '=', 1: '>' };
  const common = () => lcm(state.A.d, state.B.d), as = (f, d) => ({ n: (f.n * d) / f.d, d });
  const simple = (f) => { const g = gcd(f.n, f.d) || 1; return { n: f.n / g, d: f.d / g }; };
  /** A + B or A − B, counted in parts of the same size; null when there is not enough to take away. */
  function result() {
    if (state.op === 'compare') return null;
    const d = common(), n = as(state.A, d).n + (state.op === 'add' ? 1 : -1) * as(state.B, d).n;
    return n < 0 ? null : { n, d };
  }
  const mixed = (f) => { const s = simple(f), w = Math.floor(s.n / s.d), r = s.n % s.d; return r === 0 ? `${w}` : w ? `${w}\u00a0${r}/${s.d}` : `${r}/${s.d}`; };
  const whole = (k = state.thing) => T(...WHOLE[k]);
  const cmOf = (f) => `${num(value(f) * STRIP, Number.isInteger(Math.round(value(f) * STRIP * 1e6) / 1e6) ? 0 : 1)}\u00a0cm`;

  // ================= The picture =================
  function tag(ctx, word, x, y, size, back, W) {
    ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center';
    const w = ctx.measureText(word).width + size * 0.8, h = size * 1.5, cx = clamp(x, w / 2 + 3, W - w / 2 - 3);
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(cx - w / 2, y - h / 2, w, h, 5); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.fillText(word, cx, y + size * 0.36);
    return w;
  }
  const line = (ctx, x0, y0, x1, y1) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
  /** Where everything lies. cells: the place for A, B and, if something is worked out, the answer R. */
  function layout() {
    const W = cv.width, H = cv.height, narrow = W < 560, band = narrow ? 78 : 88, r = result(), R = r && as(r, common());
    const N = Math.max(1, Math.ceil(value(state.A) - 1e-9), Math.ceil(value(state.B) - 1e-9), R ? Math.ceil(value(R) - 1e-9) : 1);
    const list = [['A', state.A], ['B', state.B]];
    if (state.op !== 'compare') list.push(['R', R]);
    const x0 = narrow ? 16 : 34, U = (W - 2 * x0) / N, top = H - band - 6;
    if (state.thing === 'pizza') { // the same whole everywhere: all plates have the same size, the largest one that fits
      const head = narrow ? 34 : 44, h = top - head - 6, least = (W / list.length) * 0.72, count = list.map(([, f]) => Math.max(1, Math.ceil((f?.n ?? 0) / (f?.d ?? 1))));
      const wide = (s) => count.map((n) => Math.max(least, Math.ceil(n / Math.floor(h / s)) * s + 8)), total = (a) => a.reduce((q, w) => q + w, 0);
      let s = h; while (s > 8 && total(wide(s)) > W) s -= 0.5;
      const w = wide(s), more = (W - total(w)) / list.length;
      let x = 0;
      return { W, H, narrow, band, N, x0, U, list: list.map(([k, f], i) => { const c = { k, f, x, y: 0, w: w[i] + more, h: top, s, n: count[i], cols: Math.ceil(count[i] / Math.floor(h / s)), mid: head + h / 2 }; x += c.w; return c; }) };
    }
    // Bars and strips lie one above the other, with their names above them and, under the first strip, a ruler.
    const rows = list.length, choc = state.thing === 'chocolate', head = narrow ? 32 : 40, foot = choc ? 14 : 8, ruler = choc ? 0 : narrow ? 34 : 38, free = top - rows * (head + foot) - ruler;
    const h = Math.min(free / rows, Math.max(18, U * (choc ? 0.21 : 0.11))), space = (free - rows * h) / (rows + 1);
    return { W, H, narrow, band, N, x0, U, h, list: list.map(([k, f], i) => ({ k, f, x: 0, w: W, y: space + i * (head + h + foot + space) + head + (i ? ruler : 0) })) };
  }
  /** The plates of one cell: as many as there are wholes. */
  function plates({ x, w, s, n, cols, mid }) {
    const rows = Math.ceil(n / cols);
    return Array.from({ length: n }, (_, i) => { const row = Math.floor(i / cols), inRow = row === rows - 1 ? n - row * cols : cols; return { x: x + w / 2 + ((i % cols) - (inRow - 1) / 2) * s, y: mid + (row - (rows - 1) / 2) * s, r: (s / 2) * 0.97 }; });
  }
  /** The parts of one whole as [from, to, taken?]. Parts that are too fine to see are drawn as one piece. */
  function partsOf(d, taken) {
    return d <= FINE ? Array.from({ length: d }, (_, j) => [j, j + 1, j < taken]) : [[0, taken, true], [taken, d, false]].filter(([a, b]) => b > a);
  }
  function drawPizza(ctx, p, f, i, open, key) {
    const { x, y, r } = p, R = r * 0.8, d = f.d, taken = clamp(f.n - i * d, 0, d), a = (j) => -Math.PI / 2 + (j * 2 * Math.PI) / d;
    ctx.save(); ctx.shadowColor = 'rgba(30,14,4,0.55)'; ctx.shadowBlur = r * 0.13; ctx.shadowOffsetX = r * 0.04; ctx.shadowOffsetY = r * 0.07;
    ctx.fillStyle = '#d9dcdf'; ctx.beginPath(); ctx.arc(x, y, r * 0.975, 0, 7); ctx.fill(); ctx.restore();
    if (pics.plate) ctx.drawImage(pics.plate, x - r, y - r, 2 * r, 2 * r); else { ctx.strokeStyle = '#b9bec4'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r * 0.84, 0, 7); ctx.stroke(); }
    const all = partsOf(d, taken), gap = all.length > 1 ? open * clamp(r * 0.028, 0.8, 3.4) : 0;
    for (const [from, to, lit] of [...all.filter((q) => !q[2]), ...all.filter((q) => q[2])]) {
      const mid = (a(from) + a(to)) / 2, push = d > FINE ? 0 : d > 2 ? Math.min(gap / Math.sin(Math.PI / d) / 2, R * 0.09) : gap / 2, X = x + Math.cos(mid) * push, Y = y + Math.sin(mid) * push;
      const wedge = (k) => { ctx.beginPath(); if (all.length > 1) ctx.moveTo(X, Y); ctx.arc(X, Y, R * k, a(from), a(to)); ctx.closePath(); };
      if (lit) { ctx.save(); ctx.shadowColor = 'rgba(40,18,4,0.5)'; ctx.shadowBlur = r * 0.05; ctx.shadowOffsetX = r * 0.02; ctx.shadowOffsetY = r * 0.03; ctx.fillStyle = '#c98a3c'; wedge(0.985); ctx.fill(); ctx.restore(); }
      ctx.save(); wedge(1.03); ctx.clip(); ctx.globalAlpha = lit ? 1 : 0.2;
      const q = (R * 14.6) / 14; // the picture is a little wider than the pizza
      if (pics.pizza) ctx.drawImage(pics.pizza, X - q, Y - q, 2 * q, 2 * q); else { ctx.fillStyle = '#e2ab4b'; ctx.fillRect(X - q, Y - q, 2 * q, 2 * q); }
      ctx.restore();
      if (all.length > 1) { ctx.strokeStyle = lit ? 'rgba(110,52,14,0.75)' : 'rgba(80,60,40,0.45)'; ctx.lineWidth = lit ? 1.4 : 1; wedge(1); ctx.stroke(); }
    }
    cuts(f, (m) => { const b = -Math.PI / 2 + m * 2 * Math.PI; line(ctx, x, y, x + Math.cos(b) * R * 1.05, y + Math.sin(b) * R * 1.05); }, ctx);
    // a coloured arc on the plate: how far the parts reach
    const arc = (from, to, color) => { if (to <= from) return; ctx.strokeStyle = color; ctx.lineWidth = clamp(r * 0.055, 2.5, 7); ctx.beginPath(); ctx.arc(x, y, r * 0.93, -Math.PI / 2 + (from - i) * 2 * Math.PI, -Math.PI / 2 + (to - i) * 2 * Math.PI); ctx.stroke(); };
    for (const [from, to, color] of spans(key, f)) arc(clamp(from, i, i + 1), clamp(to, i, i + 1), color);
  }
  /** Which stretch of the fraction has which colour. In a sum the parts of A come first, then those of B. */
  function spans(key, f) {
    const v = value(f);
    if (key !== 'R') return [[0, v, COLOR[key]]];
    return state.op === 'add' ? [[0, value(state.A), COLOR.A], [value(state.A), v, COLOR.B]] : [[0, v, COLOR.R]];
  }
  /** The dashed cuts that make the parts of A and B equally large. */
  function cuts(f, put, ctx) {
    const d = common();
    if (!(state.same || state.op !== 'compare') || d > FINE || f.d === d) return;
    ctx.save(); ctx.setLineDash([5, 4]);
    for (let m = 0; m < d; m++) if ((m * f.d) % d) for (const [c, w] of [['rgba(30,14,4,0.75)', 3.2], ['#fff', 1.5]]) { ctx.strokeStyle = c; ctx.lineWidth = w; put(m / d); }
    ctx.restore();
  }
  function drawLong(ctx, c, v) { // chocolate bars and paper strips: 0 on the left, one whole after the other
    const { x0, U, N, narrow, W } = v, f = c.f, choc = state.thing === 'chocolate', open = c.k === 'R' ? 1 : state.open[c.k];
    const { h } = v, y = c.y, d = f.d;
    for (let i = 0; i < Math.max(1, Math.ceil(f.n / d)); i++) {
      const X = x0 + i * U;
      if (choc) {
        const m = clamp(U * 0.012, 2, 7);
        ctx.save(); ctx.shadowColor = 'rgba(30,14,4,0.55)'; ctx.shadowBlur = 9; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 4; ctx.fillStyle = '#c79a3e'; ctx.fillRect(X, y - m + 1, U, h + 2 * m - 2); ctx.restore();
        if (pics.foil) ctx.drawImage(pics.foil, 0, 0, pics.foil.width, pics.foil.height, X - (N > 1 ? 0 : m), y - m, U + (N > 1 ? 0 : 2 * m), h + 2 * m);
      } else {
        ctx.save(); ctx.shadowColor = 'rgba(30,14,4,0.45)'; ctx.shadowBlur = 6; ctx.shadowOffsetX = 1; ctx.shadowOffsetY = 3; ctx.fillStyle = '#fbfaf4'; ctx.fillRect(X, y, U, h); ctx.restore();
      }
      for (const [from, to, lit] of partsOf(d, clamp(f.n - i * d, 0, d))) {
        const px = X + (from * U) / d, w = ((to - from) * U) / d, g = choc ? open * clamp(U * 0.0025, 0.4, 1.4) : 0;
        if (choc && lit) piece(ctx, px + g, y, w - 2 * g, h);
        else if (choc) { piece(ctx, px + g, y, w - 2 * g, h); ctx.fillStyle = 'rgba(245,236,225,0.74)'; ctx.fillRect(px + g - 0.3, y - 0.3, w - 2 * g + 0.6, h + 0.6); ctx.strokeStyle = 'rgba(80,50,30,0.5)'; ctx.lineWidth = 1; ctx.strokeRect(px + g + 0.5, y + 0.5, w - 2 * g - 1, h - 1); }
        else if (lit) for (const [a, b, color] of spans(c.k, f)) { const l = Math.max(px, x0 + a * U), e = Math.min(px + w, x0 + b * U); if (e - l > 0.2) crayon(ctx, l, y, e - l, h, color); }
      }
      if (!choc) {
        for (let j = 1; j < d && d <= FINE; j++) { const fx = X + (j * U) / d; ctx.fillStyle = 'rgba(40,30,20,0.42)'; ctx.fillRect(fx - 1, y, 1.2, h); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(fx + 0.2, y, 1.4, h); } // folds
        ctx.strokeStyle = 'rgba(60,45,30,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(X + 0.5, y + 0.5, U - 1, h - 1);
      }
    }
    cuts(f, (m) => { for (let i = 0; i < Math.max(1, Math.ceil(f.n / d)); i++) line(ctx, x0 + (i + m) * U, y - 3, x0 + (i + m) * U, y + h + 3); }, ctx);
    // a coloured line along the edge: how far the parts reach
    const e = c.k === 'A' && !choc ? y - 5 : y + h + (choc ? clamp(U * 0.012, 2, 7) + 4 : 5);
    for (const [from, to, color] of spans(c.k, f)) { ctx.strokeStyle = color; ctx.lineWidth = narrow ? 4 : 5; if (to > from) line(ctx, x0 + from * U, e, x0 + to * U, e); }
    if (!choc) tag(ctx, cmOf(f), x0 + value(f) * U + (narrow ? 26 : 32), y + h / 2, narrow ? 13 : 15, COLOR[c.k], W);
  }
  /** One piece of chocolate: the corners keep their shape, the middle is stretched. */
  function piece(ctx, x, y, w, h) {
    const img = pics.choc;
    if (!img) { ctx.fillStyle = '#4a2413'; ctx.fillRect(x, y, w, h); ctx.fillStyle = 'rgba(255,220,190,0.18)'; ctx.fillRect(x + w * 0.15, y + h * 0.12, w * 0.7, h * 0.76); return; }
    const S = img.width, b = S * 0.19, k = Math.min(w * 0.36, h * 0.2);
    const sx = [0, b, S - b], sw = [b, S - 2 * b, b], dx = [x, x + k, x + w - k], dw = [k, w - 2 * k, k], dy = [y, y + k, y + h - k], dh = [k, h - 2 * k, k];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) ctx.drawImage(img, sx[i], sx[j], sw[i], sw[j], dx[i] - 0.2, dy[j] - 0.2, dw[i] + 0.4, dh[j] + 0.4);
  }
  /** A part coloured with a crayon. */
  function crayon(ctx, x, y, w, h, color) {
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.globalAlpha = 0.62; ctx.fillStyle = color; ctx.fillRect(x, y, w, h);
    ctx.globalAlpha = 0.55; ctx.strokeStyle = color; ctx.lineWidth = 2.2;
    for (let k = Math.floor((x - h) / 5) * 5; k < x + w; k += 5) line(ctx, k + Math.sin(k * 7.3) * 1.5, y + h + 2, k + h * 0.8 + Math.sin(k * 3.1) * 1.5, y - 2);
    ctx.globalAlpha = 0.3; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1;
    for (let k = Math.floor((x - h) / 5) * 5 + 2.5; k < x + w; k += 5) line(ctx, k + Math.sin(k * 5.1) * 1.8, y + h + 2, k + h * 0.8 + Math.sin(k * 2.3) * 1.8, y - 2);
    ctx.restore();
  }
  /** A ruler that lies under the strip: its zero is at the beginning of the strip. */
  function drawRuler(ctx, c, v) {
    const { x0, U, N, narrow } = v, y = c.y + v.h + 7, cm = U / STRIP, high = narrow ? 24 : 28, end = N * STRIP;
    ctx.save(); ctx.shadowColor = 'rgba(30,14,4,0.45)'; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.fillStyle = '#f2d98c'; ctx.fillRect(x0 - 11, y, end * cm + 22, high); ctx.restore();
    ctx.strokeStyle = 'rgba(90,60,10,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x0 - 10.5, y + 0.5, end * cm + 21, high - 1);
    const step = [1, 2, 3, 6, 12, 24, 48, 120].find((s) => s * cm > (narrow ? 20 : 24));
    ctx.fillStyle = '#3b2a08'; ctx.strokeStyle = '#3b2a08'; ctx.font = `600 ${narrow ? 11 : 12}px ${FONT}`; ctx.textAlign = 'center';
    if (cm > 40) for (let m = 0; m <= end * 10; m++) { ctx.lineWidth = 0.7; line(ctx, x0 + (m * cm) / 10, y, x0 + (m * cm) / 10, y + 3); }
    if (cm > 9) for (let m = 0; m <= end * 2; m++) { ctx.lineWidth = 0.8; line(ctx, x0 + (m * cm) / 2, y, x0 + (m * cm) / 2, y + 4); }
    for (let m = 0; m <= end; m++) if (cm > 3 || m % step === 0) { ctx.lineWidth = m % step ? 0.8 : 1.4; line(ctx, x0 + m * cm, y, x0 + m * cm, y + (m % step ? 6 : 9)); if (m % step === 0) ctx.fillText(String(m), x0 + m * cm, y + high - 4); }
  }
  /** The number line: A above it, B below it, or one jump after the other. */
  function drawLine(ctx, v) {
    const { W, H, band, narrow, x0, U, N } = v, y = H - band + (narrow ? 38 : 42), R = v.list[2]?.f, size = narrow ? 13 : 15, d = common();
    ctx.fillStyle = 'rgba(255,251,240,0.95)'; ctx.fillRect(0, H - band, W, band); ctx.fillStyle = 'rgba(60,28,8,0.4)'; ctx.fillRect(0, H - band, W, 1.5);
    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2; line(ctx, x0, y, x0 + N * U, y);
    const ticks = (f, color, up) => { ctx.strokeStyle = color; ctx.lineWidth = 1.3; if (U / f.d > 3) for (let i = 0; i <= N * f.d; i++) line(ctx, x0 + (i * U) / f.d, y, x0 + (i * U) / f.d, y + up); };
    if (state.op === 'compare') { ticks(state.A, COLOR.A, -9); ticks(state.B, COLOR.B, 9); } else if (d <= FINE) ticks({ d }, '#64748b', 7);
    ctx.strokeStyle = '#1e293b'; ctx.fillStyle = '#1e293b'; ctx.lineWidth = 2.4; ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center';
    const every = U > 24 ? 1 : 5;
    const low = state.op === 'compare' ? value(state.B) : R ? value(R) : -1, high = value(state.A);
    // The fraction under the line: beside the whole number that is nearest. Another whole number that it would cover is left out.
    const word = state.op === 'compare' ? text(state.B) : R ? text(R) : '', tw = word ? ctx.measureText(word).width + size * 0.8 : 0, away = tw / 2 + 11, no = Math.round(low / every) * every, ix = x0 + no * U;
    let side = low >= no ? 1 : -1; if (ix + side * away + tw / 2 > W || ix + side * away - tw / 2 < 0) side = -side;
    const below = { x: Math.abs(x0 + low * U - ix) < away ? ix + side * away : x0 + low * U };
    for (let i = 0; i <= N; i++) { line(ctx, x0 + i * U, y - 11, x0 + i * U, y + 11); if (i % every === 0 && !(word && Math.abs(x0 + i * U - below.x) < tw / 2 + 9)) ctx.fillText(String(i), x0 + i * U, y + 25); }
    const dot = (at, color) => { ctx.fillStyle = color; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x0 + at * U, y, 6.5, 0, 7); ctx.fill(); ctx.stroke(); };
    const under = (word, color) => tag(ctx, word, below.x, y + 26, size, color, W);
    if (state.op === 'compare') {
      dot(high, COLOR.A); if (Math.abs(high - low) < 1e-9) { ctx.fillStyle = COLOR.B; ctx.beginPath(); ctx.arc(x0 + low * U, y, 5.5, 0, Math.PI); ctx.fill(); } else dot(low, COLOR.B);
      tag(ctx, text(state.A), x0 + high * U, y - 25, size, COLOR.A, W); under(word, COLOR.B);
      return;
    }
    const jump = (a, b, color) => { if (Math.abs(b - a) * U < 2) return; const xa = x0 + a * U, xb = x0 + b * U, m = (xa + xb) / 2, s = Math.sign(b - a), top = s < 0 ? 13 : 24; ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(m, y - 3, Math.abs(xb - xa) / 2, top, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(xb, y - 2); ctx.lineTo(xb - 6 - s * 2, y - 12); ctx.lineTo(xb + 6 - s * 2, y - 12); ctx.closePath(); ctx.fill(); };
    jump(0, high, COLOR.A);
    if (R) { jump(high, value(R), COLOR.B); dot(value(R), COLOR.R); under(word, COLOR.R); }
  }
  function draw() {
    const ctx = cv.ctx, v = layout(), { W, H, narrow } = v;
    if (pics.wood) { const img = pics.wood, k = Math.max(W / img.width, H / img.height); ctx.drawImage(img, 0, 0, W / k, H / k, 0, 0, W, H); ctx.fillStyle = 'rgba(70,32,8,0.16)'; ctx.fillRect(0, 0, W, H); } else { ctx.fillStyle = '#b98a5c'; ctx.fillRect(0, 0, W, H); }
    for (const c of v.list) {
      const pizza = state.thing === 'pizza', d = common(), both = (state.same || state.op !== 'compare') && d <= FINE;
      const name = c.k === 'R' ? (state.op === 'add' ? 'A + B' : 'A − B') : `${c.k}: ${text(c.f)}${both && c.f.d !== d ? ` = ${text(as(c.f, d))}` : ''}`;
      let size = narrow ? 14 : 17, w; // smaller when the name is too long for its place
      do { ctx.font = `700 ${size}px ${FONT}`; w = ctx.measureText(name).width + size * 0.8; } while (w > c.w - 6 && size-- > 11);
      if (pizza) tag(ctx, name, c.x + c.w / 2, narrow ? 17 : 22, size, COLOR[c.k], W); else tag(ctx, name, v.x0 + w / 2, c.y - (narrow ? 18 : 22), size, COLOR[c.k], W);
      if (!c.f) { ctx.font = `600 ${narrow ? 14 : 17}px ${FONT}`; tag(ctx, T('not enough', 'tidak cukup'), pizza ? c.x + c.w / 2 : W / 2, pizza ? c.h * 0.5 : c.y + v.h / 2, narrow ? 14 : 17, 'rgba(45,26,10,0.8)', W); continue; }
      if (pizza) plates(c).forEach((p, i) => drawPizza(ctx, p, c.f, i, c.k === 'R' ? 1 : state.open[c.k], c.k)); else drawLong(ctx, c, v);
    }
    if (state.thing === 'strip') drawRuler(ctx, v.list[0], v);
    drawLine(ctx, v);
  }

  // ================= What the page says =================
  /** A fraction with its bar. */
  function stacked(size = '2rem') {
    const el = document.createElement('span'), a = document.createElement('span'), b = document.createElement('span');
    el.setAttribute('role', 'img');
    el.style.cssText = `display:inline-grid;justify-items:stretch;text-align:center;font-weight:800;font-size:${size};line-height:1.15;font-variant-numeric:tabular-nums`;
    a.style.cssText = 'border-bottom:3px solid currentColor;padding:0 6px'; b.style.cssText = 'padding:0 6px';
    el.append(a, b);
    return { el, set(f) { a.textContent = f ? f.n : '?'; b.textContent = f ? f.d : '?'; el.setAttribute('aria-label', f ? T(`${f.n} over ${f.d}`, `${f.n} per ${f.d}`) : T('no answer', 'tidak ada jawaban')); } };
  }
  const big = (label, onClick, primary = false) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = primary ? 'btn btn--primary' : 'btn'; b.textContent = label;
    b.style.cssText = 'min-height:44px;justify-content:center;font-size:.95rem;flex:1 1 auto;padding:6px 8px;gap:7px';
    b.addEventListener('click', onClick);
    return b;
  };
  const show = { A: stacked(), B: stacked(), R: stacked() }, cutB = {}, col = {};
  for (const k of ['A', 'B', 'R']) { col[k] = document.createElement('div'); col[k].style.cssText = 'display:grid;gap:8px;justify-items:center;align-content:start'; show[k].el.style.color = 'var(--color-fg)'; col[k].append(show[k].el); }
  for (const k of ['A', 'B']) {
    const badge = document.createElement('span'); badge.textContent = k; badge.style.cssText = `background:${COLOR[k]};color:#fff;font-weight:700;border-radius:5px;padding:1px 9px;font-size:.9rem`;
    col[k].prepend(badge);
    cutB[k] = big(T('Cut each part in 2', 'Belah dua tiap bagian'), () => cutAgain(k)); cutB[k].style.cssText += 'font-size:.82rem;line-height:1.2;max-width:104px;padding:6px 4px;white-space:normal;text-align:center';
    cutB[k].setAttribute('aria-label', `${k}: ${cutB[k].textContent}`); col[k].append(cutB[k]);
  }
  const resultBadge = document.createElement('span'), resultNote = document.createElement('span');
  resultBadge.style.cssText = `background:${COLOR.R};color:#fff;font-weight:700;border-radius:5px;padding:1px 9px;font-size:.9rem`; resultNote.style.cssText = 'font-weight:700;font-size:1.05rem;min-height:1.4em';
  col.R.prepend(resultBadge); col.R.append(resultNote);
  const signs = document.createElement('div'), opSign = document.createElement('span'), eq = document.createElement('span'), signB = {};
  signs.setAttribute('role', 'group'); signs.setAttribute('aria-label', T('The sign between A and B', 'Tanda di antara A dan B'));
  signs.style.cssText = 'display:flex;gap:6px;margin-top:38px';
  for (const [s, name] of [['<', T('A is less than B', 'A kurang dari B')], ['=', T('A is equal to B', 'A sama dengan B')], ['>', T('A is more than B', 'A lebih dari B')]]) {
    const b = big(s, () => { state.guess = s; state.full = false; dirty = true; }); b.style.cssText += 'min-width:44px;min-height:48px;font-size:1.5rem;font-weight:800;padding:0'; b.setAttribute('aria-label', name); b.title = name; signB[s] = b; signs.append(b);
  }
  for (const s of [opSign, eq]) s.style.cssText = 'font-size:1.9rem;font-weight:800;margin-top:42px';
  eq.textContent = '=';
  sum.append(col.A, opSign, signs, col.B, eq, col.R);

  function why() { // the reason, once the right sign is chosen
    const { A, B } = state, o = order(), hi = o > 0 ? A : B, lo = o > 0 ? B : A, d = common(), w = whole();
    if (A.n === 0 && B.n === 0) return T('Both are 0. You take no part at all.', 'Keduanya 0. Tidak ada bagian yang diambil.');
    if (A.n === B.n && A.d === B.d) return T('A and B are the same fraction.', 'A dan B adalah pecahan yang sama.');
    if (o === 0) return T(`${text(A)} and ${text(B)} are the same amount. Only the number of parts is different.`, `${text(A)} dan ${text(B)} sama banyaknya. Hanya jumlah bagiannya yang berbeda.`);
    if (lo.n === 0) return T(`${text(lo)} is 0, because you take no part.`, `${text(lo)} sama dengan 0, karena tidak ada bagian yang diambil.`);
    if (A.d === B.d) return T(`All parts are equally large. ${hi.n} parts are more than ${lo.n}.`, `Semua bagian sama besar. ${hi.n} bagian lebih banyak daripada ${lo.n} bagian.`);
    if (A.n === B.n) return hi.d === 1
      ? T(`You take the same number of parts. But a part of ${text(hi)} is a whole ${w}, and a part of ${text(lo)} is smaller.`, `Jumlah bagian yang diambil sama. Namun, satu bagian dari ${text(hi)} adalah satu ${w} utuh, dan satu bagian dari ${text(lo)} lebih kecil.`)
      : T(`You take the same number of parts. But when the ${w} is cut into ${lo.d} parts, each part is smaller than when it is cut into ${hi.d}.`, `Jumlah bagian yang diambil sama. Namun, kalau ${w} dipotong menjadi ${lo.d} bagian, tiap bagian lebih kecil daripada kalau dipotong menjadi ${hi.d} bagian.`);
    const a = as(A, d), b = as(B, d), same = [A.d === d ? '' : `${text(A)} = ${text(a)}`, B.d === d ? '' : `${text(B)} = ${text(b)}`].filter(Boolean).join(T(' and ', ' dan '));
    return T(`Cut every ${w} into ${d} equal parts: ${same}. ${as(hi, d).n} parts are more than ${as(lo, d).n}.`, `Potong setiap ${w} menjadi ${d} bagian yang sama besar: ${same}. ${as(hi, d).n} bagian lebih banyak daripada ${as(lo, d).n} bagian.`);
  }
  function say() {
    const { A, B } = state;
    if (state.full) return T(`The numbers in this sim go up to ${MOST}, so it cannot cut these parts again.`, `Angka di simulasi ini paling besar ${MOST}, jadi bagian ini tidak bisa dibelah lagi.`);
    if (state.op === 'compare') {
      if (!state.guess) return T('Which sign belongs between A and B?', 'Tanda mana yang cocok di antara A dan B?');
      const right = SIGN[order()];
      if (state.guess !== right) return state.thing === 'pizza' ? T('Look again. Is more taken from pizza A or from pizza B? Or is it the same amount?', 'Lihat lagi. Pizza mana yang diambil lebih banyak: A atau B? Atau sama?')
        : state.thing === 'strip' ? T('Look again. Which coloured part is longer: A or B? Or are they equally long?', 'Lihat lagi. Bagian berwarna mana yang lebih panjang: A atau B? Atau sama panjang?')
          : T('Look again. Is more chocolate taken in A or in B? Or is it the same amount?', 'Lihat lagi. Cokelat mana yang diambil lebih banyak: A atau B? Atau sama?');
      return `${T('Right:', 'Benar:')} ${text(A)} ${right} ${text(B)}. ${why()}`;
    }
    const r = result(), d = common(), a = as(A, d).n, b = as(B, d).n, plus = state.op === 'add';
    if (!r) return T(`${text(B)} is more than ${text(A)}. There is not enough to take it away.`, `${text(B)} lebih banyak daripada ${text(A)}. Jadi, A tidak cukup untuk dikurangi B.`);
    const count = `${a} ${plus ? '+' : '−'} ${b} = ${r.n} ${T(r.n === 1 ? 'part' : 'parts', 'bagian')}`;
    return A.d === B.d ? T(`All parts are equally large, so you can count them: ${count}.`, `Semua bagian sama besar, jadi kamu bisa menghitungnya: ${count}.`)
      : T(`Cut every ${whole()} into ${d} equal parts. Now all parts are equally large, and you can count them: ${count}.`, `Potong setiap ${whole()} menjadi ${d} bagian yang sama besar. Sekarang semua bagian sama besar dan bisa dihitung: ${count}.`);
  }
  function noteText() {
    const { A, B } = state, right = state.op === 'compare' && state.guess === SIGN[order()], dec = (f) => { const v = value(f), short = Math.round(v * 1000) / 1000; return `${Math.abs(short - v) < 1e-9 ? '=' : '≈'} ${num(short, String(short).split('.')[1]?.length ?? 0)}`; };
    const key = state.thing === 'strip' ? T(`Coloured: the parts you take. White: the rest. Each strip is ${STRIP}\u00a0cm long.`, `Berwarna: bagian yang diambil. Putih: sisanya. Panjang tiap pita ${STRIP}\u00a0cm.`) : T('Full colour: the parts you take. Pale: the rest. Tap a part to change how many you take.', 'Berwarna jelas: bagian yang diambil. Pucat: sisanya. Ketuk satu bagian untuk mengubah banyaknya yang diambil.');
    const same = !state.same || state.op !== 'compare' ? '' : A.d === B.d ? T(' The parts of A and of B are equally large already.', ' Setiap bagian di A dan di B sudah sama besar.') : common() > FINE ? ` ${T(`${common()} parts are too fine to draw.`, `${common()} bagian terlalu halus untuk digambar.`)}` : '';
    if (state.op === 'compare' && !right) return key + same;
    const big_ = (f) => (f.n > f.d && f.n % f.d ? ` = ${mixed(f)}` : ''), r = result();
    const fine = common() > FINE ? ` ${T(`${common()} parts are too fine to draw.`, `${common()} bagian terlalu halus untuk digambar.`)}` : '';
    return `${T('As decimals:', 'Dalam desimal:')} ${text(A)}${big_(A)} ${dec(A)}; ${text(B)}${big_(B)} ${dec(B)}${r ? `; ${text(r)} ${dec(r)}` : ''}.${state.op === 'compare' ? same : fine}`;
  }
  let told = '';
  function tell() {
    const cmp = state.op === 'compare', r = result(), right = SIGN[order()], line_ = say(), nt = noteText(), now = [line_, nt, state.op, state.thing, text(state.A), text(state.B), state.guess, state.same].join('|');
    if (now === told) return;
    told = now;
    show.A.set(state.A); show.B.set(state.B); show.R.set(r);
    signs.style.display = cmp ? 'flex' : 'none'; opSign.style.display = eq.style.display = cmp ? 'none' : ''; col.R.style.display = cmp ? 'none' : 'grid'; for (const k of ['A', 'B']) cutB[k].style.display = cmp ? '' : 'none';
    opSign.textContent = state.op === 'add' ? '+' : '−'; resultBadge.textContent = state.op === 'add' ? 'A + B' : 'A − B';
    const s = r && simple(r); resultNote.textContent = r && (s.d !== r.d || r.n > r.d) ? [s.d !== r.d && s.d !== 1 ? `= ${text(s)}` : '', r.n >= r.d || r.n === 0 ? `= ${mixed(r)}` : ''].filter(Boolean).join(' ') : '';
    for (const [k, b] of Object.entries(signB)) { const on = state.guess === k, ok = k === right; b.setAttribute('aria-pressed', on); b.style.background = on ? (ok ? COLOR.R : '#b91c1c') : ''; b.style.color = on ? '#fff' : ''; }
    message.textContent = line_; note.textContent = nt;
    const what = state.thing === 'pizza' ? T('Pizzas on plates, seen from above', 'Pizza di atas piring, dilihat dari atas') : state.thing === 'chocolate' ? T('Bars of chocolate, one above the other', 'Batang cokelat yang disusun atas-bawah') : T('Paper strips and a ruler', 'Pita kertas dan sebuah penggaris');
    const part = (k) => { const f = state[k]; return T(`${k}: cut into ${f.d}, ${f.n} taken`, `${k}: dipotong menjadi ${f.d}, diambil ${f.n}`) + (state.thing === 'strip' ? `, ${cmOf(f)}` : ''); };
    cv.canvas.setAttribute('aria-label', `${what}. ${part('A')}. ${part('B')}.${r ? ` ${resultBadge.textContent} = ${text(r)}.` : ''} ${T('A number line is below.', 'Di bawahnya ada garis bilangan.')}`);
  }

  // ================= What can be done =================
  function choice(name, options, get, set) {
    const wrap = document.createElement('div'), title = document.createElement('div'), group = document.createElement('div');
    wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', name);
    title.textContent = name; title.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted);margin-bottom:4px';
    group.className = 'ctrl-row';
    const all = options.map(([v, label, thumb]) => {
      const b = big(label, () => set(v));
      if (thumb) { const c = document.createElement('canvas'); c.width = 60; c.height = 52; c.style.cssText = 'width:30px;height:26px;flex:none;background:none'; c.setAttribute('aria-hidden', 'true'); b.prepend(c); small.push([v, c]); }
      b.dataset.value = v; group.appendChild(b); return b;
    });
    wrap.append(title, group);
    return { el: wrap, show: () => all.forEach((b) => { const on = b.dataset.value === get(); b.classList.toggle('btn--primary', on); b.setAttribute('aria-pressed', on); }) };
  }
  const small = [];
  function thumbs() {
    for (const [name, c] of small) {
      const ctx = c.getContext('2d'); ctx.clearRect(0, 0, 60, 52);
      if (name === 'pizza' && pics.pizza) ctx.drawImage(pics.pizza, 4, 0, 52, 52);
      if (name === 'chocolate' && pics.choc) for (let i = 0; i < 3; i++) piece(ctx, 1 + i * 19.5, 12, 19, 28);
      if (name === 'strip') { ctx.fillStyle = '#fbfaf4'; ctx.fillRect(1, 16, 58, 20); ctx.fillStyle = 'rgba(29,78,216,0.75)'; ctx.fillRect(1, 16, 29, 20); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2; ctx.strokeRect(2, 17, 56, 18); line(ctx, 15.5, 16, 15.5, 36); line(ctx, 30, 16, 30, 36); line(ctx, 44.5, 16, 44.5, 36); }
    }
  }
  const OPS = [['compare', T('Compare', 'Bandingkan')], ['add', T('Add', 'Tambah')], ['subtract', T('Take away', 'Kurangi')]];
  const THINGS = [['pizza', 'Pizza', true], ['chocolate', T('Chocolate', 'Cokelat'), true], ['strip', T('Paper strip', 'Pita kertas'), true]];
  const setOp = (v) => { if (!OPS.some(([k]) => k === v)) return; state.op = v; state.guess = null; state.full = false; refresh(); };
  const setThing = (v) => { if (!THINGS.some(([k]) => k === v)) return; state.thing = v; state.full = false; refresh(); };
  const opC = choice(T('What do you want to do?', 'Apa yang ingin kamu lakukan?'), OPS, () => state.op, setOp), thingC = choice(T('What do you cut?', 'Apa yang dipotong?'), THINGS, () => state.thing, setThing);
  registerParam('operation', { get: () => state.op, set: setOp, initial: 'compare' });
  registerParam('thing', { get: () => state.thing, set: setThing, initial: 'pizza' });
  function change(k, part, v) {
    if (state[k][part] === v) return;
    state[k][part] = v; state.guess = null; state.full = false;
    if (part === 'd') state.open[k] = animator.reduceMotion ? 1 : 0;
    dirty = true;
  }
  const S = {};
  for (const [k, no] of [['A', 1], ['B', 2]]) {
    S[k] = {
      d: slider({ label: { en: `${k}: cut into … equal parts`, id: `${k}: dipotong menjadi … bagian` }, key: `fraction-${no}-denominator`, min: 1, max: MOST, step: 1, value: state[k].d, onInput: (v) => change(k, 'd', v) }),
      n: slider({ label: { en: `${k}: take … parts`, id: `${k}: ambil … bagian` }, key: `fraction-${no}-numerator`, min: 0, max: MOST, step: 1, value: state[k].n, onInput: (v) => change(k, 'n', v) }),
    };
  }
  /** Cut each part in two: twice as many parts, twice as many taken. The amount, and so the sign, stays. */
  function cutAgain(k) {
    const f = state[k];
    if (2 * f.d > MOST || 2 * f.n > MOST) { state.full = true; dirty = true; return; }
    f.n *= 2; f.d *= 2; S[k].n.value = f.n; S[k].d.value = f.d; state.full = false; state.open[k] = animator.reduceMotion ? 1 : 0; dirty = true;
  }
  const sameT = toggle({ label: { en: 'Show parts of the same size', id: 'Tampilkan bagian yang sama besar' }, key: 'same', value: false, onChange: (v) => { state.same = v; state.full = false; dirty = true; } });
  function refresh() { opC.show(); thingC.show(); sameT.el.style.display = state.op === 'compare' ? '' : 'none'; dirty = true; }
  ctrlPanel.append(opC.el, thingC.el, S.A.d.el, S.A.n.el, S.B.d.el, S.B.n.el, sameT.el);
  // A tap on a pale part takes one more, a tap on a bright part puts one back.
  const onTap = (e) => {
    const p = cv.at(e), v = layout();
    for (const c of v.list) {
      if (c.k === 'R') continue;
      let index = -1;
      if (state.thing === 'pizza') plates(c).forEach((q, i) => { const dx = p.x - q.x, dy = p.y - q.y; if (Math.hypot(dx, dy) < q.r * 0.86) index = i * c.f.d + Math.floor((((Math.atan2(dy, dx) + Math.PI / 2 + 4 * Math.PI) % (2 * Math.PI)) / (2 * Math.PI)) * c.f.d); });
      else { const { h } = v, { y } = c, at = (p.x - v.x0) / v.U; if (p.y > y - 6 && p.y < y + h + 6 && at >= 0 && at < Math.max(1, Math.ceil(value(c.f)))) index = Math.floor(at * c.f.d); }
      if (index >= 0) S[c.k].n.apply(clamp(c.f.n + (index < c.f.n ? -1 : 1), 0, MOST));
    }
  };
  cv.canvas.addEventListener('click', onTap);

  const lab = labPanel({
    title: { en: 'Which part of the strip is longer?', id: 'Bagian pita mana yang lebih panjang?' },
    filename: 'fractions-data.csv',
    columns: [
      { key: 'a', label: 'A' }, { key: 'aLong', label: 'A (cm)' },
      { key: 'b', label: 'B' }, { key: 'bLong', label: 'B (cm)' },
    ],
    predict: { en: 'You colour a part of a paper strip. Which coloured part is longer: 1/4 or 1/8 of the strip? 2/3 or 5/8? 1/2 or 3/6? Or are some of them equally long? Write down your three guesses.', id: 'Kamu mewarnai sebagian pita kertas. Bagian berwarna mana yang lebih panjang: 1/4 atau 1/8 pita? 2/3 atau 5/8? 1/2 atau 3/6? Atau ada yang sama panjang? Tulis ketiga dugaanmu.' },
    procedure: [
      { en: 'Choose “Compare” and the paper strip. Set A to 1/4 and B to 1/8. Read both lengths on the ruler. Choose the sign and record.', id: 'Pilih “Bandingkan” dan pita kertas. Atur A menjadi 1/4 dan B menjadi 1/8. Baca kedua panjangnya di penggaris. Pilih tandanya, lalu catat.' },
      { en: 'Do the same with A = 2/3 and B = 5/8, and then with A = 1/2 and B = 3/6.', id: 'Lakukan hal yang sama dengan A = 2/3 dan B = 5/8, lalu dengan A = 1/2 dan B = 3/6.' },
      { en: 'Leave A at 1/2. Find two other fractions for B that are as long as A. Record them.', id: 'Biarkan A tetap 1/2. Cari dua pecahan lain untuk B yang sama panjang dengan A. Catat keduanya.' },
    ],
    graph: false,
    conclude: { en: 'Does a larger bottom number make the coloured part longer? Use the first two rows. What do all fractions that are as long as 1/2 have in common?', id: 'Apakah angka bawah yang lebih besar membuat bagian berwarna lebih panjang? Pakai dua baris pertama. Apa persamaan semua pecahan yang sama panjang dengan 1/2?' },
    sheetRows: 5,
    source: () => {
      if (state.thing !== 'strip') throw new Error(T('This lab measures lengths. Choose the paper strip first.', 'Lab ini mengukur panjang. Pilih pita kertas dulu.'));
      const cm = (f) => Math.round(value(f) * STRIP * 10) / 10;
      return { a: text(state.A), aLong: cm(state.A), b: text(state.B), bLong: cm(state.B) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  let resizes = cv.resizes;
  const animator = loop((dt) => {
    if (cv.resizes !== resizes) { resizes = cv.resizes; dirty = true; }
    for (const k of ['A', 'B']) if (state.open[k] < 1) { state.open[k] = Math.min(1, state.open[k] + dt / 0.35); dirty = true; }
    if (!dirty) return;
    dirty = false;
    tell();
    draw();
  });
  refresh(); thumbs(); tell();
  animator.start();
  return () => { animator.stop(); cv.canvas.removeEventListener('click', onTap); cv.destroy(); };
}
