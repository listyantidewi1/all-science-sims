// Pure geometric solver for Law of Sines & Law of Cosines (SAS, SSS, and SSA ambiguous case).

const DEG = Math.PI / 180;
const RAD = 180 / Math.PI;
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function makeSolution({ a, b, c, A, B, C }) {
  const area = 0.5 * a * b * Math.sin(C * DEG);
  const sinA = Math.sin(A * DEG);
  const twoR = sinA > 1e-9 ? a / sinA : 0;
  const radA = A * DEG;
  return {
    a, b, c, A, B, C, area, twoR,
    ratioA: Math.sin(A * DEG) > 1e-9 ? a / Math.sin(A * DEG) : 0,
    ratioB: Math.sin(B * DEG) > 1e-9 ? b / Math.sin(B * DEG) : 0,
    ratioC: Math.sin(C * DEG) > 1e-9 ? c / Math.sin(C * DEG) : 0,
    verts: {
      A: [0, 0],
      B: [c, 0],
      C: [b * Math.cos(radA), b * Math.sin(radA)],
    },
  };
}

export function solveTriangle(mode, p) {
  const a = clamp(Number(p.a) || 6, 0.5, 14);
  const b = clamp(Number(p.b) || 8, 0.5, 14);
  const c = clamp(Number(p.c) || 7, 0.5, 14);
  const A = clamp(Number(p.A) || 35, 10, 165);
  const C = clamp(Number(p.C) || 60, 10, 165);

  if (mode === 'sas') {
    const cSq = Math.max(1e-10, a * a + b * b - 2 * a * b * Math.cos(C * DEG));
    const cLen = Math.sqrt(cSq);
    const cosA = clamp((b * b + cLen * cLen - a * a) / (2 * b * cLen), -1, 1);
    const angA = Math.acos(cosA) * RAD;
    const angB = Math.max(0.001, 180 - angA - C);
    return {
      mode, valid: true, count: 1, caseKey: 'sas',
      h: b * Math.sin(angA * DEG),
      solutions: [makeSolution({ a, b, c: cLen, A: angA, B: angB, C })],
    };
  }

  if (mode === 'sss') {
    const ok = a + b > c + 1e-6 && a + c > b + 1e-6 && b + c > a + 1e-6;
    if (!ok) {
      return {
        mode, valid: false, count: 0, caseKey: 'inequality',
        h: 0, given: { a, b, c }, solutions: [],
      };
    }
    const angA = Math.acos(clamp((b * b + c * c - a * a) / (2 * b * c), -1, 1)) * RAD;
    const angB = Math.acos(clamp((a * a + c * c - b * b) / (2 * a * c), -1, 1)) * RAD;
    const angC = Math.max(0.001, 180 - angA - angB);
    return {
      mode, valid: true, count: 1, caseKey: 'sss',
      h: b * Math.sin(angA * DEG),
      solutions: [makeSolution({ a, b, c, A: angA, B: angB, C: angC })],
    };
  }

  // SSA: Law of Sines & Ambiguous Case (given angle A, opposite side a, adjacent side b)
  const radA = A * DEG;
  const h = b * Math.sin(radA);
  const xFoot = b * Math.cos(radA);
  const Cpt = [xFoot, h];

  if (A >= 90 - 1e-6) {
    if (a <= b + 1e-4) {
      return {
        mode: 'ssa', valid: false, count: 0, caseKey: 'obtuse-short',
        h, A, a, b, Cpt, solutions: [],
      };
    }
    const dx = Math.sqrt(Math.max(0, a * a - h * h));
    const c1 = xFoot + dx;
    const B1 = Math.asin(clamp(h / a, -1, 1)) * RAD;
    const C1 = Math.max(0.001, 180 - A - B1);
    return {
      mode: 'ssa', valid: true, count: 1, caseKey: 'obtuse-one',
      h, A, a, b, Cpt,
      solutions: [makeSolution({ a, b, c: c1, A, B: B1, C: C1 })],
    };
  }

  // Acute A < 90°
  if (a < h - 0.02) {
    return {
      mode: 'ssa', valid: false, count: 0, caseKey: 'acute-short',
      h, A, a, b, Cpt, solutions: [],
    };
  }
  if (Math.abs(a - h) <= 0.02) {
    const c1 = Math.max(0.01, xFoot);
    return {
      mode: 'ssa', valid: true, count: 1, caseKey: 'acute-right',
      h, A, a, b, Cpt,
      solutions: [makeSolution({ a: h, b, c: c1, A, B: 90, C: 90 - A })],
    };
  }
  const dx = Math.sqrt(Math.max(0, a * a - h * h));
  const sinB = clamp(h / a, 0, 1);
  const B1 = Math.asin(sinB) * RAD;
  const C1 = Math.max(0.001, 180 - A - B1);
  const sol1 = makeSolution({ a, b, c: xFoot + dx, A, B: B1, C: C1 });

  if (a >= b - 0.02) {
    return {
      mode: 'ssa', valid: true, count: 1, caseKey: 'acute-one',
      h, A, a, b, Cpt, solutions: [sol1],
    };
  }

  // Ambiguous case: h < a < b → two distinct valid triangles!
  const B2 = 180 - B1;
  const C2 = Math.max(0.001, 180 - A - B2);
  const sol2 = makeSolution({ a, b, c: Math.max(0.01, xFoot - dx), A, B: B2, C: C2 });
  return {
    mode: 'ssa', valid: true, count: 2, caseKey: 'ambiguous-two',
    h, A, a, b, Cpt, solutions: [sol1, sol2],
  };
}
