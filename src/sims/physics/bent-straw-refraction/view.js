/**
 * What an eye sees, calculated ray by ray. Every point of the picture is followed backwards from the eye: straight through
 * the air, bent by Snell's law where it enters or leaves the water, until it meets something. Nothing is moved by hand.
 *
 * Lengths in cm. z = 0 is the table; x points towards the eye, y to the right in the picture.
 * One simplification: the glass wall is taken as very thin. It tints and mirrors a little, but it does not bend the light.
 */
export const N = 1.33;
export const GLASS = { floor: 0.7, top: 10.7, r0: 3.75, slope: 0.07 }; // radius r0 at z = 0, growing by `slope` for each cm
export const BOWL = { floor: 0.5, top: 6.5, r0: 3.6, slope: 0.5 };
export const STRAW = { tip: [-2.3, -1.7, 0.95], end: [1.9, 6.4, 15.4], r: 0.36 };
export const COIN = { x: -0.6, r: 1.35, h: 0.24 }; // the aluminium coin of 500 rupiah: 27 mm wide
export const EYE = { far: 34, look: 5.6 }; // how far the eye is from the point it looks at, and how high that point is

export const eyeAt = (deg, look = EYE.look) => { const a = (deg * Math.PI) / 180; return [EYE.far * Math.sin(a), 0, look + EYE.far * Math.cos(a)]; };
export const radius = (vessel, z) => vessel.r0 + vessel.slope * z;

/**
 * The way of the light from a point P under water to the eye E: where it leaves the surface (z = zw) and the two angles
 * from the vertical. Found by halving, because Snell's law gives no simple formula for two fixed ends.
 */
export function path(P, E, zw) {
  const dx = E[0] - P[0], dy = E[1] - P[1], far = Math.hypot(dx, dy), down = zw - P[2], up = E[2] - zw;
  if (down <= 0) { const a = Math.atan2(far, E[2] - P[2]); return { S: [...P], air: a, water: a, seen: P[2], out: 0 }; }
  let lo = 0, hi = far;
  for (let i = 0; i < 60; i++) { const s = (lo + hi) / 2, sinW = s / Math.hypot(s, down), sinA = (far - s) / Math.hypot(far - s, up); if (N * sinW < sinA) lo = s; else hi = s; }
  const s = (lo + hi) / 2, k = far ? s / far : 0, water = Math.atan2(s, down), air = Math.asin(Math.min(1, N * Math.sin(water)));
  return { S: [P[0] + dx * k, P[1] + dy * k, zw], air, water, out: s, seen: zw - (s > 1e-6 ? s / Math.tan(air) : down / N) }; // `seen`: height at which P seems to be, straight above P
}

// ---- Textures, made once: wood for the table
const TEX = 512;
function noise(seed) {
  const g = new Float32Array(65536);
  let s = seed;
  for (let i = 0; i < 65536; i++) { s = (s * 1664525 + 1013904223) >>> 0; g[i] = s / 4294967296; }
  return (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), q = (m, n) => g[((n & 255) << 8) | (m & 255)]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; };
}
let wood = null;
/** Planks along y, 40 cm × 40 cm, repeated. */
function makeWood() {
  wood = new Float32Array(TEX * TEX * 3);
  const n = noise(7);
  for (let j = 0; j < TEX; j++) for (let i = 0; i < TEX; i++) {
    const x = (i / TEX) * 40, y = (j / TEX) * 40, plank = Math.floor(x / 10), u = x - plank * 10, sh = n(plank * 7.3 + 40, 3.1);
    const bend = n(plank * 13 + u * 0.35, y * 0.1) * 5, ring = 0.5 + 0.5 * Math.sin((u + bend) * 5.2 + plank * 4), fine = n(plank * 31 + u * 9, y * 0.55), grain = n(plank * 17 + u * 26, y * 1.6);
    let t = 0.34 * ring * (0.4 + 0.6 * n(u * 0.5 + 9, y * 0.13)) + 0.42 * fine + 0.24 * grain;
    const gap = Math.min(u, 10 - u) < 0.07 ? 0.42 : Math.min(u, 10 - u) < 0.16 ? 0.8 : 1, k = (j * TEX + i) * 3, m = (0.84 + 0.28 * sh) * gap;
    t = t * 1.15 - 0.05;
    wood[k] = (0.62 - 0.27 * t) * m; wood[k + 1] = (0.405 - 0.215 * t) * m; wood[k + 2] = (0.225 - 0.145 * t) * m;
  }
}

