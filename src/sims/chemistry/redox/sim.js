import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { REDOX_REACTIONS, evaluateRedox, fmtOx } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.84 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { key: 'zncu', moles: 1.0, progress: 0, showOx: true, showHalf: true };
  let playing = false;
  let dirty = true;
  let lastResize = -1;

  const rxnSel = select({
    label: { en: 'Reaction', id: 'Reaksi' },
    key: 'reaction',
    value: state.key,
    options: Object.entries(REDOX_REACTIONS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.key = v; state.progress = 0; progS.value = 0; playing = false; playBtn.label = { en: 'Transfer electrons', id: 'Pindahkan elektron' }; dirty = true; },
  });

  const progS = slider({
    label: { en: 'Reaction progress', id: 'Kemajuan reaksi' },
    key: 'progress',
    min: 0,
    max: 100,
    step: 1,
    value: 0,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.progress = v / 100; playing = false; playBtn.label = { en: 'Transfer electrons', id: 'Pindahkan elektron' }; dirty = true; },
  });

  const molS = slider({
    label: { en: 'Reaction scale (mol)', id: 'Skala reaksi (mol)' },
    key: 'moles',
    min: 0.5,
    max: 3.0,
    step: 0.5,
    value: 1.0,
    format: (v) => `${num(v, 1)} mol`,
    onInput: (v) => { state.moles = v; dirty = true; },
  });

  const playBtn = button({
    label: { en: 'Transfer electrons', id: 'Pindahkan elektron' },
    primary: true,
    onClick: () => {
      if (playing) {
        playing = false;
        playBtn.label = { en: 'Transfer electrons', id: 'Pindahkan elektron' };
      } else {
        if (state.progress >= 0.99) { state.progress = 0; progS.value = 0; }
        playing = true;
        playBtn.label = { en: 'Pause', id: 'Jeda' };
      }
      dirty = true;
    },
  });

  const resetBtn = button({
    label: { en: 'Reset', id: 'Ulangi' },
    onClick: () => {
      playing = false;
      state.progress = 0;
      progS.value = 0;
      playBtn.label = { en: 'Transfer electrons', id: 'Pindahkan elektron' };
      dirty = true;
    },
  });

  const oxT = toggle({
    label: { en: 'Show oxidation numbers', id: 'Tampilkan bilangan oksidasi' },
    key: 'ox',
    value: true,
    onChange: (v) => { state.showOx = v; dirty = true; },
  });

  const halfT = toggle({
    label: { en: 'Show half-reactions', id: 'Tampilkan setengah reaksi' },
    key: 'half',
    value: true,
    onChange: (v) => { state.showHalf = v; dirty = true; },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';

  const lab = labPanel({
    title: { en: 'Balancing electron transfer across reactions', id: 'Menyetarakan perpindahan elektron antar-reaksi' },
    filename: 'redox-electron-balance.csv',
    predict: {
      en: 'In MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, why must five Fe²⁺ ions react for every single MnO₄⁻ ion?',
      id: 'Pada MnO₄⁻ + 5Fe²⁺ + 8H⁺ → Mn²⁺ + 5Fe³⁺ + 4H₂O, mengapa lima ion Fe²⁺ harus bereaksi untuk setiap satu ion MnO₄⁻?',
    },
    procedure: [
      { en: 'Keep Reaction scale at 1.0 mol. Select Zinc + Copper(II), click Transfer electrons, and press Record.', id: 'Pertahankan Skala reaksi di 1,0 mol. Pilih Seng + Ion Tembaga(II), tekan Pindahkan elektron, lalu tekan Catat.' },
      { en: 'Switch through Burning Magnesium, Blast Furnace (Fe₂O₃ + CO), and Permanganate + Iron(II), pressing Record for each.', id: 'Ubah ke Pembakaran Magnesium, Tanur Tinggi (Fe₂O₃ + CO), dan Permanganat + Besi(II), lalu tekan Catat tiap kali.' },
      { en: 'Compare e⁻ lost with e⁻ gained in every row.', id: 'Bandingkan e⁻ dilepas dengan e⁻ diterima pada setiap baris.' },
    ],
    conclude: {
      en: 'Use two recorded reactions to explain how the oxidation-number change ΔON sets the coefficients in a balanced redox equation.',
      id: 'Gunakan dua reaksi yang kamu catat untuk menjelaskan bagaimana perubahan bilangan oksidasi ΔBiloks menentukan koefisien pada persamaan redoks setara.',
    },
    columns: [
      { key: 'reaction', label: { en: 'Reaction', id: 'Reaksi' } },
      { key: 'dOx', label: { en: 'ΔON (ox)', id: 'ΔBiloks (oks)' } },
      { key: 'dRed', label: { en: 'ΔON (red)', id: 'ΔBiloks (red)' } },
      { key: 'eLost', label: { en: 'e⁻ lost/mol', id: 'e⁻ lepas/mol' }, format: (v) => num(v, 1) },
      { key: 'eGained', label: { en: 'e⁻ gained/mol', id: 'e⁻ terima/mol' }, format: (v) => num(v, 1) },
    ],
    graph: false,
    source: () => {
      const m = evaluateRedox(state.key, state.moles, state.progress);
      return {
        reaction: m.rxn.equation.split('→')[0].trim(),
        dOx: `${m.rxn.oxSpecies.sym}: ${fmtOx(m.dOx)}`,
        dRed: `${m.rxn.redSpecies.sym}: ${fmtOx(m.dRed)}`,
        eLost: Number((m.eLost * m.moles).toFixed(1)),
        eGained: Number((m.eGained * m.moles).toFixed(1)),
      };
    },
  });

  ctrlPanel.append(rxnSel.el, row(playBtn, resetBtn), progS.el, molS.el, row(oxT, halfT), note, lab.el);

  function render() {
    const m = evaluateRedox(state.key, state.moles, state.progress);
    const { rxn } = m;
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;
    note.textContent = tr(rxn.note);

    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f2238');
    bg.addColorStop(1, '#081322');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Top balanced equation banner
    ctx.fillStyle = '#152d47';
    ctx.beginPath(); ctx.roundRect(12, 12, w - 24, 44, 10); ctx.fill();
    ctx.fillStyle = '#e4efff';
    ctx.textAlign = 'center';
    ctx.font = `700 ${compact ? 12.5 : 16}px system-ui, sans-serif`;
    ctx.fillText(rxn.equation, w / 2, 39, w - 40);

    // Middle interactive donor -> acceptor electron transfer diagram
    const midY = 124;
    const boxW = Math.min(165, (w - 92) / 2);
    const leftX = 14;
    const rightX = w - 14 - boxW;
    const boxH = 88;

    // Oxidized species (Reducing agent)
    ctx.fillStyle = '#291c2b';
    ctx.strokeStyle = '#ff93a5';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(leftX, midY - boxH / 2, boxW, boxH, 10); ctx.fill(); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ff93a5';
    ctx.font = `700 ${compact ? 11 : 12}px system-ui, sans-serif`;
    ctx.fillText(T('OXIDIZED (loses e⁻)', 'OKSIDASI (lepas e⁻)'), leftX + boxW / 2, midY - 24);
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${compact ? 15 : 18}px system-ui, sans-serif`;
    ctx.fillText(rxn.reducingAgent, leftX + boxW / 2, midY + 2);
    if (state.showOx) {
      ctx.fillStyle = '#ffd479';
      ctx.font = `600 ${compact ? 11.5 : 12.5}px system-ui, sans-serif`;
      ctx.fillText(`${rxn.oxSpecies.sym}: ${fmtOx(rxn.oxSpecies.from)} → ${fmtOx(rxn.oxSpecies.to)}`, leftX + boxW / 2, midY + 24);
    }
    ctx.fillStyle = '#b9c9dc';
    ctx.font = `500 10.5px system-ui, sans-serif`;
    ctx.fillText(T('Reducing agent', 'Reduktor'), leftX + boxW / 2, midY + 38);

    // Reduced species (Oxidizing agent)
    ctx.fillStyle = '#122c3d';
    ctx.strokeStyle = '#6ddaff';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(rightX, midY - boxH / 2, boxW, boxH, 10); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#6ddaff';
    ctx.font = `700 ${compact ? 11 : 12}px system-ui, sans-serif`;
    ctx.fillText(T('REDUCED (gains e⁻)', 'REDUKSI (terima e⁻)'), rightX + boxW / 2, midY - 24);
    ctx.fillStyle = '#fff';
    ctx.font = `700 ${compact ? 15 : 18}px system-ui, sans-serif`;
    ctx.fillText(rxn.oxidizingAgent, rightX + boxW / 2, midY + 2);
    if (state.showOx) {
      ctx.fillStyle = '#65e7b1';
      ctx.font = `600 ${compact ? 11.5 : 12.5}px system-ui, sans-serif`;
      ctx.fillText(`${rxn.redSpecies.sym}: ${fmtOx(rxn.redSpecies.from)} → ${fmtOx(rxn.redSpecies.to)}`, rightX + boxW / 2, midY + 24);
    }
    ctx.fillStyle = '#b9c9dc';
    ctx.font = `500 10.5px system-ui, sans-serif`;
    ctx.fillText(T('Oxidizing agent', 'Oksidator'), rightX + boxW / 2, midY + 38);

    // Curved electron transfer arc
    const x0 = leftX + boxW + 4;
    const x1 = rightX - 4;
    const ctrlX = (x0 + x1) / 2;
    const ctrlY = midY - 56;
    ctx.strokeStyle = '#ffd479';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x0, midY - 6);
    ctx.quadraticCurveTo(ctrlX, ctrlY, x1, midY - 6);
    ctx.stroke();
    ctx.setLineDash([]);
    // Arrowhead at x1
    ctx.fillStyle = '#ffd479';
    ctx.beginPath();
    ctx.moveTo(x1, midY - 6);
    ctx.lineTo(x1 - 9, midY - 13);
    ctx.lineTo(x1 - 7, midY - 1);
    ctx.closePath();
    ctx.fill();

    // Moving electron beads along arc
    const nDots = rxn.electronsPerMol;
    for (let i = 0; i < nDots; i++) {
      const t = Math.min(1, Math.max(0, m.progress * 1.15 - i * 0.04));
      const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * ctrlX + t * t * x1;
      const by = (1 - t) * (1 - t) * (midY - 6) + 2 * (1 - t) * t * ctrlY + t * t * (midY - 6);
      ctx.beginPath();
      ctx.arc(bx, by, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#fbbf24';
      ctx.fill();
      ctx.fillStyle = '#081322';
      ctx.font = '700 9.5px system-ui, sans-serif';
      ctx.fillText('e⁻', bx, by + 3);
    }
    ctx.fillStyle = '#ffd479';
    ctx.font = `700 ${compact ? 11.5 : 13}px system-ui, sans-serif`;
    ctx.fillText(`${rxn.electronsPerMol} e⁻`, ctrlX, midY + 14);

    // Oxidation-number ladder (-2 to +7)
    const ladTop = 186;
    const ladH = 56;
    ctx.fillStyle = '#11243a';
    ctx.beginPath(); ctx.roundRect(14, ladTop, w - 28, ladH, 8); ctx.fill();
    const minN = -2, maxN = 7;
    const lx0 = 32, lx1 = w - 32;
    const xOf = (v) => lx0 + ((v - minN) / (maxN - minN)) * (lx1 - lx0);
    const axisY = ladTop + 34;
    ctx.strokeStyle = '#3b5877';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(lx0, axisY); ctx.lineTo(lx1, axisY); ctx.stroke();
    for (let v = minN; v <= maxN; v++) {
      const tx = xOf(v);
      ctx.strokeStyle = v === 0 ? '#94a3b8' : '#3b5877';
      ctx.beginPath(); ctx.moveTo(tx, axisY - 4); ctx.lineTo(tx, axisY + 4); ctx.stroke();
      ctx.fillStyle = '#9db7d5';
      ctx.font = '600 10.5px system-ui, sans-serif';
      ctx.fillText(fmtOx(v), tx, axisY + 15);
    }
    // Draw oxidation jump (top arrow in rose) & reduction jump (bottom arrow in blue)
    const oxNow = rxn.oxSpecies.from + (rxn.oxSpecies.to - rxn.oxSpecies.from) * m.progress;
    const redNow = rxn.redSpecies.from + (rxn.redSpecies.to - rxn.redSpecies.from) * m.progress;
    ctx.strokeStyle = '#ff93a5';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(xOf(rxn.oxSpecies.from), axisY - 12); ctx.lineTo(xOf(oxNow), axisY - 12); ctx.stroke();
    ctx.fillStyle = '#ff93a5';
    ctx.beginPath(); ctx.arc(xOf(oxNow), axisY - 12, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.font = '700 10.5px system-ui, sans-serif';
    ctx.fillText(`${rxn.oxSpecies.sym} ↑`, (xOf(rxn.oxSpecies.from) + xOf(rxn.oxSpecies.to)) / 2, ladTop + 12);

    ctx.strokeStyle = '#6ddaff';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(xOf(rxn.redSpecies.from), axisY - 2); ctx.lineTo(xOf(redNow), axisY - 2); ctx.stroke();
    ctx.fillStyle = '#6ddaff';
    ctx.beginPath(); ctx.arc(xOf(redNow), axisY - 2, 4.5, 0, Math.PI * 2); ctx.fill();

    // Bottom half-reaction boxes
    if (state.showHalf && h > 260) {
      const hy = ladTop + ladH + 10;
      const hh = Math.max(46, h - hy - 12);
      const hw = (w - 36) / 2;
      ctx.fillStyle = '#16283e';
      ctx.beginPath(); ctx.roundRect(14, hy, hw, hh, 8); ctx.fill();
      ctx.beginPath(); ctx.roundRect(14 + hw + 8, hy, hw, hh, 8); ctx.fill();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#ff93a5';
      ctx.font = `700 ${compact ? 10.5 : 11.5}px system-ui, sans-serif`;
      ctx.fillText(T('Oxidation half-reaction', 'Setengah reaksi oksidasi'), 22, hy + 16);
      ctx.fillStyle = '#e4efff';
      ctx.font = `600 ${compact ? 10.5 : 12.5}px system-ui, sans-serif`;
      ctx.fillText(rxn.oxSpecies.half, 22, hy + 36, hw - 14);

      ctx.fillStyle = '#6ddaff';
      ctx.font = `700 ${compact ? 10.5 : 11.5}px system-ui, sans-serif`;
      ctx.fillText(T('Reduction half-reaction', 'Setengah reaksi reduksi'), 22 + hw + 8, hy + 16);
      ctx.fillStyle = '#e4efff';
      ctx.font = `600 ${compact ? 10.5 : 12.5}px system-ui, sans-serif`;
      ctx.fillText(rxn.redSpecies.half, 22 + hw + 8, hy + 36, hw - 14);
    }
    ctx.restore();

    const lines = [
      [
        `${T('Electrons balanced', 'Elektron setara')}: ${num(m.eLost * m.moles, 1)} mol e⁻ ${T('lost', 'dilepas')} = ${num(m.eGained * m.moles, 1)} mol e⁻ ${T('gained', 'diterima')}`,
        '#65e7b1',
      ],
      [
        `${T('Transferred so far', 'Berpindah sejauh ini')}: ${num(m.transferredMolE, 2)} mol e⁻ (${num(m.chargeC / 1000, 1)} kC)`,
        '#ffd479',
      ],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });

    cv.canvas.setAttribute(
      'aria-label',
      `${rxn.equation}. ${rxn.oxSpecies.sym} ${fmtOx(rxn.oxSpecies.from)} ${T('to', 'ke')} ${fmtOx(rxn.oxSpecies.to)}; ${rxn.redSpecies.sym} ${fmtOx(rxn.redSpecies.from)} ${T('to', 'ke')} ${fmtOx(rxn.redSpecies.to)}. ${num(m.totalMolE, 1)} mol e-.`,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (playing) {
      state.progress = Math.min(1, state.progress + (clock.reduceMotion ? 1 : dt / 2.4));
      progS.value = Math.round(state.progress * 100);
      if (state.progress >= 1) {
        playing = false;
        playBtn.label = { en: 'Transfer electrons', id: 'Pindahkan elektron' };
      }
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
