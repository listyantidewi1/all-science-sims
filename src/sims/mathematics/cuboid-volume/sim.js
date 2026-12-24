import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
// Wooden cubes of 1 cm fill a glass box, layer by layer. The pictures were rendered with Blender for this sim.
const PICTURES = {
  cubes: new URL('./cubes.webp', import.meta.url).href, // two kinds of wood, five pieces of each, seen from the corner
  faces: new URL('./faces.webp', import.meta.url).href, // the same, seen straight on
  jug: new URL('./jug.webp', import.meta.url).href,
};

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1b2430';
// The way we look at the box: x to the right and a little towards us, y away from us, z up. All lengths in cm.
const AZ = (28 * Math.PI) / 180, EL = (27 * Math.PI) / 180;
const EX = [Math.cos(AZ), Math.sin(AZ) * Math.sin(EL)], EY = [Math.sin(AZ), -Math.cos(AZ) * Math.sin(EL)], EZ = [0, -Math.cos(EL)];
const CELL = [1.45, 1.6]; // one cube in its picture, in cm
// the jug is seen from almost straight ahead (2 degrees), as a scale must be read: from higher up a little water seems to reach the 200 mL mark
const JUG = { w: 17, h: 16.8, x: 1.1, z: 7.35, r: 5, area: Math.PI * 25, c: Math.cos(Math.PI / 90), s: Math.sin(Math.PI / 90) };
const STOCKS = [12, 24, 36, 64];
const MAX = 10;
const NB = '\u00a0'; // a sum such as 2 × 3 × 4 stays in one line
const times = (...a) => a.join(`${NB}×${NB}`);
const key3 = (a) => times(...[...a].sort((p, q) => p - q));
/** All boxes with this many cubes and no side longer than 10 cm; a box that is only turned counts once. */
export function boxesFor(n) {
  const set = new Set();
  for (let a = 1; a <= MAX; a++) for (let b = a; b <= MAX; b++) { const c = n / a / b; if (Number.isInteger(c) && c >= b && c <= MAX) set.add(key3([a, b, c])); }
  return [...set];
}

