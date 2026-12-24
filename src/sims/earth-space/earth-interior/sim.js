import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { RADIUS, MANTLE_END, OUTER_END, PLACES, layerAt, tempAt, meltAt, pressureAt, densityAt } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const NBSP = '\u00a0';
const LAYERS = {
  crust: { name: { en: 'Crust', id: 'Kerak' }, state: { en: 'solid', id: 'padat' }, color: '#d6c3ae', tint: '148,120,96' },
  mantle: { name: { en: 'Mantle', id: 'Mantel' }, state: { en: 'solid', id: 'padat' }, color: '#fb923c', tint: '234,88,12' },
  outer: { name: { en: 'Outer core', id: 'Inti luar' }, state: { en: 'liquid', id: 'cair' }, color: '#fcd34d', tint: '250,204,21' },
  inner: { name: { en: 'Inner core', id: 'Inti dalam' }, state: { en: 'solid', id: 'padat' }, color: '#fff3d6', tint: '255,244,214' },
};
const STUFF = {
  crust: { en: 'solid rock', id: 'batuan padat' },
  mantle: { en: 'solid rock that flows very slowly', id: 'batuan padat yang mengalir sangat lambat' },
  outer: { en: 'liquid iron and nickel', id: 'besi dan nikel cair' },
  inner: { en: 'solid iron and nickel', id: 'besi dan nikel padat' },
};
const SHOWN = 100; // km: the depth of the enlarged box
const HOTTEST = 6000; // °C: the end of the temperature scale

// The picture of the Earth is a parallel projection: turned by 18°, seen from 14° above the equator. It was calculated with
// the same numbers (see `spot`), so every depth lies exactly where the lines of the sim expect it.
const TURN = (18 * Math.PI) / 180, LIFT = (14 * Math.PI) / 180, MARGIN = 1.045, DOWN = 0.74;
/** A place on the cut (distance from the centre in Earth radii, angle above the equator) as screen units of one radius. */
const spot = (r, a, left = false) => (left
  ? [-r * Math.cos(a) * Math.sin(TURN), r * Math.cos(a) * Math.cos(TURN) * Math.sin(LIFT) - r * Math.sin(a) * Math.cos(LIFT)]
  : [r * Math.cos(a) * Math.cos(TURN), r * Math.cos(a) * Math.sin(TURN) * Math.sin(LIFT) - r * Math.sin(a) * Math.cos(LIFT)]);

const FILES = {
  globe: new URL('./globe.webp', import.meta.url).href,
  rock: new URL('./rock.webp', import.meta.url).href,
  pieces: new URL('./pieces.webp', import.meta.url).href,
};
const PIECE = { w: 280, h: 206, order: ['granite', 'basalt', 'cold', 'hot', 'melt', 'crystal'] };
const ROCK = { w: 150, h: 300, land: 0, mountains: 0, ocean: 1, mantle: 2 };

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const tidy = (v) => (v < 20 ? Math.round(v) : v < 100 ? Math.round(v / 5) * 5 : Math.round(v / 10) * 10); // estimates: no false precision
const degrees = (v) => `${num(tidy(v))}${NBSP}°C`;
const km = (v) => `${num(Math.round(v))}${NBSP}km`;
function airs(p, short = false) {
  if (p < 1.5) return short ? T('1 × that of the air', '1 × tekanan udara') : T('the same as the air on the ground', 'sama dengan tekanan udara di permukaan');
  const ten = 10 ** (Math.floor(Math.log10(p)) - 1), v = Math.round(p / ten) * ten;
  const many = v >= 1e6 ? T(`${num(v / 1e6, 1)} million`, `${num(v / 1e6, 1)} juta`) : num(v);
  return short ? T(`${many} × the air`, `${many} × udara`) : T(`${many} times the air pressure`, `${many} kali tekanan udara`);
}

