import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';

// Approximate visible-spectrum colour for a wavelength in nm (0..1 channels).
function wavelengthToRGB(l) {
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = -(l - 440) / 60; b = 1; }
  else if (l < 490) { g = (l - 440) / 50; b = 1; }
  else if (l < 510) { g = 1; b = -(l - 510) / 20; }
  else if (l < 580) { r = (l - 510) / 70; g = 1; }
  else if (l < 645) { r = 1; g = -(l - 645) / 65; }
  else { r = 1; }
  let f = 1;
  if (l < 420) f = 0.3 + (0.7 * (l - 380)) / 40;
  else if (l > 700) f = 0.3 + (0.7 * (780 - l)) / 80;
  return [r * f, g * f, b * f];
}
const WHITE = [];
for (let l = 400; l <= 700; l += 15) WHITE.push({ l, rgb: wavelengthToRGB(l) });
const WHITE_NORM = WHITE.reduce((acc, w) => [acc[0] + w.rgb[0], acc[1] + w.rgb[1], acc[2] + w.rgb[2]], [0, 0, 0]);

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });
  const T = (en, id) => tr({ en, id });
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const p = {
    d: 0.5,        // mm
    lambda: 550,   // nm
    L: 1.0,        // m
    a: 50,         // μm (slit width)
    white: false,
    envelope: true,
    span: 20,      // mm of screen shown
    fringes: 1,    // fringes between the markers
  };
  const markers = { A: -3, B: 3 }; // mm, for the student to move
  let dirty = true;
  let cache = { W: 0, canvas: null, I: null };

  // ---- physics -------------------------------------------------------
  // Intensity at screen position y (m) for wavelength lam (m): cos² fringes × sinc² envelope.
  function intensity(yM, lamM) {
    const dM = p.d * 1e-3, aM = p.a * 1e-6, L = Math.max(0.01, p.L);
    const alpha = (Math.PI * dM * yM) / (lamM * L);
    const beta = (Math.PI * aM * yM) / (lamM * L);
    const env = Math.abs(beta) < 1e-9 ? 1 : (Math.sin(beta) / beta) ** 2;
    return Math.cos(alpha) ** 2 * env;
  }
  function envelope(yM, lamM) {
    const aM = p.a * 1e-6, L = Math.max(0.01, p.L);
    const beta = (Math.PI * aM * yM) / (lamM * L);
    return Math.abs(beta) < 1e-9 ? 1 : (Math.sin(beta) / beta) ** 2;
  }
  const measuredMM = () => Math.abs(markers.B - markers.A) / p.fringes;

  // screen geometry (CSS px)
  const geo = () => {
    const W = cv.width, H = cv.height;
    const x0 = W * 0.05, x1 = W * 0.95;
    return { W, H, x0, x1, cx: (x0 + x1) / 2, pxPerMm: (x1 - x0) / p.span, stripTop: H * 0.16, stripBot: H * 0.42, graphTop: H * 0.47, graphBot: H * 0.76, rulerY: H * 0.84 };
  };
  const mmToX = (mm) => { const g = geo(); return g.cx + mm * g.pxPerMm; };
  const xToMm = (x) => { const g = geo(); return (x - g.cx) / g.pxPerMm; };

  function rebuild() {
    const g = geo();
    const W = Math.max(1, Math.round(g.x1 - g.x0));
    if (!cache.canvas) cache.canvas = document.createElement('canvas');
    cache.canvas.width = W; cache.canvas.height = 1;
    const octx = cache.canvas.getContext('2d');
    const img = octx.createImageData(W, 1);
    const I = new Float32Array(W);
    const rgb = wavelengthToRGB(p.lambda);
    for (let i = 0; i < W; i++) {
      const yM = ((i + 0.5 - W / 2) / g.pxPerMm) * 1e-3;
      let r, gg, b;
      if (p.white) {
        r = 0; gg = 0; b = 0; let sum = 0;
        for (const w of WHITE) {
          const v = intensity(yM, w.l * 1e-9);
          r += v * w.rgb[0]; gg += v * w.rgb[1]; b += v * w.rgb[2]; sum += v;
        }
        r /= WHITE_NORM[0]; gg /= WHITE_NORM[1]; b /= WHITE_NORM[2];
        I[i] = sum / WHITE.length;
      } else {
        const v = intensity(yM, p.lambda * 1e-9);
        I[i] = v;
        r = v * rgb[0]; gg = v * rgb[1]; b = v * rgb[2];
      }
      // gamma for a more realistic screen appearance
      img.data[i * 4] = Math.round(255 * Math.pow(clamp(r, 0, 1), 0.6));
      img.data[i * 4 + 1] = Math.round(255 * Math.pow(clamp(gg, 0, 1), 0.6));
      img.data[i * 4 + 2] = Math.round(255 * Math.pow(clamp(b, 0, 1), 0.6));
      img.data[i * 4 + 3] = 255;
    }
    octx.putImageData(img, 0, 0);
    cache.W = W; cache.I = I;
    dirty = false;
  }

  // ---- drawing -------------------------------------------------------
  const font = (px, bold = false) => `${bold ? 'bold ' : ''}${Math.max(10, Math.round(px))}px system-ui, -apple-system, Roboto, sans-serif`;

  function draw() {
    const ctx = cv.ctx;
    const g = geo();
    const { W, H, x0, x1 } = g;
    if (W < 10 || H < 10) return;
    if (dirty || cache.W !== Math.round(x1 - x0)) rebuild();
    const fs = H * 0.033;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // readouts
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e2e8f0'; ctx.font = font(fs, true);
    ctx.fillText(T("Young's double slit", 'Celah ganda Young'), W * 0.03, H * 0.065);
    ctx.font = font(fs * 0.9); ctx.fillStyle = '#94a3b8';
    const narrow = W < 560;
    const lamTxt = p.white ? (narrow ? T('white', 'putih') : T('white light 400–700 nm', 'cahaya putih 400–700 nm')) : `λ = ${p.lambda} nm`;
    const sep = narrow ? '  ' : '    ';
    ctx.fillText(`d = ${num(p.d, 2)} mm${sep}${lamTxt}${sep}L = ${num(p.L, 2)} m` + (narrow ? '' : `${sep}a = ${p.a} μm`), W * 0.03, H * 0.115);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#60a5fa'; ctx.font = font(fs * 0.9);
    const meas = measuredMM();
    ctx.fillText(narrow ? `|B − A|/${p.fringes} = ${num(meas, 2)} mm` : T(`markers: |B − A| / ${p.fringes} = ${num(meas, 2)} mm`, `penanda: |B − A| / ${p.fringes} = ${num(meas, 2)} mm`), W * 0.97, H * 0.115);
    ctx.textAlign = 'left';

    // screen strip
    ctx.fillStyle = '#000';
    ctx.fillRect(x0, g.stripTop, x1 - x0, g.stripBot - g.stripTop);
    if (cache.canvas) {
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(cache.canvas, 0, 0, cache.W, 1, x0, g.stripTop, x1 - x0, g.stripBot - g.stripTop);
      ctx.imageSmoothingEnabled = true;
    }
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1;
    ctx.strokeRect(x0, g.stripTop, x1 - x0, g.stripBot - g.stripTop);
    ctx.fillStyle = '#94a3b8'; ctx.font = font(fs * 0.7);
    ctx.fillText(T('screen', 'layar'), x0 + 4, g.stripTop - 4);

    // intensity graph
    const gh = g.graphBot - g.graphTop;
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, g.graphBot); ctx.lineTo(x1, g.graphBot); ctx.moveTo(g.cx, g.graphTop); ctx.lineTo(g.cx, g.graphBot); ctx.stroke();
    if (p.envelope && !p.white) {
      ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(248,113,113,0.7)'; ctx.lineWidth = 1.5;
      ctx.beginPath();
      const N = 200;
      for (let i = 0; i <= N; i++) {
        const x = x0 + (i / N) * (x1 - x0);
        const yM = xToMm(x) * 1e-3;
        const e = envelope(yM, p.lambda * 1e-9);
        const y = g.graphBot - e * gh;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke(); ctx.setLineDash([]);
    }
    if (cache.I) {
      const col = p.white ? [1, 1, 1] : wavelengthToRGB(p.lambda);
      ctx.strokeStyle = `rgb(${Math.round(80 + 175 * col[0])},${Math.round(80 + 175 * col[1])},${Math.round(80 + 175 * col[2])})`;
      ctx.lineWidth = Math.max(1.5, W * 0.0025);
      ctx.beginPath();
      for (let i = 0; i < cache.W; i++) {
        const x = x0 + i + 0.5, y = g.graphBot - cache.I[i] * gh;
        i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    ctx.fillStyle = '#94a3b8'; ctx.font = font(fs * 0.7);
    ctx.fillText(p.white ? T('I(y), averaged over colours', 'I(y), rata-rata semua warna') : T('brightness', 'kecerahan'), x0 + 4, g.graphTop + fs * 0.8);

    // ruler
    const ry = g.rulerY;
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x0, ry); ctx.lineTo(x1, ry); ctx.stroke();
    const stepMm = p.span > 30 ? 5 : p.span > 12 ? 2 : p.span > 5 ? 1 : 0.5;
    const half = p.span / 2;
    ctx.font = font(fs * 0.7); ctx.textAlign = 'center'; ctx.fillStyle = '#94a3b8';
    for (let mm = -Math.floor(half / stepMm) * stepMm; mm <= half + 1e-9; mm += stepMm) {
      const x = mmToX(mm);
      ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(x, ry + 8); ctx.stroke();
      ctx.fillText(Math.abs(mm) < 1e-9 ? '0' : num(mm, stepMm < 1 ? 1 : 0), x, ry + fs * 1.3);
    }
    const sub = stepMm / 5;
    for (let mm = -Math.floor(half / sub) * sub; mm <= half + 1e-9; mm += sub) {
      const x = mmToX(mm);
      ctx.beginPath(); ctx.moveTo(x, ry); ctx.lineTo(x, ry + 4); ctx.stroke();
    }
    ctx.textAlign = 'left';
    ctx.fillText('y (mm)', x1 - fs * 2.2, ry - fs * 0.5);

    // markers
    const mr = Math.max(7, W * 0.011);
    for (const id of ['A', 'B']) {
      const x = mmToX(markers[id]);
      const colr = id === 'A' ? '#22d3ee' : '#f472b6';
      ctx.strokeStyle = colr; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x, g.stripTop); ctx.lineTo(x, ry); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = colr;
      ctx.beginPath(); ctx.moveTo(x, ry - 2); ctx.lineTo(x - mr, ry + mr * 1.6); ctx.lineTo(x + mr, ry + mr * 1.6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0b1220'; ctx.font = font(fs * 0.7, true); ctx.textAlign = 'center';
      ctx.fillText(id, x, ry + mr * 1.3);
      ctx.fillStyle = colr; ctx.font = font(fs * 0.7);
      const isLeft = markers[id] < markers[id === 'A' ? 'B' : 'A'] || (markers.A === markers.B && id === 'A');
      ctx.textAlign = isLeft ? 'right' : 'left';
      ctx.fillText(`${num(markers[id], 2)} mm`, x + (isLeft ? mr : -mr), ry + fs * 1.3 + Math.max(fs, 12) * 1.2);
    }
    ctx.textAlign = 'left';
  }

  // ---- interaction ---------------------------------------------------
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const g = geo();
      if (y < g.stripTop || y > g.H) return null;
      const tol = Math.max(12, g.W * 0.015);
      let best = null, bd = tol;
      for (const id of ['A', 'B']) {
        const dx = Math.abs(x - mmToX(markers[id]));
        if (dx < bd) { bd = dx; best = id; }
      }
      return best;
    },
    onDrag(id, x) { markers[id] = clamp(xToMm(x), -p.span / 2, p.span / 2); },
    handles: () => ['A', 'B'].map((id) => ({ id, x: mmToX(markers[id]), y: geo().rulerY, label: T(`Marker ${id} at ${num(markers[id], 2)} mm (drag along the screen)`, `Penanda ${id} di ${num(markers[id], 2)} mm (seret sepanjang layar)`) })),
    cursor: 'default',
    hoverCursor: 'ew-resize',
  });

  // ---- controls ------------------------------------------------------
  const touch = () => { dirty = true; };
  // Slits that touch would be one slit: at least 10 μm of wall stays between them.
  const dS = slider({ label: { en: 'Slit separation d (mm)', id: 'Jarak antarcelah d (mm)' }, key: 'd', min: 0.1, max: 1.0, step: 0.01, value: p.d, format: (v) => v.toFixed(2), onInput: (v) => { p.d = v; const most = Math.floor((v * 1000 - 10) / 5) * 5; if (p.a > most) { p.a = most; aS.value = most; } touch(); } });
  const lamS = slider({ label: { en: 'Wavelength λ (nm)', id: 'Panjang gelombang λ (nm)' }, key: 'lambda', min: 400, max: 700, step: 5, value: p.lambda, format: (v) => v.toFixed(0), onInput: (v) => { p.lambda = v; touch(); } });
  const LS = slider({ label: { en: 'Screen distance L (m)', id: 'Jarak layar L (m)' }, key: 'L', min: 0.5, max: 3.0, step: 0.05, value: p.L, format: (v) => v.toFixed(2), onInput: (v) => { p.L = v; touch(); } });
  const aS = slider({ label: { en: 'Slit width a (μm)', id: 'Lebar celah a (μm)' }, key: 'a', min: 10, max: 200, step: 5, value: p.a, format: (v) => v.toFixed(0), onInput: (v) => { p.a = v; const least = Math.ceil((v + 10) / 10) / 100; if (p.d < least) { p.d = least; dS.value = least; } touch(); } });
  const spanS = slider({ label: { en: 'Screen width shown (mm)', id: 'Lebar layar yang tampak (mm)' }, key: 'span', min: 2, max: 60, step: 1, value: p.span, format: (v) => v.toFixed(0), onInput: (v) => { p.span = v; markers.A = clamp(markers.A, -v / 2, v / 2); markers.B = clamp(markers.B, -v / 2, v / 2); touch(); } });
  const frS = slider({ label: { en: 'Fringe steps between markers', id: 'Jarak pita di antara penanda' }, key: 'fringes', min: 1, max: 10, step: 1, value: p.fringes, format: (v) => v.toFixed(0), onInput: (v) => { p.fringes = v; } });
  const whiteT = toggle({ label: { en: 'White light', id: 'Cahaya putih' }, key: 'white', value: false, onChange: (v) => { p.white = v; touch(); } });
  const envT = toggle({ label: { en: 'Show single-slit envelope', id: 'Tampilkan selubung celah tunggal' }, key: 'envelope', value: true, onChange: (v) => { p.envelope = v; } });
  ctrlPanel.append(dS.el, lamS.el, LS.el, aS.el, spanS.el, frS.el, row(whiteT, envT));

  const lab = labPanel({
    title: { en: 'Measure a wavelength with a ruler', id: 'Ukur panjang gelombang dengan mistar' },
    filename: 'double-slit-fringes.csv',
    predict: { en: 'You move the two slits closer together. Do the bright fringes on the screen move closer together as well?', id: 'Kamu mendekatkan kedua celah. Apakah pita terang di layar juga menjadi lebih rapat?' },
    procedure: [
      { en: 'Set d = 0.50 mm, λ = 550 nm and L = 1.00 m. Put marker A on the bright fringe in the middle and marker B on the 4th bright fringe beside it. Set “Fringe steps between markers” to 4 and record.', id: 'Atur d = 0,50 mm, λ = 550 nm, dan L = 1,00 m. Letakkan penanda A pada pita terang di tengah dan penanda B pada pita terang ke-4 di sampingnya. Atur “Jarak pita di antara penanda” menjadi 4 lalu catat.' },
      { en: 'Measure again with d = 0.25 mm and with d = 1.00 mm. Record both.', id: 'Ukur lagi dengan d = 0,25 mm dan d = 1,00 mm. Catat keduanya.' },
      { en: 'Return to 0.50 mm. Measure at L = 2.00 m, and then at 1.00 m with 450 nm and with 650 nm.', id: 'Kembali ke 0,50 mm. Ukur pada L = 2,00 m, lalu pada 1,00 m dengan 450 nm dan 650 nm.' },
      { en: 'Work out fringe step × d ÷ L for each row, in millimetres. Compare it with the wavelength.', id: 'Hitung jarak pita × d ÷ L untuk setiap baris, dalam milimeter. Bandingkan dengan panjang gelombangnya.' },
    ],
    conclude: { en: 'How would you find the wavelength of an unknown laser with two slits, a wall and a ruler? Why is it better to measure four steps than one?', id: 'Bagaimana caramu menentukan panjang gelombang laser yang tidak dikenal dengan dua celah, dinding, dan mistar? Mengapa lebih baik mengukur empat jarak pita daripada satu?' },
    columns: [
      { key: 'd', label: { en: 'd (mm)', id: 'd (mm)' }, format: (v) => v.toFixed(2) },
      { key: 'lambda', label: 'λ (nm)' },
      { key: 'L', label: 'L (m)', format: (v) => v.toFixed(2) },
      { key: 'span', label: { en: 'A to B (mm)', id: 'A ke B (mm)' }, format: (v) => v.toFixed(2) },
      { key: 'steps', label: { en: 'Fringe steps', id: 'Banyak jarak pita' } },
      { key: 'dy', label: { en: 'One step (mm)', id: 'Satu jarak pita (mm)' }, format: (v) => v.toFixed(2) },
    ],
    graph: { x: 'lambda', y: 'dy' },
    source() {
      if (markers.A === -3 && markers.B === 3) throw new Error(T('Move the markers to the fringes first', 'Pindahkan penanda ke pita dahulu'));
      return { d: p.d, lambda: p.white ? T('white', 'putih') : p.lambda, L: p.L, span: Math.abs(markers.B - markers.A), steps: p.fringes, dy: measuredMM() };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => { draw(); });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
