import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, row, select, slider, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { OBJECTS } from './objects.js';
import { TANK, fate, levelWith, move, partBelow, settled, size, waterDensity } from './tank.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const SLOW = 0.5; // falling and bobbing are shown at half speed
const LOOK = (12 * Math.PI) / 180; // we look down on the tank a little: 12°
const UP = Math.cos(LOOK), BACK = Math.sin(LOOK); // one cm up, and one cm backwards, in the picture
const HALF = (TANK.depth / 2) * BACK;
const HANG = 1.5; // cm between the water and an object that waits above it

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const plain = (v) => num(v, v < 100 && v % 1 ? 1 : 0); // the same for g and cm³, so that 33.5 cm³ of water weighs 33.5 g
const grams = (v) => `${plain(v)} g`;
const cubic = (v) => `${plain(v)} cm³`;
const RESULT = {
  floats: { en: 'floats', id: 'terapung' },
  hovers: { en: 'hovers', id: 'melayang' },
  sinks: { en: 'sinks', id: 'tenggelam' },
};
/** The part under water in words, because the youngest do not know per cent yet. */
const PART = [
  [15, { en: 'Only a small part of it', id: 'hanya sebagian kecil' }],
  [45, { en: 'Less than half of it', id: 'kurang dari setengah' }],
  [55, { en: 'About half of it', id: 'kira-kira setengah' }],
  [70, { en: 'More than half of it', id: 'lebih dari setengah' }],
  [95, { en: 'Most of it', id: 'sebagian besar' }],
  [101, { en: 'Almost all of it', id: 'hampir seluruhnya' }],
];
const partInWords = (percent) => tr(PART.find(([limit]) => percent < limit)[1]);
const GUESS = { floats: { en: 'float', id: 'terapung' }, sinks: { en: 'sink', id: 'tenggelam' } };

