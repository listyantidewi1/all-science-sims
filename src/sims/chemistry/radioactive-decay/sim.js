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

  const cv = createCanvas(canvasWrap, { aspect: w => w < 470 ? 1.1 : 16 / 9 });

  const params = {
    N0: 200,
    halfLife: 4,    // seconds
    showTheoretical: true,
  };

  let atoms, events, t, chartRect;
  let playing = false;
  const playLabel = { en: 'Play', id: 'Putar' };
  function pause() {
    playing = false;
    play.label = playLabel;
  }
  function reset() {
    pause();
    t = 0;
    chartRect = null;
    // One exponential lifetime per nucleus. Stepping and playing use the same sample.
    atoms = Array.from({length: params.N0}, () =>
      -Math.log(Math.max(Number.MIN_VALUE, Math.random())) * params.halfLife / Math.LN2);
    events = [...atoms].sort((a, b) => a - b);
  }
  function remaining(time) {
    let lo = 0, hi = events.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (events[mid] <= time) lo = mid + 1;
      else hi = mid;
    }
    return events.length - lo;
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
      ctx.fillStyle = atoms[i] > t ? '#fbbf24' : 'rgba(120,130,150,0.2)';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // decay curve
    const gx = halfW + 30, gy = 40, gw = W - gx - 30, gh = H - 80;
    ctx.strokeStyle = 'rgba(120,130,150,0.4)';
    ctx.strokeRect(gx, gy, gw, gh);

    const maxT = Math.max(t, params.halfLife * 5);
    const x2 = (tt) => gx + (tt / maxT) * gw;
    const y2 = (n) => gy + gh - (n / params.N0) * gh;
    chartRect = { x: gx, y: gy, w: gw, h: gh, maxT, x2, y2 };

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
      if (gh > 240 || k < 3) ctx.fillText(`N₀/${1 << k}`, gx + 4, yy + 4);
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
    ctx.moveTo(x2(0), y2(params.N0));
    let n = params.N0;
    for (const time of events) {
      if (time > t) break;
      ctx.lineTo(x2(time), y2(n));
      ctx.lineTo(x2(time), y2(--n));
    }
    ctx.lineTo(x2(t), y2(n));
    ctx.stroke();

    // axis labels
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = '11px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(tr({ en: 'Atoms remaining', id: 'Atom tersisa' }), gx + 6, gy - 4);
    const timeText = tr({ en: 'time (s) →', id: 'waktu (s) →' });
    ctx.fillText(timeText, gx + gw - ctx.measureText(timeText).width, gy + gh + 14);

    const alive = remaining(t);
    const info = tr({ en: 'Remaining atoms', id: 'Atom tersisa' }) + ' ' + alive + '/' + params.N0 + ' · t=' + plain(t, 1) + ' s';
    cv.canvas.setAttribute('aria-label', info);
    cv.readout(8, 8, 280, 28);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 13px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(info, 16, 28);

    const probe = hover.get();
    if (probe) drawCrosshair(ctx, probe, { bounds: { x: gx, y: gy, w: gw, h: gh }, color: '#fbbf24', label: probe.label });
  }

  const hover = hoverProbe(cv.canvas, (sx, sy) => {
    if (!chartRect) return null;
    const { x, y, w, h, maxT, x2, y2 } = chartRect;
    if (sx < x || sx > x + w || sy < y || sy > y + h) return null;
    const tt = ((sx - x) / w) * maxT;
    const theory = params.N0 * Math.pow(0.5, tt / params.halfLife);
    const actual = tt <= t ? plain(remaining(tt), 0) : "–";
    return {
      x: sx,
      y: y2(theory),
      label: [
        `t = ${num(tt, 2)} s`,
        `${tr({ en: 'theoretical', id: 'teoretis' })}: ${plain(theory, 1)}`,
        `${tr({ en: 'actual', id: 'aktual' })}: ${actual}`,
      ],
    };
  });

  // controls
  const N0S = slider({ label: { en: 'Starting atoms N₀', id: 'Atom awal N₀' }, min: 20, max: 1000, step: 10, value: params.N0,
    onInput: (v) => { params.N0 = v; reset(); } });
  const hlS = slider({ label: { en: 'Half-life T₁⁄₂ (s)', id: 'Waktu paruh T₁⁄₂ (s)' }, min: 0.5, max: 30, step: 0.1, value: params.halfLife, format: (v) => v.toFixed(1),
    onInput: (v) => { params.halfLife = v; reset(); } });
  const tT = toggle({ label: { en: 'Show theoretical curve', id: 'Tampilkan kurva teoretis' }, value: params.showTheoretical, onChange: (v) => { params.showTheoretical = v; } });
  const play = button({ label: playLabel, primary: true, onClick: () => {
    if (playing) pause();
    else {
      playing = true;
      play.label = { en: 'Pause', id: 'Jeda' };
    }
  } });
  const advance = button({ label: { en: '+1 half-life', id: '+1 waktu paruh' }, onClick: () => {
    pause();
    t += params.halfLife;
  } });
  reset();
  const resetB = button({ label: { en: 'Reset', id: 'Atur ulang' }, primary: true, onClick: reset });
  ctrlPanel.append(N0S.el, hlS.el, tT.el, row(play, advance, resetB));

  // Lab — verify exponential decay and the half-life relationship.
  const lab = labPanel({
    title: { en: 'Radioactive decay lab — half-life', id: 'Lab peluruhan radioaktif: waktu paruh' },
    filename: 'radioactive-decay-sample.csv',
    columns: [
      { key: 't',     label: 't (s)',   format: (v) => v.toFixed(1) },
      { key: 'N',     label: { en: 'atoms remaining', id: 'atom tersisa' } },
      { key: 'frac',  label: 'N/N₀',    format: (v) => v.toFixed(3) },
      { key: 'theory', label: { en: 'expected count', id: 'nilai harapan' }, format: (v) => v.toFixed(2) },
      { key: 'N0', label: 'N₀' },
      { key: 'halfLife', label: 'T₁⁄₂ (s)' },
    ],
    procedure: [
      { en: 'Set N₀ to 200 and half-life to 4 s. Reset and record at 0 s.', id: 'Atur N₀ ke 200 dan waktu paruh ke 4 s. Atur ulang lalu catat saat 0 s.' },
      { en: 'Use +1 half-life four times. Record after each step.', id: 'Tekan +1 waktu paruh empat kali. Catat setelah setiap langkah.' },
      { en: 'Reset for a new random sample. Repeat with the same settings.', id: 'Atur ulang untuk sampel acak baru. Ulangi dengan pengaturan yang sama.' },
    ],
    predict: {
      en: 'Start with 200 atoms and a 4 s half-life. How many might remain at 4 s and 8 s? Will two runs agree exactly?',
      id: 'Mulai dengan 200 atom dan waktu paruh 4 s. Berapa yang mungkin tersisa pada 4 s dan 8 s? Apakah hasil dua percobaan akan sama persis?',
    },
    conclude: {
      en: 'Compare both counts at 8 s with the expected count over many runs. How does chance affect a single sample?',
      id: 'Bandingkan kedua hasil pada 8 s dengan nilai harapan dari banyak percobaan. Bagaimana keacakan memengaruhi satu sampel?',
    },
    source: () => {
      const alive = remaining(t);
      const theory = params.N0 * Math.pow(0.5, t / params.halfLife);
      return {
        t, N0: params.N0, halfLife: params.halfLife,
        N: alive,
        frac: alive / params.N0,
        theory,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { if (playing) t += Math.min(0.1, dt); draw(); });
  animator.start();
  return () => { animator.stop(); hover.destroy(); cv.destroy(); };
}
