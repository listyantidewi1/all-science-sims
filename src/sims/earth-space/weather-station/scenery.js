/**
 * What stands and moves outside: sky, land, trees, rain, wind sock, wind vane with cups.
 * The picture looks to the north, so east is on the right. A place is given as e, n, u: metres to the east, to the north and
 * up, from the foot of an instrument that stands DIST metres in front of the eye.
 */
const DIST = 8;
const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const mix = (a, b, u) => a + (b - a) * u;
const smooth = (a, b, v) => { const u = clamp((v - a) / (b - a)); return u * u * (3 - 2 * u); };
const mixC = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u);
const rgb = (c, a = 1) => `rgba(${c.map((v) => Math.round(v)).join(',')},${a})`;
export function random(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const sheet = (w, h, dpr) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr)); const x = c.getContext('2d'); x.scale(dpr, dpr); return { c, x }; };

// ---- Clouds: a field of noise that repeats, and the height above which a given part of it lies
const NW = 256, NH = 256;
let field = null;
function noiseField() {
  if (field) return field;
  const d = new Float32Array(NW * NH);
  for (let o = 0, cells = 4, amp = 1; o < 6; o++, cells *= 2, amp *= 0.52) {
    const rnd = random(91 + o), g = Float32Array.from({ length: cells * cells }, () => rnd());
    for (let y = 0; y < NH; y++) {
      const v = (y / NH) * cells, j = Math.floor(v), fy = v - j, sy = fy * fy * (3 - 2 * fy), a = (j % cells) * cells, b = ((j + 1) % cells) * cells;
      for (let x = 0; x < NW; x++) {
        const u = (x / NW) * cells, i = Math.floor(u), fx = u - i, sx = fx * fx * (3 - 2 * fx), i1 = (i + 1) % cells;
        d[y * NW + x] += amp * mix(mix(g[a + i], g[a + i1], sx), mix(g[b + i], g[b + i1], sx), sy);
      }
    }
  }
  const sorted = Float32Array.from(d).sort();
  field = { d, level: (part) => sorted[Math.round(clamp(1 - part) * (sorted.length - 1))], span: sorted.at(-1) - sorted[0] };
  return field;
}

export function makeSky() {
  const c = document.createElement('canvas'), ctx = c.getContext('2d');
  let image = null;
  /** cloud: covered part of the sky 0–1; grey: 0 white clouds … 1 rain clouds; light: 1 day … 0 night; x, y: how far the clouds have drifted. */
  return function sky(out, W, H, horizon, { cloud, grey, light, x, y }) {
    const top = mixC([58, 120, 196], [128, 142, 156], cloud ** 2 * 0.8), low = mixC([196, 220, 238], [186, 194, 202], cloud ** 2);
    const dusk = 1 - light, g = out.createLinearGradient(0, 0, 0, horizon);
    g.addColorStop(0, rgb(mixC(top, [10, 16, 38], dusk))); g.addColorStop(1, rgb(mixC(low, [36, 44, 70], dusk)));
    out.fillStyle = g; out.fillRect(0, 0, W, horizon + 2);
    if (cloud < 0.02) return;
    const { d, level, span } = noiseField(), cols = Math.min(420, Math.round(W / 2)), rows = Math.max(20, Math.round(horizon / 2));
    if (c.width !== cols || c.height !== rows) { c.width = cols; c.height = rows; image = ctx.createImageData(cols, rows); }
    const p = image.data, edge = level(cloud), soft = span * mix(0.10, 0.2, cloud), day = mix(0.2, 1, light);
    const at = (u, v) => { // between four values of the field
      const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, i0 = ((i % NW) + NW) % NW, j0 = ((j % NH) + NH) % NH, i1 = (i0 + 1) % NW, j1 = (j0 + 1) % NH;
      return (d[j0 * NW + i0] * (1 - a) + d[j0 * NW + i1] * a) * (1 - b) + (d[j1 * NW + i0] * (1 - a) + d[j1 * NW + i1] * a) * b;
    };
    for (let r = 0, k = 0; r < rows; r++) {
      const up = 1 - (r + 0.5) / rows, far = 1 / (0.34 + up), fade = smooth(0, 0.14, up); // clouds near the horizon are far away: small and pale
      const v = -far * 105 + y;
      for (let q = 0; q < cols; q++, k += 4) {
        const u = (q / cols - 0.5) * (cols / rows) * 26 * far + x, thick = (at(u, v) - edge) / soft;
        if (thick <= 0) { p[k + 3] = 0; continue; }
        const under = clamp((at(u, v + 7 * far) - edge) / soft - 0.1, 0, 2.2); // a lot of cloud above this place: its underside, in the shade
        const shade = clamp(0.16 * thick + 0.24 * under), white = mix(252, 196, grey), dark = mix(168, 92, grey);
        const z = mix(white, dark, shade) * day;
        p[k] = z * mix(0.985, 0.96, shade); p[k + 1] = z * 0.99; p[k + 2] = Math.min(255, z * mix(1.0, 1.05, shade));
        p[k + 3] = 255 * clamp(thick * 1.5) ** 0.8 * mix(0.55, 1, fade);
      }
    }
    ctx.putImageData(image, 0, 0);
    out.imageSmoothingEnabled = true; out.imageSmoothingQuality = 'high';
    out.drawImage(c, 0, 0, W, horizon);
  };
}

