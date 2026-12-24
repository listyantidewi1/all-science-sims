/**
 * What happens in the glass: 100 g of water and what the student puts in. Masses in g, times in s on the clock of the sim.
 *
 * Solubility: g in 100 g of water at 0, 10, … 100 °C (Wikipedia, "Solubility table").
 * Speed: 5 g of granulated sugar, stirred, need 89 s × e^(−0.0371 T): the curve that NPL (UK, 2020, "Measuring tap water
 * temperature using sugar") fitted to 35 measurements from 0 to 59 °C; hotter water follows the same curve here. Salt
 * needed a third of that time. The factors for cubes, powder and still water are rounded guesses from kitchen trials.
 */
export const WATER = 100;
const SUGAR = [181.9, 190.6, 201.9, 216.7, 235.6, 259.6, 288.8, 323.7, 365.1, 414.9, 476];
const SALT = [35.65, 35.72, 35.89, 36.09, 36.37, 36.69, 37.04, 37.46, 37.93, 38.47, 38.99];
const STILL = 5; // times slower without stirring
const NEVER = 180; // s: after three minutes nobody expects sand to dissolve any more

// slow: compared with granulated sugar. solid, dissolved: cm³ that one gram takes up. most: g that this glass can take.
export const THINGS = {
  cube: { family: 'sugar', table: SUGAR, slow: 2.2, solid: 0.63, dissolved: 0.63, most: 50 },
  sugar: { family: 'sugar', table: SUGAR, slow: 1, solid: 0.63, dissolved: 0.63, most: 300 },
  powder: { family: 'sugar', table: SUGAR, slow: 0.35, solid: 0.63, dissolved: 0.63, most: 300 },
  salt: { family: 'salt', table: SALT, slow: 0.33, solid: 0.46, dissolved: 0.37, most: 100 },
  sand: { family: 'sand', solid: 0.38, most: 100 },
  flour: { family: 'flour', solid: 0.67, most: 20 },
  oil: { family: 'oil', solid: 1.09, most: 50 },
};

export function solubility(id, T) {
  const { table } = THINGS[id];
  if (!table) return 0;
  const i = Math.min(9, Math.floor(T / 10));
  return table[i] + (table[i + 1] - table[i]) * (T / 10 - i);
}

/** How long a portion needs in fresh water. */
export function dissolveTime(id, T, stir, grams = 5) {
  return 89 * Math.exp(-0.0371 * T) * THINGS[id].slow * (stir ? 1 : STILL) * (grams / 5) ** 0.25;
}

/** state: 'fresh', 'dissolving', 'done', 'full' (saturated, some is left), 'growing' (crystals come back), 'mixing', 'never'. */
export function createGlass() {
  const g = {
    id: 'cube', T: 20, stir: false,
    added: 0, left: 0, // g put in; g that have not dissolved
    portion: 0, // g of solid when the last portion went in: the grains whose number stays the same while they shrink
    clock: 0, state: 'fresh',
    fair: true, stirred: 'no', // is the time of this test worth writing down, and was the water stirred
    afloat: 0, // part of the flour that makes the water cloudy; part of the oil in drops
    get dissolved() { return g.added - g.left; },
    get most() { return solubility(g.id, g.T); },
    /** How far the grains have shrunk: 1 as they went in, 0 gone. */
    get size() { return g.left > 0 ? Math.min(1, Math.cbrt(g.left / g.portion)) : 0; },
    get soluble() { return !!THINGS[g.id].table; },
    get volume() { const s = THINGS[g.id]; return WATER + g.left * s.solid + g.dissolved * (s.dissolved ?? 0); },
    get busy() { return ['dissolving', 'mixing', 'growing'].includes(g.state); },

    fresh() {
      Object.assign(g, { added: 0, left: 0, portion: 0, clock: 0, state: 'fresh', fair: true, stirred: g.stir ? 'yes' : 'no', afloat: 0 });
    },
    room() { return THINGS[g.id].most - g.added; },
    add(grams) {
      g.fair = g.added === 0;
      g.afloat = (g.afloat * g.left + grams * (g.id === 'flour' || g.id === 'oil' ? 0.7 : 0)) / (g.left + grams);
      g.added += grams;
      g.left += grams;
      g.portion = g.left;
      g.clock = 0;
      g.stirred = g.stir ? 'yes' : 'no';
      g.state = g.soluble ? 'dissolving' : 'mixing';
    },
    setT(T) {
      if (T === g.T) return;
      g.T = T;
      if (g.state === 'fresh') return;
      if (g.busy || g.state === 'full') g.fair = false;
      if (g.soluble && g.left > 0 && g.dissolved < g.most - 0.3) g.state = 'dissolving';
      else if (g.soluble && g.dissolved > g.most + 0.05) g.state = 'growing';
    },
    setStir(on) {
      if (on === g.stir) return;
      g.stir = on;
      if (g.state === 'fresh') g.stirred = on ? 'yes' : 'no';
      else if (g.busy) { g.stirred = 'partly'; g.fair = false; }
    },

    /** One step of dt seconds on the clock. */
    step(dt) {
      if (g.id === 'flour' || g.id === 'oil') {
        // the finest flour floats about for hours: the water does not become quite clear
        const goal = g.stir && g.added ? 1 : g.id === 'flour' && g.added ? 0.12 : 0, slow = g.id === 'oil' ? 9 : g.stir ? 5 : 95;
        g.afloat = goal + (g.afloat - goal) * Math.exp(-dt / slow);
      }
      if (!g.busy) return;
      g.clock += dt;
      if (g.state === 'mixing') { if (g.clock >= NEVER) g.state = 'never'; return; }
      const most = g.most;
      if (g.state === 'growing') { // in a real glass this takes hours or days
        const c = most + (g.dissolved - most) * Math.exp(-dt / 90);
        g.left = g.added - c;
        g.portion = Math.max(g.portion, g.left);
        if (c - most < 0.3) { g.left = g.added - most; g.portion = Math.max(g.portion, g.left); g.state = 'full'; }
        return;
      }
      const time = dissolveTime(g.id, g.T, g.stir, g.portion);
      for (let left = dt; left > 0 && g.state === 'dissolving';) {
        const h = Math.min(left, time / 60);
        left -= h;
        // Each grain shrinks at the same speed all over; the fuller the water, the slower (Hixson and Crowell, 1931).
        const less = (h / time) * Math.max(0, 1 - g.dissolved / most), y = g.size - less;
        if (y <= 0) { g.clock -= left + h * (1 - g.size / less); g.left = 0; g.state = 'done'; break; }
        g.left = g.portion * y ** 3;
        if (most - g.dissolved < 0.3 && g.added > most) { g.left = g.added - most; g.state = 'full'; g.clock -= left; }
      }
    },

    /** How many times faster than a real clock the clock of the sim runs: gently at first, faster when it takes long. */
    pace() {
      if (g.clock < 8) return 4;
      return g.clock < 360 ? 20 : Math.min(5000, 20 + (g.clock - 360) * 1.5);
    },
  };
  return g;
}
