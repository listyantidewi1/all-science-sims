// Notes and coins, our own drawings. The lengths and the main colours follow the notes of 2022, so that children know
// them again; everything else is invented, and "SPESIMEN" stands on each note, as Indonesian law asks of play money.
import { num, getLocale } from '../../../i18n/index.js';
import { isCoin } from './model.js';

export const FONT = 'Inter, system-ui, -apple-system, Roboto, sans-serif';
export const HIGH = 65; // mm, every note
const LONG = { 100000: 151, 50000: 146, 20000: 141, 10000: 136, 5000: 131, 2000: 126 };
const INK = { 100000: ['#f7d3d0', '#e59a96', '#9c1f28'], 50000: ['#cfe0f4', '#8fb4dd', '#1c4c8c'], 20000: ['#d3ebd2', '#92c795', '#1d6a38'], 10000: ['#e3d6f0', '#b69bd3', '#5b2f86'], 5000: ['#f0dfc6', '#d3a873', '#7c4a14'], 2000: ['#e2e4e8', '#b3b8c1', '#454c58'] };
const COIN = { 1000: 58, 500: 65 }; // mm on the table: more than twice as wide as real ones, so that the number can be read

export const wide = (v) => (isCoin(v) ? COIN[v] : LONG[v]);
export const high = (v) => (isCoin(v) ? COIN[v] : HIGH);

/** The picture in the window of each note: things from around a village, none of them on a real note. */
const MOTIF = {
  100000(c) { // a kite
    c.beginPath(); c.moveTo(0, -20); c.lineTo(15, -4); c.lineTo(0, 20); c.lineTo(-15, -4); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(0, -20); c.lineTo(0, 20); c.moveTo(-15, -4); c.lineTo(15, -4); c.stroke(); c.beginPath(); c.moveTo(0, 20); c.bezierCurveTo(8, 24, -6, 28, 6, 31); c.stroke();
  },
  50000(c) { // a fish
    c.beginPath(); c.moveTo(-19, 0); c.quadraticCurveTo(-4, -17, 13, 0); c.quadraticCurveTo(-4, 17, -19, 0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(12, 0); c.lineTo(22, -10); c.lineTo(19, 0); c.lineTo(22, 10); c.closePath(); c.fill(); c.stroke();
    for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(-8 + k * 6, 0, 6, -1.1, 1.1); c.stroke(); } c.beginPath(); c.arc(-13, -2, 1.4, 0, 7); c.stroke();
  },
  20000(c) { // a banana tree
    c.beginPath(); c.moveTo(-2.5, 24); c.quadraticCurveTo(-1, 8, -1, -2); c.lineTo(2, -2); c.quadraticCurveTo(2, 10, 4, 24); c.closePath(); c.fill(); c.stroke();
    for (const [a, l] of [[-1.35, 24], [-0.65, 25], [0.05, 24], [0.75, 25], [1.4, 22]]) { c.save(); c.translate(0, -1); c.rotate(a); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(7, -l * 0.55, 0, -l); c.quadraticCurveTo(-7, -l * 0.55, 0, 0); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -l); c.stroke(); c.restore(); }
  },
  10000(c) { // a butterfly
    for (const s of [-1, 1]) { c.beginPath(); c.moveTo(0, -2); c.bezierCurveTo(s * 10, -24, s * 26, -18, s * 19, -4); c.quadraticCurveTo(s * 14, 2, 0, 1); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0, 1); c.bezierCurveTo(s * 14, 1, s * 20, 10, s * 13, 17); c.quadraticCurveTo(s * 5, 18, 0, 4); c.fill(); c.stroke(); c.beginPath(); c.arc(s * 13, -9, 3, 0, 7); c.stroke(); c.beginPath(); c.moveTo(0, -8); c.quadraticCurveTo(s * 2, -15, s * 6, -18); c.stroke(); }
    c.beginPath(); c.ellipse(0, 1, 1.6, 10, 0, 0, 7); c.fill(); c.stroke();
  },
  5000(c) { // hills with the sun
    c.beginPath(); c.arc(4, -9, 7, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-24, 14); c.lineTo(-10, -9); c.lineTo(-3, 2); c.lineTo(6, -5); c.lineTo(24, 14); c.closePath(); c.fill(); c.stroke();
    for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(-20 + k * 3, 17 + k * 2.6); c.quadraticCurveTo(0, 13 + k * 2.6, 20 - k * 3, 17 + k * 2.6); c.stroke(); }
  },
  2000(c) { // a clay jug
    c.beginPath(); c.moveTo(-5, -18); c.lineTo(5, -18); c.quadraticCurveTo(3, -10, 5, -7); c.bezierCurveTo(22, 0, 16, 20, 7, 21); c.lineTo(-7, 21); c.bezierCurveTo(-16, 20, -22, 0, -5, -7); c.quadraticCurveTo(-3, -10, -5, -18); c.fill(); c.stroke();
    for (const y of [2, 6, 10]) { c.beginPath(); c.moveTo(-13, y); c.quadraticCurveTo(0, y + 4, 13, y); c.stroke(); }
  },
};

