import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';
import { MOST, factors, gcd, lcm, rectangles } from './data.js';

// Rendered with Blender for this site: glazed tiles (3 with a flower, 3 with a star) and a wooden table.
const PICTURES = { tiles: new URL('./tiles.webp', import.meta.url).href, wood: new URL('./wood.webp', import.meta.url).href };
const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const TINY = 9;                                        // px: smaller tiles are not drawn one by one
const INK = '#1b2430', GOLD = '#ffd23f';
const COLOR = [{ fill: '#2f6cae', mark: '#d8ecf8' }, { fill: '#d0692b', mark: '#ffe6bd' }];
const NAME = [{ en: 'blue', id: 'biru' }, { en: 'orange', id: 'jingga' }];
const name = (k) => T(NAME[k].en, NAME[k].id);
const tilesOf = (n) => T(n === 1 ? '1 tile' : `${n} tiles`, `${n} ubin`);
const rowsOf = (n) => T(n === 1 ? '1 row' : `${n} rows`, `${n} baris`);
const list = (a) => a.join(', ');

export function mount(rootEl) {
  const make = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const main = make('div'), canvasWrap = make('div', 'position:relative');
  const below = make('div', 'display:grid;gap:var(--space-3);padding:var(--space-3);font-size:var(--type-sm)');
  const near = make('div', 'display:grid;gap:var(--space-3)');       // on a phone the controls lie right under the picture
  const message = make('div', 'font-weight:600;font-size:var(--type-md);line-height:1.45;min-height:3em');
  message.setAttribute('aria-live', 'polite');
  const book = make('div', 'display:grid;gap:8px;padding:var(--space-3);border:1px solid var(--color-border);border-radius:10px;align-content:start');
  const note = make('div', 'color:var(--color-muted);font-size:var(--type-xs)');
  below.append(near, message, book, note); main.append(canvasWrap, below);
  const ctrlPanel = make('div'); ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / Math.round(w * 0.92) : w / Math.round(Math.min(430, w * 0.5))) });
  cv.canvas.setAttribute('role', 'img');

  const state = { mode: 'one', a: 6, b: 8, rows: 4, cars: [1, 1], met: false, auto: false };
  const kept = new Map(), whole = new Set();             // what was found for each number and pair; whole = finished
  const shared = new Map(), greatest = new Set(), least = new Set();
  const pair = () => `${state.a},${state.b}`;
  const bag = (map, key) => { if (!map.has(key)) map.set(key, new Set()); return map.get(key); };
  let dirty = true, asked = '';
  const pics = {};
  for (const [n, src] of Object.entries(PICTURES)) { const img = new Image(); img.onload = () => { pics[n] = img; dirty = true; }; img.src = src; }

  // ---- Where the tiles lie. Every tile glides to its new place, so that you see: the number stays the same.
  const pieces = [0, 1].map(() => Array.from({ length: MOST }, () => ({ x: 0, y: 0, s: 0, a: 0 })));
  const numbers = () => (state.mode === 'one' ? [state.a] : [state.a, state.b]);
  const blocks = () => numbers().map((n) => { const cols = Math.floor(n / state.rows), rest = n % state.rows; return { n, cols, rest, wide: cols + (rest ? (cols ? 1.4 : 1) : 0) }; });
  const small = () => cv.width < 600;
  function plan() {
    const { ctx } = cv, size = small() ? 12 : 14; ctx.font = `700 ${size}px ${FONT}`;
    const W = cv.width, H = cv.height, left = Math.max(small() ? 62 : 104, ctx.measureText(rowsOf(state.rows)).width + size * 0.9 + 22), right = 16, top = 34, bottom = 44, bs = blocks(), gap = bs.length > 1 ? (small() ? 26 : 60) : 0;
    const s = Math.min(small() ? 42 : 52, (W - left - right - gap) / bs.reduce((q, b) => q + b.wide, 0), (H - top - bottom) / state.rows);
    let x = left + Math.max(0, (W - left - right - gap - s * bs.reduce((q, b) => q + b.wide, 0)) / 2); const y = top + Math.max(0, (H - top - bottom - s * state.rows) / 2);
    return { s, y, blocks: bs.map((b) => { const q = { ...b, x }; x += b.wide * s + gap; return q; }) };
  }
  const spot = (p, b, i) => { const c = Math.floor(i / state.rows), r = i % state.rows, loose = c >= b.cols; return { x: b.x + (c + (loose && b.cols ? 0.4 : 0)) * p.s, y: p.y + r * p.s, s: p.s, a: loose ? ((i * 37) % 7 - 3) * 0.03 : 0 }; };
  function glide(dt) {
    if (state.mode === 'trains') return false;
    const p = plan(), k = still || dt === null ? 1 : 1 - Math.exp(-dt * 9); let moving = false;
    p.blocks.forEach((b, j) => { for (let i = 0; i < b.n; i++) { const q = pieces[j][i], to = spot(p, b, i); if (!q.s) Object.assign(q, to); for (const v of ['x', 'y', 's', 'a']) { const d = to[v] - q[v]; if (Math.abs(d) > 0.02) { q[v] += d * k; moving = true; } else q[v] = to[v]; } } for (let i = b.n; i < MOST; i++) pieces[j][i].s = 0; });
    if (p.blocks.length < 2) for (const q of pieces[1]) q.s = 0;
    return moving;
  }

  // ---- Drawing
  function tile(ctx, kind, i, x, y, s, turn = 0) {
    ctx.save(); ctx.translate(x + s / 2, y + s / 2); if (turn) ctx.rotate(turn);
    const h = s / 2; ctx.fillStyle = 'rgba(45,25,8,0.32)'; ctx.beginPath(); ctx.roundRect(-h + s * 0.05, -h + s * 0.07, s * 0.97, s * 0.97, s * 0.1); ctx.fill();
    if (pics.tiles) ctx.drawImage(pics.tiles, (i % 3) * 104, kind * 104, 104, 104, -h, -h, s, s);
    else {
      const c = COLOR[kind]; ctx.fillStyle = c.fill; ctx.beginPath(); ctx.roundRect(-h * 0.95, -h * 0.95, s * 0.95, s * 0.95, s * 0.08); ctx.fill(); ctx.fillStyle = c.mark; ctx.beginPath();
      if (kind) { ctx.moveTo(0, -h * 0.6); ctx.lineTo(h * 0.6, 0); ctx.lineTo(0, h * 0.6); ctx.lineTo(-h * 0.6, 0); } else ctx.arc(0, 0, h * 0.5, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  function pill(ctx, text, x, y, { size = small() ? 12 : 14, fill = 'rgba(255,255,255,0.94)', align = 'center' } = {}) {
    ctx.font = `700 ${size}px ${FONT}`; const w = ctx.measureText(text).width + size * 0.9, h = size * 1.55;
    if (align === 'right') x -= w / 2; x = Math.max(w / 2 + 3, Math.min(cv.width - w / 2 - 3, x));
    ctx.fillStyle = fill; ctx.strokeStyle = 'rgba(27,36,48,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h * 0.35); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(text, x, y + size * 0.35); return w;
  }
  const line = (ctx, ...p) => { ctx.beginPath(); p.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.stroke(); };
  function table(ctx) {
    const W = cv.width, H = cv.height;
    if (pics.wood) { const q = Math.max(W / 720, H / 468); ctx.drawImage(pics.wood, 0, 0, 720 * q, 468 * q); ctx.fillStyle = 'rgba(255,244,225,0.30)'; ctx.fillRect(0, 0, W, H); } else { ctx.fillStyle = '#dcb98a'; ctx.fillRect(0, 0, W, H); }
  }
  function sum(b) { const { rows } = state; return b.cols ? (b.rest ? T(`${rows} × ${b.cols} + ${b.rest} = ${b.n}`, `${rows} × ${b.cols} + ${b.rest} = ${b.n}`) : `${rows} × ${b.cols} = ${b.n}`) : tilesOf(b.n); }
  function drawBlocks(ctx) {
    const p = plan(), { s, y } = p, high = s * state.rows;
    const big = small() ? 13 : 16, at = p.blocks.map((b) => b.x + (b.wide * s) / 2);
    if (at.length > 1) { ctx.font = `700 ${big}px ${FONT}`; const [w0, w1] = p.blocks.map((b) => ctx.measureText(sum(b)).width + big * 0.9), near = (w0 + w1) / 2 + 8 - (at[1] - at[0]); if (near > 0) { at[0] = Math.max(w0 / 2 + 3, at[0] - near / 2); at[1] = at[0] + (w0 + w1) / 2 + 8; } }
    p.blocks.forEach((b, j) => {
      if (!b.rest) { ctx.fillStyle = 'rgba(255,210,63,0.95)'; ctx.beginPath(); ctx.roundRect(b.x - 5, y - 5, b.cols * s + 10, high + 10, 7); ctx.fill(); }
      else { // the empty places in the last column
        ctx.strokeStyle = 'rgba(80,45,15,0.8)'; ctx.lineWidth = 1.3; ctx.setLineDash([Math.max(2, s * 0.12), Math.max(2, s * 0.1)]);
        for (let r = b.rest; r < state.rows; r++) { ctx.beginPath(); ctx.roundRect(b.x + (b.cols ? b.cols + 0.4 : 0) * s + s * 0.08, y + r * s + s * 0.08, s * 0.84, s * 0.84, s * 0.08); ctx.stroke(); } ctx.setLineDash([]);
      }
      for (let i = 0; i < b.n; i++) { const q = pieces[j][i]; if (q.s) tile(ctx, j, i * 2 + Math.floor(i / state.rows), q.x, q.y, q.s, q.a); }
      ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      if (b.cols) { const x1 = b.x + b.cols * s; line(ctx, [b.x + 1, y - 9], [b.x + 1, y - 13], [x1 - 1, y - 13], [x1 - 1, y - 9]); pill(ctx, String(b.cols), (b.x + x1) / 2, y - 18); }
      pill(ctx, sum(b), at[j], y + high + 22, { size: big, fill: b.rest ? 'rgba(255,255,255,0.94)' : '#fff3c4' });
    });
    const x = p.blocks[0].x - 9; ctx.strokeStyle = INK; ctx.lineWidth = 1.4; line(ctx, [x, y + 1], [x - 4, y + 1], [x - 4, y + high - 1], [x, y + high - 1]);
    pill(ctx, rowsOf(state.rows), x - 9, y + high / 2, { align: 'right' });
  }
  let zoom = 0;                                            // tiles seen beside each other, follows the trains
  const needed = () => Math.max(state.cars[0] * state.a, state.cars[1] * state.b, state.a + state.b, 12) * 1.04;
  function drawTrains(ctx) {
    const W = cv.width, H = cv.height, x0 = small() ? 16 : 28, s = Math.min(46, (W - x0 - 22) / zoom), high = s < TINY ? (small() ? 20 : 26) : s, mid = H * 0.5, gap = small() ? 34 : 40, size = small() ? 11 : 13;
    const len = [state.cars[0] * state.a, state.cars[1] * state.b], L = lcm(state.a, state.b), both = Math.min(...len), ys = [mid - gap / 2 - high, mid + gap / 2];
    ctx.fillStyle = '#6b4320'; ctx.beginPath(); ctx.roundRect(x0 - 11, ys[0] - 14, 9, ys[1] + high + 14 - ys[0] + 14, 3); ctx.fill();   // the bar at which both begin
    [state.a, state.b].forEach((n, k) => {
      const y = ys[k], car = n * s;
      for (let c = 0; c < state.cars[k]; c++) {
        const x = x0 + c * car;
        ctx.fillStyle = '#3a2412'; ctx.beginPath(); ctx.roundRect(x + 0.6, y - 2.5, Math.max(1, car - 1.2), high + 5, Math.min(5, car * 0.3)); ctx.fill();
        if (s >= TINY) for (let i = 0; i < n; i++) tile(ctx, k, c + i, x + i * s, y, s);
        else { ctx.fillStyle = COLOR[k].fill; ctx.fillRect(x + 1.6, y, Math.max(0.6, car - 3.2), high); if (car > 5) { ctx.fillStyle = COLOR[k].mark; ctx.beginPath(); if (k) { const h = Math.min(high, car) * 0.28, mx = x + car / 2, my = y + high / 2; ctx.moveTo(mx, my - h); ctx.lineTo(mx + h, my); ctx.lineTo(mx, my + h); ctx.lineTo(mx - h, my); } else ctx.arc(x + car / 2, y + high / 2, Math.min(high, car) * 0.24, 0, 7); ctx.fill(); } }
      }
      // the numbers at the ends of the strips
      ctx.font = `700 ${size}px ${FONT}`; const last = state.cars[k], wide = ctx.measureText(String(last * n)).width + 15, each = Math.max(1, Math.ceil(wide / car)), yy = k ? y + high + 17 : y - 17;
      for (let c = 1; c <= last; c++) if (c === last || (c % each === 0 && (last - c) * car >= wide)) { const x = x0 + c * car; ctx.strokeStyle = INK; ctx.lineWidth = 1.2; line(ctx, [x, k ? y + high + 2 : y - 2], [x, k ? y + high + 8 : y - 8]); pill(ctx, String(c * n), x, yy, { size }); }
    });
    for (let m = L; m <= both; m += L) { // both trains have a joint here
      const x = x0 + m * s; ctx.strokeStyle = INK; ctx.lineWidth = 5; line(ctx, [x, ys[0] - 4], [x, ys[1] + high + 4]); ctx.strokeStyle = GOLD; ctx.lineWidth = 2.6; line(ctx, [x, ys[0] - 4], [x, ys[1] + high + 4]);
      if (m === L || L * s > 46) pill(ctx, String(m), x, mid, { size: size + 2, fill: GOLD });
    }
  }
  function draw() { const { ctx } = cv; if (cv.width < 120) return; ctx.clearRect(0, 0, cv.width, cv.height); table(ctx); if (state.mode === 'trains') drawTrains(ctx); else drawBlocks(ctx); }

  // ---- What the student does
  const full = (n) => n % state.rows === 0;
  function look() {
    const { a, b, rows, mode } = state;
    if (mode === 'one') {
      if (whole.has(a) && full(a)) return verdict(a);
      return full(a) ? T(`${rowsOf(rows)} of ${a / rows}: a full rectangle.`, `${rowsOf(rows)}${rows === 1 ? ' berisi' : ', masing-masing'} ${a / rows} ubin: persegi panjang yang penuh.`) : rows > a ? T(`${tilesOf(a)} ${a === 1 ? 'is' : 'are'} not enough for ${rowsOf(rows)}.`, `${tilesOf(a)} tidak cukup untuk ${rowsOf(rows)}.`) : T(`${rowsOf(rows)}: not a full rectangle. ${a % rows === 1 ? '1 tile is' : `${a % rows} tiles are`} left over.`, `${rowsOf(rows)}: persegi panjangnya tidak penuh. Tersisa ${tilesOf(a % rows)}.`);
    }
    if (mode === 'rows') {
      if (greatest.has(pair()) && rows === gcd(a, b)) return T(`${rows} is the largest number of rows that fits both. It is the greatest common factor (GCF) of ${a} and ${b}.`, `${rows} adalah jumlah baris terbanyak yang cocok untuk keduanya. Inilah faktor persekutuan terbesar (FPB) dari ${a} dan ${b}.`);
      const [p, q] = [full(a), full(b)], poor = [a, b].findIndex((n) => n < rows);
      if (p && q) return T(`${rowsOf(rows)}: both rectangles are full.`, `${rowsOf(rows)}: kedua persegi panjang penuh.`);
      if (poor >= 0) return T(`The ${name(poor)} tiles are not enough for ${rowsOf(rows)}.`, `Ubin ${name(poor)} tidak cukup untuk ${rowsOf(rows)}.`);
      return p || q ? T(`${rowsOf(rows)}: only the ${name(p ? 0 : 1)} rectangle is full.`, `${rowsOf(rows)}: hanya persegi panjang ${name(p ? 0 : 1)} yang penuh.`) : T(`${rowsOf(rows)}: neither rectangle is full.`, `${rowsOf(rows)}: kedua persegi panjang tidak penuh.`);
    }
    const [m, n] = [state.cars[0] * a, state.cars[1] * b], L = lcm(a, b);
    if (m === n) return m === L ? T(`Both trains are ${L} tiles long: the first time that the ends meet. ${L} is the least common multiple (LCM) of ${a} and ${b}.`, `Kedua kereta panjangnya ${L} ubin: untuk pertama kalinya ujungnya bertemu. ${L} adalah kelipatan persekutuan terkecil (KPK) dari ${a} dan ${b}.`) : T(`The ends meet again at ${m}. Multiples never end: you could go on for ever.`, `Ujungnya bertemu lagi di ${m}. Kelipatan tidak ada habisnya: kamu bisa terus menyambung.`);
    if (Math.min(m, n) >= L) return T(`At ${L} a blue and an orange strip end at the same place for the first time. ${L} is the least common multiple (LCM) of ${a} and ${b}. Now the blue train is ${m} tiles long, the orange train ${n}.`, `Di ${L}, satu potong biru dan satu potong jingga berakhir di tempat yang sama untuk pertama kalinya. ${L} adalah kelipatan persekutuan terkecil (KPK) dari ${a} dan ${b}. Sekarang kereta biru panjangnya ${m} ubin, kereta jingga ${n} ubin.`);
    return T(`The blue train is ${m} tiles long, the orange train ${n}. Make the ends meet.`, `Kereta biru panjangnya ${m} ubin, kereta jingga ${n} ubin. Buat ujungnya bertemu.`);
  }
  function verdict(n) {
    const f = factors(n), r = rectangles(n).length;
    if (n === 1) return T('1 tile makes one rectangle, 1 × 1. But 1 has only one factor. A prime number has exactly two, so 1 is not a prime number.', '1 ubin membentuk satu persegi panjang, 1 × 1. Tetapi 1 hanya mempunyai satu faktor. Bilangan prima mempunyai tepat dua faktor, jadi 1 bukan bilangan prima.');
    if (r === 1) return T(`${n} makes only one rectangle. It has exactly two factors, 1 and ${n}. Such a number is called a prime number.`, `${n} hanya membentuk satu persegi panjang. Faktornya tepat dua, yaitu 1 dan ${n}. Bilangan seperti ini disebut bilangan prima.`);
    return T(`You have found them all: ${r} rectangles. The sides are the factors of ${n}: ${list(f)}.`, `Kamu sudah menemukan semuanya: ${r} persegi panjang. Panjang sisinya adalah faktor dari ${n}: ${list(f)}.`);
  }
  function keep() {
    const { a, b, rows, mode } = state;
    if (mode === 'one') {
      const mine = bag(kept, a); if (!full(a)) return tell(T('Only full rectangles count. Try another number of rows.', 'Hanya persegi panjang yang penuh yang dihitung. Coba jumlah baris yang lain.'));
      const d = Math.min(rows, a / rows); if (mine.has(d)) return tell(d === rows ? T('You have this one already.', 'Yang ini sudah kamu simpan.') : T(`You have this one already: ${rows} × ${a / rows} is ${d} × ${a / d} turned round.`, `Yang ini sudah kamu simpan: ${rows} × ${a / rows} adalah ${d} × ${a / d} yang diputar.`));
      mine.add(d); return tell(T('Kept. Are there more?', 'Tersimpan. Apakah masih ada yang lain?'));
    }
    if (!(full(a) && full(b))) return tell(T('Keep only numbers of rows with which both rectangles are full.', 'Simpan hanya jumlah baris yang membuat kedua persegi panjang penuh.'));
    const mine = bag(shared, pair()); if (mine.has(rows)) return tell(T(`You have ${rows} already.`, `${rows} sudah kamu simpan.`));
    mine.add(rows); return tell(T('Kept. Is there a larger one?', 'Tersimpan. Apakah ada yang lebih besar?'));
  }
  function check() {
    const { a, b, mode } = state;
    if (mode === 'one') {
      const mine = bag(kept, a); if (mine.size < rectangles(a).length) return tell(mine.size ? T('There is at least one more rectangle.', 'Masih ada paling sedikit satu persegi panjang lagi.') : T('First keep a rectangle.', 'Simpan dulu satu persegi panjang.'));
      whole.add(a); return tell(verdict(a));
    }
    const mine = bag(shared, pair()), top = Math.max(0, ...mine), g = gcd(a, b);
    if (!top) return tell(T('First keep a number of rows that fits both.', 'Simpan dulu satu jumlah baris yang cocok untuk keduanya.'));
    if (top < g) return tell(T(`${top} fits both, but there is a larger number of rows that does.`, `${top} cocok untuk keduanya, tetapi ada jumlah baris yang lebih besar yang juga cocok.`));
    greatest.add(pair()); state.rows = g; rowsS.value = g; return tell();
  }
  function add(k) {
    const n = [state.a, state.b][k], L = lcm(state.a, state.b); if ((state.cars[k] + 1) * n > 3 * L) return tell(T('That is long enough. You could go on for ever.', 'Ini sudah cukup panjang. Kamu bisa terus menyambung tanpa henti.'));
    state.cars[k]++; return reached();
  }
  function reached(quiet = false) { const m = state.cars[0] * state.a, n = state.cars[1] * state.b; if (Math.min(m, n) >= lcm(state.a, state.b)) least.add(pair()); if (m === n) state.auto = false; if (!quiet || !state.auto) tell(); dirty = true; }
  function goOn() {
    if (state.auto) { state.auto = false; return tell(); }
    const L = lcm(state.a, state.b), m = state.cars[0] * state.a, met = m === state.cars[1] * state.b; if (met && m >= 3 * L) return add(0);
    if (!met && !least.has(pair()) && state.cars[0] + state.cars[1] < 5) return tell(T('First add at least three strips yourself. Which train needs the next one?', 'Tambahkan dulu paling sedikit tiga potong sendiri. Kereta mana yang perlu disambung?'));
    if (met) state.cars[0]++; state.auto = true; wait = 0; pace = Math.min(0.3, 5 / (L / state.a + L / state.b)); if (still) while (state.auto) extend(); return tell();
  }
  const extend = () => { state.cars[state.cars[0] * state.a < state.cars[1] * state.b ? 0 : 1]++; reached(true); };
  let wait = 0, pace = 0.3;
  function again() {
    if (state.mode === 'one') { kept.delete(state.a); whole.delete(state.a); } else if (state.mode === 'rows') { shared.delete(pair()); greatest.delete(pair()); } else { state.cars = [1, 1]; state.auto = false; zoom = needed(); least.delete(pair()); if (state.a === state.b) least.add(pair()); }
    tell();
  }

  // ---- Words
  function mini(d, n) { const k = Math.min(9, 54 / (n / d), 40 / d), w = (n / d) * k, h = d * k; let g = ''; for (let i = 0; i <= n / d; i++) g += `M${(i * k + 1).toFixed(1)} 1v${h.toFixed(1)}`; for (let i = 0; i <= d; i++) g += `M1 ${(i * k + 1).toFixed(1)}h${w.toFixed(1)}`; return `<svg width="${(w + 2).toFixed(1)}" height="${(h + 2).toFixed(1)}" aria-hidden="true"><rect x="1" y="1" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${COLOR[0].fill}"/><path d="${g}" stroke="#fff" stroke-width="${k < 4 ? 0.5 : 1}"/></svg>`; }
  const chip = (text, svg = '', strong = false) => { const e = make('span', `display:inline-flex;align-items:center;gap:8px;padding:4px 10px;border:1px solid var(--color-border);border-radius:8px;font-weight:600;${strong ? 'background:#ffd23f;color:#1b2430' : 'background:var(--color-surface-2)'}`); e.innerHTML = svg; e.append(text); return e; };
  function page() {
    const { a, b, mode } = state, line_ = () => make('div', 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:34px'), title = (t) => make('div', 'font-weight:700', t), empty = () => make('span', 'color:var(--color-muted)', T('nothing kept yet', 'belum ada yang disimpan'));
    book.textContent = '';
    if (mode === 'one') {
      const mine = [...bag(kept, a)].sort((x, y) => x - y), l = line_(); l.append(...(mine.length ? mine.map((d) => chip(`${d} × ${a / d}`, mini(d, a))) : [empty()])); book.append(title(T(`Your rectangles with ${tilesOf(a)}`, `Persegi panjangmu dengan ${tilesOf(a)}`)), l);
      if (whole.size) { const w = line_(); w.append(...[...whole].sort((x, y) => x - y).map((n) => { const r = rectangles(n).length; return chip(`${n} → ${r}`, '', n === a); })); book.append(title(T('Finished numbers and how many rectangles they make', 'Bilangan yang sudah selesai dan banyak persegi panjangnya')), w); }
    } else if (mode === 'rows') {
      const mine = [...bag(shared, pair())].sort((x, y) => x - y), l = line_(), done = greatest.has(pair()); l.append(...(mine.length ? mine.map((d) => chip(String(d), '', done && d === gcd(a, b))) : [empty()])); book.append(title(T(`Numbers of rows that fit ${a} and ${b}`, `Jumlah baris yang cocok untuk ${a} dan ${b}`)), l);
      if (done) book.append(make('div', '', T(`These numbers are factors of both ${a} and ${b}: common factors.`, `Bilangan-bilangan ini adalah faktor dari ${a} dan juga faktor dari ${b}: faktor persekutuan.`)));
    } else [a, b].forEach((n, k) => { const all = Array.from({ length: state.cars[k] }, (_, i) => (i + 1) * n), cut = all.length > 14 ? [...all.slice(0, 6), '…', ...all.slice(-6)] : all; book.append(title(T(`Lengths of the ${name(k)} train: multiples of ${n}`, `Panjang kereta ${name(k)}: kelipatan ${n}`)), make('div', 'min-height:1.4em', list(cut))); });
  }
  function describe() {
    const p = state.mode === 'trains' ? T(`Two trains of tiles on a table. Every blue strip has ${tilesOf(state.a)}, every orange strip ${tilesOf(state.b)}. `, `Dua kereta ubin di atas meja. Setiap potong biru terdiri atas ${tilesOf(state.a)}, setiap potong jingga ${tilesOf(state.b)}. `)
      : blocks().map((b, j) => T(`${b.n} ${name(j)} ${b.n === 1 ? 'tile' : 'tiles'} on a table in ${rowsOf(state.rows)}. `, `${b.n} ubin ${name(j)} di atas meja dalam ${rowsOf(state.rows)}. `)).join('');
    cv.canvas.setAttribute('aria-label', p + look());
  }
  function tell(text = '') {
    const { mode, a, b } = state, trains = mode === 'trains';
    asked = text || look(); message.textContent = asked;
    keepB.el.style.display = checkB.el.style.display = less.el.style.display = more.el.style.display = rowsS.el.style.display = trains ? 'none' : ''; blueB.el.style.display = orangeB.el.style.display = goB.el.style.display = trains ? '' : 'none';
    bS.el.style.display = mode === 'one' ? 'none' : '';
    keepB.label = mode === 'one' ? T('Keep this rectangle', 'Simpan persegi panjang ini') : T('Keep this number', 'Simpan bilangan ini');
    checkB.label = mode === 'one' ? T('I have them all', 'Sudah semua') : T('I have the largest', 'Sudah yang terbesar');
    blueB.label = T(`+ ${a} blue`, `+ ${a} biru`); orangeB.label = T(`+ ${b} orange`, `+ ${b} jingga`); goB.label = state.auto ? T('Stop', 'Berhenti') : T('Go on until they meet', 'Teruskan sampai bertemu');
    const most = mode === 'one' ? a : Math.max(a, b), input = rowsS.el.querySelector('input'); if (Number(input.max) !== Math.max(2, most)) { input.max = Math.max(2, most); rowsS.value = state.rows; }
    note.textContent = trains ? T('Every strip of a train has the same number of tiles. The picture gets smaller when a train gets long.', 'Setiap potong kereta mempunyai jumlah ubin yang sama. Gambarnya mengecil jika keretanya menjadi panjang.')
      : state.mode === 'rows' ? T('Both rectangles always have the same number of rows. Only the lengths of the rows can differ.', 'Kedua persegi panjang selalu mempunyai jumlah baris yang sama. Hanya panjang barisnya yang bisa berbeda.')
      : T('A rectangle that is turned round counts as the same one: 2\u00a0×\u00a05 and 5\u00a0×\u00a02. A square is a rectangle too.', 'Persegi panjang yang diputar dihitung sebagai yang sama: 2\u00a0×\u00a05 dan 5\u00a0×\u00a02. Persegi juga termasuk persegi panjang.');
    page(); describe(); dirty = true;
  }
  function changed() {
    const most = Math.max(2, state.mode === 'one' ? state.a : Math.max(state.a, state.b)); state.rows = Math.min(state.rows, most);
    state.cars = [1, 1]; state.auto = false; if (state.a === state.b) least.add(pair()); zoom = needed(); tell();
  }

  // ---- Controls
  const modeSel = select({ label: { en: 'What do you want to do?', id: 'Apa yang ingin kamu lakukan?' }, key: 'mode', value: 'one', options: [
    { value: 'one', label: { en: 'One number: rectangles', id: 'Satu bilangan: persegi panjang' } }, { value: 'rows', label: { en: 'Two numbers: same rows', id: 'Dua bilangan: baris yang sama' } }, { value: 'trains', label: { en: 'Two numbers: trains', id: 'Dua bilangan: kereta ubin' } }],
    onChange: (v) => { state.mode = v; changed(); } });
  const aS = slider({ label: { en: 'Blue number A', id: 'Bilangan biru A' }, key: 'a', min: 1, max: MOST, step: 1, value: 6, onInput: (v) => { if (v !== state.a) { state.a = v; changed(); } } });
  const bS = slider({ label: { en: 'Orange number B', id: 'Bilangan jingga B' }, key: 'b', min: 1, max: MOST, step: 1, value: 8, onInput: (v) => { if (v !== state.b) { state.b = v; changed(); } } });
  const setRows = (v) => { const most = Math.max(2, state.mode === 'one' ? state.a : Math.max(state.a, state.b)); v = Math.max(1, Math.min(most, v)); if (rowsS.value !== v) rowsS.value = v; if (v !== state.rows) { state.rows = v; tell(); } };
  const rowsS = slider({ label: { en: 'Number of rows', id: 'Jumlah baris' }, key: 'rows', min: 1, max: MOST, step: 1, value: 4, onInput: (v) => setRows(v) });
  const less = button({ label: '−', onClick: () => setRows(state.rows - 1) }), more = button({ label: '+', onClick: () => setRows(state.rows + 1) });
  less.el.setAttribute('aria-label', T('One row less', 'Kurangi satu baris')); more.el.setAttribute('aria-label', T('One row more', 'Tambah satu baris'));
  const keepB = button({ label: '.', primary: true, onClick: keep }), checkB = button({ label: '.', onClick: check });
  const blueB = button({ label: '.', primary: true, onClick: () => add(0) }), orangeB = button({ label: '.', primary: true, onClick: () => add(1) }), goB = button({ label: '.', onClick: goOn }), againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: again });
  blueB.el.style.background = COLOR[0].fill; orangeB.el.style.background = '#a94b12'; for (const q of [blueB, orangeB]) { q.el.style.color = '#fff'; q.el.style.borderColor = 'transparent'; }
  for (const q of [less, more, keepB, checkB, blueB, orangeB, goB, againB]) { q.el.style.minHeight = '44px'; q.el.style.minWidth = '48px'; q.el.style.justifyContent = 'center'; }
  const buttons = row(less, more, keepB, checkB, blueB, orangeB, goB, againB);
  ctrlPanel.append(modeSel.el, aS.el, bS.el, rowsS.el, buttons);
  const lab = labPanel({
    title: { en: 'Lab: same rows and two trains', id: 'Lab: baris yang sama dan dua kereta' },
    filename: 'factors-multiples-data.csv',
    predict: { en: 'One train has strips of 4 tiles, the other has strips of 6. After how many tiles do both ends meet for the first time? Will it be 4\u00a0×\u00a06?', id: 'Satu kereta terdiri atas potongan 4 ubin, yang lain potongan 6 ubin. Setelah berapa ubin kedua ujungnya bertemu untuk pertama kali? Apakah di 4\u00a0×\u00a06?' },
    procedure: [
      { en: 'Choose “Two numbers: same rows” and set the numbers to 4 and 6. Find the largest number of rows that fits both and keep it. Press “I have the largest”.', id: 'Pilih “Dua bilangan: baris yang sama” dan atur bilangannya menjadi 4 dan 6. Cari jumlah baris terbanyak yang cocok untuk keduanya, lalu simpan. Tekan “Sudah yang terbesar”.' },
      { en: 'Choose “Two numbers: trains”. Add strips until the ends meet for the first time. Press Record.', id: 'Pilih “Dua bilangan: kereta ubin”. Sambung potongannya sampai ujungnya bertemu untuk pertama kali. Tekan Catat.' },
      { en: 'Do the same for 12 and 18, for 5 and 7, and for 6 and 12.', id: 'Lakukan hal yang sama untuk 12 dan 18, untuk 5 dan 7, dan untuk 6 dan 12.' },
      { en: 'Choose two numbers yourself. Guess both results first.', id: 'Pilih sendiri dua bilangan. Tebak dulu kedua hasilnya.' },
    ],
    columns: [
      { key: 'a', label: { en: 'A', id: 'A' } }, { key: 'b', label: { en: 'B', id: 'B' } },
      { key: 'gcd', label: { en: 'GCF', id: 'FPB' } }, { key: 'lcm', label: { en: 'LCM', id: 'KPK' } }, { key: 'product', label: { en: 'A × B', id: 'A × B' } },
    ],
    graph: false, sheetRows: 5,
    conclude: { en: 'Multiply GCF\u00a0×\u00a0LCM in every row and compare it with A\u00a0×\u00a0B. What do you notice? For which numbers do the trains meet for the first time at A\u00a0×\u00a0B?', id: 'Kalikan FPB\u00a0×\u00a0KPK di setiap baris dan bandingkan dengan A\u00a0×\u00a0B. Apa yang kamu temukan? Untuk bilangan yang mana kedua kereta baru bertemu di A\u00a0×\u00a0B?' },
    source: () => {
      const { a, b, mode } = state;
      if (mode === 'one') throw new Error(T('Choose “Two numbers”.', 'Pilih “Dua bilangan”.'));
      if (!greatest.has(pair())) throw new Error(T(`Same rows: find the largest for ${a} and ${b}.`, `Baris yang sama: cari yang terbesar untuk ${a} dan ${b}.`));
      if (!least.has(pair())) throw new Error(T(`Trains: make ${a} and ${b} meet.`, `Kereta: buat ${a} dan ${b} bertemu.`));
      return { a, b, gcd: gcd(a, b), lcm: lcm(a, b), product: a * b };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // Where the panel is not beside the picture, the controls lie right under the picture.
  function relayout() {
    const under = ctrlPanel.getBoundingClientRect().left < main.getBoundingClientRect().right - 2; near.style.display = under ? 'grid' : 'none';
    if (under && buttons.parentNode !== near) { near.append(modeSel.el, rowsS.el, buttons, message, aS.el, bS.el); ctrlPanel.prepend(note); } else if (!under && buttons.parentNode === near) { ctrlPanel.prepend(modeSel.el, aS.el, bS.el, rowsS.el, buttons); near.after(message); below.append(note); }
  }
  let size = -1, clockAt = performance.now();
  const animator = loop(() => {
    const now = performance.now(), dt = Math.min(0.1, (now - clockAt) / 1000); clockAt = now;
    if (cv.resizes !== size) { size = cv.resizes; relayout(); glide(null); dirty = true; }
    if (state.auto) { wait -= dt; if (wait <= 0) { extend(); wait = pace; if (state.auto) page(); } }
    if (state.mode === 'trains') { const d = needed() - zoom; if (Math.abs(d) > 0.05) { zoom += still ? d : d * (1 - Math.exp(-dt * 8)); dirty = true; } } else if (glide(dt)) dirty = true;
    if (dirty) { dirty = false; draw(); }
  });
  const still = animator.reduceMotion;
  zoom = needed(); relayout(); changed(); animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
