import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const SUP = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const toSup = (n) => String(n).replace(/[-0-9]/g, (c) => SUP[c] ?? c);

// Named colours so nothing is told by colour alone, and lab rows translate cleanly across EN/ID.
const COLORS = {
  red:         { en: 'Red',          id: 'Merah' },
  redOrange:   { en: 'Red-orange',   id: 'Merah jingga' },
  orange:      { en: 'Orange',       id: 'Jingga' },
  yellow:      { en: 'Yellow',       id: 'Kuning' },
  yellowGreen: { en: 'Yellow-green', id: 'Kuning kehijauan' },
  green:       { en: 'Green',        id: 'Hijau' },
  blueGreen:   { en: 'Blue-green',   id: 'Biru kehijauan' },
  blue:        { en: 'Blue',         id: 'Biru' },
  indigo:      { en: 'Indigo',       id: 'Nila' },
  violet:      { en: 'Violet',       id: 'Ungu tua' },
  purple:      { en: 'Purple',       id: 'Ungu' },
  redViolet:   { en: 'Red-violet',   id: 'Merah keunguan' },
  greenYellow: { en: 'Green-yellow', id: 'Hijau kekuningan' },
  colourless:  { en: 'Colourless',   id: 'Tak berwarna' },
  palePink:    { en: 'Pale pink',    id: 'Merah muda pucat' },
  pink:        { en: 'Pink',         id: 'Merah muda' },
};

// Six real indicators: five standard lab indicators plus natural red cabbage extract (anthocyanin).
const INDICATORS = {
  universal: {
    name: { en: 'Universal indicator', id: 'Indikator universal' },
    stops: [
      { pH: 0,    c: '#b91c1c' },
      { pH: 2,    c: '#dc2626' },
      { pH: 3.5,  c: '#f97316' },
      { pH: 5.3,  c: '#eab308' },
      { pH: 7,    c: '#22a559' },
      { pH: 8.2,  c: '#0d9488' },
      { pH: 9.5,  c: '#2563eb' },
      { pH: 11,   c: '#3730a3' },
      { pH: 13,   c: '#6d28d9' },
      { pH: 14,   c: '#581c87' },
    ],
    colorKey(pH) {
      if (pH <= 2.2) return 'red';
      if (pH < 3.0)  return 'redOrange';
      if (pH < 4.5)  return 'orange';
      if (pH < 6.0)  return 'yellow';
      if (pH < 6.6)  return 'yellowGreen';
      if (pH <= 7.4) return 'green';
      if (pH < 8.5)  return 'blueGreen';
      if (pH < 10.2) return 'blue';
      if (pH < 11.8) return 'indigo';
      return 'violet';
    },
  },
  litmus: {
    name: { en: 'Litmus', id: 'Lakmus' },
    stops: [
      { pH: 0,   c: '#d63434' },
      { pH: 4.5, c: '#d63434' },
      { pH: 6.4, c: '#86489c' },
      { pH: 8.3, c: '#2d6cd6' },
      { pH: 14,  c: '#2d6cd6' },
    ],
    colorKey(pH) {
      if (pH <= 4.5) return 'red';
      if (pH < 8.3)  return 'purple';
      return 'blue';
    },
  },
  phenolphthalein: {
    name: { en: 'Phenolphthalein', id: 'Fenolftalein' },
    stops: [
      { pH: 0,    c: '#e2ebf4' },
      { pH: 8.2,  c: '#e2ebf4' },
      { pH: 9.1,  c: '#f29bc4' },
      { pH: 10.0, c: '#d82b91' },
      { pH: 14,   c: '#a81970' },
    ],
    colorKey(pH) {
      if (pH <= 8.2) return 'colourless';
      if (pH < 9.4)  return 'palePink';
      return 'pink';
    },
  },
  methylOrange: {
    name: { en: 'Methyl orange', id: 'Metil jingga' },
    stops: [
      { pH: 0,    c: '#d93025' },
      { pH: 3.1,  c: '#d93025' },
      { pH: 3.75, c: '#ee7622' },
      { pH: 4.4,  c: '#eab308' },
      { pH: 14,   c: '#eab308' },
    ],
    colorKey(pH) {
      if (pH <= 3.1) return 'red';
      if (pH < 4.4)  return 'orange';
      return 'yellow';
    },
  },
  bromothymolBlue: {
    name: { en: 'Bromothymol blue', id: 'Bromtimol biru' },
    stops: [
      { pH: 0,   c: '#eab308' },
      { pH: 6.0, c: '#eab308' },
      { pH: 6.9, c: '#22a559' },
      { pH: 7.6, c: '#2563eb' },
      { pH: 14,  c: '#2563eb' },
    ],
    colorKey(pH) {
      if (pH <= 6.0) return 'yellow';
      if (pH < 7.6)  return 'green';
      return 'blue';
    },
  },
  redCabbage: {
    name: { en: 'Red cabbage (natural)', id: 'Kubis ungu (alami)' },
    stops: [
      { pH: 0,    c: '#c81d25' },
      { pH: 2,    c: '#dc2626' },
      { pH: 4.5,  c: '#b43284' },
      { pH: 7,    c: '#7b2cbf' },
      { pH: 8.5,  c: '#2563eb' },
      { pH: 10,   c: '#109b8d' },
      { pH: 11.5, c: '#65b83b' },
      { pH: 13,   c: '#eab308' },
      { pH: 14,   c: '#eab308' },
    ],
    colorKey(pH) {
      if (pH <= 3.0) return 'red';
      if (pH < 5.5)  return 'redViolet';
      if (pH <= 7.8) return 'purple';
      if (pH < 9.3)  return 'blue';
      if (pH < 11.0) return 'blueGreen';
      if (pH < 12.3) return 'greenYellow';
      return 'yellow';
    },
  },
};

