// The things on the table: the paper map, the compass, the ruler and the magnet. `u` is 1 cm of the map in pixels.
import { SIZE, PLACES, EIGHT } from './model.js';
import { getLocale, tr } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
export const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
export const EDGE = 0.16; // cm of white paper round the map
const HALF = SIZE / 2;
/** Middle of a square, in cm from the middle of the map. */
export const spot = (p) => ({ x: p.x + 0.5 - HALF, y: p.y + 0.5 - HALF });

// The same lines as in the picture of the village (y down here).
const riverX = (y) => 0.5 + 0.11 * Math.sin(-y * 1.5 + 0.6);
const roadY = (x) => -0.5 - 0.03 * Math.sin(x * 1.7);
const coastY = (x) => 3.0 - 0.05 * Math.sin(x * 2.1) - 0.04 * Math.sin(x * 4.7 + 1);
const HOUSES = [[-3.2, 0.95], [-1.7, 1.0], [-1.5, 2.1], [-3.2, 2.0], [-1.35, 0.05], [-3.1, -0.6], [-1.85, -1.15], [1.6, 1.05], [3.25, 1.0], [1.7, 2.1], [3.3, -0.35], [1.65, -0.3], [1.7, -1.8], [3.25, -2.1], [-1.6, -2.2], [1.7, 3.1], [-3.2, 3.2]];

export const SYMBOL = {
  home(c) { c.fillStyle = '#b3261e'; poly(c, [[-0.36, -0.02], [0, -0.34], [0.36, -0.02]]); c.fillStyle = '#5b3a1e'; c.fillRect(-0.25, -0.02, 0.5, 0.32); c.fillStyle = '#f7f1de'; c.fillRect(-0.06, 0.08, 0.12, 0.22); },
  school(c) { c.fillStyle = '#1f3a5f'; c.fillRect(-0.36, -0.02, 0.72, 0.32); c.fillStyle = '#f7f1de'; for (const x of [-0.27, -0.07, 0.13]) c.fillRect(x, 0.07, 0.13, 0.12); c.fillStyle = '#1f3a5f'; c.fillRect(-0.02, -0.4, 0.04, 0.4); c.fillStyle = '#c62828'; c.fillRect(0.02, -0.4, 0.25, 0.09); c.fillStyle = '#fff'; c.fillRect(0.02, -0.31, 0.25, 0.09); c.strokeStyle = '#1f3a5f'; c.lineWidth = 0.02; c.strokeRect(0.02, -0.4, 0.25, 0.18); },
  market(c) { c.fillStyle = '#7a4a1c'; c.fillRect(-0.32, 0.1, 0.64, 0.16); c.fillRect(-0.32, -0.1, 0.04, 0.4); c.fillRect(0.28, -0.1, 0.04, 0.4); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#d9480f'; poly(c, [[-0.26 + i * 0.0867, -0.32], [-0.26 + (i + 1) * 0.0867, -0.32], [-0.38 + (i + 1) * 0.1267, -0.06], [-0.38 + i * 0.1267, -0.06]]); } c.strokeStyle = '#7a4a1c'; c.lineWidth = 0.025; c.strokeRect(-0.38, -0.07, 0.76, 0.01); },
  mosque(c) { c.fillStyle = '#0b6b3a'; c.beginPath(); c.arc(-0.06, 0.02, 0.23, Math.PI, 0); c.fill(); c.fillRect(-0.32, 0.02, 0.52, 0.28); c.fillRect(0.25, -0.24, 0.09, 0.54); poly(c, [[0.23, -0.24], [0.295, -0.4], [0.36, -0.24]]); c.fillRect(-0.075, -0.33, 0.03, 0.13); c.beginPath(); c.arc(-0.06, -0.36, 0.055, 0.3, 5.2); c.lineWidth = 0.03; c.strokeStyle = '#0b6b3a'; c.stroke(); c.fillStyle = '#f7f1de'; c.beginPath(); c.arc(-0.06, 0.19, 0.075, Math.PI, 0); c.fill(); c.fillRect(-0.135, 0.19, 0.15, 0.11); },
  lighthouse(c) { c.fillStyle = '#c62828'; poly(c, [[-0.1, -0.14], [0.1, -0.14], [0.17, 0.3], [-0.17, 0.3]]); c.fillStyle = '#fff'; poly(c, [[-0.122, 0], [0.122, 0], [0.145, 0.14], [-0.145, 0.14]]); c.fillStyle = '#222'; c.fillRect(-0.13, -0.19, 0.26, 0.05); c.fillStyle = '#f0a800'; c.fillRect(-0.07, -0.31, 0.14, 0.12); c.fillStyle = '#222'; poly(c, [[-0.11, -0.31], [0, -0.41], [0.11, -0.31]]); c.strokeStyle = '#f0a800'; c.lineWidth = 0.035; c.beginPath(); for (const s of [-1, 1]) for (const d of [-0.07, 0, 0.07]) { c.moveTo(s * 0.15, -0.25 + d * 0.5); c.lineTo(s * 0.36, -0.25 + d * 1.9); } c.stroke(); },
};
function poly(c, pts) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.fill(); }
function halo(c, text, x, y, px) { c.lineJoin = 'round'; c.lineWidth = px * 0.32; c.strokeStyle = 'rgba(250,246,230,0.92)'; c.strokeText(text, x, y); c.fillText(text, x, y); }

