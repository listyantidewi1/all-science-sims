// Pure isotope & weighted atomic mass calculations (IUPAC 2021 standard atomic weights).
export const ELEMENTS = {
  Cl: {
    symbol: 'Cl',
    z: 17,
    name: { en: 'Chlorine', id: 'Klorin' },
    isotopes: [
      { a: 35, mass: 34.9689, natural: 75.78 },
      { a: 37, mass: 36.9659, natural: 24.22 },
    ],
    tableMass: 35.45,
  },
  B: {
    symbol: 'B',
    z: 5,
    name: { en: 'Boron', id: 'Boron' },
    isotopes: [
      { a: 10, mass: 10.0129, natural: 19.9 },
      { a: 11, mass: 11.0093, natural: 80.1 },
    ],
    tableMass: 10.81,
  },
  C: {
    symbol: 'C',
    z: 6,
    name: { en: 'Carbon', id: 'Karbon' },
    isotopes: [
      { a: 12, mass: 12.0000, natural: 98.93 },
      { a: 13, mass: 13.0034, natural: 1.07 },
    ],
    tableMass: 12.011,
  },
  Cu: {
    symbol: 'Cu',
    z: 29,
    name: { en: 'Copper', id: 'Tembaga' },
    isotopes: [
      { a: 63, mass: 62.9296, natural: 69.15 },
      { a: 65, mass: 64.9278, natural: 30.85 },
    ],
    tableMass: 63.546,
  },
  Br: {
    symbol: 'Br',
    z: 35,
    name: { en: 'Bromine', id: 'Bromin' },
    isotopes: [
      { a: 79, mass: 78.9183, natural: 50.69 },
      { a: 81, mass: 80.9163, natural: 49.31 },
    ],
    tableMass: 79.904,
  },
};

export function computeIsotopeMix(elementKey, heavyPct, sampleCount = 40) {
  const el = ELEMENTS[elementKey] || ELEMENTS.Cl;
  const f2 = Math.min(100, Math.max(0, Number(heavyPct) || 0)) / 100;
  const f1 = 1 - f2;
  const [iso1, iso2] = el.isotopes;
  const weightedMass = f1 * iso1.mass + f2 * iso2.mass;
  const simpleMean = (iso1.mass + iso2.mass) / 2;
  const nTotal = Math.max(10, Math.round(Number(sampleCount) || 40));
  const n2 = Math.round(nTotal * f2);
  const n1 = nTotal - n2;
  const naturalMass = (iso1.natural / 100) * iso1.mass + (iso2.natural / 100) * iso2.mass;
  return {
    el,
    iso1: { ...iso1, neutrons: iso1.a - el.z, pct: f1 * 100, count: n1 },
    iso2: { ...iso2, neutrons: iso2.a - el.z, pct: f2 * 100, count: n2 },
    weightedMass,
    simpleMean,
    naturalMass,
    diffFromNatural: weightedMass - naturalMass,
  };
}
