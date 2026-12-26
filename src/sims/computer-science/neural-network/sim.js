import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

// Simple deterministic PRNG (Mulberry32) so datasets & weight resets are reproducible and smooth
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeDataset(kind) {
  const rng = mulberry32(kind === 'xor' ? 101 : kind === 'circle' ? 202 : kind === 'diagonal' ? 303 : 404);
  const pts = [];
  if (kind === 'xor') {
    const centers = [[0.55, 0.55, 1], [-0.55, -0.55, 1], [-0.55, 0.55, 0], [0.55, -0.55, 0]];
    for (const [cx, cy, y] of centers) {
      for (let i = 0; i < 14; i++) {
        const x1 = Math.max(-0.92, Math.min(0.92, cx + (rng() - 0.5) * 0.55));
        const x2 = Math.max(-0.92, Math.min(0.92, cy + (rng() - 0.5) * 0.55));
        pts.push({ x1, x2, y });
      }
    }
  } else if (kind === 'circle') {
    for (let i = 0; i < 28; i++) {
      const r = 0.08 + rng() * 0.36;
      const a = (i / 28) * Math.PI * 2 + (rng() - 0.5) * 0.2;
      pts.push({ x1: r * Math.cos(a), x2: r * Math.sin(a), y: 1 });
    }
    for (let i = 0; i < 32; i++) {
      const r = 0.68 + rng() * 0.24;
      const a = (i / 32) * Math.PI * 2 + (rng() - 0.5) * 0.2;
      pts.push({ x1: r * Math.cos(a), x2: r * Math.sin(a), y: 0 });
    }
  } else if (kind === 'diagonal') {
    for (let i = 0; i < 56; i++) {
      const x1 = -0.9 + rng() * 1.8;
      const x2 = -0.9 + rng() * 1.8;
      if (Math.abs(x1 + x2) < 0.14) continue;
      pts.push({ x1, x2, y: x1 + x2 > 0 ? 1 : 0 });
    }
  } else {
    // Two clusters
    for (const [cx, cy, y] of [[-0.48, -0.35, 0], [0.48, 0.38, 1]]) {
      for (let i = 0; i < 28; i++) {
        const x1 = Math.max(-0.92, Math.min(0.92, cx + (rng() - 0.5) * 0.65));
        const x2 = Math.max(-0.92, Math.min(0.92, cy + (rng() - 0.5) * 0.65));
        pts.push({ x1, x2, y });
      }
    }
  }
  return pts;
}

const sigmoid = (z) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));

