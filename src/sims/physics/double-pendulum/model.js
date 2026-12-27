// Two rigid massless rods and two point masses, without friction. State: [θ1, ω1, θ2, ω2] in radians and seconds.
export const G = 9.81;
export const STEP = 1 / 1000; // s
export const LIMIT = 30;      // s, the longest trial
export const APART = 0.1;     // m between the two lower bobs: from here on the copies count as separated

function derivs([t1, w1, t2, w2], { m1, m2, L1, L2 }) {
  const d = t1 - t2, sd = Math.sin(d), cd = Math.cos(d);
  const den = 2 * m1 + m2 - m2 * Math.cos(2 * d);
  const a1 = (-G * (2 * m1 + m2) * Math.sin(t1) - m2 * G * Math.sin(t1 - 2 * t2)
    - 2 * sd * m2 * (w2 * w2 * L2 + w1 * w1 * L1 * cd)) / (L1 * den);
  const a2 = (2 * sd * (w1 * w1 * L1 * (m1 + m2) + G * (m1 + m2) * Math.cos(t1) + w2 * w2 * L2 * m2 * cd)) / (L2 * den);
  return [w1, a1, w2, a2];
}

function rk4(s, h, p) {
  const go = (k, f) => s.map((v, i) => v + k[i] * f);
  const k1 = derivs(s, p), k2 = derivs(go(k1, h / 2), p), k3 = derivs(go(k2, h / 2), p), k4 = derivs(go(k3, h), p);
  return s.map((v, i) => v + (h / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]));
}

/** Both bobs in metres from the pivot, y downwards. */
export function bobs([t1, , t2], { L1, L2 }) {
  const x1 = L1 * Math.sin(t1), y1 = L1 * Math.cos(t1);
  return { x1, y1, x2: x1 + L2 * Math.sin(t2), y2: y1 + L2 * Math.cos(t2) };
}

/** Kinetic plus potential energy in joules, zero with both rods hanging still. */
export function energy(s, p) {
  const [t1, w1, t2, w2] = s, { m1, m2, L1, L2 } = p, b = bobs(s, p);
  const v1 = (L1 * w1) ** 2;
  const v2 = v1 + (L2 * w2) ** 2 + 2 * L1 * L2 * w1 * w2 * Math.cos(t1 - t2);
  return 0.5 * m1 * v1 + 0.5 * m2 * v2 + m1 * G * (L1 - b.y1) + m2 * G * (L1 + L2 - b.y2);
}

/** A light upper bob can whip round: then the millisecond is divided so that no rod turns far in one step. */
function advance(s, h, p) {
  const d = derivs(s, p);
  const rate = Math.max(Math.abs(s[1]), Math.abs(s[3]), Math.sqrt(Math.max(Math.abs(d[1]), Math.abs(d[3]))));
  const n = Math.min(64, Math.max(1, Math.ceil((rate * h) / 0.02)));
  for (let i = 0; i < n; i++) s = rk4(s, h / n, p);
  return s;
}

/** The pendulum and a copy whose upper rod starts `delta` radians further. */
export function chaosTrial(p, step = STEP) {
  const trial = {
    a: [p.theta1, 0, p.theta2, 0],
    b: [p.theta1 + p.delta, 0, p.theta2, 0],
    time: 0,
    gap: 0,
    apartAt: null,
    history: [], // [time, gap] every 0.05 s, for the graph
    done: false,
  };
  let steps = 0;
  const every = Math.round(0.05 / step), last = Math.round(LIMIT / step);
  const measure = () => {
    const a = bobs(trial.a, p), b = bobs(trial.b, p);
    trial.gap = Math.hypot(a.x2 - b.x2, a.y2 - b.y2);
    if (steps % every === 0) trial.history.push([trial.time, trial.gap]);
    if (trial.apartAt === null && trial.gap >= APART) trial.apartAt = trial.time;
  };
  measure();
  trial.advanceTo = (t) => {
    while (!trial.done && (steps + 1) * step <= t + 1e-9) {
      trial.a = advance(trial.a, step, p);
      trial.b = advance(trial.b, step, p);
      trial.time = ++steps * step;
      measure();
      trial.done = steps >= last;
    }
  };
  return trial;
}
