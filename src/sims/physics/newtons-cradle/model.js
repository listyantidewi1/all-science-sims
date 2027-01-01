// Identical steel balls that just touch at rest, each on a string of the same length.
export const G = 9.81;       // m/s²
export const LENGTH = 0.5;   // m, pivot to the centre of a ball
export const RADIUS = 0.031; // m
export const MASS = 1;       // kg, solid steel of that radius
const STEP = 1 / 1000;       // s

/** One Runge–Kutta step of a pendulum with air drag c (1/s). */
function swing({ theta, omega }, c, h) {
  const acc = (th, om) => -(G / LENGTH) * Math.sin(th) - c * om;
  const a1 = acc(theta, omega);
  const w2 = omega + (a1 * h) / 2, a2 = acc(theta + (omega * h) / 2, w2);
  const w3 = omega + (a2 * h) / 2, a3 = acc(theta + (w2 * h) / 2, w3);
  const w4 = omega + a3 * h, a4 = acc(theta + w3 * h, w4);
  return {
    theta: theta + (h * (omega + 2 * w2 + 2 * w3 + w4)) / 6,
    omega: omega + (h * (a1 + 2 * a2 + 2 * a3 + a4)) / 6,
  };
}

/**
 * Neighbours touch when their angles are equal: the pivots are one ball width apart, so the centres are too. An elastic
 * collision of equal masses swaps the two velocities. At equal angles that is the same as swapping the whole states, so
 * putting the states back in order of angle carries out every collision of the step, without pushing balls apart.
 */
function collide(balls) {
  return balls.sort((a, b) => a.theta - b.theta || a.omega - b.omega);
}

export const speed = (ball) => LENGTH * Math.abs(ball.omega);
export const momentum = (balls) => balls.reduce((p, b) => p + MASS * LENGTH * b.omega * Math.cos(b.theta), 0);
export const kinetic = (balls) => balls.reduce((e, b) => e + 0.5 * MASS * (LENGTH * b.omega) ** 2, 0);

/** A trial: `lifted` balls let go together at `angle` radians from the left (or from the right). */
export function cradleTrial({ count, lifted, angle, drag, side = 'left' }) {
  const sign = side === 'left' ? -1 : 1;
  const trial = {
    balls: Array.from({ length: count }, (_, i) => {
      const up = side === 'left' ? i < lifted : i >= count - lifted;
      return { theta: up ? sign * angle : 0, omega: 0 };
    }),
    time: 0,
    before: null, // { moving, speed, momentum, kinetic } on the last step before the first impact
    after: null,  // the same just after it, and `angle` once the balls on the far side stop rising
    done: false,
  };
  let steps = 0;
  const measure = () => {
    const moving = trial.balls.filter((b) => speed(b) > 0.01 * Math.sqrt(G * LENGTH) * Math.sin(angle / 2));
    return {
      moving: moving.length,
      speed: moving.length ? speed(moving[0]) : 0,
      momentum: Math.abs(momentum(trial.balls)),
      kinetic: kinetic(trial.balls),
    };
  };
  const far = () => (side === 'left' ? trial.balls[count - 1] : trial.balls[0]);
  function step() {
    const next = trial.balls.map((b) => swing(b, drag, STEP));
    const hit = !trial.after && next.some((b) => b.theta * sign < 0);
    if (hit) trial.before = measure();
    const rising = trial.after && !trial.done ? Math.abs(far().theta) : 0;
    trial.balls = collide(next);
    trial.time = ++steps * STEP;
    if (hit) trial.after = { ...measure(), angle: null };
    else if (rising && Math.abs(far().theta) < rising) {
      trial.after.angle = rising;
      trial.done = true;
    }
  }
  trial.advanceTo = (t) => { while ((steps + 1) * STEP <= t + 1e-9) step(); };
  trial.toImpact = () => { for (let i = 0; i < 20000 && !trial.after; i++) step(); };
  trial.finish = () => { for (let i = 0; i < 20000 && !trial.done; i++) step(); };
  return trial;
}
