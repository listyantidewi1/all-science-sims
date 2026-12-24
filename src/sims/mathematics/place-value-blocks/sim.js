import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { PLACES, MOST, LARGEST, valueOf, blocksOf, isNeat, firstPlace, inWords } from './model.js';
// Rendered with Blender for this sim: the front of a block is a true square, its depth goes DEPTH to the right and up per cm.
import bigPic from './big.webp';
import smallPic from './small.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const DEPTH = 0.35;
// Size of a block in cm (1 cm is a small cube), and where its lower left front corner is in the rendered picture.
const SHAPE = [
  { w: 10, h: 10, d: 10, pic: 'big', at: [[0.25, 0.25]] },
  { w: 10, h: 10, d: 1, pic: 'big', at: [[14.75, 0.25]] },
  { w: 1, h: 10, d: 1, pic: 'small', at: [[0.25, 0.25], [2.25, 0.25], [4.25, 0.25]] },
  { w: 1, h: 1, d: 1, pic: 'small', at: [[6.25, 0.25], [6.25, 2.75], [6.25, 5.25], [6.25, 7.75]] },
];
const SHEET = { big: { w: 25.6, h: 14 }, small: { w: 8, h: 11 } };
const FAN = 0.72; // cm that a flat is moved to the side so that the one below it can be seen
const START = [[0, 2, 3, 12], [0, 3, 0, 4]];
const GATHER = 0.95; // s for ten blocks to come together
const HOLD = 0.55; // s that a new block is shown before it moves on

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const pad = document.createElement('div');
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:6px;padding:var(--space-2) var(--space-4) var(--space-3);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;align-items:baseline;gap:2px var(--space-5);font-variant-numeric:tabular-nums;font-size:var(--type-md)';
  const signs = document.createElement('div');
  signs.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-2)';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:3em';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(facts, signs, message, note);
  main.append(canvasWrap, pad, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const state = { places: 3, compare: false, active: 0, noZero: false, hide: false, task: null, sign: null, said: '' };
  const nums = START.map((c) => ({ counts: c.slice(), blocks: [[], [], [], []], cards: PLACES.map(() => ({ x: null, a: 0 })), look: -1 }));
  let trade = null, held = null, glow = null, leaving = [], serial = 0, dirty = true, settle = true;

  let view = layout(canvasWrap.clientWidth || 600);
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');

  const pics = {}, scaled = new Map();
  for (const [name, src] of Object.entries({ big: bigPic, small: smallPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; scaled.clear(); dirty = true; };
    img.src = src; // until it is there, and if it fails, plain blocks are drawn
  }

  // ---- Where everything is
  /** The size in cm of all blocks of place p, laid out `o` in a row. */
  function extent(p, o) {
    if (p === 0) return { w: (o - 1) * 11.3 + 13.5, h: (Math.ceil(9 / o) - 1) * 11.3 + 13.5 };
    if (p === 1) { const pile = 10 + 9 * FAN + DEPTH; return { w: o * pile + (o - 1) * 0.8, h: (2 / o) * pile + (2 / o - 1) * 0.6 }; }
    if (p === 2) { const rows = Math.ceil(MOST / o); return { w: (o - 1) * 1.5 + Math.floor((o - 1) / 5) * 0.5 + 1 + DEPTH, h: rows * (10 + DEPTH) + (rows - 1) * 0.6 }; }
    return { w: 2.9 + DEPTH, h: 9 * 1.2 + 0.4 + 1 + DEPTH };
  }
  function layout(W) {
    const narrow = W < 560, two = state.compare, edge = narrow ? 4 : 10, inner = W - 2 * edge, gap = narrow ? 4 : 8;
    const shown = [0, 1, 2, 3].slice(4 - state.places), least = shown.map((p) => (narrow ? 61 : p === 1 || p === 2 ? 152 : 100)), tallest = two ? (narrow ? 205 : 190) : narrow ? 320 : 370;
    const choices = { 0: [2, 3, 4, 5], 1: [1, 2], 2: [5, 10, 20], 3: [1] };
    let best = null;
    const attempt = (list) => {
      const size = list.map((o, i) => extent(shown[i], o));
      let s = Math.min(narrow ? 16 : 22, tallest / Math.max(...size.map((e) => e.h)));
      const wide = (k) => size.reduce((sum, e, i) => sum + Math.max(least[i], e.w * k + 2 * gap), 0);
      if (wide(s) > inner) { let lo = 0.5, hi = s; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (wide(m) > inner) hi = m; else lo = m; } s = lo; }
      if (!best || s > best.s + 0.01) best = { s, list, size };
    };
    (function walk(list) { if (list.length === shown.length) attempt(list); else for (const o of choices[shown[list.length]]) walk([...list, o]); }([]));
    const s = best.s, ws = best.size.map((e, i) => Math.max(least[i], e.w * s + 2 * gap)), spare = (inner - ws.reduce((a, b) => a + b, 0)) / ws.length;
    let x = edge;
    const cols = [null, null, null, null];
    shown.forEach((p, i) => { const w = ws[i] + spare; cols[p] = { x, w, mid: x + w / 2, left: x + (w - best.size[i].w * s) / 2, o: best.list[i] }; x += w; });
    const head = narrow ? 38 : 44, title = two ? 22 : 0, cards = narrow ? 48 : 54, area = Math.round(Math.max(...best.size.map((e) => e.h)) * s + 2 * gap + 4);
    const mats = [0, ...(two ? [1] : [])].map((m) => {
      const top = edge + head + m * (title + area + cards + 8);
      return { top, title, y: top + title, bottom: top + title + area, cardY: top + title + area, end: top + title + area + cards };
    });
    return { W, H: mats.at(-1).end + edge, narrow, edge, inner, gap, s, cols, shown, head, cards, mats };
  }
  /** The lower left front corner of block i in place p. */
  function slot(m, p, i) {
    const { s, cols, mats, gap } = view, c = cols[p], y = (mats[m] ?? mats[0]).bottom - gap;
    if (!c) return { x: 0, y };
    if (p === 0) return { x: c.left + (i % c.o) * 11.3 * s, y: y - Math.floor(i / c.o) * 11.3 * s };
    if (p === 1) {
      const pile = Math.floor(i / 10), k = i % 10, size = 10 + 9 * FAN + DEPTH;
      return { x: c.left + (c.o === 2 ? pile * (size + 0.8) : 0) * s + k * FAN * s, y: y - (c.o === 2 ? 0 : pile * (size + 0.6)) * s - k * FAN * s };
    }
    if (p === 2) { const k = i % c.o; return { x: c.left + (k * 1.5 + Math.floor(k / 5) * 0.5) * s, y: y - Math.floor(i / c.o) * (10.6 + DEPTH) * s }; }
    const k = i % 10;
    return { x: c.left + Math.floor(i / 10) * 1.9 * s, y: y - (k * 1.2 + (k > 4 ? 0.4 : 0)) * s };
  }
  /** Ten blocks of place p pushed together: they have the form of one block of the place before. */
  function together(p, i, at) {
    const { s } = view;
    if (p === 1) return { x: at.x + (9 - i) * DEPTH * s, y: at.y - (9 - i) * DEPTH * s };
    return p === 2 ? { x: at.x + i * s, y: at.y } : { x: at.x, y: at.y - i * s };
  }
  const makeBlock = (p, at, a = 1) => ({ p, x: at.x, y: at.y, tx: at.x, ty: at.y, a, ta: 1, v: serial++ });
  const send = (b, at) => { b.tx = at.x; b.ty = at.y; };
  /** Every block goes to its place on the mat. */
  function tidy(m) {
    nums[m].blocks.forEach((list, p) => list.forEach((b, i) => send(b, slot(m, p, i))));
    dirty = true;
  }
  function fill(m) { // the blocks that belong to the counts, without a movement
    nums[m].blocks = nums[m].counts.map((n, p) => Array.from({ length: n }, (_, i) => makeBlock(p, slot(m, p, i))));
  }

  // ---- What the student does
  const name = (p, n = 2) => tr(n === 1 ? PLACES[p].one : PLACES[p].many);
  const count = (n, p) => `${num(n)} ${name(p, n)}`;
  const say = (text) => { state.said = text; };
  function add(m, p) {
    finish();
    const { counts, blocks } = nums[m];
    if (valueOf(counts) + PLACES[p].value > LARGEST) say(T(`That would be more than ${num(LARGEST)}. This mat has no place for it.`, `Itu akan lebih dari ${num(LARGEST)}. Alas ini tidak punya tempat untuknya.`));
    else if (counts[p] >= MOST) say(T(`There are ${count(counts[p], p)}. Trade ten of them first.`, `Sudah ada ${count(counts[p], p)}. Tukar dulu sepuluh di antaranya.`));
    else {
      counts[p]++;
      const at = slot(m, p, counts[p] - 1), b = makeBlock(p, { x: at.x, y: at.y - (still ? 0 : 26) }, still ? 1 : 0);
      send(b, at);
      blocks[p].push(b);
      changed();
    }
    tell();
  }
  function take(m, p) {
    finish();
    const { counts, blocks } = nums[m];
    if (!counts[p]) {
      const from = p > 4 - state.places && counts[p - 1] > 0;
      say(from ? T(`There are no ${name(p)} to take away. You can trade 1 ${name(p - 1, 1)} for 10 ${name(p)}.`, `Tidak ada ${name(p)} yang bisa diambil. Kamu bisa menukar 1 ${name(p - 1)} dengan 10 ${name(p)}.`)
        : T(`There are no ${name(p)} to take away.`, `Tidak ada ${name(p)} yang bisa diambil.`));
    } else {
      counts[p]--;
      const b = blocks[p].pop();
      b.ta = 0; b.ty -= still ? 0 : 20;
      leaving.push(b);
      changed();
    }
    tell();
  }
  /** Ten blocks of place p become one block of the place before. */
  function join(m, p) {
    finish();
    const { counts, blocks } = nums[m];
    if (counts[p] < 10) say(T(`You need 10 ${name(p)} for 1 ${name(p - 1, 1)}. There ${counts[p] === 1 ? 'is' : 'are'} ${counts[p]}.`, `Kamu perlu 10 ${name(p)} untuk 1 ${name(p - 1)}. Sekarang ada ${counts[p]}.`));
    else {
      if (p === 4 - state.places) setPlaces(state.places + 1);
      const at = slot(m, p, 0), group = blocks[p].slice(0, 10);
      group.forEach((b, i) => send(b, together(p, i, at)));
      trade = { m, p, to: p - 1, at, group, t: 0, done: false };
      state.said = '';
      changed(false);
    }
    tell();
  }
  /** One block of place p becomes ten blocks of the next place. */
  function split(m, p) {
    finish();
    const { counts, blocks } = nums[m];
    if (!counts[p]) say(T(`There is no ${name(p, 1)} to trade.`, `Tidak ada ${name(p)} yang bisa ditukar.`));
    else if (counts[p + 1] > 9) say(T(`There are ${count(counts[p + 1], p + 1)} already. Trade ten of them first.`, `Sudah ada ${count(counts[p + 1], p + 1)}. Tukar dulu sepuluh di antaranya.`));
    else {
      const at = slot(m, p + 1, 0), b = blocks[p].at(-1);
      send(b, at);
      blocks[p + 1].forEach((o, i) => send(o, slot(m, p + 1, 10 + i))); // make room, so that the new ten stay together
      trade = { m, p, to: p + 1, at, group: [b], t: 0, done: false };
      state.said = '';
      changed(false);
    }
    tell();
  }
  function swap() {
    const { m, p, to, at } = trade, { counts, blocks } = nums[m];
    trade.done = true;
    if (to < p) {
      blocks[p].splice(0, 10);
      counts[p] -= 10; counts[to]++;
      const b = makeBlock(to, at);
      blocks[to].push(b);
      glow = { list: [b], t: 0 };
      say(T(`You traded 10 ${name(p)} for 1 ${name(to, 1)}.`, `Kamu menukar 10 ${name(p)} dengan 1 ${name(to)}.`));
    } else {
      blocks[p].pop();
      counts[p]--; counts[to] += 10;
      const list = Array.from({ length: 10 }, (_, i) => makeBlock(to, together(to, i, at)));
      blocks[to].unshift(...list);
      glow = { list, t: 0 };
      say(T(`You traded 1 ${name(p, 1)} for 10 ${name(to)}.`, `Kamu menukar 1 ${name(p)} dengan 10 ${name(to)}.`));
    }
    changed();
    tell();
  }
  /** End a trade that is still going on: the next thing may start at once. */
  function finish() {
    if (held) { held = null; nums.forEach((_, m) => tidy(m)); }
    if (!trade) return;
    if (!trade.done) swap();
    const { m } = trade;
    trade = null;
    tidy(m);
  }
  function changed(checkTask = true) {
    state.sign = null;
    nums.forEach((n) => { n.look = -1; });
    if (!trade) state.said = '';
    dirty = true;
    if (!checkTask || state.task === null || !isNeat(nums[0].counts) || valueOf(nums[0].counts) !== state.task) return;
    const n = state.task, zeros = PLACES.map((_, p) => p).filter((p) => p > firstPlace(nums[0].counts) && !nums[0].counts[p]);
    state.task = null;
    state.solved = T(`Right. ${capital(inWords(n, 'en'))} is written ${num(n)}.${zeros.length ? ` There are no ${zeros.map((p) => name(p)).join(T(' and no ', ' dan '))}, so a 0 stands in that place.` : ''}`,
      `Benar. ${capital(inWords(n, 'id'))} ditulis ${num(n)}.${zeros.length ? ` Tidak ada ${zeros.map((p) => name(p)).join(' dan ')}, jadi angka 0 menempati tempat itu.` : ''}`);
  }
  function choose(sign) {
    finish();
    const [a, b] = nums.map((n) => n.counts), x = valueOf(a), y = valueOf(b);
    if (!isNeat(a) || !isNeat(b)) say(T('Trade first, until every place has one digit. Then compare.', 'Tukar dulu sampai setiap tempat berisi satu angka. Lalu bandingkan.'));
    else {
      const right = x < y ? '<' : x > y ? '>' : '=', p = a.findIndex((n, i) => n !== b[i]);
      state.sign = sign;
      nums.forEach((n) => { n.look = p; });
      if (sign !== right) say(T('Not right yet. Start at the biggest place and look for the first place where A and B differ. It has a yellow frame.', 'Belum tepat. Mulai dari nilai tempat terbesar dan cari tempat pertama yang berbeda antara A dan B. Tempat itu berbingkai kuning.'));
      else if (p < 0) say(T(`Right: ${num(x)} = ${num(y)}. Every place has the same digit.`, `Benar: ${num(x)} = ${num(y)}. Setiap tempat berisi angka yang sama.`));
      else say(T(`Right: ${num(x)} ${right} ${num(y)}. The first place that differs is the ${name(p)}: ${a[p]} in A, ${b[p]} in B.`, `Benar: ${num(x)} ${right} ${num(y)}. Tempat pertama yang berbeda adalah ${name(p)}: ${a[p]} di A, ${b[p]} di B.`));
      if (sign !== right && p < 0) say(T('Not right yet. Look at every place. Is there one where A and B differ?', 'Belum tepat. Lihat setiap tempat. Adakah yang berbeda antara A dan B?'));
    }
    dirty = true;
    tell();
  }

  // ---- The picture
  /** A block of place p at the scale of the mat, drawn once from the rendered picture and then used again. */
  function sprite(p, v, s, dpr) {
    const { w, h, d, pic, at } = SHAPE[p], k = v % at.length, key = `${p}.${k}`;
    if (scaled.scale !== s * dpr) { scaled.clear(); scaled.scale = s * dpr; }
    if (scaled.has(key)) return scaled.get(key);
    const img = pics[pic], q = img.width / SHEET[pic].w, rim = 0.12, cw = w + d * DEPTH + 2 * rim, ch = h + d * DEPTH + 2 * rim;
    let from = img, sx = (at[k][0] - rim) * q, sy = (SHEET[pic].h - at[k][1] - h - d * DEPTH - rim) * q, sw = cw * q, sh = ch * q;
    const goalW = Math.max(2, Math.round(cw * s * dpr)), goalH = Math.max(2, Math.round(ch * s * dpr));
    for (;;) { // in halves, so that the saw lines stay clean when the block is small
      const last = sw <= goalW * 2, c = document.createElement('canvas');
      c.width = last ? goalW : Math.ceil(sw / 2); c.height = last ? goalH : Math.ceil(sh / 2);
      const x = c.getContext('2d');
      x.imageSmoothingQuality = 'high';
      x.drawImage(from, sx, sy, sw, sh, 0, 0, c.width, c.height);
      if (last) { const out = { c, rim, cw, ch }; scaled.set(key, out); return out; }
      from = c; sx = sy = 0; sw = c.width; sh = c.height;
    }
  }
  function drawBlock(ctx, b, dpr) {
    const { s } = view, { w, h, d, pic } = SHAPE[b.p];
    if (b.a <= 0.01) return;
    ctx.globalAlpha = Math.min(1, b.a);
    if (pics[pic]) {
      const o = sprite(b.p, b.v, s, dpr), snap = (z) => Math.round(z * dpr) / dpr;
      ctx.drawImage(o.c, snap(b.x - o.rim * s), snap(b.y + o.rim * s) - o.c.height / dpr, o.c.width / dpr, o.c.height / dpr);
    } else {
      const k = d * DEPTH * s, W = w * s, H = h * s;
      ctx.fillStyle = '#e8c592'; ctx.beginPath(); ctx.moveTo(b.x, b.y - H); ctx.lineTo(b.x + k, b.y - H - k); ctx.lineTo(b.x + W + k, b.y - H - k); ctx.lineTo(b.x + W, b.y - H); ctx.fill();
      ctx.fillStyle = '#93704a'; ctx.beginPath(); ctx.moveTo(b.x + W, b.y - H); ctx.lineTo(b.x + W + k, b.y - H - k); ctx.lineTo(b.x + W + k, b.y - k); ctx.lineTo(b.x + W, b.y); ctx.fill();
      ctx.fillStyle = '#d6ab72'; ctx.fillRect(b.x, b.y - H, W, H);
      ctx.strokeStyle = 'rgba(80,45,15,0.75)'; ctx.lineWidth = Math.max(0.5, s * 0.07);
      ctx.beginPath();
      for (let i = 0; i <= w; i++) { ctx.moveTo(b.x + i * s, b.y); ctx.lineTo(b.x + i * s, b.y - H); }
      for (let i = 0; i <= h; i++) { ctx.moveTo(b.x, b.y - i * s); ctx.lineTo(b.x + W, b.y - i * s); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function shadow(ctx, b) {
    const { s } = view, { w, h, d } = SHAPE[b.p], k = d * DEPTH * s, out = 0.2 * d * s;
    const n = Math.max(3, Math.ceil(out * 1.4)), soft = Math.min(4, out * 0.4); // a tall block needs more layers, or its shadow has steps
    ctx.fillStyle = `rgba(4,10,16,${(1 - 0.66 ** (1 / n)) * Math.min(1, b.a)})`;
    for (let i = 1; i <= n; i++) { const e = 0.2 + (0.9 * i) / n; ctx.beginPath(); ctx.roundRect(b.x + k * 0.6, b.y - h * s - k + out * e, w * s + k * 0.4 + out * e, h * s + k * 0.55, soft); ctx.fill(); }
  }

  let ground = null;
  /** The table, the mat and the names of the places. */
  function mat(ctx) {
    const { W, H, edge, inner, head, cols, shown, mats, narrow } = view, dpr = cv.canvas.width / W;
    const key = [W, H, dpr, state.places, state.compare, state.active, getLocale()].join();
    if (ground?.key !== key) {
      ground = { key, c: document.createElement('canvas') };
      ground.c.width = cv.canvas.width; ground.c.height = cv.canvas.height;
      const c = ground.c.getContext('2d'), rnd = random(4);
      c.scale(dpr, dpr);
      c.fillStyle = '#b9b3a6'; c.fillRect(0, 0, W, H);
      c.save();
      c.beginPath(); c.roundRect(edge, edge, inner, H - 2 * edge, 8); c.clip();
      c.fillStyle = '#29424c'; c.fillRect(edge, edge, inner, H - 2 * edge);
      for (const p of shown) {
        const { x, w, mid } = cols[p];
        c.globalAlpha = 0.2; c.fillStyle = PLACES[p].color; c.fillRect(x, edge, w, H); c.globalAlpha = 1;
        c.fillStyle = PLACES[p].color; c.fillRect(x, edge, w, head);
        c.textAlign = 'center'; c.fillStyle = '#fff';
        c.font = `700 ${narrow ? 11 : 16}px ${FONT}`; c.fillText(name(p), mid, edge + (narrow ? 16 : 20));
        c.font = `${narrow ? 11 : 13}px ${FONT}`; c.fillText(num(PLACES[p].value), mid, edge + (narrow ? 31 : 37));
      }
      for (let i = 0; i < W * H * 0.05; i++) { // the weave of the cloth
        c.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)';
        c.fillRect(rnd() * W, edge + head + rnd() * (H - head), 1 + rnd() * 2, 1);
      }
      c.strokeStyle = 'rgba(255,255,255,0.35)'; c.lineWidth = 1;
      c.beginPath();
      for (const p of shown.slice(1)) { c.moveTo(cols[p].x, edge); c.lineTo(cols[p].x, H - edge); }
      c.stroke();
      mats.forEach((o, m) => {
        c.fillStyle = 'rgba(0,0,0,0.22)'; c.fillRect(edge, o.cardY, inner, o.end - o.cardY);
        if (!state.compare) return;
        const on = state.active === m;
        c.fillStyle = on ? '#facc15' : '#475a63'; c.fillRect(edge, o.top, inner, o.title);
        c.fillStyle = on ? '#1c1917' : '#fff'; c.textAlign = 'left'; c.font = `700 ${narrow ? 12 : 14}px ${FONT}`;
        c.fillText(`${T('Number', 'Bilangan')} ${'AB'[m]}`, edge + 10, o.top + 16);
        c.textAlign = 'right'; c.font = `${narrow ? 11 : 13}px ${FONT}`;
        c.fillText(on ? T('the buttons change this one', 'tombol mengubah bilangan ini') : T('tap here to change it', 'ketuk di sini untuk mengubahnya'), edge + inner - 10, o.top + 16);
      });
      c.restore();
    }
    ctx.drawImage(ground.c, 0, 0, W, H);
  }

  /** Which digit lies in which column. With `noZero` the cards close up, as when somebody forgets the 0. */
  function cardPlan(m) {
    const { counts } = nums[m], first = firstPlace(counts), wrong = state.noZero && isNeat(counts) && counts.some((n, p) => p > first && !n) && first < 3;
    const kept = [0, 1, 2, 3].filter((p) => p >= first && (!wrong || counts[p]));
    return { wrong, kept, column: (p) => (kept.includes(p) ? 4 - kept.length + kept.indexOf(p) : p) };
  }
  const faceDown = () => state.hide || state.task !== null;
  function drawCards(ctx, m) {
    const { cols, shown, mats, cards, narrow } = view, { counts, cards: at } = nums[m], plan = cardPlan(m), y = mats[m].cardY + 6, h = cards - 13;
    ctx.textAlign = 'center';
    const taken = shown.filter((p) => plan.kept.includes(p)).map((p) => cols[plan.column(p)]);
    for (const p of shown) { // where no card lies
      if (taken.includes(cols[p])) continue;
      ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(cols[p].mid - h * 0.42, y, h * 0.84, h, 5); ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const p of shown) {
      if (at[p].a < 0.02) continue;
      const text = faceDown() ? '?' : String(counts[p]), over = counts[p] > 9 && !faceDown(), w = h * (over ? 1.25 : 0.84), x = at[p].x, size = Math.round(h * 0.74);
      ctx.globalAlpha = at[p].a;
      ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.roundRect(x - w / 2 + 1.5, y + 2.5, w, h, 5); ctx.fill();
      ctx.fillStyle = plan.wrong ? '#fee2e2' : over ? '#fde68a' : '#fffdf7'; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 5); ctx.fill();
      if (plan.wrong || over) { ctx.strokeStyle = plan.wrong ? '#dc2626' : '#b45309'; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.fillStyle = '#1c1917'; ctx.font = `700 ${size}px ${FONT}`; ctx.fillText(text, x, y + h / 2 + size * 0.36);
      ctx.globalAlpha = 1;
    }
    // the mark between thousands and hundreds: 1,000 in English, 1.000 in Indonesian
    if (state.places === 4 && counts[0] && !faceDown() && !plan.wrong) {
      ctx.fillStyle = '#fff'; ctx.font = `700 ${narrow ? 30 : 34}px ${FONT}`;
      ctx.fillText(T(',', '.'), at[0].x + h * 0.42 + 9, y + h - 6);
    }
  }

  function draw() {
    const ctx = cv.ctx, { mats, cols, s } = view, dpr = cv.canvas.width / view.W;
    mat(ctx);
    mats.forEach((o, m) => {
      const n = nums[m], lifted = held?.m === m ? held.list : [];
      if (n.look >= 0 && cols[n.look]) { ctx.strokeStyle = '#facc15'; ctx.lineWidth = 4; ctx.strokeRect(cols[n.look].x + 2, o.y + 2, cols[n.look].w - 4, o.end - o.y - 4); }
      const lying = n.blocks.flat().filter((b) => !lifted.includes(b)), moving = trade?.m === m ? [...trade.group, ...(glow?.list ?? [])] : [];
      const order = [...lying.filter((b) => !moving.includes(b)), ...lying.filter((b) => moving.includes(b))];
      for (const b of order) shadow(ctx, b);
      for (const b of order) drawBlock(ctx, b, dpr);
      drawCards(ctx, m);
    });
    for (const b of leaving) drawBlock(ctx, b, dpr);
    if (glow) { // the new block, or the ten new ones
      const b = glow.list[0], e = glow.list.at(-1), { w, h, d } = SHAPE[b.p], k = d * DEPTH * s, x0 = Math.min(b.x, e.x), x1 = Math.max(b.x, e.x) + w * s + k, y0 = Math.min(b.y, e.y) - h * s - k, y1 = Math.max(b.y, e.y);
      ctx.strokeStyle = `rgba(250,204,21,${Math.max(0, Math.min(1, 3 - (3 * glow.t) / HOLD))})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(x0 - 4, y0 - 4, x1 - x0 + 8, y1 - y0 + 8, 6); ctx.stroke();
    }
    if (held) { for (const b of held.list) shadow(ctx, b); for (const b of held.list) drawBlock(ctx, b, dpr); }
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  let told = '';
  function tell() {
    const list = state.compare ? nums : [nums[0]], hidden = faceDown(), now = nums[state.active].counts;
    const sum = (c) => { const from = firstPlace(c); return c.slice(from).map((n, i) => num(n * PLACES[from + i].value)).join(' + '); };
    const parts = [];
    if (state.compare) parts.push(...list.map((n, m) => `<span>${'AB'[m]} = <b>${hidden ? '?' : num(valueOf(n.counts))}</b> (${T('blocks', 'balok')}: ${blocksOf(n.counts)})</span>`));
    else {
      parts.push(`<span>${T('Blocks', 'Balok')}: <b>${blocksOf(now)}</b></span>`);
      if (!hidden) parts.push(`<span>${sum(now)}${firstPlace(now) < 3 ? ` = <b>${num(valueOf(now))}</b>` : ''}</span>`, `<span>${inWords(valueOf(now), getLocale())}</span>`);
    }
    const tooMany = shownPlaces().find((p) => now[p] > 9), plan = cardPlan(state.active);
    let text = state.said;
    if (state.solved) text = state.solved;
    else if (text) { /* said already */ } else if (state.task !== null) text = T(`Build ${inWords(state.task, 'en')}. Write it down in digits too. The cards turn over when your blocks are right.`, `Susun ${inWords(state.task, 'id')}. Tulis juga dengan angka. Kartu akan terbuka jika balokmu tepat.`);
    else if (!blocksOf(now)) text = T('The mat is empty. Press + or tap a column to add a block.', 'Alasnya kosong. Tekan + atau ketuk sebuah kolom untuk menambah balok.');
    else if (tooMany !== undefined) text = T(`There are ${count(now[tooMany], tooMany)}. A place can hold only one digit, 0 to 9. What can you trade?`, `Ada ${count(now[tooMany], tooMany)}. Satu tempat hanya memuat satu angka, 0 sampai 9. Apa yang bisa kamu tukar?`);
    else if (plan.wrong && !hidden) text = T(`Without the 0 the cards read ${num(Number(plan.kept.map((p) => now[p]).join('')))}. Compare each card with the blocks above it.`, `Tanpa angka 0 kartunya terbaca ${num(Number(plan.kept.map((p) => now[p]).join('')))}. Bandingkan setiap kartu dengan balok di atasnya.`);
    else if (state.noZero && !hidden && !state.compare) text = T('This number has no 0 to leave out.', 'Bilangan ini tidak memuat angka 0.');
    else if (state.compare) text = T('Which sign belongs between A and B?', 'Tanda apa yang tepat di antara A dan B?');
    const more = T('All blocks have the same scale. A real small cube is 1 cm wide. Tap a column to add a block. Drag a block to the next column to trade it.', 'Semua balok digambar dengan skala yang sama. Kubus kecil yang asli lebarnya 1 cm. Ketuk sebuah kolom untuk menambah balok. Seret balok ke kolom sebelahnya untuk menukarnya.');
    const all = JSON.stringify([parts, text, more, state, now]);
    if (all === told) return;
    told = all;
    facts.innerHTML = parts.join('');
    if (message.textContent !== text) message.textContent = text;
    note.textContent = more;
    signs.style.display = state.compare ? 'flex' : 'none';
    if (state.compare) {
      signs.firstChild.textContent = `A ${state.sign ?? '?'} B`;
      for (const b of signs.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.sign === state.sign));
    }
    for (const p of [0, 1, 2, 3]) {
      const c = cells[p];
      c.el.style.display = view.cols[p] ? 'grid' : 'none';
      const ready = (b, on) => { if (b) { b.style.opacity = on ? 1 : 0.5; b.setAttribute('aria-disabled', String(!on)); } };
      ready(c.minus, now[p] > 0);
      ready(c.join, now[p] > 9);
      c.join?.classList.toggle('btn--primary', now[p] > 9);
      ready(c.split, now[p] > 0 && now[p + 1] < 10);
    }
    const lies = (n) => shownPlaces().map((p) => count(n.counts[p], p)).join(', ');
    cv.canvas.setAttribute('aria-label', list.map((n, m) => `${T('A mat with places for wooden blocks', 'Alas nilai tempat dengan balok kayu')}${state.compare ? `, ${'AB'[m]}` : ''}: ${lies(n)}.${hidden ? '' : ` ${T('Together', 'Seluruhnya')} ${num(valueOf(n.counts))}.`}`).join(' '));
  }
  const shownPlaces = () => [0, 1, 2, 3].slice(4 - state.places);

  // ---- Buttons under the columns
  pad.style.cssText = 'display:grid;align-items:start;padding-top:var(--space-2)';
  const cells = PLACES.map((o, p) => {
    const el = document.createElement('div');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', name(p));
    const make = (html, label, onClick) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.innerHTML = html;
      b.setAttribute('aria-label', label);
      b.style.cssText = 'justify-content:center;min-height:42px;padding:2px;min-width:0;font-size:15px;line-height:1.2;text-align:center';
      b.addEventListener('click', () => { state.solved = ''; onClick(); });
      el.appendChild(b);
      return b;
    };
    const minus = make(`−${num(o.value)}`, T(`Take away 1 ${name(p, 1)}`, `Ambil 1 ${name(p)}`), () => take(state.active, p));
    const plus = make(`+${num(o.value)}`, T(`Add 1 ${name(p, 1)}`, `Tambah 1 ${name(p)}`), () => add(state.active, p));
    minus.style.borderColor = plus.style.borderColor = o.color;
    minus.style.borderBottomWidth = plus.style.borderBottomWidth = '3px';
    const two = (a, b) => `<span><span style="white-space:nowrap">${a} →</span> <span style="white-space:nowrap">${b}</span></span>`;
    const joinB = p > 0 ? make(two('10', `1 ${name(p - 1, 1)}`), T(`Trade 10 ${name(p)} for 1 ${name(p - 1, 1)}`, `Tukar 10 ${name(p)} dengan 1 ${name(p - 1)}`), () => join(state.active, p)) : null;
    const splitB = p < 3 ? make(two('1', `10 ${name(p + 1)}`), T(`Trade 1 ${name(p, 1)} for 10 ${name(p + 1)}`, `Tukar 1 ${name(p)} dengan 10 ${name(p + 1)}`), () => split(state.active, p)) : null;
    pad.appendChild(el);
    return { el, minus, plus, join: joinB, split: splitB };
  });
  function placePad() {
    const { edge, cols, shown, narrow } = view;
    pad.style.margin = `0 ${edge}px`;
    pad.style.gridTemplateColumns = shown.map((p) => `${cols[p].w}px`).join(' ');
    cells.forEach((c, p) => {
      c.el.style.cssText = `display:${cols[p] ? 'grid' : 'none'};gap:6px;padding:0 ${narrow ? 3 : 8}px;grid-template-columns:${narrow ? 'minmax(0,1fr)' : 'repeat(2,minmax(0,1fr))'}`;
      c.minus.style.order = narrow ? 2 : 1; c.plus.style.order = narrow ? 1 : 2;
      for (const b of [c.join, c.split]) if (b) { b.style.order = b === c.join ? 3 : 4; b.style.gridColumn = narrow || (c.join && c.split) ? '' : '1 / -1'; b.style.fontSize = narrow ? '11px' : cols[p] && cols[p].w < 190 ? '12px' : '13px'; }
    });
  }
  const word = document.createElement('b');
  word.style.cssText = 'font-size:var(--type-lg);min-width:4.2em';
  signs.append(word, ...['<', '=', '>'].map((sign) => {
    const b = button({ label: sign, onClick: () => { state.solved = ''; choose(sign); } }).el;
    b.style.cssText = 'min-width:52px;min-height:42px;justify-content:center;font-size:20px';
    b.dataset.sign = sign;
    b.setAttribute('aria-label', { '<': T('A is smaller than B', 'A lebih kecil dari B'), '=': T('A is equal to B', 'A sama dengan B'), '>': T('A is bigger than B', 'A lebih besar dari B') }[sign]);
    return b;
  }));

  // ---- Touching the picture
  const matAt = (y) => view.mats.findIndex((o, m) => y >= (m ? o.top : 0) && y <= o.end + 4);
  const placeAt = (x) => view.shown.find((p) => x >= view.cols[p].x && x < view.cols[p].x + view.cols[p].w);
  const covers = (b, x, y) => { const { w, h, d } = SHAPE[b.p], { s } = view, k = d * DEPTH * s, more = Math.max(0, 9 - w * s / 2); return x > b.x - more && x < b.x + w * s + k + more && y < b.y + 3 && y > b.y - h * s - k - 3; };
  function pickUp(id) {
    state.solved = '';
    const [m, p] = id;
    if (state.active !== m) setActive(m);
    const list = nums[m].counts[p] > 9 ? nums[m].blocks[p].slice(0, 10) : nums[m].blocks[p].slice(-1);
    return { m, p, list };
  }
  let droppedAt = -1e9; // a click that only ends a movement is not a tap
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const m = matAt(y), p = placeAt(x);
      if (m < 0 || p === undefined || trade || !nums[m].blocks[p].some((b) => covers(b, x, y))) return null;
      return [m, p];
    },
    onStart(id, x, y) { finish(); held = { ...pickUp(id), x0: x, y0: y, far: 0 }; },
    onDrag(id, x, y) {
      if (!held) return;
      held.far = Math.max(held.far, Math.hypot(x - held.x0, y - held.y0));
      if (held.far < 9) return;
      const { p, list } = held, one = view.s;
      if (list.length > 1) { // ten blocks go together
        const at = { x: x - (p === 2 ? 5 : p === 1 ? 6.7 : 0.6) * one, y: y + (p === 3 ? 5 : p === 1 ? 3.3 : 5) * one };
        list.forEach((b, i) => { const q = together(p, i, at); b.x = q.x; b.y = q.y; });
      } else { const { w, h } = SHAPE[p]; list[0].x = x - (w / 2) * one; list[0].y = y + (h / 2) * one; }
      held.over = placeAt(x);
      dirty = true;
    },
    onEnd() {
      if (!held) return;
      const { m, p, over, far } = held;
      held = null;
      const moved = far >= 9;
      if (moved) droppedAt = performance.now();
      dirty = true;
      tidy(m);
      if (moved && over === p - 1) join(m, p); else if (moved && over === p + 1) split(m, p);
      tell();
    },
    cursor: 'pointer', hoverCursor: 'grab',
  });
  // A tap adds a block; the buttons under the picture do the same for the keyboard.
  const onTap = (e) => {
    if (performance.now() - droppedAt < 350) return;
    const { x, y } = cv.at(e), m = matAt(y), p = placeAt(x);
    if (m < 0 || p === undefined) return;
    state.solved = '';
    if (state.active !== m) { setActive(m); tell(); return; }
    if (y > view.mats[m].y && y < view.mats[m].end) add(m, p);
  };
  cv.canvas.addEventListener('click', onTap);

  // ---- Controls
  function relayout() { view = layout(canvasWrap.clientWidth || view.W); settle = true; dirty = true; }
  function setPlaces(n) { state.places = n; placesS.value = String(n); relayout(); for (const m of [0, 1]) { tidy(m); nums[m].blocks.flat().forEach((b) => { b.x = b.tx; b.y = b.ty; }); } }
  function setActive(m) { state.active = m; which.value = String(m); dirty = true; }
  const placesS = select({
    label: { en: 'Places on the mat', id: 'Nilai tempat pada alas' }, key: 'places', value: '3',
    options: [
      { value: '2', label: { en: 'Tens and ones', id: 'Puluhan dan satuan' } },
      { value: '3', label: { en: 'Up to hundreds', id: 'Sampai ratusan' } },
      { value: '4', label: { en: 'Up to thousands', id: 'Sampai ribuan' } },
    ],
    onChange: (v) => {
      finish();
      const n = Number(v), tooBig = nums.filter((o) => o.counts.some((c, p) => c && p < 4 - n)), seenOne = tooBig.some((o) => state.compare || o === nums[0]);
      tooBig.forEach((o) => { o.counts = [0, 0, 0, 0]; o.blocks = [[], [], [], []]; });
      state.task = null; state.solved = '';
      setPlaces(n);
      changed();
      if (seenOne) say(T('The number was too big for this mat, so the mat is empty now.', 'Bilangannya terlalu besar untuk alas ini, jadi sekarang alasnya kosong.'));
      tell();
    },
  });
  const which = select({
    label: { en: 'The buttons change', id: 'Tombol mengubah' }, key: 'edit', value: '0',
    options: [{ value: '0', label: { en: 'Number A', id: 'Bilangan A' } }, { value: '1', label: { en: 'Number B', id: 'Bilangan B' } }],
    onChange: (v) => { finish(); state.active = state.compare && v === '1' ? 1 : 0; dirty = true; tell(); },
  });
  which.el.style.display = 'none';
  function setCompare(on) {
    finish();
    state.compare = on; cmp.value = on; state.task = null; state.solved = '';
    which.el.style.display = on ? '' : 'none';
    setActive(0);
    if (on && nums[1].counts.some((c, p) => c && p < 4 - state.places)) state.places = 4 - nums[1].counts.findIndex((c) => c > 0);
    setPlaces(state.places);
    changed();
    tell();
  }
  const cmp = toggle({ label: { en: 'Compare two numbers', id: 'Bandingkan dua bilangan' }, key: 'compare', onChange: setCompare });
  const zeroT = toggle({ label: { en: 'Leave out the zeros', id: 'Hilangkan angka nol' }, key: 'nozero', onChange: (v) => { finish(); state.noZero = v; state.said = ''; dirty = true; tell(); } });
  const hideT = toggle({ label: { en: 'Turn the cards over', id: 'Balikkan kartu angka' }, key: 'hide', onChange: (v) => { finish(); state.hide = v; state.said = ''; dirty = true; tell(); } });
  function setNumber(m, counts) {
    finish();
    nums[m].counts = counts.slice();
    const need = 4 - firstPlace(counts);
    if (need > state.places) setPlaces(need);
    fill(m);
    state.solved = '';
    changed();
    tell();
  }
  const clear = button({ label: { en: 'Clear the mat', id: 'Kosongkan alas' }, onClick: () => { state.solved = ''; state.task = null; setNumber(state.active, [0, 0, 0, 0]); } });
  const again = button({
    label: { en: 'Start again', id: 'Mulai lagi' },
    onClick: () => {
      finish();
      state.task = null; state.solved = ''; state.noZero = state.hide = zeroT.value = hideT.value = false; state.places = 3;
      START.forEach((c, m) => { nums[m].counts = c.slice(); });
      setCompare(false);
      START.forEach((_, m) => fill(m));
      tell();
    },
  });
  const giveMe = button({
    label: { en: 'Give me a number', id: 'Beri aku bilangan' }, primary: true,
    onClick: () => {
      finish();
      if (state.compare) setCompare(false);
      state.hide = state.noZero = hideT.value = zeroT.value = false;
      let n;
      do { // often with a 0 in it, where most mistakes happen
        const digits = Array.from({ length: state.places }, () => 1 + Math.floor(Math.random() * 9));
        if (Math.random() < 0.75) digits[1 + Math.floor(Math.random() * (state.places - 1))] = 0;
        n = Number(digits.join(''));
      } while (n === state.task || n === state.last);
      setNumber(0, [0, 0, 0, 0]);
      state.task = state.last = n;
      tell();
    },
  });
  for (const b of [clear, again, giveMe]) b.el.style.minHeight = '44px';
  ctrlPanel.append(placesS.el, row(giveMe, clear, again), row(zeroT), row(hideT), row(cmp), which.el);
  // links: ?a=304 or, with more than nine blocks in a place, ?a=0-2-3-12
  ['a', 'b'].forEach((key, m) => registerParam(key, {
    get: () => { const c = nums[m].counts; return isNeat(c) ? String(valueOf(c)) : c.join('-'); },
    set: (v) => {
      const c = /^\d+-\d+-\d+-\d+$/.test(v) ? v.split('-').map(Number) : /^\d{1,4}$/.test(v) ? v.padStart(4, '0').split('').map(Number) : null;
      if (c && c.every((n) => n <= MOST) && c[0] < 10 && valueOf(c) <= LARGEST) setNumber(m, c);
    },
    initial: isNeat(START[m]) ? String(valueOf(START[m])) : START[m].join('-'),
  }));

  const lab = labPanel({
    title: { en: 'Lab: what does a trade change?', id: 'Lab: apa yang berubah ketika balok ditukar?' },
    filename: 'place-value-data.csv',
    sheetRows: 8,
    graph: false,
    predict: {
      en: 'On the mat lie 2 hundreds, 3 tens and 12 ones. You trade ten of the ones for one ten. Will the number get bigger, get smaller or stay the same? And how many blocks fewer or more will there be?',
      id: 'Di atas alas ada 2 ratusan, 3 puluhan, dan 12 satuan. Kamu menukar sepuluh satuan dengan satu puluhan. Apakah bilangannya menjadi lebih besar, lebih kecil, atau tetap? Berapa balok yang bertambah atau berkurang?',
    },
    procedure: [
      { en: 'Press Start again. 2 hundreds, 3 tens and 12 ones lie on the mat. Record.', id: 'Tekan Mulai lagi. Di atas alas ada 2 ratusan, 3 puluhan, dan 12 satuan. Catat.' },
      { en: 'Under the ones, press “10 → 1 ten”. Record.', id: 'Di bawah satuan, tekan “10 → 1 puluhan”. Catat.' },
      { en: 'Now the other way: under the hundreds, press “1 → 10 tens”. Record.', id: 'Sekarang sebaliknya: di bawah ratusan, tekan “1 → 10 puluhan”. Catat.' },
      { en: 'Press Clear the mat. Build 2 hundreds, 9 tens and 14 ones. Record.', id: 'Tekan Kosongkan alas. Susun 2 ratusan, 9 puluhan, dan 14 satuan. Catat.' },
      { en: 'Trade until every place has one digit. Record after each trade.', id: 'Tukarlah sampai setiap tempat berisi satu angka. Catat setiap kali selesai menukar.' },
      { en: 'Go down the column “Number”, then down the column “Blocks”. What changes from row to row?', id: 'Baca kolom “Bilangan” dari atas ke bawah, lalu kolom “Balok”. Apa yang berubah dari baris ke baris?' },
    ],
    columns: [
      { key: 'number', label: { en: 'Number', id: 'Bilangan' }, format: (v) => num(v) },
      { key: 'blocks', label: { en: 'Blocks', id: 'Balok' } },
      { key: 'mat', label: { en: 'On the mat', id: 'Di atas alas' } },
    ],
    conclude: {
      en: 'What does a trade do to the number, and what does it do to the blocks? Why is it exactly this many blocks each time? Name the rows that show it.',
      id: 'Apa akibat penukaran pada bilangannya, dan apa akibatnya pada banyaknya balok? Mengapa selisih baloknya setiap kali tepat sebanyak itu? Sebutkan baris yang menunjukkannya.',
    },
    source: () => {
      if (trade) throw new Error(T('Wait until the trade is done.', 'Tunggu sampai selesai ditukar.'));
      if (faceDown()) throw new Error(T('Turn the cards face up first.', 'Buka dulu kartu angkanya.'));
      const c = nums[state.active].counts;
      return { number: valueOf(c), blocks: blocksOf(c), mat: c.slice(Math.min(1, firstPlace(c))).join(' · ') };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  const near = (a, b) => Math.abs(a - b) < 0.3;
  function step(dt) {
    const k = still ? 1 : 1 - Math.exp(-dt * 7);
    let busy = false;
    const go = (b) => {
      if (held?.list.includes(b) && held.far >= 9) return;
      if (near(b.x, b.tx) && near(b.y, b.ty) && Math.abs(b.a - b.ta) < 0.02) { if (b.x !== b.tx || b.y !== b.ty || b.a !== b.ta) busy = true; b.x = b.tx; b.y = b.ty; b.a = b.ta; return; }
      b.x += (b.tx - b.x) * k; b.y += (b.ty - b.y) * k; b.a += (b.ta - b.a) * Math.min(1, k * 1.6);
      busy = true;
    };
    for (const n of nums) n.blocks.flat().forEach(go);
    leaving.forEach(go);
    leaving = leaving.filter((b) => b.a > 0.03);
    nums.forEach((n, m) => {
      const plan = cardPlan(m);
      n.cards.forEach((c, p) => {
        const col = view.cols[plan.column(p)] ?? view.cols[p];
        if (!col) { c.a = 0; c.x = null; return; }
        const a = plan.kept.includes(p) ? 1 : 0;
        if (c.x === null || settle || still) { c.x = col.mid; c.a = a; return; }
        if (near(c.x, col.mid) && Math.abs(c.a - a) < 0.02) { c.x = col.mid; c.a = a; return; }
        c.x += (col.mid - c.x) * k; c.a += (a - c.a) * k;
        busy = true;
      });
    });
    settle = false;
    if (glow) { glow.t += dt; busy = true; if (glow.t > HOLD) glow = null; }
    if (trade) {
      busy = true;
      trade.t += dt;
      if (!trade.done && trade.t > GATHER) { swap(); trade.t = 0; } else if (trade.done && trade.t > HOLD) { const { m } = trade; trade = null; tidy(m); }
    }
    if (busy) dirty = true;
  }

  START.forEach((_, m) => fill(m));
  let seen = '';
  const animator = loop((dt) => {
    const W = canvasWrap.clientWidth;
    if (W < 20) return;
    if (W !== view.W) { finish(); relayout(); }
    if (Math.abs(canvasWrap.clientHeight - view.H) > 0.5) canvasWrap.style.height = `${view.H}px`;
    const size = `${W}.${cv.width}x${cv.height}.${cv.resizes}.${state.places}.${state.compare}`;
    if (size !== seen) { seen = size; placePad(); for (const m of [0, 1]) { tidy(m); if (!trade) nums[m].blocks.flat().forEach((b) => { b.x = b.tx; b.y = b.ty; }); } told = ''; tell(); }
    step(dt);
    if (!dirty || Math.abs(cv.height - view.H) > 1) return;
    dirty = false;
    draw();
  });
  placePad();
  tell();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.canvas.removeEventListener('click', onTap); cv.destroy(); };
}

const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** The same numbers every time, so that the cloth looks the same after every resize. */
function random(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
