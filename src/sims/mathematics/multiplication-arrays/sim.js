import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, slider } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
// Rendered with Blender for this sim, seen from straight above. One line for each kind of thing: an empty place, three full
// places (they fit beside each other in every direction) and three single things with nothing behind them.
const SHEET = new URL('./things.webp', import.meta.url).href;
const INK = '#1b2430', GROUPS = '#1d4ed8', EACH = '#a33a00', A = '#0f766e', B = '#7e22ce', PAPER = '#efe9dd';
const THINGS = {
  eggs: { line: 0, frame: '#a8a59c', edge: '#77746b', plain: ['#c9c6bd', '#d39a6a'], many: { en: 'eggs', id: 'telur' }, one: { en: 'egg', id: 'telur' }, name: { en: 'Eggs in a tray', id: 'Telur di rak telur' } },
  seedlings: { line: 1, frame: '#a87a48', edge: '#6d4a26', plain: ['#6b4a35', '#5a9c3a'], many: { en: 'seedlings', id: 'bibit' }, one: { en: 'seedling', id: 'bibit' }, name: { en: 'Seedlings in a bed', id: 'Bibit di bedengan' } },
  cookies: { line: 2, frame: '#b9bec4', edge: '#7d848c', plain: ['#dcc9ab', '#c98d4e'], many: { en: 'cookies', id: 'kue' }, one: { en: 'cookie', id: 'kue' }, name: { en: 'Cookies on a baking sheet', id: 'Kue di loyang' } },
};
const MAX = 10, MOST = 40;
const STEP = 0.55; // s for each row that is counted
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const kind = (r, c) => (r * 7 + c * 5 + ((r * c) % 4) * 3 + (r ^ c)) % 3; // which of the three pictures lies here
const sum = (n, each) => Array(n).fill(each).join(' + ');

