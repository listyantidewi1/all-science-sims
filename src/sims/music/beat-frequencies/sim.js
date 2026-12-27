import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';

import { tr, num } from '../../../i18n/index.js';

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => w < 540 ? 1 : 16 / 9 });

  const params = {
    f1: 220,
    f2: 222,
    visualWindow: 1.0,    // seconds shown on canvas
  };

  // WebAudio — built lazily on user gesture so the browser doesn't complain.
  let audioCtx = null;
  let osc1 = null, osc2 = null, gain = null;
  let playing = false;

  function startAudio() {
    if (playing) return;
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    gain = audioCtx.createGain();
    gain.gain.value = 0.18;
    gain.connect(audioCtx.destination);
    osc1 = audioCtx.createOscillator(); osc1.type = 'sine'; osc1.frequency.value = params.f1; osc1.connect(gain); osc1.start();
    osc2 = audioCtx.createOscillator(); osc2.type = 'sine'; osc2.frequency.value = params.f2; osc2.connect(gain); osc2.start();
    playing = true;
    playB.label = { en: 'Stop', id: 'Hentikan' };
  }
  function stopAudio() {
    if (!playing) return;
    try { osc1.stop(); osc2.stop(); } catch {}
    osc1 = osc2 = gain = null;
    playing = false;
    playB.label = { en: '▶ Play', id: '▶ Putar' };
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const padX = 20;
    const slotH = (H - 80) / 3;
    const slots = [{ y: 30 }, { y: 30 + slotH }, { y: 30 + slotH * 2 }];
    const labels = [`y₁ = sin(2π·${num(params.f1, 1)}·t)`, `y₂ = sin(2π·${num(params.f2, 1)}·t)`, '(y₁ + y₂) / 2'];
    const colors = ['#0ea5e9', '#ec4899', '#10b981'];

    const samples = Math.max(800, Math.ceil(10 * Math.max(params.f1, params.f2) * params.visualWindow));
    const T = params.visualWindow;
    const beatHz = Math.abs(params.f1 - params.f2);

    for (let s = 0; s < 3; s++) {
      const cy = slots[s].y + 20 + (slotH - 20) / 2; // the formula has its own line above the wave
      const amp = (slotH - 20) / 2 - 6;
      ctx.strokeStyle = 'rgba(120,130,150,0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padX, cy); ctx.lineTo(W - padX / 2, cy);
      ctx.stroke();

      ctx.strokeStyle = colors[s];
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const t = (i / samples) * T;
        const y1 = Math.sin(2 * Math.PI * params.f1 * t);
        const y2 = Math.sin(2 * Math.PI * params.f2 * t);
        let v;
        if (s === 0) v = y1;
        else if (s === 1) v = y2;
        else v = (y1 + y2) / 2;
        const sx = padX + (i / samples) * (W - padX * 1.5);
        const sy = cy - v * amp;
        if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
      }
      ctx.stroke();

      // Envelope on the sum panel
      if (s === 2) {
        const env = (t) => Math.abs(Math.cos(Math.PI * (params.f1 - params.f2) * t));
        ctx.strokeStyle = 'rgba(251,191,36,0.6)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const t = (i / samples) * T;
          const e = env(t);
          const sx = padX + (i / samples) * (W - padX * 1.5);
          const sy = cy - e * amp;
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const t = (i / samples) * T;
          const e = env(t);
          const sx = padX + (i / samples) * (W - padX * 1.5);
          const sy = cy + e * amp;
          if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      ctx.fillStyle = colors[s];
      ctx.font = 'bold 12px ui-monospace, Menlo, Consolas, monospace';
      ctx.fillText(labels[s], padX, slots[s].y + 12);
    }

    // Big beat readout
    cv.readout(W - 240, H - 70, 230, 56);
    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 16px system-ui, -apple-system, Roboto, sans-serif';
    const rate = tr({ en: 'Beat rate', id: 'Frekuensi layangan' }) + ' = ' + num(beatHz, 2) + ' Hz';
    const period = beatHz === 0 ? tr({ en: 'No beats', id: 'Tidak ada layangan' })
      : tr({ en: 'Period', id: 'Periode' }) + ' = ' + num(1 / beatHz, 3) + ' s';
    ctx.fillText(rate, W - 230, H - 48);
    ctx.fillStyle = '#fff';
    ctx.fillText(period, W - 230, H - 28);
    cv.canvas.setAttribute('aria-label', [labels[0], labels[1], rate, period].join('. '));
  }

  // controls
  const f1S = slider({ label: 'f₁ (Hz)', min: 100, max: 880, step: 0.5, value: params.f1, format: (v) => v.toFixed(1),
    onInput: (v) => { params.f1 = v; if (playing) osc1.frequency.value = v; } });
  const f2S = slider({ label: 'f₂ (Hz)', min: 100, max: 880, step: 0.5, value: params.f2, format: (v) => v.toFixed(1),
    onInput: (v) => { params.f2 = v; if (playing) osc2.frequency.value = v; } });
  const wS = slider({ label: { en: 'Visual window (s)', id: 'Rentang waktu (s)' }, min: 0.05, max: 4.0, step: 0.05, value: params.visualWindow, format: (v) => v.toFixed(2),
    onInput: (v) => { params.visualWindow = v; } });
  const matchB = button({ label: { en: 'Match f₂ → f₁', id: 'Samakan f₂ → f₁' }, onClick: () => { params.f2 = params.f1; f2S.value = params.f1; if (playing) osc2.frequency.value = params.f1; } });
  const playB = button({ label: { en: '▶ Play', id: '▶ Putar' }, primary: true, onClick: () => { playing ? stopAudio() : startAudio(); } });
  ctrlPanel.append(f1S.el, f2S.el, wS.el, row(matchB, playB));

  // Lab — two frequencies vs the beat they produce.
  const lab = labPanel({
    title: { en: 'Counting beats', id: 'Menghitung layangan' },
    filename: 'beat-frequencies-lab.csv',
    columns: [
      { key: 'f1',     label: 'f₁ (Hz)', format: (v) => v.toFixed(1) },
      { key: 'f2',     label: 'f₂ (Hz)', format: (v) => v.toFixed(1) },
      { key: 'beat',   label: { en: 'beat (Hz)', id: 'layangan (Hz)' }, format: (v) => v.toFixed(2) },
      { key: 'period', label: { en: 'beat period (s)', id: 'periode layangan (s)' }, format: (v) => v.toFixed(3) },
      { key: 'mean',   label: { en: 'mean frequency (Hz)', id: 'frekuensi rata-rata (Hz)' }, format: (v) => v.toFixed(1) },
    ],
    procedure: [
      { en: 'Use a 1 s window. Keep f₁ at 220 Hz. Set f₂ to 217 Hz.', id: 'Gunakan rentang 1 s. Pertahankan f₁ pada 220 Hz. Atur f₂ ke 217 Hz.' },
      { en: 'Count full cycles in the dashed outline of the bottom wave. Record. Repeat at 220 and 223 Hz.', id: 'Hitung siklus penuh pada garis putus-putus di gelombang bawah. Catat. Ulangi pada 220 dan 223 Hz.' },
      { en: 'Try 221 Hz. Compare the period with the spacing between peaks. Listening is optional.', id: 'Coba 221 Hz. Bandingkan periode dengan selang waktu antarpuncak. Kamu juga boleh mendengarkannya.' },
    ],
    predict: { en: 'What will change when the second tone moves from 3 Hz below the first to 3 Hz above it?', id: 'Apa yang berubah ketika frekuensi nada kedua bergeser dari 3 Hz di bawah nada pertama menjadi 3 Hz di atasnya?' },
    conclude: { en: 'Use all three rows to explain when you can measure a beat period.', id: 'Gunakan ketiga baris untuk menjelaskan kapan periode layangan dapat diukur.' },
    source: () => {
      const beat = Math.abs(params.f1 - params.f2);
      return {
        f1: params.f1,
        f2: params.f2,
        beat,
        period: beat > 0 ? 1 / beat : null,
        mean: (params.f1 + params.f2) / 2,
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  let last;
  const animator = loop(() => {
    const key = [params.f1, params.f2, params.visualWindow, cv.resizes].join('/');
    if (last !== key) { draw(); last = key; }
  });
  animator.start();
  return () => { stopAudio(); if (audioCtx) { try { audioCtx.close(); } catch {} } animator.stop(); cv.destroy(); };
}
