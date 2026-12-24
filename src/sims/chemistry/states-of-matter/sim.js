import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { createParticles, GAP } from './particles.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const T_MIN = -20, T_MAX = 120, START = 25;
const CHANGE = 2.6; // s: how long a change of state takes on the screen

// melt: solid up to the first temperature, liquid from the second, both in between (°C). Water has one sharp melting
// point; chocolate and wax are mixtures and go soft first. max: where the plate stops, and why. flat: it lies in the dish as
// it set there. The buttons do not stand in the order of melting, because the lab asks for that order.
const MATERIALS = [
  {
    id: 'water', color: '#4cacec', ice: true, melt: [-1, 1], boil: 100, max: T_MAX, marks: [0, 100],
    name: { en: 'Water', id: 'Air' },
    names: [{ en: 'Ice', id: 'Es' }, { en: 'Water', id: 'Air' }, { en: 'Steam', id: 'Uap air' }],
    pictures: ['ice', 'icehalf', 'water', 'iceflat'],
  },
  {
    id: 'chocolate', color: '#b87241', melt: [30, 34], max: 50, marks: [32],
    name: { en: 'Chocolate', id: 'Cokelat' },
    names: [{ en: 'Hard chocolate', id: 'Cokelat keras' }, { en: 'Melted chocolate', id: 'Cokelat cair' }],
    pictures: ['chocsolid', 'chochalf', 'chocliquid', 'chocflat'],
    stop: {
      en: 'The plate stops at 50 °C. Hotter chocolate scorches: it becomes lumpy, then black and bitter. Burnt chocolate is a new material. It is not a gas, and cooling does not bring the chocolate back.',
      id: 'Pelatnya berhenti pada 50 °C. Cokelat yang lebih panas akan gosong: mula-mula menggumpal, lalu hitam dan pahit. Cokelat gosong adalah zat baru. Itu bukan gas, dan pendinginan tidak mengembalikan cokelatnya.',
    },
  },
  {
    id: 'wax', color: '#ec5b53', melt: [55, 59], max: 90, marks: [57],
    name: { en: 'Candle wax', id: 'Lilin' },
    names: [{ en: 'Hard wax', id: 'Lilin keras' }, { en: 'Melted wax', id: 'Lilin cair' }],
    pictures: ['waxsolid', 'waxhalf', 'waxliquid', 'waxflat'],
    stop: {
      en: 'The plate stops at 90 °C, because much hotter wax can catch fire. That is why people melt wax in a bowl over hot water and never right on a flame.',
      id: 'Pelatnya berhenti pada 90 °C, karena lilin yang jauh lebih panas bisa terbakar. Karena itu orang mencairkan lilin dalam mangkuk di atas air panas, bukan langsung di atas api.',
    },
  },
  {
    id: 'oil', color: '#ecdfa8', flat: true, melt: [23, 25], max: T_MAX, marks: [24],
    name: { en: 'Coconut oil', id: 'Minyak kelapa' },
    names: [{ en: 'Hard coconut oil', id: 'Minyak kelapa beku' }, { en: 'Runny coconut oil', id: 'Minyak kelapa cair' }],
    pictures: ['oilsolid', null, 'oilliquid', 'oilsolid'],
    stop: {
      en: 'The scale ends here, and the oil is still liquid. Much hotter, it would smoke and burn. It would not boil.',
      id: 'Skalanya habis di sini, dan minyaknya masih cair. Kalau jauh lebih panas lagi, minyak berasap dan terbakar, bukan mendidih.',
    },
  },
];

