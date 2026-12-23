import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const rho = 1000; // kg/m³
const P_VAPOUR = 2300; // Pa: water at 20 °C boils below this pressure

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = {
    A1: 1.0,        // m² (fixed at left/right ends)
    A2: 0.4,        // m² narrow middle
    v1: 1.0,        // m/s at wide section
    P1: 100000,     // Pa, reference at left
  };

  let particles = [];
  function spawn(n) {
    for (let i = 0; i < n; i++) particles.push({ x: Math.random() * 0.1, y: Math.random() });
  }
  spawn(150);

  function pipeProfile(xfrac) {
    // Smooth narrowing: A as function of x, with A=A1 at edges, A=A2 in the middle.
    const t = Math.max(0, 1 - Math.abs(xfrac - 0.5) * 4);   // 0..1, peaks at center
    return params.A1 + (params.A2 - params.A1) * t;
  }
  function v(xfrac) { return params.v1 * params.A1 / pipeProfile(xfrac); }
  function P(xfrac) { return params.P1 + 0.5 * rho * (params.v1 * params.v1 - v(xfrac) * v(xfrac)); }

  function step(dt) {
    for (const p of particles) {
      const speed = v(p.x);
      p.x += speed * 0.05 * dt;
      if (p.x > 1.05) { p.x = -0.05; p.y = Math.random(); }
    }
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Room above the pipe for the readout and the three pressure gauges.
    const pipeY = H * 0.66;
    const pipeMaxH = H * 0.42;
    const x0 = 50, x1 = W - 50;
    const pipeW = x1 - x0;

    // Pipe walls
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.moveTo(x0, pipeY - pipeMaxH * params.A1 / 2);
    for (let i = 0; i <= 100; i++) {
      const u = i / 100;
      const A = pipeProfile(u);
      ctx.lineTo(x0 + u * pipeW, pipeY - pipeMaxH * A / 2);
    }
    for (let i = 100; i >= 0; i--) {
      const u = i / 100;
      const A = pipeProfile(u);
      ctx.lineTo(x0 + u * pipeW, pipeY + pipeMaxH * A / 2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Particles (water flow)
    for (const p of particles) {
      const A = pipeProfile(p.x);
      const yScale = pipeMaxH * A / 2 - 4;
      const px = x0 + p.x * pipeW;
      const py = pipeY + (p.y * 2 - 1) * yScale;
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pressure gauges at three points (0.1, 0.5, 0.9)
    function gauge(u, label) {
      const px = x0 + u * pipeW;
      const A = pipeProfile(u);
      const top = pipeY - pipeMaxH * A / 2;
      const stalk = H * 0.07;
      ctx.strokeStyle = '#fbbf24';
      ctx.beginPath();
      ctx.moveTo(px, top); ctx.lineTo(px, top - stalk);
      ctx.stroke();
      const Pval = P(u);
      const Pnorm = Math.max(-0.4, Math.min(1.2, (Pval - 50000) / 100000));
      const radius = 8 + Pnorm * 14;
      ctx.fillStyle = `rgba(251,191,36,${0.4 + Pnorm * 0.5})`;
      ctx.beginPath();
      ctx.arc(px, top - stalk - radius, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 10px ui-monospace, Menlo, Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${(Pval / 1000).toFixed(1)} kPa`, px, top - stalk - radius * 2 - 6);
      ctx.fillText(`v = ${v(u).toFixed(2)} m/s`, px, top - stalk - radius * 2 - 18);
      ctx.fillText(label, px, top + 22);
      ctx.textAlign = 'left';
    }
    gauge(0.10, 'wide A');
    gauge(0.50, 'narrow B');
    gauge(0.90, 'wide C');

    // Header
    const v_mid = v(0.5);
    const P_mid = P(0.5);
    // On a small canvas the box would cover the gauges, which show the same numbers.
    if (H >= 410) {
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(8, 8, 320, 70);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 13px ui-monospace, Menlo, Consolas, monospace';
      ctx.fillText(`Continuity:  A₁ v₁ = A₂ v₂`, 16, 28);
      ctx.fillStyle = '#10b981';
      ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
      ctx.fillText(`v_middle = v₁ · (A₁/A₂) = ${v_mid.toFixed(2)} m/s`, 16, 46);
      ctx.fillStyle = '#fbbf24';
      ctx.fillText(`P_middle = P₁ + ½ρ(v₁² − v_middle²) = ${(P_mid / 1000).toFixed(2)} kPa`, 16, 62);
    }
    if (P_mid < P_VAPOUR) {
      ctx.fillStyle = 'rgba(127,29,29,0.92)';
      ctx.fillRect(8, H - 46, W - 16, 38);
      ctx.fillStyle = '#fff';
      ctx.font = '12px system-ui, -apple-system, Roboto, sans-serif';
      ctx.fillText(T('Not possible for real water: below 2.3 kPa it boils in the narrow part (cavitation).',
        'Tidak mungkin untuk air sungguhan: di bawah 2,3 kPa air mendidih di bagian sempit (kavitasi).'), 16, H - 30, W - 32);
      ctx.fillText(T('Open the pipe, slow the flow or raise P₁.', 'Lebarkan pipa, perlambat aliran, atau naikkan P₁.'), 16, H - 14, W - 32);
    }
  }

  // controls
  const A2S = slider({ label: 'Narrow section A₂ (m²)', min: 0.05, max: 1.0, step: 0.01, value: params.A2, format: (v) => v.toFixed(2),
    onInput: (v) => { params.A2 = v; } });
  const v1S = slider({ label: 'Inlet speed v₁ (m/s)', min: 0.1, max: 5, step: 0.05, value: params.v1, format: (v) => v.toFixed(2),
    onInput: (v) => { params.v1 = v; } });
  const P1S = slider({ label: 'Inlet pressure P₁ (kPa)', min: 50, max: 200, step: 1, value: params.P1 / 1000,
    onInput: (v) => { params.P1 = v * 1000; } });
  ctrlPanel.append(A2S.el, v1S.el, P1S.el);

  // Lab — verify continuity (A₁v₁ = A₂v₂) and Bernoulli (P + ½ρv² constant).
  const lab = labPanel({
    title: 'Bernoulli lab — continuity & pressure-velocity exchange',
    filename: 'bernoulli-lab.csv',
    columns: [
      { key: 'A2',  label: 'A₂ (m²)',   format: (v) => v.toFixed(2) },
      { key: 'v1',  label: 'v₁ (m/s)',  format: (v) => v.toFixed(2) },
      { key: 'v2',  label: 'v₂ (m/s)',  format: (v) => v.toFixed(2) },
      { key: 'P1',  label: 'P₁ (kPa)',  format: (v) => v.toFixed(2) },
      { key: 'P2',  label: 'P₂ (kPa)',  format: (v) => v.toFixed(2) },
      { key: 'B',   label: 'P + ½ρv² (kPa)', format: (v) => v.toFixed(2) },
    ],
    procedure: [
      'Set A₁ = 1.0 (full), v₁ = 1 m/s, P₁ = 100 kPa. Squeeze A₂ to 0.5. Record.',
      'Continuity says v₂ = v₁·(A₁/A₂) = 2 m/s. Bernoulli gives P₂ = P₁ + ½ρ(v₁² − v₂²).',
      'Squeeze A₂ further to 0.3 — speed triples, pressure drops more.',
      'Increase v₁ to 2 m/s — both v₂ and the pressure drop scale up.',
      'For each row: P₁ + ½ρv₁² should equal P₂ + ½ρv₂² (Bernoulli). Verify.',
    ],
    predict: 'A pipe narrows from A=1 m² to A=0.25 m². If v starts at 1 m/s, what is v in the narrow part? What is ΔP?',
    source: () => {
      const v2 = params.v1 * 1.0 / params.A2;
      const P2 = params.P1 + 0.5 * rho * (params.v1 * params.v1 - v2 * v2);
      return {
        A2: params.A2,
        v1: params.v1,
        v2,
        P1: params.P1 / 1000,
        P2: P2 / 1000,
        B: (params.P1 + 0.5 * rho * params.v1 * params.v1) / 1000,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(Math.min(0.05, dt)); draw(); });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
