// What happens to a rock at each depth. Depth in km, temperature in °C, time in millions of years.
// Temperatures at which one rock becomes another: Earle, Physical Geology, table 7.1 (metamorphic grades), with 200 °C as
// the beginning of metamorphism for every rock. In nature they shift with the pressure, the water and the mixture.
export const DEEPEST = 40;
export const MELTS = 800;
export const temperature = (km) => 20 + 25 * km;
export const pressure = (km) => 1 + 260 * km; // times the pressure of the air: rock of 2.7 t/m³ on top

// cell: the place in rocks.webp. wear: what is left of it after rain and rivers. heat: [from °C, the rock it becomes].
export const ROCKS = {
  granite: {
    cell: 0, family: 'igneous', wear: 'sand', heat: [[550, 'gneiss']], name: { en: 'Granite', id: 'Granit' }, color: '#b9aea8',
    look: { en: 'Large crystals, white, pink, grey and black, that you can see without a lens.', id: 'Kristalnya besar: putih, merah muda, abu-abu, dan hitam. Terlihat tanpa kaca pembesar.' },
  },
  basalt: {
    cell: 1, family: 'igneous', wear: 'mud', heat: [[200, 'greenschist'], [450, 'amphibolite']], name: { en: 'Basalt', id: 'Basal' }, color: '#3d3f43',
    look: { en: 'Dark, with crystals too small to see. The holes were gas bubbles in the lava.', id: 'Gelap, kristalnya terlalu kecil untuk dilihat. Lubangnya bekas gelembung gas di dalam lava.' },
  },
  sandstone: {
    cell: 2, family: 'sedimentary', wear: 'sand', heat: [[450, 'quartzite']], name: { en: 'Sandstone', id: 'Batu pasir' }, color: '#c39a68',
    look: { en: 'Grains of sand stuck together, often in layers. It feels rough.', id: 'Butiran pasir yang melekat, sering berlapis. Terasa kasar.' },
  },
  limestone: {
    cell: 3, family: 'sedimentary', wear: 'shells', heat: [[300, 'marble']], name: { en: 'Limestone', id: 'Batu gamping' }, color: '#cfc6ac',
    look: { en: 'Light in colour. Often you can still see shells in it.', id: 'Warnanya terang. Sering masih terlihat cangkang di dalamnya.' },
  },
  shale: {
    cell: 4, family: 'sedimentary', wear: 'mud', heat: [[200, 'slate'], [450, 'schist'], [550, 'gneiss']], name: { en: 'Shale', id: 'Batu serpih' }, color: '#7d6b58',
    look: { en: 'Old mud in thin, dull layers. It crumbles easily.', id: 'Lumpur tua dalam lapisan tipis dan kusam. Mudah remuk.' },
  },
  slate: {
    cell: 5, family: 'metamorphic', wear: 'mud', heat: [[450, 'schist'], [550, 'gneiss']], name: { en: 'Slate', id: 'Batu sabak' }, color: '#5b6877',
    look: { en: 'Hard, dark and smooth. It splits into flat plates.', id: 'Keras, gelap, dan halus. Mudah dibelah menjadi lempengan rata.' },
  },
  schist: {
    cell: 6, family: 'metamorphic', wear: 'mud', heat: [[550, 'gneiss']], name: { en: 'Schist', id: 'Sekis' }, color: '#8f9095',
    look: { en: 'Wavy sheets that glitter with a mineral called mica. The red dots are garnets.', id: 'Lembaran bergelombang yang berkilau karena mineral mika. Bintik merahnya garnet.' },
  },
  gneiss: {
    cell: 7, family: 'metamorphic', wear: 'sand', heat: [], name: { en: 'Gneiss', id: 'Gneis' }, color: '#77716f',
    look: { en: 'Light and dark bands, often bent. The crystals are large.', id: 'Pita terang dan gelap, sering terlipat. Kristalnya besar.' },
  },
  marble: {
    cell: 8, family: 'metamorphic', wear: 'shells', heat: [], name: { en: 'Marble', id: 'Marmer' }, color: '#dcdcdf',
    look: { en: 'White or coloured, with small crystals that sparkle like sugar.', id: 'Putih atau berwarna, dengan kristal kecil yang berkilau seperti gula.' },
  },
  quartzite: {
    cell: 9, family: 'metamorphic', wear: 'sand', heat: [], name: { en: 'Quartzite', id: 'Kuarsit' }, color: '#cdb3a8',
    look: { en: 'The sand grains have grown together. Very hard and a little glassy.', id: 'Butiran pasirnya sudah menyatu. Sangat keras dan agak mengilap seperti kaca.' },
  },
  greenschist: {
    cell: 10, family: 'metamorphic', wear: 'mud', heat: [[450, 'amphibolite']], name: { en: 'Greenschist', id: 'Sekis hijau' }, color: '#5e7a5c',
    look: { en: 'Thin sheets, green from new minerals.', id: 'Lembaran tipis, hijau karena mineral baru.' },
  },
  amphibolite: {
    cell: 11, family: 'metamorphic', wear: 'mud', heat: [], name: { en: 'Amphibolite', id: 'Amfibolit' }, color: '#34393a',
    look: { en: 'Black and heavy, with thin white stripes.', id: 'Hitam dan berat, dengan garis putih tipis.' },
  },
  sand: {
    cell: 12, family: 'loose', cement: 'sandstone', name: { en: 'Sand', id: 'Pasir' }, color: '#d8bd90',
    look: { en: 'Loose grains, mostly hard quartz. Not a rock yet.', id: 'Butiran lepas, sebagian besar kuarsa yang keras. Belum menjadi batuan.' },
  },
  mud: {
    cell: 13, family: 'loose', cement: 'shale', name: { en: 'Mud', id: 'Lumpur' }, color: '#6f5039',
    look: { en: 'Soft, wet and very fine. Not a rock yet.', id: 'Lunak, basah, dan sangat halus. Belum menjadi batuan.' },
  },
  shells: {
    cell: 14, family: 'loose', cement: 'limestone', name: { en: 'Shells and lime', id: 'Cangkang dan kapur' }, color: '#d9cbb8',
    look: { en: 'What sea animals leave on the sea floor. Not a rock yet.', id: 'Sisa hewan laut di dasar laut. Belum menjadi batuan.' },
  },
  magma: {
    cell: 15, family: 'magma', name: { en: 'Magma', id: 'Magma' }, color: '#d9531e',
    look: { en: 'Hot, melted rock. When it flows out of a volcano we call it lava.', id: 'Batuan cair yang sangat panas. Kalau keluar dari gunung api, namanya lava.' },
  },
};

