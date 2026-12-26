import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { SALTS, evaluateKsp } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const power = (e) => `10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).replace(/\d/g, (d) => SUPERSCRIPT[d])}`;

function sci(v, digits = 2) {
  if (!Number.isFinite(v) || v <= 0) return '0';
  const e = Math.floor(Math.log10(v) + 1e-9);
  const m = v / 10 ** e;
  return `${num(m, digits)} × ${power(e)}`;
}

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.85 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { salt: 'PbI2', logCat: -3.0, logAn: -3.0, common: 0 };
  let paused = false;
  let dirty = true;
  let lastResize = -1;
  let phase = 0;

  const saltSel = select({
    label: { en: 'Salt (25 °C)', id: 'Garam (25 °C)' },
    key: 'salt',
    value: state.salt,
    options: Object.entries(SALTS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.salt = v; dirty = true; },
  });

  const catS = slider({
    label: { en: 'Cation log₁₀[M] (M)', id: 'Kation log₁₀[M] (M)' },
    key: 'log-cat',
    min: -7,
    max: -1,
    step: 0.2,
    value: state.logCat,
    format: (v) => `${sci(10 ** v, 1)} M`,
    onInput: (v) => { state.logCat = v; dirty = true; },
  });

  const anS = slider({
    label: { en: 'Anion log₁₀[X] (M)', id: 'Anion log₁₀[X] (M)' },
    key: 'log-an',
    min: -7,
    max: -1,
    step: 0.2,
    value: state.logAn,
    format: (v) => `${sci(10 ** v, 1)} M`,
    onInput: (v) => { state.logAn = v; dirty = true; },
  });

  const comS = slider({
    label: { en: 'Added common anion (M)', id: 'Ion senama tambahan (M)' },
    key: 'common',
    min: 0,
    max: 0.1,
    step: 0.005,
    value: 0,
    format: (v) => `${num(v, 3)} M`,
    onInput: (v) => { state.common = v; dirty = true; },
  });

  const pauseBtn = button({
    label: { en: 'Pause motion', id: 'Jeda gerak' },
    onClick: () => {
      paused = !paused;
      pauseBtn.label = paused ? { en: 'Resume motion', id: 'Lanjutkan gerak' } : { en: 'Pause motion', id: 'Jeda gerak' };
    },
  });

  const resetBtn = button({
    label: { en: 'Reset mix', id: 'Atur ulang' },
    onClick: () => {
      state.logCat = -3.0; state.logAn = -3.0; state.common = 0;
      catS.value = -3.0; anS.value = -3.0; comS.value = 0;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Ideal dilute-solution Ksp model at 25 °C (activity coefficients = 1, ion pairing and complexation omitted).',
    'Model Ksp larutan encer ideal pada 25 °C (koefisien aktivitas = 1, pasangan ion dan pembentukan kompleks diabaikan).',
  );

  const lab = labPanel({
    title: { en: 'Testing Q vs Ksp and the common-ion effect', id: 'Menguji Q terhadap Ksp dan efek ion senama' },
    filename: 'ksp-precipitation.csv',
    predict: {
      en: 'For PbI₂ (Ksp = 9.8 × 10⁻⁹), if [Pb²⁺] = 10⁻³ M and [I⁻] = 10⁻³ M, will yellow precipitate form? What if [I⁻] increases to 10⁻² M?',
      id: 'Untuk PbI₂ (Ksp = 9,8 × 10⁻⁹), jika [Pb²⁺] = 10⁻³ M dan [I⁻] = 10⁻³ M, apakah endapan kuning terbentuk? Bagaimana jika [I⁻] naik menjadi 10⁻² M?',
    },
    procedure: [
      { en: 'Select Lead(II) iodide (PbI₂) with Added common anion = 0 M and [Pb²⁺] = 10⁻³ M.', id: 'Pilih Timbal(II) iodida (PbI₂) dengan Ion senama = 0 M dan [Pb²⁺] = 10⁻³ M.' },
      { en: 'Record at log₁₀[I⁻] = −4.0, −3.0, −2.4, and −2.0 to locate where Q crosses Ksp.', id: 'Catat pada log₁₀[I⁻] = −4,0; −3,0; −2,4; dan −2,0 untuk menemukan titik saat Q melewati Ksp.' },
      { en: 'Then switch to AgCl and increase Added common anion to 0.010 M and 0.050 M; compare molar solubility s.', id: 'Lalu pindah ke AgCl dan naikkan Ion senama ke 0,010 M dan 0,050 M; bandingkan kelarutan molar s.' },
    ],
    conclude: {
      en: 'Use numbers from your table to state the precipitation rule (Q vs Ksp) and how a common ion changes molar solubility.',
      id: 'Gunakan angka dari tabelmu untuk menyatakan aturan pengendapan (Q vs Ksp) serta pengaruh ion senama terhadap kelarutan molar.',
    },
    columns: [
      { key: 'salt', label: { en: 'Salt', id: 'Garam' } },
      { key: 'logQ', label: { en: 'log₁₀ Q', id: 'log₁₀ Q' }, format: (v) => num(v, 2) },
      { key: 'logKsp', label: { en: 'log₁₀ Ksp', id: 'log₁₀ Ksp' }, format: (v) => num(v, 2) },
      { key: 'common', label: { en: 'Common ion (M)', id: 'Ion senama (M)' }, format: (v) => num(v, 3) },
      { key: 'state', label: { en: 'Result', id: 'Hasil' } },
    ],
    graph: { x: 'logQ', y: 'logKsp' },
    source: () => {
      const m = evaluateKsp(state.salt, state.logCat, state.logAn, state.common);
      const label = m.status === 'precipitate'
        ? T('Precipitate', 'Mengendap')
        : m.status === 'saturated' ? T('Saturated', 'Jenuh') : T('Dissolved', 'Larut');
      return {
        salt: m.salt.formula,
        logQ: Number(m.logQ.toFixed(2)),
        logKsp: Number(m.logKsp.toFixed(2)),
        common: Number(m.cCommon.toFixed(3)),
        state: label,
      };
    },
  });

  ctrlPanel.append(saltSel.el, catS.el, anS.el, comS.el, row(pauseBtn, resetBtn), note, lab.el);

  function render() {
    const m = evaluateKsp(state.salt, state.logCat, state.logAn, state.common);
    const { salt } = m;
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;

    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f2238');
    bg.addColorStop(1, '#081322');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Equilibrium reaction header
    const eqText = `${salt.formula}(s) ⇌ ${salt.m > 1 ? salt.m : ''}${salt.cation}(aq) + ${salt.n > 1 ? salt.n : ''}${salt.anion}(aq)`;
    ctx.fillStyle = '#e4efff';
    ctx.textAlign = 'left';
    ctx.font = `700 ${compact ? 12.5 : 15}px system-ui, sans-serif`;
    ctx.fillText(eqText, 14, 24);

    // Status pill top-right
    const statusText = m.status === 'precipitate'
      ? T('Q > Ksp · Precipitate forms!', 'Q > Ksp · Endapan terbentuk!')
      : m.status === 'saturated'
        ? T('Q ≈ Ksp · Saturated', 'Q ≈ Ksp · Tepat jenuh')
        : T('Q < Ksp · All dissolved', 'Q < Ksp · Larut semua');
    const pillColor = m.status === 'precipitate' ? '#f59e0b' : m.status === 'saturated' ? '#38bdf8' : '#34d399';
    ctx.font = `700 ${compact ? 10.5 : 12}px system-ui, sans-serif`;
    const pw = Math.min(w - 28, ctx.measureText(statusText).width + 18);
    ctx.fillStyle = pillColor;
    ctx.beginPath(); ctx.roundRect(w - 14 - pw, 8, pw, 22, 11); ctx.fill();
    ctx.fillStyle = '#081322';
    ctx.textAlign = 'center';
    ctx.fillText(statusText, w - 14 - pw / 2, 23);

    // Left: Beaker visualization
    const bx = 22;
    const by = 48;
    const bw = Math.min(220, w * 0.48);
    const bh = Math.max(150, h - 72);
    const waterTop = by + bh * 0.18;

    // Liquid inside beaker
    const liqGrad = ctx.createLinearGradient(bx, waterTop, bx, by + bh);
    liqGrad.addColorStop(0, 'rgba(56,189,248,0.18)');
    liqGrad.addColorStop(1, m.status === 'precipitate' ? 'rgba(250,204,21,0.14)' : 'rgba(56,189,248,0.28)');
    ctx.fillStyle = liqGrad;
    ctx.fillRect(bx + 4, waterTop, bw - 8, by + bh - waterTop - 4);

    // Animated drifting dissolved ions
    const nCat = Math.max(3, Math.min(18, Math.round((state.logCat + 7.5) * 2.6)));
    const nAn = Math.max(3, Math.min(22, Math.round((Math.log10(m.cAn) + 7.5) * 3.0)));
    const drawIon = (idx, isCat) => {
      const seed = (idx + 1) * (isCat ? 73.13 : 131.71);
      const t = phase * (isCat ? 0.9 : 1.15);
      const fx = 0.5 + 0.42 * Math.sin(seed + t * 0.7);
      const fy = 0.5 + 0.36 * Math.cos(seed * 1.3 - t * 0.55);
      const ix = bx + 12 + fx * (bw - 24);
      const iy = waterTop + 14 + fy * (by + bh - waterTop - 40);
      ctx.beginPath();
      ctx.arc(ix, iy, isCat ? 5.5 : 4.5, 0, Math.PI * 2);
      ctx.fillStyle = isCat ? salt.cationColor : salt.anionColor;
      ctx.fill();
    };
    for (let i = 0; i < nCat; i++) drawIon(i, true);
    for (let i = 0; i < nAn; i++) drawIon(i, false);

    // Precipitate crystal mound at beaker floor when Q > Ksp
    if (m.excess > 0) {
      const pileH = 10 + m.excess * (bh * 0.24);
      ctx.fillStyle = salt.precipColor;
      ctx.strokeStyle = salt.precipBorder;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(bx + 6, by + bh - 4);
      ctx.quadraticCurveTo(bx + bw * 0.5, by + bh - 4 - pileH * 1.9, bx + bw - 6, by + bh - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Falling crystals
      const nFall = Math.max(4, Math.round(m.excess * 18));
      for (let i = 0; i < nFall; i++) {
        const fx = bx + 18 + ((i * 37) % Math.max(20, Math.round(bw - 36)));
        const fy = waterTop + 12 + (((phase * 42 + i * 29) % Math.max(30, by + bh - waterTop - 22)));
        ctx.fillStyle = salt.precipColor;
        ctx.fillRect(fx, fy, 4, 4);
      }
    }

    // Beaker glass walls
    ctx.strokeStyle = '#94b2d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + bh);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    // Ion legend below beaker
    ctx.textAlign = 'left';
    ctx.font = `600 11px system-ui, sans-serif`;
    ctx.fillStyle = salt.cationColor;
    ctx.fillText(`● ${salt.cation}`, bx, by + bh + 15);
    ctx.fillStyle = salt.anionColor;
    ctx.fillText(`● ${salt.anion}`, bx + 68, by + bh + 15);
    if (m.excess > 0) {
      ctx.fillStyle = salt.precipColor;
      ctx.fillText(`■ ${salt.formula}(s)`, bx + 130, by + bh + 15);
    }

    // Right panel: log10(Q) vs log10(Ksp) gauge & common-ion solubility card
    const rx = bx + bw + 18;
    const rw = w - rx - 14;

    ctx.fillStyle = '#132840';
    ctx.beginPath(); ctx.roundRect(rx, by, rw, bh * 0.52, 10); ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9db7d5';
    ctx.font = `700 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.fillText(T('Log scale: Q vs Ksp', 'Skala log: Q vs Ksp'), rx + 10, by + 18);

    const gx0 = rx + 14, gx1 = rx + rw - 14;
    const gy = by + bh * 0.30;
    const minL = -16, maxL = -2;
    const lx = (v) => gx0 + Math.min(1, Math.max(0, (v - minL) / (maxL - minL))) * (gx1 - gx0);
    const kX = lx(m.logKsp);
    const qX = lx(m.logQ);

    // Split bar: green (unsaturated) left of Ksp, amber (precipitate) right of Ksp
    ctx.fillStyle = 'rgba(52,211,153,0.35)';
    ctx.fillRect(gx0, gy - 8, kX - gx0, 16);
    ctx.fillStyle = 'rgba(245,158,11,0.4)';
    ctx.fillRect(kX, gy - 8, gx1 - kX, 16);
    ctx.strokeStyle = '#6ddaff';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(kX, gy - 16); ctx.lineTo(kX, gy + 16); ctx.stroke();

    // Q pointer
    ctx.fillStyle = pillColor;
    ctx.beginPath();
    ctx.moveTo(qX, gy - 10);
    ctx.lineTo(qX - 7, gy - 22);
    ctx.lineTo(qX + 7, gy - 22);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.font = '700 11px system-ui, sans-serif';
    ctx.fillStyle = pillColor;
    ctx.fillText(`Q (${num(m.logQ, 1)})`, Math.min(gx1 - 24, Math.max(gx0 + 24, qX)), gy - 26);
    ctx.fillStyle = '#6ddaff';
    ctx.fillText(`Ksp (${num(m.logKsp, 1)})`, Math.min(gx1 - 28, Math.max(gx0 + 28, kX)), gy + 29);

    // Common-ion solubility comparison card
    const cy = by + bh * 0.56;
    const ch = bh * 0.44;
    ctx.fillStyle = '#132840';
    ctx.beginPath(); ctx.roundRect(rx, cy, rw, ch, 10); ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#9db7d5';
    ctx.font = `700 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.fillText(T('Common-ion solubility s', 'Kelarutan ion senama s'), rx + 10, cy + 18);
    ctx.fillStyle = '#e4efff';
    ctx.font = `600 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.fillText(`${T('Pure water', 'Air murni')}: ${sci(m.sPure)} M`, rx + 10, cy + 40, rw - 16);
    ctx.fillStyle = '#65e7b1';
    ctx.fillText(`${T('With', 'Dengan')} ${num(m.cCommon, 3)} M ${salt.anion}: ${sci(m.sCommon)} M`, rx + 10, cy + 60, rw - 16);
    if (m.cCommon > 0) {
      ctx.fillStyle = '#ffd479';
      ctx.font = `600 ${compact ? 10.5 : 11.5}px system-ui, sans-serif`;
      ctx.fillText(`${T('Lowered by', 'Turun')} ${num(m.suppression, 0)}×`, rx + 10, cy + 78, rw - 16);
    }
    ctx.restore();

    const lines = [
      [`Q = ${sci(m.Q)}   |   Ksp(${salt.formula}) = ${sci(salt.ksp)}   (${statusText})`, pillColor],
      [`[${salt.cation}] = ${sci(m.cCat)} M   ·   [${salt.anion}] = ${sci(m.cAn)} M`, '#e4efff'],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });

    cv.canvas.setAttribute(
      'aria-label',
      `${tr(salt.name)}: Q = ${sci(m.Q)}, Ksp = ${sci(salt.ksp)}. ${statusText}`,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (!paused && !clock.reduceMotion) {
      phase += dt;
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  paused = clock.reduceMotion;
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
