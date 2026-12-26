import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { solveTriangle } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

const CASE_DESC = {
  sas: { en: 'SAS: Law of Cosines gives unique side c', id: 'SAS: Aturan Kosinus memberi sisi c tunggal' },
  sss: { en: 'SSS: Law of Cosines finds all three angles', id: 'SSS: Aturan Kosinus menentukan ketiga sudut' },
  inequality: { en: 'No triangle: longest side ≥ sum of other two', id: 'Tidak terbentuk segitiga: sisi terpanjang ≥ jumlah dua sisi lain' },
  'obtuse-short': { en: 'SSA (0 triangles): A ≥ 90° requires a > b', id: 'SSA (0 segitiga): A ≥ 90° mensyaratkan a > b' },
  'obtuse-one': { en: 'SSA (1 triangle): A ≥ 90° and a > b', id: 'SSA (1 segitiga): A ≥ 90° dan a > b' },
  'acute-short': { en: 'SSA (0 triangles): a < h = b sin A (too short)', id: 'SSA (0 segitiga): a < h = b sin A (terlalu pendek)' },
  'acute-right': { en: 'SSA (1 right triangle): a = h = b sin A', id: 'SSA (1 segitiga siku-siku): a = h = b sin A' },
  'acute-one': { en: 'SSA (1 triangle): a ≥ b reaches the base once', id: 'SSA (1 segitiga): a ≥ b memotong alas satu kali' },
  'ambiguous-two': { en: 'SSA Ambiguous (2 triangles!): h < a < b', id: 'SSA Ambigu (2 segitiga!): h < a < b' },
};

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.84 : 1.42) });
  cv.canvas.setAttribute('role', 'img');

  const state = { mode: 'ssa', a: 6, b: 8, c: 7, A: 35, C: 60 };
  let dirty = true;
  let lastResize = -1;

  const modeSel = select({
    label: { en: 'Given information (mode)', id: 'Informasi diketahui (mode)' },
    key: 'mode',
    value: state.mode,
    options: [
      { value: 'ssa', label: { en: 'SSA — Law of Sines (Ambiguous Case)', id: 'SSA — Aturan Sinus (Kasus Ambigu)' } },
      { value: 'sas', label: { en: 'SAS — Law of Cosines (two sides + angle)', id: 'SAS — Aturan Kosinus (dua sisi + sudut apit)' } },
      { value: 'sss', label: { en: 'SSS — Law of Cosines (three sides)', id: 'SSS — Aturan Kosinus (tiga sisi)' } },
    ],
    onChange: (v) => { state.mode = v; syncVis(); dirty = true; },
  });

  const sA = slider({
    label: { en: 'Side a (opposite A)', id: 'Sisi a (di depan A)' },
    key: 'a', min: 1, max: 12, step: 0.5, value: state.a,
    format: (v) => num(v, 1),
    onInput: (v) => { state.a = v; dirty = true; },
  });
  const sB = slider({
    label: { en: 'Side b (opposite B)', id: 'Sisi b (di depan B)' },
    key: 'b', min: 1, max: 12, step: 0.5, value: state.b,
    format: (v) => num(v, 1),
    onInput: (v) => { state.b = v; dirty = true; },
  });
  const sC = slider({
    label: { en: 'Side c (opposite C)', id: 'Sisi c (di depan C)' },
    key: 'c', min: 1, max: 12, step: 0.5, value: state.c,
    format: (v) => num(v, 1),
    onInput: (v) => { state.c = v; dirty = true; },
  });
  const sAngA = slider({
    label: { en: 'Angle A (°)', id: 'Sudut A (°)' },
    key: 'angA', min: 15, max: 150, step: 1, value: state.A,
    format: (v) => `${num(v, 0)}°`,
    onInput: (v) => { state.A = v; dirty = true; },
  });
  const sAngC = slider({
    label: { en: 'Included angle C (°)', id: 'Sudut apit C (°)' },
    key: 'angC', min: 15, max: 165, step: 1, value: state.C,
    format: (v) => `${num(v, 0)}°`,
    onInput: (v) => { state.C = v; dirty = true; },
  });

  function syncVis() {
    sC.el.style.display = state.mode === 'sss' ? '' : 'none';
    sAngA.el.style.display = state.mode === 'ssa' ? '' : 'none';
    sAngC.el.style.display = state.mode === 'sas' ? '' : 'none';
  }
  syncVis();

  const applyPreset = (patch) => {
    Object.assign(state, patch);
    modeSel.value = state.mode;
    sA.value = state.a; sB.value = state.b; sC.value = state.c;
    sAngA.value = state.A; sAngC.value = state.C;
    syncVis();
    dirty = true;
  };

  const pAmb = button({ label: { en: '2 Triangles (SSA)', id: '2 Segitiga (SSA)' }, primary: true, onClick: () => applyPreset({ mode: 'ssa', A: 35, b: 8, a: 6 }) });
  const pNone = button({ label: { en: '0 Triangles (a < h)', id: '0 Segitiga (a < h)' }, onClick: () => applyPreset({ mode: 'ssa', A: 40, b: 8, a: 3.5 }) });
  const pPyth = button({ label: { en: 'Right (C = 90°)', id: 'Siku-siku (C = 90°)' }, onClick: () => applyPreset({ mode: 'sas', a: 6, b: 8, C: 90 }) });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Angles are rounded to 0.1° and sides to 0.01 units. Notice how Law of Cosines reduces to Pythagoras (c² = a² + b²) when C = 90°.',
    'Sudut dibulatkan hingga 0,1° dan sisi hingga 0,01 satuan. Perhatikan bahwa Aturan Kosinus menjadi Pythagoras (c² = a² + b²) saat C = 90°.',
  );

  const lab = labPanel({
    title: { en: 'Ambiguous SSA & Law of Cosines Lab', id: 'Lab Kasus Ambigu SSA & Aturan Kosinus' },
    filename: 'law-of-sines-cosines.csv',
    predict: {
      en: 'With A = 30° and adjacent side b = 10, the altitude is h = 10 sin 30° = 5. How many triangles can you build when opposite side a is 4, 5, 7, and 11?',
      id: 'Dengan A = 30° dan sisi samping b = 10, tinggi h = 10 sin 30° = 5. Berapa segitiga yang bisa dibentuk saat sisi depan a bernilai 4, 5, 7, dan 11?',
    },
    procedure: [
      { en: 'In SSA mode, set A = 30° and b = 10. Test a = 4, 5, 7, and 11, pressing Record each time.', id: 'Pada mode SSA, atur A = 30° dan b = 10. Uji a = 4, 5, 7, dan 11, lalu tekan Catat tiap kali.' },
      { en: 'Switch to SAS mode with a = 6, b = 8. Record C = 60°, 90°, and 120° to see how −2ab cos C changes c.', id: 'Pindah ke mode SAS dengan a = 6, b = 8. Catat C = 60°, 90°, dan 120° untuk melihat pengaruh −2ab cos C terhadap c.' },
      { en: 'In any valid triangle, compare a / sin A with 2R in the readout panel.', id: 'Pada segitiga valid mana pun, bandingkan a / sin A dengan 2R di panel bacaan.' },
    ],
    conclude: {
      en: 'State the exact condition on a, h, and b that produces 0, 1, or 2 triangles in acute SSA problems.',
      id: 'Tuliskan syarat tepat antara a, h, dan b yang menghasilkan 0, 1, atau 2 segitiga pada kasus SSA sudut lancip.',
    },
    columns: [
      { key: 'mode', label: { en: 'Mode', id: 'Mode' } },
      { key: 'a', label: { en: 'a', id: 'a' }, format: (v) => num(v, 1) },
      { key: 'b', label: { en: 'b', id: 'b' }, format: (v) => num(v, 1) },
      { key: 'h', label: { en: 'h = b sin A', id: 'h = b sin A' }, format: (v) => num(v, 2) },
      { key: 'count', label: { en: 'Triangles', id: 'Segitiga' }, format: (v) => num(v, 0) },
      { key: 'c1', label: { en: 'c₁', id: 'c₁' }, format: (v) => (v > 0 ? num(v, 2) : '—') },
    ],
    source: () => {
      const res = solveTriangle(state.mode, state);
      const s0 = res.solutions[0];
      return {
        mode: state.mode.toUpperCase(),
        a: state.a,
        b: state.b,
        h: Number((res.h || 0).toFixed(2)),
        count: res.count,
        c1: s0 ? Number(s0.c.toFixed(2)) : 0,
      };
    },
  });

  ctrlPanel.append(modeSel.el, sA.el, sB.el, sC.el, sAngA.el, sAngC.el, row(pAmb, pNone, pPyth), note, lab.el);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const res = solveTriangle(state.mode, state);
    const narrow = W < 460;

    // Background
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0e1e36');
    bg.addColorStop(1, '#081220');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Split geometry area and readout card
    const geoH = narrow ? H * 0.62 : H;
    const geoW = narrow ? W : W * 0.64;
    const pad = Math.max(22, Math.min(geoW, geoH) * 0.11);

    // Compute world bounds cleanly
    let minX = -1, maxX = 10, minY = -1, maxY = 8;
    const take = (x, y) => { minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); };
    if (res.solutions.length) {
      minX = Infinity; maxX = -Infinity; minY = 0; maxY = 0.5;
      for (const s of res.solutions) {
        take(s.verts.A[0], s.verts.A[1]);
        take(s.verts.B[0], s.verts.B[1]);
        take(s.verts.C[0], s.verts.C[1]);
      }
      if (state.mode === 'ssa') {
        take(res.Cpt[0] - state.a * 0.35, 0);
        take(res.Cpt[0] + state.a * 0.35, res.Cpt[1]);
      }
    } else if (state.mode === 'ssa') {
      minX = Math.min(0, res.Cpt[0] - state.a);
      maxX = Math.max(state.b, res.Cpt[0] + state.a);
      minY = Math.min(-0.5, res.Cpt[1] - state.a);
      maxY = Math.max(res.Cpt[1] + 0.5, 2);
    }
    const spanX = Math.max(maxX - minX, 2);
    const spanY = Math.max(maxY - minY, 2);
    const sc = Math.min((geoW - 2 * pad) / spanX, (geoH - 2 * pad - 22) / spanY);
    const ox = pad + ((geoW - 2 * pad) - spanX * sc) / 2 - minX * sc;
    const oy = geoH - pad - ((geoH - 2 * pad - 22) - spanY * sc) / 2 + minY * sc;
    const X = (x) => ox + x * sc;
    const Y = (y) => oy - y * sc;

    // Header badge
    const fs = Math.max(11, Math.min(14, Math.round(W * 0.022)));
    const caseMsg = CASE_DESC[res.caseKey];
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = res.count === 2 ? '#ffd479' : res.valid ? '#65e7b1' : '#ff93a5';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T(caseMsg.en, caseMsg.id), 14, 10);

    // Draw SSA base ray, altitude h, and swinging arc of radius a
    if (state.mode === 'ssa') {
      const [cx, cy] = res.Cpt;
      // Base ray from A along +x
      ctx.strokeStyle = 'rgba(148,163,184,0.45)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(X(Math.min(minX, -0.5)), Y(0));
      ctx.lineTo(X(maxX + 0.8), Y(0));
      ctx.stroke();

      // Altitude h from C straight down to base
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(X(cx), Y(cy));
      ctx.lineTo(X(cx), Y(0));
      ctx.stroke();
      ctx.setLineDash([]);

      // Label h
      ctx.font = `600 ${Math.max(10, fs - 1)}px ${FONT}`;
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`h = ${num(res.h, 2)}`, X(cx) + 5, (Y(cy) + Y(0)) / 2);

      // Swinging circle arc centered at C with radius a
      ctx.strokeStyle = 'rgba(255,212,121,0.48)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.arc(X(cx), Y(cy), state.a * sc, 0.12 * Math.PI, 0.88 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);

      // Always show fixed side b (A to C) even when 0 triangles
      if (!res.valid) {
        ctx.strokeStyle = '#6ddaff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(X(0), Y(0));
        ctx.lineTo(X(cx), Y(cy));
        ctx.stroke();
        // Dangling side a straight down
        ctx.strokeStyle = '#ff93a5';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(X(cx), Y(cy));
        ctx.lineTo(X(cx), Y(cy - state.a));
        ctx.stroke();
        ctx.fillStyle = '#e4efff';
        ctx.font = `700 ${fs}px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.fillText('A', X(0) - 10, Y(0) + 12);
        ctx.fillText('C', X(cx), Y(cy) - 12);
      }
    }

    // Draw impossible SSS bar visual
    if (state.mode === 'sss' && !res.valid) {
      const yMid = geoH * 0.52;
      const tot = Math.max(state.a, state.b, state.c);
      const barW = geoW - 60;
      const unit = barW / (tot + 1);
      const sides = [['a', state.a, '#6ddaff'], ['b', state.b, '#65e7b1'], ['c', state.c, '#ffd479']];
      sides.forEach(([nm, val, col], idx) => {
        const y = yMid - 42 + idx * 36;
        ctx.strokeStyle = col;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(30, y);
        ctx.lineTo(30 + val * unit, y);
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.font = `700 ${fs}px ${FONT}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${nm} = ${num(val, 1)}`, 38 + val * unit, y);
      });
    }

    // Draw solved triangle(s)
    const palette = [
      { fill: 'rgba(109,218,255,0.16)', stroke: '#6ddaff', tag: 'B₁' },
      { fill: 'rgba(255,212,121,0.22)', stroke: '#ffd479', tag: 'B₂' },
    ];
    res.solutions.forEach((sol, idx) => {
      const pal = palette[idx];
      const pA = [X(sol.verts.A[0]), Y(sol.verts.A[1])];
      const pB = [X(sol.verts.B[0]), Y(sol.verts.B[1])];
      const pC = [X(sol.verts.C[0]), Y(sol.verts.C[1])];

      ctx.fillStyle = pal.fill;
      ctx.beginPath();
      ctx.moveTo(pA[0], pA[1]);
      ctx.lineTo(pB[0], pB[1]);
      ctx.lineTo(pC[0], pC[1]);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = idx === 0 ? 2.8 : 2.4;
      ctx.stroke();

      // Vertex points
      for (const [pt, lbl, dx, dy] of [
        [pA, 'A', -12, 12],
        [pB, res.count === 2 ? pal.tag : 'B', 10, 14],
        [pC, 'C', 0, -14],
      ]) {
        ctx.fillStyle = pal.stroke;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 4, 0, Math.PI * 2);
        ctx.fill();
        if (idx === 0 || lbl === pal.tag) {
          ctx.font = `700 ${fs}px ${FONT}`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(lbl, pt[0] + dx, pt[1] + dy);
        }
      }

      // Midpoint side labels for primary triangle
      if (idx === 0) {
        const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
        const mAB = mid(pA, pB);
        const mAC = mid(pA, pC);
        const mBC = mid(pB, pC);
        ctx.font = `600 ${Math.max(10, fs - 1)}px ${FONT}`;
        ctx.fillStyle = '#e4efff';
        ctx.textAlign = 'center';
        ctx.fillText(`c = ${num(sol.c, 2)}`, mAB[0], mAB[1] + 15);
        ctx.fillText(`b = ${num(sol.b, 1)}`, mAC[0] - 18, mAC[1] - 8);
        ctx.fillText(`a = ${num(sol.a, 1)}`, mBC[0] + 18, mBC[1] - 8);
      }
    });

    // Right / Bottom Readout Panel
    const px = narrow ? 10 : geoW + 6;
    const py = narrow ? geoH + 4 : 12;
    const pw = narrow ? W - 20 : W - geoW - 16;
    const ph = narrow ? H - geoH - 12 : H - 24;
    ctx.fillStyle = 'rgba(15,28,48,0.86)';
    ctx.strokeStyle = 'rgba(109,218,255,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 10);
    ctx.fill();
    ctx.stroke();

    const rfs = Math.max(11, Math.min(13, Math.round(W * 0.02)));
    let ry = py + 14;
    const lh = rfs * 1.48;
    const put = (text, col = '#e4efff', bold = false) => {
      if (ry > py + ph - rfs) return;
      ctx.font = `${bold ? '700 ' : '500 '}${rfs}px ${FONT}`;
      ctx.fillStyle = col;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(text, px + 10, ry);
      ry += lh;
    };

    if (!res.valid) {
      put(T('No valid triangle', 'Tidak ada segitiga valid'), '#ff93a5', true);
      if (state.mode === 'ssa') {
        put(`h = b sin A = ${num(res.h, 2)}`, '#cbd5e1');
        put(`a = ${num(state.a, 1)} < h`, '#ffd479');
      } else {
        put(T('Check: a + b > c, a + c > b, b + c > a', 'Cek: a + b > c, a + c > b, b + c > a'), '#cbd5e1');
      }
    } else {
      const s1 = res.solutions[0];
      put(res.count === 2 ? T('Triangle 1 (acute B₁)', 'Segitiga 1 (B₁ lancip)') : T('Solved Triangle', 'Hasil Segitiga'), '#6ddaff', true);
      put(`a=${num(s1.a, 2)}  b=${num(s1.b, 2)}  c=${num(s1.c, 2)}`, '#e4efff');
      put(`A=${num(s1.A, 1)}°  B=${num(s1.B, 1)}°  C=${num(s1.C, 1)}°`, '#65e7b1');
      put(`a/sin A = 2R = ${num(s1.twoR, 2)}`, '#cbd5e1');
      put(`${T('Area', 'Luas')} = ${num(s1.area, 2)}`, '#cbd5e1');

      if (res.count === 2) {
        const s2 = res.solutions[1];
        ry += 4;
        put(T('Triangle 2 (obtuse B₂ = 180° − B₁)', 'Segitiga 2 (B₂ tumpul = 180° − B₁)'), '#ffd479', true);
        put(`c₂ = ${num(s2.c, 2)}  B₂ = ${num(s2.B, 1)}°  C₂ = ${num(s2.C, 1)}°`, '#ffd479');
        put(`${T('Area₂', 'Luas₂')} = ${num(s2.area, 2)}`, '#cbd5e1');
      } else if (state.mode === 'sas') {
        ry += 4;
        put('c² = a² + b² − 2ab cos C', '#a5b4fc', true);
        const term = 2 * state.a * state.b * Math.cos((state.C * Math.PI) / 180);
        put(`−2ab cos C = ${num(-term, 2)}`, '#ffd479');
      }
    }

    cv.canvas.setAttribute('aria-label', `${T('Law of Sines and Cosines', 'Aturan Sinus dan Kosinus')}. ${T(caseMsg.en, caseMsg.id)}`);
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
