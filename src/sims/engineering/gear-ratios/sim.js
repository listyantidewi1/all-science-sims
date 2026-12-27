import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, slider, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { DRUM, LIFT, lifts, meshed, outline, ratioOf, turnsOf } from './model.js';
import weightUrl from './weight.webp'; // rendered with Blender for this sim

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const TAU = 2 * Math.PI;
const START = { teeth: [12, 24, 18], kg: 4, rpm: 30, motor: 1 };
const RISE = LIFT * TAU * DRUM; // cm from the ground to the top
const PULLEY = 2, COLUMN = 14, HEAVIEST = 40; // cm, cm, kg
const loadWidth = (kg) => 10.5 * Math.cbrt(kg / HEAVIEST); // cm: a load of 8 times the mass is twice as wide
const METAL = [[168, 180, 192], [214, 172, 88], [190, 122, 84]]; // steel, brass, copper

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), status = document.createElement('div');
  canvasWrap.style.position = 'relative';
  main.append(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 1.1 : 1.75) });
  cv.canvas.setAttribute('role', 'img');
  const state = { teeth: [...START.teeth], kg: START.kg, rpm: START.rpm, motor: START.motor, turn: 0, run: 'ready', dir: 1, shake: 0, numbers: false, smear: false };
  let dirty = true, shapes = null, view = null, wall = null, lowering = 0, byHand = false, frame = 1 / 60; // seconds from picture to picture, smoothed
  const top = () => LIFT * ratioOf(state.teeth); // turns of gear 1 until the load is at the top
  /** Do the teeth pass too fast to be followed? More than a third of a tooth per picture seems to stand still or run back. */
  const tooFast = (turnsPerSecond) => Math.abs(turnsPerSecond) * state.teeth[0] * frame > (state.smear ? 0.3 : 0.34);

  const weight = new Image();
  weight.onload = () => { dirty = true; };
  weight.src = weightUrl;

  // ---- Where everything is
  function layout() {
    const W = cv.width, H = cv.height, small = W < 560, [a, b, c] = state.teeth, sum = a + b + c, big = Math.max(a, b, c);
    const floor = H - (small ? 27 : 36), tag = small ? 40 : 48, pad = small ? 7 : 18;
    // pixels for 1 cm: everything has to fit, the row of gears, the biggest gear with its label, and the way of the load
    const k = Math.min((W - 2 * pad) / (sum + 2 + COLUMN), (floor - 6) / (1.45 * loadWidth(HEAVIEST) + RISE + 2 * PULLEY + 3.5), (floor - tag - 16) / (big + 2.5));
    const x0 = (W - k * (sum + 2 + COLUMN)) / 2 + k;
    const x = [x0 + (a / 2) * k, x0 + (a + b / 2) * k, x0 + (a + b + c / 2) * k];
    const y = Math.max(14 + (big / 2 + 1) * k, Math.min((floor - tag) / 2 + 6, floor - tag - (big / 2 + 1) * k - 4));
    const loadX = x0 + (sum + 1 + 8) * k;
    return { W, H, small, k, x, y, floor, big, loadX, pulley: { x: loadX - PULLEY * k, y: floor - (1.45 * loadWidth(HEAVIEST) + RISE + 1.5 + PULLEY) * k } };
  }
  function refit() {
    view = layout();
    shapes = state.teeth.map((n, i) => gearShape(n, i));
    wall = null;
    dirty = true;
  }

  /** The outline of a gear with the windows in its disc, as paths in cm, and the tooth that carries the mark. */
  function gearShape(teeth, i) {
    const floor = teeth / 2 - 1.25, hub = i === 2 ? 3.7 : 2.7, full = new Path2D(), disc = new Path2D(), holes = new Path2D();
    outline(teeth).forEach(([x, y], n) => (n ? full.lineTo(x, y) : full.moveTo(x, y)));
    full.closePath();
    disc.arc(0, 0, floor + 0.05, 0, TAU);
    const rim = floor - (teeth > 40 ? 2 : 1.5), wide = rim - hub, spokes = teeth > 40 ? 6 : 5;
    let markWide = 0.34;
    if (wide > 1.7) {
      for (let s = 0; s < spokes; s++) {
        const from = (TAU * (s + 0.5)) / spokes, half = Math.PI / spokes, bar = teeth > 40 ? 1.15 : 0.85, bend = Math.min(0.8, wide / 3);
        const at = (r, side, off) => [r * Math.cos(from + side * (half - bar / r) + off / r), r * Math.sin(from + side * (half - bar / r) + off / r)];
        holes.moveTo(...at(rim, -1, bend));
        holes.arc(0, 0, rim, from - half + (bar + bend) / rim, from + half - (bar + bend) / rim);
        holes.quadraticCurveTo(...at(rim, 1, 0), ...at(rim - bend, 1, 0));
        holes.lineTo(...at(hub + bend, 1, 0));
        holes.quadraticCurveTo(...at(hub, 1, 0), ...at(hub, 1, -bend * 0.7));
        holes.arc(0, 0, hub, from + half - (bar + bend * 0.7) / hub, from - half + (bar + bend * 0.7) / hub, true);
        holes.quadraticCurveTo(...at(hub, -1, 0), ...at(hub + bend, -1, 0));
        holes.lineTo(...at(rim - bend, -1, 0));
        holes.quadraticCurveTo(...at(rim, -1, 0), ...at(rim, -1, bend));
        holes.closePath();
      }
      markWide = 0.42;
    }
    full.addPath(holes);
    disc.addPath(holes);
    return { teeth, floor, hub, rim, full, disc, windows: wide > 1.7, markWide };
  }

  /** Angles of the three gears in radians, clockwise. Gear 1 starts with its mark at the top. */
  function angles(turn) {
    const a = -Math.PI / 2 + turn * TAU, b = meshed(a, state.teeth[0], state.teeth[1]);
    return [a, b, meshed(b, state.teeth[1], state.teeth[2])];
  }
  /** The mark of every gear sits on the tooth that is nearest to the top at the start. */
  const marks = () => angles(0).map((a, i) => { const step = TAU / state.teeth[i]; return Math.round((-Math.PI / 2 - a) / step) * step; });

  // ---- The picture
  function drawWall() {
    const { W, H, floor, k, x, y, pulley } = view, dpr = cv.canvas.width / W;
    wall = document.createElement('canvas');
    wall.width = cv.canvas.width; wall.height = cv.canvas.height;
    const c = wall.getContext('2d'), rnd = random(5);
    c.scale(dpr, dpr);
    planks(c, rnd, 0, 0, W, floor, Math.max(56, H / 6), ['#e3c79c', '#d3b083'], 'rgba(120,78,36,', 'rgba(255,240,210,');
    // the motor behind the board shows its plate and its cable
    const p = 5.1 * k;
    c.strokeStyle = 'rgba(30,20,10,0.25)'; c.lineWidth = Math.max(3, 0.8 * k);
    const cable = (dx, dy) => { c.beginPath(); c.moveTo(x[0] - p * 0.6 + dx, y + dy); c.bezierCurveTo(x[0] - p * 1.1 + dx, y + p * 2.2 + dy, x[0] - p * 0.2 + dx, floor - p + dy, x[0] - p * 0.75 + dx, floor + dy); c.stroke(); };
    cable(2, 3);
    c.strokeStyle = '#2b2f36'; c.lineWidth = Math.max(2, 0.55 * k); cable(0, 0);
    c.fillStyle = 'rgba(40,25,10,0.3)'; c.beginPath(); c.roundRect(x[0] - p + 0.3 * k, y - p + 0.5 * k, 2 * p, 2 * p, k); c.fill();
    const plate = c.createLinearGradient(x[0] - p, y - p, x[0] + p, y + p);
    plate.addColorStop(0, '#5b6470'); plate.addColorStop(1, '#343a43');
    c.fillStyle = plate; c.beginPath(); c.roundRect(x[0] - p, y - p, 2 * p, 2 * p, k); c.fill();
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) bolt(c, x[0] + sx * p * 0.8, y + sy * p * 0.8, 0.5 * k);
    // the arm that holds the pulley
    const w = 1.5 * k;
    c.fillStyle = 'rgba(40,25,10,0.28)'; c.fillRect(pulley.x - w / 2 + 0.3 * k, 0, w, pulley.y + 0.5 * k);
    const arm = c.createLinearGradient(pulley.x - w / 2, 0, pulley.x + w / 2, 0);
    arm.addColorStop(0, '#8f9aa5'); arm.addColorStop(0.35, '#cfd7de'); arm.addColorStop(1, '#717c88');
    c.fillStyle = arm; c.beginPath(); c.roundRect(pulley.x - w / 2, -9, w, pulley.y + 9 + w / 2, w / 2); c.fill();
    // the ground
    planks(c, rnd, 0, floor, W, H - floor, H, ['#9a6b3f', '#7a5230'], 'rgba(50,25,5,', 'rgba(255,215,160,');
    c.fillStyle = 'rgba(255,235,200,0.5)'; c.fillRect(0, floor, W, 1.5);
    const shade = c.createLinearGradient(0, floor - 16, 0, floor);
    shade.addColorStop(0, 'rgba(60,35,10,0)'); shade.addColorStop(1, 'rgba(60,35,10,0.28)');
    c.fillStyle = shade; c.fillRect(0, floor - 16, W, 16);
  }

  /** Brushed metal under a lamp: the bright and dark sectors stay where they are while the gear turns. */
  function brushed(ctx, angle, r, rgb) {
    const tone = (f) => `rgb(${rgb.map((v) => Math.round(Math.min(255, v * f + Math.max(0, f - 1) * 60))).join(',')})`;
    if (!ctx.createConicGradient) {
      const g = ctx.createLinearGradient(-r * Math.cos(angle + 0.8), r * Math.sin(angle + 0.8), r * Math.cos(angle + 0.8), -r * Math.sin(angle + 0.8));
      g.addColorStop(0, tone(1.25)); g.addColorStop(1, tone(0.75));
      return g;
    }
    const g = ctx.createConicGradient(-angle, 0, 0);
    for (let i = 0; i <= 24; i++) {
      const a = (TAU * i) / 24, two = Math.cos(2 * (a + 2.1)), one = Math.cos(a + 2.1); // light from the upper left
      g.addColorStop(i / 24, tone(0.93 + 0.17 * Math.sign(two) * Math.abs(two) ** 1.4 + 0.11 * one));
    }
    return g;
  }

  /** A gear in two parts: first the thick sides of all gears, then their faces, which touch exactly and never cover each other. */
  function drawGear(ctx, i, angle, mark, face) {
    const { k, x, y } = view, s = shapes[i], rgb = METAL[i];
    const dark = `rgb(${rgb.map((v) => Math.round(v * 0.42)).join(',')})`, bright = `rgb(${rgb.map((v) => Math.min(255, Math.round(v * 1.2 + 26))).join(',')})`;
    const put = (path, dx, dy, a, fill) => { ctx.save(); ctx.translate(x[i] + dx * k, y + dy * k); ctx.scale(k, k); ctx.rotate(a); ctx.fillStyle = typeof fill === 'function' ? fill(a) : fill; ctx.fill(path, 'evenodd'); ctx.restore(); };
    const metal = (a) => brushed(ctx, a, s.teeth / 2, rgb);
    const solid = (path, a) => { if (face) put(path, 0, 0, a, metal); else { put(path, 0.26, 0.34, a, dark); put(path, 0.13, 0.17, a, dark); put(path, -0.06, -0.08, a, bright); } };
    if (state.smear) { // the teeth pass faster than the screen can show
      const pitch = TAU / s.teeth;
      ctx.globalAlpha = 0.24;
      for (let n = 0; n < 6; n++) solid(s.full, angle + (pitch * n) / 6);
      ctx.globalAlpha = 1;
      solid(s.disc, angle);
    } else solid(s.full, angle);
    if (!face) return;

    ctx.save();
    ctx.translate(x[i], y); ctx.scale(k, k);
    const ring = (r, w, color) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke(); };
    ring(s.floor - 0.35, 0.12, 'rgba(0,0,0,0.28)'); ring(s.floor - 0.25, 0.08, 'rgba(255,255,255,0.45)');
    if (s.windows) { ring(s.rim + 0.3, 0.08, 'rgba(0,0,0,0.18)'); ring(s.hub - 0.3, 0.1, 'rgba(0,0,0,0.22)'); }
    // the painted mark, from the middle to one tooth
    ctx.rotate(angle + mark);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#7f1010'; ctx.lineWidth = s.markWide + 0.16; ctx.beginPath(); ctx.moveTo(1.4, 0); ctx.lineTo(s.teeth / 2 + 0.55, 0); ctx.stroke();
    ctx.strokeStyle = '#e02424'; ctx.lineWidth = s.markWide; ctx.stroke();
    ctx.rotate(-angle - mark);
    if (i === 2) { // the drum with the rope on it
      ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.arc(0.3, 0.45, 2.95, 0, TAU); ctx.fill();
      ctx.fillStyle = '#c9a26a'; ctx.beginPath(); ctx.arc(0, 0, 2.7, 0, TAU); ctx.fill();
      for (const r of [2.62, 2.3, 1.98]) { ring(r, 0.24, '#e8cf9c'); ring(r - 0.13, 0.05, 'rgba(90,55,20,0.6)'); }
      ctx.fillStyle = brushed(ctx, 0, 1.7, METAL[0]); ctx.beginPath(); ctx.arc(0, 0, 1.75, 0, TAU); ctx.fill();
      ring(1.75, 0.08, 'rgba(0,0,0,0.4)');
    } else {
      const r = Math.min(2.1, s.floor - 0.9);
      ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.beginPath(); ctx.arc(0.14, 0.2, r, 0, TAU); ctx.fill();
      ctx.fillStyle = brushed(ctx, 0, r, rgb.map((v) => Math.min(255, v * 1.08))); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
      ring(r, 0.08, 'rgba(0,0,0,0.35)');
    }
    ctx.restore();
    bolt(ctx, x[i], y, 1.05 * k, angle);
  }

  /** An arrow above a gear that says which way it turns. */
  function arrow(ctx, i, dir) {
    const { k, x, y } = view, r = (state.teeth[i] / 2 + 1) * k + 7, half = Math.min(0.6, 24 / r), end = -Math.PI / 2 + dir * half;
    const ex = x[i] + r * Math.cos(end), ey = y + r * Math.sin(end), t = end + (dir * Math.PI) / 2;
    for (const [color, w] of [['rgba(255,250,235,0.9)', 5.5], ['#1d2b45', 2.6]]) {
      ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.arc(x[i], y, r, -Math.PI / 2 - dir * half, end - (dir * 4) / r, dir < 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex + 5 * Math.cos(t), ey + 5 * Math.sin(t));
      ctx.lineTo(ex - 5 * Math.cos(t - 0.75), ey - 5 * Math.sin(t - 0.75)); ctx.lineTo(ex - 5 * Math.cos(t + 0.75), ey - 5 * Math.sin(t + 0.75)); ctx.closePath();
      if (w > 4) ctx.stroke(); ctx.fill();
    }
  }

  function drawRope(ctx, hookY) {
    const { k, x, y, pulley: p, loadX } = view, r1 = 2.62 * k, r2 = PULLEY * k;
    // from the lower side of the drum over the top of the pulley: a tangent that crosses the line between the two middles
    const dx = p.x - x[2], dy = p.y - y, d = Math.hypot(dx, dy), n = Math.atan2(dy, dx) + Math.acos((r1 + r2) / d);
    const from = [x[2] + r1 * Math.cos(n), y + r1 * Math.sin(n)], over = n + Math.PI;
    const path = new Path2D();
    path.moveTo(...from);
    path.lineTo(p.x + r2 * Math.cos(over), p.y + r2 * Math.sin(over));
    path.arc(p.x, p.y, r2, over, TAU);
    path.lineTo(loadX, hookY);
    const w = Math.max(2.4, 0.42 * k);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.save(); ctx.translate(0.35 * k, 0.55 * k); ctx.strokeStyle = 'rgba(40,25,10,0.25)'; ctx.lineWidth = w; ctx.stroke(path); ctx.restore();
    ctx.strokeStyle = '#7a5526'; ctx.lineWidth = w; ctx.stroke(path);
    ctx.strokeStyle = '#eccf95'; ctx.lineWidth = w * 0.62; ctx.stroke(path);
    ctx.strokeStyle = 'rgba(110,72,28,0.75)'; ctx.lineWidth = w * 0.62; ctx.lineCap = 'butt';
    ctx.setLineDash([w * 0.22, w * 0.6]); ctx.lineDashOffset = (state.turn / ratioOf(state.teeth)) * TAU * DRUM * k; ctx.stroke(path); ctx.setLineDash([]);
  }

  function drawPulley(ctx, turn) {
    const { k, pulley: p } = view, r = (PULLEY + 0.55) * k;
    ctx.fillStyle = 'rgba(40,25,10,0.28)'; ctx.beginPath(); ctx.arc(p.x + 0.3 * k, p.y + 0.5 * k, r, 0, TAU); ctx.fill();
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.fillStyle = '#4b5563'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fill();
    ctx.fillStyle = brushed(ctx, 0, r, METAL[0]); ctx.beginPath(); ctx.arc(0, 0, r - 0.12 * k, 0, TAU); ctx.fill();
    ctx.rotate((-turn * TAU * DRUM) / PULLEY);
    ctx.fillStyle = '#5b6470';
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(1.15 * k * Math.cos((i * TAU) / 4), 1.15 * k * Math.sin((i * TAU) / 4), 0.36 * k, 0, TAU); ctx.fill(); }
    ctx.restore();
  }

  function tag(ctx, x, y, lines, size) { // a paper label
    ctx.textAlign = 'center';
    const w = Math.max(...lines.map((s, n) => { ctx.font = `${n ? 500 : 700} ${size}px ${FONT}`; return ctx.measureText(s).width; })) + 12, h = lines.length * (size + 3) + 5;
    ctx.fillStyle = 'rgba(60,35,10,0.3)'; ctx.beginPath(); ctx.roundRect(x - w / 2 + 1, y + 2, w, h, 4); ctx.fill();
    ctx.fillStyle = '#fffdf5'; ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h, 4); ctx.fill();
    ctx.fillStyle = '#1f2937';
    lines.forEach((s, n) => { ctx.font = `${n ? 500 : 700} ${size}px ${FONT}`; ctx.fillText(s, x, y + (n + 1) * (size + 3) - 1); });
    return w;
  }

  function draw() {
    const ctx = cv.ctx, { W, H, small, k, x, y, floor, big, loadX } = view;
    if (!wall) drawWall();
    ctx.drawImage(wall, 0, 0, W, H);
    const wiggle = state.shake > 0 ? 0.012 * Math.sin(state.shake * 34) * Math.min(1, state.shake * 2) : 0, turn = state.turn + Math.abs(wiggle);
    const a = angles(turn), m = marks();
    // shadows on the wall first, so that no gear throws one onto its neighbour's teeth
    for (let i = 0; i < 3; i++) {
      ctx.save(); ctx.translate(x[i] + 0.55 * k, y + 0.9 * k); ctx.scale(k, k); ctx.rotate(a[i]);
      ctx.fillStyle = 'rgba(50,30,10,0.26)'; ctx.fill(state.smear ? shapes[i].disc : shapes[i].full, 'evenodd'); ctx.restore();
    }
    for (const face of [false, true]) for (let i = 0; i < 3; i++) drawGear(ctx, i, a[i], m[i], face);
    if (state.turn > 0) for (let i = 0; i < 3; i++) arrow(ctx, i, i === 1 ? -state.dir : state.dir);

    // the load
    const up = state.turn / ratioOf(state.teeth), w = loadWidth(state.kg) * k, h = 1.5 * w, bottom = floor + 0.02 * w - up * TAU * DRUM * k, hookY = bottom - 0.945 * h;
    const near = Math.max(0, 1 - (floor - bottom) / (12 * k));
    ctx.fillStyle = `rgba(40,20,5,${(0.12 + 0.3 * near).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(loadX + 0.03 * w, floor + 0.012 * w, w * 0.52, Math.max(2, w * 0.055), 0, 0, TAU); ctx.fill();
    drawPulley(ctx, up);
    drawRope(ctx, hookY);
    bolt(ctx, view.pulley.x, view.pulley.y, 0.62 * k);
    if (weight.complete && weight.naturalWidth) ctx.drawImage(weight, loadX - w / 2, bottom - h, w, h);
    else {
      ctx.strokeStyle = '#4b5563'; ctx.lineWidth = Math.max(2, w * 0.05); ctx.beginPath(); ctx.arc(loadX, bottom - 0.86 * h, 0.075 * h, 0, TAU); ctx.moveTo(loadX, bottom - 0.785 * h); ctx.lineTo(loadX, bottom - 0.65 * h); ctx.stroke();
      ctx.fillStyle = '#2b2f36'; ctx.beginPath(); ctx.roundRect(loadX - w / 2, bottom - 0.68 * h, w, 0.68 * h, w * 0.12); ctx.fill();
      ctx.fillStyle = '#c39a3a'; ctx.fillRect(loadX - w / 2, bottom - 0.38 * h, w, 0.08 * h);
    }

    // labels: under the gears, moved apart where the gears are small
    const size = small ? 11 : 13;
    ctx.font = `700 ${size}px ${FONT}`;
    const words = state.teeth.map((n, i) => [T(`Gear ${i + 1}`, `Roda gigi ${i + 1}`), T(`${n} teeth`, `${n} gigi`)]);
    const wide = words.map((l) => Math.max(...l.map((s) => ctx.measureText(s).width)) + 12), at = [...x], ty = Math.min(y + (big / 2 + 1) * k + (small ? 7 : 12), floor - 2 * (size + 3) - 10);
    for (let n = 0; n < 30; n++) for (let i = 0; i < 2; i++) { const miss = (wide[i] + wide[i + 1]) / 2 + 4 - (at[i + 1] - at[i]); if (miss > 0) { at[i] -= miss / 2; at[i + 1] += miss / 2; } }
    // inside the picture on the left, and beside the way of the load on the right
    const shift = Math.max(0, wide[0] / 2 + 3 - at[0]);
    for (let i = 0; i < 3; i++) at[i] += shift;
    const meets = possible() || ty + 2 * (size + 3) + 5 > floor - h; // a load that cannot rise only has its rope up there
    at[2] = Math.min(at[2], loadX - (meets ? w / 2 : 0.3 * k) - wide[2] / 2 - 5);
    for (const i of [1, 0]) at[i] = Math.min(at[i], at[i + 1] - (wide[i] + wide[i + 1]) / 2 - 4);
    for (let i = 0; i < 3; i++) {
      const from = y + (state.teeth[i] / 2 + 1.2) * k;
      if (ty - from > 10 || Math.abs(at[i] - x[i]) > 12) { ctx.strokeStyle = 'rgba(31,41,55,0.75)'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(x[i], Math.min(from, ty)); ctx.lineTo(at[i], ty); ctx.stroke(); }
    }
    words.forEach((l, i) => tag(ctx, at[i], ty, l, size));
    const kgW = 60;
    tag(ctx, Math.min(loadX, W - kgW / 2), floor + (small ? 4 : 8), [`${num(state.kg)} kg`], size);
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  status.style.cssText = 'display:grid;gap:var(--space-3)';
  const message = document.createElement('div'), note = document.createElement('div'), sums = document.createElement('div'), table = document.createElement('table');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:2.9em';
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  sums.style.cssText = 'font-size:var(--type-sm);font-variant-numeric:tabular-nums;display:grid;gap:4px';
  note.textContent = T(
    'You can also turn gear 1 yourself: drag it round. Your hand is just as strong as the motor. The load rises 31 cm; then gear 3 has turned 2 times. The motor sits behind the wall. Torque means turning force; its unit is the newton metre (N·m). Friction and the weight of the rope are left out. The loads are drawn smaller than real iron weights.',
    'Kamu juga bisa memutar roda gigi 1 sendiri: seret melingkar. Tanganmu sama kuatnya dengan motor. Beban naik 31 cm; saat itu roda gigi 3 sudah berputar 2 kali. Motornya ada di balik dinding. Torsi adalah gaya putar; satuannya newton meter (N·m). Gesekan dan berat tali diabaikan. Beban digambar lebih kecil daripada anak timbangan besi yang sebenarnya.');
  table.style.cssText = 'width:100%;table-layout:fixed;border-collapse:collapse;font-size:var(--type-sm);font-variant-numeric:tabular-nums';
  const cells = {};
  const line = (key, name, head = false) => {
    const tr = table.insertRow();
    for (let i = 0; i < 4; i++) {
      const c = document.createElement(i && !head ? 'td' : 'th');
      c.style.cssText = `text-align:left;padding:5px 6px 5px 0;border-bottom:1px solid var(--color-border);vertical-align:top;font-weight:${head ? 700 : 400};overflow-wrap:break-word`;
      c.style.width = i ? '25.4%' : '23.8%';
      c.textContent = i ? '' : name;
      tr.append(c);
    }
    cells[key] = { row: tr, put: (list) => list.forEach((s, i) => { const c = tr.cells[i + 1]; if (c.textContent !== s) c.textContent = s; }) };
  };
  line('name', '', true);
  line('teeth', T('Teeth', 'Jumlah gigi'));
  line('turns', T('Turns so far', 'Putaran sejauh ini'));
  line('way', T('Direction', 'Arah putaran'));
  line('speed', T('Speed when turning (rpm)', 'Kecepatan saat berputar (rpm)'));
  line('torque', T('Greatest torque (N·m)', 'Torsi terbesar (N·m)'));
  line('product', T('Speed × torque', 'Kecepatan × torsi'));
  cells.name.put([1, 2, 3].map((n) => T(`Gear ${n}`, `Roda gigi ${n}`)));

  const SAY = {
    ready: () => T(`The load of ${state.kg} kg stands on the ground. Press “Start the motor”.`, `Beban ${state.kg} kg berada di lantai. Tekan “Nyalakan motor”.`),
    run: () => T('The motor turns gear 1, and the load goes up.', 'Motor memutar roda gigi 1, dan beban naik.') + (state.smear ? T(' The teeth pass too fast to be seen. Choose a slower motor to watch them.', ' Gigi-giginya lewat terlalu cepat untuk dilihat. Pilih motor yang lebih lambat untuk mengamatinya.') : top() / state.rpm > 1 / 3 ? T(' This takes a while. A faster motor saves time.', ' Ini agak lama. Motor yang lebih cepat menghemat waktu.') : ''),
    stop: () => (drag.isDragging() ? T('You turn gear 1 by hand.', 'Kamu memutar roda gigi 1 dengan tangan.') : T('Nothing turns now. A brake holds the load.', 'Sekarang tidak ada yang berputar. Rem menahan beban.')),
    try: () => (byHand ? T('You pull as hard as you can …', 'Kamu menarik sekuat tenaga …') : T('The motor pulls as hard as it can …', 'Motor menarik sekuat tenaga …')),
    stuck: () => (byHand ? T(`The gears do not turn. ${state.kg} kg is too heavy for your hand with these gears.`, `Roda giginya tidak berputar. ${state.kg} kg terlalu berat untuk tanganmu dengan roda gigi ini.`)
      : T(`The gears do not turn. ${state.kg} kg is too heavy for this motor with these gears.`, `Roda giginya tidak berputar. ${state.kg} kg terlalu berat untuk motor ini dengan roda gigi ini.`)),
    top: () => T(`The load of ${state.kg} kg is at the top. Gear 1 has turned ${num(top(), 2)} times.`, `Beban ${state.kg} kg sudah di atas. Roda gigi 1 sudah berputar ${num(top(), 2)} kali.`),
    down: () => T('The load goes down.', 'Beban turun.'),
  };
  let told = '';
  function tell() {
    const [a, b, c] = state.teeth, turns = turnsOf(state.teeth, state.turn).map(Math.abs), moved = state.turn > 0;
    cells.teeth.put([a, b, c].map(String));
    cells.turns.put(turns.map((n) => num(n, 2)));
    const cw = T('clockwise ↻', 'searah jarum jam ↻'), ccw = T('counter-clockwise ↺', 'berlawanan arah jarum jam ↺');
    cells.way.put([1, -1, 1].map((d) => (moved ? (d * state.dir > 0 ? cw : ccw) : '–')));
    for (const key of ['speed', 'torque', 'product']) cells[key].row.hidden = !state.numbers;
    sums.hidden = !state.numbers;
    if (state.numbers) {
      const speeds = [a, b, c].map((n) => (state.rpm * a) / n), torques = [a, b, c].map((n) => (state.motor * n) / a), r = num(ratioOf(state.teeth), 2);
      cells.speed.put(speeds.map((v) => num(v, 2)));
      cells.torque.put(torques.map((v) => num(v, 2)));
      cells.product.put(speeds.map(() => num(state.rpm * state.motor, 2)));
      const text = [
        T(`Ratio = teeth of gear 3 ÷ teeth of gear 1 = ${c} ÷ ${a} =\u00a0${r}`, `Rasio = gigi roda 3 ÷ gigi roda 1 = ${c} ÷ ${a} =\u00a0${r}`),
        T(`Speed of gear 1 ÷ speed of gear 3 = ${num(speeds[0], 2)} ÷ ${num(speeds[2], 2)} =\u00a0${r}`, `Kecepatan roda 1 ÷ kecepatan roda 3 = ${num(speeds[0], 2)} ÷ ${num(speeds[2], 2)} =\u00a0${r}`),
        T(`Torque of gear 3 ÷ torque of gear 1 = ${num(torques[2], 2)} ÷ ${num(torques[0], 2)} =\u00a0${r}`, `Torsi roda 3 ÷ torsi roda 1 = ${num(torques[2], 2)} ÷ ${num(torques[0], 2)} =\u00a0${r}`),
        T('rpm means turns per minute.', 'rpm berarti putaran per menit.'),
      ];
      if (sums.dataset.text !== text.join()) { sums.dataset.text = text.join(); sums.replaceChildren(...text.map((s, i) => { const p = document.createElement('div'); p.textContent = s; if (i === 0) p.style.fontWeight = '600'; if (i === 3) p.style.color = 'var(--color-muted)'; return p; })); }
    }
    const say = SAY[state.run]();
    if (message.textContent !== say) message.textContent = say;
    const label = T(`Three gears on a wall, in a row. Gear 1 sits on a motor and has ${a} teeth, gear 2 has ${b}, gear 3 has ${c}. Neighbours touch with their teeth. Gear 3 carries a drum with a rope that runs over a pulley to a load of ${state.kg} kg. ${say}`,
      `Tiga roda gigi berjajar di dinding. Roda gigi 1 terpasang pada motor dan bergigi ${a}, roda gigi 2 bergigi ${b}, roda gigi 3 bergigi ${c}. Gigi roda yang bersebelahan saling mengait. Pada roda gigi 3 ada gulungan tali; talinya melewati katrol ke beban ${state.kg} kg. ${say}`);
    if (told !== label) { told = label; cv.canvas.setAttribute('aria-label', label); }
    const text = state.run === 'run' ? STOP : state.run === 'top' ? LOWER : GO;
    if (goB.text !== text) { goB.text = text; goB.label = text; }
  }

  // ---- What happens
  const possible = () => lifts(state.teeth, state.motor, state.kg);
  /** Back to the ground, because something was changed. */
  function ground() { state.turn = 0; state.run = 'ready'; state.dir = 1; state.shake = 0; state.smear = false; lowering = 0; dirty = true; }
  function go() {
    byHand = false;
    if (state.run === 'run') { state.run = 'stop'; state.smear = false; } else if (state.run === 'top') { state.run = 'down'; lowering = state.turn; } else if (possible()) { state.run = 'run'; state.dir = 1; } else { state.run = 'try'; state.shake = 1; }
    dirty = true;
  }
  let grip = 0, fresh = false; // `fresh`: the hand has just taken hold of the gear
  /** Turn gear 1 by a part of a turn, by hand. */
  function hand(by) {
    if (!by || state.run === 'down') return;
    if (!possible()) { if (state.run !== 'try' && (state.run !== 'stuck' || fresh)) { state.run = 'try'; state.shake = 1; byHand = true; dirty = true; } fresh = false; return; }
    const to = Math.max(0, Math.min(top(), state.turn + by));
    if (to !== state.turn) state.dir = Math.sign(to - state.turn);
    state.turn = to;
    state.smear = false;
    state.run = to >= top() ? 'top' : to <= 0 ? 'ready' : 'stop';
    dirty = true;
  }

  const angleAt = (px, py) => Math.atan2(py - view.y, px - view.x[0]);
  const reach = () => Math.max(26, (state.teeth[0] / 2 + 1) * view.k);
  const drag = dragHandle(cv.canvas, {
    hitTest: (px, py) => (view && Math.hypot(px - view.x[0], py - view.y) < reach() ? 'gear' : null),
    onStart: (id, px, py) => { grip = angleAt(px, py); fresh = true; },
    onDrag: (id, px, py) => {
      const now = angleAt(px, py), by = Math.atan2(Math.sin(now - grip), Math.cos(now - grip));
      grip = now;
      hand(by / TAU);
    },
    onEnd: () => { dirty = true; },
    // the keyboard holds the gear at its upper right edge: right and down turn it clockwise
    handles: () => (view ? [{ id: 'gear', x: view.x[0] + reach() * 0.6, y: view.y - reach() * 0.6, label: T('Gear 1. Right arrow: turn it clockwise. Left arrow: turn it back.', 'Roda gigi 1. Panah kanan: putar searah jarum jam. Panah kiri: putar balik.') }] : []),
    keyStep: 10,
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // ---- Controls
  const GO = { en: 'Start the motor', id: 'Nyalakan motor' }, STOP = { en: 'Stop the motor', id: 'Matikan motor' }, LOWER = { en: 'Lower the load', id: 'Turunkan beban' };
  const goB = button({ label: GO, primary: true, onClick: go });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    Object.assign(state, { teeth: [...START.teeth], kg: START.kg, rpm: START.rpm, motor: START.motor, numbers: false });
    loadS.value = START.kg; speedS.value = START.rpm; motorS.value = START.motor; numbersT.value = false;
    gearS.forEach((s, i) => { s.value = START.teeth[i]; });
    ground(); refit();
  } });
  for (const b of [goB, againB]) b.el.style.minHeight = '44px';
  const loadS = slider({ label: { en: 'Load', id: 'Beban' }, key: 'load', min: 1, max: HEAVIEST, step: 1, value: START.kg, format: (v) => `${v} kg`, onInput: (v) => { state.kg = v; ground(); } });
  const gearS = [
    { en: 'Gear 1, on the motor', id: 'Roda gigi 1, pada motor' }, { en: 'Gear 2, in the middle', id: 'Roda gigi 2, di tengah' }, { en: 'Gear 3, with the rope', id: 'Roda gigi 3, dengan gulungan tali' },
  ].map((label, i) => slider({ label, key: `gear-${i + 1}-teeth`, min: 8, max: 60, step: 1, value: START.teeth[i], format: (v) => T(`${v} teeth`, `${v} gigi`), onInput: (v) => { state.teeth[i] = v; ground(); refit(); } }));
  const speedS = slider({ label: { en: 'Motor speed (turns per minute)', id: 'Kecepatan motor (putaran per menit)' }, key: 'input-speed-rpm', min: 10, max: 90, step: 1, value: START.rpm, format: (v) => `${v} rpm`, onInput: (v) => { state.rpm = v; dirty = true; } });
  const motorS = slider({ label: { en: 'Motor strength (torque)', id: 'Kekuatan motor (torsi)' }, key: 'input-torque-n-m', min: 0.5, max: 3, step: 0.5, value: START.motor, format: (v) => `${num(v, 1)} N·m`, onInput: (v) => { state.motor = v; ground(); } });
  const numbersT = toggle({ label: { en: 'Show ratio, speed and torque', id: 'Tampilkan rasio, kecepatan, dan torsi' }, key: 'numbers', value: false, onChange: (v) => { state.numbers = v; dirty = true; } });
  const buttons = row(goB, againB), numbersR = row(numbersT);

  const lab = labPanel({
    title: { en: 'Lab: more teeth on gear 3', id: 'Lab: lebih banyak gigi pada roda gigi 3' },
    filename: 'gear-ratios-lab.csv',
    sheetRows: 5,
    graph: { x: 'turns', y: 'load' },
    predict: {
      en: 'A motor turns gear 1. Gear 3 winds up the rope with the load. You swap gear 3: 36 teeth instead of 12. How many turns does the motor need now to lift the load: fewer, just as many, or more? Can it lift a heavier load? Guess how many times as much.',
      id: 'Motor memutar roda gigi 1. Roda gigi 3 menggulung tali yang mengangkat beban. Kamu mengganti roda gigi 3: 36 gigi, bukan lagi 12. Berapa putaran motor yang diperlukan sekarang: lebih sedikit, sama, atau lebih banyak? Bisakah motor mengangkat beban lebih berat? Tebak berapa kali lipat.',
    },
    procedure: [
      { en: 'Press Start again. Set gear 3 to 12 teeth. Look for the heaviest load that the motor can lift: change the load and press “Start the motor”. When this load is at the top, press Record.', id: 'Tekan Mulai lagi. Atur roda gigi 3 ke 12 gigi. Cari beban terberat yang bisa diangkat motor: ubah beban dan tekan “Nyalakan motor”. Saat beban itu sudah di atas, tekan Catat.' },
      { en: 'Do the same with 24, 36 and 48 teeth on gear 3.', id: 'Lakukan hal yang sama dengan 24, 36, dan 48 gigi pada roda gigi 3.' },
      { en: 'Try 12–48–36. Put this row beside 12–24–36. Only the middle gear changed. Compare the motor turns and the heaviest load.', id: 'Coba 12–48–36. Sandingkan baris ini dengan 12–24–36. Hanya roda gigi tengah yang berubah. Bandingkan putaran motor dan beban terberatnya.' },
      { en: 'For every row, work out teeth of gear 3 ÷ teeth of gear 1. Compare it with motor turns and load.', id: 'Di setiap baris, hitung gigi roda 3 ÷ gigi roda 1. Bandingkan dengan putaran motor dan beban.' },
      { en: 'Tick “Show ratio, speed and torque” and check your result.', id: 'Centang “Tampilkan rasio, kecepatan, dan torsi” dan periksa hasilmu.' },
    ],
    columns: [
      { key: 'gears', label: { en: 'Teeth 1–2–3', id: 'Gigi 1–2–3' } },
      { key: 'turns', label: { en: 'Turns', id: 'Putaran' }, format: (v) => num(v, 2) },
      { key: 'load', label: { en: 'Load (kg)', id: 'Beban (kg)' } },
    ],
    conclude: {
      en: 'What do you gain when gear 3 gets more teeth, and what do you pay for it? What does gear 2 change? Name the rows that show it.',
      id: 'Apa untungnya jika gigi roda gigi 3 lebih banyak, dan apa ruginya? Apa yang diubah oleh roda gigi 2? Sebutkan baris yang menunjukkannya.',
    },
    // long dashes between the teeth: a spreadsheet would read 12-24-12 as a date
    source: () => {
      if (state.run === 'try' || state.run === 'stuck') throw new Error(T('This load is too heavy. Take a lighter one.', 'Beban ini terlalu berat. Pilih yang lebih ringan.'));
      if (state.run !== 'top') throw new Error(T('First lift the load to the top.', 'Angkat dulu beban sampai ke atas.'));
      return { gears: state.teeth.join('–'), turns: Math.round(state.turn * 100) / 100, load: state.kg };
    },
  });
  // Rows of an older version kept the teeth in three columns.
  const rows = lab.getRows();
  if (rows.some((r) => !r.gears && r.T1)) lab.setRows(rows.map((r) => (r.gears || !r.T1 ? r : { ...r, gears: [r.T1, r.T2, r.T3].join('–') })));

  main.append(status);
  ctrlPanel.append(loadS.el, ...gearS.map((s) => s.el), speedS.el, motorS.el, numbersR, lab.el);
  /** In one column (phone, tablet) everything that changes the picture stands right under it, the table and the notes at the end. */
  let stacked = null;
  function arrange() {
    const one = window.innerWidth < 1024 || document.body.classList.contains('is-embed');
    if (one === stacked) return;
    stacked = one;
    status.style.padding = one ? '0' : 'var(--space-3) var(--space-4)';
    message.style.minHeight = one ? '2.9em' : '1.5em';
    const settings = [loadS.el, gearS[2].el, gearS[0].el, gearS[1].el, speedS.el, motorS.el, numbersR];
    if (one) { ctrlPanel.prepend(message, buttons, ...settings, status); status.append(table, sums, note); } else {
      ctrlPanel.prepend(loadS.el, ...gearS.map((s) => s.el), speedS.el, motorS.el, numbersR);
      status.append(buttons, message, table, sums, note);
      main.append(status);
    }
  }
  arrange();

  // ---- Every frame
  let seen = -1;
  const animator = loop((dt) => {
    arrange();
    if (cv.width < 20) return;
    if (dt > 0) frame += (Math.min(dt, 0.1) - frame) * 0.1;
    if (seen !== cv.resizes) { seen = cv.resizes; refit(); }
    if (state.run === 'run') {
      const by = (state.rpm / 60) * dt, end = top();
      state.smear = tooFast(state.rpm / 60);
      state.turn = Math.min(end, state.turn + by);
      if (state.turn >= end) { state.run = 'top'; state.smear = false; }
      dirty = true;
    } else if (state.run === 'down') {
      state.turn = Math.max(0, state.turn - lowering * dt / 0.8);
      state.dir = -1;
      state.smear = tooFast(lowering / 0.8);
      if (state.turn <= 0) ground();
      dirty = true;
    } else if (state.run === 'try') {
      state.shake -= dt / 0.9;
      if (state.shake <= 0) { state.shake = 0; state.run = 'stuck'; }
      dirty = true;
    }
    if (!dirty) return;
    dirty = false;
    draw();
    tell();
  });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}

/** A hexagon bolt. */
function bolt(ctx, x, y, r, angle = 0.4) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.35)'; ctx.beginPath(); ctx.arc(r * 0.12, r * 0.2, r * 1.04, 0, TAU); ctx.fill();
  const g = ctx.createLinearGradient(-r, -r, r, r);
  g.addColorStop(0, '#f3f6f8'); g.addColorStop(0.5, '#b4bec8'); g.addColorStop(1, '#6f7a86');
  ctx.fillStyle = g; ctx.strokeStyle = 'rgba(30,35,45,0.7)'; ctx.lineWidth = Math.max(0.6, r * 0.09);
  ctx.rotate(angle);
  ctx.beginPath(); for (let i = 0; i < 6; i++) ctx.lineTo(r * Math.cos((i * TAU) / 6), r * Math.sin((i * TAU) / 6)); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, TAU); ctx.fill();
  ctx.restore();
}

/** Wooden boards from left to right with their grain. */
function planks(c, rnd, x, y, w, h, high, [from, to], dark, light) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
  const base = c.createLinearGradient(x, y, x + w, y + h);
  base.addColorStop(0, from); base.addColorStop(1, to);
  c.fillStyle = base; c.fillRect(x, y, w, h);
  for (let top = y; top < y + h; top += high) {
    c.fillStyle = `${dark}${(0.02 + 0.09 * rnd()).toFixed(3)})`; c.fillRect(x, top, w, high);
    for (let i = 0; i < 34; i++) {
      const gy = top + rnd() * high, bend = (rnd() - 0.5) * 9, a = x + rnd() * w * 0.8 - w * 0.2, len = w * (0.25 + rnd());
      c.strokeStyle = rnd() < 0.6 ? `${dark}${(0.05 + 0.11 * rnd()).toFixed(3)})` : `${light}${(0.08 + 0.14 * rnd()).toFixed(3)})`;
      c.lineWidth = 0.5 + rnd() * 1.3;
      c.beginPath(); c.moveTo(a, gy); c.bezierCurveTo(a + len / 3, gy + bend, a + (2 * len) / 3, gy - bend, a + len, gy + bend / 2); c.stroke();
    }
    if (top > y) { c.fillStyle = `${dark}0.55)`; c.fillRect(x, top - 0.7, w, 1.3); c.fillStyle = `${light}0.5)`; c.fillRect(x, top + 0.8, w, 0.8); }
  }
  c.restore();
}
function random(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; }