export function mount(rootEl) {
  const make = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const main = make('div');
  const canvasWrap = make('div', 'position:relative');
  const below = make('div', 'display:grid;gap:var(--space-3);padding:var(--space-3);font-size:var(--type-sm)');
  const message = make('div', 'font-weight:600;font-size:var(--type-md);line-height:1.45;min-height:2.9em');
  message.setAttribute('aria-live', 'polite');
  const cards = make('div', 'display:grid;gap:var(--space-2);grid-template-columns:repeat(3,minmax(0,1fr))');
  cards.className = 'cv-cards';
  const card = (title) => {
    const box = make('div', 'padding:10px 12px;border:1px solid var(--color-border);border-radius:10px;display:grid;gap:2px;align-content:start');
    const head = make('div', 'color:var(--color-muted);font-size:var(--type-xs)', title), big = make('div', 'font-weight:700;font-size:var(--type-lg);line-height:1.25'), small = make('div', 'line-height:1.35');
    box.append(head, big, small); cards.append(box);
    return (b, s) => { big.textContent = b; small.textContent = s; };
  };
  const setLayer = card(T('One layer', 'Satu lapisan')), setLayers = card(T('Full layers', 'Lapisan penuh')), setNow = card(T('In the box now', 'Isi kotak sekarang'));
  const note = make('div', 'color:var(--color-muted);font-size:var(--type-xs)');
  below.append(message, cards, note);
  main.append(canvasWrap, below);
  const ctrlPanel = make('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const dims = { l: 3, w: 4, h: 2 };
  const state = { mode: 'fill', view: 'iso', hidden: false, stock: 24, n: 12, shown: 0, base: 0, rate: 12, found: [], last: '', say: '', busy: false };
  const layer = () => dims.l * dims.w, total = () => layer() * dims.h;
  const moving = () => state.shown < state.n + state.rate * FALL;
  const FALL = 0.24; // seconds that a cube falls
  const inAir = () => Math.min(state.n, Math.ceil(state.shown)); // the cubes in the picture, the falling ones too
  const landed = () => Math.min(state.n, Math.max(state.base, state.shown - state.rate * FALL)); // the numbers count only what lies in the box
  let dirty = true, view = layout(canvasWrap.clientWidth || 600);
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries(PICTURES)) { const img = new Image(); img.onload = () => { pics[name] = img; dirty = true; }; img.src = src; }

  function layout(W) {
    const narrow = W < 640;
    if (narrow) { const h = Math.round(Math.min(W * 0.92, 460)), s = 130; return { W, H: h + s, narrow, box: { x: 0, y: 0, w: W, h }, side: { x: 0, y: h, w: W, h: s } }; }
    const H = Math.round(Math.min(560, Math.max(430, W * 0.62))), w = Math.round(W * 0.69);
    return { W, H, narrow, box: { x: 0, y: 0, w, h: H }, side: { x: w, y: 0, w: W - w, h: H } };
  }
  function relayout() {
    view = layout(canvasWrap.clientWidth || 600); canvasWrap.style.height = `${view.H}px`; dirty = true;
    // where the controls lie below the picture (phone, tablet), the ones that change it go directly under it
    const stacked = ctrlPanel.offsetTop > main.offsetTop + 9;
    if (stacked === tools.classList.contains('cv-near')) return;
    tools.classList.toggle('cv-near', stacked); looks.classList.toggle('cv-near', stacked);
    if (stacked) { canvasWrap.after(tools); message.after(looks); looks.append(stockSel.el); ctrlPanel.append(note); } else { modeSel.el.after(tools, looks); tools.prepend(stockSel.el); below.append(note); }
  }

  // ---- Cubes. Order: a row from the left to the right, the rows from the back to the front, then the next layer.
  const place = (i, { l, w }) => { const z = Math.floor(i / (l * w)), r = i - z * l * w; return [r % l, w - 1 - Math.floor(r / l), z]; };
  const wood = (x, y, z) => [(x * 7 + y * 3 + z * 11 + x * y) % 5, z % 2];

  /** A box with cubes. at = where the corner (0, 0, 0) lies on the canvas, u = pixels for 1 cm. */
  function drawBox(ctx, d, count, at, u, { glass = true, hidden = false, falling = false } = {}) {
    const P = (x, y, z) => [at[0] + (x * EX[0] + y * EY[0]) * u, at[1] + (x * EX[1] + y * EY[1] + z * EZ[1]) * u];
    const path = (pts) => { ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...P(...p))); ctx.closePath(); };
    const { l, w, h } = d, t = 0.14;
    if (glass) {
      // shadow on the table, then the floor with a line for every cm, and the two walls behind
      ctx.save(); ctx.shadowColor = 'rgba(40,60,70,0.38)'; ctx.shadowBlur = 0.55 * u + 6; ctx.shadowOffsetX = 4000 + 0.3 * u; ctx.shadowOffsetY = 0.12 * u;
      const old = at; at = [at[0] - 4000 / 1, at[1]]; path([[-t, -t, -t], [l + t, -t, -t], [l + 0.5, w + 0.3, -t], [0.2, w + 0.3, -t]]); ctx.fillStyle = '#000'; ctx.fill(); at = old; ctx.restore();
      path([[-t, -t, -t], [l + t, -t, -t], [l + t, w + t, -t], [-t, w + t, -t]]); ctx.fillStyle = 'rgba(226,243,245,0.85)'; ctx.fill();
      ctx.strokeStyle = 'rgba(70,115,125,0.45)'; ctx.lineWidth = 1; ctx.beginPath();
      for (let x = 0; x <= l; x++) { ctx.moveTo(...P(x, 0, 0)); ctx.lineTo(...P(x, w, 0)); } for (let y = 0; y <= w; y++) { ctx.moveTo(...P(0, y, 0)); ctx.lineTo(...P(l, y, 0)); } ctx.stroke();
      for (const f of [[[0, w, 0], [l, w, 0], [l, w, h], [0, w, h]], [[0, 0, 0], [0, w, 0], [0, w, h], [0, 0, h]]]) { path(f); ctx.fillStyle = 'rgba(190,226,232,0.34)'; ctx.fill(); ctx.strokeStyle = 'rgba(80,130,140,0.65)'; ctx.lineWidth = 1.2; ctx.stroke(); }
    }
    const filled = (x, y, z) => x < l && y >= 0 && z < h && z * l * w + (w - 1 - y) * l + x < count;
    const cw = CELL[0] * u, ch = CELL[1] * u, img = pics.cubes;
    for (let i = 0; i < count; i++) {
      const [x, y, z] = place(i, d), out = !filled(x + 1, y, z) || !filled(x, y - 1, z) || !filled(x, y, z + 1);
      if (!out && !hidden && !falling) continue;
      const age = falling && i >= state.base ? (state.shown - i) / (state.rate * FALL) : 1, up = age < 1 ? 2.4 * (1 - age) ** 2 : 0;
      const [a, k] = wood(x, y, z), [px, py] = P(x + 0.5, y + 0.5, z + 0.5 + up), solid = !hidden || !out;
      if (solid) { const g = 0.03, q = 1 - g; path([[x + g, y + g, z + g + up], [x + q, y + g, z + g + up], [x + q, y + q, z + g + up], [x + q, y + q, z + q + up], [x + g, y + q, z + q + up], [x + g, y + g, z + q + up]]); ctx.fillStyle = k ? '#4a2312' : '#7a5228'; ctx.fill(); }
      ctx.globalAlpha = solid ? 1 : 0.13;
      if (img) ctx.drawImage(img, (a * img.width) / 5, (k * img.height) / 2, img.width / 5, img.height / 2, px - cw / 2, py - ch / 2, cw, ch);
      else for (const [f, c] of [[[[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]], ['#f0cf98', '#c98a5e']], [[[x, y, z], [x + 1, y, z], [x + 1, y, z + 1], [x, y, z + 1]], ['#dcb274', '#a9683f']], [[[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]], ['#b98c52', '#7d472a']]]) { path(f.map((p) => [p[0], p[1], p[2] + up])); ctx.fillStyle = c[k]; ctx.fill(); ctx.strokeStyle = 'rgba(60,32,12,0.7)'; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.globalAlpha = 1;
    }
    if (glass) {
      // the walls in front with a reflection, the rim and the edges
      for (const [f, light] of [[[[0, -t, 0], [l, -t, 0], [l, -t, h], [0, -t, h]], 0.1], [[[l + t, 0, 0], [l + t, w, 0], [l + t, w, h], [l + t, 0, h]], 0.06]]) {
        path(f); ctx.fillStyle = `rgba(214,240,244,${light})`; ctx.fill();
        ctx.save(); path(f); ctx.clip(); const [a, b] = [P(...f[3]), P(...f[1])], g = ctx.createLinearGradient(a[0], a[1], b[0], b[1]);
        for (const [s, v] of [[0, 0], [0.16, 0.05], [0.18, 0.36], [0.3, 0.26], [0.315, 0], [0.36, 0], [0.375, 0.22], [0.42, 0.18], [0.435, 0], [1, 0]]) g.addColorStop(s, `rgba(255,255,255,${v})`); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      }
      const rim = [[[-t, -t], [l + t, -t], [l + t, w + t], [-t, w + t]], [[0, 0], [0, w], [l, w], [l, 0]]];
      ctx.beginPath(); for (const r of rim) { r.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](...P(x, y, h))); ctx.closePath(); } ctx.fillStyle = 'rgba(170,222,226,0.75)'; ctx.fill('evenodd'); ctx.strokeStyle = 'rgba(60,115,125,0.9)'; ctx.lineWidth = 1; ctx.stroke();
      ctx.beginPath(); for (const [a, b] of [[[-t, -t, -t], [l + t, -t, -t]], [[l + t, -t, -t], [l + t, w + t, -t]], [[-t, -t, -t], [-t, -t, h]], [[l + t, -t, -t], [l + t, -t, h]], [[l + t, w + t, -t], [l + t, w + t, h]]]) { ctx.moveTo(...P(...a)); ctx.lineTo(...P(...b)); }
      ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(48,98,108,0.95)'; ctx.lineWidth = 2.4; ctx.stroke(); ctx.strokeStyle = 'rgba(205,240,244,0.9)'; ctx.lineWidth = 0.9; ctx.stroke();
    }
    return P;
  }
  /** How big 1 cm may be, and where the corner lies, so that the box stands in the middle of a frame. */
  function fit({ l, w, h }, frame, cap) {
    const wide = l * EX[0] + w * EY[0], down = l * EX[1], tall = down - w * EY[1] - h * EZ[1], u = Math.min(cap, frame.w / wide, frame.h / tall);
    return { u, at: [frame.x + (frame.w - wide * u) / 2, frame.y + (frame.h + tall * u) / 2 - down * u] };
  }
  /** Every box up to 4 × 6 × 4 is drawn on the same scale, so that the boxes of the lab can be compared; only a bigger one makes the picture smaller. */
  const scaleOf = (frame) => fit({ l: 4, w: 6, h: 4 }, frame, 99).u;
  function pill(ctx, text, x, y, { size = 14, color = '#fff', align = 0 } = {}) {
    ctx.font = `700 ${size}px ${FONT}`;
    const w = ctx.measureText(text).width + 14, h = size + 9; x = align < 0 ? x - w / 2 : align > 0 ? x + w / 2 : x;
    x = Math.max(w / 2 + 3, Math.min(view.box.w - w / 2 - 3, x));
    ctx.fillStyle = color; ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(text, x, y + size * 0.36);
  }
  function words(ctx, text, x, y, { size = 13, weight = 500, align = 'left', wide = 0 } = {}) {
    ctx.font = `${weight} ${size}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = align;
    let line = '';
    for (const word of wide ? text.split(' ') : [text]) { const next = line ? `${line} ${word}` : word; if (line && ctx.measureText(next).width > wide) { ctx.fillText(line, x, y); y += size * 1.35; line = word; } else line = next; }
    ctx.fillText(line, x, y); return y + size * 1.35;
  }
  const cm = (n) => T(`${n} cm`, `${n} cm`);
  const NAMES = { l: ['length', 'panjang'], w: ['width', 'lebar'], h: ['height', 'tinggi'] };
  const side = (k) => `${T(...NAMES[k])} ${cm(dims[k])}`;

  function corner(ctx) { // the box seen from the corner
    const { box: b, narrow } = view, size = narrow ? 13 : 14, { l, w, h } = dims, top = state.mode === 'same' ? 46 : 22;
    const frame = { x: b.x + (narrow ? 80 : 124), y: b.y + top, w: b.w - (narrow ? 112 : 190), h: b.h - top - (narrow ? 40 : 46) }, { u, at } = fit(dims, frame, scaleOf(frame));
    const P = drawBox(ctx, dims, inAir(), at, u, { hidden: state.hidden && state.mode === 'fill', falling: moving() });
    // the three sides, with a mark for every cm
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath();
    const mark = (p, q) => { ctx.moveTo(...P(...p)); ctx.lineTo(...P(...q)); }, o = 0.3, e = 0.3 + 7 / u;
    mark([0, -e, -0.14], [l, -e, -0.14]); for (let i = 0; i <= l; i++) mark([i, -o, -0.14], [i, -e - 3 / u, -0.14]);
    mark([l + e, 0, -0.14], [l + e, w, -0.14]); for (let i = 0; i <= w; i++) mark([l + o, i, -0.14], [l + e + 3 / u, i, -0.14]);
    const X = -0.14 - 9 / u; mark([X, -0.14, 0], [X, -0.14, h]); for (let i = 0; i <= h; i++) { const [px, py] = P(X, -0.14, i); ctx.moveTo(px - 3, py); ctx.lineTo(px + 4, py); }
    ctx.stroke();
    const [lx, ly] = P(l / 2, -e, -0.14), [wx, wy] = P(l + e, w / 2, -0.14), [hx, hy] = P(X, -0.14, h / 2);
    pill(ctx, side('l'), lx - 8, Math.min(b.y + b.h - 14, ly + size + 12), { size }); pill(ctx, side('w'), wx + 10, Math.min(b.y + b.h - 14, wy + size + 8), { size, align: narrow ? 0 : 1 });
    if (narrow) { const label = T(...NAMES.h); pill(ctx, label, hx - 6, hy - 12, { size: 12, align: -1 }); pill(ctx, cm(h), hx - 6, hy + 12, { size: 12, align: -1 }); } else pill(ctx, side('h'), hx - 8, hy, { size, align: -1 });
    if (state.mode === 'same') { const left = state.stock - inAir(), c = 26; if (pics.cubes) ctx.drawImage(pics.cubes, 0, 0, pics.cubes.width / 5, pics.cubes.height / 2, 10, 6, c * 0.906, c); words(ctx, T(`Cubes outside the box: ${left}`, `Kubus di luar kotak: ${left}`), 42, 25, { weight: 700, size: 14 }); }
  }
  const FLAT = { front: ['l', 'h'], top: ['l', 'w'], side: ['w', 'h'] };
  function flat(ctx) { // the box seen straight on
    const { box: b, narrow } = view, [ka, kb] = FLAT[state.view], a = dims[ka], c = dims[kb], n = inAir(), size = narrow ? 13 : 14;
    const u = Math.min(narrow ? 52 : 66, (b.w - (narrow ? 90 : 170)) / a, (b.h - 104) / c), x0 = b.x + (b.w - a * u) / 2 + (narrow ? 20 : 30), y0 = b.y + 44 + (b.h - 104 - c * u) / 2;
    ctx.save(); ctx.shadowColor = 'rgba(40,60,70,0.35)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5; ctx.fillStyle = 'rgba(226,243,245,1)'; ctx.fillRect(x0 - 5, y0 - 5, a * u + 10, c * u + 10); ctx.restore();
    let seen = 0;
    const has = (x, y, z) => z * layer() + (dims.w - 1 - y) * dims.l + x < n;
    for (let i = 0; i < a; i++) for (let j = 0; j < c; j++) {
      let hit = null; // the first cube on the line of sight
      if (state.view === 'front') { for (let y = 0; y < dims.w && !hit; y++) if (has(i, y, j)) hit = [i, y, j, y]; } else if (state.view === 'side') { for (let x = dims.l - 1; x >= 0 && !hit; x--) if (has(x, i, j)) hit = [x, i, j, dims.l - 1 - x]; } else for (let z = dims.h - 1; z >= 0 && !hit; z--) if (has(i, j, z)) hit = [i, j, z, 0];
      const px = x0 + i * u, py = y0 + (c - 1 - j) * u;
      if (hit) {
        seen++; const [q, k] = wood(...hit), img = pics.faces;
        if (img) ctx.drawImage(img, (q * img.width) / 5, (k * img.height) / 2, img.width / 5, img.height / 2, px, py, u, u); else { ctx.fillStyle = k ? '#a9683f' : '#dcb274'; ctx.fillRect(px, py, u, u); ctx.strokeStyle = 'rgba(60,32,12,0.7)'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, u - 1, u - 1); }
        if (hit[3]) { ctx.fillStyle = `rgba(20,24,40,${Math.min(0.4, hit[3] * 0.09)})`; ctx.fillRect(px, py, u, u); }
      } else { ctx.strokeStyle = 'rgba(70,115,125,0.45)'; ctx.lineWidth = 1; ctx.strokeRect(px + 0.5, py + 0.5, u - 1, u - 1); }
    }
    ctx.strokeStyle = 'rgba(48,98,108,0.95)'; ctx.lineWidth = 3; ctx.strokeRect(x0 - 2, y0 - 2, a * u + 4, c * u + 4); ctx.strokeStyle = 'rgba(205,240,244,0.9)'; ctx.lineWidth = 1; ctx.strokeRect(x0 - 2, y0 - 2, a * u + 4, c * u + 4);
    words(ctx, { front: T('Seen from the front', 'Tampak depan'), top: T('Seen from above', 'Tampak atas'), side: T('Seen from the right side', 'Tampak samping kanan') }[state.view], b.x + b.w / 2, b.y + 24, { size: 16, weight: 700, align: 'center' });
    pill(ctx, side(ka), x0 + (a * u) / 2, y0 + c * u + 22, { size }); if (narrow) { pill(ctx, T(...NAMES[kb]), x0 - 10, y0 + (c * u) / 2 - 12, { size: 12, align: -1 }); pill(ctx, cm(c), x0 - 10, y0 + (c * u) / 2 + 12, { size: 12, align: -1 }); } else pill(ctx, side(kb), x0 - 12, y0 + (c * u) / 2, { size, align: -1 });
    words(ctx, T(`Squares of wood that you see: ${seen}`, `Persegi kayu yang terlihat: ${seen}`), b.x + b.w / 2, Math.min(b.h - 10, y0 + c * u + 54), { size: 13, align: 'center' });
  }

  // ---- Beside the box: the litre jug, or where we look from, or the boxes that were found
  function jug(ctx) {
    const { side: b, narrow } = view, k = narrow ? 7 : Math.min((b.w - 16) / JUG.w, 13.5), w = JUG.w * k, h = JUG.h * k;
    const x = narrow ? 14 : b.x + (b.w - w) / 2 - 4, y = narrow ? b.y + 6 : b.y + 118, ml = landed(), z = ml / JUG.area;
    const X = (cmx) => x + w / 2 + (cmx - JUG.x) * k, Y = (cmz, cmy = 0) => y + h / 2 - ((cmz - JUG.z) * JUG.c + cmy * JUG.s) * k, ry = JUG.r * JUG.s * k, r = JUG.r * k;
    ctx.fillStyle = 'rgba(40,60,70,0.16)'; ctx.beginPath(); ctx.ellipse(X(0.6), Y(-0.4), r * 1.12, ry * 1.2, 0, 0, 7); ctx.fill();
    if (z > 0) {
      const g = ctx.createLinearGradient(X(-5), 0, X(5), 0); g.addColorStop(0, 'rgba(70,150,215,0.85)'); g.addColorStop(0.35, 'rgba(120,195,240,0.75)'); g.addColorStop(1, 'rgba(50,125,200,0.85)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(X(0), Y(0), r, ry, 0, 0, Math.PI); ctx.lineTo(X(-5), Y(z)); ctx.ellipse(X(0), Y(z), r, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(170,220,248,0.9)'; ctx.strokeStyle = 'rgba(30,95,165,0.9)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(X(0), Y(z), r, ry, 0, 0, 7); ctx.fill(); ctx.stroke();
    }
    if (pics.jug) ctx.drawImage(pics.jug, x, y, w, h); else { ctx.strokeStyle = 'rgba(48,98,108,0.95)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(X(0), Y(14.8), r, ry, 0, 0, 7); ctx.moveTo(X(-5), Y(14.8)); ctx.lineTo(X(-5), Y(0)); ctx.ellipse(X(0), Y(0), r, ry, 0, Math.PI, 0, true); ctx.lineTo(X(5), Y(14.8)); ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath();
    for (let m = 100; m <= 1000; m += 100) { const yy = Y(m / JUG.area, -JUG.r); ctx.moveTo(X(m % 500 ? -1.2 : -2), yy); ctx.lineTo(X(0), yy); } ctx.stroke();
    const slim = k < 12.5; if (slim) words(ctx, 'mL', X(0) + 4, Y(1000 / JUG.area, -JUG.r) - 6, { size: 10, weight: 700 });
    for (const m of narrow ? [500, 1000] : [200, 400, 600, 800, 1000]) words(ctx, m === 1000 && !slim ? `${num(m)} mL` : num(m), X(0) + 4, Y(m / JUG.area, -JUG.r) + 4, { size: narrow ? 11 : 12, weight: 700 });
    const n = Math.round(ml), tx = narrow ? x + w + 12 : b.x + 6, tw = narrow ? b.w - w - 38 : b.w - 16;
    const yy = words(ctx, T('As much water as wood', 'Air sebanyak kayunya'), tx, narrow ? b.y + 30 : 32, { size: narrow ? 14 : 15, weight: 700, wide: tw });
    const y2 = words(ctx, !n ? T('No wood in the box, no water in the jug.', 'Tidak ada kayu di kotak, tidak ada air di gelas ukur.') : T(`${num(n)}${NB}cm³ of wood takes up as much space as ${num(n)}${NB}mL of water.`, `Kayu ${num(n)}${NB}cm³ menempati ruang sebesar ${num(n)}${NB}mL air.`), tx, yy + 3, { wide: tw });
    if (n === 1000) words(ctx, T(`${num(1000)} mL = 1 litre`, `${num(1000)} mL = 1 liter`), tx, y2 + 3, { weight: 700, size: 15 });
  }
  function lookout(ctx) { // a small picture with an arrow: from where do we see the flat picture?
    const { side: b, narrow } = view, { l, w, h } = dims, frame = narrow ? { x: b.w * 0.46, y: b.y + 34, w: b.w * 0.4, h: b.h - 62 } : { x: b.x + 44, y: 130, w: b.w - 90, h: 190 }, { u, at } = fit(dims, frame, 26);
    const P = drawBox(ctx, dims, inAir(), at, u, {}), gap = 8 / u, far = 40 / u;
    const [p, q] = { front: [[l / 2, -far, h / 2], [l / 2, -gap, h / 2]], top: [[l / 2, w / 2, h + far * 0.8], [l / 2, w / 2, h + gap * 0.3]], side: [[l + far * 0.8, w / 2, h / 2], [l + gap, w / 2, h / 2]] }[state.view].map((v) => P(...v)), a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    for (const [lw, c] of [[7, '#fff'], [3.4, '#c2410c']]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); for (const s of [-0.6, 0.6]) { ctx.moveTo(...q); ctx.lineTo(q[0] - 10 * Math.cos(a + s), q[1] - 10 * Math.sin(a + s)); } ctx.stroke(); }
    const [ex, ey] = [p[0] - 13 * Math.cos(a), p[1] - 11 * Math.sin(a)]; ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(ex - 13, ey); ctx.quadraticCurveTo(ex, ey - 12, ex + 13, ey); ctx.quadraticCurveTo(ex, ey + 12, ex - 13, ey); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#5a3a1c'; ctx.beginPath(); ctx.arc(ex, ey, 4.4, 0, 7); ctx.fill(); ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(ex, ey, 2, 0, 7); ctx.fill();
    words(ctx, T('We look from here', 'Kita melihat dari sini'), narrow ? 14 : b.x + 6, narrow ? b.y + 28 : 32, { size: narrow ? 14 : 15, weight: 700, wide: narrow ? b.w * 0.34 : b.w - 16 });
  }
  function shelf(ctx) {
    const { side: b, narrow } = view, x0 = narrow ? 12 : b.x + 4, w = narrow ? b.w - 24 : b.w - 16, all = boxesFor(state.stock).map((s) => s.split(`${NB}×${NB}`).map(Number)), cols = narrow ? all.length : 2, cw = w / cols, ch = narrow ? 92 : 128;
    const cell = { w: cw - 10, h: ch - 30 }, one = Math.min(...all.map(([h, w_, l]) => fit({ l, w: w_, h }, { x: 0, y: 0, ...cell }, 15).u)); // all the boxes on one scale: they hold the same cubes
    words(ctx, T('Boxes found', 'Kotak yang ditemukan'), x0, narrow ? b.y + 22 : 32, { size: narrow ? 14 : 15, weight: 700 });
    const found = moving() && state.fresh ? state.found.slice(0, -1) : state.found; // a new box comes here when its cubes lie in it
    found.forEach((s, i) => {
      const [h, w_, l] = s.split(`${NB}×${NB}`).map(Number), d = { l, w: w_, h }, x = x0 + (i % cols) * cw, y = (narrow ? b.y + 30 : 46) + Math.floor(i / cols) * ch, { u, at } = fit(d, { x: x + 5, y: y + 4, ...cell }, one);
      drawBox(ctx, d, state.stock, at, u, { glass: false }); words(ctx, narrow ? s.replaceAll(NB, '') : s, x + cw / 2, y + ch - 10, { size: 12, weight: 700, align: 'center' });
    });
    if (!found.length) words(ctx, T('Still empty.', 'Masih kosong.'), x0, narrow ? b.y + 46 : 56);
  }
  function draw() {
    const ctx = cv.ctx, { W, H, side: b, narrow } = view;
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W * 0.36, H * 0.3, 20, W * 0.4, H * 0.45, Math.max(W, H) * 0.85); g.addColorStop(0, '#f5f9f9'); g.addColorStop(1, '#c6d9da'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.fillRect(b.x, b.y, b.w, b.h); ctx.strokeStyle = 'rgba(27,36,48,0.16)'; ctx.lineWidth = 1; ctx.beginPath(); if (narrow) { ctx.moveTo(0, b.y); ctx.lineTo(W, b.y); } else { ctx.moveTo(b.x, 0); ctx.lineTo(b.x, H); } ctx.stroke();
    if (state.mode === 'same') { corner(ctx); shelf(ctx); } else if (state.view === 'iso') { corner(ctx); jug(ctx); } else { flat(ctx); lookout(ctx); }
  }

  // ---- What happens
  const cubes = (n) => (n === 1 ? T('1 cube', '1 kubus') : T(`${num(n)} cubes`, `${num(n)} kubus`));
  function put(n) { // put cubes in until there are n of them
    n = Math.min(n, total()); if (n <= state.n) return;
    state.rate = Math.max(9, (n - state.n) / 2.6); state.shown = state.base = state.n; state.n = n;
    if (loopy.reduceMotion) state.shown = 1e9;
    dirty = true;
  }
  const still = () => { state.shown = 1e9; dirty = true; };
  function resized(k, v) {
    dims[k] = v;
    state.n = state.mode === 'same' || k !== 'h' ? 0 : Math.min(state.n, total()); // another height: the layers stay; another bottom: a new, empty box
    still(); state.last = ''; tell();
  }
  function pour() { // all the cubes of the stock into this box
    state.n = 0; state.fresh = false; put(state.stock);
    const cap = total(), n = state.stock, name = key3([dims.l, dims.w, dims.h]);
    if (cap > n) state.last = T(`All ${n} cubes are in, but there is still room for ${cubes(cap - n)}. Try another box.`, `Semua ${n} kubus sudah masuk, tetapi masih ada tempat untuk ${cubes(cap - n)}. Coba kotak lain.`);
    else if (cap < n) state.last = T(`The box is full, but ${n - cap === 1 ? '1 cube does' : `${n - cap} cubes do`} not fit. Try another box.`, `Kotaknya penuh, tetapi ${cubes(n - cap)} tidak muat. Coba kotak lain.`);
    else if (state.found.includes(name)) state.last = T(`It fits, but you have this box already: ${name}. It is only turned.`, `Pas, tetapi kotak ini sudah kamu temukan: ${name}. Hanya posisinya yang berbeda.`);
    else {
      state.found.push(name); state.fresh = true; const all = boxesFor(n).length;
      state.last = T(`The ${n} cubes fill the box exactly. Volume: ${n} cm³. Box found: ${name}.`, `Semua ${n} kubus mengisi kotak dengan pas. Volume: ${n} cm³. Kotak ditemukan: ${name}.`) + (state.found.length === all ? T(` These are all the boxes with ${n} cubes and no side longer than 10 cm.`, ` Itulah semua kotak dengan ${n} kubus kalau panjang, lebar, dan tingginya paling besar 10 cm.`) : T(' Is there another one?', ' Apakah ada yang lain?'));
    }
    tell();
  }
  function hiddenCount() { let c = 0; const { l, w, h } = dims, f = (x, y, z) => x < l && y >= 0 && z < h && z * l * w + (w - 1 - y) * l + x < state.n; for (let i = 0; i < state.n; i++) { const [x, y, z] = place(i, dims); if (f(x + 1, y, z) && f(x, y - 1, z) && f(x, y, z + 1)) c++; } return c; }
  function count() {
    const { l, w, h } = dims, one = layer(), all = total(), n = Math.floor(landed() + 1e-6), whole = Math.floor(n / one);
    setLayer(n >= one ? cubes(one) : '?', n >= one ? `${times(l, w)} =${NB}${one}` : T('Fill one layer.', 'Isi satu lapisan.'));
    setLayers(T(`${whole} of ${h}`, `${whole} dari ${h}`), '');
    setNow(`${num(n)}${NB}cm³`, n === all ? `${times(one, h)} =${NB}${num(all)}` : cubes(n));
  }
  /** The sentence under the picture, the three cards and the description. `say`: a sentence that comes first. */
  function tell(say = '') {
    count();
    state.say = say; state.busy = moving();
    if (state.busy) { message.textContent = T('The cubes are going in.', 'Kubus-kubusnya sedang masuk.'); return; } // the rest when they lie in the box
    const { l, w, h } = dims, one = layer(), all = total(), n = state.n, full = n === all, whole = Math.floor(n / one);
    let text;
    if (state.mode === 'same') text = state.last || T(`You have ${state.stock} cubes. Choose a box that they fill exactly. Then press “Put the cubes in”.`, `Kamu punya ${state.stock} kubus. Pilih kotak yang terisi pas oleh semua kubus itu. Lalu tekan “Masukkan kubusnya”.`);
    else if (say) text = say;
    else if (state.hidden && state.view === 'iso' && n) text = hiddenCount() ? T('The cubes that you could see are like glass now. The ones that still look like wood were hidden. Count them.', 'Kubus yang tadi terlihat sekarang seperti kaca. Yang masih tampak seperti kayu adalah kubus yang tersembunyi. Hitunglah.') : T('No cube is hidden here: you can see every one.', 'Tidak ada kubus yang tersembunyi: semuanya kelihatan.');
    else if (!n) text = T('The box is empty. Each cube is 1 cm long, 1 cm wide and 1 cm high: 1 cm³.', 'Kotaknya kosong. Setiap kubus panjangnya 1 cm, lebarnya 1 cm, dan tingginya 1 cm: 1 cm³.');
    else if (full && all === 1000) text = T('The box is full: 1,000 cubes. 1,000 cm³ is 1 litre.', 'Kotaknya penuh: 1.000 kubus. 1.000 cm³ sama dengan 1 liter.');
    else if (full) text = T(`The box is full. Its volume is ${num(all)} cm³.`, `Kotaknya penuh. Volumenya ${num(all)} cm³.`);
    else if (n % one) text = T(`${cubes(n)} in the box. This layer is not full yet.`, `${cubes(n)} di dalam kotak. Lapisan ini belum penuh.`);
    else text = T(`${whole === 1 ? '1 layer lies' : `${whole} layers lie`} in the box. How many cubes will there be when it is full?`, `${whole} lapisan ada di dalam kotak. Berapa kubus isinya kalau kotak penuh?`);
    message.textContent = text;
    cv.canvas.setAttribute('aria-label', state.mode === 'fill' && state.view !== 'iso'
      ? { front: T(`The box from the front: ${l} squares across and ${h} up.`, `Kotak tampak depan: ${l} persegi ke samping dan ${h} ke atas.`), top: T(`The box from above: ${l} squares across and ${w} from front to back.`, `Kotak tampak atas: ${l} persegi ke samping dan ${w} dari depan ke belakang.`), side: T(`The box from the right side: ${w} squares across and ${h} up.`, `Kotak tampak samping kanan: ${w} persegi ke samping dan ${h} ke atas.`) }[state.view]
      : T(`A glass box, ${l} cm long, ${w} cm wide and ${h} cm high, ${n ? `with ${cubes(n)} of wood in it` : 'empty'}.`, `Kotak kaca, panjang ${l} cm, lebar ${w} cm, dan tinggi ${h} cm, ${n ? `berisi ${cubes(n)} kayu` : 'kosong'}.`) + (state.mode === 'same' ? T(` Boxes found: ${state.found.join('; ') || 'none'}.`, ` Kotak yang ditemukan: ${state.found.join('; ') || 'belum ada'}.`) : ''));
    dirty = true;
  }

  // ---- Controls
  const sizes = ['l', 'w', 'h'].map((k) => {
    const s = slider({ label: { en: NAMES[k][0][0].toUpperCase() + NAMES[k][0].slice(1), id: NAMES[k][1][0].toUpperCase() + NAMES[k][1].slice(1) }, key: k, min: 1, max: MAX, step: 1, value: dims[k], format: (v) => `${v} cm`, onInput: (v) => resized(k, v) });
    s.el.querySelector('input').style.minHeight = '44px';
    return s;
  });
  const show = (el, on) => { el.style.display = on ? '' : 'none'; };
  function offer() { // only what can do something now
    const fill = state.mode === 'fill';
    for (const [e, on] of [[viewSel.el, fill], [hidden.el, fill && state.view === 'iso'], [fillBtns, fill], [stockSel.el, !fill], [sameBtns, !fill]]) show(e, on);
  }
  const modeSel = select({
    label: { en: 'What to do', id: 'Yang dilakukan' }, key: 'mode', value: 'fill',
    options: [{ value: 'fill', label: { en: 'Fill a box', id: 'Isi sebuah kotak' } }, { value: 'same', label: { en: 'Same cubes, other boxes', id: 'Kubus sama, kotak berbeda' } }],
    onChange: (v) => { state.mode = v; state.n = 0; state.last = ''; still(); offer(); tell(); },
  });
  const stockSel = select({ label: { en: 'Number of cubes', id: 'Banyak kubus' }, key: 'cubes', value: '24', options: STOCKS.map((n) => ({ value: String(n), label: String(n) })), onChange: (v) => { state.stock = Number(v); state.found = []; state.n = 0; state.last = ''; still(); tell(); } });
  const viewSel = select({
    label: { en: 'View', id: 'Tampilan' }, key: 'view', value: 'iso',
    options: [{ value: 'iso', label: { en: 'From the corner', id: 'Dari sudut' } }, { value: 'front', label: { en: 'From the front', id: 'Dari depan' } }, { value: 'top', label: { en: 'From above', id: 'Dari atas' } }, { value: 'side', label: { en: 'From the right side', id: 'Dari samping kanan' } }],
    onChange: (v) => { state.view = v; offer(); tell(); },
  });
  const hidden = toggle({ label: { en: 'Show the hidden cubes', id: 'Tampilkan kubus tersembunyi' }, key: 'hidden', value: false, onChange: (v) => { state.hidden = v; tell(); } });
  const btn = (en, id, onClick, primary = false) => { const b = button({ label: { en, id }, primary, onClick }); b.el.style.minHeight = '44px'; return b; };
  const next = (step) => {
    const full = state.n === total() && !moving();
    put(Math.min(total(), (Math.floor(state.n / step) + 1) * step));
    tell(full ? T('The box is full already: no more cubes fit in. Empty the box or make it higher.', 'Kotaknya sudah penuh: tidak ada lagi kubus yang muat. Kosongkan kotaknya atau tambah tingginya.') : '');
  };
  const empty = () => { state.n = 0; state.last = ''; still(); tell(); };
  const fillBtns = row(btn('One row', 'Satu baris', () => next(dims.l)), btn('One layer', 'Satu lapisan', () => next(layer())), btn('Fill up', 'Isi penuh', () => next(total()), true), btn('Empty the box', 'Kosongkan', empty));
  const sameBtns = row(btn('Put the cubes in', 'Masukkan kubusnya', pour, true), btn('Empty the box', 'Kosongkan', empty));
  for (const c of [modeSel, stockSel, viewSel]) c.el.querySelector('select').style.minHeight = '44px';
  hidden.el.style.minHeight = '44px';
  const tools = make('div', 'display:grid;gap:inherit'), looks = make('div', 'gap:inherit');
  looks.className = 'cv-looks';
  tools.append(stockSel.el, ...sizes.map((s) => s.el), fillBtns, sameBtns);
  looks.append(viewSel.el, hidden.el);
  const css = make('style', '', `
    .cv-looks{display:grid}
    .cv-near{gap:4px 16px !important;padding:8px 12px 0}
    .cv-looks.cv-near{padding:0}
    .cv-near .ctrl{grid-template-columns:auto minmax(0,1fr) auto}
    .cv-near .ctrl>label{min-width:4.4em}
    .cv-near .ctrl>.value{grid-column:3;min-width:3em;text-align:right}
    .cv-near .ctrl>input,.cv-near .ctrl>select{grid-column:2 !important;grid-row:1}
    .cv-near .ctrl-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px}
    .cv-near .btn:not(select){justify-content:center;text-align:center;padding:4px 2px;font-size:13px;line-height:1.2}
    @media (max-width:640px){.cv-cards>div{padding:8px !important}.cv-cards>div>:nth-child(2){font-size:16px !important}.cv-lab .lab-table th,.cv-lab .lab-table td{white-space:normal;padding:4px 3px;font-family:var(--font-sans);line-height:1.25}.cv-lab .lab-table-wrap{max-height:none}}`);
  offer();
  ctrlPanel.append(css, modeSel.el, tools, looks);

  const lab = labPanel({
    title: { en: 'Lab: what makes a box hold more?', id: 'Lab: apa yang membuat isi kotak bertambah?' },
    filename: 'cuboid-volume-data.csv',
    columns: [
      // short headings and the unit in the cells: so the volume can be read on a phone without scrolling
      { key: 'l', label: { en: 'Length', id: 'Panjang' }, format: (v) => `${v}${NB}cm` },
      { key: 'w', label: { en: 'Width', id: 'Lebar' }, format: (v) => `${v}${NB}cm` },
      { key: 'h', label: { en: 'Height', id: 'Tinggi' }, format: (v) => `${v}${NB}cm` },
      { key: 'cubes', label: { en: 'Volume', id: 'Volume' }, format: (v) => `${num(v)}${NB}cm³` },
      { key: 'layer', label: { en: '1 layer', id: '1 lapisan' }, format: cubes },
    ],
    predict: { en: 'A box is 2 cm long, 3 cm wide and 2 cm high. What happens to its volume if you double only the height? And what if you double length, width and height?', id: 'Sebuah kotak panjangnya 2 cm, lebarnya 3 cm, dan tingginya 2 cm. Apa yang terjadi pada volumenya kalau hanya tingginya digandakan? Bagaimana kalau panjang, lebar, dan tinggi semuanya digandakan?' },
    procedure: [
      { en: 'Set length 2, width 3 and height 2. Put in one layer and count the cubes. Then press “Fill up” and Record.', id: 'Atur panjang 2, lebar 3, dan tinggi 2. Masukkan satu lapisan dan hitung kubusnya. Lalu tekan “Isi penuh” dan Catat.' },
      { en: 'Double only the height. Fill up and record.', id: 'Gandakan hanya tingginya. Isi penuh dan catat.' },
      { en: 'Now double all three sides of the first box. Fill up and record.', id: 'Sekarang gandakan panjang, lebar, dan tinggi kotak pertama. Isi penuh dan catat.' },
      { en: 'Build a box of 10 cm × 10 cm × 10 cm. Fill it up, record, and look at the jug.', id: 'Buat kotak 10 cm × 10 cm × 10 cm. Isi penuh, catat, dan lihat gelas ukurnya.' },
    ],
    graph: false,
    sheetRows: 6,
    conclude: { en: 'How do you get the volume from the number of cubes in one layer? How many times as big did the volume become when you doubled only the height, and when you doubled all three sides?', id: 'Bagaimana cara mendapatkan volume dari banyak kubus dalam satu lapisan? Volumenya menjadi berapa kali lipat saat hanya tingginya digandakan, dan saat panjang, lebar, dan tingginya digandakan?' },
    source: () => {
      const room = total() - state.n;
      if (room) throw new Error(T(`Fill the box first. There is still room for ${cubes(room)}.`, `Isi penuh kotaknya dulu. Masih ada tempat untuk ${cubes(room)}.`));
      return { l: dims.l, w: dims.w, h: dims.h, layer: layer(), cubes: total() };
    },
  });
  lab.el.classList.add('cv-lab');
  ctrlPanel.appendChild(lab.el);
  note.textContent = T('This is a model: the cubes are exactly 1 cm on every side and lie side by side without gaps. Small boxes are all drawn on the same scale; only a big box makes the picture smaller. The jug is drawn smaller than the box. Light and dark wood only help you to see the layers.', 'Ini model: panjang, lebar, dan tinggi setiap kubus tepat 1 cm dan kubus-kubusnya rapat tanpa celah. Semua kotak kecil digambar dengan skala yang sama; gambarnya mengecil hanya untuk kotak yang besar. Gelas ukur digambar lebih kecil daripada kotaknya. Kayu terang dan gelap hanya membantumu melihat lapisannya.');

  const onClick = () => { if (state.mode === 'same') pour(); else next(layer()); };
  cv.canvas.addEventListener('click', onClick);
  cv.canvas.style.cursor = 'pointer';
  const loopy = loop((dt) => {
    if (moving()) { state.shown = Math.min(state.shown + dt * state.rate, state.n + state.rate * FALL); count(); dirty = true; } else if (state.busy) tell(state.say);
    if (cv.resizes !== seen) { seen = cv.resizes; relayout(); }
    if (dirty) { dirty = false; draw(); }
  });
  let seen = cv.resizes;
  const watch = new ResizeObserver(() => { if (layout(canvasWrap.clientWidth || 600).W !== view.W) relayout(); });
  watch.observe(canvasWrap);
  if (loopy.reduceMotion) still();
  relayout(); tell();
  loopy.start();
  return () => { loopy.stop(); watch.disconnect(); cv.canvas.removeEventListener('click', onClick); cv.destroy(); };
}
