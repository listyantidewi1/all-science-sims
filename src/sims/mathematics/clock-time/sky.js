/** What the window shows at a time of the day (hours, 0 … 24), drawn into the rectangle x, y, w, h. */
const SKY = [ // hour, colour at the top, colour at the horizon, light on the land (0 … 1)
  [0, [5, 10, 28], [20, 28, 56], 0.10], [4.8, [8, 14, 38], [34, 40, 76], 0.12], [5.6, [48, 66, 122], [232, 146, 104], 0.35],
  [6.4, [98, 152, 208], [255, 222, 170], 0.7], [8, [66, 146, 222], [190, 226, 250], 0.95], [12, [48, 134, 220], [178, 220, 250], 1],
  [16, [68, 146, 218], [208, 230, 244], 0.95], [17.3, [92, 128, 188], [255, 196, 122], 0.75], [18, [58, 56, 116], [236, 116, 70], 0.4],
  [18.8, [16, 22, 56], [62, 52, 92], 0.15], [20, [6, 11, 32], [20, 28, 58], 0.10], [24, [5, 10, 28], [20, 28, 56], 0.10],
];
const mix = (a, b, k) => a + (b - a) * k;
const at = (hour) => {
  const i = Math.max(1, SKY.findIndex(([h]) => h >= hour)), a = SKY[i - 1], b = SKY[i], k = (hour - a[0]) / (b[0] - a[0]);
  return { top: a[1].map((v, n) => mix(v, b[1][n], k)), low: a[2].map((v, n) => mix(v, b[2][n], k)), light: mix(a[3], b[3], k) };
};
const css = (c, k = 1) => `rgb(${c.map((v) => Math.round(v * k)).join(',')})`;
/** How bright the room is, 0 … 1. */
export const daylight = (hour) => at(hour).light;

