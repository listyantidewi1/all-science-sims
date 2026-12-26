// Pure Vernier Caliper (0.05 mm) & Micrometer Screw Gauge (0.01 mm) reading engine.

export const OBJECTS = {
  bolt: { name: { en: 'Steel bolt (8.42 mm)', id: 'Baut baja (8,42 mm)' }, sizeMm: 8.42, color: '#94a3b8' },
  coin: { name: { en: 'Coin thickness (1.85 mm)', id: 'Tebal koin (1,85 mm)' }, sizeMm: 1.85, color: '#fbbf24' },
  marble: { name: { en: 'Glass marble (16.35 mm)', id: 'Kelereng kaca (16,35 mm)' }, sizeMm: 16.35, color: '#38bdf8' },
  wire: { name: { en: 'Copper wire (1.28 mm)', id: 'Kawat tembaga (1,28 mm)' }, sizeMm: 1.28, color: '#fb923c' },
  m1: { name: { en: 'Mystery A (read scale!)', id: 'Misteri A (baca skala!)' }, sizeMm: 12.65, color: '#c084fc', mystery: true },
  m2: { name: { en: 'Mystery B (read scale!)', id: 'Misteri B (baca skala!)' }, sizeMm: 4.73, color: '#4ade80', mystery: true },
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number(v) || 0));

export function readCaliper(sizeMm) {
  // 20-division Vernier scale (least count = 0.05 mm; vernier spacing = 0.95 mm)
  const clamped = clamp(sizeMm, 0, 25);
  const snapped = Math.round(clamped * 20) / 20;
  const mainMm = Math.floor(snapped + 1e-6);
  const vernierTick = Math.round((snapped - mainMm) / 0.05); // 0..19
  const vernierMm = vernierTick * 0.05;
  const totalMm = mainMm + vernierMm;
  return {
    tool: 'caliper',
    leastCountMm: 0.05,
    uncertaintyMm: 0.025,
    mainMm,
    vernierTick,
    vernierMm,
    alignedMainMm: mainMm + vernierTick, // exact main-scale mm tick that lines up with vernierTick!
    totalMm,
    totalCm: totalMm / 10,
  };
}

export function readMicrometer(sizeMm) {
  // 50-division thimble per 0.50 mm pitch (least count = 0.01 mm)
  const clamped = clamp(sizeMm, 0, 25);
  const snapped = Math.round(clamped * 100) / 100;
  const halfSteps = Math.floor((snapped + 1e-6) / 0.5);
  const sleeveMm = halfSteps * 0.5;
  const thimbleTick = Math.round((snapped - sleeveMm) / 0.01); // 0..49
  const thimbleMm = thimbleTick * 0.01;
  const totalMm = sleeveMm + thimbleMm;
  return {
    tool: 'micrometer',
    leastCountMm: 0.01,
    uncertaintyMm: 0.005,
    sleeveMm,
    hasHalfMm: halfSteps % 2 === 1,
    thimbleTick,
    thimbleMm,
    totalMm,
    totalCm: totalMm / 10,
  };
}

export function measureInstrument(tool, sizeMm) {
  return tool === 'micrometer' ? readMicrometer(sizeMm) : readCaliper(sizeMm);
}