// ---- Land
/** Hills, a line of trees and the lawn. place: 'java' or a season of the other town. */
export function makeLand(W, H, horizon, dpr, place) {
  const { c, x } = sheet(W, H, dpr), rnd = random(12), java = place === 'java';
  const bump = (seed, n) => { const r = random(seed), a = Array.from({ length: n + 2 }, () => r()); return (u) => { const v = clamp(u, 0, 0.9999) * n, i = Math.floor(v), f = v - i; return mix(a[i], a[i + 1], f * f * (3 - 2 * f)); }; };
  // far hills, bluish because of the air in between
  const ridge = (height, color, foot) => { const g = x.createLinearGradient(0, horizon - 70, 0, horizon); g.addColorStop(0, color); g.addColorStop(1, foot); x.fillStyle = g; x.beginPath(); x.moveTo(0, horizon + 2); for (let q = 0; q <= W; q += 3) x.lineTo(q, horizon - height(q / W)); x.lineTo(W, horizon + 2); x.fill(); };
  const b1 = bump(3, 9), b2 = bump(8, 26), tall = horizon * 0.42;
  if (java) ridge((u) => { const z = Math.abs(u - 0.16) / 0.2; return tall * 1.15 * Math.max(0, Math.exp(-z * 1.15) - 0.12 - 0.16 * Math.exp(-((z / 0.09) ** 2))) + b1(u) * 9 + b2(u) * 3; }, '#7f99b3', '#b9cad3');
  ridge((u) => 6 + b1((u * 1.3 + 0.2) % 1) * (java ? 15 : 22) + b2(u) * 5, java ? '#7d9a9b' : '#8b9ba3', java ? '#a2b9ac' : '#aebbb8');
  const wood = { java: [46, 88, 44], spring: [98, 128, 62], summer: [56, 96, 46], autumn: [142, 102, 46], winter: [104, 96, 82] }[place];
  for (const [back, tint] of [[1, 0.35], [0, 0]]) { // a line of trees far away
    for (let q = -6; q < W + 6; q += 3) {
      const r = 4 + rnd() * 6 + b2(q / W) * 5, col = mixC(wood, [150, 168, 172], tint + rnd() * 0.12);
      x.fillStyle = rgb(col.map((v) => v * (0.82 + rnd() * 0.3))); x.beginPath(); x.ellipse(q, horizon - r * 0.35 - back * 4, r, r * (place === 'winter' ? 0.7 : 0.9), 0, 0, 7); x.fill();
    }
  }
  if (java) for (let i = 0; i < 9; i++) { const q = rnd() * W, h = 13 + rnd() * 10; x.strokeStyle = '#4c5f45'; x.lineWidth = 1; x.beginPath(); x.moveTo(q, horizon); x.lineTo(q + 1, horizon - h); x.stroke(); for (let a = 0; a < 7; a++) { const t = Math.PI * (1.05 + a * 0.15); x.beginPath(); x.moveTo(q + 1, horizon - h); x.quadraticCurveTo(q + 1 + Math.cos(t) * 4, horizon - h + Math.sin(t) * 4, q + 1 + Math.cos(t) * 7, horizon - h + Math.sin(t) * 2 + 2); x.stroke(); } }
  // the lawn: short blades, larger towards the eye
  const near = { java: [70, 124, 44], spring: [84, 132, 52], summer: [88, 130, 50], autumn: [108, 124, 56], winter: [122, 122, 82] }[place], away = mixC(near, [168, 186, 138], 0.55);
  const g = x.createLinearGradient(0, horizon, 0, H); g.addColorStop(0, rgb(away)); g.addColorStop(0.35, rgb(mixC(near, away, 0.4))); g.addColorStop(1, rgb(near.map((v) => v * 0.86)));
  x.fillStyle = g; x.fillRect(0, horizon, W, H - horizon);
  for (let i = 0; i < 26; i++) { const v = rnd() ** 1.4; x.fillStyle = rgb(rnd() < 0.5 ? [30, 60, 20] : [190, 210, 120], 0.07); x.beginPath(); x.ellipse(rnd() * W, horizon + v * (H - horizon), 30 + 120 * v, 2 + 14 * v, 0, 0, 7); x.fill(); }
  x.lineCap = 'round';
  for (let i = 0; i < W * 9; i++) {
    const v = rnd() ** 0.8, y = horizon + 2 + v * (H - horizon), len = 1 + v * 7, z = rnd();
    x.strokeStyle = rgb(z < 0.5 ? near.map((q) => q * (0.5 + z)) : mixC(near, [214, 226, 130], (z - 0.5) * 0.9), 0.5); x.lineWidth = 0.5 + v * 0.7;
    const q = rnd() * W; x.beginPath(); x.moveTo(q, y); x.lineTo(q + (rnd() - 0.5) * len * 0.8, y - len); x.stroke();
  }
  return c;
}
/** The same lawn under snow. */
export function makeSnow(W, H, horizon, dpr) {
  const { c, x } = sheet(W, H, dpr), rnd = random(5), g = x.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, '#dfe7ee'); g.addColorStop(1, '#f4f8fb'); x.fillStyle = g; x.fillRect(0, horizon + 1, W, H);
  for (let i = 0; i < 50; i++) { const v = rnd(); x.fillStyle = rnd() < 0.5 ? 'rgba(150,170,196,0.14)' : 'rgba(255,255,255,0.4)'; x.beginPath(); x.ellipse(rnd() * W, horizon + v * (H - horizon), 20 + 110 * v, 1.5 + 9 * v, 0, 0, 7); x.fill(); }
  return c;
}

