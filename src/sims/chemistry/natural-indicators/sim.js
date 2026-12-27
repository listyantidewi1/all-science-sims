import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { INDICATORS, LIQUIDS, indicatorColorForPh, testKitchenLiquid } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.86 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { ind: 'telang', liq: 'lime', drops: 5 };
  let dropAnim = 0;
  let dirty = true;
  let lastResize = -1;

  const indSel = select({
    label: { en: 'Plant indicator', id: 'Indikator alami' },
    key: 'indicator',
    value: state.ind,
    options: Object.entries(INDICATORS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.ind = v; dropAnim = 1; dirty = true; },
  });

  const liqSel = select({
    label: { en: 'Kitchen liquid', id: 'Cairan dapur' },
    key: 'liquid',
    value: state.liq,
    options: Object.entries(LIQUIDS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.liq = v; dropAnim = 1; dirty = true; },
  });

  const dropsS = slider({
    label: { en: 'Drops of plant extract', id: 'Tetes ekstrak tumbuhan' },
    key: 'drops',
    min: 0,
    max: 10,
    step: 1,
    value: state.drops,
    format: (v) => `${num(v, 0)}`,
    onInput: (v) => { state.drops = v; dropAnim = 1; dirty = true; },
  });

  const addDropBtn = button({
    label: { en: 'Add 1 drop', id: 'Tambah 1 tetes' },
    primary: true,
    onClick: () => {
      state.drops = Math.min(10, state.drops + 1);
      dropsS.value = state.drops;
      dropAnim = 1;
      dirty = true;
    },
  });

  const rinseBtn = button({
    label: { en: 'Rinse tube', id: 'Bilas tabung' },
    onClick: () => {
      state.drops = 0;
      dropsS.value = 0;
      dropAnim = 0;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Colours show typical classroom results with fresh warm-water flower or spice extracts. Always test safe food-grade liquids and never taste lab samples.',
    'Warna menunjukkan hasil umum praktikum memakai ekstrak bunga atau rimpang segar dalam air hangat. Gunakan cairan aman dan jangan mencicipi sampel percobaan.',
  );

  const lab = labPanel({
    title: { en: 'Classify five kitchen liquids', id: 'Kelompokkan lima cairan dapur' },
    filename: 'natural-indicators-observations.csv',
    predict: {
      en: 'Butterfly pea flower tea is deep blue in plain water. What colour do you think it turns when you squeeze lime juice into it, and when you add soap water?',
      id: 'Teh bunga telang berwarna biru tua di air biasa. Menurutmu berubah jadi warna apa saat diberi perasan jeruk nipis, dan saat diberi air sabun?',
    },
    procedure: [
      { en: 'Choose Butterfly pea flower and keep Drops at 5 for every test (fair test).', id: 'Pilih Bunga telang dan jaga jumlah Tetes tetap 5 pada tiap uji (uji adil).' },
      { en: 'Test Lime juice, Plain water, Baking soda water, Soapy water, and Mystery kitchen drink, pressing Record after each.', id: 'Uji Air jeruk nipis, Air mineral, Larutan soda kue, Air sabun, dan Minuman dapur misteri, lalu tekan Catat setelah tiap uji.' },
      { en: 'With five drops of turmeric, compare lime juice, plain water, soapy water and the mystery drink. Record each colour.', id: 'Gunakan lima tetes kunyit untuk membandingkan air jeruk nipis, air mineral, air sabun, dan minuman misteri. Catat setiap warna.' },
    ],
    conclude: {
      en: 'Which known sample has the most similar colours? Decide whether the Mystery kitchen drink is an acid, neutral, or base, and explain why turmeric alone could not prove it.',
      id: 'Warna sampel mana yang paling mirip? Tentukan apakah Minuman dapur misteri bersifat asam, netral, atau basa, dan jelaskan mengapa kunyit saja tidak bisa membuktikannya.',
    },
    columns: [
      { key: 'indicator', label: { en: 'Indicator', id: 'Indikator' } },
      { key: 'liquid', label: { en: 'Liquid', id: 'Cairan' } },
      { key: 'drops', label: { en: 'Drops', id: 'Tetes' }, format: (v) => num(v, 0) },
      { key: 'color', label: { en: 'Colour seen', id: 'Warna terlihat' } },
      { key: 'type', label: { en: 'Group', id: 'Kelompok' } },
    ],
    graph: false,
    source: () => {
      const m = testKitchenLiquid(state.ind, state.liq, state.drops);
      return {
        indicator: tr(m.ind.name).split('(')[0].trim(),
        liquid: tr(m.liq.name),
        drops: m.drops,
        color: tr(m.colorLabel),
        type: m.drops > 0 && !m.liq.mystery ? tr(m.kindLabel) : null,
      };
    },
  });

  ctrlPanel.append(indSel.el, liqSel.el, dropsS.el, row(addDropBtn, rinseBtn), note, lab.el);

  function drawTube(ctx, x, y, w, h, fillCss, title, active) {
    // Tube fluid
    const top = y + h * 0.34;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x + 2, y, w - 4, h, [4, 4, w / 2, w / 2]);
    ctx.clip();
    ctx.fillStyle = fillCss;
    ctx.fillRect(x, top, w, h);
    // Meniscus highlight
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillRect(x + 3, top, w - 6, 4);
    ctx.restore();

    // Glass rim
    ctx.strokeStyle = active ? '#ffd479' : '#94b2d4';
    ctx.lineWidth = active ? 2.6 : 1.6;
    ctx.beginPath();
    ctx.roundRect(x + 2, y, w - 4, h, [4, 4, w / 2, w / 2]);
    ctx.stroke();

    // Label below
    ctx.fillStyle = active ? '#ffd479' : '#cfe4ff';
    ctx.font = `${active ? '700' : '500'} 10.5px system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(title, x + w / 2, y + h + 15, w + 24);
  }

  function render() {
    const m = testKitchenLiquid(state.ind, state.liq, state.drops);
    const { ctx, width: w, height: h } = cv;
    const compact = w < 440;

    ctx.save();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#10243b');
    bg.addColorStop(1, '#091524');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Header
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e4efff';
    ctx.font = `700 ${compact ? 13.5 : 16}px system-ui, sans-serif`;
    ctx.fillText(tr(m.ind.name), 14, 24);
    ctx.fillStyle = '#9db7d5';
    ctx.font = `500 ${compact ? 11 : 12}px system-ui, sans-serif`;
    ctx.fillText(`${T('Natural dye', 'Zat warna alami')}: ${tr(m.ind.pigment)}`, 14, 42);

    // Left: Active test tube + dropper
    const tubeW = compact ? 56 : 70;
    const tubeH = Math.min(150, h * 0.45);
    const tubeX = compact ? 36 : 64;
    const tubeY = 92;

    // Pipette dropper above active tube
    const pipX = tubeX + tubeW / 2;
    ctx.fillStyle = '#475569';
    ctx.beginPath(); ctx.roundRect(pipX - 9, 48, 18, 14, 7); ctx.fill();
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.moveTo(pipX - 5, 62); ctx.lineTo(pipX + 5, 62);
    ctx.lineTo(pipX + 2, 82); ctx.lineTo(pipX - 2, 82);
    ctx.closePath(); ctx.fill();
    // Colored extract inside pipette tip
    ctx.fillStyle = m.ind.extractColor;
    ctx.fillRect(pipX - 2, 72, 4, 10);

    // Animated falling drop
    if (dropAnim > 0 && state.drops > 0) {
      const dy = 84 + (1 - dropAnim) * (tubeH * 0.34);
      ctx.fillStyle = m.ind.extractColor;
      ctx.beginPath();
      ctx.arc(pipX, dy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    drawTube(ctx, tubeX, tubeY, tubeW, tubeH, m.css, tr(m.liq.name), true);

    // Wooden rack bar behind tube
    ctx.fillStyle = '#78350f';
    ctx.fillRect(tubeX - 18, tubeY + tubeH - 8, tubeW + 36, 10);

    // Right: Reference colour key for Acid / Neutral / Base with this plant indicator
    const rx = tubeX + tubeW + (compact ? 28 : 48);
    const rw = w - rx - 14;
    ctx.fillStyle = '#152c46';
    ctx.beginPath(); ctx.roundRect(rx, 64, rw, 108, 10); ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#9db7d5';
    ctx.font = `700 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    ctx.fillText(T('Colour chart for this plant', 'Peta warna tumbuhan ini'), rx + 10, 84);

    const refs = [
      { ph: 2.4, tag: T('Acid', 'Asam') },
      { ph: 7.0, tag: T('Neutral', 'Netral') },
      { ph: 10.5, tag: T('Base', 'Basa') },
    ];
    const swW = (rw - 28) / 3;
    refs.forEach((r, i) => {
      const sx = rx + 10 + i * (swW + 4);
      const col = indicatorColorForPh(state.ind, r.ph).rgb;
      ctx.fillStyle = `rgb(${col[0]},${col[1]},${col[2]})`;
      ctx.beginPath(); ctx.roundRect(sx, 94, swW, 38, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.stroke();
      ctx.fillStyle = '#e4efff';
      ctx.font = `600 ${compact ? 10.5 : 12}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(r.tag, sx + swW / 2, 150);
    });

    // Bottom: Result summary badge
    const by = 184;
    const bh = Math.max(58, h - by - 14);
    ctx.fillStyle = '#152c46';
    ctx.beginPath(); ctx.roundRect(rx, by, rw, bh, 10); ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd479';
    ctx.font = `700 ${compact ? 12 : 14}px system-ui, sans-serif`;
    ctx.fillText(tr(m.colorLabel), rx + 12, by + 22, rw - 20);
    ctx.fillStyle = '#cfe4ff';
    ctx.font = `600 ${compact ? 11 : 12.5}px system-ui, sans-serif`;
    const resultMsg = state.drops === 0
      ? T('Add drops of plant extract to test!', 'Tambahkan tetes ekstrak untuk menguji!')
      : m.liq.mystery
        ? T('Compare with the colour chart above!', 'Bandingkan dengan peta warna di atas!')
        : `${T('Liquid type', 'Sifat cairan')}: ${tr(m.kindLabel)} (pH ≈ ${num(m.liq.ph, 1)})`;
    ctx.fillText(resultMsg, rx + 12, by + 44, rw - 20);
    ctx.restore();

    const lines = [
      [`${tr(m.liq.name)} + ${num(m.drops, 0)} ${T('drops', 'tetes')} ${tr(m.ind.name).split('(')[0].trim()} → ${tr(m.colorLabel)}`, '#ffd479'],
      [state.drops === 0 ? T('No indicator added yet.', 'Belum ada indikator diteteskan.') : (m.liq.mystery ? T('Mystery sample: use colour change to decide acid, neutral, or base.', 'Sampel misteri: pakai perubahan warna untuk menentukan asam, netral, atau basa.') : `${T('Classification', 'Klasifikasi')}: ${tr(m.kindLabel)} (pH ${num(m.liq.ph, 1)})`), '#e4efff'],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });

    cv.canvas.setAttribute(
      'aria-label',
      `${tr(m.ind.name)} ${T('in', 'dalam')} ${tr(m.liq.name)}: ${tr(m.colorLabel)}.`,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (dropAnim > 0) {
      dropAnim = Math.max(0, dropAnim - (clock.reduceMotion ? 1 : dt * 2.6));
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
