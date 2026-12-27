import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { FLOWER_PARTS, DISPERSAL_SEEDS, pollinationStage, computeDispersal } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.85 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    mode: 'pollination',
    part: 'stamen',
    agent: 'bee',
    progress: 0,
    seed: 'wind',
    wind: 4.0,
    height: 3.0,
  };
  let playing = false;
  let dirty = true;
  let lastResize = -1;

  const modeSel = select({
    label: { en: 'Activity', id: 'Kegiatan' },
    key: 'mode',
    value: state.mode,
    options: [
      { value: 'pollination', label: { en: 'Flower parts & Pollination', id: 'Bagian bunga & Penyerbukan' } },
      { value: 'dispersal', label: { en: 'Seed dispersal distance', id: 'Jarak penyebaran biji' } },
    ],
    onChange: (v) => { state.mode = v; playing = false; syncVis(); dirty = true; },
  });

  const partSel = select({
    label: { en: 'Inspect flower part', id: 'Amati bagian bunga' },
    key: 'part',
    value: state.part,
    options: Object.entries(FLOWER_PARTS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.part = v; dirty = true; },
  });

  const agentSel = select({
    label: { en: 'Pollination agent', id: 'Perantara penyerbukan' },
    key: 'agent',
    value: state.agent,
    options: [
      { value: 'bee', label: { en: 'Insect (bee)', id: 'Serangga (lebah)' } },
      { value: 'wind', label: { en: 'Wind breeze', id: 'Angin' } },
      { value: 'self', label: { en: 'Self-pollination', id: 'Penyerbukan sendiri' } },
    ],
    onChange: (v) => { state.agent = v; dirty = true; },
  });

  const progS = slider({
    label: { en: 'Life-cycle progress', id: 'Tahap penyerbukan' },
    key: 'progress',
    min: 0,
    max: 100,
    step: 1,
    value: 0,
    format: (v) => `${num(v, 0)}%`,
    onInput: (v) => { state.progress = v / 100; playing = false; playBtn.label = { en: 'Animate', id: 'Jalankan' }; dirty = true; },
  });

  const playBtn = button({
    label: { en: 'Animate', id: 'Jalankan' },
    primary: true,
    onClick: () => {
      if (playing) {
        playing = false;
        playBtn.label = { en: 'Animate', id: 'Jalankan' };
      } else {
        if (state.progress >= 0.99) { state.progress = 0; progS.value = 0; }
        playing = true;
        playBtn.label = { en: 'Pause', id: 'Jeda' };
      }
      dirty = true;
    },
  });

  const resetBtn = button({
    label: { en: 'Rewind', id: 'Ulangi' },
    onClick: () => {
      playing = false;
      state.progress = 0;
      progS.value = 0;
      playBtn.label = { en: 'Animate', id: 'Jalankan' };
      dirty = true;
    },
  });

  const seedSel = select({
    label: { en: 'Seed dispersal type', id: 'Cara penyebaran biji' },
    key: 'seed',
    value: state.seed,
    options: Object.entries(DISPERSAL_SEEDS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.seed = v; dirty = true; },
  });

  const windS = slider({
    label: { en: 'Wind speed (m/s)', id: 'Kecepatan angin (m/s)' },
    key: 'wind',
    min: 0,
    max: 12,
    step: 0.5,
    value: state.wind,
    format: (v) => `${num(v, 1)} m/s`,
    onInput: (v) => { state.wind = v; dirty = true; },
  });

  const heightS = slider({
    label: { en: 'Release height (m)', id: 'Tinggi jatuh (m)' },
    key: 'height',
    min: 1,
    max: 10,
    step: 0.5,
    value: state.height,
    format: (v) => `${num(v, 1)} m`,
    onInput: (v) => { state.height = v; dirty = true; },
  });

  const btnRow = row(playBtn, resetBtn);
  function syncVis() {
    const isPol = state.mode === 'pollination';
    partSel.el.style.display = isPol ? '' : 'none';
    agentSel.el.style.display = isPol ? '' : 'none';
    progS.el.style.display = isPol ? '' : 'none';
    btnRow.style.display = isPol ? '' : 'none';
    seedSel.el.style.display = isPol ? 'none' : '';
    windS.el.style.display = isPol ? 'none' : '';
    heightS.el.style.display = isPol ? 'none' : '';
  }

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.86rem;line-height:1.45;color:var(--color-muted);margin:0';

  const lab = labPanel({
    title: { en: 'How far do wind-dispersed seeds travel?', id: 'Seberapa jauh biji menyebar terbawa angin?' },
    filename: 'flower-seed-dispersal.csv',
    predict: {
      en: 'If wind speed doubles from 3 m/s to 6 m/s at the same tree height, will a winged meranti seed travel twice as far, four times as far, or the same distance?',
      id: 'Jika kecepatan angin menjadi dua kali lipat dari 3 m/s ke 6 m/s pada tinggi pohon yang sama, apakah biji meranti bersayap terbang dua kali lebih jauh, empat kali lebih jauh, atau sama jauhnya?',
    },
    procedure: [
      { en: 'Switch Activity to Seed dispersal distance and pick Wind — Winged meranti / dandelion.', id: 'Ubah Kegiatan ke Jarak penyebaran biji lalu pilih Angin — Biji bersayap meranti / dandelion.' },
      { en: 'Keep Release height at 3.0 m. Record dispersal distance at wind speeds 0, 3, 6, 9, and 12 m/s.', id: 'Jaga Tinggi jatuh di 3,0 m. Catat jarak penyebaran pada kecepatan angin 0; 3; 6; 9; dan 12 m/s.' },
      { en: 'Keep the height at 3 m. Choose Explosive pod and record at 0 and 6 m/s. Compare the pictures before calculating.', id: 'Pertahankan tinggi 3 m. Pilih Letupan buah dan catat pada 0 dan 6 m/s. Bandingkan gambarnya sebelum menghitung.' },
    ],
    conclude: {
      en: 'Find two rows for each method at 0 and 6 m/s. Which distance changes more? Use all four measurements. Why might spreading away from the parent help a seedling?',
      id: 'Cari dua baris untuk setiap cara pada 0 dan 6 m/s. Jarak mana yang lebih banyak berubah? Gunakan keempat hasilnya. Mengapa tumbuh jauh dari induk bisa membantu kecambah?',
    },
    columns: [
      { key: 'seed', label: { en: 'Method', id: 'Cara' } },
      { key: 'wind', label: { en: 'Wind (m/s)', id: 'Angin (m/s)' }, format: (v) => num(v, 1) },
      { key: 'height', label: { en: 'Height (m)', id: 'Tinggi (m)' }, format: (v) => num(v, 1) },
      { key: 'dist', label: { en: 'Distance (m)', id: 'Jarak (m)' }, format: (v) => num(v, 1) },
    ],
    graph: { x: 'wind', y: 'dist' },
    source: () => {
      if (state.mode !== 'dispersal') throw new Error(T('Choose Seed dispersal distance first.', 'Pilih Jarak penyebaran biji dahulu.'));
      const m = computeDispersal(state.seed, state.wind, state.height);
      return {
        seed: tr(m.seed.name).split('—')[0].trim(),
        wind: m.windSpeed,
        height: m.releaseHeight,
        dist: Number(m.distance.toFixed(1)),
      };
    },
  });

  ctrlPanel.append(modeSel.el, partSel.el, agentSel.el, btnRow, progS.el, seedSel.el, windS.el, heightS.el, note, lab.el);
  syncVis();

  function renderPollination(ctx, w, h) {
    const p = state.progress;
    const st = pollinationStage(p);
    const partInfo = FLOWER_PARTS[state.part];
    note.textContent = `${tr(partInfo.name)}: ${tr(partInfo.role)}`;

    const cx = w * 0.5;
    const baseY = h * 0.78;
    const petalFade = p > 0.78 ? Math.max(0.15, 1 - (p - 0.78) * 3.8) : 1;
    const fruitGrow = p > 0.75 ? (p - 0.75) / 0.25 : 0;

    // Stem
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(cx, baseY + 10); ctx.lineTo(cx, h - 8); ctx.stroke();

    // Petals (fade/drop as fruit forms)
    ctx.save();
    ctx.globalAlpha = petalFade;
    const petalGlow = state.part === 'petal';
    const petalAngles = [-1.0, -0.5, 0.5, 1.0];
    for (const a of petalAngles) {
      ctx.save();
      ctx.translate(cx, baseY - 12);
      ctx.rotate(a);
      ctx.fillStyle = petalGlow ? '#fb7185' : '#f43f5e';
      ctx.strokeStyle = petalGlow ? '#fef08a' : '#be123c';
      ctx.lineWidth = petalGlow ? 3 : 1.5;
      ctx.beginPath();
      ctx.ellipse(0, -64, 24, 58, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Sepals
    const sepGlow = state.part === 'sepal';
    for (const dir of [-1, 1]) {
      ctx.fillStyle = sepGlow ? '#4ade80' : '#16a34a';
      ctx.strokeStyle = sepGlow ? '#fef08a' : '#14532d';
      ctx.lineWidth = sepGlow ? 2.8 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.quadraticCurveTo(cx + dir * 48, baseY + 6, cx + dir * 68, baseY - 18);
      ctx.quadraticCurveTo(cx + dir * 32, baseY - 14, cx, baseY - 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Stamens (left & right filaments + golden anthers)
    const stamGlow = state.part === 'stamen';
    const antherPos = [];
    for (const dir of [-1, 1]) {
      const ax = cx + dir * 56;
      const ay = baseY - 94;
      antherPos.push([ax, ay]);
      ctx.strokeStyle = stamGlow ? '#fef08a' : '#a3e635';
      ctx.lineWidth = stamGlow ? 4 : 3;
      ctx.beginPath();
      ctx.moveTo(cx + dir * 12, baseY - 14);
      ctx.quadraticCurveTo(cx + dir * 42, baseY - 46, ax, ay);
      ctx.stroke();

      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = stamGlow ? '#ffffff' : '#a16207';
      ctx.lineWidth = stamGlow ? 2.6 : 1.5;
      ctx.beginPath();
      ctx.ellipse(ax, ay, 11, 6, dir * 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Pistil: Ovary (swells into green-orange fruit in stage 4!) + Style + Stigma
    const ovR = 24 + fruitGrow * 22;
    const ovY = baseY - 24;
    const stigY = baseY - 118;
    const ovGlow = state.part === 'ovary';
    const stigGlow = state.part === 'stigma';

    // Style & Stigma
    ctx.strokeStyle = stigGlow ? '#fef08a' : '#86efac';
    ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(cx, ovY - ovR * 0.7); ctx.lineTo(cx, stigY); ctx.stroke();
    ctx.fillStyle = stigGlow ? '#fef08a' : '#4ade80';
    ctx.beginPath(); ctx.ellipse(cx, stigY, 16, 7, 0, 0, Math.PI * 2); ctx.fill();

    // Ovary bulb
    ctx.fillStyle = fruitGrow > 0.3 ? '#84cc16' : '#4ade80';
    ctx.strokeStyle = ovGlow ? '#fef08a' : '#15803d';
    ctx.lineWidth = ovGlow ? 3 : 2;
    ctx.beginPath(); ctx.ellipse(cx, ovY, ovR * 0.9, ovR, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Ovules / developing seeds inside ovary
    for (const [ox, oy] of [[-7, -5], [7, -5], [0, 8]]) {
      ctx.fillStyle = p > 0.72 ? '#78350f' : '#fef3c7';
      ctx.beginPath(); ctx.ellipse(cx + ox * (1 + fruitGrow * 0.4), ovY + oy * (1 + fruitGrow * 0.4), 4.5 + fruitGrow * 2, 3.5 + fruitGrow * 1.5, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Stage 1: Pollen moving from anther to stigma (0..0.30)
    const tPol = Math.min(1, p / 0.30);
    const [a0x, a0y] = antherPos[0];
    const px = a0x + (cx - a0x) * tPol;
    const py = a0y + (stigY - a0y) * tPol - Math.sin(tPol * Math.PI) * 34;

    if (p > 0 && p <= 0.34 && state.agent === 'bee') {
      // Friendly stylized bee carrying pollen
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.ellipse(px - 10, py - 10, 11, 7, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(px - 13, py - 16, 3, 12);
      ctx.fillRect(px - 7, py - 16, 3, 12);
      ctx.fillStyle = 'rgba(224,242,254,0.8)';
      ctx.beginPath(); ctx.ellipse(px - 11, py - 18, 6, 4, -0.4, 0, Math.PI * 2); ctx.fill();
    }
    if (p > 0 && p <= 0.34 && state.agent === 'wind') {
      ctx.strokeStyle = 'rgba(186,230,253,0.65)';
      ctx.lineWidth = 1.6;
      for (const wy of [stigY - 12, stigY + 8]) {
        ctx.beginPath(); ctx.moveTo(cx - 110, wy); ctx.lineTo(cx + 110, wy); ctx.stroke();
      }
    }

    // Pollen grain dot
    if (p > 0) {
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
    }

    // Stage 2: Pollen tube growing down style (0.28..0.60)
    if (p >= 0.28) {
      const tTube = Math.min(1, (p - 0.28) / 0.32);
      const endY = stigY + (ovY - stigY) * tTube;
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx, stigY); ctx.lineTo(cx, endY); ctx.stroke();
    }

    // Stage 3: Fertilization glow in ovule
    if (p >= 0.58 && p < 0.85) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(cx, ovY + 4, 14, 0, Math.PI * 2); ctx.stroke();
    }

    // Stage header pill
    ctx.fillStyle = '#152c46';
    ctx.beginPath(); ctx.roundRect(12, 10, w - 24, 34, 8); ctx.fill();
    ctx.fillStyle = '#ffd479';
    ctx.textAlign = 'center';
    ctx.font = `700 ${w < 440 ? 11.5 : 13.5}px system-ui, sans-serif`;
    ctx.fillText(tr(st.label), w / 2, 31, w - 36);

    return {
      lines: [
        [tr(st.label), '#ffd479'],
        [`${tr(partInfo.name)}: ${tr(partInfo.role)}`, '#e4efff'],
      ],
      aria: `${tr(st.label)}. ${tr(partInfo.name)}: ${tr(partInfo.role)}`,
    };
  }

  function renderDispersal(ctx, w, h) {
    const m = computeDispersal(state.seed, state.wind, state.height);
    note.textContent = tr(m.seed.mechanism);

    const groundY = h - 42;
    const x0 = 56;
    const x1 = w - 24;
    const maxDist = Math.max(40, Math.min(160, m.distance * 1.15));
    const scaleX = (x1 - x0) / maxDist;
    const treeH = Math.min(groundY - 54, 42 + m.releaseHeight * 14);
    const launchY = groundY - treeH;

    // Ground / shoreline
    ctx.fillStyle = state.seed === 'water' ? '#0284c7' : '#166534';
    ctx.fillRect(0, groundY, w, h - groundY);

    // Parent tree / plant
    ctx.fillStyle = '#78350f';
    ctx.fillRect(x0 - 7, launchY, 14, treeH);
    ctx.fillStyle = '#22c55e';
    ctx.beginPath(); ctx.arc(x0, launchY, 26, 0, Math.PI * 2); ctx.fill();

    // Seed landing path
    const landX = Math.min(x1 - 8, x0 + m.distance * scaleX);
    ctx.strokeStyle = '#ffd479';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(x0, launchY);
    if (state.seed === 'explosive') {
      ctx.quadraticCurveTo((x0 + landX) / 2, launchY - 36, landX, groundY - 4);
    } else if (state.seed === 'water') {
      ctx.lineTo(x0 + 18, groundY - 4);
      ctx.lineTo(landX, groundY - 4);
    } else {
      ctx.quadraticCurveTo(x0 + (landX - x0) * 0.45, launchY + (groundY - launchY) * 0.25, landX, groundY - 4);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Seed icon at landing spot
    ctx.fillStyle = '#fde047';
    ctx.beginPath(); ctx.arc(landX, groundY - 6, 7, 0, Math.PI * 2); ctx.fill();

    // Ruler scale ticks along ground
    ctx.fillStyle = '#e4efff';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const stepM = maxDist > 100 ? 30 : maxDist > 50 ? 20 : 10;
    for (let d = 0; d <= maxDist; d += stepM) {
      const tx = x0 + d * scaleX;
      if (tx > x1) break;
      ctx.fillText(`${d} m`, tx, groundY + 18);
    }

    // Distance callout banner
    ctx.fillStyle = '#152c46';
    ctx.beginPath(); ctx.roundRect(14, 12, w - 28, 36, 8); ctx.fill();
    ctx.fillStyle = '#65e7b1';
    ctx.font = `700 ${w < 440 ? 12 : 14}px system-ui, sans-serif`;
    ctx.fillText(`${tr(m.seed.name)} → ${num(m.distance, 1)} m`, w / 2, 35, w - 40);

    return {
      lines: [
        [`${T('Dispersal distance', 'Jarak penyebaran')}: ${num(m.distance, 1)} m   (${T('Wind', 'Angin')}: ${num(m.windSpeed, 1)} m/s, ${T('Height', 'Tinggi')}: ${num(m.releaseHeight, 1)} m)`, '#65e7b1'],
        [tr(m.seed.mechanism), '#e4efff'],
      ],
      aria: `${tr(m.seed.name)}: ${num(m.distance, 1)} m.`,
    };
  }

  function render() {
    const { ctx, width: w, height: h } = cv;
    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#0f2338');
    bg.addColorStop(1, '#081524');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const out = state.mode === 'pollination' ? renderPollination(ctx, w, h) : renderDispersal(ctx, w, h);
    ctx.restore();

    cv.readout(0, 0, 1500, out.lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    out.lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });
    cv.canvas.setAttribute('aria-label', out.aria);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (playing && state.mode === 'pollination') {
      state.progress = Math.min(1, state.progress + (clock.reduceMotion ? 1 : dt / 4.5));
      progS.value = Math.round(state.progress * 100);
      if (state.progress >= 1) {
        playing = false;
        playBtn.label = { en: 'Animate', id: 'Jalankan' };
      }
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
