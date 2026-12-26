import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { evaluateTranspiration } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.84 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { light: 70, humidity: 50, wind: 2.0, temp: 25, soilWater: 80 };
  let bubbleMm = 10; // position along 0..100 mm capillary scale
  let vaporPhase = 0;
  let paused = false;
  let dirty = true;
  let lastResize = -1;

  const lightS = slider({
    label: { en: 'Light intensity (%)', id: 'Intensitas cahaya (%)' },
    key: 'light', min: 0, max: 100, step: 5, value: 70,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.light = v; dirty = true; },
  });
  const humS = slider({
    label: { en: 'Relative humidity (%)', id: 'Kelembapan udara (%)' },
    key: 'humidity', min: 15, max: 95, step: 5, value: 50,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.humidity = v; dirty = true; },
  });
  const windS = slider({
    label: { en: 'Wind speed (m/s)', id: 'Kecepatan angin (m/s)' },
    key: 'wind', min: 0, max: 8, step: 0.5, value: 2.0,
    format: (v) => `${num(v, 1)} m/s`,
    onInput: (v) => { state.wind = v; dirty = true; },
  });
  const tempS = slider({
    label: { en: 'Air temperature (°C)', id: 'Suhu udara (°C)' },
    key: 'temp', min: 10, max: 40, step: 1, value: 25,
    format: (v) => `${num(v, 0)} °C`,
    onInput: (v) => { state.temp = v; dirty = true; },
  });
  const soilS = slider({
    label: { en: 'Soil water (%)', id: 'Kadar air tanah (%)' },
    key: 'soil', min: 0, max: 100, step: 5, value: 80,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.soilWater = v; dirty = true; },
  });

  const pauseBtn = button({
    label: { en: 'Pause', id: 'Jeda' },
    onClick: () => {
      paused = !paused;
      pauseBtn.label = paused ? { en: 'Resume', id: 'Lanjutkan' } : { en: 'Pause', id: 'Jeda' };
    },
  });
  const resetBubbleBtn = button({
    label: { en: 'Reset bubble', id: 'Ulangi gelembung' },
    primary: true,
    onClick: () => { bubbleMm = 10; dirty = true; },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.86rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Bubble potometer with 1.0 mm capillary bore (0.79 mm² area). Assumes water uptake closely equals transpiration loss; real shoots use ~1–2% of absorbed water for growth and photosynthesis.',
    'Potometer gelembung dengan pipa kapiler berdiameter 1,0 mm (luas 0,79 mm²). Menganggap serapan air hampir sama dengan penguapan transpirasi; tumbuhan nyata memakai ~1–2% air untuk pertumbuhan dan fotosintesis.',
  );

  const lab = labPanel({
    title: { en: 'How do humidity and drought affect transpiration?', id: 'Bagaimana kelembapan dan kekeringan memengaruhi transpirasi?' },
    filename: 'plant-transpiration.csv',
    predict: {
      en: 'If the air around a leafy shoot becomes very humid (from 20% to 90% RH) while light and temperature stay constant, will the potometer bubble move faster or slower?',
      id: 'Jika udara di sekitar ranting berdaun menjadi sangat lembap (dari 20% ke 90% RH) saat cahaya dan suhu tetap, apakah gelembung potometer bergerak lebih cepat atau lebih lambat?',
    },
    procedure: [
      { en: 'Keep Light 70%, Wind 2.0 m/s, Temperature 25 °C, and Soil water 80%.', id: 'Pertahankan Cahaya 70%, Angin 2,0 m/s, Suhu 25 °C, dan Air tanah 80%.' },
      { en: 'Measure and Record the transpiration rate at Relative humidity 20%, 40%, 60%, 80%, and 95%.', id: 'Ukur dan Catat laju transpirasi pada Kelembapan udara 20%, 40%, 60%, 80%, dan 95%.' },
      { en: 'Return humidity to 50%, then drop Soil water to 10% and observe the guard cells.', id: 'Kembalikan kelembapan ke 50%, lalu turunkan Air tanah ke 10% dan amati sel penjaga.' },
    ],
    conclude: {
      en: 'Use numbers from your table to explain how high humidity slows water loss via vapor pressure deficit, and how drought slows water loss via stomatal closure.',
      id: 'Gunakan angka dari tabelmu untuk menjelaskan bagaimana kelembapan tinggi memperlambat kehilangan air lewat defisit tekanan uap, dan bagaimana kekeringan memperlambatnya lewat penutupan stomata.',
    },
    columns: [
      { key: 'humidity', label: { en: 'Humidity (%)', id: 'Kelembapan (%)' }, format: (v) => num(v, 0) },
      { key: 'soil', label: { en: 'Soil water (%)', id: 'Air tanah (%)' }, format: (v) => num(v, 0) },
      { key: 'aperture', label: { en: 'Stomata open (%)', id: 'Bukaan stomata (%)' }, format: (v) => num(v, 0) },
      { key: 'rate', label: { en: 'Rate (mm³/min)', id: 'Laju (mm³/menit)' }, format: (v) => num(v, 1) },
    ],
    graph: { x: 'humidity', y: 'rate' },
    source: () => {
      const m = evaluateTranspiration(state);
      return {
        humidity: m.humidity,
        soil: m.soilWater,
        aperture: Math.round(m.aperture * 100),
        rate: Number(m.rateMm3Min.toFixed(1)),
      };
    },
  });

  ctrlPanel.append(lightS.el, humS.el, windS.el, tempS.el, soilS.el, row(resetBubbleBtn, pauseBtn), note, lab.el);

  function render() {
    const m = evaluateTranspiration(state);
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;

    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f2338');
    bg.addColorStop(1, '#081422');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Sun glow top-left reflecting light intensity
    const sunAlpha = 0.1 + 0.85 * (m.light / 100);
    ctx.fillStyle = `rgba(250, 204, 21, ${sunAlpha})`;
    ctx.beginPath(); ctx.arc(34, 30, 14 + (m.light / 100) * 6, 0, Math.PI * 2); ctx.fill();

    // Left panel: Bubble Potometer + Leafy Shoot
    const splitX = Math.round(w * 0.56);
    const shootX = splitX * 0.38;
    const stemBaseY = h * 0.56;

    // Shoot stem & leaves
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(shootX, stemBaseY); ctx.lineTo(shootX, stemBaseY - 96); ctx.stroke();

    const leafColor = m.soilWater < 20 ? '#84a955' : '#22c55e';
    const droop = m.soilWater < 25 ? 0.35 : 0;
    const leaves = [
      [shootX - 28, stemBaseY - 78, -0.55 - droop],
      [shootX + 28, stemBaseY - 82, 0.55 + droop],
      [shootX - 24, stemBaseY - 46, -0.45 - droop],
      [shootX + 24, stemBaseY - 50, 0.45 + droop],
    ];
    for (const [lx, ly, ang] of leaves) {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(ang);
      ctx.fillStyle = leafColor;
      ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#14532d'; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.restore();
    }

    // Rising water-vapor droplets proportional to transpiration rate
    const nVap = Math.min(12, Math.max(1, Math.round(m.rateMm3Min / 3)));
    for (let i = 0; i < nVap; i++) {
      const f = ((vaporPhase * (0.4 + m.rateMm3Min / 28) + i / nVap) % 1);
      const vx = shootX - 42 + ((i * 23) % 84) + m.wind * 5 * f;
      const vy = stemBaseY - 48 - f * 72;
      ctx.fillStyle = `rgba(125, 211, 252, ${0.85 * (1 - f)})`;
      ctx.beginPath(); ctx.arc(vx, vy, 3.2, 0, Math.PI * 2); ctx.fill();
    }

    // Potometer rubber bung + glass tube + graduated capillary
    ctx.fillStyle = '#475569';
    ctx.fillRect(shootX - 10, stemBaseY - 6, 20, 14);
    const tubeY = h * 0.72;
    const capX0 = shootX;
    const capX1 = splitX - 16;

    // Glass L-tube water fill
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(shootX, stemBaseY + 8);
    ctx.lineTo(shootX, tubeY);
    ctx.lineTo(capX1, tubeY);
    ctx.stroke();

    // Glass outline
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(capX0 - 4, tubeY - 5, capX1 - capX0 + 8, 10);

    // Moving air bubble (moves LEFT toward shoot as water is sucked up!)
    const bx = capX1 - ((bubbleMm / 100) * (capX1 - capX0 - 16) + 8);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(bx, tubeY, 7, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Millimetre ruler under capillary
    ctx.fillStyle = '#9db7d5';
    ctx.font = '600 10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (let mm = 0; mm <= 100; mm += 25) {
      const rx = capX1 - ((mm / 100) * (capX1 - capX0 - 16) + 8);
      ctx.fillText(`${mm}`, rx, tubeY + 18);
    }
    ctx.textAlign = 'left';
    ctx.fillStyle = '#cfe4ff';
    ctx.font = `600 ${compact ? 10.5 : 11.5}px system-ui, sans-serif`;
    ctx.fillText(T('Potometer scale (mm) ← water uptake', 'Skala potometer (mm) ← serapan air'), 12, tubeY + 34);

    // Right panel: Zoomed Stomatal Pore & Pair of Guard Cells
    const rx = splitX + 8;
    const rw = w - rx - 12;
    const ry = 14;
    const rh = h - 28;
    ctx.fillStyle = '#142a43';
    ctx.strokeStyle = '#2d4b6e';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 12); ctx.fill(); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#e4efff';
    ctx.font = `700 ${compact ? 11.5 : 13.5}px system-ui, sans-serif`;
    ctx.fillText(T('Stoma (zoomed)', 'Stomata (diperbesar)'), rx + rw / 2, ry + 22);

    const gcx = rx + rw / 2;
    const gcy = ry + rh * 0.48;
    const poreHalfW = 2 + m.aperture * 22;
    const gH = Math.min(62, rh * 0.28);

    // Dark interior substomatal cavity
    ctx.fillStyle = '#07131f';
    ctx.beginPath();
    ctx.ellipse(gcx, gcy, poreHalfW + 8, gH * 0.72, 0, 0, Math.PI * 2);
    ctx.fill();

    // Two bean-shaped guard cells (swell outward when turgid/open!)
    const guardCol = m.soilWater < 20 ? '#84a955' : '#22c55e';
    for (const dir of [-1, 1]) {
      ctx.fillStyle = guardCol;
      ctx.strokeStyle = '#14532d';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(gcx, gcy - gH);
      ctx.bezierCurveTo(
        gcx + dir * (30 + poreHalfW * 1.15), gcy - gH * 0.75,
        gcx + dir * (30 + poreHalfW * 1.15), gcy + gH * 0.75,
        gcx, gcy + gH,
      );
      ctx.bezierCurveTo(
        gcx + dir * (poreHalfW + 2), gcy + gH * 0.52,
        gcx + dir * (poreHalfW + 2), gcy - gH * 0.52,
        gcx, gcy - gH,
      );
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Chloroplast dots inside each guard cell
      ctx.fillStyle = '#15803d';
      for (const fy of [-0.45, -0.15, 0.15, 0.45]) {
        ctx.beginPath();
        ctx.arc(gcx + dir * (poreHalfW + 13), gcy + fy * gH, 3.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Guard cell status badge
    const gLabel = m.guardState === 'open'
      ? T('Turgid · Wide open', 'Turgid · Terbuka lebar')
      : m.guardState === 'partial'
        ? T('Partly open', 'Terbuka sebagian')
        : T('Flaccid · Closed', 'Lembek · Menutup');
    const gCol = m.guardState === 'open' ? '#65e7b1' : m.guardState === 'partial' ? '#ffd479' : '#ff93a5';
    ctx.fillStyle = gCol;
    ctx.font = `700 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.fillText(gLabel, gcx, ry + rh - 34, rw - 14);
    ctx.fillStyle = '#9db7d5';
    ctx.font = `600 11px system-ui, sans-serif`;
    ctx.fillText(`${T('Aperture', 'Bukaan')}: ${num(m.aperture * 100, 0)}% · VPD: ${num(m.vpd, 2)} kPa`, gcx, ry + rh - 14, rw - 14);
    ctx.restore();

    const lines = [
      [`${T('Transpiration rate', 'Laju transpirasi')}: ${num(m.rateMm3Min, 1)} mm³/min   (${T('Bubble speed', 'Laju gelembung')}: ${num(m.bubbleSpeedMmMin, 1)} mm/min)`, '#65e7b1'],
      [`${T('Stomatal opening', 'Bukaan stomata')}: ${num(m.aperture * 100, 0)}% (${gLabel})   ·   VPD = ${num(m.vpd, 2)} kPa`, '#ffd479'],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });

    cv.canvas.setAttribute(
      'aria-label',
      `${T('Transpiration rate', 'Laju transpirasi')} ${num(m.rateMm3Min, 1)} mm³/min, ${T('stomata', 'stomata')} ${num(m.aperture * 100, 0)}% (${gLabel}).`,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (!paused && !clock.reduceMotion) {
      const m = evaluateTranspiration(state);
      // Scale time 12× so students watch potometer bubble progress smoothly in seconds
      bubbleMm += (m.bubbleSpeedMmMin / 60) * dt * 12;
      if (bubbleMm > 96) bubbleMm = 8;
      vaporPhase += dt;
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  paused = clock.reduceMotion;
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
