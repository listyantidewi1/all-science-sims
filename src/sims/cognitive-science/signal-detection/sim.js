import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';

function pdf(x, mu, sigma) {
  return Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));
}
function cdf(x, mu, sigma) {
  // approximate
  const z = (x - mu) / sigma;
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const a = [0.319381530, -0.356563782, 1.781477937, -1.821255978, 1.330274429];
  let p = 0;
  let tk = t;
  for (let i = 0; i < 5; i++) { p += a[i] * tk; tk *= t; }
  const phi = pdf(Math.abs(z), 0, 1);
  const c = 1 - phi * p;
  return z >= 0 ? c : 1 - c;
}

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = { dPrime: 1.5, sigma: 1, criterion: 0.5 };

  let chartTop = null, chartROC = null;

  function metrics() {
    const muN = 0, muS = params.dPrime;
    const hit = 1 - cdf(params.criterion, muS, params.sigma);
    const miss = 1 - hit;
    const fa = 1 - cdf(params.criterion, muN, params.sigma);
    const cr = 1 - fa;
    return { hit, miss, fa, cr };
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // On a phone the charts give up some height so the table stays readable.
    const narrow = W < 560;
    const top = narrow ? 18 : 30;
    const chartH = narrow ? H * 0.45 : H * 0.6;

    // Top: distributions
    chartTop = { x: narrow ? 10 : 30, y: top, w: W * 0.6 - 30, h: chartH };
    drawDistributions(ctx, chartTop.x, chartTop.y, chartTop.w, chartTop.h);

    // Right: ROC curve
    const rocX = chartTop.x + chartTop.w + 26;
    chartROC = { x: rocX, y: top, w: W - (narrow ? 10 : 50) - rocX, h: chartH };
    drawROC(ctx, chartROC.x, chartROC.y, chartROC.w, chartROC.h);

    // Bottom: confusion matrix
    if (narrow) drawConfusion(ctx, 10, top + chartH + 32, W - 20, H - top - chartH - 38, true);
    else drawConfusion(ctx, 30, H * 0.65 + 30, W - 60, H * 0.3 - 30, false);
  }

  function drawDistributions(ctx, x, y, w, h) {
    ctx.strokeStyle = 'rgba(120,130,150,0.3)';
    ctx.strokeRect(x, y, w, h);
    const xMin = -3, xMax = Math.max(5.2, 3 + params.dPrime); // the criterion goes up to 5
    const x2 = (v) => x + ((v - xMin) / (xMax - xMin)) * w;
    const yMax = 0.6;
    const y2 = (p) => y + h - (p / yMax) * (h - 16) - 8;

    // Noise
    ctx.fillStyle = 'rgba(14,165,233,0.25)';
    ctx.beginPath();
    ctx.moveTo(x2(xMin), y2(0));
    for (let i = 0; i <= 200; i++) {
      const v = xMin + (i / 200) * (xMax - xMin);
      ctx.lineTo(x2(v), y2(pdf(v, 0, params.sigma)));
    }
    ctx.lineTo(x2(xMax), y2(0));
    ctx.closePath(); ctx.fill();

    // Signal
    ctx.fillStyle = 'rgba(239,68,68,0.25)';
    ctx.beginPath();
    ctx.moveTo(x2(xMin), y2(0));
    for (let i = 0; i <= 200; i++) {
      const v = xMin + (i / 200) * (xMax - xMin);
      ctx.lineTo(x2(v), y2(pdf(v, params.dPrime, params.sigma)));
    }
    ctx.lineTo(x2(xMax), y2(0));
    ctx.closePath(); ctx.fill();

    // Outlines
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const v = xMin + (i / 200) * (xMax - xMin);
      const sx = x2(v), sy = y2(pdf(v, 0, params.sigma));
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const v = xMin + (i / 200) * (xMax - xMin);
      const sx = x2(v), sy = y2(pdf(v, params.dPrime, params.sigma));
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // Criterion line
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x2(params.criterion), y); ctx.lineTo(x2(params.criterion), y + h);
    ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 11px ui-monospace, Menlo, Consolas, monospace';
    const beside = x2(params.criterion) + 4;
    const atEdge = beside + 60 > x + w; // no room on the right: write on the left of the line
    ctx.textAlign = atEdge ? 'right' : 'left';
    ctx.fillText(`β = ${params.criterion.toFixed(2)}`, atEdge ? beside - 8 : beside, y + 14);
    ctx.textAlign = 'left';

    // Labels in the colours of their curves
    ctx.fillStyle = '#0ea5e9';
    ctx.font = 'bold 11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(w > 220 ? 'Noise (no signal)' : 'Noise', x + 8, y - 6);
    ctx.fillStyle = '#ef4444';
    ctx.textAlign = 'right';
    ctx.fillText('Noise + Signal', x + w - 8, y - 6);
    ctx.textAlign = 'left';
  }

  function drawROC(ctx, x, y, w, h) {
    ctx.strokeStyle = 'rgba(120,130,150,0.3)';
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = 'bold 11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText('ROC curve', x + 6, y - 6);
    ctx.fillText('false alarm →', x + w - 70, y + h + 14);
    ctx.save(); ctx.translate(x - 14, y + h / 2 + 30); ctx.rotate(-Math.PI / 2);
    ctx.fillText('hit rate ↑', 0, 0); ctx.restore();

    // ROC: parametric in criterion β
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const beta = -3 + (i / 200) * (3 + params.dPrime + 3);
      const fa = 1 - cdf(beta, 0, params.sigma);
      const hit = 1 - cdf(beta, params.dPrime, params.sigma);
      const sx = x + fa * w;
      const sy = y + h - hit * h;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    // Diagonal
    ctx.strokeStyle = 'rgba(120,130,150,0.5)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x, y + h); ctx.lineTo(x + w, y);
    ctx.stroke();
    ctx.setLineDash([]);

    // Operating point
    const m = metrics();
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(x + m.fa * w, y + h - m.hit * h, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Columns run in the same direction as the evidence axis above: left of the
  // criterion the observer says no, right of it yes. So the YES column holds
  // hits and false alarms, and each row (signal / no signal) adds up to 100%.
  function drawConfusion(ctx, x, y, w, h, narrow) {
    const cellH = h / 2;
    const gutter = narrow ? 56 : 80;
    const cellW = (w - gutter) / 2;
    const startX = x + gutter;
    const m = metrics();
    const rows = [
      ['signal',    [['Miss', '#fbbf24', m.miss], ['Hit', '#10b981', m.hit]]],
      ['no signal', [['Correct rej.', '#0ea5e9', m.cr], ['False alarm', '#ef4444', m.fa]]],
    ];
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = 'bold 11px system-ui, -apple-system, Roboto, sans-serif';
    if (w > 640) ctx.fillText('Confusion matrix (probabilities)', x, y - 6);
    ctx.textAlign = 'center';
    ctx.fillText('respond NO', startX + cellW * 0.5, y - 6);
    ctx.fillText('respond YES', startX + cellW * 1.5, y - 6);
    ctx.textAlign = 'left';

    rows.forEach(([rowLabel, cells], r) => {
      const cy = y + r * cellH;
      ctx.fillStyle = 'rgba(120,130,150,0.85)';
      ctx.font = 'bold 11px system-ui, -apple-system, Roboto, sans-serif';
      ctx.fillText(rowLabel, x, cy + cellH / 2 + 4);
      cells.forEach(([name, color, p], c) => {
        const cx = startX + c * cellW;
        ctx.fillStyle = color + '33';
        ctx.fillRect(cx, cy, cellW, cellH);
        ctx.strokeStyle = color;
        ctx.strokeRect(cx, cy, cellW, cellH);
        ctx.fillStyle = color;
        if (cellH < 50) {   // too low for two lines: name left, number right
          ctx.font = `bold ${narrow ? 10 : 13}px system-ui, -apple-system, Roboto, sans-serif`;
          ctx.fillText(name, cx + 6, cy + cellH / 2 + 4);
          ctx.fillStyle = '#fff';
          ctx.font = `bold ${narrow ? 13 : 18}px ui-monospace, Menlo, Consolas, monospace`;
          ctx.textAlign = 'right';
          ctx.fillText(`${(p * 100).toFixed(1)}%`, cx + cellW - 6, cy + cellH / 2 + 5);
          ctx.textAlign = 'left';
        } else {
          ctx.font = 'bold 13px ui-monospace, Menlo, Consolas, monospace';
          ctx.fillText(name, cx + 8, cy + 18);
          ctx.fillStyle = '#fff';
          ctx.font = 'bold 22px ui-monospace, Menlo, Consolas, monospace';
          ctx.fillText(`${(p * 100).toFixed(1)}%`, cx + 8, cy + cellH - 12);
        }
      });
    });
  }

  // Drag the criterion line
  const drag = dragHandle(cv.canvas, {
    hitTest(sx, sy) {
      if (!chartTop) return null;
      if (sx >= chartTop.x && sx <= chartTop.x + chartTop.w && sy >= chartTop.y && sy <= chartTop.y + chartTop.h) return 'beta';
      return null;
    },
    handles: () => {
      if (!chartTop) return [];
      const xMin = -3, xMax = Math.max(5.2, 3 + params.dPrime); // the criterion goes up to 5
      const x = chartTop.x + ((params.criterion - xMin) / (xMax - xMin)) * chartTop.w;
      return [{ id: 'beta', x: Math.max(chartTop.x, Math.min(chartTop.x + chartTop.w, x)), y: chartTop.y + chartTop.h / 2, label: 'Criterion line (beta)' }];
    },
    onDrag(_id, sx) {
      const xMin = -3, xMax = Math.max(5.2, 3 + params.dPrime); // the criterion goes up to 5
      const u = (sx - chartTop.x) / chartTop.w;
      params.criterion = xMin + u * (xMax - xMin);
      cS.value = params.criterion;
    },
    cursor: 'ew-resize',
    hoverCursor: 'ew-resize',
  });

  // controls
  const dS = slider({ label: 'd′ (sensitivity)', min: 0, max: 4, step: 0.05, value: params.dPrime, format: (v) => v.toFixed(2),
    onInput: (v) => { params.dPrime = v; } });
  const cS = slider({ label: 'Criterion β', min: -3, max: 5, step: 0.05, value: params.criterion, format: (v) => v.toFixed(2),
    onInput: (v) => { params.criterion = v; } });

  ctrlPanel.append(dS.el, cS.el);

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
