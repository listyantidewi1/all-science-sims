export const E_CHARGE = 1.602177e-19, U = 1.660539e-27; // C, kg
export const PARTICLES = {
  electron: [{ q: -1, m: 9.10938e-31 }], proton: [{ q: 1, m: 1.672622e-27 }], alpha: [{ q: 2, m: 6.644657e-27 }],
  unknown: [{ q: 1, m: 5.007357e-27 }], 'ms-ne': [{ q: 1, m: 19.992 * U }, { q: 1, m: 21.991 * U }],
};
export const BEAM = 4.2e5, PLATE = 0.08, HALF = 0.04, REACH = 0.24; // m/s, and in m: length of the plates, half their distance, half the detector

/** Exact path in crossed fields. x to the right, y up; `out` is +1 for a magnetic field towards you, and E points up for it. */
export function place(t, { q, m }, v, B, E, out) {
  const w = Math.abs(q) * E_CHARGE * B / m, drift = E / B, u = v - drift;
  return [drift * t + u / w * Math.sin(w * t), -Math.sign(q) * out * u / w * (1 - Math.cos(w * t))];
}
export function lorentz({ particle, v, B, side, selector, field }, part = 0) {
  const out = side === '1' ? 1 : -1, crossed = selector === '1', speed = crossed ? BEAM : v * 1e5, E = crossed ? field * 1e3 : 0;
  const paths = PARTICLES[particle].map((p) => {
    const at = (t) => place(t, p, speed, B, E, out);
    if (!crossed) { const time = Math.PI * p.m / (Math.abs(p.q) * E_CHARGE * B), landing = at(time)[1]; return { at, time, landing, hits: Math.abs(landing) <= REACH }; }
    // Between the plates the beam ends on the screen, on a plate, or it is turned back.
    const dt = PLATE / speed / 400; let i = 1; for (; i < 4000; i++) { const [x, y] = at(i * dt); if (x >= PLATE || x < 0 || Math.abs(y) >= HALF) break; }
    let low = (i - 1) * dt, high = i * dt; for (let k = 0; k < 40; k++) { const t = (low + high) / 2, [x, y] = at(t); if (x >= PLATE || x < 0 || Math.abs(y) >= HALF) high = t; else low = t; }
    return { at, time: high, landing: at(high)[1], hits: Math.abs(at(high)[0] - PLATE) < 1e-6 };
  });
  const time = Math.max(...paths.map((p) => p.time));
  return { paths, time, t: time * part, crossed, out, done: part >= 1 };
}
