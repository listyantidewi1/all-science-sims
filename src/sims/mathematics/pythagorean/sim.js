import { createCanvas, loop } from '../../../lib/canvas.js';
import { scrollBeside } from '../../../lib/handle.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 1 });
  cv.canvas.setAttribute('role', 'img');

  // Triangle vertices: A (right angle), B, C
  // We place A at the bottom-left, B horizontally to the right, C vertically up.
  // a = AC (vertical), b = AB (horizontal), c = BC (hypotenuse)
  const params = {
    a: 4,   // vertical leg
    b: 3,   // horizontal leg
  };
  let drag = null; // 'B' (horizontal extent) | 'C' (vertical extent)

  const MAX_SCALE = 30, MAX_LEG = 16;
  let dragScale = null; // scale frozen during a drag so the handle stays under the pointer
  function center() { return { x: cv.width * 0.45, y: cv.height * 0.55 }; }
  // Pixels per unit: shrink the drawing (never the numbers) so the triangle and all three
  // outward squares fit the stage. They extend a left of A, b below A, and a+b right of / above A.
  function scale() {
    if (dragScale != null) return dragScale;
    const o = center(), a = params.a, b = params.b, m = 24;
    return Math.min(MAX_SCALE, (o.x - m) / a, (cv.height - o.y - m) / b, (cv.width - o.x - m) / (a + b), (o.y - m) / (a + b));
  }

  function points() {
    const o = center(), s = scale();
    return {
      A: { x: o.x, y: o.y },
      B: { x: o.x + params.b * s, y: o.y },
      C: { x: o.x, y: o.y - params.a * s },
    };
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const p = points();
    const SCALE = scale();
    const a = params.a, b = params.b, c = Math.hypot(a, b);
    const aPx = a * SCALE, bPx = b * SCALE, cPx = c * SCALE;

    // Square on side b (below the horizontal leg)
    ctx.fillStyle = 'rgba(14,165,233,0.35)';
    ctx.fillRect(p.A.x, p.A.y, bPx, bPx);
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 2;
    ctx.strokeRect(p.A.x, p.A.y, bPx, bPx);

    // Square on side a (left of vertical leg)
    ctx.fillStyle = 'rgba(236,72,153,0.35)';
    ctx.fillRect(p.A.x - aPx, p.C.y, aPx, aPx);
    ctx.strokeStyle = '#ec4899';
    ctx.strokeRect(p.A.x - aPx, p.C.y, aPx, aPx);

    // Square on hypotenuse — rotated; local +y (after rotate) points away from A, so the square sits outside
    const hypAngle = Math.atan2(p.C.y - p.B.y, p.C.x - p.B.x);
    ctx.save();
    ctx.translate(p.B.x, p.B.y);
    ctx.rotate(hypAngle);
    ctx.fillStyle = 'rgba(16,185,129,0.35)';
    ctx.fillRect(0, 0, cPx, cPx);
    ctx.strokeStyle = '#10b981';
    ctx.strokeRect(0, 0, cPx, cPx);
    ctx.restore();

    // Triangle on top
    ctx.fillStyle = 'rgba(251,191,36,0.45)';
    ctx.beginPath();
    ctx.moveTo(p.A.x, p.A.y); ctx.lineTo(p.B.x, p.B.y); ctx.lineTo(p.C.x, p.C.y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Right angle marker
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(p.A.x, p.A.y - 12, 12, 12);
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(p.A.x + 2, p.A.y - 10, 8, 8);

    // Drag handles on B and C
    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(p.B.x, p.B.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(p.C.x, p.C.y, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath(); ctx.arc(p.B.x, p.B.y, 8, 0, Math.PI * 2); ctx.stroke();

    // Labels
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`a = ${num(a, 2)}`, p.A.x - aPx / 2 - 14, p.C.y + aPx / 2);
    ctx.fillText(`b = ${num(b, 2)}`, p.A.x + bPx / 2 - 20, p.A.y + bPx / 2 + 6);
    ctx.fillText(`c = ${num(c, 2)}`, (p.B.x + p.C.x) / 2 + 10, (p.B.y + p.C.y) / 2);

    // Equation
    cv.readout(8, 8, Math.min(W - 16, 320), 46);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText('a² + b² = c²', 16, 28);
    ctx.font = '12px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`${num(a * a, 2)} + ${num(b * b, 2)} = ${num(c * c, 2)} ✓`, 16, 46);

    ctx.fillStyle = 'rgba(180,192,210,0.8)';
    ctx.font = '11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(
      T('Drag the red dots at B (right) and C (top), or use the sliders', 'Seret titik merah di B (kanan) dan C (atas), atau gunakan slider'),
      12,
      H - 12,
    );
    cv.canvas.setAttribute(
      'aria-label',
      `${T('Right triangle', 'Segitiga siku-siku')} a = ${num(a, 2)}, b = ${num(b, 2)}, c = ${num(c, 2)}, a² + b² = ${num(c * c, 2)}`,
    );
  }

  // controls (sliders synced with drag handles for keyboard & mobile precision)
  const aS = slider({
    label: { en: 'Vertical leg a', id: 'Sisi tegak a' },
    key: 'a',
    min: 0.5, max: MAX_LEG, step: 0.1, value: params.a,
    format: (v) => num(v, 1),
    onInput: (v) => { params.a = v; },
  });
  const bS = slider({
    label: { en: 'Horizontal leg b', id: 'Sisi datar b' },
    key: 'b',
    min: 0.5, max: MAX_LEG, step: 0.1, value: params.b,
    format: (v) => num(v, 1),
    onInput: (v) => { params.b = v; },
  });

  // drag handles
  function localPos(e) {
    const rect = cv.canvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * cv.width / rect.width, y: (e.clientY - rect.top) * cv.height / rect.height };
  }
  cv.canvas.style.cursor = 'pointer';
  scrollBeside(cv.canvas, () => drag); // a finger beside the handles scrolls the page
  const onDown = (e) => {
    const pos = localPos(e);
    const p = points();
    if (Math.hypot(pos.x - p.B.x, pos.y - p.B.y) < 18) drag = 'B';
    else if (Math.hypot(pos.x - p.C.x, pos.y - p.C.y) < 18) drag = 'C';
    if (drag) dragScale = scale();
  };
  const onMove = (e) => {
    if (!drag) return;
    const pos = localPos(e);
    const o = center();
    const s = scale();
    if (drag === 'B') {
      params.b = Math.round(Math.max(0.5, Math.min(MAX_LEG, (pos.x - o.x) / s)) * 10) / 10;
      bS.value = params.b;
    } else if (drag === 'C') {
      params.a = Math.round(Math.max(0.5, Math.min(MAX_LEG, (o.y - pos.y) / s)) * 10) / 10;
      aS.value = params.a;
    }
  };
  const onUp = () => { drag = null; dragScale = null; };
  cv.canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  const presets = [
    [{ en: '3-4-5', id: '3-4-5' }, 4, 3],
    [{ en: '5-12-13', id: '5-12-13' }, 12, 5],
    [{ en: '8-15-17', id: '8-15-17' }, 15, 8],
    [{ en: 'Isosceles', id: 'Sama kaki' }, 4, 4],
  ].map(([name, a, b]) => button({
    label: name,
    onClick: () => {
      params.a = a;
      params.b = b;
      aS.value = a;
      bS.value = b;
    },
  }));
  ctrlPanel.append(aS.el, bS.el, row(...presets));

  // Lab — verify a² + b² = c² across integer triples and non-integer triangles.
  const lab = labPanel({
    title: {
      en: 'Pythagorean theorem lab — compare square areas',
      id: 'Lab Teorema Pythagoras — bandingkan luas persegi',
    },
    filename: 'pythagorean-lab.csv',
    columns: [
      { key: 'a',   label: { en: 'a', id: 'a' },           format: (v) => num(v, 2) },
      { key: 'b',   label: { en: 'b', id: 'b' },           format: (v) => num(v, 2) },
      { key: 'c',   label: { en: 'c', id: 'c' },           format: (v) => num(v, 2) },
      { key: 'a2',  label: { en: 'a²', id: 'a²' },         format: (v) => num(v, 2) },
      { key: 'b2',  label: { en: 'b²', id: 'b²' },         format: (v) => num(v, 2) },
      { key: 'sum', label: { en: 'a²+b²', id: 'a²+b²' },   format: (v) => num(v, 2) },
      { key: 'c2',  label: { en: 'c²', id: 'c²' },         format: (v) => num(v, 2) },
    ],
    procedure: [
      {
        en: 'Click 3-4-5 and Record. Confirm that the areas 16 + 9 equal 25, while a + b = 7 is strictly larger than c = 5.',
        id: 'Tekan 3-4-5 lalu Catat. Pastikan luas 16 + 9 sama dengan 25, sedangkan a + b = 7 lebih besar daripada c = 5.',
      },
      {
        en: 'Double both legs using the sliders (a = 8, b = 6) and Record. Does the hypotenuse double too?',
        id: 'Gandakan kedua sisi siku dengan slider (a = 8, b = 6) lalu Catat. Apakah sisi miringnya juga menjadi dua kali lipat?',
      },
      {
        en: 'Click 5-12-13 and 8-15-17, recording each Pythagorean triple.',
        id: 'Tekan 5-12-13 dan 8-15-17, lalu catat masing-masing tripel Pythagoras.',
      },
      {
        en: 'Click Isosceles (a = 4, b = 4) and Record. Explain why c ≈ 5.66 is not a whole number.',
        id: 'Tekan Sama kaki (a = 4, b = 4) lalu Catat. Jelaskan mengapa c ≈ 5,66 bukan bilangan bulat.',
      },
    ],
    predict: {
      en: 'If a right triangle has legs a = 6 and b = 8, what will the areas of the three squares be, and how long is the hypotenuse c?',
      id: 'Jika segitiga siku-siku memiliki kaki a = 6 dan b = 8, berapa luas ketiga perseginya, dan berapa panjang sisi miring c?',
    },
    conclude: {
      en: 'Using your table, explain why a + b is never equal to c for a right triangle, even though a² + b² always equals c².',
      id: 'Berdasarkan tabelmu, jelaskan mengapa a + b tidak pernah sama dengan c pada segitiga siku-siku, meskipun a² + b² selalu sama dengan c².',
    },
    source: () => {
      const a = params.a, b = params.b, c = Math.hypot(a, b);
      const a2 = a * a, b2 = b * b, c2 = c * c;
      return { a, b, c, a2, b2, sum: a2 + b2, c2 };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => draw());
  animator.start();
  return () => {
    animator.stop();
    cv.canvas.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    cv.destroy();
  };
}