/** The printed map on its own sheet; the picture turns it as a whole, letters too. */
export function paperMap(u, dpr) {
  const sheet = document.createElement('canvas'), side = (SIZE + 2 * EDGE) * u;
  sheet.width = sheet.height = Math.ceil(side * dpr);
  const c = sheet.getContext('2d');
  c.scale(dpr, dpr); c.translate(side / 2, side / 2);
  c.fillStyle = '#fbf8ee'; c.fillRect(-side / 2, -side / 2, side, side);
  c.save();
  c.scale(u, u);
  c.beginPath(); c.rect(-HALF, -HALF, SIZE, SIZE); c.clip();
  c.fillStyle = '#eef0d2'; c.fillRect(-HALF, -HALF, SIZE, SIZE);
  // forest in the west, rice fields in the east
  c.fillStyle = '#c3dba6'; c.beginPath(); c.moveTo(-HALF, -HALF);
  for (let y = -HALF; y <= 2.7; y += 0.1) c.lineTo(-3.6 + 0.08 * Math.sin(y * 3), y);
  c.lineTo(-HALF, 2.7); c.fill();
  c.fillStyle = '#dcebb8'; c.fillRect(3.62, -HALF, 1, 6.55);
  c.strokeStyle = '#4b8a3a'; c.lineWidth = 0.035; c.lineCap = 'round';
  c.beginPath();
  for (let y = -3.5, k = 0; y < 2.5; y += 0.62, k++) { const x = -3.83 + (k % 2) * 0.06; if (Math.abs(y - roadY(x)) < 0.3) continue; c.moveTo(x, y + 0.12); c.lineTo(x, y); c.moveTo(x + 0.09, y - 0.07); c.arc(x, y - 0.07, 0.09, 0, 7); }
  for (let y = -3.55; y < 2.4; y += 0.55) { const x = 3.8; if (Math.abs(y - roadY(x)) < 0.28) continue; for (const d of [-0.08, 0, 0.08]) { c.moveTo(x + d * 0.4, y + 0.1); c.lineTo(x + d, y - 0.08); } }
  c.stroke();
  // sea and river
  const blue = '#a9d6ea', shore = '#3c84a8';
  c.beginPath(); c.moveTo(-HALF - 1, 6); c.lineTo(-HALF - 1, coastY(-HALF - 1));
  for (let x = -HALF - 1; x <= HALF + 1; x += 0.1) c.lineTo(x, coastY(x));
  c.lineTo(HALF + 1, 6); c.closePath(); c.fillStyle = blue; c.fill(); c.strokeStyle = shore; c.lineWidth = 0.045; c.stroke();
  const river = () => { c.beginPath(); for (let y = -HALF - 0.2; y <= 3.1; y += 0.1) c.lineTo(riverX(y), y); };
  c.lineCap = 'butt';
  river(); c.strokeStyle = shore; c.lineWidth = 0.44; c.stroke(); river(); c.strokeStyle = blue; c.lineWidth = 0.36; c.stroke();
  // roads: a dark line with a light one on it
  const roads = (w, color, lanes) => {
    c.strokeStyle = color; c.lineWidth = w * (lanes ? 0.55 : 1); c.beginPath();
    if (lanes) for (const [x, y0, y1] of [[-2.5, -2.5, 2.5], [2.5, -2.5, 1.5], [-0.5, -0.5, 0.5]]) for (let y = y0; y <= y1 + 0.01; y += 0.1) { if (y === y0) c.moveTo(x, y); else c.lineTo(x - 0.025 * Math.sin(y * 4), y); }
    else for (let x = -HALF - 0.2; x <= HALF + 0.2; x += 0.1) c.lineTo(x, roadY(x));
    c.stroke();
  };
  roads(0.2, '#6b5a44', true); roads(0.2, '#6b5a44', false); roads(0.12, '#fff8e6', true); roads(0.13, '#ffd97a', false);
  // the bridge
  c.fillStyle = '#ffd97a'; c.fillRect(0.2, roadY(0.5) - 0.07, 0.6, 0.14);
  c.strokeStyle = '#3b2f20'; c.lineWidth = 0.045; c.beginPath();
  for (const s of [-1, 1]) { const y = roadY(0.5) + s * 0.11; c.moveTo(0.14, y + s * 0.07); c.lineTo(0.22, y); c.lineTo(0.8, y); c.lineTo(0.88, y + s * 0.07); }
  c.stroke();
  c.fillStyle = '#7c6f64'; for (const [x, y] of HOUSES) c.fillRect(x - 0.08, -y - 0.07, 0.16, 0.14);
  // the grid: one line every centimetre
  c.strokeStyle = 'rgba(40,70,110,0.34)'; c.lineWidth = 0.018; c.beginPath();
  for (let i = -HALF + 1; i < HALF; i++) { c.moveTo(i, -HALF); c.lineTo(i, HALF); c.moveTo(-HALF, i); c.lineTo(HALF, i); }
  c.stroke();
  c.restore();
  c.strokeStyle = '#2b2b2b'; c.lineWidth = Math.max(1, 0.03 * u); c.strokeRect(-HALF * u, -HALF * u, SIZE * u, SIZE * u);
  // places and names
  const px = Math.max(10.5, 0.3 * u);
  c.textAlign = 'center';
  for (const [key, p] of Object.entries(PLACES)) {
    const { x, y } = spot(p);
    c.save(); c.translate(x * u, y * u); c.scale(u * 1.12, u * 1.12);
    c.fillStyle = 'rgba(250,246,230,0.86)'; c.beginPath(); c.arc(0, -0.04, 0.44, 0, 7); c.fill();
    SYMBOL[key](c);
    c.restore();
    c.fillStyle = '#1b1b1b'; c.font = `700 ${px}px ${FONT}`;
    halo(c, tr(p.name), x * u, (y + 0.42) * u + px * 0.78, px);
  }
  c.fillStyle = '#175a7a'; c.font = `italic 600 ${px}px ${FONT}`; halo(c, T('river', 'sungai'), 1.05 * u + (u < 40 ? 4 : 0), 1.95 * u, px); // beside the water
  // north arrow
  c.save(); c.translate(-0.15 * u, -3.36 * u); // the one place that no compass covers
  c.fillStyle = '#c62828'; poly(c, [[0, -0.5 * u], [0.2 * u, 0.12 * u], [0, 0]]); c.fillStyle = '#7f1d1d'; poly(c, [[0, -0.5 * u], [-0.2 * u, 0.12 * u], [0, 0]]);
  c.font = `800 ${Math.max(13, 0.4 * u)}px ${FONT}`; c.fillStyle = '#c62828'; halo(c, tr(EIGHT[0].short), 0, 0.14 * u + Math.max(13, 0.4 * u) * 0.74, 9);
  c.restore();
  // scale bar, in the sea
  const y0 = 3.42 * u, x0 = -2.0 * u, bar = 0.1 * u;
  c.lineWidth = 1; c.strokeStyle = '#1b1b1b';
  for (let i = 0; i < 2; i++) { c.fillStyle = i ? '#fff' : '#1b1b1b'; c.fillRect(x0 + i * u, y0, u, bar); c.strokeRect(x0 + i * u, y0, u, bar); }
  c.fillStyle = '#12303f'; c.font = `600 ${Math.max(10, 0.25 * u)}px ${FONT}`;
  const ty = y0 + bar + Math.max(10, 0.25 * u) * 0.95;
  c.fillText('0', x0, ty); c.fillText('100', x0 + u, ty); c.fillText('200 m', x0 + 2 * u + 5, ty);
  c.textAlign = 'left'; c.fillText(T('Scale 1 : 10,000', 'Skala 1 : 10.000'), 0.62 * u, y0 + bar + 1);
  // the folds of the paper
  for (const at of [-2, 0, 2]) for (const flat of [true, false]) {
    const g = flat ? c.createLinearGradient(0, at * u - 0.1 * u, 0, at * u + 0.1 * u) : c.createLinearGradient(at * u - 0.1 * u, 0, at * u + 0.1 * u, 0);
    g.addColorStop(0, 'rgba(60,40,10,0)'); g.addColorStop(0.48, 'rgba(60,40,10,0.13)'); g.addColorStop(0.52, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; if (flat) c.fillRect(-side / 2, at * u - 0.1 * u, side, 0.2 * u); else c.fillRect(at * u - 0.1 * u, -side / 2, 0.2 * u, side);
  }
  return sheet;
}

// ---- The compass. Its ring and case are drawn once; only the needle moves in the case.
export const RING = 2.15; // cm: from the middle to the outer edge
export const CLEAR = 1.12; // cm: the clear window in the middle
/** Case and dial. The dial lies on the map as the map lies, so `turned` is the turn of the map. */
export function drawCase(c, x, y, u, turned) {
  const R = RING * u;
  c.save();
  c.translate(x, y);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 0.3 * u; c.shadowOffsetY = 0.1 * u; c.shadowOffsetX = 0.05 * u;
  c.beginPath(); c.arc(0, 0, R, 0, 7); c.arc(0, 0, CLEAR * u, 7, 0, true); c.fillStyle = '#8a6a2c'; c.fill(); c.restore();
  const brass = c.createLinearGradient(-R * 0.7, -R * 0.7, R * 0.7, R * 0.7); // the light comes from the upper left, whatever way the case lies
  brass.addColorStop(0, '#fff3c4'); brass.addColorStop(0.28, '#d9b45a'); brass.addColorStop(0.55, '#8f6b25'); brass.addColorStop(0.8, '#c79a45'); brass.addColorStop(1, '#6f4f17');
  c.fillStyle = brass; ringPath(c, R, 1.99 * u); c.fill();
  c.strokeStyle = 'rgba(60,38,6,0.7)'; c.lineWidth = Math.max(0.8, 0.025 * u); for (const r of [R - 0.4, 1.99 * u]) { c.beginPath(); c.arc(0, 0, r, 0, 7); c.stroke(); }
  const dial = c.createRadialGradient(0, 0, CLEAR * u, 0, 0, 2 * u); dial.addColorStop(0, '#fffdf4'); dial.addColorStop(0.85, '#f6f0dc'); dial.addColorStop(1, '#d8cfb2');
  c.fillStyle = dial; ringPath(c, 1.99 * u, CLEAR * u); c.fill();
  // the glass
  const glass = c.createRadialGradient(-0.4 * u, -0.5 * u, 0, 0, 0, CLEAR * u); glass.addColorStop(0, 'rgba(255,255,255,0.42)'); glass.addColorStop(0.6, 'rgba(240,250,255,0.24)'); glass.addColorStop(1, 'rgba(180,205,215,0.34)');
  c.fillStyle = glass; c.beginPath(); c.arc(0, 0, CLEAR * u, 0, 7); c.fill();
  c.strokeStyle = 'rgba(70,60,40,0.6)'; c.lineWidth = Math.max(0.8, 0.02 * u); c.stroke();
  c.rotate((turned * Math.PI) / 180);
  c.strokeStyle = '#1b1b1b';
  for (let d = 0; d < 360; d += 5) {
    const long = d % 30 === 0 ? 0.2 : d % 10 === 0 ? 0.14 : 0.075, a = (d * Math.PI) / 180;
    c.lineWidth = d % 30 === 0 ? Math.max(1.3, 0.035 * u) : Math.max(0.6, 0.016 * u);
    c.beginPath(); c.moveTo(Math.sin(a) * 1.98 * u, -Math.cos(a) * 1.98 * u); c.lineTo(Math.sin(a) * (1.98 - long) * u, -Math.cos(a) * (1.98 - long) * u); c.stroke();
  }
  c.textAlign = 'center'; c.textBaseline = 'middle';
  const small = Math.max(10, 0.235 * u), big = Math.max(11.5, 0.34 * u), at = (d, r) => [Math.sin((d * Math.PI) / 180) * r * u, -Math.cos((d * Math.PI) / 180) * r * u];
  c.fillStyle = '#3b3b3b'; c.font = `600 ${small}px ${FONT}`;
  for (let d = 0; d < 360; d += 30) { // the numbers follow the ring and stand upright as far as they can
    c.save(); c.translate(...at(d, 1.65)); c.rotate(((d > 90 && d < 270 ? d + 180 : d) * Math.PI) / 180); c.fillText(String(d), 0, 0); c.restore();
  }
  EIGHT.forEach((o, i) => {
    c.fillStyle = i === 0 ? '#c62828' : '#1b1b1b'; c.font = `800 ${i % 2 ? Math.max(10, big * 0.8) : big}px ${FONT}`;
    c.save(); c.translate(...at(i * 45, i % 2 ? 1.31 : 1.325)); if (i % 2) c.rotate(((i % 4 === 1 ? 45 : -45) * Math.PI) / 180); c.fillText(tr(o.short), 0, 0); c.restore();
  });
  c.textBaseline = 'alphabetic';
  c.restore();
}
function ringPath(c, a, b) { c.beginPath(); c.arc(0, 0, a, 0, 7); c.closePath(); c.moveTo(b, 0); c.arc(0, 0, b, 7, 0, true); c.closePath(); }

/** The needle, red at its north end, with its shadow on the map below. */
export function drawNeedle(c, x, y, u, angle) {
  const L = 1.07 * u, w = 0.17 * u;
  c.save(); c.translate(x, y);
  c.save(); c.translate(0.05 * u, 0.1 * u); c.rotate((angle * Math.PI) / 180); c.fillStyle = 'rgba(0,0,0,0.28)'; poly(c, [[0, -L], [w, 0], [0, L], [-w, 0]]); c.restore();
  c.rotate((angle * Math.PI) / 180);
  c.fillStyle = '#e53935'; poly(c, [[0, -L], [0, 0], [-w, 0]]); c.fillStyle = '#9f1616'; poly(c, [[0, -L], [w, 0], [0, 0]]);
  c.fillStyle = '#ffffff'; poly(c, [[0, L], [0, 0], [-w, 0]]); c.fillStyle = '#b9c0c6'; poly(c, [[0, L], [w, 0], [0, 0]]);
  c.strokeStyle = 'rgba(30,30,30,0.75)'; c.lineWidth = Math.max(0.7, 0.018 * u); c.beginPath(); c.moveTo(0, -L); c.lineTo(w, 0); c.lineTo(0, L); c.lineTo(-w, 0); c.closePath(); c.stroke();
  c.rotate((-angle * Math.PI) / 180);
  const g = c.createRadialGradient(-0.04 * u, -0.05 * u, 0, 0, 0, 0.12 * u); g.addColorStop(0, '#fff6cf'); g.addColorStop(1, '#8f6b25');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 0.11 * u, 0, 7); c.fill(); c.stroke();
  // light on the glass above it
  c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.09 * u; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, 0.94 * u, Math.PI * 1.08, Math.PI * 1.36); c.stroke();
  c.restore();
}

