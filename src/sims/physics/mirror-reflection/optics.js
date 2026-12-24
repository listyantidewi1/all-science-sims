// The geometry of the sim, without any drawing. Lengths in cm, y points down, angles in degrees.
export const RAD = Math.PI / 180;
export const WORLD = { w: 100, h: 69 };
export const MIRROR = 24; // length of a mirror in the game and at the half circle, in cm
export const TARGET = 3.2; // radius of the target

// Image task: the mirror stands at x = 50 and is 40 cm long; two children look in from the left.
export const WALL = { x: 50, y0: 13, y1: 53 };
export const EYES = [{ id: 'A', x: 13, y: 52 }, { id: 'B', x: 35, y: 55 }];
/** The way of the light from a point in front of the mirror to an eye: where it meets the mirror, and where it seems to come from. */
export function look(thing, eye) {
  const image = { x: 2 * WALL.x - thing.x, y: thing.y };
  const t = (WALL.x - eye.x) / (image.x - eye.x);
  const hit = { x: WALL.x, y: eye.y + t * (image.y - eye.y) };
  return { image, hit, seen: hit.y > WALL.y0 && hit.y < WALL.y1 };
}

// Game: `a` is the direction in which the shiny side of a mirror looks (0 = right, 90 = down). Books are x, y, w, h.
export const PUZZLES = [
  { torch: { x: 16, y: 50, a: 0 }, target: { x: 26, y: 13 }, mirrors: [{ x: 74, y: 50, a: 180 }], books: [] },
  { torch: { x: 16, y: 57, a: 0 }, target: { x: 88, y: 13 }, mirrors: [{ x: 34, y: 57, a: 200 }, { x: 34, y: 13, a: 90 }], books: [{ x: 52, y: 27, w: 9, h: 42 }] },
  { torch: { x: 14, y: 17, a: 90 }, target: { x: 90, y: 56 }, mirrors: [{ x: 14, y: 57, a: 270 }, { x: 47, y: 40, a: 180 }, { x: 82, y: 13, a: 90 }], books: [{ x: 25, y: 0, w: 8, h: 42 }, { x: 62, y: 35, w: 8, h: 34 }] },
];

const dot = (a, b) => a.x * b.x + a.y * b.y;
function segment(p, d, a, b) {
  const ex = b.x - a.x, ey = b.y - a.y, den = d.x * ey - d.y * ex;
  if (Math.abs(den) < 1e-9) return null;
  const t = ((a.x - p.x) * ey - (a.y - p.y) * ex) / den, s = ((a.x - p.x) * d.y - (a.y - p.y) * d.x) / den;
  return t > 1e-6 && s >= 0 && s <= 1 ? t : null;
}
export function ends(m, long = MIRROR) {
  const u = { x: -Math.sin(m.a * RAD), y: Math.cos(m.a * RAD) }; // along the glass
  return [{ x: m.x - (u.x * long) / 2, y: m.y - (u.y * long) / 2 }, { x: m.x + (u.x * long) / 2, y: m.y + (u.y * long) / 2 }];
}
/** Follow the light. Returns the points of its way, the bounces with their angles, and what stops it at the end. */
export function follow({ torch, target, mirrors, books }) {
  let p = { x: torch.x, y: torch.y }, d = { x: Math.cos(torch.a * RAD), y: Math.sin(torch.a * RAD) }, last = -1;
  const points = [p], bounces = [];
  let end = 'edge', which = -1;
  for (let n = 0; n < 12; n++) {
    let best = Infinity, kind = 'edge', idx = -1;
    const meet = (t, k, i = -1) => { if (t !== null && t < best) { best = t; kind = k; idx = i; } };
    if (d.x) meet(((d.x > 0 ? WORLD.w : 0) - p.x) / d.x, 'edge');
    if (d.y) meet(((d.y > 0 ? WORLD.h : 0) - p.y) / d.y, 'edge');
    for (const b of books) {
      const c = [{ x: b.x, y: b.y }, { x: b.x + b.w, y: b.y }, { x: b.x + b.w, y: b.y + b.h }, { x: b.x, y: b.y + b.h }];
      c.forEach((q, i) => meet(segment(p, d, q, c[(i + 1) % 4]), 'books'));
    }
    if (n) { // the torch itself: 15 cm long and 5 cm wide, behind the point where the light leaves it
      const u = { x: Math.cos(torch.a * RAD), y: Math.sin(torch.a * RAD) }, c = [[0, -2.5], [0, 2.5], [-15, 2.5], [-15, -2.5]].map(([a, b]) => ({ x: torch.x + a * u.x - b * u.y, y: torch.y + a * u.y + b * u.x }));
      c.forEach((q, i) => meet(segment(p, d, q, c[(i + 1) % 4]), 'torch'));
    }
    const o = { x: p.x - target.x, y: p.y - target.y }, b = dot(o, d), disc = b * b - (dot(o, o) - TARGET * TARGET);
    if (disc >= 0 && -b - Math.sqrt(disc) > 1e-6) meet(-b - Math.sqrt(disc), 'target');
    mirrors.forEach((m, i) => { if (i !== last) meet(segment(p, d, ...ends(m)), 'mirror', i); });
    p = { x: p.x + d.x * best, y: p.y + d.y * best };
    points.push(p);
    end = kind; which = idx;
    if (kind !== 'mirror') break;
    const m = mirrors[idx], normal = { x: Math.cos(m.a * RAD), y: Math.sin(m.a * RAD) }, along = dot(d, normal);
    if (along >= 0) { end = 'back'; break; } // the wooden back of the mirror
    const out = { x: d.x - 2 * along * normal.x, y: d.y - 2 * along * normal.y };
    bounces.push({ ...p, normal, from: { x: -d.x, y: -d.y }, out, angle: Math.acos(Math.min(1, -along)) / RAD, mirror: idx });
    d = out; last = idx; end = 'lost';
  }
  return { points, bounces, end, which, hit: end === 'target' };
}