// ---- Trees, drawn once and then bent by the wind
function palm(x, w, h) {
  const rnd = random(21), cx = w / 2, cy = h * 0.3, curve = (t) => cx - w * 0.07 * Math.sin(t * Math.PI * 0.9) * (1 - t);
  for (let i = 0; i < 110; i++) { // the trunk with its rings
    const t = i / 110, y = mix(h, cy, t), r = mix(h * 0.021, h * 0.012, t) * (t < 0.06 ? 1.5 - t * 8 : 1), q = curve(t), g = x.createLinearGradient(q - r, 0, q + r, 0);
    const z = i % 5 === 0 ? 0.72 : 1; g.addColorStop(0, rgb([96, 82, 68].map((v) => v * z))); g.addColorStop(0.4, rgb([168, 150, 126].map((v) => v * z))); g.addColorStop(1, rgb([74, 62, 52].map((v) => v * z)));
    x.fillStyle = g; x.fillRect(q - r, y, r * 2, h / 110 + 1.2);
  }
  const L = h * 0.34, fronds = Array.from({ length: 21 }, (_, i) => ({ a: (i * 2.399) % (Math.PI * 2), up: 0.98 - (i / 21) * 1.25, l: L * (0.86 + rnd() * 0.22) })).sort((p, q) => Math.sin(q.a) - Math.sin(p.a));
  for (const f of fronds) {
    const out = Math.cos(f.a), back = Math.sin(f.a), P = (t) => ({ x: cx + out * f.l * t * (0.98 - 0.1 * t), y: cy - f.up * f.l * t * 0.75 + f.l * 0.92 * t * t + back * -2 * t });
    const base = mixC([58, 104, 36], [112, 150, 52], clamp(0.45 + f.up * 0.4 - back * 0.25));
    for (let i = 2; i <= 34; i++) for (const side of [-1, 1]) {
      const t = i / 34, p = P(t), q = P(t - 0.02), dx = p.x - q.x, dy = p.y - q.y, m = Math.hypot(dx, dy) || 1, len = f.l * 0.27 * Math.sin(Math.PI * (0.12 + t * 0.84)) ** 0.7;
      const sx = (dx / m) * 0.55 + (-dy / m) * side * 0.5, sy = (dy / m) * 0.55 + (dx / m) * side * 0.4 + 0.62;
      x.strokeStyle = rgb(base.map((v) => v * (0.74 + rnd() * 0.42) * (side > 0 ? 1 : 0.86))); x.lineWidth = Math.max(0.6, h * 0.0052);
      x.beginPath(); x.moveTo(p.x, p.y); x.quadraticCurveTo(p.x + sx * len * 0.6, p.y + sy * len * 0.45, p.x + sx * len, p.y + sy * len); x.stroke();
    }
    x.strokeStyle = 'rgba(176,176,92,0.9)'; x.lineWidth = Math.max(0.7, h * 0.006); x.beginPath(); for (let i = 0; i <= 20; i++) { const p = P(i / 20); x[i ? 'lineTo' : 'moveTo'](p.x, p.y); } x.stroke();
  }
  for (const [a, b] of [[-0.02, 0.03], [0.022, 0.034], [0.002, 0.045], [-0.034, 0.016]]) { const r = h * 0.017, q = cx + a * h, y = cy + b * h, g = x.createRadialGradient(q - r * 0.4, y - r * 0.4, 0, q, y, r); g.addColorStop(0, '#b9b765'); g.addColorStop(1, '#5d6a2b'); x.fillStyle = g; x.beginPath(); x.arc(q, y, r, 0, 7); x.fill(); }
}
function broadleaf(x, w, h, season) {
  const rnd = random(33), tips = [];
  (function branch(px, py, a, l, r, depth) {
    const q = px + Math.cos(a) * l, y = py + Math.sin(a) * l;
    x.strokeStyle = rgb([84, 68, 54].map((v) => v * (0.85 + rnd() * 0.3))); x.lineCap = 'round'; x.lineWidth = r; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo((px + q) / 2 + (rnd() - 0.5) * l * 0.2, (py + y) / 2, q, y); x.stroke();
    if (depth < 4) tips.push([q, y]);
    if (depth) for (let i = 0; i < (depth > 4 ? 3 : 2); i++) branch(q, y, a + (i - (depth > 4 ? 1 : 0.5)) * (0.5 + rnd() * 0.4) + (rnd() - 0.5) * 0.55, l * (0.6 + rnd() * 0.3), r * 0.66, depth - 1);
  }(w / 2, h, -Math.PI / 2, h * 0.24, h * 0.035, 6));
  const leaf = { spring: [[136, 172, 70], 1500, 0.8], summer: [[62, 112, 42], 4200, 1], autumn: [[196, 118, 36], 2100, 0.9], winter: null }[season];
  if (!leaf) return;
  const [col, n, big] = leaf, list = Array.from({ length: n }, () => { const [a, b] = tips[Math.floor(rnd() * tips.length)], r = h * 0.055 * rnd() ** 0.6, t = rnd() * 7; return [a + Math.cos(t) * r, b + Math.sin(t) * r]; }).sort((p, q) => q[1] - p[1]);
  for (const [a, b] of list) { const lit = clamp(1.15 - (b / h) * 1.1 - (a / w - 0.4) * 0.35 + (rnd() - 0.5) * 0.35, 0.3, 1.15), s = h * 0.011 * big * (0.7 + rnd() * 0.7); x.fillStyle = rgb(mixC(col, season === 'autumn' ? [206, 160, 44] : [170, 196, 90], rnd() * 0.45).map((v) => v * lit)); x.beginPath(); x.ellipse(a, b, s, s * 0.62, rnd() * 3, 0, 7); x.fill(); }
}
export function makeTree(h, dpr, place) {
  const w = h * (place === 'java' ? 0.8 : 0.95), { c, x } = sheet(w, h, dpr);
  if (place === 'java') palm(x, w, h); else broadleaf(x, w, h, place);
  return { c, w, h };
}
/** The tree in strips, each pushed further to the side the higher it is. push: px at the top. */
export function drawTree(ctx, tree, x, y, push, wave) {
  const { c, w, h } = tree, n = 40, q = c.height / n;
  for (let i = 0; i < n; i++) {
    const t = 1 - (i + 0.5) / n, off = push * t * t + wave * t * t * Math.sin(t * 5 + wave);
    ctx.drawImage(c, 0, i * q, c.width, q, x - w / 2 + off, y - h + (i * h) / n, w, h / n + 0.4);
  }
}