/** A clear plastic ruler of 10 cm whose 0 lies at (x, y); its edge runs in the direction `angle`. */
export function drawRuler(c, x, y, u, angle, inside) {
  const back = 0.35 * u, W = 0.86 * u, flip = Math.sin((angle * Math.PI) / 180) < -0.01; // the numbers stand the right way up
  c.save(); c.translate(x, y); c.rotate(((angle - 90) * Math.PI) / 180);
  if (flip) c.scale(1, -1);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.45)'; c.shadowBlur = 0.2 * u; c.shadowOffsetY = 0.07 * u;
  c.fillStyle = 'rgba(214,232,240,0.62)'; c.beginPath(); c.roundRect(-back, 0, 10 * u + 2 * back, W, 0.08 * u); c.fill(); c.restore();
  const g = c.createLinearGradient(0, 0, 0, W); g.addColorStop(0, 'rgba(255,255,255,0.65)'); g.addColorStop(0.3, 'rgba(255,255,255,0.12)'); g.addColorStop(1, 'rgba(120,160,180,0.3)');
  c.fillStyle = g; c.beginPath(); c.roundRect(-back, 0, 10 * u + 2 * back, W, 0.08 * u); c.fill();
  c.strokeStyle = 'rgba(40,80,100,0.75)'; c.lineWidth = 1; c.stroke();
  c.strokeStyle = '#111';
  for (let i = 0; i <= 100; i++) {
    const long = i % 10 === 0 ? 0.3 : i % 5 === 0 ? 0.22 : 0.13;
    c.lineWidth = i % 10 === 0 ? 1.4 : 0.7; c.beginPath(); c.moveTo((i / 10) * u, 0); c.lineTo((i / 10) * u, long * u); c.stroke();
  }
  const px = Math.max(11, 0.29 * u); c.font = `700 ${px}px ${FONT}`; c.fillStyle = '#111'; c.textAlign = 'center';
  const a = ((angle - 90) * Math.PI) / 180;
  for (let i = 0; i <= 10; i++) {
    const down = 0.32 * u + px * 0.45, X = x + Math.cos(a) * i * u - Math.sin(a) * down * (flip ? -1 : 1), Y = y + Math.sin(a) * i * u + Math.cos(a) * down * (flip ? -1 : 1);
    if (!inside(X, Y)) continue;
    c.save(); c.translate(i * u, 0); if (flip) c.scale(1, -1); if (Math.cos(a) < -0.01) c.rotate(Math.PI);
    const y0 = (flip ? -1 : 1) * (Math.cos(a) < -0.01 ? -1 : 1) * down;
    c.fillText(i === 0 ? '0' : i === 10 ? '10' : String(i), 0, y0 + px * 0.36);
    if (i === 0) { c.font = `600 ${Math.max(10, px * 0.8)}px ${FONT}`; c.fillText('cm', (Math.cos(a) < -0.01 ? -1 : 1) * 0.5 * u, y0 + px * 0.36); c.font = `700 ${px}px ${FONT}`; }
    c.restore();
  }
  c.restore();
}