const PHOTOS = {
  ice: new URL('./photos/ice.webp', import.meta.url).href,
  icehalf: new URL('./photos/icehalf.webp', import.meta.url).href,
  iceflat: new URL('./photos/iceflat.webp', import.meta.url).href,
  water: new URL('./photos/water.webp', import.meta.url).href,
  empty: new URL('./photos/empty.webp', import.meta.url).href,
  oilsolid: new URL('./photos/oilsolid.webp', import.meta.url).href,
  oilliquid: new URL('./photos/oilliquid.webp', import.meta.url).href,
  chocsolid: new URL('./photos/chocsolid.webp', import.meta.url).href,
  chochalf: new URL('./photos/chochalf.webp', import.meta.url).href,
  chocliquid: new URL('./photos/chocliquid.webp', import.meta.url).href,
  chocflat: new URL('./photos/chocflat.webp', import.meta.url).href,
  waxsolid: new URL('./photos/waxsolid.webp', import.meta.url).href,
  waxhalf: new URL('./photos/waxhalf.webp', import.meta.url).href,
  waxliquid: new URL('./photos/waxliquid.webp', import.meta.url).href,
  waxflat: new URL('./photos/waxflat.webp', import.meta.url).href,
};
const PHOTO_SHAPE = 640 / 560;
// Places in the picture, in parts of its width and height.
const DISPLAY = { x: 0.5, y: 0.923, w: 0.29, h: 0.08 };
const SURFACE = { x: 0.5, y: 0.5, rx: 0.235, ry: 0.115 };

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const degrees = (v) => `${v < 0 ? '−' : ''}${num(Math.abs(Math.round(v)))}\u00a0°C`;

/** 0 solid, 1 liquid, 2 gas; in between when both are there. */
function phaseAt(m, t) {
  if (m.boil && t >= m.boil) return t > m.boil ? 2 : 1.5;
  return clamp((t - m.melt[0]) / (m.melt[1] - m.melt[0]), 0, 1);
}
const STATES = {
  solid: { en: 'solid', id: 'padat' },
  melting: { en: 'solid + liquid', id: 'padat + cair' },
  liquid: { en: 'liquid', id: 'cair' },
  boiling: { en: 'liquid + gas', id: 'cair + gas' },
  gas: { en: 'gas', id: 'gas' },
};
const stateOf = (phase) => (phase <= 0 ? 'solid' : phase < 1 ? 'melting' : phase === 1 ? 'liquid' : phase < 2 ? 'boiling' : 'gas');

