// Pure stomatal conductance, vapor pressure deficit (Tetens), and bubble-potometer transpiration model.

/** Saturation vapor pressure of water (kPa) via Tetens equation at T (°C). */
export function satVaporKpa(tempC) {
  return 0.6108 * Math.exp((17.27 * tempC) / (tempC + 237.3));
}

export function evaluateTranspiration({ light = 70, humidity = 50, wind = 2.0, temp = 25, soilWater = 80 }) {
  const L = Math.min(100, Math.max(0, Number(light) || 0));
  const RH = Math.min(100, Math.max(10, Number(humidity) || 10));
  const W = Math.min(10, Math.max(0, Number(wind) || 0));
  const T = Math.min(40, Math.max(10, Number(temp) || 10));
  const S = Math.min(100, Math.max(0, Number(soilWater) || 0));

  // Stomatal opening fraction [0.05..1.0]: opens with light (Michaelis-like), closes sharply under drought stress
  const lightFactor = 0.06 + 0.94 * (L / (L + 22));
  const waterFactor = S < 15 ? 0.08 + 0.25 * (S / 15) : S < 40 ? 0.33 + 0.67 * ((S - 15) / 25) : 1.0;
  // Mild heat closure above 36°C
  const heatFactor = T > 35 ? Math.max(0.55, 1 - (T - 35) * 0.07) : 1.0;
  const aperture = Math.min(1, Math.max(0.05, lightFactor * waterFactor * heatFactor));

  // Vapor pressure deficit (kPa): driving force for evaporation from moist leaf interior (100% RH) to air
  const es = satVaporKpa(T);
  const vpd = Math.max(0, es * (1 - RH / 100));

  // Boundary-layer conductance increases as wind thins the still humid layer around the leaf
  const windFactor = 1 + 0.55 * Math.sqrt(W);

  // Leafy shoot transpiration rate in mm^3/min (typical classroom potometer range: ~0.2 to ~40 mm^3/min)
  // Include tiny cuticular evaporation even when stomata are nearly closed
  const gTotal = 0.04 + 0.96 * aperture;
  const rateMm3Min = 7.5 * gTotal * vpd * windFactor;

  // Capillary tube bore diameter = 1.0 mm => cross-sectional area = pi * 0.5^2 = 0.7854 mm^2
  const tubeAreaMm2 = Math.PI * 0.25;
  const bubbleSpeedMmMin = rateMm3Min / tubeAreaMm2;

  const guardState = aperture > 0.65 ? 'open' : aperture > 0.25 ? 'partial' : 'closed';
  return {
    light: L,
    humidity: RH,
    wind: W,
    temp: T,
    soilWater: S,
    aperture,
    vpd,
    rateMm3Min,
    bubbleSpeedMmMin,
    guardState,
  };
}
