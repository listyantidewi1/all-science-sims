import { select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';

// Build a Punnett square from two parent genotypes.
// Supports monohybrid (1-gene: A/a) and dihybrid (2-gene: A/a and B/b) pea-plant crosses.
const MONO_OPTIONS = ['AA', 'Aa', 'aa'];
const DI_OPTIONS = ['AABB', 'AABb', 'AAbb', 'AaBB', 'AaBb', 'Aabb', 'aaBB', 'aaBb', 'aabb'];
const MONO_PHENOS = ['A_', 'aa'];
const DI_PHENOS = ['A_B_', 'A_bb', 'aaB_', 'aabb'];

const PHENO_META = {
  A_: {
    short: { en: 'Purple', id: 'Ungu' },
    long: { en: 'Purple flower', id: 'Bunga ungu' },
    purple: true,
    round: null,
  },
  aa: {
    short: { en: 'White', id: 'Putih' },
    long: { en: 'White flower', id: 'Bunga putih' },
    purple: false,
    round: null,
  },
  A_B_: {
    short: { en: 'Purple, round', id: 'Ungu, bulat' },
    long: { en: 'Purple flower, round seed', id: 'Bunga ungu, biji bulat' },
    purple: true,
    round: true,
  },
  A_bb: {
    short: { en: 'Purple, wrinkled', id: 'Ungu, keriput' },
    long: { en: 'Purple flower, wrinkled seed', id: 'Bunga ungu, biji keriput' },
    purple: true,
    round: false,
  },
  aaB_: {
    short: { en: 'White, round', id: 'Putih, bulat' },
    long: { en: 'White flower, round seed', id: 'Bunga putih, biji bulat' },
    purple: false,
    round: true,
  },
  aabb: {
    short: { en: 'White, wrinkled', id: 'Putih, keriput' },
    long: { en: 'White flower, wrinkled seed', id: 'Bunga putih, biji keriput' },
    purple: false,
    round: false,
  },
};

const ZYGOSITY = {
  AA: { en: 'homozygous dominant', id: 'homozigot dominan' },
  Aa: { en: 'heterozygous', id: 'heterozigot' },
  aa: { en: 'homozygous recessive', id: 'homozigot resesif' },
};

const TEXT = {
  crossType: { en: 'Cross type', id: 'Jenis persilangan' },
  monoOpt: { en: 'Monohybrid (1 gene)', id: 'Monohibrid (1 gen)' },
  diOpt: { en: 'Dihybrid (2 genes)', id: 'Dihibrid (2 gen)' },
  shortMono: { en: '1 gene', id: '1 gen' },
  shortDi: { en: '2 genes', id: '2 gen' },
  parent1: { en: 'Parent 1', id: 'Induk 1' },
  parent2: { en: 'Parent 2', id: 'Induk 2' },
  swap: { en: 'Swap parents', id: 'Tukar induk' },
  reset: { en: 'Reset', id: 'Atur ulang' },
  legendTitle: { en: 'Pea-plant traits', id: 'Sifat tanaman ercis' },
  alleleA: { en: 'A = Purple flower (dominant)', id: 'A = Bunga ungu (dominan)' },
  allelea: { en: 'a = White flower (recessive)', id: 'a = Bunga putih (resesif)' },
  alleleB: { en: 'B = Round seed (dominant)', id: 'B = Biji bulat (dominan)' },
  alleleb: { en: 'b = Wrinkled seed (recessive)', id: 'b = Biji keriput (resesif)' },
  cornerLabel: { en: 'P1 ↓ / P2 →', id: 'I1 ↓ / I2 →' },
  cornerAria: {
    en: 'Parent 1 gametes down the left column, Parent 2 gametes across the top row',
    id: 'Gamet Induk 1 di kolom kiri, gamet Induk 2 di baris atas',
  },
  gridAria: { en: 'Punnett square grid', id: 'Kisi diagram Punnett' },
  scrollHint: {
    en: 'Scroll sideways to see all 4 columns.',
    id: 'Geser ke samping untuk melihat keempat kolom.',
  },
  inspectPrompt: {
    en: 'Select any box in the square to see which parent gametes combine to form it, or select a phenotype below to highlight matching boxes.',
    id: 'Pilih kotak mana saja pada diagram untuk melihat gamet induk pembentuknya, atau pilih fenotipe di bawah untuk menyorot kotak yang sesuai.',
  },
  genotypes: { en: 'Genotypes', id: 'Genotipe' },
  phenotypes: { en: 'Phenotypes', id: 'Fenotipe' },
  phenoHint: {
    en: 'Click a phenotype to highlight its boxes.',
    id: 'Klik fenotipe untuk menyorot kotaknya.',
  },
  ratio: { en: 'Ratio', id: 'Rasio' },
  allOffspring: { en: 'All offspring', id: 'Semua keturunan' },
  modelNote: {
    en: 'Model note: assumes complete dominance, two alleles per gene, genes on separate chromosomes, and expected probabilities (real offspring counts vary by chance).',
    id: 'Catatan model: mengasumsikan dominansi penuh, dua alel per gen, gen pada kromosom terpisah, dan peluang yang diharapkan (jumlah keturunan nyata bervariasi karena kebetulan).',
  },
};

function gametes(geno) {
  const loci = [];
  for (let i = 0; i < geno.length; i += 2) loci.push([geno[i], geno[i + 1]]);
  let out = [''];
  for (const [a, b] of loci) {
    const next = [];
    for (const g of out) { next.push(g + a); next.push(g + b); }
    out = next;
  }
  return out;
}

function combine(g1, g2) {
  const out = [];
  for (let i = 0; i < g1.length; i++) {
    const a = g1[i];
    const b = g2[i];
    out.push(a === a.toUpperCase() ? a + b : (b === b.toUpperCase() ? b + a : a + b));
  }
  return out.join('');
}

function phenotype(geno) {
  const tags = [];
  for (let i = 0; i < geno.length; i += 2) {
    const a = geno[i];
    const b = geno[i + 1];
    const up = a === a.toUpperCase() ? a : (b === b.toUpperCase() ? b : null);
    tags.push(up ? `${up}_` : a + b);
  }
  return tags.join('');
}

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) { const t = y; y = x % y; x = t; }
  return x || 1;
}

