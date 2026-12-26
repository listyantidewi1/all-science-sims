import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { PRESETS, analyzeCompression, displayChar, sanitizeText } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (w < 460 ? 0.76 : 1.48) });
  cv.canvas.setAttribute('role', 'img');

  const state = { preset: 'nusantara', text: PRESETS.nusantara.text };
  let dirty = true;
  let lastResize = -1;

  const presetSel = select({
    label: { en: 'Sample message', id: 'Contoh pesan' },
    key: 'preset',
    value: state.preset,
    options: Object.entries(PRESETS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (k) => {
      state.preset = k;
      state.text = PRESETS[k].text;
      textInput.value = state.text;
      dirty = true;
    },
  });

  // Custom message input box
  const inputWrap = document.createElement('label');
  inputWrap.style.cssText = 'display:flex;flex-direction:column;gap:4px;font-size:0.9rem;font-weight:600';
  const inputLbl = document.createElement('span');
  inputLbl.textContent = T('Type your own text (max 48 ASCII chars)', 'Ketik teksmu sendiri (maks. 48 karakter ASCII)');
  const textInput = document.createElement('input');
  textInput.type = 'text';
  textInput.maxLength = 48;
  textInput.value = state.text;
  textInput.placeholder = T('e.g. MISSISSIPPI or AAAAABBBCC', 'mis. NUSANTARA atau AAAAABBBCC');
  textInput.style.cssText = 'width:100%;box-sizing:border-box;padding:8px 10px;border-radius:8px;border:1px solid var(--color-border, #334155);background:var(--color-surface, #0f172a);color:inherit;font:600 0.95rem monospace';
  textInput.addEventListener('input', () => {
    state.text = sanitizeText(textInput.value);
    dirty = true;
  });
  inputWrap.append(inputLbl, textInput);

  const setSample = (txt) => {
    state.text = sanitizeText(txt);
    textInput.value = state.text;
    dirty = true;
  };
  const bSame = button({ label: { en: 'All same (20× A)', id: 'Semua sama (20× A)' }, onClick: () => setSample('AAAAAAAAAAAAAAAAAAAA') });
  const bMix = button({ label: { en: 'No repeats', id: 'Tanpa ulangan' }, onClick: () => setSample('ABCDEFGHIJKLMNOP') });
  const bMiss = button({ label: { en: 'MISSISSIPPI', id: 'SURABAYA JAYA' }, onClick: () => setSample(T('MISSISSIPPI RIVER', 'SURABAYA JAYA RAYA')) });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'RLE counts 16 bits per run (8-bit count + 8-bit symbol). Huffman shows the compressed payload bits (real files like PNG/ZIP also store a small tree header).',
    'RLE menghitung 16 bit per run (8-bit jumlah + 8-bit simbol). Huffman menampilkan bit isi terkompresi (berkas asli seperti PNG/ZIP juga menyimpan header pohon kecil).',
  );

  const lab = labPanel({
    title: { en: 'Comparing RLE vs Huffman Efficiency', id: 'Membandingkan Efisiensi RLE vs Huffman' },
    filename: 'rle-huffman-compression.csv',
    predict: {
      en: 'What happens to RLE file size when a message has NO consecutive repeated letters (like ABCDEFGH12345678)? Does it shrink or grow?',
      id: 'Apa yang terjadi pada ukuran RLE ketika pesan TIDAK memiliki huruf berulang berurutan (seperti ABCDEFGH12345678)? Mengecil atau justru membesar?',
    },
    procedure: [
      { en: 'Test all five Sample messages in turn and press Record for each one.', id: 'Uji kelima Contoh pesan secara bergantian lalu tekan Catat pada masing-masing.' },
      { en: 'Type your own name in the text box and press Record. Check which symbol got the shortest Huffman bit code.', id: 'Ketik namamu sendiri di kotak teks lalu tekan Catat. Periksa simbol mana yang mendapat kode biner Huffman terpendek.' },
      { en: 'Compare Huffman payload bits against the theoretical Shannon entropy bound.', id: 'Bandingkan bit isi Huffman dengan batas teoretis entropi Shannon.' },
    ],
    conclude: {
      en: 'Explain when RLE beats Huffman, when Huffman beats RLE, and why neither can compress totally random diverse symbols indefinitely.',
      id: 'Jelaskan kapan RLE lebih unggul dari Huffman, kapan Huffman lebih unggul dari RLE, dan mengapa data yang sangat beragam sulit dikompresi.',
    },
    columns: [
      { key: 'sample', label: { en: 'Text', id: 'Teks' } },
      { key: 'ascii', label: { en: 'ASCII (bits)', id: 'ASCII (bit)' }, format: (v) => num(v, 0) },
      { key: 'rle', label: { en: 'RLE (bits)', id: 'RLE (bit)' }, format: (v) => num(v, 0) },
      { key: 'huff', label: { en: 'Huffman (bits)', id: 'Huffman (bit)' }, format: (v) => num(v, 0) },
      { key: 'huffSave', label: { en: 'Huffman save %', id: 'Hemat Huffman %' }, format: (v) => `${num(v, 1)}%` },
      { key: 'entropy', label: { en: 'Shannon bound', id: 'Batas Shannon' }, format: (v) => num(v, 1) },
    ],
    source: () => {
      const m = analyzeCompression(state.text);
      return {
        sample: m.text.length > 14 ? `${m.text.slice(0, 12)}…` : (m.text || '(empty)'),
        ascii: m.asciiBits,
        rle: m.rle.bits,
        huff: m.huffmanBits,
        huffSave: Number(m.huffSavingPct.toFixed(1)),
        entropy: Number(m.entropyBits.toFixed(1)),
      };
    },
  });

  ctrlPanel.append(presetSel.el, inputWrap, row(bSame, bMix, bMiss), note, lab.el);

  function layoutTree(root, box) {
    if (!root) return [];
    let maxDepth = 0;
    const leaves = [];
    const walk = (node, depth) => {
      maxDepth = Math.max(maxDepth, depth);
      if (node.char !== null) leaves.push(node);
      else { walk(node.left, depth + 1); walk(node.right, depth + 1); }
    };
    walk(root, 0);

    const pos = new Map();
    const padX = Math.min(26, box.w * 0.08);
    const padY = 22;
    const spanX = Math.max(20, box.w - 2 * padX);
    const spanY = Math.max(20, box.h - 2 * padY);
    const leafStep = leaves.length > 1 ? spanX / (leaves.length - 1) : 0;
    let leafIdx = 0;

    const assign = (node, depth) => {
      const y = maxDepth === 0 ? box.y + box.h * 0.45 : box.y + padY + (depth / maxDepth) * spanY;
      if (node.char !== null) {
        const x = leaves.length === 1 ? box.x + box.w / 2 : box.x + padX + leafIdx * leafStep;
        leafIdx++;
        pos.set(node, { x, y });
        return x;
      }
      const lx = assign(node.left, depth + 1);
      const rx = assign(node.right, depth + 1);
      const x = (lx + rx) / 2;
      pos.set(node, { x, y });
      return x;
    };
    assign(root, 0);
    return pos;
  }

  function drawTree(ctx, root, codes, box) {
    ctx.fillStyle = 'rgba(15,28,48,0.85)';
    ctx.strokeStyle = 'rgba(109,218,255,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(box.x, box.y, box.w, box.h, 10);
    ctx.fill();
    ctx.stroke();

    const fs = Math.max(10, Math.min(12, Math.round(box.w * 0.028)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#6ddaff';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Live Huffman Prefix Tree', 'Pohon Prefiks Huffman Langsung'), box.x + 10, box.y + 7);

    if (!root) {
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(T('Type text above to build the tree.', 'Ketik teks di atas untuk membangun pohon.'), box.x + box.w / 2, box.y + box.h / 2);
      return;
    }

    const inner = { x: box.x + 6, y: box.y + 24, w: box.w - 12, h: box.h - 36 };
    const pos = layoutTree(root, inner);

    const drawEdges = (node) => {
      if (!node || node.char !== null) return;
      const p = pos.get(node);
      for (const [child, bit, col] of [[node.left, '0', '#6ddaff'], [node.right, '1', '#ffd479']]) {
        const cp = pos.get(child);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(cp.x, cp.y);
        ctx.stroke();
        ctx.font = `700 ${Math.max(9, fs - 2)}px ${FONT}`;
        ctx.fillStyle = col;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(bit, (p.x + cp.x) / 2 + (bit === '0' ? -6 : 6), (p.y + cp.y) / 2);
        drawEdges(child);
      }
    };
    drawEdges(root);

    const rNode = Math.max(8, Math.min(13, Math.round(inner.w / Math.max(18, pos.size * 2.2))));
    for (const [node, p] of pos.entries()) {
      const isLeaf = node.char !== null;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rNode, 0, Math.PI * 2);
      ctx.fillStyle = isLeaf ? '#14532d' : '#1e293b';
      ctx.fill();
      ctx.strokeStyle = isLeaf ? '#65e7b1' : '#94a3b8';
      ctx.lineWidth = isLeaf ? 2 : 1.3;
      ctx.stroke();

      ctx.font = `700 ${Math.max(9, rNode - 1)}px ${FONT}`;
      ctx.fillStyle = isLeaf ? '#65e7b1' : '#cbd5e1';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(isLeaf ? displayChar(node.char) : String(node.freq), p.x, p.y);

      if (isLeaf) {
        ctx.font = `600 ${Math.max(8, fs - 3)}px monospace`;
        ctx.fillStyle = '#ffd479';
        ctx.textBaseline = 'top';
        ctx.fillText(codes[node.char] || '0', p.x, p.y + rNode + 2);
      }
    }
  }

  function drawBars(ctx, m, box) {
    ctx.fillStyle = 'rgba(15,28,48,0.85)';
    ctx.strokeStyle = 'rgba(109,218,255,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(box.x, box.y, box.w, box.h, 10);
    ctx.fill();
    ctx.stroke();

    const fs = Math.max(10, Math.min(12, Math.round(box.w * 0.04)));
    ctx.font = `700 ${fs}px ${FONT}`;
    ctx.fillStyle = '#ffd479';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Bit Size Comparison', 'Perbandingan Ukuran Bit'), box.x + 10, box.y + 8);

    const maxBits = Math.max(16, m.asciiBits, m.rle.bits, m.huffmanBits);
    const items = [
      { lbl: 'ASCII (8-bit)', val: m.asciiBits, col: '#94a3b8', extra: `${m.length} ch` },
      { lbl: 'RLE (16b/run)', val: m.rle.bits, col: m.rle.bits > m.asciiBits ? '#ff93a5' : '#6ddaff', extra: `${m.rleSavingPct >= 0 ? '−' : '+'}${num(Math.abs(m.rleSavingPct), 0)}%` },
      { lbl: 'Huffman', val: m.huffmanBits, col: '#65e7b1', extra: `−${num(Math.max(0, m.huffSavingPct), 0)}%` },
      { lbl: T('Shannon min', 'Batas Shannon'), val: m.entropyBits, col: '#a5b4fc', extra: `${num(m.entropyPerChar, 2)} b/ch` },
    ];

    const barTop = box.y + 30;
    const rowH = Math.min(34, (box.h - 86) / 4);
    const maxBarW = Math.max(40, box.w - 24);
    items.forEach((it, i) => {
      const y = barTop + i * rowH;
      ctx.font = `600 ${Math.max(9, fs - 1)}px ${FONT}`;
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'left';
      ctx.fillText(it.lbl, box.x + 10, y);
      ctx.textAlign = 'right';
      ctx.fillStyle = it.col;
      ctx.fillText(`${num(it.val, it.lbl.includes('Shannon') ? 1 : 0)} b (${it.extra})`, box.x + box.w - 10, y);

      const bw = Math.max(2, (it.val / maxBits) * maxBarW);
      ctx.fillStyle = 'rgba(148,163,184,0.16)';
      ctx.fillRect(box.x + 10, y + fs + 2, maxBarW, 8);
      ctx.fillStyle = it.col;
      ctx.fillRect(box.x + 10, y + fs + 2, bw, 8);
    });

    // Encoded preview snippets at bottom of card
    const py = barTop + 4 * rowH + 6;
    if (py < box.y + box.h - 24) {
      ctx.textAlign = 'left';
      ctx.font = `600 ${Math.max(9, fs - 2)}px monospace`;
      ctx.fillStyle = '#6ddaff';
      const rleClip = m.rle.encoded.length > 26 ? `${m.rle.encoded.slice(0, 24)}…` : (m.rle.encoded || '—');
      ctx.fillText(`RLE: ${rleClip}`, box.x + 10, py);
      ctx.fillStyle = '#65e7b1';
      const hClip = m.huffmanEncoded.length > 26 ? `${m.huffmanEncoded.slice(0, 24)}…` : (m.huffmanEncoded || '—');
      ctx.fillText(`Huf: ${hClip}`, box.x + 10, py + fs + 3);
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (W < 10 || H < 10) return;
    const m = analyzeCompression(state.text);
    const narrow = W < 460;

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0e1d34');
    bg.addColorStop(1, '#081120');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const pad = 10;
    const treeBox = narrow
      ? { x: pad, y: pad, w: W - 2 * pad, h: H * 0.50 - pad }
      : { x: pad, y: pad, w: W * 0.58 - pad, h: H - 2 * pad };
    const barBox = narrow
      ? { x: pad, y: H * 0.50 + 4, w: W - 2 * pad, h: H * 0.50 - pad - 4 }
      : { x: W * 0.58 + 8, y: pad, w: W * 0.42 - pad - 8, h: H - 2 * pad };

    drawTree(ctx, m.tree, m.codes, treeBox);
    drawBars(ctx, m, barBox);

    cv.canvas.setAttribute('aria-label', `${T('RLE and Huffman Compression', 'Kompresi RLE dan Huffman')}: ASCII ${m.asciiBits} bits, RLE ${m.rle.bits} bits, Huffman ${m.huffmanBits} bits.`);
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop(() => {
    if (dirty || cv.resizes !== lastResize) draw();
  });
  draw();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
