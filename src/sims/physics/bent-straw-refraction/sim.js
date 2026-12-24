import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { camera, path, eyeAt, radius, GLASS, BOWL, STRAW, COIN, EYE } from './view.js';

const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const DEG = 180 / Math.PI, NB = '\u00a0';
const START = { straw: { water: 0, angle: 40 }, coin: { water: 0, angle: 60 } };
const LIMIT = { straw: { water: 90, from: 0, to: 50 }, coin: { water: 55, from: 40, to: 65 } }; // mm; degrees from straight above
const POUR = 2.4; // cm of water a second
const LOOK = { straw: EYE.look, coin: 3.2 };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

/** The face of the coin: a rim, a number and a ring of beads, as light and dark. */
function coinFace() {
  const n = 192, c = document.createElement('canvas');
  c.width = c.height = n;
  const x = c.getContext('2d', { willReadFrequently: true }), m = n / 2;
  x.fillStyle = '#9a9a9a'; x.fillRect(0, 0, n, n);
  const ring = (r, w, col) => { x.strokeStyle = col; x.lineWidth = w; x.beginPath(); x.arc(m, m, r, 0, 7); x.stroke(); };
  ring(88, 12, '#e2e2e2'); ring(79, 4, '#4c4c4c');
  for (let i = 0; i < 44; i++) { x.fillStyle = '#d2d2d2'; x.beginPath(); x.arc(m + 71 * Math.cos((i * 6.2832) / 44), m + 71 * Math.sin((i * 6.2832) / 44), 2.6, 0, 7); x.fill(); }
  x.font = `800 62px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.fillStyle = '#444'; x.fillText('500', m + 2, m + 5); x.fillStyle = '#efefef'; x.fillText('500', m, m + 2);
  const d = x.getImageData(0, 0, n, n).data, face = new Float32Array(n * n);
  for (let i = 0; i < face.length; i++) face[i] = d[i * 4] / 255;
  return { face, faceSize: n };
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const div = (css = '') => { const d = document.createElement('div'); d.style.cssText = css; return d; };
  const main = div(), picture = div('position:relative'), below = div('display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4)');
  main.append(picture, below);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const cv = createCanvas(picture, { aspect: (w) => (w < 600 ? 360 / 560 : 830 / 480) });
  cv.canvas.setAttribute('role', 'img');

  const coin = coinFace();
  const state = { scene: 'straw', set: { straw: { ...START.straw }, coin: { ...START.coin } }, rays: false, real: false, pouring: 0 };
  const now = () => state.set[state.scene];
  const vessel = () => (state.scene === 'coin' ? BOWL : GLASS);
  const cm = (v, d = 1) => `${num(v, d)}${NB}cm`;

  // ---- What Snell's law gives for this position of the eye
  /** The far end of the straw (or the middle of the coin) and the way its light takes. */
  function light(P = null) {
    const { water, angle } = now(), V = vessel(), zw = V.floor + water / 10, E = eyeAt(angle, LOOK[state.scene]);
    P ??= state.scene === 'coin' ? [COIN.x, 0, V.floor + COIN.h] : [STRAW.tip[0], STRAW.tip[1], V.floor];
    const q = path(P, E, zw);
    // the opaque bowl can be in the way: under water, or at its rim
    let blocked = false;
    if (state.scene === 'coin') {
      const S = q.S, k = (V.top - S[2]) / (E[2] - S[2]);
      blocked = (zw > P[2] && Math.hypot(S[0], S[1]) > radius(V, zw)) || (k > 0 && Math.hypot(S[0] + (E[0] - S[0]) * k, S[1] + (E[1] - S[1]) * k) > radius(V, V.top));
    }
    return { ...q, P, E, zw, wet: zw > P[2] + 1e-6, blocked, deep: water / 10, seems: zw - q.seen };
  }
  function coinShare() {
    let n = 0, all = 0;
    for (let i = -8; i <= 8; i++) for (let j = -8; j <= 8; j++) if (i * i + j * j <= 64) { all++; if (!light([COIN.x + (i / 8) * COIN.r, (j / 8) * COIN.r, BOWL.floor + COIN.h]).blocked) n++; }
    return n / all;
  }

  // ---- The calculated picture: coarse at once, then finer and finer while nothing changes
  const photo = document.createElement('canvas'), small = document.createElement('canvas');
  let cam = null, shot = null, cost = 0.0012; // cost: milliseconds for one line of sight, measured as we go
  const SPOTS = [[0.25, 0.25], [0.75, 0.75], [0.75, 0.25], [0.25, 0.75]];
  function newShot() {
    const { water, angle } = now(), b = boxes().photo, k = Math.min(1.5, window.devicePixelRatio || 1), w = Math.round(Math.min(480, b.w * k)), h = Math.round((w * b.h) / b.w);
    cam = camera({ scene: state.scene, water: water / 10, angle, ...coin });
    const step = clamp(Math.ceil(Math.sqrt((w * h * cost) / 26)), 2, 6), sw = Math.round(w / step), sh = Math.round(h / step), t = performance.now();
    small.width = sw; small.height = sh;
    const sum = new Float32Array(sw * sh * 3), c = small.getContext('2d'), img = c.createImageData(sw, sh);
    cam.rows(sum, sw, sh, 0, sh, 0.5, 0.5); cam.show(sum, 1, img.data); c.putImageData(img, 0, 0);
    cost = clamp(0.5 * cost + (0.5 * (performance.now() - t)) / (sw * sh), 0.0001, 0.05);
    shot = { w, h, pass: 0, row: 0, sum: new Float32Array(w * h * 3), fine: false };
  }
  function refine() {
    if (!shot || shot.pass >= SPOTS.length) return false;
    const { w, h, sum } = shot, t = performance.now(), rows = Math.max(1, Math.floor(4 / (cost * w)));
    while (performance.now() - t < (anim.reduceMotion ? 30 : 11) && shot.row < h) { const to = Math.min(h, shot.row + rows); cam.rows(sum, w, h, shot.row, to, ...SPOTS[shot.pass]); shot.row = to; }
    if (shot.row < h) return false;
    shot.row = 0; shot.pass++;
    if (anim.reduceMotion && shot.pass < SPOTS.length) return false; // no sharpening step by step: the first picture, then the finished one
    if (!shot.fine) { photo.width = w; photo.height = h; shot.fine = true; }
    const c = photo.getContext('2d'), img = c.createImageData(w, h);
    cam.show(sum, shot.pass, img.data); c.putImageData(img, 0, 0);
    return true;
  }

  // ---- Layout: two pictures, side by side or one above the other
  const narrow = () => cv.width < 600;
  function boxes() {
    const W = cv.width, H = cv.height;
    return narrow() ? { photo: { x: 0, y: 0, w: W, h: H * 0.5 }, side: { x: 0, y: H * 0.5 + 4, w: W, h: H * 0.5 - 4 } } : { photo: { x: 0, y: 0, w: W * 0.555, h: H }, side: { x: W * 0.555 + 4, y: 0, w: W * 0.445 - 4, h: H } };
  }
  /** Places in the picture from the side: x towards the eye, z upwards, in cm. */
  function sheet() {
    const b = boxes().side, wide = state.scene === 'coin', f = narrow() ? b.h / 19.4 : Math.min(b.w / (wide ? 19 : 17), b.h / 20), x0 = b.x + (narrow() ? b.w * 0.43 : wide ? b.w * 0.475 : Math.max(b.w * 0.40, 4.5 * f + 50)), // room for the numbers of the scale
      z0 = b.y + b.h - 1.3 * f;
    return { f, X: (x) => x0 + x * f, Z: (z) => z0 - z * f, x0, z0, b };
  }
  /** The eye is really 34 cm away. It is drawn nearer, on the same line of sight. */
  function eyeIcon(q = light()) {
    const { X, Z, b } = sheet(), look = LOOK[state.scene], [ex, , ez] = q.E, sx = q.S[0], sz = q.S[2], fits = (x, z) => Math.hypot(x, z - look) < 11.4 && X(x) < b.x + b.w - 30 && Z(z) > b.y + 34;
    let lo = 0, hi = 1;
    for (let i = 0; i < 30; i++) { const k = (lo + hi) / 2; if (fits(sx + (ex - sx) * k, sz + (ez - sz) * k)) lo = k; else hi = k; }
    return [sx + (ex - sx) * lo, sz + (ez - sz) * lo];
  }

  // ---- Drawing
  function words(ctx, s, x, y, { align = 'left', color = '#1b2733', bold = true, px = 13, back = 'rgba(250,247,239,.86)', halo = null } = {}) {
    ctx.font = `${bold ? 700 : 500} ${px}px ${FONT}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const w = ctx.measureText(s).width, b = boxes().side, left = clamp(align === 'center' ? x - w / 2 : align === 'right' ? x - w : x, b.x + 4, b.x + b.w - w - 4);
    if (back) { ctx.fillStyle = back; ctx.fillRect(left - 3, y - px * 0.68, w + 6, px * 1.36); }
    if (halo) { ctx.strokeStyle = halo; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeText(s, left, y + 0.5); }
    ctx.fillStyle = color; ctx.fillText(s, left, y + 0.5); ctx.textBaseline = 'alphabetic';
  }
  /** The first of the places (x and y of the middle) at which a text of this size touches the fewest of the lines [from, to, half its thickness]. */
  function free(places, w, h, lines) {
    let best = null, least = Infinity;
    for (const [x, y] of places) {
      let n = 0;
      for (const [a, b, r] of lines) for (let i = 0; i <= 80; i++) if (Math.abs(a[0] + ((b[0] - a[0]) * i) / 80 - x) < w / 2 + r && Math.abs(a[1] + ((b[1] - a[1]) * i) / 80 - y) < h / 2 + r) n += r * Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (n < least) { least = n; best = [x, y]; }
    }
    return best;
  }
  function title(ctx, s, b) {
    ctx.font = `700 13px ${FONT}`; const w = ctx.measureText(s).width;
    ctx.fillStyle = 'rgba(20,30,42,.82)'; ctx.beginPath(); ctx.roundRect(b.x + 8, b.y + 8, w + 18, 24, 12); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, b.x + 17, b.y + 20.5); ctx.textBaseline = 'alphabetic';
  }
  function drawPhoto(ctx) {
    const b = boxes().photo;
    ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(shot?.fine ? photo : small, b.x, b.y, b.w, b.h);
    if (state.real) {
      const V = vessel(), at = (P) => { const [u, v] = cam.place(P, b.w, b.h); return [b.x + u * b.w, b.y + v * b.h]; };
      const mark = (list, dash) => { for (const [c, w] of [['rgba(0,20,60,.9)', 6], ['#7fe3ff', 3]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.setLineDash(dash); ctx.beginPath(); list.forEach((q, i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, ...q)); ctx.stroke(); } ctx.setLineDash([]); };
      if (state.scene === 'straw') { const A = STRAW.tip, Bp = STRAW.end, k = clamp((V.floor + now().water / 10 - A[2]) / (Bp[2] - A[2]), 0.25, 1); mark([at(A), at(A.map((v, i) => v + (Bp[i] - v) * k))], [9, 8]); }
      else mark(Array.from({ length: 41 }, (_, i) => at([COIN.x + COIN.r * Math.cos((i * Math.PI) / 20), COIN.r * Math.sin((i * Math.PI) / 20), V.floor + COIN.h])), [7, 7]);
    }
    ctx.restore();
    title(ctx, T('What the eye sees', 'Yang terlihat oleh mata'), b);
  }
  function arrowLine(ctx, list, color, w, { dash = [], heads = [] } = {}) {
    ctx.lineJoin = ctx.lineCap = 'round'; ctx.setLineDash(dash); ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); list.forEach((q, i) => (i ? ctx.lineTo : ctx.moveTo).call(ctx, ...q)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = color;
    for (const [i, k] of heads) { const [a, b] = [list[i], list[i + 1]], t = Math.atan2(b[1] - a[1], b[0] - a[0]), x = a[0] + (b[0] - a[0]) * k, y = a[1] + (b[1] - a[1]) * k; if (Math.hypot(b[0] - a[0], b[1] - a[1]) < 26) continue; ctx.beginPath(); ctx.moveTo(x + 9 * Math.cos(t), y + 9 * Math.sin(t)); for (const s of [2.5, -2.5]) ctx.lineTo(x + 9 * Math.cos(t + s), y + 9 * Math.sin(t + s)); ctx.fill(); }
  }
  function drawSide(ctx) {
    const { f, X, Z, b } = sheet(), V = vessel(), q = light(), { water } = now(), zw = q.zw, straw = state.scene === 'straw', wet = water > 0;
    ctx.save(); ctx.beginPath(); ctx.rect(b.x, b.y, b.w, b.h); ctx.clip();
    ctx.fillStyle = '#faf7ef'; ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = '#c99c66'; ctx.fillRect(b.x, Z(0), b.w, b.h); ctx.fillStyle = '#a87c49'; ctx.fillRect(b.x, Z(0), b.w, 2);
    const wall = (z, s) => [X(s * radius(V, z)), Z(z)];
    // water and vessel
    if (wet) { ctx.fillStyle = 'rgba(86,176,222,.42)'; ctx.beginPath(); ctx.moveTo(...wall(V.floor, -1)); ctx.lineTo(...wall(zw, -1)); ctx.lineTo(...wall(zw, 1)); ctx.lineTo(...wall(V.floor, 1)); ctx.fill(); arrowLine(ctx, [wall(zw, -1), wall(zw, 1)], '#1b7fb5', 2); }
    ctx.lineJoin = 'round';
    if (straw) { ctx.fillStyle = 'rgba(120,160,180,.30)'; ctx.beginPath(); ctx.moveTo(...wall(0, -1)); ctx.lineTo(...wall(V.floor, -1)); ctx.lineTo(...wall(V.floor, 1)); ctx.lineTo(...wall(0, 1)); ctx.fill(); arrowLine(ctx, [wall(V.top, -1), wall(0, -1), wall(0, 1), wall(V.top, 1)], '#5c7c8c', 2.5); arrowLine(ctx, [wall(V.floor, -1), wall(V.floor, 1)], '#5c7c8c', 1.2); }
    else { ctx.fillStyle = '#e9edf0'; ctx.beginPath(); for (const p of [wall(V.top, -1), wall(0, -1), wall(0, 1), wall(V.top, 1)]) ctx.lineTo(...p); const o = 0.42; ctx.lineTo(X(radius(V, V.top) - o), Z(V.top)); ctx.lineTo(X(radius(V, V.floor) - 0.1), Z(V.floor)); ctx.lineTo(X(-radius(V, V.floor) + 0.1), Z(V.floor)); ctx.lineTo(X(-radius(V, V.top) + o), Z(V.top)); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#44525e'; ctx.lineWidth = 1.6; ctx.stroke(); for (const s of [-1, 1]) arrowLine(ctx, [wall(V.top, s), wall(V.top - 0.45, s)], '#2447a8', 5); }
    // a scale for the depth, from the surface downwards
    if (wet) {
      const sx = X(-radius(V, zw)) - (straw ? (narrow() ? 32 : 24) : 12), px = narrow() ? 11 : 12;
      ctx.strokeStyle = '#44525e'; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(sx, Z(zw)); ctx.lineTo(sx, Z(V.floor)); ctx.stroke();
      for (let d = 0; d <= water / 10 + 1e-6; d++) { const y = Z(zw - d); ctx.beginPath(); ctx.moveTo(sx - 5, y); ctx.lineTo(sx, y); ctx.stroke(); if (f > 20 || d % 2 === 0) { ctx.font = `600 ${px}px ${FONT}`; ctx.textAlign = 'right'; ctx.fillStyle = '#1b2733'; ctx.fillText(d ? String(d) : `0`, sx - 8, y + 4); } }
      ctx.font = `600 ${px}px ${FONT}`; ctx.textAlign = 'right'; ctx.fillText('cm', sx - 4, Z(zw) - 9);
    }
    // the straw or the coin, where it really is
    const P = [X(q.P[0]), Z(q.P[2])], tube = (list, w, alpha = 1) => { ctx.globalAlpha = alpha; for (const [c, k] of [['#8f1d1d', w + 2], ['#df3b35', w]]) arrowLine(ctx, list, c, k); arrowLine(ctx, list, '#fff', w * 0.42, { dash: [w * 0.9, w * 1.5] }); ctx.globalAlpha = 1; };
    const A = STRAW.tip, Bp = STRAW.end, on = (z) => { const k = (z - A[2]) / (Bp[2] - A[2]); return A.map((v, i) => v + (Bp[i] - v) * k); };
    const thick = Math.max(6, 0.62 * f);
    if (straw) tube([[X(A[0]), Z(A[2] - 0.05)], [X(Bp[0]), Z(Bp[2])]], thick);
    else { ctx.fillStyle = '#aeb6bd'; ctx.strokeStyle = '#2c3740'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(X(COIN.x - COIN.r), Z(V.floor + COIN.h), 2 * COIN.r * f, COIN.h * f, 1.5); ctx.fill(); ctx.stroke(); }
    const I = eyeIcon(q), eye = [X(I[0]), Z(I[1])], S = [X(q.S[0]), Z(q.S[2])];
    if (state.rays) {
      const amber = '#e8590c';
      if (straw && wet && q.deep > 0.4) { // the part under water, where it seems to be
        const list = []; for (let i = 0; i <= 12; i++) { const z = A[2] + ((zw - A[2]) * i) / 12, p = on(z); if (z > zw) break; list.push([X(p[0]), Z(path(p, q.E, zw).seen)]); }
        ctx.globalAlpha = 0.9; arrowLine(ctx, list, '#7b2ff2', thick * 0.55, { dash: [6, 7] }); ctx.globalAlpha = 1;
      }
      if (q.blocked) { // it would have to go through the wall of the bowl
        const d = q.wet ? [q.S[0] - q.P[0], q.S[2] - q.P[2]] : [q.E[0] - q.P[0], q.E[2] - q.P[2]]; let k = 0, x = 0, z = 0, stop = null;
        const run = (px, pz, dx, dz, kk) => { for (let i = 1; i <= 400; i++) { const t = (i / 400) * kk; x = px + dx * t; z = pz + dz * t; if (z < V.top && Math.abs(x) > radius(V, z) - 0.25) return [x, z]; } return null; };
        const l = Math.hypot(...d), list = [P]; stop = run(q.P[0], q.P[2], d[0] / l, d[1] / l, q.wet ? l : 14);
        if (!stop && q.wet) { list.push(S); const e = [q.E[0] - q.S[0], q.E[2] - q.S[2]], m = Math.hypot(...e); stop = run(q.S[0], q.S[2], e[0] / m, e[1] / m, 10); }
        if (stop) { const end = [X(stop[0]), Z(stop[1])]; list.push(end); arrowLine(ctx, list, amber, 3, { heads: [[0, 0.5]] }); ctx.strokeStyle = '#c92a2a'; ctx.lineWidth = 4; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(end[0] - 7, end[1] - 7 * s); ctx.lineTo(end[0] + 7, end[1] + 7 * s); ctx.stroke(); } }
      } else {
        if (q.wet) {
          arrowLine(ctx, [[S[0], S[1] - 3.1 * f], [S[0], S[1] + Math.min(2.6 * f, (zw - V.floor) * f)]], '#5c6670', 1.6, { dash: [5, 5] });
          const G = [X(q.P[0]), Z(q.seen)]; arrowLine(ctx, [S, G], '#7b2ff2', 2.2, { dash: [7, 6] });
          ctx.fillStyle = '#7b2ff2'; ctx.beginPath(); ctx.arc(...G, 5, 0, 7); ctx.fill();
        }
        arrowLine(ctx, q.wet ? [P, S, eye] : [P, eye], amber, 3.2, { heads: q.wet ? [[0, 0.42], [1, 0.6]] : [[0, 0.5]] });
        const e = [eye[0] - S[0], eye[1] - S[1]], m = Math.hypot(...e) || 1; // the way to the eye is drawn shorter than it is
        for (const k of [0.80, 0.84]) { const cx = S[0] + e[0] * k, cy = S[1] + e[1] * k; for (const [c, w] of [['#faf7ef', 5], ['#e8590c', 1.8]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(cx - (e[1] / m) * 7, cy + (e[0] / m) * 7); ctx.lineTo(cx + (e[1] / m) * 7, cy - (e[0] / m) * 7); ctx.stroke(); } }
        if (q.wet) { // the two angles from the vertical
          const arc = (r, a, b) => { ctx.strokeStyle = '#1b2733'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(S[0], S[1], r, a, b); ctx.stroke(); }, ra = 2.3 * f, rw = Math.min(2.0 * f, (zw - V.floor) * f * 0.8);
          arc(ra, -Math.PI / 2, -Math.PI / 2 + q.air); if (q.deep > 1.4) arc(rw, Math.PI / 2, Math.PI / 2 + q.water);
          const px = narrow() ? 12 : 13.5;
          // the texts stand where the straw, the light and the wall are not
          const lines = [[S, eye, 3], [S, P, 3], [wall(V.top, 1), wall(0, 1), 2]], up = q.air / 2, down = q.water / 2, nx = narrow() ? 11 : 12;
          if (straw) lines.push([[X(A[0]), Z(A[2])], [X(Bp[0]), Z(Bp[2])], thick / 2 + 1], [wall(V.top, -1), wall(0, -1), 2]);
          const size = (s, bold, p) => { ctx.font = `${bold ? 700 : 500} ${p}px ${FONT}`; return ctx.measureText(s).width; };
          const put = (s, places, opt) => { const p = free(places, size(s, true, px) + 6, px * 1.36, lines); words(ctx, s, p[0], p[1], { ...opt, align: 'center', px }); };
          const inAir = `${num(q.air * DEG, 0)}°`, inWater = `${num(q.water * DEG, 0)}°`, wa = size(inAir, true, px) / 2 + 8, ww = size(inWater, true, px) / 2 + 8;
          put(inAir, [[S[0] - wa, S[1] - ra * 0.86], [S[0] + (ra + 13) * Math.sin(up), S[1] - (ra + 13) * Math.cos(up)]]);
          if (q.deep > 1.4) put(inWater, [[S[0] + ww, S[1] + rw * 0.72], [S[0] - (rw + 13) * Math.sin(down), S[1] + (rw + 13) * Math.cos(down)]], { back: 'rgba(214,236,246,.9)' });
          const name = T('normal', 'garis|normal').split('|'), nw = Math.max(...name.map((s) => size(s, false, nx))) + 4, nh = name.length * 13, ny = S[1] - 3.1 * f - 5 - nh / 2;
          const sx = straw ? X(on(zw + (S[1] - ny) / f)[0]) : -1e4, side = (x) => x > sx === S[0] > sx; // not on the far side of the straw
          const places = [0, 0.25, -0.25, 0.5, -0.5, 0.75, -0.75, 1, -1].map((k) => [S[0] + k * nw, ny]).filter((p) => side(p[0]));
          if (q.deep > 4.4) places.push([S[0], S[1] + 2.6 * f + 3 + nh / 2], [S[0] + nw / 4, S[1] + 2.6 * f + 3 + nh / 2]);
          const at = free(places, nw, nh, lines);
          name.forEach((s, i) => words(ctx, s, at[0], at[1] + (i - (name.length - 1) / 2) * 13, { align: 'center', px: nx, bold: false, color: '#414b55', back: null, halo: at[1] < S[1] ? '#faf7ef' : '#b9dcec' }));
          const Gx = X(q.P[0]), Gy = Z(q.seen); if (P[1] - Gy > 9) T('seems|here', 'tampak|di sini').split('|').forEach((s, i) => words(ctx, s, Gx - 9, Gy - 7 + i * 14 - (P[1] - Gy < 24 ? 8 : 0), { align: 'right', px: narrow() ? 11 : 12, color: '#5a14c9', back: null, halo: '#d3e8f2' }));
        }
      }
    }
    // the eye: it can be moved
    const t = Math.atan2(S[1] - eye[1], S[0] - eye[0]);
    ctx.save(); ctx.translate(...eye); ctx.rotate(t);
    if (Math.cos(t) < 0) ctx.scale(1, -1); // the upper lid stays on top
    const r = narrow() ? 14 : 16, ink = '#1b2733';
    ctx.lineCap = ctx.lineJoin = 'round'; ctx.strokeStyle = ink; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-1.15 * r, 0.1 * r); ctx.quadraticCurveTo(-0.2 * r, -0.95 * r, 0.62 * r, -0.72 * r); ctx.quadraticCurveTo(1.12 * r, 0, 0.62 * r, 0.62 * r); ctx.quadraticCurveTo(-0.2 * r, 0.72 * r, -1.15 * r, 0.1 * r); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#6b3f1d'; ctx.beginPath(); ctx.ellipse(0.62 * r, -0.03 * r, 0.2 * r, 0.44 * r, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#0c0c0c'; ctx.beginPath(); ctx.ellipse(0.71 * r, -0.03 * r, 0.1 * r, 0.22 * r, 0, 0, 7); ctx.fill();
    ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-1.15 * r, 0.1 * r); ctx.quadraticCurveTo(-0.2 * r, -0.95 * r, 0.62 * r, -0.72 * r); ctx.stroke();
    ctx.lineWidth = 1.8; for (const [x, y, u, v] of [[0.62, -0.72, 0.98, -1.08], [0.3, -0.76, 0.52, -1.2], [-0.05, -0.68, 0.06, -1.14]]) { ctx.beginPath(); ctx.moveTo(x * r, y * r); ctx.lineTo(u * r, v * r); ctx.stroke(); }
    ctx.restore();
    ctx.strokeStyle = 'rgba(28,63,214,.55)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.arc(...eye, r + 9, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    // the knob of the water
    const K = knob(); ctx.fillStyle = '#1c3fd6'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(K[0], K[1], 12, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#fff'; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(K[0], K[1] + s * 8); ctx.lineTo(K[0] - 4.5, K[1] + s * 2.5); ctx.lineTo(K[0] + 4.5, K[1] + s * 2.5); ctx.fill(); }
    ctx.restore();
    title(ctx, T('From the side', 'Dari samping'), b);
  }
  const knob = () => { const { X, Z } = sheet(), V = vessel(), z = V.floor + now().water / 10; return [X(radius(V, z)) + 20, Z(z)]; };
  function draw() { const ctx = cv.ctx; ctx.fillStyle = '#1b2733'; ctx.fillRect(0, 0, cv.width, cv.height); drawPhoto(ctx); drawSide(ctx); }

  // ---- Under the picture
  const line1 = document.createElement('strong'), line2 = div();
  line1.setAttribute('role', 'status'); line1.style.cssText = 'display:block;font-variant-numeric:tabular-nums';
  let dirty = true, late = 0, last = 0;
  const say = (el, s) => { if (el.textContent !== s) el.textContent = s; };
  function told() {
    last = performance.now();
    line1.setAttribute('aria-live', state.pouring ? 'off' : 'polite'); // read aloud when the water stands still
    const q = light(), { water } = now();
    if (state.scene === 'straw') {
      say(line1, water ? T(`The end of the straw is ${cm(q.deep)} under water. It seems to be ${cm(q.seems)} deep.`, `Ujung sedotan berada ${cm(q.deep)} di bawah permukaan air. Tampaknya hanya sedalam ${cm(q.seems)}.`) : T('There is no water in the glass yet.', 'Belum ada air di dalam gelas.'));
      say(line2, !state.rays ? '' : water ? T(`Orange: the light from the end of the straw. Its angle with the normal, the upright dashed line, is ${num(q.water * DEG, 0)}° in the water and ${num(q.air * DEG, 0)}° in the air. Purple: the straight line that the brain follows back, and the straw where it seems to be.`, `Oranye: cahaya dari ujung sedotan. Sudutnya terhadap garis normal, yaitu garis tegak putus-putus, ${num(q.water * DEG, 0)}° di dalam air dan ${num(q.air * DEG, 0)}° di udara. Ungu: garis lurus yang ditelusuri balik oleh otak, dan sedotan di tempat yang tampak.`) : T('Orange: the light from the end of the straw goes straight to the eye.', 'Oranye: cahaya dari ujung sedotan merambat lurus ke mata.'));
    } else {
      const part = coinShare();
      say(line1, part <= 0 ? T('The coin is hidden behind the rim of the bowl.', 'Koin tersembunyi di balik bibir mangkuk.') : part >= 0.999 ? T('The eye sees the whole coin.', 'Mata melihat seluruh koin.') : T('The eye sees a part of the coin.', 'Mata melihat sebagian koin.'));
      say(line2, !state.rays ? '' : q.blocked ? T('Orange: light from the middle of the coin on its way to the eye. The bowl stops it.', 'Oranye: cahaya dari tengah koin yang menuju mata. Mangkuk menahannya.') : q.wet ? T(`Orange: light from the middle of the coin. Its angle with the normal, the upright dashed line, is ${num(q.water * DEG, 0)}° in the water and ${num(q.air * DEG, 0)}° in the air. It passes over the rim.`, `Oranye: cahaya dari tengah koin. Sudutnya terhadap garis normal, yaitu garis tegak putus-putus, ${num(q.water * DEG, 0)}° di dalam air dan ${num(q.air * DEG, 0)}° di udara. Cahaya itu lewat di atas bibir mangkuk.`) : T('Orange: light from the middle of the coin goes straight to the eye, over the rim.', 'Oranye: cahaya dari tengah koin merambat lurus ke mata, lewat di atas bibir mangkuk.'));
    }
    const label = `${state.scene === 'straw' ? T('A glass on a wooden table with a red and white straw, as an eye sees it from above, and the same glass from the side.', 'Gelas di meja kayu dengan sedotan merah putih, seperti yang terlihat oleh mata dari atas, dan gelas yang sama dari samping.') : T('A white bowl with a coin on its bottom, as an eye sees it from above, and the same bowl from the side.', 'Mangkuk putih dengan koin di dasarnya, seperti yang terlihat oleh mata dari atas, dan mangkuk yang sama dari samping.')} ${T('Water', 'Air')} ${cm(water / 10)}, ${T('eye', 'mata')} ${now().angle}°. ${line1.textContent} ${line2.textContent}`;
    if (cv.canvas.getAttribute('aria-label') !== label) cv.canvas.setAttribute('aria-label', label);
  }
  function changed(newView = true) {
    dirty = true;
    if (newView) shot = null;
    // while something moves, the words follow only now and then
    clearTimeout(late); late = setTimeout(told, 120);
    if (state.pouring && performance.now() - last > 250) told();
    pourB.label = state.pouring ? { en: 'Stop', id: 'Berhenti' } : now().water >= LIMIT[state.scene].water ? { en: 'Pour the water out', id: 'Buang airnya' } : { en: '▶ Pour in water', id: '▶ Tuang air' };
  }

  // ---- Controls
  const settings = div('display:grid;gap:var(--space-3)'), move = div('display:grid;gap:var(--space-3)'), choose = div('display:grid;gap:var(--space-3)'), sliders = {};
  const sceneS = select({
    label: { en: 'What is on the table?', id: 'Apa yang ada di meja?' }, key: 'scene', value: 'straw',
    options: [{ value: 'straw', label: { en: 'A straw in a glass', id: 'Sedotan di dalam gelas' } }, { value: 'coin', label: { en: 'A coin in a bowl', id: 'Koin di dalam mangkuk' } }],
    onChange: (v) => { state.scene = v; state.pouring = 0; showSliders(); changed(); },
  });
  const waterFormat = (v) => cm(v / 10), eyeFormat = (v) => (v ? `${v}°` : T('0° (straight from above)', '0° (tepat dari atas)'));
  const make = (scene, keys) => {
    const L = LIMIT[scene];
    sliders[scene] = {
      water: slider({ label: { en: 'Height of the water', id: 'Tinggi air' }, key: keys[0], min: 0, max: L.water, step: 5, value: START[scene].water, format: waterFormat, onInput: (v) => { state.set[scene].water = v; state.pouring = 0; toScene(scene); changed(); } }),
      angle: slider({ label: { en: 'Eye: angle from straight above', id: 'Mata: sudut dari arah tegak' }, key: keys[1], min: L.from, max: L.to, step: 5, value: START[scene].angle, format: eyeFormat, onInput: (v) => { state.set[scene].angle = v; toScene(scene); changed(); } }),
    };
  };
  /** A link that sets a slider of the bowl shows the bowl. */
  function toScene(scene) { if (state.scene !== scene) { state.scene = scene; sceneS.value = scene; showSliders(); } }
  make('straw', ['water', 'angle']); make('coin', ['bowl-water', 'bowl-angle']);
  const showSliders = () => { tellNote(); for (const [k, s] of Object.entries(sliders)) for (const c of Object.values(s)) c.el.style.display = k === state.scene ? '' : 'none'; };
  const raysT = toggle({ label: { en: 'Show the way of the light', id: 'Tunjukkan jalan cahaya' }, key: 'rays', onChange: (v) => { state.rays = v; changed(false); } });
  const realT = toggle({ label: { en: 'Mark where it really is', id: 'Tandai tempat yang sebenarnya' }, key: 'real', onChange: (v) => { state.real = v; changed(false); } });
  move.append(sliders.straw.water.el, sliders.straw.angle.el, sliders.coin.water.el, sliders.coin.angle.el);
  choose.append(raysT.el, realT.el);
  const setWater = (v) => { now().water = v; sliders[state.scene].water.value = v; };
  const pourB = button({
    label: { en: '▶ Pour in water', id: '▶ Tuang air' }, primary: true,
    onClick: () => {
      const max = LIMIT[state.scene].water;
      if (state.pouring) { state.pouring = 0; setWater(Math.round(now().water / 5) * 5); } else if (now().water >= max) setWater(0); else if (anim.reduceMotion) setWater(max); else state.pouring = 1;
      changed();
    },
  });
  const againB = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { state.pouring = 0; for (const k of ['straw', 'coin']) for (const c of ['water', 'angle']) { state.set[k][c] = START[k][c]; sliders[k][c].value = START[k][c]; } state.scene = 'straw'; sceneS.value = 'straw'; state.rays = state.real = false; raysT.value = realT.value = false; showSliders(); changed(); } });
  for (const b of [pourB, againB]) b.el.style.minHeight = '44px';
  const note = div('font-size:var(--type-sm);color:var(--color-muted)');
  function tellNote() {
    const n = narrow(), glass = state.scene === 'straw';
    note.textContent = T(
      `You can also drag the eye and the blue knob in the ${n ? 'lower' : 'right'} picture. The ${n ? 'upper' : 'left'} picture is calculated: the computer follows every line of sight and turns it at the water by Snell’s law, with the number 1.33 for water. ${glass ? 'The wall of the glass shows parts of the straw and the table once more, as in a real glass. It is taken as very thin and does not bend the light itself.' : 'The coin is 27 mm wide, like a coin of 500 rupiah. The water is a little bluer than in real life, so that you can see it.'} The eye is really 34 cm away and drawn nearer. The slider turns it around the middle of the ${glass ? 'glass' : 'bowl'}, so the angle of a light ray can differ by a few degrees.`,
      `Mata dan tombol biru di gambar ${n ? 'bawah' : 'kanan'} juga bisa kamu geser. Gambar ${n ? 'atas' : 'kiri'} adalah hasil hitungan: komputer mengikuti setiap garis pandang dan membelokkannya di air menurut hukum Snellius, dengan angka 1,33 untuk air. ${glass ? 'Di dinding gelas, sebagian sedotan dan meja terlihat sekali lagi, seperti pada gelas sungguhan. Dinding itu dianggap sangat tipis dan tidak ikut membelokkan cahaya.' : 'Lebar koinnya 27 mm, seperti koin 500 rupiah. Airnya sedikit lebih biru daripada aslinya supaya terlihat.'} Jarak mata sebenarnya 34 cm, tetapi digambar lebih dekat. Penggeser memutar mata terhadap tengah ${glass ? 'gelas' : 'mangkuk'}, jadi sudut sinar cahaya bisa berbeda beberapa derajat.`);
  }
  const buttons = row(pourB, againB);
  below.append(line1, line2, buttons, note);
  // The settings stand beside the picture. Where there is no column beside it (phone, embedded page), the sliders stand directly under it.
  const column = window.matchMedia('(min-width: 1024px)');
  const placeSettings = () => {
    const beside = column.matches && !document.body.classList.contains('is-embed');
    if (beside) { settings.append(sceneS.el, move, choose); ctrlPanel.prepend(settings); below.insertBefore(line2, buttons); } else { settings.remove(); line1.after(move); buttons.after(sceneS.el, choose, line2); }
    ctrlPanel.style.display = beside ? '' : 'none';
  };
  placeSettings();
  column.addEventListener('change', placeSettings);
  showSliders();

  let held = null;
  /** Which height of the water (mm) and which angle of the eye a place in the picture stands for. */
  const aim = (x, y) => { const { f, x0, z0 } = sheet(); return { water: ((z0 - y) / f - vessel().floor) * 10, angle: Math.atan2((x - x0) / f, (z0 - y) / f - LOOK[state.scene]) * DEG }; };
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) { const { X, Z } = sheet(), I = eyeIcon(), K = knob(); return Math.hypot(x - K[0], y - K[1]) < 22 ? 'water' : Math.hypot(x - X(I[0]), y - Z(I[1])) < 30 ? 'eye' : null; },
    onStart(id, x, y) {
      state.pouring = 0;
      const at = (held = { x, y, ...aim(x, y), key: true, from: { ...now() } });
      queueMicrotask(() => { at.key = false; }); // an arrow key starts, moves and ends in one go; a pointer moves later
    },
    onDrag(id, x, y) {
      const L = LIMIT[state.scene], k = id === 'water' ? 'water' : 'angle', q = aim(x, y), dx = x - held.x, dy = y - held.y;
      const by = held.key ? (Math.hypot(dx, dy) > 20 ? 4 : 1) * 5 * Math.sign(dx || (k === 'water' ? -dy : dy)) : q[k] - held[k]; // one step of the slider for each key, four with Shift
      const v = clamp(Math.round((held.from[k] + by) / 5) * 5, k === 'water' ? 0 : L.from, k === 'water' ? L.water : L.to);
      if (v !== now()[k]) { now()[k] = v; sliders[state.scene][k].value = v; changed(); }
    },
    cursor: 'default', hoverCursor: 'grab', keyStep: 14,
    handles: () => { const { X, Z } = sheet(), I = eyeIcon(), K = knob(); return [{ id: 'eye', x: X(I[0]), y: Z(I[1]), label: `${T('Eye', 'Mata')}, ${now().angle}°` }, { id: 'water', x: K[0], y: K[1], label: `${T('Height of the water', 'Tinggi air')}, ${cm(now().water / 10)}` }]; },
  });

  const lab = labPanel({
    title: { en: 'Lab: how deep does it seem?', id: 'Lab: tampak sedalam apa?' },
    filename: 'bent-straw-data.csv',
    sheetRows: 8,
    graph: { x: 'depth', y: 'lift' },
    predict: {
      en: 'The end of the straw seems higher than it really is. If the water is twice as deep, will it seem higher by the same amount, by twice as much, or neither? And seen straight from above? Why?',
      id: 'Ujung sedotan tampak lebih tinggi daripada tempat sebenarnya. Kalau airnya dua kali lebih dalam, apakah selisihnya tetap, dua kali lipat, atau lain lagi? Kalau dilihat tepat dari atas? Mengapa?',
    },
    procedure: [
      { en: 'Choose “A straw in a glass”. Set the eye to 50°. Record 2, 4, 6 and 8 cm of water.', id: 'Pilih “Sedotan di dalam gelas”. Atur mata ke 50°. Catat untuk air 2, 4, 6, dan 8 cm.' },
      { en: 'Set the eye to 0° (straight from above). Record the same four again.', id: 'Atur mata ke 0° (tepat dari atas). Catat lagi keempat tinggi air itu.' },
      { en: 'Compare the rows with the same depth, and the rows with the same eye.', id: 'Bandingkan baris yang kedalamannya sama, lalu baris yang posisi matanya sama.' },
    ],
    columns: [
      { key: 'angle', label: { en: 'Eye (°)', id: 'Mata (°)' } },
      { key: 'depth', label: { en: 'Real depth (cm)', id: 'Dalam sebenarnya (cm)' }, format: (v) => v.toFixed(1) },
      { key: 'seems', label: { en: 'Seems (cm)', id: 'Tampak (cm)' }, format: (v) => v.toFixed(1) },
      { key: 'lift', label: { en: 'Higher by (cm)', id: 'Lebih tinggi (cm)' }, format: (v) => v.toFixed(1) },
    ],
    conclude: {
      en: 'What happens to “higher by” when the water is twice as deep? At which eye position is it larger? Name the numbers. Why is it dangerous to judge the depth of a river only by looking?',
      id: 'Kalau airnya dua kali lebih dalam, apa yang terjadi pada “lebih tinggi”? Di posisi mata mana nilainya lebih besar? Sebutkan angkanya. Mengapa berbahaya menebak dalamnya sungai dari atas?',
    },
    source: () => {
      if (state.scene !== 'straw') throw new Error(T('Choose “A straw in a glass” first.', 'Pilih dulu “Sedotan di dalam gelas”.'));
      if (state.pouring) throw new Error(T('Wait until the water has stopped.', 'Tunggu sampai airnya berhenti naik.'));
      if (!now().water) throw new Error(T('Pour in some water first.', 'Tuang air dulu.'));
      const q = light(), one = (v) => Math.round(v * 10) / 10;
      return { angle: now().angle, depth: one(q.deep), seems: one(q.seems), lift: one(one(q.deep) - one(q.seems)) };
    },
  });
  ctrlPanel.appendChild(lab.el);
  if (window.innerWidth < 600) { const t = lab.el.querySelector('.lab-table'); t.style.fontSize = '11px'; for (const th of t.querySelectorAll('th')) th.style.whiteSpace = 'normal'; } // the whole table is in sight on a phone

  let size = -1;
  const anim = loop((dt) => {
    if (size !== cv.resizes) { size = cv.resizes; shot = null; dirty = true; tellNote(); }
    if (state.pouring) {
      const max = LIMIT[state.scene].water, v = Math.min(max, now().water + dt * POUR * 10);
      setWater(v); if (v >= max) state.pouring = 0;
      changed();
    }
    if (!shot) { newShot(); dirty = true; } else if (refine()) dirty = true;
    if (!dirty) return;
    dirty = false;
    draw();
  });
  changed(); told();
  anim.start();
  return () => { anim.stop(); clearTimeout(late); drag.destroy(); column.removeEventListener('change', placeSettings); cv.destroy(); };
}
