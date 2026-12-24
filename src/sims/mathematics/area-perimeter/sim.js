import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

// Area and perimeter for grades 4 to 6: a school garden in metres or a mosaic of small tiles in centimetres, seen from straight
// above. The area is counted in squares inside, the perimeter in lengths along the edge; the two are never mixed.
const T = (en, id) => (getLocale() === 'id' ? id : en);
const NB = ' ', FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const COLS = 12, ROWS = 7;
const OUT = 0.3; // the handle stands a little outside its corner, so that it hides no number
const LEFT = 2.1, RIGHT = 2.1, TOP = 1.4, BOTTOM = 1.4; // room round the largest shape, in squares
const AREA = '#15803d', EDGE = '#c2410c', MARK = '#7e22ce';
// Rendered with Blender for this sim. ground: four kinds and one empty place, in two versions; things: gardener, ant, pole, post.
const FILES = {
  garden: new URL('./garden.webp', import.meta.url).href, mosaic: new URL('./mosaic.webp', import.meta.url).href,
  things: new URL('./things.webp', import.meta.url).href, lawn: new URL('./lawn.webp', import.meta.url).href, wood: new URL('./wood.webp', import.meta.url).href,
};
const PLACES = {
  garden: { unit: 'm', name: { en: 'Garden (metres)', id: 'Kebun (meter)' }, plain: ['#6f9f3a', '#93344a', '#7fb09a', '#4c7c34', '#7a5238'], back: '#4c7d30' },
  mosaic: { unit: 'cm', name: { en: 'Mosaic of tiles (centimetres)', id: 'Mozaik ubin kecil (sentimeter)' }, plain: ['#3f97b0', '#d57a55', '#e3b970', '#86ad6c', '#d8d4cc'], back: '#c79d6c' },
};
// Numbers for the two challenges: each has at least two rectangles that fit into the picture.
const TARGETS = { area: [16, 24, 18, 20, 36, 12], edge: [12, 18, 20, 14, 16] };
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const el = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };

