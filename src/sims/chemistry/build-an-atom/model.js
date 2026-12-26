// Pure Build-an-Atom model for elements Z = 1..10 (H through Ne) with exact stable nuclides.

export const ELEMENTS = [
  null,
  { z: 1, symbol: 'H', name: { en: 'Hydrogen', id: 'Hidrogen' }, stableN: [0, 1], row: 0, col: 0 },
  { z: 2, symbol: 'He', name: { en: 'Helium', id: 'Helium' }, stableN: [1, 2], row: 0, col: 7 },
  { z: 3, symbol: 'Li', name: { en: 'Lithium', id: 'Litium' }, stableN: [3, 4], row: 1, col: 0 },
  { z: 4, symbol: 'Be', name: { en: 'Beryllium', id: 'Berilium' }, stableN: [5], row: 1, col: 1 },
  { z: 5, symbol: 'B', name: { en: 'Boron', id: 'Boron' }, stableN: [5, 6], row: 1, col: 2 },
  { z: 6, symbol: 'C', name: { en: 'Carbon', id: 'Karbon' }, stableN: [6, 7], row: 1, col: 3 },
  { z: 7, symbol: 'N', name: { en: 'Nitrogen', id: 'Nitrogen' }, stableN: [7, 8], row: 1, col: 4 },
  { z: 8, symbol: 'O', name: { en: 'Oxygen', id: 'Oksigen' }, stableN: [8, 9, 10], row: 1, col: 5 },
  { z: 9, symbol: 'F', name: { en: 'Fluorine', id: 'Fluorin' }, stableN: [10], row: 1, col: 6 },
  { z: 10, symbol: 'Ne', name: { en: 'Neon', id: 'Neon' }, stableN: [10, 11, 12], row: 1, col: 7 },
];

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Math.round(Number(v) || 0)));

export function analyzeAtom(protons, neutrons, electrons) {
  const p = clamp(protons, 1, 10);
  const n = clamp(neutrons, 0, 12);
  const e = clamp(electrons, 0, 10);
  const el = ELEMENTS[p];
  const massNumber = p + n;
  const charge = p - e;
  const stable = el.stableN.includes(n);

  const shell1 = Math.min(2, e);
  const shell2 = Math.max(0, e - 2);
  const valence = e <= 2 ? shell1 : shell2;

  let chargeKind = 'neutral';
  if (charge > 0) chargeKind = 'cation';
  else if (charge < 0) chargeKind = 'anion';

  const chargeText = charge === 0
    ? '0'
    : charge > 0
      ? (charge === 1 ? '+' : `${charge}+`)
      : (charge === -1 ? '−' : `${Math.abs(charge)}−`);

  return {
    protons: p,
    neutrons: n,
    electrons: e,
    el,
    symbol: el.symbol,
    massNumber,
    charge,
    chargeKind,
    chargeText,
    stable,
    shells: [shell1, shell2],
    valence,
    isotopeLabel: `${el.symbol}-${massNumber}`,
  };
}