// ---- In perspective
/** From metres to the picture, for an instrument whose foot is at x, y. */
export const view = (x, y, s, horizon, middle) => (e, n, u) => { const f = DIST / Math.max(1.5, DIST + n); return { x: middle + (x - middle + e * s) * f, y: horizon + (y - u * s - horizon) * f, f }; };

export function drawPole(ctx, P, top, r, s) {
  const a = P(0, 0, 0), b = P(0, 0, top), w = Math.max(2.4, r * s * 2), g = ctx.createLinearGradient(a.x - w / 2, 0, a.x + w / 2, 0);
  g.addColorStop(0, '#7b8792'); g.addColorStop(0.35, '#f3f6f8'); g.addColorStop(1, '#66717c');
  ctx.fillStyle = g; ctx.fillRect(a.x - w / 2, b.y, w, a.y - b.y);
}

/**
 * Cloth tube, open at both ends: every one of its five stripes stands straight out as soon as the wind is 5.6 km/h stronger.
 * It is a tube in space, cut into small pieces: the far ones first, and where one looks into the tube its dark inside.
 */
export function drawSock(ctx, P, s, { te, tn, wind, t }) {
  const top = 2.6, parts = 5, steps = 5, len = 0.92, n = parts * steps, around = 18, rings = [];
  const pitch = Array.from({ length: parts }, (_, i) => { // 90° stands straight out, 0° hangs down
    const lift = smooth(i * 5.6, (i + 1) * 5.6, wind), wave = Math.sin(t * (3 + wind * 0.12) - i * 1.1) * (0.03 + 0.007 * Math.min(wind, 20)) * (0.4 + i * 0.3);
    return mix(0.16, Math.PI / 2 - 0.05, lift) + wave;
  });
  let along = 0.1, u = top;
  for (let j = 0; j <= n; j++) {
    const v = j / steps - 0.5, i = Math.floor(clamp(v, 0, parts - 1)), a = v < 0 ? mix(Math.PI / 2 - 0.1, pitch[0], smooth(-0.5, 0, v)) : mix(pitch[i], pitch[Math.min(parts - 1, i + 1)], smooth(0.15, 0.85, v - i)); // the mouth is held open by a metal ring
    const r = mix(0.15, 0.085, j / n);
    rings.push({ n: tn * along, at: Array.from({ length: around }, (_, k) => {
      const f = (k / around) * Math.PI * 2, c = Math.cos(f) * r, d = Math.sin(f) * r;
      return P(te * along - tn * c + te * Math.cos(a) * d, tn * along + te * c + tn * Math.cos(a) * d, u + Math.sin(a) * d);
    }), a });
    along += (Math.sin(a) * len) / n; u -= (Math.cos(a) * len) / n;
  }
  const pieces = [];
  for (let j = 0; j < n; j++) for (let k = 0; k < around; k++) {
    const q = (k + 1) % around, c = [rings[j].at[k], rings[j + 1].at[k], rings[j + 1].at[q], rings[j].at[q]];
    const f = ((k + 0.5) / around) * Math.PI * 2, { a } = rings[j], cos = Math.cos(f), sin = Math.sin(f);
    const light = clamp(-0.35 * (te * Math.cos(a) * sin - tn * cos) - 0.42 * (tn * Math.cos(a) * sin + te * cos) + 0.84 * Math.sin(a) * sin, -0.5, 1);
    const outside = (c[2].x - c[0].x) * (c[3].y - c[1].y) - (c[2].y - c[0].y) * (c[3].x - c[1].x) > 0;
    const cloth = Math.floor(j / steps) % 2 ? [238, 235, 228] : [230, 98, 30];
    pieces.push({ c, far: (rings[j].n + rings[j + 1].n) / 2 + (tn * Math.cos(a) * sin + te * cos) * 0.12, color: rgb(cloth.map((z) => z * (outside ? 0.76 + 0.26 * light : 0.4))) });
  }
  pieces.sort((x, y) => y.far - x.far);
  const frame = () => { // the ring of the mouth and the two arms that hold it
    const m = rings[0].at, quarter = Math.round(around / 4), up = P(0, 0, top + 0.08), low = P(0, 0, top - 0.08);
    ctx.strokeStyle = '#525c66'; ctx.lineWidth = 1.6; ctx.beginPath();
    m.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q.x, q.y)); ctx.closePath();
    ctx.moveTo(up.x, up.y); ctx.lineTo(m[quarter].x, m[quarter].y); ctx.moveTo(low.x, low.y); ctx.lineTo(m[around - quarter].x, m[around - quarter].y); ctx.stroke();
  };
  if (tn < 0) frame();
  ctx.lineWidth = 0.7; ctx.lineJoin = 'round';
  for (const { c, color } of pieces) { ctx.fillStyle = ctx.strokeStyle = color; ctx.beginPath(); c.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](q.x, q.y)); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  if (tn >= 0) frame();
}

