// Densities in g/cm³ at room temperature (ice: 0 °C), rounded; volumes of the whole blocks in cm³.
export const BLOCKS = { wood: [0.5, 30], cork: [0.24, 40], ice: [0.92, 50], plastic: [1.2, 20], aluminium: [2.7, 20], iron: [7.9, 20], gold: [19.3, 10], x: [2.5, 30], y: [0.95, 40] };
export const LIQUIDS = [['oil', 0.9], ['water', 1], ['honey', 1.42]];
export const START = 50, EGG = 1.08; // cm³ of water in the cylinder; g/cm³ of a fresh egg
// Salt water at 20 °C: percentage of salt by mass, and density.
const BRINE = [[0, 0.998], [5, 1.034], [10, 1.071], [15, 1.109], [20, 1.148], [25, 1.189]];

export function brine(salt) { // grams of salt for each 100 g of water
  const percent = 100 * salt / (100 + salt), i = Math.min(BRINE.length - 2, Math.floor(percent / 5)), [a, u] = BRINE[i], [b, v] = BRINE[i + 1];
  return u + (v - u) * (percent - a) / (b - a);
}
/** The place where a block comes to rest: the liquid it floats on, and the part of it that is in that liquid. */
export function settle(rho, liquids) {
  let above = 0;
  for (let i = 0; i < liquids.length; i++) { if (rho < liquids[i][1]) return { layer: i, part: (rho - above) / (liquids[i][1] - above) }; above = liquids[i][1]; }
  return { layer: liquids.length, part: 0 };
}
export function density({ block, size, salt }) {
  const [rho, whole] = BLOCKS[block], V = whole / Number(size), water = brine(salt);
  return { rho, V, mass: rho * V, level: START + V, rest: settle(rho, LIQUIDS), water, egg: settle(EGG, [['water', water]]) };
}

// For an ellipsoid, the fraction of volume below a cut at relative height h
// is h²(3−2h). Shifting each horizontal section sideways preserves its area.
export function eggDepth(fraction) {
  let lo=0, hi=1;
  for(let i=0;i<32;i++) {
    const t=(lo+hi)/2;
    if(t*t*(3-2*t)<fraction) lo=t;
    else hi=t;
  }
  return (lo+hi)/2;
}
