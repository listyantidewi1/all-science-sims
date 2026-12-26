import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const FLUIDS = {
  water:     { name: { en: 'Water', id: 'Air tawar' },           density: 1.00, color: '#3b82f6' },
  oil:       { name: { en: 'Vegetable oil', id: 'Minyak goreng' }, density: 0.92, color: '#fbbf24' },
  saltwater: { name: { en: 'Salt water', id: 'Air laut' },       density: 1.03, color: '#06b6d4' },
  glycerin:  { name: { en: 'Glycerin', id: 'Gliserin' },         density: 1.26, color: '#a855f7' },
  mercury:   { name: { en: 'Mercury', id: 'Raksa' },             density: 13.6, color: '#cbd5e1' },
};

const PRESETS = [
  { label: { en: 'Ice (0.92)', id: 'Es (0,92)' }, d: 0.92 },
  { label: { en: 'Wood (0.65)', id: 'Kayu (0,65)' }, d: 0.65 },
  { label: { en: 'Cork (0.25)', id: 'Gabus (0,25)' }, d: 0.25 },
  { label: { en: 'Aluminum (2.7)', id: 'Aluminium (2,7)' }, d: 2.7 },
  { label: { en: 'Iron (7.87)', id: 'Besi (7,87)' }, d: 7.87 },
  { label: { en: 'Gold (19.3)', id: 'Emas (19,3)' }, d: 19.3 },
];

