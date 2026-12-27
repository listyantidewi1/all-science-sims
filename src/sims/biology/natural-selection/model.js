// Darkness from 0 (white) to 100 (black). Every generation half of the beetles are caught, then each survivor has two young.
export const GENERATIONS = 40, SPREAD = { none: 0, small: 4, large: 12 };
export const GROUND = { sand: () => 20, lava: () => 85, change: (g) => (g < 20 ? 20 : 85), nobody: () => 50, x: () => 36 };

function random(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const clamp = (v) => Math.max(0, Math.min(100, v));

// A beetle that differs by 15 steps from the ground is caught twice as easily as one that matches, by 30 steps five times.
const seen = (dark, ground) => 1 + ((dark - ground) / 15) ** 2;

const cache = new Map();
export function history({ place, size, spread, repeat }) {
  const key = [place, size, spread, repeat].join();
  if (cache.has(key)) return cache.get(key);
  const next = random(1009 * Number(repeat) + Number(size)), n = Number(size), gauss = () => Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next());
  let beetles = Array.from({ length: n }, () => clamp(50 + 14 * gauss()));
  const film = [beetles];
  for (let g = 0; g < GENERATIONS; g++) {
    const ground = GROUND[place](g), left = beetles.slice();
    for (let k = 0; k < n / 2; k++) {
      const chance = left.map((dark) => (place === 'nobody' ? 1 : seen(dark, ground)));
      let pick = next() * chance.reduce((a, b) => a + b, 0), i = 0;
      while (i < left.length - 1 && (pick -= chance[i]) > 0) i++;
      left.splice(i, 1);
    }
    beetles = left.flatMap((dark) => [0, 1].map(() => clamp(dark + (2 * next() - 1) * SPREAD[spread])));
    film.push(beetles);
  }
  if (cache.size > 40) cache.clear();
  cache.set(key, film);
  return film;
}
export const mean = (beetles) => beetles.reduce((a, b) => a + b, 0) / beetles.length;
export function at(s, fraction) {
  const generation = Math.round(fraction * GENERATIONS), beetles = history(s)[generation];
  return { generation, beetles, mean: mean(beetles), light: Math.min(...beetles), dark: Math.max(...beetles), ground: GROUND[s.place](generation) };
}