export function drawSky(ctx, hour, x, y, w, h) {
  const { top, low, light } = at(hour), ground = y + h * 0.80;
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y, 0, ground);
  g.addColorStop(0, css(top)); g.addColorStop(1, css(low));
  ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
  // stars
  const dark = Math.max(0, 1 - light / 0.3);
  if (dark > 0) {
    for (let i = 0; i < 46; i++) {
      const sx = (i * 0.618034) % 1, sy = (i * 0.7548777) % 1, r = 0.5 + ((i * 7) % 5) * 0.16;
      ctx.fillStyle = `rgba(255,250,230,${dark * (0.35 + ((i * 13) % 7) / 10)})`;
      ctx.beginPath(); ctx.arc(x + sx * w, y + sy * h * 0.72, r * Math.max(1, w / 200), 0, 7); ctx.fill();
    }
  }
  // the sun: on the horizon at 6 and at 18, higher than the window around noon
  if (hour > 5.7 && hour < 18.3) {
    const part = (hour - 6) / 12, high = Math.sin(part * Math.PI), sx = x + w * mix(0.10, 0.90, part), sy = ground - high * h * 1.25, r = w * 0.055;
    const glow = ctx.createRadialGradient(sx, sy, 0, sx, sy, r * 7), warm = Math.min(1, high * 2.2);
    glow.addColorStop(0, `rgba(255,${Math.round(mix(170, 248, warm))},${Math.round(mix(90, 210, warm))},0.85)`); glow.addColorStop(0.25, `rgba(255,${Math.round(mix(160, 240, warm))},${Math.round(mix(90, 190, warm))},0.35)`); glow.addColorStop(1, 'rgba(255,230,180,0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(sx, sy, r * 7, 0, 7); ctx.fill();
    ctx.fillStyle = `rgb(255,${Math.round(mix(190, 252, warm))},${Math.round(mix(110, 225, warm))})`;
    ctx.beginPath(); ctx.arc(sx, sy, r, 0, 7); ctx.fill();
  }
  // clouds
  const cloud = (cx, cy, s) => {
    ctx.fillStyle = `rgba(${low.map((v) => Math.round(mix(v, 255, 0.72 * light))).join(',')},${0.25 + 0.6 * light})`;
    ctx.beginPath();
    for (const [dx, dy, r] of [[-1.5, 0.12, 0.5], [-0.8, -0.18, 0.72], [0.1, -0.34, 0.9], [0.95, -0.06, 0.66], [1.6, 0.16, 0.42]]) { ctx.moveTo(cx + dx * s + r * s, cy + dy * s); ctx.arc(cx + dx * s, cy + dy * s, r * s, 0, 7); }
    ctx.rect(cx - 1.55 * s, cy + 0.05 * s, 3.2 * s, 0.5 * s); ctx.fill();
  };
  cloud(x + w * 0.27, y + h * 0.33, w * 0.062); cloud(x + w * 0.76, y + h * 0.20, w * 0.050);
  // hills, a house and a coconut tree
  const land = (c, pts) => { ctx.fillStyle = css(c, mix(0.13, 1, light)); ctx.beginPath(); ctx.moveTo(x, y + h); pts.forEach(([px, py], i) => (i ? ctx.quadraticCurveTo(x + pts[i][2] * w, y + pts[i][3] * h, x + px * w, y + py * h) : ctx.lineTo(x + px * w, y + py * h))); ctx.lineTo(x + w, y + h); ctx.fill(); };
  land([104, 146, 140], [[0, 0.76], [0.55, 0.78, 0.25, 0.58], [1, 0.72, 0.80, 0.66]]);
  land([92, 152, 84], [[0, 0.86], [0.5, 0.82, 0.25, 0.78], [1, 0.84, 0.75, 0.86]]);
  const k = mix(0.16, 1, light), hx = x + w * 0.62, hy = y + h * 0.90, u = w * 0.012;
  ctx.fillStyle = css([236, 222, 196], k); ctx.fillRect(hx, hy - 9 * u, 17 * u, 9 * u);
  ctx.fillStyle = css([186, 84, 56], k); ctx.beginPath(); ctx.moveTo(hx - 2 * u, hy - 9 * u); ctx.lineTo(hx + 3 * u, hy - 15 * u); ctx.lineTo(hx + 14 * u, hy - 15 * u); ctx.lineTo(hx + 19 * u, hy - 9 * u); ctx.fill();
  ctx.fillStyle = css([120, 82, 52], k); ctx.fillRect(hx + 10.5 * u, hy - 6 * u, 3 * u, 6 * u);
  ctx.fillStyle = light < 0.45 ? '#ffd36b' : css([110, 150, 170], k); ctx.fillRect(hx + 3 * u, hy - 6.4 * u, 4 * u, 3.2 * u); // a lamp is on when it is dark
  const tx = x + w * 0.20, ty = y + h * 0.92, crown = [tx + 3 * u, ty - 30 * u];
  ctx.strokeStyle = css([126, 98, 68], k); ctx.lineWidth = 1.7 * u; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx - 1.5 * u, ty - 16 * u, ...crown); ctx.stroke();
  ctx.strokeStyle = css([54, 120, 58], k); ctx.lineWidth = 1.5 * u;
  for (const a of [-2.9, -2.35, -1.7, -1.15, -0.55, 0.1, 3.3]) {
    const ex = crown[0] + Math.cos(a) * 12 * u, ey = crown[1] + Math.sin(a) * 8 * u + 4.5 * u;
    ctx.beginPath(); ctx.moveTo(...crown); ctx.quadraticCurveTo(crown[0] + Math.cos(a) * 7 * u, crown[1] + Math.sin(a) * 9 * u - 1.5 * u, ex, ey); ctx.stroke();
  }
  land([70, 128, 66], [[0, 0.93], [0.5, 0.91, 0.25, 0.90], [1, 0.93, 0.75, 0.92]]);
  ctx.restore();
}