/** A bar magnet of 2 cm; its north pole is at the right end. */
export function drawMagnet(c, x, y, u) {
  const w = 2 * u, h = 0.62 * u;
  c.save(); c.translate(x, y);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 0.2 * u; c.shadowOffsetY = 0.09 * u; c.fillStyle = '#333'; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 0.07 * u); c.fill(); c.restore();
  for (const [s, a, b] of [[-1, '#2f6fd0', '#173f86'], [1, '#e04a3a', '#981d12']]) {
    const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, a); g.addColorStop(1, b);
    c.fillStyle = g; c.beginPath(); c.roundRect(s < 0 ? -w / 2 : 0, -h / 2, w / 2, h, s < 0 ? [0.07 * u, 0, 0, 0.07 * u] : [0, 0.07 * u, 0.07 * u, 0]); c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-w / 2 + 0.05 * u, -h / 2 + 0.04 * u, w - 0.1 * u, 0.07 * u);
  const px = Math.max(12, 0.38 * u); c.fillStyle = '#fff'; c.font = `800 ${px}px ${FONT}`; c.textAlign = 'center';
  c.fillText(tr(EIGHT[4].short), -w / 4, px * 0.36); c.fillText(tr(EIGHT[0].short), w / 4, px * 0.36);
  c.restore();
}

