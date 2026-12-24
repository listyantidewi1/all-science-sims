// The measuring tools: a see-through ruler that reads from 0 to 100 mm, and a strip of paper that has the grey of tile A all over.
import { GREY } from './figures.js';

export const RULER = { long: 110, high: 15, before: 5 };
export const STRIP = { long: 42, high: 3.8 };

/** Keeps a tool on the sheet; the place of the ruler is its 0 mark, that of the strip its middle. */
export function keep(which, s, [x, y]) {
  return which === 'checker'
    ? [Math.max(12, Math.min(s.w - 12, x)), Math.max(5, Math.min(s.h - 5, y))]
    : [Math.max(-40, Math.min(s.w - 12, x)), Math.max(2, Math.min(s.h - RULER.high + 3, y))];
}
export const startOf = (which, s) => (which === 'checker' ? [s.small ? 32 : 45, s.h * 0.14] : [(s.w - 100) / 2, which === 'ponzo' ? 0.52 * s.h : which === 'hering' ? s.h / 2 - 6 : s.h - RULER.high - 1]);

export function drawRuler(ctx, s, p, [px, py]) {
  const x = p.snap(px), y = p.snap(py), { long, high, before } = RULER;
  ctx.save();
  ctx.shadowColor = 'rgba(15,23,42,0.35)';
  ctx.shadowBlur = 5 * s.dpr;
  ctx.shadowOffsetY = 1.5 * s.dpr;
  ctx.fillStyle = 'rgba(255,214,92,0.62)';
  ctx.beginPath();
  ctx.roundRect(x - before, y, long, high, [0.4, 0.4, 1.6, 1.6]);
  ctx.fill();
  ctx.restore();
  const g = ctx.createLinearGradient(0, y, 0, y + high);
  g.addColorStop(0, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.05)');
  g.addColorStop(1, 'rgba(120,80,0,0.18)');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.lineWidth = 1 / s.k;
  ctx.strokeStyle = 'rgba(90,60,0,0.75)';
  ctx.stroke();
  const one = 1 / p.px;
  for (let i = 0; i <= 100; i++) {
    const long10 = i % 10 === 0, l = long10 ? 5 : i % 5 === 0 ? 3.8 : 2.4, w = Math.max(1, Math.round((long10 ? 1.4 : 0.9) * s.dpr)) * one;
    ctx.fillStyle = '#2b1d00';
    ctx.fillRect(p.snap(x + i) - Math.floor((w / one) / 2) * one, y, w, l); // the middle of the mark is the number
  }
  for (let i = 0; i <= 100; i += 10) p.text(String(i), x + i, y + 9.4, { size: 12, color: '#2b1d00', weight: 600 });
  p.text('mm', x + 50, y + 13.6, { size: 11, color: '#2b1d00', weight: 600 });
}

const angle = (A, B) => Math.atan2(B[1] - A[1], B[0] - A[0]);
export function drawStrip(ctx, s, p, [x, y], { A, B }) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle(A, B));
  ctx.fillStyle = `rgb(${GREY},${GREY},${GREY})`;
  ctx.fillRect(-STRIP.long / 2, -STRIP.high / 2, STRIP.long, STRIP.high);
  ctx.restore();
}
/** The strip lies on both tiles when its middle is halfway between them; near that place it slips into it. */
export function settle([x, y], { A, B }) {
  const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
  return Math.hypot(x - m[0], y - m[1]) < 2.5 ? m : [x, y];
}
export const joined = ([x, y], { A, B }) => Math.hypot(x - (A[0] + B[0]) / 2, y - (A[1] + B[1]) / 2) < 2;
export function overTool(which, s, [x, y], [tx, ty], spots) {
  if (which !== 'checker') return x > tx - RULER.before - 1 && x < tx - RULER.before + RULER.long + 1 && y > ty - 1 && y < ty + RULER.high + 1;
  const a = -angle(spots.A, spots.B), dx = x - tx, dy = y - ty, u = dx * Math.cos(a) - dy * Math.sin(a), w = dx * Math.sin(a) + dy * Math.cos(a);
  return Math.abs(u) < STRIP.long / 2 + 1 && Math.abs(w) < STRIP.high / 2 + 2.5;
}
