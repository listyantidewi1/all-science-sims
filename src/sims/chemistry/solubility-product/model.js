// Pure Ksp equilibrium, ion product Q, and common-ion solubility solver at 25 °C.
export const SALTS = {
  AgCl: {
    formula: 'AgCl',
    name: { en: 'Silver chloride (AgCl)', id: 'Perak klorida (AgCl)' },
    cation: 'Ag⁺',
    anion: 'Cl⁻',
    m: 1,
    n: 1,
    ksp: 1.8e-10,
    precipColor: '#f1f5f9',
    precipBorder: '#94a3b8',
    cationColor: '#94a3b8',
    anionColor: '#4ade80',
  },
  PbI2: {
    formula: 'PbI₂',
    name: { en: 'Lead(II) iodide (PbI₂)', id: 'Timbal(II) iodida (PbI₂)' },
    cation: 'Pb²⁺',
    anion: 'I⁻',
    m: 1,
    n: 2,
    ksp: 9.8e-9,
    precipColor: '#facc15',
    precipBorder: '#ca8a04',
    cationColor: '#a1a1aa',
    anionColor: '#c084fc',
  },
  CaF2: {
    formula: 'CaF₂',
    name: { en: 'Calcium fluoride (CaF₂)', id: 'Kalsium fluorida (CaF₂)' },
    cation: 'Ca²⁺',
    anion: 'F⁻',
    m: 1,
    n: 2,
    ksp: 3.9e-11,
    precipColor: '#e2e8f0',
    precipBorder: '#94a3b8',
    cationColor: '#60a5fa',
    anionColor: '#67e8f9',
  },
  BaSO4: {
    formula: 'BaSO₄',
    name: { en: 'Barium sulfate (BaSO₄)', id: 'Barium sulfat (BaSO₄)' },
    cation: 'Ba²⁺',
    anion: 'SO₄²⁻',
    m: 1,
    n: 1,
    ksp: 1.1e-10,
    precipColor: '#f8fafc',
    precipBorder: '#cbd5e1',
    cationColor: '#38bdf8',
    anionColor: '#fbbf24',
  },
  CaCO3: {
    formula: 'CaCO₃',
    name: { en: 'Calcium carbonate (CaCO₃)', id: 'Kalsium karbonat (CaCO₃)' },
    cation: 'Ca²⁺',
    anion: 'CO₃²⁻',
    m: 1,
    n: 1,
    ksp: 3.4e-9,
    precipColor: '#f8fafc',
    precipBorder: '#cbd5e1',
    cationColor: '#60a5fa',
    anionColor: '#f472b6',
  },
};

/** Exact molar solubility s (M) in pure water or with added common anion concentration cCommon (M). */
export function solveCommonIonSolubility(salt, cCommon = 0) {
  const { m, n, ksp } = salt;
  const c = Math.max(0, Number(cCommon) || 0);
  if (c === 0) {
    return (ksp / (m ** m * n ** n)) ** (1 / (m + n));
  }
  // Monotonic f(s) = (m*s)^m * (n*s + c)^n - ksp = 0 for s > 0: binary search on log/linear bracket
  let lo = 0;
  let hi = (ksp / (m ** m * n ** n)) ** (1 / (m + n)) * 2 + 1e-15;
  while ((m * hi) ** m * (n * hi + c) ** n < ksp && hi < 10) hi *= 2;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const val = (m * mid) ** m * (n * mid + c) ** n;
    if (val < ksp) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

export function evaluateKsp(saltKey, logCation, logAnion, commonAnion = 0) {
  const salt = SALTS[saltKey] || SALTS.AgCl;
  const cCat = 10 ** Number(logCation);
  const cAnBase = 10 ** Number(logAnion);
  const cCommon = Math.max(0, Number(commonAnion) || 0);
  const cAn = cAnBase + cCommon;
  const Q = (cCat ** salt.m) * (cAn ** salt.n);
  const logQ = Math.log10(Math.max(1e-30, Q));
  const logKsp = Math.log10(salt.ksp);
  const ratio = Q / salt.ksp;
  const status = ratio > 1.08 ? 'precipitate' : ratio >= 0.92 ? 'saturated' : 'unsaturated';
  const sPure = solveCommonIonSolubility(salt, 0);
  const sCommon = solveCommonIonSolubility(salt, cCommon);
  const suppression = sCommon > 0 ? sPure / sCommon : 1;
  // Relative crystal pile height [0..1] based on log excess
  const excess = Math.max(0, Math.min(1, (logQ - logKsp) / 6));
  return { salt, cCat, cAn, cCommon, Q, logQ, logKsp, ratio, status, sPure, sCommon, suppression, excess };
}