/** A pin stuck in the map: its point is at (x, y). */
export function drawPin(c, x, y, u, color, dark) {
  const s = Math.max(15, 0.5 * u);
  c.save(); c.translate(x, y);
  c.strokeStyle = 'rgba(0,0,0,0.3)'; c.lineWidth = s * 0.12; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 0.7, -s * 0.35); c.stroke();
  c.strokeStyle = '#8c949b'; c.lineWidth = s * 0.1; c.beginPath(); c.moveTo(0, 0); c.lineTo(s * 0.26, -s * 0.8); c.stroke();
  const g = c.createRadialGradient(s * 0.17, -s * 1.2, 0, s * 0.32, -s * 1.02, s * 0.45); g.addColorStop(0, '#fff'); g.addColorStop(0.25, color); g.addColorStop(1, dark);
  c.fillStyle = g; c.beginPath(); c.arc(s * 0.32, -s * 1.02, s * 0.4, 0, 7); c.fill();
  c.restore();
}

/** Adi from the front, as a small counter on the map. */
export function drawAdi(c, x, y, u, lift = 0) {
  const s = Math.max(24, 0.78 * u);
  c.save(); c.translate(x, y - lift * s * 0.12);
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = s * 0.16; c.shadowOffsetY = s * (0.06 + 0.1 * lift); c.fillStyle = '#1d4ed8'; c.beginPath(); c.arc(0, 0, s / 2, 0, 7); c.fill(); c.restore();
  c.strokeStyle = '#fff'; c.lineWidth = s * 0.06; c.beginPath(); c.arc(0, 0, s * 0.47, 0, 7); c.stroke();
  c.save(); c.beginPath(); c.arc(0, 0, s * 0.44, 0, 7); c.clip(); c.scale(s, s);
  c.fillStyle = '#fff'; c.beginPath(); c.ellipse(0, 0.5, 0.33, 0.25, 0, 0, 7); c.fill();
  c.fillStyle = '#a86a3f'; c.fillRect(-0.06, 0.14, 0.12, 0.16);
  c.fillStyle = '#c98a5b'; c.beginPath(); c.ellipse(0, 0.0, 0.21, 0.25, 0, 0, 7); c.fill();
  c.fillStyle = '#1b1310'; c.beginPath(); c.ellipse(0, -0.11, 0.235, 0.2, 0, Math.PI, 0); c.quadraticCurveTo(0.1, -0.17, -0.02, -0.15); c.quadraticCurveTo(-0.15, -0.13, -0.235, -0.11); c.fill();
  c.fillStyle = '#1b1310'; for (const k of [-0.085, 0.085]) { c.beginPath(); c.arc(k, 0.0, 0.026, 0, 7); c.fill(); }
  c.strokeStyle = '#6b2f14'; c.lineWidth = 0.025; c.beginPath(); c.arc(0, 0.07, 0.075, 0.35, Math.PI - 0.35); c.stroke();
  c.restore(); c.restore();
}