const G = 900;   // px/s²
const DRAG = 3;  // 1/s

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    fluid: 'water',
    density: 0.6,         // g/cm³
    size: 50,             // px
  };
  let block = null;

  function spawn() {
    block = {
      x: cv.width / 2,
      y: 60,
      vy: 0,
      density: params.density,
      size: params.size,
    };
  }
  spawn();

  function step(dt) {
    if (!block) return;
    const fluidDen = FLUIDS[params.fluid].density;
    const surface = cv.height * 0.32;
    const n = 8;
    for (let i = 0; i < n; i++) {
      // Per unit of area: weight down, weight of the pushed-aside fluid up, and the drag of the fluid.
      const depth = Math.max(0, Math.min(block.size, block.y + block.size / 2 - surface));
      const mass = block.density * block.size;
      const displaced = fluidDen * depth;
      const force = G * (mass - displaced) - DRAG * displaced * block.vy;
      block.vy += force / (mass + displaced / 2) * dt / n; // the fluid around the block moves with it
      block.y += block.vy * dt / n;
    }

    // The bottom of the tank, and the top of the picture
    const floor = cv.height - 32 - block.size / 2;
    if (block.y > floor) {
      block.y = floor;
      block.vy = 0;
    }
    if (block.y < block.size / 2) {
      block.y = block.size / 2;
      block.vy = 0;
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    // air
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // tank
    const tankX = 30, tankY = 30, tankW = W - 60, tankH = H - 60;
    ctx.strokeStyle = 'rgba(120,130,150,0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tankX, tankY);
    ctx.lineTo(tankX, tankY + tankH);
    ctx.lineTo(tankX + tankW, tankY + tankH);
    ctx.lineTo(tankX + tankW, tankY);
    ctx.stroke();

    // fluid
    const fluid = FLUIDS[params.fluid];
    const fluidTopY = cv.height * 0.32;
    ctx.fillStyle = fluid.color + 'aa';
    ctx.fillRect(tankX + 1, fluidTopY, tankW - 2, tankY + tankH - fluidTopY);
    // surface ripple
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(tankX + 1, fluidTopY - 2, tankW - 2, 4);

    // block
    if (block) {
      const x = block.x - block.size / 2;
      const y = block.y - block.size / 2;
      ctx.fillStyle = '#92400e';
      ctx.fillRect(x, y, block.size, block.size);
      ctx.strokeStyle = '#451a03';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, block.size, block.size);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 11px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`ρ=${num(block.density, 2)}`, block.x, block.y + 4);
      ctx.textAlign = 'left';
    }

    // info
    const fluidDen = fluid.density;
    const ratio = params.density / fluidDen;
    let verdict;
    if (ratio < 1) {
      const above = Math.round((1 - ratio) * 100);
      verdict = T(`Floats — ${above}% above surface`, `Mengapung — ${above}% di atas permukaan`);
    } else if (ratio > 1) {
      verdict = T('Sinks (block density > fluid)', 'Tenggelam (ρ benda > ρ fluida)');
    } else {
      verdict = T('Neutral buoyancy (suspended)', 'Melayang (ρ benda = ρ fluida)');
    }

    const fName = T(fluid.name.en, fluid.name.id);
    cv.readout(8, 8, Math.min(340, W - 16), 50);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`${fName} (ρ=${num(fluidDen, 2)} g/cm³)`, 16, 26);
    ctx.font = '12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(verdict, 16, 46);
    cv.canvas.setAttribute('aria-label', `${fName}, ${verdict}`);
  }

  // controls (exact English label strings preserve existing deep-link keys)
  const fluidSel = select({
    label: { en: 'Fluid', id: 'Fluida' },
    options: Object.entries(FLUIDS).map(([k, v]) => ({
      value: k,
      label: { en: `${v.name.en} (${v.density})`, id: `${v.name.id} (${num(v.density, 2)})` },
    })),
    value: params.fluid,
    onChange: (v) => { params.fluid = v; spawn(); },
  });
  const dS = slider({
    label: { en: 'Object density (g/cm³)', id: 'Massa jenis benda (g/cm³)' }, min: 0.1, max: 22, step: 0.05, value: params.density, format: (v) => v.toFixed(2),
    onInput: (v) => { params.density = v; if (block) block.density = v; },
  });
  const sizeS = slider({
    label: { en: 'Object size (px)', id: 'Ukuran benda (px)' }, min: 20, max: 100, step: 1, value: params.size,
    onInput: (v) => { params.size = v; if (block) block.size = v; },
  });
  const presetRow = document.createElement('div');
  presetRow.className = 'ctrl-row';
  for (const p of PRESETS) {
    const b = button({ label: p.label, onClick: () => { params.density = p.d; dS.value = p.d; spawn(); } });
    presetRow.appendChild(b.el);
  }
  const dropB = button({ label: { en: 'Drop new block', id: 'Jatuhkan balok lagi' }, primary: true, onClick: spawn });

  ctrlPanel.append(fluidSel.el, dS.el, sizeS.el, presetRow, row(dropB));

  // Lab — verify Archimedes: ρ_object / ρ_fluid = submerged fraction.
  const lab = labPanel({
    title: { en: "Buoyancy lab — Archimedes' principle", id: 'Lab gaya apung — hukum Archimedes' },
    filename: 'buoyancy-lab.csv',
    columns: [
      { key: 'fluid',     label: { en: 'Fluid', id: 'Fluida' } },
      { key: 'rho_fluid', label: { en: 'ρ fluid (g/cm³)', id: 'ρ fluida (g/cm³)' }, format: (v) => num(v, 2) },
      { key: 'rho_obj',   label: { en: 'ρ object (g/cm³)', id: 'ρ benda (g/cm³)' }, format: (v) => num(v, 2) },
      { key: 'predict',   label: { en: 'Submerged %', id: 'Tercelup %' }, format: (v) => (v == null ? T('sinks', 'tenggelam') : `${num(v * 100, 1)}%`) },
      { key: 'state',     label: { en: 'Observed', id: 'Teramati' } },
    ],
    procedure: [
      { en: 'Water (ρ = 1.00). Drop ice (ρ = 0.92): predict 92% submerged. Record.', id: 'Air tawar (ρ = 1,00). Jatuhkan es (ρ = 0,92): prediksi 92% tercelup lalu Catat.' },
      { en: 'Wood (ρ = 0.65): predict 65% submerged. Record.', id: 'Kayu (ρ = 0,65): prediksi 65% tercelup lalu Catat.' },
      { en: 'Iron (ρ = 7.87): predict it sinks (ρ_object > ρ_fluid). Record.', id: 'Besi (ρ = 7,87): prediksi tenggelam (ρ benda > ρ fluida) lalu Catat.' },
      { en: 'Switch fluid to mercury (ρ = 13.6): now iron floats! Predict % submerged and Record.', id: 'Ganti fluida ke raksa (ρ = 13,6): besi kini mengapung! Prediksi % tercelup lalu Catat.' },
      { en: 'Verify: ρ_object / ρ_fluid = submerged fraction (when < 1).', id: 'Periksa: ρ benda / ρ fluida = bagian tercelup (saat < 1).' },
    ],
    predict: {
      en: 'A wooden block (ρ = 0.70) is placed in fresh water vs salt water (ρ = 1.03). Will it float higher in one? By how much?',
      id: 'Balok kayu (ρ = 0,70) diletakkan di air tawar dibanding air laut (ρ = 1,03). Apakah balok mengapung lebih tinggi di salah satunya?',
    },
    conclude: {
      en: 'State the general rule using ρ_object and ρ_fluid that predicts whether a solid floats, suspends neutrally, or sinks.',
      id: 'Tuliskan aturan umum memakai ρ benda dan ρ fluida untuk memprediksi benda mengapung, melayang, atau tenggelam.',
    },
    source: () => {
      const f = FLUIDS[params.fluid];
      const rhoF = f.density;
      const rhoO = params.density;
      const ratio = rhoO / rhoF;
      const state = ratio > 1
        ? T('sinks', 'tenggelam')
        : ratio === 1
          ? T('suspended', 'melayang')
          : ratio < 0.05
            ? T('floats high', 'mengapung tinggi')
            : T('floats', 'mengapung');
      return {
        fluid: T(f.name.en, f.name.id),
        rho_fluid: rhoF,
        rho_obj: rhoO,
        predict: ratio >= 1 ? null : ratio,
        state,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(Math.min(0.05, dt)); draw(); });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