function simplifyCounts(counts) {
  if (!counts.length) return { simplified: [], factor: 1 };
  const factor = counts.reduce((acc, n) => gcd(acc, n), counts[0]) || 1;
  return { simplified: counts.map((n) => n / factor), factor };
}

function exactPct(n, total) {
  if (!total) return 0;
  return Math.round((n / total) * 10000) / 100;
}

function fmtPct(n, total) {
  return `${num(exactPct(n, total))}%`;
}

function flowerSvg(isPurple, size = 16) {
  const fill = isPurple ? '#7c3aed' : '#ffffff';
  const stroke = isPurple ? '#4c1d95' : '#64748b';
  const center = isPurple ? '#fde047' : '#f59e0b';
  const centerRing = isPurple ? '#a16207' : '#92400e';
  return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" aria-hidden="true" style="flex:none;display:block">
    <circle cx="9" cy="4.7" r="3.1" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    <circle cx="13.1" cy="7.7" r="3.1" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    <circle cx="11.5" cy="12.5" r="3.1" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    <circle cx="6.5" cy="12.5" r="3.1" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    <circle cx="4.9" cy="7.7" r="3.1" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
    <circle cx="9" cy="9" r="2.5" fill="${center}" stroke="${centerRing}" stroke-width="0.9"/>
  </svg>`;
}

function seedSvg(isRound, size = 16) {
  if (isRound) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" aria-hidden="true" style="flex:none;display:block">
      <circle cx="9" cy="9" r="6.4" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>
      <path d="M6 6.8 A4.2 4.2 0 0 1 9.6 4.8" fill="none" stroke="#dcfce7" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`;
  }
  return `<svg width="${size}" height="${size}" viewBox="0 0 18 18" aria-hidden="true" style="flex:none;display:block">
    <path d="M9 2.3 Q11.4 3.5 13.7 4 Q14.3 6.3 15.7 8.6 Q14.1 10.7 14 13.2 Q11.6 13.7 9.4 15.6 Q7.2 13.9 4.7 13.9 Q4.4 11.4 2.4 9.2 Q3.9 7 4.4 4.5 Q6.8 4.1 9 2.3 Z" fill="#eab308" stroke="#854d0e" stroke-width="1.3" stroke-linejoin="round"/>
    <path d="M6.6 6.6 Q8.7 8.9 7.4 11.8 M11.4 6.5 Q10.1 9.4 11.6 11.7" fill="none" stroke="#854d0e" stroke-width="1.1" stroke-linecap="round"/>
  </svg>`;
}

function traitIcons(meta, size = 16) {
  return flowerSvg(meta.purple, size) + (meta.round === null ? '' : seedSvg(meta.round, size));
}

