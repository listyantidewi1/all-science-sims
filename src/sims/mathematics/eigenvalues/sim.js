import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { PRESETS, analyzeMatrix } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.84 : 1.44) });
  cv.canvas.setAttribute('role', 'img');

  const state = { preset: 'saddle', a: 1.5, b: 1, c: 1, d: 1.5, theta: 25 };
  let dirty = true;
  let lastResize = -1;

  const presetSel = select({
    label: { en: 'Matrix preset', id: 'Preset matriks' },
    key: 'preset',
    value: state.preset,
    options: Object.entries(PRESETS).map(([k, p]) => ({ value: k, label: p.name })),
    onChange: (k) => {
      state.preset = k;
      const p = PRESETS[k];
      state.a = p.a; state.b = p.b; state.c = p.c; state.d = p.d;
      sA.value = p.a; sB.value = p.b; sC.value = p.c; sD.value = p.d;
      dirty = true;
    },
  });

  const mkS = (key, label) => slider({
    label, key, min: -3, max: 3, step: 0.25, value: state[key],
    format: (v) => num(v, 2),
    onInput: (v) => { state[key] = v; dirty = true; },
  });
  const sA = mkS('a', { en: 'a (row 1, col 1)', id: 'a (baris 1, kolom 1)' });
  const sB = mkS('b', { en: 'b (row 1, col 2)', id: 'b (baris 1, kolom 2)' });
  const sC = mkS('c', { en: 'c (row 2, col 1)', id: 'c (baris 2, kolom 1)' });
  const sD = mkS('d', { en: 'd (row 2, col 2)', id: 'd (baris 2, kolom 2)' });
  const sTh = slider({
    label: { en: 'Input vector angle θ (°)', id: 'Sudut vektor masukan θ (°)' },
    key: 'theta', min: 0, max: 360, step: 1, value: state.theta,
    format: (v) => `${num(v, 0)}°`,
    onInput: (v) => { state.theta = v; dirty = true; },
  });

  let snapIdx = 0;
  const snapBtn = button({
    label: { en: 'Snap v to eigenvector', id: 'Arahkan v ke vektor eigen' },
    primary: true,
    onClick: () => {
      const m = analyzeMatrix(state.a, state.b, state.c, state.d, state.theta);
      if (!m.pairs.length) return;
      const p = m.pairs[snapIdx % m.pairs.length];
      snapIdx++;
      state.theta = Math.round(p.deg);
      sTh.value = state.theta;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Drag the blue tip of v directly on the plot (or slide θ) until the orange arrow Av lines up exactly with v. That alignment marks an eigenvector, and the stretch factor is its eigenvalue λ.',
    'Seret ujung biru vektor v langsung di grafik (atau geser θ) hingga panah jingga Av segaris tepat dengan v. Arah segaris itu adalah vektor eigen, dan faktor perpanjangannya adalah nilai eigen λ.',
  );

  const lab = labPanel({
    title: { en: 'Hunting for Eigenvectors', id: 'Mencari Vektor & Nilai Eigen' },
    filename: 'eigenvalues-lab.csv',
    predict: {
      en: 'A 90° rotation turns every arrow by 90°. Can any nonzero vector stay on its own line after a 90° rotation?',
      id: 'Rotasi 90° memutar setiap panah sebesar 90°. Adakah vektor tak nol yang tetap berada di garis arahnya sendiri setelah diputar 90°?',
    },
    procedure: [
      { en: 'Choose Symmetric stretch [[1.5, 1], [1, 1.5]]. Drag v until Av aligns (45° and 135°). Record each aligned vector.', id: 'Pilih Regangan simetris [[1,5, 1], [1, 1,5]]. Seret v sampai Av segaris (45° dan 135°). Catat tiap arah segaris.' },
      { en: 'Switch to Horizontal shear [[1, 1], [0, 1]]. How many distinct eigenspace lines exist? Record one row.', id: 'Pindah ke Geseran horizontal [[1, 1], [0, 1]]. Ada berapa garis ruang eigen berbeda? Catat satu baris.' },
      { en: 'Switch to 90° rotation [[0, −1], [1, 0]]. Check the discriminant Δ = tr² − 4 det and Record.', id: 'Pindah ke Rotasi 90° [[0, −1], [1, 0]]. Periksa diskriminan Δ = tr² − 4 det lalu Catat.' },
    ],
    conclude: {
      en: 'Verify on your recorded rows that λ₁ + λ₂ equals the trace (a + d) and λ₁ · λ₂ equals the determinant (ad − bc).',
      id: 'Periksa pada tabelmu bahwa λ₁ + λ₂ sama dengan trace (a + d) dan λ₁ · λ₂ sama dengan determinan (ad − bc).',
    },
    columns: [
      { key: 'matrix', label: { en: 'Matrix', id: 'Matriks' } },
      { key: 'tr', label: { en: 'tr(A)', id: 'tr(A)' }, format: (v) => num(v, 2) },
      { key: 'det', label: { en: 'det(A)', id: 'det(A)' }, format: (v) => num(v, 2) },
      { key: 'kind', label: { en: 'Eigenvalues', id: 'Nilai eigen' } },
      { key: 'theta', label: { en: 'θ (°)', id: 'θ (°)' }, format: (v) => num(v, 0) },
      { key: 'rayleigh', label: { en: 'v·Av', id: 'v·Av' }, format: (v) => num(v, 2) },
    ],
    source: () => {
      const m = analyzeMatrix(state.a, state.b, state.c, state.d, state.theta);
      const kindTxt = m.kind === 'complex'
        ? `${num(m.realPart, 2)} ± ${num(m.imagPart, 2)}i`
        : m.pairs.map((p) => num(p.lam, 2)).join(', ');
      return {
        matrix: `[${num(m.a, 1)},${num(m.b, 1)}; ${num(m.c, 1)},${num(m.d, 1)}]`,
        tr: Number(m.tr.toFixed(2)),
        det: Number(m.det.toFixed(2)),
        kind: kindTxt,
        theta: Math.round(m.theta),
        rayleigh: Number(m.rayleigh.toFixed(2)),
      };
    },
  });

  ctrlPanel.append(presetSel.el, sA.el, sB.el, sC.el, sD.el, sTh.el, row(snapBtn), note, lab.el);

  function plotGeom() {
    const W = cv.width, H = cv.height;
    const narrow = W < 460;
    const gw = narrow ? W : W * 0.62;
    const gh = narrow ? H * 0.64 : H;
    const cx = gw / 2;
    const cy = gh / 2;
    const scale = Math.min(gw, gh) * 0.145;
    return { narrow, gw, gh, cx, cy, scale };
  }

  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x, y) {
      const { cx, cy, scale } = plotGeom();
      const m = analyzeMatrix(state.a, state.b, state.c, state.d, state.theta);
      const tx = cx + m.v[0] * scale;
      const ty = cy - m.v[1] * scale;
      return Math.hypot(x - tx, y - ty) < 28 ? 'vec' : null;
    },
    onDrag(id, x, y) {
      const { cx, cy } = plotGeom();
      const ang = (Math.atan2(-(y - cy), x - cx) * 180 / Math.PI + 360) % 360;
      state.theta = Math.round(ang);
      sTh.value = state.theta;
      dirty = true;
    },
    handles: () => {
      const { cx, cy, scale } = plotGeom();
      const m = analyzeMatrix(state.a, state.b, state.c, state.d, state.theta);
      return [{ id: 'vec', x: cx + m.v[0] * scale, y: cy - m.v[1] * scale, label: T('Rotate input vector v', 'Putar vektor masukan v') }];
    },
    keyStep: 6,
  });

  function drawArrow(ctx, x0, y0, x1, y1, color, lw = 2.8) {
    const len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 1) return;
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const hd = Math.min(11, len * 0.35);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - hd * Math.cos(ang - 0.42), y1 - hd * Math.sin(ang - 0.42));
    ctx.lineTo(x1 - hd * Math.cos(ang + 0.42), y1 - hd * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = analyzeMatrix(state.a, state.b, state.c, state.d, state.theta);
    const { narrow, gw, gh, cx, cy, scale } = plotGeom();
    const X = (x) => cx + x * scale;
    const Y = (y) => cy - y * scale;

    ctx.fillStyle = '#091322';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, gw, gh);
    ctx.clip();

    // Base grid
    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let k = -4; k <= 4; k++) {
      ctx.beginPath(); ctx.moveTo(X(k), 0); ctx.lineTo(X(k), gh); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, Y(k)); ctx.lineTo(gw, Y(k)); ctx.stroke();
    }
    // Axes
    ctx.strokeStyle = 'rgba(148,163,184,0.4)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(gw, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, gh); ctx.stroke();

    // Unit circle & transformed ellipse
    ctx.strokeStyle = 'rgba(109,218,255,0.35)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, scale, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(255,212,121,0.38)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let i = 0; i <= 72; i++) {
      const ang = (i / 72) * Math.PI * 2;
      const ux = Math.cos(ang), uy = Math.sin(ang);
      const tx = m.a * ux + m.b * uy;
      const ty = m.c * ux + m.d * uy;
      if (i === 0) ctx.moveTo(X(tx), Y(ty)); else ctx.lineTo(X(tx), Y(ty));
    }
    ctx.stroke();

    // Eigenspace span lines when real
    const eColors = ['#65e7b1', '#f472b6'];
    if (m.kind !== 'complex' && m.kind !== 'scalar') {
      m.pairs.forEach((p, idx) => {
        ctx.strokeStyle = eColors[idx % 2];
        ctx.globalAlpha = 0.52;
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.moveTo(X(-p.vec[0] * 5), Y(-p.vec[1] * 5));
        ctx.lineTo(X(p.vec[0] * 5), Y(p.vec[1] * 5));
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      });
    }

    // Draw Av and v arrows
    const avCol = m.aligned ? '#65e7b1' : '#ffd479';
    drawArrow(ctx, cx, cy, X(m.Av[0]), Y(m.Av[1]), avCol, 3.2);
    drawArrow(ctx, cx, cy, X(m.v[0]), Y(m.v[1]), '#6ddaff', 3.0);

    // Draggable handle ring on v tip
    ctx.beginPath();
    ctx.arc(X(m.v[0]), Y(m.v[1]), 6.5, 0, Math.PI * 2);
    ctx.fillStyle = '#091322';
    ctx.fill();
    ctx.strokeStyle = '#6ddaff';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Labels for v and Av
    const fs = Math.max(11, Math.min(13, Math.round(W * 0.02)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#6ddaff';
    ctx.textAlign = 'left';
    ctx.fillText('v', X(m.v[0]) + 10, Y(m.v[1]) - 6);
    if (m.lenAv > 0.15) {
      ctx.fillStyle = avCol;
      ctx.fillText(m.aligned ? `Av = ${num(m.rayleigh, 2)}v` : 'Av', X(m.Av[0]) + 10, Y(m.Av[1]) + 12);
    }

    // Alignment status pill at top-left
    const status = m.kind === 'complex'
      ? T('Complex eigenvalues: no real eigenspace', 'Nilai eigen kompleks: tidak ada ruang eigen real')
      : m.aligned
        ? T(`Aligned! Eigenvector with λ ≈ ${num(m.rayleigh, 2)}`, `Segaris! Vektor eigen dengan λ ≈ ${num(m.rayleigh, 2)}`)
        : T(`Angle(v, Av) = ${num(m.lineAngleDeg, 1)}°`, `Sudut(v, Av) = ${num(m.lineAngleDeg, 1)}°`);
    ctx.fillStyle = m.kind === 'complex' ? '#ff93a5' : m.aligned ? '#65e7b1' : '#cbd5e1';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(status, 12, 10);

    ctx.restore();

    // Info card (right on desktop, bottom on mobile)
    const px = narrow ? 10 : gw + 6;
    const py = narrow ? gh + 4 : 12;
    const pw = narrow ? W - 20 : W - gw - 16;
    const ph = narrow ? H - gh - 12 : H - 24;
    ctx.fillStyle = 'rgba(15,28,48,0.88)';
    ctx.strokeStyle = 'rgba(109,218,255,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 10);
    ctx.fill();
    ctx.stroke();

    const rfs = Math.max(11, Math.min(13, Math.round(W * 0.019)));
    let ry = py + 12;
    const lh = rfs * 1.48;
    const put = (txt, col = '#e4efff', bold = false) => {
      if (ry > py + ph - rfs) return;
      ctx.font = `${bold ? '700 ' : '500 '}${rfs}px ${FONT}`;
      ctx.fillStyle = col;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(txt, px + 10, ry);
      ry += lh;
    };

    put(`A = [${num(m.a, 2)}, ${num(m.b, 2)}; ${num(m.c, 2)}, ${num(m.d, 2)}]`, '#6ddaff', true);
    put(`tr(A) = ${num(m.tr, 2)}   det(A) = ${num(m.det, 2)}`, '#cbd5e1');
    put(`Δ = tr² − 4·det = ${num(m.disc, 2)}`, '#a5b4fc');
    ry += 3;
    if (m.kind === 'complex') {
      put(T('Complex eigenvalues:', 'Nilai eigen kompleks:'), '#ff93a5', true);
      put(`λ = ${num(m.realPart, 2)} ± ${num(m.imagPart, 2)}i`, '#ff93a5');
    } else if (m.kind === 'scalar') {
      put(T('Scalar matrix: every v is an eigenvector!', 'Matriks skalar: semua v adalah vektor eigen!'), '#65e7b1', true);
      put(`λ = ${num(m.a, 2)}`, '#65e7b1');
    } else if (m.kind === 'repeated') {
      put(T('Repeated real (1D shear eigenspace):', 'Real kembar (ruang eigen 1D):'), '#ffd479', true);
      put(`λ = ${num(m.pairs[0].lam, 2)}  (${num(m.pairs[0].deg, 1)}°)`, '#65e7b1');
    } else {
      put(T('Real eigenvalues & directions:', 'Nilai eigen real & arahnya:'), '#65e7b1', true);
      put(`λ₁ = ${num(m.pairs[0].lam, 2)}  (${num(m.pairs[0].deg, 1)}°)`, '#65e7b1');
      put(`λ₂ = ${num(m.pairs[1].lam, 2)}  (${num(m.pairs[1].deg, 1)}°)`, '#f472b6');
    }

    cv.canvas.setAttribute('aria-label', `${T('Eigenvalues and Eigenvectors', 'Nilai Eigen dan Vektor Eigen')}. ${status}`);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); drag.destroy(); cv.destroy(); };
}