const smooth = (a, b, v) => { const t = v <= a ? 0 : v >= b ? 1 : (v - a) / (b - a); return t * t * (3 - 2 * t); };
const L = (() => { const v = [-0.52, -0.50, 0.78], l = Math.hypot(...v); return v.map((q) => q / l); })(); // towards the window
const LW = (() => { const s = 1 / N, h = Math.hypot(L[0], L[1]) * s; return [L[0] * s, L[1] * s, Math.sqrt(1 - h * h)]; })(); // the same light under water

/** The room as a mirror sees it: a bright window behind on the left, a pale ceiling, darker below. `soft`: a wide glow without the bars of the window, for water and enamel, where sharp edges look like a fault in the picture. */
let er = 0, eg = 0, eb = 0;
function room(x, y, z, soft = false) {
  const up = smooth(-0.3, 0.9, z), a = y / (Math.abs(x) + 1e-6), b = z / (Math.abs(x) + 1e-6);
  er = 0.16 + 0.40 * up; eg = 0.17 + 0.41 * up; eb = 0.18 + 0.42 * up;
  if (x < 0 && soft) { const w = 1.6 * smooth(-2.2, -0.9, a) * (1 - smooth(-0.9, 0.5, a)) * smooth(0.1, 1.1, b) * (1 - smooth(1.1, 3, b)); er += 1.6 * w; eg += 1.65 * w; eb += 1.7 * w; }
  else if (x < 0) { const w = smooth(-1.35, -1.25, a) * (1 - smooth(-0.12, -0.05, a)) * smooth(0.42, 0.5, b) * (1 - smooth(2.0, 2.15, b)), bar = Math.abs(a + 0.70) < 0.03 || Math.abs(b - 1.2) < 0.04 ? 0.25 : 1; er += 3.0 * w * bar; eg += 3.1 * w * bar; eb += 3.2 * w * bar; }
}

/**
 * A picture maker for one scene. `s` = { scene: 'straw' | 'coin', water: height of the water above the floor in cm,
 * angle: degrees from straight above, face: texture of the coin or null, faceSize }.
 */