function optionLabel(geno, mode) {
  const ph = PHENO_META[phenotype(geno)];
  if (mode === 'mono') {
    return `${geno} — ${tr(ph.short)} (${tr(ZYGOSITY[geno])})`;
  }
  return `${geno} — ${tr(ph.short)}`;
}

function computeCross(mode, p1, p2) {
  const g1 = gametes(p1);
  const g2 = gametes(p2);
  const genoCounts = {};
  const phenoCounts = {};
  const cells = [];

  for (let r = 0; r < g1.length; r++) {
    for (let c = 0; c < g2.length; c++) {
      const child = combine(g1[r], g2[c]);
      const ph = phenotype(child);
      genoCounts[child] = (genoCounts[child] || 0) + 1;
      phenoCounts[ph] = (phenoCounts[ph] || 0) + 1;
      cells.push({ r, c, g1: g1[r], g2: g2[c], geno: child, pheno: ph });
    }
  }

  const genoOrder = mode === 'mono' ? MONO_OPTIONS : DI_OPTIONS;
  const phenoOrder = mode === 'mono' ? MONO_PHENOS : DI_PHENOS;
  const orderedGenos = genoOrder.filter((k) => genoCounts[k] > 0).map((k) => [k, genoCounts[k]]);
  const orderedPhenos = phenoOrder.filter((k) => phenoCounts[k] > 0).map((k) => [k, phenoCounts[k]]);
  const total = cells.length;
  const purpleCount = cells.filter((cell) => PHENO_META[cell.pheno].purple).length;
  const whiteCount = total - purpleCount;

  return { g1, g2, cells, orderedGenos, orderedPhenos, total, purpleCount, whiteCount };
}

function formatRatioLine(entries, labelOf) {
  if (entries.length === 1) {
    const [key] = entries[0];
    return `${tr(TEXT.allOffspring)}: ${labelOf(key)} (${num(100)}%)`;
  }
  const raw = entries.map(([, n]) => n);
  const { simplified, factor } = simplifyCounts(raw);
  const base = `${tr(TEXT.ratio)}: ${simplified.join(' : ')}`;
  return factor > 1 ? `${base} (${raw.join(' : ')})` : base;
}

