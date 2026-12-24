import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { tr, num } from '../../../i18n/index.js';

// Intervals: name, semitones from root, just-intonation ratio.
const INTERVALS = [
  { name: { en: 'Unison', id: 'Prim' },             semis: 0,  num: 1,  den: 1  },
  { name: { en: 'Minor 2nd', id: 'Sekon minor' },   semis: 1,  num: 16, den: 15 },
  { name: { en: 'Major 2nd', id: 'Sekon mayor' },   semis: 2,  num: 9,  den: 8  },
  { name: { en: 'Minor 3rd', id: 'Terts minor' },   semis: 3,  num: 6,  den: 5  },
  { name: { en: 'Major 3rd', id: 'Terts mayor' },   semis: 4,  num: 5,  den: 4  },
  { name: { en: 'Perfect 4th', id: 'Kuart' },       semis: 5,  num: 4,  den: 3  },
  { name: { en: 'Tritone', id: 'Tritonus' },        semis: 6,  num: 45, den: 32 },
  { name: { en: 'Perfect 5th', id: 'Kuint' },       semis: 7,  num: 3,  den: 2  },
  { name: { en: 'Minor 6th', id: 'Sekst minor' },   semis: 8,  num: 8,  den: 5  },
  { name: { en: 'Major 6th', id: 'Sekst mayor' },   semis: 9,  num: 5,  den: 3  },
  { name: { en: 'Minor 7th', id: 'Septim minor' },  semis: 10, num: 9,  den: 5  },
  { name: { en: 'Major 7th', id: 'Septim mayor' },  semis: 11, num: 15, den: 8  },
  { name: { en: 'Octave', id: 'Oktaf' },            semis: 12, num: 2,  den: 1  },
];

const ROOT = 261.63; // C4

