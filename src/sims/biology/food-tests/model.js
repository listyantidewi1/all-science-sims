// Pure biochemical food nutrient test model (Lugol, Benedict + heat, Biuret, Grease-spot paper).

export const FOODS = {
  rice: {
    name: { en: 'Cooked rice', id: 'Nasi putih' },
    baseCol: '#f1f5f9',
    starch: true, glucose: false, protein: false, fat: false,
  },
  egg: {
    name: { en: 'Egg white', id: 'Putih telur' },
    baseCol: '#e2e8f0',
    starch: false, glucose: false, protein: true, fat: false,
  },
  juice: {
    name: { en: 'Orange juice', id: 'Jus jeruk' },
    baseCol: '#fb923c',
    starch: false, glucose: true, protein: false, fat: false,
  },
  oil: {
    name: { en: 'Peanut oil', id: 'Minyak kacang' },
    baseCol: '#facc15',
    starch: false, glucose: false, protein: false, fat: true,
  },
  tofu: {
    name: { en: 'Soy tofu', id: 'Tahu kedelai' },
    baseCol: '#f8fafc',
    starch: false, glucose: false, protein: true, fat: true,
  },
  milk: {
    name: { en: 'Whole milk', id: 'Susu murni' },
    baseCol: '#f8fafc',
    starch: false, glucose: true, protein: true, fat: true,
  },
  water: {
    name: { en: 'Distilled water (control)', id: 'Air murni (kontrol)' },
    baseCol: '#bae6fd',
    starch: false, glucose: false, protein: false, fat: false,
  },
  mystery1: {
    name: { en: 'Mystery Snack A', id: 'Makanan Misteri A' },
    baseCol: '#e2d9c8',
    starch: true, glucose: false, protein: true, fat: false, mystery: true,
  },
  mystery2: {
    name: { en: 'Mystery Snack B', id: 'Makanan Misteri B' },
    baseCol: '#fde68a',
    starch: true, glucose: true, protein: false, fat: true, mystery: true,
  },
};

export function runFoodTests(foodKey, { added = false, heated = false } = {}) {
  const f = FOODS[foodKey] || FOODS.rice;

  const lugolPos = added && f.starch;
  const benedictPos = added && heated && f.glucose;
  const biuretPos = added && f.protein;
  const paperPos = added && f.fat;

  const lugol = {
    id: 'lugol',
    name: { en: 'Lugol (Iodine)', id: 'Lugol (Iodin)' },
    target: { en: 'Starch', id: 'Amilum' },
    positive: lugolPos,
    color: !added ? f.baseCol : lugolPos ? '#1e1b4b' : '#b45309',
    result: !added
      ? { en: 'Untested', id: 'Belum diuji' }
      : lugolPos
        ? { en: 'Blue-black (+)', id: 'Biru kehitaman (+)' }
        : { en: 'Amber-brown (−)', id: 'Cokelat kekuningan (−)' },
  };

  const benedict = {
    id: 'benedict',
    name: { en: 'Benedict + heat', id: 'Benedict + panas' },
    target: { en: 'Reducing sugar', id: 'Gula pereduksi' },
    positive: benedictPos,
    needsHeat: added && !heated,
    color: !added ? f.baseCol : !heated ? '#0284c7' : benedictPos ? '#ea580c' : '#0284c7',
    result: !added
      ? { en: 'Untested', id: 'Belum diuji' }
      : !heated
        ? { en: 'Blue (not heated!)', id: 'Biru (belum panas)' }
        : benedictPos
          ? { en: 'Brick-red (+)', id: 'Merah bata (+)' }
          : { en: 'Stays blue (−)', id: 'Tetap biru (−)' },
  };

  const biuret = {
    id: 'biuret',
    name: { en: 'Biuret', id: 'Biuret' },
    target: { en: 'Protein', id: 'Protein' },
    positive: biuretPos,
    color: !added ? f.baseCol : biuretPos ? '#7e22ce' : '#38bdf8',
    result: !added
      ? { en: 'Untested', id: 'Belum diuji' }
      : biuretPos
        ? { en: 'Violet / Purple (+)', id: 'Ungu (+)' }
        : { en: 'Pale blue (−)', id: 'Biru muda (−)' },
  };

  const paper = {
    id: 'paper',
    name: { en: 'Paper Spot', id: 'Kertas Buram' },
    target: { en: 'Fat / Lipid', id: 'Lemak' },
    positive: paperPos,
    color: !added ? '#d6cfc2' : paperPos ? '#fef08a' : '#d6cfc2',
    result: !added
      ? { en: 'Untested', id: 'Belum diuji' }
      : paperPos
        ? { en: 'Translucent (+)', id: 'Tembus cahaya (+)' }
        : { en: 'Opaque (−)', id: 'Buram (−)' },
  };

  return {
    foodKey,
    food: f,
    added,
    heated,
    tests: [lugol, benedict, biuret, paper],
  };
}
