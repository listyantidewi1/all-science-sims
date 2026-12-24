import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, toggle, select, slider, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { FIRST, LAST, DIRS, SEASONS, makeDay, weatherAt, sunAt, skyWord } from './model.js';
import { makeSky, makeLand, makeSnow, makeTree, drawTree, view, drawPole, drawSock, drawVane, drawShadow, drawPuddle, drawRain, random, clamp, mix, smooth } from './scenery.js';
// Rendered with Blender for this sim, in centimetres; the scales, the red liquid, the water and the letters are drawn here.
import screenPic from './screen.webp';
import thermoPic from './thermo.webp';
import gaugePic from './gauge.webp';
import vanePic from './vane.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const START_HOUR = 16;
const LETTERS = { en: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'], id: ['U', 'TL', 'T', 'TG', 'S', 'BD', 'B', 'BL'] };
const RAIN_TOP = 60; // mm on the scale of the gauge
const SWITCH = 1.1; // s for the instruments to go to a new reading
const clock = (h) => T(`${h}:00`, `${h}.00`);

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  const book = document.createElement('div'); // the three boxes for the readings
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-2) var(--space-4) var(--space-3);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-size:var(--type-md)';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.cssText = 'font-weight:600;min-height:3em';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(facts, message, note);
  main.append(canvasWrap, book, status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const letters = LETTERS[getLocale() === 'id' ? 'id' : 'en'];
  const state = { four: false, two: 'dry', year: 'winter', day: 1, hour: START_HOUR, numbers: false, moving: !still };
  const season = () => (state.four ? state.year : state.two);
  let day = makeDay('dry', 1), now = weatherAt(day, START_HOUR);
  const shown = { temp: now.temp, mm: now.mm, cloud: now.cloud, wind: now.wind, dir: now.dir * 45, hour: START_HOUR, wet: 0, snow: 0 };
  const read = { temp: '', mm: '', dir: '' }, right = { temp: null, mm: null, dir: null };
  let time = 0, spin = 0, driftE = 0, driftN = 0, dirty = true;

  // ---- Sizes. The picture is a scene with a row of three close-ups under it.
  const narrowAt = (w) => w < 560;
  const sceneH = (w) => (narrowAt(w) ? 212 : Math.round(clamp(w * 0.34, 236, 300)));
  const closeH = (w) => (narrowAt(w) ? 246 : 268);
  const cv = createCanvas(canvasWrap, { aspect: (w) => w / (sceneH(w) + closeH(w)) });
  cv.canvas.setAttribute('role', 'img');

  const pics = {};
  for (const [name, src] of Object.entries({ screen: screenPic, thermo: thermoPic, gauge: gaugePic, vane: vanePic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, a plain drawing stands in its place
  }

  // ---- The scene
  const paintSky = makeSky(), sheets = new Map();
  let sheetKey = '';
  /** Pictures that are drawn once for each size and place. */
  function made(name, make) {
    const key = `${cv.width} ${cv.canvas.width}`;
    if (key !== sheetKey) { sheets.clear(); sheetKey = key; }
    if (!sheets.has(name)) sheets.set(name, make());
    return sheets.get(name);
  }
  function drawScene(ctx, W, H) {
    const narrow = narrowAt(W), dpr = cv.canvas.width / W, s = narrow ? 52 : H / 3.8, base = H - (narrow ? 38 : 34), horizon = base - 1.62 * s, mid = W / 2;
    const wide = narrow ? 1 : 1.4, X = [-2.35, -0.95, 0.72, 2.3].map((m) => mid + m * wide * s), place = state.four ? state.year : 'java';
    const sun = sunAt(season(), shown.hour), light = smooth(-11, 6, sun.height), wet = shown.wet, away = ((shown.dir + 180) * Math.PI) / 180, te = Math.sin(away), tn = Math.cos(away);
    const swing = state.moving ? 1 : 0, w = shown.wind;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
    paintSky(ctx, W, H, horizon, { cloud: shown.cloud, grey: clamp((shown.cloud - 0.62) * 1.1 + (day.mm ? 0.25 : 0) * smooth(0.7, 1, shown.cloud) + wet * 0.3), light, x: -driftE, y: driftN });
    ctx.drawImage(made(`land ${place}`, () => makeLand(W, H, horizon, dpr, place)), 0, 0, W, H);
    const mist = 0.8 * smooth(0.72, 1, shown.cloud) * (day.mm ? 1 : 0.35); // thick clouds and rain hide the hills
    if (mist > 0.02) { const g = ctx.createLinearGradient(0, horizon - 78, 0, horizon + 26), air = `${Math.round(166 - 26 * wet)},${Math.round(176 - 26 * wet)},${Math.round(186 - 26 * wet)}`; g.addColorStop(0, `rgba(${air},0)`); g.addColorStop(0.3, `rgba(${air},${mist * (0.3 + 0.55 * wet)})`); g.addColorStop(0.62, `rgba(${air},${mist * (0.55 + 0.45 * wet)})`); g.addColorStop(0.76, `rgba(${air},${mist * (0.4 + 0.45 * wet)})`); g.addColorStop(1, 'rgba(150,165,150,0)'); ctx.fillStyle = g; ctx.fillRect(0, horizon - 78, W, 104); }
    if (shown.snow > 0.01) { ctx.globalAlpha = shown.snow; ctx.drawImage(made('snow', () => makeSnow(W, H, horizon, dpr)), 0, 0, W, H); ctx.globalAlpha = 1; }
    // water that stands on the grass after a shower
    const pool = shown.snow > 0.2 ? 0 : clamp(shown.mm / 14);
    if (pool > 0.03) for (const [a, b, r] of [[0.33, 0.62, 58], [0.66, 0.8, 74], [0.9, 0.5, 40], [0.1, 0.86, 46]]) {
      drawPuddle(ctx, a * W, horizon + b * (H - horizon), r * (narrow ? 0.62 : 1) * (0.35 + 0.65 * pool), a * 20, shown.cloud > 0.6 ? '176,188,200' : '170,204,230', Math.min(1, pool * 2));
    }
    const P = X.map((x) => view(x, base, s, horizon, mid));
    const lit = 0.34 * smooth(4, 14, sun.height) * (1 - smooth(0.45, 0.95, shown.cloud)) * (1 - wet);
    const shade = (i, bars) => drawShadow(ctx, P[i], sun, bars, lit);
    shade(0, [[0, 0, 0, 2.7, 0.025]]);
    shade(1, [[-0.25, 0, 0, 1.2, 0.03], [0.25, 0, 0, 1.2, 0.03], [0, 0, 1.2, 1.88, 0.34]]);
    shade(2, [[0, 0, 0, 0.8, 0.05], [0, 0, 0.72, 1.3, 0.13]]);
    shade(3, [[0, 0, 0, 3.05, 0.03]]);
    // the tree far behind bends away from the wind
    const foot = horizon + s * 0.42, treeH = foot - (narrow ? 12 : 10), tree = made(`tree ${place}`, () => makeTree(treeH, dpr, place));
    drawTree(ctx, tree, mix(X[1], X[2], narrow ? 0.62 : 0.55), foot, te * Math.min(24, w * 0.7) * (treeH / 150), swing * Math.min(5, w * 0.16) * Math.sin(time * 1.7));
    // wind sock
    if (tn < 0) drawPole(ctx, P[0], 2.72, 0.03, s); // the sock is in front of its pole or behind it
    drawSock(ctx, P[0], s, { te, tn, wind: w, t: time });
    if (tn >= 0) drawPole(ctx, P[0], 2.72, 0.03, s);
    // thermometer screen: the picture is 1.0 m wide and 2.15 m high, its foot 0.055 m above the lower edge
    const box = { x: X[1] - 0.5 * s, y: base - 2.095 * s, w: s, h: 2.15 * s };
    if (pics.screen) ctx.drawImage(pics.screen, box.x, box.y, box.w, box.h);
    else { ctx.fillStyle = '#e8ecef'; ctx.fillRect(X[1] - 0.3 * s, base - 1.85 * s, 0.6 * s, 0.66 * s); for (const q of [-0.28, 0.23]) ctx.fillRect(X[1] + q * s, base - 1.2 * s, 0.05 * s, 1.2 * s); ctx.strokeStyle = '#8a969f'; for (let i = 1; i < 9; i++) { ctx.beginPath(); ctx.moveTo(X[1] - 0.27 * s, base - (1.22 + i * 0.065) * s); ctx.lineTo(X[1] + 0.27 * s, base - (1.22 + i * 0.065) * s); ctx.stroke(); } }
    // rain gauge on its post
    const gw = 0.3 * s, post = 0.085 * s, g = ctx.createLinearGradient(X[2] - post / 2, 0, X[2] + post / 2, 0);
    g.addColorStop(0, '#8a6a49'); g.addColorStop(1, '#57402b'); ctx.fillStyle = g; ctx.fillRect(X[2] - post / 2, base - 0.86 * s, post, 0.86 * s);
    gauge(ctx, X[2] - gw / 2, base - 1.3 * s, gw, false);
    // wind vane and cups
    drawPole(ctx, P[3], 3.0, 0.028, s);
    const gusts = swing * (3.2 * Math.sin(time * 1.3) + 2.2 * Math.sin(time * 2.9 + 1)), from = ((shown.dir + gusts) * Math.PI) / 180;
    drawVane(ctx, P[3], s, { fe: Math.sin(from), fn: Math.cos(from), spin });
    // dark clouds, rain and night take light away
    const gloom = 0.2 * smooth(0.6, 1, shown.cloud) * light;
    if (gloom > 0.01) { const dim = ctx.createLinearGradient(0, horizon - 70, 0, horizon + 20); dim.addColorStop(0, 'rgba(36,48,62,0)'); dim.addColorStop(1, `rgba(36,48,62,${gloom})`); ctx.fillStyle = dim; ctx.fillRect(0, 0, W, H); }
    if (light < 0.99) { ctx.fillStyle = `rgba(6,10,28,${0.72 * (1 - light)})`; ctx.fillRect(0, 0, W, H); }
    if (wet > 0.05 && now.falling) {
      if (!now.snow) { ctx.fillStyle = `rgba(178,190,202,${0.16 * wet})`; ctx.fillRect(0, 0, W, H); }
      drawRain(ctx, W, H, { rate: now.rate, snow: now.snow, side: te * Math.min(1.2, w / 18), t: time });
    }
    ctx.restore();
    // names on the lawn
    const names = [T('wind sock', 'kantong angin'), T('thermometer inside', 'termometer di dalam'), T('rain gauge', 'penakar hujan'), T('wind vane and cups', 'penunjuk arah angin')];
    ctx.textAlign = 'center'; ctx.font = `600 ${narrow ? 11 : 13}px ${FONT}`;
    names.forEach((name, i) => {
      const words = name.split(' '), half = Math.ceil(words.length / 2), lines = narrow && words.length > 1 ? (words.length === 3 && words[0].length < 6 ? [words.slice(0, 2).join(' '), words[2]] : [words.slice(0, half === 2 && words[0].length > 9 ? 1 : half).join(' '), words.slice(half === 2 && words[0].length > 9 ? 1 : half).join(' ')]) : [name];
      const wd = Math.max(...lines.map((l) => ctx.measureText(l).width)) + 12, lh = narrow ? 13 : 16, y = base + (narrow ? 6 : 8), hh = lines.length * lh + 4, x = clamp(X[i], wd / 2 + 3, W - wd / 2 - 3);
      ctx.fillStyle = 'rgba(10,20,30,0.72)'; ctx.beginPath(); ctx.roundRect(x - wd / 2, y, wd, hh, 5); ctx.fill();
      ctx.fillStyle = '#fff'; lines.forEach((l, k) => ctx.fillText(l, x, y + lh * (k + 1) - (narrow ? 2 : 2.5)));
    });
  }

  // ---- The close-ups
  const range = () => (state.four ? { lo: -10, hi: 40, mark: 2 } : { lo: 15, hi: 40, mark: 1 });
  /** Water in the tube. The picture is 6.6 cm wide and 13 cm high; 1 mm of rain stands 0.13 cm high in it. */
  function gauge(ctx, x, y, w, scale) {
    const k = w / 6.6, Z = (z) => y + (11.5 - z) * k, Q = (q) => x + (q + 3.3) * k;
    ctx.save();
    if (scale) { ctx.beginPath(); ctx.rect(x - 4, y - 4, w + 8, 12.2 * k); ctx.clip(); }
    if (pics.gauge) ctx.drawImage(pics.gauge, 0, 0, pics.gauge.width, pics.gauge.height * (scale ? 1 : 0.92), x, y, w, w * (13 / 6.6) * (scale ? 1 : 0.92));
    else { ctx.fillStyle = '#eef1f2'; ctx.fillRect(Q(-3.2), Z(10.2), 6.4 * k, 9.7 * k); ctx.fillStyle = '#d5e2e6'; ctx.fillRect(Q(-2.75), Z(9.6), 3.4 * k, 8.8 * k); ctx.fillStyle = '#2f7a4d'; ctx.fillRect(Q(-3.05), Z(11.1), 4 * k, 1.75 * k); ctx.fillRect(Q(-2.9), Z(1), 3.7 * k, 0.65 * k); }
    const top = Z(1 + shown.mm * 0.13), left = Q(-2.57), wide = 3.04 * k;
    if (shown.mm > 0.15) {
      const g = ctx.createLinearGradient(left, 0, left + wide, 0);
      g.addColorStop(0, 'rgba(22,84,138,0.86)'); g.addColorStop(0.22, 'rgba(66,146,204,0.7)'); g.addColorStop(0.62, 'rgba(104,178,226,0.64)'); g.addColorStop(1, 'rgba(24,90,146,0.86)');
      ctx.fillStyle = g; ctx.fillRect(left, top, wide, Z(1) - top);
      if (scale) { ctx.fillStyle = 'rgba(205,234,250,0.95)'; ctx.beginPath(); ctx.ellipse(left + wide / 2, top, wide / 2, Math.min(2.4, 0.16 * k), 0, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(16,72,122,0.9)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(left, top); ctx.lineTo(left + wide, top); ctx.stroke(); }
    }
    ctx.restore();
    if (!scale) return;
    ctx.fillStyle = '#111827'; ctx.textAlign = 'left';
    for (let v = 0; v <= RAIN_TOP; v += 2) { const main_ = v % 10 === 0; ctx.fillRect(Q(0.72), Z(1 + v * 0.13) - 0.5, (main_ ? 0.75 : 0.42) * k, main_ ? 1.4 : 1); }
    ctx.font = `700 ${Math.max(11, 0.72 * k)}px ${FONT}`;
    for (let v = 0; v <= RAIN_TOP; v += 10) ctx.fillText(num(v), Q(1.66), Z(1 + v * 0.13) + 4);
    ctx.font = `600 ${Math.max(10.5, 0.62 * k)}px ${FONT}`; ctx.fillText('mm', Q(1.2), Z(9.3));
  }
  function drawThermo(ctx, x, y, h) {
    const k = h / 20.6, w = 7.2 * k, Z = (z) => y + (20.3 - z) * k, Q = (q) => x + (q + 3.6) * k, { lo, hi, mark } = range(), at = (v) => Z(4.9 + ((v - lo) / (hi - lo)) * 13.5);
    if (pics.thermo) ctx.drawImage(pics.thermo, x, y, w, h);
    else { ctx.fillStyle = '#f4f6f5'; ctx.beginPath(); ctx.roundRect(Q(-3.3), Z(20), 6.6 * k, 20 * k, 10); ctx.fill(); ctx.fillStyle = '#c3ccd0'; ctx.fillRect(Q(-0.2), Z(19), 0.4 * k, 16 * k); ctx.fillStyle = '#c0181a'; ctx.beginPath(); ctx.ellipse(Q(0), Z(2.3), 0.6 * k, 0.8 * k, 0, 0, 7); ctx.fill(); }
    const v = clamp(shown.temp, lo, hi), r = Math.max(1.5, 0.13 * k), g = ctx.createLinearGradient(Q(0) - r, 0, Q(0) + r, 0);
    g.addColorStop(0, '#a30d10'); g.addColorStop(0.4, '#ee3a35'); g.addColorStop(1, '#960a0e');
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(Q(0) - r, at(v), 2 * r, Z(3.1) - at(v), [r, r, 0, 0]); ctx.fill();
    ctx.fillStyle = '#111827';
    for (let q = lo; q <= hi; q += mark) { const big = (q % 10 === 0 ? 0.92 : q % 5 === 0 ? 0.78 : 0.46) * (q < 0 && q === lo ? 0.55 : mark === 1 ? 1 : 0.8), y0 = at(q) - 0.5; ctx.fillRect(Q(0.42), y0, big * k, q % 5 ? 1 : 1.4); ctx.fillRect(Q(-0.42) - big * k, y0, big * k, q % 5 ? 1 : 1.4); }
    ctx.textAlign = 'center'; ctx.font = `700 ${mark === 1 ? Math.max(11, 1.05 * k) : 10.5}px ${FONT}`;
    for (let q = lo; q <= hi; q += mark === 1 ? 5 : 10) { const text = q < 0 ? `−${-q}` : num(q); ctx.fillText(text, Q(q < 0 ? 2.1 : 2.38), at(q) + 4); if (q >= 0) ctx.fillText(text, Q(-2.38), at(q) + 4); }
    ctx.font = `600 ${Math.max(11, 0.95 * k)}px ${FONT}`; ctx.fillText('°C', Q(2.35), Z(2.6) + 4);
  }
  function drawDial(ctx, x, y, r) {
    const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
    ctx.fillStyle = 'rgba(8,26,12,0.35)'; ctx.beginPath(); ctx.arc(x + 3, y + 4, r, 0, 7); ctx.fill();
    g.addColorStop(0, '#fbfcfb'); g.addColorStop(1, '#d9dfde'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    ctx.strokeStyle = '#6b7780'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#111827'; ctx.strokeStyle = '#111827';
    for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16, l = i % 4 ? 0.035 : 0.08; ctx.lineWidth = i % 4 ? 0.8 : 1.5; ctx.beginPath(); ctx.moveTo(x + Math.sin(a) * r * 0.69, y - Math.cos(a) * r * 0.69); ctx.lineTo(x + Math.sin(a) * r * (0.69 - l), y - Math.cos(a) * r * (0.69 - l)); ctx.stroke(); }
    ctx.textAlign = 'center';
    letters.forEach((letter, i) => {
      const a = (i * Math.PI) / 4, size = Math.max(10.5, r * (i % 2 ? 0.17 : 0.235)); ctx.font = `700 ${size}px ${FONT}`;
      ctx.fillText(letter, x + Math.sin(a) * r * 0.84, y - Math.cos(a) * r * 0.84 + size * 0.36);
    });
    const swing = state.moving ? 3.2 * Math.sin(time * 1.3) + 2.2 * Math.sin(time * 2.9 + 1) : 0, a = ((shown.dir + swing - 90) * Math.PI) / 180, k = (r * 0.62) / 14.4; // the head of the arrow points to where the wind comes from
    for (const dark of [true, false]) {
      ctx.save(); ctx.translate(x + (dark ? 3 : 0), y + (dark ? 4 : 0)); ctx.rotate(a);
      if (dark) { ctx.globalAlpha = 0.25; ctx.fillStyle = '#0b1a10'; }
      if (!dark && pics.vane) ctx.drawImage(pics.vane, -15 * k, -6 * k, 30 * k, 12 * k);
      else { if (!dark) ctx.fillStyle = '#2b3238'; ctx.fillRect(-11 * k, -0.45 * k, 21 * k, 0.9 * k); if (!dark) ctx.fillStyle = '#c52a1e'; ctx.beginPath(); ctx.moveTo(14.4 * k, 0); ctx.lineTo(9.5 * k, 2.6 * k); ctx.lineTo(9.5 * k, -2.6 * k); ctx.closePath(); ctx.fill(); if (!dark) ctx.fillStyle = '#4d5c69'; ctx.beginPath(); ctx.moveTo(-6.2 * k, 0); ctx.lineTo(-14.2 * k, 4.4 * k); ctx.lineTo(-12.2 * k, 0); ctx.lineTo(-14.2 * k, -4.4 * k); ctx.closePath(); ctx.fill(); }
      ctx.restore();
    }
  }
  /** Behind the instruments: the slats inside the screen, soft grass and sky, grass from above. */
  function backs(w, h, dpr) {
    return [0, 1, 2].map((i) => {
      const c = document.createElement('canvas'), x = c.getContext('2d'), rnd = random(40 + i);
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); x.scale(dpr, dpr);
      if (i === 0) for (let y = -8; y < h; y += 19) { const g = x.createLinearGradient(0, y, 0, y + 19); g.addColorStop(0, '#6f7a80'); g.addColorStop(0.2, '#aab4b8'); g.addColorStop(0.85, '#d5dbdc'); g.addColorStop(1, '#59646a'); x.fillStyle = g; x.fillRect(0, y, w, 19); }
      if (i === 1) { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#b9d3df'); g.addColorStop(0.42, '#c3d6c6'); g.addColorStop(0.5, '#7fa268'); g.addColorStop(1, '#5d8a44'); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let k = 0; k < 40; k++) { const q = rnd() * w, y = h * (0.4 + rnd() * 0.6), r = 8 + rnd() * 24, f = x.createRadialGradient(q, y, 0, q, y, r); f.addColorStop(0, rnd() < 0.5 ? 'rgba(40,84,36,0.22)' : 'rgba(170,200,120,0.2)'); f.addColorStop(1, 'rgba(90,130,70,0)'); x.fillStyle = f; x.fillRect(q - r, y - r, 2 * r, 2 * r); } }
      if (i === 2) { x.fillStyle = '#5f8f45'; x.fillRect(0, 0, w, h); for (let k = 0; k < w * h * 0.09; k++) { const q = rnd() * w, y = rnd() * h, a = rnd() * 7, l = 2 + rnd() * 4, z = rnd(); x.strokeStyle = z < 0.5 ? `rgba(38,76,26,${0.3 + z * 0.4})` : 'rgba(158,192,92,0.45)'; x.lineWidth = 0.9; x.beginPath(); x.moveTo(q, y); x.lineTo(q + Math.cos(a) * l, y + Math.sin(a) * l); x.stroke(); } }
      return c;
    });
  }
  function drawCloseUps(ctx, W, y0, H) {
    const narrow = narrowAt(W), gap = 3, w = (W - 2 * gap) / 3, head = narrow ? 34 : 26, foot = narrow ? 20 : 22, dpr = cv.canvas.width / W;
    const back = made('backs', () => backs(w, H - gap, dpr));
    const titles = narrow ? [T(['Thermometer'], ['Termometer']), T(['Rain gauge'], ['Penakar', 'hujan']), T(['Wind vane,', 'from above'], ['Arah angin,', 'dari atas'])]
      : [T(['Thermometer'], ['Termometer']), T(['Rain gauge'], ['Penakar hujan']), T(['Wind vane, seen from above'], ['Penunjuk arah angin, dari atas'])];
    const { mark } = range(), feet = [T(`1 mark = ${mark} °C`, `1 garis = ${mark} °C`), T('1 mark = 2 mm', '1 garis = 2 mm'), T('north is up', 'utara di atas')];
    for (let i = 0; i < 3; i++) {
      const x = i * (w + gap), top = y0 + gap, h = H - gap, yy = top + head, hh = h - head - foot;
      ctx.save(); ctx.beginPath(); ctx.rect(x, top, w, h); ctx.clip();
      ctx.drawImage(back[i], x, top, w, h);
      if (i && state.four && state.year === 'winter') { ctx.fillStyle = 'rgba(132,124,92,0.5)'; ctx.fillRect(x, i === 1 ? top + h * 0.47 : top, w, h); }
      if (i && shown.snow > 0.01) { ctx.fillStyle = `rgba(236,242,248,${0.86 * shown.snow})`; ctx.fillRect(x, i === 1 ? top + h * 0.47 : top, w, h); }
      if (i === 0) drawThermo(ctx, x + w / 2 - (3.6 * (hh - 8)) / 20.6, yy + 4, hh - 8);
      if (i === 1) { const wide = Math.min(w - 8, ((hh - 6) / 11.9) * 6.6); gauge(ctx, x + (w - wide) / 2, yy + 6, wide, true); }
      if (i === 2) drawDial(ctx, x + w / 2, yy + hh / 2, Math.min(w / 2 - 4, hh / 2 - 5));
      ctx.fillStyle = 'rgba(10,20,30,0.78)'; ctx.fillRect(x, top, w, head); ctx.fillRect(x, top + h - foot, w, foot);
      ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.font = `700 ${narrow ? 12 : 14}px ${FONT}`;
      titles[i].forEach((l, k, all) => ctx.fillText(l, x + w / 2, top + head / 2 + 4.5 + (k - (all.length - 1) / 2) * 14));
      ctx.font = `${narrow ? 11 : 12.5}px ${FONT}`; ctx.fillText(feet[i], x + w / 2, top + h - foot / 2 + 4);
      ctx.restore();
    }
  }
  function draw() {
    const { ctx, width: W } = cv, H = sceneH(W);
    if (W < 20) return;
    ctx.clearRect(0, 0, W, cv.height);
    ctx.fillStyle = '#1d2a33'; ctx.fillRect(0, 0, W, cv.height);
    drawScene(ctx, W, H);
    drawCloseUps(ctx, W, H, cv.height - H);
    ctx.textAlign = 'left';
  }

  // ---- The three boxes under the close-ups
  book.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:3px;padding:var(--space-2) 0 0';
  const cells = {};
  function cell(key, label, field, unit) {
    const box = document.createElement('div'), name = document.createElement('label'), line = document.createElement('div'), mark = document.createElement('div');
    box.style.cssText = 'display:grid;gap:3px;justify-items:center;padding:0 4px;align-content:start';
    name.textContent = label; name.htmlFor = field.id = `ws-${key}`;
    name.style.cssText = 'font-size:var(--type-sm);font-weight:600';
    line.style.cssText = 'display:flex;align-items:center;gap:5px;max-width:100%';
    field.classList.add('btn');
    field.style.cssText = `min-height:42px;min-width:0;padding:4px 6px;font-size:16px;text-align:center;${unit ? 'width:62px' : 'width:100%;max-width:190px'}`;
    line.append(field);
    if (unit) { const u = document.createElement('span'); u.textContent = unit; line.append(u); }
    mark.style.cssText = 'font-size:var(--type-xs);font-weight:600;min-height:1.4em';
    box.append(name, line, mark);
    book.append(box);
    cells[key] = { field, mark };
  }
  const numberField = (key) => {
    const f = document.createElement('input');
    f.type = 'text'; f.inputMode = 'decimal'; f.autocomplete = 'off'; f.placeholder = '?'; f.maxLength = 5; // a text box, so that a decimal comma is understood too
    f.addEventListener('change', () => { read[key] = f.value.trim(); judge(key); });
    f.addEventListener('keydown', (e) => { if (e.key === 'Enter') f.blur(); });
    return f;
  };
  cell('temp', T('Temperature', 'Suhu'), numberField('temp'), '°C');
  cell('mm', T('Rain', 'Hujan'), numberField('mm'), 'mm');
  const dirField = document.createElement('select');
  dirField.add(new Option('?', ''));
  DIRS.forEach((d, i) => dirField.add(new Option(tr(d), String(i))));
  /** The list shows the letters of the dial too; the closed box has room for the name only. */
  const nameDirs = () => { for (const o of dirField.options) if (o.value) o.text = o.selected ? tr(DIRS[o.value]) : `${tr(DIRS[o.value])} (${letters[o.value]})`; };
  dirField.addEventListener('change', () => { read.dir = dirField.value; nameDirs(); judge('dir'); });
  cell('dir', T('Wind from', 'Angin dari'), dirField, '');
  dirField.style.padding = '4px 0 4px 5px'; dirField.style.textAlign = 'left'; dirField.style.fontWeight = 500; dirField.closest('div').parentElement.style.padding = '0 2px'; // room for "Barat daya" on a phone

  const truth = () => ({ temp: Math.round(now.temp), mm: Math.round(now.mm), dir: now.dir });
  const asNumber = (text) => (/^[-−]?\d+([.,]\d+)?$/.test(text) ? Number(text.replace('−', '-').replace(',', '.')) : NaN);
  /** Compare what the student read with the instrument. */
  function judge(key) {
    const text = read[key];
    right[key] = null;
    let hint = '';
    if (text !== '') {
      const v = key === 'dir' ? Number(text) : asNumber(text);
      if (Number.isNaN(v)) hint = T('Write a number only, for example 27.', 'Tulis angkanya saja, misalnya 27.');
      else if (key === 'temp') { right.temp = Math.abs(v - now.temp) <= range().mark * 0.75 + 0.26; hint = T('Look at the thermometer again. Where does the red line end? Count the marks from the nearest number.', 'Lihat lagi termometernya. Di mana garis merahnya berakhir? Hitung garis skalanya dari angka terdekat.'); }
      else if (key === 'mm') { right.mm = Math.abs(v - now.mm) <= 1.51 && !(now.mm < 0.2 && v > 0); hint = T('Look at the rain gauge again. How high does the water stand? One mark is 2 mm.', 'Lihat lagi penakar hujannya. Sampai mana airnya? Satu garis berarti 2 mm.'); }
      else { right.dir = v === now.dir; hint = v === (now.dir + 4) % 8 ? T('That is where the wind goes to. Look at the red point of the arrow: that side is where the wind comes from.', 'Itu arah yang dituju angin. Lihat ujung panah yang merah: dari sisi itulah angin datang.') : T('Look at the red point of the arrow in the picture from above. Which letters does it point to?', 'Lihat ujung panah yang merah pada gambar dari atas. Huruf apa yang ditunjuknya?'); }
      if (right[key]) hint = '';
    }
    state.hint = hint;
    tell();
  }
  function forget(all = true) {
    if (state.numbers) { const o = truth(); for (const k of ['temp', 'mm', 'dir']) { read[k] = String(o[k]); right[k] = true; } } else for (const k of all ? ['temp', 'mm', 'dir'] : ['temp', 'mm']) { read[k] = ''; right[k] = null; }
    for (const k of ['temp', 'mm', 'dir']) { cells[k].field.value = k !== 'dir' && read[k] !== '' ? num(Number(read[k])) : read[k]; cells[k].field.disabled = state.numbers; cells[k].field.style.opacity = 1; }
    nameDirs();
    state.hint = '';
  }

  nameDirs();

  // ---- What the page says
  let told = '';
  function tell() {
    const o = SEASONS[season()], sky = `${tr(skyWord(now.cloud))}${now.falling ? (now.snow ? T(', it is snowing', ', sedang turun salju') : T(', it is raining', ', sedang turun hujan')) : ''}`, done = ['temp', 'mm', 'dir'].filter((k) => right[k]).length;
    const parts = [`<span><b>${tr(o.name)}, ${T('day', 'hari')} ${state.day}</b></span>`, `<span>${T('Time', 'Pukul')} ${clock(state.hour)}</span>`, `<span>${T('Sky', 'Langit')}: ${sky}</span>`];
    if (state.numbers) parts.push(`<span>${T('Wind speed', 'Kecepatan angin')}: ${num(Math.round(now.wind))} km/${T('h', 'jam')}</span>`);
    let text = state.hint;
    if (!text) text = state.numbers ? T('The numbers are filled in for you. Compare them with the instruments.', 'Angkanya sudah diisikan. Bandingkan dengan alat-alatnya.')
      : done === 3 ? T('All three readings are right. Now you can record them.', 'Ketiga bacaanmu benar. Sekarang kamu bisa mencatatnya.')
        : T('Read the three instruments and write what you see in the boxes.', 'Baca ketiga alat itu, lalu tulis hasilnya di dalam kotak.');
    const extra = state.four ? T('Another town, with four seasons: the numbers are usual for Berlin in Germany. Fallen snow is melted before it is measured.', 'Kota lain dengan empat musim: angkanya sesuai dengan yang biasa di Berlin, Jerman. Salju dilelehkan dulu sebelum diukur.')
      : T('Invented days with values that are usual for a lowland town on Java.', 'Hari-hari ini rekaan, dengan nilai yang biasa untuk kota dataran rendah di Jawa.');
    const small = `${T('You look to the north, so east is on the right. The gauge was emptied at 7:00.', 'Kamu menghadap ke utara, jadi timur ada di kanan. Penakar dikosongkan pada pukul 7.00.')} ${extra}`;
    const all = JSON.stringify([parts, text, small, right, read]);
    if (all === told) return;
    told = all;
    facts.innerHTML = parts.join('');
    if (message.textContent !== text) message.textContent = text;
    note.textContent = small;
    for (const k of ['temp', 'mm', 'dir']) {
      const { mark, field } = cells[k], ok = right[k];
      mark.textContent = ok === null || state.numbers ? '' : ok ? `✓ ${T('right', 'benar')}${k === 'dir' ? `: ${letters[now.dir]}` : ''}` : `✗ ${T('look again', 'lihat lagi')}`;
      mark.style.color = `color-mix(in srgb, var(${ok ? '--color-ok' : '--color-danger'}) 65%, var(--color-fg))`; // readable on light and dark
      field.setAttribute('aria-invalid', String(ok === false));
    }
    const v = truth();
    cv.canvas.setAttribute('aria-label', T(`A weather station on a lawn. ${tr(o.name)}, day ${state.day}, ${clock(state.hour)}. Sky: ${sky}. The thermometer stands at ${num(v.temp)} °C, the water in the rain gauge at ${num(v.mm)} mm. The arrow head of the wind vane points to the ${tr(DIRS[v.dir]).toLowerCase()}, the wind sock flies the other way.`,
      `Stasiun cuaca di halaman rumput. ${tr(o.name)}, hari ${state.day}, pukul ${clock(state.hour)}. Langit: ${sky}. Termometer menunjukkan ${num(v.temp)} °C, air di penakar hujan setinggi ${num(v.mm)} mm. Ujung panah penunjuk arah angin menunjuk ke ${tr(DIRS[v.dir]).toLowerCase()}, kantong angin berkibar ke arah sebaliknya.`));
  }

  // ---- Controls
  function goTo({ jump = false, all = true } = {}) {
    day = makeDay(season(), state.day);
    now = weatherAt(day, state.hour);
    forget(all);
    if (jump) land();
    dirty = true;
    tell();
  }
  const twoS = select({
    label: { en: 'Season', id: 'Musim' }, key: 'season', value: 'dry',
    options: ['dry', 'rainy'].map((k) => ({ value: k, label: SEASONS[k].name })),
    onChange: (v) => { state.two = v; state.day = 1; goTo(); },
  });
  const yearS = select({
    label: { en: 'Season in the other town', id: 'Musim di kota lain itu' }, key: 'season-four', value: 'winter',
    options: ['spring', 'summer', 'autumn', 'winter'].map((k) => ({ value: k, label: SEASONS[k].name })),
    onChange: (v) => { state.year = v; state.day = 1; goTo(); },
  });
  yearS.el.style.display = 'none';
  const hourS = slider({ label: { en: 'Time', id: 'Waktu' }, key: 'hour', min: FIRST, max: LAST, step: 1, value: START_HOUR, format: (v) => T(`${v}:00`, `pukul ${v}.\u206000`), // the joiner keeps the hour from being read as a decimal number
    onInput: (v) => { state.hour = v; goTo({ all: false }); } });
  const next = button({ label: { en: 'New day', id: 'Hari baru' }, primary: true, onClick: () => { state.day++; goTo(); } });
  const again = button({
    label: { en: 'Start again', id: 'Mulai lagi' },
    onClick: () => { state.day = 1; state.hour = hourS.value = START_HOUR; state.numbers = numT.value = false; setFour(false); fourT.value = false; state.two = twoS.value = 'dry'; state.year = yearS.value = 'winter'; goTo(); },
  });
  next.el.style.minHeight = again.el.style.minHeight = '44px';
  const numT = toggle({ label: { en: 'Show numbers', id: 'Tampilkan angkanya' }, key: 'numbers', onChange: (v) => { state.numbers = v; forget(); tell(); } });
  const moveT = toggle({ label: { en: 'Moving picture', id: 'Gambar bergerak' }, key: 'moving', value: !still, onChange: (v) => { state.moving = v; dirty = true; } });
  function setFour(v) { state.four = v; state.day = 1; twoS.el.style.display = v ? 'none' : ''; yearS.el.style.display = v ? '' : 'none'; }
  const fourT = toggle({ label: { en: 'Visit a town with four seasons', id: 'Kunjungi kota dengan empat musim' }, key: 'four-seasons', onChange: (v) => { setFour(v); goTo({ jump: true }); } });
  registerParam('day', { get: () => state.day, set: (v) => { const n = Math.round(Number(v)); if (n >= 1 && n <= 999) { state.day = n; goTo({ jump: true }); } }, initial: 1 });
  ctrlPanel.append(twoS.el, yearS.el, row(next, again), hourS.el, row(numT), row(moveT), row(fourT));

  const lab = labPanel({
    title: { en: 'Lab: my weather diary', id: 'Lab: buku harian cuacaku' },
    filename: 'weather-station-lab.csv',
    sheetRows: 8,
    graph: { x: 'rain', y: 'temp' },
    predict: {
      en: 'Compare four o’clock in the afternoon in the dry season and in the rainy season. Which season will be warmer? And will the wind come from the same side in both?',
      id: 'Bandingkan pukul empat sore pada musim kemarau dan pada musim hujan. Musim mana yang lebih panas? Apakah angin datang dari sisi yang sama pada kedua musim itu?',
    },
    procedure: [
      { en: 'Press Start again. It is day 1 of the dry season, 16:00.', id: 'Tekan Mulai lagi. Sekarang hari 1 musim kemarau, pukul 16.00.' },
      { en: 'Read the thermometer, the rain gauge and the wind vane. Write your readings in the boxes. Record.', id: 'Baca termometer, penakar hujan, dan penunjuk arah angin. Tulis bacaanmu di dalam kotak. Catat.' },
      { en: 'Press New day. Read and record again. Do this until you have 4 days. Do not change the time.', id: 'Tekan Hari baru. Baca dan catat lagi. Lakukan sampai kamu punya 4 hari. Jangan ubah waktunya.' },
      { en: 'Choose Rainy season. Read and record 4 days in the same way.', id: 'Pilih Musim hujan. Baca dan catat 4 hari dengan cara yang sama.' },
      { en: 'Compare the two seasons in the table, one column at a time.', id: 'Bandingkan kedua musim di dalam tabel, satu kolom demi satu kolom.' },
    ],
    columns: [
      { key: 'season', label: { en: 'Season', id: 'Musim' } },
      { key: 'time', label: { en: 'Hour', id: 'Jam' } },
      { key: 'temp', label: { en: '°C', id: '°C' }, format: (v) => num(v) },
      { key: 'rain', label: { en: 'mm', id: 'mm' }, format: (v) => num(v) },
      { key: 'wind', label: { en: 'Wind', id: 'Angin' } },
    ],
    conclude: {
      en: 'How did the two seasons differ in warmth, in rain and in the side the wind came from? Use your numbers. Is there a day that does not fit its season? Why is one day per season not enough?',
      id: 'Apa beda kedua musim itu dalam hal suhu, hujan, dan sisi asal anginnya? Gunakan angka-angkamu. Adakah hari yang tidak cocok dengan musimnya? Mengapa satu hari untuk setiap musim tidak cukup?',
    },
    source: () => {
      for (const [k, en, id] of [['temp', 'thermometer', 'termometer'], ['mm', 'rain gauge', 'penakar hujan'], ['dir', 'wind vane', 'penunjuk arah angin']]) {
        if (read[k] === '') throw new Error(T(`First write what the ${en} shows.`, `Tulis dulu bacaan ${id}.`));
        if (!right[k]) throw new Error(T(`Look at the ${en} again.`, `Lihat lagi ${id}.`));
      }
      return { season: tr(SEASONS[season()].short), time: state.hour, temp: asNumber(read.temp), rain: asNumber(read.mm), wind: letters[Number(read.dir)] };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Every frame
  const goal = () => {
    const cold = day.mm > 0 && weatherAt(day, (day.start + day.end) / 2).snow;
    return { temp: now.temp, mm: now.mm, cloud: now.cloud, wind: now.wind, hour: state.hour, wet: now.falling ? 1 : 0, snow: cold ? smooth(0, 3, now.mm) : 0 };
  };
  function land() { Object.assign(shown, goal(), { dir: now.dir * 45 }); }
  function step(dt) {
    const g = goal(), k = still ? 1 : 1 - Math.exp((-dt * 4.2) / SWITCH);
    for (const key of Object.keys(g)) if (shown[key] !== g[key]) { shown[key] += (g[key] - shown[key]) * k; if (Math.abs(g[key] - shown[key]) < 0.004) shown[key] = g[key]; dirty = true; }
    const turn = ((now.dir * 45 - shown.dir + 540) % 360) - 180;
    if (turn) { shown.dir += Math.abs(turn) < 0.2 ? turn : turn * k; dirty = true; }
    if (!state.moving) return;
    time += dt; dirty = true;
    spin += dt * (0.6 + shown.wind * 0.42);
    const away = ((shown.dir + 180) * Math.PI) / 180, go = dt * (0.25 + shown.wind * 0.09);
    driftE += Math.sin(away) * go; driftN += Math.cos(away) * go;
  }
  let seen = -1;
  const animator = loop((dt) => {
    step(dt);
    if (cv.resizes !== seen) { seen = cv.resizes; dirty = true; }
    if (!dirty) return;
    dirty = false;
    draw();
  });
  tell();
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
