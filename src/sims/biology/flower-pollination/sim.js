import { flower, landscape } from './illustration.js';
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

  const cv = createCanvas(stage, { aspect: (w) => w / Math.max(390,Math.min(550,w*.68)) });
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

  function renderPollination(ctx,w,h) {
    const stage = pollinationStage(state.progress);
    const part = FLOWER_PARTS[state.part];
    note.textContent = T('A cutaway shows one ovule. Pollen and the bee are enlarged.','Pada potongan bunga ini kamu bisa melihat satu bakal biji. Serbuk sari dan lebah diperbesar.');
    flower(ctx,w,h,state);
    const phase = [
      T('Pollination','Penyerbukan'), T('Pollen tube','Buluh serbuk sari'),
      T('Fertilization','Pembuahan'), T('Fruit and seed','Buah dan biji'),
    ][stage.idx];
    ctx.textAlign='center';
    ctx.font='bold 16px system-ui'; ctx.fillStyle='#ffdf86';
    ctx.fillText((stage.idx+1)+' / 4   '+phase,w/2,24);
    ctx.font='600 13px system-ui'; ctx.fillStyle='#f0f7fa';
    ctx.fillText(tr(part.name),w/2,47);
    const lines = [[tr(stage.label),'#ffd479'],[tr(part.role),'#e4efff']];
    return {lines,aria:tr(stage.label)+'. '+tr(part.name)+'. '+tr(part.role)};
  }

  function renderDispersal(ctx,w,h) {
    const m = computeDispersal(state.seed,state.wind,state.height);
    note.textContent = T('Read horizontal distance on the ruler. Height has a separate scale.','Baca jarak mendatar pada penggaris. Skala ketinggian berbeda.');
    landscape(ctx,w,h,state.seed,m);
    const title = tr(m.seed.name).split('—')[0].trim()+' · '+num(m.distance,1)+' m';
    ctx.fillStyle='#7beab6'; ctx.textAlign='center'; ctx.font='700 17px system-ui';
    ctx.fillText(title,w/2,23);
    ctx.font='600 13px system-ui'; ctx.fillStyle='#d6e7f1';
    ctx.fillText(T('Wind','Angin')+' '+num(m.windSpeed,1)+' m/s   ·   '+T('Height','Tinggi')+' '+num(m.releaseHeight,1)+' m',w/2,48);
    return {
      lines:[[tr(m.seed.name)+' · '+num(m.distance,1)+' m','#65e7b1'],[tr(m.seed.mechanism),'#e4efff']],
      aria:tr(m.seed.name)+' · '+num(m.distance,1)+' m. '+tr(m.seed.mechanism),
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
