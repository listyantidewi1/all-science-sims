/**
 * The tank and what the water does to a body in it. Lengths in cm, masses in g, so that the density of pure water is 1.
 * A body moves up and down only. The water carries as much as the water weighs that the body pushes aside (Archimedes);
 * how much that is follows from the true shape: `below` is the part of its volume that lies under each height.
 */
export const TANK = { width: 40, depth: 20, wall: 26, water: 17 }; // inside; `water` is the level with nothing in it
const G = 981; // cm/s²
const STEP = 1 / 600; // s
export const HOVER = 0.002; // a body this close to the density of the water neither rises nor sinks

/** Density of salt water at 20 °C, compared with pure water, from the grams of salt added to one litre of water. */
export function waterDensity(salt) {
  const percent = (100 * salt) / (1000 + salt);
  return 1 + 0.00703 * percent + 0.000022 * percent * percent;
}

/** The part of a body's volume that lies less than d above its lowest point (0 … 1). */
export function partBelow(body, d) {
  const n = body.below.length - 1, x = Math.min(1, Math.max(0, d / body.h)) * n, i = Math.min(n - 1, Math.floor(x));
  return body.below[i] + (body.below[i + 1] - body.below[i]) * (x - i);
}

/** Volume that pushes water aside when the body is all under water. A boat full of water counts only its clay, an open bottle its plastic. */
export const size = (body) => (body.flooded ? body.solid : body.volume);

/** Water that has run into an open bottle weighs with it, and fills room that otherwise pushes water aside. */
const inside = (body, rho) => (body.fill ? body.fill * body.room * rho : 0);

/** How much the body raises the water. Water that ran into the open bottle came out of the tank. */
export const pushedAside = (body, level) => partBelow(body, level - body.z) * (body.flooded ? body.solid : (body.hull ?? body.volume) - (body.fill ?? 0) * (body.room ?? 0));

/** What happens in the end: 'floats', 'hovers' or 'sinks'. Only the densities decide. */
export function fate(body, rho) {
  const own = body.mass / size(body);
  return Math.abs(own - rho) < HOVER * rho ? 'hovers' : own < rho ? 'floats' : 'sinks';
}

export function levelWith(bodies) {
  let level = TANK.water;
  for (let i = 0; i < 6; i++) level = TANK.water + bodies.reduce((v, b) => v + pushedAside(b, level), 0) / (TANK.width * TANK.depth);
  return level;
}

/** Move the free bodies by dt seconds. Returns the water level. */
export function move(bodies, free, dt, rho) {
  let level = levelWith(bodies);
  const steps = Math.max(1, Math.round(dt / STEP)), h = dt / steps;
  for (let s = 0; s < steps; s++) {
    if (s % 4 === 0) level = levelWith(bodies);
    for (const b of free) {
      if (b.room) { // an open bottle fills through its neck as soon as it lies in the water
        if (level > b.z + 0.2) b.fill = Math.min(1, b.fill + h / 1.7);
      }
      const total = b.mass + inside(b, rho), full = b.flooded ? b.solid : b.hull ?? b.volume, part = partBelow(b, level - b.z), aside = part * full;
      const moving = total + 0.5 * rho * aside;
      let push = rho * aside * G - total * G;
      if (part === 1 && fate(b, rho) === 'hovers') push = moving * (6 * (0.35 * level - b.z) - 4 * b.v); // it stays about where it is; drawn half-way down
      const across = full ** (2 / 3), v = b.v;
      const drag = 0.45 * rho * across * part * v * Math.abs(v); // ½ ρ c A v²
      const waves = part > 0 && part < 1 ? 0.5 * Math.sqrt(((rho * G * full) / b.h) * moving) : 1.2 * rho * across * part; // a body at the surface loses its swing to waves
      b.v = (v + (h * (push - drag)) / moving) / (1 + (h * waves) / moving);
      if (b.solid && !b.flooded) b.v = Math.max(b.v, -9); // the boat is set down gently, or water would run over its side
      b.z += b.v * h;
      if (b.z <= 0) { b.z = 0; b.v = b.v < -20 ? -0.15 * b.v : Math.max(0, b.v); }
      b.still = Math.abs(b.v) < 0.35 ? (b.still || 0) + h : 0;
    }
  }
  return level;
}

/** At rest long enough to say what the body does. An open bottle must be full first. */
export const settled = (b) => b.still > 0.25 && !(b.room && b.fill < 1);
