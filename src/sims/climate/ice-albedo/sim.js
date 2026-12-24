import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';

// Energy-balance model: planet has temperature T (K), receives S/4 incoming
// (S = solar constant = 1361 W/m²), reflects fraction α, emits εσT⁴.
// dT/dt = (1/C) * [(1-α(T)) S/4 - εσT⁴]
// Albedo: α(T) = α_ice for T < T_ice (273-Tice_window), α_water otherwise, smooth transition.

const sigma = 5.67e-8;
const S = 1361;
const YEAR = 365 * 24 * 3600;

// Temperatures shown on the chart. Wide enough for the coldest and the warmest
// balance point the sliders can produce (about 199 K and 343 K).
const T_MIN = 190, T_MAX = 350;

function alpha(T) {
  // Smooth transition: high albedo (0.62) below 263K, low (0.30) above 283K
  const lo = 263, hi = 283;
  const u = Math.max(0, Math.min(1, (T - lo) / (hi - lo)));
  return 0.62 - (0.62 - 0.30) * u;
}

function dTdt(T, Sscale, eps, C) {
  const incoming = (1 - alpha(T)) * Sscale * S / 4;
  const outgoing = eps * sigma * Math.pow(T, 4);
  return (incoming - outgoing) / C;
}

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = {
    T: 285,
    Sscale: 1.0,    // multiplier on solar constant
    eps: 0.61,      // effective emissivity (greenhouse-equivalent)
    C: 4e8,
  };

  let chartRect = null;
  let ballPos = null; // screen position of the red state ball, recorded by draw

  function step(dt) {
    // The planet needs a few years to settle (C / 4εσT³ ≈ 4 years), so five model
    // years a second lets the ball be seen rolling. The steps must stay far below
    // those few years, or the solver overshoots and the temperature runs away.
    const t = Math.min(0.1, dt) * 5 * YEAR;
    const sub = 0.05 * YEAR;
    let remaining = t;
    while (remaining > 0) {
      const h = Math.min(sub, remaining);
      params.T += h * dTdt(params.T, params.Sscale, params.eps, params.C);
      remaining -= h;
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const padX = 60, padY = 30;
    const gW = W - padX - 30, gH = H - padY - 60;
    chartRect = { x: padX, y: padY, w: gW, h: gH };

    ctx.strokeStyle = 'rgba(120,130,150,0.3)';
    ctx.strokeRect(padX, padY, gW, gH);

    const Tmin = T_MIN, Tmax = T_MAX;
    const x2 = (T) => padX + ((T - Tmin) / (Tmax - Tmin)) * gW;
    // Compute incoming - outgoing on a scale (W/m²)
    const fluxOf = (T) => (1 - alpha(T)) * params.Sscale * S / 4 - params.eps * sigma * Math.pow(T, 4);
    let fluxLo = +Infinity, fluxHi = -Infinity;
    for (let i = 0; i <= 200; i++) {
      const T = Tmin + (i / 200) * (Tmax - Tmin);
      const f = fluxOf(T);
      if (f < fluxLo) fluxLo = f;
      if (f > fluxHi) fluxHi = f;
    }
    const fSpan = Math.max(50, fluxHi - fluxLo);
    const y2 = (f) => padY + gH / 2 - (f / fSpan) * (gH / 2 - 16);

    // Zero line (equilibrium)
    ctx.strokeStyle = 'rgba(251,191,36,0.6)';
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(padX, y2(0)); ctx.lineTo(padX + gW, y2(0));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fbbf24';
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText('net flux = 0  (equilibrium)', padX + 6, y2(0) - 4);

    // Net flux curve: incoming − outgoing as function of T
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const T = Tmin + (i / 200) * (Tmax - Tmin);
      const f = fluxOf(T);
      const sx = x2(T), sy = y2(f);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // T axis labels
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    for (let T = T_MIN + 10; T < T_MAX; T += 20) {
      const sx = x2(T);
      ctx.fillText(`${T}K`, sx - 12, padY + gH + 14);
      ctx.strokeStyle = 'rgba(120,130,150,0.15)';
      ctx.beginPath(); ctx.moveTo(sx, padY); ctx.lineTo(sx, padY + gH); ctx.stroke();
    }

    // Current state ball
    const tx = x2(params.T);
    const ty = y2(fluxOf(params.T));
    ballPos = { x: tx, y: ty };
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(tx, ty, 10, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 12px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`${params.T.toFixed(1)} K`, tx + 14, ty - 8);

    // Big readout
    cv.readout(8, 8, 280, 60);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(`T = ${params.T.toFixed(2)} K  (${(params.T - 273.15).toFixed(2)} °C)`, 16, 28);
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillStyle = 'rgba(120,130,150,0.9)';
    ctx.fillText(`albedo α = ${alpha(params.T).toFixed(3)}`, 16, 46);
    ctx.fillText(`net flux = ${fluxOf(params.T).toFixed(2)} W/m²`, 16, 62);

    // Hint
    ctx.fillStyle = 'rgba(120,130,150,0.7)';
    ctx.font = '11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText('Drag the red ball horizontally to set T · solver pulls T toward zero-crossings (stable equilibria)', padX, H - 12);

    // Hover crosshair
    const probe = hover.get();
    if (probe) drawCrosshair(ctx, probe, { bounds: chartRect, color: '#fbbf24', label: probe.label });
  }

  const hover = hoverProbe(cv.canvas, (sx, sy) => {
    if (!chartRect) return null;
    const { x, y, w, h } = chartRect;
    if (sx < x || sx > x + w || sy < y || sy > y + h) return null;
    const T = T_MIN + ((sx - x) / w) * (T_MAX - T_MIN);
    const f = (1 - alpha(T)) * params.Sscale * S / 4 - params.eps * sigma * Math.pow(T, 4);
    return {
      x: sx, y: sy,
      label: [`T = ${T.toFixed(1)} K`, `α = ${alpha(T).toFixed(3)}`, `net = ${f.toFixed(2)} W/m²`],
    };
  });

  // Drag the ball horizontally to set T.
  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(sx, sy) {
      if (!chartRect) return null;
      // accept anywhere in chart band
      if (sy >= chartRect.y && sy <= chartRect.y + chartRect.h) return 'T';
      return null;
    },
    handles: () => (ballPos ? [{ id: 'T', x: ballPos.x, y: ballPos.y, label: 'Planet temperature (drag left or right)' }] : []),
    onDrag(_id, sx) {
      params.T = Math.max(T_MIN, Math.min(T_MAX, T_MIN + ((sx - chartRect.x) / chartRect.w) * (T_MAX - T_MIN)));
      tS.value = params.T;
    },
    cursor: 'pointer',
    hoverCursor: 'grab',
  });

  // controls
  const tS = slider({ label: 'Temperature T (K)', min: T_MIN, max: T_MAX, step: 0.5, value: params.T, format: (v) => v.toFixed(1),
    onInput: (v) => { params.T = v; } });
  const sS = slider({ label: 'Solar input (×S)', min: 0.7, max: 1.3, step: 0.005, value: params.Sscale, format: (v) => v.toFixed(3),
    onInput: (v) => { params.Sscale = v; } });
  const epsS = slider({ label: 'Effective emissivity ε', min: 0.4, max: 1.0, step: 0.005, value: params.eps, format: (v) => v.toFixed(3),
    onInput: (v) => { params.eps = v; } });
  const snowB = button({ label: 'Snowball start', onClick: () => { params.T = 230; tS.value = 230; } });
  const warmB = button({ label: 'Warm start', primary: true, onClick: () => { params.T = 295; tS.value = 295; } });

  ctrlPanel.append(tS.el, sS.el, epsS.el, row(snowB, warmB));

  // Lab — find the bistable equilibria of the ice-albedo system.
  const lab = labPanel({
    title: 'Ice-albedo lab — bistable equilibria',
    filename: 'ice-albedo-lab.csv',
    columns: [
      { key: 'Sscale', label: 'S (×S₀)', format: (v) => v.toFixed(3) },
      { key: 'eps',    label: 'ε',       format: (v) => v.toFixed(3) },
      { key: 'T_K',    label: 'T (K)',    format: (v) => v.toFixed(1) },
      { key: 'T_C',    label: 'T (°C)',   format: (v) => v.toFixed(1) },
      { key: 'state',  label: 'regime' },
    ],
    graph: { x: 'Sscale', y: 'T_C' },
    procedure: [
      'Set S = 1.0, ε = 0.61, T = 230 K (cold start). System settles to icy equilibrium. Record.',
      'Same parameters, T = 295 K (warm start). System settles to warm equilibrium. Record.',
      'Both starts converge to different stable states — that\'s bistability.',
      'Drop S to 0.7 — only the icy equilibrium remains; warm start cools to ice.',
      'Raise S to 1.3 — only warm; icy start warms up.',
    ],
    predict: 'A planet starts cold (T = 240 K) at S = 1.1. Where does it settle? Now drop S to 0.8.',
    source: () => ({
      Sscale: params.Sscale,
      eps: params.eps,
      T_K: params.T,
      T_C: params.T - 273.15,
      state: params.T < 263 ? 'snowball' : params.T < 283 ? 'part ice' : 'warm',
    }),
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(dt); draw(); tS.value = params.T; });
  animator.start();
  return () => { animator.stop(); hover.destroy(); drag.destroy(); cv.destroy(); };
}