export function mount(rootEl) {
  const main = document.createElement('div'); // the picture with its text below; the controls come beside or under it
  const canvasWrap = document.createElement('div');
  const says = document.createElement('div');
  says.setAttribute('aria-live', 'polite');
  says.style.cssText = 'padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.5;min-height:4.6em';
  main.append(canvasWrap, says);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const width = canvasWrap.clientWidth || 600;
  const cv = createCanvas(canvasWrap, { aspect: width < 600 ? width / (width * 1.875 - 54) : width / (width * 0.46 + 10) });
  cv.canvas.setAttribute('role', 'img');

  const model = createParticles();
  const state = { material: 0, T: START, phase: 0, stopped: false, follow: false, marks: false, paused: false, t: 0 };
  const mat = () => MATERIALS[state.material];
  const target = () => phaseAt(mat(), state.T);
  const FOLLOWED = 24;
  let trail = [];

  // ---- Pictures
  const pictures = {};
  function picture(name) {
    if (!pictures[name]) {
      const img = new Image();
      pictures[name] = { img, ready: false, failed: false };
      img.onload = () => { pictures[name].ready = true; };
      img.onerror = () => { pictures[name].failed = true; };
      img.src = PHOTOS[name];
    }
    return pictures[name];
  }

  // ---- Model
  function freshPiece() {
    state.phase = 0;
    model.reset({ iceLike: !!mat().ice, flat: !!mat().flat });
    trail = [];
    mat().pictures.concat(mat().ice ? 'empty' : []).forEach((name) => name && picture(name));
    if (state.paused) finish();
  }

  function advance(dt) {
    const goal = target(), before = state.phase;
    state.phase = Math.abs(goal - before) <= dt / CHANGE ? goal : before + (Math.sign(goal - before) * dt) / CHANGE;
    model.setPhase(state.phase);
    const below = mat().melt[0] - state.T; // degrees below the melting point: the colder, the smaller the wobble
    model.step(dt, { T: state.T, wobble: 0.085 - 0.05 * clamp(below / 75, 0, 1) });
    state.t += dt;
    if (!state.follow) return;
    const p = model.list[FOLLOWED];
    trail.push({ x: p.x, y: p.y, t: state.t });
    while (trail.length && trail[0].t < state.t - 8) trail.shift();
  }

  /** Go straight to the end of a change: when the motion is paused, and before a measurement. */
  function finish() {
    if (state.phase === target()) return;
    while (state.phase !== target()) advance(0.05);
    for (let i = 0; i < 20; i++) advance(0.05);
    tell();
  }

  function setTemperature(v) {
    const m = mat();
    state.stopped = v > m.max || (v === m.max && !!m.stop);
    state.T = Math.min(v, m.max);
    if (state.T !== v) tempS.value = state.T;
    if (state.paused) finish();
    tell();
  }

  // ---- Picture
  let box = null, dish = null;
  function layout() {
    const W = cv.width, H = cv.height, pad = 10;
    if (W < H) {
      const w = W - 2 * pad, h = w / PHOTO_SHAPE;
      dish = { x: pad, y: 40, w, h };
      const top = dish.y + h + 16, size = Math.min(H - top - 28, W - 2 * pad - 104);
      box = { x: pad, y: top, size };
      box.tube = { x: pad + size + 6, y: top, w: W - 2 * pad - size - 6, h: size };
    } else {
      const top = 62, h = H - top - pad, tube = 104;
      const size = Math.min(h, (W - 3 * pad - tube) * 0.46), w = W - 3 * pad - tube - size;
      dish = { x: pad, y: top, w, h: size };
      box = { x: dish.x + w + pad, y: top, size };
      box.tube = { x: box.x + size + 6, y: top, w: tube, h: size };
    }
    dish.scale = Math.max(dish.w, dish.h * PHOTO_SHAPE); // the photograph fills the panel; its width in pixels
  }
  const inDish = (u, v) => ({ x: dish.x + dish.w / 2 + (u - 0.5) * dish.scale, y: dish.y + dish.h / 2 + (v - 0.5) * (dish.scale / PHOTO_SHAPE) });

  const font = (ctx, size, weight = 600) => { ctx.font = `${weight} ${size}px system-ui, -apple-system, Roboto, sans-serif`; };
  function label(ctx, text, x, y, size, color, align = 'left', weight = 600, most) {
    font(ctx, size, weight);
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.fillText(text, x, y, most);
    ctx.textAlign = 'left';
  }

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    layout();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);
    const tall = W < H, m = mat(), now = stateOf(state.phase);
    const names = m.names.map(tr);
    const what = { solid: names[0], melting: `${names[0]} + ${names[1].toLowerCase()}`, liquid: names[1], boiling: `${names[1]} + ${names[2]?.toLowerCase()}`, gas: names[2] }[now];
    const word = tr(STATES[now]).toUpperCase();
    label(ctx, word, 10, tall ? 28 : 33, tall ? 21 : 27, '#ffffff', 'left', 800);
    const after = ctx.measureText(word).width + (tall ? 20 : 26);
    label(ctx, what, after, tall ? 27 : 32, tall ? 14 : 18, m.color, 'left', 600, W - after - 10);
    if (!tall) label(ctx, T('What you see', 'Yang kamu lihat'), dish.x, dish.y - 9, 13, '#94a3b8');
    label(ctx, T('Its particles, drawn as a model', 'Partikelnya, digambar sebagai model'), box.x, tall ? box.y + box.size + 18 : box.y - 9, 13, '#94a3b8', 'left', 600, tall ? W - 20 : box.size);

    drawDish(ctx, m);
    drawBox(ctx, m);
    drawThermometer(ctx, m);
    drawLens(ctx, tall);
  }

  function drawDish(ctx, m) {
    const { x, y, w, h } = dish, p = state.phase;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.fillStyle = '#334155';
    ctx.fill();
    ctx.clip();
    const show = (name, alpha) => {
      const pic = picture(name);
      if (!pic.ready || alpha <= 0) return pic.ready;
      const at = inDish(0, 0);
      ctx.globalAlpha = alpha;
      ctx.drawImage(pic.img, at.x, at.y, dish.scale, dish.scale / PHOTO_SHAPE);
      ctx.globalAlpha = 1;
      return true;
    };
    const [solid, half, liquid, flat] = m.pictures, from = model.isFresh() ? solid : flat;
    let ok;
    if (p >= 1) ok = show(liquid, 1) && (p <= 1.5 || show('empty', (p - 1.5) * 2));
    else if (model.isFresh() && half) ok = p < 0.5 ? show(from, 1) && show(half, p * 2) : show(half, 1) && show(liquid, p * 2 - 1);
    else ok = show(from, 1) && show(liquid, p);
    if (!ok) {
      const bad = Object.values(pictures).some((q) => q.failed);
      label(ctx, bad ? T('The picture did not load.', 'Gambar gagal dimuat.') : T('Loading the picture…', 'Memuat gambar…'), x + w / 2, y + 30, 14, '#ffffff', 'center');
      label(ctx, degrees(state.T), x + w / 2, y + h - 18, 22, '#ffffff', 'center', 700);
    } else if (p >= 1 && m.boil && (state.T >= m.boil || p > 1)) drawBoiling(ctx);
    // the number on the plate
    const d = inDish(DISPLAY.x, DISPLAY.y);
    if (ok && d.y < y + h) label(ctx, degrees(state.T), d.x, d.y + dish.scale * 0.021, dish.scale * 0.062, state.T >= START ? '#ffb26b' : '#7fd4ff', 'center', 700);
    ctx.restore();
  }

  // Bubbles in the water; above the dish nothing to see (steam), and higher up a white cloud of tiny drops.
  const bubbles = Array.from({ length: 34 }, (_, i) => ({ a: (i * 2.4) % 6.283, r: Math.sqrt(((i * 7) % 34) / 34), born: (i * 0.618) % 1, size: 0.6 + ((i * 5) % 7) / 9 }));
  const puffs = Array.from({ length: 16 }, (_, i) => ({ born: i / 16, side: ((i * 5) % 16) / 16 - 0.5, size: 0.7 + ((i * 7) % 16) / 26 }));
  function drawBoiling(ctx) {
    const s = dish.scale, wet = clamp((2 - state.phase) * 2, 0, 1), t = state.t, steam = clamp((state.phase - 1) * 6, 0, 1) * wet;
    const c = inDish(SURFACE.x, SURFACE.y);
    if (state.T >= mat().boil) for (const b of bubbles) { // none while steam turns back into water
      const life = (t * 1.3 + b.born) % 1, bx = c.x + Math.cos(b.a) * b.r * SURFACE.rx * s, by = c.y + Math.sin(b.a) * b.r * SURFACE.ry * s;
      const r = s * 0.024 * b.size * Math.sqrt(life), alpha = wet * (life > 0.85 ? (1 - life) / 0.15 : 1);
      ctx.beginPath();
      ctx.ellipse(bx, by, r * 1.15, r * 0.85, 0, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(226,240,248,${0.32 * alpha})`;
      ctx.fill();
      ctx.lineWidth = Math.max(0.8, s * 0.0022);
      ctx.strokeStyle = `rgba(255,255,255,${0.75 * alpha})`;
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(bx - r * 0.35, by - r * 0.35, r * 0.28, r * 0.16, -0.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${0.9 * alpha})`;
      ctx.fill();
    }
    for (const q of puffs) {
      const life = (t * 0.16 + q.born) % 1, sway = Math.sin(t * 0.7 + q.born * 20) * 0.03 * life;
      const at = inDish(0.62 + 0.14 * life + q.side * (0.16 + 0.2 * life) + sway, 0.15 - 0.2 * life), r = s * (0.05 + 0.09 * life) * q.size; // it drifts to the right, away from its name
      const g = ctx.createRadialGradient(at.x, at.y, 0, at.x, at.y, r), a = 0.55 * steam * Math.sin(Math.PI * Math.min(1, life * 1.15)) ;
      g.addColorStop(0, `rgba(255,255,255,${Math.max(0, a)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(at.x - r, at.y - r, 2 * r, 2 * r);
    }
    if (state.phase < 1.12) return;
    const size = clamp(s * 0.03, 11, 14);
    const note = (text, u, v) => {
      const at = inDish(0, v);
      font(ctx, size, 700);
      const w = ctx.measureText(text).width + 12, x = clamp(inDish(u, v).x - w / 2, dish.x + 4, dish.x + dish.w - w - 4);
      ctx.fillStyle = 'rgba(15,23,42,0.78)';
      ctx.beginPath();
      ctx.roundRect(x, at.y - size * 0.95, w, size * 1.6, 5);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(text, x + 6, at.y + size * 0.22);
    };
    if (steam > 0.3) note(T('White cloud: tiny drops of water', 'Awan putih: tetes air yang sangat kecil'), 0, 0.075);
    note(T('Steam: a gas you cannot see', 'Uap air: gas yang tidak terlihat'), 0.5, 0.215);
  }

  // The particles
  let sprite = null;
  function ball(color, r) {
    const key = `${color} ${r.toFixed(2)}`;
    if (sprite?.key === key) return sprite;
    const scale = Math.max(2, window.devicePixelRatio || 1), size = Math.ceil(2 * r * scale) + 2, c = document.createElement('canvas');
    c.width = size; c.height = size;
    const g = c.getContext('2d'), mid = size / 2, R = r * scale;
    g.beginPath();
    g.arc(mid, mid, R, 0, Math.PI * 2);
    g.fillStyle = color;
    g.fill();
    const shade = g.createRadialGradient(mid - R * 0.35, mid - R * 0.4, R * 0.05, mid, mid, R);
    shade.addColorStop(0, 'rgba(255,255,255,0.85)');
    shade.addColorStop(0.3, 'rgba(255,255,255,0.18)');
    shade.addColorStop(0.65, 'rgba(0,0,0,0)');
    shade.addColorStop(1, 'rgba(0,0,0,0.45)');
    g.fillStyle = shade;
    g.fill();
    sprite = { key, canvas: c, half: size / 2 / scale };
    return sprite;
  }

  function drawBox(ctx, m) {
    const { x, y, size } = box, at = (p) => [x + p.x * size, y + (1 - p.y) * size];
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(x, y, size, size, 6);
    ctx.fill();
    ctx.save();
    ctx.clip();
    const s = ball(m.color, (GAP / 2) * 0.98 * size);
    for (const p of model.list) {
      const [px, py] = at(p);
      ctx.drawImage(s.canvas, px - s.half, py - s.half, 2 * s.half, 2 * s.half);
    }
    if (state.follow) {
      for (const [w, color] of [[4, 'rgba(15,23,42,0.75)'], [2, '#fde047']]) {
        ctx.lineWidth = w;
        ctx.strokeStyle = color;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        trail.forEach((p, i) => { const [px, py] = at(p); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); });
        ctx.stroke();
        const [px, py] = at(model.list[FOLLOWED]);
        ctx.beginPath();
        ctx.arc(px, py, s.half + 1, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    ctx.restore();
    ctx.beginPath();
    ctx.roundRect(x, y, size, size, 6);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#94a3b8';
    ctx.stroke();
  }

  function drawThermometer(ctx, m) {
    const { x, y, w, h } = box.tube, cx = x + w * 0.52, r = 7, bulb = 13, top = y + r + 2, bottom = y + h - 2 * bulb - 8;
    const yOf = (t) => bottom - ((t - T_MIN) / (T_MAX - T_MIN)) * (bottom - top);
    ctx.beginPath();
    ctx.roundRect(cx - r, top - r, 2 * r, bottom - top + r + bulb, r);
    ctx.arc(cx, bottom + bulb, bulb, 0, Math.PI * 2);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(cx, bottom + bulb, bulb - 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 3, yOf(state.T), 6, bottom + bulb - yOf(state.T));
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.fillRect(cx - r + 2, top, 1.6, bottom - top);
    for (let t = T_MIN; t <= T_MAX; t += 10) {
      const long = t % 20 === 0;
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx + r + 1, yOf(t));
      ctx.lineTo(cx + r + (long ? 7 : 4), yOf(t));
      ctx.stroke();
      if (long) label(ctx, num(t).replace('-', '−'), cx + r + 9, yOf(t) + 4, 11, '#cbd5e1');
    }
    if (m.max < T_MAX) { // the part of the scale where this material burns
      const y0 = yOf(T_MAX) - r, y1 = yOf(m.max);
      ctx.save();
      ctx.beginPath();
      ctx.rect(cx - r, y0, 2 * r, y1 - y0);
      ctx.clip();
      ctx.fillStyle = 'rgba(15,23,42,0.35)';
      ctx.fillRect(cx - r, y0, 2 * r, y1 - y0);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 2;
      for (let k = y0 - 20; k < y1 + 20; k += 7) { ctx.beginPath(); ctx.moveTo(cx - r, k + 14); ctx.lineTo(cx + r, k); ctx.stroke(); }
      ctx.restore();
      label(ctx, T('too hot', 'terlalu'), cx - r - 4, (y0 + y1) / 2, 11, '#fca5a5', 'right');
      if (getLocale() === 'id') label(ctx, 'panas', cx - r - 4, (y0 + y1) / 2 + 13, 11, '#fca5a5', 'right');
    }
    if (state.marks) {
      m.marks.forEach((t, i) => {
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.moveTo(cx - r - 1, yOf(t));
        ctx.lineTo(cx - r - 8, yOf(t) - 5);
        ctx.lineTo(cx - r - 8, yOf(t) + 5);
        ctx.fill();
        label(ctx, i ? T('boils', 'didih') : T('melts', 'leleh'), cx - r - 10, yOf(t) + 4, 11, '#fde047', 'right');
      });
    }
  }

  // The lens on the photograph, and the two lines that lead to the box of particles
  function drawLens(ctx, tall) {
    const gas = state.phase >= 1.75, at = gas ? inDish(0.66, 0.37) : inDish(0.5, 0.55), r = 9;
    const [a, b] = tall ? [[box.x, box.y], [box.x + box.size, box.y]] : [[box.x, box.y], [box.x, box.y + box.size]];
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    for (const [x, y] of [a, b]) {
      const d = Math.hypot(x - at.x, y - at.y);
      ctx.moveTo(at.x + ((x - at.x) * r) / d, at.y + ((y - at.y) * r) / d);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (const [w, color] of [[4, 'rgba(15,23,42,0.6)'], [2, '#ffffff']]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // ---- What the page says
  let told = '';
  function tell() {
    const m = mat(), goal = target(), p = state.phase, [solid, liquid] = m.names.map((n) => tr(n));
    let say;
    if (goal > p) say = p < 1 ? T(`${solid}: melting…`, `${solid}: sedang mencair…`) : T('The water boils away…', 'Airnya mendidih dan menguap…');
    else if (goal < p) say = p > 1 ? T('The steam turns back into water…', 'Uap airnya mengembun menjadi air…') : T(`${liquid}: turning solid again…`, `${liquid}: menjadi padat lagi…`);
    else if (p === 2) say = T('All the water is steam now. The dish only looks empty: you cannot see steam.', 'Semua airnya sudah menjadi uap air. Cawannya hanya tampak kosong: uap air tidak terlihat.');
    else if (p > 1) say = T('The water boils. Part of it is still liquid, part of it is steam.', 'Airnya mendidih. Sebagian masih cair, sebagian sudah menjadi uap air.');
    else if (p === 1) say = T(`${liquid}: liquid. It takes the shape of the dish.`, `${liquid}: wujudnya cair. Bentuknya mengikuti cawan.`);
    else if (p > 0) {
      say = m.melt[1] - m.melt[0] > 2
        ? T(`${tr(m.name)}: soft. Part of it is solid, part of it is liquid. It is a mixture, so it does not melt at one exact temperature.`, `${tr(m.name)}: lembek. Sebagian padat, sebagian cair. Bahan ini campuran, jadi tidak mencair tepat pada satu suhu.`)
        : T(`${solid} and ${liquid.toLowerCase()} together. At this temperature both can be there.`, `${solid} dan ${liquid.toLowerCase()} bersama-sama. Pada suhu ini keduanya bisa ada.`);
    } else if (m.flat) say = T(`${solid}: solid. It set in the dish, so it has the shape of the dish.`, `${solid}: wujudnya padat. Minyak ini membeku di dalam cawan, jadi bentuknya seperti cawan.`);
    else say = model.isFresh() ? T(`${solid}: solid.`, `${solid}: wujudnya padat.`) : T(`${solid}: solid again, now in the shape of the dish.`, `${solid}: padat lagi, sekarang berbentuk seperti cawan.`);
    if (state.stopped && m.stop) say = `${say} ${tr(m.stop)}`;
    if (say !== told) {
      told = say;
      says.textContent = say;
      cv.canvas.setAttribute('aria-label', T(`A glass dish with ${tr(m.name).toLowerCase()} on a plate that heats and cools, a box with 42 particles, and a thermometer. ${say}`,
        `Cawan kaca berisi ${tr(m.name).toLowerCase()} di atas pelat pemanas dan pendingin, kotak berisi 42 partikel, dan termometer. ${say}`));
    }
  }

  // ---- Controls
  const materialBox = document.createElement('div');
  materialBox.setAttribute('role', 'group');
  materialBox.setAttribute('aria-label', T('Material', 'Bahan'));
  materialBox.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-2)';
  const big = (b) => { b.el.style.minHeight = '44px'; b.el.style.fontSize = '1rem'; b.el.style.justifyContent = 'center'; b.el.style.paddingInline = '4px'; return b; };
  const matButtons = MATERIALS.map((m, i) => big(button({ label: m.name, onClick: () => choose(i) })));
  matButtons.forEach((b) => materialBox.appendChild(b.el));
  function choose(i) {
    state.material = i;
    matButtons.forEach((b, k) => { b.el.classList.toggle('btn--primary', k === i); b.el.setAttribute('aria-pressed', String(k === i)); });
    if (state.T > mat().max) { state.T = mat().max; tempS.value = state.T; state.stopped = true; } else state.stopped = false;
    freshPiece();
    tell();
  }
  registerParam('material', { get: () => mat().id, set: (v) => { const i = MATERIALS.findIndex((m) => m.id === v); if (i >= 0) choose(i); }, initial: 'water' });

  const tempS = slider({
    label: { en: 'Temperature of the plate', id: 'Suhu pelat' }, key: 'temp', min: T_MIN, max: T_MAX, step: 1, value: START, format: degrees,
    onInput: setTemperature,
  });
  const steps = document.createElement('div');
  steps.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:var(--space-2)';
  for (const d of [-10, -1, 1, 10]) {
    const b = big(button({ label: `${d < 0 ? '−' : '+'}${Math.abs(d)}°`, onClick: () => tempS.apply(state.T + d) }));
    b.el.style.color = '#fff';
    b.el.style.background = d < 0 ? '#1d4ed8' : '#c2410c';
    b.el.setAttribute('aria-label', d < 0 ? T(`Cool by ${-d} degrees`, `Dinginkan ${-d} derajat`) : T(`Heat by ${d} degrees`, `Panaskan ${d} derajat`));
    steps.appendChild(b.el);
  }
  const pauseB = button({ label: '', onClick: () => pause(!state.paused) });
  function pause(on) {
    state.paused = on;
    pauseB.label = on ? { en: 'Play', id: 'Jalankan' } : { en: 'Pause', id: 'Jeda' };
    if (on) finish();
  }
  const newB = button({ label: { en: 'New piece', id: 'Potongan baru' }, onClick: () => { freshPiece(); tell(); } });
  const followT = toggle({ label: { en: 'Follow one particle', id: 'Ikuti satu partikel' }, key: 'follow', onChange: (v) => { state.follow = v; trail = []; } });
  const marksT = toggle({ label: { en: 'Show melting and boiling points', id: 'Tampilkan titik leleh dan titik didih' }, key: 'marks', onChange: (v) => { state.marks = v; } });
  ctrlPanel.append(materialBox, tempS.el, steps, row(pauseB, newB), followT.el, marksT.el);

  const lab = labPanel({
    title: { en: 'Lab: which melts first?', id: 'Lab: mana yang mencair lebih dulu?' },
    filename: 'states-of-matter-lab.csv',
    predict: {
      en: 'Chocolate, candle wax, coconut oil and ice all start at −20 °C. You heat them slowly. In which order will they melt? Write the first one first.',
      id: 'Cokelat, lilin, minyak kelapa, dan es semuanya mulai dari −20 °C. Kamu memanaskannya perlahan. Bagaimana urutan mencairnya? Tulis yang pertama mencair paling depan.',
    },
    procedure: [
      { en: 'Cool the plate to −20 °C. Then press Water, so that a new piece lies in the dish.', id: 'Dinginkan pelat sampai −20 °C. Lalu tekan Air, supaya ada potongan baru di cawan.' },
      { en: 'Heat in steps of 10°. When the state changes, go back 10° and heat again in steps of 1°. Record at the first temperature where you see any liquid.', id: 'Panaskan setiap kali 10°. Saat wujudnya berubah, mundur 10°, lalu panaskan lagi setiap kali 1°. Catat pada suhu pertama saat kamu melihat ada yang cair.' },
      { en: 'Do steps 1 and 2 again with chocolate, with candle wax and with coconut oil.', id: 'Ulangi langkah 1 dan 2 dengan cokelat, lilin, dan minyak kelapa.' },
      { en: 'Now heat each of the four to the end of its scale, in steps of 10°. Does it become a gas? Record if it does. Read what the page says where the plate stops.', id: 'Sekarang panaskan keempat bahan satu per satu sampai skalanya habis, setiap kali 10°. Apakah bahan itu menjadi gas? Catat kalau ya. Baca penjelasan di bawah gambar saat pelat berhenti.' },
    ],
    columns: [
      { key: 'material', label: { en: 'Material', id: 'Bahan' } },
      { key: 'T', label: { en: 'Temperature (°C)', id: 'Suhu (°C)' } },
      { key: 'state', label: { en: 'State', id: 'Wujud' } },
    ],
    graph: false,
    conclude: {
      en: 'In which order do the four melt? Give the temperature for each. Which of them are liquid on a hot day of 35\u00a0°C, and how do you know?',
      id: 'Bagaimana urutan mencairnya keempat bahan itu? Tulis suhu masing-masing. Mana yang cair pada hari yang panas, 35\u00a0°C, dan dari mana kamu tahu?',
    },
    source: () => {
      finish();
      return { material: tr(mat().name), T: Math.round(state.T), state: tr(STATES[stateOf(state.phase)]) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => {
    if (!state.paused) advance(dt);
    draw();
    tell();
  });
  choose(0);
  pause(animator.reduceMotion);
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
