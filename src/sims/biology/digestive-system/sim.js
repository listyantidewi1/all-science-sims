import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { ORGANS, TUBE, STAGES, WAY, DUODENUM, PACE, WATER, NUTRIENTS, SECONDS, organ } from './data.js';
import { CLOSE, COLOR, HELP, helpers, along, piece } from './close.js';
// Rendered with Blender for this sim.
const PICTURES = {
  body: new URL('./body.webp', import.meta.url).href,
  organs: new URL('./organs.webp', import.meta.url).href,
  helpers: new URL('./helpers.webp', import.meta.url).href,
  mask: new URL('./mask.webp', import.meta.url).href,
  mask2: new URL('./mask2.webp', import.meta.url).href,
  mouth: new URL('./teeth.webp', import.meta.url).href,
  gullet: new URL('./pipe.webp', import.meta.url).href,
  stomach: new URL('./bag.webp', import.meta.url).href,
  villi: new URL('./villi.webp', import.meta.url).href,
  large: new URL('./bowel.webp', import.meta.url).href,
  out: new URL('./toilet.webp', import.meta.url).href,
};

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1b2430';
// Picture of the body in cm (see data.js): the frame, and where the picture of the organs lies in it.
const FRAME = { x0: -23, x1: 23, top: 27.6, bottom: -57.4 };
const BODY = { x: -23, y: 28, w: 46, h: 86 };
const INNER = { x: -13.267, y: 10.933, w: 27.333, h: 66 };
const MIDDLE = [0, (FRAME.top + FRAME.bottom) / 2];
const TINT = { mouth: '#e0607a', gullet: '#e0a92e', stomach: '#d9534f', small: '#6f7fd0', large: '#3b9c8a', liver: '#8e3a2c', gall: '#5f8f2e', pancreas: '#c9963e' };
const DAYS = 72; // hours on the time line
const STOOL = '#7a4a22';
const ROUNDS = ORGANS.length;
const FRONT = ['large', 'liver', 'gall']; // the food passes behind these on its way to and through the small intestine

