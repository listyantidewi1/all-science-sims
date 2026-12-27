import { createCanvas, loop } from '../../../lib/canvas.js';
import { select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { tr, num } from '../../../i18n/index.js';

const L = (en, id) => ({ en, id });
const colors = [
  [L('RED', 'MERAH'), '#ff6363'],
  [L('BLUE', 'BIRU'), '#45afff'],
  [L('GREEN', 'HIJAU'), '#3cde96'],
  [L('YELLOW', 'KUNING'), '#ffdb54'],
  [L('PURPLE', 'UNGU'), '#c18bff'],
];
const modes = {
  incongruent: L('Incongruent', 'Tak kongruen'),
  congruent: L('Congruent', 'Kongruen'),
  mixed: L('Mixed', 'Campuran'),
};

// Balance ink colours within each condition, then shuffle the complete block.
function block(mode) {
  const cards = [];
  for (const same of [true, false]) {
    if (mode !== 'mixed' && same !== (mode === 'congruent')) continue;
    for (let i = 0; i < 10; i++) {
      const ink = i % colors.length;
      const offset = same ? 0 : 1 + Math.floor(Math.random() * (colors.length - 1));
      cards.push({ ink, word: (ink + offset) % colors.length, same });
    }
  }
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export function mount(root) {
  const picture = document.createElement('div');
  const panel = document.createElement('div');
  panel.className = 'sim-controls';
  root.append(picture, panel);
  const cv = createCanvas(picture, { aspect: w => w < 460 ? 2 : 16 / 9 });
  cv.canvas.setAttribute('role', 'img');

  let cards = [], trials = [], startTime = null, readyAt = 0;
  const mode = select({
    label: L('Mode', 'Jenis percobaan'), value: 'incongruent',
    options: Object.entries(modes).map(([value, label]) => ({ value, label })),
    onChange: reset,
  });
  function reset() {
    cards = [];
    trials = [];
    startTime = null;
    start.el.disabled = false;
    enableAnswers(false);
  }
  function enableAnswers(enabled) {
    for (const b of buttons) b.el.disabled = !enabled;
  }
  const buttons = colors.map(([label, hex], i) => {
    const b = button({ label, onClick: () => answer(i) });
    b.el.style.cssText = 'background:' + hex + ';color:#081220;min-height:44px;font-weight:700';
    return b;
  });
  const start = button({ label: L('Start block', 'Mulai sesi'), primary: true, onClick: () => {
    keyboardIndex = start.el.matches(':focus-visible') ? 0 : null;
    reset();
    cards = block(mode.value);
    start.el.disabled = true;
    readyAt = performance.now() + 400;
  } });
  const clear = button({ label: L('Reset trials', 'Atur ulang'), onClick: reset });
  const help = document.createElement('p');
  help.textContent = tr(L(
    'Choose the ink colour. Keep the same language and input method. If colours are hard to distinguish, explore the examples in Learn instead of comparing times.',
    'Pilih warna tinta. Gunakan bahasa dan cara menjawab yang sama. Jika kamu sulit membedakan warna, pelajari contoh di bagian Belajar tanpa membandingkan waktu.'
  ));
  panel.append(row(...buttons), mode.el, row(start, clear), help);
  reset();

  // Keep keyboard navigation in the answer row between cards.
  let keyboardIndex = null;
  panel.addEventListener('keydown', event => {
    if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
    if (event.key === 'Tab') keyboardIndex = null;
  });
  function answer(i) {
    if (startTime === null) return;
    keyboardIndex = buttons[i].el.matches(':focus-visible') ? i : null;
    const card = cards[trials.length];
    const now = performance.now();
    trials.push({ same: card.same, correct: i === card.ink, ms: now - startTime });
    startTime = null;
    readyAt = now + 300;
    enableAnswers(false);
    if (trials.length === cards.length) start.el.disabled = false;
  }

  function summary(same) {
    const group = trials.filter(t => t.same === same);
    const correct = group.filter(t => t.correct);
    return {
      count: group.length,
      mean: correct.length ? correct.reduce((sum,t) => sum + t.ms, 0) / correct.length : null,
      error: group.length ? 100 * (group.length - correct.length) / group.length : null,
    };
  }

  const lab = labPanel({
    filename: 'stroop-blocks.csv',
    title: L('Ink colour and reaction time', 'Warna tinta dan waktu reaksi'),
    predict: L('Will matching and mismatched cards give similar times and errors?', 'Apakah waktu dan jumlah kesalahan akan serupa saat kata dan tinta sesuai dan saat keduanya berbeda?'),
    procedure: [
      L('Choose Congruent. Start a block and choose the ink colour on all 10 cards. Record.', 'Pilih Kongruen. Mulai sesi dan pilih warna tinta pada 10 kartu. Catat.'),
      L('Repeat for Incongruent. Only correct responses contribute to mean time.', 'Ulangi untuk Tak kongruen. Hanya jawaban benar yang dihitung dalam rata-rata waktu.'),
      L('Run two Mixed blocks of 20 cards. Record each completed block before starting another.', 'Jalankan dua sesi Campuran berisi 20 kartu. Catat tiap sesi sebelum memulai sesi berikutnya.'),
    ],
    conclude: L('Compare times and error rates in both mixed blocks. What might explain a small or reversed difference? Consider practice.', 'Bandingkan waktu dan persentase kesalahan pada kedua sesi campuran. Apa yang bisa menjelaskan selisih kecil atau terbalik? Pertimbangkan pengaruh latihan.'),
    columns: [
      { key: 'mode', label: L('Mode', 'Jenis') },
      { key: 'same', label: L('Congruent mean (ms)', 'Rata-rata kongruen (ms)'), format: Math.round },
      { key: 'different', label: L('Incongruent mean (ms)', 'Rata-rata tak kongruen (ms)'), format: Math.round },
      { key: 'errorSame', label: L('Congruent errors (%)', 'Salah kongruen (%)') },
      { key: 'errorDifferent', label: L('Incongruent errors (%)', 'Salah tak kongruen (%)') },
      { key: 'diff', label: L('Difference (ms)', 'Selisih (ms)'), format: Math.round },
    ],
    source: () => {
      if (!cards.length || trials.length !== cards.length) {
        throw new Error(tr(L('Finish a block first', 'Selesaikan satu sesi dahulu')));
      }
      const a = summary(true), b = summary(false);
      return {
        mode: tr(modes[mode.value]), same: a.mean, different: b.mean,
        errorSame: a.error, errorDifferent: b.error,
        diff: a.mean == null || b.mean == null ? null : b.mean - a.mean,
      };
    },
  });
  panel.append(lab.el);

  let last = '';
  function draw() {
    const card = cards[trials.length];
    const visible = card && performance.now() >= readyAt;
    const key = [cv.resizes, cards.length, trials.length, visible, mode.value].join('/');
    if (last === key) return;
    last = key;
    const { ctx, width: w, height: h } = cv;
    const prompt = !cards.length ? L('Choose the ink colour', 'Pilih warna tinta')
      : card ? L('+', '+') : L('Block complete', 'Sesi selesai');
    const text = tr(visible ? colors[card.word][0] : prompt);
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, w, h);
    ctx.textAlign = 'center';
    ctx.fillStyle = visible ? colors[card.ink][1] : '#fff';
    ctx.font = 'bold ' + (visible ? Math.min(90, w/5) : 20) + 'px system-ui';
    ctx.fillText(text, w/2, h*0.6, w - 20);
    cv.canvas.setAttribute('aria-label', visible
      ? text + ' · ' + tr(L('Ink', 'Tinta')) + ' ' + tr(colors[card.ink][0]) : text);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#fff';
    ctx.font = '14px system-ui';
    cv.readout(0,0,w,78);
    ctx.fillText(tr(modes[mode.value]) + ' · ' + trials.length + '/' + (cards.length || (mode.value === 'mixed' ? 20 : 10)), 6, 15);
    for (const same of [true, false]) {
      const { count, mean, error } = summary(same);
      if (count === 0) continue;
      ctx.fillText(tr(same ? modes.congruent : modes.incongruent) + ' · ' +
        (mean == null ? '–' : num(mean,0) + ' ms') + ' · ' + tr(L('errors', 'salah')) +
        ' ' + num(error,0) + '%', 6, same ? 38 : 61);
    }
    // Start timing only in the frame that actually draws the new stimulus.
    if (visible && startTime === null) {
      enableAnswers(true);
      if (keyboardIndex !== null) buttons[keyboardIndex].el.focus({ preventScroll: true });
      startTime = performance.now();
    }
  }
  const animator = loop(draw);
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
