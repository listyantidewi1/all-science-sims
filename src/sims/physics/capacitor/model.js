export const EPS0 = 8.854e-12, BREAKDOWN = 3e6; // F/m; V/m, the field at which air starts to conduct
export const KAPPA = { air: 1.0006, paper: 3.7, glass: 6, water: 80.4, unknown: 2.3 };

export const capacitance = (area, gap, sheet) => KAPPA[sheet] * EPS0 * area * 1e-4 / (gap * 1e-3); // cm², mm → F
const CHARGED = capacitance(100, 1, 'air'); // the plates as they are when the battery is taken off
/** A round length of the time axis: at least five time constants for charging and as much for discharging. */
export function axis(tau) { const step = 10 ** Math.floor(Math.log10(5 * tau)); return [1, 2, 5, 10].find((n) => n * step >= 5 * tau) * step; }

export function capacitor({ area, gap, sheet, volts, battery, rc, resistor }, part = 0) {
  const C = capacitance(area, gap, sheet), d = gap * 1e-3;
  if (rc === '1') {
    const tau = resistor * 1e6 * C, half = axis(tau), t = 2 * half * part;
    const at = (x) => x <= half ? volts * -Math.expm1(-x / tau) : volts * -Math.expm1(-half / tau) * Math.exp(-(x - half) / tau);
    return { C, tau, half, t, at, V: at(t), Q: C * at(t), charging: t < half, spark: false };
  }
  const V = battery === 'on' ? volts : CHARGED * volts / C, spark = sheet === 'air' && V / d > BREAKDOWN * 1.0000001;
  return { C, V, Q: C * V, E: V / d, spark };
}