export function mount(rootEl) {
  const make = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const main = make('div');
  const canvasWrap = make('div', 'position:relative');
  const below = make('div', 'display:grid;gap:var(--space-3);padding:var(--space-3);font-size:var(--type-sm)');
  const message = make('div', 'font-weight:600;font-size:var(--type-md);line-height:1.45;min-height:2.9em');
  message.setAttribute('aria-live', 'polite');
  const card = make('div', 'display:grid;gap:4px;padding:var(--space-3);border:1px solid var(--color-border);border-radius:10px;min-height:7.5em;align-content:start');
  card.setAttribute('aria-live', 'polite');
  const names = make('div', 'display:grid;gap:6px;grid-template-columns:repeat(4,minmax(0,1fr))');
  names.setAttribute('role', 'group');
  const note = make('div', 'color:var(--color-muted);font-size:var(--type-xs)');
  below.append(message, names, card, note);
  const corner = make('div', 'position:absolute;left:8px;top:8px;display:grid;gap:6px;width:104px;z-index:2');
  const corner2 = make('div', 'position:absolute;right:8px;top:8px;width:104px;z-index:2');
  main.append(canvasWrap, below);
  const ctrlPanel = make('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = { mode: 'follow', pace: 'usual', stop: true, stage: -1, u: 0, running: false, info: null, flip: false, turn: 0, done: {}, quiz: null };
  let now = 0, dirty = true, view = layout(canvasWrap.clientWidth || 600);
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  canvasWrap.append(corner, corner2);
  cv.canvas.setAttribute('role', 'img');

  // ---- Pictures; until they are there, and if they fail, plain shapes are drawn
  const pics = {}, cuts = {};
  for (const [name, src] of Object.entries(PICTURES)) {
    const img = new Image();
    img.onload = () => { pics[name] = img; if (/organs|helpers|mask/.test(name)) cutOut(); dirty = true; };
    img.src = src;
  }
  /** Every organ as a picture of its own, with a light around it. The mask says which organ is where. */
  function cutOut() {
    for (const [pic, mask, set, own] of [['organs', 'mask', 'main', ORGANS.map((o) => o.n)], ['helpers', 'mask2', 'help', [4, 6, 7, 8]]]) {
      if (!pics[pic] || !pics[mask] || cuts[set]) continue;
      const m = pics[mask], w = m.width, h = m.height, c = document.createElement('canvas'); c.width = w; c.height = h;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(m, 0, 0);
      let data; try { data = g.getImageData(0, 0, w, h); } catch { return; }
      const which = new Uint8Array(w * h); for (let i = 0; i < which.length; i++) which[i] = Math.round(data.data[i * 4] / 28);
      cuts[set] = { w, h, which, glow: {}, only: {} };
      for (const n of own) {
        const a = g.createImageData(w, h); for (let i = 0; i < which.length; i++) if (which[i] === n) a.data[i * 4 + 3] = 255;
        g.putImageData(a, 0, 0);
        const W = pics[pic].width, H = pics[pic].height, only = document.createElement('canvas'); only.width = W; only.height = H;
        const q = only.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, 0, 0, W, H); q.globalCompositeOperation = 'source-in'; q.drawImage(pics[pic], 0, 0);
        const glow = document.createElement('canvas'); glow.width = W; glow.height = H;
        const l = glow.getContext('2d'); l.shadowColor = '#ffb400'; l.shadowBlur = W * 0.035; l.drawImage(only, 0, 0); l.shadowBlur = W * 0.012; l.drawImage(only, 0, 0); l.shadowBlur = 0; l.drawImage(only, 0, 0);
        cuts[set].glow[n] = glow; if (set === 'main' && FRONT.includes(organ(ORGANS[n - 1].id).id)) cuts[set].only[n] = only;
      }
    }
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 640, tall = FRAME.top - FRAME.bottom, word = narrow ? 112 : 118; // room for the longest label
    const s = narrow ? Math.min(4.95, W / 73) : Math.min(7.2, (W * 0.41) / 46), bodyH = Math.round(tall * s) + 8;
    const cx = narrow ? W / 2 : word + 13.4 * s + 4;
    const panel = narrow ? { x: 10, y: bodyH + 26, w: W - 20, h: Math.round(Math.min(W - 20, 440) * 0.68) } : { x: cx + 13.4 * s + word + 8, y: 40, w: 0, h: 0 };
    if (!narrow) { panel.w = W - panel.x - 14; panel.h = Math.round(panel.w * 0.74); }
    const after = panel.y + panel.h + (narrow ? 42 : 34), H = !narrow ? Math.max(bodyH, after + 160) : state.mode === 'find' ? bodyH : after + 170; // on a phone the names to choose lie right under the body
    return { W, H, narrow, s, bodyH, cx, cy: narrow ? 4 : (H - bodyH) / 2 + 4, panel, after };
  }
  function relayout() {
    view = layout(canvasWrap.clientWidth || 600);
    canvasWrap.style.height = `${view.H}px`;
    for (const b of nameButtons) { b.style.padding = view.narrow ? '4px 2px' : '6px 8px'; b.style.minHeight = '44px'; b.style.fontSize = view.narrow ? '13px' : ''; }
    names.style.gridTemplateColumns = `repeat(${view.narrow ? 3 : 4},minmax(0,1fr))`;
    // On a phone the buttons lie beside the head, so that hand and eye are in the same place.
    if (view.narrow) { if (mainBtn.el.parentNode !== corner) corner.append(mainBtn.el, skipBtn.el); } else if (mainBtn.el.parentNode === corner) buttons.prepend(mainBtn.el, skipBtn.el);
    dirty = true;
  }
  const flat = (x, y) => [view.cx + x * view.s, view.cy + (FRAME.top - y) * view.s];
  /** A place of the body on the canvas; the body may stand on its hands. */
  function pos(x, y) {
    const c = Math.cos(state.turn), n = Math.sin(state.turn), dx = x - MIDDLE[0], dy = -(y - MIDDLE[1]);
    return flat(MIDDLE[0] + dx * c - dy * n, MIDDLE[1] - (dx * n + dy * c));
  }

  // ---- The body
  function plainBody(ctx) {
    const at = (x, y, w, h, r, c) => { const [px, py] = flat(x, y); ctx.fillStyle = c; ctx.beginPath(); ctx.roundRect(px, py, w * view.s, h * view.s, r * view.s); ctx.fill(); };
    at(-5, 10, 9, 14, 3, '#c98f68'); at(-22, -8, 7, 48, 3, '#c98f68'); at(15, -8, 7, 48, 3, '#c98f68');
    at(-18.5, 1, 37, 20, 9, '#3f8f99'); at(-13.6, -2, 27.2, 42, 5, '#3f8f99'); at(-14.4, -42, 28.8, 16, 3, '#3a4668');
    const [hx, hy] = flat(0.6, 15); ctx.fillStyle = '#241712'; ctx.beginPath(); ctx.ellipse(hx - view.s, hy - 2 * view.s, 9 * view.s, 9.6 * view.s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c98f68'; ctx.beginPath(); ctx.ellipse(hx + 2.4 * view.s, hy + 1.4 * view.s, 7.4 * view.s, 9 * view.s, 0, 0, 7); ctx.fill();
    at(-11.6, -3, 23.2, 52, 8, '#ffe9dd');
  }
  function plainOrgans(ctx, only) {
    const show = (id) => !only || only === id;
    const line = (pts, w, c) => { ctx.beginPath(); pts.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](...flat(...p))); ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(60,20,20,0.55)'; ctx.lineWidth = w * view.s + 2; ctx.stroke(); ctx.strokeStyle = c; ctx.lineWidth = w * view.s; ctx.stroke(); };
    if (show('pancreas')) line([[-4.6, -33.4], [0.2, -33.1], [6.8, -30.2], [10.2, -28.2]], 2.6, '#ecc98a');
    if (show('gullet')) line(WAY.gullet, 1.7, '#e09a86');
    if (show('small')) line(WAY.small, 2, '#ee9f8e');
    if (show('stomach')) line(WAY.stomach, 5.6, '#e58a84');
    if (show('large')) line(WAY.large, 3.9, '#c98a7a');
    if (show('gall')) line([[-6.6, -29.9], [-5.4, -27]], 2, '#6d9c3b');
    if (show('liver')) { const [x, y] = flat(-5, -22); ctx.fillStyle = '#9c3f30'; ctx.beginPath(); ctx.ellipse(x, y, 8.4 * view.s, 5.4 * view.s, -0.25, 0, 7); ctx.fill(); }
    if (show('mouth')) { const [x, y] = flat(6, 8.7); ctx.fillStyle = '#c4545c'; ctx.beginPath(); ctx.ellipse(x, y, 3.6 * view.s, 1.8 * view.s, 0, 0, 7); ctx.fill(); }
  }
  function body(ctx) {
    const { s } = view, lit = marked();
    ctx.save();
    if (state.turn) { const [mx, my] = flat(...MIDDLE); ctx.translate(mx, my); ctx.rotate(state.turn); ctx.translate(-mx, -my); }
    const put = (img, box, on = ctx) => { const [x, y] = flat(box.x, box.y); on.drawImage(img, x, y, box.w * s, box.h * s); };
    if (pics.body) put(pics.body, BODY); else plainBody(ctx);
    const helper = lit && !organ(lit).tube;
    ctx.globalAlpha = lit ? (helper ? 0.28 : 0.55) : 1;
    if (pics.organs) put(pics.organs, INNER); else plainOrgans(ctx);
    ctx.globalAlpha = 1;
    if (lit) {
      const set = helper ? cuts.help : cuts.main, n = organ(lit).n;
      if (helper && pics.helpers) { ctx.globalAlpha = 0.6; put(pics.helpers, HELP); ctx.globalAlpha = 1; }
      if (set?.glow[n]) put(set.glow[n], helper ? HELP : INNER); else plainOrgans(ctx, lit);
    }
    if (state.mode === 'follow' && ['gullet', 'stomach', 'small'].includes(STAGES[state.stage])) behind(ctx, put); else bite(ctx);
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  /** The food goes behind the liver, the gallbladder and the large intestine: there it only shines through a little. */
  const veil = document.createElement('canvas');
  function behind(ctx, put) {
    const id = STAGES[state.stage], { canvas } = cv;
    if (veil.width !== canvas.width || veil.height !== canvas.height) { veil.width = canvas.width; veil.height = canvas.height; }
    const v = veil.getContext('2d');
    v.setTransform(1, 0, 0, 1, 0, 0); v.globalCompositeOperation = 'source-over'; v.globalAlpha = 1; v.clearRect(0, 0, veil.width, veil.height);
    v.setTransform(ctx.getTransform());
    bite(v);
    v.globalCompositeOperation = 'destination-out'; v.globalAlpha = 0.72;
    for (const o of FRONT) { if (o === 'large' && id !== 'small') continue; const cut = cuts.main?.only[organ(o).n]; if (cut) put(cut, INNER, v); else if (!pics.organs) plainOrgans(v, o); }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(veil, 0, 0); ctx.restore();
  }
  /** The food on its way: a bite, then a longer and longer stretch of soup. */
  function bite(ctx) {
    if (state.stage < 0 || state.mode !== 'follow') return;
    const id = STAGES[state.stage], { s } = view, u = state.u;
    const [n, gap] = { mouth: [1, 0], gullet: [1, 0], stomach: [1, 0], small: [9, 0.022], large: [8, 0.03], out: [1, 0] }[id];
    const color = { stomach: '#d2a660', small: '#c58f4e', large: '#93602f', out: STOOL }[id];
    const pulse = 1 + 0.12 * Math.sin(now * 5);
    if (id === 'out' && u >= 1) return;
    const [hx, hy] = flat(...along(WAY[id], u));
    ctx.fillStyle = 'rgba(255,214,60,0.45)'; ctx.beginPath(); ctx.arc(hx, hy, 2.1 * s * pulse, 0, 7); ctx.fill();
    for (let i = n - 1; i >= 0; i--) {
      const k = u - i * gap; if (k < 0) continue;
      const [x, y] = flat(...along(WAY[id], k));
      if (color) { ctx.fillStyle = color; ctx.strokeStyle = 'rgba(60,30,8,0.8)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, (id === 'stomach' ? 1.25 : 0.95) * s * (1 - (0.4 * i) / n), 0, 7); ctx.fill(); ctx.stroke(); } else for (let q = 0; q < 6; q++) piece(ctx, x + Math.cos(q * 1.05) * 0.5 * s, y + Math.sin(q * 1.05) * 0.45 * s, 0.62 * s, q);
    }
  }
  function tag(ctx, text, x, y, tx, ty, { strong = false, size = view.narrow ? 12 : 13, edge = 0, dot = null, from: lo = 0, to: hi = view.W } = {}) {
    ctx.font = `600 ${size}px ${FONT}`;
    const w = ctx.measureText(text).width + 14 + (dot ? 13 : 0), h = size + 8, left = Math.max(lo + 2, Math.min(hi - w - 2, edge > 0 ? x : edge < 0 ? x - w : x - w / 2));
    x = left + w / 2;
    const side = Math.abs(tx - x) * h > Math.abs(ty - y) * w, from = side ? [tx > x ? left + w : left, y] : [Math.max(left + 8, Math.min(left + w - 8, tx)), y + Math.sign(ty - y) * (h / 2)];
    if (tx !== undefined) {
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(tx, ty, 2.6, 0, 7); ctx.fill();
    }
    ctx.fillStyle = strong ? '#ffd23c' : '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.roundRect(left, y - h / 2, w, h, h / 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic'; ctx.fillText(text, left + w / 2 + (dot ? 6.5 : 0), y + size * 0.36);
    if (dot) { ctx.fillStyle = dot; ctx.fillRect(left + 7, y - 5, 10, 10); ctx.lineWidth = 1; ctx.strokeRect(left + 7, y - 5, 10, 10); }
  }
  /** On which side of its place the label is written: away from the body, also when the body is upside down. */
  const edge = (o) => Math.sign(o.tag[0]) * (Math.cos(state.turn) < 0 ? -1 : 1);
  const marked = () => (state.mode === 'find' ? state.quiz.ask : state.info ?? (state.stage >= 0 && state.stage < TUBE.length ? TUBE[state.stage] : null));

  // ---- The magnifier, the time line and the water, beside or below the body
  function arrow(ctx, x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1), h = 9;
    for (const [w, c] of [[7, 'rgba(30,12,12,0.65)'], [3.6, '#fff']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.moveTo(x2 - h * Math.cos(a - 0.6), y2 - h * Math.sin(a - 0.6)); ctx.lineTo(x2, y2); ctx.lineTo(x2 - h * Math.cos(a + 0.6), y2 - h * Math.sin(a + 0.6)); ctx.stroke(); }
  }
  /** A heading, in two lines if there is not enough room. `up`: the last line stands at y. Gives back how much lower the next thing starts. */
  function heading(ctx, text, x, y, w, { size = 13, up = false } = {}) {
    ctx.font = `700 ${size}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'left';
    const lines = [''];
    for (const word of text.split(' ')) { const more = `${lines.at(-1)} ${word}`.trim(); if (lines.at(-1) && ctx.measureText(more).width > w) lines.push(word); else lines[lines.length - 1] = more; }
    lines.forEach((l, i) => ctx.fillText(l, x, y + (up ? i - lines.length + 1 : i) * (size + 3)));
    return (lines.length - 1) * (size + 3);
  }
  function key(ctx, items, x, y, w) {
    let left = x; ctx.font = `12px ${FONT}`; ctx.textAlign = 'left';
    for (const [color, text] of items) {
      const wide = 16 + ctx.measureText(text).width;
      if (left > x && left + wide > x + w) { left = x; y += 16; }
      if (color) { ctx.fillStyle = color; ctx.strokeStyle = 'rgba(20,30,50,0.6)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(left + 6, y - 4, 4.6, 0, 7); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = INK; ctx.fillText(text, left + (color ? 15 : 0), y); left += wide + 14 - (color ? 0 : 15);
    }
  }
  function close(ctx) {
    const { panel: b, narrow } = view, on = state.mode === 'find' ? (state.quiz.solved ? state.quiz.ask : null) : marked();
    const gone = state.mode === 'follow' && !state.info && STAGES[state.stage] === 'out';
    const here = on && STAGES[state.stage] === on && state.mode === 'follow', u = here ? state.u : 0.35 + 0.25 * Math.sin(now * 0.25), t = now;
    ctx.save(); ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 12); ctx.clip();
    let title = T('Magnified', 'Diperbesar'), items = [];
    if (gone) { CLOSE.out(ctx, b, { img: pics.out }); title = T('Out of the body', 'Keluar dari tubuh'); items = [[null, T('Afterwards: wash your hands with soap.', 'Setelah itu: cuci tangan dengan sabun.')]]; } else if (!on) {
      const g = ctx.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h); g.addColorStop(0, '#fbeee6'); g.addColorStop(1, '#f1d5c8'); ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
      if (state.mode === 'find') { ctx.fillStyle = 'rgba(160,80,60,0.55)'; ctx.font = `700 ${b.h * 0.5}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('?', b.x + b.w / 2, b.y + b.h * 0.6); }
      ctx.fillStyle = INK; ctx.font = `600 ${narrow ? 13 : 15}px ${FONT}`; ctx.textAlign = 'center';
      const say = state.mode === 'find' ? T('Which organ is lit up in the body?', 'Organ apa yang menyala di tubuh?') : T('Tap an organ or press “Eat”.|Here you will look inside.', 'Ketuk sebuah organ atau tekan “Makan”.|Di sini kamu melihat bagian dalamnya.');
      say.split('|').forEach((l, i) => ctx.fillText(l, b.x + b.w / 2, b.y + b.h * (state.mode === 'find' ? 0.82 : 0.47) + i * 22));
    } else if (!organ(on).tube || (on === 'small' && here && u < DUODENUM + 0.03)) {
      const only = organ(on).tube ? null : on;
      const cut = (id, X, Y, k) => { const g = cuts.help?.glow[organ(id).n]; if (g) ctx.drawImage(g, X(HELP.x), Y(HELP.y), HELP.w * k, HELP.h * k); };
      const names_ = (X, Y) => {
        const name = (o, ...at) => tag(ctx, tr(organ(o).name), ...at, { from: b.x + 3, to: b.x + b.w - 3 });
        name('liver', X(-7), Y(-20.5), undefined, undefined); name('pancreas', X(9), Y(-34.6), X(4.6), Y(-31.8)); name('gall', X(narrow ? -14.5 : -13.5), Y(-32.6), X(-7.4), Y(-30.2)); name('small', X(7.4), Y(-37.9), X(0.2), Y(-36.8));
      };
      helpers(ctx, b, { u, t, img: pics.helpers, cut, only, food: here ? u / DUODENUM : null, tags: names_ });
      title = only ? T('What the helpers do', 'Tugas organ pembantu') : T('Juices flow into the small intestine', 'Getah mengalir ke usus halus');
      items = [[COLOR.bile, T('bile', 'empedu')], [COLOR.juice, T('juice of the pancreas', 'getah pankreas')]];
      if (only === 'pancreas') items.shift(); else if (only) items.pop();
    } else {
      const k = on === 'small' ? 'villi' : on, v = on === 'small' && here ? (u - DUODENUM) / (1 - DUODENUM) : u;
      CLOSE[k](ctx, b, { u: here && loopy.reduceMotion ? Math.min(v, 0.6) : v, t, img: pics[k], arrow, flip: Math.cos(state.turn) < 0 });
      const words = { mouth: [T('Inside the mouth', 'Di dalam mulut'), [[COLOR.spit, T('spit (saliva)', 'air liur')]]], gullet: [T('Inside the food pipe', 'Di dalam kerongkongan'), [[null, T('Arrows: the muscles squeeze behind the bite.', 'Panah: otot menyempit di belakang makanan.')]]], stomach: [T('Inside the stomach', 'Di dalam lambung'), [[COLOR.acid, T('stomach juice with acid', 'getah lambung yang asam')]]], small: [T('The wall of the small intestine: tiny fingers (villi)', 'Dinding usus halus: jonjot (vili)'), [[COLOR.nutrient, T('nutrients', 'sari makanan')], [COLOR.water, T('water', 'air')], [COLOR.fibre, T('fibre', 'serat')]]], large: [T('Inside the large intestine', 'Di dalam usus besar'), [[COLOR.water, T('water', 'air')]]] }[on];
      title = words[0]; items = [...words[1]];
      if (on === 'small' || on === 'large') items.push(['#d02a26', T('blood', 'darah')]), items.push(['#3d56b2', '']);
    }
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(b.x, b.y, b.w, b.h, 12); ctx.stroke();
    heading(ctx, title, b.x, b.y - 8, b.w, { up: true });
    if (items.at(-1)?.[1] === '') { items.pop(); items.at(-1)[1] = T('blood (red and blue tubes)', 'darah (pembuluh merah dan biru)'); }
    key(ctx, items, b.x, b.y + b.h + 17, b.w);
  }
  const hoursOf = (id) => PACE[state.pace][id] ?? 0;
  function clock() { let h = 0; for (let i = 0; i < state.stage; i++) h += hoursOf(STAGES[i]); return state.stage < 0 ? 0 : h + hoursOf(STAGES[state.stage]) * state.u; }
  /** Glasses of water: come into the tube so far, and gone back into the blood. */
  function water() {
    const { stage, u } = state, k = Math.max(0, stage), up = (i, v) => (k > i ? v : k === i ? v * u : 0), id = STAGES[k];
    const first = id === 'small' ? Math.min(1, u / 0.25) : k > 3 ? 1 : 0, back = id === 'small' ? Math.max(0, (u - 0.15) / 0.85) : k > 3 ? 1 : 0;
    const come = stage < 0 ? 0 : WATER.drink + up(0, WATER.mouth) + up(2, WATER.stomach) + WATER.small * first, blood = WATER.backSmall * back + up(4, WATER.backLarge), left = up(5, WATER.out);
    return { come, blood, left, inside: come - blood - left };
  }
  const half = (v) => Math.round(v * 2) / 2;
  /** The numbers on the screen, in halves of a glass; what is left in the tube is worked out from them, so that the sum is right. */
  const glasses = () => { const q = water(), blood = half(q.blood), left = half(q.left); return { inside: num(half(q.come) - blood - left), blood: num(blood), left: num(left) }; };
  function gauges(ctx) {
    const { panel: b, after, narrow } = view, x = b.x, w = b.w;
    let y = after + (narrow ? 20 : 26);
    y += 8 + heading(ctx, T('Time since the bite: ', 'Waktu sejak suapan: ') + time(clock(), true), x, y, w); const k = w / DAYS, bar = narrow ? 14 : 18;
    ctx.fillStyle = '#fff'; ctx.fillRect(x, y, w, bar);
    let left = x, spent = 0;
    for (const id of TUBE) { const i = TUBE.indexOf(id), full = hoursOf(id), part = state.stage > i ? 1 : state.stage === i ? state.u : 0, q = full * part * k; ctx.fillStyle = TINT[id]; ctx.fillRect(left, y, q, bar); left += q; spent += full * part; }
    ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(x, y, w, bar);
    ctx.font = `11px ${FONT}`; ctx.fillStyle = INK;
    for (let d = 0; d <= 3; d++) { const px = x + d * 24 * k; ctx.beginPath(); ctx.moveTo(px, y + bar); ctx.lineTo(px, y + bar + 5); ctx.stroke(); ctx.textAlign = d === 0 ? 'left' : d === 3 ? 'right' : 'center'; ctx.fillText(d === 0 ? '0' : T(`${d} ${d === 1 ? 'day' : 'days'}`, `${d} hari`), px, y + bar + 16); }
    // glasses of water
    y += bar + (narrow ? 36 : 44);
    const q = water();
    y += 7 + heading(ctx, T('Water in the food tube in one whole day', 'Air di saluran pencernaan selama satu hari penuh'), x, y, w, { size: narrow ? 12 : 13 }); const cell = w / 18, gh = narrow ? 18 : 24, gw = Math.min(cell - 3, gh * 0.74);
    for (let i = 0; i < 36; i++) {
      const gx = x + (i % 18) * cell + (cell - gw) / 2, gy = y + Math.floor(i / 18) * (gh + 4), part = (v) => Math.max(0, Math.min(1, v - i)), come = part(q.come), out = part(q.blood), stool = part(q.blood + q.left) - out, fill = come - out - stool, slant = gw * 0.12;
      const shape = (top) => { ctx.beginPath(); ctx.moveTo(gx + slant * top, gy + gh * top); ctx.lineTo(gx + gw - slant * top, gy + gh * top); ctx.lineTo(gx + gw - slant, gy + gh); ctx.lineTo(gx + slant, gy + gh); ctx.closePath(); };
      shape(0); ctx.fillStyle = out > 0.5 ? '#f7d3cf' : 'rgba(255,255,255,0.7)'; ctx.fill();
      if (fill > 0.02) { shape(1 - 0.88 * fill); ctx.fillStyle = '#56a8f0'; ctx.fill(); }
      if (stool > 0.02) { shape(1 - 0.88 * stool); ctx.fillStyle = STOOL; ctx.fill(); }
      shape(0); ctx.strokeStyle = come > 0 ? '#38506a' : 'rgba(56,80,106,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();
      if (out > 0.98) { ctx.strokeStyle = '#c8322c'; ctx.lineWidth = 2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(gx + gw / 2, gy + gh * 0.3); ctx.lineTo(gx + gw / 2, gy + gh * 0.72); ctx.moveTo(gx + gw * 0.3, gy + gh * 0.54); ctx.lineTo(gx + gw / 2, gy + gh * 0.74); ctx.lineTo(gx + gw * 0.7, gy + gh * 0.54); ctx.stroke(); }
    }
    y += 2 * (gh + 4) + 12;
    const n = glasses();
    key(ctx, [['#56a8f0', T(`in the tube: ${n.inside}`, `di saluran: ${n.inside}`)], ['#c8322c', T(`back in the blood: ${n.blood}`, `kembali ke darah: ${n.blood}`)], ...(STAGES[state.stage] === 'out' ? [[STOOL, T(`in the stool: ${n.left}`, `di tinja: ${n.left}`)]] : []), [null, T('1 glass = 250 mL', '1 gelas = 250 mL')]], x, y, w);
  }
  function time(h, long = false) {
    const s = h * 3600;
    if (s < 1) return T('0 seconds', '0 detik');
    if (s < 59.5) return T(`${num(s, 0)} seconds`, `${num(s, 0)} detik`);
    if (h < 1) { const m = Math.floor(Math.round(s) / 60), r = m < 10 ? Math.round(s) - m * 60 : 0; return T(`${m} min${r ? ` ${r} s` : ''}`, `${m} menit${r ? ` ${r} detik` : ''}`); }
    const r = Math.round(h); return T(`${num(r)} ${r === 1 ? 'hour' : 'hours'}`, `${num(r)} jam`) + (long && r > 24 ? T(` (${num(r / 24, 1)}\u00a0days)`, ` (${num(r / 24, 1)}\u00a0hari)`) : '');
  }

  function draw() {
    const ctx = cv.ctx, { W, H } = view;
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#eef5f4'); g.addColorStop(1, '#d6e4e2'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    body(ctx);
    const lit = marked();
    corner2.style.display = view.narrow && state.mode === 'follow' && !state.running && state.done[lit] ? '' : 'none';
    if (state.turn !== (state.flip ? Math.PI : 0)) { /* no labels while the body turns */ } else if (state.mode === 'follow') for (const o of ORGANS) tag(ctx, tr(o.name), ...pos(...o.tag), ...pos(...o.at), { strong: o.id === lit, edge: edge(o), dot: o.tube && state.stage >= TUBE.indexOf(o.id) ? TINT[o.id] : null });
    else tag(ctx, state.quiz.solved ? tr(organ(lit).name) : '?', ...pos(...organ(lit).tag), ...pos(...organ(lit).at), { strong: true, size: 15, edge: edge(organ(lit)) });
    if (state.mode === 'follow' || !view.narrow) close(ctx);
    if (state.mode === 'follow') gauges(ctx);
    corner.style.top = corner2.style.top = `${state.flip ? view.bodyH - 100 : 8}px`; // beside the head
  }

  // ---- What happens
  function eat() { Object.assign(state, { stage: 0, u: 0, running: true, info: null, done: {}, wasFlipped: false }); dirty = true; }
  function fresh() { Object.assign(state, { stage: -1, u: 0, running: false, info: null, flip: false, turn: 0, done: {}, wasFlipped: false }); hand.value = false; dirty = true; }
  function finish() { // the food has gone through this part
    const id = STAGES[state.stage]; state.done[id] = true; state.u = 1;
    if (id === 'gullet' && state.flip) state.flip = false, hand.value = false, state.wasFlipped = true;
    if (id === 'out') { state.running = false; tell(); return; }
    if (state.stop) { state.running = false; state.info = null; tell(); return; }
    state.stage++; state.u = 0; state.info = null; tell();
  }
  function go() { // the big button
    if (state.running) { state.running = false; tell(); return; }
    if (state.stage < 0 || (state.stage === STAGES.length - 1 && state.u >= 1)) { eat(); } else { if (state.u >= 1) { state.stage++; state.u = 0; } state.info = null; state.running = true; state.wasFlipped = false; }
    if (loopy.reduceMotion) finish(); else tell();
  }
  function skip() { if (state.stage < 0 || (state.stage === STAGES.length - 1 && state.u >= 1)) eat(); else if (state.u >= 1) { state.stage++; state.u = 0; state.info = null; } finish(); }

  const ended = () => state.stage === STAGES.length - 1 && state.u >= 1;
  function tell(extra = '') {
    const id = STAGES[state.stage], b = T('Go on', 'Lanjut');
    mainBtn.label = state.running ? T('Pause', 'Jeda') : state.stage < 0 ? T('Eat', 'Makan') : ended() ? T('Eat again', 'Makan lagi') : b;
    let text = '';
    if (state.mode === 'find') text = '';
    else if (state.stage < 0) text = T('Press “Eat” and follow a bite of rice, egg and vegetables. Or tap an organ to see what it does.', 'Tekan “Makan” dan ikuti sesuap nasi, telur, dan sayur. Atau ketuk sebuah organ untuk melihat tugasnya.');
    else if (ended()) text = T(`The leftovers leave the body after ${time(clock())}.`, `Sisa makanan keluar dari tubuh setelah ${time(clock())}.`);
    else if (state.running) text = { mouth: T('The teeth grind the food.', 'Gigi menggiling makanan.'), gullet: state.flip ? T('The person is upside down. Look where the food goes.', 'Orangnya terbalik. Lihat ke mana makanan pergi.') : T('Swallowed. The food pipe squeezes behind the bite.', 'Tertelan. Kerongkongan menyempit di belakang makanan.'), stomach: T('The stomach kneads the food.', 'Lambung meremas makanan.'), small: T('The food goes through the small intestine.', 'Makanan melewati usus halus.'), large: T('The leftovers go through the large intestine.', 'Sisa makanan melewati usus besar.'), out: T('To the toilet.', 'Ke toilet.') }[id];
    else if (state.u >= 1) text = `${{ mouth: T('The bite is soft and ready to swallow.', 'Makanan sudah lembut dan siap ditelan.'), gullet: state.wasFlipped ? T('The food reached the stomach upside down: muscles push it, not its weight. Now back on your feet.', 'Makanan sampai di lambung walaupun tubuh terbalik: ototlah yang mendorongnya, bukan beratnya. Sekarang berdiri lagi.') : T('The bite has reached the stomach.', 'Makanan sudah sampai di lambung.'), stomach: T('The food is a thick soup now. It leaves the stomach little by little.', 'Makanan sudah menjadi bubur kental. Sedikit demi sedikit bubur itu keluar dari lambung.'), small: T('Only leftovers, such as fibre, and some water go on.', 'Hanya sisa makanan, misalnya serat, dan sedikit air yang diteruskan.'), large: T('The leftovers are firm now.', 'Sisa makanan sekarang padat.') }[id]} ${T(`Time since the bite: ${time(clock())}. Press “${b}”.`, `Waktu sejak suapan: ${time(clock())}. Tekan “${b}”.`)}`;
    else text = T(`Paused. Press “${b}”.`, `Dijeda. Tekan “${b}”.`);
    if (state.mode === 'follow') message.textContent = extra || text;
    describe();
  }
  let carded = '';
  function describe() { // the card and the words for people who cannot see the picture
    const id = state.mode === 'find' ? (state.quiz.solved ? state.quiz.ask : null) : marked(), same = [state.mode, id, state.done[id], state.pace].join();
    if (same !== carded) { carded = same; about(id); }
    for (const b of nameButtons) { const on = state.mode === 'follow' && b.dataset.id === id; b.setAttribute('aria-pressed', String(on)); b.style.borderColor = on ? 'var(--color-accent)' : ''; }
    const q = glasses(), name = id && tr(organ(id).name).toLowerCase();
    cv.canvas.setAttribute('aria-label', state.mode === 'find' ? (state.quiz.solved ? T(`A see-through body. The ${name} is lit up.`, `Tubuh yang tembus pandang. Organ yang menyala: ${name}.`) : T(`A see-through body. One organ is lit up: ${where(organ(state.quiz.ask))}`, `Tubuh yang tembus pandang. Satu organ menyala: ${where(organ(state.quiz.ask))}`))
      : T(`A see-through body with the organs of digestion${id ? `; the ${name} is lit up and magnified` : ''}. Time since the bite: ${time(clock())}. Glasses of water in the food tube: ${q.inside}, back in the blood: ${q.blood}.`, `Tubuh tembus pandang dengan organ pencernaan${id ? `; ${name} menyala dan diperbesar` : ''}. Waktu sejak suapan: ${time(clock())}. Gelas air di saluran pencernaan: ${q.inside}, kembali ke darah: ${q.blood}.`));
  }
  function about(id) {
    card.textContent = '';
    if (!id) { card.append(make('div', 'color:var(--color-muted)', state.mode === 'find' ? T('The organ is lit up in the body. Choose its name above.', 'Organnya menyala di tubuh. Pilih namanya di atas.') : T('Here you can read what the organ does.', 'Di sini kamu bisa membaca tugas organ itu.'))); return; }
    const o = organ(id);
    card.append(make('div', 'font-weight:700;font-size:var(--type-md)', tr(o.name)), make('div', 'line-height:1.5', tr(o.job)));
    if (!o.tube || state.mode !== 'follow') return;
    card.append(make('div', 'font-weight:600', T('Time here: ', 'Lama di sini: ') + (state.done[id] ? stay(o) : T('look at the time when the food has left.', 'lihat waktunya setelah makanan lewat.'))));
    if (state.done[id]) card.append(make('div', '', amounts(id)));
  }
  /** The time in this body, and what is measured in real people. */
  function stay(o) {
    if (o.time) return tr(o.time);
    const h = hoursOf(o.id), [from, to] = o.range;
    return T(`${h} hours in this body. In healthy grown-ups it is between ${from} and ${to} hours.`, `${h} jam pada tubuh ini. Pada orang dewasa yang sehat antara ${from} dan ${to} jam.`);
  }
  const WHERE = {
    mouth: { en: 'in the head, behind the lips.', id: 'di kepala, di balik bibir.' }, gullet: { en: 'a long thin tube through the chest.', id: 'saluran panjang dan tipis di dada.' }, stomach: { en: 'a bag in the upper belly, on the left side of the person.', id: 'kantong di perut bagian atas, di sisi kiri orang itu.' }, small: { en: 'a long, thin, folded tube in the middle of the belly.', id: 'saluran panjang, tipis, dan berlipat di tengah perut.' }, large: { en: 'a wide tube that runs like a frame around the belly.', id: 'saluran lebar yang mengelilingi perut seperti bingkai.' }, liver: { en: 'a large brown-red organ under the ribs, on the right side of the person.', id: 'organ besar merah kecokelatan di bawah tulang rusuk, di sisi kanan orang itu.' }, gall: { en: 'a small green bag under the large brown-red organ.', id: 'kantong hijau kecil di bawah organ besar merah kecokelatan.' }, pancreas: { en: 'a long yellowish organ behind the bag in the upper belly.', id: 'organ panjang kekuningan di belakang kantong di perut bagian atas.' },
  };
  const where = (o) => tr(WHERE[o.id]);
  const blood = (id) => ({ small: [NUTRIENTS, WATER.backSmall], large: [null, WATER.backLarge] }[id] ?? [0, 0]);
  function amounts(id) {
    const [n, w] = blood(id);
    if (id === 'small') return T(`Into the blood: ${n} of 100 parts of the nutrients, and ${w} glasses of water a day.`, `Masuk ke darah: ${n} dari 100 bagian sari makanan, dan ${w} gelas air sehari.`);
    if (id === 'large') return T(`Into the blood: ${num(w)} glasses of water a day, and a little that the bacteria make.`, `Masuk ke darah: ${num(w)} gelas air sehari, dan sedikit zat buatan bakteri.`);
    return T('Almost nothing goes into the blood here.', 'Di sini hampir tidak ada yang masuk ke darah.');
  }

  // ---- "Name the organ"
  function shuffle(list) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function startQuiz() { state.quiz = { order: shuffle(ORGANS.map((o) => o.id)), i: 0, ask: null, first: true, right: 0, solved: false }; state.quiz.ask = state.quiz.order[0]; question(); }
  function question() { const q = state.quiz; message.textContent = T(`Organ ${q.i + 1} of ${ROUNDS}: what is the name of the organ that is lit up?`, `Organ ${q.i + 1} dari ${ROUNDS}: apa nama organ yang menyala?`); show(nextBtn, false); describe(); dirty = true; }
  function answer(id) {
    const q = state.quiz; if (q.solved) return;
    const o = organ(id), name = tr(o.name);
    if (id === q.ask) {
      q.solved = true; if (q.first) q.right++;
      const last = q.i === ROUNDS - 1;
      message.textContent = T(`Right, this is the ${name.toLowerCase()}.`, `Benar, ini ${name.toLowerCase()}.`) + (last ? T(` You named ${q.right} of ${ROUNDS} organs at the first try.`, ` Kamu menyebut ${q.right} dari ${ROUNDS} organ dengan benar pada percobaan pertama.`) : '');
      nextBtn.label = last ? T('Play again', 'Main lagi') : T('Next organ', 'Organ berikutnya'); show(nextBtn, true); nextBtn.el.focus({ preventScroll: true });
    } else { q.first = false; message.textContent = T(`Not the ${name.toLowerCase()}. ${name}: ${where(o)} Look again.`, `Bukan ${name.toLowerCase()}. ${name}: ${where(o)} Lihat lagi.`); }
    describe(); dirty = true;
  }

  function show(control, on) { control.el.style.display = on ? '' : 'none'; }

  // ---- Buttons under the picture: the names in the order of the alphabet, so that they do not give the way away
  const nameButtons = [...ORGANS].sort((a, b) => tr(a.name).localeCompare(tr(b.name), getLocale())).map((o) => {
    const b = make('button', 'line-height:1.2;white-space:normal;justify-content:center;text-align:center;min-width:0;border-width:2px', tr(o.name));
    b.type = 'button'; b.className = 'btn'; b.dataset.id = o.id;
    b.addEventListener('click', () => pick(o.id));
    return b;
  });
  names.append(...nameButtons);
  const nextBtn = button({ label: T('Next organ', 'Organ berikutnya'), primary: true, onClick: () => { const q = state.quiz; if (q.i === ROUNDS - 1) { startQuiz(); nameButtons[0].focus({ preventScroll: true }); return; } q.i++; q.ask = q.order[q.i]; q.first = true; q.solved = false; question(); nameButtons[0].focus({ preventScroll: true }); } });
  show(nextBtn, false); nextBtn.el.style.justifySelf = 'start'; nextBtn.el.style.minHeight = '44px';
  names.after(nextBtn.el);
  function pick(id) {
    if (state.mode === 'find') { answer(id); return; }
    if (state.running) state.running = false;
    state.info = STAGES[state.stage] === id ? null : id;
    tell(); dirty = true;
  }
  function onClick(e) {
    if (state.mode !== 'follow') return;
    const p = cv.at(e);
    for (const o of ORGANS) { const [x, y] = pos(...o.tag), q = (p.x - x) * edge(o); if (q > -8 && q < 108 && Math.abs(p.y - y) < 14) { pick(o.id); return; } }
    const c = Math.cos(-state.turn), n = Math.sin(-state.turn), [mx, my] = flat(...MIDDLE), dx = p.x - mx, dy = p.y - my, bx = (mx + dx * c - dy * n - view.cx) / view.s, by = FRAME.top - (my + dx * n + dy * c - view.cy) / view.s;
    const m = cuts.main;
    if (m) { const i = Math.floor(((bx - INNER.x) / INNER.w) * m.w), j = Math.floor(((INNER.y - by) / INNER.h) * m.h); for (const [a, b] of [[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]]) { const v = i + a >= 0 && i + a < m.w && j + b >= 0 && j + b < m.h ? m.which[(j + b) * m.w + i + a] : 0; if (v) { pick(ORGANS.find((o) => o.n === v).id); return; } } }
  }
  cv.canvas.addEventListener('click', onClick);
  cv.canvas.style.cursor = 'pointer';

  // ---- Controls
  const modeSel = select({
    label: { en: 'What to do', id: 'Yang dilakukan' }, key: 'mode', value: 'follow',
    options: [{ value: 'follow', label: { en: 'Follow the food', id: 'Ikuti makanan' } }, { value: 'find', label: { en: 'Name the organs', id: 'Sebutkan nama organ' } }],
    onChange: (v) => { state.mode = v; for (const c of [paceSel, stopTog, hand, { el: buttons }, { el: corner }]) show(c, v !== 'find'); fresh(); if (v === 'find') startQuiz(); else { state.quiz = null; show(nextBtn, false); tell(); } relayout(); },
  });
  const paceSel = select({
    label: { en: 'Whose body?', id: 'Tubuh siapa?' }, key: 'body', value: 'usual',
    options: [{ value: 'usual', label: { en: 'A usual body', id: 'Tubuh yang biasa' } }, { value: 'quick', label: { en: 'A quick body', id: 'Tubuh yang cepat' } }, { value: 'slow', label: { en: 'A slow body', id: 'Tubuh yang lambat' } }],
    onChange: (v) => { state.pace = v; if (state.mode === 'follow') { fresh(); tell({ usual: T('Food moves through this body at the usual speed.', 'Di tubuh ini makanan bergerak dengan kecepatan biasa.'), quick: T('Food moves quickly through this body.', 'Di tubuh ini makanan bergerak cepat.'), slow: T('Food moves slowly through this body.', 'Di tubuh ini makanan bergerak lambat.') }[v] + T(' Press “Eat” to start from the beginning.', ' Tekan “Makan” untuk mulai dari awal.')); } },
  });
  const stopTog = toggle({ label: { en: 'Stop after each organ', id: 'Berhenti setelah tiap organ' }, key: 'stop', value: true, onChange: (v) => { state.stop = v; } });
  const hand = toggle({
    label: { en: 'Upside down', id: 'Tubuh terbalik' }, key: 'upside-down', value: false,
    onChange: (v) => {
      if (state.mode !== 'follow') { hand.value = false; return; }
      if (v && (state.stage > 1 || (state.stage === 1 && state.u >= 1))) { fresh(); hand.value = true; } // swallowing comes at the start
      state.flip = v; dirty = true;
      tell(v ? T(`The person is upside down now. ${state.stage < 0 ? 'Press “Eat”. ' : ''}Will the food reach the stomach? Try it only here: never eat or drink upside down, you can choke.`, `Sekarang tubuhnya terbalik. ${state.stage < 0 ? 'Tekan “Makan”. ' : ''}Apakah makanan akan sampai di lambung? Coba hanya di simulasi: jangan pernah makan atau minum dengan tubuh terbalik, kamu bisa tersedak.`) : '');
    },
  });
  const mainBtn = button({ label: { en: 'Eat', id: 'Makan' }, primary: true, onClick: go });
  const skipBtn = button({ label: { en: 'Skip', id: 'Lewati' }, onClick: skip });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { fresh(); tell(); } });
  for (const b of [mainBtn, skipBtn, again]) b.el.style.minHeight = '44px';
  // On a phone the Record button of the page lies far below the picture: a second one stands beside the head while there is something to record.
  const recBtn = button({ label: T('Record', 'Catat'), primary: true, onClick: () => { lab.record(); recBtn.label = T('Recorded', 'Tercatat'); clearTimeout(noted); noted = setTimeout(() => { recBtn.label = T('Record', 'Catat'); }, 1500); } });
  let noted = 0;
  recBtn.el.style.cssText = 'min-height:44px;width:100%;justify-content:center';
  corner2.append(recBtn.el);
  const buttons = row(mainBtn, skipBtn, again);
  ctrlPanel.append(modeSel.el, paceSel.el, stopTog.el, hand.el, buttons);

  const lab = labPanel({
    title: { en: 'Lab: how long does the food stay, and where does it go into the blood?', id: 'Lab: berapa lama makanan tinggal, dan di mana sari makanan masuk ke darah?' },
    filename: 'digestive-system-lab.csv',
    columns: [
      { key: 'organ', label: { en: 'Organ', id: 'Organ' } },
      { key: 'body', label: { en: 'Body', id: 'Tubuh' } },
      { key: 'hours', label: { en: 'Time here', id: 'Lama' }, format: (v) => (typeof v !== 'number' ? v : v === 0 ? T('< 1 hour', '< 1 jam') : v < 0.005 ? T('6\u00a0seconds', '6\u00a0detik') : v < 0.05 ? T('1\u00a0minute', '1\u00a0menit') : T(`${v}\u00a0hours`, `${v}\u00a0jam`)) }, // 0: rows saved by the older version
      { key: 'food', label: { en: 'Food → blood', id: 'Sari makanan → darah' } },
      { key: 'water', label: { en: 'Water → blood', id: 'Air → darah' } },
    ],
    predict: { en: 'Food goes through the food pipe, the small intestine, the stomach and the large intestine, but not in this order. In which of them does it stay longest? In which one does most of the water go back into the blood?', id: 'Makanan melewati kerongkongan, usus halus, lambung, dan usus besar, tetapi tidak dalam urutan ini. Di organ mana makanan paling lama tinggal? Di organ mana paling banyak air kembali ke darah?' },
    procedure: [
      { en: 'Choose “A usual body”. Leave “Stop after each organ” on. Press “Eat”.', id: 'Pilih “Tubuh yang biasa”. Biarkan “Berhenti setelah tiap organ” menyala. Tekan “Makan”.' },
      { en: 'The food stops at the end of each organ. Press Record, then “Go on”. Do this for all five organs. The last two columns say how much goes into the blood there: nutrients from the food, and glasses of water in one day.', id: 'Makanan berhenti di akhir tiap organ. Tekan Catat, lalu “Lanjut”. Lakukan untuk kelima organ. Dua kolom terakhir menunjukkan berapa yang masuk ke darah di sana: sari makanan, dan gelas air dalam satu hari.' },
      { en: 'Now choose “A quick body”. Press “Skip” until the food has left the stomach, and record. Go on in the same way to the end of the large intestine, and record again.', id: 'Sekarang pilih “Tubuh yang cepat”. Tekan “Lewati” sampai makanan sudah melewati lambung, lalu catat. Lanjutkan dengan cara yang sama sampai akhir usus besar, lalu catat lagi.' },
      { en: 'Do the same with “A slow body”.', id: 'Lakukan hal yang sama dengan “Tubuh yang lambat”.' },
    ],
    graph: false,
    sheetRows: 9,
    conclude: { en: 'Which organ keeps the food longest? Which one gives most to the blood? In which organ do the three bodies differ most? Write the numbers that show it.', id: 'Organ mana yang paling lama menyimpan makanan? Organ mana yang paling banyak memberi ke darah? Pada organ mana ketiga tubuh paling berbeda? Tulis angka yang menunjukkannya.' },
    source: () => {
      if (state.mode !== 'follow') throw new Error(T('Choose “Follow the food” first.', 'Pilih “Ikuti makanan” dulu.'));
      const id = state.info ?? (ended() || STAGES[state.stage] === 'out' ? null : TUBE[state.stage]);
      if (state.stage < 0) throw new Error(T('Press “Eat” first.', 'Tekan “Makan” dulu.'));
      if (!id) throw new Error(T('Tap the organ that you want to record.', 'Ketuk organ yang ingin kamu catat.'));
      if (!organ(id).tube) throw new Error(T(`No food goes through the ${tr(organ(id).name).toLowerCase()}.`, `Makanan tidak melewati ${tr(organ(id).name).toLowerCase()}.`));
      if (!state.done[id]) throw new Error(T('The food has not left this organ yet.', 'Makanan belum keluar dari organ ini.'));
      const [n, w] = blood(id);
      return { organ: tr(organ(id).name), body: { usual: T('usual', 'biasa'), quick: T('quick', 'cepat'), slow: T('slow', 'lambat') }[state.pace], hours: Number(hoursOf(id).toFixed(4)), food: id === 'small' ? T(`${n} of 100`, `${n} dari 100`) : id === 'large' ? T('a few', 'sedikit') : T('about 0', 'hampir 0'), water: id === 'small' || id === 'large' ? T(`${num(w)}\u00a0glasses`, `${num(w)}\u00a0gelas`) : T('about 0', 'hampir 0') };
    },
  });
  // On a phone the words in the table may take two lines, so that all columns are on the screen.
  const slim = make('style', '', '@media (max-width:640px){.ds-lab .lab-table th,.ds-lab .lab-table td{white-space:normal;padding:4px 2px;font-family:var(--font-sans);line-height:1.25}.ds-lab .lab-table td{text-align:left}.ds-lab .lab-table-wrap{max-height:none}}');
  lab.el.classList.add('ds-lab');
  ctrlPanel.append(slim, lab.el);

  note.textContent = T('This is a model of a grown-up body; every person is a little different. In a real body the small intestine has many more loops. The food is drawn in front of its organ so that you can see it; behind other organs it only shines through. The magnified pictures have different scales: a villus is only about 1 mm high. Time runs faster in the long parts of the journey. The glasses show all the water of one day, not only the water in this bite. The amounts of water and nutrients are the same for all three bodies; in a real quick body more water stays in the stool.', 'Ini model tubuh orang dewasa; setiap orang sedikit berbeda. Pada tubuh sungguhan, usus halus punya jauh lebih banyak lekukan. Makanan digambar di depan organnya supaya kelihatan; di belakang organ lain makanan hanya tampak samar. Skala gambar yang diperbesar berbeda-beda: satu jonjot (vili) tingginya hanya sekitar 1 mm. Waktu berjalan lebih cepat pada bagian perjalanan yang lama. Gelas-gelas itu menunjukkan semua air dalam satu hari, bukan hanya air dalam suapan ini. Jumlah air dan sari makanan sama untuk ketiga tubuh; pada tubuh sungguhan yang cepat, lebih banyak air tersisa di tinja.');

  let lastClock = '';
  const loopy = loop((dt) => {
    const want = state.flip ? Math.PI : 0;
    if (state.turn !== want) { state.turn = loopy.reduceMotion ? want : want > state.turn ? Math.min(want, state.turn + dt * 5) : Math.max(want, state.turn - dt * 5); dirty = true; }
    if (state.running && state.turn === want) { state.u = Math.min(1, state.u + dt / SECONDS[STAGES[state.stage]]); if (state.u >= 1) finish(); dirty = true; }
    if (!loopy.reduceMotion) { now += dt; if (state.stage >= 0 || marked()) dirty = true; }
    if (cv.resizes !== seen) { seen = cv.resizes; relayout(); }
    if (dirty) { draw(); dirty = false; }
    const c = `${Math.floor(state.u * 3)} ${state.stage}`; if (c !== lastClock) { lastClock = c; if (state.stage >= 0) describe(); } // not too often: a screen reader may read it out
  });
  let seen = cv.resizes;
  const watch = new ResizeObserver(() => { const next = layout(canvasWrap.clientWidth || 600); if (next.W !== view.W) relayout(); });
  watch.observe(canvasWrap);
  relayout();
  tell();
  loopy.start();
  return () => { loopy.stop(); clearTimeout(noted); watch.disconnect(); cv.canvas.removeEventListener('click', onClick); cv.destroy(); };
}
