/**
 * A clear plastic half-circle protractor, as in a school pencil case. Its middle mark is at 0,0 and the zero line runs
 * through it; the round side is up. Outer row of numbers: 0 on the left. Inner row: 0 on the right. R: radius in px.
 */
const DEG = Math.PI / 180;
const INK = '#1c2530', INNER = '#a3182b';
export const EDGE = 0.085; // the plastic goes on a little below the zero line

function outline(ctx, R) {
  const e = EDGE * R, c = 0.05 * R;
  ctx.moveTo(-R, 0);
  ctx.arc(0, 0, R, Math.PI, 0);
  ctx.lineTo(R, e - c);
  ctx.quadraticCurveTo(R, e, R - c, e);
  ctx.lineTo(-R + c, e);
  ctx.quadraticCurveTo(-R, e, -R, e - c);
  ctx.closePath();
}
/** The open window in the middle. */
function window_(ctx, R) {
  const r = 0.59 * R, low = -0.1 * R, a = Math.asin(0.1 / 0.59), c = 0.04 * R;
  ctx.moveTo(-r * Math.cos(a) + c, low);
  ctx.lineTo(r * Math.cos(a) - c, low);
  ctx.quadraticCurveTo(r * Math.cos(a), low, r * Math.cos(a + 0.08), -r * Math.sin(a + 0.08));
  ctx.arc(0, 0, r, -a - 0.08, -Math.PI + a + 0.08, true);
  ctx.quadraticCurveTo(-r * Math.cos(a), low, -r * Math.cos(a) + c, low);
  ctx.closePath();
}

/** turn: degrees, counter-clockwise. fits(x, y, size): is there room for a number here? One that would be cut in half is left out. The light comes from the upper left of the desk, however the protractor lies. */
export function drawProtractor(ctx, x, y, R, turn, fits = () => true) {
  const ratio = window.devicePixelRatio || 1;
  ctx.save();
  // its shadow on the paper: drawn by a copy far outside of the picture
  ctx.save();
  ctx.translate(x - 4000, y);
  ctx.rotate(-turn * DEG);
  ctx.shadowColor = 'rgba(38,28,16,0.24)';
  ctx.shadowBlur = 0.035 * R * ratio;
  const zoom = ctx.getTransform(), scale = Math.hypot(zoom.a, zoom.b);
  ctx.shadowOffsetX = 4000 * scale + 0.014 * R * scale;
  ctx.shadowOffsetY = 0.022 * R * scale;
  ctx.fillStyle = '#000';
  ctx.beginPath();
  outline(ctx, R);
  window_(ctx, R);
  ctx.fill('evenodd');
  ctx.restore();

  ctx.translate(x, y);
  ctx.rotate(-turn * DEG);
  const lx = Math.cos((125 - turn) * DEG), ly = -Math.sin((125 - turn) * DEG); // towards the light, seen from the protractor
  const body = ctx.createLinearGradient(lx * R, ly * R, -lx * R, -ly * R);
  body.addColorStop(0, 'rgba(238,248,252,0.62)');
  body.addColorStop(0.45, 'rgba(214,234,242,0.46)');
  body.addColorStop(1, 'rgba(188,216,228,0.54)');
  ctx.beginPath();
  outline(ctx, R);
  window_(ctx, R);
  ctx.fillStyle = body;
  ctx.fill('evenodd');
  // the thick edges catch the light on one side and are dark on the other
  const edge = (path, flip) => {
    const g = ctx.createLinearGradient(lx * R * flip, ly * R * flip, -lx * R * flip, -ly * R * flip);
    g.addColorStop(0, 'rgba(255,255,255,0.98)');
    g.addColorStop(0.5, 'rgba(150,186,202,0.75)');
    g.addColorStop(1, 'rgba(70,112,132,0.85)');
    ctx.strokeStyle = g;
    ctx.lineWidth = Math.max(1.5, 0.013 * R);
    ctx.beginPath();
    path(ctx, R);
    ctx.stroke();
  };
  edge(outline, 1);
  edge(window_, -1);

  // marks: every degree, longer at 5 and at 10
  for (const [size, wide, every, skip] of [[0.045, 0.0042, 1, 5], [0.07, 0.0055, 5, 10], [0.1, 0.0075, 10, 0]]) {
    ctx.beginPath();
    for (let d = 0; d <= 180; d += every) {
      if (skip && d % skip === 0) continue;
      const c = Math.cos(d * DEG), s = -Math.sin(d * DEG);
      ctx.moveTo(c * R * 0.985, s * R * 0.985);
      ctx.lineTo(c * R * (0.985 - size), s * R * (0.985 - size));
    }
    ctx.lineWidth = Math.max(0.7, wide * R);
    ctx.strokeStyle = INK;
    ctx.stroke();
  }
  ctx.lineWidth = Math.max(0.6, 0.004 * R);
  ctx.strokeStyle = 'rgba(28,37,48,0.45)';
  ctx.beginPath();
  ctx.arc(0, 0, 0.785 * R, Math.PI, 0);
  ctx.stroke();
  const size = Math.max(10, 0.063 * R);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let d = 0; d <= 180; d += 10) {
    const c = Math.cos((d + turn) * DEG), q = -Math.sin((d + turn) * DEG);
    ctx.save();
    ctx.font = `600 ${size}px system-ui, -apple-system, Roboto, sans-serif`;
    const end = d === 0 ? 1 : d === 180 ? -1 : 0;
    if (!end) ctx.rotate((90 - d) * DEG);
    for (const [text, r, ink] of [[180 - d, 0.838 * R, INK], [d, 0.732 * R, INNER]]) {
      if (!fits(x + c * r, y + q * r, size)) continue;
      ctx.fillStyle = ink;
      if (end) { ctx.fillText(String(text), end * r, -0.036 * R, 0.1 * R); continue; } // above the zero line: there an arm would strike the 0 through
      ctx.fillText(String(text), 0, -r, 10 * DEG * r * 0.82); // a gap must stay between 160, 170 and 180
    }
    ctx.restore();
  }
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  // zero line and middle mark
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1, 0.007 * R);
  ctx.beginPath();
  ctx.moveTo(-0.62 * R, 0);
  ctx.lineTo(-0.035 * R, 0);
  ctx.moveTo(0.035 * R, 0);
  ctx.lineTo(0.62 * R, 0);
  ctx.moveTo(0, -0.035 * R);
  ctx.lineTo(0, -0.095 * R);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, 0.035 * R, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

/** Is this place on the plastic (or in its window)? */
export function onProtractor(px, py, x, y, R, turn) {
  const a = turn * DEG, dx = px - x, dy = py - y;
  const u = dx * Math.cos(a) - dy * Math.sin(a), v = -(dx * Math.sin(a) + dy * Math.cos(a)); // u along the zero line, v towards the round side
  return v > -EDGE * R && u * u + Math.max(0, v) ** 2 < R * R;
}
