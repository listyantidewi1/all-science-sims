// Pure metal-ion flame test model with dominant emission lines and cobalt-blue glass filter.

export const SAMPLES = {
  blank: {
    name: { en: 'Clean nichrome wire (HCl rinse)', id: 'Kawat nikrom bersih (bilas HCl)' },
    formula: 'HCl',
    ion: '—',
    flameHex: '#38bdf8',
    coreHex: '#60a5fa',
    cobaltHex: '#3b82f6',
    colorName: { en: 'Pale blue (burner only)', id: 'Biru pucat (nyala pembakar saja)' },
    cobaltColorName: { en: 'Faint blue (clean)', id: 'Biru tipis (bersih)' },
    lines: [],
  },
  Li: {
    name: { en: 'Lithium chloride (LiCl)', id: 'Litium klorida (LiCl)' },
    formula: 'LiCl',
    ion: 'Li⁺',
    flameHex: '#e11d48',
    coreHex: '#fda4af',
    cobaltHex: '#be123c',
    colorName: { en: 'Crimson red', id: 'Merah karmin' },
    cobaltColorName: { en: 'Deep magenta-red', id: 'Merah keunguan gelap' },
    lines: [{ nm: 671, rel: 1.0 }, { nm: 610, rel: 0.45 }],
  },
  Na: {
    name: { en: 'Sodium chloride (NaCl)', id: 'Natrium klorida (NaCl)' },
    formula: 'NaCl',
    ion: 'Na⁺',
    flameHex: '#f59e0b',
    coreHex: '#fde047',
    cobaltHex: '#2563eb',
    colorName: { en: 'Intense golden yellow', id: 'Kuning keemasan terang' },
    cobaltColorName: { en: 'Blocked (faint blue)', id: 'Tersaring (biru redup)' },
    lines: [{ nm: 589, rel: 1.0 }],
  },
  K: {
    name: { en: 'Potassium chloride (KCl)', id: 'Kalium klorida (KCl)' },
    formula: 'KCl',
    ion: 'K⁺',
    flameHex: '#c084fc',
    coreHex: '#e9d5ff',
    cobaltHex: '#a855f7',
    colorName: { en: 'Lilac / pale violet', id: 'Ungu muda (lilac)' },
    cobaltColorName: { en: 'Clear violet-purple', id: 'Ungu jelas menembus kaca' },
    lines: [{ nm: 404, rel: 0.9 }, { nm: 694, rel: 0.35 }],
  },
  Ca: {
    name: { en: 'Calcium chloride (CaCl₂)', id: 'Kalsium klorida (CaCl₂)' },
    formula: 'CaCl₂',
    ion: 'Ca²⁺',
    flameHex: '#ea580c',
    coreHex: '#fdba74',
    cobaltHex: '#6366f1',
    colorName: { en: 'Brick orange-red', id: 'Jingga kemerahan (merah bata)' },
    cobaltColorName: { en: 'Muted violet-green', id: 'Ungu kehijauan redup' },
    lines: [{ nm: 622, rel: 0.95 }, { nm: 554, rel: 0.6 }, { nm: 423, rel: 0.4 }],
  },
  Sr: {
    name: { en: 'Strontium chloride (SrCl₂)', id: 'Stronsium klorida (SrCl₂)' },
    formula: 'SrCl₂',
    ion: 'Sr²⁺',
    flameHex: '#dc2626',
    coreHex: '#fca5a5',
    cobaltHex: '#9f1239',
    colorName: { en: 'Deep scarlet red', id: 'Merah tua menyala' },
    cobaltColorName: { en: 'Deep crimson-violet', id: 'Merah keunguan pekat' },
    lines: [{ nm: 650, rel: 1.0 }, { nm: 674, rel: 0.8 }, { nm: 461, rel: 0.55 }],
  },
  Ba: {
    name: { en: 'Barium chloride (BaCl₂)', id: 'Barium klorida (BaCl₂)' },
    formula: 'BaCl₂',
    ion: 'Ba²⁺',
    flameHex: '#84cc16',
    coreHex: '#d9f99d',
    cobaltHex: '#0284c7',
    colorName: { en: 'Apple / yellow-green', id: 'Hijau kekuningan (hijau apel)' },
    cobaltColorName: { en: 'Blue-green (dimmed)', id: 'Biru kehijauan redup' },
    lines: [{ nm: 524, rel: 0.95 }, { nm: 554, rel: 0.75 }, { nm: 493, rel: 0.45 }],
  },
  Cu: {
    name: { en: 'Copper(II) chloride (CuCl₂)', id: 'Tembaga(II) klorida (CuCl₂)' },
    formula: 'CuCl₂',
    ion: 'Cu²⁺',
    flameHex: '#14b8a6',
    coreHex: '#99f6e4',
    cobaltHex: '#06b6d4',
    colorName: { en: 'Vivid blue-green', id: 'Biru kehijauan cerah' },
    cobaltColorName: { en: 'Bright cyan-blue', id: 'Biru sian terang' },
    lines: [{ nm: 510, rel: 1.0 }, { nm: 522, rel: 0.85 }, { nm: 485, rel: 0.65 }],
  },
  NaK: {
    name: { en: 'Mixture: NaCl + KCl (try Cobalt glass!)', id: 'Campuran: NaCl + KCl (coba kaca kobalt!)' },
    formula: 'NaCl+KCl',
    ion: 'Na⁺ + K⁺',
    flameHex: '#f59e0b',
    coreHex: '#fde047',
    cobaltHex: '#a855f7',
    colorName: { en: 'Bright yellow (Na⁺ masks K⁺!)', id: 'Kuning menyala (Na⁺ menutupi K⁺!)' },
    cobaltColorName: { en: 'Lilac violet revealed (K⁺!)', id: 'Ungu lilac tampak jelas (K⁺!)' },
    lines: [{ nm: 589, rel: 1.0 }, { nm: 404, rel: 0.75 }, { nm: 694, rel: 0.3 }],
  },
  M1: {
    name: { en: 'Mystery Salt 1', id: 'Garam Misteri 1' },
    formula: '?',
    ion: '?',
    actualIon: 'Cu²⁺',
    flameHex: '#14b8a6',
    coreHex: '#99f6e4',
    cobaltHex: '#06b6d4',
    colorName: { en: 'Vivid blue-green', id: 'Biru kehijauan cerah' },
    cobaltColorName: { en: 'Bright cyan-blue', id: 'Biru sian terang' },
    lines: [{ nm: 510, rel: 1.0 }, { nm: 522, rel: 0.85 }, { nm: 485, rel: 0.65 }],
    mystery: true,
  },
  M2: {
    name: { en: 'Mystery Salt 2', id: 'Garam Misteri 2' },
    formula: '?',
    ion: '?',
    actualIon: 'Li⁺',
    flameHex: '#e11d48',
    coreHex: '#fda4af',
    cobaltHex: '#be123c',
    colorName: { en: 'Crimson red', id: 'Merah karmin' },
    cobaltColorName: { en: 'Deep magenta-red', id: 'Merah keunguan gelap' },
    lines: [{ nm: 671, rel: 1.0 }, { nm: 610, rel: 0.45 }],
    mystery: true,
  },
  M3: {
    name: { en: 'Mystery Salt 3', id: 'Garam Misteri 3' },
    formula: '?',
    ion: '?',
    actualIon: 'Ba²⁺',
    flameHex: '#84cc16',
    coreHex: '#d9f99d',
    cobaltHex: '#0284c7',
    colorName: { en: 'Apple / yellow-green', id: 'Hijau kekuningan (hijau apel)' },
    cobaltColorName: { en: 'Blue-green (dimmed)', id: 'Biru kehijauan redup' },
    lines: [{ nm: 524, rel: 0.95 }, { nm: 554, rel: 0.75 }, { nm: 493, rel: 0.45 }],
    mystery: true,
  },
};

