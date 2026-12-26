// Pure botanical pH-color model for primary kitchen natural-indicator experiments.
export const INDICATORS = {
  telang: {
    name: { en: 'Butterfly pea flower (Bunga telang)', id: 'Bunga telang (Clitoria ternatea)' },
    pigment: { en: 'Anthocyanin (ternatin)', id: 'Antosianin (ternatin)' },
    extractColor: '#2563eb',
    stops: [
      { ph: 2.0, rgb: [219, 39, 119], label: { en: 'Bright pink-magenta', id: 'Merah muda keunguan' } },
      { ph: 4.5, rgb: [139, 92, 246], label: { en: 'Violet-purple', id: 'Ungu muda' } },
      { ph: 7.0, rgb: [37, 99, 235], label: { en: 'Deep royal blue', id: 'Biru tua' } },
      { ph: 9.0, rgb: [13, 148, 136], label: { en: 'Teal-green', id: 'Hijau kebiruan' } },
      { ph: 11.5, rgb: [22, 163, 74], label: { en: 'Bright green', id: 'Hijau terang' } },
    ],
  },
  turmeric: {
    name: { en: 'Turmeric (Kunyit)', id: 'Kunyit (Curcuma longa)' },
    pigment: { en: 'Curcumin', id: 'Kurkumin' },
    extractColor: '#eab308',
    stops: [
      { ph: 2.0, rgb: [250, 204, 21], label: { en: 'Bright yellow', id: 'Kuning cerah' } },
      { ph: 7.0, rgb: [234, 179, 8], label: { en: 'Golden yellow', id: 'Kuning keemasan' } },
      { ph: 8.5, rgb: [217, 119, 6], label: { en: 'Orange-amber', id: 'Jingga kecokelatan' } },
      { ph: 10.5, rgb: [153, 27, 27], label: { en: 'Deep reddish-brown', id: 'Merah kecokelatan tua' } },
    ],
  },
  cabbage: {
    name: { en: 'Red cabbage (Kubis ungu)', id: 'Kubis ungu' },
    pigment: { en: 'Anthocyanin', id: 'Antosianin' },
    extractColor: '#7c3aed',
    stops: [
      { ph: 2.0, rgb: [225, 29, 72], label: { en: 'Bright crimson red', id: 'Merah cerah' } },
      { ph: 4.5, rgb: [192, 38, 211], label: { en: 'Pinkish-violet', id: 'Ungu kemerahan' } },
      { ph: 7.0, rgb: [109, 40, 217], label: { en: 'Deep purple', id: 'Ungu tua' } },
      { ph: 8.8, rgb: [2, 132, 199], label: { en: 'Blue-teal', id: 'Biru kehijauan' } },
      { ph: 11.0, rgb: [101, 163, 13], label: { en: 'Yellow-green', id: 'Hijau kekuningan' } },
    ],
  },
  hibiscus: {
    name: { en: 'Red hibiscus flower (Kembang sepatu)', id: 'Bunga kembang sepatu' },
    pigment: { en: 'Anthocyanin', id: 'Antosianin' },
    extractColor: '#be185d',
    stops: [
      { ph: 2.0, rgb: [220, 38, 38], label: { en: 'Bright red', id: 'Merah terang' } },
      { ph: 5.5, rgb: [190, 24, 93], label: { en: 'Rose-magenta', id: 'Merah keunguan' } },
      { ph: 7.0, rgb: [147, 51, 234], label: { en: 'Purple', id: 'Ungu' } },
      { ph: 9.5, rgb: [21, 128, 61], label: { en: 'Dark green', id: 'Hijau tua' } },
    ],
  },
};

export const LIQUIDS = {
  lime: { name: { en: 'Lime juice', id: 'Air jeruk nipis' }, ph: 2.4, baseColor: 'rgba(245,248,200,0.45)', kind: 'acid' },
  vinegar: { name: { en: 'Kitchen vinegar', id: 'Cuka dapur' }, ph: 3.0, baseColor: 'rgba(226,238,248,0.38)', kind: 'acid' },
  rain: { name: { en: 'Rainwater', id: 'Air hujan' }, ph: 5.6, baseColor: 'rgba(205,232,250,0.34)', kind: 'acid' },
  water: { name: { en: 'Plain water', id: 'Air mineral' }, ph: 7.0, baseColor: 'rgba(205,232,250,0.30)', kind: 'neutral' },
  baking: { name: { en: 'Baking soda water', id: 'Larutan soda kue' }, ph: 8.6, baseColor: 'rgba(232,240,248,0.42)', kind: 'base' },
  soap: { name: { en: 'Soapy water', id: 'Air sabun' }, ph: 10.5, baseColor: 'rgba(236,244,252,0.52)', kind: 'base' },
  mystery: { name: { en: 'Mystery kitchen drink', id: 'Minuman dapur misteri' }, ph: 2.8, baseColor: 'rgba(232,240,248,0.38)', kind: 'acid', mystery: true },
};

export function indicatorColorForPh(indKey, ph) {
  const ind = INDICATORS[indKey] || INDICATORS.telang;
  const stops = ind.stops;
  if (ph <= stops[0].ph) return { rgb: stops[0].rgb, label: stops[0].label };
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (ph <= b.ph) {
      const f = (ph - a.ph) / (b.ph - a.ph);
      const rgb = [0, 1, 2].map((c) => Math.round(a.rgb[c] + (b.rgb[c] - a.rgb[c]) * f));
      return { rgb, label: f < 0.5 ? a.label : b.label };
    }
  }
  const last = stops[stops.length - 1];
  return { rgb: last.rgb, label: last.label };
}

export function testKitchenLiquid(indKey, liqKey, drops = 5) {
  const ind = INDICATORS[indKey] || INDICATORS.telang;
  const liq = LIQUIDS[liqKey] || LIQUIDS.lime;
  const d = Math.max(0, Math.min(10, Number(drops) || 0));
  const { rgb, label } = indicatorColorForPh(indKey, liq.ph);
  // Strength of color scales smoothly with drops added (0 drops = clear liquid)
  const strength = Math.min(1, d / 5);
  const bg = [225, 236, 248];
  const mix = [0, 1, 2].map((c) => Math.round(bg[c] + (rgb[c] - bg[c]) * strength));
  const css = `rgb(${mix[0]},${mix[1]},${mix[2]})`;
  const kindLabel = liq.ph < 6.5
    ? { en: 'Acid', id: 'Asam' }
    : liq.ph > 7.5
      ? { en: 'Base (alkaline)', id: 'Basa' }
      : { en: 'Neutral', id: 'Netral' };
  return { ind, liq, drops: d, css, colorLabel: d > 0 ? label : { en: 'Untested (clear)', id: 'Belum diuji (bening)' }, kindLabel };
}