/** Arrow of the vane (its head into the wind) on top and the three cups below it. */
export function drawVane(ctx, P, s, { fe, fn, spin }) {
  const top = 3.0, at = (a, u) => P(fe * a, fn * a, top + 0.09 + u), poly = (list, color) => { ctx.fillStyle = color; ctx.beginPath(); list.forEach(([a, u], i) => { const p = at(a, u); ctx[i ? 'lineTo' : 'moveTo'](p.x, p.y); }); ctx.closePath(); ctx.fill(); };
  const cups = () => {
    const c = [0, 1, 2].map((i) => { const a = spin + (i * Math.PI * 2) / 3; return { a, p: P(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 2.72), back: Math.sin(a) }; }).sort((q, r) => r.back - q.back), m = P(0, 0, 2.72);
    for (const { a, p } of c) {
      ctx.strokeStyle = '#3f4952'; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      const r = 0.062 * s * p.f, side = -Math.sin(a), open = Math.cos(a); // the cup looks along its circle
      ctx.fillStyle = '#20272e'; ctx.beginPath(); ctx.ellipse(p.x, p.y, r, r, 0, 0, 7); ctx.fill();
      ctx.fillStyle = open < 0 ? '#59656f' : '#2c343b'; ctx.beginPath(); ctx.ellipse(p.x - side * r * 0.25, p.y, Math.max(1, r * Math.abs(open)), r * 0.92, 0, 0, 7); ctx.fill();
    }
  };
  cups();
  const n = P(0, 0, top - 0.02), rod = [at(-0.4, 0), at(0.34, 0)];
  const tail = () => poly([[-0.5, 0.14], [-0.24, 0.03], [-0.2, 0], [-0.24, -0.03], [-0.5, -0.14], [-0.43, 0]], '#4d5c69'); // only the point is red: the wide tail must not look like a second point
  const head = () => { const a = at(0.3, 0), b = at(0.49, 0), r = 0.075 * s * a.f; poly([[0.3, 0.075], [0.49, 0], [0.3, -0.075]], '#c52a1e'); ctx.fillStyle = fn < 0 ? '#c52a1e' : '#8e1c13'; ctx.beginPath(); ctx.ellipse(a.x, a.y, Math.max(0.6, r * Math.abs(fn)), r, 0, 0, 7); ctx.fill(); if (fn < -0.9) { ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.beginPath(); ctx.arc(b.x, b.y, 1.4, 0, 7); ctx.fill(); } };
  const bar = () => { ctx.strokeStyle = '#2b3238'; ctx.lineWidth = Math.max(2, 0.03 * s); ctx.beginPath(); ctx.moveTo(rod[0].x, rod[0].y); ctx.lineTo(rod[1].x, rod[1].y); ctx.stroke(); };
  if (fn > 0) { head(); bar(); tail(); } else { tail(); bar(); head(); }
  ctx.fillStyle = '#dfe5ea'; ctx.beginPath(); ctx.arc(n.x, n.y - 0.09 * s, Math.max(2.2, 0.035 * s), 0, 7); ctx.fill();
}

