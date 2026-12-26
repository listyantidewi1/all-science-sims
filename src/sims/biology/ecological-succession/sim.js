import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { SCENARIOS, evaluateSuccession } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.84 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { scenario: 'primary', year: 0, rainfall: 2000 };
  let playing = false;
  let dirty = true;
  let lastResize = -1;

  const scSel = select({
    label: { en: 'Starting landscape', id: 'Kondisi awal lahan' },
    key: 'scenario',
    value: state.scenario,
    options: Object.entries(SCENARIOS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.scenario = v; dirty = true; },
  });

  const yearS = slider({
    label: { en: 'Years elapsed', id: 'Waktu berlalu (tahun)' },
    key: 'year', min: 0, max: 200, step: 5, value: 0,
    format: (v) => `${num(v, 0)} ${T('yr', 'thn')}`,
    onInput: (v) => { state.year = v; playing = false; playBtn.label = { en: 'Play 200 yr', id: 'Putar 200 thn' }; dirty = true; },
  });

  const rainS = slider({
    label: { en: 'Annual rainfall (mm/yr)', id: 'Curah hujan (mm/thn)' },
    key: 'rain', min: 600, max: 3500, step: 100, value: 2000,
    format: (v) => `${num(v, 0)} mm`,
    onInput: (v) => { state.rainfall = v; dirty = true; },
  });

  const playBtn = button({
    label: { en: 'Play 200 yr', id: 'Putar 200 thn' },
    primary: true,
    onClick: () => {
      if (playing) {
        playing = false;
        playBtn.label = { en: 'Play 200 yr', id: 'Putar 200 thn' };
      } else {
        if (state.year >= 200) { state.year = 0; yearS.value = 0; }
        playing = true;
        playBtn.label = { en: 'Pause', id: 'Jeda' };
      }
      dirty = true;
    },
  });

  const disturbBtn = button({
    label: { en: 'Disturbance (reset year 0)', id: 'Gangguan (ulang tahun 0)' },
    onClick: () => {
      playing = false;
      state.year = 0;
      yearS.value = 0;
      playBtn.label = { en: 'Play 200 yr', id: 'Putar 200 thn' };
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.86rem;line-height:1.45;color:var(--color-muted);margin:0';

  const lab = labPanel({
    title: { en: 'Primary vs secondary recovery speed', id: 'Kecepatan pulih suksesi primer vs sekunder' },
    filename: 'ecological-succession.csv',
    predict: {
      en: 'At Year 25 with 2,000 mm/yr rainfall, which site will have deeper soil and more species: a bare volcanic island or land recovering after a forest fire?',
      id: 'Pada Tahun ke-25 dengan curah hujan 2.000 mm/thn, lokasi mana yang tanahnya lebih dalam dan spesiesnya lebih banyak: pulau vulkanik gersang atau lahan pasca kebakaran hutan?',
    },
    procedure: [
      { en: 'Keep Annual rainfall at 2,000 mm/yr. Choose Primary succession and Record at Year 0, 25, 75, and 150.', id: 'Jaga Curah hujan di 2.000 mm/thn. Pilih Suksesi primer lalu Catat pada Tahun 0, 25, 75, dan 150.' },
      { en: 'Switch to Secondary succession and Record at Year 0, 25, and 75.', id: 'Pindah ke Suksesi sekunder lalu Catat pada Tahun 0, 25, dan 75.' },
    ],
    conclude: {
      en: 'Use two Year-25 rows from your table to explain why secondary succession reaches forest canopy far sooner than primary succession.',
      id: 'Gunakan dua baris Tahun ke-25 dari tabelmu untuk menjelaskan mengapa suksesi sekunder mencapai kanopi hutan jauh lebih cepat daripada suksesi primer.',
    },
    columns: [
      { key: 'type', label: { en: 'Succession', id: 'Suksesi' } },
      { key: 'year', label: { en: 'Year', id: 'Tahun' }, format: (v) => num(v, 0) },
      { key: 'soil', label: { en: 'Soil (cm)', id: 'Tanah (cm)' }, format: (v) => num(v, 1) },
      { key: 'canopy', label: { en: 'Canopy (%)', id: 'Kanopi (%)' }, format: (v) => num(v, 0) },
      { key: 'species', label: { en: 'Species', id: 'Spesies' }, format: (v) => num(v, 0) },
    ],
    graph: { x: 'year', y: 'species' },
    source: () => {
      const m = evaluateSuccession(state.scenario, state.year, state.rainfall);
      return {
        type: state.scenario === 'primary' ? T('Primary', 'Primer') : T('Secondary', 'Sekunder'),
        year: Math.round(m.year),
        soil: Number(m.soilCm.toFixed(1)),
        canopy: Math.round(m.canopyPct),
        species: m.species,
      };
    },
  });

  ctrlPanel.append(scSel.el, row(playBtn, disturbBtn), yearS.el, rainS.el, note, lab.el);

  function render() {
    const m = evaluateSuccession(state.scenario, state.year, state.rainfall);
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;
    note.textContent = tr(m.sc.desc);

    ctx.save();
    // Top landscape scene (58% height)
    const sceneH = Math.round(h * 0.58);
    const sky = ctx.createLinearGradient(0, 0, 0, sceneH);
    sky.addColorStop(0, '#0f2944');
    sky.addColorStop(1, '#1e4b72');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, sceneH);

    // Stage header pill
    ctx.fillStyle = 'rgba(8,19,34,0.72)';
    ctx.beginPath(); ctx.roundRect(10, 8, w - 20, 28, 8); ctx.fill();
    ctx.fillStyle = '#ffd479';
    ctx.textAlign = 'left';
    ctx.font = `700 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.fillText(`${T('Year', 'Tahun')} ${num(Math.round(m.year), 0)} — ${tr(m.stage.label)}`, 18, 26, w - 36);

    // Bedrock & growing organic topsoil layer
    const groundY = sceneH - 36;
    const soilPx = Math.round((m.soilCm / 45) * 24);
    ctx.fillStyle = '#475569'; // basalt bedrock
    ctx.fillRect(0, groundY, w, sceneH - groundY);
    if (soilPx > 0) {
      ctx.fillStyle = '#5c3d24'; // rich humus topsoil
      ctx.fillRect(0, groundY - soilPx, w, soilPx);
    }
    const surfY = groundY - soilPx;

    // Bare lava rocks visible in early primary succession
    if (state.scenario === 'primary') {
      const rockFade = Math.max(0.2, 1 - m.canopyPct / 95);
      ctx.fillStyle = `rgba(71,85,105,${rockFade})`;
      for (let i = 0; i < 6; i++) {
        const rx = 24 + i * ((w - 48) / 5);
        ctx.beginPath(); ctx.ellipse(rx, surfY + 2, 18, 8, 0, Math.PI, Math.PI * 2); ctx.fill();
      }
    }

    // Pioneer lichens & mosses (stage >= 0 when year > 0)
    if (m.year > 0 && m.canopyPct < 60) {
      ctx.fillStyle = '#a3e635';
      for (let i = 0; i < 14; i++) {
        const lx = 18 + i * ((w - 36) / 13);
        ctx.beginPath(); ctx.ellipse(lx, surfY - 1, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Grasses & ferns
    if (m.stage.idx >= 1) {
      const grassN = Math.min(26, Math.round(8 + m.species * 0.35));
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2;
      for (let i = 0; i < grassN; i++) {
        const gx = 16 + ((i * 41) % (w - 32));
        const gh = 10 + (i % 4) * 4;
        ctx.beginPath(); ctx.moveTo(gx, surfY); ctx.lineTo(gx - 3, surfY - gh); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(gx, surfY); ctx.lineTo(gx + 3, surfY - gh * 0.9); ctx.stroke();
      }
    }

    // Shrubs (stage >= 2)
    if (m.stage.idx >= 2) {
      for (let i = 0; i < 7; i++) {
        const sx = 28 + i * ((w - 56) / 6);
        const sr = 10 + Math.min(10, m.canopyPct * 0.12);
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(sx, surfY - sr * 0.7, sr, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Pioneer & Climax Trees (height & canopy scale smoothly with canopyPct)
    if (m.canopyPct > 12) {
      const nTrees = Math.min(8, Math.max(2, Math.round(m.canopyPct / 12)));
      for (let i = 0; i < nTrees; i++) {
        const tx = 36 + ((i * 79 + 22) % Math.max(40, w - 72));
        const tall = 26 + (m.canopyPct / 100) * (sceneH * 0.44) * (0.75 + (i % 3) * 0.14);
        const rad = 14 + (m.canopyPct / 100) * 20;
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tx - 4, surfY - tall, 8, tall);
        ctx.fillStyle = i % 2 === 0 ? '#15803d' : '#166534';
        ctx.beginPath(); ctx.arc(tx, surfY - tall, rad, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(tx - rad * 0.25, surfY - tall - rad * 0.2, rad * 0.65, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Soil thickness callout on ground
    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 10.5px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${T('Soil', 'Tanah')}: ${num(m.soilCm, 1)} cm`, w - 10, sceneH - 8);

    // Bottom panel: Coupled 0..200 year curve (Soil %, Canopy %, Species %)
    ctx.fillStyle = '#091524';
    ctx.fillRect(0, sceneH, w, h - sceneH);
    const gx0 = 36, gx1 = w - 16, gy0 = sceneH + 22, gy1 = h - 22;
    const gw = gx1 - gx0, gh = Math.max(36, gy1 - gy0);

    ctx.strokeStyle = '#334e6b';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(gx0, gy0); ctx.lineTo(gx0, gy1); ctx.lineTo(gx1, gy1); ctx.stroke();

    const plotSeries = (fn, color) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let yr = 0; yr <= 200; yr += 5) {
        const pt = evaluateSuccession(state.scenario, yr, state.rainfall);
        const px = gx0 + (yr / 200) * gw;
        const py = gy1 - Math.min(1, Math.max(0, fn(pt))) * gh;
        if (yr === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    };
    plotSeries((pt) => pt.soilCm / 45, '#d97706');
    plotSeries((pt) => pt.canopyPct / 100, '#22c55e');
    plotSeries((pt) => pt.species / 75, '#6ddaff');

    // Vertical current year marker
    const curX = gx0 + (m.year / 200) * gw;
    ctx.strokeStyle = '#ffd479';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(curX, gy0); ctx.lineTo(curX, gy1); ctx.stroke();
    ctx.setLineDash([]);

    // Legend & X-axis labels
    ctx.textAlign = 'left';
    ctx.font = '600 10.5px system-ui, sans-serif';
    ctx.fillStyle = '#d97706'; ctx.fillText(`— ${T('Soil', 'Tanah')}`, gx0, sceneH + 14);
    ctx.fillStyle = '#22c55e'; ctx.fillText(`— ${T('Canopy', 'Kanopi')}`, gx0 + 68, sceneH + 14);
    ctx.fillStyle = '#6ddaff'; ctx.fillText(`— ${T('Species', 'Spesies')}`, gx0 + 144, sceneH + 14);

    ctx.fillStyle = '#9db7d5';
    ctx.textAlign = 'center';
    for (const yr of [0, 50, 100, 150, 200]) {
      ctx.fillText(`${yr}`, gx0 + (yr / 200) * gw, gy1 + 14);
    }
    ctx.restore();

    const lines = [
      [`${T('Year', 'Tahun')} ${num(Math.round(m.year), 0)} · ${tr(m.stage.label)}`, '#ffd479'],
      [`${T('Soil depth', 'Kedalaman tanah')}: ${num(m.soilCm, 1)} cm   ·   ${T('Canopy', 'Kanopi')}: ${num(m.canopyPct, 0)}%   ·   ${T('Species', 'Spesies')}: ${num(m.species, 0)}`, '#65e7b1'],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });

    cv.canvas.setAttribute(
      'aria-label',
      `${tr(m.sc.name)} ${T('Year', 'Tahun')} ${Math.round(m.year)}: ${tr(m.stage.label)}, ${num(m.soilCm, 1)} cm ${T('soil', 'tanah')}, ${num(m.species, 0)} ${T('species', 'spesies')}.`,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (playing) {
      state.year = Math.min(200, state.year + (clock.reduceMotion ? 200 : dt * 28));
      yearS.value = Math.round(state.year / 5) * 5;
      if (state.year >= 200) {
        playing = false;
        playBtn.label = { en: 'Play 200 yr', id: 'Putar 200 thn' };
      }
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
