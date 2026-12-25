import { createCanvas } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const ATOM = {
  H:  { mass: 1.008,  r: 7,  fill: '#e2e8f0', stroke: '#94a3b8', text: '#0f172a' },
  C:  { mass: 12.011, r: 10, fill: '#334155', stroke: '#94a3b8', text: '#f8fafc' },
  N:  { mass: 14.007, r: 10, fill: '#3b82f6', stroke: '#93c5fd', text: '#ffffff' },
  O:  { mass: 15.999, r: 9.5, fill: '#ef4444', stroke: '#fca5a5', text: '#ffffff' },
  Al: { mass: 26.982, r: 11, fill: '#94a3b8', stroke: '#e2e8f0', text: '#0f172a' },
  Cl: { mass: 35.45,  r: 10.5, fill: '#22c55e', stroke: '#86efac', text: '#052e16' },
  Fe: { mass: 55.845, r: 11.5, fill: '#ea580c', stroke: '#fdba74', text: '#ffffff' },
};

// Atom layout inside a single molecule (offsets in px from molecule center)
const SHAPES = {
  'H₂':    [['H', -6, 0], ['H', 6, 0]],
  'O₂':    [['O', -8, 0], ['O', 8, 0]],
  'N₂':    [['N', -8, 0], ['N', 8, 0]],
  'H₂O':   [['O', 0, -2], ['H', -9, 6], ['H', 9, 6]],
  'NH₃':   [['N', 0, -3], ['H', -10, 6], ['H', 0, 9], ['H', 10, 6]],
  'CH₄':   [['C', 0, 0], ['H', -10, -8], ['H', 10, -8], ['H', -10, 8], ['H', 10, 8]],
  'CO₂':   [['O', -14, 0], ['C', 0, 0], ['O', 14, 0]],
  'Fe':    [['Fe', 0, 0]],
  'Fe₂O₃': [['Fe', -8, -5], ['Fe', 8, -5], ['O', -13, 7], ['O', 0, 8], ['O', 13, 7]],
  'Al':    [['Al', 0, 0]],
  'HCl':   [['Cl', -4, 0], ['H', 9, 0]],
  'AlCl₃': [['Al', 0, 0], ['Cl', -12, -8], ['Cl', 12, -8], ['Cl', 0, 12]],
  'C₃H₈':  [['C', -12, 2], ['C', 0, -4], ['C', 12, 2], ['H', -19, -5], ['H', -12, 12], ['H', 0, -14], ['H', 19, -5], ['H', 12, 12]],
};

