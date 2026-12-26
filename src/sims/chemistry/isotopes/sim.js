import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { ELEMENTS, computeIsotopeMix } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.86 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { element: 'Cl', heavyPct: 24.22, sample: 40 };
  let dirty = true;
  let lastResize = -1;

  const elSel = select({
    label: { en: 'Element', id: 'Unsur' },
    key: 'element',
    value: state.element,
    options: Object.entries(ELEMENTS).map(([k, v]) => ({
      value: k,
      label: { en: `${v.name.en} (${v.symbol}, Z = ${v.z})`, id: `${v.name.id} (${v.symbol}, Z = ${v.z})` },
    })),
    onChange: (v) => {
      state.element = v;
      state.heavyPct = ELEMENTS[v].isotopes[1].natural;
      heavyS.value = state.heavyPct;
      dirty = true;
    },
  });

  const heavyS = slider({
    label: { en: 'Heavier isotope abundance (%)', id: 'Kelimpahan isotop lebih berat (%)' },
    key: 'heavy-pct',
    min: 0,
    max: 100,
    step: 0.5,
    value: state.heavyPct,
    format: (v) => `${num(v, 1)}%`,
    onInput: (v) => { state.heavyPct = v; dirty = true; },
  });

  const sampleS = slider({
    label: { en: 'Atoms in sample', id: 'Jumlah atom dalam sampel' },
    key: 'atoms',
    min: 10,
    max: 100,
    step: 5,
    value: state.sample,
    format: (v) => `${num(v, 0)}`,
    onInput: (v) => { state.sample = v; dirty = true; },
  });

  const natBtn = button({
    label: { en: 'Natural abundance', id: 'Kelimpahan alami' },
    primary: true,
    onClick: () => {
      state.heavyPct = ELEMENTS[state.element].isotopes[1].natural;
      heavyS.value = state.heavyPct;
      dirty = true;
    },
  });

  const halfBtn = button({
    label: { en: '50 / 50 mix', id: 'Campuran 50 / 50' },
    onClick: () => {
      state.heavyPct = 50;
      heavyS.value = 50;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Two-isotope classroom model using exact IUPAC isotopic masses (in u). Traces of rarer radioactive isotopes (such as ¹⁴C) are omitted.',
    'Model dua isotop menggunakan massa isotop IUPAC yang tepat (dalam sma/u). Isotop radioaktif yang sangat langka (seperti ¹⁴C) tidak disertakan.',
  );

  const lab = labPanel({
    title: { en: 'Why is chlorine 35.45 u?', id: 'Mengapa massa atom klorin 35,45 u?' },
    filename: 'isotopes-weighted-mass.csv',
    predict: {
      en: 'If a sample of chlorine has 75% Cl-35 and 25% Cl-37, will the average atomic mass be closer to 35 u, 36 u, or 37 u?',
      id: 'Jika sampel klorin berisi 75% Cl-35 dan 25% Cl-37, apakah massa atom rata-ratanya lebih dekat ke 35 u, 36 u, atau 37 u?',
    },
    procedure: [
      { en: 'Choose Chlorine (Cl). Set the heavier isotope (³⁷Cl) abundance to 0% and press Record.', id: 'Pilih Klorin (Cl). Atur kelimpahan isotop lebih berat (³⁷Cl) ke 0% lalu tekan Catat.' },
      { en: 'Repeat at 24% (close to nature), 50%, 75%, and 100%, pressing Record each time.', id: 'Ulangi pada 24% (mendekati alam), 50%, 75%, dan 100%, lalu tekan Catat tiap kali.' },
      { en: 'Compare the weighted average with the 50/50 midpoint (35.97 u).', id: 'Bandingkan massa rata-rata tertimbang dengan titik tengah 50/50 (35,97 u).' },
    ],
    conclude: {
      en: 'Use two rows from your table to explain why chlorine’s periodic-table mass (35.45 u) is not a whole number and not halfway between 35 and 37.',
      id: 'Gunakan dua baris dari tabelmu untuk menjelaskan mengapa massa atom klorin di tabel periodik (35,45 u) bukan bilangan bulat dan tidak berada tepat di tengah antara 35 dan 37.',
    },
    columns: [
      { key: 'element', label: { en: 'Element', id: 'Unsur' } },
      { key: 'heavyPct', label: { en: 'Heavy isotope (%)', id: 'Isotop berat (%)' }, format: (v) => num(v, 1) },
      { key: 'lightPct', label: { en: 'Light isotope (%)', id: 'Isotop ringan (%)' }, format: (v) => num(v, 1) },
      { key: 'weightedMass', label: { en: 'Weighted mass (u)', id: 'Massa tertimbang (u)' }, format: (v) => num(v, 3) },
    ],
    graph: { x: 'heavyPct', y: 'weightedMass' },
    source: () => {
      const m = computeIsotopeMix(state.element, state.heavyPct, state.sample);
      return {
        element: m.el.symbol,
        heavyPct: Number(m.iso2.pct.toFixed(1)),
        lightPct: Number(m.iso1.pct.toFixed(1)),
        weightedMass: Number(m.weightedMass.toFixed(3)),
      };
    },
  });

  ctrlPanel.append(elSel.el, heavyS.el, sampleS.el, row(natBtn, halfBtn), note, lab.el);

  function drawNucleus(ctx, cx, cy, r, protons, neutrons, colorP, colorN) {
    // Schematic nucleon cluster (capped visually at 30 spheres with exact count labels below)
    const total = Math.min(28, protons + neutrons);
    const pDraw = Math.max(1, Math.round((protons / (protons + neutrons)) * total));
    for (let i = 0; i < total; i++) {
      const ring = Math.sqrt((i + 0.5) / total);
      const ang = i * 2.39996;
      const nx = cx + Math.cos(ang) * r * 0.72 * ring;
      const ny = cy + Math.sin(ang) * r * 0.72 * ring;
      ctx.beginPath();
      ctx.arc(nx, ny, Math.max(3.6, r * 0.19), 0, Math.PI * 2);
      ctx.fillStyle = i < pDraw ? colorP : colorN;
      ctx.fill();
      ctx.strokeStyle = 'rgba(9,19,33,0.55)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function render() {
    const m = computeIsotopeMix(state.element, state.heavyPct, state.sample);
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;

    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f2238');
    bg.addColorStop(1, '#081322');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Header
    ctx.fillStyle = '#e4efff';
    ctx.font = `700 ${compact ? 14 : 16}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(`${tr(m.el.name)} (${m.el.symbol}) — ${T('Isotopes', 'Isotop')}`, 14, 24);
    ctx.fillStyle = '#94b2d4';
    ctx.font = `500 ${compact ? 11 : 12}px system-ui, sans-serif`;
    ctx.textAlign = 'right';
    ctx.fillText(`Z = ${m.el.z} ${T('protons', 'proton')}`, w - 14, 24);

    // Top row: two isotope cards
    const cardY = 36;
    const cardH = Math.min(118, h * 0.28);
    const gap = 10;
    const cardW = (w - 28 - gap) / 2;
    const cards = [
      { iso: m.iso1, accent: '#6ddaff', x: 14 },
      { iso: m.iso2, accent: '#ffd479', x: 14 + cardW + gap },
    ];
    for (const c of cards) {
      ctx.fillStyle = '#152d47';
      ctx.strokeStyle = c.accent;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(c.x, cardY, cardW, cardH, 10);
      ctx.fill();
      ctx.stroke();

      const nr = Math.min(26, cardH * 0.26, cardW * 0.16);
      drawNucleus(ctx, c.x + nr + 14, cardY + cardH * 0.44, nr, m.el.z, c.iso.neutrons, '#f87171', '#94a3b8');

      const tx = c.x + nr * 2 + 24;
      ctx.textAlign = 'left';
      ctx.fillStyle = c.accent;
      ctx.font = `700 ${compact ? 13 : 15}px system-ui, sans-serif`;
      ctx.fillText(`${m.el.symbol}-${c.iso.a}`, tx, cardY + 24);
      ctx.fillStyle = '#dceafe';
      ctx.font = `500 ${compact ? 11 : 12}px system-ui, sans-serif`;
      ctx.fillText(`${m.el.z} p⁺ · ${c.iso.neutrons} n⁰`, tx, cardY + 44);
      ctx.fillText(`${num(c.iso.mass, 3)} u`, tx, cardY + 62);
      ctx.fillStyle = c.accent;
      ctx.font = `700 ${compact ? 12 : 13}px system-ui, sans-serif`;
      ctx.fillText(`${num(c.iso.pct, 1)}% (${c.iso.count} ${T('atoms', 'atom')})`, c.x + 12, cardY + cardH - 12);
    }

    // Middle section: Weighted-average balance beam
    const beamTop = cardY + cardH + 18;
    const beamX0 = 40;
    const beamX1 = w - 40;
    const beamY = beamTop + 66; // leaves room for the largest pan below the caption
    const span = m.iso2.mass - m.iso1.mass;
    const frac = span > 0 ? (m.weightedMass - m.iso1.mass) / span : 0.5;
    const fulcX = beamX0 + frac * (beamX1 - beamX0);
    const natFrac = span > 0 ? (m.naturalMass - m.iso1.mass) / span : 0.5;
    const natX = beamX0 + natFrac * (beamX1 - beamX0);

    ctx.fillStyle = '#9db7d5';
    ctx.font = `600 ${compact ? 11 : 12}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(T('Balance point = weighted average mass', 'Titik keseimbangan = massa rata-rata tertimbang'), 14, beamTop + 10);

    // Beam bar
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(beamX0, beamY);
    ctx.lineTo(beamX1, beamY);
    ctx.stroke();

    // Weighted pans (sizes scale with abundance)
    const r1 = 8 + Math.sqrt(m.iso1.pct / 100) * 16;
    const r2 = 8 + Math.sqrt(m.iso2.pct / 100) * 16;
    ctx.fillStyle = '#6ddaff';
    ctx.beginPath(); ctx.arc(beamX0, beamY - r1 - 4, r1, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd479';
    ctx.beginPath(); ctx.arc(beamX1, beamY - r2 - 4, r2, 0, Math.PI * 2); ctx.fill();

    // Natural abundance tick
    ctx.strokeStyle = '#65e7b1';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(natX, beamY - 22);
    ctx.lineTo(natX, beamY + 26);
    ctx.stroke();
    ctx.setLineDash([]);

    // Balance fulcrum triangle at weightedMass
    ctx.fillStyle = '#ff93a5';
    ctx.beginPath();
    ctx.moveTo(fulcX, beamY + 2);
    ctx.lineTo(fulcX - 11, beamY + 22);
    ctx.lineTo(fulcX + 11, beamY + 22);
    ctx.closePath();
    ctx.fill();

    ctx.font = `700 ${compact ? 11.5 : 13}px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff93a5';
    ctx.fillText(`${num(m.weightedMass, 3)} u`, Math.min(w - 50, Math.max(50, fulcX)), beamY + 38);
    ctx.fillStyle = '#6ddaff';
    ctx.fillText(`${num(m.iso1.mass, 2)}`, beamX0, beamY + 20);
    ctx.fillStyle = '#ffd479';
    ctx.fillText(`${num(m.iso2.mass, 2)}`, beamX1, beamY + 20);

    // Bottom section: Sample atoms bin + Mass spectrometer bars
    const botTop = beamY + 54;
    const botH = Math.max(66, h - botTop - 14);
    const barBoxW = (w - 38) * 0.52;
    const binBoxX = 14 + barBoxW + 10;
    const binBoxW = w - binBoxX - 14;

    // Mass spectrum chart
    ctx.fillStyle = '#11243a';
    ctx.beginPath(); ctx.roundRect(14, botTop, barBoxW, botH, 8); ctx.fill();
    ctx.fillStyle = '#9db7d5';
    ctx.font = `600 ${compact ? 10.5 : 11.5}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(T('Mass spectrum', 'Spektrum massa'), 22, botTop + 15);
    const axisY = botTop + botH - 18;
    const maxBarH = Math.max(18, botH - 42);
    ctx.strokeStyle = '#476585';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(24, axisY); ctx.lineTo(14 + barBoxW - 10, axisY); ctx.stroke();

    const bx1 = 14 + barBoxW * 0.30;
    const bx2 = 14 + barBoxW * 0.72;
    const bh1 = (m.iso1.pct / 100) * maxBarH;
    const bh2 = (m.iso2.pct / 100) * maxBarH;
    ctx.fillStyle = '#6ddaff';
    ctx.fillRect(bx1 - 14, axisY - bh1, 28, bh1);
    ctx.fillStyle = '#ffd479';
    ctx.fillRect(bx2 - 14, axisY - bh2, 28, bh2);
    ctx.textAlign = 'center';
    ctx.font = `600 11px system-ui, sans-serif`;
    ctx.fillStyle = '#cfe4ff';
    ctx.fillText(`${m.iso1.a} u`, bx1, axisY + 13);
    ctx.fillText(`${m.iso2.a} u`, bx2, axisY + 13);

    // Sample atoms visual grid
    ctx.fillStyle = '#11243a';
    ctx.beginPath(); ctx.roundRect(binBoxX, botTop, binBoxW, botH, 8); ctx.fill();
    ctx.fillStyle = '#9db7d5';
    ctx.font = `600 ${compact ? 10.5 : 11.5}px system-ui, sans-serif`;
    ctx.textAlign = 'left';
    ctx.fillText(`${T('Sample', 'Sampel')} (${state.sample})`, binBoxX + 8, botTop + 15);

    const cols = Math.min(10, Math.max(5, Math.ceil(Math.sqrt(state.sample * (binBoxW / Math.max(30, botH - 22))))));
    const rows = Math.ceil(state.sample / cols);
    const cellW = (binBoxW - 16) / cols;
    const cellH = (botH - 26) / Math.max(1, rows);
    const dotR = Math.max(2.6, Math.min(6, Math.min(cellW, cellH) * 0.34));
    for (let i = 0; i < state.sample; i++) {
      const r = Math.floor(i / cols);
      const c = i % cols;
      const dx = binBoxX + 8 + (c + 0.5) * cellW;
      const dy = botTop + 22 + (r + 0.5) * cellH;
      ctx.beginPath();
      ctx.arc(dx, dy, dotR, 0, Math.PI * 2);
      ctx.fillStyle = i < m.iso1.count ? '#6ddaff' : '#ffd479';
      ctx.fill();
    }
    ctx.restore();

    // Accessible readout below canvas
    const lines = [
      [
        `${T('Weighted atomic mass', 'Massa atom tertimbang')}: ${num(m.weightedMass, 3)} u  (${T('Nature', 'Alami')}: ${num(m.naturalMass, 3)} u)`,
        '#ff93a5',
      ],
      [
        `${m.el.symbol}-${m.iso1.a}: ${num(m.iso1.pct, 1)}% × ${num(m.iso1.mass, 3)} u  +  ${m.el.symbol}-${m.iso2.a}: ${num(m.iso2.pct, 1)}% × ${num(m.iso2.mass, 3)} u`,
        '#e4efff',
      ],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => {
      ctx.fillStyle = col;
      ctx.fillText(txt, 4, 16 + idx * 24);
    });

    cv.canvas.setAttribute(
      'aria-label',
      `${tr(m.el.name)} ${T('weighted atomic mass', 'massa atom tertimbang')} ${num(m.weightedMass, 3)} u. ${m.el.symbol}-${m.iso1.a} ${num(m.iso1.pct, 1)}%, ${m.el.symbol}-${m.iso2.a} ${num(m.iso2.pct, 1)}%.`,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
