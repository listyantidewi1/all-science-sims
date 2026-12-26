import { createCanvas, loop } from '../../../lib/canvas.js';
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

  const cv = createCanvas(canvasWrap, { aspect: 16 / 9 });
  cv.canvas.setAttribute('role', 'img');

  const params = {
    light: 0.6,    // 0..1
    co2: 0.04,     // percent of air by volume (0..0.1 %); ordinary air ~0.04 % = 400 ppm
    temp: 25,      // °C
  };
  let bubbles = [];
  let lastEmit = 0;
  let paused = false;

  function rate() {
    // Light: saturating
    const fL = 1 - Math.exp(-params.light * 4);
    // CO2: similar saturation; 0.04 % (air) gives ~70 % of maximum, 0.1 % (greenhouse) ~95 %
    const fC = 1 - Math.exp(-params.co2 * 30);
    // Temperature: bell curve around 25 with sharp drop above 40
    const fT = Math.exp(-Math.pow((params.temp - 25) / 12, 2)) * (params.temp > 50 ? 0.05 : 1);
    return Math.min(fL, fC, fT);
  }

  function limitingFactor() {
    const fL = 1 - Math.exp(-params.light * 4);
    const fC = 1 - Math.exp(-params.co2 * 30);
    const fT = Math.exp(-Math.pow((params.temp - 25) / 12, 2)) * (params.temp > 50 ? 0.05 : 1);
    const m = Math.min(fL, fC, fT);
    if (m === fL) return T('Light', 'Cahaya');
    if (m === fC) return 'CO₂';
    return T('Temperature', 'Suhu');
  }

  function step(dt) {
    if (paused) return;
    const r = rate();
    lastEmit += dt;
    const period = r > 0.01 ? 0.5 / r : 99;
    while (lastEmit > period) {
      bubbles.push({
        x: cv.width / 2 + (Math.random() - 0.5) * 80,
        y: cv.height - 60,
        size: 4 + Math.random() * 4,
      });
      lastEmit -= period;
    }
    for (const b of bubbles) {
      b.y -= 60 * dt;
      b.x += Math.sin(b.y * 0.05 + b.size) * 0.5;
    }
    bubbles = bubbles.filter((b) => b.y > 30);
  }

  function draw() {
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);

    // background sky / underwater
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, `hsl(${200 + params.light * 30}, ${60 - params.temp / 2}%, ${30 + params.light * 30}%)`);
    grad.addColorStop(0.4, `hsl(200, 70%, ${20 + params.light * 20}%)`);
    grad.addColorStop(1, '#0c2747');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // sun (intensity)
    const sunR = 30 + params.light * 30;
    const sx = W - 60, sy = 60;
    ctx.fillStyle = `rgba(252, 211, 77, ${0.3 + params.light * 0.6})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sunR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff7c2';
    ctx.beginPath();
    ctx.arc(sx, sy, 14 * params.light + 4, 0, Math.PI * 2);
    ctx.fill();

    // CO2 dots in water
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    const co2dots = Math.round(params.co2 * 800);
    for (let i = 0; i < co2dots; i++) {
      ctx.beginPath();
      ctx.arc((i * 137) % W, 100 + ((i * 91) % (H - 150)), 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // plant
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(W / 2, H);
    ctx.lineTo(W / 2, H - 200);
    ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const yy = H - 30 - i * 30;
      const side = i % 2 === 0 ? -1 : 1;
      ctx.fillStyle = `hsl(${110 + params.temp / 5}, 60%, ${30 + params.light * 15}%)`;
      ctx.beginPath();
      ctx.ellipse(W / 2 + side * 30, yy, 30, 12, side * 0.4, 0, Math.PI * 2);
      ctx.fill();
    }

    // bubbles
    for (const b of bubbles) {
      ctx.fillStyle = 'rgba(186, 230, 253, 0.8)';
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.4)';
      ctx.stroke();
    }

    // info
    const r = rate();
    const lf = limitingFactor();
    cv.readout(8, 8, Math.min(W - 16, 336), 66);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`${T('Photosynthesis rate', 'Laju fotosintesis')}: ${num(r * 100, 0)}%`, 16, 28);
    ctx.font = '12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.fillText(`${T('Limiting factor', 'Faktor pembatas')}: ${lf}`, 16, 48);
    ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillText(
      `${T('Light', 'Cahaya')} ${num(params.light * 100, 0)}%   CO₂ ${num(params.co2, 3)}% (${num(Math.round(params.co2 * 10000), 0)} ppm)   T ${num(params.temp, 0)}°C`,
      16,
      65,
    );
    cv.canvas.setAttribute(
      'aria-label',
      `${T('Photosynthesis rate', 'Laju fotosintesis')} ${num(r * 100, 0)}%, ${T('limiting factor', 'faktor pembatas')} ${lf}`,
    );
  }

  // controls (exact English labels/keys preserve deep links)
  const lightS = slider({
    label: { en: 'Light intensity', id: 'Intensitas cahaya' },
    min: 0, max: 1, step: 0.01, value: params.light,
    format: (v) => `${num(v * 100, 0)}%`,
    onInput: (v) => { params.light = v; },
  });
  const co2S = slider({
    label: { en: 'CO₂ concentration (% of air)', id: 'Konsentrasi CO₂ (% udara)' },
    key: 'co2-concentration',
    min: 0, max: 0.1, step: 0.001, value: params.co2,
    format: (v) => `${num(v, 3)}% (${num(Math.round(v * 10000), 0)} ppm)`,
    onInput: (v) => { params.co2 = v; },
  });
  const tS = slider({
    label: { en: 'Temperature (°C)', id: 'Suhu (°C)' },
    min: 0, max: 60, step: 1, value: params.temp,
    format: (v) => `${num(v, 0)} °C`,
    onInput: (v) => { params.temp = v; },
  });

  const pauseB = button({
    label: { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseB.label = paused ? { en: 'Play', id: 'Lanjut' } : { en: 'Pause', id: 'Jeda' };
    },
  });

  const presetBtns = [
    [{ en: 'Optimal', id: 'Optimal' }, { light: 0.8, co2: 0.06, temp: 25 }],
    [{ en: 'Dim', id: 'Redup' }, { light: 0.1, co2: 0.04, temp: 25 }],
    [{ en: 'Drought', id: 'Kekeringan' }, { light: 0.9, co2: 0.005, temp: 35 }],
    [{ en: 'Heatwave', id: 'Gelombang panas' }, { light: 0.8, co2: 0.04, temp: 50 }],
  ].map(([name, p]) => button({
    label: name,
    onClick: () => {
      Object.assign(params, p);
      lightS.value = p.light;
      co2S.value = p.co2;
      tS.value = p.temp;
    },
  }));
  ctrlPanel.append(lightS.el, co2S.el, tS.el, row(...presetBtns, pauseB));

  // Lab — find limiting factors and the temperature optimum.
  const lab = labPanel({
    title: {
      en: 'Photosynthesis lab — find the limiting factor',
      id: 'Lab fotosintesis — temukan faktor pembatas',
    },
    filename: 'photosynthesis-lab.csv',
    columns: [
      { key: 'light', label: { en: 'Light', id: 'Cahaya' },        format: (v) => num(v, 2) },
      { key: 'co2',   label: { en: 'CO₂ (%)', id: 'CO₂ (%)' },     format: (v) => num(v, 3) },
      { key: 'T',     label: { en: 'T (°C)', id: 'T (°C)' },       format: (v) => num(v, 0) },
      { key: 'rate',  label: { en: 'Rel. rate', id: 'Laju rel.' }, format: (v) => num(v, 3) },
      { key: 'limit', label: { en: 'Limiting', id: 'Pembatas' } },
    ],
    procedure: [
      {
        en: 'Hold CO₂ = 0.04% (ordinary air) and T = 25 °C. Sweep Light across 0.1, 0.3, 0.5, 0.7, and 1.0, recording each point.',
        id: 'Tahan CO₂ = 0,04% (udara biasa) dan T = 25 °C. Ubah Cahaya ke 0,1; 0,3; 0,5; 0,7; dan 1,0 lalu catat tiap titik.',
      },
      {
        en: 'Notice saturation: above ~50% light, extra light stops raising the rate because CO₂ becomes the bottleneck.',
        id: 'Amati kejenuhan: di atas ~50% cahaya, tambahan cahaya tidak lagi menaikkan laju karena CO₂ menjadi penghambat.',
      },
      {
        en: 'Hold Light = 1.0 (100%) and T = 25 °C. Sweep CO₂ across 0.005, 0.01, 0.02, 0.05, and 0.1% and record.',
        id: 'Tahan Cahaya = 1,0 (100%) dan T = 25 °C. Ubah CO₂ ke 0,005; 0,01; 0,02; 0,05; dan 0,1% lalu catat.',
      },
      {
        en: 'Hold Light = 1.0 and CO₂ = 0.05%. Sweep T across 5, 15, 25, 35, and 45 °C to locate the enzyme optimum (~25 °C).',
        id: 'Tahan Cahaya = 1,0 dan CO₂ = 0,05%. Ubah T ke 5; 15; 25; 35; dan 45 °C untuk menemukan suhu optimum enzim (~25 °C).',
      },
    ],
    predict: {
      en: 'A greenhouse can boost plant growth by raising CO₂ AND adding light. Why isn\'t heating the greenhouse past 35 °C just as helpful?',
      id: 'Rumah kaca bisa mempercepat pertumbuhan tanaman dengan menaikkan CO₂ DAN menambah cahaya. Mengapa memanaskan rumah kaca melewati 35 °C tidak sama bermanfaatnya?',
    },
    conclude: {
      en: 'Using your table, explain why raising light from 60% to 100% in ordinary air (0.04% CO₂) leaves the rate stuck at 70%.',
      id: 'Berdasarkan tabelmu, jelaskan mengapa menaikkan cahaya dari 60% ke 100% di udara biasa (0,04% CO₂) membuat laju tertahan di 70%.',
    },
    source: () => ({
      light: params.light,
      co2: params.co2,
      T: params.temp,
      rate: rate(),
      limit: limitingFactor(),
    }),
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => { step(dt); draw(); });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
