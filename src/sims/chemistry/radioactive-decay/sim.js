import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { hoverProbe, drawCrosshair } from '../../../lib/chart.js';
import { labPanel } from '../../../lib/lab.js';
import { localNumbers, num, tr } from '../../../i18n/index.js';

// For values that can pass 1000, where num() would add a thousands separator to the English text.
const plain = (v, digits) => localNumbers(v.toFixed(digits), v);

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });

  const params = {
    N0: 200,
    halfLife: 4,    // seconds
    showTheoretical: true,
  };

  let atoms = [];   // {alive: bool}
  let history = []; // {t, alive}
  let t = 0;
  let chartRect = null;

  function reset() {
    atoms = [];
    for (let i = 0; i < params.N0; i++) atoms.push({ alive: true });
    history = [{ t: 0, alive: params.N0 }];
    t = 0;
  }
  reset();

  function step(dt) {
    // P(decay in dt) = 1 - exp(-ln2 * dt / halfLife)
    const p = 1 - Math.exp(-Math.LN2 * dt / params.halfLife);
    let alive = 0;
    for (const a of atoms) {
      if (a.alive) {
        if (Math.random() < p) a.alive = false;
        else alive++;
      }
    }
    t += dt;
    history.push({ t, alive });
    if (history.length > 1500) history.shift();
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // atoms grid on left
    const halfW = W * 0.42;
    const cols = Math.ceil(Math.sqrt(params.N0 * halfW / H));
    const rows = Math.ceil(params.N0 / cols);
    const cw = (halfW - 40) / cols;
    const ch = (H - 60) / rows;
    const r = Math.min(cw, ch) * 0.32;
    for (let i = 0; i < atoms.length; i++) {
      const cx = 30 + (i % cols) * cw + cw / 2;
      const cy = 40 + Math.floor(i / cols) * ch + ch / 2;
      ctx.fillStyle = atoms[i].alive ? '#fbbf24' : 'rgba(120,130,150,0.2)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // decay curve
    const gx = halfW + 30, gy = 40, gw = W - gx - 30, gh = H - 80;
    ctx.strokeStyle = 'rgba(120,130,150,0.4)';
    ctx.strokeRect(gx, gy, gw, gh);

    const maxT = Math.max(20, params.halfLife * 5);
    const x2 = (tt) => gx + (tt / maxT) * gw;
    const y2 = (n) => gy + gh - (n / params.N0) * gh;
    chartRect = { x: gx, y: gy, w: gw, h: gh, maxT, x2, y2, history };

    // half-life gridlines
    ctx.strokeStyle = 'rgba(245,158,11,0.3)';
    ctx.setLineDash([4, 4]);
    for (let k = 1; k <= 5; k++) {
      const ht = k * params.halfLife;
      if (ht > maxT) break;
      ctx.beginPath();
      ctx.moveTo(x2(ht), gy); ctx.lineTo(x2(ht), gy + gh);
      ctx.stroke();
      const yy = y2(params.N0 * Math.pow(0.5, k));
      ctx.fillStyle = 'rgba(245,158,11,0.7)';
      ctx.font = '10px ui-monospace, Menlo, Consolas, monospace';
      ctx.fillText(`${k}T`, x2(ht) + 2, gy + 10);
      ctx.fillText(`N₀/${1 << k}`, gx + 4, yy + 4);
    }
    ctx.setLineDash([]);

    // theoretical curve
    if (params.showTheoretical) {
      ctx.strokeStyle = 'rgba(96,165,250,0.7)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 200; i++) {
        const tt = (i / 200) * maxT;
        const n = params.N0 * Math.pow(0.5, tt / params.halfLife);
        const sx = x2(tt), sy = y2(n);
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // actual curve
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < history.length; i++) {
      const h = history[i];
      const sx = x2(h.t), sy = y2(h.alive);
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();

    // axis labels
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = '11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(tr({ en: 'Atoms remaining', id: 'Atom tersisa' }), gx + 6, gy - 4);
    const timeText = tr({ en: 'time (s) →', id: 'waktu (s) →' });
    ctx.fillText(timeText, gx + gw - ctx.measureText(timeText).width, gy + gh + 14);

    const alive = atoms.filter((a) => a.alive).length;
    cv.readout(8, 8, 280, 28);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px system-ui, -apple-system, Roboto, sans-serif';
    const aliveText = tr({ en: 'alive', id: 'tersisa' });
    ctx.fillText(`${alive}/${params.N0} ${aliveText}    t=${plain(t, 1)} s`, 16, 28);

    const probe = hover.get();
    if (probe) drawCrosshair(ctx, probe, { bounds: { x: gx, y: gy, w: gw, h: gh }, color: '#fbbf24', label: probe.label });
  }

  function interpHistory(tt) {
    if (!history.length) return params.N0;
    if (tt <= history[0].t) return history[0].alive;
    if (tt >= history[history.length - 1].t) return history[history.length - 1].alive;
    let lo = 0, hi = history.length - 1;
    while (lo < hi - 1) { const m = (lo + hi) >> 1; if (history[m].t <= tt) lo = m; else hi = m; }
    const a = history[lo], b = history[hi];
    const u = (tt - a.t) / Math.max(1e-9, b.t - a.t);
    return a.alive + (b.alive - a.alive) * u;
  }

  const hover = hoverProbe(cv.canvas, (sx, sy) => {
    if (!chartRect) return null;
    const { x, y, w, h, maxT, x2, y2 } = chartRect;
    if (sx < x || sx > x + w || sy < y || sy > y + h) return null;
    const tt = ((sx - x) / w) * maxT;
    const theory = params.N0 * Math.pow(0.5, tt / params.halfLife);
    const actual = interpHistory(tt);
    return {
      x: sx,
      y: y2(theory),
      label: [
        `t = ${num(tt, 2)} s`,
        `${tr({ en: 'theoretical', id: 'teoretis' })}: ${plain(theory, 1)}`,
        `${tr({ en: 'actual', id: 'aktual' })}: ${plain(actual, 0)}`,
      ],
    };
  });

  // controls
  const N0S = slider({ label: { en: 'Starting atoms N₀', id: 'Atom awal N₀' }, min: 20, max: 1000, step: 10, value: params.N0,
    onInput: (v) => { params.N0 = v; reset(); } });
  const hlS = slider({ label: { en: 'Half-life T₁⁄₂ (s)', id: 'Waktu paruh T₁⁄₂ (s)' }, min: 0.5, max: 30, step: 0.1, value: params.halfLife, format: (v) => v.toFixed(1),
    onInput: (v) => { params.halfLife = v; } });
  const tT = toggle({ label: { en: 'Show theoretical curve', id: 'Tampilkan kurva teoretis' }, value: params.showTheoretical, onChange: (v) => { params.showTheoretical = v; } });
  const resetB = button({ label: { en: 'Reset', id: 'Atur ulang' }, primary: true, onClick: reset });
  ctrlPanel.append(N0S.el, hlS.el, tT.el, row(resetB));

  // Lab — verify exponential decay and the half-life relationship.
  const lab = labPanel({
    title: { en: 'Radioactive decay lab — half-life', id: 'Lab peluruhan radioaktif: waktu paruh' },
    filename: 'radioactive-decay-lab.csv',
    columns: [
      { key: 't',     label: 't (s)',   format: (v) => v.toFixed(1) },
      { key: 'N',     label: { en: 'atoms remaining', id: 'atom tersisa' } },
      { key: 'frac',  label: 'N/N₀',    format: (v) => v.toFixed(3) },
      { key: 'theory', label: { en: 'predicted', id: 'prediksi' }, format: (v) => v.toFixed(0) },
    ],
    procedure: [
      {
        en: 'Set N₀ = 200, T₁/₂ = 4 s. Reset and let it run.',
        id: 'Atur N₀ = 200, T₁/₂ = 4 s. Tekan Atur ulang dan biarkan berjalan.',
      },
      {
        en: 'Record atoms at t = 0, 4, 8, 12, 16 s — that\'s 0, 1, 2, 3, 4 half-lives.',
        id: 'Catat jumlah atom pada t = 0, 4, 8, 12, 16 s, yaitu 0, 1, 2, 3, 4 waktu paruh.',
      },
      {
        en: 'After n half-lives, you should see N₀/2ⁿ atoms (statistically).',
        id: 'Setelah n waktu paruh, kamu seharusnya melihat N₀/2ⁿ atom (secara statistik).',
      },
      {
        en: 'Plot N vs t (semi-log) — should be a straight line with slope −ln(2)/T₁/₂.',
        id: 'Buat grafik N terhadap t (semi-log). Hasilnya seharusnya garis lurus dengan kemiringan −ln(2)/T₁/₂.',
      },
      {
        en: 'Repeat with different N₀ and T₁/₂ — same scaling law applies.',
        id: 'Ulangi dengan N₀ dan T₁/₂ yang berbeda. Hukum yang sama tetap berlaku.',
      },
    ],
    predict: {
      en: 'A 100-mg sample with T₁/₂ = 5 days. How much remains after 15 days? After 25 days?',
      id: 'Sebuah sampel 100 mg memiliki T₁/₂ = 5 hari. Berapa yang tersisa setelah 15 hari? Setelah 25 hari?',
    },
    source: () => {
      const alive = atoms.filter((a) => a.alive).length;
      const theory = params.N0 * Math.pow(0.5, t / params.halfLife);
      return {
        t,
        N: alive,
        frac: alive / params.N0,
        theory,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(Math.min(0.1, dt)); draw(); });
  animator.start();
  return () => { animator.stop(); hover.destroy(); cv.destroy(); };
}
