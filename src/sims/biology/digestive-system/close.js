// The magnified pictures beside the body: what happens inside each organ. Every drawing gets a box in pixels, u = how far the
// work of the organ has come (0 … 1) and t = seconds. The still parts were rendered with Blender for this sim; what moves is drawn here.
import { WAY, DUODENUM } from './data.js';

export const COLOR = { nutrient: '#ffd23c', water: '#3f9bf2', spit: '#cfe9fb', acid: '#d6e03c', bile: '#6fae35', juice: '#f2c14a', fibre: '#4f8f3c', rice: '#fdf8ea', carrot: '#f08a24' };
const mix = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
const ease = (t) => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); };
const rnd = (i, k = 0) => { const v = Math.sin(i * 127.1 + k * 311.7 + 7.3) * 43758.5453; return v - Math.floor(v); };
const blend = (a, b, t) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join(',')})`;
/** A place on a line of evenly spread points. */
export function along(line, u) {
  const k = Math.max(0, Math.min(1, u)) * (line.length - 1), i = Math.min(line.length - 2, Math.floor(k)), f = k - i;
  return [line[i][0] + (line[i + 1][0] - line[i][0]) * f, line[i][1] + (line[i + 1][1] - line[i][1]) * f];
}
function curve(pts, n) {
  const out = [], at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  for (let i = 0; i < pts.length - 1; i++) {
    const p = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n; out.push([0, 1].map((j) => 0.5 * (2 * p[1][j] + (p[2][j] - p[0][j]) * t + (2 * p[0][j] - 5 * p[1][j] + 4 * p[2][j] - p[3][j]) * t * t + (3 * p[1][j] - p[0][j] - 3 * p[2][j] + p[3][j]) * t ** 3))); }
  }
  out.push(pts.at(-1));
  return out;
}

const FOOD = [COLOR.rice, COLOR.rice, COLOR.carrot, COLOR.rice, COLOR.fibre, COLOR.rice, '#e9b06a'];
/** A piece of food with some light on it. */
export function piece(ctx, x, y, r, i, color = FOOD[i % FOOD.length]) {
  ctx.beginPath();
  for (let k = 0; k < 7; k++) { const a = (k / 7) * 2 * Math.PI + i, d = r * (0.78 + 0.34 * rnd(i, k)); ctx[k ? 'lineTo' : 'moveTo'](x + Math.cos(a) * d, y + Math.sin(a) * d * 0.86); }
  ctx.closePath();
  ctx.fillStyle = color; ctx.fill();
  ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(0.6, r * 0.16); ctx.strokeStyle = 'rgba(70,35,10,0.45)'; ctx.stroke();
  if (r > 2.5) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.ellipse(x - r * 0.25, y - r * 0.3, r * 0.26, r * 0.15, -0.5, 0, 7); ctx.fill(); }
}
export function drop(ctx, x, y, r, color) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = color; ctx.fill();
  ctx.lineWidth = Math.max(0.8, r * 0.28); ctx.strokeStyle = 'rgba(20,30,50,0.55)'; ctx.stroke();
  if (r > 2) { ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.32, r * 0.28, 0, 7); ctx.fill(); }
}
function dark(ctx, { x, y, w, h }) {
  const g = ctx.createRadialGradient(x + w / 2, y + h / 2, h * 0.1, x + w / 2, y + h / 2, w * 0.7);
  g.addColorStop(0, '#8d3b3c'); g.addColorStop(1, '#4a171b'); ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
}

// ---- Mouth: four back teeth above and four below, 8 units wide
function mouth(ctx, b, { u, t, img }) {
  dark(ctx, b);
  const k = b.w / 8, cx = b.x + b.w / 2, cy = b.y + b.h * 0.5, bite = 0.5 - 0.5 * Math.cos(t * 5.2), gap = mix(0.02, 1.5, bite);
  const row = (up, dy) => {
    if (img) ctx.drawImage(img, 0, up ? 0 : img.height / 2, img.width, img.height / 2, b.x, up ? cy - 4.5 * k + dy : cy + dy, b.w, 4.5 * k);
    else for (let i = -3; i < 3; i++) { ctx.fillStyle = '#e58a86'; ctx.fillRect(b.x, up ? cy + dy - 4 * k : cy + dy + 2.3 * k, b.w, 1.7 * k); ctx.fillStyle = '#fdfaf0'; ctx.beginPath(); ctx.roundRect(cx + (i * 1.66 + 0.1) * k, up ? cy + dy - 2.4 * k : cy + dy + 0.9 * k, 1.5 * k, 1.5 * k, 0.4 * k); ctx.fill(); }
  };
  const lift = (0.74 - gap * 0.36) * k, sink = (gap * 0.64 - 0.74) * k; // the lower jaw moves more than the upper one
  row(true, lift);
  // one bite becomes more and more, smaller and smaller pieces
  const n = Math.round(mix(9, 70, u)), r = mix(0.52, 0.12, Math.sqrt(u)), top = cy - 0.72 * k + lift, bottom = cy + 0.72 * k + sink, half = Math.max(0.10 * k, (bottom - top) / 2);
  for (let i = 0; i < n; i++) {
    const x = cx + (rnd(i, 1) - 0.5) * mix(3.6, 6.6, u) * k + Math.sin(t * 2.6 + i) * 0.10 * k, y = (top + bottom) / 2 + half * 0.8 * (2 * rnd(i, 2) - 1) * Math.min(1, half / (0.5 * k)) ;
    piece(ctx, x, y, r * k * (0.75 + 0.5 * rnd(i, 3)) * mix(0.8, 1, bite), i);
  }
  row(false, sink);
  for (let i = 0; i < 9; i++) { const p = (t * 0.55 + rnd(i, 5)) % 1; ctx.globalAlpha = Math.sin(Math.PI * p); drop(ctx, b.x + b.w * (0.06 + 0.88 * rnd(i, 6)), b.y + b.h * (0.18 + 0.62 * p), 0.13 * k, COLOR.spit); }
  ctx.globalAlpha = 1;
}

// ---- Food pipe: 5.2 wide, 10 high; the wall closes behind the bite
function gullet(ctx, b, { u, t, img, flip, arrow }) {
  dark(ctx, b);
  ctx.save();
  if (flip) { ctx.translate(b.x + b.w / 2, b.y + b.h / 2); ctx.rotate(Math.PI); ctx.translate(-b.x - b.w / 2, -b.y - b.h / 2); }
  const k = b.h / 6.4, cx = b.x + b.w / 2, at = b.y + b.h * mix(-0.12, 1.2, u), behind = at - 1.35 * k;
  const wide = (y) => 1 - 0.66 * Math.exp(-(((y - behind) / (0.62 * k)) ** 2)) + 0.13 * Math.exp(-(((y - at) / (0.75 * k)) ** 2));
  for (let i = 0; i < b.h; i += 0.5) { // thin strips: thicker ones give the slanting wall steps
    const y = b.y + i, w = 5.2 * k * wide(y);
    if (img) ctx.drawImage(img, 0, (i / b.h) * 0.64 * img.height + 0.18 * img.height, img.width, 1, cx - w / 2, y, w, 0.9);
    else { ctx.fillStyle = '#e9b9a6'; ctx.fillRect(cx - (w * 2) / 5.2, y, (w * 4) / 5.2, 1.4); ctx.fillStyle = '#d3695f'; ctx.fillRect(cx - (w * 1.42) / 5.2, y, (w * 2.84) / 5.2, 1.4); }
  }
  for (let i = 0; i < 34; i++) { const a = i * 2.4, d = Math.sqrt((i + 0.5) / 34); piece(ctx, cx + Math.cos(a) * d * 1.15 * k, at + Math.sin(a) * d * 0.95 * k + Math.sin(t * 3 + i) * 0.6, 0.24 * k, i); }
  if (behind > b.y + 0.3 * k && behind < b.y + b.h - 0.3 * k) for (const side of [-1, 1]) arrow(ctx, cx + side * 2.9 * k, behind, cx + side * 1.25 * k, behind);
  ctx.restore();
}

// ---- Stomach, cut open: x -5.4 … 11.6, y -34.2 … -15.2 (cm of the body)
const BAG = curve([[2.2, -16.6], [2.9, -18.6], [3.7, -20.6], [5.5, -22.6], [6.6, -25], [5.4, -28.4], [2.4, -30.4], [-0.6, -30.2], [-2.6, -29.2], [-5.4, -28.6]], 8);
const WIDE = [[0, 0.62], [0.1, 0.62], [0.17, 0.9], [0.24, 1.9], [0.36, 2.75], [0.5, 2.7], [0.64, 2.2], [0.77, 1.5], [0.84, 0.95], [0.89, 0.62], [1, 0.7]];
const room = (s) => { let i = 1; while (WIDE[i][0] < s && i < WIDE.length - 1) i++; const [a, b] = [WIDE[i - 1], WIDE[i]]; return mix(a[1], b[1], (s - a[0]) / (b[0] - a[0])); };
function stomach(ctx, b, { u, t, img }) {
  dark(ctx, b);
  const k = b.h / 19.4, ox = b.x + b.w / 2 - 3.1 * k, X = (x) => ox + x * k, Y = (z) => b.y + 0.2 * k - (z + 15.2) * k;
  if (img) ctx.drawImage(img, X(-5.4), Y(-15.2), 17 * k, 19 * k);
  ctx.save();
  ctx.beginPath(); ctx.rect(X(-3.84), b.y, 20 * k, b.h); ctx.clip(); // up to the cut at the way out
  ctx.beginPath();
  BAG.forEach(([x, z], i) => { const r = room(i / (BAG.length - 1)) * k; ctx.moveTo(X(x) + r, Y(z)); ctx.arc(X(x), Y(z), r, 0, 7); });
  if (!img) { ctx.fillStyle = '#df8078'; ctx.fill(); }
  ctx.clip();
  const level = u < 0.18 ? mix(-32, -23, ease(u / 0.18)) : u < 0.62 ? -23 : mix(-23, -31.6, (u - 0.62) / 0.38), soup = ease((u - 0.1) / 0.55);
  const wave = (x) => Y(level) + (Math.sin(x / k * 1.3 + t * 3.1) * 0.22 + Math.sin(x / k * 0.7 - t * 2.3) * 0.18) * k;
  ctx.beginPath(); ctx.moveTo(X(-6), Y(-35)); for (let x = -6; x <= 12; x += 0.5) ctx.lineTo(X(x), wave(X(x))); ctx.lineTo(X(12), Y(-35)); ctx.closePath();
  ctx.fillStyle = blend([226, 206, 120], [196, 148, 84], soup); ctx.globalAlpha = mix(0.55, 0.9, soup); ctx.fill(); ctx.globalAlpha = 1;
  ctx.strokeStyle = 'rgba(255,246,214,0.8)'; ctx.lineWidth = 0.16 * k; ctx.beginPath(); for (let x = -6; x <= 12; x += 0.5) ctx[x > -6 ? 'lineTo' : 'moveTo'](X(x), wave(X(x))); ctx.stroke();
  const size = mix(0.62, 0.1, Math.sqrt(Math.max(0, u - 0.12) / 0.75));
  if (u < 0.93) for (let i = 0; i < 46; i++) {
    const falling = u < 0.18 && i / 46 > u / 0.18 - 0.15; // still on its way down
    const s = falling ? Math.max(0, (u / 0.18 - i / 46 + 0.35) * 0.5) : 0.56 + 0.27 * Math.sin(t * (0.5 + 0.5 * rnd(i)) + i * 1.7), e = Math.sin(t * (0.6 + 0.4 * rnd(i, 2)) + i * 2.9) * 0.78, [x, z] = along(BAG, s), r = room(s), [x2, z2] = along(BAG, s + 0.02), len = Math.hypot(x2 - x, z2 - z) || 1;
    const px = x + (-(z2 - z) / len) * e * r, pz = falling ? z : Math.min(level - 0.35 - 0.5 * rnd(i, 4), z + ((x2 - x) / len) * e * r);
    if (u / 0.18 + 0.35 < i / 46) continue;
    ctx.globalAlpha = mix(1, 0.45, (u - 0.5) * 2.5); piece(ctx, X(px), Y(pz), size * k * (0.8 + 0.4 * rnd(i, 3)), i);
  }
  for (let i = 0; i < 16; i++) { // juice comes out of the wall
    const p = (t * 0.5 + rnd(i, 7)) % 1, s = 0.3 + 0.5 * rnd(i, 8), side = i % 2 ? 1 : -1, [x, z] = along(BAG, s), [x2, z2] = along(BAG, s + 0.02), len = Math.hypot(x2 - x, z2 - z) || 1, e = side * mix(0.98, 0.45, p) * room(s);
    ctx.globalAlpha = Math.sin(Math.PI * p) * (u > 0.85 ? 0.3 : 1); drop(ctx, X(x - ((z2 - z) / len) * e), Y(z + ((x2 - x) / len) * e), 0.26 * k, COLOR.acid);
  }
  ctx.restore();
  ctx.globalAlpha = 1;
  if (u > 0.6 && u < 1) for (let i = 0; i < 4; i++) { const p = (t * 0.7 + i / 4) % 1; ctx.globalAlpha = 1 - p; drop(ctx, X(-3.7 - 2.6 * p), Y(-28.9 - 1.1 * p * p), 0.34 * k, 'rgb(196,148,84)'); }
  ctx.globalAlpha = 1;
}

// ---- Liver, gallbladder, pancreas and the first part of the small intestine: x -14 … 12.5, y -39 … -13.5 (cm of the body)
export const HELP = { x: -14, y: -13.5, w: 26.5, h: 25.5 };
const DUCT = {
  liver: curve([[-3.9, -25.4], [-4.3, -27.6], [-4.5, -30.4], [-5.5, -33.1]], 8),
  gall: curve([[-5.4, -26.8], [-4.7, -27.4], [-4.5, -30.4], [-5.5, -33.1]], 8),
  pancreas: curve([[9.4, -28.6], [6.8, -30.2], [3.4, -32], [0.2, -33.1], [-2.8, -33.5], [-5.5, -33.3]], 8),
};
export function helpers(ctx, b, { u, t, img, cut, only, food, tags }) {
  const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#fdf1e8'); g.addColorStop(1, '#f7ddcf'); ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
  const k = b.h / 26.6, ox = b.x + b.w / 2 + 0.75 * k, X = (x) => ox + x * k, Y = (z) => b.y + 0.5 * k - (z - HELP.y) * k;
  const line = (pts, w, c) => { ctx.beginPath(); pts.forEach(([x, z], i) => ctx[i ? 'lineTo' : 'moveTo'](X(x), Y(z))); ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = w * k; ctx.strokeStyle = c; ctx.stroke(); };
  const start = WAY.small.slice(0, Math.ceil(WAY.small.length * DUODENUM) + 1);
  if (img) { ctx.globalAlpha = only ? 0.55 : 1; ctx.drawImage(img, X(HELP.x), Y(HELP.y), HELP.w * k, HELP.h * k); ctx.globalAlpha = 1; if (only && cut) cut(only, X, Y, k); } else {
    line(start, 2.8, '#eaa797'); line([[-3.6, -33.6], [0.2, -33.1], [9.6, -28.4]], 2.6, '#ecc98a');
    ctx.fillStyle = '#9c3f30'; ctx.beginPath(); ctx.ellipse(X(-5.5), Y(-21.4), 8 * k, 5.4 * k, -0.2, 0, 7); ctx.fill(); line([[-6.6, -30], [-5.4, -27]], 2.2, '#6d9c3b');
  }
  if (food !== null && food !== undefined) for (let i = 0; i < 9; i++) { const [x, z] = along(start, food * 1.35 - i * 0.05); if (food * 1.35 - i * 0.05 > 0 && food * 1.35 - i * 0.05 < 1) { ctx.globalAlpha = 0.85; piece(ctx, X(x) + (rnd(i) - 0.5) * 0.7 * k, Y(z) + (rnd(i, 2) - 0.5) * 0.7 * k, 0.55 * k, i, 'rgb(188,140,78)'); ctx.globalAlpha = 1; } }
  const shown = only === 'pancreas' ? ['pancreas'] : only === 'liver' ? ['liver'] : only === 'gall' ? ['gall'] : ['liver', 'gall', 'pancreas'];
  for (const d of shown) {
    const c = d === 'pancreas' ? COLOR.juice : COLOR.bile;
    line(DUCT[d], 0.62, 'rgba(60,40,10,0.75)'); line(DUCT[d], 0.4, c);
    for (let i = 0; i < 5; i++) { const p = (t * 0.32 + i / 5) % 1, [x, z] = along(DUCT[d], p); drop(ctx, X(x), Y(z), 0.36 * k, c); }
  }
  for (let i = 0; i < 6; i++) { const p = (t * 0.6 + i / 6) % 1, a = -0.6 + i * 0.9; ctx.globalAlpha = 1 - p; drop(ctx, X(-5.7 + Math.cos(a) * p * 1.1), Y(-33.3 - p * 1.6 + Math.sin(a) * 0.5 * p), 0.24 * k, (only === 'pancreas' || (!only && i % 2)) ? COLOR.juice : COLOR.bile); }
  ctx.globalAlpha = 1;
  tags?.(X, Y);
}

// ---- Wall of the small intestine: x -8 … 8, y -5 … 7
const VILLI = [[-6.4, 4.66, -1.28], [-3.2, 5.16, -0.28], [0, 4.67, -0.11], [3.2, 4.94, -0.12], [6.4, 5.11, 1.66]];
function villi(ctx, b, { u, t, img }) {
  const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#dcab6c'); g.addColorStop(0.75, '#a8683c'); g.addColorStop(1, '#8a4a34'); ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
  const k = Math.max(b.w / 16, b.h / 12), X = (x) => b.x + b.w / 2 + x * k, low = b.h < 11.9 * k ? -4.75 : -5, Y = (z) => b.y + b.h - (z - low) * k;
  if (img) ctx.drawImage(img, X(-8), Y(7), 16 * k, 12 * k);
  else {
    ctx.fillStyle = '#e9a090'; ctx.fillRect(b.x, Y(-2.2), b.w, 3 * k);
    for (const [x, top, lean] of VILLI) { ctx.strokeStyle = '#e9a090'; ctx.lineCap = 'round'; ctx.lineWidth = 2.1 * k; ctx.beginPath(); ctx.moveTo(X(x), Y(-2)); ctx.lineTo(X(x + lean), Y(top - 0.2)); ctx.stroke(); ctx.strokeStyle = '#3a56b0'; ctx.lineWidth = 0.26 * k; ctx.beginPath(); ctx.moveTo(X(x + 0.9), Y(-4.2)); ctx.lineTo(X(x + 0.5 + lean), Y(top - 0.8)); ctx.stroke(); }
    ctx.fillStyle = '#ce2826'; ctx.fillRect(b.x, Y(-3.2), b.w, 0.5 * k); ctx.fillStyle = '#3a56b0'; ctx.fillRect(b.x, Y(-3.9), b.w, 0.6 * k);
  }
  const N = 84;
  for (let i = 0; i < N; i++) {
    if (i / N > 1.05 - 0.8 * u) continue; // less and less is left in the tube
    const water = i % 3 === 2, period = 5.5 + 3 * rnd(i, 1), p = (t / period + rnd(i, 2)) % 1, [vx, top, lean] = VILLI[Math.floor(rnd(i, 3) * VILLI.length)], side = rnd(i, 4) < 0.5 ? -1 : 1, z = mix(0.6, top - 0.8, rnd(i, 5)), f = (z + 2) / (top + 2);
    const skin = vx + lean * f + side * 1.25, vein = vx + lean * f + 0.5, high = 5.0 + 1.3 * rnd(i, 6), from = skin - 6 - 4 * rnd(i, 7);
    let x, y;
    if (p < 0.4) { const q = p / 0.4; x = mix(from, skin, q); y = mix(high, z, ease((q - 0.55) / 0.45)) + 0.15 * Math.sin(t * 3 + i); }
    else if (p < 0.55) { const q = (p - 0.4) / 0.15; x = mix(skin, vein, q); y = z; }
    else if (p < 0.78) { const q = (p - 0.55) / 0.23; y = mix(z, -4.2, q); x = q < 0.8 ? vx + lean * Math.max(0, (y + 2) / (top + 2)) + mix(0.5, 0.92, ease((q - 0.4) / 0.4)) : vx + 0.95; }
    else { const q = (p - 0.78) / 0.22; y = -4.22; x = vx + 0.95 + q * 6; }
    drop(ctx, X(x), Y(y), (water ? 0.17 : 0.2) * k, water ? COLOR.water : COLOR.nutrient);
  }
  for (let i = 0; i < 6; i++) { const p = (t * 0.07 + i / 6) % 1, x = X(-9.5 + 19 * p), y = Y(5.65 + 0.4 * Math.sin(i * 2.1 + t * 0.6)); ctx.strokeStyle = '#27531f'; ctx.lineCap = 'round'; ctx.lineWidth = 0.34 * k; ctx.beginPath(); ctx.moveTo(x - 0.5 * k, y); ctx.quadraticCurveTo(x, y - 0.4 * k * Math.sin(i + t), x + 0.55 * k, y + 0.1 * k); ctx.stroke(); ctx.strokeStyle = COLOR.fibre; ctx.lineWidth = 0.2 * k; ctx.stroke(); }
}

// ---- Large intestine, cut open lengthwise: x -9 … 9, y -5.7 … 5.7
function large(ctx, b, { u, t, img }) {
  dark(ctx, b);
  const k = b.h / 11.4, X = (x) => b.x + b.w / 2 + x * k, Y = (z) => b.y + b.h / 2 - z * k, half = b.w / 2 / k;
  if (img) ctx.drawImage(img, X(-9), Y(5.7), 18 * k, 11.4 * k);
  else { ctx.fillStyle = '#e2968a'; ctx.fillRect(b.x, Y(3.9), b.w, 7.8 * k); for (const s of [-1, 1]) { ctx.fillStyle = '#ce2826'; ctx.fillRect(b.x, Y(4.95 * s + 0.2), b.w, 0.4 * k); ctx.fillStyle = '#3a56b0'; ctx.fillRect(b.x, Y(5.4 * s + 0.2), b.w, 0.45 * k); } }
  const front = mix(-half - 1, half + 3, ease(u / 0.22)), firm = ease((u - 0.1) / 0.8), hh = (x) => mix(1.95, 1.5, firm) * (1 + 0.07 * Math.sin(x * 1.7 + t * 0.5) + 0.05 * Math.sin(x * 3.1 - t * 0.4)) * Math.sqrt(Math.max(0, Math.min(1, (front - x) / 1.6)));
  const pts = []; for (let x = -half - 1; x <= half + 1; x += 0.25) pts.push([x, hh(x)]);
  ctx.beginPath(); pts.forEach(([x, q], i) => ctx[i ? 'lineTo' : 'moveTo'](X(x), Y(q))); pts.reverse().forEach(([x, q]) => ctx.lineTo(X(x), Y(-q))); ctx.closePath();
  const g = ctx.createLinearGradient(0, Y(2), 0, Y(-2)); g.addColorStop(0, blend([214, 164, 96], [146, 98, 54], firm)); g.addColorStop(1, blend([164, 108, 58], [86, 52, 28], firm)); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = 'rgba(60,34,14,0.55)'; ctx.lineWidth = 0.1 * k; ctx.stroke();
  ctx.save(); ctx.clip();
  for (let i = 0; i < 26; i++) { const x = ((rnd(i) * 20 + t * 0.5) % 20) - 10, y = (rnd(i, 2) - 0.5) * 2.8; piece(ctx, X(x), Y(y), 0.2 * k * (0.7 + 0.6 * rnd(i, 3)), i, i % 3 ? 'rgba(74,120,52,0.9)' : 'rgba(232,150,60,0.9)'); }
  ctx.restore();
  const N = 40;
  for (let i = 0; i < N; i++) {
    if (i / N > 1.1 - 0.9 * u) continue;
    const p = (t * 0.22 + rnd(i, 4)) % 1, s = i % 2 ? 1 : -1, x0 = (rnd(i, 5) - 0.5) * 2 * half;
    if (x0 > front - 0.8) continue;
    const y = p < 0.7 ? mix(1.2, 5.27, p / 0.7) : 5.27, x = x0 + (p < 0.7 ? 0 : (p - 0.7) * 12);
    drop(ctx, X(x), Y(s * y), 0.24 * k, COLOR.water);
  }
}

function out(ctx, b, { img }) {
  const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h); g.addColorStop(0, '#dff0f2'); g.addColorStop(0.72, '#c3dee2'); g.addColorStop(0.721, '#b7a58c'); g.addColorStop(1, '#a08d73'); ctx.fillStyle = g; ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.strokeStyle = 'rgba(255,255,255,0.65)'; ctx.lineWidth = 1.5; ctx.beginPath(); for (let x = 0; x < b.w; x += b.h * 0.18) { ctx.moveTo(b.x + x, b.y); ctx.lineTo(b.x + x, b.y + b.h * 0.72); } for (let y = 0.18; y < 0.72; y += 0.18) { ctx.moveTo(b.x, b.y + b.h * y); ctx.lineTo(b.x + b.w, b.y + b.h * y); } ctx.stroke();
  const s = b.h * 0.92, x = b.x + b.w / 2 - s / 2, y = b.y + b.h * 0.05;
  ctx.fillStyle = 'rgba(50,40,30,0.25)'; ctx.beginPath(); ctx.ellipse(b.x + b.w / 2 + s * 0.03, y + s * 0.88, s * 0.24, s * 0.06, 0, 0, 7); ctx.fill();
  if (img) ctx.drawImage(img, x, y, s, s); else { ctx.fillStyle = '#fff'; ctx.strokeStyle = '#8a9a9e'; ctx.beginPath(); ctx.roundRect(x + s * 0.3, y + s * 0.1, s * 0.4, s * 0.35, 8); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(x + s / 2, y + s * 0.55, s * 0.25, s * 0.14, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillRect(x + s * 0.4, y + s * 0.6, s * 0.2, s * 0.25); }
}
export const CLOSE = { mouth, gullet, stomach, villi, large, out };