const REACTIONS = [
  {
    id: 'water',
    label: { en: 'Water synthesis (H₂ + O₂ → H₂O)', id: 'Pembentukan air (H₂ + O₂ → H₂O)' },
    elements: ['H', 'O'],
    species: [
      { side: 'L', formula: 'H₂',  atoms: { H: 2 } },
      { side: 'L', formula: 'O₂',  atoms: { O: 2 } },
      { side: 'R', formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    solution: [2, 1, 2],
  },
  {
    id: 'ammonia',
    label: { en: 'Ammonia synthesis (N₂ + H₂ → NH₃)', id: 'Sintesis amonia (N₂ + H₂ → NH₃)' },
    elements: ['N', 'H'],
    species: [
      { side: 'L', formula: 'N₂',  atoms: { N: 2 } },
      { side: 'L', formula: 'H₂',  atoms: { H: 2 } },
      { side: 'R', formula: 'NH₃', atoms: { N: 1, H: 3 } },
    ],
    solution: [1, 3, 2],
  },
  {
    id: 'methane',
    label: { en: 'Methane combustion (CH₄ + O₂ → CO₂ + H₂O)', id: 'Pembakaran metana (CH₄ + O₂ → CO₂ + H₂O)' },
    elements: ['C', 'H', 'O'],
    species: [
      { side: 'L', formula: 'CH₄', atoms: { C: 1, H: 4 } },
      { side: 'L', formula: 'O₂',  atoms: { O: 2 } },
      { side: 'R', formula: 'CO₂', atoms: { C: 1, O: 2 } },
      { side: 'R', formula: 'H₂O', atoms: { H: 2, O: 1 } },
    ],
    solution: [1, 2, 1, 2],
  },
  {
    id: 'rust',
    label: { en: 'Iron rusting (Fe + O₂ → Fe₂O₃)', id: 'Perkaratan besi (Fe + O₂ → Fe₂O₃)' },
    elements: ['Fe', 'O'],
    species: [
      { side: 'L', formula: 'Fe',    atoms: { Fe: 1 } },
      { side: 'L', formula: 'O₂',    atoms: { O: 2 } },
      { side: 'R', formula: 'Fe₂O₃', atoms: { Fe: 2, O: 3 } },
    ],
    solution: [4, 3, 2],
  },
  {
    id: 'acid',
    label: { en: 'Aluminum + acid (Al + HCl → AlCl₃ + H₂)', id: 'Aluminium + asam (Al + HCl → AlCl₃ + H₂)' },
    elements: ['Al', 'H', 'Cl'],
    species: [
      { side: 'L', formula: 'Al',    atoms: { Al: 1 } },
      { side: 'L', formula: 'HCl',   atoms: { H: 1, Cl: 1 } },
      { side: 'R', formula: 'AlCl₃', atoms: { Al: 1, Cl: 3 } },
      { side: 'R', formula: 'H₂',    atoms: { H: 2 } },
    ],
    solution: [2, 6, 2, 3],
  },
  {
    id: 'propane',
    label: { en: 'Propane / LPG (C₃H₈ + O₂ → CO₂ + H₂O)', id: 'Propana / elpiji (C₃H₈ + O₂ → CO₂ + H₂O)' },
    elements: ['C', 'H', 'O'],
    species: [
      { side: 'L', formula: 'C₃H₈', atoms: { C: 3, H: 8 } },
      { side: 'L', formula: 'O₂',   atoms: { O: 2 } },
      { side: 'R', formula: 'CO₂',  atoms: { C: 1, O: 2 } },
      { side: 'R', formula: 'H₂O',  atoms: { H: 2, O: 1 } },
    ],
    solution: [1, 5, 3, 4],
  },
];

function gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = x % y; x = y; y = t; }
  return x || 1;
}

