import { createCanvas, loop } from '../../../lib/canvas.js';
import { toggle } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { FLOORS, PUSH_WAY, RAMP_WAY, RAMPS, PUSHES, grip, motion, startSpeed } from './model.js';
// Rendered with Blender for this sim, all with one camera: from the side, 22 degrees from above.
import carPic from './car.webp';
import hubPic from './hub.webp';
import handPic from './hand.webp';
import ramp1Pic from './ramp1.webp';
import ramp2Pic from './ramp2.webp';
import carpetPic from './carpet.webp';
import tilesPic from './tiles.webp';
import sandPic from './sand.webp';
import woodPic from './wood.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const PUSH = '#15803d', RUB = '#c81e1e'; // the two forces; each arrow also has its name beside it
const UP = Math.cos((22 * Math.PI) / 180), DEEP = Math.sin((22 * Math.PI) / 180); // how height and depth look in the picture

// All lengths in the picture are in cm. The car drives to the right; 0 is the line where the hand lets go.
const CAR = { nose: 6.2, tail: 6.2, axle: 3.55, wheel: 1.35, near: 2.85 };
const BACK = 16 * DEEP, FRONT = -30 * DEEP; // the floor, from the wall to the front edge of the picture
const STRIP = { top: -4.3, bottom: -7.4 }; // the measuring strip on the floor
const TILE = 20; // cm: one floor tile
const TRACK = 180; // cm that the small picture of the whole floor shows
const FAR = 2000; // cm: without friction the picture stops here
// Each floor picture repeats after so many cm. `plain` is drawn until the picture is there, and if it fails.
const LOOK = {
  carpet: { pic: carpetPic, period: 48, plain: '#5f7f72' },
  tiles: { pic: tilesPic, period: 80, plain: '#d6cfc4' },
  sand: { pic: sandPic, period: 90, plain: '#dcbd8b' },
  wood: { pic: woodPic, period: 120, plain: '#b98659' },
  none: { plain: '#1a2747' },
};
const FLOOR_NAMES = { carpet: { en: 'Carpet', id: 'Karpet' }, tiles: { en: 'Tiles', id: 'Ubin' }, sand: { en: 'Sand', id: 'Pasir' }, wood: { en: 'Wood', id: 'Kayu' }, none: { en: 'No friction', id: 'Tanpa gesekan' } };
const START_NAMES = { small: { en: 'Small push', id: 'Dorongan kecil' }, medium: { en: 'Medium push', id: 'Dorongan sedang' }, big: { en: 'Big push', id: 'Dorongan besar' }, book1: { en: 'Ramp, 1 book', id: 'Papan, 1 buku' }, book2: { en: 'Ramp, 2 books', id: 'Papan, 2 buku' } };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  canvasWrap.style.position = 'relative';
  const words = document.createElement('div');
  words.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4) var(--space-4);justify-items:center;text-align:center';
  const reading = document.createElement('div');
  reading.style.cssText = 'font-size:2.1rem;line-height:1.2;font-weight:800;font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'text-wrap:balance;font-size:1.05rem;line-height:1.4;min-height:2.8em;display:grid;align-content:center';
  const key = document.createElement('div');
  key.style.cssText = 'color:var(--color-muted);font-size:var(--type-sm);min-height:1.5em';
  const push = document.createElement('div'); // right under the picture, so that the eyes can stay on the car
  push.style.cssText = 'display:flex;gap:var(--space-3);width:100%;max-width:440px;margin-bottom:4px';
  words.append(push, reading, message, key);
  main.append(canvasWrap, words);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const state = {
    floor: 'tiles', start: 'medium', taped: false,
    phase: 'ready', // ready → back (the picture goes back to the start) → lift → push or ramp → go → stopped · away (no friction) · stays (on the ramp)
    t: 0, x: 0, v: 0, // seconds in this phase; the front of the car (cm from the line); its speed (cm/s)
    turn: 0, spin: 0, // how far the wheels have turned, and how fast they turn (radians)
    hand: 0, // 0: at the car … 1: gone
    cam: 0, dots: [], stops: [],
    arrows: true, trail: false, slow: false,
  };
  let dirty = true;
  const onRamp = () => state.start in RAMPS;
  const moving = () => ['back', 'lift', 'push', 'ramp', 'go'].includes(state.phase);
  const homeX = () => -100 * (onRamp() ? RAMP_WAY : PUSH_WAY);

  const wide = () => Math.max(160, canvasWrap.clientWidth || view?.W || 600);
  let view = null;
  view = layout(wide());
  canvasWrap.style.height = `${view.H}px`;
  const cv = createCanvas(canvasWrap);
  cv.canvas.setAttribute('role', 'img');
  const pics = {};
  for (const [name, src] of Object.entries({ car: carPic, hub: hubPic, hand: handPic, book1: ramp1Pic, book2: ramp2Pic, carpet: carpetPic, tiles: tilesPic, sand: sandPic, wood: woodPic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src;
  }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 560, k = narrow ? W / 52 : clamp(W / 78, 7, 12), wall = Math.round((narrow ? 14.6 : 14) * k), floor = Math.round((BACK - FRONT) * k), map = 76;
    return { W, narrow, k, span: W / k, wall, zero: wall + BACK * k, floorEnd: wall + floor, map, H: wall + floor + map };
  }
  const X = (cm) => (cm - state.cam) * view.k;
  const Y = (cm) => view.zero - cm * view.k; // cm above the ground under the middle of the car, as seen in the picture
  const home = () => (onRamp() ? -46.5 : view.narrow ? -37 : -44);
  const camera = () => Math.max(home(), state.x - 0.64 * view.span);
  function relayout() {
    view = layout(wide());
    canvasWrap.style.height = `${view.H}px`;
    state.cam = camera();
    dirty = true;
  }

  // ---- The room
  function drawWall(ctx) {
    const { W, wall, k } = view, each = (period, draw) => { for (let n = Math.floor(state.cam / period); n * period < state.cam + view.span; n++) draw(X(n * period), n); };
    const shade = ctx.createLinearGradient(0, 0, 0, wall);
    if (state.floor === 'none') { // a floor that does not exist looks like one
      shade.addColorStop(0, '#0b1220'); shade.addColorStop(1, '#1b2b52');
      ctx.fillStyle = shade; ctx.fillRect(0, 0, W, wall);
      return;
    }
    if (state.floor === 'sand') { // a sandpit in a garden
      shade.addColorStop(0, '#cfe3ee'); shade.addColorStop(0.45, '#b9d3b0'); shade.addColorStop(1, '#6f9a5f');
      ctx.fillStyle = shade; ctx.fillRect(0, 0, W, wall);
      each(37, (x, n) => {
        for (const [dx, y, r, c] of [[4, 0.62, 9, '121,160,104'], [17, 0.5, 12, '143,180,126'], [29, 0.66, 8, '104,146,90']]) {
          const cx = x + (dx + 3 * Math.sin(n * 2.1)) * k, cy = y * wall, R = (r + Math.sin(n * 1.7)) * k * 0.55, soft = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R);
          soft.addColorStop(0, `rgba(${c},0.75)`); soft.addColorStop(1, `rgba(${c},0)`);
          ctx.fillStyle = soft; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
        }
      });
      const h = 3.6 * k, plank = ctx.createLinearGradient(0, wall - h, 0, wall);
      plank.addColorStop(0, '#c79a63'); plank.addColorStop(0.12, '#b98a54'); plank.addColorStop(1, '#8a6238');
      ctx.fillStyle = plank; ctx.fillRect(0, wall - h, W, h);
      ctx.fillStyle = 'rgba(70,40,14,0.5)'; each(64, (x) => ctx.fillRect(x, wall - h, 1.6, h));
      ctx.strokeStyle = 'rgba(80,46,16,0.28)'; ctx.lineWidth = 1;
      each(64, (x) => { for (const [a, b, y] of [[3, 40, 0.3], [12, 60, 0.52], [2, 30, 0.74], [36, 62, 0.8]]) { ctx.beginPath(); ctx.moveTo(x + a * k, wall - h * (1 - y)); ctx.quadraticCurveTo(x + ((a + b) / 2) * k, wall - h * (1 - y) + 2, x + b * k, wall - h * (1 - y)); ctx.stroke(); } });
    } else {
      shade.addColorStop(0, '#efe9dc'); shade.addColorStop(1, '#e0d8c7');
      ctx.fillStyle = shade; ctx.fillRect(0, 0, W, wall);
      each(12, (x, n) => { ctx.fillStyle = n % 2 ? 'rgba(160,140,105,0.10)' : 'rgba(255,255,255,0.16)'; ctx.fillRect(x, 0, 6 * k, wall); });
      const h = 3.4 * k, board = ctx.createLinearGradient(0, wall - h, 0, wall);
      board.addColorStop(0, '#ffffff'); board.addColorStop(0.16, '#d9d5cb'); board.addColorStop(0.24, '#f7f5f0'); board.addColorStop(1, '#e4e0d6');
      ctx.fillStyle = board; ctx.fillRect(0, wall - h, W, h);
      ctx.fillStyle = 'rgba(90,75,50,0.25)'; ctx.fillRect(0, wall - h - 1, W, 1);
    }
    ctx.fillStyle = 'rgba(20,12,4,0.28)'; ctx.fillRect(0, wall - 1.5, W, 2.5); // where wall and floor meet
  }

  function drawFloor(ctx) {
    const { W, wall, floorEnd, k } = view, look = LOOK[state.floor], h = floorEnd - wall;
    ctx.fillStyle = look.plain; ctx.fillRect(0, wall, W, h);
    const img = pics[state.floor];
    if (img) for (let n = Math.floor(state.cam / look.period); n * look.period < state.cam + view.span; n++) ctx.drawImage(img, X(n * look.period), wall, look.period * k + 0.6, h);
    else if (state.floor === 'none') {
      const g = ctx.createLinearGradient(0, wall, 0, floorEnd);
      g.addColorStop(0, '#22366b'); g.addColorStop(1, '#0f1a35');
      ctx.fillStyle = g; ctx.fillRect(0, wall, W, h);
      ctx.strokeStyle = 'rgba(150,190,255,0.35)'; ctx.lineWidth = 1;
      for (let n = Math.floor(state.cam / 10); n * 10 < state.cam + view.span; n++) { ctx.beginPath(); ctx.moveTo(X(n * 10), wall); ctx.lineTo(X(n * 10), floorEnd); ctx.stroke(); }
      for (let d = 16; d > -31; d -= 10) { ctx.beginPath(); ctx.moveTo(0, Y(d * DEEP)); ctx.lineTo(W, Y(d * DEEP)); ctx.stroke(); }
    } else if (state.floor === 'tiles') {
      ctx.fillStyle = '#a39c90';
      for (let n = Math.floor(state.cam / TILE); n * TILE < state.cam + view.span; n++) ctx.fillRect(X(n * TILE) - 1, wall, 2, h);
      for (const d of [14, -6, -26]) ctx.fillRect(0, Y(d * DEEP), W, 1.5);
    }
    const shade = ctx.createLinearGradient(0, wall, 0, wall + 2.6 * k); // the wall keeps some light away
    shade.addColorStop(0, 'rgba(20,12,4,0.26)'); shade.addColorStop(1, 'rgba(20,12,4,0)');
    ctx.fillStyle = shade; ctx.fillRect(0, wall, W, 2.6 * k);
    // the line where the hand lets go
    const x0 = X(0);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(x0 - 2.4, wall, 4.8, h);
    ctx.fillStyle = '#fff'; ctx.fillRect(x0 - 1.6, wall, 3.2, h);
    drawTracks(ctx);
  }
  /** The wheels press grooves into the sand, and lay the threads of the carpet flat. */
  function drawTracks(ctx) {
    if (!['sand', 'carpet'].includes(state.floor) || ['ready', 'back', 'lift', 'stays', 'ramp'].includes(state.phase)) return;
    const from = X(onRamp() ? 0.5 : homeX() - CAR.nose - CAR.axle), to = X(state.x - CAR.nose - CAR.axle + 0.8), sand = state.floor === 'sand', w = (sand ? 0.62 : 0.5) * view.k;
    if (to <= from) return;
    for (const d of [-2.35, 2.35]) {
      const y = Y(d * DEEP);
      ctx.fillStyle = sand ? 'rgba(96,62,24,0.55)' : 'rgba(18,40,32,0.30)'; ctx.fillRect(from, y - w / 2, to - from, w);
      ctx.fillStyle = sand ? 'rgba(255,238,200,0.65)' : 'rgba(200,225,210,0.22)'; ctx.fillRect(from, y + w / 2, to - from, Math.max(1, w * 0.22));
    }
  }

  function drawStrip(ctx) {
    const { W, k, narrow } = view, y0 = Y(STRIP.top), y1 = Y(STRIP.bottom), from = Math.max(-2, X(-2.2)), h = y1 - y0, size = narrow ? 12 : 14;
    if (from > W) return;
    ctx.fillStyle = 'rgba(20,10,0,0.28)'; ctx.fillRect(from, y0 + 2, W - from, h + 2);
    const paper = ctx.createLinearGradient(0, y0, 0, y1);
    paper.addColorStop(0, '#ffe58a'); paper.addColorStop(1, '#f6cd4d');
    ctx.fillStyle = paper; ctx.fillRect(from, y0, W - from, h);
    ctx.fillStyle = 'rgba(120,80,0,0.4)'; ctx.fillRect(from, y0, W - from, 1); ctx.fillRect(from, y1 - 1, W - from, 1);
    ctx.fillStyle = '#3b2500'; ctx.textAlign = 'center'; ctx.font = `700 ${size}px ${FONT}`;
    for (let n = Math.max(0, Math.floor(state.cam)); n <= state.cam + view.span + 3; n++) {
      const x = X(n), ten = n % 10 === 0, five = n % 5 === 0;
      ctx.fillRect(x - (ten ? 1 : 0.5), y0, ten ? 2 : 1, h * (ten ? 0.42 : five ? 0.32 : 0.2));
      const half = ten ? ctx.measureText(num(n)).width / 2 + 1 : 0;
      if (ten && x > half && x < W - half) ctx.fillText(num(n), x + (n === 0 ? 1 : 0), y1 - h * 0.12); // only whole numbers: half of "50" would read as 0
    }
    ctx.textAlign = 'left'; ctx.font = `600 ${size - 1}px ${FONT}`;
    if (X(0) > size / 2 && X(0) < W - size * 2.4) ctx.fillText('cm', X(0) + size * 0.62, y1 - h * 0.12);
    if (state.trail) for (const d of state.dots) {
      if (d < state.cam - 1) continue;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(X(d), y0, 4.6, 0, 7); ctx.fill();
      ctx.fillStyle = '#1e3a8a'; ctx.beginPath(); ctx.arc(X(d), y0, 3.3, 0, 7); ctx.fill();
    }
  }

  // ---- The car, the hand and the ramp
  /** The middle of the car: how far along, how high, and how much it leans on the ramp. */
  function pose() {
    const x = state.x - CAR.nose, slope = onRamp() ? RAMPS[state.start] : 0, at = (cm) => Math.max(0, -cm * slope);
    const front = at(x + CAR.axle), back = at(x - CAR.axle);
    return { x, z: (front + back) / 2, lean: Math.atan2(back - front, 2 * CAR.axle) };
  }
  function shadow(ctx, x, y, rx, ry, dark) {
    ctx.save(); ctx.translate(x, y); ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0.35, 0, 0, 1);
    g.addColorStop(0, `rgba(12,8,4,${dark})`); g.addColorStop(1, 'rgba(12,8,4,0)');
    ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }
  function drawRamp(ctx) {
    if (!onRamp()) return;
    const { k } = view, two = state.start === 'book2', img = pics[state.start], h = two ? 8 : 4, up = h * UP + 4.2;
    shadow(ctx, X(-28), Y(-2.2), 32 * k, 3.4 * k, 0.4);
    if (img) { ctx.drawImage(img, X(-55), Y(up), 55.5 * k, (up + 3.4) * k); return; }
    ctx.fillStyle = '#9b2f33'; ctx.fillRect(X(-54), Y(h * UP + 3), 15 * k, (h * UP + 6) * k);
    ctx.fillStyle = '#c99a63'; ctx.beginPath(); ctx.moveTo(X(-41), Y(h * UP + 2)); ctx.lineTo(X(0), Y(2)); ctx.lineTo(X(0), Y(-2)); ctx.lineTo(X(-41), Y(h * UP - 2)); ctx.closePath(); ctx.fill();
  }
  function drawCar(ctx) {
    const { k } = view, p = pose(), x = X(p.x), y = Y(p.z * UP);
    ctx.save(); ctx.translate(x, y); ctx.rotate(p.lean);
    shadow(ctx, 0.8 * k, -0.15 * k, 7.6 * k, 1.9 * k, 0.62);
    for (const w of [-CAR.axle, CAR.axle]) shadow(ctx, w * k + 0.2 * k, 1.05 * k, 1.7 * k, 0.42 * k, 0.75);
    if (pics.car) ctx.drawImage(pics.car, -6.6 * k, -6.2 * k, 13.2 * k, 7.8 * k);
    else {
      ctx.fillStyle = '#1d4fb8'; ctx.beginPath(); ctx.roundRect(-6 * k, -2.9 * k, 12 * k, 2.5 * k, 8); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-4.8 * k, -2.8 * k); ctx.lineTo(-3.6 * k, -5.4 * k); ctx.lineTo(0.6 * k, -5.4 * k); ctx.lineTo(2.4 * k, -2.8 * k); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#1f2937'; for (const w of [-CAR.axle, CAR.axle]) { ctx.beginPath(); ctx.arc(w * k, 0.18 * -k, 1.35 * k, 0, 7); ctx.fill(); }
    }
    const cy = -(CAR.wheel * UP - CAR.near * DEEP) * k, blur = clamp(Math.abs(state.spin) / 60 / 0.16, 1, 6) | 0;
    for (const w of [-CAR.axle, CAR.axle]) {
      ctx.save(); ctx.translate(w * k, cy); ctx.scale(1, UP);
      for (let i = 0; i < blur; i++) { // a wheel that turns fast is seen as a blur
        ctx.save(); ctx.globalAlpha = 1 / (i + 1); ctx.rotate(state.turn - (i * state.spin) / 60 / blur);
        if (pics.hub) ctx.drawImage(pics.hub, -k, -k, 2 * k, 2 * k); else { ctx.strokeStyle = '#d5d9de'; ctx.lineWidth = 0.22 * k; for (let s = 0; s < 3; s++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-0.85 * k, 0); ctx.lineTo(0.85 * k, 0); ctx.stroke(); } }
        ctx.fillStyle = '#ffd21f'; ctx.strokeStyle = '#5b4300'; ctx.lineWidth = 0.7; ctx.beginPath(); ctx.arc(0, -0.58 * k, 0.27 * k, 0, 7); ctx.fill(); ctx.stroke(); // a dot shows whether the wheel turns
        ctx.restore();
      }
      ctx.restore();
      if (state.taped) { // a strip of tape from the car over the wheel
        ctx.save(); ctx.translate(w * k, cy); ctx.rotate(w < 0 ? 0.10 : -0.08);
        const a = 0.62 * k, top = -2.35 * k, end = 0.92 * k;
        ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(-a + 1.2, top + 1.2, 2 * a, end - top);
        const tape = ctx.createLinearGradient(-a, 0, a, 0);
        tape.addColorStop(0, 'rgba(240,226,178,0.94)'); tape.addColorStop(0.4, 'rgba(250,241,206,0.94)'); tape.addColorStop(1, 'rgba(214,196,140,0.96)');
        ctx.fillStyle = tape; ctx.beginPath(); ctx.moveTo(-a, top); for (let i = 1; i <= 6; i++) ctx.lineTo(-a + (i * a) / 3, top + (i % 2 ? 1.2 : 0));
        for (let i = 6; i >= 0; i--) ctx.lineTo(-a + (i * a) / 3, end - (i % 2 ? 1.2 : 0)); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(120,100,50,0.45)'; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(-a, -1.05 * k); ctx.quadraticCurveTo(0, -1.2 * k, a, -1.05 * k); ctx.stroke();
        ctx.restore();
      }
    }
    ctx.restore();
  }
  function drawHand(ctx) {
    if (state.hand >= 1) return;
    const { k } = view, ramp = onRamp(), p = pose(), side = ramp ? -1 : 1, away = state.hand;
    const x = X(ramp ? state.x + 0.1 : Math.min(state.x, 0) - CAR.nose - CAR.tail) - side * away * 9 * k, y = Y((p.z + (ramp ? 1.35 : 1.9)) * UP) - away * (ramp ? 9 : 3) * k;
    if (!ramp) shadow(ctx, x - 7 * k, Y(-0.3), 7 * k, 1.3 * k, 0.34 * (1 - away));
    ctx.save(); ctx.globalAlpha = 1 - away * away; ctx.translate(x, y); ctx.scale(side, 1); ctx.rotate(0.33);
    if (pics.hand) ctx.drawImage(pics.hand, -17.6 * k, -3.9 * k, 18 * k, 7.6 * k);
    else { ctx.fillStyle = '#c98c66'; ctx.beginPath(); ctx.roundRect(-6 * k, -0.6 * k, 6 * k, 1.2 * k, 0.6 * k); ctx.fill(); ctx.beginPath(); ctx.roundRect(-13 * k, -1.9 * k, 7.6 * k, 4 * k, 1.6 * k); ctx.fill(); ctx.fillStyle = '#d98a2b'; ctx.fillRect(-17.6 * k, -2.2 * k, 5 * k, 4.6 * k); }
    ctx.restore();
  }

  // ---- The forces
  const long = (f) => 3 + 16 * Math.sqrt(f); // cm in the picture for a force as a part of the car's weight
  function arrow(ctx, x0, y, x1, color, word, above) {
    const way = Math.sign(x1 - x0), w = view.narrow ? 4 : 5, head = w * 2.6, path = () => { ctx.beginPath(); ctx.moveTo(x0, y - w / 2); ctx.lineTo(x1 - way * head, y - w / 2); ctx.lineTo(x1 - way * head, y - w * 1.5); ctx.lineTo(x1, y); ctx.lineTo(x1 - way * head, y + w * 1.5); ctx.lineTo(x1 - way * head, y + w / 2); ctx.lineTo(x0, y + w / 2); ctx.closePath(); };
    ctx.lineJoin = 'round'; path(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; ctx.stroke(); path(); ctx.fillStyle = color; ctx.fill();
    const size = view.narrow ? 12 : 14;
    ctx.font = `700 ${size}px ${FONT}`;
    tagged(ctx, word, above ? (x0 + x1) / 2 : x1 + way * (ctx.measureText(word).width / 2 + 10), above ? y - 15 : y + size * 0.26, color, size);
  }
  /** A word on a small white label, kept inside the picture. */
  function tagged(ctx, word, x, y, color, size, back = 'rgba(255,255,255,0.92)') {
    ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center';
    const w = ctx.measureText(word).width + 10, at = clamp(x, w / 2 + 3, view.W - w / 2 - 3);
    ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(at - w / 2, y - size * 0.95, w, size * 1.4, 4); ctx.fill();
    ctx.fillStyle = color; ctx.fillText(word, at, y + size * 0.1);
  }
  function drawForces(ctx) {
    if (!state.arrows || !['push', 'go', 'ramp'].includes(state.phase)) return;
    const p = pose();
    if (state.phase === 'push') {
      const v = startSpeed(state.start, false), f = (v * v) / (2 * PUSH_WAY * 9.81) + grip(state.floor, state.taped), y = Y(8.0);
      arrow(ctx, X(p.x - 6), y, X(p.x - 6 + long(f)), PUSH, T('push', 'dorongan'), true);
    }
    const c = state.phase === 'ramp' ? grip('wood', state.taped) : grip(state.floor, state.taped);
    if (c > 0 && state.phase !== 'ramp') { const y = Y(-2.1); arrow(ctx, X(p.x + 2), y, X(p.x + 2 - long(c)), RUB, T('friction', 'gesekan'), false); }
  }

  /** From the front of the car straight down to the strip: here the student reads the distance. */
  function drawReading(ctx) {
    if (['ready', 'back', 'lift', 'push', 'ramp', 'stays'].includes(state.phase)) return;
    const x = X(state.x), y0 = Y(STRIP.top), done = state.phase === 'stopped';
    if (done) {
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, Y(1.4)); ctx.lineTo(x, y0); ctx.stroke();
      ctx.strokeStyle = '#111827'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, Y(1.4)); ctx.lineTo(x, y0 + 2); ctx.stroke();
    }
    ctx.fillStyle = '#111827'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x, y0 + 5); ctx.lineTo(x - 6, y0 - 6); ctx.lineTo(x + 6, y0 - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (done) tagged(ctx, `${num(Math.round(state.x))} cm`, x, Y(STRIP.bottom) + (view.narrow ? 18 : 22), '#fff', view.narrow ? 14 : 17, '#111827');
  }

  // ---- The whole floor, small: where the car is now, and where it stopped before
  const swatch = (ctx, name, x, y, r) => {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = LOOK[name].plain; ctx.fill(); ctx.clip();
    if (pics[name]) { const img = pics[name], s = img.height * 0.75; ctx.drawImage(img, img.width * 0.2, img.height * 0.1, s, s, x - r, y - r, 2 * r, 2 * r); }
    ctx.restore(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke();
  };
  function drawMap(ctx) {
    const { W, floorEnd: top, map, narrow } = view, x = (cm) => 14 + ((W - 30) * (cm + 20)) / (TRACK + 20), y = top + map - 28;
    ctx.fillStyle = '#1f2a3d'; ctx.fillRect(0, top, W, map);
    ctx.fillStyle = 'rgba(255,255,255,0.13)'; { const a = clamp(x(state.cam), 0, W), b = clamp(x(state.cam + view.span), 0, W); ctx.fillRect(a, top + 3, b - a, map - 6); }
    ctx.fillStyle = '#f6cd4d'; ctx.fillRect(x(0), y, x(TRACK) - x(0), 6);
    ctx.fillStyle = '#fff'; ctx.font = `600 ${narrow ? 11 : 12}px ${FONT}`; ctx.textAlign = 'center';
    for (const n of [0, 50, 100, 150]) { ctx.fillRect(x(n) - 0.8, y - 2, 1.6, 10); ctx.fillText(n ? num(n) : '0 cm', x(n), y + 21); }
    for (const s of state.stops) { // the newest last, on top
      const px = x(Math.min(TRACK, s.cm)), r = 8, py = top + 14;
      ctx.fillStyle = '#fff'; ctx.fillRect(px - 0.8, py, 1.6, y - py);
      swatch(ctx, s.floor, px, py, r);
      if (s.taped) { ctx.fillStyle = '#fbf4d8'; ctx.fillRect(px - 2, py - r, 4, 2 * r); }
    }
    const wide_ = 26, cx = Math.max(x(state.x), wide_ + 2);
    if (state.x > TRACK + 4) { ctx.fillStyle = '#fff'; ctx.font = `700 13px ${FONT}`; ctx.textAlign = 'right'; ctx.fillText(`${num(Math.floor(state.x / 10) * 10)} cm ▶`, W - 6, top + 17); } else if (pics.car) ctx.drawImage(pics.car, cx - wide_, y - wide_ * 0.5, wide_, wide_ * 0.59);
    else { ctx.fillStyle = '#5b8def'; ctx.fillRect(cx - wide_, y - 10, wide_, 9); }
  }

  function draw() {
    const ctx = cv.ctx;
    drawWall(ctx); drawFloor(ctx);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, view.W, view.floorEnd); ctx.clip();
    drawRamp(ctx); drawStrip(ctx); drawCar(ctx); drawHand(ctx); drawForces(ctx); drawReading(ctx);
    ctx.restore();
    drawMap(ctx);
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  function inTiles(cm) {
    const n = Math.floor(cm / TILE), rest = cm - n * TILE, count = (k) => T(k === 1 ? '1\u00a0tile' : `${num(k)}\u00a0tiles`, `${num(k)}\u00a0ubin`);
    if (cm < TILE - 1) return T(`That is less than ${count(1)}.`, `Itu kurang dari ${count(1)}.`);
    if (rest <= 1 || rest >= TILE - 1) return T(`That is as long as ${count(Math.round(cm / TILE))}.`, `Itu sepanjang ${count(Math.round(cm / TILE))}.`);
    return T(`That is longer than ${count(n)}.`, `Itu lebih panjang dari ${count(n)}.`);
  }
  function say() {
    const { phase, taped, floor } = state, ramp = onRamp(), none = floor === 'none', cm = Math.round(state.x);
    if (phase === 'lift') return T('The finger lets go of the car.', 'Jari melepaskan mobil.');
    if (phase === 'ready' || phase === 'back') {
      const tape = taped ? T('Tape holds the wheels. They cannot turn.', 'Roda ditahan selotip, jadi tidak dapat berputar.') : '';
      const next = ramp ? T('A finger holds the car on the ramp. Press Let go.', 'Sebuah jari menahan mobil di papan. Tekan Lepaskan.') : T('The hand is ready. Press Push.', 'Tangan sudah siap. Tekan Dorong.');
      return `${tape} ${none ? T('This floor does not exist. Every real floor has some friction.', 'Lantai ini tidak ada di dunia nyata. Semua lantai nyata mempunyai gesekan.') : ''} ${next}`.trim();
    }
    if (phase === 'push') return T('The hand pushes the car.', 'Tangan mendorong mobil.');
    if (phase === 'ramp') return T('The Earth pulls the car down the ramp, faster and faster.', 'Bumi menarik mobil menuruni papan, makin lama makin cepat.');
    if (phase === 'stays') return T('The car stays on the ramp. Friction holds the taped wheels.', 'Mobil tetap di papan. Gesekan menahan roda yang diselotip.');
    if (phase === 'go') {
      const free = T('Nothing pushes the car now.', 'Sekarang tidak ada yang mendorong mobil.');
      if (none) return `${free} ${T('Nothing slows it down either. It keeps the same speed.', 'Tidak ada pula yang memperlambatnya. Kecepatannya tetap sama.')}`;
      return `${free} ${taped ? T('It slides on, slower and slower. The wheels do not turn.', 'Mobil masih bergeser, makin lama makin lambat. Rodanya tidak berputar.') : T('It still rolls, slower and slower.', 'Mobil masih menggelinding, makin lama makin lambat.')}`;
    }
    if (phase === 'away') return T(`${num(cm)}\u00a0cm, and the car is still as fast as at the white line. The sim ends here, but the car would go on.`, `Sudah ${num(cm)}\u00a0cm, dan kecepatan mobil masih sama seperti di garis putih. Simulasinya berakhir di sini, tetapi mobil akan terus bergerak.`);
    const way = taped ? T(`The car slid ${num(cm)}\u00a0cm.`, `Mobil bergeser sejauh ${num(cm)}\u00a0cm.`) : T(`The car rolled ${num(cm)}\u00a0cm.`, `Mobil menggelinding sejauh ${num(cm)}\u00a0cm.`);
    return `${way} ${floor === 'tiles' ? inTiles(state.x) : ''} ${taped ? T('Its wheels did not turn.', 'Rodanya tidak berputar.') : ''} ${T('Friction stopped it.', 'Gesekan menghentikannya.')}`.replace(/ {2,}/g, ' ');
  }
  function note() {
    if (state.phase === 'stopped') return T('The round marks show where the car stopped, now and before.', 'Tanda bulat menunjukkan tempat mobil berhenti, sekarang dan sebelumnya.');
    if (!state.arrows || onRamp() && ['ready', 'back', 'lift', 'ramp', 'stays'].includes(state.phase)) return '';
    if (state.floor === 'none' && ['go', 'away'].includes(state.phase)) return T('No arrow: no force pushes the car and none slows it down.', 'Tidak ada anak panah: tidak ada gaya yang mendorong atau memperlambat mobil.');
    return T('Arrows show the forces. A longer arrow is a stronger force.', 'Anak panah menunjukkan gaya. Makin panjang anak panahnya, makin kuat gayanya.');
  }
  let told = '';
  function tell() {
    const shown = ['ready', 'back', 'lift', 'push', 'ramp', 'stays'].includes(state.phase) ? '0 cm' : `${num(Math.round(state.x))} cm`, line = say();
    if (reading.textContent !== shown) reading.textContent = shown;
    const now = [line, state.phase, state.start, state.arrows, state.trail].join('|');
    if (now === told) return;
    told = now;
    if (message.textContent !== line) message.textContent = line;
    key.textContent = [note(), state.trail ? T('Dots: where the front of the car was, 5 times in each second.', 'Titik: letak bagian depan mobil, 5 kali setiap detik.') : ''].filter(Boolean).join(' ');
    const place = state.floor === 'none' ? T('on a made-up floor without friction', 'di lantai khayalan tanpa gesekan') : T(`on a floor of ${tr(FLOOR_NAMES[state.floor]).toLowerCase()}`, `di lantai ${tr(FLOOR_NAMES[state.floor]).toLowerCase()}`);
    cv.canvas.setAttribute('aria-label', `${T('A blue toy car', 'Mobil mainan biru')} ${place}, ${T('beside a yellow measuring strip in centimetres.', 'di samping pita ukur kuning dalam sentimeter.')} ${line}`);
    const run = moving(), none = state.floor === 'none' && run;
    goBtn.textContent = none ? T('Stop the car', 'Hentikan mobil') : onRamp() ? T('Let go', 'Lepaskan') : T('Push', 'Dorong');
    goBtn.setAttribute('aria-disabled', run && !none); goBtn.style.opacity = run && !none ? 0.55 : 1;
  }

  // ---- What can be done
  function ready() {
    Object.assign(state, { phase: 'ready', t: 0, x: homeX(), v: 0, spin: 0, hand: 0, dots: [], cam: home() });
    dirty = true;
  }
  function go() {
    if (moving()) { if (state.floor === 'none') ready(); return; }
    const far = Math.abs(state.cam - home());
    const from = state.cam;
    ready();
    state.cam = from; state.phase = 'back'; state.from = from; state.wait = far > 1 ? 0.45 : 0.05;
    if (animator.reduceMotion) finish();
  }
  function begin() {
    state.t = 0; state.v0 = startSpeed(state.start, state.taped);
    state.phase = onRamp() ? 'lift' : 'push';
  }
  /** After the line only friction acts. */
  function atLine() { state.phase = 'go'; state.t = 0; state.x = 0; state.v = 100 * state.v0; state.hand = Math.max(state.hand, 0.001); state.dots = [0]; }
  function rest(phase) {
    state.phase = phase; state.v = 0; state.spin = 0;
    if (phase === 'stopped') { state.stops = [...state.stops.filter((s) => s.floor !== state.floor || s.taped !== state.taped || s.start !== state.start), { floor: state.floor, taped: state.taped, start: state.start, cm: state.x }].slice(-7); }
  }
  /** Without moving pictures: straight to the end. */
  function finish() {
    begin();
    state.hand = 1;
    if (!state.v0) { rest('stays'); return; }
    atLine();
    const c = grip(state.floor, state.taped);
    if (c) { const end = state.v0 / (c * 9.81); for (let s = 0.2; s < end; s += 0.2) state.dots.push(100 * motion(state.v0, c, s).x); state.x = 100 * motion(state.v0, c, end).x; rest('stopped'); } else { state.x = FAR; for (let d = 0; d < FAR; d += 20 * state.v0) state.dots.push(d); rest('away'); }
    state.hand = 1; state.cam = camera(); dirty = true;
  }
  function change(what, value) {
    if (state[what] === value) return;
    state[what] = value;
    ready();
  }

  // ---- Controls: large buttons
  const big = (label, onClick, primary = false) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = primary ? 'btn btn--primary' : 'btn'; b.textContent = label;
    b.style.cssText = 'min-height:44px;justify-content:center;font-size:.95rem;flex:1 1 auto;padding:6px 7px;gap:7px';
    b.addEventListener('click', onClick);
    return b;
  };
  function choice(name, keyName, options, get, set) {
    const wrap = document.createElement('div'), title = document.createElement('div'), group = document.createElement('div');
    wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-label', name);
    title.textContent = name; title.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted);margin-bottom:4px';
    group.className = 'ctrl-row';
    const buttons = options.map(([value, label, pic]) => {
      const b = big(label, () => { set(value); show(); });
      if (pic) { const s = document.createElement('span'); s.style.cssText = `width:22px;height:22px;border-radius:50%;flex:none;border:1.5px solid rgba(255,255,255,.9);box-shadow:0 0 0 1px rgba(0,0,0,.25);background:${LOOK[value].plain} url("${pic}") 30% 40% / auto 200%`; b.prepend(s); }
      b.dataset.value = value; group.appendChild(b); return b;
    });
    const show = () => buttons.forEach((b) => { const on = b.dataset.value === String(get()); b.classList.toggle('btn--primary', on); b.setAttribute('aria-pressed', on); });
    show();
    wrap.append(title, group);
    registerParam(keyName, { get, set: (v) => { if (options.some(([o]) => o === v)) { set(v); show(); } }, initial: get() });
    return { el: wrap, show };
  }
  const floors = choice(T('Floor', 'Lantai'), 'floor', Object.keys(FLOORS).map((f) => [f, tr(FLOOR_NAMES[f]), LOOK[f].pic]), () => state.floor, (v) => change('floor', v));
  const starts = choice(T('Start', 'Awalan'), 'start', [...Object.keys(PUSHES), ...Object.keys(RAMPS)].map((s) => [s, tr(START_NAMES[s])]), () => state.start, (v) => change('start', v));
  const wheels = choice(T('Wheels', 'Roda'), 'wheels', [['free', T('Can turn', 'Bisa berputar')], ['taped', T('Held by tape', 'Ditahan selotip')]], () => (state.taped ? 'taped' : 'free'), (v) => change('taped', v === 'taped'));
  // Links from the first version of this sim: ?ramp=1 or 2.
  registerParam('ramp', { get: () => 0, set: (v) => { const s = { 1: 'book1', 2: 'book2' }[v]; if (s) { change('start', s); starts.show(); } }, initial: 0 });
  const goBtn = big('', go, true);
  goBtn.style.minHeight = '56px'; goBtn.style.fontSize = '1.2rem'; goBtn.style.fontWeight = '700';
  const again = big(T('Start again', 'Mulai lagi'), () => { Object.assign(state, { floor: 'tiles', start: 'medium', taped: false, stops: [] }); ready(); for (const c of [floors, starts, wheels]) c.show(); arrowsT.apply(true); dotsT.apply(false); slowT.apply(false); });
  const more = document.createElement('details');
  more.className = 'fold';
  const moreTitle = document.createElement('summary');
  moreTitle.textContent = T('See more', 'Lihat lebih banyak');
  const arrowsT = toggle({ label: { en: 'Forces as arrows', id: 'Gaya sebagai anak panah' }, key: 'arrows', value: true, onChange: (v) => { state.arrows = v; dirty = true; } });
  const dotsT = toggle({ label: { en: 'Dots: 5 in each second', id: 'Titik: 5 setiap detik' }, key: 'dots', value: false, onChange: (v) => { state.trail = v; dirty = true; } });
  const slowT = toggle({ label: { en: 'Slow motion', id: 'Gerak lambat' }, key: 'slow', value: false, onChange: (v) => { state.slow = v; } });
  more.append(moreTitle, arrowsT.el, dotsT.el, slowT.el);
  goBtn.style.flex = '2 1 130px';
  push.append(goBtn, again);
  ctrlPanel.append(floors.el, starts.el, wheels.el, more);

  const SHORT = { small: T('small', 'kecil'), medium: T('medium', 'sedang'), big: T('big', 'besar'), book1: T('1 book', '1 buku'), book2: T('2 books', '2 buku') };
  const lab = labPanel({
    title: { en: 'How far does the car go?', id: 'Sejauh apa mobil bergerak?' },
    filename: 'push-pull-friction-lab.csv',
    columns: [
      { key: 'surface', label: { en: 'Floor', id: 'Lantai' } },
      { key: 'push', label: { en: 'Start', id: 'Awalan' } },
      { key: 'wheels', label: { en: 'Wheels', id: 'Roda' } },
      { key: 'cm', label: { en: 'Way (cm)', id: 'Jarak cm' } },
    ],
    predict: { en: 'You will give the car a Medium push on four floors: carpet, tiles, sand and wood. On which floor will it go the longest way? On which floor the shortest way? Say why you think so.', id: 'Kamu akan mendorong mobil dengan Dorongan sedang di empat lantai: karpet, ubin, pasir, dan kayu. Di lantai mana mobil bergerak paling jauh? Di lantai mana paling dekat? Jelaskan alasanmu.' },
    procedure: [
      { en: 'Choose Medium push and wheels that can turn. Choose Carpet. Press Push. When the car has stopped, press Record.', id: 'Pilih Dorongan sedang dan roda yang bisa berputar. Pilih Karpet. Tekan Dorong. Setelah mobil berhenti, tekan Catat.' },
      { en: 'Do the same on Tiles, on Sand and on Wood. Change only the floor. Record each time.', id: 'Lakukan hal yang sama di Ubin, Pasir, dan Kayu. Ubah lantainya saja. Catat setiap kali.' },
      { en: 'Go back to Tiles. Record a Small push and a Big push.', id: 'Kembali ke Ubin. Catat Dorongan kecil dan Dorongan besar.' },
      { en: 'Stay on Tiles with the Big push. Now hold the wheels with tape. Push and record.', id: 'Tetap di Ubin dengan Dorongan besar. Sekarang tahan rodanya dengan selotip. Dorong dan catat.' },
    ],
    graph: false,
    conclude: { en: 'What makes the car go a long way, and what makes it stop soon? Write two sentences. Use two numbers from your table in each sentence.', id: 'Apa yang membuat mobil bergerak jauh, dan apa yang membuatnya cepat berhenti? Tulis dua kalimat. Pakai dua angka dari tabelmu di setiap kalimat.' },
    sheetRows: 7,
    source: () => {
      if (state.phase === 'away' || (moving() && state.floor === 'none')) throw new Error(T('Without friction the car does not stop.', 'Tanpa gesekan mobil tidak berhenti.'));
      if (moving()) throw new Error(T('Wait until the car has stopped.', 'Tunggu sampai mobil berhenti.'));
      if (state.phase === 'ready') throw new Error(T('Push the car first.', 'Dorong mobilnya dulu.'));
      if (state.phase === 'stays') throw new Error(T('The car stayed on the ramp.', 'Mobil tetap di papan.'));
      return { surface: tr(FLOOR_NAMES[state.floor]), push: SHORT[state.start], wheels: state.taped ? T('taped', 'selotip') : T('turn', 'berputar'), cm: Math.round(state.x) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Time
  function step(real) {
    if (state.phase === 'back') {
      state.t += real;
      const p = Math.min(1, state.t / state.wait), e = p * p * (3 - 2 * p);
      state.cam = state.from + (home() - state.from) * e;
      if (p >= 1) begin();
      dirty = true;
      return;
    }
    if (!moving()) {
      if (state.hand > 0 && state.hand < 1) { state.hand = Math.min(1, state.hand + real / 0.45); dirty = true; }
      return;
    }
    const dt = state.slow ? real / 4 : real, before = state.x, taped = state.taped;
    state.t += dt;
    let turning = !taped;
    if (state.phase === 'lift') { // the finger lets go of the car on the ramp
      state.hand = Math.min(1, state.t / 0.3);
      if (state.hand >= 1) { if (state.v0) { state.phase = 'ramp'; state.t = 0; } else rest('stays'); }
    } else if (state.phase === 'push' || state.phase === 'ramp') {
      const way = 100 * (state.phase === 'push' ? PUSH_WAY : RAMP_WAY), T1 = (2 * way) / (100 * state.v0), p = Math.min(1, state.t / T1), late = state.t - T1;
      if (state.floor === 'none' && state.phase === 'push') turning = false; // nothing to grip: the wheels do not begin to turn
      state.x = -way + way * p * p; state.v = 100 * state.v0 * p;
      if (p >= 1) { atLine(); state.t = late; }
    }
    if (state.phase === 'go') {
      const c = grip(state.floor, taped), m = motion(state.v0, c, state.t);
      if (!c && !onRamp()) turning = false;
      state.x = 100 * m.x; state.v = 100 * m.v;
      while (state.dots.length * 0.2 <= state.t && state.dots.length < 400) { const d = 100 * motion(state.v0, c, state.dots.length * 0.2).x; if (m.done && d >= state.x - 0.01) break; state.dots.push(d); }
      if (state.hand < 1) state.hand = Math.min(1, state.hand + dt / 0.45);
      if (m.done) rest('stopped'); else if (state.x >= FAR) { state.x = FAR; rest('away'); }
    }
    const gone = state.x - before;
    if (turning && gone > 0) state.turn = (state.turn + gone / CAR.wheel) % (2 * Math.PI);
    state.spin = turning && moving() ? (state.v / CAR.wheel) * (state.slow ? 0.25 : 1) : 0;
    state.cam = Math.max(state.cam, camera());
    dirty = true;
  }
  ready();
  let resizes = cv.resizes;
  const animator = loop((dt) => {
    if (wide() !== view.W) relayout();
    if (cv.resizes !== resizes) { resizes = cv.resizes; dirty = true; }
    step(dt);
    if (!dirty || Math.abs(cv.height - view.H) > 1.5) return;
    dirty = false;
    tell();
    draw();
  });
  tell();
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
