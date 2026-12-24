import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = {
    N1: 100,
    N2: 200,
    V1peak: 120,
    R_load: 100,
    freq: 60,
  };

  function v2() { return params.V1peak * params.N2 / params.N1; }
  function i2() { return v2() / params.R_load; }
  function i1() { return i2() * params.N2 / params.N1; }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Everything is drawn in units of u, so the whole circuit fits on every screen.
    const u = Math.min(W / 620, H / 330), cx = W / 2, cy = H / 2 - 8 * u;
    const coreW = 240 * u, coreH = 240 * u, leg = 42 * u;
    ctx.fillStyle = '#475569';
    ctx.fillRect(cx - coreW / 2, cy - coreH / 2, coreW, coreH);
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(cx - coreW / 2 + leg, cy - coreH / 2 + leg, coreW - 2 * leg, coreH - 2 * leg);
    ctx.strokeStyle = 'rgba(11,18,32,0.35)'; // the core is a stack of thin iron sheets
    ctx.lineWidth = 1;
    for (let k = 1; k < 4; k++) {
      const d = (leg * k) / 4;
      ctx.strokeRect(cx - coreW / 2 + d, cy - coreH / 2 + d, coreW - 2 * d, coreH - 2 * d);
    }

    // Both windings are drawn to the same scale: one drawn turn stands for `per` real turns.
    const per = Math.max(10, Math.max(params.N1, params.N2) / 20);
    const one = winding(ctx, u, cx - coreW / 2, cy, leg, params.N1 / per, '#0ea5e9', -1);
    const two = winding(ctx, u, cx + coreW / 2 - leg, cy, leg, params.N2 / per, '#10b981', 1);

    const phase = Math.sin(2 * Math.PI * params.freq * (Date.now() / 1000) / 60); // slowed down, to be seen
    const sx = cx - 255 * u, rx = cx + 255 * u;
    const wire = (color, ...points) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(1.5, 2.5 * u);
      ctx.beginPath();
      points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    };
    // Primary side: AC source
    wire('#0ea5e9', [one.x, one.top], [sx, one.top], [sx, cy - 24 * u]);
    wire('#0ea5e9', [one.x, one.bottom], [sx, one.bottom], [sx, cy + 24 * u]);
    ctx.strokeStyle = '#fbbf24';
    ctx.beginPath(); ctx.arc(sx, cy, 24 * u, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); // the sign for alternating current
    for (let k = 0; k <= 20; k++) {
      const x = sx + (k / 20 - 0.5) * 26 * u, y = cy - Math.sin((k / 20) * Math.PI * 2) * 7 * u;
      if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
    }
    ctx.stroke();
    // Secondary side: load resistor
    wire('#10b981', [two.x, two.top], [rx, two.top], [rx, cy - 26 * u]);
    wire('#10b981', [two.x, two.bottom], [rx, two.bottom], [rx, cy + 26 * u]);
    wire('#cbd5e1', [rx, cy - 26 * u], ...[-20, -12, -4, 4, 12, 20].map((y, i) => [rx + (i % 2 ? 10 : -10) * u, cy + y * u]), [rx, cy + 26 * u]);

    ctx.font = 'bold 12px ui-monospace, Menlo, Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`V₁ = ${params.V1peak} V`, sx - 24 * u, one.top - 9);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`R = ${params.R_load} Ω`, rx - 16 * u, cy + 4);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`N₁ = ${params.N1}`, cx - coreW / 2 + leg / 2, cy + coreH / 2 + 18);
    ctx.fillStyle = '#10b981';
    ctx.fillText(`N₂ = ${params.N2}`, cx + coreW / 2 - leg / 2, cy + coreH / 2 + 18);
    ctx.textAlign = 'left';

    // The current turns round again and again: arrows that grow, shrink and point the other way.
    function arrow(x, y, color) {
      const size = 9 * u * (0.4 + Math.abs(phase) * 0.6), dir = phase >= 0 ? 1 : -1;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x + size * dir, y);
      ctx.lineTo(x - size * dir, y - size);
      ctx.lineTo(x - size * dir, y + size);
      ctx.closePath();
      ctx.fill();
    }
    arrow((sx + one.x) / 2, one.top, '#0ea5e9');
    arrow((rx + two.x) / 2, two.top, '#10b981');

    // Header readout
    const ratio = params.N2 / params.N1;
    cv.readout(8, 8, 320, 90);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`Turns ratio N₂/N₁ = ${params.N2}/${params.N1} = ${ratio.toFixed(2)}`, 16, 28);
    ctx.fillStyle = ratio > 1 ? '#10b981' : ratio < 1 ? '#ef4444' : '#fbbf24';
    ctx.font = '12px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`${ratio > 1 ? 'STEP-UP' : ratio < 1 ? 'STEP-DOWN' : 'ISOLATION'}`, 16, 48);
    ctx.fillStyle = '#fff';
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`V₂ = V₁ · N₂/N₁ = ${v2().toFixed(1)} V`, 16, 66);
    ctx.fillText(`I₂ = V₂/R = ${(i2() * 1000).toFixed(2)} mA    I₁ = I₂·N₂/N₁ = ${(i1() * 1000).toFixed(2)} mA`, 16, 82);
  }

  /** Turns of wire round one leg of the core, and the places where the wires leave (`side` −1 = left). */
  function winding(ctx, u, x, cy, leg, turns, color, side) {
    const n = Math.max(1, Math.round(turns)), gap = 7.4 * u, out = 7 * u;
    const top = cy - ((n - 1) / 2) * gap, bottom = cy + ((n - 1) / 2) * gap;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.6 * u;
    ctx.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const y = top + i * gap;
      ctx.beginPath();
      ctx.moveTo(x - out, y + 1.8 * u);
      ctx.lineTo(x + leg + out, y - 1.8 * u);
      ctx.stroke();
    }
    ctx.lineCap = 'butt';
    const edge = side < 0 ? x - out : x + leg + out, lead = Math.max(0, 34 * u - (n - 1) * gap / 2);
    // Few turns lie close together: the wires still leave well above and below them.
    ctx.lineWidth = Math.max(1.5, 2.5 * u);
    ctx.beginPath();
    ctx.moveTo(edge, top); ctx.lineTo(edge, top - lead);
    ctx.moveTo(edge, bottom); ctx.lineTo(edge, bottom + lead);
    ctx.stroke();
    return { x: edge, top: top - lead, bottom: bottom + lead };
  }

  // controls
  const N1S = slider({ label: 'Primary turns N₁', min: 10, max: 2000, step: 10, value: params.N1,
    onInput: (v) => { params.N1 = v; } });
  const N2S = slider({ label: 'Secondary turns N₂', min: 10, max: 2000, step: 10, value: params.N2,
    onInput: (v) => { params.N2 = v; } });
  const VS = slider({ label: 'V₁ peak (V)', min: 10, max: 240, step: 1, value: params.V1peak,
    onInput: (v) => { params.V1peak = v; } });
  const RS = slider({ label: 'Load R (Ω)', min: 1, max: 1000, step: 1, value: params.R_load,
    onInput: (v) => { params.R_load = v; } });
  const presetRow = document.createElement('div');
  presetRow.className = 'ctrl-row';
  for (const [n, p] of [['1:1', { N1: 100, N2: 100 }], ['Step-up 10×', { N1: 100, N2: 1000 }], ['Step-down 20×', { N1: 1000, N2: 50 }]]) {
    const b = button({ label: n, onClick: () => {
      Object.assign(params, p); N1S.value = params.N1; N2S.value = params.N2;
    } });
    presetRow.appendChild(b.el);
  }
  ctrlPanel.append(N1S.el, N2S.el, VS.el, RS.el, presetRow);

  // Lab — verify V₂/V₁ = N₂/N₁ and power conservation.
  const lab = labPanel({
    title: 'Transformer lab — turns ratio and power conservation',
    filename: 'transformer-lab.csv',
    columns: [
      { key: 'N1',   label: 'N₁' },
      { key: 'N2',   label: 'N₂' },
      { key: 'V1',   label: 'V₁ peak' },
      { key: 'V2',   label: 'V₂ peak',  format: (v) => v.toFixed(1) },
      { key: 'I1',   label: 'I₁ (mA)',  format: (v) => v.toFixed(2) },
      { key: 'I2',   label: 'I₂ (mA)',  format: (v) => v.toFixed(2) },
      { key: 'P1',   label: 'P_in (W)', format: (v) => v.toFixed(3) },
      { key: 'P2',   label: 'P_out (W)', format: (v) => v.toFixed(3) },
    ],
    procedure: [
      'Try 1:1 (N₁ = N₂ = 100). Verify V₂ = V₁ and I₂ = I₁.',
      'Step-up 10× (100 → 1000). Verify V₂ = 10·V₁ but I₂ = I₁/10. Power preserved.',
      'Step-down 20× (1000 → 50). Used for distribution: high-V transmission, low-V at home.',
      'Vary load R — current scales but V₂ stays the same (ideal transformer).',
      'P_in = P_out for an ideal transformer; real ones lose some to heating in the iron core.',
    ],
    predict: 'A 120 V wall outlet drives a 12 V appliance through a transformer. If primary has 600 turns, how many on secondary? If appliance draws 2 A, what does primary draw?',
    source: () => {
      const V2 = params.V1peak * params.N2 / params.N1;
      const I2 = V2 / params.R_load;
      const I1 = I2 * params.N2 / params.N1;
      return {
        N1: params.N1, N2: params.N2,
        V1: params.V1peak, V2,
        I1: I1 * 1000, I2: I2 * 1000,
        P1: params.V1peak * I1 / 2,
        P2: V2 * I2 / 2,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
