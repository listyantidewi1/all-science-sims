// A meadow of 40 × 22 squares. Nothing here says how the numbers of animals change: every rabbit and every fox follows its own
// few rules, and chance decides where it goes. The same start (`seed`) gives the same run again, so that results can be compared.
//
// Energy is counted in steps of life: every animal uses up 1 in each step and dies at 0.
//   rabbit: walks one square at random; a square of full grass gives FEED; above `rabbitYoung` it has a young one and shares its energy
//   fox: goes to the nearest rabbit it can see (SIGHT squares), else at random; catches CATCH of the rabbits it meets; each
//        gives `meal`; above `foxYoung` it has a young one and shares its energy; foxes cannot get into the bushes
//   grass: a grazed square grows by `grass` per step until it is full
// The numbers are chosen so that both kinds live on for a long time. They are not measured in nature.
export const W = 40, H = 22, END = 600;
export const FEED = 4, SIGHT = 3, CATCH = 0.8, BITE = 0.3;
export const RULES = { grass: 0.08, meal: 4, rabbitYoung: 16, foxYoung: 30, rabbits: 60, foxes: 6 };
/** Bushes: middle and size, in squares. */
export const BUSHES = [[4.4, 5.2, 0.95], [13, 16.8, 1.05], [21, 6.4, 0.9], [30, 15.6, 1.05], [36, 5.4, 0.9], [4.4, 16.6, 0.8]];
export const BUSH = { rx: 3.6, ry: 2.9 };

const hidden = new Uint8Array(W * H);
for (const [x, y, s] of BUSHES) {
  for (let i = 0; i < W * H; i++) if ((((i % W) + 0.5 - x) / (BUSH.rx * s)) ** 2 + ((Math.floor(i / W) + 0.5 - y) / (BUSH.ry * s)) ** 2 < 1) hidden[i] = 1;
}
export const inBush = (x, y) => hidden[y * W + x] === 1;

function dice(seed) { // mulberry32
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function meadow(rules, seed = 1) {
  const chance = dice((seed + 29) * 7919), at = (n) => Math.floor(chance() * n), keep = (v, n) => Math.max(0, Math.min(n - 1, v));
  const grass = new Float32Array(W * H);
  for (let i = 0; i < grass.length; i++) grass[i] = 0.5 + 0.5 * chance();
  const animal = (x, y, energy) => ({ x, y, fromX: x, fromY: y, energy, left: chance() < 0.5, dx: chance() - 0.5, dy: chance() - 0.5 });
  const world = {
    grass, rabbits: [], foxes: [], step: 0, gone: [],
    count: { bornR: 0, eaten: 0, starvedR: 0, bornF: 0, starvedF: 0 },
    history: { r: [], f: [] },
    sums: { r: 0, f: 0 },
  };
  for (let i = 0; i < rules.rabbits; i++) world.rabbits.push(animal(at(W), at(H), 5));
  for (let i = 0; i < rules.foxes; i++) {
    let x = at(W), y = at(H);
    while (inBush(x, y)) { x = at(W); y = at(H); }
    world.foxes.push(animal(x, y, rules.foxYoung / 2));
  }
  const note = () => {
    world.history.r.push(world.rabbits.length); world.history.f.push(world.foxes.length);
    world.sums.r += world.rabbits.length; world.sums.f += world.foxes.length;
  };
  note();

  const move = (a, x, y) => { a.fromX = a.x; a.fromY = a.y; if (x !== a.x) a.left = x < a.x; a.x = x; a.y = y; };
  const birth = (a, list) => {
    a.energy /= 2;
    const young = animal(a.x, a.y, a.energy);
    young.fromX = a.fromX; young.fromY = a.fromY;
    list.push(young);
  };

  world.next = () => {
    world.step++; world.gone = [];
    const { count } = world;
    for (let i = 0; i < grass.length; i++) grass[i] = Math.min(1, grass[i] + rules.grass);

    const rabbits = [], open = new Map(); // the rabbits that a fox can see, by square
    for (const r of world.rabbits) {
      move(r, keep(r.x + at(3) - 1, W), keep(r.y + at(3) - 1, H));
      const i = r.y * W + r.x;
      if (grass[i] > BITE) { r.energy += FEED * grass[i]; grass[i] = 0; }
      r.energy -= 1;
      if (r.energy <= 0) { count.starvedR++; world.gone.push({ who: r, fox: false }); continue; }
      rabbits.push(r);
      if (r.energy > rules.rabbitYoung) { birth(r, rabbits); count.bornR++; }
    }
    for (const r of rabbits) {
      const i = r.y * W + r.x;
      if (hidden[i]) continue;
      if (open.has(i)) open.get(i).push(r); else open.set(i, [r]);
    }

    const foxes = [];
    for (const f of world.foxes) {
      let x = keep(f.x + at(3) - 1, W), y = keep(f.y + at(3) - 1, H), near = SIGHT + 1;
      for (let dy = -SIGHT; dy <= SIGHT; dy++) {
        for (let dx = -SIGHT; dx <= SIGHT; dx++) {
          const X = f.x + dx, Y = f.y + dy, far = Math.max(Math.abs(dx), Math.abs(dy));
          if (X < 0 || Y < 0 || X >= W || Y >= H || far > near || !open.get(Y * W + X)?.length) continue;
          if (far < near || chance() < 0.5) { near = far; x = f.x + Math.sign(dx); y = f.y + Math.sign(dy); }
        }
      }
      if (hidden[y * W + x]) { x = f.x; y = f.y; }
      move(f, x, y);
      const here = open.get(y * W + x);
      if (here?.length && chance() < CATCH) { const r = here.pop(); r.eaten = true; world.gone.push({ who: r, fox: false }); f.energy += rules.meal; count.eaten++; }
      f.energy -= 1;
      if (f.energy <= 0) { count.starvedF++; world.gone.push({ who: f, fox: true }); continue; }
      foxes.push(f);
      if (f.energy > rules.foxYoung) { birth(f, foxes); count.bornF++; }
    }
    world.rabbits = rabbits.filter((r) => !r.eaten);
    world.foxes = foxes;
    note();
  };
  /** Average numbers from the start until now. */
  world.average = () => ({ r: world.sums.r / world.history.r.length, f: world.sums.f / world.history.f.length });
  world.green = () => grass.reduce((s, g) => s + g, 0) / grass.length;
  return world;
}
