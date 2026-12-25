import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const MONO = 'ui-monospace, Menlo, Consolas, monospace';

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const fmt = (v, d = 2) => {
    if (!Number.isFinite(v)) return T('not defined', 'tidak terdefinisi');
    const clean = Math.abs(v) < 0.5 * 10 ** -d ? 0 : Number(v.toFixed(d));
    return num(clean, d).replace('-', '−');
  };

  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });
  cv.canvas.setAttribute('role', 'img');

  const params = { p1: { x: -3, y: -1 }, p2: { x: 3, y: 4 } };
  let chart = null;

  function slope() {
    const dx = params.p2.x - params.p1.x;
    if (Math.abs(dx) < 1e-9) return null;
    return (params.p2.y - params.p1.y) / dx;
  }
  function intercept() {
    const m = slope();
    if (m === null) return null;
    return params.p1.y - m * params.p1.x;
  }

  function updateAria() {
    const m = slope();
    const b = intercept();
    const eq = m !== null && b !== null
      ? `y = ${fmt(m, 2)}x ${b >= 0 ? '+' : '−'} ${fmt(Math.abs(b), 2)}`
      : `x = ${fmt(params.p1.x, 2)}`;
    cv.canvas.setAttribute('aria-label', T(
      `Straight line ${eq} through P1 (${fmt(params.p1.x, 2)}, ${fmt(params.p1.y, 2)}) and P2 (${fmt(params.p2.x, 2)}, ${fmt(params.p2.y, 2)}).`,
      `Garis lurus ${eq} melalui P1 (${fmt(params.p1.x, 2)}; ${fmt(params.p1.y, 2)}) dan P2 (${fmt(params.p2.x, 2)}; ${fmt(params.p2.y, 2)}).`
    ));
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width;
    const H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const padX = 46;
    const padY = 26;
    const w = W - padX - 24;
    const h = H - padY - 40;
    chart = { x: padX, y: padY, w, h };
    ctx.strokeStyle = 'rgba(148,163,184,0.3)';
    ctx.strokeRect(padX, padY, w, h);

    const xMin = -10, xMax = 10, yMin = -7, yMax = 7;
    const x2 = (x) => padX + ((x - xMin) / (xMax - xMin)) * w;
    const y2 = (y) => padY + h - ((y - yMin) / (yMax - yMin)) * h;

    ctx.strokeStyle = 'rgba(148,163,184,0.14)';
    ctx.lineWidth = 1;
    for (let i = xMin; i <= xMax; i++) {
      ctx.beginPath(); ctx.moveTo(x2(i), padY); ctx.lineTo(x2(i), padY + h); ctx.stroke();
    }
    for (let i = yMin; i <= yMax; i++) {
      ctx.beginPath(); ctx.moveTo(padX, y2(i)); ctx.lineTo(padX + w, y2(i)); ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(203,213,225,0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padX, y2(0)); ctx.lineTo(padX + w, y2(0));
    ctx.moveTo(x2(0), padY); ctx.lineTo(x2(0), padY + h);
    ctx.stroke();

    ctx.fillStyle = 'rgba(203,213,225,0.75)';
    ctx.font = `11px ${MONO}`;
    ctx.textAlign = 'center';
    for (let i = xMin; i <= xMax; i += 2) if (i !== 0) ctx.fillText(String(i).replace('-', '−'), x2(i), y2(0) + 14);
    ctx.textAlign = 'right';
    for (let i = yMin; i <= yMax; i += 2) if (i !== 0) ctx.fillText(String(i).replace('-', '−'), x2(0) - 6, y2(i) + 4);
    ctx.textAlign = 'left';

    const m = slope();
    const b = intercept();
    ctx.save();
    ctx.beginPath(); ctx.rect(padX, padY, w, h); ctx.clip();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    if (m === null) {
      ctx.moveTo(x2(params.p1.x), padY); ctx.lineTo(x2(params.p1.x), padY + h);
    } else {
      ctx.moveTo(x2(xMin), y2(m * xMin + b));
      ctx.lineTo(x2(xMax), y2(m * xMax + b));
    }
    ctx.stroke();

    if (m !== null) {
      ctx.strokeStyle = 'rgba(251,191,36,0.75)';
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x2(params.p1.x), y2(params.p1.y));
      ctx.lineTo(x2(params.p2.x), y2(params.p1.y));
      ctx.lineTo(x2(params.p2.x), y2(params.p2.y));
      ctx.stroke();
      ctx.setLineDash([]);
      const dx = params.p2.x - params.p1.x;
      const dy = params.p2.y - params.p1.y;
      ctx.fillStyle = '#fbbf24';
      ctx.font = `700 11px ${MONO}`;
      ctx.fillText(`Δx = ${fmt(dx, 2)}`, (x2(params.p1.x) + x2(params.p2.x)) / 2 - 24, y2(params.p1.y) + 15);
      ctx.fillText(`Δy = ${fmt(dy, 2)}`, x2(params.p2.x) + 8, (y2(params.p1.y) + y2(params.p2.y)) / 2);
    }

    if (b !== null) {
      ctx.fillStyle = '#10b981';
      ctx.beginPath(); ctx.arc(x2(0), y2(b), 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    drawPoint(ctx, x2(params.p1.x), y2(params.p1.y), '#ef4444');
    drawPoint(ctx, x2(params.p2.x), y2(params.p2.y), '#a855f7');
    ctx.restore();

    cv.readout(8, 8, 520, 52);
    ctx.fillStyle = '#fff';
    ctx.font = `700 15px ${MONO}`;
    if (m !== null && b !== null) {
      ctx.fillText(`y = ${fmt(m, 2)}x ${b >= 0 ? '+' : '−'} ${fmt(Math.abs(b), 2)}`, 14, 24);
    } else {
      ctx.fillText(`x = ${fmt(params.p1.x, 2)}  (${T('vertical line', 'garis tegak')})`, 14, 24);
    }
    ctx.font = `12px ${MONO}`;
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`m = Δy/Δx = ${m === null ? T('no slope', 'tidak terdefinisi') : fmt(m, 3)}`, 14, 44);
    ctx.fillStyle = '#34d399';
    ctx.fillText(`b = ${b === null ? T('none', 'tidak ada') : fmt(b, 3)}`, 240, 44);

    const probe = hover.get();
    if (probe) drawCrosshair(ctx, probe, { bounds: chart, color: '#fbbf24', label: probe.label });
  }

  function drawPoint(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(x, y, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  const hover = hoverProbe(cv.canvas, (sx, sy) => {
    if (!chart) return null;
    const { x, y, w, h } = chart;
    if (sx < x || sx > x + w || sy < y || sy > y + h) return null;
    const xv = -10 + ((sx - x) / w) * 20;
    const m = slope(), b = intercept();
    if (m === null) return { x: sx, y: sy, label: [`x = ${fmt(params.p1.x, 2)}`] };
    return { x: sx, y: sy, label: [`x = ${fmt(xv, 2)}`, `y = ${fmt(m * xv + b, 2)}`] };
  });

  const drag = dragHandle(cv.canvas, {
    hitTest(sx, sy) {
      if (!chart) return null;
      const x2 = (xv) => chart.x + ((xv + 10) / 20) * chart.w;
      const y2 = (yv) => chart.y + chart.h - ((yv + 7) / 14) * chart.h;
      if (Math.hypot(sx - x2(params.p1.x), sy - y2(params.p1.y)) < 16) return 'p1';
      if (Math.hypot(sx - x2(params.p2.x), sy - y2(params.p2.y)) < 16) return 'p2';
      return null;
    },
    onDrag(id, sx, sy) {
      const xv = Math.max(-10, Math.min(10, -10 + ((sx - chart.x) / chart.w) * 20));
      const yv = Math.max(-7, Math.min(7, -7 + ((chart.y + chart.h - sy) / chart.h) * 14));
      params[id] = { x: Math.round(xv * 4) / 4, y: Math.round(yv * 4) / 4 };
      updateAria();
    },
    handles: () => {
      if (!chart) return [];
      const x2 = (xv) => chart.x + ((xv + 10) / 20) * chart.w;
      const y2 = (yv) => chart.y + chart.h - ((yv + 7) / 14) * chart.h;
      return [
        { id: 'p1', x: x2(params.p1.x), y: y2(params.p1.y), label: T('Point 1 (red)', 'Titik 1 (merah)') },
        { id: 'p2', x: x2(params.p2.x), y: y2(params.p2.y), label: T('Point 2 (purple)', 'Titik 2 (ungu)') },
      ];
    },
    cursor: 'grab',
    hoverCursor: 'grab',
  });

  function recomputeFromMB(m, b) {
    params.p1 = { x: -3, y: -3 * m + b };
    params.p2 = { x: 3, y: 3 * m + b };
    updateAria();
  }

  const mS = slider({
    label: { en: 'Slope m', id: 'Gradien m' }, key: 'slope-m', min: -5, max: 5, step: 0.05, value: 0.83, format: (v) => v.toFixed(2),
    onInput: (v) => { recomputeFromMB(v, intercept() ?? 0); },
  });
  const bS = slider({
    label: { en: 'y-intercept b', id: 'Titik potong sumbu-y (b)' }, key: 'intercept-b', min: -7, max: 7, step: 0.1, value: 1.5, format: (v) => v.toFixed(2),
    onInput: (v) => { recomputeFromMB(slope() ?? 0, v); },
  });
  const resetB = button({
    label: { en: 'Reset', id: 'Atur ulang' },
    onClick: () => { params.p1 = { x: -3, y: -1 }; params.p2 = { x: 3, y: 4 }; updateAria(); },
  });
  ctrlPanel.append(mS.el, bS.el, row(resetB));

  ctrlPanel.appendChild(labPanel({
    title: { en: 'Linear equations lab: slope and intercept', id: 'Lab persamaan garis: gradien dan titik potong' },
    filename: 'slope-intercept-lab.csv',
    predict: {
      en: 'Keep y-intercept b = 2 and change slope m from +2 to 0 to −2. How will the line tilt in each case, and will the crossing on the y-axis move?',
      id: 'Pertahankan titik potong b = 2 dan ubah gradien m dari +2 ke 0 lalu ke −2. Bagaimana kemiringan garis pada tiap kasus, dan apakah perpotongannya di sumbu-y bergeser?',
    },
    procedure: [
      { en: 'Set b = 2 and m = 2, then press Record. Next set m = 0 and m = −2, recording each.', id: 'Atur b = 2 dan m = 2, lalu tekan Catat. Berikutnya atur m = 0 dan m = −2, catat masing-masing.' },
      { en: 'Keep m = 1 and test b = −3, b = 0 and b = 4, recording each line.', id: 'Pertahankan m = 1 dan uji b = −3, b = 0, dan b = 4, catat tiap garis.' },
      { en: 'Drag the red point and purple point so both have x = 2 (a vertical line) and observe m.', id: 'Seret titik merah dan titik ungu hingga keduanya memiliki x = 2 (garis tegak) lalu amati m.' },
    ],
    columns: [
      { key: 'p1', label: { en: 'Point 1', id: 'Titik 1' } },
      { key: 'p2', label: { en: 'Point 2', id: 'Titik 2' } },
      { key: 'm', label: { en: 'Slope m', id: 'Gradien m' } },
      { key: 'b', label: { en: 'Intercept b', id: 'Titik potong b' } },
    ],
    graph: false,
    sheetRows: 7,
    conclude: {
      en: 'What does m control on a straight line, what does b control, and why can a vertical line not be written as y = mx + b? Support your claim with numbers from your table.',
      id: 'Apa yang diatur m pada garis lurus, apa yang diatur b, dan mengapa garis tegak tidak dapat ditulis sebagai y = mx + b? Dukung jawabanmu dengan angka dari tabelmu.',
    },
    source: () => {
      const m = slope();
      const b = intercept();
      return {
        p1: `(${fmt(params.p1.x, 1)}; ${fmt(params.p1.y, 1)})`,
        p2: `(${fmt(params.p2.x, 1)}; ${fmt(params.p2.y, 1)})`,
        m: m === null ? T('no slope', 'tidak terdefinisi') : fmt(m, 2),
        b: b === null ? T('none', 'tidak ada') : fmt(b, 2),
      };
    },
  }).el);

  updateAria();
  const animator = loop(() => {
    const m = slope(), b = intercept();
    if (m !== null) { mS.value = Math.max(-5, Math.min(5, m)); bS.value = Math.max(-7, Math.min(7, b)); }
    draw();
  });
  animator.start();
  return () => { animator.stop(); hover.destroy(); drag.destroy(); cv.destroy(); };
}
