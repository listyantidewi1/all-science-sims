// The numbers of the pulley sim, without any drawing.
export const G = 9.8; // N/kg
export const LIFT = 0.5; // m: every crate is lifted to the same mark
export const D = 0.3; // m: from the rope on one side of a wheel to the rope on its other side

// top: wheels at the beam. low: wheels that move with the crate. parts: the pieces of rope that pull the crate up.
export const SETUPS = [
  { id: '1', top: 1, low: 0, name: { en: '1 wheel at the top', id: '1 roda di atas' } },
  { id: '2', top: 1, low: 1, name: { en: '1 at the top + 1 moving', id: '1 di atas + 1 bergerak' } },
  { id: '3', top: 2, low: 1, name: { en: '2 at the top + 1 moving', id: '2 di atas + 1 bergerak' } },
  { id: '4', top: 2, low: 2, name: { en: '2 at the top + 2 moving', id: '2 di atas + 2 bergerak' } },
  { id: '5', top: 3, low: 2, name: { en: '3 at the top + 2 moving', id: '3 di atas + 2 bergerak' } },
  { id: '6', top: 3, low: 3, name: { en: '3 at the top + 3 moving', id: '3 di atas + 3 bergerak' } },
  { id: 'top2', top: 2, low: 0, name: { en: '2 wheels at the top', id: '2 roda di atas' } },
  { id: 'up', top: 0, low: 1, up: true, name: { en: '1 moving wheel, pull up', id: '1 roda bergerak, tarik ke atas' } },
];
export const FRICTION = {
  none: { keep: 1, name: { en: 'None', id: 'Tidak ada' } },
  good: { keep: 0.95, name: { en: 'Good wheels (5% lost)', id: 'Roda bagus (hilang 5%)' } },
  rusty: { keep: 0.9, name: { en: 'Rusty wheels (10% lost)', id: 'Roda berkarat (hilang 10%)' } },
};

/** The pull in each piece of rope that holds the crate, for a pull of 1 at the hand: every wheel on the way keeps a share. */
export function shares(setup, keep) {
  if (setup.id === 'top2') return [keep * keep];
  if (setup.up) return [1, keep];
  return Array.from({ length: setup.top + setup.low }, (_, i) => keep ** (i + 1));
}
export const partsOf = (setup) => shares(setup, 1).length;

/** kg: mass of the crate. The pull (N) that lifts it slowly and steadily, and what each piece of rope then carries. */
export function lifting(setup, kg, friction = 'none') {
  const each = shares(setup, FRICTION[friction].keep), weight = kg * G, pull = weight / each.reduce((a, b) => a + b, 0);
  return { weight, pull, parts: each.map((k) => k * pull) };
}

/**
 * Where everything is, in metres. x: to the right, 0 is the rope to the hand. y: up, 0 is the floor.
 * h: how high the crate has been lifted. The rope is a chain of straight pieces and half circles, from its fixed end to the
 * hand; `length` stays the same for every h, because the hand end moves `parts` times as far as the crate.
 */
export const TOP = 3.88, LOW = 0.99, HOOK = 0.7; // the axles at the beam, the axles at the crate, the hook (crate on the floor)
export const BEAM = 4.2, TIE = 0.075; // the lower side of the beam; the rope is tied to a shackle this far below it
export function rig(setup, h = 0) {
  const n = partsOf(setup), R = D / 2, low = LOW + h, wheels = [], pieces = [];
  const line = (x0, y0, x1, y1) => pieces.push({ x0, y0, x1, y1, len: Math.hypot(x1 - x0, y1 - y0) });
  const half = (cx, cy, from, turn) => pieces.push({ cx, cy, r: R, from, turn, len: R * Math.abs(turn) });
  let load, end, hand;
  if (setup.up) {
    load = -R; hand = 1.32 + 2 * h; end = { x: -D, y: BEAM - TIE, at: 'beam' };
    line(-D, BEAM - TIE, -D, low); half(-R, low, Math.PI, Math.PI); line(0, low, 0, hand);
    wheels.push({ x: -R, y: low, low: true, turn: -h / R });
  } else if (setup.id === 'top2') {
    const x = [-0.75, -R]; load = x[0] - R; end = { x: load, y: HOOK + h, at: 'hook' };
    hand = handStart(1) - h;
    line(load, HOOK + h, load, TOP); pieces.push({ cx: x[0], cy: TOP, r: R, from: Math.PI, turn: -Math.PI / 2, len: (R * Math.PI) / 2 });
    line(x[0], TOP + R, x[1], TOP + R); pieces.push({ cx: x[1], cy: TOP, r: R, from: Math.PI / 2, turn: -Math.PI / 2, len: (R * Math.PI) / 2 }); line(0, TOP, 0, hand);
    wheels.push({ x: x[1], y: TOP, turn: h / R }, { x: x[0], y: TOP, turn: h / R });
  } else {
    const odd = n % 2 === 1; load = (-(n + 1) * D) / 2; hand = handStart(n) - n * h;
    end = { x: -n * D, y: odd ? (n === 1 ? HOOK + h : low - 0.15) : BEAM - TIE, at: odd ? (n === 1 ? 'hook' : 'bar') : 'beam' };
    // from the fixed end to the hand: up and down in turn, a wheel after every piece
    let y = end.y;
    for (let k = n; k >= 1; k--) {
      const up = k % 2 === 1, to = up ? TOP : low, cx = -k * D + R;
      line(-k * D, y, -k * D, to); half(cx, to, Math.PI, up ? -Math.PI : Math.PI);
      wheels.push({ x: cx, y: to, low: !up, turn: ((n - k + 1) * h * (up ? 1 : -1)) / R }); y = to;
    }
    line(0, TOP, 0, hand);
  }
  return { n, load, end, hand, wheels, pieces, length: pieces.reduce((a, p) => a + p.len, 0) };
}
/** Height of the end of the rope before the pull. The rope of a set-up is just long enough for the way that the hand has to go. */
export function handStart(n) { return Math.max(1.72, 0.2 + n * LIFT) + 0.36; }
