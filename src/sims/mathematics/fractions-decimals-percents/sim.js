import { createCanvas } from '../../../lib/canvas.js';
import { select, slider, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

const PRESETS = [
  ['3/4',  3,  4,  { en: '3/4 (three quarters)',  id: '3/4 (tiga perempat)' }],
  ['1/2',  1,  2,  { en: '1/2 (one half)',        id: '1/2 (setengah)' }],
  ['1/4',  1,  4,  { en: '1/4 (one quarter)',     id: '1/4 (seperempat)' }],
  ['2/5',  2,  5,  { en: '2/5 (two fifths)',      id: '2/5 (dua perlima)' }],
  ['3/8',  3,  8,  { en: '3/8 (three eighths)',   id: '3/8 (tiga perdelapan)' }],
  ['1/3',  1,  3,  { en: '1/3 (repeating decimal)', id: '1/3 (desimal berulang)' }],
  ['2/3',  2,  3,  { en: '2/3 (repeating decimal)', id: '2/3 (desimal berulang)' }],
  ['7/10', 7, 10,  { en: '7/10 (seven tenths)',   id: '7/10 (tujuh persepuluh)' }],
  ['6/8',  6,  8,  { en: '6/8 (equivalent to 3/4)', id: '6/8 (senilai dengan 3/4)' }],
];

function gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y) { const t = x % y; x = y; y = t; }
  return x || 1;
}

/** True when reduced denominator has only prime factors 2 and 5 (exact terminating decimal). */
function isTerminating(d) {
  let r = d;
  while (r % 2 === 0) r /= 2;
  while (r % 5 === 0) r /= 5;
  return r === 1;
}

