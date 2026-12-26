import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { GRID_SIZE, IMAGES, KERNELS, convolveAt, convolveImage } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 480 ? 0.72 : 1.56) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    image: 'house',
    kernel: 'sobelX',
    strength: 1.0,
    row: 3,
    col: 5,
    playing: false,
  };
  let dirty = true;
  let lastResize = -1;
  let scanAccum = 0;

  const imgSel = select({
    label: { en: 'Test image (10×10)', id: 'Citra uji (10×10)' },
    key: 'image',
    value: state.image,
    options: Object.entries(IMAGES).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => {
      state.image = k;
      const [r, c] = IMAGES[k].defaultPixel;
      state.row = r; state.col = c;
      dirty = true;
    },
  });

  const kerSel = select({
    label: { en: '3×3 Convolution kernel', id: 'Kernel konvolusi 3×3' },
    key: 'kernel',
    value: state.kernel,
    options: Object.entries(KERNELS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => { state.kernel = k; dirty = true; },
  });

  const strS = slider({
    label: { en: 'Filter strength', id: 'Kekuatan filter' },
    key: 'strength', min: 0, max: 2, step: 0.1, value: state.strength,
    format: (v) => `${num(v, 1)}×`,
    onInput: (v) => { state.strength = v; dirty = true; },
  });

  const playBtn = button({
    label: { en: 'Scan pixels', id: 'Pindai piksel' },
    primary: true,
    onClick: () => {
      state.playing = !state.playing;
      playBtn.label = state.playing ? { en: 'Pause scan', id: 'Jeda pindai' } : { en: 'Scan pixels', id: 'Pindai piksel' };
    },
  });

  const stepBtn = button({
    label: { en: 'Next pixel →', id: 'Piksel berikutnya →' },
    onClick: () => {
      state.playing = false;
      playBtn.label = { en: 'Scan pixels', id: 'Pindai piksel' };
      const idx = (state.row * GRID_SIZE + state.col + 1) % (GRID_SIZE * GRID_SIZE);
      state.row = Math.floor(idx / GRID_SIZE);
      state.col = idx % GRID_SIZE;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'Tap any cell on the Input or Output grid to center the 3×3 window there. Edge filters take |sum| clamped to 0–255; Emboss adds +128; borders use edge clamping.',
    'Ketuk sel mana saja pada kisi Masukan atau Keluaran untuk menempatkan jendela 3×3 di sana. Filter tepi mengambil |jumlah| dibatasi 0–255; Embos menambah +128; tepi menggunakan penjepitan batas.',
  );

  const lab = labPanel({
    title: { en: 'How Kernels Transform Pixels', id: 'Cara Kernel Mengubah Piksel' },
    filename: 'image-convolution-lab.csv',
    predict: {
      en: 'If you run Sobel X (vertical edge detector) on a completely flat patch of identical brightness (200 everywhere), what output brightness will you get?',
      id: 'Jika kamu menjalankan Sobel X (detektor tepi vertikal) pada area rata dengan kecerahan seragam (semuanya 200), berapa kecerahan keluarannya?',
    },
    procedure: [
      { en: 'Select House and tap pixel (r=3, c=5) inside the roof. Compare Identity, Box Blur, and Sobel X — press Record for each.', id: 'Pilih Rumah lalu ketuk piksel (r=3, c=5) di area atap. Bandingkan Identitas, Kabur Kotak, dan Sobel X — tekan Catat tiap kali.' },
      { en: 'Tap a vertical wall edge like (r=5, c=2). Record Sobel X vs Sobel Y and compare raw sums.', id: 'Ketuk tepi dinding vertikal seperti (r=5, c=2). Catat Sobel X dibanding Sobel Y lalu bandingkan jumlah mentahnya.' },
      { en: 'Switch to Sharpen and raise strength from 0.0× to 1.5×. Notice how contrast (std dev) changes.', id: 'Pindah ke Pertajam lalu naikkan kekuatan dari 0,0× ke 1,5×. Amati perubahan kontras (simpangan baku).' },
    ],
    conclude: {
      en: 'Explain why edge kernels have weights that sum to 0, while blur and sharpen kernels have weights that sum to 1.',
      id: 'Jelaskan mengapa bobot kernel tepi berjumlah 0, sedangkan bobot kernel kabur dan pertajam berjumlah 1.',
    },
    columns: [
      { key: 'image', label: { en: 'Image', id: 'Citra' } },
      { key: 'kernel', label: { en: 'Kernel', id: 'Kernel' } },
      { key: 'pos', label: { en: 'Pixel (r,c)', id: 'Piksel (r,c)' } },
      { key: 'rawSum', label: { en: 'Raw Σ', id: 'Σ mentah' }, format: (v) => num(v, 1) },
      { key: 'output', label: { en: 'Out (0–255)', id: 'Kel (0–255)' }, format: (v) => num(v, 0) },
      { key: 'contrast', label: { en: 'Contrast σ', id: 'Kontras σ' }, format: (v) => num(v, 1) },
    ],
    source: () => {
      const img = IMAGES[state.image];
      const ker = KERNELS[state.kernel];
      const cell = convolveAt(img.pixels, state.kernel, state.row, state.col, state.strength);
      const full = convolveImage(img.pixels, state.kernel, state.strength);
      return {
        image: T(img.name.en, img.name.id),
        kernel: T(ker.short.en, ker.short.id),
        pos: `(${state.row},${state.col})`,
        rawSum: Number(cell.rawSum.toFixed(1)),
        output: cell.output,
        contrast: Number(full.stats.contrast.toFixed(1)),
      };
    },
  });

  ctrlPanel.append(imgSel.el, kerSel.el, strS.el, row(playBtn, stepBtn), note, lab.el);

  let layoutBoxes = null;

  function computeLayout(W, H) {
    const narrow = W < 480;
    if (narrow) {
      const pad = 10;
      const gSize = Math.floor(Math.min((W - 3 * pad) / 2, H * 0.42));
      const topY = 26;
      const inBox = { x: pad, y: topY, size: gSize };
      const outBox = { x: W - pad - gSize, y: topY, size: gSize };
      const kBox = { x: pad, y: topY + gSize + 18, w: W - 2 * pad, h: H - (topY + gSize + 26) };
      return { narrow, inBox, outBox, kBox };
    }
    const pad = 14;
    const gSize = Math.floor(Math.min((W - 4 * pad) * 0.34, H - 56));
    const topY = Math.floor((H - gSize) / 2) + 8;
    const inBox = { x: pad, y: topY, size: gSize };
    const outBox = { x: W - pad - gSize, y: topY, size: gSize };
    const midX = inBox.x + gSize + 12;
    const midW = outBox.x - midX - 12;
    const kBox = { x: midX, y: 18, w: midW, h: H - 30 };
    return { narrow, inBox, outBox, kBox };
  }

  function handlePointer(e) {
    if (!layoutBoxes) return;
    const rect = cv.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    for (const box of [layoutBoxes.inBox, layoutBoxes.outBox]) {
      if (x >= box.x && x < box.x + box.size && y >= box.y && y < box.y + box.size) {
        const c = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(((x - box.x) / box.size) * GRID_SIZE)));
        const r = Math.min(GRID_SIZE - 1, Math.max(0, Math.floor(((y - box.y) / box.size) * GRID_SIZE)));
        state.row = r; state.col = c;
        dirty = true;
        return;
      }
    }
  }
  cv.canvas.style.cursor = 'pointer';
  cv.canvas.addEventListener('pointerdown', handlePointer);

  function drawGrid(ctx, grid, box, title, highlightMode) {
    const cell = box.size / GRID_SIZE;
    const fs = Math.max(11, Math.min(13, Math.round(box.size * 0.068)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#e4efff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(title, box.x + box.size / 2, box.y - 5);

    for (let r = 0; r < GRID_SIZE; r++) {
      for (let c = 0; c < GRID_SIZE; c++) {
        const v = Math.round(grid[r][c]);
        ctx.fillStyle = `rgb(${v},${v},${v})`;
        ctx.fillRect(box.x + c * cell, box.y + r * cell, cell + 0.4, cell + 0.4);
      }
    }
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 0.7;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath(); ctx.moveTo(box.x + i * cell, box.y); ctx.lineTo(box.x + i * cell, box.y + box.size); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(box.x, box.y + i * cell); ctx.lineTo(box.x + box.size, box.y + i * cell); ctx.stroke();
    }

    if (highlightMode === 'window') {
      const r0 = Math.max(0, state.row - 1);
      const c0 = Math.max(0, state.col - 1);
      const r1 = Math.min(GRID_SIZE - 1, state.row + 1);
      const c1 = Math.min(GRID_SIZE - 1, state.col + 1);
      ctx.strokeStyle = '#ffd479';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(box.x + c0 * cell, box.y + r0 * cell, (c1 - c0 + 1) * cell, (r1 - r0 + 1) * cell);
      ctx.strokeStyle = '#6ddaff';
      ctx.lineWidth = 2;
      ctx.strokeRect(box.x + state.col * cell, box.y + state.row * cell, cell, cell);
    } else {
      ctx.strokeStyle = '#65e7b1';
      ctx.lineWidth = 2.8;
      ctx.strokeRect(box.x + state.col * cell, box.y + state.row * cell, cell, cell);
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    layoutBoxes = computeLayout(W, H);
    const { narrow, inBox, outBox, kBox } = layoutBoxes;

    const img = IMAGES[state.image];
    const ker = KERNELS[state.kernel];
    const full = convolveImage(img.pixels, state.kernel, state.strength);
    const cellRes = convolveAt(img.pixels, state.kernel, state.row, state.col, state.strength);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0e1d34');
    bg.addColorStop(1, '#081120');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    drawGrid(ctx, img.pixels, inBox, T('Input (click pixel)', 'Masukan (klik piksel)'), 'window');
    drawGrid(ctx, full.output, outBox, T('Filtered Output', 'Keluaran Terfilter'), 'pixel');

    // Middle/bottom kernel breakdown card
    ctx.fillStyle = 'rgba(15,28,48,0.88)';
    ctx.strokeStyle = 'rgba(109,218,255,0.24)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(kBox.x, kBox.y, kBox.w, kBox.h, 10);
    ctx.fill();
    ctx.stroke();

    const fs = Math.max(10, Math.min(12, Math.round(W * 0.018)));
    ctx.font = `700 ${fs + 1}px ${FONT}`;
    ctx.fillStyle = '#ffd479';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(`${T(ker.short.en, ker.short.id)} · (${state.row},${state.col})`, kBox.x + kBox.w / 2, kBox.y + 8);

    // 3x3 grid showing pixel × weight
    const cellW = Math.min((kBox.w - 20) / 3, narrow ? 96 : 64);
    const cellH = Math.min((kBox.h - 92) / 3, narrow ? 38 : 42);
    const gx0 = kBox.x + (kBox.w - cellW * 3) / 2;
    const gy0 = kBox.y + 28;

    cellRes.terms.forEach((term, idx) => {
      const rr = Math.floor(idx / 3);
      const cc = idx % 3;
      const x = gx0 + cc * cellW;
      const y = gy0 + rr * cellH;
      const wCol = term.weight > 0.001 ? 'rgba(101,231,177,0.18)' : term.weight < -0.001 ? 'rgba(255,147,165,0.18)' : 'rgba(148,163,184,0.08)';
      ctx.fillStyle = wCol;
      ctx.strokeStyle = rr === 1 && cc === 1 ? '#6ddaff' : 'rgba(148,163,184,0.28)';
      ctx.lineWidth = rr === 1 && cc === 1 ? 1.8 : 1;
      ctx.fillRect(x + 1, y + 1, cellW - 2, cellH - 2);
      ctx.strokeRect(x + 1, y + 1, cellW - 2, cellH - 2);

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `700 ${Math.max(9, fs - 1)}px ${FONT}`;
      ctx.fillStyle = term.weight > 0.001 ? '#65e7b1' : term.weight < -0.001 ? '#ff93a5' : '#94a3b8';
      ctx.fillText(`×${num(term.weight, 2)}`, x + cellW / 2, y + cellH * 0.32);
      ctx.font = `500 ${Math.max(9, fs - 2)}px ${FONT}`;
      ctx.fillStyle = '#e4efff';
      ctx.fillText(`${term.pixel}→${num(term.product, 0)}`, x + cellW / 2, y + cellH * 0.72);
    });

    const sumY = gy0 + cellH * 3 + 8;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = `600 ${fs}px ${FONT}`;
    ctx.fillStyle = '#cbd5e1';
    const opTxt = cellRes.abs
      ? `Σ = ${num(cellRes.rawSum, 1)} → |Σ| = ${num(cellRes.afterAbs, 1)}`
      : cellRes.bias
        ? `Σ = ${num(cellRes.rawSum, 1)} + 128 = ${num(cellRes.adjusted, 1)}`
        : `Σ = ${num(cellRes.rawSum, 1)}`;
    ctx.fillText(opTxt, kBox.x + kBox.w / 2, sumY);

    ctx.font = `700 ${fs + 1}px ${FONT}`;
    ctx.fillStyle = '#65e7b1';
    ctx.fillText(`${T('Output pixel', 'Piksel keluaran')} = ${cellRes.output} / 255`, kBox.x + kBox.w / 2, sumY + fs * 1.45);

    ctx.font = `500 ${Math.max(10, fs - 1)}px ${FONT}`;
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(`${T('Mean', 'Rata-rata')} ${num(full.stats.meanOutput, 1)} · ${T('Contrast σ', 'Kontras σ')} ${num(full.stats.contrast, 1)}`, kBox.x + kBox.w / 2, sumY + fs * 2.9);

    cv.canvas.setAttribute('aria-label', `${T('Image Convolution', 'Konvolusi Citra')}: ${T(ker.name.en, ker.name.id)}, pixel (${state.row},${state.col}) output ${cellRes.output}`);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (state.playing) {
      scanAccum += dt;
      if (scanAccum >= 0.14) {
        scanAccum = 0;
        const idx = (state.row * GRID_SIZE + state.col + 1) % (GRID_SIZE * GRID_SIZE);
        state.row = Math.floor(idx / GRID_SIZE);
        state.col = idx % GRID_SIZE;
        dirty = true;
      }
    }
    if (dirty || cv.resizes !== lastResize) draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.canvas.removeEventListener('pointerdown', handlePointer); cv.destroy(); };
}