const STYLES = `
.psq-stage {
  min-width: 0;
  box-sizing: border-box;
  padding: clamp(12px, 3vw, 24px);
  display: grid;
  gap: var(--space-4);
  align-content: start;
}
.psq-head { display: grid; gap: 4px; }
.psq-title {
  margin: 0;
  font-size: clamp(20px, 4vw, 24px);
  font-family: var(--font-mono);
  letter-spacing: 0.02em;
  color: var(--color-fg);
}
.psq-sub {
  margin: 0;
  font-size: var(--type-sm);
  color: var(--color-muted);
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  align-items: center;
}
.psq-sub-item { display: inline-flex; align-items: center; gap: 5px; }
.psq-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 14px;
  align-items: center;
  padding: 10px 12px;
  border-radius: var(--radius-2);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  font-size: 13px;
  color: var(--color-fg);
}
.psq-legend__title {
  font-weight: 700;
  color: var(--color-muted);
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  margin-right: 4px;
}
.psq-legend__item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.psq-grid-wrap {
  overflow-x: auto;
  max-width: 100%;
  padding: 2px 2px 6px;
  border-radius: var(--radius-1);
  -webkit-overflow-scrolling: touch;
}
.psq-grid-wrap:focus-visible {
  outline: 3px solid var(--accent, var(--color-accent));
  outline-offset: 2px;
}
.psq-scroll-hint {
  display: none;
  margin: 0;
  font-size: 12px;
  color: var(--color-muted);
}
@media (max-width: 480px) {
  .psq-scroll-hint--di { display: block; }
}
.psq-grid {
  display: grid;
  gap: 6px;
}
.psq-grid--mono {
  grid-template-columns: minmax(52px, 68px) repeat(2, minmax(112px, 1fr));
  max-width: 480px;
}
.psq-grid--di {
  grid-template-columns: minmax(44px, 56px) repeat(4, minmax(88px, 1fr));
  max-width: 620px;
}
.psq-corner {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 6px 4px;
  border-radius: var(--radius-1);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  color: var(--color-muted);
  font-size: 11px;
  font-weight: 700;
  line-height: 1.25;
}
.psq-gamete {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px 6px;
  border-radius: var(--radius-1);
  background: #0f766e;
  color: #ffffff;
  font-family: var(--font-mono);
  font-size: 15px;
  font-weight: 700;
  min-height: 40px;
}
.psq-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  padding: 10px 6px;
  min-height: 76px;
  border-radius: var(--radius-1);
  color: var(--color-fg);
  cursor: pointer;
  text-align: center;
  transition: opacity 120ms ease, transform 120ms ease, box-shadow 120ms ease;
}
.psq-grid--di .psq-cell {
  padding: 8px 4px;
  min-height: 78px;
}
.psq-cell--purple {
  background: color-mix(in srgb, #7c3aed 12%, var(--color-surface-2));
  border: 2px solid #7c3aed;
}
.psq-cell--white {
  background: var(--color-surface);
  border: 2px dashed var(--color-muted);
}
.psq-cell:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-1);
}
.psq-cell:focus-visible {
  outline: 3px solid var(--accent, var(--color-accent));
  outline-offset: 2px;
}
.psq-cell.is-selected,
.psq-cell.is-match {
  box-shadow: 0 0 0 3px var(--subj-biology);
}
.psq-cell.is-dim {
  opacity: 0.34;
}
.psq-cell__geno {
  font-family: var(--font-mono);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.15;
}
.psq-grid--di .psq-cell__geno {
  font-size: 14px;
}
.psq-cell__icons {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}
.psq-cell__trait {
  font-size: 12px;
  line-height: 1.2;
  color: var(--color-fg);
}
.psq-grid--di .psq-cell__trait {
  font-size: 11px;
}
.psq-inspect {
  margin: 0;
  padding: 10px 12px;
  border-radius: var(--radius-1);
  background: var(--color-surface-2);
  border-left: 3px solid var(--subj-biology);
  font-size: var(--type-sm);
  line-height: 1.45;
  color: var(--color-fg);
}
.psq-ratios {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: var(--space-4);
}
.psq-card {
  padding: 12px 14px;
  border-radius: var(--radius-2);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  display: grid;
  gap: 8px;
  align-content: start;
}
.psq-card__head {
  margin: 0;
  font-size: var(--type-md);
  color: var(--color-fg);
}
.psq-card__hint {
  margin: -4px 0 0;
  font-size: 12px;
  color: var(--color-muted);
}
.psq-list {
  display: grid;
  gap: 6px;
}
.psq-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  padding: 6px 8px;
  border-radius: var(--radius-1);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  color: var(--color-fg);
}
.psq-row--btn {
  width: 100%;
  min-height: 42px;
  text-align: left;
  cursor: pointer;
  font: inherit;
  font-size: 13px;
  transition: border-color 120ms ease, background 120ms ease;
}
.psq-row--btn:hover {
  border-color: var(--subj-biology);
}
.psq-row--btn:focus-visible {
  outline: 3px solid var(--accent, var(--color-accent));
  outline-offset: 2px;
}
.psq-row--btn.is-active {
  border-color: var(--subj-biology);
  background: color-mix(in srgb, var(--subj-biology) 15%, var(--color-surface));
  font-weight: 600;
}
.psq-row__left {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex-wrap: wrap;
}
.psq-code {
  font-family: var(--font-mono);
  font-weight: 700;
}
.psq-zyg {
  font-size: 12px;
  color: var(--color-muted);
}
.psq-count {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--color-muted);
  white-space: nowrap;
}
.psq-ratio-summary {
  padding-top: 6px;
  border-top: 1px solid var(--color-border);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-fg);
  border-left: 3px solid var(--subj-biology);
  padding-left: 8px;
}
.psq-note {
  margin: 0;
  font-size: 12px;
  line-height: 1.45;
  color: var(--color-muted);
}
`;