/** Water that stands on the grass, with an uneven edge. r: half its width, px. */
export function drawPuddle(ctx, x, y, r, seed, sky, strength) {
  const edge = () => { ctx.beginPath(); for (let i = 0; i <= 44; i++) { const a = (i / 44) * Math.PI * 2, q = r * (1 + 0.13 * Math.sin(2 * a + seed) + 0.09 * Math.sin(3 * a + seed * 2.3) + 0.05 * Math.sin(5 * a + seed * 4.1)); ctx[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * q, y + Math.sin(a) * q * 0.13); } };
  const g = ctx.createLinearGradient(0, y - r * 0.15, 0, y + r * 0.15);
  g.addColorStop(0, `rgba(${sky},${0.8 * strength})`); g.addColorStop(1, `rgba(${sky},${0.42 * strength})`);
  edge(); ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = `rgba(30,54,26,${0.3 * strength})`; ctx.lineWidth = 1; ctx.stroke();
}

/** Shadows on the lawn. sun: { east, north, up }. bars: [e, n, low, high, half width] in metres from the foot. */
export function drawShadow(ctx, P, sun, bars, alpha) {
  if (alpha < 0.02 || sun.up < 0.05) return;
  const put = (e, n, u) => P(e - (sun.east / sun.up) * u, clamp(n - (sun.north / sun.up) * u, -4.6, 30), 0);
  ctx.fillStyle = `rgba(8,26,12,${alpha})`;
  for (const [e, n, low, high, half] of bars) {
    const l = Math.hypot(sun.east, sun.north) || 1, a = (-sun.north / l) * half, b = (sun.east / l) * half, list = [put(e + a, n + b, low), put(e + a, n + b, high), put(e - a, n - b, high), put(e - a, n - b, low)];
    ctx.beginPath(); list.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x, p.y)); ctx.closePath(); ctx.fill();
  }
}

