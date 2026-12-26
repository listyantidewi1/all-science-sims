// Pure flower anatomy, pollination stages, and seed dispersal aerodynamics/kinematics model.
export const FLOWER_PARTS = {
  petal: {
    name: { en: 'Petal (Corolla)', id: 'Mahkota bunga' },
    role: { en: 'Bright colours and scent attract bees, butterflies, and birds.', id: 'Warna cerah dan aroma harum menarik lebah, kupu-kupu, dan burung.' },
  },
  sepal: {
    name: { en: 'Sepal (Calyx)', id: 'Kelopak bunga' },
    role: { en: 'Green outer leaves that protect the closed flower bud before it opens.', id: 'Daun pelindung hijau yang melindungi kuncup bunga sebelum mekar.' },
  },
  stamen: {
    name: { en: 'Stamen (Anther + Filament)', id: 'Benang sari (Kepala sari + Tangkai sari)' },
    role: { en: 'Male organ: the anther produces pollen grains lifted by the filament.', id: 'Alat kelamin jantan: kepala sari menghasilkan serbuk sari yang ditopang tangkai sari.' },
  },
  stigma: {
    name: { en: 'Stigma & Style (Pistil top)', id: 'Kepala putik & Tangkai putik' },
    role: { en: 'Sticky stigma catches pollen; pollen tubes grow down the style toward the ovary.', id: 'Kepala putik yang lengket menangkap serbuk sari; buluh serbuk sari tumbuh menuruni tangkai putik ke bakal buah.' },
  },
  ovary: {
    name: { en: 'Ovary & Ovules', id: 'Bakal buah & Bakal biji' },
    role: { en: 'After fertilization, each ovule develops into a seed and the ovary swells into a fruit.', id: 'Setelah pembuahan, tiap bakal biji tumbuh menjadi biji dan bakal buah membesar menjadi buah.' },
  },
};

export const DISPERSAL_SEEDS = {
  wind: {
    name: { en: 'Wind — Winged meranti / dandelion', id: 'Angin — Biji bersayap meranti / dandelion' },
    vTerm: 0.75, // m/s slow terminal descent
    mechanism: { en: 'Light wings or silky parachutes slow falling so wind carries seeds far away.', id: 'Sayap ringan atau rambut halus memperlambat jatuh sehingga angin membawa biji jauh.' },
  },
  water: {
    name: { en: 'Water — Fibrous buoyant coconut', id: 'Air — Kelapa bersabut mengapung' },
    vTerm: 6.0,
    mechanism: { en: 'Air-trapping fibrous husk floats across rivers and ocean currents to distant shores.', id: 'Sabut berongga udara membuat kelapa mengapung mengikuti arus sungai dan laut ke pantai jauh.' },
  },
  animal: {
    name: { en: 'Animal — Sweet berry / hooked burr', id: 'Hewan — Buah beri manis / biji berkait' },
    vTerm: 5.0,
    mechanism: { en: 'Birds eat sweet flesh and drop seeds far away, or hooks cling to animal fur.', id: 'Burung memakan daging buah manis lalu menjatuhkan bijinya jauh, atau kait menempel di bulu hewan.' },
  },
  explosive: {
    name: { en: 'Explosive pod — Balsam (pacar air)', id: 'Letupan buah — Pacar air (Impatiens)' },
    vTerm: 4.5,
    launchSpeed: 4.2, // m/s at 40°
    mechanism: { en: 'Drying pod walls build elastic tension and snap open, flinging seeds outward.', id: 'Dinding polong kering menyimpan tegangan elastis lalu meletup melontarkan biji keluar.' },
  },
};

export function pollinationStage(progress) {
  const p = Math.min(1, Math.max(0, Number(progress) || 0));
  if (p < 0.28) return { idx: 0, label: { en: '1. Pollination: pollen moves from anther to stigma', id: '1. Penyerbukan: serbuk sari berpindah dari kepala sari ke kepala putik' } };
  if (p < 0.56) return { idx: 1, label: { en: '2. Pollen tube grows down the style into the ovary', id: '2. Buluh serbuk sari tumbuh menuruni tangkai putik menuju bakal buah' } };
  if (p < 0.80) return { idx: 2, label: { en: '3. Fertilization: male gamete fuses with egg in ovule', id: '3. Pembuahan: sel kelamin jantan melebur dengan sel telur di bakal biji' } };
  return { idx: 3, label: { en: '4. Fruit & seeds: petals drop and ovary swells into fruit', id: '4. Buah & biji: mahkota gugur dan bakal buah membesar menjadi buah' } };
}

export function computeDispersal(seedKey, windSpeed, releaseHeight) {
  const seed = DISPERSAL_SEEDS[seedKey] || DISPERSAL_SEEDS.wind;
  const vWind = Math.max(0, Number(windSpeed) || 0);
  const h = Math.max(0.5, Number(releaseHeight) || 2);
  let distance = 0;
  let fallTime = 0;
  if (seedKey === 'wind') {
    fallTime = h / seed.vTerm;
    distance = vWind * fallTime;
  } else if (seedKey === 'explosive') {
    const v0 = seed.launchSpeed;
    const ang = (40 * Math.PI) / 180;
    const vx = v0 * Math.cos(ang) + vWind * 0.15;
    const vy = v0 * Math.sin(ang);
    const g = 9.81;
    fallTime = (vy + Math.sqrt(vy * vy + 2 * g * h)) / g;
    distance = vx * fallTime;
  } else if (seedKey === 'water') {
    // River/coastal drift distance over 1 minute at current proportional to wind-driven flow
    const vCurrent = 0.4 + 0.18 * vWind;
    fallTime = 60;
    distance = vCurrent * fallTime;
  } else {
    // Animal foraging radius (largely independent of wind or release height)
    fallTime = 30;
    distance = 45 + h * 1.5;
  }
  return { seed, windSpeed: vWind, releaseHeight: h, fallTime, distance };
}