const PRESETS = [
  { id: 'lemon',      name: { en: 'Lemon juice', id: 'Air lemon' }, pH: 2 },
  { id: 'vinegar',    name: { en: 'Vinegar',     id: 'Cuka' },      pH: 2.4 },
  { id: 'coffee',     name: { en: 'Coffee',      id: 'Kopi' },      pH: 5 },
  { id: 'water',      name: { en: 'Pure water',  id: 'Air murni' }, pH: 7 },
  { id: 'bakingSoda', name: { en: 'Baking soda', id: 'Soda kue' },  pH: 9 },
  { id: 'soap',       name: { en: 'Soap',        id: 'Sabun' },     pH: 10 },
  { id: 'bleach',     name: { en: 'Bleach',      id: 'Pemutih' },   pH: 12.5 },
];

const NATURES = {
  acidic:  { en: 'Acidic',  id: 'Asam',   symbol: '▼', rule: 'pH < 7', rel: '[H⁺] > [OH⁻]', accent: '#dc2626' },
  neutral: { en: 'Neutral', id: 'Netral', symbol: '●', rule: 'pH = 7', rel: '[H⁺] = [OH⁻]', accent: '#16a34a' },
  basic:   { en: 'Basic',   id: 'Basa',   symbol: '▲', rule: 'pH > 7', rel: '[OH⁻] > [H⁺]', accent: '#2563eb' },
};

function clampPH(v) {
  const n = Number(v);
  if (!Number.isFinite(n)) return 7;
  return Math.round(Math.max(0, Math.min(14, n)) * 10) / 10;
}

function classify(pH) {
  const p = clampPH(pH);
  if (p < 7) return { key: 'acidic', ...NATURES.acidic };
  if (p > 7) return { key: 'basic', ...NATURES.basic };
  return { key: 'neutral', ...NATURES.neutral };
}

/** Format 10^(negExp) in clean scientific notation without floating-point 10.00 artifacts. */
function formatPow10(negExp, withUnit = true) {
  const safe = Number.isFinite(negExp) ? negExp : -7;
  const clean = Math.round(safe * 100) / 100;
  let exp = Math.floor(clean);
  let mant = Math.pow(10, clean - exp);
  if (mant >= 9.995) { mant = 1; exp += 1; }
  const out = `${num(mant, 2)} × 10${toSup(exp)}`;
  return withUnit ? `${out} mol/L` : out;
}

/** Format a positive concentration number cleanly in scientific notation for table cells. */
function formatSciNumber(val) {
  const v = Number(val);
  if (!Number.isFinite(v) || v <= 0) return '–';
  let exp = Math.floor(Math.log10(v));
  let mant = v / Math.pow(10, exp);
  if (mant >= 9.995) { mant = 1; exp += 1; }
  return `${num(mant, 2)} × 10${toSup(exp)}`;
}

function colorAt(stops, pH) {
  if (pH <= stops[0].pH) return stops[0].c;
  if (pH >= stops[stops.length - 1].pH) return stops[stops.length - 1].c;
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i], b = stops[i + 1];
    if (pH >= a.pH && pH <= b.pH) {
      const t = (pH - a.pH) / (b.pH - a.pH);
      return lerpHex(a.c, b.c, t);
    }
  }
  return stops[0].c;
}

function lerpHex(c1, c2, t) {
  const a = hexToRGB(c1), b = hexToRGB(c2);
  const m = (k) => Math.round(a[k] + (b[k] - a[k]) * t);
  return `rgb(${m(0)}, ${m(1)}, ${m(2)})`;
}

function hexToRGB(h) {
  const n = h.replace('#', '');
  return [
    parseInt(n.slice(0, 2), 16),
    parseInt(n.slice(2, 4), 16),
    parseInt(n.slice(4, 6), 16),
  ];
}

function roundRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, rad);
}

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  // Nearly square on phones so labels stay >= 11 CSS px with generous room; 16:9 on wider screens.
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 540 ? 0.92 : 16 / 9) });
  cv.canvas.setAttribute('role', 'img');

  const state = {
    pH: 7.0,
    indicator: 'universal',
  };

  let dirty = true;
  let seenResizes = -1;
  let rulerRect = null;

  function activePreset() {
    const p = clampPH(state.pH);
    return PRESETS.find((item) => Math.abs(item.pH - p) < 0.05) || null;
  }

  function updateAriaLabel() {
    const p = clampPH(state.pH);
    const ind = INDICATORS[state.indicator];
    const cls = classify(p);
    const colKey = ind.colorKey(p);
    const colName = tr(COLORS[colKey]);
    const preset = activePreset();
    const hStr = formatPow10(-p);
    const ohStr = formatPow10(-(14 - p));
    const sample = preset ? ` (${tr(preset.name)})` : '';
    const label = T(
      `pH indicator lab: ${tr(ind.name)} in a solution at pH ${num(p, 1)}${sample}. Solution type: ${tr(cls)} (${cls.rule}). Observed colour: ${colName}. Hydrogen ion concentration [H⁺] = ${hStr}; hydroxide ion concentration [OH⁻] = ${ohStr} at 25 °C.`,
      `Lab indikator pH: ${tr(ind.name)} dalam larutan pada pH ${num(p, 1)}${sample}. Sifat larutan: ${tr(cls)} (${cls.rule}). Warna teramati: ${colName}. Konsentrasi ion hidrogen [H⁺] = ${hStr}; konsentrasi ion hidroksida [OH⁻] = ${ohStr} pada 25 °C.`,
    );
    cv.canvas.setAttribute('aria-label', label);
  }

  function themeColors() {
    const cs = getComputedStyle(cv.canvas);
    const fg = cs.getPropertyValue('--color-fg').trim() || '#0b1220';
    const muted = cs.getPropertyValue('--color-muted').trim() || '#5b6478';
    const surface = cs.getPropertyValue('--color-surface').trim() || '#ffffff';
    const surface2 = cs.getPropertyValue('--color-surface-2').trim() || '#f0f2f7';
    const border = cs.getPropertyValue('--color-border').trim() || '#d0d7e2';
    const dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return { fg, muted, surface, surface2, border, dark };
  }

  function drawBeaker(ctx, bx, by, bw, bh, liquidColor, isColourless, th) {
    const lip = 8;
    const liquidTop = by + Math.round(bh * 0.22);
    const liquidH = bh - (liquidTop - by) - 3;

    // Dropper pipette poised above beaker
    const cx = bx + bw / 2;
    const tipY = by - 2;
    ctx.strokeStyle = th.muted;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - 5, tipY - 16);
    ctx.lineTo(cx - 2, tipY - 2);
    ctx.lineTo(cx + 2, tipY - 2);
    ctx.lineTo(cx + 5, tipY - 16);
    ctx.stroke();
    // Small hanging indicator drop
    ctx.fillStyle = isColourless ? (th.dark ? 'rgba(190,220,245,0.65)' : 'rgba(130,175,215,0.75)') : liquidColor;
    ctx.beginPath();
    ctx.arc(cx, tipY + 6, 3.5, 0, Math.PI * 2);
    ctx.fill();
    if (isColourless) {
      ctx.strokeStyle = th.muted;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Clip liquid cleanly inside beaker shape
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bx + 2, by + 4);
    ctx.lineTo(bx + 2, by + bh - 10);
    ctx.quadraticCurveTo(bx + 2, by + bh - 2, bx + 10, by + bh - 2);
    ctx.lineTo(bx + bw - 10, by + bh - 2);
    ctx.quadraticCurveTo(bx + bw - 2, by + bh - 2, bx + bw - 2, by + bh - 10);
    ctx.lineTo(bx + bw - 2, by + 4);
    ctx.closePath();
    ctx.clip();

    if (isColourless) {
      ctx.fillStyle = th.dark ? 'rgba(170, 210, 240, 0.16)' : 'rgba(165, 205, 238, 0.28)';
      ctx.fillRect(bx, liquidTop, bw, liquidH + 4);
      // Subtle diagonal clear-liquid sheen lines so colourless never looks like an empty beaker
      ctx.strokeStyle = th.dark ? 'rgba(220, 238, 255, 0.18)' : 'rgba(90, 130, 170, 0.22)';
      ctx.lineWidth = 1.2;
      for (let d = -bh; d < bw + bh; d += 18) {
        ctx.beginPath();
        ctx.moveTo(bx + d, liquidTop + liquidH);
        ctx.lineTo(bx + d + 24, liquidTop);
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = liquidColor;
      ctx.fillRect(bx, liquidTop, bw, liquidH + 4);
    }

    // Meniscus highlight
    ctx.fillStyle = isColourless
      ? (th.dark ? 'rgba(210, 235, 255, 0.35)' : 'rgba(90, 140, 185, 0.35)')
      : 'rgba(255, 255, 255, 0.28)';
    ctx.fillRect(bx + 2, liquidTop, bw - 4, 4);

    // Subtle glass glare on left wall
    ctx.fillStyle = th.dark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0.32)';
    ctx.fillRect(bx + 8, by + 8, 8, bh - 18);
    ctx.restore();

    // Graduation marks on right inner wall
    ctx.strokeStyle = th.dark ? 'rgba(231, 234, 243, 0.45)' : 'rgba(11, 18, 32, 0.35)';
    ctx.lineWidth = 1.2;
    for (let i = 1; i <= 3; i++) {
      const gy = by + bh - (i / 4) * (bh - 14);
      const tickW = i === 2 ? 14 : 9;
      ctx.beginPath();
      ctx.moveTo(bx + bw - tickW - 4, gy);
      ctx.lineTo(bx + bw - 4, gy);
      ctx.stroke();
    }

    // Beaker glass outline with pour spout
    ctx.strokeStyle = th.dark ? 'rgba(210, 220, 235, 0.8)' : 'rgba(55, 70, 95, 0.8)';
    ctx.lineWidth = 2.6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bx - lip, by);
    ctx.lineTo(bx, by + 6);
    ctx.lineTo(bx, by + bh - 10);
    ctx.quadraticCurveTo(bx, by + bh, bx + 10, by + bh);
    ctx.lineTo(bx + bw - 10, by + bh);
    ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 10);
    ctx.lineTo(bx + bw, by);
    ctx.stroke();

    // Clear high-contrast pill inside beaker when colourless
    if (isColourless) {
      const tag = tr(COLORS.colourless);
      ctx.font = `700 11px ${FONT}`;
      const tw = ctx.measureText(tag).width + 14;
      const py = liquidTop + liquidH / 2 - 11;
      ctx.fillStyle = th.surface;
      ctx.strokeStyle = th.border;
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, cx - tw / 2, py, tw, 22, 11);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tag, cx, py + 11);
      ctx.textBaseline = 'alphabetic';
    }
  }

  function drawIonBars(ctx, x, y, w, h, pH, cls, th, compact) {
    // Heading
    ctx.font = `700 ${compact ? 11 : 12}px ${FONT}`;
    ctx.fillStyle = th.fg;
    ctx.textAlign = 'center';
    const title = compact ? T('Ions (log scale)', 'Ion (skala log)') : T('Ion balance (log scale)', 'Imbangan ion (skala log)');
    ctx.fillText(title, x + w / 2, y + 12, w);

    const axisPad = 36;
    const plotX = x + axisPad;
    const plotW = Math.max(76, w - axisPad - 6);
    const plotY = y + 24;
    const plotH = Math.max(80, h - 62);
    const baseY = plotY + plotH;

    // Plot background
    ctx.fillStyle = th.surface2;
    ctx.strokeStyle = th.border;
    ctx.lineWidth = 1;
    roundRectPath(ctx, plotX, plotY, plotW, plotH, 6);
    ctx.fill();
    ctx.stroke();

    // Y-axis log10 labels (10^0, 10^-7, 10^-14)
    ctx.font = `500 11px ${FONT}`;
    ctx.fillStyle = th.muted;
    ctx.textAlign = 'right';
    ctx.fillText('10⁰', plotX - 5, plotY + 9);
    ctx.fillText('10⁻⁷', plotX - 5, plotY + plotH / 2 + 4);
    ctx.fillText('10⁻¹⁴', plotX - 5, baseY);

    // Dashed neutral reference line at 10^-7
    ctx.save();
    ctx.strokeStyle = th.dark ? 'rgba(148, 163, 184, 0.55)' : 'rgba(71, 85, 105, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(plotX + 2, plotY + plotH / 2);
    ctx.lineTo(plotX + plotW - 2, plotY + plotH / 2);
    ctx.stroke();
    ctx.restore();

    // Bar heights proportional to log10 concentration: (14 - p) / 14
    const barW = Math.min(40, Math.floor((plotW - 24) / 2));
    const gap = Math.max(10, Math.min(20, plotW - barW * 2 - 16));
    const startX = plotX + (plotW - (barW * 2 + gap)) / 2;
    const hFrac = (14 - pH) / 14;
    const ohFrac = pH / 14;
    const hBarH = Math.max(5, hFrac * (plotH - 8));
    const ohBarH = Math.max(5, ohFrac * (plotH - 8));

    // H+ bar (warm coral + diagonal hatch for colour-blind differentiation)
    const hx = startX;
    const hy = baseY - hBarH;
    ctx.fillStyle = th.dark ? '#f87171' : '#dc2626';
    roundRectPath(ctx, hx, hy, barW, hBarH, 4);
    ctx.fill();
    ctx.save();
    roundRectPath(ctx, hx, hy, barW, hBarH, 4);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 1.4;
    for (let d = -hBarH; d < barW + hBarH; d += 8) {
      ctx.beginPath();
      ctx.moveTo(hx + d, baseY);
      ctx.lineTo(hx + d + 12, baseY - 12);
      ctx.stroke();
    }
    ctx.restore();

    // OH- bar (cool blue + horizontal subtle ticks for colour-blind differentiation)
    const ox = startX + barW + gap;
    const oy = baseY - ohBarH;
    ctx.fillStyle = th.dark ? '#60a5fa' : '#2563eb';
    roundRectPath(ctx, ox, oy, barW, ohBarH, 4);
    ctx.fill();
    ctx.save();
    roundRectPath(ctx, ox, oy, barW, ohBarH, 4);
    ctx.clip();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.2;
    for (let gy = baseY - 6; gy > oy; gy -= 8) {
      ctx.beginPath();
      ctx.moveTo(ox + 3, gy);
      ctx.lineTo(ox + barW - 3, gy);
      ctx.stroke();
    }
    ctx.restore();

    // Bar captions below baseline
    ctx.font = `700 12px ${FONT}`;
    ctx.fillStyle = th.fg;
    ctx.textAlign = 'center';
    ctx.fillText('H⁺', hx + barW / 2, baseY + 16);
    ctx.fillText('OH⁻', ox + barW / 2, baseY + 16);

    // Ion inequality statement
    ctx.font = `700 ${compact ? 11 : 12}px ${FONT}`;
    ctx.fillStyle = th.muted;
    ctx.fillText(cls.rel, plotX + plotW / 2, baseY + 34, plotW + 16);
  }

  function drawSwatch(ctx, x, y, size, color, isColourless, th) {
    ctx.fillStyle = isColourless ? th.surface : color;
    ctx.strokeStyle = th.muted;
    ctx.lineWidth = 1.4;
    roundRectPath(ctx, x, y, size, size, 4);
    ctx.fill();
    ctx.stroke();
    if (isColourless) {
      ctx.beginPath();
      ctx.moveTo(x + 2, y + size - 2);
      ctx.lineTo(x + size - 2, y + 2);
      ctx.stroke();
    }
  }

  function draw() {
    if (cv.width < 100) return;
    const ctx = cv.ctx;
    const W = cv.width, H = cv.height;
    const phone = W < 540;
    const th = themeColors();
    const pH = clampPH(state.pH);
    const ind = INDICATORS[state.indicator];
    const cls = classify(pH);
    const colKey = ind.colorKey(pH);
    const colName = tr(COLORS[colKey]);
    const isColourless = colKey === 'colourless';
    const liquidColor = colorAt(ind.stops, pH);
    const preset = activePreset();

    ctx.clearRect(0, 0, W, H);
    ctx.textBaseline = 'alphabetic';

    // ---- 1. Top pH scale ruler (0–14) with text zone labels ----
    const stripX = phone ? 18 : 26;
    const stripW = W - stripX * 2;
    const stripY = 34;
    const stripH = 18;
    rulerRect = { x: stripX, y: stripY - 12, w: stripW, h: stripH + 28 };

    // Zone labels above ruler
    ctx.font = `700 ${phone ? 11 : 12}px ${FONT}`;
    ctx.fillStyle = th.fg;
    ctx.textAlign = 'left';
    ctx.fillText(T('Acidic (< 7)', 'Asam (< 7)'), stripX, 18);
    ctx.textAlign = 'center';
    ctx.fillText(T('Neutral (7)', 'Netral (7)'), stripX + stripW / 2, 18);
    ctx.textAlign = 'right';
    ctx.fillText(T('Basic (> 7)', 'Basa (> 7)'), stripX + stripW, 18);

    // Subtle zone gradient track (neutral reference, does not spoil indicator ranges)
    const trackGrad = ctx.createLinearGradient(stripX, 0, stripX + stripW, 0);
    trackGrad.addColorStop(0,    th.dark ? 'rgba(239, 68, 68, 0.36)'  : 'rgba(220, 38, 38, 0.24)');
    trackGrad.addColorStop(0.47, th.dark ? 'rgba(245, 158, 11, 0.22)' : 'rgba(245, 158, 11, 0.14)');
    trackGrad.addColorStop(0.5,  th.dark ? 'rgba(34, 197, 94, 0.30)'  : 'rgba(22, 163, 74, 0.22)');
    trackGrad.addColorStop(0.53, th.dark ? 'rgba(59, 130, 246, 0.22)' : 'rgba(37, 99, 235, 0.14)');
    trackGrad.addColorStop(1,    th.dark ? 'rgba(139, 92, 246, 0.38)' : 'rgba(109, 40, 217, 0.26)');
    ctx.fillStyle = trackGrad;
    roundRectPath(ctx, stripX, stripY, stripW, stripH, 4);
    ctx.fill();
    ctx.strokeStyle = th.border;
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Neutral center reference line at pH 7
    const midX = stripX + stripW / 2;
    ctx.strokeStyle = th.dark ? 'rgba(74, 222, 128, 0.85)' : 'rgba(22, 163, 74, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(midX, stripY);
    ctx.lineTo(midX, stripY + stripH + 4);
    ctx.stroke();

    // Ticks & scale numbers
    ctx.font = `500 11px ${FONT}`;
    ctx.textAlign = 'center';
    for (let p = 0; p <= 14; p += 2) {
      const tx = stripX + (p / 14) * stripW;
      ctx.strokeStyle = th.muted;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(tx, stripY + stripH);
      ctx.lineTo(tx, stripY + stripH + 4);
      ctx.stroke();
      ctx.fillStyle = th.muted;
      ctx.fillText(String(p), tx, stripY + stripH + 16);
    }

    // Current pH marker
    const mx = stripX + (pH / 14) * stripW;
    ctx.fillStyle = th.fg;
    ctx.beginPath();
    ctx.moveTo(mx, stripY - 1);
    ctx.lineTo(mx - 6, stripY - 10);
    ctx.lineTo(mx + 6, stripY - 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = th.fg;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(mx, stripY);
    ctx.lineTo(mx, stripY + stripH);
    ctx.stroke();

    // ---- 2. Main bench layout (responsive for 360px phone vs wide screens) ----
    const benchTop = 78;

    if (phone) {
      const cardH = 72;
      const cardY = H - cardH - 10;
      const midH = cardY - benchTop - 8;

      // Left column: indicator heading + beaker + sample name
      const leftX = 14;
      const leftW = Math.floor(W * 0.50) - leftX;
      ctx.font = `700 11.5px ${FONT}`;
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'center';
      ctx.fillText(tr(ind.name), leftX + leftW / 2, benchTop + 12, leftW);

      const bw = Math.min(126, leftW - 26);
      const bh = Math.min(148, midH - 58);
      const bx = leftX + (leftW - bw) / 2;
      const by = benchTop + 34;
      drawBeaker(ctx, bx, by, bw, bh, liquidColor, isColourless, th);

      ctx.font = `600 11.5px ${FONT}`;
      ctx.fillStyle = th.muted;
      ctx.textAlign = 'center';
      const sampleLabel = preset ? tr(preset.name) : T('Custom pH', 'pH bebas');
      ctx.fillText(sampleLabel, leftX + leftW / 2, by + bh + 18, leftW);

      // Right column: log-scale ion bars
      const rightX = Math.floor(W * 0.50) + 4;
      const rightW = W - rightX - 14;
      drawIonBars(ctx, rightX, benchTop, rightW, midH, pH, cls, th, true);

      // Full-width bottom status card (never relies on colour alone)
      const cx = 14, cw = W - 28;
      ctx.fillStyle = th.surface2;
      ctx.strokeStyle = th.border;
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, cx, cardY, cw, cardH, 10);
      ctx.fill();
      ctx.stroke();

      // Row 1 inside status card: pH + Acidic/Neutral/Basic pill
      ctx.font = `700 16px ${FONT}`;
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'left';
      ctx.fillText(`pH ${num(pH, 1)}`, cx + 12, cardY + 26);

      const badgeText = `${cls.symbol} ${tr(cls).toUpperCase()} (${cls.rule})`;
      ctx.font = `700 11.5px ${FONT}`;
      const badgeW = Math.min(cw - 108, ctx.measureText(badgeText).width + 18);
      const badgeX = cx + cw - badgeW - 12;
      ctx.fillStyle = th.surface;
      ctx.strokeStyle = cls.accent;
      ctx.lineWidth = 1.6;
      roundRectPath(ctx, badgeX, cardY + 8, badgeW, 25, 12);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'center';
      ctx.fillText(badgeText, badgeX + badgeW / 2, cardY + 24, badgeW - 10);

      // Row 2 inside status card: swatch + observed colour name + 25 °C
      drawSwatch(ctx, cx + 12, cardY + 44, 16, liquidColor, isColourless, th);
      ctx.font = `700 12px ${FONT}`;
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'left';
      ctx.fillText(`${T('Colour', 'Warna')}: ${colName}`, cx + 34, cardY + 56, cw - 92);

      ctx.font = `500 11px ${FONT}`;
      ctx.fillStyle = th.muted;
      ctx.textAlign = 'right';
      ctx.fillText('25 °C', cx + cw - 12, cardY + 56);
    } else {
      // Desktop / landscape layout: 3 clean columns sized proportionally to W and H
      const pad = 24;
      const gap = 16;
      const innerW = W - pad * 2;
      const col1W = Math.round(innerW * 0.32);
      const col2W = Math.round(innerW * 0.34);
      const col3W = innerW - col1W - col2W - gap * 2;
      const col1X = pad;
      const col2X = col1X + col1W + gap;
      const col3X = col2X + col2W + gap;
      const benchH = H - benchTop - 16;

      // Col 1: Indicator name + Beaker + Sample label
      ctx.font = `700 12.5px ${FONT}`;
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'center';
      ctx.fillText(tr(ind.name), col1X + col1W / 2, benchTop + 13, col1W);

      const bw = Math.min(148, col1W - 28);
      const bh = Math.min(168, benchH - 58);
      const bx = col1X + (col1W - bw) / 2;
      const by = benchTop + 34;
      drawBeaker(ctx, bx, by, bw, bh, liquidColor, isColourless, th);

      ctx.font = `600 12px ${FONT}`;
      ctx.fillStyle = th.muted;
      ctx.textAlign = 'center';
      const sampleLabel = preset ? tr(preset.name) : T('Custom solution', 'Larutan bebas');
      ctx.fillText(sampleLabel, col1X + col1W / 2, by + bh + 20, col1W);

      // Col 2: Clear Text Status Card (triple-encoded classification + colour in words)
      const cardY = benchTop + 18;
      const cardH = Math.min(196, benchH - 28);
      ctx.fillStyle = th.surface2;
      ctx.strokeStyle = th.border;
      ctx.lineWidth = 1.2;
      roundRectPath(ctx, col2X, cardY, col2W, cardH, 12);
      ctx.fill();
      ctx.stroke();

      const mid2 = col2X + col2W / 2;
      ctx.font = `700 20px ${FONT}`;
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'center';
      ctx.fillText(`pH ${num(pH, 1)}`, mid2, cardY + 32);

      // Classification badge
      const badgeText = `${cls.symbol} ${tr(cls).toUpperCase()}`;
      ctx.font = `700 12px ${FONT}`;
      const badgeW = Math.min(col2W - 24, Math.max(106, ctx.measureText(badgeText).width + 26));
      const badgeY = cardY + 46;
      ctx.fillStyle = th.surface;
      ctx.strokeStyle = cls.accent;
      ctx.lineWidth = 1.8;
      roundRectPath(ctx, mid2 - badgeW / 2, badgeY, badgeW, 28, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = th.fg;
      ctx.fillText(badgeText, mid2, badgeY + 18, badgeW - 10);

      ctx.font = `600 11px ${FONT}`;
      ctx.fillStyle = th.muted;
      ctx.fillText(cls.rule, mid2, badgeY + 44);

      // Observed colour row inside card
      const obsY = cardY + cardH - 54;
      ctx.font = `600 11px ${FONT}`;
      ctx.fillStyle = th.muted;
      ctx.textAlign = 'center';
      ctx.fillText(T('Observed colour', 'Warna teramati'), mid2, obsY);

      ctx.font = `700 13px ${FONT}`;
      const nameW = Math.min(col2W - 44, ctx.measureText(colName).width);
      const rowStart = mid2 - (nameW + 22) / 2;
      drawSwatch(ctx, rowStart, obsY + 8, 16, liquidColor, isColourless, th);
      ctx.fillStyle = th.fg;
      ctx.textAlign = 'left';
      ctx.fillText(colName, rowStart + 22, obsY + 21, col2W - 44);

      ctx.font = `500 11px ${FONT}`;
      ctx.fillStyle = th.muted;
      ctx.textAlign = 'center';
      ctx.fillText(T('Values at 25 °C', 'Nilai pada 25 °C'), mid2, cardY + cardH - 10);

      // Col 3: Log-scale ion concentration bar chart
      drawIonBars(ctx, col3X, benchTop, col3W, benchH, pH, cls, th, false);
    }

    // ---- 3. Readout strip beneath canvas (cv.readout) ----
    cv.readout(0, 0, W, 72);
    ctx.textAlign = 'left';
    ctx.fillStyle = isColourless ? '#cbd5e1' : liquidColor;
    ctx.fillRect(10, 8, 16, 10);
    ctx.font = `bold 14px ${FONT}`;
    ctx.fillStyle = '#ffffff';
    const sampleTag = preset ? ` · ${tr(preset.name)}` : '';
    ctx.fillText(`pH = ${num(pH, 1)} · ${tr(cls)} · ${colName}${sampleTag}`, 32, 18);

    ctx.font = '13px ui-monospace, Menlo, Consolas, monospace';
    ctx.fillStyle = '#fca5a5';
    ctx.fillText(`[H⁺] = ${formatPow10(-pH)}`, 10, 40);

    ctx.fillStyle = '#93c5fd';
    ctx.fillText(`[OH⁻] = ${formatPow10(-(14 - pH))}  (${T('25 °C', '25 °C')})`, 10, 60);
  }

  // ---- Controls ----
  const phS = slider({
    label: { en: 'pH', id: 'pH' },
    min: 0, max: 14, step: 0.1, value: state.pH,
    format: (v) => num(v, 1),
    onInput: (v) => { state.pH = clampPH(v); syncUI(); },
  });

  const indSel = select({
    label: { en: 'Indicator', id: 'Indikator' },
    options: Object.entries(INDICATORS).map(([k, v]) => ({ value: k, label: v.name })),
    value: state.indicator,
    onChange: (v) => { state.indicator = INDICATORS[v] ? v : 'universal'; syncUI(); },
  });

  const presetWrap = document.createElement('div');
  presetWrap.style.cssText = 'display:grid;gap:6px';
  const presetLabel = document.createElement('span');
  presetLabel.textContent = T('Everyday solutions', 'Larutan sehari-hari');
  presetLabel.style.cssText = 'font-size:var(--type-sm);color:var(--color-muted)';
  const presetRow = row();
  presetRow.setAttribute('role', 'group');
  presetRow.setAttribute('aria-label', presetLabel.textContent);

  const presetBtns = PRESETS.map((p) => {
    const phText = num(p.pH, p.pH % 1 ? 1 : 0);
    const b = button({
      label: `${tr(p.name)} (pH ${phText})`,
      onClick: () => { state.pH = p.pH; phS.value = p.pH; syncUI(); },
    });
    b.el.style.minHeight = '40px';
    presetRow.appendChild(b.el);
    return { preset: p, btn: b };
  });
  presetWrap.append(presetLabel, presetRow);

  ctrlPanel.append(phS.el, indSel.el, presetWrap);

  function syncUI() {
    const p = clampPH(state.pH);
    for (const { preset, btn } of presetBtns) {
      const on = Math.abs(preset.pH - p) < 0.05;
      btn.el.setAttribute('aria-pressed', String(on));
      btn.el.classList.toggle('btn--primary', on);
    }
    updateAriaLabel();
    dirty = true;
    draw();
  }

  // Allow clicking along the pH ruler on the canvas without blocking touch scroll.
  function onCanvasClick(e) {
    if (!rulerRect) return;
    const pt = cv.at(e);
    if (pt.x < rulerRect.x - 6 || pt.x > rulerRect.x + rulerRect.w + 6 || pt.y < rulerRect.y || pt.y > rulerRect.y + rulerRect.h) return;
    const next = clampPH(((pt.x - rulerRect.x) / rulerRect.w) * 14);
    state.pH = next;
    phS.value = next;
    syncUI();
  }
  cv.canvas.addEventListener('click', onCanvasClick);

  // ---- Translators for saved lab rows when language switches ----
  function formatIndicatorCell(v) {
    if (INDICATORS[v]) return tr(INDICATORS[v].name);
    const hit = Object.values(INDICATORS).find((ind) => ind.name.en === v || ind.name.id === v);
    return hit ? tr(hit.name) : String(v);
  }
  function formatNatureCell(v) {
    if (NATURES[v]) return tr(NATURES[v]);
    const hit = Object.values(NATURES).find((n) => n.en === v || n.id === v);
    return hit ? tr(hit) : String(v);
  }
  function formatColorCell(v) {
    if (COLORS[v]) return tr(COLORS[v]);
    const hit = Object.values(COLORS).find((c) => c.en === v || c.id === v);
    return hit ? tr(hit) : String(v);
  }

  // ---- Virtual lab panel ----
  const lab = labPanel({
    title: {
      en: 'pH indicator lab — comparing transition ranges',
      id: 'Lab indikator pH — membandingkan rentang perubahan warna',
    },
    filename: 'ph-indicator-lab.csv',
    columns: [
      { key: 'indicator', label: { en: 'Indicator', id: 'Indikator' }, format: formatIndicatorCell },
      { key: 'pH',        label: { en: 'pH', id: 'pH' },               format: (v) => num(Number(v), 1) },
      { key: 'nature',    label: { en: 'Solution', id: 'Sifat' },      format: formatNatureCell },
      { key: 'color',     label: { en: 'Colour', id: 'Warna' },        format: formatColorCell },
      { key: 'hPlus',     label: { en: '[H⁺] (mol/L)', id: '[H⁺] (mol/L)' }, format: formatSciNumber },
    ],
    graph: false,
    sheetRows: 10,
    predict: {
      en: 'You test the same five solutions (pH 2, 4, 7, 9, and 12) with phenolphthalein, and then test them again with red cabbage juice. Which of the two indicators do you predict can tell the pH 2 acid apart from pure water (pH 7), and which can tell pH 9 apart from pH 12? Write down why.',
      id: 'Kamu menguji lima larutan yang sama (pH 2, 4, 7, 9, dan 12) dengan fenolftalein, lalu mengujinya lagi dengan kubis ungu. Menurut prediksimu, indikator mana yang bisa membedakan asam pH 2 dari air murni (pH 7), dan mana yang bisa membedakan pH 9 dari pH 12? Tulis alasanmu.',
    },
    procedure: [
      {
        en: 'Choose "Phenolphthalein". Keep the indicator the same and set pH to 2.0, 4.0, 7.0, 9.0, and 12.0 one by one. Press Record at each pH.',
        id: 'Pilih "Fenolftalein". Biarkan indikator tetap sama, lalu atur pH ke 2,0, 4,0, 7,0, 9,0, dan 12,0 satu per satu. Tekan Catat pada setiap pH.',
      },
      {
        en: 'Slide pH slowly between 7.0 and 11.0 to note the narrowest pH span where phenolphthalein starts and finishes changing colour.',
        id: 'Geser pH perlahan antara 7,0 dan 11,0 untuk mengamati selang pH tersempit saat fenolftalein mulai dan selesai berubah warna.',
      },
      {
        en: 'Switch to "Red cabbage (natural)" and record the same five pH values: 2.0, 4.0, 7.0, 9.0, and 12.0 (try 10.0 and 13.0 as well).',
        id: 'Ganti ke "Kubis ungu (alami)" dan catat lima nilai pH yang sama: 2,0, 4,0, 7,0, 9,0, dan 12,0 (coba juga 10,0 dan 13,0).',
      },
      {
        en: 'Test one more indicator of your choice (such as Methyl orange or Bromothymol blue) at the same pH values and compare its rows with the first two.',
        id: 'Uji satu indikator lain pilihanmu (misalnya Metil jingga atau Bromtimol biru) pada nilai pH yang sama, lalu bandingkan barisnya dengan dua indikator pertama.',
      },
    ],
    conclude: {
      en: 'Was your prediction right? Compare how phenolphthalein and red cabbage behaved from pH 2 to 12, and explain why a single-range indicator cannot measure every pH. Support your claim with pH values, colours, and [H⁺] numbers from your table.',
      id: 'Apakah prediksimu benar? Bandingkan perilaku fenolftalein dan kubis ungu dari pH 2 sampai 12, lalu jelaskan mengapa indikator dengan satu rentang tidak bisa mengukur semua pH. Dukung pernyataanmu dengan nilai pH, warna, dan angka [H⁺] dari tabelmu.',
    },
    source: () => {
      const p = clampPH(state.pH);
      const ind = INDICATORS[state.indicator];
      return {
        indicator: tr(ind.name),
        pH: p,
        nature: tr(classify(p)),
        color: tr(COLORS[ind.colorKey(p)]),
        hPlus: Number(Math.pow(10, -p).toPrecision(3)),
      };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onTheme = () => { dirty = true; draw(); };
  mq.addEventListener?.('change', onTheme);

  syncUI();

  // Only redraw when state changed or canvas resized (no wasted 60fps static redraws).
  const animator = loop(() => {
    if (dirty || cv.resizes !== seenResizes) {
      seenResizes = cv.resizes;
      dirty = false;
      draw();
    }
  });
  animator.start();

  return () => {
    animator.stop();
    mq.removeEventListener?.('change', onTheme);
    cv.canvas.removeEventListener('click', onCanvasClick);
    cv.destroy();
  };
}
