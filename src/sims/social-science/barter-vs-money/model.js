// Pure village market simulation comparing direct Barter vs Money exchange (Grades 3–6).

export const GOODS = {
  rice: { en: 'Rice', id: 'Beras', icon: '🌾', col: '#fbbf24' },
  fish: { en: 'Fish', id: 'Ikan', icon: '🐟', col: '#38bdf8' },
  pottery: { en: 'Pottery', id: 'Gerabah', icon: '🏺', col: '#fb923c' },
  cloth: { en: 'Cloth', id: 'Kain', icon: '🧵', col: '#c084fc' },
  fruit: { en: 'Fruit', id: 'Buah', icon: '🥭', col: '#4ade80' },
  coins: { en: '10 Coins', id: '10 Koin', icon: '🪙', col: '#fde047' },
};

const BASE_STALLS = [
  { id: 'budi', vendor: { en: 'Pak Budi', id: 'Pak Budi' }, has: 'fish', wants: 'rice' },
  { id: 'sari', vendor: { en: 'Bu Sari', id: 'Bu Sari' }, has: 'pottery', wants: 'fish' },
  { id: 'joko', vendor: { en: 'Pak Joko', id: 'Pak Joko' }, has: 'cloth', wants: 'pottery' },
  { id: 'dewi', vendor: { en: 'Bu Rina', id: 'Bu Rina' }, has: 'fruit', wants: 'cloth' },
  { id: 'adi', vendor: { en: 'Pak Adi', id: 'Pak Adi' }, has: 'rice', wants: 'fruit' },
];

export const SCENARIOS = {
  chain3: {
    name: { en: '3-Step Chain (Rice → Cloth)', id: 'Rantai 3 Langkah (Beras → Kain)' },
    start: 'rice',
    goal: 'cloth',
    barterMin: 3,
    stalls: BASE_STALLS,
  },
  chain4: {
    name: { en: '4-Step Chain (Rice → Fruit)', id: 'Rantai 4 Langkah (Beras → Buah)' },
    start: 'rice',
    goal: 'fruit',
    barterMin: 4,
    stalls: BASE_STALLS,
  },
  direct: {
    name: { en: 'Lucky Direct Match (Rice → Fish)', id: 'Cocok Langsung (Beras → Ikan)' },
    start: 'rice',
    goal: 'fish',
    barterMin: 1,
    stalls: BASE_STALLS,
  },
  deadlock: {
    name: { en: 'Barter Deadlock (Nobody wants Rice!)', id: 'Barter Buntu (Tak ada yang mau Beras!)' },
    start: 'rice',
    goal: 'cloth',
    barterMin: -1, // impossible in barter!
    stalls: [
      { id: 'budi', vendor: { en: 'Pak Budi', id: 'Pak Budi' }, has: 'fish', wants: 'fruit' },
      { id: 'sari', vendor: { en: 'Bu Sari', id: 'Bu Sari' }, has: 'pottery', wants: 'fish' },
      { id: 'joko', vendor: { en: 'Pak Joko', id: 'Pak Joko' }, has: 'cloth', wants: 'pottery' },
      { id: 'dewi', vendor: { en: 'Bu Rina', id: 'Bu Rina' }, has: 'fruit', wants: 'cloth' },
      { id: 'adi', vendor: { en: 'Pak Adi', id: 'Pak Adi' }, has: 'rice', wants: 'cloth' },
    ],
  },
};

export function createMarket(scenarioKey = 'chain3', mode = 'barter') {
  const sc = SCENARIOS[scenarioKey] || SCENARIOS.chain3;
  return {
    scenarioKey,
    mode,
    holding: sc.start,
    goal: sc.goal,
    trades: 0,
    rejections: 0,
    goalReached: false,
    history: [sc.start],
    feedback: mode === 'barter'
      ? {
          en: `Find a villager who wants ${GOODS[sc.start].en} to start trading toward ${GOODS[sc.goal].en}!`,
          id: `Cari pedagang yang menginginkan ${GOODS[sc.start].id} untuk mulai bertukar menuju ${GOODS[sc.goal].id}!`,
        }
      : {
          en: `Sell your ${GOODS[sc.start].en} at any stall for 10 Coins, then buy ${GOODS[sc.goal].en}!`,
          id: `Jual ${GOODS[sc.start].id}-mu di kios mana saja untuk 10 Koin, lalu beli ${GOODS[sc.goal].id}!`,
        },
    lastOk: true,
  };
}