const SANS = 'system-ui, -apple-system, Roboto, sans-serif', MONO = 'ui-monospace, Menlo, Consolas, monospace';
const JUST = '#0ea5e9', ET = '#ec4899', PALE = '#9aa5b8';
// On a phone a row is ROW high, for a finger. Upright: one list of 13 rows. On its side: two lists beside each other, 7 rows high.
const PHONE = 600, HEAD = 43, ROW = 34;
const shape = (w) => (w < PHONE ? w / (HEAD + 13 * ROW + 42) : window.innerHeight < 480 ? w / (HEAD + 7 * ROW + 26) : 16 / 9);

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: shape });

  const params = {
    selected: 4, // major 3rd by default
  };

  // WebAudio
  let audioCtx = null;

  function ensureAudio() {
    if (audioCtx) return;
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  function playInterval(mode, idx) {
    ensureAudio();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const iv = INTERVALS[idx];
    const f1 = ROOT;
    const f2 = mode === 'et' ? ROOT * Math.pow(2, iv.semis / 12) : ROOT * (iv.num / iv.den);
    const start = audioCtx.currentTime;
    const dur = 1.5;
    for (const f of [f1, f2]) {
      const o = audioCtx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      const g = audioCtx.createGain();
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(0.18, start + 0.05);
      g.gain.linearRampToValueAtTime(0, start + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(start);
      o.stop(start + dur + 0.05);
    }
  }

  function centsDiff(idx) {
    const iv = INTERVALS[idx];
    const justCents = 1200 * Math.log2(iv.num / iv.den);
    const etCents = iv.semis * 100;
    return etCents - justCents;
  }

  /** Where the rows lie: one list; on a phone on its side two lists beside each other. The tap uses it too. */
  function grid() {
    const W = cv.width, H = cv.height, rows = INTERVALS.length;
    if (W < PHONE) return { phone: true, lists: 1, rows, top: HEAD, rowH: ROW, listW: W };
    if (W / H > 1.9) return { phone: true, lists: 2, rows: Math.ceil(rows / 2), top: HEAD, rowH: ROW, listW: W / 2 };
    return { phone: false, lists: 1, rows, top: 34, rowH: (H - 80) / rows, listW: W };
  }

  /** The numbers of one interval. */
  function values(i) {
    const iv = INTERVALS[i], cents = centsDiff(i);
    return {
      ratio: `${iv.num}:${iv.den}`,
      just: num(ROOT * (iv.num / iv.den), 2),
      et: num(ROOT * Math.pow(2, iv.semis / 12), 2),
      cents, diff: `${cents >= 0 ? '+' : ''}${num(cents, 1)}`,
      color: Math.abs(cents) < 4 ? '#10b981' : Math.abs(cents) < 12 ? '#fbbf24' : '#ef4444',
    };
  }

  function draw() {
    const ctx = cv.ctx, g = grid();
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, cv.width, cv.height);
    if (g.phone) drawPhone(ctx, g); else drawWide(ctx, g);
  }

  /** Two lines per row, so that the bars get a third of the width: name over ratio, just over ET, difference, bar. */
  function drawPhone(ctx, { lists, rows, top, rowH, listW }) {
    const NAME = 12, HZ = 158, DIFF = 208, BAR = 224;
    const write = (text, x, y, color, font, align = 'left') => {
      ctx.fillStyle = color; ctx.font = font; ctx.textAlign = align;
      ctx.fillText(text, x, y);
      ctx.textAlign = 'left';
    };
    const small = `11px ${SANS}`, digits = `12px ${MONO}`;
    for (let n = 0; n < lists; n++) {
      const x0 = n * listW, mid = x0 + (BAR + listW - 12) / 2, half = (listW - 12 - BAR) / 2;
      write('Interval', x0 + NAME, 18, PALE, `bold ${small}`);
      write(tr({ en: 'just ratio', id: 'rasio murni' }), x0 + NAME, 33, PALE, small);
      write(tr({ en: 'just Hz', id: 'murni Hz' }), x0 + HZ, 18, JUST, `bold ${small}`, 'right');
      write('ET Hz', x0 + HZ, 33, ET, `bold ${small}`, 'right');
      write('Δ', x0 + DIFF, 18, PALE, `bold ${small}`, 'right');
      write(tr({ en: 'cents', id: 'sen' }), x0 + DIFF, 33, PALE, small, 'right');
      write(tr({ en: 'ET against just', id: 'ET terhadap murni' }), mid, 18, PALE, `bold ${small}`, 'center');
      write(tr({ en: '← lower', id: '← rendah' }), mid - half, 33, JUST, small);
      write(tr({ en: 'higher →', id: 'tinggi →' }), mid + half, 33, ET, small, 'right');

      for (let i = n * rows; i < Math.min(INTERVALS.length, (n + 1) * rows); i++) {
        const y = top + (i - n * rows) * rowH, v = values(i);
        if (i === params.selected) {
          ctx.fillStyle = 'rgba(217,70,239,0.24)';
          ctx.fillRect(x0, y, listW, rowH);
        }
        ctx.fillStyle = 'rgba(120,130,150,0.22)';
        ctx.fillRect(x0 + NAME, y, listW - 24, 1);
        write(tr(INTERVALS[i].name), x0 + NAME, y + 15, '#fff', `13px ${SANS}`);
        write(v.ratio, x0 + NAME, y + 28, PALE, `11px ${MONO}`);
        write(v.just, x0 + HZ, y + 15, JUST, digits, 'right');
        write(v.et, x0 + HZ, y + 28, ET, digits, 'right');
        write(v.diff, x0 + DIFF, y + 21, v.color, `bold ${digits}`, 'right');

        // the bar: half the width is 20 cents
        ctx.fillStyle = 'rgba(154,165,184,0.5)';
        ctx.fillRect(mid - 0.5, y + 5, 1, rowH - 10);
        ctx.fillStyle = v.cents >= 0 ? ET : JUST;
        ctx.fillRect(mid, y + rowH / 2 - 5, Math.max(-1, Math.min(1, v.cents / 20)) * half, 10);
      }
    }
    const how = tr({ en: 'Tap a row, then play "just" or "ET" to hear the difference.', id: 'Ketuk satu baris, lalu tekan "Play just" atau "Play ET".' });
    const root = tr({ en: 'Root note: C4 (261.63 Hz)', id: 'Nada dasar: C4 (261,63 Hz)' });
    const y = top + rows * rowH + 17;
    write(lists === 1 ? how : `${how}  ${root}`, NAME, y, PALE, small);
    if (lists === 1) write(root, NAME, y + 16, PALE, small);
  }

  function drawWide(ctx, { top, rowH, listW: W }) {
    const padX = 30;
    // The columns move closer together where the picture is narrower than on a laptop.
    const k = Math.max(0.8, Math.min(1, (W - 60) / 770)), col = (x) => padX + x * k;

    // header
    ctx.fillStyle = 'rgba(120,130,150,0.85)';
    ctx.font = `bold 12px ${MONO}`;
    ctx.fillText('INTERVAL', padX, 24);
    ctx.fillText(tr({ en: 'JUST RATIO', id: 'RASIO MURNI' }), col(130), 24);
    ctx.fillText(tr({ en: 'JUST Hz', id: 'MURNI Hz' }), col(240), 24);
    ctx.fillText('ET Hz', col(320), 24);
    ctx.fillText(tr({ en: 'Δ (cents)', id: 'Δ (sen)' }), col(400), 24);
    ctx.fillText(tr({ en: 'CENTS DIFF (visual)', id: 'SELISIH (gambar)' }), col(490), 24);

    for (let i = 0; i < INTERVALS.length; i++) {
      const y = top + 2 + i * rowH, v = values(i);
      if (i === params.selected) {
        ctx.fillStyle = 'rgba(217,70,239,0.18)';
        ctx.fillRect(0, y - 2, W, rowH);
      }
      ctx.fillStyle = '#fff';
      ctx.font = `12px ${SANS}`;
      ctx.fillText(tr(INTERVALS[i].name), padX, y + 14);
      ctx.font = `12px ${MONO}`;
      ctx.fillText(v.ratio, col(130), y + 14);
      ctx.fillStyle = JUST;
      ctx.fillText(v.just, col(240), y + 14);
      ctx.fillStyle = ET;
      ctx.fillText(v.et, col(320), y + 14);
      ctx.fillStyle = v.color;
      ctx.fillText(v.diff, col(400), y + 14);

      // visual cents bar
      const barX = col(490), barW = W - barX - 30;
      const barCx = barX + barW / 2;
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(120,130,150,0.3)';
      ctx.beginPath(); ctx.moveTo(barCx, y + 4); ctx.lineTo(barCx, y + rowH - 4); ctx.stroke();
      const len = Math.max(-1, Math.min(1, v.cents / 30)) * (barW / 2);
      ctx.fillStyle = v.cents >= 0 ? ET : JUST;
      ctx.fillRect(barCx, y + rowH / 2 - 4, len, 8);
    }

    ctx.fillStyle = 'rgba(120,130,150,0.7)';
    ctx.font = `11px ${SANS}`;
    ctx.fillText(tr({
      en: 'Click a row to select · play "just" or "ET" to hear the difference · root = C4 (261.63 Hz)',
      id: 'Klik satu baris · tekan "Play just" atau "Play ET" untuk mendengar bedanya · nada dasar = C4 (261,63 Hz)',
    }), padX, cv.height - 14);
  }

  // click on row to select
  cv.canvas.addEventListener('click', (e) => {
    const { lists, rows, top, rowH, listW } = grid(), at = cv.at(e);
    const list = Math.floor(at.x / listW), r = Math.floor((at.y - top) / rowH), i = list * rows + r;
    if (list >= 0 && list < lists && r >= 0 && r < rows && i < INTERVALS.length) params.selected = i;
  });

  const justB = button({ label: '▶ Play just', primary: true, onClick: () => playInterval('just', params.selected) });
  const etB = button({ label: '▶ Play ET', onClick: () => playInterval('et', params.selected) });
  const bothB = button({ label: 'Play both back-to-back', onClick: () => {
    playInterval('just', params.selected);
    setTimeout(() => playInterval('et', params.selected), 1700);
  } });
  ctrlPanel.append(row(justB, etB), row(bothB));

  const animator = loop(() => draw());
  animator.start();
  return () => { animator.stop(); if (audioCtx) { try { audioCtx.close(); } catch {} } cv.destroy(); };
}
