import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { ORGANS, THINGS, PLACES, PARTS, nothing, feelsTwo } from './data.js';
import { SHEET, drawInside, numberAt } from './inside.js';
// Rendered with Blender for this sim.
const childPic = new URL('./child.webp', import.meta.url).href;
const brainPic = new URL('./brain.webp', import.meta.url).href;
const armPic = new URL('./arm.webp', import.meta.url).href;
const blindfoldPic = new URL('./blindfold.webp', import.meta.url).href;
const noseclipPic = new URL('./noseclip.webp', import.meta.url).href;
const organsPic = new URL('./organs.webp', import.meta.url).href;
const thingsPic = new URL('./things.webp', import.meta.url).href;
const bagPic = new URL('./bag.webp', import.meta.url).href;

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1b2430';
// The camera of the rendered child: its picture is CHILD cm wide and high; `project` finds a place of the head (cm) in it.
const CHILD = 27.4, TURN = (26 * Math.PI) / 180;
const BOX = { brain: [0.272, 0.094, 0.4823, 0.6078], blindfold: [0.2212, 0.25, 0.6258, 0.2485], noseclip: [0.2879, 0.4455, 0.147, 0.1045] }; // where these lie in the picture of the child
const ARM = { w: 13, h: 36, x: 1.2, y: -3 }; // cm: size of the picture and the place in its middle
const TILE = 5; // pictures beside each other in organs.webp
const TIMES = { move: 0.5, reach: 0.9, run: 1.0, back: 0.4 }; // s
const ROUNDS = 6;
const FINGER = 15; // mm: so wide is the fingertip in the picture

