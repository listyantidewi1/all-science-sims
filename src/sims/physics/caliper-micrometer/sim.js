import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { OBJECTS, measureInstrument } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.80 : 1.46) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    tool: 'caliper',
    obj: 'marble',
    sizeMm: OBJECTS.marble.sizeMm,
    hideAnswer: false,
  };
  let dirty = true;
  let lastResize = -1;

  const toolSel = select({
    label: { en: 'Instrument', id: 'Alat ukur' },
    key: 'tool',
    value: state.tool,
    options: [
      { value: 'caliper', label: { en: 'Vernier Caliper (0.05 mm)', id: 'Jangka Sorong (0,05 mm)' } },
      { value: 'micrometer', label: { en: 'Micrometer Screw Gauge (0.01 mm)', id: 'Mikrometer Sekrup (0,01 mm)' } },
    ],
    onChange: (v) => { state.tool = v; dirty = true; },
  });

  const objSel = select({
    label: { en: 'Test object', id: 'Benda uji' },
    key: 'object',
    value: state.obj,
    options: [
      ...Object.entries(OBJECTS).map(([k, v]) => ({ value: k, label: v.name })),
      { value: 'custom', label: { en: 'Custom jaw opening', id: 'Bukaan bebas (atur slider)' } },
    ],
    onChange: (k) => {
      state.obj = k;
      if (OBJECTS[k]) {
        state.sizeMm = OBJECTS[k].sizeMm;
        sizeS.value = state.sizeMm;
        if (OBJECTS[k].mystery) {
          state.hideAnswer = true;
          hideTgl.value = true;
        }
      }
      dirty = true;
    },
  });

  const sizeS = slider({
    label: { en: 'Jaw / spindle opening (mm)', id: 'Bukaan rahang / poros (mm)' },
    key: 'size', min: 0, max: 25, step: 0.01, value: state.sizeMm,
    format: (v) => (state.hideAnswer ? '??? mm' : `${num(v, 2)} mm`),
    onInput: (v) => {
      state.sizeMm = v;
      state.obj = 'custom';
      objSel.value = 'custom';
      dirty = true;
    },
  });

  const hideTgl = toggle({
    label: { en: 'Hide reading (practice quiz mode)', id: 'Sembunyikan hasil (mode latihan baca)' },
    key: 'hide',
    value: state.hideAnswer,
    onChange: (v) => { state.hideAnswer = v; dirty = true; },
  });

  const swapBtn = button({
    label: { en: 'Switch Caliper / Micrometer', id: 'Ganti Jangka / Mikrometer' },
    primary: true,
    onClick: () => {
      state.tool = state.tool === 'caliper' ? 'micrometer' : 'caliper';
      toolSel.value = state.tool;
      dirty = true;
    },
  });

  const revBtn = button({
    label: { en: 'Reveal / Hide reading', id: 'Tampilkan / Sembunyikan hasil' },
    onClick: () => {
      state.hideAnswer = !state.hideAnswer;
      hideTgl.value = state.hideAnswer;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Zero error is assumed calibrated (0.00 mm). Compare the 0.05 mm Vernier Caliper against the 0.01 mm Micrometer Screw Gauge on the same object!',
    'Kesalahan nol dianggap terkalibrasi (0,00 mm). Bandingkan ketelitian Jangka Sorong (0,05 mm) dengan Mikrometer Sekrup (0,01 mm) pada benda yang sama!',
  );

  const lab = labPanel({
    title: { en: 'Precision Measurement Lab', id: 'Lab Pengukuran Presisi' },
    filename: 'caliper-micrometer-lab.csv',
    predict: {
      en: 'If a steel bolt has true diameter 8.42 mm, what will a 0.05 mm Vernier Caliper read compared with a 0.01 mm Micrometer Screw Gauge?',
      id: 'Jika sebuah baut baja berdiameter asli 8,42 mm, berapa hasil bacaan Jangka Sorong (0,05 mm) dibanding Mikrometer Sekrup (0,01 mm)?',
    },
    procedure: [
      { en: 'Select Steel bolt (8.42 mm) with Vernier Caliper and press Record. Switch to Micrometer and press Record again.', id: 'Pilih Baut baja (8,42 mm) dengan Jangka Sorong lalu tekan Catat. Ganti ke Mikrometer lalu tekan Catat lagi.' },
      { en: 'Select Copper wire (1.28 mm) and measure with both instruments (Record each).', id: 'Pilih Kawat tembaga (1,28 mm) dan ukur dengan kedua alat (Catat keduanya).' },
      { en: 'Select Mystery A and Mystery B (auto-hidden!). Read SU + SN from the zoom box before clicking Reveal, then Record.', id: 'Pilih Misteri A dan Misteri B (otomatis tersembunyi!). Baca SU + SN dari kotak perbesaran sebelum menekan Tampilkan, lalu Catat.' },
    ],
    conclude: {
      en: 'Explain why a Micrometer (±0.005 mm) captures the hundredths digit of thin wire more accurately than a 0.05 mm Vernier Caliper (±0.025 mm).',
      id: 'Jelaskan mengapa Mikrometer (±0,005 mm) menangkap angka perseratusan milimeter kawat tipis lebih akurat daripada Jangka Sorong 0,05 mm (±0,025 mm).',
    },
    columns: [
      { key: 'tool', label: { en: 'Instrument', id: 'Alat' } },
      { key: 'obj', label: { en: 'Object', id: 'Benda' } },
      { key: 'su', label: { en: 'Main (mm)', id: 'SU (mm)' }, format: (v) => num(v, 1) },
      { key: 'sn', label: { en: 'Vernier/Thimble', id: 'SN (mm)' }, format: (v) => num(v, 2) },
      { key: 'total', label: { en: 'Total (mm)', id: 'Hasil (mm)' }, format: (v) => num(v, 2) },
      { key: 'unc', label: { en: '±Δx (mm)', id: '±Δx (mm)' }, format: (v) => `±${num(v, 3)}` },
    ],
    source: () => {
      const m = measureInstrument(state.tool, state.sizeMm);
      const o = OBJECTS[state.obj];
      return {
        tool: m.tool === 'caliper' ? T('Caliper', 'Jangka Sorong') : T('Micrometer', 'Mikrometer'),
        obj: o ? T(o.name.en, o.name.id).split('(')[0].trim() : T('Custom', 'Bebas'),
        su: m.tool === 'caliper' ? m.mainMm : m.sleeveMm,
        sn: m.tool === 'caliper' ? m.vernierMm : m.thimbleMm,
        total: Number(m.totalMm.toFixed(2)),
        unc: m.uncertaintyMm,
      };
    },
  });

  ctrlPanel.append(toolSel.el, objSel.el, sizeS.el, hideTgl.el, row(swapBtn, revBtn), note, lab.el);

  function drawCaliper(ctx, m, W, H, topH, zoomBox) {
    // Top schematic: Fixed jaw + Clamped object + Sliding jaw
    const jawLeft = 42;
    const pxPerMm = Math.min(7.5, (W - 140) / 26);
    const jawGap = m.totalMm * pxPerMm;
    const objColor = OBJECTS[state.obj]?.color || '#38bdf8';

    // Main metal beam
    ctx.fillStyle = '#334155';
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 1.5;
    ctx.fillRect(jawLeft - 14, 24, W - 64, 26);
    ctx.strokeRect(jawLeft - 14, 24, W - 64, 26);
    // Fixed jaw
    ctx.beginPath();
    ctx.moveTo(jawLeft - 14, 50); ctx.lineTo(jawLeft, 50); ctx.lineTo(jawLeft, topH - 12); ctx.lineTo(jawLeft - 14, topH - 24);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Sliding jaw
    const sx = jawLeft + jawGap;
    ctx.fillStyle = '#475569';
    ctx.fillRect(sx, 20, 64, 34);
    ctx.strokeRect(sx, 20, 64, 34);
    ctx.beginPath();
    ctx.moveTo(sx, 54); ctx.lineTo(sx + 14, 54); ctx.lineTo(sx + 14, topH - 24); ctx.lineTo(sx, topH - 12);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Clamped object between jaws
    if (jawGap > 2) {
      ctx.fillStyle = objColor;
      ctx.beginPath();
      ctx.roundRect(jawLeft + 1, 56, Math.max(3, jawGap - 2), topH - 76, 4);
      ctx.fill();
    }

    // Zoomed Magnifier Loupe showing Main Scale (top) + 20-div Vernier Scale (bottom)
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(zoomBox.x, zoomBox.y, zoomBox.w, zoomBox.h, 10);
    ctx.fillStyle = '#0f1c2e';
    ctx.fill();
    ctx.strokeStyle = '#6ddaff';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.clip();

    const fs = Math.max(10, Math.min(12, Math.round(W * 0.019)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#6ddaff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Magnified Scale (1 div = 0.05 mm)', 'Perbesaran Skala (1 garis = 0,05 mm)'), zoomBox.x + 10, zoomBox.y + 7);

    // Center zoom around vernier zero + half vernier width
    const mmSpan = 22;
    const zPxPerMm = (zoomBox.w - 30) / mmSpan;
    const viewStartMm = Math.max(-1, m.totalMm - 2.2);
    const xOfMm = (mm) => zoomBox.x + 15 + (mm - viewStartMm) * zPxPerMm;
    const midY = zoomBox.y + zoomBox.h * 0.52;

    // Main scale plate (upper half)
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(zoomBox.x, midY - 46, zoomBox.w, 46);
    // Vernier scale plate (lower half)
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(xOfMm(m.totalMm) - 8, midY, 19.8 * zPxPerMm + 16, 46);

    // Main scale ticks (every 1 mm)
    const startTick = Math.max(0, Math.floor(viewStartMm) - 1);
    const endTick = Math.ceil(viewStartMm + mmSpan) + 2;
    ctx.textAlign = 'center';
    for (let mm = startTick; mm <= endTick; mm++) {
      const tx = xOfMm(mm);
      const is10 = mm % 10 === 0;
      const is5 = mm % 5 === 0;
      const isAlign = !state.hideAnswer && mm === m.alignedMainMm;
      ctx.strokeStyle = isAlign ? '#16a34a' : '#0f172a';
      ctx.lineWidth = isAlign ? 2.6 : is10 ? 1.8 : 1.1;
      const len = is10 ? 22 : is5 ? 16 : 11;
      ctx.beginPath(); ctx.moveTo(tx, midY); ctx.lineTo(tx, midY - len); ctx.stroke();
      if (is10) {
        ctx.fillStyle = '#0f172a';
        ctx.font = `700 ${Math.max(10, fs - 1)}px ${FONT}`;
        ctx.textBaseline = 'bottom';
        ctx.fillText(`${mm / 10} cm`, tx, midY - 24);
      }
    }

    // 20-division Vernier ticks (spacing = 0.95 mm, numbered 0..10 on even ticks)
    for (let k = 0; k <= 20; k++) {
      const tx = xOfMm(m.totalMm + k * 0.95);
      const isEven = k % 2 === 0;
      const isAlign = !state.hideAnswer && k === m.vernierTick;
      ctx.strokeStyle = isAlign ? '#16a34a' : k === 0 ? '#dc2626' : '#0f172a';
      ctx.lineWidth = isAlign ? 2.8 : k === 0 ? 2.2 : 1.1;
      const len = isEven ? 18 : 11;
      ctx.beginPath(); ctx.moveTo(tx, midY); ctx.lineTo(tx, midY + len); ctx.stroke();
      if (isEven) {
        ctx.fillStyle = isAlign ? '#15803d' : k === 0 ? '#dc2626' : '#0f172a';
        ctx.font = `700 ${Math.max(9, fs - 2)}px ${FONT}`;
        ctx.textBaseline = 'top';
        ctx.fillText(String(k / 2), tx, midY + 20);
      }
    }

    // Highlight vertical alignment guide when not hidden
    if (!state.hideAnswer) {
      const ax = xOfMm(m.alignedMainMm);
      ctx.strokeStyle = '#22c55e';
      ctx.lineWidth = 2;
      ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(ax, midY - 44); ctx.lineTo(ax, midY + 44); ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.restore();
  }

  function drawMicrometer(ctx, m, W, H, topH, zoomBox) {
    // Top schematic: C-frame + Anvil + Object + Spindle + Thimble
    const anvilX = 54;
    const pxPerMm = Math.min(5.2, (W - 210) / 26);
    const gap = m.totalMm * pxPerMm;
    const objColor = OBJECTS[state.obj]?.color || '#38bdf8';

    // C-frame arc
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(anvilX + 44, topH * 0.56, Math.min(46, topH * 0.42), 0.15 * Math.PI, 1.05 * Math.PI);
    ctx.stroke();

    // Anvil
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(anvilX - 10, 32, 10, 22);
    // Clamped object
    if (gap > 1.5) {
      ctx.fillStyle = objColor;
      ctx.beginPath();
      ctx.roundRect(anvilX + 1, 30, Math.max(3, gap - 2), 26, 4);
      ctx.fill();
    }
    // Spindle & Sleeve & Thimble
    const spX = anvilX + gap;
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(spX, 35, 36, 16);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(spX + 36, 26, 62, 34);
    ctx.fillStyle = '#334155';
    ctx.fillRect(spX + 98, 22, 54, 42);

    // Magnified Sleeve (left) + Rotating Thimble (right)
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(zoomBox.x, zoomBox.y, zoomBox.w, zoomBox.h, 10);
    ctx.fillStyle = '#0f1c2e';
    ctx.fill();
    ctx.strokeStyle = '#ffd479';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.clip();

    const fs = Math.max(10, Math.min(12, Math.round(W * 0.019)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#ffd479';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Magnified Sleeve & Thimble (0.01 mm)', 'Perbesaran Selubung & Pemutar (0,01 mm)'), zoomBox.x + 10, zoomBox.y + 7);

    const midY = zoomBox.y + zoomBox.h * 0.56;
    const thimbleX = zoomBox.x + zoomBox.w * 0.62;
    const sleeveLeft = zoomBox.x + 14;
    const sleeveW = thimbleX - sleeveLeft;

    // Sleeve metal cylinder
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(sleeveLeft, midY - 34, sleeveW, 68);
    // Horizontal datum line
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(sleeveLeft, midY); ctx.lineTo(thimbleX + 18, midY); ctx.stroke();

    // Sleeve ticks: show window ending at m.totalMm right at thimbleX!
    const mmVisible = 7.5;
    const pxMm = sleeveW / mmVisible;
    const minMm = Math.max(0, Math.floor(m.totalMm - mmVisible));
    const maxMm = Math.floor(m.totalMm + 0.01);
    for (let mm = minMm; mm <= maxMm; mm++) {
      const tx = thimbleX - (m.totalMm - mm) * pxMm;
      if (tx >= sleeveLeft && tx <= thimbleX) {
        const is5 = mm % 5 === 0;
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = is5 ? 2 : 1.3;
        ctx.beginPath(); ctx.moveTo(tx, midY); ctx.lineTo(tx, midY - (is5 ? 20 : 13)); ctx.stroke();
        if (is5 || maxMm - mm <= 4) {
          ctx.fillStyle = '#0f172a';
          ctx.font = `700 ${Math.max(9, fs - 2)}px ${FONT}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(mm), tx, midY - 21);
        }
      }
      // Lower 0.5 mm half-tick
      const halfMm = mm + 0.5;
      if (halfMm <= m.totalMm + 1e-6) {
        const hx = thimbleX - (m.totalMm - halfMm) * pxMm;
        if (hx >= sleeveLeft && hx <= thimbleX) {
          ctx.strokeStyle = '#0369a1';
          ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.moveTo(hx, midY); ctx.lineTo(hx, midY + 15); ctx.stroke();
        }
      }
    }

    // Rotating Thimble drum on the right
    const thW = zoomBox.x + zoomBox.w - thimbleX - 14;
    ctx.fillStyle = '#cbd5e1';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.fillRect(thimbleX, midY - 46, thW, 92);
    ctx.strokeRect(thimbleX, midY - 46, thW, 92);

    // Draw 11 vertical ticks centered on m.thimbleTick (-5..+5)
    const tickSpacing = 8.2;
    for (let off = -5; off <= 5; off++) {
      const val = ((m.thimbleTick + off) % 50 + 50) % 50;
      const ty = midY - off * tickSpacing; // increasing upward on standard micrometer!
      const is5 = val % 5 === 0;
      const isCenter = off === 0;
      ctx.strokeStyle = isCenter ? '#16a34a' : '#0f172a';
      ctx.lineWidth = isCenter ? 2.4 : is5 ? 1.7 : 1.1;
      ctx.beginPath();
      ctx.moveTo(thimbleX, ty);
      ctx.lineTo(thimbleX + (is5 ? 24 : 14), ty);
      ctx.stroke();
      if (is5 || (isCenter && !state.hideAnswer)) {
        ctx.fillStyle = isCenter ? '#15803d' : '#0f172a';
        ctx.font = `700 ${Math.max(9, fs - 1)}px ${FONT}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(val), thimbleX + 28, ty);
      }
    }
    ctx.restore();
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = measureInstrument(state.tool, state.sizeMm);
    const narrow = W < 460;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0f2137');
    bg.addColorStop(1, '#08111f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const topH = Math.round(H * 0.30);
    const botH = Math.round(H * 0.24);
    const zoomBox = { x: 12, y: topH + 4, w: W - 24, h: H - topH - botH - 14 };

    if (m.tool === 'caliper') drawCaliper(ctx, m, W, H, topH, zoomBox);
    else drawMicrometer(ctx, m, W, H, topH, zoomBox);

    // Bottom formula readout card
    const ry = zoomBox.y + zoomBox.h + 8;
    const rh = H - ry - 8;
    ctx.fillStyle = 'rgba(15,28,48,0.92)';
    ctx.strokeStyle = 'rgba(109,218,255,0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(12, ry, W - 24, rh, 10);
    ctx.fill();
    ctx.stroke();

    const fs = Math.max(11, Math.min(13, Math.round(W * 0.02)));
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    if (state.hideAnswer) {
      ctx.font = `700 ${fs + 1}px ${FONT}`;
      ctx.fillStyle = '#ffd479';
      ctx.fillText(T('Practice Mode: read Main Scale (SU) + Vernier/Thimble (SN) above!', 'Mode Latihan: baca Skala Utama (SU) + Skala Nonius (SN) di atas!'), 22, ry + 10, W - 44);
      ctx.font = `500 ${fs}px ${FONT}`;
      ctx.fillStyle = '#94a3b8';
      ctx.fillText(T('Click “Reveal / Hide reading” or press Record when ready to check.', 'Tekan “Tampilkan / Sembunyikan hasil” atau Catat saat siap memeriksa.'), 22, ry + 12 + fs * 1.6, W - 44);
    } else if (m.tool === 'caliper') {
      ctx.font = `700 ${fs}px ${FONT}`;
      ctx.fillStyle = '#6ddaff';
      ctx.fillText(`${T('Main scale (SU)', 'Skala Utama (SU)')}: ${num(m.mainMm, 1)} mm   +   ${T('Vernier (SN)', 'Skala Nonius (SN)')}: ${m.vernierTick} × ${num(0.05, 2)} = ${num(m.vernierMm, 2)} mm`, 22, ry + 8, W - 44);
      ctx.font = `800 ${fs + 2}px ${FONT}`;
      ctx.fillStyle = '#65e7b1';
      ctx.fillText(`${T('Reading', 'Hasil ukur')} = ${num(m.totalMm, 2)} ± ${num(m.uncertaintyMm, 3)} mm  (${num(m.totalCm, 3)} cm)`, 22, ry + 12 + fs * 1.5, W - 44);
    } else {
      ctx.font = `700 ${fs}px ${FONT}`;
      ctx.fillStyle = '#ffd479';
      ctx.fillText(`${T('Sleeve (SU)', 'Skala Utama (SU)')}: ${num(m.sleeveMm, 1)} mm   +   ${T('Thimble (SN)', 'Skala Putar (SN)')}: ${m.thimbleTick} × ${num(0.01, 2)} = ${num(m.thimbleMm, 2)} mm`, 22, ry + 8, W - 44);
      ctx.font = `800 ${fs + 2}px ${FONT}`;
      ctx.fillStyle = '#65e7b1';
      ctx.fillText(`${T('Reading', 'Hasil ukur')} = ${num(m.totalMm, 2)} ± ${num(m.uncertaintyMm, 3)} mm`, 22, ry + 12 + fs * 1.5, W - 44);
    }

    cv.canvas.setAttribute('aria-label', `${T('Vernier Caliper and Micrometer', 'Jangka Sorong dan Mikrometer Sekrup')}: ${state.hideAnswer ? 'hidden' : `${num(m.totalMm, 2)} mm`}.`);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