export function mount(rootEl) {
  const stage = document.createElement('div');
  stage.className = 'psq-stage';
  const styleEl = document.createElement('style');
  styleEl.textContent = STYLES;
  const content = document.createElement('div');
  content.style.cssText = 'display:grid;gap:var(--space-4);min-width:0;';
  stage.append(styleEl, content);
  rootEl.appendChild(stage);

  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const state = {
    mode: 'mono',
    p1: 'Aa',
    p2: 'Aa',
    selectedIdx: -1,
    activePheno: null,
  };

  let cellButtons = [];
  let phenoButtons = new Map();
  let inspectEl = null;
  let lastCross = null;

  function ensureValid() {
    const opts = state.mode === 'mono' ? MONO_OPTIONS : DI_OPTIONS;
    const def = state.mode === 'mono' ? 'Aa' : 'AaBb';
    if (!opts.includes(state.p1)) state.p1 = def;
    if (!opts.includes(state.p2)) state.p2 = def;
  }

  function populateSelect(selApi, opts, currentValue) {
    const sel = selApi.el.querySelector('select');
    sel.textContent = '';
    for (const o of opts) {
      const opt = document.createElement('option');
      opt.value = o;
      opt.textContent = optionLabel(o, state.mode);
      if (o === currentValue) opt.selected = true;
      sel.appendChild(opt);
    }
    sel.value = currentValue;
  }

  function syncHighlights() {
    if (!lastCross || !inspectEl) return;

    cellButtons.forEach((btn, idx) => {
      const cell = lastCross.cells[idx];
      const isSelected = idx === state.selectedIdx;
      const isMatch = state.activePheno !== null && cell.pheno === state.activePheno;
      const isDim = state.activePheno !== null && cell.pheno !== state.activePheno;
      btn.classList.toggle('is-selected', isSelected);
      btn.classList.toggle('is-match', isMatch);
      btn.classList.toggle('is-dim', isDim);
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    for (const [code, btn] of phenoButtons.entries()) {
      const active = state.activePheno === code;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    }

    if (state.selectedIdx >= 0 && lastCross.cells[state.selectedIdx]) {
      const c = lastCross.cells[state.selectedIdx];
      const meta = PHENO_META[c.pheno];
      const zyg = state.mode === 'mono' ? ` (${tr(ZYGOSITY[c.geno])})` : '';
      inspectEl.textContent = tr({
        en: `Selected box: ${c.g1} (Parent 1) + ${c.g2} (Parent 2) → ${c.geno} — ${tr(meta.long)}${zyg}.`,
        id: `Kotak terpilih: ${c.g1} (Induk 1) + ${c.g2} (Induk 2) → ${c.geno} — ${tr(meta.long)}${zyg}.`,
      });
    } else if (state.activePheno !== null) {
      const meta = PHENO_META[state.activePheno];
      const entry = lastCross.orderedPhenos.find(([k]) => k === state.activePheno);
      const count = entry ? entry[1] : 0;
      inspectEl.textContent = tr({
        en: `Highlighted phenotype: ${tr(meta.long)} (${state.activePheno}) — ${count} of ${lastCross.total} boxes (${fmtPct(count, lastCross.total)}).`,
        id: `Fenotipe disorot: ${tr(meta.long)} (${state.activePheno}) — ${count} dari ${lastCross.total} kotak (${fmtPct(count, lastCross.total)}).`,
      });
    } else {
      inspectEl.textContent = tr(TEXT.inspectPrompt);
    }
  }

  function render() {
    ensureValid();
    state.selectedIdx = -1;
    state.activePheno = null;
    content.textContent = '';
    cellButtons = [];
    phenoButtons = new Map();

    const cross = computeCross(state.mode, state.p1, state.p2);
    lastCross = cross;
    const p1Meta = PHENO_META[phenotype(state.p1)];
    const p2Meta = PHENO_META[phenotype(state.p2)];

    // Heading & parent trait summary
    const head = document.createElement('div');
    head.className = 'psq-head';
    const title = document.createElement('h2');
    title.className = 'psq-title';
    title.textContent = `${state.p1} × ${state.p2}`;
    const sub = document.createElement('p');
    sub.className = 'psq-sub';
    sub.innerHTML = `
      <span class="psq-sub-item">${traitIcons(p1Meta, 15)}<span>${tr(TEXT.parent1)}: <strong>${tr(p1Meta.short)}</strong> (${state.p1})</span></span>
      <span aria-hidden="true">·</span>
      <span class="psq-sub-item">${traitIcons(p2Meta, 15)}<span>${tr(TEXT.parent2)}: <strong>${tr(p2Meta.short)}</strong> (${state.p2})</span></span>
    `;
    head.append(title, sub);
    content.appendChild(head);

    // Concrete pea-plant trait legend (not colour alone)
    const legend = document.createElement('div');
    legend.className = 'psq-legend';
    legend.innerHTML = `
      <span class="psq-legend__title">${tr(TEXT.legendTitle)}</span>
      <span class="psq-legend__item">${flowerSvg(true, 16)}<span>${tr(TEXT.alleleA)}</span></span>
      <span class="psq-legend__item">${flowerSvg(false, 16)}<span>${tr(TEXT.allelea)}</span></span>
      ${state.mode === 'di' ? `
        <span class="psq-legend__item">${seedSvg(true, 16)}<span>${tr(TEXT.alleleB)}</span></span>
        <span class="psq-legend__item">${seedSvg(false, 16)}<span>${tr(TEXT.alleleb)}</span></span>
      ` : ''}
    `;
    content.appendChild(legend);

    // Responsive scrollable grid wrapper
    const gridWrap = document.createElement('div');
    gridWrap.className = 'psq-grid-wrap';
    gridWrap.tabIndex = 0;
    gridWrap.setAttribute('role', 'region');
    gridWrap.setAttribute('aria-label', tr(TEXT.gridAria));

    const grid = document.createElement('div');
    grid.className = `psq-grid ${state.mode === 'mono' ? 'psq-grid--mono' : 'psq-grid--di'}`;

    const corner = document.createElement('div');
    corner.className = 'psq-corner';
    corner.textContent = tr(TEXT.cornerLabel);
    corner.title = tr(TEXT.cornerAria);
    corner.setAttribute('aria-label', tr(TEXT.cornerAria));
    grid.appendChild(corner);

    for (const g of cross.g2) {
      const h = document.createElement('div');
      h.className = 'psq-gamete';
      h.textContent = g;
      h.setAttribute('aria-label', tr({ en: `Parent 2 gamete ${g}`, id: `Gamet Induk 2: ${g}` }));
      grid.appendChild(h);
    }

    let cellIdx = 0;
    for (let r = 0; r < cross.g1.length; r++) {
      const rowH = document.createElement('div');
      rowH.className = 'psq-gamete';
      rowH.textContent = cross.g1[r];
      rowH.setAttribute('aria-label', tr({ en: `Parent 1 gamete ${cross.g1[r]}`, id: `Gamet Induk 1: ${cross.g1[r]}` }));
      grid.appendChild(rowH);

      for (let c = 0; c < cross.g2.length; c++) {
        const idx = cellIdx++;
        const cell = cross.cells[idx];
        const meta = PHENO_META[cell.pheno];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `psq-cell ${meta.purple ? 'psq-cell--purple' : 'psq-cell--white'}`;
        btn.setAttribute('aria-pressed', 'false');
        const zyg = state.mode === 'mono' ? `, ${tr(ZYGOSITY[cell.geno])}` : '';
        btn.setAttribute('aria-label', tr({
          en: `${cell.geno}: ${tr(meta.long)}${zyg}, from Parent 1 gamete ${cell.g1} and Parent 2 gamete ${cell.g2}`,
          id: `${cell.geno}: ${tr(meta.long)}${zyg}, dari gamet Induk 1 ${cell.g1} dan gamet Induk 2 ${cell.g2}`,
        }));
        btn.innerHTML = `
          <span class="psq-cell__geno">${cell.geno}</span>
          <span class="psq-cell__icons">${traitIcons(meta, state.mode === 'mono' ? 18 : 15)}</span>
          <span class="psq-cell__trait">${tr(meta.short)}</span>
        `;
        btn.addEventListener('click', () => {
          state.activePheno = null;
          state.selectedIdx = state.selectedIdx === idx ? -1 : idx;
          syncHighlights();
        });
        cellButtons.push(btn);
        grid.appendChild(btn);
      }
    }

    gridWrap.appendChild(grid);
    content.appendChild(gridWrap);

    if (state.mode === 'di') {
      const scrollHint = document.createElement('p');
      scrollHint.className = 'psq-scroll-hint psq-scroll-hint--di';
      scrollHint.textContent = tr(TEXT.scrollHint);
      content.appendChild(scrollHint);
    }

    // Live inspection readout
    inspectEl = document.createElement('p');
    inspectEl.className = 'psq-inspect';
    inspectEl.setAttribute('role', 'status');
    inspectEl.setAttribute('aria-live', 'polite');
    inspectEl.textContent = tr(TEXT.inspectPrompt);
    content.appendChild(inspectEl);

    // Ratios grid (Genotypes & Phenotypes)
    const ratios = document.createElement('div');
    ratios.className = 'psq-ratios';

    // Genotypes card
    const genoCard = document.createElement('div');
    genoCard.className = 'psq-card';
    const genoH = document.createElement('h3');
    genoH.className = 'psq-card__head';
    genoH.textContent = tr(TEXT.genotypes);
    const genoList = document.createElement('div');
    genoList.className = 'psq-list';
    for (const [code, count] of cross.orderedGenos) {
      const rEl = document.createElement('div');
      rEl.className = 'psq-row';
      const zygHtml = state.mode === 'mono' ? `<span class="psq-zyg">${tr(ZYGOSITY[code])}</span>` : '';
      rEl.innerHTML = `
        <span class="psq-row__left"><span class="psq-code">${code}</span>${zygHtml}</span>
        <span class="psq-count">${count} / ${cross.total} (${fmtPct(count, cross.total)})</span>
      `;
      genoList.appendChild(rEl);
    }
    const genoRatio = document.createElement('div');
    genoRatio.className = 'psq-ratio-summary';
    genoRatio.textContent = formatRatioLine(cross.orderedGenos, (k) => k);
    genoCard.append(genoH, genoList, genoRatio);

    // Phenotypes card (interactive highlight buttons)
    const phenoCard = document.createElement('div');
    phenoCard.className = 'psq-card';
    const phenoH = document.createElement('h3');
    phenoH.className = 'psq-card__head';
    phenoH.textContent = tr(TEXT.phenotypes);
    const phenoHint = document.createElement('p');
    phenoHint.className = 'psq-card__hint';
    phenoHint.textContent = tr(TEXT.phenoHint);
    const phenoList = document.createElement('div');
    phenoList.className = 'psq-list';
    for (const [code, count] of cross.orderedPhenos) {
      const meta = PHENO_META[code];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'psq-row psq-row--btn';
      btn.setAttribute('aria-pressed', 'false');
      btn.innerHTML = `
        <span class="psq-row__left">${traitIcons(meta, 15)}<span>${tr(meta.short)}</span><span class="psq-code">(${code})</span></span>
        <span class="psq-count">${count} / ${cross.total} (${fmtPct(count, cross.total)})</span>
      `;
      btn.addEventListener('click', () => {
        state.selectedIdx = -1;
        state.activePheno = state.activePheno === code ? null : code;
        syncHighlights();
      });
      phenoButtons.set(code, btn);
      phenoList.appendChild(btn);
    }
    const phenoRatio = document.createElement('div');
    phenoRatio.className = 'psq-ratio-summary';
    phenoRatio.textContent = formatRatioLine(cross.orderedPhenos, (k) => `${tr(PHENO_META[k].short)} (${k})`);
    phenoCard.append(phenoH, phenoHint, phenoList, phenoRatio);

    ratios.append(genoCard, phenoCard);
    content.appendChild(ratios);

    // Simplification note
    const note = document.createElement('p');
    note.className = 'psq-note';
    note.textContent = tr(TEXT.modelNote);
    content.appendChild(note);
  }

  // Controls (created once so switching modes preserves focus, deep-link params, and the lab quick-record bar)
  const modeSel = select({
    label: TEXT.crossType,
    key: 'cross-type',
    options: [
      { value: 'mono', label: TEXT.monoOpt },
      { value: 'di', label: TEXT.diOpt },
    ],
    value: state.mode,
    onChange: (v) => {
      state.mode = v === 'di' ? 'di' : 'mono';
      ensureValid();
      const opts = state.mode === 'mono' ? MONO_OPTIONS : DI_OPTIONS;
      populateSelect(p1Sel, opts, state.p1);
      populateSelect(p2Sel, opts, state.p2);
      render();
    },
  });

  const p1Sel = select({
    label: TEXT.parent1,
    key: 'parent-1',
    options: MONO_OPTIONS.map((o) => ({ value: o, label: optionLabel(o, 'mono') })),
    value: state.p1,
    onChange: (v) => { state.p1 = v; render(); },
  });

  const p2Sel = select({
    label: TEXT.parent2,
    key: 'parent-2',
    options: MONO_OPTIONS.map((o) => ({ value: o, label: optionLabel(o, 'mono') })),
    value: state.p2,
    onChange: (v) => { state.p2 = v; render(); },
  });

  const swapBtn = button({
    label: TEXT.swap,
    onClick: () => {
      [state.p1, state.p2] = [state.p2, state.p1];
      p1Sel.value = state.p1;
      p2Sel.value = state.p2;
      render();
    },
  });

  const resetBtn = button({
    label: TEXT.reset,
    onClick: () => {
      state.mode = 'mono';
      state.p1 = 'Aa';
      state.p2 = 'Aa';
      modeSel.value = 'mono';
      populateSelect(p1Sel, MONO_OPTIONS, state.p1);
      populateSelect(p2Sel, MONO_OPTIONS, state.p2);
      render();
    },
  });

  const btnRow = row(swapBtn, resetBtn);
  ctrlPanel.append(modeSel.el, p1Sel.el, p2Sel.el, btnRow);

  // Format language-neutral saved lab values so switching EN/ID translates restored rows cleanly.
  const formatModeCell = (v) => (v === 'di' ? tr(TEXT.shortDi) : tr(TEXT.shortMono));
  const formatPctCell = (v) => (typeof v === 'number' && Number.isFinite(v) ? num(v) : '–');
  const formatPhenoCell = (v) => {
    const s = String(v ?? '');
    if (s.startsWith('100% ')) {
      const code = s.slice(5);
      if (PHENO_META[code]) return `${num(100)}% ${tr(PHENO_META[code].short)} (${code})`;
    }
    return s || '–';
  };

  const lab = labPanel({
    title: {
      en: 'Punnett square lab — predicting offspring ratios',
      id: 'Lab diagram Punnett — memprediksi rasio keturunan',
    },
    filename: 'punnett-lab.csv',
    graph: false,
    sheetRows: 6,
    predict: {
      en: 'A purple-flowered pea plant (Aa) is crossed with a white-flowered pea plant (aa). What percentage of the offspring do you expect to have white flowers? Write down why.',
      id: 'Tanaman ercis berbunga ungu (Aa) disilangkan dengan tanaman berbunga putih (aa). Berapa persen keturunan yang kamu perkirakan berbunga putih? Tulis alasanmu.',
    },
    procedure: [
      {
        en: 'Choose Monohybrid (1 gene). Set Parent 1 to Aa and Parent 2 to AA, then press Record.',
        id: 'Pilih Monohibrid (1 gen). Atur Induk 1 ke Aa dan Induk 2 ke AA, lalu tekan Catat.',
      },
      {
        en: 'Keep Parent 1 at Aa. Change Parent 2 to Aa, then press Record.',
        id: 'Pertahankan Induk 1 di Aa. Ubah Induk 2 ke Aa, lalu tekan Catat.',
      },
      {
        en: 'Keep Parent 1 at Aa. Change Parent 2 to aa, then press Record.',
        id: 'Pertahankan Induk 1 di Aa. Ubah Induk 2 ke aa, lalu tekan Catat.',
      },
      {
        en: 'Set Parent 1 to AA and Parent 2 to aa, then press Record.',
        id: 'Atur Induk 1 ke AA dan Induk 2 ke aa, lalu tekan Catat.',
      },
      {
        en: 'Switch to Dihybrid (2 genes). Set both parents to AaBb, then press Record.',
        id: 'Beralih ke Dihibrid (2 gen). Atur kedua induk ke AaBb, lalu tekan Catat.',
      },
    ],
    columns: [
      { key: 'mode', label: { en: 'Cross', id: 'Persilangan' }, format: formatModeCell },
      { key: 'parents', label: { en: 'Parents', id: 'Induk' } },
      { key: 'purplePct', label: { en: 'Purple (%)', id: 'Ungu (%)' }, format: formatPctCell },
      { key: 'whitePct', label: { en: 'White (%)', id: 'Putih (%)' }, format: formatPctCell },
      { key: 'genoRatio', label: { en: 'Genotypes', id: 'Genotipe' } },
      { key: 'phenoRatio', label: { en: 'Phenotype ratio', id: 'Rasio fenotipe' }, format: formatPhenoCell },
    ],
    conclude: {
      en: 'How does changing Parent 2 from AA to Aa to aa affect the percentage of white-flowered offspring? Was your prediction for Aa × aa right? Support your answer with numbers from your table.',
      id: 'Bagaimana pengaruh perubahan Induk 2 dari AA ke Aa lalu ke aa terhadap persentase keturunan berbunga putih? Apakah prediksimu untuk Aa × aa benar? Dukung jawabanmu dengan angka dari tabelmu.',
    },
    source: () => {
      ensureValid();
      const cross = computeCross(state.mode, state.p1, state.p2);
      const genoNums = cross.orderedGenos.map(([, n]) => n);
      const { simplified: genoSimp } = simplifyCounts(genoNums);
      let genoRatio;
      if (cross.orderedGenos.length === 1) {
        genoRatio = `100% ${cross.orderedGenos[0][0]}`;
      } else if (state.mode === 'mono') {
        genoRatio = cross.orderedGenos.map(([k], i) => `${genoSimp[i]} ${k}`).join(' : ');
      } else {
        genoRatio = genoSimp.join(':');
      }

      const phenoNums = cross.orderedPhenos.map(([, n]) => n);
      const { simplified: phenoSimp } = simplifyCounts(phenoNums);
      const phenoRatio = cross.orderedPhenos.length === 1
        ? `100% ${cross.orderedPhenos[0][0]}`
        : phenoSimp.join(' : ');

      return {
        mode: state.mode,
        parents: `${state.p1} × ${state.p2}`,
        purplePct: exactPct(cross.purpleCount, cross.total),
        whitePct: exactPct(cross.whiteCount, cross.total),
        genoRatio,
        phenoRatio,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  render();

  return () => { /* nothing async to tear down */ };
}