export function mount(rootEl) {
  const main = document.createElement('div'); // the picture with its text below; the controls come beside or under it
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:6px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.45';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:2.9em';
  const compare = document.createElement('div');
  compare.hidden = true;
  status.append(facts, message, compare);
  main.appendChild(status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const width = canvasWrap.clientWidth || 600;
  const cv = createCanvas(canvasWrap, { aspect: width < 600 ? width / (width * 0.71 + 214) : width / (width * 0.487 + 38) });
  cv.canvas.setAttribute('role', 'img');

  const items = OBJECTS.map((o) => ({ ...o, where: 'shelf', x: 0, z: 0, v: 0, still: 0, fill: 0, flooded: false, guess: null, right: null, since: 0, wet: null }));
  const state = { chosen: -1, salt: 0, arrows: false, compare: false, paused: false, t: 0, level: TANK.water, order: 0, back: [] };
  const chosen = () => items[state.chosen] ?? null;
  const rho = () => waterDensity(state.salt);
  const inTank = () => items.filter((o) => o.where === 'tank');

  // ---- Pictures
  for (const o of items) {
    const img = new Image();
    img.onload = () => { o.img = img; };
    img.src = o.src;
  }
  /** The part under water, seen through it: the same picture with the colour of the water over it. */
  function wet(o) {
    if (o.wet || !o.img) return o.wet;
    const c = document.createElement('canvas');
    c.width = o.img.naturalWidth;
    c.height = o.img.naturalHeight;
    const g = c.getContext('2d');
    g.drawImage(o.img, 0, 0);
    g.globalCompositeOperation = 'source-atop';
    g.fillStyle = 'rgba(30,140,175,0.27)';
    g.fillRect(0, 0, c.width, c.height);
    o.wet = c;
    return c;
  }

  // ---- What the student does with the objects
  const span = (o, x = o.x) => [x + o.left - 0.4, x + o.right_ + 0.4];
  const overlap = (a, b) => a[0] < b[1] && b[0] < a[1];
  /** The nearest free place across the tank. Objects that would end up in the same place at the same height keep apart. */
  function freeX(o, want) {
    const others = inTank().filter((q) => q !== o), end = fate(o, rho()) === 'sinks', lo = -o.left + 0.5, hi = TANK.width - o.right_ - 0.5;
    let best = clamp(want, lo, hi), cost = Infinity;
    for (let x = lo; x <= hi; x += 0.25) {
      const s = span(o, x);
      let c = Math.abs(x - want);
      for (const q of others) if (overlap(s, span(q))) c += (fate(q, rho()) === 'sinks') === end ? 1000 : 45;
      if (c < cost) { cost = c; best = x; }
    }
    return { x: best, crowded: cost >= 1000 };
  }
  function toShelf(o) {
    Object.assign(o, { where: 'shelf', v: 0, still: 0, fill: 0, flooded: false });
  }
  /** Hold an object above the water. */
  function hang(o, want = TANK.width * 0.5) {
    if (o.where !== 'held') items.filter((q) => q.where === 'held' && q !== o).forEach(toShelf);
    o.where = 'held';
    let place = freeX(o, want);
    state.back = [];
    while (place.crowded) { // the tank is full: the object that has been there longest goes back
      const old = inTank().filter((q) => q !== o && overlap(span(o, place.x), span(q))).sort((a, b) => a.since - b.since)[0];
      if (!old) break;
      toShelf(old);
      state.back.push(tr(old.name));
      place = freeX(o, want);
    }
    Object.assign(o, { x: place.x, z: state.level + HANG, v: 0, still: 0, fill: 0, flooded: false });
  }
  function choose(i) {
    state.chosen = i;
    objectS.value = items[i]?.id ?? '';
    const o = chosen();
    if (o && o.where === 'shelf') hang(o);
    changed();
  }
  function letGo(o) {
    Object.assign(o, { where: 'tank', v: 0, still: 0, since: ++state.order, told: false });
    if (state.paused) finish();
    changed();
  }
  function guess(g) {
    const o = chosen();
    if (!o) { say(T('First choose an object.', 'Pilih dulu sebuah benda.')); return; }
    o.guess = g;
    o.guessSalt = state.salt;
    if (o.where !== 'held') hang(o, o.x || undefined);
    letGo(o);
  }

  // ---- Moving
  const wave = { now: new Float32Array(81), was: new Float32Array(81) };
  let drops = [], bubbles = [];
  function splash(o, speed) {
    const at = Math.round((o.x / TANK.width) * 80), wide = Math.max(2, Math.round((o.right_ - o.left) / 1.2)), big = clamp(Math.sqrt(o.mass) / 12, 0.1, 1.1) * clamp(speed / 60, 0.2, 1.2);
    for (let i = -wide; i <= wide; i++) if (wave.now[at + i] !== undefined) wave.now[at + i] -= big * 0.75 * Math.cos((i / wide) * 1.57);
    for (let i = 0; i < 14 * big; i++) drops.push({ x: o.x + (Math.random() - 0.5) * (o.right_ - o.left), z: state.level, vx: (Math.random() - 0.5) * 26, vz: 30 + Math.random() * 55 * big, r: 0.08 + Math.random() * 0.14 });
    for (let i = 0; i < 22 * big; i++) bubbles.push({ x: o.x + (Math.random() - 0.5) * (o.right_ - o.left), z: state.level - Math.random() * 5, r: 0.06 + Math.random() * 0.16, wob: Math.random() * 6 });
  }
  function ripple(dt) {
    const { now, was } = wave, n = Math.max(1, Math.round(dt / 0.006));
    for (let s = 0; s < n; s++) {
      const next = new Float32Array(81);
      for (let i = 0; i <= 80; i++) {
        const l = now[Math.max(0, i - 1)], r = now[Math.min(80, i + 1)];
        next[i] = (now[i] + (now[i] - was[i]) * 0.985 + 0.22 * (l + r - 2 * now[i])) * 0.995;
      }
      wave.was = now.slice();
      wave.now.set(next);
      was.set(wave.was);
    }
  }
  function advance(dt) {
    state.t += dt;
    const free = inTank().filter((o) => !o.dragged), before = free.map((o) => o.z >= state.level);
    const bodies = items.filter((o) => o.where === 'tank' || (o.where === 'held' && o.z < state.level));
    state.level = free.length ? move(bodies, free, dt * SLOW, rho()) : levelWith(bodies);
    free.forEach((o, i) => { if (before[i] && o.z < state.level) splash(o, Math.abs(o.v)); });
    for (const o of free) {
      if (o.room && o.fill > 0 && o.fill < 1 && Math.random() < dt * 14) bubbles.push({ x: o.x + o.right_ - 0.6, z: o.z + o.h * 0.6, r: 0.12 + Math.random() * 0.2, wob: Math.random() * 6 });
      if (settled(o) && !o.told) { o.told = true; if (o.right === null && o.guess) o.right = (o.guess === 'sinks') === (fate(o, rho()) === 'sinks'); changed(); }
    }
    for (const b of bubbles) { b.z += (14 + b.r * 40) * dt; b.x += Math.sin(state.t * 9 + b.wob) * 1.6 * dt; }
    bubbles = bubbles.filter((b) => b.z < state.level - 0.1).slice(-160);
    for (const d of drops) { d.vz -= 981 * SLOW * SLOW * dt; d.x += d.vx * SLOW * dt; d.z += d.vz * SLOW * dt; }
    drops = drops.filter((d) => d.z > state.level - 0.2 || d.vz > 0).slice(-60);
    ripple(dt);
  }
  /** Straight to the end of a movement: when the motion is paused, and before a measurement. */
  function finish() {
    for (let i = 0; i < 1500 && inTank().some((o) => !settled(o)); i++) advance(1 / 30);
    for (const o of inTank()) if (!o.told) advance(1 / 30);
    bubbles = []; drops = [];
    wave.now.fill(0); wave.was.fill(0);
  }

  // ---- Picture
  let place = {};
  function layout() {
    const W = cv.width, H = cv.height, tall = W < 600, columns = tall ? 4 : 3, rows = Math.ceil(items.length / columns);
    if (tall) {
      const k = (W - 14) / (TANK.width + 1), h = (TANK.wall * UP + 2 * HALF) * k;
      place = { tall, k, x: (W - TANK.width * k) / 2, floor: H - 16 - HALF * k, shelf: { x: 4, y: 0, w: (W - 8) / columns, h: (H - 24 - h) / rows } };
    } else {
      const side = Math.min(270, W * 0.31), k = Math.min((W - side - 30) / (TANK.width + 1), (H - 34) / (TANK.wall * UP + 2 * HALF));
      place = { tall, k, x: side + 12 + (W - side - 24 - TANK.width * k) / 2, floor: H - 24 - HALF * k, shelf: { x: 8, y: 6, w: (side - 8) / columns, h: (H - 20) / rows } };
    }
    place.columns = columns;
    // On the shelf small things are drawn larger than they are, but the order of sizes stays true.
    const s = place.shelf, label = clamp(s.w * 0.135, 10, 12), foot = label * 1.5 + 5;
    Object.assign(s, { label, foot, k: Math.min(...items.map((o) => Math.min((s.w - 12) / o.w, (s.h - foot - 8) / o.ph) * o.w ** 0.6)) });
  }
  const sx = (x) => place.x + x * place.k;
  const sy = (z, back = 0) => place.floor - (z * UP + back * BACK) * place.k; // z: height in cm, back: distance behind the middle of the tank
  const tile = (i) => { const s = place.shelf; return { x: s.x + (i % place.columns) * s.w, y: s.y + Math.floor(i / place.columns) * s.h, w: s.w, h: s.h }; };

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    layout();
    const { k } = place;
    // the room
    const wall = ctx.createLinearGradient(0, 0, W * 0.3, H);
    wall.addColorStop(0, '#eef2f1');
    wall.addColorStop(1, '#cfdad9');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, W, H);
    const table = sy(0, 16);
    const wood = ctx.createLinearGradient(0, table, 0, H);
    wood.addColorStop(0, '#9c6f45');
    wood.addColorStop(0.2, '#b98a5b');
    wood.addColorStop(1, '#a97a4c');
    ctx.fillStyle = wood;
    if (place.tall) ctx.fillRect(0, table, W, H - table); else ctx.fillRect(place.shelf.x + place.shelf.w * 3 + 6, table, W, H - table);
    grain(ctx, place.tall ? 0 : place.shelf.x + place.shelf.w * 3 + 6, table, W, H);
    drawShelf(ctx);

    const x0 = sx(0), x1 = sx(TANK.width), top = sy(TANK.wall, TANK.depth / 2), L = state.level;
    // shadow of the tank, its back and its floor
    ctx.fillStyle = 'rgba(60,35,15,0.28)';
    ctx.beginPath();
    ctx.ellipse((x0 + x1) / 2 + 0.8 * k, sy(0, -TANK.depth / 2) + 1, (x1 - x0) / 2 + 0.9 * k, 0.7 * k, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(214,232,234,0.55)';
    ctx.fillRect(x0, top, x1 - x0, sy(0, -TANK.depth / 2) - top);
    // the water: its back and body, then its surface seen a little from above
    const front = sy(L, -TANK.depth / 2), back = sy(L, TANK.depth / 2), low = sy(0, -TANK.depth / 2);
    const body = ctx.createLinearGradient(0, back, 0, low);
    body.addColorStop(0, '#a9dbe6');
    body.addColorStop(0.45, '#79bfd2');
    body.addColorStop(1, '#4b9cb6');
    ctx.fillStyle = body;
    ctx.fillRect(x0, back, x1 - x0, low - back);
    const ground = ctx.createLinearGradient(0, sy(0, TANK.depth / 2), 0, low);
    ground.addColorStop(0, 'rgba(226,240,232,0.10)');
    ground.addColorStop(1, 'rgba(226,240,232,0.42)');
    ctx.fillStyle = ground;
    ctx.fillRect(x0, sy(0, TANK.depth / 2), x1 - x0, low - sy(0, TANK.depth / 2));
    glints(ctx, x0, x1, low);
    const skin = ctx.createLinearGradient(0, back, 0, front);
    skin.addColorStop(0, 'rgba(240,250,252,0.85)');
    skin.addColorStop(1, 'rgba(176,221,232,0.70)');
    surface(ctx, x0, x1, back, front, skin);

    const shown = items.filter((o) => o.where !== 'shelf').sort((a, b) => a.since - b.since);
    for (const o of shown) if (o.where === 'tank' && o.z < 0.6) shadow(ctx, o);
    for (const o of shown) drawObject(ctx, o);
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    for (const b of bubbles) { ctx.beginPath(); ctx.arc(sx(clamp(b.x, 0.3, TANK.width - 0.3)), sy(b.z), Math.max(0.7, b.r * k), 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = 'rgba(120,190,210,0.9)';
    for (const d of drops) { ctx.beginPath(); ctx.arc(sx(clamp(d.x, 0.3, TANK.width - 0.3)), sy(d.z), Math.max(0.8, d.r * k), 0, Math.PI * 2); ctx.fill(); }
    glass(ctx, x0, x1, top, low, front);
    const o = chosen();
    if (o && state.arrows && o.where === 'tank' && !o.dragged) arrows(ctx, o);
    if (o && o.where === 'held' && !o.dragged) tag(ctx, T('Float or sink?', 'Terapung atau tenggelam?'), sx(o.x), Math.max(15, sy(o.z) - (o.cy + o.ph / 2) * k - 9));
  }

  function grain(ctx, x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();
    ctx.lineWidth = 1;
    for (let i = 0; i < 9; i++) {
      ctx.strokeStyle = i % 2 ? 'rgba(90,55,25,0.20)' : 'rgba(255,225,180,0.16)';
      ctx.beginPath();
      for (let u = x; u <= w; u += 24) ctx.lineTo(u, y + 3 + i * ((h - y) / 8) + 1.6 * Math.sin(u / 70 + i * 2.1));
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawShelf(ctx) {
    const s = place.shelf, w = s.w * place.columns, rows = Math.ceil(items.length / place.columns), { label, foot } = s;
    for (let r = 0; r < rows; r++) {
      const y = s.y + (r + 1) * s.h - foot;
      ctx.fillStyle = 'rgba(40,50,50,0.13)';
      ctx.fillRect(s.x + 3, y + 5, w, 6);
      const board = ctx.createLinearGradient(0, y, 0, y + 6);
      board.addColorStop(0, '#caa074');
      board.addColorStop(1, '#94683f');
      ctx.fillStyle = board;
      ctx.fillRect(s.x, y, w, 6);
    }
    items.forEach((o, i) => {
      const t = tile(i), base = t.y + t.h - foot, k = s.k / o.w ** 0.6;
      if (i === state.chosen) {
        ctx.fillStyle = 'rgba(37,99,235,0.13)';
        ctx.strokeStyle = '#2563eb';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(t.x + 2, t.y + 2, t.w - 4, t.h - 3, 6);
        ctx.fill();
        ctx.stroke();
      }
      ctx.globalAlpha = o.where === 'shelf' ? 1 : 0.22;
      const cx = t.x + t.w / 2;
      if (o.img) ctx.drawImage(o.img, cx - (o.w * k) / 2, base + 1 - o.ph * k, o.w * k, o.ph * k);
      else { ctx.fillStyle = o.color; ctx.beginPath(); ctx.ellipse(cx, base - (o.ph * k) / 2, (o.w * k) / 2, (o.ph * k) / 2, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
      ctx.font = `600 ${label}px system-ui, -apple-system, Roboto, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#26323a';
      ctx.fillText(tr(o.short || o.name), cx, t.y + t.h - 5, t.w - 5);
      if (o.right !== null) { // the answer to the first guess: a tick or a cross
        ctx.font = `800 ${label + 3}px system-ui, sans-serif`;
        outlined(ctx, o.right ? '✓' : '✗', t.x + t.w - 11, t.y + label + 6, o.right ? '#047857' : '#b91c1c');
      }
      ctx.textAlign = 'left';
    });
  }

  function surface(ctx, x0, x1, back, front, fill) {
    const { k } = place, w = (x1 - x0) / 80, calm = (i, a) => 0.05 * Math.sin(i / 5 + state.t * 1.5 + a);
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) ctx.lineTo(x0 + i * w, front - (wave.now[i] + calm(i, 0)) * k);
    for (let i = 80; i >= 0; i--) ctx.lineTo(x0 + i * w, back - (wave.now[i] * 0.5 + calm(i, 2)) * k);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 1;
    for (let r = 1; r < 5; r++) {
      const f = r / 5;
      ctx.strokeStyle = `rgba(255,255,255,${0.20 + 0.10 * Math.sin(r * 2 + state.t)})`;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) ctx.lineTo(x0 + i * w, back + (front - back) * f - (wave.now[i] * (0.5 + 0.5 * f) + 0.10 * Math.sin(i / (3 + r) + state.t * (1 + r * 0.2) + r * 3)) * k);
      ctx.stroke();
    }
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) ctx.lineTo(x0 + i * w, front - (wave.now[i] + calm(i, 0)) * k);
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(30,100,125,0.55)';
    ctx.beginPath();
    for (let i = 0; i <= 80; i++) ctx.lineTo(x0 + i * w, front + 1.6 - (wave.now[i] + calm(i, 0)) * k);
    ctx.stroke();
  }

  // Light that the waves throw on the floor of the tank
  function glints(ctx, x0, x1, low) {
    const h = 2 * HALF * place.k;
    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, low - h, x1 - x0, h);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255,255,255,0.055)';
    ctx.lineWidth = Math.max(3, place.k * 0.7);
    for (let r = 0; r < 3; r++) {
      ctx.beginPath();
      for (let x = x0; x <= x1; x += 6) ctx.lineTo(x, low - h * (0.2 + r * 0.3) + h * 0.13 * Math.sin(x / (34 + r * 9) + state.t * (0.5 + r * 0.2)) + h * 0.05 * Math.sin(x / 15 - state.t * 0.7));
      ctx.stroke();
    }
    ctx.restore();
  }

  function glass(ctx, x0, x1, top, low, front) {
    const { k } = place, t = Math.max(2.5, 0.35 * k), rimFront = sy(TANK.wall, -TANK.depth / 2);
    const shine = ctx.createLinearGradient(x0, top, x0 + (x1 - x0) * 0.5, low);
    shine.addColorStop(0.06, 'rgba(255,255,255,0)');
    shine.addColorStop(0.12, 'rgba(255,255,255,0.20)');
    shine.addColorStop(0.24, 'rgba(255,255,255,0.12)');
    shine.addColorStop(0.27, 'rgba(255,255,255,0)');
    shine.addColorStop(0.34, 'rgba(255,255,255,0.10)');
    shine.addColorStop(0.38, 'rgba(255,255,255,0)');
    ctx.fillStyle = shine;
    ctx.fillRect(x0, rimFront, x1 - x0, low - rimFront);
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(90,140,145,0.55)';
    ctx.strokeRect(x0, top, x1 - x0, 0.01);
    for (const x of [x0 - t / 2, x1 + t / 2]) {
      const g = ctx.createLinearGradient(x - t / 2, 0, x + t / 2, 0);
      g.addColorStop(0, 'rgba(70,125,130,0.75)');
      g.addColorStop(0.4, 'rgba(225,245,243,0.85)');
      g.addColorStop(1, 'rgba(95,150,152,0.75)');
      ctx.fillStyle = g;
      ctx.fillRect(x - t / 2, top, t, low - top + t);
    }
    ctx.fillStyle = 'rgba(120,175,176,0.8)';
    ctx.fillRect(x0 - t, low, x1 - x0 + 2 * t, t);
    ctx.fillStyle = 'rgba(232,248,246,0.75)';
    ctx.fillRect(x0 - t, rimFront - t * 0.5, x1 - x0 + 2 * t, t * 0.8);
    ctx.strokeStyle = 'rgba(70,125,130,0.6)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x0 - t, rimFront - t * 0.5, x1 - x0 + 2 * t, t * 0.8);
  }

  function shadow(ctx, o) {
    const g = 'rgba(15,60,80,0.35)';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(sx(o.x + (o.left + o.right_) / 2) + 2, sy(0) + 1, ((o.right_ - o.left) / 2) * place.k * 0.95, Math.max(2, 0.55 * place.k), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawObject(ctx, o) {
    const { k } = place, w = o.w * k, h = o.ph * k, x = sx(o.x + o.cx) - w / 2, y = sy(o.z) - o.cy * k - h / 2, d = state.level - o.z;
    const paint = (pic) => {
      if (pic) ctx.drawImage(pic, x, y, w, h);
      else { ctx.fillStyle = o.color; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); ctx.fill(); }
    };
    if (o.room && o.fill > 0 && d < o.h) water(ctx, o);
    if (d <= 0) { paint(o.img); return; }
    if (d >= o.h) { paint(wet(o)); return; }
    // The line of the water around the object: the front half of the outline at that height.
    const n = o.shape.length - 1, at = o.shape[Math.round((d / o.h) * n)], cx = sx(o.x + (at[0] + at[1]) / 2), rx = ((at[1] - at[0]) / 2) * k, ry = at[2] * BACK * k, line = sy(state.level);
    const arc = () => { if (o.square) { ctx.lineTo(cx - rx, line + ry); ctx.lineTo(cx + rx, line + ry); } else ctx.ellipse(cx, line, rx, ry, 0, Math.PI, 0, true); };
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 2, y - 2, w + 4, h + 4);
    ctx.clip();
    paint(o.img);
    ctx.beginPath();
    ctx.moveTo(x - 4, line);
    arc();
    ctx.lineTo(x + w + 4, line);
    ctx.lineTo(x + w + 4, y + h + 4);
    ctx.lineTo(x - 4, y + h + 4);
    ctx.closePath();
    ctx.clip();
    paint(wet(o));
    ctx.restore();
    ctx.lineWidth = Math.max(1.5, 0.14 * k);
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    arc();
    ctx.stroke();
  }

  // Water that has run into the open bottle, which lies on its side
  function water(ctx, o) {
    const { k } = place, h = o.h * UP * k, x = sx(o.x + o.left + 0.3), w = (o.right_ - o.left - 1.6) * k, y = sy(o.z);
    ctx.fillStyle = 'rgba(60,150,180,0.45)';
    ctx.beginPath();
    ctx.roundRect(x, y - h * o.fill, w, h * o.fill, Math.min(h * o.fill, h) / 3);
    ctx.fill();
  }

  function outlined(ctx, text, x, y, color) {
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255,255,255,0.94)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }
  function tag(ctx, text, x, y) {
    ctx.font = '700 13px system-ui, sans-serif';
    const w = ctx.measureText(text).width + 16, x0 = clamp(x - w / 2, 4, cv.width - w - 4);
    ctx.fillStyle = 'rgba(15,23,42,0.88)';
    ctx.beginPath();
    ctx.roundRect(x0, y - 11, w, 22, 7);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillText(text, x0 + 8, y + 4.5);
  }

  /** What the water carries: the weight of the water pushed aside. For the open bottle only its plastic counts. */
  function carried(o) {
    if (o.room) return o.fill >= 1 && state.level - o.z >= o.h ? o.volume * rho() : Math.min(o.mass, o.hull * partBelow(o, state.level - o.z) * rho());
    return partBelow(o, state.level - o.z) * size(o) * rho();
  }
  function arrows(ctx, o) {
    const { k } = place, up = settled(o) && fate(o, rho()) !== 'sinks' ? o.mass : carried(o), // at rest the two are equal
      most = Math.max(o.mass, up), full = 5.2 * k; // both arrows to one scale
    const cx = sx(o.x), cy = Math.min(sy(o.z) - o.cy * k, cv.height - 24 - (o.mass / most) * full); // on the floor they start a little higher, or the tip would be cut off
    const gap = Math.max(7, 0.55 * k);
    const one = (x, dir, length, color) => {
      const tip = cy + dir * Math.max(length, 9), head = 7;
      for (const [w, c] of [[7, 'rgba(255,255,255,0.9)'], [3.5, color]]) {
        ctx.lineWidth = w;
        ctx.strokeStyle = c;
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.moveTo(x, cy);
        ctx.lineTo(x, tip - dir * head);
        ctx.stroke();
        const e = w > 4 ? 2.5 : 0;
        ctx.beginPath();
        ctx.moveTo(x, tip + dir * e);
        ctx.lineTo(x - 6 - e, tip - dir * (head + e));
        ctx.lineTo(x + 6 + e, tip - dir * (head + e));
        ctx.fill();
      }
      return tip;
    };
    const down = one(cx - gap, 1, (o.mass / most) * full, '#b91c1c'), above = one(cx + gap, -1, (up / most) * full, '#1d4ed8');
    ctx.font = '700 13px system-ui, sans-serif';
    const text = (s, y, color) => { const w = ctx.measureText(s).width; outlined(ctx, s, clamp(cx - w / 2, 5, cv.width - w - 5), y, color); };
    text(T(`weight ${grams(o.mass)}`, `berat ${grams(o.mass)}`), Math.min(cv.height - 5, down + 16), '#991b1b');
    text(T(`the water carries ${grams(Math.round(up * 10) / 10)}`, `air menopang ${grams(Math.round(up * 10) / 10)}`), above - 7, '#1e40af');
  }

  // ---- What the page says
  const under = (o) => { const p = Math.round(100 * partBelow(o, state.level - o.z)); return fate(o, rho()) === 'floats' ? Math.min(99, p) : p; };
  function say(text) { if (message.textContent !== text) message.textContent = text; }
  function changed() {
    const o = chosen(), done = items.filter((q) => q.right !== null), name = o && tr(o.name), result = o && fate(o, rho());
    const part = (a, b) => `<span>${a}: <b>${b}</b></span>`;
    facts.innerHTML = [
      o ? `<span><b>${name}</b></span>${part(T('weight', 'berat'), grams(o.mass))}${part(T('size', 'ukuran'), cubic(size(o)) + (o.plastic ? T(' (only the plastic)', ' (hanya plastiknya)') : o.flooded ? T(' (only the clay)', ' (hanya tanah liatnya)') : ''))}` : `<span>${T('No object chosen yet', 'Belum ada benda yang dipilih')}</span>`,
      done.length ? part(T('right guesses', 'tebakan benar'), T(`${done.filter((q) => q.right).length} of ${done.length}`, `${done.filter((q) => q.right).length} dari ${done.length}`)) : '',
    ].join('');
    let text;
    if (!o) text = T('Choose an object from the shelf. Will it float or sink?', 'Pilih sebuah benda dari rak. Benda itu akan terapung atau tenggelam?');
    else if (o.where === 'held') text = o.guess ? T('Let it go above the water, or guess again.', 'Lepaskan di atas air, atau tebak lagi.') : T('Will it float or sink? Tap your guess, and it drops.', 'Akan terapung atau tenggelam? Tekan tebakanmu, dan benda itu dijatuhkan.');
    else if (o.where === 'tank' && settled(o)) {
      const guessed = o.right === null || o.guessSalt !== state.salt ? '' : (o.guess === 'sinks') === (result === 'sinks') ? T(' You guessed that.', ' Tebakanmu tepat.') : T(' You guessed something else. Why did it do this?', ' Tebakanmu lain. Mengapa bisa begini?');
      if (o.flooded) text = T('The boat is full of water. Only the clay counts now, and it sinks.', 'Perahunya penuh air. Sekarang hanya tanah liatnya yang dihitung, dan perahu itu tenggelam.');
      else if (result === 'floats') text = T(`${name}: it floats. ${partInWords(under(o))} is under water (${num(under(o))}%).${guessed}`, `${name}: terapung. Bagian di dalam air: ${partInWords(under(o))} (${num(under(o))}%).${guessed}`);
      else if (result === 'hovers') text = T(`${name}: it hovers. It neither rises nor sinks.`, `${name}: melayang. Tidak naik dan tidak tenggelam.`);
      else text = o.room ? T(`${name}: water runs in, and it sinks.${guessed}`, `${name}: air masuk ke dalamnya, lalu tenggelam.${guessed}`) : T(`${name}: it sinks.${guessed}`, `${name}: tenggelam.${guessed}`);
    } else text = T('Watch…', 'Amati…');
    if (o?.where === 'held' && state.back.length) text = `${T(`The tank is full. Back on the shelf: ${state.back.join(', ')}.`, `Akuariumnya penuh. Kembali ke rak: ${state.back.join(', ')}.`)} ${text}`;
    say(text);
    showCompare();
    cv.canvas.setAttribute('aria-label', T(`A glass tank of water and a shelf with ${items.length} objects. In the tank: `, `Sebuah akuarium berisi air dan rak dengan ${items.length} benda. Di dalam air: `)
      + (inTank().map((q) => `${tr(q.name)} (${settled(q) ? tr(RESULT[fate(q, rho())]) : '…'})`).join(', ') || T('nothing', 'tidak ada')) + `. ${text}`);
  }
  function showCompare() {
    const o = chosen();
    compare.hidden = !state.compare;
    if (!state.compare) return;
    if (!o) { compare.textContent = T('Choose an object to compare it with water.', 'Pilih sebuah benda untuk dibandingkan dengan air.'); return; }
    const water = size(o) * rho(), most = Math.max(water, o.mass);
    const bar = (label, v, color) => `<span>${label}</span><span style="display:block;height:14px;border-radius:4px;width:${Math.max(1, (100 * v) / most)}%;background:${color}"></span><b>${grams(Math.round(v * 10) / 10)}</b>`;
    compare.innerHTML = `<div style="display:grid;grid-template-columns:minmax(0,auto) 1fr auto;gap:6px 10px;align-items:center;font-variant-numeric:tabular-nums">${bar(tr(o.name), o.mass, 'linear-gradient(#c08a57,#8f5f35)')}${bar(T('Water of the same size', 'Air dengan ukuran sama'), water, 'linear-gradient(#7cc6dc,#3f94b2)')}</div>`;
  }

  // ---- Controls
  const big = (b) => { Object.assign(b.el.style, { minHeight: '48px', fontSize: '1.05rem', justifyContent: 'center', flex: '1 1 110px' }); return b; };
  const objectS = select({
    label: { en: 'Object', id: 'Benda' }, key: 'object', value: '',
    options: [{ value: '', label: { en: 'Choose here or on the shelf', id: 'Pilih di sini atau di rak' } }, ...OBJECTS.map((o) => ({ value: o.id, label: o.name }))],
    onChange: (v) => choose(items.findIndex((o) => o.id === v)),
  });
  const guessTitle = document.createElement('div');
  guessTitle.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted)';
  guessTitle.textContent = T('My guess: it will …', 'Tebakanku: benda itu akan …');
  const floatB = big(button({ label: { en: 'Float', id: 'Terapung' }, primary: true, onClick: () => guess('floats') }));
  const sinkB = big(button({ label: { en: 'Sink', id: 'Tenggelam' }, primary: true, onClick: () => guess('sinks') }));
  const emptyB = button({ label: { en: 'Empty the tank', id: 'Kosongkan akuarium' }, onClick: () => { items.forEach(toShelf); state.chosen = -1; objectS.value = ''; changed(); } });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { items.forEach((o) => { toShelf(o); o.guess = null; o.right = null; }); state.chosen = -1; objectS.value = ''; saltS.apply(0); } });
  const pauseB = button({ label: '', onClick: () => pause(!state.paused) });
  function pause(on) {
    state.paused = on;
    pauseB.label = on ? { en: 'Play', id: 'Jalankan' } : { en: 'Pause', id: 'Jeda' };
    if (on) finish();
  }
  const arrowsT = toggle({ label: { en: 'Show the weight and what the water carries', id: 'Tampilkan berat benda dan yang ditopang air' }, key: 'arrows', onChange: (v) => { state.arrows = v; } });
  const compareT = toggle({ label: { en: 'Compare with water of the same size', id: 'Bandingkan dengan air berukuran sama' }, key: 'compare', onChange: (v) => { state.compare = v; changed(); } });
  const saltS = slider({
    label: { en: 'Salt added to each litre of water', id: 'Garam yang ditambahkan ke tiap liter air' }, key: 'salt', min: 0, max: 300, step: 5, value: 0, format: (v) => `${v} g`,
    onInput: (v) => {
      state.salt = v;
      inTank().forEach((o) => { o.still = 0; o.told = false; });
      if (state.paused) finish();
      changed();
    },
  });
  const sea = document.createElement('div');
  sea.style.cssText = 'font-size:var(--type-xs);color:var(--color-muted);margin-top:calc(-1 * var(--space-2))';
  sea.textContent = T('Sea water has about 35 g.', 'Air laut mengandung sekitar 35 g.');
  ctrlPanel.append(objectS.el, guessTitle, row(floatB, sinkB), row(emptyB, againB, pauseB), arrowsT.el, compareT.el, saltS.el, sea);

  const lab = labPanel({
    title: { en: 'Lab: what makes a thing float?', id: 'Lab: apa yang membuat benda terapung?' },
    filename: 'floating-sinking-lab.csv',
    predict: {
      en: 'Do heavy things sink and light things float? Write what you think, and why.',
      id: 'Apakah benda berat tenggelam dan benda ringan terapung? Tulis pendapatmu beserta alasannya.',
    },
    procedure: [
      { en: 'Leave the salt at 0 g. Choose the wooden block. Read its weight and its size. Tap your guess and watch. When it is at rest, record.', id: 'Biarkan garamnya 0 g. Pilih balok kayu. Baca berat dan ukurannya. Tekan tebakanmu, lalu amati. Setelah benda itu diam, catat.' },
      { en: 'Do the same with the coin, the stone, the apple and the ping-pong ball.', id: 'Lakukan hal yang sama dengan koin, batu, apel, dan bola pingpong.' },
      { en: 'Now test the clay lump and the clay boat. Both are made from the same piece of clay. Record both.', id: 'Sekarang uji gumpalan tanah liat dan perahu tanah liat. Keduanya dibuat dari tanah liat yang sama. Catat keduanya.' },
      { en: 'In each row, compare the two numbers: weight in g and size in cm³. First look at the things that sank, then at the things that floated.', id: 'Pada setiap baris, bandingkan dua angka: berat dalam g dan ukuran dalam cm³. Lihat dulu benda yang tenggelam, lalu benda yang terapung.' },
    ],
    columns: [
      { key: 'object', label: { en: 'Object', id: 'Benda' } },
      { key: 'weight', label: { en: 'Weight (g)', id: 'Berat (g)' } },
      { key: 'size', label: { en: 'Size (cm³)', id: 'Ukuran (cm³)' } },
      { key: 'guess', label: { en: 'My guess', id: 'Tebakanku' } },
      { key: 'result', label: { en: 'Result', id: 'Hasil' } },
      { key: 'under', label: { en: 'Under water (%)', id: 'Di dalam air (%)' } },
      { key: 'salt', label: { en: 'Salt (g)', id: 'Garam (g)' } },
    ],
    graph: { x: 'size', y: 'weight' },
    conclude: {
      en: 'What decides if a thing floats: its weight, its size, or both numbers together? Write your rule and prove it with numbers from your table. Then use your rule for a melon of 900 g and 1000 cm³.',
      id: 'Apa yang menentukan benda terapung: beratnya, ukurannya, atau kedua angka itu bersama-sama? Tulis aturanmu dan buktikan dengan angka dari tabelmu. Lalu gunakan aturan itu untuk melon dengan berat 900 g dan ukuran 1000 cm³.',
    },
    source: () => {
      const o = chosen();
      if (!o || o.where !== 'tank') { say(T('First choose an object and guess. When it is in the water, you can record.', 'Pilih dulu sebuah benda dan tebak. Setelah benda itu ada di dalam air, kamu bisa mencatat.')); return null; }
      if (!settled(o)) finish();
      return { object: tr(o.name), weight: o.mass, size: size(o), guess: o.guess ? tr(GUESS[o.guess]) : '–', result: tr(RESULT[fate(o, rho())]), under: under(o), salt: state.salt };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Dragging
  let downAt = -1000, grab = { x: 0, y: 0, x0: 0, y0: 0, byHand: false }; // byHand: a finger or a mouse, not the arrow keys
  const markPointer = () => { downAt = performance.now(); };
  cv.canvas.addEventListener('pointerdown', markPointer);
  const boxOf = (o) => { const { k } = place, w = Math.max(40, o.w * k), h = Math.max(40, o.ph * k), cx = sx(o.x + o.cx), cy = sy(o.z) - o.cy * k; return { x: cx - w / 2, y: cy - h / 2, w, h, cx, cy }; };
  const within = (b, x, y) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  const overTank = (x, y) => x > sx(0) - 10 && x < sx(TANK.width) + 10 && y > sy(TANK.wall, TANK.depth / 2) - 40;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      layout();
      const out = items.map((o, i) => ({ o, i })).filter(({ o }) => o.where !== 'shelf').sort((a, b) => b.o.since - a.o.since).find(({ o }) => within(boxOf(o), x, y));
      if (out) return out.i;
      const i = items.findIndex((o, n) => within(tile(n), x, y));
      return i < 0 ? null : i;
    },
    onStart(i, x, y) {
      const o = items[i], onShelf = o.where === 'shelf' || within(tile(i), x, y);
      state.chosen = i;
      objectS.value = o.id;
      if (o.where === 'shelf') hang(o);
      const b = boxOf(o);
      grab = { x: onShelf ? 0 : x - b.cx, y: onShelf ? 0 : y - b.cy, x0: x, y0: y, byHand: performance.now() - downAt < 60 };
      changed();
    },
    onDrag(i, x, y) {
      const o = items[i], { k } = place;
      if (!o.dragged && grab.byHand && Math.hypot(x - grab.x0, y - grab.y0) < 6) return;
      if (!grab.byHand) { if (o.where === 'held') hang(o, o.x + (x - grab.x0) / k); return; } // arrow keys move an object that hangs above the water
      if (o.where === 'tank') { o.where = 'held'; o.fill = 0; }
      o.dragged = true;
      o.x = (x - grab.x - place.x) / k - o.cx;
      o.z = Math.max(0, (place.floor - (y - grab.y)) / k - o.cy) / UP;
      if (overTank(x, y)) o.x = clamp(o.x, -o.left + 0.4, TANK.width - o.right_ - 0.4);
      if (o.solid && !o.flooded && state.level - o.z > o.h && overTank(x, y)) o.flooded = true; // a boat pushed under fills with water
      if (o.flooded && o.z > state.level) o.flooded = false;
    },
    onEnd(i) {
      const o = items[i], dragged = o.dragged, wasFlooded = o.flooded, z = o.z;
      if (!dragged) return;
      o.dragged = false;
      if (!overTank(sx(o.x + o.cx), sy(o.z) - o.cy * place.k)) { toShelf(o); state.chosen = -1; objectS.value = ''; changed(); return; }
      hang(o, o.x);
      if (!o.guess) { changed(); return; }
      if (z < state.level + HANG) { o.z = z; o.flooded = wasFlooded; } else o.z = Math.min(z, state.level + 6);
      letGo(o);
    },
    handles: () => { layout(); return items.flatMap((o, i) => (o.where === 'shelf' ? [] : [{ id: i, x: boxOf(o).cx, y: boxOf(o).cy, label: `${tr(o.name)}: ${T('move left or right with the arrow keys', 'geser ke kiri atau ke kanan dengan tombol panah')}` }])); },
    keyStep: 10,
    cursor: 'default',
    hoverCursor: 'grab',
  });

  const animator = loop((dt) => {
    if (!state.paused) advance(dt);
    draw();
  });
  pause(animator.reduceMotion);
  changed();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.canvas.removeEventListener('pointerdown', markPointer); cv.destroy(); };
}