function activate(z, kind) {
  if (kind === 'tanh') return Math.tanh(z);
  if (kind === 'relu') return z > 0 ? z : 0;
  return z; // linear
}
function activateDeriv(z, a, kind) {
  if (kind === 'tanh') return 1 - a * a;
  if (kind === 'relu') return z > 0 ? 1 : 0;
  return 1;
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let datasetKind = 'xor';
  let hiddenCount = 4;       // 0..6 (0 = single linear perceptron)
  let actKind = 'tanh';      // 'tanh' | 'relu' | 'linear'
  let lr = 0.35;             // 0.05..0.80
  let seedCounter = 1;

  let data = makeDataset(datasetKind);
  let net = null;
  let epoch = 0;
  let lossHistory = [];
  let training = true;

  // Interactive test probe on the 2D plane
  let probe = { x1: 0.5, x2: 0.5 };
  let plotRect = { x: 16, y: 34, size: 220 };

  function initNetwork() {
    const rng = mulberry32(997 * seedCounter + hiddenCount * 31 + (actKind === 'relu' ? 7 : 0));
    const randW = (scale) => (rng() * 2 - 1) * scale;
    if (hiddenCount === 0) {
      net = {
        H: 0,
        wOut: [randW(1.2), randW(1.2)],
        bOut: randW(0.3),
      };
    } else {
      const scale = actKind === 'relu' ? Math.sqrt(2 / 2) : 1.4;
      const wIn = [];
      const bHid = [];
      const wOut = [];
      for (let h = 0; h < hiddenCount; h++) {
        wIn.push([randW(scale), randW(scale)]);
        bHid.push(actKind === 'relu' ? 0.15 + rng() * 0.25 : randW(0.5));
        wOut.push(randW(1.2));
      }
      net = { H: hiddenCount, wIn, bHid, wOut, bOut: randW(0.2) };
    }
    epoch = 0;
    lossHistory = [];
    recordMetrics();
  }

  function forward(x1, x2) {
    if (net.H === 0) {
      const z = net.wOut[0] * x1 + net.wOut[1] * x2 + net.bOut;
      return { yHat: sigmoid(z), zHid: [], aHid: [] };
    }
    const zHid = new Array(net.H);
    const aHid = new Array(net.H);
    let zOut = net.bOut;
    for (let h = 0; h < net.H; h++) {
      const z = net.wIn[h][0] * x1 + net.wIn[h][1] * x2 + net.bHid[h];
      const a = activate(z, actKind);
      zHid[h] = z;
      aHid[h] = a;
      zOut += net.wOut[h] * a;
    }
    return { yHat: sigmoid(zOut), zHid, aHid };
  }

  function evaluate() {
    let lossSum = 0;
    let correct = 0;
    for (const p of data) {
      const { yHat } = forward(p.x1, p.x2);
      const q = Math.max(1e-6, Math.min(1 - 1e-6, yHat));
      lossSum -= p.y * Math.log(q) + (1 - p.y) * Math.log(1 - q);
      if ((yHat >= 0.5 ? 1 : 0) === p.y) correct++;
    }
    const loss = lossSum / Math.max(1, data.length);
    const acc = (correct / Math.max(1, data.length)) * 100;
    return { loss: Number.isFinite(loss) ? loss : 0.693, acc };
  }

  function recordMetrics() {
    const m = evaluate();
    lossHistory.push(m.loss);
    if (lossHistory.length > 220) lossHistory.shift();
    return m;
  }

  function trainEpoch() {
    const n = data.length;
    if (!n) return;
    const clip = (g) => Math.max(-5, Math.min(5, g));
    const step = lr / n;
    const reg = 0.0005; // tiny L2 weight decay keeps weights finite & tidy

    if (net.H === 0) {
      let dw0 = 0, dw1 = 0, db = 0;
      for (const p of data) {
        const { yHat } = forward(p.x1, p.x2);
        const dz = yHat - p.y;
        dw0 += dz * p.x1;
        dw1 += dz * p.x2;
        db += dz;
      }
      net.wOut[0] -= step * clip(dw0) + lr * reg * net.wOut[0];
      net.wOut[1] -= step * clip(dw1) + lr * reg * net.wOut[1];
      net.bOut -= step * clip(db);
    } else {
      const H = net.H;
      const dwIn = Array.from({ length: H }, () => [0, 0]);
      const dbHid = new Array(H).fill(0);
      const dwOut = new Array(H).fill(0);
      let dbOut = 0;

      for (const p of data) {
        const { yHat, zHid, aHid } = forward(p.x1, p.x2);
        const dzOut = yHat - p.y;
        dbOut += dzOut;
        for (let h = 0; h < H; h++) {
          dwOut[h] += dzOut * aHid[h];
          const dzH = dzOut * net.wOut[h] * activateDeriv(zHid[h], aHid[h], actKind);
          dwIn[h][0] += dzH * p.x1;
          dwIn[h][1] += dzH * p.x2;
          dbHid[h] += dzH;
        }
      }
      net.bOut -= step * clip(dbOut);
      for (let h = 0; h < H; h++) {
        net.wOut[h] = Math.max(-18, Math.min(18, net.wOut[h] - step * clip(dwOut[h]) - lr * reg * net.wOut[h]));
        net.wIn[h][0] = Math.max(-18, Math.min(18, net.wIn[h][0] - step * clip(dwIn[h][0]) - lr * reg * net.wIn[h][0]));
        net.wIn[h][1] = Math.max(-18, Math.min(18, net.wIn[h][1] - step * clip(dwIn[h][1]) - lr * reg * net.wIn[h][1]));
        net.bHid[h] = Math.max(-18, Math.min(18, net.bHid[h] - step * clip(dbHid[h])));
      }
    }
    epoch++;
  }

  const dataSel = select({
    label: { en: 'Pattern dataset', id: 'Pola data' },
    key: 'dataset',
    value: datasetKind,
    options: [
      { value: 'xor',      label: { en: 'XOR (4 opposite quadrants)', id: 'XOR (4 kuadran berlawanan)' } },
      { value: 'circle',   label: { en: 'Concentric circle', id: 'Lingkaran sepusat' } },
      { value: 'diagonal', label: { en: 'Diagonal line (linear)', id: 'Garis diagonal (linear)' } },
      { value: 'clusters', label: { en: 'Two clusters (linear)', id: 'Dua kelompok (linear)' } },
    ],
    onChange: (val) => {
      datasetKind = val;
      data = makeDataset(datasetKind);
      initNetwork();
      draw();
    },
  });

  const hidSlider = slider({
    label: { en: 'Hidden neurons (0 = perceptron)', id: 'Neuron tersembunyi (0 = perseptron)' },
    key: 'hidden',
    min: 0, max: 6, step: 1, value: hiddenCount,
    format: (v) => String(Math.round(v)),
    onInput: (v) => {
      hiddenCount = Math.round(v);
      initNetwork();
      draw();
    },
  });

  const actSel = select({
    label: { en: 'Hidden activation', id: 'Fungsi aktivasi tersembunyi' },
    key: 'activation',
    value: actKind,
    options: [
      { value: 'tanh',   label: { en: 'tanh (smooth nonlinear)', id: 'tanh (non-linear mulus)' } },
      { value: 'relu',   label: { en: 'ReLU (piecewise nonlinear)', id: 'ReLU (non-linear patah)' } },
      { value: 'linear', label: { en: 'Linear (no bending!)', id: 'Linear (tanpa lengkungan!)' } },
    ],
    onChange: (val) => {
      actKind = val;
      initNetwork();
      draw();
    },
  });

  const lrSlider = slider({
    label: { en: 'Learning rate η', id: 'Laju belajar η' },
    key: 'lr',
    min: 0.05, max: 0.80, step: 0.05, value: lr,
    format: (v) => v.toFixed(2),
    onInput: (v) => { lr = v; draw(); },
  });

  const trainBtn = button({
    label: { en: 'Pause training', id: 'Jeda pelatihan' },
    primary: true,
    onClick: () => {
      training = !training;
      trainBtn.label = training
        ? { en: 'Pause training', id: 'Jeda pelatihan' }
        : { en: 'Train', id: 'Latih' };
      if (training) runner.start(); else runner.stop();
      draw();
    },
  });

  const stepBtn = button({
    label: { en: '+25 epochs', id: '+25 epoch' },
    onClick: () => {
      for (let i = 0; i < 25; i++) trainEpoch();
      recordMetrics();
      draw();
    },
  });

  const resetBtn = button({
    label: { en: 'Reset weights', id: 'Acak bobot' },
    onClick: () => {
      seedCounter++;
      initNetwork();
      if (!training && !runner.reduceMotion) {
        training = true;
        trainBtn.label = { en: 'Pause training', id: 'Jeda pelatihan' };
        runner.start();
      }
      draw();
    },
  });

  const lab = labPanel({
    title: { en: 'XOR & Architecture Lab', id: 'Lab XOR & Arsitektur Jaringan' },
    filename: 'neural-network-data.csv',
    predict: {
      en: 'Before testing, predict whether a single straight line (0 hidden neurons) can separate the 4 XOR quadrants — and predict what happens if you have 4 hidden neurons with Linear activation.',
      id: 'Sebelum menguji, prediksikan apakah satu garis lurus (0 neuron tersembunyi) dapat memisahkan 4 kuadran XOR — dan prediksikan apa yang terjadi jika ada 4 neuron tersembunyi tetapi aktivasinya Linear.',
    },
    procedure: [
      { en: 'Select XOR with 0 hidden neurons (perceptron), train for at least 150 epochs, and click Record.', id: 'Pilih XOR dengan 0 neuron tersembunyi (perseptron), latih minimal 150 epoch, lalu klik Catat.' },
      { en: 'Keep XOR and raise hidden neurons to 2, then 4 (with tanh). Train each until the loss flattens and click Record.', id: 'Tetap pada XOR lalu naikkan neuron tersembunyi ke 2, lalu 4 (dengan tanh). Latih hingga galat mendatar lalu klik Catat.' },
      { en: 'Now keep 4 hidden neurons on XOR but switch Hidden activation to Linear, train, and click Record.', id: 'Sekarang pertahankan 4 neuron tersembunyi pada XOR tetapi ubah Aktivasi menjadi Linear, latih, lalu klik Catat.' },
      { en: 'Switch Pattern dataset to Concentric circle and compare 2 vs 4 hidden neurons (with tanh).', id: 'Pindah Pola data ke Lingkaran sepusat lalu bandingkan 2 vs 4 neuron tersembunyi (dengan tanh).' },
    ],
    columns: [
      { key: 'dataset', label: { en: 'Pattern', id: 'Pola' } },
      { key: 'hidden', label: { en: 'Hidden', id: 'Tersembunyi' }, format: (v) => String(v) },
      { key: 'act', label: { en: 'Activation', id: 'Aktivasi' } },
      { key: 'epoch', label: { en: 'Epochs', id: 'Epoch' }, format: (v) => String(v) },
      { key: 'loss', label: { en: 'Loss', id: 'Galat (Loss)' }, format: (v) => v.toFixed(3) },
      { key: 'acc', label: { en: 'Accuracy (%)', id: 'Akurasi (%)' }, format: (v) => v.toFixed(1) },
    ],
    graph: { x: 'hidden', y: 'acc' },
    conclude: {
      en: 'What two ingredients did the neural network strictly need to solve XOR and Concentric Circle? Explain why adding hidden neurons alone without nonlinear activation was not enough.',
      id: 'Dua unsur apa yang mutlak dibutuhkan jaringan saraf untuk memecahkan XOR dan Lingkaran sepusat? Jelaskan mengapa menambah neuron tersembunyi tanpa aktivasi non-linear tidak cukup.',
    },
    source: () => {
      const m = evaluate();
      return {
        dataset: datasetKind.toUpperCase(),
        hidden: hiddenCount,
        act: hiddenCount === 0 ? T('none (linear)', 'tidak ada (linear)') : actKind,
        epoch,
        loss: Number(m.loss.toFixed(4)),
        acc: Number(m.acc.toFixed(1)),
      };
    },
  });

  ctrlPanel.append(
    dataSel.el,
    hidSlider.el,
    actSel.el,
    lrSlider.el,
    row(trainBtn, stepBtn, resetBtn),
    lab.el,
  );

  // Interactive test probe handle on the 2D decision boundary heatmap
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const r = plotRect;
      return x >= r.x && x <= r.x + r.size && y >= r.y && y <= r.y + r.size ? 'probe' : null;
    },
    onStart(_, x, y) { moveProbe(x, y); },
    onDrag(_, x, y) { moveProbe(x, y); },
    handles: () => {
      const r = plotRect;
      const sx = r.x + ((probe.x1 + 1) / 2) * r.size;
      const sy = r.y + ((1 - probe.x2) / 2) * r.size;
      return [{
        id: 'probe',
        x: sx,
        y: sy,
        label: T(
          `Test point (${num(probe.x1, 2)}, ${num(probe.x2, 2)}). Use arrow keys to probe the decision boundary.`,
          `Titik uji (${num(probe.x1, 2)}, ${num(probe.x2, 2)}). Gunakan tombol panah untuk menguji batas keputusan.`
        ),
      }];
    },
    keyStep: 12,
  });

  function moveProbe(sx, sy) {
    const r = plotRect;
    probe.x1 = Math.max(-1, Math.min(1, ((sx - r.x) / Math.max(1, r.size)) * 2 - 1));
    probe.x2 = Math.max(-1, Math.min(1, 1 - ((sy - r.y) / Math.max(1, r.size)) * 2));
    draw();
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const m = evaluate();

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Layout: Left square = Decision Boundary (54% of width), Right column = Network Diagram (top) + Loss Curve (bottom)
    const pad = 12;
    const topBar = 32;
    const plotSize = Math.min(H - topBar - 26, W * 0.52);
    const px0 = pad;
    const py0 = topBar;
    plotRect = { x: px0, y: py0, size: plotSize };

    const rightX = px0 + plotSize + 14;
    const rightW = Math.max(120, W - rightX - pad);

    // Header text above heatmap
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T('2D Decision Boundary (drag crosshair to test)', 'Batas Keputusan 2D (seret tanda bidik untuk uji)'),
      px0, 10, plotSize + 20
    );

    // 1. Heatmap grid (34x34 crisp cells)
    const cells = 34;
    const cellSz = plotSize / cells;
    for (let gy = 0; gy < cells; gy++) {
      const x2 = 1 - ((gy + 0.5) / cells) * 2;
      for (let gx = 0; gx < cells; gx++) {
        const x1 = ((gx + 0.5) / cells) * 2 - 1;
        const p = forward(x1, x2).yHat; // 0 (amber) .. 0.5 (dark slate) .. 1 (cyan)
        let r, g, b;
        if (p >= 0.5) {
          const t = (p - 0.5) * 2;
          r = Math.round(22 + (14 - 22) * t);
          g = Math.round(32 + (145 - 32) * t);
          b = Math.round(52 + (210 - 52) * t);
        } else {
          const t = (0.5 - p) * 2;
          r = Math.round(22 + (217 - 22) * t);
          g = Math.round(32 + (119 - 32) * t);
          b = Math.round(52 + (6 - 52) * t);
        }
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(px0 + gx * cellSz, py0 + gy * cellSz, cellSz + 0.6, cellSz + 0.6);
      }
    }

    // Subtle axes inside heatmap
    ctx.strokeStyle = 'rgba(255,255,255,0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px0 + plotSize / 2, py0); ctx.lineTo(px0 + plotSize / 2, py0 + plotSize);
    ctx.moveTo(px0, py0 + plotSize / 2); ctx.lineTo(px0 + plotSize, py0 + plotSize / 2);
    ctx.stroke();

    // Training data points
    for (const p of data) {
      const sx = px0 + ((p.x1 + 1) / 2) * plotSize;
      const sy = py0 + ((1 - p.x2) / 2) * plotSize;
      const pred = forward(p.x1, p.x2).yHat >= 0.5 ? 1 : 0;
      ctx.beginPath();
      ctx.arc(sx, sy, 4.3, 0, Math.PI * 2);
      ctx.fillStyle = p.y === 1 ? '#38bdf8' : '#fbbf24';
      ctx.fill();
      ctx.lineWidth = pred === p.y ? 1.5 : 2.2;
      ctx.strokeStyle = pred === p.y ? '#0f172a' : '#f43f5e';
      ctx.stroke();
    }

    // Interactive probe crosshair
    const prX = px0 + ((probe.x1 + 1) / 2) * plotSize;
    const prY = py0 + ((1 - probe.x2) / 2) * plotSize;
    const prOut = forward(probe.x1, probe.x2);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(prX, prY, 7, 0, Math.PI * 2);
    ctx.moveTo(prX - 11, prY); ctx.lineTo(prX - 4, prY);
    ctx.moveTo(prX + 4, prY); ctx.lineTo(prX + 11, prY);
    ctx.moveTo(prX, prY - 11); ctx.lineTo(prX, prY - 4);
    ctx.moveTo(prX, prY + 4); ctx.lineTo(prX, prY + 11);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(148,163,184,0.45)';
    ctx.lineWidth = 1.3;
    ctx.strokeRect(px0, py0, plotSize, plotSize);

    // Axis labels beneath heatmap
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 10.5px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('x₁ ∈ [−1, 1] · x₂ ∈ [−1, 1]', px0 + plotSize / 2, py0 + plotSize + 6);

    // 2. Top-Right: Network Weights Diagram
    const netH = Math.round(plotSize * 0.57);
    ctx.fillStyle = '#111b30';
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(rightX, py0, rightW, netH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T(`Network (${net.H === 0 ? '2 → 1' : `2 → ${net.H} → 1`})`, `Jaringan (${net.H === 0 ? '2 → 1' : `2 → ${net.H} → 1`})`),
      rightX + 8, py0 + 7
    );

    const drawWeightLine = (x1, y1, x2, y2, w) => {
      const mag = Math.min(1, Math.abs(w) / 3.5);
      ctx.strokeStyle = w >= 0 ? `rgba(56,189,248,${(0.25 + mag * 0.75).toFixed(2)})` : `rgba(251,113,133,${(0.25 + mag * 0.75).toFixed(2)})`;
      ctx.lineWidth = 1 + mag * 3.8;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    };
    const drawNode = (cx, cy, label, fill) => {
      ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = '#0f172a';
      ctx.font = '700 10px system-ui, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(label, cx, cy + 0.5);
    };

    const inX = rightX + 24;
    const outX = rightX + rightW - 24;
    const midX = (inX + outX) / 2;
    const inYs = [py0 + netH * 0.38, py0 + netH * 0.72];
    const outY = py0 + netH * 0.55;

    if (net.H === 0) {
      drawWeightLine(inX, inYs[0], outX, outY, net.wOut[0]);
      drawWeightLine(inX, inYs[1], outX, outY, net.wOut[1]);
    } else {
      const hidYs = [];
      for (let h = 0; h < net.H; h++) {
        const t = net.H === 1 ? 0.5 : h / (net.H - 1);
        hidYs.push(py0 + 28 + t * (netH - 42));
      }
      for (let h = 0; h < net.H; h++) {
        drawWeightLine(inX, inYs[0], midX, hidYs[h], net.wIn[h][0]);
        drawWeightLine(inX, inYs[1], midX, hidYs[h], net.wIn[h][1]);
        drawWeightLine(midX, hidYs[h], outX, outY, net.wOut[h]);
      }
      for (let h = 0; h < net.H; h++) {
        const a = prOut.aHid[h] ?? 0;
        const glow = a > 0 ? '#7dd3fc' : '#fca5a5';
        drawNode(midX, hidYs[h], `h${h + 1}`, glow);
      }
    }
    drawNode(inX, inYs[0], 'x₁', '#e2e8f0');
    drawNode(inX, inYs[1], 'x₂', '#e2e8f0');
    drawNode(outX, outY, 'ŷ', prOut.yHat >= 0.5 ? '#38bdf8' : '#fbbf24');

    // 3. Bottom-Right: Live Loss Curve
    const lossY = py0 + netH + 10;
    const lossH = plotSize - netH - 10;
    ctx.fillStyle = '#111b30';
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(rightX, lossY, rightW, lossH, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T(`Loss: ${num(m.loss, 3)}  ·  Acc: ${num(m.acc, 0)}%`, `Galat: ${num(m.loss, 3)}  ·  Akurasi: ${num(m.acc, 0)}%`),
      rightX + 8, lossY + 7, rightW - 14
    );

    if (lossHistory.length > 1) {
      const gx0 = rightX + 10, gy0 = lossY + 26, gw = rightW - 20, gh = lossH - 36;
      const maxL = Math.max(0.85, ...lossHistory);
      ctx.strokeStyle = 'rgba(148,163,184,0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx0, gy0 + gh); ctx.lineTo(gx0 + gw, gy0 + gh);
      ctx.stroke();

      ctx.strokeStyle = '#34d399';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      lossHistory.forEach((lv, i) => {
        const lx = gx0 + (i / (lossHistory.length - 1)) * gw;
        const ly = gy0 + gh - Math.min(1, lv / maxL) * gh;
        if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
      });
      ctx.stroke();
    }

    // Readout underneath canvas
    cv.readout(10, 10, 320, 90);
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillStyle = '#34d399';
    ctx.fillText(
      T(
        `Epoch ${epoch}  ·  Loss = ${num(m.loss, 3)}  ·  Accuracy = ${num(m.acc, 1)}%`,
        `Epoch ${epoch}  ·  Galat (Loss) = ${num(m.loss, 3)}  ·  Akurasi = ${num(m.acc, 1)}%`
      ),
      14, 24
    );
    ctx.fillStyle = prOut.yHat >= 0.5 ? '#38bdf8' : '#fbbf24';
    ctx.fillText(
      T(
        `Probe (${num(probe.x1, 2)}, ${num(probe.x2, 2)}) → ŷ = ${num(prOut.yHat, 3)} (Class ${prOut.yHat >= 0.5 ? '1 · Blue' : '0 · Amber'})`,
        `Titik uji (${num(probe.x1, 2)}, ${num(probe.x2, 2)}) → ŷ = ${num(prOut.yHat, 3)} (Kelas ${prOut.yHat >= 0.5 ? '1 · Biru' : '0 · Kuning'})`
      ),
      14, 44
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    const insight = (datasetKind === 'xor' || datasetKind === 'circle') && (net.H === 0 || actKind === 'linear')
      ? T('A linear boundary cannot bend around XOR or Circle — add ≥2 hidden neurons with tanh or ReLU!', 'Garis lurus tidak bisa melengkung memisahkan XOR atau Lingkaran — tambah ≥2 neuron tersembunyi dengan tanh atau ReLU!')
      : T('Blue synapses = positive weight (+), red synapses = negative weight (−).', 'Garis biru = bobot positif (+), garis merah = bobot negatif (−).');
    ctx.fillText(insight, 14, 66);

    cv.canvas.setAttribute('aria-label', T(
      `Neural network on ${datasetKind} pattern with ${hiddenCount} hidden neurons (${actKind}). Epoch ${epoch}, accuracy ${num(m.acc, 1)} percent, loss ${num(m.loss, 3)}.`,
      `Jaringan saraf tiruan pada pola ${datasetKind} dengan ${hiddenCount} neuron tersembunyi (${actKind}). Epoch ${epoch}, akurasi ${num(m.acc, 1)} persen, galat ${num(m.loss, 3)}.`
    ));
  }

  initNetwork();

  const runner = loop(() => {
    if (training && epoch < 600) {
      for (let k = 0; k < 4; k++) trainEpoch();
      recordMetrics();
      if (epoch >= 600) {
        training = false;
        trainBtn.label = { en: 'Train', id: 'Latih' };
        runner.stop();
      }
    }
    draw();
  });

  if (runner.reduceMotion) {
    training = false;
    trainBtn.label = { en: 'Train', id: 'Latih' };
    for (let i = 0; i < 120; i++) trainEpoch();
    recordMetrics();
    draw();
  } else {
    runner.start();
  }

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvasWrap);

  return {
    destroy() {
      runner.stop();
      ro.disconnect();
      drag.destroy();
      cv.destroy();
    },
  };
}
