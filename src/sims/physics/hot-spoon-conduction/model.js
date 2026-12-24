// Heat along a spoon: one-dimensional conduction with loss at the surface (the equation of a cooling fin),
//   ρ c dT/dt = k d²T/dx² − h (P/A) (T − T_around),
// solved with small steps in space (0.5 mm; with 2 mm the ceramic spoon came out 6 % too slow) and, implicitly, in time: it cannot run out of control, however long the step.
//
// k: W/(m·K), ρ: kg/m³, c: J/(kg·K). Engineering ToolBox "Thermal Conductivity of Common Materials" and Wikipedia "List of
// thermal conductivities" (aluminium 237, stainless steel 3xx 16, porcelain 1.5, polypropylene 0.1–0.22, oak 0.17 across the
// grain; along the grain wood conducts about twice as well, which changes nothing that can be seen here).
// All five spoons have the same size, so that only the material differs.
export const SPOONS = [
  { id: 'wood', name: { en: 'Wood', id: 'Kayu' }, k: 0.17, rho: 700, c: 1700, color: '#b98a55' },
  { id: 'steel', name: { en: 'Steel', id: 'Baja' }, k: 16, rho: 8000, c: 500, color: '#b6bcc4' },
  { id: 'plastic', name: { en: 'Plastic', id: 'Plastik' }, k: 0.2, rho: 900, c: 1900, color: '#3f7fc0' },
  { id: 'aluminium', name: { en: 'Aluminium', id: 'Aluminium' }, k: 237, rho: 2700, c: 900, color: '#d5d8dc' },
  { id: 'ceramic', name: { en: 'Ceramic', id: 'Keramik' }, k: 1.5, rho: 2400, c: 900, color: '#f3f1ea' },
];

export const ROOM = 25;       // °C
export const MELT = 35;       // °C: butter melts little by little between about 28 and 36 °C
export const DEPTH = 5;       // cm of each spoon under water
export const FREE = 12;       // cm of each spoon above the water
export const END = 600;       // s: the clock stops after 10 minutes
export const SKIN = 33;       // °C, a finger
const WIDE = 0.010, THICK = 0.0025;                        // m, the handle
const RIM = (2 * (WIDE + THICK)) / (WIDE * THICK);         // P/A, 1/m
const AIR = 10, WATER = 500;                               // W/(m²·K): surface to still air (with radiation), water to surface
const DX = 0.05;                                           // cm
const N = Math.round((DEPTH + FREE) / DX), WET = Math.round(DEPTH / DX);

/** The temperatures along one spoon, from the tip of the bowl to the end of the handle. */
export function rod(spoon, room = ROOM) {
  const T = new Float64Array(N).fill(room), up = new Float64Array(N), rhs = new Float64Array(N);
  const heat = spoon.rho * spoon.c, pass = spoon.k / (DX / 100) ** 2;
  return {
    T,
    step(dt, water) {
      const g = (pass * dt) / heat;
      for (let i = 0; i < N; i++) {                        // three unknowns in each line: solved from one end to the other and back
        const wet = i < WET, s = ((wet ? WATER : AIR) * RIM * dt) / heat, l = i ? g : 0, r = i < N - 1 ? g : 0;
        const m = 1 + l + r + s + l * (i ? up[i - 1] : 0);
        up[i] = -r / m;
        rhs[i] = (T[i] + s * (wet ? water : room) + l * (i ? rhs[i - 1] : 0)) / m;
      }
      T[N - 1] = rhs[N - 1];
      for (let i = N - 2; i >= 0; i--) T[i] = rhs[i] - up[i] * T[i + 1];
    },
    /** Temperature `cm` above the water; negative under it. */
    at(cm) {
      const f = Math.max(0, Math.min(N - 1, (cm + DEPTH) / DX - 0.5)), i = Math.min(N - 2, Math.floor(f));
      return T[i] + (f - i) * (T[i + 1] - T[i]);
    },
  };
}

/** How strongly a material takes heat from a skin that touches it: √(k ρ c). Skin: 1000 (Wikipedia "Thermal effusivity"). */
const pull = (m) => Math.sqrt(m.k * m.rho * m.c);
/** The temperature where skin and spoon meet, in the first moment: the mean of the two, each with its own weight. */
export const touch = (spoon, room) => (pull(spoon) * room + 1000 * SKIN) / (pull(spoon) + 1000);
