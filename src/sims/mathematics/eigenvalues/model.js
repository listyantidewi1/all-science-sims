// Pure 2x2 eigenvalue, eigenvector, and linear transformation math.

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;

export const PRESETS = {
  saddle: { a: 1.5, b: 1, c: 1, d: 1.5, name: { en: 'Symmetric stretch', id: 'Regangan simetris' } },
  stretch: { a: 2, b: 0, c: 0, d: 0.5, name: { en: 'Axis stretch', id: 'Regangan sumbu' } },
  shear: { a: 1, b: 1, c: 0, d: 1, name: { en: 'Horizontal shear (1D)', id: 'Geseran horizontal (1D)' } },
  rotation: { a: 0, b: -1, c: 1, d: 0, name: { en: '90° rotation (complex)', id: 'Rotasi 90° (kompleks)' } },
  reflection: { a: 0, b: 1, c: 1, d: 0, name: { en: 'Reflection (y = x)', id: 'Refleksi (y = x)' } },
  projection: { a: 1, b: 0, c: 0, d: 0, name: { en: 'Projection (det = 0)', id: 'Proyeksi (det = 0)' } },
};

function nullVec(a, b, c, d, lam) {
  const r1 = [a - lam, b];
  const r2 = [c, d - lam];
  const n1 = Math.hypot(r1[0], r1[1]);
  const n2 = Math.hypot(r2[0], r2[1]);
  const row = n1 >= n2 ? r1 : r2;
  const n = Math.max(n1, n2);
  if (n < 1e-8) return [1, 0];
  let vx = -row[1] / n;
  let vy = row[0] / n;
  if (vx < -1e-6 || (Math.abs(vx) <= 1e-6 && vy < 0)) {
    vx = -vx;
    vy = -vy;
  }
  return [vx, vy];
}

export function analyzeMatrix(a, b, c, d, thetaDeg) {
  const tr = a + d;
  const det = a * d - b * c;
  const disc = tr * tr - 4 * det;
  const isScalar = Math.abs(b) < 1e-6 && Math.abs(c) < 1e-6 && Math.abs(a - d) < 1e-6;

  let kind = 'two-real';
  let realPart = tr / 2;
  let imagPart = 0;
  let pairs = []; // [{ lam, vec: [x, y], deg }]

  if (isScalar) {
    kind = 'scalar';
    pairs = [
      { lam: a, vec: [1, 0], deg: 0 },
      { lam: a, vec: [0, 1], deg: 90 },
    ];
  } else if (disc > 1e-7) {
    kind = 'two-real';
    const sq = Math.sqrt(disc);
    const l1 = (tr + sq) / 2;
    const l2 = (tr - sq) / 2;
    const v1 = nullVec(a, b, c, d, l1);
    const v2 = nullVec(a, b, c, d, l2);
    pairs = [
      { lam: l1, vec: v1, deg: (Math.atan2(v1[1], v1[0]) * RAD + 360) % 360 },
      { lam: l2, vec: v2, deg: (Math.atan2(v2[1], v2[0]) * RAD + 360) % 360 },
    ];
  } else if (Math.abs(disc) <= 1e-7) {
    kind = 'repeated';
    const l1 = tr / 2;
    const v1 = nullVec(a, b, c, d, l1);
    pairs = [{ lam: l1, vec: v1, deg: (Math.atan2(v1[1], v1[0]) * RAD + 360) % 360 }];
  } else {
    kind = 'complex';
    realPart = tr / 2;
    imagPart = Math.sqrt(-disc) / 2;
    pairs = [];
  }

  const th = ((Number(thetaDeg) || 0) % 360 + 360) % 360;
  const rad = th * DEG;
  const v = [Math.cos(rad), Math.sin(rad)];
  const Av = [a * v[0] + b * v[1], c * v[0] + d * v[1]];
  const lenAv = Math.hypot(Av[0], Av[1]);
  const dot = v[0] * Av[0] + v[1] * Av[1];
  const cross = v[0] * Av[1] - v[1] * Av[0];
  const lineAngleDeg = lenAv > 1e-7 ? Math.atan2(Math.abs(cross), Math.abs(dot)) * RAD : 0;
  const aligned = isScalar || lenAv < 1e-6 || lineAngleDeg <= 2.5;

  return {
    a, b, c, d, tr, det, disc, kind, realPart, imagPart, pairs,
    theta: th, v, Av, lenAv, rayleigh: dot, lineAngleDeg, aligned,
  };
}
