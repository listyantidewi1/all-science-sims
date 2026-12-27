import { createCanvas } from '../../../lib/canvas.js';
import { select, slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const PROMPTS = [
  {
    id: 'telescope',
    label: { en: 'Science: "The astronomer looked through the ___"', id: 'Sains: "Astronom itu mengamati langit lewat ___"' },
    tokens: {
      en: ['The', 'astronomer', 'looked', 'through', 'the'],
      id: ['Astronom', 'itu', 'mengamati', 'langit', 'lewat'],
    },
    attention: [0.05, 0.44, 0.24, 0.21, 0.06],
    candidates: [
      { word: { en: 'telescope', id: 'teleskop' }, logit: 4.4 },
      { word: { en: 'lens',      id: 'lensa' },    logit: 3.1 },
      { word: { en: 'window',    id: 'jendela' },  logit: 2.3 },
      { word: { en: 'clouds',    id: 'awan' },     logit: 1.7 },
      { word: { en: 'microscope',id: 'mikroskop' },logit: 1.1 },
      { word: { en: 'banana',    id: 'pisang' },   logit: -1.2 },
    ],
  },
  {
    id: 'volcano',
    label: { en: 'Earth: "Mount Bromo erupted and released ___"', id: 'Bumi: "Gunung Bromo meletus dan menyemburkan ___"' },
    tokens: {
      en: ['Mount', 'Bromo', 'erupted', 'and', 'released'],
      id: ['Gunung', 'Bromo', 'meletus', 'dan', 'menyemburkan'],
    },
    attention: [0.16, 0.22, 0.42, 0.04, 0.16],
    candidates: [
      { word: { en: 'ash',    id: 'abu' },   logit: 4.3 },
      { word: { en: 'smoke',  id: 'asap' },  logit: 3.6 },
      { word: { en: 'lava',   id: 'lava' },  logit: 3.0 },
      { word: { en: 'gas',    id: 'gas' },   logit: 2.4 },
      { word: { en: 'rocks',  id: 'batu' },  logit: 1.6 },
      { word: { en: 'snow',   id: 'salju' }, logit: -0.9 },
    ],
  },
  {
    id: 'river',
    label: { en: 'Context A: "The muddy river bank began to ___"', id: 'Konteks A: "Ular kobra itu menyuntikkan bisa ke ___"' },
    tokens: {
      en: ['The', 'muddy', 'river', 'bank', 'began', 'to'],
      id: ['Ular', 'kobra', 'itu', 'menyuntikkan', 'bisa', 'ke'],
    },
    attention: [0.04, 0.20, 0.44, 0.22, 0.06, 0.04],
    candidates: [
      { word: { en: 'erode',    id: 'mangsanya' }, logit: 4.1 },
      { word: { en: 'flood',    id: 'tikus' },   logit: 3.7 },
      { word: { en: 'collapse', id: 'tubuh' },  logit: 2.9 },
      { word: { en: 'overflow', id: 'kulit' },   logit: 2.3 },
      { word: { en: 'dry',      id: 'tanah' },logit: 1.0 },
      { word: { en: 'lend',     id: 'berenang' }, logit: -1.1 },
    ],
  },
  {
    id: 'citybank',
    label: { en: 'Context B: "The central city bank decided to ___"', id: 'Konteks B: "Setelah berlatih, anak itu kini bisa ___"' },
    tokens: {
      en: ['The', 'central', 'city', 'bank', 'decided', 'to'],
      id: ['Setelah', 'berlatih,', 'anak', 'itu', 'kini', 'bisa'],
    },
    attention: [0.04, 0.26, 0.14, 0.38, 0.14, 0.04],
    candidates: [
      { word: { en: 'lower',  id: 'berenang' }, logit: 4.0 },
      { word: { en: 'raise',  id: 'menyelam' },  logit: 3.6 },
      { word: { en: 'lend',   id: 'berlari' },logit: 2.9 },
      { word: { en: 'open',   id: 'menari' },    logit: 2.2 },
      { word: { en: 'freeze', id: 'melompat' }, logit: 1.5 },
      { word: { en: 'flood',  id: 'mangsanya' },     logit: -1.3 },
    ],
  },
  {
    id: 'fact',
    label: { en: 'Fact check: "A triangle’s side count is ___"', id: 'Cek fakta: "Jumlah sisi sebuah segitiga adalah ___"' },
    tokens: {
      en: ['A', 'triangle’s', 'side', 'count', 'is'],
      id: ['Jumlah', 'sisi', 'sebuah', 'segitiga', 'adalah'],
    },
    attention: [0.04, 0.42, 0.05, 0.43, 0.06],
    candidates: [
      { word: { en: 'three',   id: 'tiga' },   logit: 4.6 },
      { word: { en: 'four', id: 'empat' }, logit: 3.4 },
      { word: { en: 'five',  id: 'lima' },  logit: 1.8 },
      { word: { en: 'two',   id: 'dua' },   logit: 1.3 },
      { word: { en: 'six',      id: 'enam' },      logit: 1.0 },
      { word: { en: 'one',      id: 'satu' },      logit: -1.4 },
    ],
  },
];

const BAR_COLORS = ['#38bdf8', '#34d399', '#a78bfa', '#fbbf24', '#fb7185', '#94a3b8'];

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const lang = () => (getLocale() === 'id' ? 'id' : 'en');

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let prompt = PROMPTS[0];
  let logits = prompt.candidates.map((c) => c.logit);
  let temp = 0.7;
  let topK = 5;
  let lastPicked = -1;
  const sampleCounts = new Array(6).fill(0);
  let totalSamples = 0;

  // Cached bar boxes for dragging logit scores on canvas
  let barBoxes = []; // { index, x, y, w, h, handleX, handleY }

  function computeProbs() {
    // Sort indices by logit descending so Top-k keeps the k highest-scoring tokens
    const items = prompt.candidates.map((c, idx) => ({
      idx,
      word: c.word[lang()],
      logit: logits[idx],
    }));
    const order = [...items].sort((a, b) => b.logit - a.logit);
    const activeSet = new Set(order.slice(0, topK).map((o) => o.idx));

    const tSafe = Math.max(0.05, temp);
    const activeLogits = items.filter((it) => activeSet.has(it.idx)).map((it) => it.logit / tSafe);
    const maxZ = Math.max(...activeLogits);
    let sumExp = 0;
    const rawExp = items.map((it) => {
      if (!activeSet.has(it.idx)) return 0;
      const e = Math.exp(it.logit / tSafe - maxZ);
      sumExp += e;
      return e;
    });

    const probs = rawExp.map((e) => (sumExp > 0 ? e / sumExp : 0));
    let entropy = 0;
    for (const p of probs) {
      if (p > 1e-12) entropy -= p * Math.log2(p);
    }

    let bestIdx = 0;
    for (let i = 1; i < probs.length; i++) if (probs[i] > probs[bestIdx]) bestIdx = i;

    return { items, activeSet, probs, entropy, bestIdx };
  }

  function clearDraws() {
    lastPicked = -1;
    sampleCounts.fill(0);
    totalSamples = 0;
  }

  function sampleOnce() {
    const { probs } = computeProbs();
    const r = Math.random();
    let acc = 0;
    let pick = probs.findIndex(p => p > 0);
    for (let i = 0; i < probs.length; i++) {
      acc += probs[i];
      if (r <= acc && probs[i] > 0) { pick = i; break; }
    }
    lastPicked = pick;
    sampleCounts[pick]++;
    totalSamples++;
  }

  const promptSel = select({
    label: { en: 'Input prompt', id: 'Kalimat masukan (prompt)' },
    key: 'prompt',
    value: prompt.id,
    options: PROMPTS.map((p) => ({ value: p.id, label: p.label })),
    onChange: (val) => {
      prompt = PROMPTS.find((p) => p.id === val) || PROMPTS[0];
      logits = prompt.candidates.map((c) => c.logit);
      clearDraws();
      draw();
    },
  });

  const tempSlider = slider({
    label: { en: 'Temperature T', id: 'Suhu softmax T' },
    key: 'temp',
    min: 0.1, max: 2.0, step: 0.1, value: temp,
    format: (v) => num(v, 1),
    onInput: (v) => { if (temp !== v) clearDraws(); temp = v; draw(); },
  });

  const topKSlider = slider({
    label: { en: 'Top-k filter', id: 'Filter Top-k' },
    key: 'topk',
    min: 1, max: 6, step: 1, value: topK,
    format: (v) => `k = ${Math.round(v)}`,
    onInput: (v) => { if (topK !== Math.round(v)) clearDraws(); topK = Math.round(v); draw(); },
  });

  const sampleBtn = button({
    label: { en: 'Sample next word', id: 'Pilih 1 kata' },
    primary: true,
    onClick: () => { sampleOnce(); draw(); },
  });

  const sample10Btn = button({
    label: { en: 'Sample 10×', id: 'Sampel 10×' },
    onClick: () => { for (let i = 0; i < 10; i++) sampleOnce(); draw(); },
  });

  const resetBtn = button({
    label: { en: 'Reset scores', id: 'Setel ulang skor' },
    onClick: () => {
      logits = prompt.candidates.map((c) => c.logit);
      clearDraws();
      draw();
    },
  });

  const lab = labPanel({
    title: { en: 'Temperature & Entropy Lab', id: 'Lab Suhu & Entropi AI' },
    filename: 'ai-next-word-draws.csv',
    predict: {
      en: 'If you raise Temperature from 0.2 to 2.0 (with Top-k = 6), predict how the top word’s probability and the model’s uncertainty (entropy) will change.',
      id: 'Jika kamu menaikkan Suhu dari 0,2 ke 2,0 (dengan Top-k = 6), prediksikan bagaimana peluang kata teratas dan ketidakpastian (entropi) model berubah.',
    },
    procedure: [
      { en: 'Set Top-k = 6 on the Astronomer prompt. Record rows at Temperature T = 0.2, 0.5, 1.0, 1.5, and 2.0.', id: 'Atur Top-k = 6 pada kalimat Astronom. Catat data pada Suhu T = 0,2; 0,5; 1,0; 1,5; dan 2,0.' },
      { en: 'Inspect the scatter plot of Entropy (bits) versus Temperature T, then try switching y to Top word probability (%).', id: 'Amati grafik sebar Entropi (bit) terhadap Suhu T, lalu coba ubah sumbu-y ke Peluang teratas (%).' },
      { en: 'At T = 1 and Top-k = 6, sample 10 times and record. Sample 10 more times and record again. Compare the fraction of telescope draws with its predicted probability.', id: 'Pada T = 1 dan Top-k = 6, ambil 10 sampel dan catat. Ambil 10 sampel lagi dan catat kembali. Bandingkan frekuensi relatif teleskop dengan peluangnya.' },
      { en: 'Compare the meanings of “bank” in contexts A and B. Which words helped you decide?', id: 'Bandingkan arti “bisa” dalam konteks A dan B. Kata apa yang membantumu menentukannya?' },
      { en: 'Choose the triangle. Give “four” the highest score and set Top-k = 1. Check the answer by drawing a triangle.', id: 'Pilih segitiga. Beri “empat” skor tertinggi dan atur Top-k = 1. Periksa jawabannya dengan menggambar segitiga.' },
    ],
    columns: [
      { key: 'temp', label: { en: 'Temp T', id: 'Suhu T' }, format: (v) => num(v, 1) },
      { key: 'topK', label: { en: 'Top-k', id: 'Top-k' }, format: (v) => String(v) },
      { key: 'draws', label: { en: 'Draws', id: 'Undian' } },
      { key: 'hits', label: { en: 'Top word draws', id: 'Kemunculan kata teratas' } },
      { key: 'topWord', label: { en: 'Top word', id: 'Kata teratas' } },
      { key: 'topProb', label: { en: 'Top prob (%)', id: 'Peluang teratas (%)' }, format: (v) => num(v, 1) },
      { key: 'entropy', label: { en: 'Entropy (bits)', id: 'Entropi (bit)' }, format: (v) => num(v, 2) },
    ],
    graph: { x: 'temp', y: 'entropy' },
    conclude: {
      en: 'Use two rows with the same prompt and Top-k to explain how temperature affects the distribution. Can a word have 100% probability and still be wrong? Give evidence.',
      id: 'Gunakan dua baris dengan kalimat dan Top-k yang sama untuk menjelaskan pengaruh suhu pada sebaran peluang. Bisakah kata yang peluangnya 100% tetap keliru? Berikan bukti.',
    },
    source: () => {
      const st = computeProbs();
      return {
        temp: Number(temp.toFixed(1)),
        topK,
        draws: totalSamples,
        hits: sampleCounts[st.bestIdx],
        topWord: st.items[st.bestIdx].word,
        topProb: Number((st.probs[st.bestIdx] * 100).toFixed(1)),
        entropy: Number(st.entropy.toFixed(3)),
      };
    },
  });

  const modelNote = document.createElement('p');
  modelNote.className = 'ai-model-note';
  modelNote.textContent = T(
    'The attention arcs and starting scores are illustrative. No model is trained here. The scores determine the probabilities. Counts in brackets restart when the settings change.',
    'Lengkung perhatian dan skor awal adalah contoh. Di sini tidak ada pelatihan model. Skor menentukan peluang. Hitungan dalam kurung dimulai lagi saat kamu mengubah pengaturan.'
  );
  ctrlPanel.append(
    modelNote,
    promptSel.el,
    tempSlider.el,
    topKSlider.el,
    row(sampleBtn, sample10Btn, resetBtn),
    lab.el,
  );

  // Drag any candidate logit bar horizontally to adjust its raw score z_i
  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x, y) {
      for (const b of barBoxes) {
        if (x >= b.x - 6 && x <= b.x + b.w + 18 && y >= b.y && y <= b.y + b.h) return b.index;
      }
      return null;
    },
    onStart(idx, x) { updateLogit(idx, x); },
    onDrag(idx, x) { updateLogit(idx, x); },
    handles: () => barBoxes.map((b) => ({
      id: b.index,
      x: b.handleX,
      y: b.handleY,
      label: T(
        `Candidate "${prompt.candidates[b.index].word.en}" logit ${num(logits[b.index], 1)}. Use Left/Right arrows to change score.`,
        `Kandidat "${prompt.candidates[b.index].word.id}" logit ${num(logits[b.index], 1)}. Gunakan panah Kiri/Kanan untuk ubah skor.`
      ),
    })),
    keyStep: 14,
  });

  function updateLogit(idx, x) {
    const b = barBoxes.find((it) => it.index === idx);
    if (!b) return;
    const t = Math.max(0, Math.min(1, (x - b.x) / Math.max(1, b.w)));
    // Map [0..1] across logit range [-2.0 .. +6.0]
    const next = Math.round((-2 + t * 8) * 10) / 10;
    if (next !== logits[idx]) {
      clearDraws();
      logits[idx] = next;
      draw();
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const st = computeProbs();
    const tokens = prompt.tokens[lang()];

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Section 1 (Top): Context Prompt Tokens + Self-Attention Arcs into [ ___ ]
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T('1. EXAMPLE ATTENTION WEIGHTS (thicker = larger)', '1. CONTOH BOBOT PERHATIAN (lebih tebal = lebih besar)'),
      12, 10, W - 24
    );

    const chipY = 64;
    const chipH = 26;
    const chosenWord = lastPicked >= 0 ? st.items[lastPicked].word : '___';
    const allChips = [...tokens, chosenWord];

    // Measure chips to fit smoothly inside W - 24
    ctx.font = '600 12px system-ui, sans-serif';
    const chipPads = 14;
    const rawWidths = allChips.map((w) => Math.max(36, ctx.measureText(w).width + chipPads));
    const totalRaw = rawWidths.reduce((a, b) => a + b, 0) + (allChips.length - 1) * 6;
    const fitScale = Math.min(1, (W - 24) / Math.max(1, totalRaw));

    let curX = 12 + Math.max(0, (W - 24 - totalRaw * fitScale) / 2);
    const chipCenters = [];
    allChips.forEach((word, i) => {
      const cw = rawWidths[i] * fitScale;
      const isTarget = i === allChips.length - 1;
      const att = isTarget ? 1 : (prompt.attention[i] ?? 0.1);
      chipCenters.push({ x: curX + cw / 2, y: chipY, w: cw, att, isTarget });

      ctx.fillStyle = isTarget
        ? (lastPicked >= 0 ? 'rgba(52,211,153,0.22)' : 'rgba(56,189,248,0.18)')
        : `rgba(56,189,248,${(0.08 + att * 0.42).toFixed(2)})`;
      ctx.strokeStyle = isTarget
        ? (lastPicked >= 0 ? '#34d399' : '#38bdf8')
        : (att > 0.25 ? '#38bdf8' : 'rgba(148,163,184,0.35)');
      ctx.lineWidth = isTarget ? 1.8 : (att > 0.25 ? 1.6 : 1);
      ctx.beginPath();
      ctx.roundRect(curX, chipY, cw, chipH, 6);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isTarget ? (lastPicked >= 0 ? '#6ee7b7' : '#7dd3fc') : '#f8fafc';
      ctx.font = `${isTarget || att > 0.25 ? '700' : '500'} ${Math.max(10.5, Math.round(12 * fitScale))}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(word, curX + cw / 2, chipY + chipH / 2, cw - 6);

      curX += cw + 6 * fitScale;
    });

    // Draw attention arcs from each context token into the target blank
    const targetChip = chipCenters.at(-1);
    for (let i = 0; i < chipCenters.length - 1; i++) {
      const src = chipCenters[i];
      const att = src.att;
      const midX = (src.x + targetChip.x) / 2;
      const lift = 12 + Math.min(28, (targetChip.x - src.x) * 0.12);
      ctx.strokeStyle = att > 0.25 ? `rgba(56,189,248,${(0.35 + att).toFixed(2)})` : 'rgba(148,163,184,0.28)';
      ctx.lineWidth = 1 + att * 5.5;
      ctx.beginPath();
      ctx.moveTo(src.x, chipY);
      ctx.quadraticCurveTo(midX, chipY - lift, targetChip.x, chipY);
      ctx.stroke();
    }

    // Section 2 (Main): Next-Token Softmax Probability Bars (draggable logits!)
    const sec2Y = 104;
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T('2. NEXT-WORD PROBABILITIES (drag any bar to change its raw logit score)', '2. PELUANG KATA BERIKUTNYA (seret batang mana saja untuk ubah skor logit)'),
      12, sec2Y, W - 24
    );

    const rowTop = sec2Y + 22;
    const availH = H - rowTop - 36;
    const rowH = Math.min(38, availH / 6);
    const labelW = Math.min(104, W * 0.23);
    const statW = Math.min(108, W * 0.24);
    const barX = 12 + labelW;
    const barW = Math.max(80, W - barX - statW - 14);

    barBoxes = [];
    st.items.forEach((it, i) => {
      const y = rowTop + i * rowH;
      const bh = rowH - 8;
      const active = st.activeSet.has(i);
      const p = st.probs[i];
      const isPicked = i === lastPicked;
      const color = BAR_COLORS[i % BAR_COLORS.length];

      // Word label on left
      ctx.fillStyle = isPicked ? '#6ee7b7' : active ? '#f8fafc' : '#64748b';
      ctx.font = `${isPicked ? '700' : '600'} 12.5px system-ui, sans-serif`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(it.word, barX - 8, y + bh / 2, labelW - 10);

      // Bar track
      ctx.fillStyle = '#131d31';
      ctx.strokeStyle = isPicked ? '#34d399' : active ? 'rgba(148,163,184,0.28)' : 'rgba(100,116,139,0.18)';
      ctx.lineWidth = isPicked ? 2 : 1;
      ctx.beginPath();
      ctx.roundRect(barX, y, barW, bh, 5);
      ctx.fill();
      ctx.stroke();

      // Probability fill bar
      if (active && p > 0.001) {
        const fw = Math.max(4, p * barW);
        ctx.fillStyle = color;
        ctx.globalAlpha = isPicked ? 0.95 : 0.78;
        ctx.beginPath();
        ctx.roundRect(barX, y, fw, bh, 5);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // Small draggable logit notch along the bar (maps logit [-2..6] to [0..barW])
      const logitFrac = Math.max(0, Math.min(1, (it.logit + 2) / 8));
      const handleX = barX + logitFrac * barW;
      const handleY = y + bh / 2;
      ctx.fillStyle = active ? '#ffffff' : '#64748b';
      ctx.beginPath();
      ctx.arc(handleX, handleY, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Strike-through indicator when filtered out by Top-k
      if (!active) {
        ctx.fillStyle = '#94a3b8';
        ctx.font = '500 10.5px system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(T('filtered out by Top-k', 'disaring oleh Top-k'), barX + barW / 2, y + bh / 2);
      }

      barBoxes.push({ index: i, x: barX, y, w: barW, h: bh, handleX, handleY });

      // Right-hand stats: probability % + logit z (+ sample tally if sampled)
      const pctText = active ? `${num(p * 100, 1)}%` : '0%';
      const zText = `z=${num(it.logit, 1).replace('-', '−')}`;
      const cntText = totalSamples > 0 ? ` (${sampleCounts[i]})` : '';
      ctx.fillStyle = isPicked ? '#6ee7b7' : active ? '#e2e8f0' : '#64748b';
      ctx.font = '700 11.5px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${pctText} ${zText}${cntText}`, barX + barW + 8, y + bh / 2, statW);
    });

    // Bottom educational honesty note inside canvas
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 10.5px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'bottom';
    ctx.fillText(
      T('Small transparent educational model (exact softmax Pᵢ = e^(zᵢ/T) / Σ e^(zⱼ/T)). White dots = raw logits.', 'Model edukasi kecil yang transparan (softmax eksak Pᵢ = e^(zᵢ/T) / Σ e^(zⱼ/T)). Titik putih = skor logit.'),
      12, H - 8, W - 24
    );

    // Readout underneath canvas
    const topItem = st.items[st.bestIdx];
    cv.readout(10, 10, 320, 90);
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillStyle = '#38bdf8';
    ctx.fillText(
      T(
        `Top prediction: "${topItem.word}" (${num(st.probs[st.bestIdx] * 100, 1)}%)  ·  Entropy: ${num(st.entropy, 2)} bits`,
        `Prediksi teratas: "${topItem.word}" (${num(st.probs[st.bestIdx] * 100, 1)}%)  ·  Entropi: ${num(st.entropy, 2)} bit`
      ),
      14, 24
    );
    ctx.fillStyle = '#34d399';
    ctx.fillText(
      lastPicked >= 0
        ? T(
            `Last sampled word: "${st.items[lastPicked].word}" (trials: ${totalSamples})`,
            `Kata terpilih terakhir: "${st.items[lastPicked].word}" (percobaan: ${totalSamples})`
          )
        : T(
            `Temperature T = ${num(temp, 1)} · Top-k = ${topK} · Press "Sample next word" to draw from P(word).`,
            `Suhu T = ${num(temp, 1)} · Top-k = ${topK} · Tekan "Pilih 1 kata" untuk mengundi dari P(kata).`
          ),
      14, 44
    );
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(T(
      'Top word draws: ' + sampleCounts[st.bestIdx] + ' / ' + totalSamples + ' · Probability does not check truth.',
      'Kemunculan kata teratas: ' + sampleCounts[st.bestIdx] + ' / ' + totalSamples + ' · Peluang tidak memeriksa kebenaran.'
    ), 14, 66);

    cv.canvas.setAttribute('aria-label', T(
      `AI next-word prediction for ${tokens.join(' ')}. Top prediction ${topItem.word} at ${num(st.probs[st.bestIdx] * 100, 1)} percent, entropy ${num(st.entropy, 2)} bits.`,
      `Prediksi kata berikutnya AI untuk ${tokens.join(' ')}. Prediksi teratas ${topItem.word} sebesar ${num(st.probs[st.bestIdx] * 100, 1)} persen, entropi ${num(st.entropy, 2)} bit.`
    ));
  }

  const ro = new ResizeObserver(() => draw());
  ro.observe(canvasWrap);
  draw();

  return {
    destroy() {
      ro.disconnect();
      drag.destroy();
      cv.destroy();
    },
  };
}