export function mount(rootEl) {
  const main = el('div'), canvasWrap = el('div', 'position:relative');
  const words = el('div', 'display:grid;gap:var(--space-3);padding:var(--space-4);line-height:1.45');
  main.append(canvasWrap, words);
  const ctrlPanel = el('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { mode: 'rect', place: 'garden', w: 5, h: 3, a: 2, b: 1, edge: false, show: false, task: 'none', turn: 0 };
  // `count` and `walk`: null = not asked yet, else { t, long } while it runs, or { t: long } when it is finished
  let count = null, walk = null, dirty = true, wait = 0, found = [], held = null, hint = '';

  const cv = createCanvas(canvasWrap, { aspect: () => (COLS + LEFT + RIGHT) / (ROWS + TOP + BOTTOM) });
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries(FILES)) { // until a picture is there, and if it fails, plain colours are drawn
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src;
  }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Numbers
  const unit = () => PLACES[state.place].unit;
  const len = (v) => `${num(v)}${NB}${unit()}`, square = (v) => `${num(v)}${NB}${unit()}²`;
  const near = (v) => Math.round(v * 10) / 10;
  /** The corners of the shape in squares, clockwise. */
  function corners() {
    const { mode, w, h, a, b } = state;
    if (mode === 'L') return [[0, 0], [w - a, 0], [w - a, b], [w, b], [w, h], [0, h]];
    if (mode === 'tri') return [[w, h], [0, h], [0, 0]];
    return [[0, 0], [w, 0], [w, h], [0, h]];
  }
  function measure() {
    const { mode, w, h, a, b } = state, pts = corners(), sides = pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
    const cells = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (mode !== 'L' || y >= b || x < w - a) cells.push([x, y]);
    const has = (x, y) => cells.some((c) => c[0] === x && c[1] === y);
    const rim = mode === 'tri' ? [] : cells.filter(([x, y]) => !has(x - 1, y) || !has(x + 1, y) || !has(x, y - 1) || !has(x, y + 1));
    return { pts, sides, cells, rim, area: mode === 'tri' ? (w * h) / 2 : cells.length, edge: sides.reduce((s, v) => s + v, 0), exact: sides.every((v) => Math.abs(v - Math.round(v)) < 1e-9) };
  }
  const about = (m, v) => (m.exact ? len(Math.round(v)) : `≈${NB}${len(near(v))}`);
  const knowArea = () => state.show || (count && count.t >= count.long), knowEdge = () => state.show || (walk && walk.t >= walk.long);

  // ---- The picture
  const G = () => { const cell = cv.width / (COLS + LEFT + RIGHT); return { cell, ox: LEFT * cell, oy: TOP * cell, small: cell < 34 }; };
  const px = (g, x, y) => [g.ox + x * g.cell, g.oy + y * g.cell];
  function outlined(ctx, text, x, y, color, dark = 'rgba(20,24,16,0.88)', wide = 3.5) {
    ctx.lineJoin = 'round'; ctx.lineWidth = wide; ctx.strokeStyle = dark; ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y);
  }
  function ground(ctx, g, x, y, kind, variant) {
    const [X, Y] = px(g, x, y), img = pics[state.place];
    if (img) { const q = img.height / 2; ctx.drawImage(img, kind * q + 0.75, variant * q + 0.75, q - 1.5, q - 1.5, X - 0.3, Y - 0.3, g.cell + 0.6, g.cell + 0.6); return; }
    ctx.fillStyle = PLACES[state.place].plain[kind]; ctx.fillRect(X, Y, g.cell, g.cell);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1; ctx.strokeRect(X + 1, Y + 1, g.cell - 2, g.cell - 2);
  }
  const trace = (ctx, g, pts, close = true) => { ctx.beginPath(); pts.forEach((p, i) => { const q = px(g, ...p); if (i) ctx.lineTo(...q); else ctx.moveTo(...q); }); if (close) ctx.closePath(); };
  /** The place after `d` units along the edge, and the direction there. */
  function along(m, d) {
    let left = d;
    for (let i = 0; i < m.pts.length; i++) {
      const p = m.pts[i], q = m.pts[(i + 1) % m.pts.length], long = m.sides[i];
      if (left <= long + 1e-9 || i === m.pts.length - 1) { const f = Math.min(1, left / long); return { x: p[0] + (q[0] - p[0]) * f, y: p[1] + (q[1] - p[1]) * f, dx: (q[0] - p[0]) / long, dy: (q[1] - p[1]) / long, side: i, on: left }; }
      left -= long;
    }
    return null;
  }

  function draw() {
    const { ctx } = cv, g = G(), m = measure(), { mode, w, h, a, b, place } = state, W = cv.width, H = cv.height;
    if (W < 40) return;
    // lawn or wooden table
    const back = pics[place === 'garden' ? 'lawn' : 'wood'];
    ctx.fillStyle = PLACES[place].back; ctx.fillRect(0, 0, W, H);
    if (back && place === 'garden') { const s = g.cell * 4.4; for (let x = 0; x < W; x += s) for (let y = 0; y < H; y += s) ctx.drawImage(back, x, y, s + 0.5, s + 0.5); }
    if (back && place === 'mosaic') ctx.drawImage(back, 0, 0, back.width, Math.min(back.height, (back.width * H) / W), 0, 0, W, H);

    // the whole ground in squares: room to make the shape larger
    ctx.strokeStyle = place === 'garden' ? 'rgba(255,255,255,0.16)' : 'rgba(90,50,15,0.22)'; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = 0; x <= COLS; x++) { ctx.moveTo(...px(g, x, 0)); ctx.lineTo(...px(g, x, ROWS)); }
    for (let y = 0; y <= ROWS; y++) { ctx.moveTo(...px(g, 0, y)); ctx.lineTo(...px(g, COLS, y)); }
    ctx.stroke();
    // the squares inside
    const counted = count ? Math.floor((count.t / count.long) * m.cells.length + 1e-6) : m.cells.length;
    ctx.save();
    ctx.shadowColor = 'rgba(20,20,10,0.55)'; ctx.shadowBlur = g.cell * 0.16; ctx.shadowOffsetY = g.cell * 0.05;
    trace(ctx, g, m.pts); ctx.fillStyle = PLACES[place].plain[4]; ctx.fill();
    ctx.restore();
    ctx.save();
    trace(ctx, g, m.pts); ctx.clip();
    m.cells.forEach(([x, y], i) => ground(ctx, g, x, y, i < counted ? y % 4 : 4, x % 2));
    ctx.restore();
    if (mode !== 'rect') { // what was cut away
      const off = mode === 'L' ? [[w - a, 0], [w, 0], [w, b], [w - a, b]] : [[0, 0], [w, 0], [w, h]];
      trace(ctx, g, off); ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 1.5; ctx.setLineDash([6, 5]); ctx.stroke(); ctx.setLineDash([]);
    }
    // the lines between the squares: strings in the garden, joints in the mosaic
    ctx.strokeStyle = place === 'garden' ? 'rgba(255,252,235,0.9)' : 'rgba(255,255,255,0.3)'; ctx.lineWidth = g.small ? 1 : 1.5;
    ctx.beginPath();
    for (const [x, y] of m.cells) { const [X, Y] = px(g, x, y); if (x) { ctx.moveTo(X, Y); ctx.lineTo(X, Y + g.cell); } if (y) { ctx.moveTo(X, Y); ctx.lineTo(X + g.cell, Y); } }
    ctx.stroke();
    if (mode === 'L' && knowArea()) { // the two rectangles of the sum
      ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 3; ctx.setLineDash([7, 5]); trace(ctx, g, [[w - a, b], [w - a, h]], false); ctx.stroke(); ctx.setLineDash([]);
    }
    if (state.edge && mode !== 'tri') {
      for (const [x, y] of m.rim) { const [X, Y] = px(g, x, y); ctx.fillStyle = `rgba(147,51,234,${place === 'mosaic' ? 0.66 : 0.5})`; ctx.fillRect(X + 1, Y + 1, g.cell - 2, g.cell - 2); ctx.strokeStyle = '#f3e8ff'; ctx.lineWidth = 2; ctx.strokeRect(X + 2.5, Y + 2.5, g.cell - 5, g.cell - 5); }
    }
    border(ctx, g, m);
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    lengths(ctx, g, m); // under the numbers, which are drawn last
    if (count && !(mode === 'tri' && walk?.after)) { // at the slanted side both kinds of numbers would lie on each other
      ctx.font = `800 ${Math.max(10.5, g.cell * 0.34)}px ${FONT}`;
      m.cells.slice(0, counted).forEach(([x, y], i) => { const [X, Y] = px(g, x + 0.5, y + 0.5); outlined(ctx, String(i + 1), X, Y + 0.5, '#fff', 'rgba(8,60,24,0.92)', g.small ? 3 : 4); });
    }
    if (walk && !(mode === 'tri' && count && !walk.after)) steps(ctx, g, m);
    handles().forEach(({ x, y }) => {
      const r = g.small ? 9 : 12;
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 5; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 2.5; ctx.stroke();
      ctx.lineWidth = 1.8; ctx.beginPath(); // four small arrows: it can go in every direction
      for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const p = r * 0.62, q = r * 0.3; ctx.moveTo(x, y); ctx.lineTo(x + dx * p, y + dy * p); ctx.moveTo(x + dx * (p - q) + dy * q, y + dy * (p - q) + dx * q); ctx.lineTo(x + dx * p, y + dy * p); ctx.lineTo(x + dx * (p - q) - dy * q, y + dy * (p - q) - dx * q); }
      ctx.stroke();
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  }

  /** A bamboo fence round the garden, a cord round the mosaic. A post or a pin stands at every whole unit. */
  function border(ctx, g, m) {
    const thick = Math.max(4.5, g.cell * 0.13), stops = [];
    for (let i = 0; i < m.pts.length; i++) { let before = 0; for (let k = 0; k < i; k++) before += m.sides[k]; for (let d = 0; d < m.sides[i] - 1e-6; d++) stops.push(before + d); }
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.save(); ctx.translate(thick * 0.3, thick * 0.5); trace(ctx, g, m.pts); ctx.strokeStyle = 'rgba(15,20,8,0.45)'; ctx.lineWidth = thick; ctx.stroke(); ctx.restore();
    const img = pics.things;
    if (state.place === 'garden' && img) {
      const q = img.height;
      m.pts.forEach((p, i) => {
        const [X, Y] = px(g, ...p), n = m.pts[(i + 1) % m.pts.length], long = m.sides[i];
        ctx.save(); ctx.translate(X, Y); ctx.rotate(Math.atan2(n[1] - p[1], n[0] - p[0]));
        for (let d = 0; d < long - 1e-6; d++) { const f = Math.min(1, long - d); ctx.drawImage(img, 2 * q + 1, q * 0.43, (q - 2) * f, q * 0.14, d * g.cell - 0.3, -thick / 2, g.cell * f + 0.6, thick); }
        ctx.restore();
      });
      const s = thick / 0.14;
      for (const d of stops) { const p = along(m, d), [X, Y] = px(g, p.x, p.y); ctx.drawImage(img, 3 * q + 1, 1, q - 2, q - 2, X - s / 2, Y - s / 2, s, s); }
    } else {
      trace(ctx, g, m.pts); ctx.strokeStyle = state.place === 'garden' ? '#c9ad68' : '#7f1d1d'; ctx.lineWidth = thick; ctx.stroke();
      trace(ctx, g, m.pts); ctx.strokeStyle = state.place === 'garden' ? '#8a6a34' : '#fecaca'; ctx.lineWidth = thick * 0.5; ctx.setLineDash([thick * 0.35, thick * 0.9]); ctx.stroke(); ctx.setLineDash([]);
      for (const d of stops) { const p = along(m, d), [X, Y] = px(g, p.x, p.y); ctx.beginPath(); ctx.arc(X, Y, thick * 0.55, 0, 7); ctx.fillStyle = '#e5e7eb'; ctx.fill(); ctx.strokeStyle = '#4b5563'; ctx.lineWidth = 1; ctx.stroke(); }
    }
  }

  // The gardener or the ant walks round; every whole unit gets its number outside the edge.
  function steps(ctx, g, m) {
    const done = (walk.t / walk.long) * m.edge, whole = Math.floor(done + 1e-6);
    ctx.lineCap = 'butt'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = Math.max(3, g.cell * 0.075);
    ctx.beginPath();
    for (let i = 0, before = 0; i < m.pts.length && before < done; before += m.sides[i], i++) { const p = m.pts[i], q = m.pts[(i + 1) % m.pts.length], f = Math.min(1, (done - before) / m.sides[i]); ctx.moveTo(...px(g, ...p)); ctx.lineTo(...px(g, p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f)); }
    ctx.stroke();
    ctx.font = `800 ${Math.max(10, g.cell * 0.29)}px ${FONT}`;
    for (let i = 1; i <= whole; i++) {
      let on = i - 0.5;
      const p = along(m, on), inner = state.mode === 'L' && ((p.side === 1 && p.on > state.b - 1) || (p.side === 2 && p.on < 1));
      if (inner) on += p.side === 1 ? -0.2 : 0.2; // two numbers share the square in the inner corner
      const q = along(m, on), off = inner ? 0.3 : 0.36, [X, Y] = px(g, q.x + q.dy * off, q.y - q.dx * off);
      outlined(ctx, String(i), X, Y, '#ffedd5', 'rgba(124,45,18,0.95)', g.small ? 3 : 4);
    }
    const p = along(m, done), [X, Y] = px(g, p.x + p.dy * 0.34, p.y - p.dx * 0.34), s = Math.max(26, g.cell * 0.78), img = pics.things;
    if (walk.t >= walk.long) return;
    if (!img) { ctx.beginPath(); ctx.arc(X, Y, s * 0.3, 0, 7); ctx.fillStyle = '#1d4ed8'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); return; }
    ctx.save(); ctx.translate(X, Y); ctx.rotate(Math.atan2(p.dy, p.dx) + Math.PI / 2 + Math.sin(walk.t * 9) * 0.07);
    ctx.drawImage(img, (state.place === 'garden' ? 0 : 1) * img.height + 1, 1, img.height - 2, img.height - 2, -s / 2, -s / 2, s, s); ctx.restore();
  }

  function lengths(ctx, g, m) {
    const { mode, w, h, a, b } = state, size = g.small ? 10.5 : 14, far = g.small ? 1.3 : 1.12, out = g.small ? 1.75 : 1.2, list = [];
    if (mode === 'L') list.push([(w - a) / 2, -1, w - a], [w - a / 2, -1, a], [w + far + 0.1, b / 2, b], [w + far + 0.1, (b + h) / 2, h - b], [w / 2, h + 0.98, w], [-far, h / 2, h]);
    else if (mode === 'tri') { const c = Math.hypot(w, h); list.push([w / 2, h + 0.98, w], [-far, h / 2, h]); if (!count || walk?.after) list.push([w / 2 + (h / c) * out, h / 2 - (w / c) * out, c]); } else list.push([w / 2, -1, w], [-far, h / 2, h]);
    ctx.font = `700 ${size}px ${FONT}`;
    const say = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? len(Math.round(v)) : `≈${NB}${len(near(v))}`), room = (v) => ctx.measureText(say(v)).width + (g.small ? 5 : 12);
    const lack = mode === 'L' ? Math.max(0, (room(w - a) + room(a)) / 2 + 3 - (w / 2) * g.cell) / 2 : 0; // the two names above a small L would lie on each other
    list.forEach(([x, y, v], i) => {
      const text = say(v), wide = room(v), high = size * 1.5;
      let [X, Y] = px(g, x, y);
      if (i < 2) X += i ? lack : -lack;
      X = clamp(x < 0 ? Math.min(X, g.ox - 0.74 * g.cell - wide / 2) : X, wide / 2 + 1, cv.width - wide / 2 - 1); Y = clamp(Y, high / 2 + 2, cv.height - high / 2 - 2);
      ctx.beginPath(); ctx.roundRect(X - wide / 2, Y - high / 2, wide, high, high / 2); ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.fill();
      ctx.fillStyle = '#1f2937'; ctx.fillText(text, X, Y + 0.5);
    });
  }

  // ---- Words and numbers under the picture
  const cards = el('div', 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3)');
  function card(color, title, label, onClick) {
    const box = el('div', `display:grid;gap:4px;grid-template-rows:auto auto 1fr auto;padding:var(--space-3);border:1px solid var(--color-border);border-top:4px solid ${color};border-radius:var(--radius-2);background:var(--color-surface-2);min-width:0`);
    const value = el('div', 'font-size:1.6rem;font-weight:800;line-height:1.2;font-variant-numeric:tabular-nums'), sum = el('div', 'font-size:var(--type-sm);min-height:1.45em;overflow-wrap:anywhere');
    const go = button({ label, primary: true, onClick });
    go.el.style.cssText = `min-height:44px;background:${color};border-color:${color};color:#fff;white-space:normal;line-height:1.25;justify-content:center;text-align:center`;
    box.append(el('strong', '', title), value, sum, go.el);
    cards.append(box);
    return { value, sum, go };
  }
  const areaCard = card(AREA, T('Area: the space inside', 'Luas: bagian dalamnya'), { en: 'Count the squares', id: 'Hitung perseginya' }, () => start('count'));
  const edgeCard = card(EDGE, T('Perimeter: once around', 'Keliling: satu putaran'), { en: 'Walk along the edge', id: 'Berjalan di tepinya' }, () => start('walk'));
  const message = el('div', 'min-height:1.45em');
  message.setAttribute('role', 'status');
  const task = el('div', 'display:none;gap:var(--space-2);padding:var(--space-3);border-left:4px solid var(--accent);background:var(--color-surface-2)');
  const taskText = el('div', 'font-weight:600'), taskRow = el('div', 'display:flex;flex-wrap:wrap;gap:var(--space-3);align-items:end'), taskSay = el('div', 'font-size:var(--type-sm)');
  taskSay.setAttribute('role', 'status');
  const other = button({ label: { en: 'Another number', id: 'Angka lain' }, onClick: () => { state.turn++; begin(); } });
  other.el.style.cssText = 'min-height:44px;justify-self:start';
  task.append(taskText, taskRow, taskSay, other.el);
  words.append(cards, message, task);

  const said = new Map();
  const put = (node, text) => { if (said.get(node) !== text) { said.set(node, text); node.textContent = text; } };
  function sums(m) {
    const { mode, w, h, a, b } = state, S = m.sides.map((v) => (Math.abs(v - Math.round(v)) < 1e-9 ? num(Math.round(v)) : num(near(v))));
    const area = mode === 'L' ? `${w - a} × ${h} + ${a} × ${h - b} = ${m.area}` : mode === 'tri' ? T(`half of ${w} × ${h} = ${num(m.area)}`, `setengah dari ${w} × ${h} = ${num(m.area)}`) : `${w} × ${h} = ${m.area}`;
    return { area, edge: `${S.join(' + ')} ${m.exact ? '=' : '≈'} ${num(m.exact ? Math.round(m.edge) : near(m.edge))}` };
  }
  function tell() {
    const m = measure(), s = sums(m), A = knowArea(), P = knowEdge();
    const part = count && !A ? Math.floor((count.t / count.long) * m.cells.length + 1e-6) : 0, gone2 = walk && !P ? Math.floor((walk.t / walk.long) * m.edge + 1e-6) : 0;
    put(areaCard.value, A ? square(m.area) : count ? `${part}${NB}…` : `?${NB}${unit()}²`);
    put(areaCard.sum, A ? s.area : '');
    put(edgeCard.value, P ? about(m, m.edge) : walk ? `${gone2}${NB}…` : `?${NB}${unit()}`);
    put(edgeCard.sum, P ? s.edge : '');
    let text = hint;
    if (!text && state.edge && state.mode !== 'tri') text = T(m.rim.length === 1 ? 'One square lies at the edge (purple).' : `${m.rim.length} squares lie at the edge (purple).`, `${m.rim.length} persegi terletak di tepi (ungu).`) + (P ? ` ${T(`Once around it is ${len(m.edge)}.`, `Satu putaran panjangnya ${len(m.edge)}.`)}` : ` ${T('Now walk along the edge and compare.', 'Sekarang berjalanlah di tepinya dan bandingkan.')}`);
    if (!text && state.mode === 'tri' && A) text = T(`The whole rectangle has ${state.w * state.h} ${state.w * state.h === 1 ? 'square' : 'squares'}. The triangle is half of it.`, `Persegi panjang utuhnya berisi ${state.w * state.h} persegi. Luas segitiganya setengah dari itu.`);
    if (!text) text = T(`Each square is 1${NB}${unit()} long and 1${NB}${unit()} wide. That is 1${NB}${unit()}².`, `Setiap persegi panjangnya 1${NB}${unit()} dan lebarnya 1${NB}${unit()}. Luasnya 1${NB}${unit()}².`);
    put(message, text);
    if (held || (count && !A) || (walk && !P)) return;
    const shape = { rect: T('Rectangle', 'Persegi panjang'), L: T('L-shape', 'Bentuk L'), tri: T('Triangle', 'Segitiga') }[state.mode];
    const label = `${shape}, ${T(`${len(state.w)} long and ${len(state.h)} wide`, `panjang ${len(state.w)} dan lebar ${len(state.h)}`)}${state.mode === 'L' ? T(`, a corner of ${len(state.a)} by ${len(state.b)} is cut out`, `, satu sudut ${len(state.a)} kali ${len(state.b)} dipotong`) : ''}.${A ? ` ${T('Area', 'Luas')} ${square(m.area)}.` : ''}${P ? ` ${T('Perimeter', 'Keliling')} ${about(m, m.edge)}.` : ''}`;
    if (said.get(cv.canvas) !== label) { said.set(cv.canvas, label); cv.canvas.setAttribute('aria-label', label); }
  }
  function start(what) {
    const m = measure(), long = what === 'count' ? clamp(m.cells.length * 0.2, 1.2, 5) : clamp(m.edge * 0.27, 1.6, 7), run = { t: still.matches ? long : 0, long };
    if (what === 'count') { count = run; if (walk) walk.after = false; } else walk = { ...run, after: true };
    hint = ''; dirty = true;
  }

  // ---- Changing the shape
  function change(next, from = null) {
    const old = [state.mode, state.w, state.h, state.a, state.b].join();
    Object.assign(state, next);
    const least = state.mode === 'L' ? 2 : 1;
    hint = from !== 'slider' ? '' : state.w < least || state.h < least ? T(`An L-shape must be at least ${len(2)} long and ${len(2)} wide.`, `Panjang dan lebar bentuk L paling sedikit ${len(2)}.`)
      : state.mode === 'L' && (('a' in next && state.a >= state.w) || ('b' in next && state.b >= state.h)) ? T('The part you cut out must be smaller than the whole shape.', 'Potongannya harus lebih kecil daripada bangun utuhnya.') : '';
    state.w = clamp(state.w, least, COLS); state.h = clamp(state.h, least, ROWS);
    if (state.mode === 'L') { state.a = clamp(state.a, 1, state.w - 1); state.b = clamp(state.b, 1, state.h - 1); }
    if ([state.mode, state.w, state.h, state.a, state.b].join() !== old) { count = walk = null; wait = 0.5; }
    longS.value = state.w; wideS.value = state.h; cutLongS.value = state.a; cutWideS.value = state.b;
    cutLongS.el.style.display = cutWideS.el.style.display = state.mode === 'L' ? '' : 'none';
    edgeT.el.style.display = state.mode === 'tri' ? 'none' : '';
    dirty = true;
  }

  // ---- Challenges: shapes with the same area, or with the same perimeter
  const target = () => { const list = TARGETS[state.task]; return list[state.turn % list.length]; };
  function pairs() {
    const n = target(), out = [];
    for (let h = 1; h <= ROWS; h++) for (let w = h; w <= COLS; w++) if (state.task === 'area' ? w * h === n : 2 * (w + h) === n) out.push([w, h]);
    return out;
  }
  function begin() {
    found = []; taskRow.replaceChildren(); wait = 0.3; dirty = true;
    task.style.display = state.task === 'none' ? 'none' : 'grid';
    if (state.task !== 'none') report();
  }
  function report() {
    const n = target(), all = pairs().length, rects = found.filter((f) => f.mode === 'rect').length, area = state.task === 'area';
    put(taskText, area ? T(`Build shapes with the area ${square(n)}. Which rectangles can you find?`, `Buat bangun dengan luas ${square(n)}. Persegi panjang apa saja yang kamu temukan?`) : T(`Build shapes with the perimeter ${len(n)}. Which rectangles can you find?`, `Buat bangun dengan keliling ${len(n)}. Persegi panjang apa saja yang kamu temukan?`));
    put(taskSay, `${T(`Rectangles found: ${rects} of ${all}.`, `Persegi panjang yang ditemukan: ${rects} dari ${all}.`)}${rects === all ? ` ${found.some((f) => f.mode === 'L') ? T('No other rectangle fits here. You found an L-shape too.', 'Tidak ada persegi panjang lain yang muat di sini. Kamu juga menemukan bentuk L.') : T('No other rectangle fits here. Is there an L-shape as well?', 'Tidak ada persegi panjang lain yang muat di sini. Adakah bentuk L juga?')}` : ''}`);
  }
  function check() {
    if (state.task === 'none') return;
    const m = measure(), { mode, w, h, a, b } = state;
    if (Math.abs((state.task === 'area' ? m.area : m.edge) - target()) > 1e-9) return;
    const id = mode === 'L' ? `L ${w} ${h} ${a} ${b}` : `${mode} ${Math.max(w, h)} ${Math.min(w, h)}`; // 6 × 2 and 2 × 6 are the same garden
    dirty = true;
    if (found.some((f) => f.id === id)) { hint = T('You already have this shape. It stays the same when you turn it.', 'Bangun ini sudah kamu temukan. Diputar pun, bangunnya tetap sama.'); return; }
    found.push({ id, mode });
    const box = el('div', 'display:grid;gap:3px;justify-items:center;font-size:var(--type-xs)'), k = 7;
    const color = state.task === 'area' ? EDGE : AREA;
    box.innerHTML = `<svg width="${w * k + 4}" height="${h * k + 4}" aria-hidden="true"><polygon points="${m.pts.map(([x, y]) => `${x * k + 2},${y * k + 2}`).join(' ')}" fill="${AREA}" fill-opacity=".55" stroke="${EDGE}" stroke-width="2"/></svg>`;
    const name = `${w} × ${h}${mode === 'L' ? ' (L)' : mode === 'tri' ? T(' (triangle)', ' (segitiga)') : ''}`;
    hint = T(`Found: ${name}`, `Ketemu: ${name}`); // on a phone the list of the challenge lies far from the picture
    box.append(el('span', '', name), el('strong', `color:var(--color-fg);border-bottom:2px solid ${color}`, state.task === 'area' ? about(m, m.edge) : square(m.area)));
    taskRow.append(box);
    report();
  }

  // ---- Controls
  const modeS = select({ label: { en: 'Shape', id: 'Bangun' }, key: 'mode', value: state.mode, options: [
    { value: 'rect', label: { en: 'Rectangle', id: 'Persegi panjang' } },
    { value: 'L', label: { en: 'L-shape: a corner is cut out', id: 'Bentuk L: satu sudut dipotong' } },
    { value: 'tri', label: { en: 'Triangle: half a rectangle', id: 'Segitiga: setengah persegi panjang' } },
  ], onChange: (v) => change({ mode: v }) });
  const placeS = select({ label: { en: 'Place', id: 'Tempat' }, key: 'place', value: state.place, options: Object.entries(PLACES).map(([value, p]) => ({ value, label: p.name })), onChange: (v) => { state.place = v; count = walk = null; hint = ''; begin(); for (const s of [longS, wideS, cutLongS, cutWideS]) s.value = s.value; } }); // setting it again writes m or cm
  const side = (label, key, max, value, set) => slider({ label, key, min: 1, max, step: 1, value, format: len, onInput: (v) => change(set(v), 'slider') });
  const longS = side({ en: 'Length', id: 'Panjang' }, 'length', COLS, state.w, (v) => ({ w: v }));
  const wideS = side({ en: 'Width', id: 'Lebar' }, 'width', ROWS, state.h, (v) => ({ h: v }));
  const cutLongS = side({ en: 'Length cut out', id: 'Panjang potongan' }, 'cut-length', COLS - 1, state.a, (v) => ({ a: v }));
  const cutWideS = side({ en: 'Width cut out', id: 'Lebar potongan' }, 'cut-width', ROWS - 1, state.b, (v) => ({ b: v }));
  const edgeT = toggle({ label: { en: 'Mark the squares at the edge', id: 'Tandai persegi di tepi' }, key: 'edge-squares', value: false, onChange: (v) => { state.edge = v; hint = ''; dirty = true; } });
  const showT = toggle({ label: { en: 'Show the results at once', id: 'Langsung tampilkan hasilnya' }, key: 'results', value: false, onChange: (v) => { state.show = v; hint = ''; dirty = true; } });
  const taskS = select({ label: { en: 'Challenge', id: 'Tantangan' }, key: 'challenge', value: 'none', options: [
    { value: 'none', label: { en: 'none', id: 'tidak ada' } },
    { value: 'area', label: { en: 'Same area', id: 'Luas sama' } },
    { value: 'edge', label: { en: 'Same perimeter', id: 'Keliling sama' } },
  ], onChange: (v) => { state.task = v; state.turn = 0; begin(); } });
  // On a phone or tablet the controls that change the shape stand directly under the picture, and the challenge above its box.
  const stacked = () => ctrlPanel.offsetTop > main.offsetTop + 40;
  const shapeBox = el('div', 'display:none;grid-template-columns:repeat(auto-fit,minmax(min(100%,15rem),1fr));gap:var(--space-3) var(--space-5);padding:var(--space-3) var(--space-4) 0');
  canvasWrap.after(shapeBox);
  let under = null;
  function arrange() {
    const now = stacked();
    if (now === under) return;
    under = now;
    shapeBox.style.display = under ? 'grid' : 'none';
    if (under) { shapeBox.append(modeS.el, longS.el, wideS.el, cutLongS.el, cutWideS.el, edgeT.el); task.before(taskS.el); ctrlPanel.prepend(placeS.el, showT.el); } else ctrlPanel.prepend(modeS.el, placeS.el, longS.el, wideS.el, cutLongS.el, cutWideS.el, edgeT.el, showT.el, taskS.el);
  }

  const lab = labPanel({
    title: { en: 'Lab: how much fence does a garden need?', id: 'Lab: berapa panjang pagar untuk sebuah kebun?' },
    filename: 'area-perimeter-data.csv',
    predict: { en: 'Two gardens have the same area. Do they need fences of the same length? Write yes or no, and why you think so.', id: 'Dua kebun luasnya sama. Apakah pagar yang dibutuhkan juga sama panjang? Tulis ya atau tidak, dan alasanmu.' },
    procedure: [
      { en: 'Choose the rectangle and the garden. Make it 4 m long and 3 m wide. Count the squares, walk along the edge, then press Record.', id: 'Pilih persegi panjang dan kebun. Atur panjang 4 m dan lebar 3 m. Hitung perseginya, berjalan di tepinya, lalu tekan Catat.' },
      { en: 'Do the same with 6 m by 2 m, and with 12 m by 1 m.', id: 'Lakukan hal yang sama untuk 6 m kali 2 m, dan untuk 12 m kali 1 m.' },
      { en: 'Now do the same with 5 m by 2 m, and with 6 m by 1 m.', id: 'Sekarang lakukan hal yang sama untuk 5 m kali 2 m, dan untuk 6 m kali 1 m.' },
      { en: 'Look for equal numbers in the column of the area, then in the column of the perimeter.', id: 'Cari angka yang sama di kolom luas, lalu di kolom keliling.' },
    ],
    columns: [
      { key: 'w', label: { en: 'Length (m)', id: 'Panjang (m)' } },
      { key: 'h', label: { en: 'Width (m)', id: 'Lebar (m)' } },
      { key: 'area', label: { en: 'Area (m²)', id: 'Luas (m²)' }, format: (v) => num(v) },
      { key: 'perimeter', label: { en: 'Perimeter (m)', id: 'Keliling (m)' }, format: (v) => num(v) },
      { key: 'shape', label: { en: 'Shape', id: 'Bangun' } }, // last: on a phone the table may scroll sideways
    ],
    graph: false,
    sheetRows: 7,
    conclude: { en: 'Which gardens have the same area? Which have the same perimeter? Was your prediction right? Which garden of 12 m² needs the least fence?', id: 'Kebun mana yang luasnya sama? Kebun mana yang kelilingnya sama? Apakah prediksimu benar? Kebun 12 m² mana yang paling sedikit membutuhkan pagar?' },
    source() {
      if (state.place !== 'garden') throw new Error(T('The table is in metres. Choose the garden first.', 'Tabelnya memakai meter. Pilih kebun dulu.'));
      if (!knowArea() || !knowEdge()) throw new Error(!knowArea() && !knowEdge() ? T('First count the squares and walk along the edge.', 'Hitung dulu perseginya dan berjalanlah di tepinya.') : !knowArea() ? T('First count the squares.', 'Hitung dulu perseginya.') : T('First walk along the edge.', 'Berjalanlah dulu di tepinya.'));
      const m = measure();
      return { shape: { rect: T('rectangle', 'persegi panjang'), L: T('L-shape', 'bentuk L'), tri: T('triangle', 'segitiga') }[state.mode], w: state.w, h: state.h, area: m.area, perimeter: near(m.edge) };
    },
  });
  const narrow = el('style', '', '@media (max-width:640px){.ap-lab .lab-table th,.ap-lab .lab-table td{white-space:normal;padding:4px;font-family:var(--font-sans);line-height:1.25}.ap-lab .lab-table-wrap{max-height:none}}');
  lab.el.classList.add('ap-lab');
  lab.el.append(narrow);
  ctrlPanel.append(lab.el);

  // ---- Dragging the corners
  const handles = () => {
    const g = G(), [x, y] = px(g, state.w + OUT, state.h + OUT), list = [{ id: 'size', x, y, label: T('Corner of the shape: arrow keys change length and width', 'Sudut bangun: tombol panah mengubah panjang dan lebar') }];
    if (state.mode === 'L') { const [p, q] = px(g, state.w - state.a, state.b); list.push({ id: 'cut', x: p, y: q, label: T('Inner corner: arrow keys change the part that is cut out', 'Sudut dalam: tombol panah mengubah bagian yang dipotong') }); }
    return list;
  };
  const drag = dragHandle(cv.canvas, {
    hitTest: (x, y) => { let best = null, far = G().small ? 20 : 24; for (const h of handles()) { const d = Math.hypot(x - h.x, y - h.y); if (d < far) { far = d; best = h.id; } } return best; },
    onStart(id, x, y) { const h = handles().find((q) => q.id === id); held = { dx: h.x - x, dy: h.y - y, x, y, keys: h.x === x && h.y === y, w: state.w, h: state.h, a: state.a, b: state.b }; }, // the keyboard starts exactly on the handle
    onDrag(id, x, y) {
      const g = G(), step = (d) => (Math.abs(d) < 1 ? 0 : Math.sign(d) * (Math.abs(d) > 8 ? 2 : 1)), by = [held.keys ? step(x - held.x) : null, held.keys ? step(y - held.y) : null];
      const out = id === 'size' ? OUT : 0, X = held.keys ? null : Math.round((x + held.dx - g.ox) / g.cell - out), Y = held.keys ? null : Math.round((y + held.dy - g.oy) / g.cell - out);
      if (id === 'size') change({ w: held.keys ? held.w + by[0] : X, h: held.keys ? held.h + by[1] : Y });
      else change({ a: held.keys ? held.a - by[0] : state.w - X, b: held.keys ? held.b + by[1] : Y });
    },
    onEnd() { held = null; dirty = true; },
    handles,
    cursor: 'default',
    hoverCursor: 'grab',
  });

  let shown = -1;
  const animator = loop((dt) => {
    for (const run of [count, walk]) if (run && run.t < run.long) { run.t = Math.min(run.long, run.t + dt); dirty = true; }
    if (wait > 0 && !held) { wait -= dt; if (wait <= 0) check(); }
    if (dirty || cv.resizes !== shown) { shown = cv.resizes; dirty = false; arrange(); draw(); tell(); }
  });
  arrange();
  change({});
  begin();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
