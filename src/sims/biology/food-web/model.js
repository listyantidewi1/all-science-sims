/**
 * The rice field in numbers. Every kind is measured against its own start: 1 = as many as at the start (the sim shows 100).
 *
 * For each animal: dB/dt = rate · B · [ food − own deaths − eaten by others ]; all three are shares that add up at the start.
 * - food: what it eats, in the shares of EATS, with a stomach that can be full and prey that hides when it is rare
 *   (Holling type III, several kinds of prey);
 * - own deaths: age, illness, no room left; the more crowded, the more deaths (CROWD);
 * - eaten: the share that each hunter takes at the start (EATEN), changed by the number of hunters and of prey.
 * The rice grows towards a limit (the field is full at LIMIT) and as fast as the soil has nutrients. Decomposers turn what is
 * dead into nutrients; rain and river water bring a little too (WATER). `litter` = dead remains, `soil` = nutrients.
 *
 * Diet of the snake: 84 spitting cobras from rice fields in Central Java had eaten 59 % mammals, probably rats, and for the
 * most part frogs besides (Boeadi et al. 1998). The other shares and the rates are estimates: small animals multiply fast,
 * large ones slowly. The directions of the changes are the point, not the exact numbers.
 */
export const IDS = ['rice', 'hopper', 'rat', 'frog', 'snake', 'eagle', 'decomposer'];
export const EATS = {
  hopper: { rice: 1 },
  rat: { rice: 1 },
  frog: { hopper: 1 },
  snake: { rat: 0.6, frog: 0.4 },
  eagle: { rat: 0.6, snake: 0.2, frog: 0.2 },
};
const EATEN = { // share of the deaths at the start
  rice: { rat: 0.25, hopper: 0.15 },
  hopper: { frog: 0.6 },
  rat: { snake: 0.35, eagle: 0.25 },
  frog: { snake: 0.5, eagle: 0.15 },
  snake: { eagle: 0.4 },
  eagle: {},
};
const RATE = { rice: 6, hopper: 7, rat: 4, frog: 2, snake: 0.9, eagle: 0.6, decomposer: 8 }; // renewed so many times a year
const CROWD = 0.6, FULL = 0.8, LIMIT = 2, WATER = 0.2, GONE = 0.03, HIDE = 1.8; // HIDE > 1: the last few of a kind are hard to find
const ANIMALS = Object.keys(EATS);

/** A few come back from the fields around. */
export const FEW = 0.15;
export const start = () => ({ rice: 1, hopper: 1, rat: 1, frog: 1, snake: 1, eagle: 1, decomposer: 1, litter: 1, soil: 1 });

export function step(s, years) {
  const n = Math.max(1, Math.ceil(years / 0.004)), dt = years / n;
  for (let k = 0; k < n; k++) one(s, dt);
  return s;
}

function one(s, dt) {
  const food = {}, eaten = {};
  for (const a of ANIMALS) {
    const there = Object.entries(EATS[a]).reduce((q, [p, share]) => q + share * s[p] ** HIDE, 0);
    food[a] = ((1 + FULL) * there) / (FULL + there);
    for (const [p, share] of Object.entries(EATEN)) if (share[a]) (eaten[p] ??= []).push((share[a] * s[a] * s[p] ** (HIDE - 1) * (1 + FULL)) / (FULL + there)); // per head of the prey
  }
  const loss = (p) => (eaten[p] || []).reduce((a, b) => a + b, 0), own = (p) => 1 - Object.values(EATEN[p]).reduce((a, b) => a + b, 0);
  const d = {};
  d.rice = RATE.rice * s.rice * (s.soil * (LIMIT - s.rice) / (LIMIT - 1) - own('rice') - loss('rice'));
  for (const a of ANIMALS) d[a] = RATE[a] * s[a] * (food[a] - own(a) * (1 - CROWD + CROWD * s[a]) - loss(a)) - 8 * Math.max(0, 0.4 - food[a]) * s[a]; // hungry animals die or leave
  // what is dead: mostly straw and leaves; it goes only as fast as the decomposers work
  const dead = 0.85 * s.rice + 0.15 * (s.hopper + s.rat + s.frog + s.snake + s.eagle) / 5, work = (s.decomposer * s.litter * 1.5) / (0.5 + s.litter);
  d.litter = 1.5 * (dead - work);
  d.decomposer = RATE.decomposer * s.decomposer * ((s.litter * 1.5) / (0.5 + s.litter) - (1 - CROWD + CROWD * s.decomposer));
  d.soil = 0.25 * (WATER + (1 - WATER) * work - s.soil * (0.3 + 0.7 * s.rice));
  for (const key of Object.keys(d)) s[key] = Math.max(0, s[key] + dt * d[key]);
  for (const key of IDS) if (s[key] < GONE) s[key] = 0;
}