export const FAMILIES = {
  igneous: { color: '#a8321c', name: { en: 'Igneous rock', id: 'Batuan beku' }, made: { en: 'Made when melted rock becomes hard.', id: 'Terbentuk ketika batuan cair mengeras.' } },
  sedimentary: { color: '#85570f', name: { en: 'Sedimentary rock', id: 'Batuan sedimen' }, made: { en: 'Made when loose pieces are pressed and glued together.', id: 'Terbentuk ketika butiran lepas tertekan dan merekat.' } },
  metamorphic: { color: '#5d42a6', name: { en: 'Metamorphic rock', id: 'Batuan metamorf' }, made: { en: 'Made when heat and pressure change another rock.', id: 'Terbentuk ketika panas dan tekanan mengubah batuan lain.' } },
  loose: { color: '#4f6228', name: { en: 'Loose sediment', id: 'Sedimen lepas' }, made: { en: 'Loose pieces, dropped by water, wind or ice, or left by animals.', id: 'Butiran lepas yang diendapkan air, angin, atau es, atau ditinggalkan hewan.' } },
  magma: { color: '#b84300', name: { en: 'Melted rock', id: 'Batuan cair' }, made: { en: 'Made where it is hot enough to melt rock.', id: 'Terbentuk di tempat yang cukup panas untuk meleburkan batuan.' } },
};

/** The rock that this one is at a depth: buried, heated or melted there. Rocks do not change back when they cool. */
export function at(rock, km) {
  const r = ROCKS[rock], t = temperature(km);
  if (rock === 'magma') return t >= MELTS ? 'magma' : km === 0 ? 'basalt' : 'granite';
  if (r.family === 'loose') return km >= 1 ? r.cement : rock;
  if (t >= MELTS) return 'magma';
  let now = rock;
  for (const [from, next] of r.heat) if (t >= from) now = next;
  return now;
}

/**
 * All that happens when a rock is taken from one depth to another, in order:
 * [{ from, to, rock, next, how, years }]: it goes from … to … as `rock` and is `next` when it arrives (`how`: why it changed).
 * Magma rises so much faster than solid rock that its way up counts as no time.
 */
export function journey(rock, from, to) {
  if (rock === 'magma' && temperature(to) < MELTS) {
    const erupts = to === 0;
    return [{ from, to, rock, next: at(rock, to), how: erupts ? 'fast' : 'slow', years: erupts ? 0 : 1 }];
  }
  if (from === to) {
    const wears = to === 0 && ROCKS[rock].wear;
    return [{ from, to, rock, next: wears || rock, how: wears ? 'wear' : null, years: 1 }];
  }
  const steps = [], way = Math.sign(to - from);
  let start = from, now = rock;
  for (let km = from + way; way * (to - km) >= 0; km += way) {
    // Only on the way down does it become hotter; what the highest temperature made of a rock stays when it rises.
    const next = way > 0 ? at(now, km) : now;
    if (next === now) continue;
    steps.push({ from: start, to: km, rock: now, next, how: next === 'magma' ? 'melt' : ROCKS[now].family === 'loose' ? 'cement' : 'heat', years: Math.abs(km - start) });
    start = km; now = next;
  }
  if (start !== to || !steps.length) steps.push({ from: start, to, rock: now, next: now, how: null, years: now === 'magma' && way < 0 ? 0 : Math.abs(to - start) });
  return steps;
}
