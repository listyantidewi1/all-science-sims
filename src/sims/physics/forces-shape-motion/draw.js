/** Drawing for the sim "Push, Pull, Squash": arrows, rulers, the spring and the rolling ball. All sizes in canvas units. */
export const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
export const FORCE = '#3730a3', MOVE = '#15803d';

export function tag(ctx, word, x, y, size, color, back, W) {
  ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center';
  const w = ctx.measureText(word).width + 12, at = Math.max(w / 2 + 3, Math.min(W - w / 2 - 3, x));
  ctx.fillStyle = back; ctx.beginPath(); ctx.roundRect(at - w / 2, y - size * 0.75, w, size * 1.5, 5); ctx.fill();
  ctx.fillStyle = color; ctx.fillText(word, at, y + size * 0.36);
}

export function arrow(ctx, x0, y0, x1, y1, color, w) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  if (len < 2) return;
  const head = Math.min(len * 0.7, w * 2.6);
  ctx.save(); ctx.translate(x0, y0); ctx.rotate(Math.atan2(y1 - y0, x1 - x0));
  ctx.beginPath(); ctx.moveTo(0, -w / 2); ctx.lineTo(len - head, -w / 2); ctx.lineTo(len - head, -w * 1.45); ctx.lineTo(len, 0); ctx.lineTo(len - head, w * 1.45); ctx.lineTo(len - head, w / 2); ctx.lineTo(0, w / 2); ctx.closePath();
  ctx.lineJoin = 'round'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = color; ctx.fill();
  ctx.restore();
}

