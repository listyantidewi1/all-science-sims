import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

import { drawing } from '../../../lib/experiment.js';
import { tank } from './tank.js';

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

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => Math.min(1.55,w/400) });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    fluid: 'water',
    density: 0.6,         // g/cm³
    size: 50,             // px
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ratio = () => params.density / FLUIDS[params.fluid].density;
  const floor = () => cv.height * .62 - 65;
  let depth, speed, playing = false, dirty = true, lastSize;
  const pause = button({ label: {en:'Play',id:'Putar'}, onClick: () => {
    if (playing) run(false);
    else if (!speed && (depth === target() || (ratio()===1 && depth>=params.size))) drop();
    else run(true);
  }});
  function run(on) {
    playing = on;
    pause.label = on ? {en:'Pause',id:'Jeda'} : {en:'Play',id:'Putar'};
    dirty = true;
  }
  function target() {
    if (ratio() > 1) return floor();
    if (ratio() === 1) return (floor()+params.size)/2;
    return ratio()*params.size;
  }
  function settle() { depth=target(); speed=0; run(false); }
  function drop() { depth=params.size+44-cv.height*.38; speed=0; run(true); }
  function reset() { if (reduced) settle(); else drop(); }
  reset();

  function step(dt) {
    const mass = params.density * params.size;
    // Depth measures the block's bottom relative to the surface. The fluid
    // contributes added mass and drag. Motion is illustrative, in screen units.
    for (let i=0;i<10;i++) {
      const displaced=FLUIDS[params.fluid].density*Math.max(0,Math.min(params.size,depth));
      const force=900*(mass-displaced)-6*displaced*speed;
      speed+=force/(mass+displaced/2)*dt/10;
      depth+=speed*dt/10;
      if(depth>=floor()) {
        depth=floor(); speed=0;
        if (ratio()>=1) { run(false); return; }
      }
    }
    if (Math.abs(speed)<.1) {
      if (ratio()===1 && depth>=params.size) { speed=0; run(false); }
      else if (Math.abs(depth-target())<.05) settle();
    }
  }

  function draw() {
    const f=FLUIDS[params.fluid], r=ratio();
    const fraction=Math.min(1,Math.max(0,depth/params.size));
    tank(drawing(cv.ctx,cv.width,cv.height),f,params,cv.height*.38+depth,fraction);
    const current=T('Submerged now','Tercelup sekarang')+' '+num(100*fraction,1)+'%';
    const outcome=r>1 ? T('Sinks to the bottom','Tenggelam ke dasar')
      : r===1 ? T('Neutral buoyancy when fully submerged','Melayang saat tercelup seluruhnya')
      : T('Floats at rest','Mengapung saat diam')+' · '+num(100*r,1)+'% '+T('under','tercelup')+' · '+num(100*(1-r),1)+'% '+T('above','di atas');
    cv.canvas.setAttribute('aria-label',[T(f.name.en,f.name.id),num(f.density,2)+' g/cm³',
      T('Block','Balok')+' '+num(params.density,2)+' g/cm³',current,outcome].join('. '));
    cv.readout(0,0,1000,52);
    cv.ctx.textAlign='left'; cv.ctx.fillStyle='#d9efff';
    cv.ctx.fillText(current,5,14); cv.ctx.fillText(outcome,5,39);
    dirty=false; lastSize=cv.resizes;
  }

  // controls (exact English label strings preserve existing deep-link keys)
  const fluidSel = select({
    label: { en: 'Fluid', id: 'Fluida' },
    options: Object.entries(FLUIDS).map(([k, v]) => ({
      value: k,
      label: { en: `${v.name.en} (${v.density})`, id: `${v.name.id} (${num(v.density, 2)})` },
    })),
    value: params.fluid,
    onChange: (v) => { params.fluid = v; reset(); },
  });
  const dS = slider({
    label: { en: 'Object density (g/cm³)', id: 'Massa jenis benda (g/cm³)' }, min: 0.1, max: 22, step: 0.01, value: params.density, format: (v) => v.toFixed(2),
    onInput: (v) => { params.density = v; settle(); },
  });
  const sizeS = slider({
    label: { en: 'Object size (px)', id: 'Ukuran benda (px)' }, min: 20, max: 100, step: 1, value: params.size,
    onInput: (v) => { params.size = v; settle(); },
  });
  const presetRow = document.createElement('div');
  presetRow.className = 'ctrl-row';
  for (const p of PRESETS) {
    const b = button({ label: p.label, onClick: () => { params.density = p.d; dS.value = p.d; reset(); } });
    presetRow.appendChild(b.el);
  }
  const dropB = button({ label: { en: 'Drop new block', id: 'Jatuhkan balok lagi' }, primary: true, onClick: drop });

  ctrlPanel.append(fluidSel.el, dS.el, sizeS.el, presetRow, row(dropB, pause, button({ label: {en:'At rest',id:'Saat diam'}, onClick: settle })));

  // Lab — verify Archimedes: ρ_object / ρ_fluid = submerged fraction.
  const lab = labPanel({
    title: { en: "Buoyancy lab — Archimedes' principle", id: 'Lab gaya apung — hukum Archimedes' },
    filename: 'buoyancy-lab.csv',
    columns: [
      { key: 'fluid',     label: { en: 'Fluid', id: 'Fluida' } },
      { key: 'rho_fluid', label: { en: 'ρ fluid (g/cm³)', id: 'ρ fluida (g/cm³)' }, format: (v) => num(v, 2) },
      { key: 'rho_obj',   label: { en: 'ρ object (g/cm³)', id: 'ρ benda (g/cm³)' }, format: (v) => num(v, 2) },
      { key: 'predict',   label: { en: 'Submerged %', id: 'Tercelup %' }, format: (v) => (v == null ? T('sinks', 'tenggelam') : `${num(v * 100, 1)}%`) },
      { key: 'state',     label: { en: 'Prediction', id: 'Prediksi' } },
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
        predict: ratio > 1 ? null : ratio,
        state,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(dt => {
    if (lastSize!==undefined && cv.resizes!==lastSize) settle();
    if (playing) step(dt);
    if (dirty || playing) draw();
  });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