export function mount(rootEl) {
  const T = (en, id) => (getLocale() === 'id' ? id : en);

  const canvasWrap = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(canvasWrap, ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: 4 / 3 });
  cv.canvas.setAttribute('role', 'img');

  let numer = 3;
  let denom = 4;
  let showHalf = true;
  let showSimple = true;

  // Cached hit zones updated each draw()
  let layout = { grid: null, bar: null, line: null };

  function info() {
    const n = Math.max(0, Math.min(denom, numer));
    const g = gcd(n, denom);
    const sn = n / g;
    const sd = denom / g;
    const val = n / denom;
    const pct = val * 100;
    const exact = isTerminating(sd);
    const decStr = exact
      ? num(Number(val.toFixed(4)))
      : `${num(Math.floor(n * 1000 / denom) / 1000, 3)}…`;
    const pctStr = exact
      ? `${num(Number(pct.toFixed(2)))}%`
      : `${num(Math.floor(n * 1000 / denom) / 10, 1)}…%`;
    return { n, d: denom, sn, sd, g, val, pct, exact, decStr, pctStr };
  }

  function syncNumerMax() {
    const inp = nSlider.el.querySelector('input');
    if (inp) inp.max = String(denom);
    if (numer > denom) {
      numer = denom;
      nSlider.value = numer;
    }
  }

  function matchPreset() {
    const hit = PRESETS.find((p) => p[1] === numer && p[2] === denom);
    presetSel.value = hit ? hit[0] : 'custom';
  }

  const presetSel = select({
    label: { en: 'Benchmark fraction', id: 'Pecahan patokan' },
    key: 'preset',
    value: '3/4',
    options: [
      ...PRESETS.map(([val, , , label]) => ({ value: val, label })),
      { value: 'custom', label: { en: 'Custom fraction', id: 'Pecahan buatan sendiri' } },
    ],
    onChange: (val) => {
      const hit = PRESETS.find((p) => p[0] === val);
      if (hit) {
        denom = hit[2];
        numer = hit[1];
        dSlider.value = denom;
        syncNumerMax();
        nSlider.value = numer;
        draw();
      }
    },
  });

  const nSlider = slider({
    label: { en: 'Numerator (shaded parts)', id: 'Pembilang (bagian diarsir)' },
    key: 'numerator',
    min: 0, max: 20, step: 1, value: numer,
    format: (v) => String(v),
    onInput: (v) => {
      numer = Math.max(0, Math.min(denom, Math.round(v)));
      if (nSlider.value !== numer) nSlider.value = numer;
      matchPreset();
      draw();
    },
  });

  const dSlider = slider({
    label: { en: 'Denominator (total equal parts)', id: 'Penyebut (total bagian sama)' },
    key: 'denominator',
    min: 1, max: 20, step: 1, value: denom,
    format: (v) => String(v),
    onInput: (v) => {
      denom = Math.max(1, Math.min(20, Math.round(v)));
      syncNumerMax();
      matchPreset();
      draw();
    },
  });

  const halfToggle = toggle({
    label: { en: 'Show ½ (50%) benchmark line', id: 'Tampilkan garis patokan ½ (50%)' },
    key: 'half',
    value: showHalf,
    onChange: (v) => { showHalf = v; draw(); },
  });

  const simpleToggle = toggle({
    label: { en: 'Highlight simplest form', id: 'Tunjukkan bentuk paling sederhana' },
    key: 'simple',
    value: showSimple,
    onChange: (v) => { showSimple = v; draw(); },
  });

  const simplifyBtn = button({
    label: { en: 'Simplify fraction', id: 'Sederhanakan pecahan' },
    onClick: () => {
      const s = info();
      denom = s.sd;
      numer = s.sn;
      dSlider.value = denom;
      syncNumerMax();
      nSlider.value = numer;
      matchPreset();
      draw();
    },
  });

  const doubleBtn = button({
    label: { en: 'Equivalent (×2)', id: 'Pecahan senilai (×2)' },
    onClick: () => {
      if (denom * 2 <= 20) {
        denom *= 2;
        numer *= 2;
        dSlider.value = denom;
        syncNumerMax();
        nSlider.value = numer;
        matchPreset();
        draw();
      }
    },
  });

  const lab = labPanel({
    title: { en: 'Fraction–Decimal–Percent Lab', id: 'Lab Pecahan–Desimal–Persen' },
    filename: 'fractions-decimals-percents-data.csv',
    predict: {
      en: 'Before testing, predict which is larger: 3/8 or 2/5? And if you double both numerator and denominator (like 3/4 → 6/8), will the shaded percentage change?',
      id: 'Sebelum mencoba, prediksikan mana yang lebih besar: 3/8 atau 2/5? Dan jika kamu menggandakan pembilang dan penyebutnya (seperti 3/4 → 6/8), apakah persentase yang terarsir berubah?',
    },
    procedure: [
      { en: 'Record 1/4, 1/2, 3/4, and 2/5 so you build a benchmark table.', id: 'Catat 1/4, 1/2, 3/4, dan 2/5 untuk membangun tabel pecahan patokanmu.' },
      { en: 'Set 3/4 and click Equivalent (×2) to get 6/8; record 6/8 and compare its decimal and percent with 3/4.', id: 'Atur ke 3/4 lalu klik Pecahan senilai (×2) menjadi 6/8; catat 6/8 dan bandingkan desimal serta persennya dengan 3/4.' },
      { en: 'Now compare 3/8 and 2/5 by recording both and looking at the 100-square grid and number line.', id: 'Sekarang bandingkan 3/8 dan 2/5 dengan mencatat keduanya serta melihat kotak 100 dan garis bilangan.' },
      { en: 'Try 1/3 and observe why one square in the 100-grid is only one-third filled (33.3…%).', id: 'Coba 1/3 dan amati mengapa satu kotak pada kotak 100 hanya terisi sepertiganya (33,3…%).' },
    ],
    columns: [
      { key: 'fraction', label: { en: 'Fraction', id: 'Pecahan' } },
      { key: 'simplest', label: { en: 'Simplest', id: 'Paling sederhana' } },
      { key: 'decimal', label: { en: 'Decimal', id: 'Desimal' }, format: (v) => num(v) },
      { key: 'percent', label: { en: 'Percent (%)', id: 'Persen (%)' }, format: (v) => num(v) },
      { key: 'kind', label: { en: 'Decimal type', id: 'Jenis desimal' } },
    ],
    graph: { x: 'decimal', y: 'percent' },
    conclude: {
      en: 'How does the scatter plot connect decimals and percentages? Explain in your own words why 3/4 and 6/8 land on the exact same dot on the number line.',
      id: 'Bagaimana grafik sebar menghubungkan desimal dan persen? Jelaskan dengan bahasamu sendiri mengapa 3/4 dan 6/8 jatuh tepat di titik yang sama pada garis bilangan.',
    },
    source: () => {
      const s = info();
      return {
        fraction: `${s.n}/${s.d}`,
        simplest: `${s.sn}/${s.sd}`,
        decimal: Number(s.val.toFixed(4)),
        percent: Number(s.pct.toFixed(2)),
        kind: s.exact ? T('Terminating', 'Berakhir') : T('Repeating', 'Berulang'),
      };
    },
  });

  for (const toggle of [halfToggle, simpleToggle]) toggle.el.style.minHeight = "44px";
  ctrlPanel.append(
    presetSel.el,
    nSlider.el,
    dSlider.el,
    halfToggle.el,
    simpleToggle.el,
    row(simplifyBtn, doubleBtn),
    lab.el,
  );
  syncNumerMax();

  // Direct interaction: drag along the number line OR tap/drag across the fraction bar to change numerator
  const drag = dragHandle(cv.canvas, {
    sideways: true,
    hitTest(x, y) {
      const { line, bar } = layout;
      if (line && y >= line.y - 24 && y <= line.y + 24 && x >= line.x - 16 && x <= line.x + line.w + 16) return 'line';
      if (bar && x >= bar.x && x <= bar.x + bar.w && y >= bar.y && y <= bar.y + bar.h) return 'bar';
      return null;
    },
    onStart(id, x) { updateFromX(id, x); },
    onDrag(id, x) { updateFromX(id, x); },
    handles: () => {
      if (!layout.line) return [];
      const s = info();
      return [{
        id: 'line',
        x: layout.line.x + s.val * layout.line.w,
        y: layout.line.y,
        label: T(
          `Value marker at ${s.n}/${s.d} (${s.pctStr}). Use Left/Right arrows to change numerator.`,
          `Penanda nilai di ${s.n}/${s.d} (${s.pctStr}). Gunakan panah Kiri/Kanan untuk mengubah pembilang.`
        ),
      }];
    },
    keyStep: 20,
  });

  function updateFromX(id, x) {
    const box = id === 'bar' ? layout.bar : layout.line;
    if (!box) return;
    const t = Math.max(0, Math.min(1, (x - box.x) / Math.max(1, box.w)));
    const nextN = Math.round(t * denom);
    if (nextN !== numer) {
      numer = nextN;
      nSlider.value = numer;
      matchPreset();
      draw();
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    const s = info();

    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    // Top summary triple-card row: Fraction | Decimal | Percentage
    const cardY = 12;
    const cardH = 56;
    const gap = 10;
    const cardW = (W - 24 - gap * 2) / 3;
    const cards = [
      {
        title: T('FRACTION', 'PECAHAN'),
        val: showSimple && s.g > 1 ? `${s.n}/${s.d} = ${s.sn}/${s.sd}` : `${s.n}/${s.d}`,
        color: '#38bdf8',
      },
      {
        title: T('DECIMAL', 'DESIMAL'),
        val: s.decStr,
        color: '#34d399',
      },
      {
        title: T('PERCENTAGE', 'PERSEN'),
        val: s.pctStr,
        color: '#fbbf24',
      },
    ];

    cards.forEach((c, i) => {
      const x = 12 + i * (cardW + gap);
      ctx.fillStyle = '#111b30';
      ctx.strokeStyle = 'rgba(148,163,184,0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(x, cardY, cardW, cardH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 10.5px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(c.title, x + cardW / 2, cardY + 7);

      ctx.fillStyle = c.color;
      ctx.font = '700 18px system-ui, -apple-system, sans-serif';
      ctx.textBaseline = 'bottom';
      ctx.fillText(c.val, x + cardW / 2, cardY + cardH - 8, cardW - 12);
    });

    // Middle area: Left = 10x10 Hundred Grid, Right = Fraction Bar + Pie / Comparison info
    const midTop = cardY + cardH + 16;
    const lineAreaH = 74;
    const midH = H - midTop - lineAreaH - 8;

    const gridSize = Math.min(midH - 22, (W - 44) * 0.44);
    const gridX = 18;
    const gridY = midTop + 20;
    layout.grid = { x: gridX, y: gridY, size: gridSize };

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 11.5px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('100-Square Grid (out of 100%)', 'Kotak 100 (dari 100%)'), gridX, midTop);

    const cell = gridSize / 10;
    const filledSquares = s.pct; // 0 to 100 (may be fractional)
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        const idx = c * 10 + (9 - r); // fill column by column from bottom-left for clean 10% columns!
        const cx = gridX + c * cell;
        const cy = gridY + r * cell;
        ctx.fillStyle = '#172238';
        ctx.fillRect(cx + 0.8, cy + 0.8, cell - 1.6, cell - 1.6);

        const fillFrac = Math.max(0, Math.min(1, filledSquares - idx));
        if (fillFrac > 0) {
          ctx.fillStyle = fillFrac >= 0.999 ? '#f59e0b' : '#fbbf24';
          const fh = (cell - 1.6) * fillFrac;
          ctx.fillRect(cx + 0.8, cy + (cell - 0.8) - fh, cell - 1.6, fh);
        }
      }
    }
    ctx.strokeStyle = 'rgba(148,163,184,0.45)';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(gridX, gridY, gridSize, gridSize);

    // 50% vertical benchmark on the 100-grid (column 5 boundary)
    if (showHalf) {
      ctx.strokeStyle = 'rgba(244,114,182,0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(gridX + gridSize / 2, gridY - 2);
      ctx.lineTo(gridX + gridSize / 2, gridY + gridSize + 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Right column: Fraction Bar + Simplest Bar (when reducible) + Circular Pie preview
    const rightX = gridX + gridSize + 22;
    const rightW = W - rightX - 16;

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 11.5px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      T(`Fraction Bar (${s.n} of ${s.d} equal parts)`, `Batang Pecahan (${s.n} dari ${s.d} bagian sama)`),
      rightX, midTop
    );

    const barY = midTop + 22;
    const barH = 44;
    layout.bar = { x: rightX, y: barY, w: rightW, h: barH };
    const segW = rightW / s.d;
    for (let i = 0; i < s.d; i++) {
      ctx.fillStyle = i < s.n ? '#0ea5e9' : '#172238';
      ctx.fillRect(rightX + i * segW, barY, segW, barH);
      ctx.strokeStyle = '#0b1220';
      ctx.lineWidth = s.d > 14 ? 1 : 1.8;
      ctx.strokeRect(rightX + i * segW, barY, segW, barH);
    }
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(rightX, barY, rightW, barH);

    if (showHalf) {
      ctx.strokeStyle = 'rgba(244,114,182,0.85)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(rightX + rightW / 2, barY - 4);
      ctx.lineTo(rightX + rightW / 2, barY + barH + 4);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Second bar underneath: Simplest equivalent form (if reducible & enabled), else Pie circle!
    const subY = barY + barH + 16;
    const subAvailH = Math.max(40, gridY + gridSize - subY);
    if (showSimple && s.g > 1) {
      ctx.fillStyle = '#34d399';
      ctx.font = '600 11.5px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(
        T(`Equivalent simplest form: ${s.sn}/${s.sd} (÷${s.g})`, `Pecahan senilai paling sederhana: ${s.sn}/${s.sd} (÷${s.g})`),
        rightX, subY
      );
      const sBarY = subY + 20;
      const sBarH = Math.min(34, subAvailH - 22);
      const sSegW = rightW / s.sd;
      for (let i = 0; i < s.sd; i++) {
        ctx.fillStyle = i < s.sn ? '#10b981' : '#172238';
        ctx.fillRect(rightX + i * sSegW, sBarY, sSegW, sBarH);
        ctx.strokeStyle = '#0b1220';
        ctx.lineWidth = 1.8;
        ctx.strokeRect(rightX + i * sSegW, sBarY, sSegW, sBarH);
      }
      ctx.strokeStyle = '#6ee7b7';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(rightX, sBarY, rightW, sBarH);
    } else {
      // Draw pie/circle fraction model
      const pieR = Math.min(subAvailH * 0.44, rightW * 0.24, 46);
      const pieCx = rightX + pieR + 8;
      const pieCy = subY + subAvailH * 0.52;
      ctx.beginPath();
      ctx.arc(pieCx, pieCy, pieR, 0, Math.PI * 2);
      ctx.fillStyle = '#172238';
      ctx.fill();
      if (s.n > 0) {
        ctx.beginPath();
        ctx.moveTo(pieCx, pieCy);
        ctx.arc(pieCx, pieCy, pieR, -Math.PI / 2, -Math.PI / 2 + s.val * Math.PI * 2);
        ctx.closePath();
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
      }
      // Slice dividers
      ctx.strokeStyle = '#0b1220';
      ctx.lineWidth = 1.3;
      if (s.d > 1) {
        for (let i = 0; i < s.d; i++) {
          const a = -Math.PI / 2 + (i / s.d) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(pieCx, pieCy);
          ctx.lineTo(pieCx + Math.cos(a) * pieR, pieCy + Math.sin(a) * pieR);
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(pieCx, pieCy, pieR, 0, Math.PI * 2);
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Benchmark comparison text beside pie
      const cmpX = pieCx + pieR + 14;
      const cmpLabel = Math.abs(s.val - 0.5) < 1e-9
        ? T('Exactly equal to ½ (50%)', 'Tepat sama dengan ½ (50%)')
        : s.val < 0.5
          ? T(`Less than ½ by ${num((0.5 - s.val) * 100, 1)}%`, `Kurang dari ½ sebesar ${num((0.5 - s.val) * 100, 1)}%`)
          : T(`Greater than ½ by ${num((s.val - 0.5) * 100, 1)}%`, `Lebih dari ½ sebesar ${num((s.val - 0.5) * 100, 1)}%`);
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 11.5px system-ui, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(cmpLabel, cmpX, pieCy - 8, rightX + rightW - cmpX);
      ctx.fillStyle = s.exact ? '#6ee7b7' : '#fcd34d';
      ctx.font = '500 11px system-ui, sans-serif';
      ctx.fillText(
        s.exact ? T('Exact terminating decimal', 'Desimal berakhir (tepat)') : T('Repeating decimal', 'Desimal berulang'),
        cmpX, pieCy + 10, rightX + rightW - cmpX
      );
    }

    // Bottom: Synchronized Number Line from 0 to 1
    const nlX = 28;
    const nlW = W - 56;
    const nlY = H - 38;
    layout.line = { x: nlX, y: nlY, w: nlW };

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 11px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(T('Number Line (drag marker from 0 to 1)', 'Garis Bilangan (seret penanda dari 0 ke 1)'), nlX, nlY - 30);

    // Track
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(nlX, nlY);
    ctx.lineTo(nlX + nlW, nlY);
    ctx.stroke();

    // Filled progress
    const markerX = nlX + s.val * nlW;
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(nlX, nlY);
    ctx.lineTo(markerX, nlY);
    ctx.stroke();

    // Denominator minor ticks
    ctx.strokeStyle = 'rgba(148,163,184,0.4)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i <= s.d; i++) {
      const tx = nlX + (i / s.d) * nlW;
      ctx.beginPath();
      ctx.moveTo(tx, nlY - 5);
      ctx.lineTo(tx, nlY + 5);
      ctx.stroke();
    }

    // Major quarter labels (0, 0.25, 0.5, 0.75, 1)
    for (const q of [0, 0.25, 0.5, 0.75, 1]) {
      const tx = nlX + q * nlW;
      ctx.strokeStyle = q === 0.5 && showHalf ? '#f472b6' : '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(tx, nlY - 8);
      ctx.lineTo(tx, nlY + 8);
      ctx.stroke();
      ctx.fillStyle = q === 0.5 && showHalf ? '#f9a8d4' : '#cbd5e1';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(num(q), tx, nlY + 12);
    }

    // Draggable bead on number line
    ctx.beginPath();
    ctx.arc(markerX, nlY, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = '#34d399';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Readout underneath canvas
    cv.readout(10, 10, 320, 74);
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(
      T(
        `${s.n}/${s.d} = ${s.decStr} = ${s.pctStr}` + (s.g > 1 ? `  (simplest: ${s.sn}/${s.sd})` : ''),
        `${s.n}/${s.d} = ${s.decStr} = ${s.pctStr}` + (s.g > 1 ? `  (paling sederhana: ${s.sn}/${s.sd})` : '')
      ),
      14, 24
    );
    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 12px system-ui, sans-serif';
    ctx.fillText(
      T(
        `${num(s.pct, 1)} of 100 grid squares shaded · Drag the number line or fraction bar to adjust.`,
        `${num(s.pct, 1)} dari 100 kotak terarsir · Seret garis bilangan atau batang pecahan untuk mengubah.`
      ),
      14, 46
    );

    cv.canvas.setAttribute('aria-label', T(
      `Fraction ${s.n}/${s.d} equals decimal ${s.decStr} and ${s.pctStr}.`,
      `Pecahan ${s.n}/${s.d} sama dengan desimal ${s.decStr} dan ${s.pctStr}.`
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