const cache = new Map();
/** A note as a picture of its own, k pixels to the millimetre. */
function note(v, k, dpr) {
  const id = `${v} ${k.toFixed(3)} ${dpr} ${getLocale()}`;
  if (cache.has(id)) return cache.get(id);
  if (cache.size > 40) cache.clear();
  const L = LONG[v], s = document.createElement('canvas'), c = s.getContext('2d'), [light, mid, dark] = INK[v];
  s.width = Math.ceil(L * k * dpr); s.height = Math.ceil(HIGH * k * dpr);
  c.scale(k * dpr, k * dpr);
  c.beginPath(); c.roundRect(0, 0, L, HIGH, 1.6); c.clip();
  const g = c.createLinearGradient(0, 0, L, HIGH * 0.4);
  g.addColorStop(0, mid); g.addColorStop(0.32, light); g.addColorStop(0.62, light); g.addColorStop(1, mid);
  c.fillStyle = g; c.fillRect(0, 0, L, HIGH);
  c.strokeStyle = dark; c.globalAlpha = 0.3; c.lineWidth = Math.max(0.22, 0.35 / k); // fine waves, as on every banknote
  for (let i = 0; i < 13; i++) { c.beginPath(); for (let x = 0; x <= L; x += 2) c.lineTo(x, HIGH * 0.5 + Math.sin(x / 13 + i * 0.32) * (5 + i * 1.9) + (i - 6) * 1.5); c.stroke(); }
  const word = `800 ${Math.max(13, 10 / k)}px ${FONT}`;
  c.font = word;
  const r = Math.min(22, (L - 13 - 6.8 - c.measureText('SPESIMEN').width) / 2), mx = L - 6 - r, my = HIGH / 2; // the window leaves the letters free
  for (let i = 0; i < 24; i++) { c.save(); c.translate(mx, my); c.rotate((i * Math.PI) / 24); c.beginPath(); c.ellipse(0, 0, r * 1.14, r / 2, 0, 0, 7); c.stroke(); c.restore(); }
  c.globalAlpha = 0.86; c.fillStyle = '#fdfbf4'; c.beginPath(); c.ellipse(mx, my, r, r * 1.18, 0, 0, 7); c.fill(); c.globalAlpha = 1;
  c.save(); c.translate(mx, my - r * 0.05); c.scale(r / 26, r / 26); c.fillStyle = mid; c.strokeStyle = dark; c.lineWidth = Math.max(0.9, 0.8 / k); c.lineJoin = 'round'; MOTIF[v](c); c.restore();
  c.strokeStyle = dark; c.lineWidth = Math.max(0.6, 0.8 / k); c.globalAlpha = 0.8; c.strokeRect(2.6, 2.6, L - 5.2, HIGH - 5.2); c.globalAlpha = 1;
  // the number, and the word the law asks for
  c.fillStyle = dark; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.font = `800 ${v >= 100000 ? 21 : 23}px ${FONT}`; c.fillText(num(v), 6.5, 30);
  c.font = word; c.fillStyle = '#b3261e'; c.fillText('SPESIMEN', 6.8, 51);
  const edge = c.createLinearGradient(0, 0, 0, HIGH); edge.addColorStop(0, 'rgba(255,255,255,0.28)'); edge.addColorStop(0.25, 'rgba(255,255,255,0)'); edge.addColorStop(0.8, 'rgba(0,0,0,0)'); edge.addColorStop(1, 'rgba(0,0,0,0.14)');
  c.fillStyle = edge; c.fillRect(0, 0, L, HIGH);
  cache.set(id, s);
  return s;
}

/**
 * Draws a note or coin with its middle at x, y. `k`: pixels to the millimetre; `lift`: 0 lies on the table … 1 in the hand.
 * `faces(ctx, x, y, d, v)` draws the metal of a coin; without it (the picture is not there yet) a plain disc is drawn.
 */
export function drawPiece(c, v, x, y, k, { angle = 0, lift = 0, dpr = 1, faces = null, shadow = true } = {}) {
  c.save(); c.translate(x, y - lift * 6); c.rotate(angle);
  if (shadow) { c.shadowColor = `rgba(40,20,0,${0.45 - lift * 0.12})`; c.shadowBlur = (2.5 + lift * 11) * Math.max(1, k); c.shadowOffsetY = (1.4 + lift * 9) * Math.max(1, k); }
  const w = wide(v) * k, h = high(v) * k;
  if (!isCoin(v)) c.drawImage(note(v, k, dpr), -w / 2, -h / 2, w, h);
  else {
    c.fillStyle = v === 500 ? '#cfd2d4' : '#b9b4aa'; c.beginPath(); c.arc(0, 0, w / 2 - 0.5, 0, 7); c.fill(); c.shadowColor = 'transparent';
    if (!faces?.(c, w, v)) { c.strokeStyle = '#7d7a72'; c.lineWidth = Math.max(1, 0.05 * w); c.beginPath(); c.arc(0, 0, w * 0.46, 0, 7); c.stroke(); }
    c.font = `800 ${Math.max(11, w * (v === 500 ? 0.36 : 0.275))}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = 'rgba(255,255,255,0.75)'; c.fillText(num(v), 0.5, w * 0.02 + 1); c.fillStyle = '#26241f'; c.fillText(num(v), 0, w * 0.02);
    c.textBaseline = 'alphabetic';
  }
  c.restore();
}
