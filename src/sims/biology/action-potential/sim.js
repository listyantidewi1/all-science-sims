import { SPAN, START, axon } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), whole = (v) => fmt(v, 0), is = (part) => (s) => s.part === part;
const minus = (v, d = 0) => fmt(v, d).replace('-', '−');
const DRUGS = { none: L('none', 'tidak ada'), a: L('substance A', 'zat A'), b: L('substance B', 'zat B') };
const SECOND = { none: L('no second pulse', 'tanpa pulsa kedua'), same: L('just as strong', 'sama kuat'), double: L('twice as strong', 'dua kali lebih kuat') };
const NA = '#ffd479', KA = '#b79cf7';

function draw({ ctx, w, h, line, arrow, box, label }, s, r) {
  const span = SPAN[s.part], left = 46, right = w - 12, top = 26, low = h * 0.66, X = (t) => left + (right - left) * t / span, Y = (v) => low - (low - top) * (v + 90) / 150;
  for (const v of [-80, -40, 0, 40]) { line([[left, Y(v)], [right, Y(v)]], v ? grid : faint, 1); label(minus(v), left - 6, Y(v), faint, 'right', 12); }
  for (let t = 0; t <= span; t += span / (w < 420 ? 4 : 5)) if (Math.round(t) === t || w >= 420) label(fmt(t, t % 1 ? 1 : 0), X(t), low + 13, faint, t === span ? 'right' : 'center', 11);
  label(T('inside compared with outside (mV)', 'bagian dalam dibandingkan luar (mV)'), 8, 11, faint, 'left', 13); label('ms', right, low + 27, faint, 'right', 12);
  const pulse = (t, strong) => { ctx.fillStyle = 'rgba(255,147,165,0.85)'; ctx.fillRect(X(t), low - 6 - strong * 0.3, Math.max(3, X(0.5) - X(0)), 6 + strong * 0.3); };
  if (s.part === 'steady') { if (s.steady) { ctx.fillStyle = 'rgba(255,147,165,0.6)'; ctx.fillRect(X(START), low - 3 - s.steady * 0.3, right - X(START), 3 + s.steady * 0.3); } } else { pulse(START, s.strength); if (r.again) pulse(r.at, s.second === 'double' ? 2 * s.strength : s.strength); }
  line(r.path.slice(0, r.i + 1).map((p) => [X(p.t), Y(p.V)]), mint, 2.6); ctx.beginPath(); ctx.arc(X(r.t), Y(r.V), 5, 0, 7); ctx.fillStyle = mint; ctx.fill();
  // The membrane below: a sodium gate and a potassium gate, as wide open as they are now.
  const y = h * 0.86, thick = 16; label(T('outside', 'luar'), 8, y - 33, faint, 'left', 12); label(T('inside', 'dalam'), 8, y + 33, faint, 'left', 12);
  const gate = (x, share, color, name, sign, blocked) => {
    const gap = 3 + 0.5 * share; ctx.fillStyle = color; for (const side of [-1, 1]) { ctx.beginPath(); ctx.roundRect(x + side * gap - (side < 0 ? 14 : 0), y - thick, 14, thick * 2, 5); ctx.fill(); }
    label(name, x + 42, y - 27, color, 'left', 14); if (share > 1.5) arrow(x, y - sign * 30, x, y + sign * 30, color, Math.min(8, 1.5 + share / 5)); if (blocked) { line([[x - 9, y - 9], [x + 9, y + 9]], rose, 4); line([[x + 9, y - 9], [x - 9, y + 9]], rose, 4); }
  };
  box(0, y - 9, w, 18, '#33506f', 0); const a = w * 0.32, b = w * 0.68; ctx.fillStyle = '#0d1c2e'; for (const x of [a, b]) ctx.fillRect(x - 36, y - 10, 72, 20);
  const drug = s.part === 'pulse' ? s.drug : 'none'; gate(a, drug === 'a' ? 0 : r.na, NA, 'Na⁺', 1, false); gate(b, r.k, KA, 'K⁺', -1, false);
}