function molarMass(atoms) {
  let m = 0;
  for (const [el, count] of Object.entries(atoms)) m += (ATOM[el]?.mass || 0) * count;
  return m;
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let rxn = REACTIONS[0];
  let coeffs = [1, 1, 1, 1];
  let hintEl = null;
  let speciesBoxes = []; // { index, x, y, w, h, cx, cy }

  function activeCoeffs() {
    return coeffs.slice(0, rxn.species.length);
  }

  function analyze() {
    const leftAtoms = {};
    const rightAtoms = {};
    for (const el of rxn.elements) { leftAtoms[el] = 0; rightAtoms[el] = 0; }
    let leftMass = 0, rightMass = 0;
    let leftTotal = 0, rightTotal = 0;

    rxn.species.forEach((sp, i) => {
      const c = coeffs[i];
      const mass = molarMass(sp.atoms) * c;
      if (sp.side === 'L') leftMass += mass; else rightMass += mass;
      for (const [el, cnt] of Object.entries(sp.atoms)) {
        if (sp.side === 'L') { leftAtoms[el] += cnt * c; leftTotal += cnt * c; }
        else { rightAtoms[el] += cnt * c; rightTotal += cnt * c; }
      }
    });

    const balanced = rxn.elements.every((el) => leftAtoms[el] === rightAtoms[el]);
    const act = activeCoeffs();
    const g = act.reduce((acc, v) => gcd(acc, v), act[0]);
    const simplest = balanced && g === 1;
    return { leftAtoms, rightAtoms, leftMass, rightMass, leftTotal, rightTotal, balanced, simplest, factor: g };
  }

  function formatEquation() {
    const partsL = [], partsR = [];
    rxn.species.forEach((sp, i) => {
      const c = coeffs[i];
      const term = (c > 1 ? `${c} ` : '') + sp.formula;
      if (sp.side === 'L') partsL.push(term); else partsR.push(term);
    });
    return `${partsL.join(' + ')} → ${partsR.join(' + ')}`;
  }

  function syncSliders() {
    for (let i = 0; i < 4; i++) {
      const sp = rxn.species[i];
      const sl = coeffSliders[i];
      if (!sp) {
        sl.el.style.display = 'none';
      } else {
        sl.el.style.display = '';
        const sideTag = sp.side === 'L' ? T('Reactant', 'Pereaksi') : T('Product', 'Produk');
        const labelEl = sl.el.querySelector('label');
        if (labelEl) labelEl.textContent = `${sp.formula} (${sideTag})`;
        const inputEl = sl.el.querySelector('input');
        if (inputEl) inputEl.setAttribute('aria-label', `${sp.formula} (${sideTag})`);
      }
    }
  }

  const rxnSel = select({
    label: { en: 'Chemical reaction', id: 'Reaksi kimia' },
    key: 'reaction',
    value: rxn.id,
    options: REACTIONS.map((r) => ({ value: r.id, label: r.label })),
    onChange: (val) => {
      rxn = REACTIONS.find((r) => r.id === val) || REACTIONS[0];
      coeffs = [1, 1, 1, 1];
      hintEl = null;
      for (let i = 0; i < 4; i++) coeffSliders[i].value = 1;
      syncSliders();
      draw();
    },
  });

  const coeffSliders = [0, 1, 2, 3].map((idx) => slider({
    label: { en: `Coefficient ${idx + 1}`, id: `Koefisien ${idx + 1}` },
    key: `c${idx + 1}`,
    min: 1,
    max: 8,
    step: 1,
    value: 1,
    format: (v) => String(v),
    onInput: (v) => {
      coeffs[idx] = Math.max(1, Math.min(8, Math.round(v)));
      hintEl = null;
      draw();
    },
  }));

  const hintBtn = button({
    label: { en: 'Hint', id: 'Petunjuk' },
    onClick: () => {
      const st = analyze();
      if (st.balanced) {
        hintEl = st.simplest ? '__done__' : '__simplify__';
      } else {
        const diffEl = rxn.elements.find((el) => st.leftAtoms[el] !== st.rightAtoms[el]);
        hintEl = diffEl || null;
      }
      draw();
    },
  });

  const resetBtn = button({
    label: { en: 'Reset to 1', id: 'Setel ke 1' },
    onClick: () => {
      coeffs = [1, 1, 1, 1];
      hintEl = null;
      for (let i = 0; i < 4; i++) coeffSliders[i].value = 1;
      draw();
    },
  });

  const lab = labPanel({
    title: { en: 'Conservation of Mass Lab', id: 'Lab Kekekalan Massa' },
    filename: 'balancing-equations-data.csv',
    predict: {
      en: 'Before balancing a reaction, predict whether the total molar mass of reactants equals the total molar mass of products when all element counts match.',
      id: 'Sebelum menyetarakan reaksi, prediksikan apakah total massa molar pereaksi akan sama dengan total massa molar produk saat jumlah tiap unsur sama.',
    },
    procedure: [
      { en: 'Start with Water synthesis (H₂ + O₂ → H₂O) with all coefficients at 1 and record the unbalanced masses.', id: 'Mulai dengan Pembentukan air (H₂ + O₂ → H₂O) pada semua koefisien 1, lalu catat massa yang belum setara.' },
      { en: 'Adjust the coefficients until both H and O balance beams are level, then click Record.', id: 'Ubah koefisien hingga neraca H dan O datar, lalu klik Catat.' },
      { en: 'Switch to Methane combustion and Propane / LPG, balance each in simplest whole-number ratio, and record each one.', id: 'Pindah ke Pembakaran metana dan Propana / elpiji, setarakan dalam perbandingan bulat terkecil, lalu catat masing-masing.' },
      { en: 'Try doubling every coefficient of a balanced equation (for example 4 H₂ + 2 O₂ → 4 H₂O) and see if atoms and mass still match.', id: 'Coba gandakan semua koefisien reaksi setara (misalnya 4 H₂ + 2 O₂ → 4 H₂O) dan lihat apakah atom dan massa tetap sama.' },
    ],
    columns: [
      { key: 'equation', label: { en: 'Equation', id: 'Persamaan' } },
      { key: 'leftAtoms', label: { en: 'Reactant atoms', id: 'Atom kiri' }, format: (v) => String(v) },
      { key: 'rightAtoms', label: { en: 'Product atoms', id: 'Atom kanan' }, format: (v) => String(v) },
      { key: 'leftMass', label: { en: 'Reactant mass (g)', id: 'Massa kiri (g)' }, format: (v) => v.toFixed(1) },
      { key: 'rightMass', label: { en: 'Product mass (g)', id: 'Massa kanan (g)' }, format: (v) => v.toFixed(1) },
      { key: 'status', label: { en: 'Status', id: 'Status' } },
    ],
    graph: { x: 'leftMass', y: 'rightMass' },
    conclude: {
      en: 'On your mass graph, where do all balanced reactions lie? Explain why changing coefficients changes total mass on each side without ever changing the subscripts.',
      id: 'Pada grafik massamu, di mana letak semua reaksi yang setara? Jelaskan mengapa mengubah koefisien menyamakan massa kedua sisi tanpa boleh mengubah indeks rumus kimia.',
    },
    source: () => {
      const st = analyze();
      return {
        equation: formatEquation(),
        leftAtoms: st.leftTotal,
        rightAtoms: st.rightTotal,
        leftMass: Number(st.leftMass.toFixed(2)),
        rightMass: Number(st.rightMass.toFixed(2)),
        status: st.simplest
          ? T('Balanced (simplest)', 'Setara (paling sederhana)')
          : st.balanced
            ? T(`Balanced (÷${st.factor})`, `Setara (÷${st.factor})`)
            : T('Unbalanced', 'Belum setara'),
      };
    },
  });

  ctrlPanel.append(
    rxnSel.el,
    ...coeffSliders.map((s) => s.el),
    row(hintBtn, resetBtn),
    lab.el,
  );
  syncSliders();

  // Direct canvas interaction: click/tap species box or use arrow keys on focused handle to adjust coefficient
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      for (const b of speciesBoxes) {
        if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.index;
      }
      return null;
    },
    onStart(idx, x, y) {
      // Single click increments (wraps 8 -> 1); arrow nudge handled via onDrag
      this._moved = false;
      this._startX = x;
      this._startY = y;
      this._idx = idx;
    },
    onDrag(idx, x, y) {
      const dx = x - this._startX;
      const dy = y - this._startY;
      if (Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
      this._moved = true;
      const delta = (dx > 2 || dy < -2) ? 1 : -1;
      const next = Math.max(1, Math.min(8, coeffs[idx] + delta));
      if (next !== coeffs[idx]) {
        coeffs[idx] = next;
        coeffSliders[idx].value = next;
        hintEl = null;
        this._startX = x;
        this._startY = y;
        draw();
      }
    },
    onEnd(idx) {
      if (!this._moved) {
        const next = coeffs[idx] >= 8 ? 1 : coeffs[idx] + 1;
        coeffs[idx] = next;
        coeffSliders[idx].value = next;
        hintEl = null;
        draw();
      }
    },
    handles: () => speciesBoxes.map((b) => {
      const sp = rxn.species[b.index];
      return {
        id: b.index,
        x: b.cx,
        y: b.cy,
        label: T(
          `${sp.formula} coefficient: ${coeffs[b.index]}. Use arrow keys to change.`,
          `Koefisien ${sp.formula}: ${coeffs[b.index]}. Gunakan tombol panah untuk mengubah.`
        ),
      };
    }),
    keyStep: 12,
  });

  function drawMolecule(ctx, formula, cx, cy, scale) {
    const parts = SHAPES[formula] || [['C', 0, 0]];
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Draw simple bonds from central atom (index 0) or sequential pairs
    ctx.strokeStyle = 'rgba(203,213,225,0.55)';
    ctx.lineWidth = 2.4;
    if (parts.length === 2) {
      ctx.beginPath();
      ctx.moveTo(parts[0][1], parts[0][2]);
      ctx.lineTo(parts[1][1], parts[1][2]);
      ctx.stroke();
    } else if (formula === 'C₃H₈') {
      // Backbone C0-C1-C2
      ctx.beginPath();
      ctx.moveTo(parts[0][1], parts[0][2]);
      ctx.lineTo(parts[1][1], parts[1][2]);
      ctx.lineTo(parts[2][1], parts[2][2]);
      ctx.stroke();
    } else if (parts.length > 2) {
      const center = formula === 'CO₂' ? parts[1] : parts[0];
      for (const p of parts) {
        if (p === center) continue;
        ctx.beginPath();
        ctx.moveTo(center[1], center[2]);
        ctx.lineTo(p[1], p[2]);
        ctx.stroke();
      }
    }

    for (const [el, ox, oy] of parts) {
      const st = ATOM[el] || ATOM.C;
      ctx.beginPath();
      ctx.arc(ox, oy, st.r, 0, Math.PI * 2);
      ctx.fillStyle = st.fill;
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = st.stroke;
      ctx.stroke();

      ctx.fillStyle = st.text;
      ctx.font = `700 ${Math.max(8, Math.round(st.r * 0.95))}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(el, ox, oy + 0.5);
    }
    ctx.restore();
  }

  function drawBalanceBeam(ctx, el, leftN, rightN, cx, cy, width, isHint) {
    const diff = rightN - leftN;
    const tilt = Math.max(-0.26, Math.min(0.26, diff * 0.085));
    const eq = leftN === rightN;
    const half = width * 0.42;

    // Fulcrum triangle
    ctx.fillStyle = eq ? '#10b981' : isHint ? '#f59e0b' : '#475569';
    ctx.beginPath();
    ctx.moveTo(cx, cy + 2);
    ctx.lineTo(cx - 10, cy + 22);
    ctx.lineTo(cx + 10, cy + 22);
    ctx.closePath();
    ctx.fill();

    // Beam
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.strokeStyle = eq ? '#34d399' : isHint ? '#fbbf24' : '#94a3b8';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-half, 0);
    ctx.lineTo(half, 0);
    ctx.stroke();

    // Left pan & count
    const drawPan = (px, count) => {
      ctx.fillStyle = '#1e293b';
      ctx.strokeStyle = eq ? '#34d399' : '#64748b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(px - 18, -24, 36, 20, 6);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = eq ? '#6ee7b7' : '#f8fafc';
      ctx.font = '700 12px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(count), px, -14);
    };
    drawPan(-half, leftN);
    drawPan(half, rightN);
    ctx.restore();

    // Element badge on fulcrum
    const atom = ATOM[el] || ATOM.C;
    ctx.beginPath();
    ctx.arc(cx, cy + 15, 11, 0, Math.PI * 2);
    ctx.fillStyle = atom.fill;
    ctx.fill();
    ctx.strokeStyle = eq ? '#34d399' : atom.stroke;
    ctx.lineWidth = eq ? 2.2 : 1.3;
    ctx.stroke();
    ctx.fillStyle = atom.text;
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(el, cx, cy + 15.5);

    // Status symbol below fulcrum
    ctx.fillStyle = eq ? '#34d399' : '#fbbf24';
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.fillText(eq ? '=' : leftN > rightN ? '>' : '<', cx, cy + 36);
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const st = analyze();

    // Background
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Top equation header bar
    ctx.fillStyle = '#111b30';
    ctx.fillRect(0, 0, W, 56);
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 56);
    ctx.lineTo(W, 56);
    ctx.stroke();

    // Status badge (top right)
    const badgeText = st.simplest
      ? T('✓ Balanced!', '✓ Setara!')
      : st.balanced
        ? T(`✓ Balanced (÷${st.factor})`, `✓ Setara (÷${st.factor})`)
        : T('Not balanced', 'Belum setara');
    ctx.font = '700 12px system-ui, sans-serif';
    const bw = Math.max(96, ctx.measureText(badgeText).width + 20);
    const bx = W - bw - 12;
    ctx.fillStyle = st.balanced ? 'rgba(16,185,129,0.22)' : 'rgba(245,158,11,0.18)';
    ctx.strokeStyle = st.balanced ? '#34d399' : '#f59e0b';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(bx, 14, bw, 28, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = st.balanced ? '#6ee7b7' : '#fcd34d';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, bx + bw / 2, 28);

    // Equation text on left/center of header
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 18px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(formatEquation(), 14, 28, bx - 22);

    // Middle molecule stage: Left = Reactants, Right = Products
    const stageY = 66;
    const stageH = H - 182;
    const midX = W / 2;
    const padX = 12;
    const sideW = midX - padX - 20;

    // Draw side frames
    const drawSideFrame = (x, label) => {
      ctx.fillStyle = 'rgba(15,23,42,0.75)';
      ctx.strokeStyle = 'rgba(148,163,184,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, stageY, sideW, stageH, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(label, x + 10, stageY + 8);
    };
    drawSideFrame(padX, T('REACTANTS (LEFT)', 'PEREAKSI (KIRI)'));
    drawSideFrame(midX + 20, T('PRODUCTS (RIGHT)', 'PRODUK (KANAN)'));

    // Reaction arrow in center
    ctx.strokeStyle = st.balanced ? '#34d399' : '#58c4dd';
    ctx.lineWidth = 3;
    const arrY = stageY + stageH / 2;
    ctx.beginPath();
    ctx.moveTo(midX - 13, arrY);
    ctx.lineTo(midX + 11, arrY);
    ctx.lineTo(midX + 4, arrY - 7);
    ctx.moveTo(midX + 11, arrY);
    ctx.lineTo(midX + 4, arrY + 7);
    ctx.stroke();

    // Draw species groups inside each side
    speciesBoxes = [];
    const drawSideSpecies = (side, startX) => {
      const list = rxn.species.map((sp, i) => ({ sp, i })).filter((o) => o.sp.side === side);
      const count = list.length;
      const boxGap = 8;
      const boxH = (stageH - 34 - boxGap * (count - 1)) / count;
      list.forEach(({ sp, i }, k) => {
        const bx0 = startX + 8;
        const by0 = stageY + 26 + k * (boxH + boxGap);
        const bw0 = sideW - 16;
        const c = coeffs[i];

        speciesBoxes.push({ index: i, x: bx0, y: by0, w: bw0, h: boxH, cx: bx0 + bw0 / 2, cy: by0 + boxH / 2 });

        ctx.fillStyle = 'rgba(30,41,59,0.55)';
        ctx.strokeStyle = 'rgba(88,196,221,0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.roundRect(bx0, by0, bw0, boxH, 8);
        ctx.fill();
        ctx.stroke();

        // Species coefficient label in top-left of box
        ctx.fillStyle = '#58c4dd';
        ctx.font = '700 12px system-ui, sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`${c} × ${sp.formula}`, bx0 + 8, by0 + 6);

        // Tile c molecules cleanly in a grid inside the box
        const cols = c <= 2 ? c : c <= 4 ? 2 : c <= 6 ? 3 : 4;
        const rows = Math.ceil(c / cols);
        const availW = bw0 - 16;
        const availH = boxH - 26;
        const cellW = availW / cols;
        const cellH = availH / rows;
        const scale = Math.min(1, cellW / 44, cellH / 34);
        for (let m = 0; m < c; m++) {
          const col = m % cols;
          const rr = Math.floor(m / cols);
          const mx = bx0 + 8 + (col + 0.5) * cellW;
          const my = by0 + 22 + (rr + 0.5) * cellH;
          drawMolecule(ctx, sp.formula, mx, my, Math.max(0.58, scale));
        }
      });
    };
    drawSideSpecies('L', padX);
    drawSideSpecies('R', midX + 20);

    // Bottom Atom Balance Scales section
    const scaleTop = stageY + stageH + 10;
    const scaleH = H - scaleTop - 10;
    ctx.fillStyle = '#111b30';
    ctx.strokeStyle = 'rgba(148,163,184,0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(padX, scaleTop, W - padX * 2, scaleH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('ATOM BALANCE SCALES (LEFT vs RIGHT)', 'NERACA ATOM (KIRI vs KANAN)'), padX + 10, scaleTop + 8);

    const nEl = rxn.elements.length;
    const slotW = (W - padX * 2 - 20) / nEl;
    rxn.elements.forEach((el, k) => {
      const cx = padX + 10 + (k + 0.5) * slotW;
      const cy = scaleTop + scaleH * 0.55;
      drawBalanceBeam(ctx, el, st.leftAtoms[el], st.rightAtoms[el], cx, cy, Math.min(150, slotW - 14), hintEl === el);
    });

    // Readout box underneath canvas via cv.readout
    cv.readout(10, 10, 320, 88);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(
      T(
        `Total mass: ${num(st.leftMass, 1)} g/mol (left) vs ${num(st.rightMass, 1)} g/mol (right)`,
        `Massa total: ${num(st.leftMass, 1)} g/mol (kiri) vs ${num(st.rightMass, 1)} g/mol (kanan)`
      ),
      14, 24
    );

    const atomSummary = rxn.elements.map((el) => `${el}: ${st.leftAtoms[el]} vs ${st.rightAtoms[el]}`).join('  ·  ');
    ctx.fillStyle = st.balanced ? '#6ee7b7' : '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(atomSummary, 14, 44);

    if (hintEl) {
      let msg = '';
      if (hintEl === '__done__') {
        msg = T('Already balanced in simplest whole-number ratio!', 'Sudah setara dalam perbandingan bilangan bulat paling sederhana!');
      } else if (hintEl === '__simplify__') {
        msg = T(`Balanced! Divide every coefficient by ${st.factor} for the simplest ratio.`, `Sudah setara! Bagi semua koefisien dengan ${st.factor} agar paling sederhana.`);
      } else {
        const l = st.leftAtoms[hintEl], r = st.rightAtoms[hintEl];
        msg = l < r
          ? T(`Hint: ${hintEl} has ${l} on the left and ${r} on the right — try increasing a reactant with ${hintEl}.`, `Petunjuk: atom ${hintEl} ada ${l} di kiri dan ${r} di kanan — coba naikkan pereaksi yang mengandung ${hintEl}.`)
          : T(`Hint: ${hintEl} has ${l} on the left and ${r} on the right — try increasing a product with ${hintEl}.`, `Petunjuk: atom ${hintEl} ada ${l} di kiri dan ${r} di kanan — coba naikkan produk yang mengandung ${hintEl}.`);
      }
      ctx.fillStyle = '#fcd34d';
      ctx.fillText(msg, 14, 64);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(
        T('Tap a molecule box or move the sliders. Never change subscripts!', 'Ketuk kotak molekul atau geser penggeser. Jangan pernah mengubah angka indeks!'),
        14, 64
      );
    }

    cv.canvas.setAttribute('aria-label', T(
      `Balancing chemical equations: ${formatEquation()}. ${st.balanced ? 'Balanced' : 'Not balanced'}.`,
      `Penyetaraan reaksi kimia: ${formatEquation()}. ${st.balanced ? 'Setara' : 'Belum setara'}.`
    ));
  }

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvasWrap);
  draw();

  return {
    destroy() {
      ro.disconnect();
      drag.destroy();
      cv.destroy();
    },
  };
}