export function canTradeAt(market, stall) {
  if (market.goalReached) return false;
  if (market.mode === 'barter') return stall.wants === market.holding;
  // Money mode: either sell your item for coins, or spend coins to buy what the stall sells
  return market.holding === 'coins' ? stall.has !== 'coins' : true;
}

export function tryTrade(market, stallIndex) {
  const sc = SCENARIOS[market.scenarioKey] || SCENARIOS.chain3;
  const stall = sc.stalls[stallIndex];
  if (!stall) return market;
  if (market.goalReached) {
    return {
      ...market,
      lastOk: true,
      feedback: {
        en: `You already reached your goal (${GOODS[market.goal].en})! Press Reset or switch mode to compare.`,
        id: `Kamu sudah mendapatkan tujuanmu (${GOODS[market.goal].id})! Tekan Ulangi atau ganti mode untuk membandingkan.`,
      },
    };
  }

  if (market.mode === 'barter') {
    if (stall.wants === market.holding) {
      const nextItem = stall.has;
      const reached = nextItem === market.goal;
      return {
        ...market,
        holding: nextItem,
        trades: market.trades + 1,
        goalReached: reached,
        history: [...market.history, nextItem],
        lastOk: true,
        feedback: reached
          ? {
              en: `Success! Traded with ${stall.vendor.en} for ${GOODS[nextItem].en} in ${market.trades + 1} barter step(s).`,
              id: `Berhasil! Bertukar dengan ${stall.vendor.id} mendapat ${GOODS[nextItem].id} dalam ${market.trades + 1} langkah barter.`,
            }
          : {
              en: `Traded ${GOODS[market.holding].en} with ${stall.vendor.en} → now holding ${GOODS[nextItem].en}!`,
              id: `Menukar ${GOODS[market.holding].id} dengan ${stall.vendor.id} → sekarang membawa ${GOODS[nextItem].id}!`,
            },
      };
    }
    return {
      ...market,
      rejections: market.rejections + 1,
      lastOk: false,
      feedback: {
        en: `No match! ${stall.vendor.en} wants ${GOODS[stall.wants].en}, not ${GOODS[market.holding].en}.`,
        id: `Belum cocok! ${stall.vendor.id} menginginkan ${GOODS[stall.wants].id}, bukan ${GOODS[market.holding].id}.`,
      },
    };
  }

  // Money mode
  if (market.holding !== 'coins') {
    // Sell current good for 10 coins at any market stall!
    return {
      ...market,
      holding: 'coins',
      trades: market.trades + 1,
      history: [...market.history, 'coins'],
      lastOk: true,
      feedback: {
        en: `Sold ${GOODS[market.holding].en} for 10 Coins! Now tap the stall selling ${GOODS[market.goal].en}.`,
        id: `Menjual ${GOODS[market.holding].id} seharga 10 Koin! Sekarang ketuk kios yang menjual ${GOODS[market.goal].id}.`,
      },
    };
  }
  const bought = stall.has;
  const reached = bought === market.goal;
  return {
    ...market,
    holding: bought,
    trades: market.trades + 1,
    goalReached: reached,
    history: [...market.history, bought],
    lastOk: true,
    feedback: reached
      ? {
          en: `Goal reached! Paid 10 Coins to ${stall.vendor.en} for ${GOODS[bought].en} in just ${market.trades + 1} steps!`,
          id: `Tujuan tercapai! Membayar 10 Koin ke ${stall.vendor.id} untuk ${GOODS[bought].id} hanya dalam ${market.trades + 1} langkah!`,
        }
      : {
          en: `Bought ${GOODS[bought].en} from ${stall.vendor.en}. Still need ${GOODS[market.goal].en}!`,
          id: `Membeli ${GOODS[bought].id} dari ${stall.vendor.id}. Kamu masih mencari ${GOODS[market.goal].id}!`,
        },
  };
}