const drops = (() => { const rnd = random(77); return Array.from({ length: 640 }, () => [rnd(), rnd(), 0.6 + rnd() * 0.4]); })();
export function drawRain(ctx, W, H, { rate, snow, side, t }) {
  const n = Math.min(drops.length, Math.round((snow ? 190 : 200 + rate * 26) * Math.min(1, W / 700 + 0.3)));
  if (snow) ctx.fillStyle = 'rgba(255,255,255,0.92)'; else { ctx.strokeStyle = 'rgba(222,232,242,0.5)'; ctx.lineWidth = 0.9; }
  for (let i = 0; i < n; i++) {
    const [a, b, z] = drops[i], fall = snow ? 42 * z : 620 * z, drift = side * (snow ? 60 : 210) * z;
    const y = ((b * (H + 30) + fall * t) % (H + 30)) - 15, x = ((((a * (W + 80) + drift * t + (snow ? Math.sin(t * 1.4 + i) * 6 : 0)) % (W + 80)) + W + 80) % (W + 80)) - 40;
    ctx.beginPath();
    if (snow) { ctx.arc(x, y, 0.9 + z * 1.5, 0, 7); ctx.fill(); } else { ctx.moveTo(x, y); ctx.lineTo(x - (drift / fall) * 12 * z, y - 12 * z); ctx.stroke(); }
  }
}
export { clamp, mix, smooth };
