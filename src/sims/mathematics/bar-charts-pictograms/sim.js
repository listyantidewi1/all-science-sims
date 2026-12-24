import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, tr } from '../../../i18n/index.js';
import { SETS, CRATES, SCALES, MAX, pictures, question } from './data.js';
// Rendered with Blender for this sim.
import fruitPic from './fruit.webp';
import cratePic from './crate.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const EMOJI = '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", system-ui, sans-serif';
const INK = '#1f2937', SOFT = '#5b6472';
const COLS = 8, LINES = 4; // places in the crate
const FLY = 0.45; // seconds from the crate to the graph

// The picture is drawn on a sheet of fixed size and scaled to the screen.
const WIDE = {
  W: 830, H: 578, crate: { x: 14, y: 14, w: 424, h: 266 }, tally: { x: 452, y: 14, w: 364, h: 266, cols: 1 },
  picture: { x: 14, y: 294, w: 424, h: 270 }, bars: { x: 452, y: 294, w: 364, h: 270 }, title: 16, text: 15, small: 13,
};
const PHONE = {
  W: 360, H: 782, crate: { x: 8, y: 8, w: 344, h: 216 }, tally: { x: 8, y: 232, w: 344, h: 92, cols: 2 },
  picture: { x: 8, y: 332, w: 344, h: 208 }, bars: { x: 8, y: 548, w: 344, h: 226 }, title: 14, text: 12.5, small: 12,
};

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  main.appendChild(canvasWrap);
  const below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-2);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  main.appendChild(below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 700 ? PHONE.W / PHONE.H : WIDE.W / WIDE.H) });
  cv.canvas.setAttribute('role', 'img');

  const state = { set: 'fruit', crate: 0, votes: [0, 0, 0, 0], key: 1, scale: '1', numbers: false, row: 0 };
  const shown = [0, 0, 0, 0]; // the bars grow towards the counts
  let pile = [], flights = [], held = null, dirty = true, lastKind = null, size = -1;
  const set = () => SETS[state.set], items = () => set().items, name = (i) => tr(items()[i].name);
  const view = () => (cv.width < 700 ? PHONE : WIDE), zoom = () => cv.width / view().W;
  const waiting = (i) => flights.filter((f) => f.i === i).length;
  const landed = (i) => state.votes[i] - waiting(i);
  const limit = (i) => (set().crate ? CRATES[state.crate][i] : MAX);
  const unit = (n) => (set().crate ? T(n === 1 ? 'fruit' : 'fruits', 'buah') : T(n === 1 ? 'child' : 'children', 'anak'));

  const pics = {};
  for (const [id, src] of Object.entries({ fruit: fruitPic, crate: cratePic })) {
    const img = new Image();
    img.onload = () => { pics[id] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- The heap in the crate: mixed, and always the same for the same crate
  function fill() {
    const rnd = random(31 + 17 * state.crate), kinds = CRATES[state.crate].flatMap((n, i) => Array(n).fill(i));
    const mix = (list) => { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; };
    const places = mix(Array.from({ length: COLS * LINES }, (_, i) => i)).slice(0, kinds.length);
    pile = mix(kinds).map((i, n) => {
      const col = places[n] % COLS, line = Math.floor(places[n] / COLS);
      return { i, x: (col + 0.5 + (rnd() - 0.5) * 0.24) / COLS, y: (line + 0.5 + (rnd() - 0.5) * 0.24) / LINES, turn: (rnd() - 0.5) * [0.7, 1.9, 1.2, 1.5][i], out: false };
    }).sort((a, b) => a.y - b.y);
  }
  const SIZE = [0.118, 0.158, 0.106, 0.138]; // how wide each kind is, as a part of the crate
  function inCrate(o) {
    const c = view().crate;
    return { x: c.x + c.w * (0.06 + 0.88 * o.x), y: c.y + c.h * (0.07 + 0.84 * o.y) };
  }
  /** The four answers of a survey, where the crate would be. */
  function card(i) {
    const c = view().crate, top = 42, w = (c.w - 36) / 2, h = (c.h - top - 24) / 2;
    return { x: c.x + 12 + (i % 2) * (w + 12), y: c.y + top + Math.floor(i / 2) * (h + 12), w, h };
  }

  // ---- Counting
  /** Puts one of kind `i` into the graph; `o` is the fruit that was touched. */
  function add(i, o = null, wait = 0) {
    if (state.votes[i] >= limit(i)) return;
    let from;
    if (set().crate) {
      o ??= pile.find((p) => p.i === i && !p.out);
      if (!o) return;
      from = held?.o === o ? { x: held.x, y: held.y } : inCrate(o);
      o.out = true;
    } else { const c = card(i); from = { x: c.x + c.w * 0.25, y: c.y + c.h / 2 }; }
    state.votes[i] += 1;
    if (!anim.reduceMotion) flights.push({ i, from, turn: o?.turn ?? 0, t: -wait });
    changed();
  }
  function takeBack(i) {
    if (!state.votes[i]) return;
    const at = flights.findLastIndex((f) => f.i === i);
    if (at >= 0) flights.splice(at, 1);
    state.votes[i] -= 1;
    const o = set().crate && pile.find((p) => p.i === i && p.out);
    if (o) o.out = false;
    changed();
  }
  function empty() {
    state.votes = [0, 0, 0, 0];
    shown.fill(0);
    flights = []; held = null;
    fill();
    clearQuestion();
    changed();
  }

  // ---- Small drawing helpers. Every length is on the sheet.
  function write(ctx, text, x, y, { px = view().text, bold = false, color = INK, align = 'left' } = {}) {
    ctx.font = `${bold ? '700 ' : ''}${px}px ${FONT}`;
    ctx.fillStyle = color; ctx.textAlign = align;
    ctx.fillText(text, x, y);
  }
  /** Room for the longest name in front of a row. */
  function nameWidth() {
    cv.ctx.font = `${view().text}px ${FONT}`;
    return Math.max(...items().map((_, i) => cv.ctx.measureText(name(i)).width));
  }
  /** One thing in a square of `s` around x, y. */
  function thing(ctx, i, x, y, s, turn = 0) {
    const it = items()[i];
    ctx.save();
    ctx.translate(x, y); ctx.rotate(turn);
    if (it.emoji) {
      ctx.font = `${s * 0.8}px ${EMOJI}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = INK; ctx.fillText(it.emoji, 0, s * 0.05);
      ctx.textBaseline = 'alphabetic';
    } else if (pics.fruit) ctx.drawImage(pics.fruit, it.pic * 256, 0, 256, 256, -s / 2, -s / 2, s, s);
    else { ctx.fillStyle = it.color; ctx.beginPath(); ctx.ellipse(0, 0, s * 0.47, s * (it.pic === 1 ? 0.2 : it.pic === 3 ? 0.33 : 0.43), 0, 0, 7); ctx.fill(); }
    ctx.restore();
  }
  /** The same thing as a picture in the graph. A banana is turned, so that it fills its square as the others do. */
  const picture = (ctx, i, x, y, s) => (items()[i].pic === 1 && pics.fruit ? thing(ctx, i, x, y, s * 1.08, -0.62) : thing(ctx, i, x, y, s));
  /**
   * Where the drawing itself begins and ends in its square, as parts of the square: a walking child is much narrower than a
   * car, and a quarter of the child must show a quarter of the child.
   */
  const edges = new Map();
  function edge(i) {
    const id = `${state.set} ${i} ${pics.fruit ? 1 : 0}`;
    if (!edges.has(id)) {
      const N = 96, c = document.createElement('canvas');
      c.width = c.height = N;
      const g = c.getContext('2d', { willReadFrequently: true });
      picture(g, i, N / 2, N / 2, N);
      const a = g.getImageData(0, 0, N, N).data;
      let from = N, to = 0;
      for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) if (a[(y * N + x) * 4 + 3] > 90) { from = Math.min(from, x); to = Math.max(to, x + 1); }
      edges.set(id, to > from ? [from / N - 0.5, to / N - 0.5] : [-0.5, 0.5]);
    }
    return edges.get(id);
  }
  function sheet(ctx, p, fill = '#fdfcf7') {
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 9 * zoom(); ctx.shadowOffsetY = 3 * zoom();
    ctx.fillStyle = fill; ctx.beginPath(); ctx.roundRect(p.x, p.y, p.w, p.h, 4); ctx.fill();
    ctx.restore();
  }
  const mark = (ctx, x, y, w, h) => { ctx.fillStyle = 'rgba(250,204,21,0.30)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 5); ctx.fill(); };
  const line = (ctx, x0, y0, x1, y1) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };

  let table = null;
  function ground(ctx) {
    const w = cv.canvas.width, h = cv.canvas.height;
    if (table?.width !== w || table.height !== h) {
      table = document.createElement('canvas');
      table.width = w; table.height = h;
      const c = table.getContext('2d'), rnd = random(5), k = w / view().W;
      c.scale(k, k);
      const W = view().W, H = view().H, base = c.createLinearGradient(0, 0, W, H);
      base.addColorStop(0, '#46636a'); base.addColorStop(1, '#2e444b');
      c.fillStyle = base; c.fillRect(0, 0, W, H);
      for (let i = 0; i < H * 0.9; i++) { // a painted table: fine brush lines
        const y = rnd() * H, x = rnd() * W - 60, len = 60 + rnd() * 220;
        c.strokeStyle = rnd() < 0.5 ? `rgba(255,255,255,${0.02 + 0.04 * rnd()})` : `rgba(0,0,0,${0.03 + 0.06 * rnd()})`;
        c.lineWidth = 0.5 + rnd(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + len, y + rnd() * 2 - 1); c.stroke();
      }
    }
    ctx.drawImage(table, 0, 0, view().W, view().H);
  }

  // ---- The four parts of the picture
  function drawCrate(ctx) {
    const c = view().crate;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 12 * zoom(); ctx.shadowOffsetY = 5 * zoom();
    if (pics.crate) ctx.drawImage(pics.crate, c.x, c.y, c.w, c.h);
    else { ctx.fillStyle = '#7a5230'; ctx.fillRect(c.x, c.y, c.w, c.h); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#b98d5c'; ctx.fillRect(c.x + 9, c.y + 9, c.w - 18, c.h - 18); }
    ctx.restore();
    for (const o of pile) {
      if (o.out || held?.o === o) continue;
      const p = inCrate(o), s = SIZE[o.i] * c.w;
      shadow(ctx, p.x + s * 0.05, p.y + s * (o.i === 1 ? 0.14 : 0.30), s);
      thing(ctx, o.i, p.x, p.y, s, o.turn);
    }
  }
  function shadow(ctx, x, y, s) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(1, 0.5);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.6);
    g.addColorStop(0, 'rgba(25,12,3,0.55)'); g.addColorStop(0.6, 'rgba(25,12,3,0.35)'); g.addColorStop(1, 'rgba(25,12,3,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, s * 0.6, 0, 7); ctx.fill();
    ctx.restore();
  }
  function drawCards(ctx) {
    const v = view(), c = v.crate;
    sheet(ctx, c, '#fff7e0');
    write(ctx, tr(set().ask), c.x + c.w / 2, c.y + 27, { px: v.title + 1, bold: true, align: 'center' });
    for (let i = 0; i < 4; i++) {
      const b = card(i), s = Math.min(b.h * 0.86, 70);
      ctx.fillStyle = '#fff'; ctx.strokeStyle = '#d6cba6'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 9); ctx.fill(); ctx.stroke();
      thing(ctx, i, b.x + b.w * 0.25, b.y + b.h / 2, s);
      write(ctx, name(i), b.x + b.w * 0.47, b.y + b.h / 2 + 5, { bold: true });
    }
  }

  function drawTally(ctx) {
    const v = view(), front = nameWidth() + (v === WIDE ? 34 : 16), p = v.tally, two = p.cols === 2, head = two ? 22 : 38, w = (p.w - 16) / p.cols, h = (p.h - head - 6) / (4 / p.cols);
    sheet(ctx, p, '#fffbe6');
    write(ctx, T('Tally marks', 'Turus'), p.x + 12, p.y + (two ? 17 : 26), { px: v.title, bold: true });
    for (let i = 0; i < 4; i++) {
      const x = p.x + 8 + (two ? i % 2 : 0) * w, y = p.y + head + (two ? Math.floor(i / 2) : i) * h, n = landed(i), mid = y + h / 2;
      if (i === state.row) mark(ctx, x, y + 1, w - (two ? 4 : 0), h - 2);
      ctx.strokeStyle = 'rgba(80,120,180,0.30)'; ctx.lineWidth = 1; line(ctx, x, y + h, x + w - (two ? 4 : 0), y + h);
      write(ctx, name(i), x + 5, mid + 5);
      // strokes: four upright ones, the fifth across them
      const room = w - front - (state.numbers ? 26 : 8), long = Math.min(h * 0.62, 26), groups = 4, gap = Math.min(7.5, room / (groups * 6)), top = mid - long / 2;
      const rnd = random(7 + i);
      ctx.strokeStyle = '#27364f'; ctx.lineWidth = two ? 1.7 : 2.4; ctx.lineCap = 'round';
      for (let k = 0; k < n; k++) {
        const x0 = x + front + Math.floor(k / 5) * gap * 6, a = (rnd() - 0.5) * 1.6, b = (rnd() - 0.5) * 1.6;
        if (k % 5 === 4) line(ctx, x0 - gap * 0.6, top + long * 0.82 + a, x0 + gap * 3.6, top + long * 0.18 + b);
        else line(ctx, x0 + (k % 5) * gap + a, top, x0 + (k % 5) * gap + b, top + long);
      }
      ctx.lineCap = 'butt';
      if (state.numbers) write(ctx, String(n), x + w - (two ? 9 : 8), mid + 5, { bold: true, align: 'right' });
    }
  }

  const rowOf = (i) => { const v = view(), p = v.picture, top = v === WIDE ? 38 : 27, h = (p.h - top - (v === WIDE ? 40 : 30)) / 4; return { y: p.y + top + i * h, h }; };
  /** Where picture number `n` (0, 1, 2 …) of a row stands. All pictures have the same size. */
  function spot(i, n) {
    const p = view().picture, front = nameWidth() + 20, r = rowOf(i), room = p.w - front - 12 - (state.numbers ? 24 : 0), s = Math.min(r.h * 0.94, room / Math.max(12, Math.ceil(Math.max(...state.votes) / state.key)));
    return { x: p.x + front + 6 + s * (n + 0.5), y: r.y + r.h / 2, s };
  }
  function drawPictures(ctx) {
    const v = view(), p = v.picture, axis = p.x + nameWidth() + 20;
    sheet(ctx, p);
    write(ctx, T('Picture graph', 'Diagram gambar'), p.x + 12, p.y + (v === WIDE ? 25 : 18), { px: v.small, color: SOFT });
    write(ctx, tr(set().title), p.x + p.w - 12, p.y + (v === WIDE ? 25 : 18), { px: v.title, bold: true, align: 'right' });
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; line(ctx, axis, rowOf(0).y, axis, rowOf(3).y + rowOf(3).h);
    for (let i = 0; i < 4; i++) {
      const r = rowOf(i), n = landed(i) / state.key, whole = Math.floor(n), part = n - whole;
      if (i === state.row) mark(ctx, p.x + 4, r.y + 1, p.w - 8, r.h - 2);
      ctx.strokeStyle = 'rgba(31,41,55,0.14)'; ctx.lineWidth = 1; line(ctx, p.x + 8, r.y + r.h, p.x + p.w - 8, r.y + r.h);
      write(ctx, name(i), axis - 6, r.y + r.h / 2 + 5, { align: 'right' });
      for (let k = 0; k < whole; k++) { const q = spot(i, k); picture(ctx, i, q.x, q.y, q.s * 0.94); }
      if (part) { // a piece of a picture, with the missing rest as a pale shape
        const q = spot(i, whole), s = q.s * 0.94, [from, to] = edge(i);
        ctx.save(); ctx.globalAlpha = items()[i].emoji ? 0.26 : 0.17; picture(ctx, i, q.x, q.y, s); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(q.x - s, q.y - s, s + s * (from + (to - from) * part), 2 * s); ctx.clip(); picture(ctx, i, q.x, q.y, s); ctx.restore();
        const cut = q.x + s * (from + (to - from) * part);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.setLineDash([2, 2]); line(ctx, cut, q.y - s * 0.56, cut, q.y + s * 0.56); ctx.restore();
      }
      if (state.numbers) write(ctx, String(landed(i)), p.x + p.w - 10, r.y + r.h / 2 + 5, { bold: true, align: 'right' });
    }
    // the key
    const text = T(`Key: 1 picture = ${state.key} ${unit(state.key)}`, `Keterangan: 1 gambar = ${state.key} ${unit(state.key)}`), h = v === WIDE ? 26 : 21, y = p.y + p.h - h - 6;
    ctx.font = `700 ${v.text}px ${FONT}`;
    const w = ctx.measureText(text).width + 20;
    ctx.fillStyle = '#fef3c7'; ctx.strokeStyle = '#d99a1c'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(p.x + p.w / 2 - w / 2, y, w, h, 6); ctx.fill(); ctx.stroke();
    write(ctx, text, p.x + p.w / 2, y + h / 2 + 5, { bold: true, align: 'center' });
  }

  /** The bar chart: where its axes are, and the height of a number. */
  function plot() {
    const v = view(), p = v.bars, { step, from } = SCALES[state.scale], most = Math.max(...state.votes);
    const top = Math.max(step === 5 ? 15 : 12, from + Math.ceil((most - from) / step) * step);
    const left = p.x + 40, right = p.x + p.w - 10, base = p.y + p.h - (v === WIDE ? 28 : 24), high = p.y + (v === WIDE ? 69 : 56);
    return { step, from, top, left, right, base, slot: (right - left) / 4, y: (n) => base - ((n - from) / (top - from)) * (base - high) };
  }
  function drawBars(ctx) {
    const v = view(), p = v.bars, a = plot(), bar = a.slot * 0.56;
    sheet(ctx, p);
    write(ctx, T('Bar chart', 'Diagram batang'), p.x + 12, p.y + (v === WIDE ? 25 : 18), { px: v.small, color: SOFT });
    write(ctx, tr(set().title), p.x + p.w - 12, p.y + (v === WIDE ? 25 : 18), { px: v.title, bold: true, align: 'right' });
    write(ctx, set().crate ? T('Number of fruits', 'Banyak buah') : T('Number of children', 'Banyak anak'), p.x + 12, p.y + (v === WIDE ? 48 : 36), { px: v.small });
    mark(ctx, a.left + state.row * a.slot + 2, a.y(a.top) - 6, a.slot - 4, p.y + p.h - a.y(a.top) + 1);
    // scale and lines; where the numbers would run into each other only every second one is written
    const gap = a.y(a.from) - a.y(a.from + a.step), each = gap < v.small ? 2 : 1;
    for (let n = a.from, k = 0; n <= a.top; n += a.step, k++) {
      const y = a.y(n);
      ctx.strokeStyle = 'rgba(31,41,55,0.22)'; ctx.lineWidth = 1; line(ctx, a.left, y, a.right, y);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; line(ctx, a.left - 5, y, a.left, y);
      if (a.step === 5 && n < a.top) for (let m = 1; m < 5; m++) line(ctx, a.left - 3, a.y(n + m), a.left, a.y(n + m)); // small marks for the ones
      if (k % each === 0) write(ctx, String(n), a.left - 8, y + 4.5, { px: v.small, align: 'right', bold: n === a.from && a.from > 0, color: n === a.from && a.from > 0 ? '#b91c1c' : INK });
    }
    for (let i = 0; i < 4; i++) {
      const x = a.left + (i + 0.5) * a.slot, y = Math.min(a.base, a.y(shown[i]));
      if (y < a.base) {
        const g = ctx.createLinearGradient(x - bar / 2, 0, x + bar / 2, 0), c = items()[i].color;
        g.addColorStop(0, tint(c, 0.16)); g.addColorStop(0.45, c); g.addColorStop(1, tint(c, -0.22));
        ctx.fillStyle = g; ctx.fillRect(x - bar / 2, y, bar, a.base - y);
        ctx.strokeStyle = tint(c, -0.45); ctx.lineWidth = 1.2; ctx.strokeRect(x - bar / 2, y, bar, a.base - y);
      }
      if (state.numbers) write(ctx, String(landed(i)), x, y - 4, { bold: true, align: 'center' });
      write(ctx, name(i), x, a.base + (v === WIDE ? 18 : 16), { px: v.text - (v === WIDE ? 1 : 0.5), align: 'center' });
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(a.left, a.y(a.top) - 6); ctx.lineTo(a.left, a.base); ctx.lineTo(a.right, a.base); ctx.stroke();
  }

  function draw() {
    const ctx = cv.ctx, k = zoom();
    ctx.save();
    ctx.scale(k, k);
    ground(ctx);
    drawTally(ctx);
    drawPictures(ctx);
    drawBars(ctx);
    if (set().crate) drawCrate(ctx); else drawCards(ctx);
    const from = SIZE.map((s) => s * view().crate.w);
    for (const f of flights) {
      if (f.t < 0) { thing(ctx, f.i, f.from.x, f.from.y, from[f.i], f.turn); continue; }
      const ahead = flights.filter((g) => g.i === f.i).indexOf(f), to = spot(f.i, Math.floor((landed(f.i) + ahead) / state.key)), u = f.t / FLY, e = u * u * (3 - 2 * u);
      thing(ctx, f.i, f.from.x + (to.x - f.from.x) * e, f.from.y + (to.y - f.from.y) * e - 50 * Math.sin(Math.PI * e), from[f.i] + (to.s - from[f.i]) * e, f.turn * (1 - e));
    }
    if (held) { const s = SIZE[held.o.i] * view().crate.w * 1.12; shadow(ctx, held.x + 5, held.y + s * 0.45, s); thing(ctx, held.o.i, held.x, held.y, s, held.o.turn); }
    ctx.restore();
  }

  // ---- Touching the picture
  let dragged = 0;
  const lastPlace = {}; // of the handle of a kind, also when none of it is left
  const nextOf = (i) => pile.findIndex((o) => o.i === i && !o.out);
  /** The number of the fruit for a handle: a finger or mouse gives it itself, the keyboard says only the kind ("kind 2"). */
  const fruitOf = (id) => (typeof id === 'string' ? nextOf(Number(id.slice(5))) : id);
  const drag = dragHandle(cv.canvas, {
    hitTest(px, py) {
      const x = px / zoom(), y = py / zoom(), c = view().crate;
      if (x < c.x || x > c.x + c.w || y < c.y || y > c.y + c.h) return null;
      if (!set().crate) { for (let i = 0; i < 4; i++) { const b = card(i); if (x > b.x && x < b.x + b.w && y > b.y && y < b.y + b.h) return i; } return null; }
      let best = null, near = 0.075 * c.w;
      pile.forEach((o, n) => { if (o.out) return; const p = inCrate(o), d = Math.hypot(p.x - x, p.y - y); if (d < near) { near = d; best = n; } });
      return best;
    },
    onStart(id, px, py) {
      if (!set().crate) return;
      const o = pile[fruitOf(id)];
      if (!o) return;
      const p = inCrate(o);
      held = { o, x: p.x, y: p.y, dx: p.x - px / zoom(), dy: p.y - py / zoom(), moved: 0 };
      dirty = true;
    },
    onDrag(id, px, py) {
      if (!held) return;
      const x = px / zoom() + held.dx, y = py / zoom() + held.dy;
      held.moved += Math.hypot(x - held.x, y - held.y);
      held.x = x; held.y = y;
      dirty = true;
    },
    onEnd(id) {
      dragged = performance.now();
      dirty = true;
      if (!set().crate) { state.row = id; showRow(); add(id); return; }
      if (!held) return;
      const { o, moved, x, y } = held, c = view().crate, inside = x > c.x && x < c.x + c.w && y > c.y && y < c.y + c.h;
      if (moved > 9 && inside) { // only moved within the crate
        o.x = Math.min(1, Math.max(0, (x - c.x - 0.06 * c.w) / (0.88 * c.w))); o.y = Math.min(1, Math.max(0, (y - c.y - 0.07 * c.h) / (0.84 * c.h)));
      } else { state.row = o.i; showRow(); add(o.i, o); }
      held = null;
    },
    handles: () => [0, 1, 2, 3].flatMap((i) => {
      if (!set().crate) { const b = card(i); return [{ id: i, x: (b.x + b.w / 2) * zoom(), y: (b.y + b.h / 2) * zoom(), label: T(`${name(i)}. Press an arrow key to add one child`, `${name(i)}. Tekan tombol panah untuk menambah satu anak`) }]; }
      const n = nextOf(i), p = n < 0 ? lastPlace[i] : inCrate(pile[n]);
      if (!p) return [];
      lastPlace[i] = p;
      return [{ id: `kind ${i}`, x: p.x * zoom(), y: p.y * zoom(), label: n < 0 ? T(`${name(i)}, none left in the crate`, `${name(i)}, sudah habis dari peti`) : T(`${name(i)}, ${limit(i) - state.votes[i]} left in the crate. Press an arrow key to put one into the graphs`, `${name(i)}, masih ada ${limit(i) - state.votes[i]} di dalam peti. Tekan tombol panah untuk memindahkan satu ke diagram`) }];
    }),
    cursor: 'default',
    keyStep: 1,
  });
  /** A tap on a row or a bar marks it in all three pictures. */
  const onClick = (e) => {
    if (performance.now() - dragged < 80) return;
    const q = cv.at(e), x = q.x / zoom(), y = q.y / zoom(), v = view(), inside = (p) => x > p.x && x < p.x + p.w && y > p.y && y < p.y + p.h;
    let i = -1;
    if (inside(v.picture)) i = Math.floor((y - rowOf(0).y) / rowOf(0).h);
    else if (inside(v.bars)) i = Math.floor((x - plot().left) / plot().slot);
    else if (inside(v.tally)) { const two = v.tally.cols === 2, head = two ? 22 : 38, r = Math.floor((y - v.tally.y - head) / ((v.tally.h - head - 6) / (4 / v.tally.cols))); i = r < 0 ? -1 : two ? r * 2 + (x > v.tally.x + v.tally.w / 2 ? 1 : 0) : r; }
    if (i >= 0 && i < 4) { state.row = i; showRow(); dirty = true; }
  };
  cv.canvas.addEventListener('click', onClick);

  // ---- Controls
  const setS = select({
    label: { en: 'What do we count?', id: 'Apa yang dihitung?' }, key: 'survey', value: 'fruit',
    options: Object.entries(SETS).map(([value, s]) => ({ value, label: s.option })),
    onChange: (v) => { state.set = v; state.row = 0; empty(); showRow(); },
  });
  registerParam('crate', { get: () => state.crate + 1, set: (v) => { if (CRATES[v - 1]) { state.crate = v - 1; empty(); } }, initial: 1 });

  const rows = document.createElement('div');
  rows.setAttribute('role', 'group');
  rows.setAttribute('aria-label', T('Rows of the graphs', 'Baris pada diagram'));
  rows.style.cssText = 'display:grid;gap:4px';
  const lines = [0, 1, 2, 3].map((i) => {
    const el = document.createElement('div');
    el.style.cssText = 'display:grid;grid-template-columns:1fr 44px 44px;gap:6px;align-items:center;border-radius:6px;padding-left:8px';
    const label = document.createElement('label'), radio = document.createElement('input'), text = document.createElement('span');
    label.style.cssText = 'display:flex;gap:8px;align-items:center;min-height:40px;cursor:pointer;font-size:var(--type-sm)';
    radio.type = 'radio'; radio.name = 'graph-row';
    radio.addEventListener('change', () => { state.row = i; showRow(); dirty = true; });
    label.append(radio, text);
    const small = (sign, onClick) => { const b = button({ label: sign, onClick }).el; b.style.cssText = 'min-height:40px;justify-content:center;padding:0;font-size:1.2rem;font-weight:700'; return b; };
    const less = small('−', () => { state.row = i; showRow(); takeBack(i); }), more = small('+', () => { state.row = i; showRow(); add(i); });
    el.append(label, less, more);
    rows.appendChild(el);
    return { el, radio, text, less, more };
  });
  function showRow() {
    lines.forEach((l, i) => { l.radio.checked = i === state.row; l.el.style.background = i === state.row ? 'rgba(250,204,21,0.22)' : ''; });
  }
  registerParam('row', { get: () => state.row + 1, set: (v) => { if (v >= 1 && v <= 4) { state.row = v - 1; showRow(); dirty = true; } }, initial: 1 });
  registerParam('counts', {
    get: () => state.votes.join('-'), initial: '0-0-0-0',
    set: (v) => {
      const n = String(v).split('-').map(Number);
      if (n.length !== 4 || !n.every((x) => Number.isInteger(x) && x >= 0)) return;
      empty();
      state.votes = n.map((x, i) => Math.min(x, limit(i)));
      if (set().crate) state.votes.forEach((x, i) => pile.filter((o) => o.i === i).slice(0, x).forEach((o) => { o.out = true; }));
      changed();
    },
  });

  const keyS = select({
    label: { en: 'Picture graph: 1 picture means', id: 'Diagram gambar: 1 gambar berarti' }, key: 'one-picture', value: '1',
    options: [1, 2, 4].map((n) => ({ value: String(n), label: String(n) })),
    onChange: (v) => { state.key = Number(v); changed(); },
  });
  registerParam('two', { get: () => 0, set: (v) => { if (v === '1' || v === 'true') keyS.apply('2'); }, initial: 0 }); // links from an older version
  const scaleS = select({
    label: { en: 'Bar chart: numbers on the scale', id: 'Diagram batang: bilangan pada skala' }, key: 'scale', value: '1',
    options: [{ value: '1', label: { en: 'every 1', id: 'setiap 1' } }, { value: '2', label: { en: 'every 2', id: 'setiap 2' } }, { value: '5', label: { en: 'every 5', id: 'setiap 5' } }, { value: 'trick', label: { en: 'starting at 3', id: 'mulai dari 3' } }],
    onChange: (v) => { state.scale = v; changed(); },
  });
  const numbersT = toggle({ label: { en: 'Show the numbers', id: 'Tampilkan bilangannya' }, key: 'numbers', value: false, onChange: (v) => { state.numbers = v; dirty = true; } });
  const restB = button({ label: { en: 'Sort the rest', id: 'Pilah sisanya' }, primary: true, onClick: () => { pile.filter((o) => !o.out).forEach((o, n) => add(o.i, o, n * 0.05)); } });
  const crateB = button({ label: { en: 'Another crate', id: 'Peti lain' }, onClick: () => { state.crate = (state.crate + 1) % CRATES.length; empty(); } });
  const againB = button({
    label: { en: 'Start again', id: 'Mulai lagi' },
    onClick: () => { state.crate = 0; state.key = 1; keyS.value = '1'; state.scale = '1'; scaleS.value = '1'; state.numbers = numbersT.value = false; state.row = 0; empty(); showRow(); },
  });
  for (const b of [restB, crateB, againB]) b.el.style.minHeight = '40px';
  ctrlPanel.append(setS.el, rows, row(restB, crateB, againB), keyS.el, scaleS.el, numbersT.el);

  // ---- Under the picture: what is going on, and questions
  const say = document.createElement('div');
  say.setAttribute('role', 'status');
  say.style.fontWeight = '600';
  const asked = document.createElement('div');
  asked.style.cssText = 'display:grid;gap:var(--space-2);justify-items:start';
  const askB = button({ label: { en: 'Ask me a question', id: 'Beri aku pertanyaan' }, onClick: ask });
  askB.el.style.minHeight = '40px';
  const qText = document.createElement('div'), qAnswers = document.createElement('div'), qWhy = document.createElement('div');
  qText.style.cssText = 'font-size:var(--type-md);font-weight:600';
  qAnswers.className = 'ctrl-row';
  qWhy.setAttribute('role', 'status');
  asked.append(askB.el, qText, qAnswers, qWhy);
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  below.append(say, asked, note);

  function clearQuestion() { qText.textContent = qWhy.textContent = ''; qAnswers.textContent = ''; }
  function ask() {
    const q = question({ votes: state.votes, key: state.key, scale: state.scale, set: set(), T, not: lastKind });
    clearQuestion();
    if (!q) { qText.textContent = set().crate ? T('The graphs are empty. Sort some fruit first.', 'Diagramnya masih kosong. Pilah beberapa buah dulu.') : T('The graphs are empty. Add some answers first.', 'Diagramnya masih kosong. Tambahkan beberapa jawaban dulu.'); return; }
    lastKind = q.kind;
    qText.textContent = q.text;
    for (const o of q.options) {
      const b = button({
        label: o.label,
        onClick: () => {
          qWhy.textContent = o.why;
          b.style.outline = `2px solid var(${o.ok ? '--color-ok' : '--color-danger'})`;
          b.setAttribute('aria-pressed', 'true');
          b.textContent = `${o.ok ? '✓' : '✗'} ${o.label}`;
        },
      }).el;
      b.style.minHeight = '40px'; b.style.minWidth = '48px'; b.style.justifyContent = 'center';
      qAnswers.appendChild(b);
    }
  }

  /** The counts, the key or the scale are different now: an old question no longer fits. */
  function changed() {
    dirty = true;
    if (qText.textContent) clearQuestion();
    const crate = set().crate, sum = state.votes.reduce((a, b) => a + b, 0), all = CRATES[state.crate].reduce((a, b) => a + b, 0), left = all - sum;
    lines.forEach((l, i) => {
      l.text.textContent = name(i);
      l.less.disabled = !state.votes[i]; l.more.disabled = state.votes[i] >= limit(i);
      l.less.style.opacity = l.less.disabled ? 0.4 : 1; l.more.style.opacity = l.more.disabled ? 0.4 : 1;
      l.less.setAttribute('aria-label', crate ? T(`${name(i)}: put one back into the crate`, `${name(i)}: kembalikan satu ke peti`) : T(`${name(i)}: one child fewer`, `${name(i)}: kurangi satu anak`));
      l.more.setAttribute('aria-label', crate ? T(`${name(i)}: put one into the graphs`, `${name(i)}: pindahkan satu ke diagram`) : T(`${name(i)}: one child more`, `${name(i)}: tambah satu anak`));
    });
    restB.el.hidden = crateB.el.hidden = !crate;
    restB.el.style.display = crateB.el.style.display = crate ? '' : 'none';
    restB.el.disabled = !left; restB.el.style.opacity = left ? 1 : 0.4;

    const quarter = state.votes.findIndex((v) => (v * 2) % state.key), crowded = Math.max(...state.votes) > 13 && state.scale === '1';
    let text;
    if (!crate) text = T(`${sum} ${unit(sum)} ${sum === 1 ? 'has' : 'have'} answered.`, `${sum} anak sudah menjawab.`);
    else if (!sum) text = T(`There are ${all} fruits in the crate. How many of each kind? Tap a fruit to sort it.`, `Ada ${all} buah di dalam peti. Berapa banyak tiap jenisnya? Ketuk sebuah buah untuk memilahnya.`);
    else if (left) text = T(`Sorted: ${sum}. Still in the crate: ${left}.`, `Sudah dipilah: ${sum}. Masih di dalam peti: ${left}.`);
    else text = T(`All ${all} fruits are sorted. Both graphs show the same fruits.`, `Semua ${all} buah sudah dipilah. Kedua diagram menunjukkan buah yang sama.`);
    const full = crate ? -1 : state.votes.indexOf(MAX), gone = state.votes.findIndex((v) => v > 0 && v <= SCALES[state.scale].from);
    if (full >= 0) text += T(` The row “${name(full)}” is full: there is room for ${MAX} answers.`, ` Baris “${name(full)}” sudah penuh: tempatnya hanya untuk ${MAX} jawaban.`);
    if (state.scale === 'trick') text += T(' Look out: this scale starts at 3, not at 0.', ' Perhatikan: skala ini mulai dari 3, bukan dari 0.') + (gone >= 0 ? T(` That is why “${name(gone)}” has no bar.`, ` Karena itu “${name(gone)}” tidak mempunyai batang.`) : '');
    else if (crowded) text += T(' There is no room for a number at every step. A scale with “every 2” is easier to read.', ' Tidak cukup tempat untuk bilangan di setiap langkah. Skala “setiap 2” lebih mudah dibaca.');
    if (quarter >= 0) text += T(` With this key the row “${name(quarter)}” ends with a quarter or three quarters of a picture. That is hard to read.`, ` Dengan keterangan ini, baris “${name(quarter)}” berakhir dengan seperempat atau tiga perempat gambar. Itu sulit dibaca.`);
    if (say.textContent !== text) say.textContent = text;
    note.textContent = (crate ? T('You can also drag a fruit out of the crate. The − button puts one back. ', 'Kamu juga dapat menyeret buah keluar dari peti. Tombol − mengembalikan satu buah. ') : T('Ask your classmates and tap one card for each answer. The − button takes one away. ', 'Tanyai teman sekelasmu dan ketuk satu kartu untuk tiap jawaban. Tombol − menguranginya. '))
      + T('Tap a row or a bar to mark it in all three pictures.', 'Ketuk sebuah baris atau batang untuk menandainya di ketiga gambar.');
    const counts = items().map((_, i) => `${name(i)} ${state.votes[i]}`).join(', ');
    cv.canvas.setAttribute('aria-label', `${crate ? (left ? T(`A wooden crate with ${left} ${unit(left)}`, `Peti kayu berisi ${left} buah`) : T('An empty wooden crate', 'Peti kayu yang kosong')) : T('Four cards for the answers', 'Empat kartu jawaban')}. ${T(`Tally marks, a picture graph and a bar chart show the same counts: ${counts}. In the picture graph 1 picture means ${state.key}.`, `Turus, diagram gambar, dan diagram batang menunjukkan banyak yang sama: ${counts}. Pada diagram gambar, 1 gambar berarti ${state.key}.`)}`);
  }

  const lab = labPanel({
    title: { en: 'Lab: same fruit, another key', id: 'Lab: buahnya sama, keterangannya lain' },
    filename: 'bar-charts-data.csv',
    sheetRows: 8,
    graph: false, // the rows of three kinds of fruit in one cloud of dots say nothing to a child; the sim itself has the graphs
    predict: {
      en: 'First, 1 picture in the picture graph means 1 fruit. Then it means 2 fruits, and then 4. What will happen to the row of the oranges in the picture graph? What will happen to the bar of the oranges in the bar chart?',
      id: 'Mula-mula 1 gambar pada diagram gambar berarti 1 buah. Kemudian 1 gambar berarti 2 buah, lalu 4 buah. Apa yang akan terjadi pada baris jeruk di diagram gambar? Apa yang akan terjadi pada batang jeruk di diagram batang?',
    },
    procedure: [
      { en: 'Choose “Fruit in the crate”. Press Start again and sort all the fruit. Look at the tally marks: how many oranges are there?', id: 'Pilih “Buah di dalam peti”. Tekan Mulai lagi dan pilah semua buah. Lihat turusnya: ada berapa jeruk?' },
      { en: 'Mark the row “Orange”. Let 1 picture mean 1. Press Record.', id: 'Tandai baris “Jeruk”. Atur 1 gambar berarti 1. Tekan tombol Catat.' },
      { en: 'Change only the key: 1 picture means 2, then 4. Record each time.', id: 'Ubah hanya keterangannya: 1 gambar berarti 2, lalu 4. Catat setiap kali.' },
      { en: 'Mark the row “Mango”. Record with 4, with 2 and with 1.', id: 'Tandai baris “Mangga”. Catat dengan 4, dengan 2, dan dengan 1.' },
      { en: 'Mark the row “Apple”. Record with 1 and with 2. What does the piece of a picture mean?', id: 'Tandai baris “Apel”. Catat dengan 1 dan dengan 2. Apa arti potongan gambarnya?' },
    ],
    columns: [
      { key: 'group', label: { en: 'Row', id: 'Baris' } },
      { key: 'key', label: { en: 'Key', id: '1 gambar =' } },
      { key: 'pictures', label: { en: 'Pictures', id: 'Gambar' }, format: (v) => pictures(v) },
      { key: 'votes', label: { en: 'Bar shows', id: 'Batang' } },
    ],
    conclude: {
      en: 'What changes when 1 picture means more, and what stays the same? How do you get the number of fruits from the pictures and the key? Use two rows of your table to show it.',
      id: 'Apa yang berubah ketika 1 gambar berarti lebih banyak, dan apa yang tetap? Bagaimana cara mendapatkan banyak buah dari gambar dan keterangannya? Tunjukkan dengan dua baris tabelmu.',
    },
    source: () => {
      const i = state.row, n = state.votes[i];
      if (!n) throw new Error(T(`The row “${name(i)}” is empty.`, `Baris “${name(i)}” masih kosong.`));
      return { group: name(i), key: state.key, pictures: n / state.key, votes: n };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const anim = loop((dt) => {
    let moving = flights.length > 0;
    for (const f of flights) f.t += dt;
    flights = flights.filter((f) => f.t < FLY);
    for (let i = 0; i < 4; i++) {
      const d = landed(i) - shown[i];
      if (!d) continue;
      moving = true;
      shown[i] = Math.abs(d) < 0.02 || anim.reduceMotion ? landed(i) : shown[i] + d * (1 - Math.exp(-12 * dt));
    }
    if (dirty || moving || size !== cv.resizes) { dirty = false; size = cv.resizes; draw(); }
  });
  fill();
  showRow();
  changed();
  anim.start();
  return () => {
    anim.stop();
    drag.destroy();
    cv.canvas.removeEventListener('click', onClick);
    cv.destroy();
  };
}

/** The same row of numbers every time, 0 … 1. */
function random(seed) {
  let a = seed;
  return () => { a = (a * 1103515245 + 12345) % 2147483648; return a / 2147483648; };
}
/** A colour made lighter (k > 0) or darker (k < 0). */
function tint(hex, k) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)));
  return `rgb(${c})`;
}
