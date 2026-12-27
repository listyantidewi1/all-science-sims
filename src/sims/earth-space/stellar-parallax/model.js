// Nominal distances in pc. Named examples use only the approximate distance,
// projected onto the same ideal observing axis as the fictional stars.
export const distances = {proxima:1.30, sirius:2.64, vega:7.7, polaris:133, x:25};
export function observe({target, distance, drift}, fraction) {
  const pc = target === 'custom' ? distance : distances[target];
  const theta = 2 * Math.PI * fraction;
  const baseline = -Math.cos(theta); // Earth x in AU, projected across the line of sight
  const offset = -1000 * baseline / pc + drift * fraction;
  return {month:12 * fraction, baseline, along:-Math.sin(theta),
    offset:Math.abs(offset)<1e-10 ? 0 : offset, known:target==='x' ? null : pc};
}
