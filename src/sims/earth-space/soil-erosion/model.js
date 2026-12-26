// Pure classroom RUSLE-inspired soil erosion & terracing model (DOM-free).
// Simplified educational model: real erosion also depends on soil texture, storm duration, and terrace maintenance.

export const PRACTICES = {
  bare: {
    name: { en: 'Bare soil (cleared)', id: 'Tanah gundul (terbuka)' },
    short: { en: 'Bare soil', id: 'Tanah gundul' },
    defaultCover: 5,
    pFactor: 1.0,
    infilBonus: 0,
  },
  downslope: {
    name: { en: 'Down-slope furrows', id: 'Bajak searah lereng' },
    short: { en: 'Down-slope', id: 'Searah lereng' },
    defaultCover: 25,
    pFactor: 1.15,
    infilBonus: -5,
  },
  contour: {
    name: { en: 'Contour planting', id: 'Tanam mengikuti kontur' },
    short: { en: 'Contour', id: 'Kontur' },
    defaultCover: 55,
    pFactor: 0.48,
    infilBonus: 15,
  },
  terrace: {
    name: { en: 'Terracing (Terasering)', id: 'Terasering (Sawah berteras)' },
    short: { en: 'Terracing', id: 'Terasering' },
    defaultCover: 72,
    pFactor: 0.16,
    infilBonus: 32,
  },
  forest: {
    name: { en: 'Dense forest', id: 'Hutan lebat' },
    short: { en: 'Forest', id: 'Hutan lebat' },
    defaultCover: 95,
    pFactor: 0.06,
    infilBonus: 46,
  },
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function computeErosion({ practice = 'bare', slope = 22, rainfall = 60, cover = 5, minutes = 30 }) {
  const pr = PRACTICES[practice] || PRACTICES.bare;
  const sl = clamp(Number(slope) || 20, 5, 40);
  const rain = clamp(Number(rainfall) || 50, 10, 120);
  const cov = clamp(Number(cover) ?? pr.defaultCover, 0, 100);
  const mins = clamp(Number(minutes) || 0, 0, 60);

  const sinSl = Math.sin((sl * Math.PI) / 180);
  const sinRef = Math.sin((9 * Math.PI) / 180);
  const lsFactor = Math.pow(sinSl / sinRef, 1.35);
  const rFactor = Math.pow(rain / 40, 1.45);
  const cFactor = Math.max(0.03, Math.exp((-3.2 * cov) / 100));

  // Annual soil loss estimate (t/ha/yr); ~13 t/ha ≈ 1 mm of topsoil at bulk density 1.3 g/cm³
  const erosionRate = 48 * rFactor * lsFactor * cFactor * pr.pFactor;
  const annualDepthMm = erosionRate / 13;

  // Water balance: infiltration vs surface runoff
  const infiltrationPct = clamp(
    18 + 0.50 * cov + pr.infilBonus - 0.55 * (sl - 5) - 0.14 * (rain - 20),
    6,
    94,
  );
  const runoffPct = 100 - infiltrationPct;
  const turbidity = clamp(1 - Math.exp(-erosionRate / 45), 0.03, 0.98);
  const stormSedimentG = erosionRate * 0.25 * (mins / 60); // g per m² demo tray
  const waterCollectedL = (rain * (runoffPct / 100)) * (mins / 60); // L per m²

  // Risk band
  let risk = 'low';
  if (erosionRate >= 35) risk = 'severe';
  else if (erosionRate >= 10) risk = 'moderate';

  return {
    practice,
    pr,
    slope: sl,
    rainfall: rain,
    cover: cov,
    minutes: mins,
    erosionRate,
    annualDepthMm,
    infiltrationPct,
    runoffPct,
    turbidity,
    stormSedimentG,
    waterCollectedL,
    risk,
  };
}
