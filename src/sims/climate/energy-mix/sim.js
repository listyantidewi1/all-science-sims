import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { tr } from '../../../i18n/index.js';

// Ballpark numbers per source (illustrative, not policy-grade):
//   co2:   gCO2-eq per kWh (lifecycle estimate)
//   cost:  $/MWh average levelized cost (USD)
//   relIn: reliability "score" — how dispatchable / firm this source is alone (0–1)
//   label: the name in the picture
const SOURCES = [
  { id: 'coal',    name: 'Coal',    label: { en: 'Coal', id: 'Batubara' }, color: '#475569', co2: 820, cost: 80,  relIn: 1.00 },
  { id: 'gas',     name: 'Natural gas', label: { en: 'Natural gas', id: 'Gas alam' }, color: '#94a3b8', co2: 490, cost: 60,  relIn: 1.00 },
  { id: 'nuclear', name: 'Nuclear', label: { en: 'Nuclear', id: 'Nuklir' }, color: '#a78bfa', co2: 12,  cost: 95,  relIn: 1.00 },
  { id: 'hydro',   name: 'Hydro',   label: { en: 'Hydro', id: 'Hidro' }, color: '#0ea5e9', co2: 24,  cost: 50,  relIn: 0.85 },
  { id: 'wind',    name: 'Wind',    label: { en: 'Wind', id: 'Angin' }, color: '#22d3ee', co2: 11,  cost: 45,  relIn: 0.40 },
  { id: 'solar',   name: 'Solar',   label: { en: 'Solar', id: 'Surya' }, color: '#fbbf24', co2: 45,  cost: 40,  relIn: 0.30 },
];

// The three numbers under the bar. `most` is written at the right end of the gauge, `target` is the white line on it (0–1),
// `of` gives the number, its colour and how full the gauge is.
const CARDS = [
  { name: { en: 'CO₂ intensity', id: 'Intensitas CO₂' }, unit: 'gCO₂-eq / kWh', most: { en: 'max 820 (all coal)', id: 'maks 820 (100% batubara)' }, target: 0.05,
    of: (m) => [m.co2.toFixed(0), m.co2 < 100 ? '#10b981' : m.co2 < 400 ? '#fbbf24' : '#ef4444', Math.min(1, m.co2 / 820)] },
  { name: { en: 'Average cost', id: 'Biaya rata-rata' }, unit: 'USD / MWh', most: { en: 'max $100 (high)', id: 'maks $100 (tinggi)' },
    of: (m) => [`$${m.cost.toFixed(0)}`, m.cost < 60 ? '#10b981' : m.cost < 80 ? '#fbbf24' : '#ef4444', Math.min(1, m.cost / 100)] },
  { name: { en: 'Reliability', id: 'Keandalan' }, unit: { en: 'firm-power score', id: 'skor kepastian daya' }, most: { en: 'higher is better', id: 'makin tinggi makin baik' }, target: 0.85,
    of: (m) => [`${(m.rel * 100).toFixed(0)}%`, m.rel > 0.85 ? '#10b981' : m.rel > 0.65 ? '#fbbf24' : '#ef4444', m.rel] },
];

