// A light planet around a fixed star. Distances in AU, times in years, star mass in Suns, so G·M(Sun) = 4π².
export const GM_SUN = 4 * Math.PI ** 2;
export const KMS = 149597870.7 / (365.25 * 86400); // km/s in 1 AU per year
export const STAR = 0.05; // AU: closer than this counts as falling into the star
export const FAR = 12;    // AU: a planet with enough energy to escape is followed up to here

/** Acceleration is GM/r² towards the star; one Runge–Kutta step. */
function rk4(s, h, gm) {
  const d = ([x, y, vx, vy]) => { const k = -gm / Math.hypot(x, y) ** 3; return [vx, vy, k * x, k * y]; };
  const go = (k, f) => s.map((v, i) => v + k[i] * f);
  const k1 = d(s), k2 = d(go(k1, h / 2)), k3 = d(go(k2, h / 2)), k4 = d(go(k3, h));
  return s.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/** Launch at `r` AU with `v` km/s, `angle` degrees from the direction away from the star (90 is sideways). */
export function orbitTrial({ mass, r, v, angle }) {
  const gm = GM_SUN * mass, a = (angle * Math.PI) / 180, speed = v / KMS;
  const energy = speed ** 2 / 2 - gm / r; // AU²/yr², per unit of mass
  const trial = {
    s: [r, 0, speed * Math.cos(a), speed * Math.sin(a)],
    time: 0,
    energy,
    bound: energy < 0,
    near: r,
    far: r,
    fastest: v,
    slowest: v,
    period: null,
    end: null, // 'orbit' after one full turn, 'star' or 'escape'
    path: [{ x: r, y: 0, t: 0, swept: 0 }],
  };
  let turned = 0, swept = 0;
  const stepSize = () => 0.005 * Math.sqrt(Math.hypot(trial.s[0], trial.s[1]) ** 3 / gm);
  const radial = (s) => s[0] * s[2] + s[1] * s[3]; // its sign says whether the planet moves out or in
  const kms = (s) => Math.hypot(s[2], s[3]) * KMS;

  /** The extremes lie between two steps, where the planet stops moving in or out: find that moment. */
  function turningPoint(s, h) {
    let lo = 0, hi = h;
    const sign = Math.sign(radial(s));
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (Math.sign(radial(rk4(s, mid, gm))) === sign) lo = mid; else hi = mid;
    }
    return rk4(s, hi, gm);
  }
  function note(s) {
    const d = Math.hypot(s[0], s[1]);
    trial.near = Math.min(trial.near, d);
    trial.far = Math.max(trial.far, d);
    trial.fastest = Math.max(trial.fastest, kms(s));
    trial.slowest = Math.min(trial.slowest, kms(s));
  }
  function step(h) {
    const s = trial.s, next = rk4(s, h, gm), drawing = !trial.period;
    const turn = Math.atan2(s[0] * next[1] - s[1] * next[0], s[0] * next[0] + s[1] * next[1]);
    if (radial(s) * radial(next) < 0) note(turningPoint(s, h));
    if (!trial.end && turned + turn >= 2 * Math.PI) {
      trial.period = trial.time + (h * (2 * Math.PI - turned)) / turn;
      trial.end = 'orbit';
    }
    turned += turn;
    swept += (s[0] * next[1] - s[1] * next[0]) / 2;
    trial.s = next;
    trial.time += h;
    const d = Math.hypot(next[0], next[1]);
    if (!trial.end) note(next);
    if (d < STAR) trial.end = 'star';
    else if (!trial.bound && d > FAR) trial.end = 'escape';
    if (drawing) trial.path.push({ x: next[0], y: next[1], t: trial.time, swept });
  }
  const stopped = () => trial.end === 'star' || trial.end === 'escape';
  trial.advanceTo = (t) => {
    for (let i = 0; i < 20000 && !stopped() && trial.time < t - 1e-12; i++) step(Math.min(stepSize(), t - trial.time));
  };
  trial.finish = () => { for (let i = 0; i < 100000 && !trial.end; i++) step(stepSize()); };
  /** The part of the path that starts at time t0 and lasts dt, and the area the line to the star sweeps in it. */
  trial.sector = (t0, dt) => {
    const at = (t) => {
      const i = Math.max(1, trial.path.findIndex((p) => p.t >= t)), a = trial.path[i - 1], b = trial.path[i];
      const f = (t - a.t) / (b.t - a.t);
      return Object.fromEntries(['x', 'y', 't', 'swept'].map((k) => [k, a[k] + f * (b[k] - a[k])]));
    };
    const from = at(t0), to = at(t0 + dt);
    return { points: [from, ...trial.path.filter((p) => p.t > t0 && p.t < t0 + dt), to], area: to.swept - from.swept };
  };
  return trial;
}
