// Pure ABO & Rh blood-typing agglutination and packed-RBC transfusion compatibility model.
export const BLOOD_TYPES = {
  'O-':  { label: 'O−',  A: false, B: false, Rh: false },
  'O+':  { label: 'O+',  A: false, B: false, Rh: true },
  'A-':  { label: 'A−',  A: true,  B: false, Rh: false },
  'A+':  { label: 'A+',  A: true,  B: false, Rh: true },
  'B-':  { label: 'B−',  A: false, B: true,  Rh: false },
  'B+':  { label: 'B+',  A: false, B: true,  Rh: true },
  'AB-': { label: 'AB−', A: true,  B: true,  Rh: false },
  'AB+': { label: 'AB+', A: true,  B: true,  Rh: true },
};

export const MYSTERY_PATIENTS = {
  M1: 'B+',
  M2: 'O-',
  M3: 'AB+',
};

export function resolveType(key) {
  const realKey = MYSTERY_PATIENTS[key] || key;
  return { key: realKey, isMystery: Boolean(MYSTERY_PATIENTS[key]), ...BLOOD_TYPES[realKey] };
}

/** Agglutination results for Anti-A, Anti-B, and Anti-D (Rh) antisera wells. */
export function testAntisera(sampleKey) {
  const t = resolveType(sampleKey);
  const antigens = [];
  if (t.A) antigens.push('A');
  if (t.B) antigens.push('B');
  if (t.Rh) antigens.push('Rh (D)');
  const antibodies = [];
  if (!t.A) antibodies.push('anti-A');
  if (!t.B) antibodies.push('anti-B');
  return {
    sample: t,
    clumpA: t.A,
    clumpB: t.B,
    clumpD: t.Rh,
    antigens,
    antibodies,
  };
}

/** Packed red blood cell (RBC) transfusion compatibility check. */
export function checkTransfusion(donorKey, recipKey) {
  const donor = resolveType(donorKey);
  const recip = resolveType(recipKey);
  const conflicts = [];
  if (donor.A && !recip.A) conflicts.push('A');
  if (donor.B && !recip.B) conflicts.push('B');
  if (donor.Rh && !recip.Rh) conflicts.push('Rh (D)');
  return {
    donor,
    recip,
    safe: conflicts.length === 0,
    conflicts,
  };
}