export function mount(root) {
  return experiment(root, {
    id: 'action-potential',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { pulse: L('short pulses', 'pulsa singkat'), steady: L('a steady current', 'arus tetap') }),
      { ...range('strength', L('Strength of the pulse', 'Kekuatan pulsa'), 0, 60, 1, 10), format: String, visible: is('pulse') },
      { ...choice('second', L('Second pulse', 'Pulsa kedua'), SECOND), visible: is('pulse') },
      { ...range('gap', L('Second pulse after (ms)', 'Pulsa kedua setelah (ms)'), 4, 25, 1, 10), format: String, visible: (s) => s.part === 'pulse' && s.second !== 'none' },
      { ...choice('bath', L('Sea water around the axon', 'Air laut di sekitar akson'), { known: L('sodium that you choose', 'natrium yang kamu pilih'), x: L('water X', 'air X') }), visible: is('pulse') },
      { ...range('sodium', L('Sodium (% of sea water)', 'Natrium (% dari air laut)'), 20, 150, 5, 100), format: String, visible: (s) => s.part === 'pulse' && s.bath === 'known' },
      { ...choice('drug', L('Added substance', 'Zat yang ditambahkan'), DRUGS), visible: is('pulse') },
      { ...range('steady', L('Strength of the current', 'Kekuatan arus'), 0, 50, 1, 10), format: String, visible: is('steady') },
    ],
    timeline: { seconds: 12, initial: 0, keep: ['strength', 'second', 'gap', 'bath', 'sodium', 'drug', 'steady'], label: L('Time', 'Waktu') },
    model: axon,
    draw,
    describe: (s, r) => [[T('Time: ', 'Waktu: ') + one(r.t) + ' ms', ink], [T('Inside now: ', 'Bagian dalam sekarang: ') + minus(r.V, 1) + ' mV', mint], [T('Highest so far: ', 'Tertinggi sejauh ini: ') + minus(r.path.slice(0, r.i + 1).reduce((a, p) => Math.max(a, p.V), -99), 1) + ' mV', gold]],
    note: (s) => (s.part === 'pulse' ? L('The axon of a squid at 6 °C, worked out with the equations of Hodgkin and Huxley. A pulse at 2 ms lasts half a millisecond (red). Strength in µA per cm². The film shows 30 ms.', 'Akson cumi-cumi pada 6 °C, dihitung dengan persamaan Hodgkin dan Huxley. Pulsa pada 2 ms berlangsung setengah milidetik (merah). Kekuatan dalam µA per cm². Film menunjukkan 30 ms.')
      : L('The same axon. A current flows from 2 ms on and does not stop (red). The film shows 200 ms. Count the peaks yourself.', 'Akson yang sama. Arus mengalir sejak 2 ms dan tidak berhenti (merah). Film menunjukkan 200 ms. Hitung sendiri puncaknya.')),
    lab: {
      title: L('The signal of a nerve', 'Sinyal saraf'),
      predict: L('A pulse of strength 20 makes the axon fire. What will a pulse of strength 40 do to the height of the peak?', 'Pulsa berkekuatan 20 membuat akson menembak. Apa pengaruh pulsa berkekuatan 40 pada tinggi puncaknya?'),
      procedure: [
        L('Time 100%: record pulses of strength 5, 10, 20, 40 and 60. Then find the weakest pulse that makes the axon fire.', 'Waktu 100%: catat pulsa berkekuatan 5, 10, 20, 40, dan 60. Lalu cari pulsa terlemah yang membuat akson menembak.'),
        L('Strength 20: move the time slowly from 0 to 8 ms. When do the sodium gates open, and when the potassium gates?', 'Kekuatan 20: geser waktu perlahan dari 0 sampai 8 ms. Kapan gerbang natrium terbuka, dan kapan gerbang kalium?'),
        L('Second pulse, just as strong: find the shortest gap after which the axon fires again. Repeat with a second pulse twice as strong.', 'Pulsa kedua, sama kuat: cari jeda terpendek yang membuat akson menembak lagi. Ulangi dengan pulsa kedua yang dua kali lebih kuat.'),
        L('Strength 40, one pulse: record the peak at 25, 50, 100 and 150% sodium. Then find out how much sodium water X holds.', 'Kekuatan 40, satu pulsa: catat puncak pada natrium 25, 50, 100, dan 150%. Lalu cari tahu berapa natrium di air X.'),
        L('Back in sea water: add A, then B. What does each one do to the gates?', 'Kembali ke air laut: tambahkan A, lalu B. Apa pengaruh masing-masing pada gerbang?'),
        L('A steady current: count the peaks in 200 ms at 5, 10, 20 and 40. How does a nerve report a stronger stimulus?', 'Arus tetap: hitung puncak dalam 200 ms pada 5, 10, 20, dan 40. Bagaimana saraf melaporkan rangsangan yang lebih kuat?'),
      ],
      columns: [['what', L('Current', 'Arus')], ['strength', L('Strength', 'Kekuatan')], ['gap', L('Second pulse', 'Pulsa kedua')], ['bath', L('Sodium (%)', 'Natrium (%)')], ['drug', L('Substance', 'Zat')], ['time', L('Time (ms)', 'Waktu (ms)'), one], ['first', L('Highest potential (mV)', 'Potensial tertinggi (mV)'), one], ['later', L('Peak after the second pulse (mV)', 'Puncak setelah pulsa kedua (mV)'), one]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'strength', y: 'first' },
      measure: (s, r) => (s.part === 'steady' ? { what: T('steady', 'tetap'), strength: s.steady, gap: none, bath: 100, drug: say(DRUGS.none), time: r.t, first: r.first, later: none }
        : { what: T('pulse', 'pulsa'), strength: s.strength, gap: r.again ? say(SECOND[s.second]) + ', ' + s.gap + ' ms' : none, bath: s.bath === 'known' ? s.sodium : 'X', drug: say(DRUGS[s.drug]), time: r.t, first: r.first, later: r.second ?? none }),
      conclude: L('Explain with your numbers what decides whether a nerve fires, how high the peak is, and how soon the next one can follow.', 'Jelaskan dengan angkamu apa yang menentukan apakah saraf menembak, seberapa tinggi puncaknya, dan seberapa cepat puncak berikutnya bisa menyusul.'),
    },
  });
}
