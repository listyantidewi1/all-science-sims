export const ROOM = 20, FLAME = 300, CELLS = 40; // °C, °C, parts of the rod
export const MATERIALS = {
  copper: { name: { en: 'copper', id: 'tembaga' }, alpha: 1.0,  color: '#b87333' },
  steel:  { name: { en: 'steel', id: 'baja' },     alpha: 0.18, color: '#94a3b8' },
  glass:  { name: { en: 'glass', id: 'kaca' },     alpha: 0.03, color: '#bae6fd' },
  wood:   { name: { en: 'wood', id: 'kayu' },      alpha: 0.006, color: '#a16207' },
};
export const CANS = { black: 0.95, shiny: 0.1 }; // part of the radiation that is taken in

/** Temperatures along the rod after dt seconds, with one end in the flame. */
export function stepRod(rod, material, dt) {
  const a = MATERIALS[material].alpha * 60;
  // Explicit steps stay stable only while a·h < 0.5, so a long frame on a slow device needs more of them.
  const steps = Math.max(4, Math.ceil(a * dt / 0.25)), h = dt / steps;
  for (let s = 0; s < steps; s++) {
    const next = rod.slice();
    next[0] += (FLAME - rod[0]) * 3 * h;
    for (let i = 1; i < CELLS - 1; i++) {
      next[i] += a * (rod[i - 1] - 2 * rod[i] + rod[i + 1]) * h - (rod[i] - ROOM) * 0.05 * h;
    }
    next[CELLS - 1] += a * (rod[CELLS - 2] - rod[CELLS - 1]) * h - (rod[CELLS - 1] - ROOM) * 0.05 * h;
    rod = next;
  }
  return rod;
}

/** Temperature of a can after dt seconds under a lamp of `lamp` percent. It loses heat to the room all the time. */
export const stepCan = (T, can, lamp, dt) => {
  const steady = ROOM + CANS[can] * lamp * 0.75;
  return steady + (T - steady) * Math.exp(-0.04 * dt);
};

// Qualitative two-roll circulation. The components have zero divergence and
// no flow across a wall. The heater sets the strength, not a measured speed.
export function current(x,y,strength) {
  const a=2*Math.PI*x,b=Math.PI*y;
  return [-strength*Math.sin(a)*Math.cos(b),2*strength*Math.cos(a)*Math.sin(b)];
}
