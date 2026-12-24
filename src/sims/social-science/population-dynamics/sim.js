import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

// Lotka-Volterra:
//   dx/dt = α x − β x y     (prey)
//   dy/dt = δ x y − γ y     (predator)

const SPEED = 2;    // model time units per second: one default cycle takes about 5 s
const LIMIT = 1e5;  // nothing in the model stops prey without predators, so the sim does

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = { alpha: 1.0, beta: 0.4, delta: 0.2, gamma: 0.6 };
  let prey = 10, pred = 5, t = 0;
  let history = [];
  let paused = false;
  let limitHit = false;

  function reset() { prey = 10; pred = 5; t = 0; history = []; limitHit = false; setPaused(false); }
  function setPaused(on) {
    paused = on;
    pauseB.label = on ? T('Resume', 'Lanjutkan') : T('Pause', 'Jeda');
  }

  // Right-hand side of the Lotka-Volterra system.
  function deriv(x, y) {
    return [
      params.alpha * x - params.beta * x * y,
      params.delta * x * y - params.gamma * y,
    ];
  }

  function step(realDt) {
    if (paused || limitHit) return;
    const span = Math.min(realDt, 0.05) * SPEED;
    let left = span;
    while (left > 1e-12) {
      // Large populations change faster, so they need shorter steps to stay accurate.
      const rate = Math.max(params.alpha, params.beta * pred, params.delta * prey, params.gamma, 1);
      const h = Math.min(left, 0.01, 0.2 / rate);
      // Classical RK4: forward Euler makes the neutrally stable orbits spiral
      // outward; RK4 keeps the closed loops closed over many cycles.
      const k1 = deriv(prey, pred);
      const k2 = deriv(prey + 0.5 * h * k1[0], pred + 0.5 * h * k1[1]);
      const k3 = deriv(prey + 0.5 * h * k2[0], pred + 0.5 * h * k2[1]);
      const k4 = deriv(prey + h * k3[0], pred + h * k3[1]);
      prey += (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
      pred += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
      if (prey < 0) prey = 0;
      if (pred < 0) pred = 0;
      t += h;
      left -= h;
      if (prey > LIMIT || pred > LIMIT) {
        prey = Math.min(prey, LIMIT);
        pred = Math.min(pred, LIMIT);
        limitHit = true;
        break;
      }
    }
    history.push({ t, prey, pred });
    if (history.length > 1500) history.shift();
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    const gW = W / 2 - 30, gH = H - 60;

    // Time series (left)
    drawSeries(ctx, 20, 30, gW, gH);
    // Phase plot (right)
    drawPhase(ctx, W / 2 + 10, 30, gW, gH);

    // header
    ctx.fillStyle = 'rgba(120,130,150,0.95)';
    ctx.font = 'bold 13px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`prey = ${prey.toFixed(2)}    predator = ${pred.toFixed(2)}    t = ${t.toFixed(1)}`, 20, 22);
    if (limitHit) {
      ctx.fillStyle = '#f97316';
      ctx.fillText(T('Stopped at 100,000: nothing in this model limits the growth. Press Reset.',
        'Berhenti di 100.000: tidak ada yang membatasi pertumbuhan dalam model ini. Tekan Reset.'), 20, H - 10, W - 40);
    }
  }

  function drawSeries(ctx, x, y, w, h) {
    ctx.strokeStyle = 'rgba(120,130,150,0.4)';
    ctx.strokeRect(x, y, w, h);
    if (history.length < 2) return;
    const tMin = history[0].t;
    const tMax = history[history.length - 1].t || 1;
    const max = Math.max(...history.map((p) => Math.max(p.prey, p.pred)), 5);
    const x2 = (tt) => x + ((tt - tMin) / (tMax - tMin || 1)) * w;
    const y2 = (v)  => y + h - (v / max) * (h - 8);
    // prey
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    history.forEach((p, i) => i === 0 ? ctx.moveTo(x2(p.t), y2(p.prey)) : ctx.lineTo(x2(p.t), y2(p.prey)));
    ctx.stroke();
    // predator
    ctx.strokeStyle = '#ef4444';
    ctx.beginPath();
    history.forEach((p, i) => i === 0 ? ctx.moveTo(x2(p.t), y2(p.pred)) : ctx.lineTo(x2(p.t), y2(p.pred)));
    ctx.stroke();
    ctx.fillStyle = '#10b981';
    ctx.font = 'bold 12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText('prey', x + 8, y + 16);
    ctx.fillStyle = '#ef4444';
    ctx.fillText('predator', x + 8, y + 32);
  }

  function drawPhase(ctx, x, y, w, h) {
    ctx.strokeStyle = 'rgba(120,130,150,0.4)';
    ctx.strokeRect(x, y, w, h);
    if (history.length < 2) return;
    const xMax = Math.max(...history.map((p) => p.prey), 5);
    const yMax = Math.max(...history.map((p) => p.pred), 5);
    const x2 = (v) => x + (v / xMax) * (w - 20) + 10;
    const y2 = (v) => y + h - (v / yMax) * (h - 20) - 10;
    ctx.strokeStyle = '#f97316';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    history.forEach((p, i) => i === 0 ? ctx.moveTo(x2(p.prey), y2(p.pred)) : ctx.lineTo(x2(p.prey), y2(p.pred)));
    ctx.stroke();
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.arc(x2(prey), y2(pred), 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(120,130,150,0.7)';
    ctx.font = '11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText('predator', x + 4, y + 14);
    ctx.fillText('prey →', x + w - 50, y + h - 6);
  }

  // controls
  const aS = slider({ label: 'α prey birth', min: 0, max: 3, step: 0.05, value: params.alpha, format: (v) => v.toFixed(2),
    onInput: (v) => { params.alpha = v; } });
  const bS = slider({ label: 'β predation rate', min: 0, max: 2, step: 0.02, value: params.beta, format: (v) => v.toFixed(2),
    onInput: (v) => { params.beta = v; } });
  const dS = slider({ label: 'δ predator gain', min: 0, max: 1, step: 0.01, value: params.delta, format: (v) => v.toFixed(2),
    onInput: (v) => { params.delta = v; } });
  const gS = slider({ label: 'γ predator death', min: 0, max: 2, step: 0.02, value: params.gamma, format: (v) => v.toFixed(2),
    onInput: (v) => { params.gamma = v; } });
  const pauseB = button({ label: T('Pause', 'Jeda'), onClick: () => setPaused(!paused) });
  const resetB = button({ label: 'Reset', primary: true, onClick: reset });

  ctrlPanel.append(aS.el, bS.el, dS.el, gS.el, row(pauseB, resetB));

  // Lab — Lotka-Volterra cycles.
  const lab = labPanel({
    title: 'Lotka-Volterra lab — predator-prey cycles',
    filename: 'population-dynamics-lab.csv',
    columns: [
      { key: 'alpha', label: 'α (prey growth)', format: (v) => v.toFixed(2) },
      { key: 'beta',  label: 'β (predation)',   format: (v) => v.toFixed(2) },
      { key: 'delta', label: 'δ (pred. growth)', format: (v) => v.toFixed(2) },
      { key: 'gamma', label: 'γ (pred. death)',  format: (v) => v.toFixed(2) },
      { key: 't',     label: 't',                format: (v) => v.toFixed(1) },
      { key: 'prey',  label: 'prey',             format: (v) => v.toFixed(2) },
      { key: 'pred',  label: 'predators',        format: (v) => v.toFixed(2) },
      { key: 'eqPrey', label: 'equilibrium prey', format: (v) => v.toFixed(2) },
      { key: 'eqPred', label: 'equilibrium pred.', format: (v) => v.toFixed(2) },
    ],
    graph: { x: 't', y: 'prey' },
    procedure: [
      'Reset. Watch the cycles. Press Pause at the first prey peak and record, then resume and do the same at the first trough.',
      'Compute equilibrium: x* = γ/δ, y* = α/β.',
      'Verify the populations cycle around (x*, y*) but never exactly settle there.',
      'Increase α (faster prey growth) — equilibrium predator population rises.',
      'Decrease γ (longer predator lifespan) — equilibrium prey falls. The wolves can sustain themselves better.',
    ],
    predict: 'If you wipe out predators (γ → ∞), what happens to prey? If prey die out (β → ∞), to predators?',
    source: () => ({
      alpha: params.alpha,
      beta: params.beta,
      delta: params.delta,
      gamma: params.gamma,
      t,
      prey, pred,
      // No balance point exists when a rate is zero.
      eqPrey: params.delta > 0 ? params.gamma / params.delta : null,
      eqPred: params.beta > 0 ? params.alpha / params.beta : null,
    }),
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(dt); draw(); });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
