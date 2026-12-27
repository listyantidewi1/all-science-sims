export const TURNS = 2; // turns of the coil in one film

/** Flux (Wb) through all turns after `angle` radians; at 0 the face of the coil looks along the field. */
export const flux = (angle, { turns, B, area }) => turns * B * area / 1e4 * Math.cos(angle);
/** Voltage at the ends of the coil: minus the change of flux per second. */
export const coilVoltage = (angle, s) => s.turns * s.B * s.area / 1e4 * 2 * Math.PI * s.f * Math.sin(angle);
/** Voltage at the brushes. The commutator swaps the ends every half turn. */
export const output = (angle, s) => s.rings === 'split' ? Math.abs(coilVoltage(angle, s)) : coilVoltage(angle, s);

export function generator(s, part = 0) {
  const angle = part * TURNS * 2 * Math.PI, peak = coilVoltage(Math.PI / 2, s);
  return { angle, degrees: part * TURNS * 360, t: part * TURNS / s.f, flux: flux(angle, s), volts: output(angle, s), peak, effective: peak / Math.SQRT2 };
}
