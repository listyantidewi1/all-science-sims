/**
 * Forty-two particles in a closed box, one unit wide and one unit high, y upwards.
 *
 * `phase` runs from 0 (solid) through 1 (liquid) to 2 (gas); in between, part of the particles has changed.
 *   solid   every particle is tied to its own place in a lattice and vibrates around it
 *   liquid  neighbours attract each other and gravity holds them at the bottom (Lennard-Jones force)
 *   gas     they only push each other away when they touch, and fly straight in between
 * All have the same typical speed at the same temperature, whatever their state, as real particles do.
 */
export const N = 42;
export const GAP = 0.087; // distance between neighbours that touch, in widths of the box
const ROW = Math.sqrt(3) / 2; // rows of a triangular lattice are this many gaps apart
const STEP = 0.001; // s
const DEPTH = 0.32; // of the liquid
const LJ_CUT = 2.3 * GAP;

/** Typical speed in widths of the box per second. The change with temperature is drawn larger than it really is. */
export const speed = (T) => 0.27 + 0.23 * ((T + 20) / 140);

function lattice(columns, gap, count = N) {
  const sites = [];
  const width = (columns - 0.5) * gap;
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / columns);
    sites.push({ x: 0.5 - width / 2 + ((i % columns) + (row % 2) / 2) * gap, y: GAP / 2 + row * ROW * gap, row });
  }
  return sites;
}

