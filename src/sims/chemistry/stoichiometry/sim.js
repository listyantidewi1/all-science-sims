import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';

const REACTIONS = {
  combustion_methane: {
    name: { en: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O (combustion of methane)', id: 'CH₄ + 2 O₂ → CO₂ + 2 H₂O (pembakaran metana)' },
    reactants: [{ formula: 'CH₄', coef: 1, M: 16.04 }, { formula: 'O₂', coef: 2, M: 32.00 }],
    products:  [{ formula: 'CO₂', coef: 1, M: 44.01 }, { formula: 'H₂O', coef: 2, M: 18.02 }],
    colors: ['#0ea5e9', '#10b981', '#fbbf24', '#0284c7'],
  },
  ammonia: {
    name: { en: 'N₂ + 3 H₂ → 2 NH₃ (Haber)', id: 'N₂ + 3 H₂ → 2 NH₃ (proses Haber)' },
    reactants: [{ formula: 'N₂', coef: 1, M: 28.02 }, { formula: 'H₂', coef: 3, M: 2.02 }],
    products:  [{ formula: 'NH₃', coef: 2, M: 17.03 }],
    colors: ['#a855f7', '#f97316', '#10b981'],
  },
  burnMg: {
    name: { en: '2 Mg + O₂ → 2 MgO (burning magnesium)', id: '2 Mg + O₂ → 2 MgO (pembakaran magnesium)' },
    reactants: [{ formula: 'Mg', coef: 2, M: 24.31 }, { formula: 'O₂', coef: 1, M: 32.00 }],
    products:  [{ formula: 'MgO', coef: 2, M: 40.30 }],
    colors: ['#94a3b8', '#10b981', '#fbbf24'],
  },
  rust: {
    name: { en: '4 Fe + 3 O₂ → 2 Fe₂O₃ (rusting)', id: '4 Fe + 3 O₂ → 2 Fe₂O₃ (perkaratan besi)' },
    reactants: [{ formula: 'Fe', coef: 4, M: 55.85 }, { formula: 'O₂', coef: 3, M: 32.00 }],
    products:  [{ formula: 'Fe₂O₃', coef: 2, M: 159.69 }],
    colors: ['#a16207', '#10b981', '#dc2626'],
  },
};

/**
 * Writes a label and its value on one line, or below each other where the card is too narrow for both.
 * Returns the baseline of the last line.
 */
function writeParts(ctx, parts, x, y, maxW, lineH) {
  if (ctx.measureText(parts.join('')).width <= maxW) {
    ctx.fillText(parts.join(''), x, y);
    return y;
  }
  const lines = [];
  for (const part of parts) {
    let line = '';
    for (const word of part.trim().split(/\s+/)) {
      const longer = line ? `${line} ${word}` : word;
      if (line && ctx.measureText(longer).width > maxW) {
        lines.push(line);
        line = word;
      } else line = longer;
    }
    lines.push(line);
  }
  lines.forEach((line, i) => ctx.fillText(line, x, y + i * lineH));
  return y + (lines.length - 1) * lineH;
}

/** The longest list of lines on a card needs 260 units; in a lower card the lines move closer together. */
const squeeze = (cardH) => Math.min(1, cardH / 260);

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = {
    rxnKey: 'combustion_methane',
    grams: [10, 30],
  };

  function compute() {
    const r = REACTIONS[params.rxnKey];
    const moles = r.reactants.map((rt, i) => params.grams[i] / rt.M);
    // Limiting reagent: smallest moles / coef.
    const ratios = moles.map((m, i) => m / r.reactants[i].coef);
    const minRatio = Math.min(...ratios);
    const limitingIdx = ratios.findIndex((x) => x === minRatio);
    // moles of product
    const productMoles = r.products.map((p) => p.coef * minRatio);
    const productGrams = r.products.map((p, i) => productMoles[i] * p.M);
    // leftover from non-limiting reactants
    const consumedMoles = r.reactants.map((rt) => rt.coef * minRatio);
    const leftoverMoles = moles.map((m, i) => m - consumedMoles[i]);
    const leftoverGrams = leftoverMoles.map((m, i) => Math.max(0, m * r.reactants[i].M));
    return { r, moles, ratios, limitingIdx, productMoles, productGrams, leftoverMoles, leftoverGrams };
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const r = REACTIONS[params.rxnKey];
    const c = compute();

    // Top: equation
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(tr(r.name), 20, 32);

    // Reactant cards on the left, product cards on the right
    // A picture between phone and laptop size is low: there the cards use its full height.
    const low = H < 380;
    const cardY = low ? 46 : 60;
    const cardH = H - cardY - (low ? 10 : 30);
    const reactW = (W * 0.45 - 40) / r.reactants.length;
    const prodW = (W * 0.45 - 40) / r.products.length;
    // Narrow cards take half of the gap between them, so that a mass or an amount fits on one line.
    const gap = W < 640 ? 0 : 10;

    for (let i = 0; i < r.reactants.length; i++) {
      const x = 20 + i * (reactW + 10);
      drawCard(ctx, x, cardY, reactW - gap, cardH, r.reactants[i], c.moles[i], c.leftoverGrams[i], i === c.limitingIdx, r.colors[i], 'reactant', params.grams[i]);
    }
    // Arrow
    const arrowX = W * 0.5;
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 30px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText('→', arrowX - 15, H / 2);

    for (let i = 0; i < r.products.length; i++) {
      const x = W * 0.55 + i * (prodW + 10);
      drawProductCard(ctx, x, cardY, prodW - gap, cardH, r.products[i], c.productMoles[i], c.productGrams[i], r.colors[r.reactants.length + i]);
    }
  }

  function drawCard(ctx, x, y, w, h, rt, moles, leftover, isLimiting, color, kind, grams) {
    ctx.fillStyle = isLimiting ? 'rgba(239,68,68,0.18)' : 'rgba(255,255,255,0.05)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = isLimiting ? '#ef4444' : 'rgba(120,130,150,0.4)';
    ctx.lineWidth = isLimiting ? 2 : 1;
    ctx.strokeRect(x, y, w, h);

    const pad = w < 110 ? 5 : 14;
    const tx = x + pad, tw = w - 2 * pad, k = squeeze(h);
    ctx.fillStyle = color;
    ctx.font = 'bold 22px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(rt.formula, tx, y + 32 * k);
    const coefY = writeCoef(ctx, rt, tx, y + 48 * k, tw, k);

    // Bar showing relative amount (mass)
    ctx.font = 'bold 11px ui-monospace, Menlo, Consolas, monospace';
    const consumedText = tr({ en: 'consumed', id: 'terpakai' });
    const leftoverText = tr({ en: 'leftover', id: 'tersisa' });
    const leftoverW = ctx.measureText(leftoverText).width;
    // Without room for both words in the bar, one stands above it and the other below.
    const apart = ctx.measureText(consumedText).width + leftoverW + 12 > tw;
    const barY = coefY + (apart ? 26 : 20) * k;
    const barH = 28 * k;
    const consumedMass = grams - leftover;
    ctx.fillStyle = color;
    const totalScale = Math.max(0.001, grams) / 100; // arbitrary scale
    const barW = tw;
    ctx.fillRect(tx, barY, barW * (consumedMass / Math.max(0.001, grams)), barH);
    ctx.fillStyle = 'rgba(120,130,150,0.4)';
    ctx.fillRect(tx + barW * (consumedMass / Math.max(0.001, grams)), barY, barW * (leftover / Math.max(0.001, grams)), barH);
    ctx.strokeStyle = 'rgba(120,130,150,0.6)';
    ctx.strokeRect(tx, barY, barW, barH);
    ctx.fillStyle = '#fff';
    ctx.fillText(consumedText, apart ? tx : tx + 2, apart ? barY - 6 * k : barY + 18 * k);
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.fillText(leftoverText, tx + barW - leftoverW - (apart ? 0 : 4), apart ? barY + barH + 13 * k : barY + 18 * k);

    let yy = barY + (apart ? 64 : 50) * k;
    ctx.fillStyle = '#fff';
    ctx.font = '12px ui-monospace, Menlo, Consolas, monospace';
    yy = writeParts(ctx, [tr({ en: 'given:    ', id: 'awal:     ' }), `${num(grams, 2)} g`], tx, yy, tw, 16 * k) + 16 * k;
    yy = writeParts(ctx, [`= ${num(moles, 4)} mol`], tx, yy, tw, 16 * k) + 16 * k;
    if (leftover > 0.01) {
      ctx.fillStyle = '#10b981';
      yy = writeParts(ctx, [tr({ en: 'leftover: ', id: 'tersisa:  ' }), `${num(leftover, 2)} g`], tx, yy, tw, 16 * k) + 16 * k;
    }
    if (isLimiting) {
      ctx.fillStyle = '#ef4444';
      ctx.font = 'bold 12px ui-monospace, Menlo, Consolas, monospace';
      writeParts(ctx, [tr({ en: 'LIMITING REAGENT', id: 'PEREAKSI PEMBATAS' })], tx, yy + 6 * k, tw, 16 * k);
    }
  }

  function writeCoef(ctx, { coef, M }, x, y, maxW, k) {
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    return writeParts(ctx, [tr({ en: `coef: ${coef}    `, id: `koef: ${coef}    ` }), `M = ${num(M, 2)} g/mol`], x, y, maxW, 14 * k);
  }

  function drawProductCard(ctx, x, y, w, h, p, moles, grams, color) {
    ctx.fillStyle = 'rgba(16,185,129,0.10)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(16,185,129,0.6)';
    ctx.strokeRect(x, y, w, h);
    const pad = w < 110 ? 5 : 14;
    const tx = x + pad, tw = w - 2 * pad, k = squeeze(h);
    ctx.fillStyle = color;
    ctx.font = 'bold 22px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(p.formula, tx, y + 32 * k);
    let yy = writeCoef(ctx, p, tx, y + 48 * k, tw, k) + 32 * k;
    ctx.fillStyle = '#fff';
    ctx.font = '12px ui-monospace, Menlo, Consolas, monospace';
    yy = writeParts(ctx, [tr({ en: 'yield:    ', id: 'hasil:    ' }), `${num(moles, 4)} mol`], tx, yy, tw, 16 * k) + 18 * k;
    ctx.fillStyle = '#10b981';
    ctx.font = `bold ${w < 110 ? 13 : 14}px ui-monospace, Menlo, Consolas, monospace`;
    writeParts(ctx, [`= ${num(grams, 2)} g`], tx, yy, tw, 16 * k);
  }

  // controls
  const rxnSel = select({
    label: { en: 'Reaction', id: 'Reaksi' },
    options: Object.entries(REACTIONS).map(([k, v]) => ({ value: k, label: v.name })),
    value: params.rxnKey,
    onChange: (v) => {
      params.rxnKey = v;
      params.grams = REACTIONS[v].reactants.map((rt) => 10 * rt.coef);
      rebuildSliders();
    },
  });
  ctrlPanel.appendChild(rxnSel.el);

  const slidersWrap = document.createElement('div');
  slidersWrap.style.display = 'grid';
  slidersWrap.style.gap = 'var(--space-2)';
  ctrlPanel.appendChild(slidersWrap);

  function rebuildSliders() {
    slidersWrap.innerHTML = '';
    const r = REACTIONS[params.rxnKey];
    for (let i = 0; i < r.reactants.length; i++) {
      const s = slider({
        label: `${r.reactants[i].formula} (g)`, min: 0.5, max: 200, step: 0.5, value: params.grams[i] ?? 10, format: (v) => v.toFixed(1),
        onInput: (v) => { params.grams[i] = v; },
      });
      slidersWrap.appendChild(s.el);
    }
  }
  rebuildSliders();

  // Lab — reactant masses vs limiting reagent, product yield and leftover excess.
  const lab = labPanel({
    title: { en: 'Limiting reagent lab — reactant mass vs yield', id: 'Lab pereaksi pembatas: massa pereaksi dan hasil' },
    filename: 'stoichiometry-lab.csv',
    columns: [
      { key: 'rxn',      label: { en: 'reaction', id: 'reaksi' } },
      { key: 'm1',       label: { en: 'reactant 1 (g)', id: 'pereaksi 1 (g)' }, format: (v) => v.toFixed(1) },
      { key: 'm2',       label: { en: 'reactant 2 (g)', id: 'pereaksi 2 (g)' }, format: (v) => v.toFixed(1) },
      { key: 'limiting', label: { en: 'limiting reagent', id: 'pereaksi pembatas' } },
      { key: 'yieldG',   label: { en: 'product 1 yield (g)', id: 'hasil produk 1 (g)' }, format: (v) => v.toFixed(2) },
      { key: 'leftover', label: { en: 'excess left (g)', id: 'sisa berlebih (g)' },     format: (v) => v.toFixed(2) },
    ],
    procedure: [
      {
        en: 'Methane combustion: set CH₄ = 10.0 g and O₂ = 10.0 g. Record.',
        id: 'Pembakaran metana: atur CH₄ = 10,0 g dan O₂ = 10,0 g. Catat.',
      },
      {
        en: 'Keep CH₄ = 10 g; set O₂ = 20, 30, 40, 50, 60 g, recording each. Which reagent is limiting at each step?',
        id: 'Pertahankan CH₄ = 10 g; atur O₂ = 20, 30, 40, 50, 60 g, dan catat setiap kali. Pereaksi mana yang menjadi pembatas pada tiap langkah?',
      },
      {
        en: 'Plot CO₂ yield vs O₂ mass. Where does the curve stop rising? Compare with 10 g CH₄ × (2 × 32.00) / 16.04.',
        id: 'Buat grafik hasil CO₂ terhadap massa O₂. Di mana kurvanya berhenti naik? Bandingkan dengan 10 g CH₄ × (2 × 32,00) / 16,04.',
      },
      {
        en: 'Switch to the Haber reaction. Set N₂ = 28 g and vary H₂ = 2, 4, 6, 8 g. Find the mass where neither reagent is in excess.',
        id: 'Ganti ke reaksi Haber. Atur N₂ = 28 g dan ubah H₂ = 2, 4, 6, 8 g. Temukan massa ketika tidak ada pereaksi yang berlebih.',
      },
      {
        en: 'For one row, check by hand: moles of limiting reagent × coefficient ratio × molar mass of product = yield.',
        id: 'Untuk satu baris, periksa dengan hitungan tangan: mol pereaksi pembatas × perbandingan koefisien × massa molar produk = hasil.',
      },
    ],
    predict: {
      en: 'With CH₄ fixed at 10 g, will the CO₂ yield keep rising as you add more O₂, or level off — and at what O₂ mass?',
      id: 'Jika CH₄ tetap 10 g, apakah hasil CO₂ terus naik saat kamu menambah O₂, atau menjadi mendatar? Pada massa O₂ berapa?',
    },
    source: () => {
      const c = compute();
      const r = c.r;
      const excessIdx = c.limitingIdx === 0 ? 1 : 0;
      return {
        rxn: r.reactants.map((rt) => rt.formula).join(' + '),
        m1: params.grams[0],
        m2: params.grams[1],
        limiting: r.reactants[c.limitingIdx].formula,
        yieldG: c.productGrams[0],
        leftover: c.leftoverGrams[excessIdx],
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
