// Pure primary vs secondary ecological succession model (soil development, species richness, canopy cover).
export const SCENARIOS = {
  primary: {
    name: { en: 'Primary succession (bare volcanic island)', id: 'Suksesi primer (pulau vulkanik gersang)' },
    startSoil: 0,
    rateScale: 1.0,
    desc: {
      en: 'Starts on sterile volcanic lava rock with 0 cm soil (such as Anak Krakatau after eruption). Pioneer lichens and mosses must weather rock into soil first.',
      id: 'Dimulai di batuan lava vulkanik steril tanpa tanah 0 cm (seperti Anak Krakatau pasca letusan). Lumut kerak dan lumut perintis harus melapukkan batuan menjadi tanah terlebih dahulu.',
    },
  },
  secondary: {
    name: { en: 'Secondary succession (after forest fire)', id: 'Suksesi sekunder (pasca kebakaran hutan)' },
    startSoil: 24,
    rateScale: 2.1,
    desc: {
      en: 'Starts on disturbed land where 24 cm of topsoil, roots, and buried seeds survive. Grasses and pioneer trees return much faster than on bare rock.',
      id: 'Dimulai di lahan terganggu yang masih memiliki 24 cm lapisan tanah subur, akar, dan cadangan biji. Rumput dan pohon perintis pulih jauh lebih cepat daripada di batu gundul.',
    },
  },
};

export function evaluateSuccession(scenarioKey, year, rainfallMm = 2000) {
  const sc = SCENARIOS[scenarioKey] || SCENARIOS.primary;
  const yr = Math.min(200, Math.max(0, Number(year) || 0));
  const rain = Math.min(3500, Math.max(600, Number(rainfallMm) || 2000));
  // Rainfall speed factor relative to 2000 mm/yr tropical average
  const rainFactor = 0.55 + 0.45 * ((rain - 600) / 2900) * 1.45;
  const effYear = yr * sc.rateScale * rainFactor;

  // Soil depth (cm): builds logistically from startSoil up to maxSoil (~45 cm)
  const maxSoil = 45;
  const soilCm = sc.startSoil + (maxSoil - sc.startSoil) * (1 - Math.exp(-effYear / 65));

  // Canopy cover (%): S-curve delayed until soil is deep enough
  const canopyPct = scenarioKey === 'primary'
    ? 92 / (1 + Math.exp(-(effYear - 78) / 22))
    : 94 / (1 + Math.exp(-(effYear - 36) / 14));
  const canopy = yr === 0 ? 0 : Math.min(95, Math.max(0, canopyPct));

  // Species richness (plant + animal species per study plot): rises with habitat complexity, max ~60–75 in high rain
  const maxSpecies = Math.round(35 + 40 * ((rain - 600) / 2900));
  const species = yr === 0
    ? (scenarioKey === 'primary' ? 0 : 4)
    : Math.round(maxSpecies * (1 - Math.exp(-effYear / 52)));

  // Stage classification
  let stage;
  if (scenarioKey === 'primary' && effYear < 12) {
    stage = { idx: 0, label: { en: 'Bare rock & pioneer lichens/mosses', id: 'Batuan gundul & lumut kerak perintis' } };
  } else if (effYear < 30) {
    stage = { idx: 1, label: { en: 'Grasses, ferns & annual herbs', id: 'Rumput, paku-pakuan & herba semusim' } };
  } else if (effYear < 65) {
    stage = { idx: 2, label: { en: 'Shrubs & fast-growing pioneer trees', id: 'Semak & pohon perintis tumbuh cepat' } };
  } else if (effYear < 125) {
    stage = { idx: 3, label: { en: 'Young secondary forest', id: 'Hutan muda berkembang' } };
  } else {
    stage = { idx: 4, label: { en: 'Mature climax forest', id: 'Hutan klimaks matang' } };
  }

  return {
    sc,
    scenarioKey,
    year: yr,
    rainfallMm: rain,
    soilCm,
    canopyPct: canopy,
    species,
    stage,
  };
}