export function createParticles() {
  const list = Array.from({ length: N }, () => ({ x: 0, y: 0, vx: 0, vy: 0, fx: 0, fy: 0, site: null, tie: 0, home: false, lost: 0, gas: false }));
  let sites = [], order = [], floats = false, lift = 0, fresh = true, gap = GAP;

  /** The places of the lattice, and the order in which they melt (first to last). */
  function plan() {
    sites = fresh ? lattice(7, gap) : lattice(Math.floor(1 / gap - 0.5 + 0.02), gap);
    const top = Math.max(...sites.map((s) => s.y));
    const late = (s) => { // melts from the outside inwards; ice melts towards its top, because the rest floats
      if (!fresh) return s.y;
      return floats ? Math.hypot((s.x - 0.5) / 0.34, 1.7 * (1 - s.y / top)) : Math.hypot((s.x - 0.5) / 0.34, s.y / top);
    };
    order = sites.map((_, i) => i).sort((a, b) => late(sites[b]) - late(sites[a]));
  }

  /** Start with a fresh piece that has never melted, or (flat) with material that set in the dish earlier. */
  function reset({ iceLike, flat = false }) {
    floats = iceLike;
    gap = GAP * (iceLike ? 1.04 : 1); // ice takes a little more room than water
    fresh = !flat;
    lift = 0;
    plan();
    list.forEach((p, i) => Object.assign(p, { x: sites[i].x, y: sites[i].y, vx: 0, vy: 0, site: i, tie: 1, lost: 0, gas: false }));
  }

  function setPhase(phase) {
    const free = Math.round(Math.min(1, Math.max(0, phase)) * N);
    const gases = Math.round(Math.min(1, Math.max(0, phase - 1)) * N);
    if (free === N && fresh) { fresh = false; plan(); } // once melted, it sets in the shape of the box
    const solid = list.filter((p) => p.site !== null);
    if (solid.length > N - free) {
      const last = new Map(order.map((s, k) => [s, k]));
      solid.sort((a, b) => last.get(a.site) - last.get(b.site)).slice(0, solid.length - (N - free)).forEach((p) => { p.site = null; p.tie = 0; });
    } else {
      const taken = new Set(solid.map((p) => p.site));
      const empty = order.filter((s) => !taken.has(s)).reverse().slice(0, N - free - solid.length);
      for (const s of empty) {
        const near = list.filter((p) => p.site === null).sort((a, b) => Math.hypot(a.x - sites[s].x, a.y - sites[s].y) - Math.hypot(b.x - sites[s].x, b.y - sites[s].y))[0];
        near.site = s; near.tie = 0; near.lost = 0; near.gas = false;
      }
    }
    const flying = list.filter((p) => p.gas);
    if (flying.length > gases) flying.sort((a, b) => a.y - b.y).slice(0, flying.length - gases).forEach((p) => { p.gas = false; });
    else if (flying.length < gases) list.filter((p) => !p.gas && p.site === null).sort((a, b) => b.y - a.y).slice(0, gases - flying.length).forEach((p) => { p.gas = true; });
  }

  /** wobble: how far a tied particle strays from its place (typical distance each way, in gaps) */
  function step(dt, { T, wobble }) {
    const v = speed(T), kT = (v * v) / 2, eps = kT / 0.52, pull = (1.8 * eps) / GAP, stiff = kT / (wobble * GAP) ** 2;
    const held = list.filter((p) => p.site !== null);
    // What is left of a block of ice floats with nine tenths under water.
    let want = 0;
    if (floats && fresh && held.length && held.length < N) {
      const ys = held.map((p) => sites[p.site].y), low = Math.min(...ys) - GAP / 2, high = Math.max(...ys) + GAP / 2;
      const level = N * GAP * GAP * ROW * 1.06;
      want = Math.max(0, level - 0.9 * (high - low)) - low;
    }
    const steps = Math.max(1, Math.round(dt / STEP)), h = dt / steps;
    for (let s = 0; s < steps; s++) {
      lift += (want - lift) * Math.min(1, 3 * h);
      forces(eps, pull, stiff, 0.6 * pull);
      for (const p of list) {
        const rub = p.gas ? 0.25 : p.site !== null ? 8 : 2, keep = Math.exp(-rub * h), kick = Math.sqrt(kT * (1 - keep * keep));
        p.vx = p.vx * keep + p.fx * h + kick * normal();
        p.vy = p.vy * keep + p.fy * h + kick * normal();
        const fast = Math.hypot(p.vx, p.vy) / (3.5 * v);
        if (fast > 1) { p.vx /= fast; p.vy /= fast; }
        p.x += p.vx * h;
        p.y += p.vy * h;
        const r = GAP / 2;
        if (p.x < r) { p.x = r; p.vx = Math.abs(p.vx); } else if (p.x > 1 - r) { p.x = 1 - r; p.vx = -Math.abs(p.vx); }
        if (p.y < r) { p.y = r; p.vy = Math.abs(p.vy); } else if (p.y > 1 - r) { p.y = 1 - r; p.vy = -Math.abs(p.vy); }
        if (p.site !== null) {
          p.tie = Math.min(1, p.tie + h / 0.5);
          p.lost = p.home ? 0 : p.lost + h;
        }
      }
    }
  }

  function forces(eps, pull, stiff, stir) {
    for (const p of list) {
      p.fx = 0; p.fy = 0;
      p.home = false;
      if (p.site !== null) {
        p.home = p.tie === 1 && Math.hypot(sites[p.site].x - p.x, sites[p.site].y + lift - p.y) < 0.4 * GAP;
        const k = stiff * p.tie * p.tie, dx = sites[p.site].x - p.x, dy = sites[p.site].y + lift - p.y;
        const slow = p.home ? 1 : Math.max(1, (Math.hypot(dx, dy) * k) / (pull * 7)); // on the way to its place it must not shoot there
        p.fx = (dx * k) / slow;
        p.fy = (dy * k) / slow;
      } else if (!p.gas) {
        // Gravity, and the slow turning that heat from below gives to a liquid.
        const up = Math.min(1, p.y / DEPTH) * Math.PI;
        p.fx = stir * Math.sin(2 * Math.PI * p.x) * Math.cos(up);
        p.fy = -pull - stir * Math.cos(2 * Math.PI * p.x) * Math.sin(up);
      }
    }
    for (let i = 0; i < N; i++) {
      const a = list[i];
      for (let j = i + 1; j < N; j++) {
        const b = list[j];
        if ((a.home && b.home) || a.lost > 1.2 || b.lost > 1.2) continue; // in their places, which keep them apart; or stuck on the way there
        const dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy;
        if (d2 > LJ_CUT * LJ_CUT) continue;
        const near = Math.max(d2, (0.72 * GAP) ** 2), q = (GAP * GAP) / near, q3 = q * q * q;
        let f = (12 * eps * (q3 * q3 - q3)) / near; // > 0 pushes apart
        if (f < 0 && (a.gas || b.gas)) f = 0;
        a.fx -= f * dx; a.fy -= f * dy;
        b.fx += f * dx; b.fy += f * dy;
      }
    }
  }

  return { list, reset, setPhase, step, isFresh: () => fresh, sites: () => sites, lift: () => lift };
}

// Random numbers with a normal distribution, two at a time.
let spare = null;
function normal() {
  if (spare !== null) { const s = spare; spare = null; return s; }
  const r = Math.sqrt(-2 * Math.log(1 - Math.random())), a = 2 * Math.PI * Math.random();
  spare = r * Math.sin(a);
  return r * Math.cos(a);
}