const SANS = 'system-ui, -apple-system, Roboto, sans-serif', MONO = 'ui-monospace, Menlo, Consolas, monospace';
const GREY = 'rgba(120,130,150,0.85)', PALE = '#9aa5b8';
// Upright phone: the three cards lie under each other, PHONE_H high. Phone on its side: the wide picture, but low.
const PHONE = 600, PHONE_H = 408, SIDEWAYS_H = 300;
const shape = (w) => (w < PHONE ? w / PHONE_H : window.innerHeight < 480 ? w / SIDEWAYS_H : 16 / 9);

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: shape });

  // Initialize roughly to global 2023 mix.
  const mix = {
    coal: 0.36, gas: 0.22, nuclear: 0.10, hydro: 0.15, wind: 0.08, solar: 0.06,
  };

  function normalize() {
    let s = 0;
    for (const k in mix) s += mix[k];
    if (s <= 0) { mix.coal = 1; return; }
    for (const k in mix) mix[k] /= s;
  }
  normalize();

  function metrics() {
    let co2 = 0, cost = 0;
    for (const src of SOURCES) {
      co2  += mix[src.id] * src.co2;
      cost += mix[src.id] * src.cost;
    }
    // Reliability: weighted mean of intrinsic reliability, but variable sources
    // (rel < 0.5) impose a quadratic penalty as their share rises.
    let rel = 0;
    for (const src of SOURCES) rel += mix[src.id] * src.relIn;
    const variableShare = mix.wind + mix.solar;
    const penalty = Math.pow(Math.max(0, variableShare - 0.30), 2) * 1.5;
    rel = Math.max(0, rel - penalty);
    return { co2, cost, rel };
  }

  const percent = (src) => `${(mix[src.id] * 100).toFixed(0)}%`;

  /** The bar with the shares of the six sources. */
  function drawBar(ctx, x0, y, barW, barH) {
    let x = x0;
    for (const src of SOURCES) {
      const w = mix[src.id] * barW;
      ctx.fillStyle = src.color;
      ctx.fillRect(x, y, w, barH);
      if (w > 30) {
        ctx.fillStyle = src.id === 'coal' ? '#fff' : '#0b1220';
        ctx.font = `bold 11px ${MONO}`;
        ctx.fillText(percent(src), x + 4, y + barH / 2 + 5);
      }
      x += w;
    }
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.4)';
    ctx.strokeRect(x0, y, barW, barH);
  }

  function drawCard(ctx, x, y, w, h) {
    ctx.lineWidth = 1;
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(120,130,150,0.3)';
    ctx.strokeRect(x, y, w, h);
  }

  function drawGauge(ctx, x, y, w, color, frac, target) {
    const h = 12;
    ctx.fillStyle = 'rgba(120,130,150,0.2)';
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = color;
    ctx.fillRect(x, y, frac * w, h);
    if (target == null) return;
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + target * w, y - 2);
    ctx.lineTo(x + target * w, y + h + 2);
    ctx.stroke();
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);
    if (W < PHONE) drawPhone(ctx, W); else drawWide(ctx, W, H);
  }

  function drawPhone(ctx, W) {
    const pad = 14, w = W - pad * 2;
    ctx.fillStyle = PALE;
    ctx.font = `bold 12px ${SANS}`;
    ctx.fillText(tr({ en: 'Electricity mix (set the shares with the sliders)', id: 'Bauran listrik (atur bagiannya dengan slider)' }), pad, 20);
    drawBar(ctx, pad, 30, w, 38);

    // Legend: three columns, with the share of each source, because a narrow part of the bar has no room for its number.
    SOURCES.forEach((src, i) => {
      const x = pad + [0, 0.32, 0.69][i % 3] * w, y = 88 + Math.floor(i / 3) * 20, name = tr(src.label);
      ctx.fillStyle = src.color;
      ctx.fillRect(x, y - 10, 12, 12);
      ctx.fillStyle = '#fff';
      ctx.font = `11px ${SANS}`;
      ctx.fillText(name, x + 17, y);
      const end = x + 17 + ctx.measureText(name).width;
      ctx.fillStyle = PALE;
      ctx.fillText(percent(src), end + 4, y);
    });

    const m = metrics(), cardH = 86;
    CARDS.forEach((card, i) => {
      const y = 122 + i * (cardH + 8), gx = pad + 12, gw = w - 24, [value, color, frac] = card.of(m);
      drawCard(ctx, pad, y, w, cardH);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = `bold 13px ${SANS}`;
      ctx.fillText(tr(card.name), gx, y + 20);
      ctx.fillStyle = PALE;
      ctx.font = `11px ${SANS}`;
      ctx.fillText(tr(card.unit), gx, y + 36);
      if (card.target != null) ctx.fillText(tr({ en: 'white line: target', id: 'garis putih: target' }), gx, y + 77);
      ctx.textAlign = 'right';
      ctx.fillText(tr(card.most), gx + gw, y + 77);
      ctx.fillStyle = color;
      ctx.font = `bold 28px ${MONO}`;
      ctx.fillText(value, gx + gw, y + 34);
      ctx.textAlign = 'left';
      drawGauge(ctx, gx, y + 48, gw, color, frac, card.target);
    });
  }

  function drawWide(ctx, W, H) {
    const padX = 30;
    const barY = 40, barH = 40;
    drawBar(ctx, padX, barY, W - padX * 2, barH);
    ctx.fillStyle = GREY;
    ctx.font = `bold 12px ${SANS}`;
    ctx.fillText(tr({ en: 'Electricity mix (set the shares with the sliders)', id: 'Bauran listrik (atur bagiannya dengan slider)' }), padX, 28);

    // Legend dots row; a second row where the picture is too narrow for one
    let lx = padX, ly = barY + barH + 20;
    for (const src of SOURCES) {
      if (lx + 90 > W - 10) { lx = padX; ly += 20; }
      ctx.fillStyle = src.color;
      ctx.fillRect(lx, ly - 8, 14, 14);
      ctx.fillStyle = '#fff';
      ctx.font = `11px ${SANS}`;
      ctx.fillText(tr(src.label), lx + 20, ly + 3);
      lx += 100;
    }

    // Three big metric cards
    const m = metrics();
    const cardY = barY + barH + 60;
    const cardW = (W - padX * 2 - 20) / 3;
    const cardH = H - cardY - 30;
    CARDS.forEach((card, i) => {
      const x0 = padX + i * (cardW + 10), [value, color, frac] = card.of(m);
      drawCard(ctx, x0, cardY, cardW, cardH);
      ctx.fillStyle = GREY;
      ctx.font = `bold 12px ${SANS}`;
      ctx.fillText(tr(card.name), x0 + 12, cardY + 20);
      ctx.fillStyle = color;
      ctx.font = `bold 28px ${MONO}`;
      ctx.fillText(value, x0 + 12, cardY + 56);
      ctx.fillStyle = GREY;
      ctx.font = `11px ${MONO}`;
      ctx.fillText(tr(card.unit), x0 + 12, cardY + 72);

      const gx = x0 + 12, gy = cardY + cardH - 28, gw = cardW - 24;
      drawGauge(ctx, gx, gy, gw, color, frac, card.target);
      ctx.fillStyle = GREY;
      ctx.font = `10px ${MONO}`;
      ctx.textAlign = 'right';
      ctx.fillText(tr(card.most), gx + gw, gy - 7);
      ctx.textAlign = 'left';
    });
  }

  // Sliders for each source
  const sliders = {};
  for (const src of SOURCES) {
    sliders[src.id] = slider({
      label: `${src.name} share`, min: 0, max: 1, step: 0.01, value: mix[src.id], format: (v) => `${(v * 100).toFixed(0)}%`,
      onInput: (v) => {
        mix[src.id] = v;
        // Don't auto-normalize — the user sees the unnormalized value but draw normalizes.
        // Actually we DO need to normalize for the displayed bar to add to 100%.
        normalize();
        for (const s2 of SOURCES) sliders[s2.id].value = mix[s2.id];
      },
    });
    ctrlPanel.appendChild(sliders[src.id].el);
  }

  // presets
  const presets = {
    'All coal':       { coal: 1, gas: 0, nuclear: 0, hydro: 0, wind: 0, solar: 0 },
    'Today (global)': { coal: 0.36, gas: 0.22, nuclear: 0.10, hydro: 0.15, wind: 0.08, solar: 0.06 },
    'Nordic-like':    { coal: 0, gas: 0.05, nuclear: 0.30, hydro: 0.55, wind: 0.07, solar: 0.03 },
    'All renewable':  { coal: 0, gas: 0, nuclear: 0, hydro: 0.30, wind: 0.40, solar: 0.30 },
    '2050 target':    { coal: 0, gas: 0.05, nuclear: 0.20, hydro: 0.20, wind: 0.30, solar: 0.25 },
  };
  const presetRow = document.createElement('div');
  presetRow.className = 'ctrl-row';
  for (const [name, p] of Object.entries(presets)) {
    const b = button({ label: name, onClick: () => {
      Object.assign(mix, p);
      normalize();
      for (const s2 of SOURCES) sliders[s2.id].value = mix[s2.id];
    } });
    presetRow.appendChild(b.el);
  }
  ctrlPanel.append(presetRow);

  /** The name of the preset that is on the screen now, or "custom". */
  function scenario() {
    const found = Object.entries(presets).find(([, p]) => {
      const sum = Object.values(p).reduce((a, v) => a + v, 0);
      return SOURCES.every(({ id }) => Math.abs(p[id] / sum - mix[id]) < 1e-6);
    });
    return found ? found[0] : 'custom';
  }

  // Lab — record CO2/cost/reliability tradeoffs.
  const lab = labPanel({
    title: 'Energy mix lab — the CO₂ / cost / reliability trilemma',
    filename: 'energy-mix-lab.csv',
    columns: [
      { key: 'scenario', label: 'scenario' },
      { key: 'co2',  label: 'CO₂ (g/kWh)', format: (v) => v.toFixed(0) },
      { key: 'cost', label: '$/MWh',       format: (v) => v.toFixed(0) },
      { key: 'rel',  label: 'reliability', format: (v) => (v * 100).toFixed(0) + '%' },
    ],
    procedure: [
      'Click "All coal". Record. Reliable, but very high CO₂ and not cheap.',
      'Click "Today (global)". Record. Lower CO₂ than coal, mixed.',
      '"Nordic-like" preset: hydro + nuclear → very low CO₂ AND high reliability.',
      '"All renewable" (wind+solar mostly) — lowest CO₂ but reliability collapses (variable).',
      '"2050 target" — in between: CO₂ low, cost moderate, reliability about half.',
      'Build your own mix — try to beat the 2050 target on CO₂ and reliability simultaneously.',
    ],
    predict: 'You want low CO₂ AND high reliability. Pick three sources to dominate your mix.',
    source: () => {
      const m = metrics();
      return {
        scenario: scenario(),
        co2: m.co2,
        cost: m.cost,
        rel: m.rel,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