export function mount(rootEl) {
  const main = document.createElement('div'), canvasWrap = document.createElement('div'), says = document.createElement('p');
  says.setAttribute('aria-live', 'polite');
  says.style.cssText = 'margin:0;padding:var(--space-3) var(--space-4);font-size:var(--type-sm);line-height:1.5;min-height:4.6em';
  main.append(canvasWrap, says);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const phoneR = (w) => Math.min(140, (w - 126) / 2);
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / (2 * phoneR(w) + 232) : w < 760 ? 1.4 : 1.55) });
  cv.canvas.setAttribute('role', 'img');

  const START = { place: 0, depth: 0, deepest: 0, melt: false, moves: false };
  const state = { ...START, t: 0, ripple: 0 };
  const place = () => PLACES[state.place];
  const layer = () => layerAt(state.depth, place());
  let dirty = true;

  function setDepth(v) {
    const before = layer();
    state.depth = clamp(Math.round(v), 0, RADIUS);
    state.deepest = Math.max(state.deepest, state.depth);
    if (layer() === 'outer' && before !== 'outer') state.ripple = 4; // s: the metal in the bowl moves, then it rests
    if (depthS.value !== state.depth) depthS.value = state.depth;
    tell();
  }

  // ---- Pictures
  const pictures = {};
  for (const [name, src] of Object.entries(FILES)) {
    const img = new Image();
    img.onload = () => { pictures[name] = img; dirty = true; };
    img.src = src;
  }

  // ---- Places in the picture
  let g, strip, graph, top;
  function layout() {
    const W = cv.width, H = cv.height, wide = W >= 600;
    if (wide) {
      const R = Math.min(H / 2 - 16, W * (W < 760 ? 0.235 : 0.25)), cx = R + 14, x = cx + R + 16, sw = Math.max(98, W * 0.13), px = x + sw + 12, pw = W - px - 14;
      g = { cx, cy: H / 2, R };
      strip = { x, w: sw, y: 14 };
      graph = { x: px + 40, y: 54, w: pw - 40, h: H * 0.55 - 62 };
      top = { x: px, w: pw, title: H * 0.55 + 28, icons: 24 };
    } else {
      const R = phoneR(W), y = 2 * R + 34;
      g = { cx: R + 8, cy: R + 10, R };
      strip = { x: g.cx + R + 10, w: W - g.cx - R - 16, y: 6 };
      const half = Math.round((W - 16) * 0.48);
      graph = { x: 8 + 34, y: y + 36, w: half - 40, h: H - y - 36 - 10 };
      top = { x: half + 16, w: W - half - 24, title: y + 10, icons: 20 };
    }
    top.y = top.title + 20 + top.icons;
    top.h = H - top.y - 10;
    top.scale = wide ? 34 : 26;
    const gap = wide ? 6 : 4, w = (top.w - top.scale - 3 * gap) / 3;
    top.cols = PLACES.map((p, i) => ({ x: top.x + top.scale + gap + i * (w + gap), w }));
    top.larger = Math.round(top.h / SHOWN / (g.R / RADIUS));
    g.wide = wide;
  }
  const onGlobe = (r, a, left) => { const [x, y] = spot(r, a, left); return [g.cx + x * g.R, g.cy + y * g.R]; };
  const probe = (d) => onGlobe(1 - d / RADIUS, DOWN);
  const graphAt = (v, d) => [graph.x + (clamp(v, 0, HOTTEST) / HOTTEST) * graph.w, graph.y + (d / RADIUS) * graph.h];
  const topY = (d) => top.y + (Math.min(d, SHOWN) / SHOWN) * top.h;

  // ---- Drawing
  const font = (ctx, size, weight = 600) => { ctx.font = `${weight} ${size}px system-ui, -apple-system, Roboto, sans-serif`; };
  function label(ctx, text, x, y, size, color = '#e2e8f0', { align = 'left', weight = 600, halo = false } = {}) {
    font(ctx, size, weight);
    ctx.textAlign = align;
    if (halo) { ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(15,23,42,0.85)'; ctx.strokeText(text, x, y); }
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.textAlign = 'left';
  }
  /** The first of these words that has room; the last one if none has. */
  function fits(ctx, words, room, size) {
    font(ctx, size, 600);
    return words.find((t) => ctx.measureText(t).width <= room) || words.at(-1);
  }
  function stroke(ctx, points, color, width, dash = [], casing = 0) {
    ctx.beginPath();
    points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineJoin = 'round';
    ctx.lineCap = dash.length ? 'butt' : 'round';
    if (casing) { ctx.setLineDash([]); ctx.strokeStyle = 'rgba(15,23,42,0.7)'; ctx.lineWidth = width + casing; ctx.stroke(); }
    ctx.setLineDash(dash);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  function grip(ctx, x, y, r = 8) {
    ctx.beginPath(); ctx.arc(x, y, r + 2, 0, Math.PI * 2); ctx.fillStyle = 'rgba(15,23,42,0.85)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, r - 3.2, 0, Math.PI * 2); ctx.fillStyle = '#0284c7'; ctx.fill();
  }
  const arc = (r, left) => Array.from({ length: 49 }, (_, i) => onGlobe(r, -Math.PI / 2 + (i / 48) * Math.PI, left));
  const EDGES = () => ({ crust: 1, mantle: 1 - place().crust / RADIUS, outer: 1 - MANTLE_END / RADIUS, inner: 1 - OUTER_END / RADIUS });

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    layout();
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);
    drawGlobe(ctx);
    if (state.moves) drawFlow(ctx);
    drawNames(ctx);
    drawProbe(ctx);
    drawPiece(ctx);
    drawGraph(ctx);
    drawTop(ctx);
    numbers(ctx);
  }

  function drawGlobe(ctx) {
    const { cx, cy, R } = g, e = EDGES(), now = layer();
    if (pictures.globe) ctx.drawImage(pictures.globe, cx - R * MARGIN, cy - R * MARGIN, 2 * R * MARGIN, 2 * R * MARGIN);
    else {
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fillStyle = '#1d4ed8'; ctx.fill();
      for (const [name, color] of [['crust', '#3f2d20'], ['mantle', '#ea6a12'], ['outer', '#f5b820'], ['inner', '#fff0c8']]) {
        for (const left of [false, true]) {
          ctx.beginPath(); arc(e[name], left).forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath();
          ctx.fillStyle = color; ctx.fill();
          if (left) { ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fill(); }
        }
      }
    }
    // the layer in which the probe is
    const inner = { crust: e.mantle, mantle: e.outer, outer: e.inner, inner: 0 }[now];
    for (const left of [true, false]) for (const r of [e[now], inner]) if (r > 0) stroke(ctx, arc(r, left), '#ffffff', now === 'crust' ? 1 : 1.6, [], 1.6);
  }

  // Slow rolls in the mantle, fast ones in the outer core. The paths are simplified.
  const ROLLS = [
    ...[-60, 0, 60].map((a, i) => ({ a, r: 0.77, da: 22, dr: 0.13, sign: i % 2 ? 1 : -1, lap: 46, color: '#2b0f05', heads: 3 })),
    ...[-66, -22, 22, 66].map((a, i) => ({ a, r: 0.37, da: 15, dr: 0.10, sign: i % 2 ? -1 : 1, lap: 7, color: '#7c2d12', heads: 2 })),
  ];
  function rollAt(k, s) {
    const u = k.sign * s * Math.PI * 2, c = Math.cos(u), d = Math.sin(u), soft = (v) => Math.sign(v) * Math.abs(v) ** 0.7;
    return onGlobe(k.r + k.dr * soft(d), ((k.a + k.da * soft(c)) * Math.PI) / 180);
  }
  function drawFlow(ctx) {
    for (const k of ROLLS) {
      const s0 = (animator.reduceMotion ? 0.1 : state.t) / k.lap, line = Array.from({ length: 61 }, (_, i) => rollAt(k, i / 60));
      stroke(ctx, line, 'rgba(255,255,255,0.35)', 3);
      stroke(ctx, line, k.color, 1.4);
      for (let i = 0; i < k.heads; i++) {
        const s = s0 + i / k.heads, [x, y] = rollAt(k, s), [x1, y1] = rollAt(k, s + 0.01), a = Math.atan2(y1 - y, x1 - x), n = g.wide ? 7 : 5;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * n, y + Math.sin(a) * n);
        ctx.lineTo(x + Math.cos(a + 2.4) * n, y + Math.sin(a + 2.4) * n);
        ctx.lineTo(x + Math.cos(a - 2.4) * n, y + Math.sin(a - 2.4) * n);
        ctx.closePath();
        ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.stroke();
        ctx.fillStyle = k.color; ctx.fill();
      }
    }
  }

  function drawNames(ctx) {
    const { cy, R, wide } = g, size = wide ? 14 : 12, now = layer();
    const list = [['crust', 1, 0.05, wide ? -0.12 : 0], ['mantle', 0.80, -0.14, wide ? 0.22 : 0.4], ['outer', 0.42, -0.3, wide ? 0.5 : 0.65], ['inner', 0.10, -0.6, wide ? 0.76 : 0.88]];
    for (const [name, r, a, at] of list) {
      const [x, y] = onGlobe(r, a), ly = cy + at * R, lx = strip.x + (wide ? 4 : 2), on = name === now;
      stroke(ctx, [[x, y], [lx - 5, ly - size * 0.35]], '#ffffff', 1, [], 2);
      ctx.beginPath(); ctx.arc(x, y, 2.4, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
      label(ctx, tr(LAYERS[name].name), lx, ly, size, on ? '#ffffff' : '#cbd5e1', { weight: on ? 800 : 600 });
      if (name === 'crust') {
        const small = wide ? 11.5 : 10.5;
        label(ctx, T('here thinner', 'di sini lebih'), lx, ly + small + 3, small, '#94a3b8', { weight: 400 });
        label(ctx, T('than a line', 'tipis dari garis'), lx, ly + 2 * small + 5, small, '#94a3b8', { weight: 400 });
      }
    }
  }

  function drawProbe(ctx) {
    const from = onGlobe(1.09, DOWN), to = probe(state.depth);
    stroke(ctx, [probe(0), probe(RADIUS)], 'rgba(15,23,42,0.55)', 1.2, [2, 4]);
    stroke(ctx, [from, to], '#ffffff', 2.2, [], 2.6);
    grip(ctx, to[0], to[1], g.wide ? 8 : 7);
  }

  // A piece of the material. Hot rock glows: red from about 600 °C, orange, then almost white.
  let tint = null;
  function piece(name, glow) {
    const key = `${name} ${glow.toFixed(2)}`;
    if (tint?.key === key) return tint;
    const c = tint?.c ?? document.createElement('canvas');
    c.width = PIECE.w; c.height = PIECE.h;
    const q = c.getContext('2d'), cut = (n) => q.drawImage(pictures.pieces, PIECE.order.indexOf(n) * PIECE.w, 0, PIECE.w, PIECE.h, 0, 0, PIECE.w, PIECE.h);
    if (name === 'mantle') {
      cut('cold');
      q.globalAlpha = clamp(glow, 0, 1); cut('hot');
      q.globalAlpha = clamp((glow - 1) * 0.5, 0, 0.8); q.globalCompositeOperation = 'lighter'; cut('hot');
    } else {
      cut(name);
      if (glow > 0) { q.globalCompositeOperation = 'source-atop'; q.fillStyle = `rgba(255,72,12,${clamp(glow, 0, 1) * 0.5})`; q.fillRect(0, 0, PIECE.w, PIECE.h); }
    }
    q.globalAlpha = 1; q.globalCompositeOperation = 'source-over';
    tint = { key, c };
    return tint;
  }
  function drawPiece(ctx) {
    const { x, w, y } = strip, h = w * 0.78, now = layer(), hot = tempAt(state.depth, place()), size = g.wide ? 12 : 10.5;
    const at = probe(state.depth);
    stroke(ctx, [at, [x, y + h * 0.6]], 'rgba(255,255,255,0.75)', 1, [3, 3]);
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 8); ctx.fillStyle = '#020617'; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = LAYERS[now].color; ctx.stroke();
    if (pictures.pieces) {
      const name = now === 'crust' ? (place().id === 'ocean' ? 'basalt' : 'granite') : now === 'mantle' ? 'mantle' : now === 'outer' ? 'melt' : 'crystal';
      const p = piece(name, now === 'mantle' ? (hot - 550) / 550 : now === 'crust' ? (hot - 550) / 550 : 0);
      const k = Math.min((w - 10) / PIECE.w, (h - 10) / PIECE.h), px = x + (w - PIECE.w * k) / 2, py = y + (h - PIECE.h * k) / 2;
      ctx.drawImage(p.c, px, py, PIECE.w * k, PIECE.h * k);
      if (now === 'outer') { // light that plays on the metal
        ctx.save();
        ctx.beginPath(); ctx.ellipse(px + 140 * k, py + 76 * k, 101 * k, 41 * k, 0, 0, Math.PI * 2); ctx.clip();
        for (let i = 0; i < 4; i++) {
          const u = state.t * 0.9 + i * 1.7;
          ctx.beginPath(); ctx.ellipse(px + (140 + 46 * Math.sin(u * 0.8 + i)) * k, py + (76 + 20 * Math.cos(u * 0.6 + 2 * i)) * k, (34 + 14 * Math.sin(u)) * k, (9 + 3 * Math.cos(u)) * k, 0.2 * Math.sin(u), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,250,215,0.34)'; ctx.fill();
        }
        ctx.restore();
      }
    } else label(ctx, tr(LAYERS[now].state), x + w / 2, y + h / 2 + 4, 13, '#ffffff', { align: 'center' });
    label(ctx, T('Material from here', 'Bahan dari sini'), x + w / 2, y + h + size + 4, size, '#cbd5e1', { align: 'center', weight: 400 });
  }

  function drawGraph(ctx) {
    const { x, y, w, h } = graph, wide = g.wide, small = wide ? 12 : 10.5, p = place(), [, yNow] = graphAt(0, state.depth);
    const edges = [0, p.crust, MANTLE_END, OUTER_END, RADIUS];
    ['crust', 'mantle', 'outer', 'inner'].forEach((name, i) => {
      const y0 = graphAt(0, edges[i])[1], y1 = graphAt(0, edges[i + 1])[1];
      ctx.fillStyle = `rgba(${LAYERS[name].tint},0.20)`;
      ctx.fillRect(x, y0, w, y1 - y0);
      if (i) stroke(ctx, [[x, y0], [x + w, y0]], `rgba(${LAYERS[name].tint},0.75)`, 1);
      if (i === 1) label(ctx, tr(LAYERS[name].name), x + w - 5, y0 + small + 5, small, LAYERS[name].color, { align: 'right' });
      if (i > 1) label(ctx, tr(LAYERS[name].name), x + 5, y1 - 6, small, LAYERS[name].color);
    });
    for (let d = 0; d <= 6000; d += 1000) {
      const [, gy] = graphAt(0, d);
      stroke(ctx, [[x - 4, gy], [x, gy]], '#94a3b8', 1);
      if (d % 2000 === 0) label(ctx, num(d), x - (d ? 6 : 11), gy + small * 0.36, small, '#cbd5e1', { align: 'right', weight: 400 });
    }
    label(ctx, 'km', x - 6, graphAt(0, 1000)[1] + small * 0.36, small, '#cbd5e1', { align: 'right', weight: 400 });
    for (let v = 0; v <= HOTTEST; v += w >= 170 ? 2000 : 3000) {
      const [gx] = graphAt(v, 0);
      stroke(ctx, [[gx, y], [gx, y + h]], 'rgba(148,163,184,0.28)', 1);
      const last = v === HOTTEST;
      label(ctx, num(v), last ? x + w : gx, y - 10, small, '#cbd5e1', { align: last ? 'right' : v ? 'center' : 'left', weight: 400 });
    }
    stroke(ctx, [[x, y], [x, y + h], [x + w, y + h], [x + w, y], [x, y]], '#64748b', 1);
    // the two curves; the temperature only as deep as the probe has been
    if (state.melt) {
      for (let i = 0; i < 4; i++) {
        const pts = [];
        for (let k = 0; k <= 30; k++) { const d = edges[i] + ((edges[i + 1] - edges[i]) * k) / 30; pts.push(graphAt(meltAt(Math.min(d, edges[i + 1] - 0.01), p), d)); }
        stroke(ctx, pts, '#e2e8f0', 1.8, [5, 4]);
      }
    }
    const line = [];
    for (let k = 0; k <= 120; k++) { const d = (state.deepest * k) / 120; line.push(graphAt(tempAt(d, p), d)); }
    stroke(ctx, line, '#f87171', 2.6);
    stroke(ctx, [[x, yNow], [x + w, yNow]], 'rgba(255,255,255,0.6)', 1, [3, 3]);
    const [gx, gy] = graphAt(tempAt(state.depth, p), state.depth);
    grip(ctx, gx, gy, wide ? 7 : 6);
    // the key
    const ky = y - (wide ? 30 : 26), kx = wide ? x - 34 : 6;
    stroke(ctx, [[kx, ky - 4], [kx + 14, ky - 4]], '#f87171', 2.6);
    label(ctx, T('Temperature (°C)', 'Suhu (°C)'), kx + 18, ky, small, '#fca5a5');
    if (state.melt) {
      const at = kx + 18 + ctx.measureText(T('Temperature (°C)', 'Suhu (°C)')).width + (wide ? 12 : 6);
      stroke(ctx, [[at, ky - 4], [at + 14, ky - 4]], '#e2e8f0', 1.8, [5, 4]);
      label(ctx, fits(ctx, [T('Melting point (°C)', 'Titik leleh (°C)'), T('Melts at', 'Titik leleh'), T('Melts', 'Leleh')], x + w - at - 18, small), at + 18, ky, small, '#e2e8f0');
    }
  }

  const ICONS = {
    land(ctx, x, y, w, h) {
      ctx.fillStyle = '#4d7c0f'; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + h - 5); ctx.quadraticCurveTo(x + w * 0.3, y + h - 9, x + w * 0.6, y + h - 5); ctx.quadraticCurveTo(x + w * 0.85, y + h - 3, x + w, y + h - 6); ctx.lineTo(x + w, y + h); ctx.fill();
      for (const [u, s] of [[0.18, 0.62], [0.33, 0.8], [0.82, 0.7]]) {
        const tx = x + u * w, t = s * h * 0.9, by = y + h - 5;
        ctx.fillStyle = '#5b3a1e'; ctx.fillRect(tx - 1, by - t * 0.45, 2, t * 0.45);
        ctx.fillStyle = '#166534'; ctx.beginPath(); ctx.arc(tx, by - t * 0.66, t * 0.34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(190,242,100,0.35)'; ctx.beginPath(); ctx.arc(tx - t * 0.1, by - t * 0.76, t * 0.17, 0, Math.PI * 2); ctx.fill();
      }
      const hx = x + w * 0.56, hy = y + h - 5, s = h * 0.34;
      ctx.fillStyle = '#fde68a'; ctx.fillRect(hx - s * 0.7, hy - s, s * 1.4, s);
      ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.moveTo(hx - s, hy - s); ctx.lineTo(hx, hy - s * 1.8); ctx.lineTo(hx + s, hy - s); ctx.fill();
    },
    ocean(ctx, x, y, w, h) {
      const sea = ctx.createLinearGradient(0, y + h * 0.4, 0, y + h);
      sea.addColorStop(0, '#38bdf8'); sea.addColorStop(1, '#0c4a6e');
      ctx.fillStyle = sea; ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + h * 0.42);
      for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(x + ((i + 0.5) * w) / 4, y + h * 0.3, x + ((i + 1) * w) / 4, y + h * 0.42);
      ctx.lineTo(x + w, y + h); ctx.fill();
      const bx = x + w / 2, by = y + h * 0.4, s = h * 0.24;
      ctx.fillStyle = '#7f1d1d'; ctx.beginPath(); ctx.moveTo(bx - s * 1.9, by - s * 0.5); ctx.lineTo(bx + s * 2.1, by - s * 0.5); ctx.lineTo(bx + s * 1.5, by + s * 0.35); ctx.lineTo(bx - s * 1.5, by + s * 0.35); ctx.fill();
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(bx - s * 1.2, by - s * 1.4, s * 1.3, s * 0.9);
    },
    mountains(ctx, x, y, w, h) {
      for (const [u, s, c] of [[0.24, 0.72, '#57534e'], [0.78, 0.66, '#57534e'], [0.5, 1, '#78716c']]) {
        const tx = x + u * w, t = h * s, half = Math.min(w * 0.42 * s, u * w, (1 - u) * w);
        ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(tx - half, y + h); ctx.lineTo(tx, y + h - t); ctx.lineTo(tx + half, y + h); ctx.fill();
        ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(tx, y + h - t); ctx.lineTo(tx + half * 0.36, y + h - t * 0.64); ctx.lineTo(tx + half * 0.1, y + h - t * 0.72); ctx.lineTo(tx - half * 0.12, y + h - t * 0.6); ctx.lineTo(tx - half * 0.36, y + h - t * 0.64); ctx.fill();
      }
    },
  };

  function drawTop(ctx) {
    const wide = g.wide, small = wide ? 12 : 10.5, right = top.x + top.scale;
    const title = fits(ctx, [T(`The top ${km(SHOWN)}, drawn ${top.larger} times larger`, `${km(SHOWN)} teratas, diperbesar ${top.larger} kali`), T(`Top ${km(SHOWN)}, ${top.larger}× larger`, `${km(SHOWN)} teratas, diperbesar ${top.larger}×`)], wide ? top.w + 6 : 0, wide ? 13 : 10.5);
    label(ctx, title, wide ? top.x : top.x + top.w, top.title - 6, wide ? 13 : 10.5, '#ffffff', { align: wide ? 'left' : 'right' });
    PLACES.forEach((p, i) => {
      const { x, w } = top.cols[i], on = i === state.place, moho = topY(p.crust);
      label(ctx, tr(p.short ?? p.name), x + w / 2, top.title + (wide ? 11 : 10), small, on ? '#ffffff' : '#94a3b8', { align: 'center', weight: on ? 800 : 500 });
      ICONS[p.id](ctx, x, top.y - top.icons, w, top.icons);
      ctx.save();
      ctx.beginPath(); ctx.rect(x, top.y, w, top.h); ctx.clip();
      if (pictures.rock) {
        const k = 1.1, tile = (col, y0, y1, d0) => ctx.drawImage(pictures.rock, col * ROCK.w + 1, d0 * ROCK.h, Math.min(ROCK.w - 2, w * k), ((y1 - y0) / top.h) * ROCK.h, x, y0, w, y1 - y0);
        tile(ROCK.mantle, moho, top.y + top.h, p.crust / SHOWN);
        tile(ROCK[p.id], top.y, moho, 0);
      } else {
        ctx.fillStyle = '#8a5a2b'; ctx.fillRect(x, top.y, w, top.h);
        ctx.fillStyle = p.id === 'ocean' ? '#475569' : '#a8a29e'; ctx.fillRect(x, top.y, w, moho - top.y);
      }
      if (p.id === 'mountains') { const q = ctx.createLinearGradient(0, topY(40), 0, moho); q.addColorStop(0, 'rgba(255,72,12,0)'); q.addColorStop(1, 'rgba(255,72,12,0.4)'); ctx.fillStyle = q; ctx.fillRect(x, top.y, w, moho - top.y); }
      stroke(ctx, [[x, moho], [x + w, moho]], '#0f172a', 3);
      stroke(ctx, [[x, moho], [x + w, moho]], '#ffffff', 1.2);
      ctx.restore();
      if (!on) { ctx.fillStyle = 'rgba(15,23,42,0.42)'; ctx.fillRect(x, top.y - top.icons, w, top.h + top.icons); }
      ctx.lineWidth = on ? 2.4 : 1; ctx.strokeStyle = on ? '#ffffff' : '#475569'; ctx.strokeRect(x, top.y, w, top.h);
    });
    const middle = (i) => top.cols[i].x + top.cols[i].w * 0.42, name = (k, i, d) => label(ctx, tr(LAYERS[k].name), middle(i), topY(d) + 4, small, '#ffffff', { align: 'center', halo: true });
    name('crust', 2, 45); name('mantle', 1, 45); name('mantle', 0, 72); name('mantle', 2, 82);
    // the deepest hole
    const land = top.cols[0], hy = topY(12.3), hx = land.x + land.w * (wide ? 0.14 : 0.2);
    stroke(ctx, [[hx, top.y], [hx, hy]], '#0f172a', 4);
    stroke(ctx, [[hx, top.y], [hx, hy]], '#fde047', 2);
    if (wide && land.w > 56) { label(ctx, T('hole', 'lubang'), hx + 6, hy - 6, 11, '#fef08a', { halo: true }); label(ctx, `12${NBSP}km`, hx + 6, hy + 6, 11, '#fef08a', { halo: true }); }
    for (let d = 0; d <= SHOWN; d += 10) {
      const y = topY(d), long = d % 20 === 0;
      stroke(ctx, [[right - (long ? 6 : 3), y], [right, y]], '#94a3b8', 1);
      if (long) label(ctx, d || !wide ? num(d) : `0${NBSP}km`, right - 8, Math.min(y + small * 0.36, top.y + top.h), small, '#cbd5e1', { align: 'right', weight: 400 });
    }
    if (!wide) label(ctx, 'km', right - 8, topY(10) + small * 0.36, small, '#cbd5e1', { align: 'right', weight: 400 });
    const col = top.cols[state.place], x = col.x + col.w * 0.88, y = topY(state.depth);
    stroke(ctx, [[x, top.y - 3], [x, y]], '#ffffff', 2.2, [], 2.6);
    if (state.depth > SHOWN) {
      ctx.beginPath(); ctx.moveTo(x - 7, y - 11); ctx.lineTo(x + 7, y - 11); ctx.lineTo(x, y - 1); ctx.closePath();
      ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(15,23,42,0.85)'; ctx.stroke(); ctx.fillStyle = '#ffffff'; ctx.fill();
    } else grip(ctx, x, y, wide ? 7 : 6);
  }

  function numbers(ctx) {
    const p = place(), d = state.depth, now = layer(), hot = tempAt(d, p);
    const line = (color, text, x, y, bold) => { ctx.fillStyle = color; ctx.font = `${bold ? 'bold ' : ''}14px system-ui, sans-serif`; ctx.fillText(text, x, y); };
    cv.readout(0, 0, cv.width, 90);
    const rock = now === 'crust' || now === 'mantle', melt = degrees(meltAt(d, p));
    if (g.wide) {
      line(LAYERS[now].color, `${km(d)}: ${tr(LAYERS[now].name)}, ${tr(STUFF[now])}`, 4, 20, true);
      line('#fca5a5', `${T('Temperature: about', 'Suhu: sekitar')} ${degrees(hot)}`, 4, 40);
      if (state.melt) line('#e2e8f0', `${rock ? T('This rock melts at about', 'Batuan ini meleleh pada sekitar') : T('This metal melts at about', 'Logam ini meleleh pada sekitar')} ${melt}`, 60, 40);
      line('#93c5fd', `${T('Pressure:', 'Tekanan:')} ${airs(pressureAt(d, p))}`, 4, 60);
      line('#86efac', `${T('Density:', 'Massa jenis:')} ${num(densityAt(d, p), 1)}${NBSP}g/cm³`, 60, 60);
    } else { // short, so that the slider stays near the picture
      line(LAYERS[now].color, `${km(d)}: ${tr(LAYERS[now].name)}, ${tr(LAYERS[now].state)}`, 4, 20, true);
      line('#fca5a5', `${T('About', 'Sekitar')} ${degrees(hot)}`, 4, 40);
      if (state.melt) line('#e2e8f0', `${T('melts at', 'leleh pada')} ${melt}`, 60, 40);
      line('#93c5fd', `${T('Pressure:', 'Tekanan:')} ${airs(pressureAt(d, p), true)}`, 4, 60);
      line('#86efac', `${T('Density:', 'Massa jenis:')} ${num(densityAt(d, p), 1)}${NBSP}g/cm³`, 4, 80);
    }
    cv.readout(0, 0, 0, 0);
  }

  // ---- Words
  function sentence() {
    const now = layer(), id = place().id;
    let s;
    if (now === 'crust') {
      s = {
        land: state.depth > 2
          ? T('The rock is still solid, but much hotter here than at the ground. The deepest hole ever drilled ends at about 12 km (the yellow line).', 'Batuannya masih padat, tetapi di sini jauh lebih panas daripada di permukaan. Lubang terdalam yang pernah dibor berakhir pada sekitar 12 km (garis kuning).')
          : T('Under your feet lies cool, solid rock, for example granite. The deepest hole ever drilled ends at about 12 km (the yellow line).', 'Di bawah kakimu ada batuan padat yang dingin, misalnya granit. Lubang terdalam yang pernah dibor berakhir pada sekitar 12 km (garis kuning).'),
        ocean: T('Here 0 km is the floor of the sea. The crust under the oceans is mostly basalt, a dark rock from volcanoes.', 'Di sini 0 km adalah dasar laut. Kerak di bawah samudra sebagian besar terdiri atas basal, batuan gelap dari gunung api.'),
        mountains: T('Below high mountains the crust reaches far down, like a loaded ship that lies deep in the water.', 'Di bawah gunung tinggi, kerak menjorok jauh ke bawah, seperti kapal bermuatan penuh yang terbenam lebih dalam.'),
      }[id];
    } else if (now === 'mantle') s = T('The mantle is rock, not lava. Deep down it is hot enough to glow. In a year it moves a few centimetres, about as fast as your fingernails grow.', 'Mantel adalah batuan, bukan lava. Di bagian dalam, batuannya begitu panas sampai berpijar. Dalam setahun, batuan ini bergerak beberapa sentimeter, kira-kira secepat kukumu tumbuh.');
    else if (now === 'outer') s = T('This metal is so runny that it swirls about 20 km in a year. These currents make the magnetic field that turns a compass needle.', 'Logam ini begitu encer sehingga berputar-putar sekitar 20 km dalam setahun. Arus ini menghasilkan medan magnet yang menggerakkan jarum kompas.');
    else s = state.depth < OUTER_END + 10
      ? T('At this border the temperature and the melting point are the same. Here liquid iron slowly freezes onto the ball.', 'Di batas ini, suhu dan titik lelehnya sama. Di sini besi cair perlahan membeku dan menempel pada bola inti.')
      : T('The ball in the middle is about 2,440 km wide and almost as hot as the surface of the Sun.', 'Bola di tengah ini lebarnya sekitar 2.440 km dan hampir sepanas permukaan Matahari.');
    if (state.moves) s += ` ${T('The arrows are simplified and much too fast.', 'Panahnya disederhanakan dan geraknya jauh lebih cepat daripada aslinya.')}`;
    return s;
  }
  let told = '', described = '', still = 0;
  function tell() {
    dirty = true;
    still = 0;
    const s = sentence();
    if (s !== told) { told = s; says.textContent = s; }
  }
  /** For people who cannot see the picture; only when the probe has come to rest. */
  function describe() {
    const p = place(), now = layer(), d = state.depth;
    const s = T(`The Earth with a quarter cut out, so that you see the crust, the mantle, the outer core and the inner core. The probe is at ${km(d)} under ${tr(p.name).toLowerCase()}: ${tr(LAYERS[now].name).toLowerCase()}, ${tr(STUFF[now])}, about ${degrees(tempAt(d, p))}. Beside it a graph of the temperature down to ${km(state.deepest)}, and the top ${km(SHOWN)} enlarged.`,
      `Bumi yang seperempatnya dipotong, sehingga kerak, mantel, inti luar, dan inti dalam terlihat. Alat ukur berada pada ${km(d)} di bawah ${tr(p.name).toLowerCase()}: ${tr(LAYERS[now].name).toLowerCase()}, ${tr(STUFF[now])}, sekitar ${degrees(tempAt(d, p))}. Di sampingnya ada grafik suhu sampai ${km(state.deepest)} dan ${km(SHOWN)} teratas yang diperbesar.`);
    if (s !== described) { described = s; cv.canvas.setAttribute('aria-label', s); }
  }

  // ---- Controls
  const depthS = slider({ label: { en: 'Depth of the probe', id: 'Kedalaman alat ukur' }, key: 'depth-km', min: 0, max: RADIUS, step: 1, value: 0, format: km, onInput: setDepth });
  const steps = document.createElement('div');
  steps.style.cssText = 'display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px';
  for (const d of [-100, -10, -1, 1, 10, 100]) {
    const b = button({ label: `${d < 0 ? '−' : '+'}${Math.abs(d)}`, onClick: () => setDepth(state.depth + d) });
    b.el.style.cssText = 'min-height:42px;padding-inline:0;justify-content:center';
    b.el.setAttribute('aria-label', d < 0 ? T(`${-d} km up`, `Naik ${-d} km`) : T(`${d} km down`, `Turun ${d} km`));
    steps.appendChild(b.el);
  }
  const where = document.createElement('div');
  where.setAttribute('role', 'group');
  const whereName = document.createElement('div');
  whereName.textContent = T('Go down under', 'Turun di bawah');
  whereName.id = 'earth-interior-where';
  whereName.style.cssText = 'color:var(--color-muted);font-size:var(--type-sm);margin-bottom:var(--space-1)';
  where.setAttribute('aria-labelledby', whereName.id);
  const whereRow = document.createElement('div');
  whereRow.style.cssText = 'display:grid;grid-template-columns:repeat(3,auto);gap:4px';
  const whereButtons = PLACES.map((p, i) => {
    const b = button({ label: p.short ?? p.name, onClick: () => choose(i) });
    b.el.style.cssText = 'min-height:42px;padding-inline:6px;justify-content:center';
    whereRow.appendChild(b.el);
    return b.el;
  });
  where.append(whereName, whereRow);
  function choose(i) {
    state.place = i;
    whereButtons.forEach((b, k) => { b.classList.toggle('btn--primary', k === i); b.setAttribute('aria-pressed', String(k === i)); });
    tell();
  }
  registerParam('place', { get: () => place().id, set: (v) => { const i = PLACES.findIndex((p) => p.id === v); if (i >= 0) choose(i); }, initial: PLACES[0].id });
  const meltT = toggle({ label: { en: 'Show the melting point', id: 'Tampilkan titik leleh' }, key: 'melting', onChange: (v) => { state.melt = v; tell(); } });
  const movesT = toggle({ label: { en: 'Show how the layers move', id: 'Tampilkan gerakan lapisan' }, key: 'moves', onChange: (v) => { state.moves = v; tell(); } });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => {
    Object.assign(state, START, { ripple: 0 });
    meltT.value = false; movesT.value = false;
    choose(0);
    setDepth(0);
  } });
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  const link = (href, text) => { const a = document.createElement('a'); a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = text; return a; };
  note.append(
    T('The Earth is drawn to scale. Its colours show how hot it is inside; nobody has ever seen it. The temperatures are estimates: in the core they may be wrong by several hundred degrees. Picture of the Earth: ', 'Bumi digambar sesuai skala. Warnanya menunjukkan panas di dalamnya; belum pernah ada orang yang melihatnya. Suhunya perkiraan: di inti bisa meleset beberapa ratus derajat. Gambar Bumi: '),
    link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/', 'NASA Earth Observatory, Blue Marble'),
    T(', cut open by the simulation; free to use under ', ', dipotong oleh simulasi ini; boleh dipakai sesuai '), link('https://www.nasa.gov/nasa-brand-center/images-and-media/', T('NASA’s media guidelines', 'pedoman media NASA')), '.',
  );
  ctrlPanel.append(depthS.el, steps, where, meltT.el, movesT.el, row(againB), note);

  // ---- Dragging: on the Earth, on the graph and in the enlarged box
  const spots = () => {
    const a = probe(state.depth), b = graphAt(tempAt(state.depth, place()), state.depth), c = top.cols[state.place];
    return [
      { id: 'globe', x: a[0], y: a[1], label: T('Probe in the Earth', 'Alat ukur di dalam Bumi') },
      { id: 'graph', x: b[0], y: b[1], label: T('Depth in the graph', 'Kedalaman pada grafik') },
      { id: 'top', x: c.x + c.w * 0.88, y: topY(state.depth), label: T(`Depth in the top ${km(SHOWN)}`, `Kedalaman pada ${km(SHOWN)} teratas`) },
    ];
  };
  const tens = (u) => (u > 0.999 ? RADIUS : Math.round((u * RADIUS) / 10) * 10); // steps of 10 km, and the centre itself
  layout();
  const drag = dragHandle(cv.canvas, {
    cursor: 'default',
    hoverCursor: 'grab',
    hitTest(x, y) {
      let best = null, near = 20;
      for (const s of spots()) { const d = Math.hypot(x - s.x, y - s.y); if (d < near) { near = d; best = s.id; } }
      return best;
    },
    onDrag(id, x, y) {
      if (id === 'globe') {
        const [x0, y0] = probe(0), [x1, y1] = probe(RADIUS), u = ((x - x0) * (x1 - x0) + (y - y0) * (y1 - y0)) / ((x1 - x0) ** 2 + (y1 - y0) ** 2);
        setDepth(tens(u));
      } else if (id === 'graph') setDepth(tens((y - graph.y) / graph.h));
      else if (state.depth <= SHOWN || y < top.y + top.h) setDepth(Math.min(SHOWN, ((y - top.y) / top.h) * SHOWN)); // the box ends at 100 km
    },
    handles: spots,
  });
  // A tap on one of the three places chooses it.
  cv.canvas.addEventListener('click', (e) => {
    const { x, y } = cv.at(e), i = top.cols.findIndex((c) => x >= c.x && x <= c.x + c.w);
    if (i >= 0 && i !== state.place && y > top.title - 4 && y < top.y + top.h) choose(i);
  });

  const lab = labPanel({
    title: { en: 'Lab: a journey to the centre of the Earth', id: 'Lab: perjalanan ke pusat Bumi' },
    filename: 'earth-interior-lab.csv',
    predict: {
      en: 'The Earth has four layers: crust, mantle, outer core and inner core. The deeper you go, the hotter it gets. Which of the four do you expect to be liquid, and which solid? Say why.',
      id: 'Bumi mempunyai empat lapisan: kerak, mantel, inti luar, dan inti dalam. Makin dalam, makin panas. Menurutmu, lapisan mana yang cair dan mana yang padat? Jelaskan alasanmu.',
    },
    procedure: [
      { en: 'Press Start again. Switch on “Show the melting point”. Record at 0 km.', id: 'Tekan Mulai lagi. Nyalakan “Tampilkan titik leleh”. Catat pada 0 km.' },
      { en: 'Go down to 1,000 km, 2,000 km, 4,000 km and 6,000 km. Record at each depth.', id: 'Turunlah ke 1.000 km, 2.000 km, 4.000 km, dan 6.000 km. Catat pada setiap kedalaman.' },
      { en: 'Find the three borders with the small steps. Record at the first kilometre of each new layer.', id: 'Cari ketiga batas dengan langkah kecil. Catat pada kilometer pertama setiap lapisan baru.' },
    ],
    columns: [
      { key: 'depth', label: { en: 'km', id: 'km' }, format: (v) => num(v) },
      { key: 'layer', label: { en: 'Layer', id: 'Lapisan' }, format: (v) => (LAYERS[v] ? `${tr(LAYERS[v].name)}: ${tr(LAYERS[v].state)}` : v) },
      { key: 'temp', label: { en: 'Temp. °C', id: 'Suhu °C' }, format: (v) => num(v) },
      { key: 'melt', label: { en: 'Melts °C', id: 'Leleh °C' }, format: (v) => num(v) },
    ],
    graph: { x: 'depth', y: 'temp' },
    sheetRows: 8,
    conclude: {
      en: 'Which layers are solid and which are liquid? Choose one solid and one liquid layer and explain it with the temperature and the melting point you recorded.',
      id: 'Lapisan mana yang padat dan mana yang cair? Pilih satu lapisan padat dan satu lapisan cair, lalu jelaskan dengan suhu dan titik leleh yang kamu catat.',
    },
    source: () => {
      const p = place(), d = state.depth;
      return { depth: d, layer: layer(), temp: tidy(tempAt(d, p)), melt: tidy(meltAt(d, p)) };
    },
  });
  const narrow = document.createElement('style'); // the whole table is in sight on a phone
  narrow.textContent = '.ei-lab .lab-table-wrap{max-height:none}@media (max-width:640px){.ei-lab .lab-table th,.ei-lab .lab-table td{white-space:normal;padding:5px 4px;font-family:var(--font-sans);line-height:1.25}}';
  lab.el.classList.add('ei-lab');
  lab.el.appendChild(narrow);
  ctrlPanel.appendChild(lab.el);

  // Beside the picture the panel is full; on a phone the slider must be close to the picture, so the sentence comes after it.
  let under = false;
  function arrange() {
    const stacked = ctrlPanel.offsetTop > main.offsetTop + 40;
    if (stacked === under) return;
    under = stacked;
    if (under) { steps.after(says); says.style.padding = '0'; } else { main.append(says); says.style.padding = 'var(--space-3) var(--space-4)'; }
  }
  let size = -1;
  const animator = loop((dt) => {
    const moving = !animator.reduceMotion && (state.moves || state.ripple > 0);
    if (moving) { state.t += dt; state.ripple = Math.max(0, state.ripple - dt); }
    still += dt;
    if (still > 0.6 && still - dt <= 0.6) describe();
    if (moving || dirty || size !== cv.resizes) { if (size !== cv.resizes) arrange(); size = cv.resizes; dirty = false; draw(); }
  });
  choose(0);
  tell();
  describe();
  draw();
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
