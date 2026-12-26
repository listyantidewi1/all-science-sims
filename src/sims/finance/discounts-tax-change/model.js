// Pure shopping math engine: discounts, sales tax / PPN, order commutativity, and exact change breakdown.

export const CURRENCIES = {
  IDR: {
    code: 'IDR',
    symbol: 'Rp',
    decimals: 0,
    minPrice: 10000,
    maxPrice: 300000,
    stepPrice: 5000,
    defaultPrice: 100000,
    defaultPaid: 100000,
    maxPaid: 400000,
    stepPaid: 5000,
    defaultTax: 11, // Indonesian PPN 11%
    quickBills: [50000, 100000, 150000, 200000],
    denoms: [100000, 50000, 20000, 10000, 5000, 2000, 1000, 500, 200, 100],
    items: [
      { id: 'notebook', price: 20000, name: { en: 'Notebook (Rp 20,000)', id: 'Buku tulis (Rp 20.000)' } },
      { id: 'bottle', price: 50000, name: { en: 'Water bottle (Rp 50,000)', id: 'Botol minum (Rp 50.000)' } },
      { id: 'backpack', price: 100000, name: { en: 'School backpack (Rp 100,000)', id: 'Tas sekolah (Rp 100.000)' } },
      { id: 'shoes', price: 250000, name: { en: 'Sneakers (Rp 250,000)', id: 'Sepatu olahraga (Rp 250.000)' } },
    ],
  },
  USD: {
    code: 'USD',
    symbol: '$',
    decimals: 2,
    minPrice: 5,
    maxPrice: 150,
    stepPrice: 5,
    defaultPrice: 50,
    defaultPaid: 60,
    maxPaid: 200,
    stepPaid: 5,
    defaultTax: 10,
    quickBills: [20, 50, 60, 100],
    denoms: [50, 20, 10, 5, 1, 0.25, 0.1, 0.05, 0.01],
    items: [
      { id: 'notebook', price: 10, name: { en: 'Notebook ($10)', id: 'Buku tulis ($10)' } },
      { id: 'bottle', price: 25, name: { en: 'Water bottle ($25)', id: 'Botol minum ($25)' } },
      { id: 'backpack', price: 50, name: { en: 'School backpack ($50)', id: 'Tas sekolah ($50)' } },
      { id: 'shoes', price: 100, name: { en: 'Sneakers ($100)', id: 'Sepatu olahraga ($100)' } },
    ],
  },
};

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function makeChange(amount, currencyCode = 'IDR') {
  const cur = CURRENCIES[currencyCode] || CURRENCIES.IDR;
  const scale = cur.decimals === 2 ? 100 : 1;
  let rem = Math.round(Math.max(0, amount) * scale);
  const parts = [];
  for (const d of cur.denoms) {
    const dInt = Math.round(d * scale);
    if (dInt <= 0) continue;
    const count = Math.floor(rem / dInt);
    if (count > 0) {
      parts.push({ denom: d, count, isCoin: currencyCode === 'IDR' ? d <= 1000 : d < 1 });
      rem -= count * dInt;
    }
  }
  return { parts, remainder: rem / scale };
}

export function computeCheckout({
  currency = 'IDR',
  price = 100000,
  discountPct = 20,
  taxPct = 11,
  order = 'discount-first',
  paid = 100000,
}) {
  const cur = CURRENCIES[currency] || CURRENCIES.IDR;
  const p = clamp(Number(price) || cur.defaultPrice, cur.minPrice, cur.maxPrice);
  const d = clamp(Number(discountPct) || 0, 0, 60);
  const t = clamp(Number(taxPct) || 0, 0, 15);
  const cash = clamp(Number(paid) || 0, 0, cur.maxPaid);
  const roundAmt = (v) => (cur.decimals === 2 ? Math.round(v * 100) / 100 : Math.round(v));

  let step1Label, step1Delta, midPrice, step2Label, step2Delta;
  if (order === 'discount-first') {
    step1Delta = -(p * d) / 100;
    midPrice = p + step1Delta;
    step2Delta = (midPrice * t) / 100;
    step1Label = 'discount';
    step2Label = 'tax';
  } else {
    step1Delta = (p * t) / 100;
    midPrice = p + step1Delta;
    step2Delta = -(midPrice * d) / 100;
    step1Label = 'tax';
    step2Label = 'discount';
  }

  // Exact commutative final total: p * (1 - d/100) * (1 + t/100)
  const exactTotal = p * (1 - d / 100) * (1 + t / 100);
  const finalTotal = roundAmt(exactTotal);
  const discountAmount = roundAmt(order === 'discount-first' ? -step1Delta : -step2Delta);
  const taxAmount = roundAmt(order === 'discount-first' ? step2Delta : step1Delta);
  const effectivePct = p > 0 ? ((finalTotal - p) / p) * 100 : 0;
  const naivePct = t - d; // Common student misconception: simply subtracting d - t!

  const enoughCash = cash + 1e-6 >= finalTotal;
  const change = enoughCash ? roundAmt(Math.max(0, cash - finalTotal)) : 0;
  const shortfall = enoughCash ? 0 : roundAmt(Math.max(0, finalTotal - cash));
  const changeBreakdown = makeChange(change, currency);

  return {
    cur,
    price: p,
    discountPct: d,
    taxPct: t,
    order,
    step1Label,
    step1Delta: roundAmt(step1Delta),
    midPrice: roundAmt(midPrice),
    step2Label,
    step2Delta: roundAmt(step2Delta),
    discountAmount,
    taxAmount,
    finalTotal,
    effectivePct,
    naivePct,
    paid: cash,
    enoughCash,
    change,
    shortfall,
    changeBreakdown,
  };
}
