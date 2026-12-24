import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { scrollBeside } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { COUNT, DOES, FRAME, HEART, LANES, LUNGS, PARTS, PLACES, STOPS, STUMPS, WAYS, doing, partAt, push, roundTime } from './data.js';
import { ABOUT, NEXT, ON_THE_WAY, STATION, WRONG } from './texts.js';

// Rendered with Blender for this sim.
const PICTURES = {
  heart: new URL('./heart.webp', import.meta.url).href,   // six moments of one beat
  lungs: new URL('./lungs.webp', import.meta.url).href,
  boy: new URL('./boy.webp', import.meta.url).href,
  does: new URL('./does.webp', import.meta.url).href,     // he sits, walks, runs
};
const HOME = ['heartR', 'lungs', 'heartL', 'body'];       // the part of the way in which each stop lies
const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#1b2430', GOLD = '#ffc61a';
const BRIGHT = [214, 34, 36], DARK = [92, 14, 28];
const DROPS = 50;                                          // each stands for 1/50 of all the blood
const R = 0.29;                                            // so large that neighbours in the big vein do not cover each other
const SQUEEZE = 0.38;                                      // share of a beat in which the lower rooms squeeze
// Moments of a beat (0 = the lower rooms begin to squeeze) and the picture that belongs to each.
const BEAT = [[0, 1], [0.08, 2], [0.2, 3], [0.34, 4], [0.48, 5], [0.62, 0], [0.86, 0], [0.96, 1], [1, 1]];
const WIDE = { heartR: 1.3, toLungs: 0.95, fromLungs: 0.85, heartL: 1.3, aorta: 0.98, veins: 1.4 };
const KIND = { toLungs: 'artery', aorta: 'artery', fromLungs: 'vein', veins: 'vein' };

// ---- Lines through points
function line(pts) {
  const P = [pts[0].map((v, i) => 2 * v - pts[1][i]), ...pts, pts.at(-1).map((v, i) => 2 * v - pts.at(-2)[i])], out = [];
  for (let i = 1; i < P.length - 2; i++) for (let k = 0; k < 14; k++) {
    const t = k / 14; out.push([0, 1].map((j) => 0.5 * (2 * P[i][j] + (P[i + 1][j] - P[i - 1][j]) * t + (2 * P[i - 1][j] - 5 * P[i][j] + 4 * P[i + 1][j] - P[i + 2][j]) * t * t + (3 * P[i][j] - P[i - 1][j] - 3 * P[i + 1][j] + P[i + 2][j]) * t ** 3)));
  }
  out.push(pts.at(-1));
  let len = 0; const far = out.map((p, i) => (len += i ? Math.hypot(p[0] - out[i - 1][0], p[1] - out[i - 1][1]) : 0));
  return { pts: out, far, len };
}
/** The place at the share f of a line, and the direction across it. */
function along({ pts, far, len }, f) {
  const d = Math.max(0, Math.min(1, f)) * len; let i = 1;
  while (i < far.length - 1 && far[i] < d) i++;
  const a = pts[i - 1], b = pts[i], q = far[i] - far[i - 1] || 1, u = (d - far[i - 1]) / q;
  return { x: a[0] + (b[0] - a[0]) * u, z: a[1] + (b[1] - a[1]) * u, nx: -(b[1] - a[1]) / q, nz: (b[0] - a[0]) / q };
}
const two = (w, f) => ({ 1: f(w[1]), [-1]: f(w[-1]) });
const LINES = {
  heartR: line(WAYS.heartR), toLungs: two(WAYS.toLungs, line), lungs: two(WAYS.lungs, (l) => l.map(line)), fromLungs: two(WAYS.fromLungs, line),
  heartL: two(WAYS.heartL, line), aorta: line(WAYS.aorta), body: WAYS.body.map(line), veins: line(WAYS.veins),
};
const lineOf = (id, side, lane) => { const l = LINES[id]; return id === 'lungs' ? l[side][lane] : id === 'body' ? l[lane] : l.pts ? l : l[side]; };
const STUMP_LINES = STUMPS.map((s) => ({ ...s, line: line(s.pts) }));

const smooth = (u) => u * u * (3 - 2 * u);
/** How far ahead of the average the blood is at the moment p of a beat, in beats: it moves in pushes. */
const ahead = (p, from, to) => { const w = to - from, u = (((p - from) % 1) + 1) % 1; return u < w ? smooth(u / w) - u - (1 - w) / 2 : (1 - w) / 2 - (u - w); };
const squeezePush = (p) => ahead(p, 0.05, SQUEEZE), fillPush = (p) => ahead(p, 0.5, 0.99);
const oxygen = (t) => { const p = partAt(t), f = (t - p.from) / (p.to - p.from); return p.id === 'lungs' ? smooth(f) : p.id === 'body' ? 1 - smooth(f) : ['fromLungs', 'heartL', 'aorta'].includes(p.id) ? 1 : 0; };
const tint = (o, k = 0) => `rgb(${BRIGHT.map((c, i) => Math.round((c * o + DARK[i] * (1 - o)) * (1 - k) + 255 * k)).join(',')})`;