export function wavelengthToHex(nm) {
  if (nm < 435) return '#8b5cf6';
  if (nm < 475) return '#3b82f6';
  if (nm < 505) return '#06b6d4';
  if (nm < 555) return '#22c55e';
  if (nm < 580) return '#eab308';
  if (nm < 610) return '#f59e0b';
  if (nm < 640) return '#f97316';
  return '#ef4444';
}

export function evaluateFlame(sampleKey, { dipped = true, cobaltGlass = false } = {}) {
  const s = SAMPLES[sampleKey] || SAMPLES.blank;
  const active = dipped && sampleKey !== 'blank';
  const displayHex = !active ? '#38bdf8' : cobaltGlass ? s.cobaltHex : s.flameHex;
  const coreHex = !active ? '#93c5fd' : cobaltGlass ? '#93c5fd' : s.coreHex;
  const visibleLines = !active
    ? []
    : s.lines.map((ln) => {
        // Cobalt blue glass strongly absorbs yellow/orange 565–615 nm (like 589 nm Na D line!)
        const blocked = cobaltGlass && ln.nm >= 565 && ln.nm <= 615;
        return { ...ln, intensity: blocked ? ln.rel * 0.06 : ln.rel, blocked };
      });
  const dominant = visibleLines.reduce((best, cur) => (!best || cur.intensity > best.intensity ? cur : best), null);
  return {
    sampleKey,
    sample: s,
    active,
    cobaltGlass,
    displayHex,
    coreHex,
    colorLabel: !active ? SAMPLES.blank.colorName : cobaltGlass ? s.cobaltColorName : s.colorName,
    visibleLines,
    dominantNm: dominant && dominant.intensity > 0.15 ? dominant.nm : 0,
  };
}