/** A soft round shadow. */
export function shadow(ctx, x, y, rx, ry, dark) {
  if (rx <= 0 || ry <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(rx, ry);
  const g = ctx.createRadialGradient(0, 0, 0.3, 0, 0, 1);
  g.addColorStop(0, `rgba(34,16,4,${dark})`); g.addColorStop(1, 'rgba(34,16,4,0)');
  ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore();
}

/**
 * A steel ruler in mm. It starts at (x, y) and runs `up` or to the right; s is the size of 1 mm, `long` its length in mm,
 * `w` its width, `more` the piece after the last line, with the word “mm”.
 */
export function ruler(ctx, x, y, s, long, w, up, more = 19) {
  const L = long * s + more, size = Math.max(10.5, Math.min(13, s * 4.6));
  ctx.save();
  ctx.fillStyle = 'rgba(30,18,8,0.28)';
  if (up) ctx.fillRect(x + 3, y - L + 3, w, L - 3); else ctx.fillRect(x + 2, y + 3, L, w);
  const steel = up ? ctx.createLinearGradient(x, 0, x + w, 0) : ctx.createLinearGradient(0, y, 0, y + w);
  for (const [at, c] of [[0, '#f8fafc'], [0.3, '#dfe4ea'], [0.62, '#eef1f5'], [1, '#bcc4ce']]) steel.addColorStop(at, c);
  ctx.fillStyle = steel; ctx.strokeStyle = '#7b8694'; ctx.lineWidth = 1;
  ctx.beginPath(); if (up) ctx.rect(x, y - L, w, L); else ctx.rect(x, y, L, w); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#0f172a'; ctx.font = `600 ${size}px ${FONT}`; ctx.textAlign = 'center';
  for (let n = 0; n <= long; n++) {
    const ten = n % 10 === 0, len = w * (ten ? 0.36 : n % 5 === 0 ? 0.26 : 0.16), thick = ten ? 1.5 : s < 1.8 ? 0.6 : 0.9;
    if (s < 1.8 && n % 2 && n % 5) continue;
    if (up) ctx.fillRect(x + w - len, y - n * s - thick / 2, len, thick); else ctx.fillRect(x + n * s - thick / 2, y, thick, len);
    if (!ten || (!up && s < 1.8 && n % 20)) continue;
    if (up) { if (n) ctx.fillText(String(n), x + w * 0.33, y - n * s + size * 0.36); } else if (n) ctx.fillText(String(n), x + n * s, y + w - 3);
  }
  ctx.textAlign = up ? 'center' : 'right'; ctx.fillText('mm', up ? x + w / 2 : x + L - 2, up ? y - L + size : y + w - 3);
  ctx.restore();
}

/**
 * A coil spring that lies along x, from x0 to x1 (its two hooks included), around the line y. s is the size of 1 mm.
 * The wire is drawn half a turn at a time: first the far halves, then the near ones, each lighter at the top.
 */
export function spring(ctx, x0, x1, y, s, light = 1) {
  const R = 9 * s, wire = Math.max(2, 2.3 * s), hook = 10.5 * s, turns = 17, a = x0 + hook, b = x1 - hook, step = (b - a) / turns, lean = Math.min(step * 0.5, R);
  const steel = (list) => { const g = ctx.createLinearGradient(0, y - R - wire / 2, 0, y + R + wire / 2); list.forEach(([at, v]) => g.addColorStop(at, `rgb(${Math.round(v * light)} ${Math.round((v + 3) * light)} ${Math.round((v + 9) * light)})`)); return g; };
  const far = steel([[0, 92], [0.3, 70], [0.75, 54], [1, 96]]), near = steel([[0, 236], [0.16, 250], [0.42, 158], [0.8, 92], [1, 150]]), edge = '#262b33';
  const half = (i, front) => {
    const x = a + i * step + (front ? step / 2 : 0);
    ctx.beginPath(); ctx.moveTo(x, front ? y + R : y - R); ctx.bezierCurveTo(x + lean * 0.35, y + (front ? R : -R) * 0.55, x + step / 2 - lean * 0.35, y - (front ? R : -R) * 0.55, x + step / 2, front ? y - R : y + R);
  };
  const line = (color, w) => { ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke(); };
  ctx.save(); ctx.lineCap = 'round';
  const loop = (from, dir) => { // the wire runs from the coil to the middle line and ends in a ring
    ctx.beginPath(); ctx.moveTo(from, dir > 0 ? y - R : y + R); ctx.quadraticCurveTo(from + dir * 1.6 * s, y, from + dir * 2.6 * s, y);
    ctx.arc(from + dir * 6.4 * s, y, 3.8 * s, dir > 0 ? Math.PI : 0, dir > 0 ? Math.PI * 2.75 : Math.PI * 1.75, false);
  };
  for (let i = 0; i < turns; i++) { half(i, false); line(edge, wire + 1); half(i, false); line(far, wire); }
  loop(a, -1); line(edge, wire + 1); loop(a, -1); line(near, wire);
  loop(b, 1); line(edge, wire + 1); loop(b, 1); line(near, wire);
  for (let i = 0; i < turns; i++) { half(i, true); line(edge, wire + 1.2); half(i, true); line(near, wire); }
  ctx.restore();
}

/** A tennis ball seen from above that really rolls: every point of it is turned with the ball. */
export function rollingBall() {
  const NU = 192, NV = 96, map = new Uint8Array(NU * NV), seam = [];
  for (let i = 0; i < 240; i++) { const t = (i / 240) * 2 * Math.PI, p = [0.75 * Math.cos(t) + 0.25 * Math.cos(3 * t), 0.75 * Math.sin(t) - 0.25 * Math.sin(3 * t), 2 * Math.sqrt(0.1875) * Math.sin(2 * t)]; seam.push(p); }
  for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) {
    const th = ((v + 0.5) / NV) * Math.PI, ph = ((u + 0.5) / NU) * 2 * Math.PI, x = Math.sin(th) * Math.cos(ph), y = Math.sin(th) * Math.sin(ph), z = Math.cos(th);
    let best = -1; for (const p of seam) { const d = p[0] * x + p[1] * y + p[2] * z; if (d > best) best = d; }
    map[v * NU + u] = Math.min(255, Math.acos(Math.min(1, best)) * 500);
  }
  let M = [0.52, -0.62, 0.59, 0.78, 0.62, -0.04, -0.34, 0.48, 0.81]; // screen → ball
  const canvas = document.createElement('canvas');
  let size = 0, img = null, turned = true;
  return {
    roll(dx, dy, r) {
      const d = Math.hypot(dx, dy); if (d < 1e-6) return;
      const ax = -dy / d, ay = dx / d, c = Math.cos(d / r), s = -Math.sin(d / r), k = 1 - c; // the way back: from the screen now to the ball
      const R = [c + ax * ax * k, ax * ay * k, ay * s, ax * ay * k, c + ay * ay * k, -ax * s, -ay * s, ax * s, c], N = new Array(9);
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) N[i * 3 + j] = M[i * 3] * R[j] + M[i * 3 + 1] * R[3 + j] + M[i * 3 + 2] * R[6 + j];
      M = N; turned = true;
    },
    draw(ctx, x, y, r) {
      const dpr = Math.min(2, window.devicePixelRatio || 1), now = Math.ceil((2 * r + 3) * dpr);
      if (now !== size) { size = now; canvas.width = canvas.height = size; img = canvas.getContext('2d').createImageData(size, size); turned = true; }
      if (turned) {
        turned = false;
        const px = r * dpr, mid = size / 2, d = img.data;
        for (let j = 0, k = 0; j < size; j++) for (let i = 0; i < size; i++, k += 4) {
          const nx = (i + 0.5 - mid) / px, ny = (j + 0.5 - mid) / px, q = nx * nx + ny * ny, far = Math.sqrt(q);
          if (far > 1 + 1.2 / px) { d[k + 3] = 0; continue; }
          const nz = Math.sqrt(Math.max(0, 1 - q));
          const bx = M[0] * nx + M[1] * ny + M[2] * nz, by = M[3] * nx + M[4] * ny + M[5] * nz, bz = M[6] * nx + M[7] * ny + M[8] * nz;
          const v = Math.min(NV - 1, (Math.acos(Math.max(-1, Math.min(1, bz))) / Math.PI) * NV | 0), u = (((Math.atan2(by, bx) / (2 * Math.PI) + 1) % 1) * NU) | 0, near = map[v * NU + u];
          const white = Math.max(0, Math.min(1, (42 - near) / 8)), dent = near > 34 && near < 62 ? 0.90 : 1;
          const fluff = 1 + (((Math.sin((v * 78.2 + u * 12.9) * 1.37) * 43758.5) % 1) * 0.09);
          const light = (0.50 + 0.62 * Math.max(0, -0.38 * nx - 0.46 * ny + 0.80 * nz)) * dent * fluff;
          d[k] = Math.min(255, (205 + 30 * white) * light); d[k + 1] = Math.min(255, (226 + 6 * white) * light); d[k + 2] = Math.min(255, (52 + 168 * white) * light);
          d[k + 3] = 255 * Math.max(0, Math.min(1, (1 - far) * px + 0.6));
        }
        canvas.getContext('2d').putImageData(img, 0, 0);
      }
      ctx.drawImage(canvas, x - size / dpr / 2, y - size / dpr / 2, size / dpr, size / dpr);
    },
  };
}