export function camera(s) {
  if (!wood) makeWood();
  const coin = s.scene === 'coin', V = coin ? BOWL : GLASS, zf = V.floor, zt = V.top, zw = s.water > 0.01 ? zf + s.water : -1, wet = zw > 0;
  const look = coin ? 3.2 : EYE.look, E = eyeAt(s.angle, look), a = (s.angle * Math.PI) / 180, sin = Math.sin(a), cos = Math.cos(a);
  const span = coin ? 8.6 : 8.4; // half of the height of the picture, in cm at the point looked at
  const { r0, slope } = V, rw = r0 + slope * zw, rf = r0 + slope * zf, rt = r0 + slope * zt;
  // the straw as a cylinder
  const [T0, T1, T2] = STRAW.tip, A = STRAW.end.map((v, i) => v - STRAW.tip[i]), AL = Math.hypot(...A), ax = A[0] / AL, ay = A[1] / AL, az = A[2] / AL, sr = STRAW.r;
  let bx = -ay, by = ax; { const l = Math.hypot(bx, by); bx /= l; by /= l; } const cx = -az * by, cy = az * bx, cz = ax * by - ay * bx; // two directions across it
  const shX = L[0] / L[2], shY = L[1] / L[2];
  const out = [0, 0, 0];

  /** Light on the table: wood, the shadow of the vessel and the bright patch that the water gathers. */
  function table(x, y) {
    const i = ((Math.floor((x + 420) * (TEX / 40)) % TEX) + TEX) % TEX, j = ((Math.floor((y + 420) * (TEX / 40)) % TEX) + TEX) % TEX, k = (j * TEX + i) * 3;
    // shadow: the foot of the vessel drawn out away from the window
    const ux = -shX, uy = -shY, ul = Math.hypot(ux, uy), nx = ux / ul, ny = uy / ul, al = x * nx + y * ny, ac = -x * ny + y * nx, len = ul * zt, q = al < 0 ? 0 : al > len ? len : al, d = Math.hypot(al - q, ac), R = r0 + slope * (q / ul);
    let light = 1;
    if (coin) light -= 0.62 * (1 - smooth(R - 0.7, R + 1.5, d)) * (1 - 0.35 * smooth(0, len, al));
    else {
      light -= 0.30 * (1 - smooth(R - 0.5, R + 0.8, d)) * (1 - 0.4 * smooth(0, len, al));
      light -= 0.16 * Math.exp(-(((d - R + 0.1) / 0.28) ** 2)) * (1 - 0.5 * smooth(0, len, al)); // the wall and the rim
      if (wet && al > 0 && al < ul * zw + R) { const f = 2 * R, w = 0.22 + 0.34 * Math.abs(al - f) / f * R, on = smooth(R * 0.7, R * 1.15, al) * (1 - smooth(ul * zw + R * 0.3, ul * zw + R, al)); light += on * (1.05 * (0.4 / w) ** 0.8 * Math.exp(-((ac / w) ** 2)) + 0.1); }
      // the straw
      const m = strawShade(x, y, 0, L); light *= 1 - 0.38 * m * smooth(0, 3, al);
    }
    light *= 1.02 - 0.0055 * Math.hypot(x + 6, y + 6);
    if (light < 0.12) light = 0.12;
    out[0] = wood[k] * light * 1.28; out[1] = wood[k + 1] * light * 1.26; out[2] = wood[k + 2] * light * 1.2;
  }
  /** How much the straw is in the way of the light that comes to a point. */
  function strawShade(x, y, z, l) {
    const wx = x - T0, wy = y - T1, wz = z - T2, b = l[0] * ax + l[1] * ay + l[2] * az, d = wx * l[0] + wy * l[1] + wz * l[2], e = wx * ax + wy * ay + wz * az, D = 1 - b * b, t = (b * e - d) / D;
    let q = (e - b * d) / D; if (t < 0 || q < 0 || q > AL) return 0;
    const px = wx + l[0] * t - ax * q, py = wy + l[1] * t - ay * q, pz = wz + l[2] * t - az * q;
    return 1 - smooth(sr * 0.6, sr * 1.9 + 0.03 * t, Math.hypot(px, py, pz));
  }

  /** Follows one line of sight; the colour is added to R, G, B. */
  let R = 0, G = 0, B = 0;
  function trace(ox, oy, oz, dx, dy, dz) {
    let k = 1, kr = 1, kg = 1, kb = 1, inWater = false;
    R = G = B = 0;
    for (let n = 0; n < 9; n++) {
      let t = 1e9, what = 0;
      // table
      if (dz < 0) { const q = -oz / dz; if (q > 1e-4 && q < t) { t = q; what = 1; } }
      // the wall, a cone: x² + y² = (r0 + slope z)²
      { const r = r0 + slope * oz, qa = dx * dx + dy * dy - slope * slope * dz * dz, qb = ox * dx + oy * dy - slope * r * dz, qc = ox * ox + oy * oy - r * r, D = qb * qb - qa * qc;
        if (D > 0 && Math.abs(qa) > 1e-9) { const w = Math.sqrt(D), t1 = (-qb - w) / qa, t2 = (-qb + w) / qa, m = Math.min(t1, t2), M = Math.max(t1, t2);
          for (const q of [m, M]) if (q > 1e-3 && q < t) { const z = oz + dz * q; if (z > 0 && z < zt && r0 + slope * z > 0) { t = q; what = 2; break; } } } }
      // floor of the vessel and surface of the water
      if (dz !== 0) {
        const q = (zf - oz) / dz; if (q > 1e-4 && q < t) { const x = ox + dx * q, y = oy + dy * q; if (x * x + y * y < rf * rf) { t = q; what = 3; } }
        if (wet) { const p = (zw - oz) / dz; if (p > 1e-4 && p < t) { const x = ox + dx * p, y = oy + dy * p; if (x * x + y * y < rw * rw) { t = p; what = 4; } } }
      }
      if (coin) { // the coin: a flat disc with an edge
        const zc = zf + COIN.h; if (dz < 0) { const q = (zc - oz) / dz; if (q > 1e-4 && q < t) { const x = ox + dx * q - COIN.x, y = oy + dy * q; if (x * x + y * y < COIN.r * COIN.r) { t = q; what = 6; } } }
        const X = ox - COIN.x, qa = dx * dx + dy * dy, qb = X * dx + oy * dy, D = qb * qb - qa * (X * X + oy * oy - COIN.r * COIN.r); if (D > 0) { const q = (-qb - Math.sqrt(D)) / qa, z = oz + dz * q; if (q > 1e-4 && q < t && z > zf && z < zc) { t = q; what = 7; } }
      } else { // the straw
        const wx = ox - T0, wy = oy - T1, wz = oz - T2, da = dx * ax + dy * ay + dz * az, wa = wx * ax + wy * ay + wz * az, px = dx - da * ax, py = dy - da * ay, pz = dz - da * az, qx = wx - wa * ax, qy = wy - wa * ay, qz = wz - wa * az, qa = px * px + py * py + pz * pz, qb = px * qx + py * qy + pz * qz, D = qb * qb - qa * (qx * qx + qy * qy + qz * qz - sr * sr);
        if (D > 0) { const w = Math.sqrt(D); for (const q of [(-qb - w) / qa, (-qb + w) / qa]) if (q > 1e-3 && q < t) { const u = wa + da * q; if (u > 0 && u < AL) { t = q; what = 5; break; } } }
      }
      if (what === 0) { room(dx, dy, dz); R += k * kr * er; G += k * kg * eg; B += k * kb * eb; return; }
      const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t;
      if (inWater) { const f = Math.exp((coin ? -0.032 : -0.011) * t); kr *= f * f; kg *= Math.exp(-0.004 * t); kb *= Math.exp(-0.003 * t); }
      if (what === 1) { table(x, y); R += k * kr * out[0]; G += k * kg * out[1]; B += k * kb * out[2]; return; }
      if (what === 5) { // the straw: red and white paper stripes
        const u = (x - T0) * ax + (y - T1) * ay + (z - T2) * az, nx = (x - T0 - ax * u) / sr, ny = (y - T1 - ay * u) / sr, nz = (z - T2 - az * u) / sr, inside = nx * dx + ny * dy + nz * dz > 0, m = inside ? -1 : 1;
        const l = inWater ? LW : L, dif = Math.max(0, m * (nx * l[0] + ny * l[1] + nz * l[2])), sky = 0.5 + 0.5 * m * nz, turn = Math.atan2(nx * cx + ny * cy + nz * cz, nx * bx + ny * by) / 6.2831853, f = u / 2.1 + turn, st = smooth(0.24, 0.28, Math.abs(f - Math.floor(f) - 0.5));
        const lit = (inside ? 0.35 : 1) * (0.30 + 0.34 * sky + 0.62 * dif), hx = l[0] - dx, hy = l[1] - dy, hz = l[2] - dz, sp = inside ? 0 : 0.25 * Math.max(0, (nx * hx + ny * hy + nz * hz) / Math.hypot(hx, hy, hz)) ** 40;
        R += k * kr * ((0.93 * st + 0.84 * (1 - st)) * lit + sp); G += k * kg * ((0.91 * st + 0.10 * (1 - st)) * lit + sp); B += k * kb * ((0.87 * st + 0.12 * (1 - st)) * lit + sp); return;
      }
      if (what === 6 || what === 7) {
        let v = 0.8; if (what === 6 && s.face) { const i = Math.floor((((y) / COIN.r + 1) / 2) * s.faceSize), j = Math.floor((((x - COIN.x) / COIN.r + 1) / 2) * s.faceSize); v = 0.18 + 0.95 * s.face[Math.min(s.faceSize - 1, Math.max(0, j)) * s.faceSize + Math.min(s.faceSize - 1, Math.max(0, i))]; } else if (what === 7) v = 0.5;
        const g = v * bowlLight(x, y, z) * 1.12; R += k * kr * g * 0.62; G += k * kg * g * 0.62; B += k * kb * g * 0.63; return;
      }
      if (coin && (what === 2 || what === 3)) { // white enamel with a blue rim
        let nx = 0, ny = 0, nz = 1; const r = Math.hypot(x, y); if (what === 2) { const c = 1 / Math.hypot(1, slope); nx = (x / r) * c; ny = (y / r) * c; nz = -slope * c; }
        const outside = nx * dx + ny * dy + nz * dz < 0 && what === 2; if (what === 2 && !outside) { nx = -nx; ny = -ny; nz = -nz; }
        const g = outside ? (0.50 + 0.55 * Math.max(0, nx * L[0] + ny * L[1] + nz * L[2]) - 0.17 * ny) * (0.70 + 0.30 * smooth(0, 2.2, z)) : (0.30 + 0.70 * Math.max(0, nx * (inWater ? LW : L)[0] + ny * (inWater ? LW : L)[1] + nz * (inWater ? LW : L)[2])) * bowlLight(x, y, z), rim = what === 2 ? smooth(zt - 0.42, zt - 0.36, z) : 0;
        const near = what === 3 ? 1 - 0.35 * (1 - smooth(COIN.r - 0.1, COIN.r + 0.5, Math.hypot(x - COIN.x + 0.1, y + 0.1))) : 1; // the coin's own soft shadow
        let cr = 0.93 * (1 - rim) + 0.08 * rim, cg = 0.93 * (1 - rim) + 0.20 * rim, cb = 0.90 * (1 - rim) + 0.56 * rim; const c = Math.abs(nx * dx + ny * dy + nz * dz), F = inWater ? 0 : 0.04 + 0.5 * (1 - c) ** 5, q = 2 * (nx * dx + ny * dy + nz * dz); if (F) room(dx - q * nx, dy - q * ny, dz - q * nz, true);
        R += k * kr * (cr * g * near + F * er * 0.5); G += k * kg * (cg * g * near + F * eg * 0.5); B += k * kb * (cb * g * near + F * eb * 0.5); return;
      }
      if (what === 3) { kr *= 0.95; kg *= 0.975; kb *= 0.97; const r = Math.hypot(x, y) / rf; if (r > 0.86) { const w = smooth(0.86, 1, r); kr *= 1 - 0.24 * w; kg *= 1 - 0.17 * w; kb *= 1 - 0.17 * w; } ox = x; oy = y; oz = z; inWater = false; continue; }
      // the wall of the glass or the surface of the water: a part is mirrored, the rest goes through
      let nx = 0, ny = 0, nz = 1, from = 1, to = 1;
      if (what === 4) { if (dz > 0) nz = -1; from = inWater ? N : 1; to = inWater ? 1 : N; }
      else { const r = Math.hypot(x, y), c = 1 / Math.hypot(1, slope); nx = (x / r) * c; ny = (y / r) * c; nz = -slope * c; const goesIn = nx * dx + ny * dy + nz * dz < 0; if (!goesIn) { nx = -nx; ny = -ny; nz = -nz; } if (wet && z < zw && z > zf) { from = goesIn ? 1 : N; to = goesIn ? N : 1; } if (from === 1 && to === 1) inWater = false; }
      const c1 = -(nx * dx + ny * dy + nz * dz), e = from / to, s2 = e * e * (1 - c1 * c1);
      if (what === 2) { // the glass itself: the longer the way through the wall, the darker and greener
        const way = 0.16 / Math.sqrt(1 - (1 - c1 * c1) / 2.31), rim = smooth(zt - 0.16, zt - 0.05, z), foot = 1 - smooth(zf - 0.2, zf + 0.35, z), dark = way * 0.10 + 0.55 * (1 - smooth(0, 0.30, c1)) + 0.20 * rim + 0.30 * foot * (1 - smooth(0.2, 0.95, c1));
        kr *= Math.exp(-1.25 * dark); kg *= Math.exp(-0.95 * dark); kb *= Math.exp(-1.0 * dark);
        const F = 0.05 + 0.75 * (1 - c1) ** 5 + 0.10 * rim; room(dx + 2 * c1 * nx, dy + 2 * c1 * ny, dz + 2 * c1 * nz); R += k * kr * F * er; G += k * kg * F * eg; B += k * kb * F * eb; k *= 1 - F;
        const u = (z - zt + 0.22) / 0.22; if (u > 0) { // the rounded rim mirrors the window and the ceiling
          let ax_ = nx * (1 - u), ay_ = ny * (1 - u), az_ = nz * (1 - u) + 0.9 * u; const l = 1 / Math.hypot(ax_, ay_, az_); ax_ *= l; ay_ *= l; az_ *= l; const c = -(ax_ * dx + ay_ * dy + az_ * dz);
          if (c > 0) { room(dx + 2 * c * ax_, dy + 2 * c * ay_, dz + 2 * c * az_); const g = k * 0.34 * smooth(0, 0.35, u); R += g * er; G += g * eg; B += g * eb; k *= 1 - 0.22 * smooth(0, 0.35, u); }
        }
      }
      if (s2 >= 1) { dx += 2 * c1 * nx; dy += 2 * c1 * ny; dz += 2 * c1 * nz; ox = x; oy = y; oz = z; continue; } // totally mirrored
      const c2 = Math.sqrt(1 - s2);
      if (what === 4) {
        const F = 0.02 + 0.98 * (1 - (inWater ? c2 : c1)) ** 5; if (!inWater) { room(dx + 2 * c1 * nx, dy + 2 * c1 * ny, dz + 2 * c1 * nz, true); R += k * kr * F * er; G += k * kg * F * eg; B += k * kb * F * eb; }
        k *= 1 - F; const r = Math.hypot(x, y), edge = smooth(rw - 0.30, rw - 0.03, r); if (!inWater) { const g = 0.30 * smooth(rw - 0.13, rw - 0.07, r) * k; R += g; G += g; B += g; } kr *= 1 - 0.22 * edge; kg *= 1 - 0.15 * edge; kb *= 1 - 0.13 * edge; // the water creeps up the wall a little
        inWater = !inWater;
      } else if (from !== to) inWater = to === N;
      dx = e * dx + (e * c1 - c2) * nx; dy = e * dy + (e * c1 - c2) * ny; dz = e * dz + (e * c1 - c2) * nz;
      ox = x; oy = y; oz = z;
    }
  }
  /** Light inside the bowl: the rim keeps the window away from a part of it. */
  function bowlLight(x, y, z) {
    let px = x, py = y, pz = z; if (wet && z < zw) { const t = (zw - z) / LW[2]; px += LW[0] * t; py += LW[1] * t; pz = zw; }
    const t = (zt - pz) / L[2], r = Math.hypot(px + L[0] * t, py + L[1] * t), deep = 0.82 + 0.18 * smooth(zf, zt, z);
    return deep * (0.60 + 0.47 * (1 - smooth(rt - 1.1, rt + 1.1, r)));
  }

  const tone = (v) => { const q = v * 1.12; return 255 * Math.min(1, (q * (1 + q * 0.10)) / (1 + q * 0.24)) ** (1 / 2.05); };
  return {
    eye: E,
    /** Adds one sample to every pixel of the rows from…to. `sum` holds R, G, B for each pixel. */
    rows(sum, w, h, from, to, jx, jy) {
      for (let j = from; j < to; j++) {
        const v = (1 - (2 * (j + jy)) / h) * span;
        for (let i = 0; i < w; i++) {
          const u = ((2 * (i + jx)) / w - 1) * span * (w / h);
          let dx = -sin * EYE.far - cos * v, dy = u, dz = -cos * EYE.far + sin * v; const l = 1 / Math.sqrt(dx * dx + dy * dy + dz * dz); dx *= l; dy *= l; dz *= l;
          trace(E[0], E[1], E[2], dx, dy, dz);
          const q = (j * w + i) * 3; sum[q] += R; sum[q + 1] += G; sum[q + 2] += B;
        }
      }
    },
    /** Turns the sums of `n` samples into colours. */
    show(sum, n, data, from = 0, to = data.length / 4) { for (let i = from, q = from * 3, p = from * 4; i < to; i++) { data[p++] = tone(sum[q++] / n); data[p++] = tone(sum[q++] / n); data[p++] = tone(sum[q++] / n); data[p++] = 255; } },
    /** Where a point of the room lies in the picture when nothing bends the light; 0–1 from the left and from the top. */
    place(P, w, h) { const x = P[0] - E[0], y = P[1] - E[1], z = P[2] - E[2], f = -sin * x - cos * z, up = -cos * x + sin * z; return [((y / f) * EYE.far) / (span * (w / h)) / 2 + 0.5, 0.5 - ((up / f) * EYE.far) / span / 2]; },
  };
}
