import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { PRACTICES, computeErosion } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

const RISK_LABEL = {
  low: { en: 'Low erosion (sustainable)', id: 'Erosi rendah (lestari)', col: '#65e7b1' },
  moderate: { en: 'Moderate soil loss', id: 'Erosi sedang', col: '#ffd479' },
  severe: { en: 'Severe topsoil loss!', id: 'Erosi berat — tanah subur terkikis!', col: '#ff93a5' },
};

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.82 : 1.48) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    practice: 'bare',
    slope: 24,
    rainfall: 70,
    cover: 5,
    minutes: 30,
    playing: true,
  };
  let animPhase = 0;

  const prSel = select({
    label: { en: 'Land management', id: 'Pengelolaan lahan' },
    key: 'practice',
    value: state.practice,
    options: Object.entries(PRACTICES).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => {
      state.practice = k;
      state.cover = PRACTICES[k].defaultCover;
      covS.value = state.cover;
      state.minutes = 30;
      timeS.value = 30;
    },
  });

  const slopeS = slider({
    label: { en: 'Hill slope angle (°)', id: 'Kemiringan lereng (°)' },
    key: 'slope', min: 5, max: 40, step: 1, value: state.slope,
    format: (v) => `${num(v, 0)}°`,
    onInput: (v) => { state.slope = v; },
  });

  const rainS = slider({
    label: { en: 'Rainfall intensity (mm/h)', id: 'Curah hujan (mm/jam)' },
    key: 'rainfall', min: 10, max: 120, step: 5, value: state.rainfall,
    format: (v) => `${num(v, 0)} ${T('mm/h', 'mm/jam')}`,
    onInput: (v) => { state.rainfall = v; },
  });

  const covS = slider({
    label: { en: 'Vegetation cover (%)', id: 'Tutupan vegetasi (%)' },
    key: 'cover', min: 0, max: 100, step: 5, value: state.cover,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.cover = v; },
  });

  const timeS = slider({
    label: { en: 'Storm duration (min)', id: 'Lama hujan (menit)' },
    key: 'minutes', min: 5, max: 60, step: 5, value: state.minutes,
    format: (v) => `${num(v, 0)} ${T('min', 'mnt')}`,
    onInput: (v) => { state.minutes = v; },
  });

  const playBtn = button({
    label: { en: 'Pause rain', id: 'Jeda hujan' },
    primary: true,
    onClick: () => {
      state.playing = !state.playing;
      playBtn.label = state.playing ? { en: 'Pause rain', id: 'Jeda hujan' } : { en: 'Resume rain', id: 'Lanjut hujan' };
    },
  });

  const terBtn = button({
    label: { en: 'Switch to Terracing', id: 'Coba Terasering' },
    onClick: () => {
      state.practice = 'terrace';
      state.cover = PRACTICES.terrace.defaultCover;
      prSel.value = 'terrace';
      covS.value = state.cover;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Simplified classroom erosion model inspired by RUSLE (slope, rainfall, cover, and practice factors). Actual field soil loss also depends on soil clay/sand type and terrace upkeep.',
    'Model erosi kelas yang disederhanakan terinspirasi RUSLE (faktor lereng, hujan, tutupan, dan pengelolaan). Erosi lapangan nyata juga dipengaruhi jenis tanah dan perawatan teras.',
  );

  const lab = labPanel({
    title: { en: 'Comparing Slope Protection Practices', id: 'Membandingkan Cara Menahan Erosi Lereng' },
    filename: 'soil-erosion-terracing.csv',
    predict: {
      en: 'On a steep 24° hillside during a heavy 70 mm/h tropical rainstorm, which catches cleaner water in the jar: bare soil, contour planting, or terraced rice paddies (terasering)?',
      id: 'Pada lereng curam 24° saat hujan tropis deras 70 mm/jam, manakah yang menghasilkan air tampungan paling jernih: tanah gundul, tanam kontur, atau sawah terasering?',
    },
    procedure: [
      { en: 'Keep slope at 24° and rainfall at 70 mm/h. Start with Bare soil and press Record.', id: 'Pertahankan kemiringan 24° dan hujan 70 mm/jam. Mulai dari Tanah gundul lalu tekan Catat.' },
      { en: 'Switch to Down-slope furrows, Contour planting, Terracing, and Dense forest — pressing Record for each.', id: 'Ganti ke Bajak searah lereng, Tanam mengikuti kontur, Terasering, dan Hutan lebat — tekan Catat tiap kali.' },
      { en: 'Compare soil loss (t/ha/yr) and water infiltration (%) between Bare soil and Terracing.', id: 'Bandingkan laju erosi (t/ha/thn) dan resapan air (%) antara Tanah gundul dan Terasering.' },
    ],
    conclude: {
      en: 'Explain two physical reasons why terraced slopes and forest roots slow down erosion so strongly.',
      id: 'Jelaskan dua alasan fisika mengapa terasering dan akar hutan sangat efektif menekan erosi.',
    },
    columns: [
      { key: 'practice', label: { en: 'Practice', id: 'Pengelolaan' } },
      { key: 'slope', label: { en: 'Slope (°)', id: 'Lereng (°)' }, format: (v) => num(v, 0) },
      { key: 'cover', label: { en: 'Cover (%)', id: 'Vegetasi (%)' }, format: (v) => num(v, 0) },
      { key: 'infil', label: { en: 'Infiltration %', id: 'Resapan %' }, format: (v) => `${num(v, 0)}%` },
      { key: 'rate', label: { en: 'Soil loss (t/ha/yr)', id: 'Erosi (t/ha/thn)' }, format: (v) => num(v, 1) },
      { key: 'sed', label: { en: 'Jar mud (g/m²)', id: 'Lumpur (g/m²)' }, format: (v) => num(v, 1) },
    ],
    source: () => {
      const m = computeErosion(state);
      return {
        practice: T(m.pr.short.en, m.pr.short.id),
        slope: m.slope,
        cover: m.cover,
        infil: Number(m.infiltrationPct.toFixed(0)),
        rate: Number(m.erosionRate.toFixed(1)),
        sed: Number(m.stormSedimentG.toFixed(1)),
      };
    },
  });

  ctrlPanel.append(prSel.el, slopeS.el, rainS.el, covS.el, timeS.el, row(playBtn, terBtn), note, lab.el);

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = computeErosion(state);
    const narrow = W < 460;

    // Sky gradient
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, '#14263f');
    sky.addColorStop(0.55, '#1d3654');
    sky.addColorStop(1, '#0b1624');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Storm cloud band
    const cloudDark = Math.round(52 - (m.rainfall / 120) * 24);
    ctx.fillStyle = `rgb(${cloudDark + 12},${cloudDark + 22},${cloudDark + 38})`;
    for (let i = 0; i < 6; i++) {
      const cx = W * (0.1 + i * 0.16);
      ctx.beginPath();
      ctx.arc(cx, 18, 28 + (i % 2) * 8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Scene geometry
    const sceneW = narrow ? W * 0.68 : W * 0.65;
    const baseY = H * 0.84;
    const xLeft = 18;
    const xRight = sceneW - 8;
    const run = Math.max(80, xRight - xLeft);
    const rise = Math.min(H * 0.54, run * Math.tan((m.slope * Math.PI) / 180) * 0.82);
    const yTop = baseY - rise;

    // Animated raindrops
    const drops = Math.round(14 + (m.rainfall / 120) * 48);
    ctx.strokeStyle = 'rgba(147,197,253,0.48)';
    ctx.lineWidth = 1.4;
    for (let i = 0; i < drops; i++) {
      const rx = ((i * 73.1 + animPhase * 35) % (sceneW - 10)) + 5;
      const ry = ((i * 47.7 + animPhase * (180 + m.rainfall * 2.2)) % (baseY - 30)) + 26;
      const slopeY = yTop + ((rx - xLeft) / run) * rise;
      if (ry < slopeY) {
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 2, ry + 8);
        ctx.stroke();
      }
    }

    // Subsoil & bedrock
    ctx.fillStyle = '#5c4033';
    ctx.beginPath();
    ctx.moveTo(xLeft, yTop);
    if (m.practice === 'terrace') {
      const steps = 5;
      const dx = run / steps;
      const dy = rise / steps;
      for (let i = 0; i < steps; i++) {
        const sx = xLeft + i * dx;
        const sy = yTop + i * dy;
        ctx.lineTo(sx + dx * 0.88, sy);
        ctx.lineTo(sx + dx, sy + dy);
      }
    } else {
      ctx.lineTo(xRight, baseY);
    }
    ctx.lineTo(xRight, H);
    ctx.lineTo(xLeft, H);
    ctx.closePath();
    ctx.fill();

    // Rich dark topsoil band along surface (thinner when erosion is severe!)
    const topThick = Math.max(4, 18 - m.turbidity * 11);
    ctx.strokeStyle = '#3b2416';
    ctx.lineWidth = topThick;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(xLeft, yTop + topThick * 0.4);
    if (m.practice === 'terrace') {
      const steps = 5;
      const dx = run / steps;
      const dy = rise / steps;
      for (let i = 0; i < steps; i++) {
        const sx = xLeft + i * dx;
        const sy = yTop + i * dy;
        ctx.lineTo(sx + dx * 0.88, sy + topThick * 0.4);
        ctx.lineTo(sx + dx, sy + dy + topThick * 0.4);
      }
    } else {
      ctx.lineTo(xRight, baseY + topThick * 0.4);
    }
    ctx.stroke();

    // Terraced water pools & bunds
    if (m.practice === 'terrace') {
      const steps = 5;
      const dx = run / steps;
      const dy = rise / steps;
      for (let i = 0; i < steps; i++) {
        const sx = xLeft + i * dx;
        const sy = yTop + i * dy;
        // Calm shallow paddy water pool
        ctx.fillStyle = 'rgba(56,189,248,0.45)';
        ctx.fillRect(sx + 3, sy - 4, dx * 0.80, 4);
        // Retaining soil bund lip
        ctx.fillStyle = '#78513a';
        ctx.fillRect(sx + dx * 0.82, sy - 6, 6, 7);
      }
    }

    // Contour ridges
    if (m.practice === 'contour') {
      for (let i = 1; i <= 7; i++) {
        const f = i / 8;
        const gx = xLeft + f * run;
        const gy = yTop + f * rise;
        ctx.fillStyle = '#6b4423';
        ctx.beginPath();
        ctx.arc(gx, gy - 1, 5, Math.PI, 0);
        ctx.fill();
      }
    }

    // Vegetation / trees / crops proportional to cover %
    const plants = Math.round((m.cover / 100) * 14);
    for (let i = 0; i < plants; i++) {
      const f = (i + 0.5) / Math.max(plants, 1);
      const px = xLeft + f * run * 0.94;
      let py = yTop + f * rise;
      if (m.practice === 'terrace') {
        const stepIdx = Math.min(4, Math.floor(f * 5));
        py = yTop + stepIdx * (rise / 5);
      }
      if (m.practice === 'forest') {
        // Trees + deep roots
        ctx.strokeStyle = 'rgba(139,92,46,0.65)';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - 6, py + 18); ctx.moveTo(px, py); ctx.lineTo(px + 6, py + 16); ctx.stroke();
        ctx.fillStyle = '#6b4226';
        ctx.fillRect(px - 2.5, py - 18, 5, 18);
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(px, py - 24, 12, 0, Math.PI * 2); ctx.fill();
      } else {
        // Grass / rice stalks + shallow roots
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px, py); ctx.lineTo(px - 4, py - 11);
        ctx.moveTo(px, py); ctx.lineTo(px, py - 13);
        ctx.moveTo(px, py); ctx.lineTo(px + 4, py - 10);
        ctx.stroke();
      }
    }

    // Surface runoff flow colored by turbidity (blue → muddy brown)
    const rCol = Math.round(56 + m.turbidity * 115);
    const gCol = Math.round(189 - m.turbidity * 96);
    const bCol = Math.round(248 - m.turbidity * 205);
    const runoffColor = `rgba(${rCol},${gCol},${bCol},0.88)`;
    ctx.strokeStyle = runoffColor;
    ctx.lineWidth = 2.5 + (m.runoffPct / 100) * 4;
    ctx.setLineDash([8, 6]);
    ctx.lineDashOffset = -animPhase * (30 + m.runoffPct * 1.4);
    ctx.beginPath();
    ctx.moveTo(xLeft + 8, yTop - 3);
    ctx.lineTo(xRight + 6, baseY - 3);
    ctx.stroke();
    ctx.setLineDash([]);

    // Infiltration blue arrows sinking into soil
    const infilCount = Math.max(1, Math.round(m.infiltrationPct / 18));
    ctx.strokeStyle = 'rgba(56,189,248,0.75)';
    ctx.lineWidth = 2;
    for (let i = 0; i < infilCount; i++) {
      const f = (i + 0.5) / infilCount;
      const ix = xLeft + f * run * 0.88;
      const iy = yTop + f * rise + 12;
      ctx.beginPath();
      ctx.moveTo(ix, iy);
      ctx.lineTo(ix, iy + 22);
      ctx.lineTo(ix - 4, iy + 17);
      ctx.moveTo(ix, iy + 22);
      ctx.lineTo(ix + 4, iy + 17);
      ctx.stroke();
    }

    // Runoff collection jar + readout card on right
    const panelX = sceneW + 8;
    const panelW = W - panelX - 10;
    ctx.fillStyle = 'rgba(13,26,45,0.88)';
    ctx.strokeStyle = 'rgba(109,218,255,0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(panelX, 14, panelW, H - 28, 10);
    ctx.fill();
    ctx.stroke();

    // Collection jar visual
    const jarW = Math.min(62, panelW * 0.44);
    const jarH = Math.min(92, H * 0.34);
    const jarX = panelX + (panelW - jarW) / 2;
    const jarY = 38;
    const waterFill = Math.min(0.88, 0.22 + (m.runoffPct / 100) * 0.64);
    const mudFill = Math.min(waterFill * 0.72, m.turbidity * 0.42);
    // Water in jar
    ctx.fillStyle = runoffColor;
    ctx.fillRect(jarX + 2, jarY + jarH * (1 - waterFill), jarW - 4, jarH * waterFill - 2);
    // Settled brown sediment at bottom of jar
    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(jarX + 2, jarY + jarH * (1 - mudFill), jarW - 4, jarH * mudFill - 2);
    // Jar glass outline
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(jarX, jarY, jarW, jarH);

    const fs = Math.max(10, Math.min(12, Math.round(W * 0.019)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#e4efff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(T('Runoff Jar', 'Botol Limpasan'), panelX + panelW / 2, jarY - 4);

    // Metrics underneath jar
    let ry = jarY + jarH + 12;
    const lh = fs * 1.48;
    const put = (txt, col = '#e4efff', bold = false) => {
      if (ry > H - 22) return;
      ctx.font = `${bold ? '700 ' : '500 '}${fs}px ${FONT}`;
      ctx.fillStyle = col;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(txt, panelX + 8, ry);
      ry += lh;
    };
    const rInfo = RISK_LABEL[m.risk];
    put(T(rInfo.en, rInfo.id), rInfo.col, true);
    put(`${T('Erosion', 'Erosi')}: ${num(m.erosionRate, 1)} t/ha/${T('yr', 'thn')}`, '#ffd479', true);
    put(`${T('Topsoil', 'Tanah')}: −${num(m.annualDepthMm, 2)} mm/${T('yr', 'thn')}`, '#cbd5e1');
    put(`${T('Infiltration', 'Resapan')}: ${num(m.infiltrationPct, 0)}%`, '#6ddaff');
    put(`${T('Runoff', 'Limpasan')}: ${num(m.runoffPct, 0)}%`, '#f59e0b');
    put(`${T('Jar mud', 'Lumpur')}: ${num(m.stormSedimentG, 1)} g/m²`, '#cbd5e1');

    cv.canvas.setAttribute('aria-label', `${T('Soil Erosion and Terracing', 'Erosi Tanah dan Terasering')}: ${T(m.pr.name.en, m.pr.name.id)}, ${num(m.erosionRate, 1)} t/ha/yr, ${num(m.infiltrationPct, 0)}% infiltration.`);
  }

  const clock = loop((dt) => {
    if (state.playing) animPhase += dt;
    draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