export function mount(rootEl) {
  const make = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const main = make('div');
  const canvasWrap = make('div', 'position:relative');
  const below = make('div', 'display:grid;gap:var(--space-3);padding:var(--space-3);font-size:var(--type-sm)');
  const tray = make('div', 'display:grid;gap:6px');
  tray.setAttribute('role', 'group');
  const cards = make('div', 'display:grid;gap:6px;grid-template-columns:repeat(5,minmax(0,1fr))');
  cards.setAttribute('role', 'group');
  const round = make('div', 'display:grid;gap:8px;padding:var(--space-3);border:2px solid var(--color-accent);border-radius:10px');
  const list = make('div', 'display:grid;gap:4px 12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr))');
  const message = make('div', 'font-weight:600;font-size:var(--type-md);line-height:1.45;min-height:2.9em');
  message.setAttribute('aria-live', 'polite');
  const facts = make('div', 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums');
  const note = make('div', 'color:var(--color-muted);font-size:var(--type-xs)');
  const told = make('div', 'display:grid;gap:2px'); // on a phone: what the brain was told, because the buttons are too small for it
  below.append(cards, message, round, tray, told, facts, list, note);
  main.append(canvasWrap, below);
  const ctrlPanel = make('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const fresh = () => ({ thing: 0, seen: THINGS.map(() => ({})), noseClosed: false, score: { right: 0, bags: 0 }, organ: 'eye', part: 0, place: PLACES[0], gap: 1, touched: null, partner: false, test: null });
  const state = { mode: 'things', bag: null, ...fresh() };
  let act = null, trail = [], glow = 0, dirty = true, now = 0, view = null;

  canvasWrap.style.height = '300px';
  view = layout(canvasWrap.clientWidth || 600);
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');

  const pics = {};
  for (const [name, src] of Object.entries({ child: childPic, brain: brainPic, arm: armPic, blindfold: blindfoldPic, noseclip: noseclipPic, organs: organsPic, things: thingsPic, bag: bagPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 600;
    if (state.mode === 'explore') {
      const k = Math.min(W / SHEET.w, narrow ? 9 : 1.55);
      return { W, H: Math.round(SHEET.h * k), narrow, k, x: (W - SHEET.w * k) / 2 };
    }
    const scene = narrow ? Math.round(Math.min(300, W * 0.74)) : Math.round(Math.min(430, W * 0.49)), s = scene / (CHILD + 0.4); // px in 1 cm
    const child = { size: CHILD * s, y: scene - CHILD * s };
    child.x = narrow ? W - child.size + 0.06 * child.size : W * 0.655 - child.size / 2;
    const arm = { w: ARM.w * s, h: ARM.h * s, x: narrow ? Math.max(30, W * 0.13) : W * 0.215, y: 0.6 * s };
    const stage = narrow ? { x: 51, y: scene - 48, size: 92 } : { x: W * 0.115, y: scene - 0.105 * W, size: W * 0.2 };
    const panel = state.mode === 'touch' ? (narrow ? 178 : 128) : 0;
    return { W, H: scene + panel, narrow, scene, s, child, arm, stage, panel };
  }
  function relayout() {
    view = layout(canvasWrap.clientWidth || 600);
    canvasWrap.style.height = `${view.H}px`;
    tray.style.gridTemplateColumns = `repeat(${view.narrow ? 5 : 10}, minmax(0, 1fr))`;
    for (const { b, text } of cardButtons) {
      b.style.flexDirection = view.narrow ? 'column' : 'row';
      b.style.gap = view.narrow ? '2px' : '8px';
      b.style.padding = view.narrow ? '5px 1px' : '6px';
      b.style.minHeight = view.narrow ? '52px' : state.mode === 'explore' ? '52px' : '84px'; // room for a message of three lines
      b.children[1].style.textAlign = view.narrow ? 'center' : 'left';
      text.style.fontWeight = view.narrow ? '700' : '400';
    }
    message.style.minHeight = view.narrow ? '4.4em' : '2.9em';
    if (said) tell();
    dirty = true;
  }
  const project = (x, y, z) => {
    const d = [Math.sin(TURN), -Math.cos(TURN), 0.05], n = Math.hypot(...d), [a, b, c] = d.map((v) => v / n), flat = Math.hypot(a, b);
    const q = [x, y + 0.5, z + 2], right = (q[0] * -b + q[1] * a) / flat, up = (q[2] - (q[0] * a + q[1] * b + q[2] * c) * c) / flat;
    return [view.child.x + (right / CHILD + 0.5) * view.child.size, view.child.y + (0.5 - up / CHILD) * view.child.size];
  };
  const onArm = (across, up) => [view.arm.x + ((across - ARM.x) / ARM.w + 0.5) * view.arm.w, view.arm.y + (0.5 - (up - ARM.y) / ARM.h) * view.arm.h];
  const SPOT = { fingertip: () => onArm(3.1, 12.7), palm: () => onArm(0, 4), forearm: () => onArm(0, view.narrow ? -7 : -7.5), forehead: () => project(1.2, -7.9, 5.3) };
  const place = { eye: () => project(-3.05, -7.8, 0.35), eye2: () => project(3.05, -7.8, 0.35), ear: () => project(8.4, 1.6, 0), nose: () => project(0, -9.4, -2.7), tongue: () => project(0, -8.9, -6.6), skin: () => onArm(0, 4) };

  const gapPx = () => (state.gap * view.s) / 10;
  const fork = () => Math.max(5, Math.min(16, gapPx() * 0.4)); // so far below the two points their nerves come together
  /** The way of a message, as chains of places. */
  function ways(organ, from) {
    const neck = [project(0, 2.4, -11), project(0, 2.4, -5), project(0, 2.2, 0), project(3.4, 0.2, 8)];
    if (organ === 'eye') return [-1, 1].map((e) => [project(3.05 * e, -7.6, 0.35), project(1.5 * e, -3.4, 0.9), project(-0.6 * e, 1.5, 1.6), project(-1.8 * e, 7.2, 2.8)]);
    if (organ === 'ear') return [[place.ear(), project(6.2, 1.2, -0.2), project(4.6, 1.6, 1.6)]];
    if (organ === 'nose') return [[place.nose(), project(0, -8.4, -0.6), project(0, -6.4, 1), project(0.8, -4.2, 2)]];
    if (organ === 'tongue') return [[place.tongue(), project(0, -5, -5.2), project(0, 0.6, -4.8), project(0, 2.3, -1.4), project(2.8, -0.8, 2.4)]];
    if (from === 'forehead') return [[[SPOT.forehead()[0], SPOT.forehead()[1] + fork()], project(3.6, -5.6, 2.4), project(1.6, 0.6, -0.8), project(0.6, 1.2, 3), project(2.4, 0.2, 8.4)]];
    // The arm belongs to the child, but the picture ends below it: the nerve leaves the picture there and comes in again at the shoulder.
    const start = from ? [SPOT[from]()[0], SPOT[from]()[1] + fork()] : place.skin(), axis = onArm(0, 0)[0], out = view.scene + 34, shoulder = project(-5.6, 2, -16)[0];
    return [[start, ...(start[1] < onArm(0, 1)[1] ? [onArm(0, 0)] : []), [axis, Math.max(start[1] + 8, view.scene - 24)], [axis, out], [shoulder, out], [shoulder + 0.9 * view.s, view.scene - 1.2 * view.s], project(-1.6, 2, -13.4), ...neck]];
  }
  function rounded(pts, n = 14) { // a smooth line through the places
    const out = [], at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
      for (let k = 0; k < n; k++) { const t = k / n; out.push([0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
    }
    out.push(pts.at(-1));
    return out;
  }

  // ---- The picture
  function plainChild(ctx) {
    const { child: c, s } = view, [x, y] = project(0, 0, 0);
    ctx.fillStyle = '#277c86'; ctx.beginPath(); ctx.roundRect(c.x + 0.17 * c.size, y + 11.5 * s, 0.75 * c.size, 9 * s, 3 * s); ctx.fill();
    ctx.fillStyle = '#c48a62'; ctx.fillRect(x - 2 * s, y + 6 * s, 6 * s, 7 * s);
    ctx.beginPath(); ctx.ellipse(...place.ear(), 1.6 * s, 2.9 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#241712'; ctx.beginPath(); ctx.ellipse(x, y - 2.6 * s, 8.4 * s, 8.8 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#c48a62'; ctx.beginPath(); ctx.ellipse(x - 1.6 * s, y + 0.8 * s, 6.4 * s, 8 * s, 0, 0, 7); ctx.fill();
    for (const e of ['eye', 'eye2']) { const [ex, ey] = place[e](); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(ex, ey, 1.3 * s, 0.8 * s, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#3b2010'; ctx.beginPath(); ctx.arc(ex, ey, 0.6 * s, 0, 7); ctx.fill(); }
    const [nx, ny] = place.nose(), [tx, ty] = place.tongue();
    ctx.fillStyle = '#a8684a'; ctx.beginPath(); ctx.ellipse(nx, ny, 1.5 * s, 0.9 * s, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#e58a86'; ctx.beginPath(); ctx.ellipse(tx, ty, 1.4 * s, 1.6 * s, 0, 0, 7); ctx.fill();
  }
  function plainArm(ctx) {
    ctx.strokeStyle = '#cf9468'; ctx.lineCap = 'round';
    const line = (a, b, w) => { ctx.lineWidth = w * view.s; ctx.beginPath(); ctx.moveTo(...onArm(...a)); ctx.lineTo(...onArm(...b)); ctx.stroke(); };
    line([0, 1], [0, -20], 5);
    for (const [x, y] of [[3.1, 12.7], [1, 13.8], [-1.2, 13], [-3.2, 11]]) line([x * 0.75, 6], [x, y], 1.4);
    line([1.5, 2.5], [5.6, 7.4], 1.7);
    line([0, 5], [0, 3], 6.4);
  }
  function layer(ctx, name) {
    const [x, y, w, h] = BOX[name], c = view.child;
    if (pics[name]) ctx.drawImage(pics[name], c.x + x * c.size, c.y + y * c.size, w * c.size, h * c.size);
    return Boolean(pics[name]);
  }
  function thingPic(ctx, i, x, y, size) {
    if (pics.things) {
      const q = pics.things.width / 5;
      ctx.drawImage(pics.things, (i % 5) * q, Math.floor(i / 5) * q, q, q, x - size / 2, y - size / 2, size, size);
      if (THINGS[i].id === 'coffee') steam(ctx, x, y - size * 0.2, size);
    } else {
      ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, size * 0.4, 0, 7); ctx.fill(); ctx.stroke();
      if (size > 60) { ctx.fillStyle = INK; ctx.font = `600 ${Math.max(11, size * 0.12)}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(tr(THINGS[i].name), x, y + 4); }
    }
  }
  function mat(ctx, x, y, rx, ry) { // a round mat of cork with a soft shadow
    const oval = (dy, k, fill) => { ctx.fillStyle = fill; ctx.beginPath(); ctx.ellipse(x, y + dy, rx * k, ry * k, 0, 0, 7); ctx.fill(); };
    for (let i = 5; i > 0; i--) oval(6, 1 + i * 0.012, 'rgba(30,45,42,0.07)');
    oval(5, 1, '#a98352');
    const g = ctx.createLinearGradient(x - rx, y - ry, x + rx, y + ry); g.addColorStop(0, '#ecd9b6'); g.addColorStop(1, '#d6b987'); oval(0, 1, g);
    ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.clip(); ctx.fillStyle = 'rgba(120,82,38,0.28)';
    for (let i = 0; i < 90; i++) { const a = i * 2.39996, d = Math.sqrt((i + 0.5) / 90); ctx.fillRect(x + Math.cos(a) * d * rx, y + Math.sin(a) * d * ry, 1.4 + (i % 3) * 0.7, 1.1); }
    ctx.restore(); ctx.strokeStyle = '#b9935d'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, 7); ctx.stroke();
  }
  function steam(ctx, x, y, size) {
    ctx.save(); ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      const u = reduce ? 0.4 : (now * 0.35 + (i + 1) * 0.31) % 1, bx = x + i * size * 0.09, by = y - u * size * 0.22;
      ctx.strokeStyle = `rgba(255,255,255,${0.75 * Math.sin(Math.PI * u)})`; ctx.lineWidth = size * 0.035;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.bezierCurveTo(bx - size * 0.05, by - size * 0.06, bx + size * 0.05, by - size * 0.1, bx, by - size * 0.16); ctx.stroke();
    }
    ctx.restore();
  }

  const smooth = (u) => { const t = Math.max(0, Math.min(1, u)); return t * t * (3 - 2 * t); };
  /** Where the thing is now: on its mat, or on its way to a sense organ. */
  function thingAt() {
    const st = view.stage, home = [st.x, st.y, st.size];
    if (!act || act.kind !== 'sense') return home;
    const { size } = st, far = view.narrow ? 0.62 : 0.5, goal = { nose: () => { const [x, y] = place.nose(); return [x - size * far * 0.62, y + size * far * 0.12, size * far]; }, tongue: () => { const [x, y] = place.tongue(); return [x - size * 0.13, y + size * 0.02, size * 0.34]; }, skin: () => { const [x, y] = place.skin(); return [x, y, size * (view.narrow ? 0.7 : 0.6)]; } }[act.organ]?.() ?? home;
    const end = TIMES.move + TIMES.reach + (act.got.length ? TIMES.run : 0), u = act.t < TIMES.move ? smooth(act.t / TIMES.move) : 1 - smooth((act.t - end) / TIMES.back);
    return home.map((v, i) => v + (goal[i] - v) * u);
  }

  function nerveLine(ctx, organ, from, u, two = false) { // u: how far the message has come, 0 … 1; more than 1 = it has arrived
    for (const way of ways(organ, from)) {
      const pts = rounded(way);
      ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
      if (from) { const [x, y] = SPOT[from](); for (const d of [-0.5, 0.5]) { ctx.moveTo(x + d * gapPx(), y); ctx.lineTo(...pts[0]); } }
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(70,34,0,0.55)'; ctx.lineWidth = 5.5; ctx.stroke();
      ctx.strokeStyle = '#ffd23c'; ctx.lineWidth = 3; ctx.stroke();
      for (const side of two ? [-1, 1] : [0]) {
        for (const lag of [0, 0.12, 0.24]) {
          const k = u - lag;
          if (k < 0 || k > 1) continue;
          const i = Math.min(pts.length - 2, Math.floor(k * (pts.length - 1))), f = k * (pts.length - 1) - i, [a, b] = [pts[i], pts[i + 1]], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          const x = a[0] + (b[0] - a[0]) * f - ((b[1] - a[1]) / len) * side * 7, y = a[1] + (b[1] - a[1]) * f + ((b[0] - a[0]) / len) * side * 7;
          ctx.fillStyle = '#7a1f12'; ctx.beginPath(); ctx.arc(x, y, 6, 0, 7); ctx.fill();
          ctx.fillStyle = '#fff6d2'; ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill();
        }
      }
    }
  }

  function tag(ctx, text, x, y, tx, ty, align = 'center') {
    ctx.font = `600 13px ${FONT}`;
    const w = ctx.measureText(text).width + 16, left = align === 'center' ? x - w / 2 : align === 'right' ? x - w : x;
    const from = Math.abs(ty - y) > Math.abs(tx - x) ? [left + w / 2, y + Math.sign(ty - y) * 11] : [tx > x ? left + w : left, y];
    ctx.lineCap = 'round';
    ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(tx, ty, 3, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(left, y - 11, w, 22, 11); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.fillText(text, left + w / 2, y + 4.6);
  }

  function reaching(ctx, a) { // what goes from the thing to the sense organ
    const u = (a.t - TIMES.move) / TIMES.reach;
    if (u < 0 || u > 1.6) return;
    const [x, y, size] = thingAt(), fade = Math.min(1, u * 6) * (u > 1.2 ? 0 : 1);
    ctx.save(); ctx.globalAlpha = fade; ctx.lineCap = 'round';
    if (a.organ === 'eye' && a.got.length) {
      for (const e of ['eye', 'eye2']) {
        const [ex, ey] = place[e]();
        ctx.setLineDash([9, 8]); ctx.lineDashOffset = -now * 80;
        for (const [w, c] of [[5, 'rgba(120,80,0,0.45)'], [2.6, '#ffe45c']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x + size * 0.12, y - size * 0.18); ctx.lineTo(ex, ey); ctx.stroke(); }
        ctx.setLineDash([]);
      }
    }
    if (a.got.includes('ear')) {
      const from = a.organ === 'ear' ? [x, y - size * 0.1] : place.tongue(), to = place.ear(), far = Math.hypot(to[0] - from[0], to[1] - from[1]), dir = Math.atan2(to[1] - from[1], to[0] - from[0]);
      for (let i = 0; i < 6; i++) { const k = (now * 0.9 + i / 6) % 1, r = 16 + (far - 20) * k; for (const [w, c] of [[5, 'rgba(255,255,255,0.7)'], [2.6, '#1656a0']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.globalAlpha = fade * (1 - 0.5 * k); ctx.beginPath(); ctx.arc(...from, r, dir - 0.26 / (0.5 + k), dir + 0.26 / (0.5 + k)); ctx.stroke(); } }
      ctx.globalAlpha = fade;
    }
    if (a.got.includes('nose')) {
      const to = place.nose(), from = a.organ === 'nose' ? [x, y - size * 0.2] : place.tongue();
      for (let i = 0; i < 9; i++) { const k = (now * 0.8 + i / 9) % 1, px = from[0] + (to[0] - from[0]) * k + 7 * Math.sin(i * 2.3 + k * 5) * (1 - k), py = from[1] + (to[1] - from[1]) * k + 9 * Math.cos(i * 1.7) * (1 - k); ctx.fillStyle = '#ffd76a'; ctx.strokeStyle = '#8a5200'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(px, py, 3.2, 0, 7); ctx.fill(); ctx.stroke(); }
    }
    if ((a.organ === 'tongue' && a.got.includes('tongue')) || (a.organ === 'skin' && a.got.length)) {
      const [px, py] = place[a.organ](), k = (now * 1.6) % 1; ctx.strokeStyle = `rgba(255,214,60,${1 - k})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, py, (0.6 + 2.4 * k) * view.s, 0, 7); ctx.stroke();
    }
    ctx.restore();
  }

  function clip(ctx, x, y, gap, two, lift, k, lean = false) { // a bent paper clip on two points that are `gap` px apart; `lean`: it comes from the right
    const top = -40 * k - lift, a = -gap / 2, b = gap / 2, wide = Math.max(9 * k, gap / 2), arch = Math.min(wide, 13 * k);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [w, c, d] of [[4.6 * k, '#4b545e', 0], [2.6 * k, '#c9d1d9', -0.4], [0.9 * k, '#ffffff', -0.9]]) {
      ctx.save(); ctx.translate(x + d, y); if (lean) ctx.transform(1, 0, -0.8, 0.42, 0, 0);
      ctx.beginPath(); ctx.moveTo(a, -lift); ctx.lineTo(a, -lift - 15 * k); ctx.quadraticCurveTo(a, top + 4 * k, -wide, top); ctx.ellipse(0, top, wide, arch, 0, Math.PI, 2 * Math.PI);
      if (two) { ctx.quadraticCurveTo(b, top + 4 * k, b, -lift - 15 * k); ctx.lineTo(b, -lift); } else ctx.lineTo(wide, top + 12 * k);
      ctx.restore(); ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke();
    }
  }

  function touchPicture(ctx) {
    const { W, scene, panel, narrow } = view, p = state.place, [x, y] = SPOT[p.id]();
    // the four places
    for (const q of PLACES) { const [px, py] = SPOT[q.id](), on = q === p; if (on && (act || state.touched)) continue; ctx.strokeStyle = on ? '#ffd23c' : 'rgba(255,255,255,0.85)'; ctx.lineWidth = on ? 4 : 2; ctx.setLineDash(on ? [] : [4, 4]); ctx.beginPath(); ctx.arc(px, py, on ? 15 : 12, 0, 7); ctx.stroke(); ctx.setLineDash([]); if (on) { ctx.strokeStyle = 'rgba(40,24,0,0.6)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(px, py, 17.5, 0, 7); ctx.stroke(); } }
    const two = !state.partner || state.test?.order[state.test.i] === 2, down = act?.kind === 'touch' ? 1 - smooth(act.t / 0.35) : state.touched ? 0 : 1, wideness = gapPx();
    clip(ctx, x, y, wideness, two, (p.id === 'fingertip' ? 8 : 16) * down, 1, p.id === 'fingertip');
    for (const d of two ? [-1, 1] : [-1]) { ctx.fillStyle = down < 0.1 ? '#b3261e' : 'rgba(27,36,48,0.55)'; ctx.beginPath(); ctx.arc(x + (d * wideness) / 2, y, 2.6, 0, 7); ctx.fill(); }
    // below: the skin window and the ruler
    ctx.fillStyle = '#fbfaf6'; ctx.fillRect(0, scene, W, panel); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(0, scene, W, 1.5);
    const size = narrow ? 116 : 104, wx = narrow ? 10 : 16, wy = scene + (narrow ? 30 : 12), wide = narrow ? W - 2 * wx - size - 12 : 150;
    ctx.save(); ctx.beginPath(); ctx.roundRect(wx, wy, size, size, 6); ctx.fillStyle = '#e3b18f'; ctx.fill(); ctx.clip();
    for (let i = 0; i < p.nerves; i++) { ctx.fillStyle = '#5a1d10'; ctx.beginPath(); ctx.arc(...dot(i, p.nerves, wx, wy, size), p.nerves > 100 ? 1.9 : 2.5, 0, 7); ctx.fill(); }
    ctx.restore(); ctx.beginPath(); ctx.roundRect(wx, wy, size, size, 6); ctx.strokeStyle = INK; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'left';
    const words = T(`${tr(p.name)}: ${p.nerves} dots`, `${tr(p.name)}: ${p.nerves} titik`), small = [T('1 cm × 1 cm of skin, enlarged.', 'Kulit 1 cm × 1 cm, diperbesar.'), T('Each dot is one nerve for touch.', 'Setiap titik adalah satu saraf peraba.')];
    if (narrow) { ctx.font = `700 13px ${FONT}`; ctx.fillText(words, wx, scene + 20); }
    const tx = wx + size + 12;
    let ty = narrow ? wy + 12 : scene + 28;
    if (!narrow) { ctx.font = `700 13px ${FONT}`; ctx.fillText(words, tx, ty); ty += 19; }
    ctx.font = `12px ${FONT}`; ctx.fillStyle = '#39434f';
    for (const l of small.flatMap((t) => wrap(ctx, t, wide))) { ctx.fillText(l, tx, ty); ty += 15; }
    // ruler: 0 to 50 mm
    const rx = narrow ? tx + 6 : tx + wide + 38, rw = W - rx - (narrow ? 20 : 30), k = rw / 50, ry = scene + panel - (narrow ? 44 : 48), half = narrow ? 0.62 : 0.9;
    const g = ctx.createLinearGradient(0, ry, 0, ry + 32); g.addColorStop(0, '#f3dfa4'); g.addColorStop(1, '#dcbd6c');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(rx - 11, ry, rw + 22, 32, 3); ctx.fill(); ctx.strokeStyle = '#8a6a22'; ctx.lineWidth = 1; ctx.stroke();
    ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.font = `600 ${narrow ? 10.5 : 12}px ${FONT}`; ctx.textAlign = 'center';
    for (let mm = 0; mm <= 50; mm++) { if (narrow && mm % 5) continue; ctx.lineWidth = mm % 10 ? 0.8 : 1.4; ctx.beginPath(); ctx.moveTo(rx + mm * k, ry); ctx.lineTo(rx + mm * k, ry + (mm % 10 ? (mm % 5 ? 6 : 9) : 13)); ctx.stroke(); if (mm % 10 === 0) ctx.fillText(String(mm), rx + mm * k, ry + 25); }
    ctx.fillText('mm', rx + 5 * k, ry + 25);
    clip(ctx, rx + (state.gap * k) / 2, ry - 1, state.gap * k, true, 0, half);
    ctx.font = `700 ${narrow ? 12 : 14}px ${FONT}`; ctx.fillStyle = INK; ctx.textAlign = 'left';
    if (!narrow) ctx.fillText(T(`Gap between the points: ${num(state.gap, 0)} mm`, `Jarak kedua titik: ${num(state.gap, 0)} mm`), rx - 10, scene + 24);
  }
  function dot(i, n, x, y, size) { // n dots, evenly spread, never on the edge
    const u = (0.5 + i * 0.7548776662) % 1, v = (0.5 + i * 0.5698402911) % 1;
    return [x + 4 + u * (size - 8), y + 4 + v * (size - 8)];
  }

  function draw() {
    const ctx = cv.ctx, { W, H, narrow } = view;
    ctx.clearRect(0, 0, W, H);
    if (state.mode === 'explore') {
      ctx.fillStyle = '#f3efe6'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(view.x, 0); ctx.scale(view.k, view.k);
      drawInside(ctx, state.organ, { time: now, still: reduce, chosen: state.part, left: -view.x / view.k, right: (W - view.x) / view.k, word: T('brain', 'otak'), photo: pics.organs && { img: pics.organs, x: (3 * pics.organs.width) / TILE, y: 0, s: pics.organs.width / TILE } });
      ctx.restore();
      return;
    }
    const { scene, child: c, arm: a, stage } = view, hidden = state.mode === 'play' && !state.bag.solved;
    const wall = ctx.createLinearGradient(0, 0, 0, scene); wall.addColorStop(0, '#e9f0ee'); wall.addColorStop(1, '#c9d8d4');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, scene);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, scene); ctx.clip();
    if (pics.child) ctx.drawImage(pics.child, c.x, c.y, c.size, c.size); else plainChild(ctx);
    // the brain, seen through the hair
    ctx.globalAlpha = 0.52 + 0.4 * glow;
    const seen = layer(ctx, 'brain');
    ctx.globalAlpha = 1;
    if (!seen) { ctx.fillStyle = 'rgba(232,176,168,0.75)'; ctx.beginPath(); ctx.ellipse(...project(0, 1, 4.6), 5.8 * view.s, 4.6 * view.s, 0, 0, 7); ctx.fill(); }
    if (glow > 0) { const [bx, by] = project(1, 1, 4.6), g = ctx.createRadialGradient(bx, by, 0, bx, by, 9.5 * view.s); g.addColorStop(0, `rgba(255,226,110,${0.55 * glow})`); g.addColorStop(1, 'rgba(255,226,110,0)'); ctx.fillStyle = g; ctx.fillRect(c.x, 0, c.size, scene); }
    if (hidden) { if (!layer(ctx, 'blindfold')) { const [ex, ey] = place.eye(), [fx, fy] = place.eye2(); ctx.strokeStyle = '#a63a33'; ctx.lineWidth = 3.4 * view.s; ctx.lineCap = 'butt'; ctx.beginPath(); ctx.moveTo(ex - 2 * view.s, ey); ctx.lineTo(fx + 4 * view.s, fy - view.s); ctx.stroke(); } }
    if (state.noseClosed && state.mode !== 'touch') { if (!layer(ctx, 'noseclip')) { const [nx, ny] = place.nose(); ctx.strokeStyle = '#2878be'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(nx, ny - 0.6 * view.s, 1.7 * view.s, Math.PI * 0.9, Math.PI * 0.1); ctx.stroke(); } }
    if (pics.arm) ctx.drawImage(pics.arm, a.x, a.y, a.w, a.h); else plainArm(ctx);

    const run = act?.kind === 'sense' ? (act.t - TIMES.move - TIMES.reach) / TIMES.run : act?.kind === 'touch' ? (act.t - 0.5) / 1.1 : -1;
    if (act && run >= 0) { for (const o of act.kind === 'touch' ? ['skin'] : act.got) nerveLine(ctx, o, act.kind === 'touch' ? state.place.id : null, run * 1.24, act.two); } else if (!act) for (const o of trail) nerveLine(ctx, o, state.mode === 'touch' ? state.place.id : null, 2);

    if (state.mode === 'touch') { ctx.restore(); touchPicture(ctx); return; }
    // the mat, and what lies on it
    mat(ctx, stage.x, stage.y + stage.size * 0.16, stage.size * 0.52, stage.size * 0.3);
    let [x, y, size] = thingAt();
    if (act?.kind === 'sense' && act.organ === 'ear' && act.got.length && act.t > TIMES.move && act.t < TIMES.move + TIMES.reach) x += 3 * Math.sin(now * 40);
    if (hidden) {
      const [hx, hy, hs] = [stage.x, stage.y, stage.size];
      if (pics.bag) ctx.drawImage(pics.bag, hx - hs * 0.5, hy - hs * 0.5, hs, hs); else { ctx.fillStyle = '#b0784a'; ctx.beginPath(); ctx.ellipse(hx, hy + hs * 0.08, hs * 0.4, hs * 0.34, 0, 0, 7); ctx.fill(); }
      if (act?.organ && act.organ !== 'ear' && act.t > 0.05) { ctx.save(); ctx.globalAlpha = 0.95; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(x, y, Math.max(14, size * 0.24), 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.max(16, size * 0.3)}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText('?', x, y + Math.max(16, size * 0.3) * 0.36); ctx.restore(); }
    } else thingPic(ctx, state.mode === 'play' ? state.bag.thing : state.thing, x, y, size);
    if (act?.kind === 'sense') reaching(ctx, act);
    ctx.restore();

    // names in the picture
    const word = (id) => { const o = ORGANS.find((q) => q.id === id); return id === 'eye' ? T('eye', 'mata') : id === 'ear' ? T('ear', 'telinga') : tr(o.low); };
    if (narrow) tag(ctx, T('brain', 'otak'), W - 30, 16, ...project(4.8, 1, 7.6));
    else {
      const bar = (onArm(6.6, 0)[0] + c.x + 0.24 * c.size) / 2;
      for (const id of ['eye', 'nose', 'tongue']) { if (act?.organ === id && id !== 'eye') continue; const [px, py] = place[id](); // the thing is there now
        tag(ctx, word(id), bar, py + (id === 'eye' ? -8 : id === 'nose' ? 0 : 8), px - (id === 'eye' ? 1.2 : id === 'nose' ? 1.4 : 1.6) * view.s, py); }
      const [ex, ey] = place.ear(); tag(ctx, word('ear'), Math.min(W - 40, ex + 62), ey + 6, ex + 0.7 * view.s, ey);
      tag(ctx, T('brain', 'otak'), Math.min(W - 40, ex + 48), 28, ...project(4.8, 1, 7.6));
      const [sx, sy] = onArm(-2.6, 5.4); tag(ctx, word('skin'), onArm(-4.6, 0)[0] - 34, sy - 26, sx, sy);
    }
  }

  // ---- Using a sense
  const record = () => (state.mode === 'play' ? state.bag.seen : state.seen[state.thing]);
  const current = () => THINGS[state.mode === 'play' ? state.bag.thing : state.thing];
  function sense(organ) {
    if (state.mode === 'explore') { state.organ = organ; state.part = 0; tell(); return; }
    if (state.mode === 'touch') return;
    finish();
    const thing = current(), hidden = state.mode === 'play' && !state.bag.solved;
    if (hidden && organ === 'eye') { say(T('The eyes are covered. Ask another sense.', 'Matanya ditutup. Tanyakan pada indra lain.')); return; }
    const got = [];
    if (organ === 'nose' ? thing.nose && !state.noseClosed : thing[organ]) got.push(organ);
    if (organ === 'tongue' && thing.food && thing.tongue) { // chewing: the smell rises into the nose from the mouth, and some food crunches
      if (thing.nose && !state.noseClosed) got.push('nose');
      if (thing.ear) got.push('ear');
    }
    if (hidden) state.bag.asked++;
    trail = [];
    act = { kind: 'sense', organ, got, t: 0, thing, hidden };
    if (reduce) { finish(); return; }
    say(T(`Asking the ${tr(ORGANS.find((q) => q.id === organ).low)} …`, `Bertanya pada ${tr(ORGANS.find((q) => q.id === organ).low)} …`));
    tell();
  }
  /** Ends what is running and writes down what the brain has heard. */
  function finish() {
    if (!act) return;
    const a = act;
    act = null;
    if (a.kind === 'touch') { land(a); return; }
    const seen = record(), { thing, organ } = a;
    trail = a.got;
    if (a.got.length) glow = 1;
    for (const o of new Set([organ, ...a.got])) {
      const closed = o === 'nose' && state.noseClosed;
      seen[o] = a.got.includes(o) ? { got: true, text: tr(thing[o]) } : { got: false, text: closed ? T('closed: no smell gets in', 'ditutup: bau tidak masuk') : tr(nothing(thing, o)) };
    }
    say(sentence(a));
    tell();
  }
  const list_ = (names) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} ${T('or', 'atau')} ${names.at(-1)}`);
  function sentence({ organ, thing, got, hidden }) {
    const name = hidden ? T('thing in the bag', 'benda di dalam kantong') : tr(thing.low), o = tr(ORGANS.find((q) => q.id === organ).low), many = organ === 'eye' || organ === 'ear', Name = name.charAt(0).toUpperCase() + name.slice(1);
    if (organ === 'tongue') {
      if (!thing.food) return hidden ? T('Your friend knows what is in the bag and says: this is not food. Do not taste it.', 'Temanmu tahu isi kantongnya dan berkata: ini bukan makanan. Jangan dicicipi.') : T(`${withArticle(thing).replace(/^./, (c) => c.toUpperCase())} is not food. Never put it in your mouth.`, `${Name} bukan makanan. Jangan pernah memasukkannya ke mulut.`);
      if (!thing.tongue) return T('The tongue finds no taste here. It does feel cold and wet, but that is touch, not taste.', 'Lidah tidak menemukan rasa di sini. Lidah memang terasa dingin dan basah, tetapi itu perabaan, bukan pengecapan.');
      const taste = tr(thing.tongue), crunch = got.includes('ear') ? T(' The ears hear the crunch.', ' Telinga mendengar kriuknya.') : '';
      const eat = thing.id === 'coffee' ? T('drink', 'minum') : T('chew', 'mengunyah');
      if (got.includes('nose')) return T(`The tongue tells the brain: ${taste}. While you ${eat}, the smell rises from the mouth into the nose. Taste and smell together make the flavour.`, `Lidah memberi tahu otak: ${taste}. Saat kamu ${eat}, baunya naik dari mulut ke hidung. Rasa di lidah dan bau bersama-sama membentuk cita rasa.`) + crunch;
      if (thing.nose) {
        const same = THINGS.filter((q) => q.tongue && tr(q.tongue) === taste).map((q) => tr(q.low));
        return T(`The tongue tells the brain: ${taste}. No smell arrives, because the nose is closed. `, `Lidah memberi tahu otak: ${taste}. Baunya tidak sampai karena hidungnya ditutup. `) + (same.length > 1 ? T(`From the taste alone it could be ${list_(same)}.`, `Dari rasa di lidah saja, ini bisa ${list_(same)}.`) : T('A part of the flavour is missing.', 'Sebagian cita rasanya hilang.')) + crunch;
      }
      return T(`The tongue tells the brain: ${taste}.`, `Lidah memberi tahu otak: ${taste}.`) + (state.noseClosed ? T(' This food has almost no smell, so the closed nose changes nothing.', ' Makanan ini hampir tidak berbau, jadi hidung yang ditutup tidak mengubah apa pun.') : '');
    }
    if (got.length) return T(`The ${o} ${many ? 'tell' : 'tells'} the brain: ${tr(thing[organ])}.`, `${tr(ORGANS.find((q) => q.id === organ).name)} memberi tahu otak: ${tr(thing[organ])}.`);
    if (organ === 'nose' && state.noseClosed) return T('The nose is closed. No smell gets in, so the brain gets no message.', 'Hidungnya ditutup. Bau tidak bisa masuk, jadi otak tidak mendapat pesan.');
    if (organ === 'ear') return T(`The ${name} makes no sound. The ears have nothing to tell the brain.`, `${Name} tidak berbunyi. Tidak ada pesan dari telinga ke otak.`);
    return T(`The ${name} has almost no smell. The nose has nothing to tell the brain.`, `${Name} hampir tidak berbau. Tidak ada pesan dari hidung ke otak.`);
  }

  // ---- What is in the bag?
  function newBag() {
    const last = state.bag?.thing;
    let i;
    do i = Math.floor(Math.random() * THINGS.length); while (i === last);
    state.bag = { thing: i, seen: {}, wrong: [], solved: false, asked: 0 };
    act = null; trail = [];
    say(T('Something is in the bag. Ask the senses, then tap the thing on the tray that you think it is.', 'Ada sesuatu di dalam kantong. Tanyakan pada indra, lalu ketuk benda di nampan yang menurutmu ada di dalamnya.'));
  }
  function guess(i) {
    finish();
    const b = state.bag, thing = THINGS[b.thing], g = THINGS[i];
    if (b.solved) { say(T('This bag is done. Press “Next bag”.', 'Kantong ini sudah selesai. Tekan “Kantong berikutnya”.')); return; }
    if (!Object.keys(b.seen).length) { say(T('Ask at least one sense before you guess.', 'Tanyakan dulu pada setidaknya satu indra sebelum menebak.')); return; }
    if (i === b.thing) {
      b.solved = true; state.score.bags++; if (!b.wrong.length) state.score.right++;
      b.seen.eye = { got: true, text: tr(thing.eye) };
      say(T(`Yes, it is ${withArticle(thing)}. You asked ${b.asked} ${b.asked === 1 ? 'time' : 'times'}.`, `Benar, isinya ${tr(thing.low)}. Kamu bertanya ${b.asked} kali.`));
    } else {
      if (!b.wrong.includes(i)) b.wrong.push(i);
      const against = ORGANS.find(({ id }) => b.seen[id] && !(id === 'nose' && state.noseClosed) && (b.seen[id].got ? tr(g[id] ?? { en: '', id: '' }) !== b.seen[id].text : Boolean(g[id]) || (id === 'tongue' && g.food !== thing.food)));
      const Good = tr(g.name), low = tr(g.low);
      if (!against) say(T(`${Good} fits these messages, but it is not in the bag. Ask one more sense.`, `${Good} cocok dengan pesan ini, tetapi bukan itu isinya. Tanyakan pada satu indra lagi.`));
      else say(T(`It is not ${withArticle(g)}. Look again at the message from the ${tr(against.low)}: “${b.seen[against.id].text}”.`, `Bukan ${low}. Lihat lagi pesan dari ${tr(against.low)}: “${b.seen[against.id].text}”.`));
    }
    tell();
  }
  const withArticle = (g) => (['mango', 'bell', 'feather', 'lime', 'cracker'].includes(g.id) ? `a ${g.low.en}` : g.low.en);

  // ---- The touch test
  const tooWide = () => T(`The fingertip is only about ${FINGER} mm wide. With a gap of ${state.gap} mm both points cannot touch it. Make the gap smaller.`, `Lebar ujung jari hanya sekitar ${FINGER} mm. Dengan jarak ${state.gap} mm, kedua titik tidak bisa menyentuhnya. Perkecil jaraknya.`);
  const fits = () => state.place.id !== 'fingertip' || state.gap <= FINGER;
  function touch() {
    finish();
    if (!fits()) { say(tooWide()); return; }
    state.touched = null; trail = [];
    act = { kind: 'touch', t: 0, place: state.place, gap: state.gap, two: feelsTwo(state.place, state.gap) };
    if (reduce) finish(); else tell();
  }
  function land(a) {
    state.touched = { place: a.place, gap: a.gap, two: a.two };
    trail = ['skin']; glow = 1;
    say(a.two ? T('The brain feels two points.', 'Otak merasakan dua titik.') : T('The brain feels only one point, although two points touch the skin.', 'Otak merasakan hanya satu titik, padahal ada dua titik yang menyentuh kulit.'));
    tell();
  }
  function newTest() { // one point or two, in a random order, each at least twice
    let order;
    do order = Array.from({ length: ROUNDS }, () => (Math.random() < 0.5 ? 1 : 2)); while (order.filter((n) => n === 1).length < 2 || order.filter((n) => n === 2).length < 2);
    state.test = { order, i: 0, right: 0 };
    state.touched = null; trail = []; act = null;
  }
  function answer(n) {
    const q = state.test;
    if (!q || q.i >= ROUNDS) return;
    if (q.order[q.i] === n) q.right++;
    q.i++;
    tell();
  }
  function setTouch(change) { // another place or gap: what was felt before no longer counts
    act = null; trail = []; state.touched = null;
    Object.assign(state, change);
    if (state.partner) newTest(); else state.test = null;
    if (state.mode === 'touch') say(state.partner ? '' : !fits() ? tooWide() : T('Press “Touch”. What does the brain feel?', 'Tekan “Sentuh”. Apa yang dirasakan otak?'));
    tell();
  }

  // ---- Buttons and words under the picture
  const face = (size) => `flex:none;width:${size}px;height:${size}px;border-radius:8px;background-repeat:no-repeat;background-color:#dfe6e3;`;
  const trayButtons = THINGS.map((q, i) => {
    const b = make('button', 'display:grid;justify-items:center;align-content:start;gap:2px;padding:4px 2px 6px;min-height:70px;border:2px solid var(--color-border);border-radius:10px;background:var(--color-surface-2);color:var(--color-fg);font:600 12px/1.2 inherit;font-family:inherit;cursor:pointer;min-width:0');
    b.type = 'button';
    const pic = make('span', `display:block;width:min(100%,58px);aspect-ratio:1;border-radius:8px;background:#d5e0dc url(${thingsPic}) ${(i % 5) * 25}% ${Math.floor(i / 5) * 100}% / 500% 200% no-repeat`);
    pic.setAttribute('aria-hidden', 'true');
    b.append(pic, make('span', 'max-width:100%;overflow-wrap:anywhere;text-align:center;font-size:12px;font-weight:600;line-height:1.2', tr(q.name)));
    b.addEventListener('click', () => { if (state.mode === 'play') guess(i); else choose(i); });
    tray.appendChild(b);
    return b;
  });
  const cardButtons = ORGANS.map((o, i) => {
    const b = make('button', 'display:flex;gap:8px;align-items:center;text-align:left;padding:6px;min-height:52px;border:2px solid var(--color-border);border-radius:10px;background:var(--color-surface-2);color:var(--color-fg);font-family:inherit;cursor:pointer;min-width:0');
    b.type = 'button';
    const pic = make('span', `${face(40)}background-image:url(${organsPic});background-size:${TILE * 100}% 100%;background-position:${(i / (TILE - 1)) * 100}% 0`);
    pic.setAttribute('aria-hidden', 'true');
    const words = make('span', 'display:grid;min-width:0;font-size:13px;line-height:1.3'), name = make('b', '', tr(o.name)), text = make('span', 'overflow-wrap:anywhere');
    words.append(name, text); b.append(pic, words);
    b.addEventListener('click', () => sense(o.id));
    cards.appendChild(b);
    return { b, name, text };
  });
  const order = make('div', 'font-size:var(--type-lg);font-weight:700;line-height:1.35');
  order.setAttribute('aria-live', 'polite');
  const oneB = button({ label: { en: 'Partner says: one', id: 'Temanmu bilang: satu' }, onClick: () => answer(1) }), twoB = button({ label: { en: 'Partner says: two', id: 'Temanmu bilang: dua' }, onClick: () => answer(2) }), againB = button({ label: { en: 'New test', id: 'Tes baru' }, onClick: () => { newTest(); tell(); } });
  for (const q of [oneB, twoB, againB]) q.el.style.minHeight = '44px';
  round.append(order, row(oneB, twoB, againB));

  let said = '';
  const say = (text) => { said = text; if (message.textContent !== text) message.textContent = text; };
  function choose(i) {
    act = null; trail = [];
    state.thing = i;
    say(T(`${tr(THINGS[i].name)}: tap a sense to find out what it tells the brain.`, `${tr(THINGS[i].name)}: ketuk sebuah indra untuk mengetahui pesannya ke otak.`));
    tell();
  }
  function tell() {
    const { mode } = state, play = mode === 'play', b = state.bag;
    dirty = true;
    tray.hidden = !(mode === 'things' || play); tray.style.display = tray.hidden ? 'none' : 'grid';
    cards.hidden = mode === 'touch'; cards.style.display = cards.hidden ? 'none' : 'grid';
    round.style.display = mode === 'touch' && state.partner ? 'grid' : 'none';
    list.style.display = mode === 'explore' ? 'grid' : 'none';
    message.style.display = mode === 'explore' || (mode === 'touch' && state.partner) ? 'none' : '';
    tray.setAttribute('aria-label', play ? T('Tray: what is in the bag?', 'Nampan: apa isi kantongnya?') : T('Tray: choose a thing', 'Nampan: pilih benda'));
    cards.setAttribute('aria-label', mode === 'explore' ? T('Choose a sense organ', 'Pilih alat indra') : T('Ask a sense', 'Tanyakan pada indra'));
    trayButtons.forEach((e, i) => {
      const on = play ? b?.solved && b.thing === i : state.thing === i, no = play && b?.wrong.includes(i);
      e.setAttribute('aria-pressed', String(Boolean(on)));
      e.style.borderColor = on ? 'var(--color-accent)' : 'var(--color-border)';
      e.style.opacity = no ? '0.45' : '1';
      e.lastChild.style.textDecoration = no ? 'line-through' : 'none';
    });
    const seen = mode === 'explore' || mode === 'touch' ? {} : record();
    ORGANS.forEach(({ id }, i) => {
      const { b: e, text } = cardButtons[i], r = seen[id], on = mode === 'explore' ? state.organ === id : act?.organ === id;
      e.setAttribute('aria-pressed', String(on));
      e.style.borderColor = on ? 'var(--color-accent)' : 'var(--color-border)';
      const covered = play && !b.solved && id === 'eye';
      const words = covered ? T('covered', 'ditutup') : r ? `${r.got ? '✓' : '✗'} ${r.text}` : T('tap to ask', 'ketuk untuk bertanya');
      text.textContent = mode === 'explore' ? '' : view.narrow ? (covered ? '–' : r ? (r.got ? '✓' : '✗') : '?') : words;
      text.style.color = r && !covered ? 'inherit' : 'var(--color-muted)';
      e.setAttribute('aria-label', mode === 'explore' ? tr(ORGANS[i].name) : `${tr(ORGANS[i].name)}: ${words}`);
    });
    told.replaceChildren(...(view.narrow ? ORGANS : []).filter(({ id }) => seen[id] && !(play && !b.solved && id === 'eye')).map(({ id, name }) => { const e = make('div', '', `${seen[id].got ? '✓' : '✗'} `); e.append(make('b', '', `${tr(name)}: `), seen[id].text); return e; }));
    told.style.display = told.childElementCount ? 'grid' : 'none';
    if (mode === 'explore') partList();
    if (mode === 'touch' && state.partner) {
      const q = state.test, end = q.i >= ROUNDS, at = tr(state.place.low), wrong = !fits();
      order.textContent = wrong ? tooWide() : end ? T(`Your partner was right ${q.right} of ${ROUNDS} times.`, `Temanmu benar ${q.right} dari ${ROUNDS} kali.`)
        : T(`Round ${q.i + 1} of ${ROUNDS}: touch the ${at} with ${q.order[q.i] === 1 ? 'ONE point' : 'TWO points'}.`, `Putaran ${q.i + 1} dari ${ROUNDS}: sentuh ${at} dengan ${q.order[q.i] === 1 ? 'SATU ujung' : 'DUA ujung'}.`);
      oneB.el.style.display = twoB.el.style.display = end || wrong ? 'none' : ''; againB.el.style.display = end ? '' : 'none';
    }
    const F = [];
    if (mode === 'things' && Object.keys(seen).length === 5 && !act) { const n = Object.values(seen).filter((r) => r.got).length; F.push([T('Senses that got a message', 'Indra yang mendapat pesan'), T(`${n} of 5`, `${n} dari 5`)]); }
    if (play) F.push([T('Questions for this bag', 'Pertanyaan untuk kantong ini'), String(b.asked)], [T('Right at the first guess', 'Benar pada tebakan pertama'), T(`${state.score.right} of ${state.score.bags} bags`, `${state.score.right} dari ${state.score.bags} kantong`)]);
    if (mode === 'touch') { F.push([T('Place', 'Tempat'), tr(state.place.name)], [T('Gap', 'Jarak'), `${num(state.gap, 0)} mm`]); if (!state.partner) F.push([T('The brain feels', 'Yang dirasakan otak'), state.touched ? (state.touched.two ? T('two points', 'dua titik') : T('one point', 'satu titik')) : '?']); }
    facts.replaceChildren(...F.map(([k, v]) => { const e = make('span', '', `${k}: `); e.append(make('b', '', v)); return e; }));
    facts.style.display = F.length ? 'flex' : 'none';
    note.textContent = {
      things: T('In your body the brain and the nerves are hidden: here you look inside. The nerve of the arm goes on below the picture. The things are not drawn to the same scale. Never taste or smell a real thing that you do not know.', 'Di tubuhmu, otak dan saraf tidak terlihat: di sini kamu melihat ke dalam. Saraf dari lengan berlanjut di bawah gambar. Benda-benda tidak digambar dengan skala yang sama. Jangan pernah mencicipi atau mencium benda sungguhan yang tidak kamu kenal.'),
      play: T('In this game a friend has packed the bag and knows that everything is safe. Never taste or smell a real thing that you do not know.', 'Dalam permainan ini, temanmu yang mengisi kantong dan tahu bahwa semuanya aman. Jangan pernah mencicipi atau mencium benda sungguhan yang tidak kamu kenal.'),
      explore: T('The picture is made simpler: some parts are left out, and the parts are not drawn to scale.', 'Gambar ini disederhanakan: beberapa bagian tidak ditampilkan, dan ukurannya tidak sesuai skala.'),
      touch: state.partner ? T('Bend a paper clip into a U and set the gap with a ruler. Your partner closes the eyes. Touch gently, both points at the same moment, never near the eyes. Half of the answers can be right by luck.', 'Bengkokkan klip kertas menjadi huruf U dan atur jaraknya dengan penggaris. Temanmu menutup mata. Sentuh pelan-pelan, kedua ujungnya bersamaan, dan jangan di dekat mata. Setengah dari jawaban bisa benar karena kebetulan.')
        : T('The sim uses rounded averages measured on adults. Your own skin can be better or worse. On the arm and the forehead the gap is drawn to scale with the child; on the ruler it is enlarged.', 'Simulasi ini memakai rata-rata yang dibulatkan dari pengukuran pada orang dewasa. Kulitmu sendiri bisa lebih peka atau kurang peka. Di lengan dan dahi, jaraknya digambar sesuai ukuran anak itu; di penggaris, jaraknya diperbesar.'),
    }[mode];
    nose.el.style.display = mode === 'things' || play ? '' : 'none';
    nextB.el.style.display = play ? '' : 'none';
    for (const q of [placeS, gapS, partnerS]) q.el.style.display = mode === 'touch' ? '' : 'none';
    touchB.el.style.display = mode === 'touch' && !state.partner ? '' : 'none';
    label();
  }
  function partList() {
    const parts = PARTS[state.organ], organ = ORGANS.find((o) => o.id === state.organ);
    if (list.dataset.organ !== organ.id) {
      list.dataset.organ = organ.id;
      list.replaceChildren(...parts.map(([name, what], i) => {
        const e = make('button', 'display:flex;gap:10px;align-items:flex-start;text-align:left;padding:8px;min-height:44px;border:2px solid transparent;border-radius:10px;background:none;color:var(--color-fg);font:inherit;cursor:pointer');
        e.type = 'button';
        const words = make('span', 'line-height:1.4'); words.append(make('b', '', `${tr(name)}. `), tr(what));
        e.append(make('span', 'flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#1b2430;color:#fff;border:1.5px solid #fff;font-weight:700', String(i + 1)), words);
        e.addEventListener('click', () => { state.part = i; tell(); });
        return e;
      }));
    }
    [...list.children].forEach((e, i) => { const on = state.part === i; e.setAttribute('aria-pressed', String(on)); e.style.borderColor = on ? 'var(--color-accent)' : 'transparent'; e.firstChild.style.background = on ? '#ffd84d' : '#1b2430'; e.firstChild.style.color = on ? '#1b2430' : '#fff'; });
  }
  function label() {
    const { mode } = state, organ = ORGANS.find((o) => o.id === state.organ);
    let text;
    if (mode === 'explore') text = T(`${tr(organ.name)}, cut open. ${PARTS[organ.id].map(([n], i) => `${i + 1}: ${tr(n)}`).join(', ')}.`, `${tr(organ.name)} dibelah. ${PARTS[organ.id].map(([n], i) => `${i + 1}: ${tr(n)}`).join(', ')}.`);
    else if (mode === 'touch') text = T(`A child with a raised hand. Two points of a paper clip, ${state.gap} mm apart, are above the ${tr(state.place.low)}. A window shows ${state.place.nerves} dots for the touch nerves in 1 cm by 1 cm of this skin. `, `Seorang anak mengangkat tangan. Dua ujung klip kertas dengan jarak ${state.gap} mm berada di atas ${tr(state.place.low)}. Sebuah jendela menampilkan ${state.place.nerves} titik untuk saraf peraba pada kulit seluas 1 cm kali 1 cm. `) + (state.partner ? '' : said);
    else text = T(`A child with the tongue out and a raised hand; the brain can be seen inside the head. On the mat: ${mode === 'play' && !state.bag.solved ? 'a closed bag' : tr(current().low)}. `, `Seorang anak menjulurkan lidah dan mengangkat tangan; otaknya terlihat di dalam kepala. Di atas alas: ${mode === 'play' && !state.bag.solved ? 'kantong tertutup' : tr(current().low)}. `) + said;
    if (cv.canvas.getAttribute('aria-label') !== text) cv.canvas.setAttribute('aria-label', text);
  }

  // ---- Touching the picture: the nearest sense organ, place or number
  const near = (spots, p, far) => { let best = null, least = far; for (const [id, [x, y]] of spots) { const d = Math.hypot(p.x - x, p.y - y); if (d < least) { least = d; best = id; } } return best; };
  function under(p) {
    if (state.mode === 'explore') { const n = numberAt(state.organ, (p.x - view.x) / view.k, p.y / view.k, 26); return n < 0 ? null : n; }
    if (state.mode === 'touch') return near(PLACES.map((q) => [q, SPOT[q.id]()]), p, 34);
    return near([['eye', place.eye()], ['eye', place.eye2()], ['ear', place.ear()], ['nose', place.nose()], ['tongue', place.tongue()], ['skin', place.skin()], ['skin', onArm(0, 9)], ['skin', onArm(0, -4)]], p, 3.2 * view.s);
  }
  const click = (e) => {
    const hit = under(cv.at(e));
    if (hit == null) return;
    if (state.mode === 'explore') { state.part = hit; tell(); } else if (state.mode === 'touch') placeS.apply(hit.id); else sense(hit);
  };
  const hover = (e) => { cv.canvas.style.cursor = under(cv.at(e)) == null ? '' : 'pointer'; };
  cv.canvas.addEventListener('click', click);
  cv.canvas.addEventListener('pointermove', hover);

  // ---- Controls
  const modeS = select({
    label: { en: 'What to do', id: 'Kegiatan' }, key: 'mode', value: 'things',
    options: [
      { value: 'things', label: { en: 'Ask the five senses', id: 'Tanyakan pada lima indra' } },
      { value: 'play', label: { en: 'Game: what is in the bag?', id: 'Permainan: apa isi kantongnya?' } },
      { value: 'explore', label: { en: 'Look inside the sense organs', id: 'Lihat bagian dalam alat indra' } },
      { value: 'touch', label: { en: 'Touch test: one point or two?', id: 'Tes peraba: satu titik atau dua?' } },
    ],
    onChange: setMode,
  });
  function setMode(v) {
    act = null; trail = []; glow = 0;
    state.mode = v;
    if (v === 'play') { if (!state.bag || state.bag.solved) newBag(); else say(T('The bag is still closed. Ask the senses, then tap a thing on the tray.', 'Kantongnya masih tertutup. Tanyakan pada indra, lalu ketuk benda di nampan.')); }
    if (v === 'things') choose(state.thing);
    if (v === 'touch') setTouch({});
    relayout();
    tell();
  }
  const nose = toggle({ label: { en: 'Hold the nose closed', id: 'Tutup hidungnya' }, key: 'nose-closed', value: false, onChange: (v) => {
    act = null; trail = [];
    state.noseClosed = v;
    for (const r of [...state.seen, ...(state.bag && !state.bag.solved ? [state.bag.seen] : [])]) { delete r.nose; delete r.tongue; } // both must be asked again
    say(v ? T('The nose is closed now. Taste or smell something again. What does the brain still get to know?', 'Sekarang hidungnya ditutup. Cicipi atau cium sesuatu lagi. Apa yang masih diketahui otak?') : T('The nose is open again.', 'Hidungnya terbuka lagi.'));
    tell();
  } });
  const nextB = button({ label: { en: 'Next bag', id: 'Kantong berikutnya' }, primary: true, onClick: () => { newBag(); tell(); } });
  const placeS = select({ label: { en: 'Place on the body', id: 'Tempat di tubuh' }, key: 'place', value: PLACES[0].id, options: PLACES.map((q) => ({ value: q.id, label: q.name })), onChange: (v) => setTouch({ place: PLACES.find((q) => q.id === v) }) });
  const gapS = slider({ label: { en: 'Gap between the two points', id: 'Jarak kedua titik' }, key: 'gap', min: 1, max: 50, step: 1, value: 1, format: (v) => `${v} mm`, onInput: (v) => setTouch({ gap: v }) });
  const touchB = button({ label: { en: 'Touch', id: 'Sentuh' }, primary: true, onClick: touch });
  const partnerS = toggle({ label: { en: 'Test a real partner', id: 'Tes pada teman sungguhan' }, key: 'partner', value: false, onChange: (v) => setTouch({ partner: v }) });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    Object.assign(state, fresh(), { bag: null });
    nose.value = false; partnerS.value = false; placeS.value = state.place.id; gapS.value = state.gap;
    setMode(state.mode);
  } });
  for (const q of [nextB, touchB, again]) q.el.style.minHeight = '44px';
  registerParam('thing', { get: () => THINGS[state.thing].id, set: (v) => { const i = THINGS.findIndex((q) => q.id === v); if (i >= 0 && state.mode === 'things') choose(i); else if (i >= 0) state.thing = i; }, initial: THINGS[0].id });
  registerParam('organ', { get: () => state.organ, set: (v) => { if (PARTS[v]) { state.organ = v; state.part = 0; tell(); } }, initial: 'eye' });
  ctrlPanel.append(modeS.el, placeS.el, gapS.el, nose.el, partnerS.el, row(touchB, nextB, again));

  const lab = labPanel({
    title: { en: 'Lab: how close can two points be?', id: 'Lab: seberapa dekat dua titik?' },
    filename: 'five-senses-touch.csv',
    predict: {
      en: 'Two points touch your skin at the same moment. Very close together, they feel like one. Which place needs the smallest gap to feel two? Put in order: fingertip, forearm, palm, forehead. Why?',
      id: 'Dua titik menyentuh kulitmu bersamaan. Kalau sangat dekat, rasanya seperti satu titik. Tempat mana yang paling peka? Urutkan: ujung jari, lengan bawah, telapak tangan, dahi. Mengapa?',
    },
    procedure: [ // short, so that the empty worksheet fits on one page
      { en: 'Under “What to do” choose “Touch test”. Set the fingertip and 1 mm. Press “Touch”.', id: 'Pada “Kegiatan” pilih “Tes peraba”. Pilih ujung jari dan jarak 1 mm. Tekan “Sentuh”.' },
      { en: 'Make the gap bigger. Find the smallest gap that the brain feels as two points. Record.', id: 'Perbesar jaraknya. Cari jarak terkecil yang dirasakan otak sebagai dua titik. Catat.' },
      { en: 'Do the same for the forearm, palm and forehead. Big steps first, then small ones.', id: 'Ulangi untuk lengan bawah, telapak tangan, dan dahi. Langkah besar dulu, lalu kecil.' },
      { en: 'With a real paper clip: switch on “Test a real partner”. Test the fingertip and the forearm, both with 10 mm. Record each test. “6 of 6” means: always right.', id: 'Dengan klip kertas sungguhan: nyalakan “Tes pada teman sungguhan”. Tes ujung jari dan lengan bawah, keduanya pada 10 mm. Catat setiap tes. “6 dari 6” berarti selalu benar.' },
    ],
    columns: [
      { key: 'place', label: { en: 'Place', id: 'Tempat' } },
      { key: 'gap', label: { en: 'Gap mm', id: 'Jarak mm' } },
      { key: 'nerves', label: { en: 'Nerves', id: 'Saraf' } },
      { key: 'felt', label: { en: 'Felt', id: 'Terasa' } }, // last, and all texts short: the table must fit on a phone
    ],
    graph: { x: 'nerves', y: 'gap' },
    sheetRows: 6,
    conclude: {
      en: 'Which place needs the smallest gap, which the biggest? What do the dots in the skin window have to do with it? Write the numbers. Was your partner’s skin like the skin in the simulation?',
      id: 'Tempat mana yang memerlukan jarak terkecil, mana yang terbesar? Apa hubungannya dengan titik di jendela kulit? Tulis angkanya. Apakah kulit temanmu seperti kulit di simulasi?',
    },
    source: () => {
      if (state.mode !== 'touch') throw new Error(T('Choose “Touch test” first', 'Pilih “Tes peraba” dulu'));
      const { place: p, gap, partner, test, touched } = state;
      if (!fits()) throw new Error(T('Make the gap smaller first', 'Perkecil dulu jaraknya'));
      if (partner) {
        if (test.i < ROUNDS) throw new Error(T('Finish all 6 rounds first', 'Selesaikan 6 putaran dulu'));
        return { place: tr(p.short), gap, felt: T(`${test.right} of ${ROUNDS}`, `${test.right} dari ${ROUNDS}`), nerves: null };
      }
      finish();
      if (!state.touched) throw new Error(T('Press “Touch” first', 'Tekan “Sentuh” dulu'));
      return { place: tr(p.short), gap, felt: (touched ?? state.touched).two ? T('two', 'dua') : T('one', 'satu'), nerves: p.nerves };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame: draw only when something changes
  let width = 0, resizes = -1, drawn = -1;
  const animator = loop((dt, time) => {
    now = time;
    if ((canvasWrap.clientWidth || 600) !== width) { width = canvasWrap.clientWidth || 600; relayout(); }
    if (cv.resizes !== resizes) { resizes = cv.resizes; dirty = true; }
    if (act) {
      act.t += dt;
      const end = act.kind === 'touch' ? 1.7 : TIMES.move + TIMES.reach + (act.got.length ? TIMES.run : 0) + TIMES.back;
      if (act.t >= end) finish();
      dirty = true;
    }
    if (glow > 0) { glow = reduce ? 0 : Math.max(0, glow - dt / 1.6); dirty = true; }
    const lively = !reduce && (state.mode === 'explore' || (state.mode === 'things' && THINGS[state.thing].id === 'coffee'));
    if (lively && now - drawn > 0.03) dirty = true;
    if (dirty) { dirty = false; drawn = now; draw(); }
  });
  const reduce = animator.reduceMotion;
  setMode('things');
  animator.start();
  return () => { animator.stop(); cv.canvas.removeEventListener('click', click); cv.canvas.removeEventListener('pointermove', hover); cv.destroy(); };
}

function wrap(ctx, text, max) {
  const out = [];
  let line = '';
  for (const word of text.split(' ')) { const next = line ? `${line} ${word}` : word; if (line && ctx.measureText(next).width > max) { out.push(line); line = word; } else line = next; }
  if (line) out.push(line);
  return out;
}
