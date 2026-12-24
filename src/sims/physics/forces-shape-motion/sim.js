import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { START, under, after, PUSH, SLOW, TOUCH, effect } from './model.js';
import { FONT, FORCE, MOVE, tag, arrow, shadow, ruler, spring, rollingBall } from './draw.js';
// Rendered with Blender for this sim, without perspective: the things from the front, the car, the hand and the table also from above.
import ballPic from './ball.webp';
import clayPic from './clay.webp';
import canPic from './can.webp';
import spongePic from './sponge.webp';
import pressPic from './press.webp';
import pullPic from './pull.webp';
import handPic from './hand.webp';
import carPic from './car.webp';
import woodPic from './wood.webp';
import edgePic from './edge.webp';
import blockPic from './block.webp';
import postPic from './post.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// The pictures of a thing stand side by side, one for each height (mm). box: the part of the world that one picture shows (mm).
const LOOK = {
  ball: { pic: ballPic, at: [67, 64, 61, 58.5], box: [-41, 41, -2, 70], half: 34, plain: '#c5db3e' },
  clay: { pic: clayPic, at: [60, 54, 48, 42, 37, 32], box: [-46, 46, -2, 63], half: 34, plain: '#a0603f' },
  can: { pic: canPic, at: [66, 60, 54, 48, 42, 36, 31], box: [-62, 62, -2, 70], half: 57, plain: '#e07a1f' },
  sponge: { pic: spongePic, at: [45], box: [-57, 57, 0, 46], half: 55, plain: '#e5bd3a' },
};
const NAMES = {
  can: { en: 'Drink can', id: 'Kaleng minuman' }, sponge: { en: 'Sponge', id: 'Spons' }, ball: { en: 'Tennis ball', id: 'Bola tenis' },
  clay: { en: 'Clay', id: 'Tanah liat' }, spring: { en: 'Spring', id: 'Pegas' }, car: { en: 'Toy car', id: 'Mobil mainan' },
};
const SHAPES = ['can', 'sponge', 'ball', 'clay', 'spring'], MOVERS = ['ball', 'car'];
const IT = { can: ['can', 'kaleng'], sponge: ['sponge', 'spons'], ball: ['ball', 'bola'], clay: ['clay', 'tanah liat'], spring: ['spring', 'pegas'], car: ['car', 'mobil'] };
const HOVER = 14; // mm between the thing and the block before the hand presses
const BLOCK = { can: 37, other: 60.5, thick: 15 }; // half its width; for the can the block is turned
const AXIS = 65, X0 = 10.5; // mm: the middle line of the spring above the table; where it begins, from the post
const RIM = 2.4, R = { ball: 3.35, car: 6.1 }, RING = 7.5; // cm
const DO = ['start', 'turn', 'slower', 'stop', 'faster'];

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:8px;padding:var(--space-3) var(--space-3) var(--space-4);justify-items:center;text-align:center';
  const buttons = document.createElement('div'), cells = document.createElement('div'), message = document.createElement('div'), note = document.createElement('div');
  buttons.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:8px;width:100%;max-width:520px';
  cells.style.cssText = 'width:100%;max-width:560px';
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'text-wrap:balance;font-size:1.05rem;line-height:1.4;min-height:2.8em;display:grid;align-content:center';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-sm);min-height:1.5em';
  words.append(buttons, cells, message, note);
  main.append(canvasWrap, words);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = {
    part: 'shape', thing: 'ball', force: 60,
    // shape: free (the hand waits above) → press (it touches, the force grows) → free
    phase: 'free', f: 0, near: 0, rest: START.ball, first: START.ball, h: START.ball, peak: 0, atPeak: 0, last: null,
    // motion, in cm on the table
    x: 0, y: 0, vx: 0, vy: 0, turn: 0, push: 'gentle', slow: false, touch: null, away: null, show: null,
    path: [], marks: [], touches: 0, said: '', done: new Set(),
  };
  let dirty = true;
  const ball = rollingBall();
  const cv = createCanvas(canvasWrap, { aspect: (w) => w / (w < 560 ? 390 : clamp(w * 0.52, 300, 560)) });
  cv.canvas.setAttribute('role', 'img');
  cv.canvas.style.cursor = 'pointer';
  const pics = {};
  for (const [name, src] of Object.entries({ ball: ballPic, clay: clayPic, can: canPic, sponge: spongePic, press: pressPic, pull: pullPic, hand: handPic, car: carPic, wood: woodPic, edge: edgePic, block: blockPic, post: postPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; thumbs(); dirty = true; };
    img.src = src;
  }
  const isSpring = () => state.thing === 'spring', it = (k = state.thing) => T(...IT[k]);

  // ================= The shape: a thing on the table, seen from the front =================
  function view() {
    const W = cv.width, H = cv.height, narrow = W < 560, front = narrow ? 66 : 86, base = H - front;
    const s = isSpring() ? Math.min(W / 277, base / 125) : Math.min(W / 175, base / (narrow ? 160 : 132));
    return { W, H, narrow, base, s, cx: (narrow ? 110 : Math.max(110, W / s * 0.375)) * s };
  }
  function drawRoom(ctx, { W, H, base }) {
    const wall = ctx.createLinearGradient(0, 0, 0, base);
    wall.addColorStop(0, '#e9e2d2'); wall.addColorStop(1, '#d8cdb8');
    ctx.fillStyle = wall; ctx.fillRect(0, 0, W, base);
    ctx.save(); ctx.fillStyle = 'rgba(255,248,222,0.10)'; // light from a window falls on the wall
    for (let i = 0; i < 6; i++) for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const w = W * 0.15 + i * 2.4, h = H * 0.2 + i * 2.4, x = W * 0.42 + u * W * 0.165 - v * H * 0.10 - i * 1.2, y = H * 0.06 + v * H * 0.23 + u * H * 0.05 - i * 1.2;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y + h * 0.16); ctx.lineTo(x + w - h * 0.42, y + h * 1.16); ctx.lineTo(x - h * 0.42, y + h); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    const img = pics.edge, big = Math.max(1, W / 830), top = base - 20 * big;
    if (img) ctx.drawImage(img, 0, 0, W < 560 ? img.width * 0.6 : img.width, img.height, 0, top, W, (W < 560 ? 92 : 154) * big);
    else { ctx.fillStyle = '#b88253'; ctx.fillRect(0, top, W, H - top); ctx.fillStyle = '#a06c40'; ctx.fillRect(0, base + (H - base) * 0.55, W, H); }
    const dim = ctx.createLinearGradient(0, top, 0, top + 14);
    dim.addColorStop(0, 'rgba(40,20,6,0.35)'); dim.addColorStop(1, 'rgba(40,20,6,0)');
    ctx.fillStyle = dim; ctx.fillRect(0, top, W, 14);
  }
  /** A thing with its middle at x, h mm high. The nearest picture, stretched the last little bit. */
  function drawThing(ctx, thing, h, x, base, s) {
    const look = LOOK[thing], [l, r, d, u] = look.box, n = look.at.length;
    let i = 0;
    look.at.forEach((v, k) => { if (Math.abs(v - h) < Math.abs(look.at[i] - h)) i = k; });
    const kz = h / look.at[i], kx = thing === 'clay' ? 1 / Math.sqrt(kz) : thing === 'sponge' ? 1 + 0.05 * (1 - kz) : 1, img = pics[thing], half = look.half * s * kx;
    shadow(ctx, x + 12 * s, base + 3 * s, half * 1.25, 7 * s, 0.34);
    shadow(ctx, x, base + 0.8 * s, half * (thing === 'ball' ? 0.62 : 1.02), 2.6 * s, 0.62);
    if (img) { const w = img.width / n; ctx.drawImage(img, i * w, 0, w, img.height, x + l * s * kx, base - u * s * kz, (r - l) * s * kx, (u - d) * s * kz); return; }
    ctx.fillStyle = look.plain; ctx.beginPath();
    if (thing === 'ball' || thing === 'clay') ctx.ellipse(x, base - (h * s) / 2, half, (h * s) / 2, 0, 0, 7); else ctx.roundRect(x - half, base - h * s, 2 * half, h * s, 4 * s);
    ctx.fill();
  }
  function drawBlock(ctx, x, y, s) { // y: its lower side
    const half = state.thing === 'can' ? BLOCK.can : BLOCK.other, img = pics.block, h = BLOCK.thick * s;
    if (img) { const part = half / BLOCK.other; ctx.drawImage(img, (img.width * (1 - part)) / 2, 0, img.width * part, img.height, x - half * s, y - h, 2 * half * s, h); } else { ctx.fillStyle = '#d9b988'; ctx.fillRect(x - half * s, y - h, 2 * half * s, h); }
    ctx.strokeStyle = 'rgba(70,40,14,0.55)'; ctx.lineWidth = 1; ctx.strokeRect(x - half * s + 0.5, y - h + 0.5, 2 * half * s - 1, h - 1);
  }
  function drawPress(ctx, v) {
    const { base, s, cx, narrow, W } = v, h = state.h, gap = HOVER * (1 - state.near), y = base - (h + gap) * s;
    if (!narrow && W / s > 280) { // a second one that nobody presses
      const x2 = Math.min(cx + 124 * s, W - 62 * s);
      drawThing(ctx, state.thing, START[state.thing], x2, base, s);
      tag(ctx, T('not pressed', 'tidak ditekan'), x2, base + 40, 13, '#fff', 'rgba(45,26,10,0.78)', W);
    }
    drawThing(ctx, state.thing, h, cx, base, s);
    drawBlock(ctx, cx, y, s);
    const top = y - BLOCK.thick * s, img = pics.press;
    if (img) ctx.drawImage(img, cx - 47 * s, top - 210 * s, 98 * s, 211.5 * s);
    else { ctx.fillStyle = '#c98c66'; ctx.beginPath(); ctx.roundRect(cx - 38 * s, top - 90 * s, 76 * s, 90 * s, 18 * s); ctx.fill(); }
    if (state.f > 0.5) {
      const tip = top - 5, from = Math.max(8, tip - (16 + 0.5 * state.f) * s);
      arrow(ctx, cx, from, cx, tip, FORCE, narrow ? 7 : 9);
      tag(ctx, `${num(Math.round(state.f))} N`, cx + (narrow ? 62 : 72), from + 14, narrow ? 14 : 16, '#fff', FORCE, W);
    }
    // the ruler, and the height read on it
    const w = 15 * s, rx = cx - 82 * s, to = rx + w, now = base - h * s, start = base - state.first * s, half = state.thing === 'can' ? BLOCK.can : gap < 1 ? BLOCK.other : 4;
    shadow(ctx, rx + w / 2, base + 2, w * 0.8, 4, 0.5);
    ruler(ctx, rx, base, s, 90, w, true);
    if (Math.abs(start - now) > 1.5) { ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(to, start); ctx.lineTo(cx - half * s * 0.2, start); ctx.stroke(); ctx.restore(); }
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(to, now); ctx.lineTo(cx - half * s, now); ctx.stroke();
    ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 1.8; ctx.stroke();
    const size = narrow ? 13 : 16, x = rx / 2 + 1;
    if (Math.abs(start - now) > 17) { ctx.font = `600 ${narrow ? 12 : 13}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#334155'; ctx.fillText(T('before', 'awal'), x, start + 4); }
    tag(ctx, `${num(Math.round(h))} mm`, x, now, size, '#fff', '#b91c1c', W);
  }
  function drawPull(ctx, v) {
    const { base, s, narrow, W } = v, post = 30 * s, x0 = post + X0 * s, x1 = x0 + state.h * s, y = base - AXIS * s;
    shadow(ctx, post - 13 * s, base + 2 * s, 26 * s, 4 * s, 0.55);
    if (pics.post) ctx.drawImage(pics.post, post - 27.5 * s, base - 111 * s, 43.5 * s, 112 * s);
    else { ctx.fillStyle = '#a87043'; ctx.fillRect(post - 26 * s, base - 110 * s, 26 * s, 110 * s); ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.arc(post + 8.5 * s, y, 5 * s, 0, 7); ctx.stroke(); }
    const rw = Math.max(20, 14 * s), ry = y + 17 * s, size = narrow ? 13 : 16;
    spring(ctx, x0, x1, y, s);
    const img = pics.pull, o = x1 + 2.4 * s;
    if (img) ctx.drawImage(img, o - 9 * s, y - 62 * s, 249 * s, 124 * s);
    else { ctx.strokeStyle = '#6b7280'; ctx.lineWidth = 3 * s; ctx.beginPath(); ctx.arc(o, y, 5.5 * s, 0, 7); ctx.moveTo(o + 5 * s, y); ctx.lineTo(o + 48 * s, y); ctx.stroke(); ctx.fillStyle = '#c98c66'; ctx.beginPath(); ctx.roundRect(o + 28 * s, y - 38 * s, 90 * s, 76 * s, 18 * s); ctx.fill(); }
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.6; ctx.beginPath(); ctx.moveTo(x1, y + 2 * s); ctx.lineTo(x1, ry); ctx.stroke();
    ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#7b8694'; ctx.fillRect(post - 1, ry + rw * 0.3, x0 - post + 1, rw * 0.4); // the ruler is fixed to the post, in front of the hand
    ruler(ctx, x0, ry, s, 210, rw, false, narrow ? 22 : 41);
    if (Math.abs(state.first - state.h) > 1) { ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x0 + state.first * s, y - 13 * s); ctx.lineTo(x0 + state.first * s, ry); ctx.stroke(); ctx.restore(); }
    ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.moveTo(x1, ry + 3); ctx.lineTo(x1 - 5, ry - 6); ctx.lineTo(x1 + 5, ry - 6); ctx.closePath(); ctx.fill();
    tag(ctx, `${num(Math.round(state.h))} mm`, x1, ry + rw + size * 0.75 + 4, size, '#fff', '#b91c1c', W);
    if (Math.abs(state.first - state.h) * s > 62) { ctx.font = `600 ${narrow ? 12 : 13}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillStyle = '#334155'; ctx.fillText(T('before', 'awal'), x0 + state.first * s, y - 13 * s - 6); }
    if (state.f > 0.5) {
      const len = (16 + 0.5 * state.f) * s, from = Math.min(o + 62 * s + 62, W - len - 8), high = y - 50 * s;
      arrow(ctx, from, high, from + len, high, FORCE, narrow ? 7 : 9);
      tag(ctx, `${num(Math.round(state.f))} N`, from - (narrow ? 34 : 42), high, narrow ? 14 : 16, '#fff', FORCE, W);
    }
  }

  // ================= The motion: the same table, seen from above =================
  function table() {
    const W = cv.width, H = cv.height, k = W < 560 ? W / 66 : W / 120;
    return { W, H, k, w: W / k, h: H / k, ring: { x: (W / k) * 0.8, y: (H / k) * 0.3 }, home: { x: (W / k) * 0.17, y: (H / k) * 0.68 } };
  }
  /** From the middle of the thing to its edge in the direction (x, y). */
  function edge(x, y) {
    if (state.thing === 'ball') return R.ball;
    const a = Math.atan2(y, x) - state.turn; return 1 / Math.hypot(Math.cos(a) / R.car, Math.sin(a) / 3.1);
  }
  /** How far the thing reaches to the side and up: the corners of a turned car too. */
  function span() {
    if (state.thing === 'ball') return [R.ball, R.ball];
    const c = Math.abs(Math.cos(state.turn)), q = Math.abs(Math.sin(state.turn)); return [6 * c + 2.7 * q, 6 * q + 2.7 * c];
  }
  function drawTable(ctx) {
    const t = table(), { W, H, k } = t, X = state.x * k, Y = state.y * k, small = W < 560;
    if (pics.wood) { const img = pics.wood, p = img.width / 120, w = Math.min(120, t.w), h = Math.min(78, t.h), f = Math.max(t.w / 120, t.h / 78, 1); ctx.drawImage(img, 0, 0, (w * p) / f * (t.w / w), (h * p) / f * (t.h / h), 0, 0, W, H); } else { ctx.fillStyle = '#c69767'; ctx.fillRect(0, 0, W, H); }
    // the ring, drawn with chalk
    const rx = t.ring.x * k, ry = t.ring.y * k;
    for (const [w, a, d] of [[6, 0.35, 0], [3.4, 0.75, 0.6]]) { ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(rx + d, ry - d, RING * k, 0, 7); ctx.stroke(); }
    // where the thing went, and where the hand touched it
    if (state.path.length > 1) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2.6; ctx.setLineDash([2, 6]); ctx.lineCap = 'round'; ctx.beginPath(); state.path.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x * k, p.y * k)); ctx.lineTo(X, Y); ctx.stroke(); ctx.setLineDash([]); ctx.lineCap = 'butt'; }
    // the edge of the table: a raised strip of wood
    const e = RIM * k, wood = (x, y, w, h, dark) => { if (pics.wood) ctx.drawImage(pics.wood, 40, 6, w > h ? 600 : 300, 26, x, y, w, h); else { ctx.fillStyle = '#8f5f36'; ctx.fillRect(x, y, w, h); } ctx.fillStyle = `rgba(60,28,8,${dark})`; ctx.fillRect(x, y, w, h); };
    ctx.fillStyle = 'rgba(40,20,6,0.30)'; ctx.fillRect(e, e, W - 2 * e, 5); ctx.fillRect(e, e, 5, H - 2 * e);
    wood(0, 0, W, e, 0.42); wood(0, H - e, W, e, 0.42); wood(0, 0, e, H, 0.36); wood(W - e, 0, e, H, 0.36);
    ctx.strokeStyle = 'rgba(255,230,190,0.5)'; ctx.lineWidth = 1.2; ctx.strokeRect(e, e, W - 2 * e, H - 2 * e);
    // the thing
    const car = state.thing === 'car', r = R.ball * k;
    if (car) {
      shadow(ctx, X + 0.7 * k, Y + 0.9 * k, 7.4 * k, 7.4 * k * (0.5 + 0.35 * Math.abs(Math.sin(state.turn))), 0.55);
      ctx.save(); ctx.translate(X, Y); ctx.rotate(state.turn);
      if (pics.car) ctx.drawImage(pics.car, -6.6 * k, -3.4 * k, 13.2 * k, 6.8 * k); else { ctx.fillStyle = '#1d4fb8'; ctx.beginPath(); ctx.roundRect(-6 * k, -2.8 * k, 12 * k, 5.6 * k, k); ctx.fill(); ctx.fillStyle = '#0f172a'; ctx.fillRect(0.6 * k, -2.1 * k, 1.8 * k, 4.2 * k); }
      ctx.restore();
    } else { shadow(ctx, X + 1.3 * k, Y + 1.6 * k, r * 1.35, r * 1.3, 0.62); ball.draw(ctx, X, Y, r); }
    // its motion
    const v = Math.hypot(state.vx, state.vy);
    if (v > 1.5) { const ux = state.vx / v, uy = state.vy / v, a = (edge(ux, uy) + 1) * k, b = a + (2.5 + v * 0.2) * k; arrow(ctx, X + ux * a, Y + uy * a, X + ux * b, Y + uy * b, MOVE, small ? 5 : 6); }
    drawFinger(ctx, k, X, Y);
    state.marks.forEach((m, i) => {
      const x = clamp(m.x * k, 12, W - 12), y = clamp(m.y * k, 12, H - 12);
      ctx.fillStyle = FORCE; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = `700 11px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(String(state.touches - state.marks.length + i + 1), x, y + 4);
    });
    if (state.show) { const p = state.show, len = (p.strong ? 13 : 8) * k; ctx.globalAlpha = clamp(p.left / 0.35, 0, 1); const x = p.x * k - p.dx * 11, y = p.y * k - p.dy * 11; arrow(ctx, x - p.dx * len, y - p.dy * len, x, y, FORCE, small ? 7 : 9); ctx.globalAlpha = 1; }
  }
  /** The finger that pushes, and afterwards goes away. */
  function drawFinger(ctx, k, X, Y) {
    const f = state.touch || state.away;
    if (!f) return;
    const gone = state.touch ? 0 : f.t / 0.35, r = edge(-f.dx, -f.dy), x = (state.touch ? X : f.x * k) - f.dx * (r + gone * 9) * k, y = (state.touch ? Y : f.y * k) - f.dy * (r + gone * 9) * k;
    ctx.save(); ctx.globalAlpha = 1 - gone * gone; ctx.translate(x, y); ctx.rotate(Math.atan2(f.dy, f.dx)); if (f.dx < 0) ctx.scale(1, -1);
    if (pics.hand) ctx.drawImage(pics.hand, -17.6 * k, -3.9 * k, 18 * k, 7.6 * k); else { ctx.fillStyle = '#c98c66'; ctx.beginPath(); ctx.roundRect(-6 * k, -0.6 * k, 6 * k, 1.2 * k, 0.6 * k); ctx.fill(); ctx.beginPath(); ctx.roundRect(-13 * k, -1.9 * k, 7.6 * k, 4 * k, 1.6 * k); ctx.fill(); }
    ctx.restore();
  }

  function draw() {
    const ctx = cv.ctx;
    ctx.textAlign = 'left';
    if (state.part === 'motion') { drawTable(ctx); return; }
    const v = view();
    drawRoom(ctx, v);
    if (isSpring()) drawPull(ctx, v); else drawPress(ctx, v);
  }

  // ================= What the page says =================
  const mm = (v) => `${num(Math.round(v))}\u00a0mm`, N = (f) => `${num(Math.round(f))}\u00a0N`;
  function sayShape() {
    const n = it(), l = state.last;
    if (state.phase === 'press') {
      const full = Math.abs(state.f - state.force) < 0.5;
      if (isSpring()) return full ? T(`The hand pulls with ${N(state.f)}. The spring is ${mm(state.h)} long now.`, `Tangan menarik dengan gaya ${N(state.f)}. Sekarang panjang pegas ${mm(state.h)}.`) : T('The hand pulls the spring.', 'Tangan menarik pegas.');
      return full ? T(`The hand pushes down with ${N(state.f)}. The ${n} is ${mm(state.h)} high now.`, `Tangan menekan dengan gaya ${N(state.f)}. Sekarang tinggi ${n} ${mm(state.h)}.`) : T(`The hand pushes down on the ${n}.`, `Tangan menekan ${n}.`);
    }
    if (!l) return isSpring() ? T('The hand holds the handle, but it does not pull yet. Use the button “Pull”.', 'Tangan memegang gagangnya, tetapi belum menarik. Pakai tombol “Tarik”.') : T('The hand is ready. Use the button “Push down”.', 'Tangan sudah siap. Pakai tombol “Tekan ke bawah”.');
    if (state.h !== state.rest) return isSpring() ? T('The hand stops pulling.', 'Tangan berhenti menarik.') : T('The hand lets go.', 'Tangan melepaskan benda.');
    const d = Math.round(l.after) - Math.round(l.before), what = isSpring() ? T('length', 'panjang') : T('height', 'tinggi');
    if (d === 0 && Math.round(l.during) === Math.round(l.before)) return T(`This time the ${n} did not change.`, `Kali ini ${n} tidak berubah.`);
    if (d === 0 && state.thing === 'clay') return T(`This time the ${n} did not get any flatter.`, `Kali ini ${n} tidak bertambah pipih.`);
    if (d === 0) return Math.round(l.before) === START[state.thing] ? T(`The ${n} has its old ${what} again.`, `${cap(what)} ${n} kembali seperti semula.`) : T(`The ${n} came back to ${mm(l.after)}, the same as before this ${isSpring() ? 'pull' : 'push'}.`, `${cap(n)} kembali ke ${mm(l.after)}, sama seperti sebelum ${isSpring() ? 'ditarik' : 'ditekan'} kali ini.`);
    if (state.thing === 'clay') return T('The clay keeps its new shape. It does not come back.', 'Tanah liat tetap pada bentuk barunya. Bentuknya tidak kembali.');
    if (state.thing === 'can') return T('The can came back a little, but the dent stays.', 'Kaleng kembali sedikit, tetapi penyoknya tetap ada.');
    return T(`The spring came back only a part of the way. It stays ${mm(d)} longer than before.`, `Pegas hanya kembali sebagian. Pegas tetap ${mm(d)} lebih panjang daripada semula.`);
  }
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  function noteShape() {
    const kg = state.force / 10;
    return T(`${N(state.force)} is about the force you need to hold up ${num(kg)}\u00a0kg.`, `${N(state.force)} kira-kira sama dengan gaya untuk menahan benda ${num(kg)}\u00a0kg.`);
  }
  function did(list, n) {
    const has = (k) => list.includes(k);
    if (!list.length) return T(`The push hardly changed the motion of the ${n}.`, `Dorongan itu hampir tidak mengubah gerak ${n}.`);
    if (list.length === 1) return T({ start: `The ${n} started to move.`, faster: `The ${n} went faster.`, slower: `The ${n} went slower.`, turn: `The ${n} turned. It goes another way now.`, stop: `The ${n} stopped.`, back: `The ${n} turned round and went back.` }[list[0]], `${cap(n)} ${{ start: 'mulai bergerak', faster: 'bergerak lebih cepat', slower: 'bergerak lebih lambat', turn: 'berbelok. Sekarang arahnya lain', stop: 'berhenti', back: 'berbalik arah' }[list[0]]}.`);
    return has('faster') ? T(`The ${n} turned and went faster.`, `${cap(n)} berbelok dan bergerak lebih cepat.`) : T(`The ${n} turned and went slower.`, `${cap(n)} berbelok dan bergerak lebih lambat.`);
  }
  function noteMotion() { return T('Blue arrow: the push. Green arrow: the motion. It is longer when the thing is faster.', 'Anak panah biru: dorongan. Anak panah hijau: gerak benda. Makin cepat bendanya, makin panjang anak panahnya.'); }

  const cell = () => { const c = document.createElement('div'), a = document.createElement('div'), b = document.createElement('div'); a.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted);line-height:1.25'; b.style.cssText = 'font-size:1.45rem;font-weight:800;line-height:1.25;font-variant-numeric:tabular-nums'; c.style.cssText = 'display:grid;align-content:end;padding:6px 4px;border-radius:var(--radius-2);background:var(--color-surface-2)'; c.append(a, b); return { c, a, b }; };
  const shapeBox = document.createElement('div'), shapeTitle = document.createElement('div'), three = document.createElement('div'), parts = [cell(), cell(), cell()];
  shapeTitle.style.cssText = 'font-weight:600;margin-bottom:4px'; three.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px';
  three.append(...parts.map((p) => p.c)); shapeBox.append(shapeTitle, three);
  const moveBox = document.createElement('div'), speed = cell(), list = document.createElement('div');
  moveBox.style.cssText = 'display:grid;grid-template-columns:minmax(112px,auto) 1fr;gap:12px;align-items:center';
  list.style.cssText = 'display:grid;gap:4px;align-content:center;text-align:left;font-size:var(--type-sm)';
  const listTitle = document.createElement('div'), chips = document.createElement('div');
  listTitle.textContent = T('Can your hand make all five happen?', 'Bisakah tanganmu membuat kelimanya terjadi?'); listTitle.style.fontWeight = '600';
  chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px 12px';
  const chip = Object.fromEntries(DO.map((k) => { const s = document.createElement('span'); s.style.whiteSpace = 'nowrap'; chips.append(s); return [k, s]; }));
  const DOES = { start: ['start to move', 'mulai bergerak'], turn: ['turn', 'berbelok'], slower: ['go slower', 'lebih lambat'], stop: ['stop', 'berhenti'], faster: ['go faster', 'lebih cepat'] };
  list.append(listTitle, chips); moveBox.append(speed.c, list); cells.append(shapeBox, moveBox);

  const put = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  let told = '';
  function tell() {
    const shape = state.part === 'shape', l = state.last;
    if (shape) {
      put(shapeTitle, isSpring() ? T('How long is the spring?', 'Berapa panjang pegas?') : state.thing === 'can' ? T('How high is the can under the block?', 'Berapa tinggi kaleng di bawah balok?') : T(`How high is the ${it()}?`, `Berapa tinggi ${it()}?`)); // the two ends of a dented can stay higher
      const acting = state.phase === 'press', f = acting ? state.f : l?.force;
      put(parts[0].a, T('before', 'awal')); put(parts[0].b, mm(acting || !l ? state.first : l.before));
      const now_ = T('during', isSpring() ? 'ditarik' : 'ditekan'); put(parts[1].a, f ? T(`${now_} (${N(f)})`, `${now_} ${N(f)}`) : now_); put(parts[1].b, acting && state.near >= 1 ? mm(state.h) : l && !acting ? mm(l.during) : '?');
      put(parts[2].a, T('after', 'akhir')); put(parts[2].b, l && !acting && state.h === state.rest ? mm(l.after) : '?');
      mainBtn.textContent = acting ? (isSpring() ? T('Stop pulling', 'Berhenti menarik') : T('Let go', 'Lepaskan')) : isSpring() ? T('Pull', 'Tarik') : T('Push down', 'Tekan ke bawah');
      put(freshBtn, T(`New ${it()}`, `${cap(it())} baru`));
    } else {
      put(speed.a, T('speed', 'kecepatan')); put(speed.b, `${num(Math.round(Math.hypot(state.vx, state.vy)))}\u00a0cm/s`);
      for (const k of DO) { const on = state.done.has(k); put(chip[k], `${on ? '✓' : '○'} ${T(...DOES[k])}`); chip[k].style.fontWeight = on ? 700 : 400; }
    }
    const line = shape ? sayShape() : state.said, now = [line, state.part, state.thing, state.phase, state.force, state.done.size].join('|');
    if (now === told) return;
    told = now;
    put(message, line); put(note, shape ? noteShape() : noteMotion());
    const what = state.thing === 'clay' ? T('ball of clay', 'bola tanah liat') : tr(NAMES[state.thing]).toLowerCase();
    cv.canvas.setAttribute('aria-label', shape
      ? isSpring() ? T(`A steel spring between a post and a hand, beside a ruler in millimetres. ${line}`, `Pegas baja di antara tiang dan tangan, di samping penggaris dalam milimeter. ${line}`)
        : T(`A ${what} on a table beside a ruler in millimetres. A hand with a wooden block is above it. ${line}`, `${cap(what)} di atas meja di samping penggaris dalam milimeter. Di atasnya ada tangan dengan balok kayu. ${line}`)
      : T(`A table seen from above, with a ${what} and a white ring. ${line}`, `Meja dilihat dari atas, dengan ${what} dan sebuah lingkaran putih. ${line}`));
  }

  // ================= What can be done =================
  function fresh() {
    const s = START[state.thing] ?? START.ball;
    Object.assign(state, { phase: 'free', f: 0, near: isSpring() ? 1 : 0, rest: s, first: s, h: s, peak: 0, atPeak: s, last: null, from: s, back: 1 });
    dirty = true;
  }
  function begin() {
    if (state.phase === 'press') { release(); return; }
    Object.assign(state, { phase: 'press', first: state.rest, h: state.rest, peak: 0, atPeak: state.rest, last: null, f: 0 });
    if (animator.reduceMotion) { state.near = 1; state.f = state.force; load(); }
    dirty = true;
  }
  /** The thing under the force that acts now. */
  function load() {
    if (state.f >= state.peak) { state.h = under(state.thing, state.rest, state.f); state.peak = state.f; state.atPeak = state.h; state.keeps = after(state.thing, state.rest, state.f); } else state.h = under(state.thing, state.keeps, state.f); // weaker again: what stays of the change is there already
  }
  function release() {
    if (state.near < 1 || state.peak < 1) { Object.assign(state, { phase: 'free', f: 0, h: state.rest, back: 1 }); dirty = true; return; } // let go before the block touched it
    const f = Math.round(state.peak);
    state.last = { thing: state.thing, force: f, before: state.first, during: state.atPeak, after: state.keeps };
    state.rest = state.keeps; state.phase = 'free'; state.from = state.h; state.f = 0; state.back = state.h === state.rest ? 1 : 0;
    if (animator.reduceMotion) { state.h = state.rest; state.near = isSpring() ? 1 : 0; }
    dirty = true;
  }
  function stepShape(dt) {
    const s = state;
    if (s.phase === 'press') {
      if (s.near < 1) { s.near = Math.min(1, s.near + dt / 0.3); dirty = true; return; }
      if (s.f !== s.force) { const d = animator.reduceMotion ? 100 : dt * Math.max(45, s.force * 1.3); s.f = s.f < s.force ? Math.min(s.force, s.f + d) : Math.max(s.force, s.f - d); load(); dirty = true; }
      return;
    }
    if (s.h !== s.rest) { // back to where it stays: a sponge takes its time
      s.back = Math.min(1, s.back + dt / (s.thing === 'sponge' ? 0.9 : 0.22));
      const e = 1 - (1 - s.back) ** 3;
      s.h = s.back >= 1 ? s.rest : s.from + (s.rest - s.from) * e; dirty = true;
    }
    const to = isSpring() ? 1 : 0;
    if (s.near !== to && s.back > 0.5) { s.near = Math.max(to, s.near - dt / 0.35); dirty = true; } else if (s.near !== to && !s.last) { s.near = Math.max(to, s.near - dt / 0.35); dirty = true; }
  }

  function home() {
    const t = table();
    Object.assign(state, { x: t.home.x, y: t.home.y, vx: 0, vy: 0, turn: 0, touch: null, away: null, show: null, path: [], marks: [], touches: 0, done: new Set() });
    state.said = T(`The ${it()} lies still. Push it with an arrow button, or tap beside it.`, `${cap(it())} diam. Dorong dengan tombol panah, atau ketuk di sampingnya.`);
    dirty = true;
  }
  const rolls = () => state.vx !== 0 || state.vy !== 0;
  function touch(dx, dy, dv, kind) {
    if (state.touch) return;
    const strong = dv > 20, r = edge(-dx, -dy);
    state.touch = { dx, dy, t: 0, dv, kind, before: { x: state.vx, y: state.vy } };
    state.away = null;
    state.touches++;
    state.marks.push({ x: state.x - dx * r, y: state.y - dy * r });
    if (state.marks.length > 6) state.marks.shift();
    if (!state.path.length) state.path.push({ x: state.x, y: state.y });
    state.show = { x: state.x - dx * (r + 0.3), y: state.y - dy * (r + 0.3), dx, dy, strong, left: 1.1 };
    dirty = true;
  }
  const pushTo = (dx, dy) => touch(dx, dy, PUSH[state.push], 'push');
  function hold() {
    const v = Math.hypot(state.vx, state.vy);
    if (state.touch) return;
    if (v < 0.5) { state.said = T(`The ${it()} lies still already.`, `${cap(it())} sudah diam.`); dirty = true; return; }
    touch(-state.vx / v, -state.vy / v, v, 'hold');
  }
  function stopped(byHand) {
    state.vx = state.vy = 0;
    const t = table(), inside = Math.hypot(state.x - t.ring.x, state.y - t.ring.y) < RING, n = it();
    const how = byHand ? T(`The hand held the ${n}. It stopped.`, `Tangan menahan ${n}. ${cap(n)} berhenti.`) : T(`Friction with the table stopped the ${n}. Friction is a force too.`, `Gesekan dengan meja menghentikan ${n}. Gesekan juga gaya.`);
    state.said = inside ? `${how} ${T(`It lies in the ring. The hand touched it ${num(state.touches)}\u00a0${state.touches === 1 ? 'time' : 'times'}.`, `${cap(n)} ada di dalam lingkaran. Tangan menyentuhnya ${num(state.touches)}\u00a0kali.`)}` : how;
  }
  function stepMotion(real) {
    const s = state, dt = s.slow ? real / 3 : real;
    if (s.show) { s.show.left -= dt; if (s.show.left <= 0) s.show = null; dirty = true; }
    if (s.away) { s.away.t += dt; if (s.away.t >= 0.35) s.away = null; dirty = true; }
    if (!s.touch && !rolls()) return;
    dirty = true;
    let v = Math.hypot(s.vx, s.vy);
    if (s.touch) {
      const f = s.touch, part = Math.min(dt, TOUCH - f.t);
      s.vx += (f.dx * f.dv * part) / TOUCH; s.vy += (f.dy * f.dv * part) / TOUCH; f.t += dt;
      if (f.kind === 'hold' && s.show) { const r = edge(-f.dx, -f.dy) + 0.3; s.show.x = s.x - f.dx * r; s.show.y = s.y - f.dy * r; }
      if (f.t >= TOUCH - 1e-9) {
        s.touch = null; s.away = { ...f, t: 0, x: s.x, y: s.y };
        if (f.kind === 'hold') { const m = s.marks.at(-1), r = edge(-f.dx, -f.dy) + 1.4; if (m) { m.x = s.x - f.dx * r; m.y = s.y - f.dy * r; } s.done.add('stop'); stopped(true); return; }
        const list_ = effect(f.before, { x: s.vx, y: s.vy });
        list_.forEach((k) => { if (DO.includes(k)) s.done.add(k); });
        if (list_[0] === 'stop') { stopped(true); return; }
        s.said = did(list_, it());
      }
    } else { const less = Math.max(0, v - SLOW[s.thing] * dt); if (less === 0) { stopped(false); return; } s.vx *= less / v; s.vy *= less / v; }
    const t = table(), dx = s.vx * dt, dy = s.vy * dt;
    s.x += dx; s.y += dy;
    v = Math.hypot(s.vx, s.vy);
    if (s.thing === 'ball') ball.roll(dx, dy, R.ball);
    else if (v > 1) { // the car points the way it goes, forwards or backwards
      const to = Math.atan2(s.vy, s.vx); let d = ((to - s.turn + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
      if (d > Math.PI / 2 + 0.01) d -= Math.PI; else if (d < -Math.PI / 2 - 0.01) d += Math.PI;
      s.turn += d * (1 - Math.exp(-dt / 0.1));
    }
    const [ax, ay] = span(), lx = RIM + ax, ly = RIM + ay, hit = (s.x < lx && s.vx < 0) || (s.x > t.w - lx && s.vx > 0) || (s.y < ly && s.vy < 0) || (s.y > t.h - ly && s.vy > 0);
    if (hit) {
      if (s.x < lx || s.x > t.w - lx) s.vx *= -0.6; else s.vy *= -0.6;
      if (!s.touch) s.said = T(`The edge of the table pushed the ${it()} back.`, `Tepi meja mendorong ${it()} kembali.`);
    }
    s.x = clamp(s.x, lx, t.w - lx); s.y = clamp(s.y, ly, t.h - ly);
    const p = s.path.at(-1); if (!p || Math.hypot(p.x - s.x, p.y - s.y) > 1.2) s.path.push({ x: s.x, y: s.y });
    if (s.path.length > 400) s.path.shift();
  }

  // ---- Controls: large buttons
  const big = (label, onClick, primary = false) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = primary ? 'btn btn--primary' : 'btn'; b.textContent = label;
    b.style.cssText = 'min-height:44px;justify-content:center;font-size:.95rem;flex:1 1 auto;padding:6px 8px;gap:7px';
    b.addEventListener('click', onClick);
    return b;
  };
  function choice(name, options, get, set) {
    const wrap = document.createElement('div'), title = document.createElement('div'), group = document.createElement('div');
    wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', name);
    title.textContent = name; title.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted);margin-bottom:4px';
    group.className = 'ctrl-row';
    const all = options.map(([value, label, thumb]) => {
      const b = big(label, () => { set(value); });
      if (thumb) { const c = document.createElement('canvas'); c.width = 68; c.height = 52; c.style.cssText = 'width:34px;height:26px;flex:none;background:none'; c.setAttribute('aria-hidden', 'true'); b.prepend(c); small.push([value, c]); }
      b.dataset.value = value; group.appendChild(b); return b;
    });
    const show = () => all.forEach((b) => { const on = b.dataset.value === String(get()); b.classList.toggle('btn--primary', on); b.setAttribute('aria-pressed', on); });
    wrap.append(title, group);
    return { el: wrap, show };
  }
  const small = [];
  function thumbs() {
    for (const [name, c] of small) {
      const ctx = c.getContext('2d'); ctx.clearRect(0, 0, 68, 52);
      if (name === 'spring') { spring(ctx, 3, 65, 26, 1.05, 1.05); continue; }
      const img = pics[name]; if (!img) continue;
      const n = LOOK[name]?.at.length ?? 1, w = img.width / n, k = Math.min(68 / w, 52 / img.height);
      ctx.drawImage(img, 0, 0, w, img.height, (68 - w * k) / 2, (52 - img.height * k) / 2, w * k, img.height * k);
    }
  }
  function show() {
    const shape = state.part === 'shape';
    for (const c of [partC, shapeC, moveC, pushC]) c.show();
    shapeC.el.hidden = !shape; shapeBox.hidden = !shape;
    for (const el of [forceS.el, mainBtn, freshBtn]) el.style.display = shape ? '' : 'none';
    for (const el of [moveC.el, pushC.el, slowT.el, againBtn]) el.style.display = shape ? 'none' : '';
    pad.style.display = shape ? 'none' : 'flex';
    moveBox.style.display = shape ? 'none' : 'grid';
  }
  function setPart(p) {
    if (state.part === p) return;
    state.part = p;
    if (!(p === 'shape' ? SHAPES : MOVERS).includes(state.thing)) state.thing = 'ball';
    fresh(); home(); show();
  }
  function setThing(k) {
    if (!SHAPES.includes(k) && !MOVERS.includes(k)) return;
    state.part = k === 'car' ? 'motion' : MOVERS.includes(k) ? state.part : 'shape';
    if (state.thing === k) { show(); return; }
    state.thing = k; fresh(); home(); show();
  }
  const mainBtn = big('', begin, true), freshBtn = big('', () => fresh()), againBtn = big(T('Start again', 'Mulai lagi'), () => home());
  mainBtn.style.cssText += 'min-height:54px;font-size:1.15rem;font-weight:700;flex:2 1 150px'; freshBtn.style.flex = '1 1 110px'; againBtn.style.flex = '1 1 100px';
  const pad = document.createElement('div');
  pad.setAttribute('role', 'group'); pad.setAttribute('aria-label', T('Push', 'Dorong'));
  pad.style.cssText = 'display:flex;gap:6px;flex:4 1 280px';
  const WAYS = [['←', -1, 0, T('Push to the left', 'Dorong ke kiri'), 'ArrowLeft'], ['↑', 0, -1, T('Push up', 'Dorong ke atas'), 'ArrowUp'], ['↓', 0, 1, T('Push down', 'Dorong ke bawah'), 'ArrowDown'], ['→', 1, 0, T('Push to the right', 'Dorong ke kanan'), 'ArrowRight']];
  for (const [sign, dx, dy, name] of WAYS) { const b = big(sign, () => pushTo(dx, dy), true); b.setAttribute('aria-label', name); b.title = name; b.style.cssText += 'min-height:54px;font-size:1.4rem;font-weight:700;flex:1 1 0;padding:0'; pad.append(b); }
  const holdB = big(T('Stop it', 'Hentikan'), hold, true); holdB.style.cssText += 'min-height:54px;font-size:1rem;flex:1.6 1 0'; pad.append(holdB);
  const onKey = (e) => { const w = WAYS.find((v) => v[4] === e.key); if (w) { e.preventDefault(); pushTo(w[1], w[2]); } };
  pad.addEventListener('keydown', onKey);
  buttons.append(mainBtn, freshBtn, pad, againBtn);
  // A tap on the picture: the hand presses, or pushes the thing from the place of the tap.
  const onTap = (e) => {
    if (state.part === 'shape') { begin(); return; }
    const { k } = table(), p = cv.at(e), dx = state.x - p.x / k, dy = state.y - p.y / k, d = Math.hypot(dx, dy);
    if (d > 0.8) pushTo(dx / d, dy / d);
  };
  cv.canvas.addEventListener('click', onTap);

  const partC = choice(T('What do you want to change?', 'Apa yang ingin kamu ubah?'), [['shape', T('The shape', 'Bentuknya')], ['motion', T('The motion', 'Geraknya')]], () => state.part, setPart);
  const shapeC = choice(T('Thing', 'Benda'), SHAPES.map((k) => [k, tr(NAMES[k]), true]), () => state.thing, setThing);
  const moveC = choice(T('Thing', 'Benda'), MOVERS.map((k) => [k, tr(NAMES[k]), true]), () => state.thing, setThing);
  const pushC = choice(T('How strong is the push?', 'Seberapa kuat dorongannya?'), [['gentle', T('Gentle', 'Pelan')], ['strong', T('Strong', 'Kuat')]], () => state.push, (v) => { if (PUSH[v]) { state.push = v; show(); } });
  registerParam('part', { get: () => state.part, set: (v) => { if (v === 'shape' || v === 'motion') setPart(v); }, initial: 'shape' });
  registerParam('thing', { get: () => state.thing, set: setThing, initial: 'ball' });
  registerParam('push', { get: () => state.push, set: (v) => { if (PUSH[v]) { state.push = v; show(); } }, initial: 'gentle' });
  const forceS = slider({ label: { en: 'Force of the hand', id: 'Gaya tangan' }, key: 'force', min: 10, max: 100, step: 10, value: state.force, format: (v) => `${v} N`, onInput: (v) => { state.force = v; dirty = true; } });
  const slowT = toggle({ label: { en: 'Slow motion', id: 'Gerak lambat' }, key: 'slow', value: false, onChange: (v) => { state.slow = v; } });
  ctrlPanel.append(partC.el, shapeC.el, moveC.el, forceS.el, pushC.el, slowT.el);

  const lab = labPanel({
    title: { en: 'What comes back?', id: 'Mana yang kembali?' },
    filename: 'forces-shape-motion-data.csv',
    columns: [
      { key: 'object', label: { en: 'Thing', id: 'Benda' } },
      // The unit stands in the cells: headings with a unit would make the table wider than a phone.
      { key: 'force', label: { en: 'Force', id: 'Gaya' }, format: (v) => (Number.isFinite(v) ? `${v} N` : v) },
      { key: 'before', label: { en: 'Before', id: 'Awal' }, format: (v) => `${v} mm` },
      { key: 'during', label: { en: 'During', id: 'Saat' }, format: (v) => `${v} mm` },
      { key: 'after', label: { en: 'After', id: 'Akhir' }, format: (v) => `${v} mm` },
    ],
    predict: { en: 'A hand presses on a drink can, a sponge, a tennis ball and a ball of clay with 60 N. It pulls a spring with 60 N. Then it lets go. Which of the five things are the same as before? Which stay changed? Write down your guess for each thing.', id: 'Tangan menekan kaleng minuman, spons, bola tenis, dan bola tanah liat dengan gaya 60 N. Tangan juga menarik pegas dengan gaya 60 N. Lalu tangan melepaskannya. Mana dari kelima benda itu yang kembali seperti semula? Mana yang tetap berubah? Tulis dugaanmu untuk setiap benda.' },
    procedure: [
      { en: 'Choose “The shape” and the drink can. Set the force to 60 N. Press “Push down” and wait. Then press “Let go” and record. Before, during and after are heights in millimetres (mm).', id: 'Pilih “Bentuknya” dan kaleng minuman. Atur gaya menjadi 60 N. Pakai tombol “Tekan ke bawah” dan tunggu. Setelah itu pakai “Lepaskan”, lalu catat. Di tabel, “Awal”, “Saat”, dan “Akhir” adalah tinggi benda sebelum, saat, dan sesudah ditekan, dalam milimeter (mm).' },
      { en: 'Do the same with the sponge, the tennis ball and the clay. Then pull the spring with 60 N. Here the ruler shows the length. Change only the thing. Record each time.', id: 'Lakukan hal yang sama dengan spons, bola tenis, dan tanah liat. Lalu tarik pegas dengan gaya 60 N. Di sini penggaris menunjukkan panjangnya. Ubah bendanya saja. Catat setiap kali.' },
      { en: 'Now change only the force. Take a new spring, pull it with 80 N and record. Take a new can, press it with 20 N and record.', id: 'Sekarang ubah gayanya saja. Ambil pegas baru, tarik dengan gaya 80 N, dan catat. Ambil kaleng baru, tekan dengan gaya 20 N, dan catat.' },
    ],
    graph: false,
    conclude: { en: 'When does a thing get its old shape back, and when does it stay changed? Compare “Before” and “After” in your table. Use two things and their numbers.', id: 'Kapan sebuah benda kembali ke bentuk semula, dan kapan benda itu tetap berubah? Bandingkan “Awal” dan “Akhir” di tabelmu. Pakai dua benda dan angkanya.' },
    sheetRows: 7,
    source: () => {
      if (state.part === 'motion') throw new Error(T('This lab measures the shape. Choose “The shape” first.', 'Lab ini mengukur bentuk benda. Pilih “Bentuknya” dulu.'));
      if (state.phase === 'press') throw new Error(isSpring() ? T('Press “Stop pulling” first.', 'Tekan “Berhenti menarik” dulu.') : T('Press “Let go” first.', 'Tekan “Lepaskan” dulu.'));
      const l = state.last;
      if (!l) throw new Error(isSpring() ? T('Pull the spring first.', 'Tarik pegasnya dulu.') : T(`Press the ${it()} first.`, `Tekan ${it()} dulu.`));
      return { object: T(...IT[l.thing]), force: l.force, before: Math.round(l.before), during: Math.round(l.during), after: Math.round(l.after) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Time
  let resizes = cv.resizes, seen = table();
  const animator = loop((dt) => {
    if (cv.resizes !== resizes) { // keep the thing at the same part of the table
      resizes = cv.resizes; dirty = true;
      const t = table(), a = t.w / seen.w, b = t.h / seen.h;
      state.x *= a; state.y *= b; for (const p of [...state.path, ...state.marks]) { p.x *= a; p.y *= b; } seen = t;
    }
    if (state.part === 'shape') stepShape(dt); else stepMotion(dt);
    if (!dirty) return;
    dirty = false;
    tell();
    draw();
  });
  fresh(); home(); show(); thumbs(); tell();
  animator.start();
  return () => { animator.stop(); cv.canvas.removeEventListener('click', onTap); pad.removeEventListener('keydown', onKey); cv.destroy(); };
}