export function mount(rootEl) {
  const make = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const main = make('div'), canvasWrap = make('div', 'position:relative;min-width:0');
  const words = make('div', 'display:grid;gap:var(--space-2);align-content:start;padding:var(--space-4);font-size:var(--type-md);line-height:1.45;min-width:0');
  const fact = make('div', 'font-size:1.75rem;font-weight:800;line-height:1.25;font-variant-numeric:tabular-nums');
  const lines = make('div', 'display:grid;gap:var(--space-2)');
  const message = make('div', 'font-weight:600');
  message.setAttribute('aria-live', 'polite');
  const note = make('div', 'color:var(--color-muted);font-size:var(--type-xs)');
  words.append(fact, lines, message, note);
  main.append(canvasWrap, words);
  const ctrlPanel = make('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { mode: 'array', thing: 'eggs', rows: 6, cols: 4, split: 2, cut: 'cols', total: 24, ownTotal: false };
  // `run`: something is moving. `done`: the question of this mode is answered. `first`: the array before it was turned.
  let run = null, done = false, first = null, turns = 0, dirty = true, grid = null, held = null, lastSaid = '';

  const wideAt = (w) => w >= 640;
  let wide = wideAt(main.clientWidth || 600);
  const arrange = () => {
    wide = wideAt(main.clientWidth || 600);
    main.style.display = wide ? 'grid' : 'block';
    main.style.gridTemplateColumns = 'minmax(0, 1.28fr) minmax(0, 1fr)';
    main.style.alignContent = 'start';
  };
  arrange();
  // On a wide page the controls stand beside the picture and get its height: it must be enough for all of them, or the last ones are hidden.
  const beside = () => getComputedStyle(rootEl).display === 'grid';
  const cv = createCanvas(canvasWrap, { aspect: (w) => (wide ? w / Math.min(Math.max(280, window.innerHeight - 60), Math.max(w, beside() ? 546 : 0)) : 1.04) }); // a turned phone is low
  cv.canvas.setAttribute('role', 'img');

  let sheet = null;
  const img = new Image();
  img.onload = () => { sheet = img; dirty = true; };
  img.src = SHEET; // until it is there, and if it fails, plain shapes are drawn

  // ---- Numbers
  const things = (n) => T(n === 1 ? THINGS[state.thing].one.en : THINGS[state.thing].many.en, THINGS[state.thing].many.id);
  const product = () => state.rows * state.cols;
  const last = () => (state.cut === 'cols' ? state.cols : state.rows) - 1; // the highest place where it can be cut
  const cutAt = () => clamp(state.split, 1, Math.max(1, last()));
  const parts = () => { const s = cutAt(), { rows: r, cols: c } = state; return state.cut === 'cols' ? [[r, s], [r, c - s]] : [[s, c], [r - s, c]]; };
  const divide = () => T('÷', ':');
  const pairs = (n) => { const out = []; for (let a = 1; a * a <= n; a++) if (n % a === 0) out.push([a, n / a]); return out; };

  // ---- Where the array lies
  const box = () => { const W = cv.width, H = cv.height, left = wide ? 44 : 34, right = wide ? 60 : 50, top = wide ? 50 : 40, bottom = 26; return { left, top, w: W - left - right, h: H - top - bottom, W, H }; };
  function target() {
    const b = box(), gap = state.mode === 'split' && last() > 0 ? 0.55 : 0;
    const w = state.cols + (state.cut === 'cols' ? gap : 0), h = state.rows + (state.cut === 'rows' ? gap : 0);
    const cell = Math.min(b.w / w, b.h / h, b.w / 5.2);
    return { cell, x: b.left + (b.w - w * cell) / 2, y: b.top + (b.h - h * cell) / 2 };
  }

  /** While the corner is dragged the array keeps its place and its size, and gets smaller only when it would not fit. */
  function targetHeld() {
    const b = box(), to = target(), cell = Math.min(held.cell, to.cell);
    return { cell, x: Math.min(held.gx, b.left + b.w - state.cols * cell), y: Math.min(held.gy, b.top + b.h - state.rows * cell) };
  }

  // ---- Pictures
  function cellPic(ctx, x, y, size, col, turn = 0) {
    const line = THINGS[state.thing].line;
    if (sheet) {
      const q = sheet.width / 7;
      if (turn) { ctx.save(); ctx.translate(x + size / 2, y + size / 2); ctx.rotate((turn * Math.PI) / 2); ctx.drawImage(sheet, col * q + 1.5, line * q + 1.5, q - 3, q - 3, -size / 2, -size / 2, size, size); ctx.restore(); } else ctx.drawImage(sheet, col * q + 1.5, line * q + 1.5, q - 3, q - 3, x, y, size, size);
      return;
    }
    const [ground, thing] = THINGS[state.thing].plain;
    if (col < 4) { ctx.fillStyle = ground; ctx.fillRect(x, y, size, size); }
    if (col > 0) { ctx.fillStyle = thing; ctx.strokeStyle = 'rgba(0,0,0,0.4)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(x + size / 2, y + size / 2, size * 0.34, size * 0.4, 0, 0, 7); ctx.fill(); ctx.stroke(); }
  }
  /** Rows r0 … and columns c0 … of the array, with the frame of the tray around them. */
  function tray(ctx, x, y, cell, r0, r1, c0, c1, full = () => true) {
    const w = (c1 - c0) * cell, h = (r1 - r0) * cell, rim = Math.max(3, cell * 0.12), t = THINGS[state.thing];
    ctx.save();
    ctx.shadowColor = 'rgba(40,30,15,0.45)'; ctx.shadowBlur = rim * 2.2; ctx.shadowOffsetY = rim * 0.8;
    ctx.fillStyle = t.frame; ctx.beginPath(); ctx.roundRect(x - rim, y - rim, w + 2 * rim, h + 2 * rim, rim * 1.5); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = t.edge; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
    for (let r = r0; r < r1; r++) {
      for (let c = c0; c < c1; c++) {
        let [i, j] = [r, c], [R, C] = [state.rows, state.cols]; // the same egg stays the same egg when the tray is turned
        for (let k = 0; k < turns; k++) { [i, j] = [C - 1 - j, i]; [R, C] = [C, R]; }
        cellPic(ctx, x + (c - c0) * cell - 0.3, y + (r - r0) * cell - 0.3, cell + 0.6, full(r, c) ? 1 + kind(i, j) : 0, turns);
      }
    }
  }
  function ring(ctx, x, y, w, h, color, width, inset) {
    if (h < 20) { ctx.strokeStyle = color; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(x - 1.5, y - 0.6, w + 3, h + 1.2, 4); ctx.stroke(); return; } // small places: a thin line that hides nothing
    const out = Math.min(3, h * 0.08); // beside the first and the last thing, not over them
    ctx.beginPath(); ctx.roundRect(x - out, y + inset, w + 2 * out, h - 2 * inset, Math.max(0, Math.min(12, h / 3)));
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = width + 2.5; ctx.stroke();
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }
  function chip(ctx, text, x, y, color, size = 15, filled = true) {
    ctx.font = `700 ${size}px ${FONT}`;
    const w = Math.max(size * 1.6, ctx.measureText(text).width + size * 0.8), h = size * 1.55;
    ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = filled ? color : '#fff'; ctx.fill(); ctx.strokeStyle = filled ? '#fff' : color; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = filled ? '#fff' : color; ctx.textAlign = 'center'; ctx.fillText(text, x, y + size * 0.36);
    return w;
  }
  function brace(ctx, x1, x2, y, text, color) { // a line with ends and a label on it, over the columns
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x1 + 2, y + 6); ctx.lineTo(x1 + 2, y); ctx.lineTo(x2 - 2, y); ctx.lineTo(x2 - 2, y + 6); ctx.stroke();
    chip(ctx, text, (x1 + x2) / 2, y - 2, color, 14, false);
  }

  function drawArray(ctx) {
    const { rows, cols, mode } = state, { x, y, cell } = grid, split = mode === 'split' && last() > 0;
    if (run?.kind === 'turn') {
      const u = Math.min(1, run.t / 1.3), k = u * u * (3 - 2 * u), cx = x + (cols * cell) / 2, cy = y + (rows * cell) / 2;
      const { to } = run, s = 1 + (to.cell / cell - 1) * k;
      ctx.save(); ctx.translate(cx + (to.cx - cx) * k, cy + (to.cy - cy) * k); ctx.rotate((k * Math.PI) / 2); ctx.scale(s, s);
      tray(ctx, (-cols * cell) / 2, (-rows * cell) / 2, cell, 0, rows, 0, cols);
      for (let r = 0; r < rows; r++) ring(ctx, (-cols * cell) / 2, (-rows * cell) / 2 + r * cell, cols * cell, cell, GROUPS, 2, 1.5);
      ctx.restore();
      return;
    }
    const counting = run?.kind === 'count' ? run.k : done ? Infinity : -1; // how many rows are counted
    if (split) {
      const s = cutAt(), gap = 0.55 * cell, [p, q] = parts(), byCols = state.cut === 'cols';
      const bx = byCols ? x + s * cell + gap : x, by = byCols ? y : y + s * cell + gap;
      tray(ctx, x, y, cell, 0, p[0], 0, p[1]);
      tray(ctx, bx, by, cell, byCols ? 0 : s, rows, byCols ? s : 0, cols);
      const show = (k, px, py, [r, c], color) => {
        for (let i = 0; i < r; i++) ring(ctx, px, py + i * cell, c * cell, cell, color, counting > (k ? p[0] : 0) + i || counting === Infinity ? 3.2 : 1.8, 1.5);
        if (byCols) brace(ctx, px, px + c * cell, y - (wide ? 20 : 16), String(c), color);
        else chip(ctx, String(r), px - (wide ? 24 : 18), py + (r * cell) / 2, color, 15);
        if (counting !== Infinity && counting < (k ? p[0] + q[0] : p[0])) return; // nothing may lie on the things while they are still to be counted
        const cxp = px + (c * cell) / 2, cyp = py + (r * cell) / 2;
        ctx.font = `800 ${wide ? 19 : 16}px ${FONT}`;
        const text = String(r * c), w = Math.max(34, ctx.measureText(text).width + 20);
        ctx.beginPath(); ctx.roundRect(cxp - w / 2, cyp - 17, w, 34, 17); ctx.fillStyle = color; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.fillText(text, cxp, cyp + 6.5);
      };
      show(0, x, y, p, A); show(1, bx, by, q, B);
      // the line of the cut, with its grip
      const g = cutPlace(), L = byCols ? [g.x, y - 6, g.x, y + rows * cell + 10] : [x - 6, g.y, x + cols * cell + 10, g.y];
      ctx.setLineDash([7, 5]); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(L[0], L[1]); ctx.lineTo(L[2], L[3]); ctx.stroke(); ctx.setLineDash([]);
      grip(ctx, g.x, g.y, byCols ? '↔' : '↕');
      if (byCols) for (let r = 0; r < rows; r++) if (cell > 17 || r % 2 === 0) chip(ctx, String(r + 1), x - (wide ? 24 : 18), y + (r + 0.5) * cell, GROUPS, Math.min(15, Math.max(10.5, cell * 0.42)));
      if (!byCols) brace(ctx, x, x + cols * cell, y - (wide ? 20 : 16), String(cols), EACH);
      return;
    }
    tray(ctx, x, y, cell, 0, rows, 0, cols);
    const size = Math.min(15, Math.max(10.5, cell * 0.42));
    for (let r = 0; r < rows; r++) {
      const on = r < counting, just = run?.kind === 'count' && r === counting - 1;
      if (run?.kind === 'count' && !on) { ctx.fillStyle = 'rgba(239,233,221,0.45)'; ctx.fillRect(x, y + r * cell, cols * cell, cell); }
      ring(ctx, x, y + r * cell, cols * cell, cell, just ? EACH : GROUPS, just ? 4 : 2, 1.5);
      chip(ctx, String(r + 1), x - (wide ? 26 : 19), y + (r + 0.5) * cell, GROUPS, size);
      if (on) { ctx.font = `800 ${just ? size + 4 : size + 1}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'left'; ctx.fillText(String((r + 1) * cols), x + cols * cell + (wide ? 14 : 10), y + (r + 0.5) * cell + size * 0.38); }
    }
    brace(ctx, x, x + cols * cell, y - (wide ? 20 : 16), String(cols), EACH);
    if (mode === 'array') { const g = cornerPlace(); grip(ctx, g.x, g.y, '⤡'); }
  }
  function grip(ctx, x, y, sign) {
    ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
    ctx.save(); ctx.translate(x, y); if (sign === '↕') ctx.rotate(Math.PI / 2); if (sign === '⤡') ctx.rotate(Math.PI / 4);
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.moveTo(-4, -4); ctx.lineTo(-8, 0); ctx.lineTo(-4, 4); ctx.moveTo(4, -4); ctx.lineTo(8, 0); ctx.lineTo(4, 4); ctx.stroke(); ctx.restore();
  }
  const cornerPlace = () => ({ x: Math.min(cv.width - 16, grid.x + state.cols * grid.cell + 10), y: Math.min(cv.height - 16, grid.y + state.rows * grid.cell + 10) });
  const cutPlace = () => { const s = cutAt(), { x, y, cell } = grid; return state.cut === 'cols' ? { x: x + s * cell + 0.275 * cell, y: y + state.rows * cell + 10 } : { x: x + state.cols * cell + 12, y: y + s * cell + 0.275 * cell }; };

  /** Sharing: a heap below, rows above. Thing k goes to row k % rows. */
  function shareLayout() {
    const { total, rows } = state, b = box(), each = Math.floor(total / rows), wideRow = Math.max(MAX, each), s = Math.min(50, b.w / 8);
    const inLine = Math.max(8, Math.ceil(total / 3)), deep = Math.ceil(total / inLine), pile = s * (1 + 0.5 * (deep - 1));
    const cell = Math.min(b.w / wideRow, (b.H - pile - 34) / rows), x = b.left + (b.w - wideRow * cell) / 2, spare = b.H - rows * cell - pile, y = Math.max(12, spare * 0.3);
    const heap = (k) => { const lineNo = Math.floor(k / inLine), n = Math.min(inLine, total - lineNo * inLine), i = k % inLine, w = Math.min(s * 0.92, (b.W - 30 - s) / Math.max(1, inLine - 1)); return [b.W / 2 + (i - (n - 1) / 2) * w, y + rows * cell + Math.max(16, spare * 0.3) + s / 2 + (deep - 1 - lineNo) * s * 0.5 + 2 * Math.sin(k * 5)]; };
    return { cell, x, y, wideRow, each, s, heap, gives: each * rows };
  }
  function drawShare(ctx) {
    const { rows, total } = state, l = shareLayout(), per = Math.min(0.22, 5.5 / Math.max(1, l.gives));
    const gone = run?.kind === 'share' ? run.t / per : done ? l.gives : 0; // how many have left the heap
    const landed = (k) => gone >= k + (run ? 1.6 : 1);
    tray(ctx, l.x, l.y, l.cell, 0, rows, 0, l.wideRow, (r, c) => c < l.each && landed(c * rows + r));
    const size = Math.min(15, Math.max(10.5, l.cell * 0.42));
    for (let r = 0; r < rows; r++) {
      let n = 0;
      while (n < l.each && landed(n * rows + r)) n++;
      ring(ctx, l.x, l.y + r * l.cell, l.wideRow * l.cell, l.cell, GROUPS, 2, 1.5);
      chip(ctx, String(r + 1), l.x - (wide ? 24 : 18), l.y + (r + 0.5) * l.cell, GROUPS, size);
      if (n) { ctx.font = `800 ${size + 2}px ${FONT}`; ctx.fillStyle = EACH; ctx.textAlign = 'left'; ctx.fillText(String(n), l.x + l.wideRow * l.cell + (wide ? 14 : 10), l.y + (r + 0.5) * l.cell + size * 0.38); }
    }
    for (let k = total - 1; k >= 0; k--) { // the last ones stay on the heap, if they do not make a full round
      if (k < l.gives && landed(k)) continue;
      const from = l.heap(k), u = k < l.gives ? clamp((gone - k) / 1.6, 0, 1) : 0, r = k % rows, c = Math.floor(k / rows), to = [l.x + (c + 0.5) * l.cell, l.y + (r + 0.5) * l.cell], q = u * u * (3 - 2 * u), s = l.s + (l.cell - l.s) * q;
      cellPic(ctx, from[0] + (to[0] - from[0]) * q - s / 2, from[1] + (to[1] - from[1]) * q - s / 2, s, 4 + (k % 3));
    }
  }

  function drawFactors(ctx) {
    const { total: n } = state, b = box();
    if (!done) { // the things without order
      const across = Math.max(3, Math.ceil(Math.sqrt(n * 1.15))), s = Math.min(76, (b.W - 40) / across), down = Math.ceil(n / across);
      for (let k = 0; k < n; k++) {
        const r = Math.floor(k / across), m = Math.min(across, n - r * across), c = k % across;
        cellPic(ctx, b.W / 2 + (c - m / 2) * s + s * 0.16 * Math.sin(k * 7.3), b.H / 2 + (r - down / 2) * s + s * 0.16 * Math.cos(k * 4.1), s, 4 + ((k * 2 + r) % 3));
      }
      return;
    }
    const P = pairs(n), label = 26, high = P.reduce((q, [a]) => q + a, 0), cell = Math.min((b.W - 36) / n, (b.H - 14 - P.length * (label + 12)) / high, 60), all = high * cell + P.length * (label + 12);
    let y = (b.H - all) / 2;
    for (const [r, c] of P) {
      const x = b.W / 2 - (c * cell) / 2;
      ctx.font = `700 ${wide ? 17 : 15}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = INK; ctx.fillText(`${r} × ${c}`, b.W / 2, y + 17);
      y += label;
      tray(ctx, x, y, cell, 0, r, 0, c);
      if (cell > 11) for (let i = 0; i < r; i++) ring(ctx, x, y + i * cell, c * cell, cell, GROUPS, 1.4, 0.8);
      y += r * cell + 12;
    }
  }

  function draw() {
    const ctx = cv.ctx, { W, H } = box();
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#f5f0e6'); g.addColorStop(1, '#e6decd');
    ctx.fillStyle = sheet ? g : PAPER; ctx.fillRect(0, 0, W, H);
    ctx.imageSmoothingQuality = 'high';
    if (state.mode === 'share') drawShare(ctx); else if (state.mode === 'factors') drawFactors(ctx); else drawArray(ctx);
  }

  // ---- Words beside the picture
  const mark = (text, color) => { const e = make('span', `color:var(--mark-${color});`, text); return e; };
  function para(...bits) { const e = make('div'); e.append(...bits); return e; }
  function setFact(...bits) { fact.replaceChildren(...bits.map((q) => (typeof q === 'string' ? q : mark(...q)))); }
  const say = (text) => { if (text !== lastSaid) { lastSaid = text; message.textContent = text; } };
  const facts = () => new Map(first ? first.known : []); // the totals that were counted on this tray, before and after a turn

  function tell() {
    dirty = true;
    const { mode, rows: r, cols: c, total } = state, N = product(), known = done ? String(N) : '?';
    const group = (n) => T(n === 1 ? 'group' : 'groups', 'kelompok');
    const reading = (rr, cc) => rr === 1 ? T(`1 row of ${cc}: 1 group, with ${cc} in it.`, `1 baris berisi ${cc}: 1 kelompok berisi ${cc}.`) : T(`${rr} ${rowsW(rr)} of ${cc}: ${rr} ${group(rr)}, with ${cc} in each.`, `${rr} baris berisi ${cc}: ${rr} kelompok, masing-masing berisi ${cc}.`);
    const L = [];
    if (mode === 'array') {
      setFact([String(r), 'groups'], ' × ', [String(c), 'each'], ` = ${known}`);
      L.push(para(reading(r, c)), para(`${r} × ${c} ${T('means', 'artinya')} ${r === 1 ? T(`${c}, once`, `${c}, satu kali`) : sum(r, c)}`));
      if (!run) say(done ? T(`Counted row by row: ${Array.from({ length: r }, (_, i) => (i + 1) * c).join(', ')}. There ${N === 1 ? 'is' : 'are'} ${N} ${things(N)}.`, `Dihitung baris demi baris: ${Array.from({ length: r }, (_, i) => (i + 1) * c).join(', ')}. Ada ${N} ${things(N)}.`) : T(`How many ${things(2)} are there? Think first, then count.`, `Ada berapa ${things(2)}? Pikirkan dulu, lalu hitung.`));
    } else if (mode === 'swap') {
      const seen = facts();
      if (done) seen.set(`${r}×${c}`, N);
      setFact([String(r), 'groups'], ' × ', [String(c), 'each'], ` = ${known}`);
      const line = (rr, cc, title) => { const e = para(make('b', '', `${title} `), reading(rr, cc), make('br'), `${rr} × ${cc} = ${rr === 1 ? '' : `${sum(rr, cc)} = `}`, make('b', '', String(seen.get(`${rr}×${cc}`) ?? '?'))); return e; };
      if (first) L.push(line(first.rows, first.cols, T('Before:', 'Sebelum:')));
      if (run?.kind !== 'turn') L.push(line(r, c, T('Now:', 'Sekarang:')));
      if (!run) {
        const both = first && seen.has(`${first.rows}×${first.cols}`) && seen.has(`${r}×${c}`);
        say(!first ? (done ? T('Now turn it. What will change, and what will not?', 'Sekarang putar. Apa yang akan berubah, dan apa yang tidak?') : T('Count row by row, or turn it first.', 'Hitung baris demi baris, atau putar dulu.'))
          : r === c ? T(`A square: after turning it is again ${r} ${rowsW(r)} of ${c}.`, `Ini persegi: setelah diputar, tetap ${r} baris berisi ${c}.`)
            : both ? T(`Now there ${r === 1 ? 'is' : 'are'} ${r} ${group(r)} of ${c} instead of ${c} ${group(c)} of ${r}. The total is the same, because we only turned it: ${c} × ${r} = ${r} × ${c}.`, `Sekarang ada ${r} kelompok berisi ${c}, bukan lagi ${c} kelompok berisi ${r}. Jumlahnya sama karena kita hanya memutarnya: ${c} × ${r} = ${r} × ${c}.`)
              : done ? T('Turn it back and count that one too.', 'Putar kembali dan hitung juga yang itu.') : T('The groups are different now. Is the total different too? Count.', 'Kelompoknya sekarang berbeda. Apakah jumlahnya juga berbeda? Hitung.'));
      }
    } else if (mode === 'split') {
      const word = state.cut === 'cols' ? T('column', 'kolom') : T('row', 'baris');
      if (last() < 1) {
        setFact(`${r} × ${c}`);
        say(T(`One ${word} cannot be cut into two parts. Choose more ${word}s.`, `Satu ${word} tidak bisa dipotong menjadi dua bagian. Pilih lebih banyak ${word}.`));
      } else {
        const [p, q] = parts(), [a, b] = [p[0] * p[1], q[0] * q[1]];
        setFact(`${r} × ${c} = `, [`${p[0]} × ${p[1]}`, 'a'], ' + ', [`${q[0]} × ${q[1]}`, 'b']);
        const part = (rr, cc) => T(`${rr} ${group(rr)} of ${cc}`, `${rr} kelompok berisi ${cc}`);
        L.push(para(mark(part(...p), 'a'), T(' and ', ' dan '), mark(part(...q), 'b')), para(`= ${done ? a : '?'} + ${done ? b : '?'}`), para(make('b', '', `= ${done ? N : '?'}`)));
        const only = last() === 1; // two rows or two columns: there is no other place
        if (!run) say(done ? T(`Together ${a} + ${b} = ${N}. `, `Bersama-sama ${a} + ${b} = ${N}. `) + (only ? T(`Two ${word}s can be cut at one place only.`, `Dua ${word} hanya bisa dipotong di satu tempat.`) : T('Cut at another place. What stays the same?', 'Potong di tempat lain. Apa yang tetap sama?'))
          : only ? T('Do you know both parts by heart?', 'Apakah kamu hafal kedua bagiannya?') : T('Do you know both parts by heart? If not, cut at another place.', 'Apakah kamu hafal kedua bagiannya? Kalau belum, potong di tempat lain.'));
      }
    } else if (mode === 'share') {
      const each = Math.floor(total / r), left = total - each * r;
      setFact(`${total} ${divide()} ${r} = `, done ? [String(each), 'each'] : '?', done && left ? T(` remainder ${left}`, ` sisa ${left}`) : '');
      L.push(para(T(`${total} ${things(total)} ${total === 1 ? 'is' : 'are'} shared equally into ${r} ${rowsW(r)}.`, `${total} ${things(total)} dibagi sama banyak ke dalam ${r} baris.`)));
      if (done) L.push(para(T(`Check: ${r} × ${each} = ${r * each}`, `Periksa: ${r} × ${each} = ${r * each}`) + (left ? T(`, and ${r * each} + ${left} = ${total}`, `, dan ${r * each} + ${left} = ${total}`) : '')));
      if (!run) say(done ? (each === 0 ? T(`There are more rows than ${things(2)}. Not every row can get one.`, `Jumlah baris lebih banyak daripada jumlah ${things(2)}. Tidak setiap baris bisa mendapat satu.`) : (r === 1 ? T(`The only row gets ${each}. `, `Satu-satunya baris mendapat ${each}. `) : T(`Each row gets ${each}. `, `Setiap baris mendapat ${each}. `)) + (left ? T(`${left} ${left === 1 ? 'is' : 'are'} left over.`, `Bersisa ${left}.`) : T('Nothing is left over.', 'Tidak ada sisa.'))) : T('How many does each row get? Is anything left over?', 'Setiap baris mendapat berapa? Apakah ada sisa?'));
    } else {
      const P = pairs(total), F = [...new Set(P.flat())].sort((a, b) => a - b), top = P.at(-1);
      setFact(`${total} ${things(total)}`);
      if (done) L.push(para(P.map(([a, b]) => `${a} × ${b}`).join(', '), total > 1 ? T(`. Turned: ${P.filter(([a, b]) => a !== b).map(([a, b]) => `${b} × ${a}`).join(', ')}.`, `. Kalau diputar: ${P.filter(([a, b]) => a !== b).map(([a, b]) => `${b} × ${a}`).join(', ')}.`) : '.'), para(T(`Factors of ${total}: `, `Faktor dari ${total}: `), make('b', '', F.join(', '))));
      if (!run) say(!done ? T(`In how many ways can ${total} ${things(total)} fill a tray, with the same number in every row and nothing left over?`, `Dengan berapa cara ${total} ${things(total)} dapat memenuhi sebuah wadah, dengan isi setiap baris sama banyak dan tanpa sisa?`)
        : total === 1 ? T('1 has only one factor: 1.', '1 hanya punya satu faktor: 1.')
          : F.length === 2 ? T(`Only one long row fits. ${total} has exactly two factors: it is a prime number.`, `Hanya satu baris panjang yang cocok. ${total} punya tepat dua faktor: ini bilangan prima.`)
            : top[0] === top[1] ? T(`${top[0]} × ${top[0]} is a square. That is why ${total} is called a square number.`, `${top[0]} × ${top[0]} berbentuk persegi. Karena itu ${total} disebut bilangan kuadrat.`)
              : T(`${P.length} different rectangles.`, `${P.length} persegi panjang yang berbeda.`));
    }
    lines.replaceChildren(...L);
    message.setAttribute('aria-live', run ? 'off' : 'polite');
    if (run) say(run.kind === 'count' ? T('Counting …', 'Menghitung …') : run.kind === 'turn' ? T('Turning …', 'Memutar …') : T('One for each row, again and again …', 'Satu untuk setiap baris, berulang-ulang …'));
    note.textContent = mode === 'factors' ? T('Turned rectangles are not drawn again. They have the same shape.', 'Persegi panjang yang diputar tidak digambar lagi. Bentuknya sama.')
      : mode === 'share' ? T('Sharing: one for each row, until there are not enough for another round.', 'Membagi: satu untuk setiap baris, sampai tidak cukup untuk satu putaran lagi.')
        : T('In this simulation the first number is the number of rows (groups). The second number tells how many are in each row.', 'Di simulasi ini bilangan pertama adalah banyak baris (kelompok). Bilangan kedua adalah isi setiap baris.');
    const show = (q, on) => { q.el.style.display = on ? '' : 'none'; };
    const plain = mode === 'array' || mode === 'swap' || mode === 'split';
    show(rowsS, mode !== 'factors'); show(colsS, plain); show(totalS, !plain); show(cutS, mode === 'split'); show(splitS, mode === 'split' && last() > 0); show(turnB, mode === 'swap');
    goB.label = { array: { en: 'Count row by row', id: 'Hitung baris demi baris' }, swap: { en: 'Count row by row', id: 'Hitung baris demi baris' }, split: { en: 'Count both parts', id: 'Hitung kedua bagian' }, share: { en: 'Share them out', id: 'Bagikan' }, factors: { en: 'Find all rectangles', id: 'Cari semua persegi panjang' } }[mode];
    goB.el.disabled = mode === 'split' && last() < 1;
    picture();
  }
  const rowsW = (n) => T(n === 1 ? 'row' : 'rows', 'baris');
  function picture() {
    const { mode, rows: r, cols: c, total } = state, where = tray_();
    const text = mode === 'share' ? T(`${total} ${things(total)} and ${r} ${rowsW(r)}. `, `${total} ${things(total)} dan ${r} baris. `) + message.textContent
      : mode === 'factors' ? (done ? T(`${total} ${things(total)} in rectangles: `, `${total} ${things(total)} dalam persegi panjang: `) + pairs(total).map(([a, b]) => `${a} × ${b}`).join(', ') : T(`${total} ${things(total)} without order.`, `${total} ${things(total)} yang belum teratur.`))
        : mode === 'split' && last() > 0 ? T(`${r} ${rowsW(r)} of ${c} ${things(2)}, cut into two parts: ${parts().map(([a, b]) => `${a} ${rowsW(a)} of ${b}`).join(' and ')}.`, `${r} baris berisi ${c} ${things(2)}, dipotong menjadi dua bagian: ${parts().map(([a, b]) => `${a} baris berisi ${b}`).join(' dan ')}.`)
          : T(`${r} ${rowsW(r)} of ${c} ${things(c)} ${where}.`, `${r} baris berisi ${c} ${things(c)} ${where}.`) + (done ? T(` ${r * c} in all.`, ` Semuanya ${r * c}.`) : '');
    cv.canvas.setAttribute('aria-label', text);
  }
  const tray_ = () => ({ eggs: T('in a tray', 'di rak telur'), seedlings: T('in a bed', 'di bedengan'), cookies: T('on a baking sheet', 'di loyang') }[state.thing]);

  // ---- Doing things
  function fresh(keepFirst = false) { run = null; done = false; if (!keepFirst) { first = null; turns = 0; } }
  function change(what) {
    Object.assign(state, what);
    if (!state.ownTotal && !['share', 'factors'].includes(state.mode)) { state.total = Math.min(MOST, product()); totalS.value = state.total; }
    fresh();
    tell();
  }
  function end() { // what is running comes to its end at once
    if (!run) return;
    const r = run;
    run = null;
    if (r.kind === 'turn') { [state.rows, state.cols] = [state.cols, state.rows]; rowsS.value = state.rows; colsS.value = state.cols; turns = (turns + 1) % 4; done = first.known.has(`${state.rows}×${state.cols}`); grid = target(); } else done = true;
    if (first && done) first.known.set(`${state.rows}×${state.cols}`, product());
    tell();
  }
  function go() {
    if (run?.kind === 'turn') end();
    if (run) { end(); return; }
    done = false;
    run = { kind: state.mode === 'share' ? 'share' : 'count', t: 0, k: 0 };
    if (reduce || state.mode === 'factors') end(); else tell();
  }
  function turn() {
    end();
    const known = facts();
    if (done) known.set(`${state.rows}×${state.cols}`, product());
    first = { rows: state.rows, cols: state.cols, known };
    grid = target();
    const swapped = { ...state };
    [state.rows, state.cols] = [state.cols, state.rows];
    const to = target();
    const [r, c] = [state.rows, state.cols];
    Object.assign(state, { rows: swapped.rows, cols: swapped.cols });
    done = false;
    run = { kind: 'turn', t: 0, to: { cell: to.cell, cx: to.x + (c * to.cell) / 2, cy: to.y + (r * to.cell) / 2 } };
    if (reduce) end(); else tell();
  }

  // ---- Grips: the corner makes the array bigger or smaller, the cut can be moved
  const spots = () => (!grid || run ? [] : state.mode === 'array' ? [{ id: 'corner', ...cornerPlace() }] : state.mode === 'split' && last() > 0 ? [{ id: 'cut', ...cutPlace() }] : []);
  const KEY = 1000; // an arrow key: one row or one column, however large a place is
  const drag = dragHandle(cv.canvas, {
    hitTest: (x, y) => spots().find((q) => Math.hypot(q.x - x, q.y - y) < 24)?.id ?? null,
    onStart(id, x, y) {
      const at = cv.canvas.getBoundingClientRect(), { rows, cols } = state, { cell } = grid;
      // on a small screen the steps are shorter, so that a finger reaches more columns before the edge
      const step = (room, n) => clamp(room / Math.max(1, MAX - n), 18, cell);
      held = { id, x, y, rows, cols, split: cutAt(), cell, gx: grid.x, gy: grid.y, more: [step(window.innerWidth - at.left - x, cols), step(window.innerHeight - at.top - y, rows)] };
    },
    onDrag(id, x, y) {
      if (!held) return;
      const by = (d, more) => (Math.abs(d) >= KEY ? Math.sign(d) : Math.round(d / (d > 0 && id === 'corner' ? more : held.cell))), dx = by(x - held.x, held.more[0]), dy = by(y - held.y, held.more[1]);
      if (id === 'corner') {
        const rows = clamp(held.rows + dy, 1, MAX), cols = clamp(held.cols + dx, 1, MAX);
        if (rows === state.rows && cols === state.cols) return;
        rowsS.value = rows; colsS.value = cols;
        change({ rows, cols });
      } else {
        const split = clamp(held.split + (state.cut === 'cols' ? dx : dy), 1, last());
        if (split === cutAt()) return;
        splitS.value = split;
        change({ split });
      }
    },
    onEnd() { held = null; dirty = true; },
    handles: () => spots().map((q) => ({ ...q, label: q.id === 'corner' ? T('Corner of the array: arrow keys change rows and columns', 'Sudut larik: tombol panah mengubah baris dan kolom') : T('Place of the cut: arrow keys move it', 'Tempat potongan: tombol panah menggesernya') })),
    keyStep: KEY,
  });

  // ---- Controls
  const modeS = select({
    label: { en: 'What to do', id: 'Kegiatan' }, key: 'mode', value: 'array',
    options: [
      { value: 'array', label: { en: 'Rows and columns', id: 'Baris dan kolom' } },
      { value: 'swap', label: { en: 'Turn it', id: 'Putar' } },
      { value: 'split', label: { en: 'Cut it into two parts', id: 'Potong menjadi dua bagian' } },
      { value: 'share', label: { en: 'Share into rows', id: 'Bagi ke dalam baris' } },
      { value: 'factors', label: { en: 'All rectangles for one number', id: 'Semua persegi panjang untuk satu bilangan' } },
    ],
    onChange: (v) => { change({ mode: v }); grid = target(); },
  });
  const thingS = select({ label: { en: 'Things', id: 'Benda' }, key: 'thing', value: 'eggs', options: Object.entries(THINGS).map(([value, q]) => ({ value, label: q.name })), onChange: (v) => { state.thing = v; tell(); } });
  const rowsS = slider({ label: { en: 'Rows (groups)', id: 'Baris (kelompok)' }, key: 'rows', min: 1, max: MAX, step: 1, value: 6, onInput: (v) => change({ rows: v }) });
  const colsS = slider({ label: { en: 'Columns (in each row)', id: 'Kolom (isi setiap baris)' }, key: 'cols', min: 1, max: MAX, step: 1, value: 4, onInput: (v) => change({ cols: v }) });
  const totalS = slider({ label: { en: 'Number of things', id: 'Banyak benda' }, key: 'total', min: 1, max: MOST, step: 1, value: 24, onInput: (v) => change({ total: v, ownTotal: true }) });
  const cutS = select({ label: { en: 'Cut between', id: 'Potong di antara' }, key: 'cut', value: 'cols', options: [{ value: 'cols', label: { en: 'columns', id: 'kolom' } }, { value: 'rows', label: { en: 'rows', id: 'baris' } }], onChange: (v) => change({ cut: v }) });
  const splitS = slider({ label: { en: 'Cut after number', id: 'Potong setelah nomor' }, key: 'split', min: 1, max: MAX - 1, step: 1, value: 2, onInput: (v) => { change({ split: v }); if (last() > 0 && v > last()) { state.split = last(); splitS.value = state.split; } } });
  const goB = button({ label: { en: 'Count row by row', id: 'Hitung baris demi baris' }, primary: true, onClick: go });
  const turnB = button({ label: { en: 'Turn it', id: 'Putar' }, onClick: turn });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    Object.assign(state, { thing: 'eggs', rows: 6, cols: 4, split: 2, cut: 'cols', total: 24, ownTotal: false });
    thingS.value = 'eggs'; rowsS.value = 6; colsS.value = 4; splitS.value = 2; cutS.value = 'cols'; totalS.value = 24;
    fresh(); tell(); grid = target();
  } });
  for (const q of [goB, turnB, again]) q.el.style.minHeight = '44px';
  ctrlPanel.append(modeS.el, thingS.el, totalS.el, rowsS.el, colsS.el, cutS.el, splitS.el, row(again));
  fact.after(row(goB, turnB)); // beside the picture: on a phone the tray must stay in view while it is counted

  const lab = labPanel({
    title: { en: 'Lab: rows and columns change places', id: 'Lab: baris dan kolom bertukar tempat' },
    filename: 'multiplication-arrays-data.csv',
    predict: {
      en: 'One egg tray has 7 rows of 3 eggs. Another tray has 3 rows of 7 eggs. Which tray holds more eggs, or do both hold the same number? Draw or write how you know.',
      id: 'Satu rak telur berisi 7 baris, setiap baris 3 telur. Rak lain berisi 3 baris, setiap baris 7 telur. Rak mana yang berisi lebih banyak telur, atau apakah isinya sama banyak? Gambar atau tulis bagaimana kamu tahu.',
    },
    procedure: [
      { en: 'Under “What to do” choose “Rows and columns”. Set 7 rows and 3 columns. Say how many groups there are and how many are in each. Then press “Count row by row” and record.', id: 'Pada “Kegiatan” pilih “Baris dan kolom”. Atur 7 baris dan 3 kolom. Sebutkan ada berapa kelompok dan berapa isi setiap kelompok. Lalu tekan “Hitung baris demi baris” dan catat.' },
      { en: 'Set 3 rows and 7 columns. Count and record again.', id: 'Atur 3 baris dan 7 kolom. Hitung dan catat lagi.' },
      { en: 'Choose two numbers yourself. Count and record them in both orders.', id: 'Pilih sendiri dua bilangan. Hitung dan catat keduanya dalam dua urutan.' },
      { en: 'Now find as many trays with exactly 24 eggs as you can. Record each one.', id: 'Sekarang temukan sebanyak mungkin rak yang berisi tepat 24 telur. Catat semuanya.' },
    ],
    columns: [
      { key: 'rows', label: { en: 'Rows', id: 'Baris' } },
      { key: 'cols', label: { en: 'Columns', id: 'Kolom' } },
      { key: 'product', label: { en: 'Total', id: 'Hasil' } },
      { key: 'fact', label: { en: 'Written as', id: 'Ditulis' } },
    ],
    graph: false,
    sheetRows: 8,
    conclude: {
      en: 'What changes when rows and columns change places, and what stays the same? Write two pairs of facts from your table that show it. How many different trays with 24 eggs did you find?',
      id: 'Apa yang berubah saat baris dan kolom bertukar tempat, dan apa yang tetap sama? Tulis dua pasang perkalian dari tabelmu yang menunjukkannya. Berapa rak berbeda dengan 24 telur yang kamu temukan?',
    },
    source: () => {
      if (!['array', 'swap'].includes(state.mode)) throw new Error(T('Choose “Rows and columns” first', 'Pilih “Baris dan kolom” dulu'));
      if (!done) throw new Error(T('Count row by row first', 'Hitung baris demi baris dulu'));
      const { rows: r, cols: c } = state;
      return { rows: r, cols: c, product: r * c, fact: `${r} × ${c} = ${r * c}` };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // Colours of the numbers, readable on the light and on the dark page
  const style = make('style');
  style.textContent = '.mult-arrays{--mark-groups:#1d4ed8;--mark-each:#a33a00;--mark-a:#0f766e;--mark-b:#7e22ce}@media (prefers-color-scheme:dark){.mult-arrays{--mark-groups:#8ab4ff;--mark-each:#ffb27a;--mark-a:#5eead4;--mark-b:#d8b4fe}}';
  words.className = 'mult-arrays';
  words.prepend(style);

  // ---- Every frame: draw only when something changes
  let resizes = -1, width = 0;
  const animator = loop((dt) => {
    if (main.clientWidth !== width) { width = main.clientWidth; arrange(); }
    if (cv.width < 160) return; // not laid out yet: there is no room to draw in
    if (cv.resizes !== resizes) { resizes = cv.resizes; grid = target(); dirty = true; }
    if (run) {
      run.t += dt; dirty = true;
      if (run.kind === 'count') { const n = state.rows * (state.mode === 'split' && state.cut === 'cols' ? 2 : 1), step = Math.min(STEP, 4.5 / n); run.k = Math.floor(run.t / step) + 1; if (run.k > n) end(); }
      else if (run.kind === 'turn') { if (run.t > 1.4) end(); }
      else { const l = shareLayout(), per = Math.min(0.22, 5.5 / Math.max(1, l.gives)); if (run.t / per > l.gives + 1.6) end(); }
    }
    if (!run) { // glide to the new size
      const to = held?.id === 'corner' ? targetHeld() : target(), k = reduce ? 1 : Math.min(1, dt * 12);
      if (Math.abs(to.cell - grid.cell) + Math.abs(to.x - grid.x) + Math.abs(to.y - grid.y) > 0.4) { for (const q of ['cell', 'x', 'y']) grid[q] += (to[q] - grid[q]) * k; dirty = true; } else if (to.cell !== grid.cell || to.x !== grid.x) { grid = to; dirty = true; }
    }
    if (dirty) { dirty = false; draw(); }
  });
  const reduce = animator.reduceMotion;
  tell();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
