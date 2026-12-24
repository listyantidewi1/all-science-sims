// What stands around the Moon: the colours of the sky, the land at the bottom, and the person on the Earth.
const TAU = Math.PI * 2;
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
const rgb = (c) => `rgb(${c.join(',')})`;
const NIGHT = [[5, 9, 26], [16, 27, 62]], DUSK = [[36, 52, 108], [214, 132, 96]], DAY = [[62, 128, 206], [178, 214, 243]];

/** Colours for a Sun this many degrees above (or below) the horizon. dark: 0 day, 1 night. */
export function skyColors(sun) {
  const t = Math.max(0, Math.min(1, (sun + 16) / 14)), u = Math.max(0, Math.min(1, (sun + 2) / 10));
  const pick = (i) => rgb(u > 0 ? mix(DUSK[i], DAY[i], u) : mix(NIGHT[i], DUSK[i], t));
  return { top: pick(0), low: pick(1), dark: 1 - (u > 0 ? 0.5 + u / 2 : t / 2), land: rgb(u > 0 ? mix([22, 34, 46], [52, 94, 66], u) : mix([4, 8, 16], [22, 34, 46], t)), far: rgb(u > 0 ? mix([30, 42, 66], [84, 118, 140], u) : mix([9, 15, 32], [30, 42, 66], t)) };
}

export function drawLand(ctx, box, ground, place, overhead, colors) {
  const { x, w } = box, foot = box.y + box.h, y = foot - ground, m = Math.min(box.w, box.h) * 0.3;
  ctx.save();
  if (overhead) { // looking up: the tops of the palms at the sides
    ctx.fillStyle = ctx.strokeStyle = colors.far;
    crown(ctx, x + w * 0.02, foot - m * 0.1, m * 0.75);
    crown(ctx, x + w * 0.98, foot - m * 0.25, m * 0.75);
    ctx.restore();
    return;
  }
  ctx.fillStyle = ctx.strokeStyle = colors.far;
  if (place === 'jakarta') {
    palm(ctx, x + w * 0.1, y + 2, m * 0.85, 0.12);
    palm(ctx, x + w * 0.2, y + 2, m * 0.6, -0.1);
    palm(ctx, x + w * 0.9, y + 2, m * 0.7, -0.12);
  } else if (place === 'london') {
    for (const [a, h, b] of [[0.02, 0.2, 0.09], [0.11, 0.28, 0.07], [0.72, 0.18, 0.1], [0.82, 0.26, 0.08], [0.9, 0.2, 0.08]]) roof(ctx, x + a * w, y, b * w, h * m);
    const t = x + w * 0.2, b = m * 0.13;
    ctx.fillRect(t, y - m * 0.75, b, m * 0.76);
    ctx.beginPath(); ctx.moveTo(t - 2, y - m * 0.75); ctx.lineTo(t + b / 2, y - m * 1.02); ctx.lineTo(t + b + 2, y - m * 0.75); ctx.fill();
  } else {
    ctx.lineWidth = 3; // the bridge and the opera house
    ctx.beginPath(); ctx.ellipse(x + w * 0.13, y, w * 0.13, m * 0.45, 0, Math.PI, TAU); ctx.stroke();
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = -5; i <= 5; i++) { const q = (i / 6) * w * 0.13; ctx.moveTo(x + w * 0.13 + q, y); ctx.lineTo(x + w * 0.13 + q, y - m * 0.45 * Math.sqrt(1 - (i / 6) ** 2)); }
    ctx.stroke();
    for (const [a, s] of [[0.76, 0.36], [0.83, 0.5], [0.9, 0.36]]) { const X = x + a * w, h = s * m; ctx.beginPath(); ctx.moveTo(X - h * 0.5, y); ctx.quadraticCurveTo(X - h * 0.3, y - h * 0.8, X + h * 0.35, y - h); ctx.quadraticCurveTo(X + h * 0.2, y - h * 0.4, X + h * 0.45, y); ctx.fill(); }
  }
  ctx.fillStyle = colors.land;
  ctx.fillRect(x, y, w, ground);
  ctx.restore();
}
function roof(ctx, x, y, b, h) { ctx.fillRect(x, y - h, b, h + 1); ctx.beginPath(); ctx.moveTo(x - 2, y - h); ctx.lineTo(x + b / 2, y - h * 1.5); ctx.lineTo(x + b + 2, y - h); ctx.fill(); }
function palm(ctx, x, y, h, lean) {
  ctx.lineWidth = Math.max(2, h * 0.06);
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + lean * h * 0.2, y - h * 0.6, x + lean * h, y - h); ctx.stroke();
  crown(ctx, x + lean * h, y - h, h * 0.5);
}
function crown(ctx, x, y, r) {
  for (const a of [-2.95, -2.35, -1.8, -1.25, -0.7, -0.15]) {
    const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r * 0.6 + r * 0.28, mx = x + Math.cos(a) * r * 0.55, my = y + Math.sin(a) * r * 0.85;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(mx, my - r * 0.1, X, Y); ctx.quadraticCurveTo(mx, my + r * 0.16, x, y + r * 0.06); ctx.fill();
  }
}

/** Stands at the origin, head up. */
export function drawPerson(ctx, h) {
  ctx.strokeStyle = '#060a17';
  ctx.fillStyle = '#fdba74';
  ctx.lineCap = ctx.lineJoin = 'round';
  for (const [color, more] of [['#060a17', 3], ['#fdba74', 0]]) {
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = Math.max(2, h * 0.13) + more;
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.62); ctx.lineTo(0, -h * 0.34);
    ctx.moveTo(-h * 0.16, 0); ctx.lineTo(0, -h * 0.34); ctx.lineTo(h * 0.16, 0);
    ctx.moveTo(-h * 0.22, -h * 0.42); ctx.lineTo(0, -h * 0.6); ctx.lineTo(h * 0.22, -h * 0.42);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -h * 0.82, h * 0.18 + more / 2, 0, TAU); ctx.fill();
  }
}
