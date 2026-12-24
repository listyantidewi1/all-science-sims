/**
 * The particle lens: a model of what lies too deep for the eye. Water particles (small, round), particles of the thing
 * (sugar six-sided, salt square) locked together in the piece or loose between the water. Sizes, numbers and speeds are
 * not to scale. All places are in a circle with radius 1, y upwards.
 */
const WATER_R = 0.085, FLOOR = -0.36;
const KIND = {
  sugar: { r: 0.135, color: '#fff3d6', edge: '#c98a1b', shape: 6 },
  salt: { r: 0.1, color: '#f4f4ff', edge: '#7c6bd6', shape: 4 },
  sand: { r: 0.1, color: '#b98549', edge: '#6b431b', shape: 0 },
  flour: { r: 0.1, color: '#ead9b0', edge: '#a3884c', shape: 0 },
  oil: { r: 0.14, color: '#f5c02c', edge: '#9a6b00', shape: 0 },
};

export function createLens() {
  let family = 'sugar', list = [], full = 0, turn = 0;
  const water = (x, y, alpha = 1) => ({ kind: 'w', r: WATER_R, x, y, vx: 0, vy: 0, alpha, out: false });
  const count = (kind) => list.filter((p) => p.kind === kind && !p.out).length;

  function piece() {
    const { r } = KIND[family], step = family === 'sugar' || family === 'salt' ? 2 : 1.8, out = [];
    for (let row = 0; row < 8; row++) {
      const y = -1 + r * 1.15 + row * r * step * (family === 'salt' ? 1 : 0.88);
      if (y + r > FLOOR) break;
      for (let i = -9; i <= 9; i++) {
        const x = (i + (row % 2 && family !== 'salt' ? 0.5 : 0)) * r * step;
        if (Math.hypot(x, y) < 1 + r * 0.3) out.push({ kind: 'x', r, x, y, vx: 0, vy: 0, alpha: 1, out: false });
      }
    }
    return out.sort((a, b) => a.y - b.y || Math.abs(a.x) - Math.abs(b.x));
  }

  function fresh(name) {
    family = name;
    list = [];
    full = 0;
    for (let i = 0; i < 86; i++) { const a = i * 2.4, d = Math.sqrt((i + 0.5) / 86) * 0.9; list.push(water(Math.cos(a) * d, Math.sin(a) * d)); }
    for (let i = 0; i < 80; i++) move(0.03, 1);
  }

  /** A portion goes in: the piece takes the place of the water at the bottom; oil comes to the top. */
  function drop() {
    if (family === 'oil') {
      if (count('o')) return;
      list = list.filter((p) => p.y < 0.12);
      const { r } = KIND.oil;
      for (let row = 0; row < 4; row++) for (let i = -4; i <= 4; i++) { const x = (i + (row % 2) / 2) * r * 2.05, y = 0.24 + row * r * 1.85; if (Math.hypot(x, y) < 0.88) list.push({ kind: 'o', r, x, y, vx: 0, vy: 0, alpha: 1, out: false }); }
      return;
    }
    const have = piece();
    full = have.length;
    list = list.filter((p) => p.kind !== 'x' && (p.y > FLOOR + 0.02 || p.kind === 's')).concat(have);
    for (const p of list) if (p.kind === 's') p.y = Math.max(p.y, FLOOR + 0.2);
  }

  function move(dt, speed) {
    const free = list.filter((p) => p.kind !== 'x'), loose = free.filter((p) => p.kind === 's'), low = free.length < list.length ? FLOOR + 0.12 : -1;
    // Loose particles end up spread evenly through all the water, not in a crowd where the piece was.
    turn += dt * 0.16 * speed;
    loose.forEach((p, i) => {
      const a = i * 2.4 + turn, d = 0.84 * Math.sqrt((i + 0.55) / loose.length), hx = Math.cos(a) * d, hy = Math.sin(a) * d;
      p.vx += (hx - p.x) * 9 * dt;
      p.vy += ((low > -1 ? low + ((hy + 0.84) / 1.68) * (0.84 - low) : hy) - p.y) * 9 * dt;
    });
    for (const p of free) {
      p.vx += (Math.random() - 0.5) * 26 * speed * dt;
      p.vy += (Math.random() - 0.5) * 26 * speed * dt + (p.kind === 'o' ? 0.5 : 0) * dt;
      const v = Math.hypot(p.vx, p.vy) || 1, want = 0.42 * speed * (p.kind === 'w' ? 1 : 0.7);
      p.vx *= 1 + (want / v - 1) * Math.min(1, dt * 6);
      p.vy *= 1 + (want / v - 1) * Math.min(1, dt * 6);
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j], x = b.x - a.x, y = b.y - a.y, min = (a.r + b.r) * 0.98, d2 = x * x + y * y;
      if (d2 >= min * min || (a.kind === 'x' && b.kind === 'x')) continue;
      const d = Math.sqrt(d2) || 0.001, push = (min - d) * (a.kind === 'x' || b.kind === 'x' ? 0.9 : 0.45), nx = x / d, ny = y / d;
      if (a.kind !== 'x') { a.x -= nx * push; a.y -= ny * push; }
      if (b.kind !== 'x') { b.x += nx * push; b.y += ny * push; }
      const hit = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
      if (hit < 0) { a.vx += hit * nx; a.vy += hit * ny; b.vx -= hit * nx; b.vy -= hit * ny; }
    }
    for (const p of free) {
      const d = Math.hypot(p.x, p.y), most = 1 - p.r * 0.4;
      if (d > most) { p.x *= most / d; p.y *= most / d; const out = (p.vx * p.x + p.vy * p.y) / most; if (out > 0) { p.vx -= (2 * out * p.x) / most; p.vy -= (2 * out * p.y) / most; } }
      if (p.kind === 'w' && family === 'oil' && count('o') && p.y > 0.12) p.y -= dt * 0.8;
    }
  }

  return {
    fresh,
    drop,
    /** share: how much of all that went in is still solid (0–1). thick: how full the water is, 1 = sugar at 20 °C. */
    step(dt, { share, thick, speed }) {
      if (family === 'sugar' || family === 'salt') {
        const solid = share > 0 ? Math.max(1, Math.round(full * share)) : 0, loose = thick > 0 ? Math.min(26, Math.round((share > 0 ? 3 : full) + 12 * thick)) : 0;
        const inPiece = list.filter((p) => p.kind === 'x');
        for (let n = inPiece.length; n > solid; n--) { const p = inPiece[n - 1]; Object.assign(p, { kind: 's', vy: 0.6, vx: (Math.random() - 0.5) * 0.8, born: 0 }); }
        if (inPiece.length < solid && full) { const missing = piece().slice(inPiece.length, solid); list = list.concat(missing.map((p) => ({ ...p, alpha: 0 }))); }
        const s = list.filter((p) => p.kind === 's' && !p.out);
        for (const p of s) p.born = (p.born ?? 9) + dt;
        // None of them disappears in the middle of the picture: when it gets crowded, one swims out over the edge.
        const leaving = s.find((p) => p.born > 2.5 && Math.hypot(p.x, p.y) > 0.8);
        if (s.length > 26 && leaving) leaving.out = true;
        if (s.length < loose && !inPiece.length) { const a = Math.random() * 6.28; list.push({ kind: 's', r: KIND[family].r, x: Math.cos(a) * 0.9, y: Math.sin(a) * 0.9, vx: 0, vy: 0, alpha: 0, out: false }); }
      }
      let room = 0.62;
      for (const p of list) if (p.kind !== 'w') room -= p.r * p.r;
      const want = Math.round(room / (WATER_R * WATER_R)), have = count('w');
      if (have < want && Math.random() < 0.5) { const a = family === 'oil' ? 3.6 + Math.random() * 2.2 : count('x') ? Math.random() * 3.5 - 0.18 : Math.random() * 6.28; list.push(water(Math.cos(a) * 0.94, Math.sin(a) * 0.94, 0)); }
      if (have > want) { const p = list.find((q) => q.kind === 'w' && !q.out); if (p) p.out = true; }
      for (const p of list) p.alpha = Math.max(0, Math.min(1, p.alpha + (p.out ? -dt : dt) * 2.5));
      list = list.filter((p) => !p.out || p.alpha > 0);
      move(dt, speed);
    },
    has: () => list.some((p) => p.kind !== 'w'),
    colors: () => KIND[family],

    draw(ctx, cx, cy, R) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = '#0d2536';
      ctx.fill();
      ctx.clip();
      const k = KIND[family];
      for (const p of list) {
        ctx.globalAlpha = p.alpha;
        token(ctx, p.kind === 'w' ? null : k, cx + p.x * R, cy - p.y * R, p.r * R * 0.96);
      }
      ctx.restore();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#e8eef2';
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(20,40,55,0.6)';
      ctx.beginPath();
      ctx.arc(cx, cy, R + 2.5, 0, Math.PI * 2);
      ctx.stroke();
    },
    token: (ctx, what, x, y, r) => token(ctx, what === 'water' ? null : KIND[family], x, y, r),
  };
}

function token(ctx, k, x, y, r) {
  ctx.beginPath();
  if (!k?.shape) ctx.arc(x, y, r, 0, Math.PI * 2);
  else if (k.shape === 4) ctx.rect(x - r * 0.86, y - r * 0.86, r * 1.72, r * 1.72);
  else for (let i = 0; i < 6; i++) ctx.lineTo(x + Math.cos((i * Math.PI) / 3 + 0.52) * r * 1.06, y + Math.sin((i * Math.PI) / 3 + 0.52) * r * 1.06);
  ctx.closePath();
  ctx.fillStyle = k ? k.color : '#3f9fdc';
  ctx.fill();
  ctx.lineWidth = Math.max(0.8, r * 0.18);
  ctx.strokeStyle = k ? k.edge : '#1f6da3';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.32, r * 0.24, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.fill();
}