export function mount(rootEl) {
  const make = (tag, css = '', text = '') => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text) e.textContent = text; return e; };
  const main = make('div'), canvasWrap = make('div', 'position:relative');
  const below = make('div', 'display:grid;gap:var(--space-3);padding:var(--space-3);font-size:var(--type-sm)');
  const near = make('div', 'display:grid;gap:var(--space-3)'); // on a phone the first controls lie right under the picture
  const message = make('div', 'font-weight:600;font-size:var(--type-md);line-height:1.45;min-height:4.4em');
  message.setAttribute('aria-live', 'polite');
  const names = make('div', 'display:grid;gap:6px;grid-template-columns:repeat(auto-fit,minmax(130px,1fr))');
  names.setAttribute('role', 'group');
  const card = make('div', 'display:grid;gap:4px;padding:var(--space-3);border:1px solid var(--color-border);border-radius:10px;min-height:7em;align-content:start;line-height:1.5');
  card.setAttribute('aria-live', 'polite');
  const key = make('div', 'display:flex;flex-wrap:wrap;gap:4px var(--space-4)');
  const note = make('div', 'color:var(--color-muted);font-size:var(--type-xs)');
  below.append(near, message, names, card, key, note);
  main.append(canvasWrap, below);
  const ctrlPanel = make('div'); ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => { const v = layout(w); return w / v.H; } });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    mode: 'travel', bpm: 80, paused: false, phase: 0.5, flow: 0,
    drop: { t: STOPS[0].t, stop: 0, on: false, held: 1 },   // the gold drop; stop = where it waits, or null on the way
    tour: { first: true, right: 0, rounds: 0, tried: false },
    test: null,                                            // { clock, beats, trip, done } while the pulse is measured
    shown: null,                                           // the place in the card
  };
  let dirty = true, view = layout(cv.width);

  const pics = {};
  for (const [name, src] of Object.entries(PICTURES)) { const img = new Image(); img.onload = () => { pics[name] = img; dirty = true; }; img.src = src; }

  // ---- Where everything is
  function layout(W) {
    const narrow = W < 600, wide = FRAME.x1 - FRAME.x0, tall = FRAME.z1 - FRAME.z0;
    if (narrow) { const s = W / wide, strip = Math.round(Math.min(150, W * 0.38)); return { W, narrow, s, cx: -FRAME.x0 * s, cy: strip + 6 + FRAME.z1 * s, H: Math.round(strip + 6 + tall * s), strip }; }
    const left = W * 0.29, s = Math.min((W - left - 8) / wide, 21.5), H = Math.round(tall * s) + 8;
    return { W, narrow, s, cx: left + (W - left - 8 - wide * s) / 2 - FRAME.x0 * s, cy: 4 + FRAME.z1 * s, H, left };
  }
  const X = (x) => view.cx + x * view.s, Y = (z) => view.cy - z * view.s;

  // ---- One round of the blood
  /** Where the drop with the time t (0 … 1 of a round) is now. */
  function place(t, side, lane, wiggle = 1) {
    const [a, b] = push(t), beats = 60 / state.bpm / roundTime(state.bpm);         // one beat as a share of a round
    const u = ((t + wiggle * beats * (a * squeezePush(state.phase) + b * fillPush(state.phase))) % 1 + 1) % 1;
    const part = partAt(u), l = lineOf(part.id, side, lane), q = along(l, (u - part.from) / (part.to - part.from));
    const room = part.id === 'veins' ? 0.42 : part.id === 'heartR' ? 0.30 : part.id === 'heartL' ? 0.26 : WIDE[part.id] ? 0.17 : 0;
    const off = room * ((lane % 3) - 1) * Math.min(1, 6 * Math.min((u - part.from) / (part.to - part.from) + 0.02, (part.to - u) / (part.to - part.from) + 0.02));
    return { part: part.id, x: q.x + q.nx * off, z: q.z + q.nz * off, o: oxygen(u) };
  }
  const drops = Array.from({ length: DROPS }, (_, i) => ({ t: (i + 0.5) / DROPS, side: i % 2 ? 1 : -1, lane: (i * 5) % LANES }));

  // ---- Drawing
  function path(ctx, l, f0 = 0, f1 = 1) { ctx.beginPath(); l.pts.forEach(([x, z], i) => { const f = l.far[i] / l.len; if (f >= f0 - 1e-6 && f <= f1 + 1e-6) ctx.lineTo(X(x), Y(z)); }); }
  function tube(ctx, l, kind, w, o, { f0 = 0, f1 = 1, end = null, lit = false } = {}) { // end: 0 = the first, 1 = the last point is rounded off (there it branches)
    const { s } = view, wall = kind === 'artery' ? 0.27 : 0.11, e = end == null ? null : l.pts.at(-end);
    ctx.lineJoin = 'round'; ctx.lineCap = 'butt';
    const rings = [[w + 2 * wall + 0.12, 'rgb(98,42,44)'], [w + 2 * wall, kind === 'artery' ? '#eeb3a2' : '#c9a3b4'], [w + wall * 0.7, kind === 'artery' ? '#d98d7d' : '#b2889c'], [w, tint(o)]];
    if (lit) rings.unshift([w + 2 * wall + 0.42, GOLD]);
    for (const [width, color] of rings) { ctx.strokeStyle = ctx.fillStyle = color; if (e) { ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), (width * s) / 2, 0, 7); ctx.fill(); } ctx.lineWidth = width * s; path(ctx, l, f0, f1); ctx.stroke(); }
    ctx.save(); ctx.translate(-0.24 * w * s, -0.16 * w * s); ctx.strokeStyle = 'rgba(255,255,255,0.20)'; ctx.lineWidth = 0.2 * w * s; path(ctx, l, f0, f1); ctx.stroke(); ctx.restore();
  }
  /** Small vessels: a net whose blood changes its colour on the way. */
  function net(ctx, ls, from, to) {
    const { s } = view;
    for (const [w, wall] of [[0.42, true], [0.26, false]]) for (const l of ls) {
      const a = l.pts[0], b = l.pts.at(-1), cut = wall ? 0.6 / l.len : 0, g = ctx.createLinearGradient(X(a[0]), Y(a[1]), X(b[0]), Y(b[1]));
      for (const k of [0, 0.35, 0.65, 1]) g.addColorStop(k, wall ? 'rgba(120,40,44,0.75)' : tint(from + (to - from) * smooth(k)));
      ctx.strokeStyle = g; ctx.lineWidth = w * s; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; path(ctx, l, cut, 1 - cut); ctx.stroke();
    }
  }
  function drop(ctx, x, y, o, r, gold = false) {
    if (gold) { const g = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 3); g.addColorStop(0, 'rgba(255,214,60,0.95)'); g.addColorStop(1, 'rgba(255,214,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 3, 0, 7); ctx.fill(); }
    ctx.fillStyle = tint(o, 0.2 + 0.1 * o); ctx.strokeStyle = gold ? GOLD : `rgba(40,4,10,${0.75 - 0.2 * o})`; ctx.lineWidth = gold ? r * 0.55 : Math.max(0.8, r * 0.22);
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    if (gold) { ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r * 1.3, 0, 7); ctx.stroke(); }
    if (o > 0.05) { ctx.globalAlpha = o; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r * 0.4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
  }
  /** The heart at the moment p of a beat: two neighbouring pictures, one fading into the other. */
  function heart(ctx, x, y, w, p) {
    const h = (w * HEART.h) / HEART.w, img = pics.heart;
    if (!img) { plainHeart(ctx, x, y, w, p); return; }
    let i = 0; while (i < BEAT.length - 2 && BEAT[i + 1][0] <= p) i++;
    const [a, b] = [BEAT[i], BEAT[i + 1]], cw = img.width / 3, ch = img.height / 2, m = w / cw, put = (n) => ctx.drawImage(img, (n % 3) * cw + 1, Math.floor(n / 3) * ch + 1, cw - 2, ch - 2, x + m, y + m, w - 2 * m, h - 2 * m); // without the outermost row, which could let the next picture shine through
    put(a[1]);
    if (a[1] !== b[1]) { ctx.globalAlpha = smooth((p - a[0]) / (b[0] - a[0])); put(b[1]); ctx.globalAlpha = 1; }
  }
  function plainHeart(ctx, x, y, w, p) {
    const k = w / HEART.w, at = (a, b) => [x + (a - HEART.x) * k, y + (HEART.z - b) * k], sq = p < SQUEEZE ? Math.sin((p / SQUEEZE) * Math.PI) : 0;
    const blob = (a, b, rx, rz, turn, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(...at(a, b), rx * k, rz * k, turn, 0, 7); ctx.fill(); };
    for (const [a, b, rx, rz, t] of [[2.25, -2.7, 3.3, 5, -0.24], [-1.75, -1.95, 3.3, 4, -0.45], [-4.1, 2.35, 2.4, 2.7, 0], [3.75, 2.95, 2.5, 2, 0], [0, 1.4, 3, 1.7, 0]]) blob(a, b, rx, rz, t, '#cf6f63');
    blob(-4.1, 2.35, 1.9, 2.2, 0, tint(0)); blob(-2.3, -1.9, 1.6 - 0.5 * sq, 2.9, -0.45, tint(0)); blob(3.75, 2.95, 2, 1.5, 0, tint(1)); blob(2.4, -2.7, 1.6 - 0.8 * sq, 3.5, -0.24, tint(1));
  }
  function lungs(ctx) {
    const { s } = view, img = pics.lungs;
    if (img) { ctx.drawImage(img, X(LUNGS.x), Y(LUNGS.z), LUNGS.w * s, LUNGS.h * s); return; }
    ctx.fillStyle = '#efb0a8'; for (const m of [-1, 1]) { ctx.beginPath(); ctx.ellipse(X(m * 7.6), Y(3), 4.4 * s, 8.2 * s, m * -0.16, 0, 7); ctx.fill(); }
  }
  function muscle(ctx) {
    const { s } = view, x = X(-5.4), y = Y(-10.1), w = 10.8 * s, h = 4.5 * s;
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#d98a7e'); g.addColorStop(0.5, '#c8695f'); g.addColorStop(1, '#a94e48');
    ctx.save(); ctx.beginPath(); ctx.roundRect(x, y, w, h, 1.5 * s); ctx.fillStyle = g; ctx.fill();
    if (litStop('body')) { ctx.strokeStyle = GOLD; ctx.lineWidth = 0.7 * s; ctx.stroke(); }
    ctx.clip(); ctx.lineWidth = Math.max(0.7, 0.07 * s);
    for (let i = 0; i < 17; i++) { const yy = y + (i + 0.5) * (h / 17); ctx.strokeStyle = i % 2 ? 'rgba(255,220,205,0.35)' : 'rgba(110,30,30,0.35)'; ctx.beginPath(); ctx.moveTo(x, yy); for (let k = 1; k <= 12; k++) ctx.lineTo(x + (w * k) / 12, yy + Math.sin(k * 1.1 + i * 0.7) * 0.10 * s); ctx.stroke(); }
    ctx.restore(); ctx.strokeStyle = '#7d3431'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.roundRect(x, y, w, h, 1.5 * s); ctx.stroke();
  }
  /** The two edges of a vessel that lies behind something. */
  function hidden(ctx, l, w, f0, f1) {
    const { s } = view; ctx.save(); ctx.setLineDash([0.36 * s, 0.3 * s]); ctx.lineWidth = Math.max(1, 0.1 * s); ctx.strokeStyle = 'rgba(255,244,236,0.95)';
    for (const m of [-1, 1]) { ctx.beginPath(); for (let i = 0; i <= 24; i++) { const q = along(l, f0 + ((f1 - f0) * i) / 24); ctx.lineTo(X(q.x + (m * q.nx * w) / 2), Y(q.z + (m * q.nz * w) / 2)); } ctx.stroke(); }
    ctx.restore();
  }
  function arrow(ctx, l, f) {
    const { s } = view, q = along(l, f), r = 0.62 * s;
    ctx.save(); ctx.translate(X(q.x), Y(q.z)); ctx.rotate(-Math.atan2(-q.nx, q.nz)); // the way ahead is at right angles to "across"
    ctx.beginPath(); ctx.moveTo(r, 0); ctx.lineTo(-r * 0.75, -r * 0.8); ctx.lineTo(-r * 0.3, 0); ctx.lineTo(-r * 0.75, r * 0.8); ctx.closePath();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = 'rgba(40,6,10,0.9)'; ctx.lineWidth = Math.max(1, 0.09 * s); ctx.fill(); ctx.stroke(); ctx.restore();
  }
  function tag(ctx, lines, x, y, { to = null, lit = false, size = view.narrow ? 10.5 : 12.5, plain = false, side = false } = {}) { // side: the line starts at the side of the label, not above it
    ctx.font = `600 ${size}px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const w = Math.max(...lines.map((l) => ctx.measureText(l).width)) + (plain ? 2 : size * 0.95), h = lines.length * (size + 1.5) + (plain ? 0 : 5);
    x = Math.max(w / 2 + 2, Math.min(view.W - w / 2 - 2, x));
    if (to) {
      const from = side || Math.abs(to[0] - x) * h > Math.abs(to[1] - y) * w ? [x + Math.sign(to[0] - x) * (w / 2), y] : [x, y + Math.sign(to[1] - y) * (h / 2)];
      ctx.lineCap = 'round'; for (const [lw, c] of [[3.6, 'rgba(255,255,255,0.85)'], [1.4, INK]]) { ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(...from); ctx.lineTo(...to); ctx.stroke(); }
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(...to, 2.6, 0, 7); ctx.fill();
    }
    if (!plain) { ctx.fillStyle = lit ? '#ffe07a' : 'rgba(255,255,255,0.94)'; ctx.strokeStyle = INK; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 7); ctx.fill(); ctx.stroke(); }
    if (plain) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 3.5; ctx.lineJoin = 'round'; }
    ctx.fillStyle = INK; lines.forEach((l, i) => { const yy = y + (i - (lines.length - 1) / 2) * (size + 1.5) + size * 0.35; if (plain) ctx.strokeText(l, x, yy); ctx.fillText(l, x, yy); });
    return { x: x - w / 2, y: y - h / 2, w, h };
  }
  const litStop = (id) => state.shown === id;
  const litPlace = (p) => state.shown === p.id || (p.stop && state.shown === p.stop);

  // What does not move is painted once on two sheets: `back` lies behind the heart and the drops, `front` before them.
  const lit = (id) => ({ lit: state.shown === id }), L = LINES;
  function mapBack(ctx) {
    const { s } = view; lungs(ctx);
    if (litStop('lungs')) { ctx.strokeStyle = GOLD; ctx.lineWidth = 0.35 * s; for (const m of [-1, 1]) { ctx.beginPath(); ctx.ellipse(X(m * 9.1), Y(2.7), 3.5 * s, 4.2 * s, 0, 0, 7); ctx.stroke(); } }
    muscle(ctx);
    tube(ctx, L.fromLungs[-1], 'vein', WIDE.fromLungs, 1, { end: 0, ...lit('fromLungs') });
    tube(ctx, L.toLungs[-1], 'artery', WIDE.toLungs, 0, { f0: 0.42, end: 1, ...lit('toLungs') });
    for (const q of STUMP_LINES) { tube(ctx, q.line, q.kind, q.w, q.kind === 'artery' ? 1 : 0, lit(q.kind === 'artery' ? 'aorta' : 'veins')); const e = q.line.pts.at(-1), r = q.w / 2 + (q.kind === 'artery' ? 0.27 : 0.11); ctx.fillStyle = q.kind === 'artery' ? '#eeb3a2' : '#c9a3b4'; ctx.strokeStyle = 'rgba(70,20,24,0.85)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(X(e[0]), Y(e[1]), r * s, r * 0.42 * s, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = tint(q.kind === 'artery' ? 1 : 0); ctx.beginPath(); ctx.ellipse(X(e[0]), Y(e[1]), (q.w / 2) * s, q.w * 0.2 * s, 0, 0, 7); ctx.fill(); }
    tube(ctx, L.aorta, 'artery', WIDE.aorta, 1, { end: 1, ...lit('aorta') }); tube(ctx, L.fromLungs[1], 'vein', WIDE.fromLungs, 1, { end: 0, ...lit('fromLungs') }); tube(ctx, L.veins, 'vein', WIDE.veins, 0, { end: 0, ...lit('veins') });
    net(ctx, L.body, 1, 0); net(ctx, L.lungs[-1], 0, 1);
  }
  function mapMoving(ctx) {
    const { s } = view, seen = drops.map((d) => ({ ...place(d.t + state.flow, d.side, d.lane), side: d.side })), g = state.drop, own = g.on ? place(g.t, 1, 1, 1 - g.held) : null;
    const show = (...parts) => { for (const d of seen) if (parts.includes(d.part)) drop(ctx, X(d.x), Y(d.z), d.o, R * s); };
    const farBranch = (d) => d.side === -1 && d.x < -1.3, behind = (x) => x > -2.4 || Math.abs(x + 3.95) < 0.95;   // the branch to the right lung runs behind the aorta and the upper vein
    show('body', 'fromLungs', 'aorta', 'veins');
    for (const d of seen) if (d.part === 'toLungs' && farBranch(d) && !behind(d.x)) drop(ctx, X(d.x), Y(d.z), d.o, R * s);
    heart(ctx, X(HEART.x), Y(HEART.z), HEART.w * s, state.phase);
    show('heartR', 'heartL');
    tube(ctx, L.toLungs[-1], 'artery', WIDE.toLungs, 0, { f0: 0.05, f1: 0.5, ...lit('toLungs') }); tube(ctx, L.toLungs[1], 'artery', WIDE.toLungs, 0, { f0: 0.05, end: 1, ...lit('toLungs') }); net(ctx, L.lungs[1], 0, 1);
    for (const d of seen) if (d.part === 'toLungs' && !farBranch(d)) drop(ctx, X(d.x), Y(d.z), d.o, R * s);
    show('lungs');
    return () => { if (own) drop(ctx, X(own.x), Y(own.z), own.o, Math.max(5, 0.52 * s), true); }; // the gold drop is always in sight
  }
  function mapFront(ctx) {
    arrow(ctx, L.aorta, 0.62); arrow(ctx, L.veins, 0.55); arrow(ctx, L.toLungs[1], 0.70);
    hidden(ctx, L.aorta, WIDE.aorta + 0.5, 0, 0.12); hidden(ctx, L.fromLungs[-1], WIDE.fromLungs + 0.2, 0.36, 1); // what lies behind, as a broken line
  }
  function words(ctx) {
    const { narrow } = view;
    PLACES.forEach((p, i) => { const b = tag(ctx, p.lines[getLocale() === 'id' ? 'id' : 'en'], X(p.tag[0]), Y(p.tag[1]), { to: [X(p.at[0]), Y(p.at[1])], lit: litPlace(p), side: p.id === 'rv' || p.id === 'lv' }); Object.assign(partKeys[i].style, { left: `${b.x}px`, top: `${b.y + b.h / 2 - Math.max(b.h, 40) / 2}px`, width: `${b.w}px`, height: `${Math.max(b.h, 40)}px` }); });
    tag(ctx, T('right lung', 'paru-paru kanan').split(/ (?=\S+$)/), X(-7.7), Y(8.1), { plain: true });
    tag(ctx, T('left lung', 'paru-paru kiri').split(/ (?=\S+$)/), X(7.5), Y(8.4), { plain: true });
    tag(ctx, [T('muscles and organs', 'otot dan organ')], X(0), Y(-15.45), { lit: litStop('body') });
    tag(ctx, [T('to and from head and arms', 'dari dan ke kepala dan lengan')], X(-0.4), Y(11.35), { size: narrow ? 10 : 11.5, plain: true });
  }
  /** The boy with his heart in the chest, and what he does. He looks at us: his left side is on the right of the picture. */
  function room() {
    const { narrow, W, H, left, strip } = view, k = narrow ? strip / 58 : Math.min((left - 20) / 46, (H * 0.53) / 67), cx = narrow ? 23 * k + 30 : left / 2 + 2, top = narrow ? 3 : 8;
    const low = narrow ? strip - 4 : H - 10, tall = narrow ? strip * 0.74 : Math.min(200, H - (top + 67 * k + 44));
    return { k, px: (x) => cx + x * k, py: (z) => top + (29 - z) * k, low, tall, mid: narrow ? (state.mode === 'pulse' ? W * 0.60 : W * 0.72) : state.mode === 'pulse' ? left * 0.30 : left * 0.5 };
  }
  function personBack(ctx) {
    const { narrow, W, strip } = view, { k, px, py } = room(), u = 0.86 * k;                             // one unit of the map = 0.86 cm in his chest
    ctx.save(); if (narrow) { ctx.beginPath(); ctx.rect(0, 0, W, strip); ctx.clip(); }
    if (pics.boy) ctx.drawImage(pics.boy, px(-23), py(29), 46 * k, 67 * k);
    else { ctx.fillStyle = '#3f98a3'; ctx.beginPath(); ctx.roundRect(px(-19), py(0), 38 * k, 39 * k, 8 * k); ctx.fill(); ctx.fillStyle = '#c98f68'; ctx.beginPath(); ctx.ellipse(px(0), py(13), 8.5 * k, 11 * k, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fbe6da'; ctx.beginPath(); ctx.roundRect(px(-12), py(-3), 24 * k, 26 * k, 6 * k); ctx.fill(); }
    if (pics.lungs) ctx.drawImage(pics.lungs, px(0) + LUNGS.x * u, py(-14.2) - LUNGS.z * u, LUNGS.w * u, LUNGS.h * u);
    ctx.restore();
  }
  function personMoving(ctx) {
    const { narrow, W, left, strip } = view, { k, px, py, low, tall } = room(), u = 0.86 * k;
    heart(ctx, px(0) + HEART.x * u, py(-14.2) - HEART.z * u, HEART.w * u, state.phase);
    if (state.mode === 'pulse') clock(ctx, narrow ? W - 44 : left * 0.75, narrow ? strip * 0.52 : low - tall * 0.58, narrow ? 34 : 44);
  }
  function personFront(ctx) {
    const { narrow } = view, { px, py, low, tall, mid } = room(), say = narrow ? 10.5 : 12.5, n = DOES.indexOf(doing(state.bpm));
    tag(ctx, T('his|right', 'sisi|kanannya').split('|'), px(-18.8), py(narrow ? -22 : -30), { size: say }); tag(ctx, T('his|left', 'sisi|kirinya').split('|'), px(18.8), py(narrow ? -22 : -30), { size: say });
    const img = pics.does; if (img) { const w = img.width / 3, h = img.height, q = tall / h; ctx.drawImage(img, n * w, 0, w, h, mid - (w * q) / 2, low - tall, w * q, tall); }
    ctx.fillStyle = INK; ctx.font = `600 ${narrow ? 11 : 13}px ${FONT}`; ctx.textAlign = 'center'; ctx.fillText(T(`He ${DOES[n].en}.`, `Dia ${DOES[n].id}.`), mid, low - tall * [0.69, 0.81, 0.76][n] - (narrow ? 5 : 8)); // just above his head
  }
  function clock(ctx, x, y, r) {
    const q = state.test, t = q ? q.clock : 0, part = Math.min(1, t / COUNT);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d5dee6'; ctx.lineWidth = r * 0.2; ctx.beginPath(); ctx.arc(x, y, r * 0.82, 0, 7); ctx.stroke();
    ctx.strokeStyle = '#0f9f8f'; ctx.beginPath(); ctx.arc(x, y, r * 0.82, -Math.PI / 2, -Math.PI / 2 + part * Math.PI * 2); if (part > 0) ctx.stroke();
    ctx.fillStyle = INK; ctx.textAlign = 'center'; ctx.font = `700 ${r * 0.62}px ${FONT}`; ctx.fillText(String(q?.done ? Math.round(q.trip) : Math.floor(Math.min(t, 99) + 0.0001)), x, y + r * 0.14);
    ctx.font = `600 ${Math.max(10, r * 0.24)}px ${FONT}`; ctx.fillText(T('seconds', 'detik'), x, y + r * 0.45);
  }
  const sheet = () => { const canvas = document.createElement('canvas'); return { canvas, ctx: canvas.getContext('2d') }; }, back = sheet(), front = sheet();
  let painted = '';
  function sheets() {
    const now = [cv.resizes, cv.canvas.width, cv.canvas.height, state.shown, state.mode, doing(state.bpm).key, Object.keys(pics).length].join(); if (now === painted) return; painted = now;
    for (const { canvas, ctx } of [back, front]) { canvas.width = cv.canvas.width; canvas.height = cv.canvas.height; const q = canvas.width / cv.width; ctx.setTransform(q, 0, 0, q, 0, 0); }
    const { ctx } = back, g = ctx.createLinearGradient(0, 0, 0, view.H); g.addColorStop(0, '#f1f7f6'); g.addColorStop(1, '#d9e6e4'); ctx.fillStyle = g; ctx.fillRect(0, 0, cv.width, cv.height);
    mapBack(ctx); personBack(ctx); mapFront(front.ctx); words(front.ctx); personFront(front.ctx);
    ctx.strokeStyle = 'rgba(27,36,48,0.18)'; ctx.lineWidth = 1; ctx.beginPath(); if (view.narrow) { ctx.moveTo(0, view.strip + 0.5); ctx.lineTo(view.W, view.strip + 0.5); } else { ctx.moveTo(view.left + 0.5, 0); ctx.lineTo(view.left + 0.5, view.H); } ctx.stroke();
  }
  function draw() {
    const ctx = cv.ctx, lay = ({ canvas }) => ctx.drawImage(canvas, 0, 0, cv.width, cv.height); view = layout(cv.width); sheets();
    lay(back); const gold = mapMoving(ctx); personMoving(ctx); lay(front); gold();
  }

  // ---- Sound: "lub" when the big doors shut, "dub" when the doors of the arteries shut
  let audio = null;
  function thump(hz, loud) {
    if (!soundT.value) return;
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume().catch(() => {});
      const t = audio.currentTime, o = audio.createOscillator(), g = audio.createGain(); o.frequency.setValueAtTime(hz * 1.6, t); o.frequency.exponentialRampToValueAtTime(hz, t + 0.06);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(loud, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 0.17);
    } catch { /* no sound on this device */ }
  }

  // ---- What happens
  const seconds = () => roundTime(state.bpm);
  function step(dt) {
    if (state.paused) return;
    const was = state.phase; state.phase += (state.bpm / 60) * dt;
    const beat = state.phase >= 1; if (beat) state.phase -= 1;
    if (beat) thump(62, 0.55); if (was < SQUEEZE + 0.05 && (state.phase >= SQUEEZE + 0.05 || beat)) thump(88, 0.35);
    state.flow = (state.flow + dt / seconds()) % 1;
    const d = state.drop;
    if (state.mode === 'pulse') {
      const q = state.test; if (!q || q.done) return;
      q.clock += dt; if (beat && q.clock <= COUNT) q.beats++;
      if (!q.over && q.clock >= COUNT) { q.over = true; q.beats = Math.round((state.bpm * COUNT) / 60); tell(); }
      d.held = 0; if (!q.back) { d.t = Math.min(0.99999, q.clock / q.trip); if (q.clock >= q.trip) { q.back = true; d.on = false; tell(); } }
      if (q.over && q.back) { q.done = true; tell(); }
      return;
    }
    if (!d.on) return;
    if (d.stop != null) { d.held = Math.min(1, d.held + dt * 4); return; }
    d.held = Math.max(0, d.held - dt * 4);
    const before = partAt(d.t).id; d.t += dt / seconds();
    const goal = STOPS[d.next].t + (d.next === 0 && d.from !== 0 ? 1 : 0);
    if (d.t >= goal) arrive(); else if (d.t >= 1 && d.from === 0 && d.next === 0) d.t -= 1;
    if (partAt(d.t % 1).id !== before && d.stop == null) tell();
  }
  function arrive() { const d = state.drop; d.t = STOPS[d.next].t; d.stop = d.next; if (d.next === 0 && d.from !== 0) state.tour.rounds++; state.tour.tried = false; state.shown = STOPS[d.stop].id; tell(); }
  function leave(to) { const d = state.drop; if (state.tour.rounds) Object.assign(state.tour, { rounds: 0, right: state.tour.tried ? 0 : 1 }); d.from = d.stop; d.stop = null; d.next = to; state.shown = null; tell(); }
  const newTour = () => ({ right: 0, rounds: 0, tried: false });
  function start() {
    state.paused = false; const d = state.drop;
    if (state.mode === 'pulse') { state.phase = 0.5; state.test = { clock: 0, beats: 0, trip: seconds() }; Object.assign(d, { t: 0, on: true, stop: null, held: 0 }); state.shown = null; } else { state.tour = newTour(); Object.assign(d, { t: 0.001, on: true, stop: null, from: 0, next: 0, held: 0 }); state.shown = null; }
    tell();
  }
  function skip() {
    if (state.mode === 'pulse') { const q = state.test; if (!q || q.done) return; q.clock = Math.max(q.trip, COUNT); q.beats = Math.round((state.bpm * COUNT) / 60); Object.assign(q, { over: true, back: true, done: true }); state.drop.on = false; tell(); return; }
    if (state.drop.on && state.drop.stop == null) { state.paused = false; arrive(); }
  }
  function pause() { state.paused = !state.paused; tell(); }
  function choose(id) {
    const d = state.drop;
    if (state.mode === 'travel' && d.on && d.stop != null) {
      const here = STOPS[d.stop].id;
      if (NEXT[here] === id) { if (!state.tour.tried) state.tour.right++; state.paused = false; leave(STOPS.findIndex((s) => s.id === id)); } else { state.tour.tried = true; tell(tr(WRONG[here][id])); }
      return;
    }
    state.shown = id; about(); dirty = true;
  }
  /** The setting has changed while something was measured: that measurement does not count. */
  function changed() { if (state.test) { const was = state.test; state.test = null; state.drop.on = false; tell(was.done ? '' : T('The heart rate has changed, so this measurement does not count. Press “Start” again.', 'Denyut jantungnya berubah, jadi pengukuran ini tidak berlaku. Tekan “Mulai” lagi.')); } else tell(); }

  /** The part the drop is in; as soon as it has left a stop, the part it is on its way to. */
  function onTheWay() { const { t, from } = state.drop, u = t % 1, i = PARTS.indexOf(partAt(u)); return PARTS[PARTS[i].id === HOME[from] && u >= STOPS[from].t ? i + 1 : i].id; }
  function tell(extra = '') {
    const d = state.drop, q = state.test, go = T('Start', 'Mulai'); let text;
    if (state.mode === 'pulse') {
      text = !q ? T('Press “Start” and count the beats: every squeeze of the heart is one beat. A gold drop sets off at the same moment.', 'Tekan “Mulai” dan hitung denyutnya: setiap kali jantung menguncup, itu satu denyut. Setetes darah berwarna emas berangkat pada saat yang sama.')
        : q.done ? T(`${q.beats} beats in 15\u00a0seconds. The gold drop needed ${num(q.trip, 0)}\u00a0seconds for one round.`, `${q.beats} denyut dalam 15\u00a0detik. Tetes emas memerlukan ${num(q.trip, 0)}\u00a0detik untuk satu putaran.`)
          : q.over ? T(`15\u00a0seconds are over. How many beats did you count? The sim counted ${q.beats}. The gold drop is still on its way.`, `15\u00a0detik sudah lewat. Berapa denyut yang kamu hitung? Simulasi menghitung ${q.beats}. Tetes emas masih di jalan.`)
            : q.back ? T(`The drop is back after ${num(q.trip, 0)}\u00a0seconds. Go on counting until the ring is full.`, `Tetesnya sudah kembali setelah ${num(q.trip, 0)}\u00a0detik. Terus hitung sampai lingkarannya penuh.`)
              : T('Count the beats until the ring is full (15\u00a0seconds).', 'Hitung denyutnya sampai lingkarannya penuh (15\u00a0detik).');
    } else if (!d.on) text = T(`Press “${go}”. You travel with a gold drop of blood. At every stop you say where it goes next.`, `Tekan “${go}”. Kamu ikut perjalanan setetes darah berwarna emas. Di setiap perhentian kamu menentukan ke mana ia pergi selanjutnya.`);
    else if (d.stop != null) {
      const here = STOPS[d.stop].id;
      if (state.tour.rounds > 0 && d.stop === 0) { const n = state.tour.right; text = T(`The drop is back in the right half of the heart. One round is complete. You chose the right way at the first try ${n} of 4 times. How often was the drop in the heart during this round?`, `Tetesnya kembali di jantung bagian kanan. Satu putaran sudah lengkap. Kamu memilih jalan yang benar pada percobaan pertama ${n} dari 4 kali. Berapa kali tetes itu masuk ke jantung selama putaran ini?`); } else text = `${tr(STATION[here].here)} ${T('Where does it go next? Choose below or tap the picture.', 'Ke mana ia pergi selanjutnya? Pilih di bawah atau ketuk gambarnya.')}`;
    } else text = tr(ON_THE_WAY[onTheWay()]);
    if (state.paused && !(state.mode === 'pulse' && (!q || q.done))) text = `${T('Paused.', 'Dijeda.')} ${text}`;
    message.textContent = extra || text;
    startB.label = d.on || q ? T('Start again', 'Mulai lagi') : go;
    pauseB.label = state.paused ? T('Go on', 'Lanjut') : T('Pause', 'Jeda');
    const skippable = state.mode === 'pulse' ? q && !q.done : d.on && d.stop == null; skipB.el.disabled = !skippable; skipB.el.style.opacity = skippable ? '' : '0.5';
    about(); describe(); dirty = true;
  }
  let carded = null;
  function about() {
    const id = state.shown, same = `${id}`; for (const b of stationButtons) { const on = b.dataset.id === id; b.setAttribute('aria-pressed', String(on)); b.style.borderColor = on ? 'var(--color-accent)' : ''; }
    if (same === carded) return; carded = same; card.textContent = '';
    if (!id) { card.append(make('div', 'color:var(--color-muted)', `${T('Tap a part of the picture to read what it does.', 'Ketuk satu bagian gambar untuk membaca tugasnya.')} ${matchMedia('(hover: hover)').matches ? T('With the keyboard: press Tab until a label is marked, then use the arrow keys.', 'Dengan papan ketik: tekan Tab sampai satu label ditandai, lalu gunakan tombol panah.') : ''}`)); return; }
    card.append(make('div', 'font-weight:700;font-size:var(--type-md)', tr(ABOUT[id].name)), make('div', '', tr(ABOUT[id].text)));
  }
  function describe() {
    const d = state.drop, where = !d.on ? '' : d.stop != null ? tr(STATION[STOPS[d.stop].id].here) : state.mode === 'travel' ? tr(ON_THE_WAY[onTheWay()]) : '';
    cv.canvas.setAttribute('aria-label', T(`A heart cut open, seen from the front, with the lungs beside it and the muscles below. The child looks at you, so the left half of the heart is on the right of the picture. Bright red drops flow in the left half and to the muscles, dark red drops in the right half and to the lungs. He ${doing(state.bpm).en}; the heart beats ${state.bpm} times a minute. ${where}`,
      `Jantung yang dibuka, dilihat dari depan, dengan paru-paru di sampingnya dan otot di bawahnya. Anak ini menghadap kepadamu, jadi jantung bagian kiri ada di sebelah kanan gambar. Tetes merah terang mengalir di bagian kiri dan ke otot, tetes merah gelap di bagian kanan dan ke paru-paru. Dia ${doing(state.bpm).id}; jantungnya berdenyut ${state.bpm} kali per menit. ${where}`));
  }

  // ---- Tapping the picture
  function hit(e) {
    const p = cv.at(e), x = (p.x - view.cx) / view.s, z = (view.cy - p.y) / view.s; if (view.narrow ? p.y < view.strip : p.x < view.left) return null;
    for (const q of PLACES) if (Math.abs(x - q.tag[0]) < 2.9 && Math.abs(z - q.tag[1]) < 1.35) return q;
    const near_ = (ls, r) => ls.some((l) => l.pts.some(([a, b]) => Math.hypot(a - x, b - z) < r));
    if (near_([LINES.toLungs[1]], 0.95)) return { id: 'toLungs' };
    for (const q of PLACES) if (q.r && ((x - q.at[0]) / q.r[0]) ** 2 + ((z - q.at[1]) / q.r[1]) ** 2 < 1.2) return q;
    if (near_([LINES.fromLungs[1], LINES.fromLungs[-1]], 0.8) && Math.abs(x) > 5.4) return { id: 'fromLungs' };
    if (near_([LINES.veins, STUMP_LINES[0].line], 1.1)) return { id: 'veins' };
    if (near_([LINES.aorta, ...STUMP_LINES.slice(1).map((q) => q.line)], 0.95)) return { id: 'aorta' };
    if (near_([LINES.toLungs[-1]], 0.95)) return { id: 'toLungs' };
    if (z < -9.9 && Math.abs(x) < 5.6) return { id: 'body', stop: 'body' };
    if (Math.abs(x) > 3.4 && z > -5.6 && z < 11) return { id: 'lungs', stop: 'lungs' };
    return null;
  }
  const asking = () => state.mode === 'travel' && state.drop.on && state.drop.stop != null;
  let downAt = null;
  const onDown = (e) => { downAt = { x: e.clientX, y: e.clientY, q: hit(e) }; };
  const onUp = (e) => { const d = downAt; downAt = null; if (!d?.q || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return; if (asking() && d.q.stop) choose(d.q.stop); else { state.shown = d.q.id; about(); dirty = true; } };
  const onMove = (e) => { if (e.pointerType === 'mouse') cv.canvas.style.cursor = hit(e) ? 'pointer' : ''; };
  cv.canvas.addEventListener('pointerdown', onDown); cv.canvas.addEventListener('pointerup', onUp); cv.canvas.addEventListener('pointermove', onMove);
  const noScroll = scrollBeside(cv.canvas, () => false);

  // For the keyboard: an invisible button on every label of the picture. Tab reaches the first one, the arrow keys go on.
  const useParts = make('div'); useParts.setAttribute('role', 'group'); useParts.setAttribute('aria-label', T('Parts of the picture: arrow keys to move, Enter to choose', 'Bagian gambar: tombol panah untuk berpindah, Enter untuk memilih'));
  const partKeys = PLACES.map((q, i) => {
    const b = make('button', 'position:absolute;padding:0;border:0;border-radius:7px;background:none;pointer-events:none'); b.type = 'button'; b.tabIndex = i ? -1 : 0; b.setAttribute('aria-label', tr(ABOUT[q.id].name));
    const show = () => { state.shown = q.id; about(); dirty = true; };
    b.addEventListener('click', () => { if (asking() && q.stop) choose(q.stop); else show(); });
    b.addEventListener('keydown', (e) => { const go = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!go) return; e.preventDefault(); const j = (i + go + PLACES.length) % PLACES.length; partKeys.forEach((k, n) => { k.tabIndex = n === j ? 0 : -1; }); partKeys[j].focus(); if (!asking()) { state.shown = PLACES[j].id; about(); dirty = true; } });
    return b;
  });
  useParts.append(...partKeys); canvasWrap.append(useParts);

  // ---- Buttons under the picture; not in the order of the way
  const stationButtons = ['lungs', 'body', 'right', 'left'].map((id) => { const b = make('button', 'line-height:1.2;white-space:normal;justify-content:center;text-align:center;min-width:0;min-height:44px;border-width:2px', tr(STATION[id].name)); b.type = 'button'; b.className = 'btn'; b.dataset.id = id; b.addEventListener('click', () => choose(id)); return b; });
  names.append(...stationButtons); names.setAttribute('aria-label', T('Places in the body', 'Tempat di dalam tubuh'));
  const mark = (html, text) => { const e = make('span', 'display:inline-flex;align-items:center;gap:6px'); e.innerHTML = html; e.append(text); return e; };
  const dot = (o) => `<svg width="16" height="16" aria-hidden="true"><circle cx="8" cy="8" r="6.4" fill="${tint(o, 0.2 + 0.1 * o)}" stroke="#30060c"/>${o ? '<circle cx="8" cy="8" r="2.6" fill="#fff"/>' : ''}</svg>`;
  const pipe = (wall, c) => `<svg width="26" height="16" aria-hidden="true"><rect x="0" y="1" width="26" height="14" fill="${c}" stroke="#461418"/><rect x="0" y="${1 + wall}" width="26" height="${14 - 2 * wall}" fill="#8c1a24"/></svg>`;
  key.append(mark(dot(1), T('much oxygen', 'banyak oksigen')), mark(dot(0), T('less oxygen', 'lebih sedikit oksigen')), mark(pipe(4, '#eeb3a2'), T('artery (thick wall): away from the heart', 'arteri (dinding tebal): meninggalkan jantung')), mark(pipe(1.6, '#c9a3b4'), T('vein (thin wall): to the heart', 'vena (dinding tipis): menuju jantung')), mark('<svg width="26" height="16" aria-hidden="true"><rect width="26" height="16" fill="#a34a45"/><path d="M1 4H26M1 12H26" stroke="#fff4ec" stroke-width="1.6" stroke-dasharray="5 4"/></svg>', T('a vessel that runs behind', 'pembuluh yang lewat di belakang')));
  note.textContent = T('The boy looks at you, so his left side is on the right of the picture. The 50 drops stand for all his blood. The way to the head and arms is cut off, and the aorta is drawn beside the heart; really it runs behind it. Vessels and drops are drawn much too large. The numbers are for a child of 35 kg and differ from child to child.',
    'Anak ini menghadap kepadamu, jadi sisi kirinya ada di sebelah kanan gambar. Ke-50 tetes itu mewakili seluruh darahnya. Jalan ke kepala dan lengan dipotong, dan aorta digambar di samping jantung; sebenarnya aorta lewat di belakangnya. Pembuluh dan tetesnya digambar jauh lebih besar daripada aslinya. Angkanya untuk anak dengan berat badan 35 kg dan berbeda pada setiap anak.');

  // ---- Controls
  const modeSel = select({ label: { en: 'What do you want to do?', id: 'Apa yang ingin kamu lakukan?' }, key: 'mode', value: 'travel', options: [{ value: 'travel', label: { en: 'Travel with a drop', id: 'Ikut perjalanan setetes darah' } }, { value: 'pulse', label: { en: 'Measure pulse and round', id: 'Mengukur denyut dan putaran' } }],
    onChange: (v) => { state.mode = v; state.test = null; state.tour = newTour(); Object.assign(state.drop, { on: false, stop: 0, held: 1 }); state.shown = null; names.style.display = v === 'travel' ? '' : 'none'; tell(); } });
  const doSel = select({ label: { en: 'What does the boy do?', id: 'Apa yang dilakukan anak itu?' }, key: 'activity', value: 'rest', options: DOES.map((d) => ({ value: d.key, label: { en: `He ${d.en}`, id: `Dia ${d.id}` } })), onChange: (v) => { state.bpm = DOES.find((d) => d.key === v).bpm; bpmS.value = state.bpm; changed(); } });
  const bpmS = slider({ label: { en: 'Heart rate', id: 'Denyut jantung' }, key: 'bpm', min: 60, max: 200, step: 4, value: 80, format: (v) => T(`${v} per minute`, `${v} per menit`), onInput: (v) => { if (v === state.bpm) return; state.bpm = v; doSel.value = doing(v).key; changed(); } });
  const soundT = toggle({ label: { en: 'Hear the heart', id: 'Dengarkan jantung' }, key: 'sound', value: false, onChange: () => {} });
  const startB = button({ label: T('Start', 'Mulai'), primary: true, onClick: start }), skipB = button({ label: { en: 'Skip', id: 'Lewati' }, onClick: skip }), pauseB = button({ label: T('Pause', 'Jeda'), onClick: pause });
  for (const b of [startB, skipB, pauseB]) b.el.style.minHeight = '44px';
  const buttons = row(startB, skipB, pauseB);
  ctrlPanel.append(modeSel.el, buttons, doSel.el, bpmS.el, soundT.el);

  const lab = labPanel({
    title: { en: 'Lab: the pulse and the round of the blood', id: 'Lab: denyut nadi dan putaran darah' },
    filename: 'blood-journey-data.csv',
    predict: { en: 'First the boy sits, then he walks, then he runs. Will a drop of blood need more time, less time or the same time for one round? And if the heart beats twice as often, does the round take half the time?', id: 'Mula-mula anak itu duduk, lalu berjalan, lalu berlari. Apakah setetes darah memerlukan waktu lebih lama, lebih singkat, atau sama untuk satu putaran? Dan jika jantung berdenyut dua kali lebih sering, apakah waktu satu putaran menjadi separuhnya?' },
    procedure: [
      { en: 'Choose “Measure pulse and round” and “He sits”.', id: 'Pilih “Mengukur denyut dan putaran” dan “Dia duduk”.' },
      { en: 'Press “Start” and count the beats until the ring is full. Wait until the gold drop is back (or press “Skip”). The clock shows the seconds for the round. Press Record.', id: 'Tekan “Mulai” dan hitung denyutnya sampai lingkarannya penuh. Tunggu sampai tetes emas kembali (atau tekan “Lewati”). Jam menunjukkan lama putarannya dalam detik. Tekan Catat.' },
      { en: 'Do the same for “He walks” and “He runs”.', id: 'Lakukan hal yang sama untuk “Dia berjalan” dan “Dia berlari”.' },
      { en: 'Count your own pulse at the wrist for 15 seconds and multiply by 4. Set the slider to the nearest number, measure and record. Then choose one more heart rate.', id: 'Hitung denyut nadimu sendiri di pergelangan tangan selama 15 detik, lalu kalikan 4. Atur penggeser ke angka terdekat, ukur, dan catat. Lalu pilih satu denyut jantung lagi.' },
    ],
    columns: [
      { key: 'activity', label: { en: 'He …', id: 'Dia …' }, format: (v) => { const d = DOES.find((q) => q.key === v); return d ? T(d.en, d.id) : v; } },
      { key: 'beats', label: { en: 'in 15 s', id: '15 s' } },
      { key: 'bpm', label: { en: 'per min', id: 'per mnt' } },
      { key: 'trip', label: { en: 'Round', id: 'Putaran' }, format: (v) => (Number.isFinite(+v) ? `${Math.round(v)} s` : String(v)) },
    ],
    graph: { x: 'bpm', y: 'trip' },
    sheetRows: 5,
    conclude: { en: 'What happens to the time for one round when the body works harder? At 160 beats per minute, is it half of the time at 80? Why do the muscles need this?', id: 'Apa yang terjadi pada waktu satu putaran ketika tubuh bekerja lebih berat? Pada 160 denyut per menit, apakah waktunya separuh dari waktu pada 80? Mengapa otot memerlukannya?' },
    source: () => {
      if (state.mode !== 'pulse') throw new Error(T('First choose “Measure pulse and round”.', 'Pilih dulu “Mengukur denyut dan putaran”.'));
      if (!state.test?.done) throw new Error(T('Press “Start” and wait for the drop.', 'Tekan “Mulai” dan tunggu tetesnya.'));
      return { activity: doing(state.bpm).key, beats: state.test.beats, bpm: state.bpm, trip: Math.round(state.test.trip) };
    },
  });
  ctrlPanel.appendChild(lab.el);

  // Where the panel is not beside the picture, the first controls and the question lie right under the picture.
  function relayout() {
    const n = ctrlPanel.getBoundingClientRect().left < main.getBoundingClientRect().right - 2; near.style.display = n ? 'grid' : 'none';
    if (n && buttons.parentNode !== near) { near.append(modeSel.el, buttons); near.after(message, names, doSel.el, bpmS.el); } else if (!n && buttons.parentNode === near) ctrlPanel.prepend(modeSel.el, buttons, message, names, doSel.el, bpmS.el);
    if (!n && message.parentNode === below) buttons.after(message, names);
  }
  let size = -1;
  let clockAt = performance.now();
  const animator = loop(() => {
    if (cv.resizes !== size) { size = cv.resizes; relayout(); dirty = true; }
    const now = performance.now(); let dt = Math.min(0.5, (now - clockAt) / 1000); clockAt = now;                  // real seconds, on a slow device too
    for (; dt > 0; dt -= 0.04) step(Math.min(dt, 0.04));
    if (!state.paused || dirty) { dirty = false; draw(); } });
  state.paused = animator.reduceMotion;
  relayout(); tell(); animator.start();
  return () => { animator.stop(); noScroll(); cv.canvas.removeEventListener('pointerdown', onDown); cv.canvas.removeEventListener('pointerup', onUp); cv.canvas.removeEventListener('pointermove', onMove); audio?.close().catch(() => {}); cv.destroy(); };
}
