import { OUT, uptake, ions } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), whole = (v) => fmt(v, 0), two = (v) => fmt(v, 2), is = (part) => (s) => s.part === part;
const NAMES = { oxygen: L('oxygen', 'oksigen'), glucose: L('glucose', 'glukosa'), x: L('substance X', 'zat X'), y: L('substance Y', 'zat Y') };
const COLORS = { oxygen: '#dfe9f5', glucose: gold, x: rose, y: mint };
const RUNS = { on: L('has food all the time', 'selalu punya makanan'), off: L('poisoned at minute 10', 'diracuni pada menit 10'), back: L('poisoned from minute 10 to 30', 'diracuni dari menit 10 sampai 30') };
const NA = '#ffd479', KA = '#b79cf7';
const spot = (k, seed) => [(k * 0.754878 + seed) % 1, (k * 0.56984 + seed * 1.7) % 1];

function draw({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const mid = w * 0.5, half = Math.max(17, w * 0.045), low = h * 0.95, top = h * 0.12;
  ctx.fillStyle = 'rgba(90,150,220,0.10)'; ctx.fillRect(0, top, mid, low - top); ctx.fillStyle = 'rgba(80,200,150,0.10)'; ctx.fillRect(mid, top, w - mid, low - top);
  label(T('outside', 'luar'), w * 0.22, h * 0.055, faint, 'center', 14); label(T('inside the cell', 'dalam sel'), w * 0.78, h * 0.055, faint, 'center', 14);
  const gates = s.part === 'enter' ? (s.goods === 'oxygen' ? [] : [0.52]) : [0.25, 0.5, 0.77], clear = gates.map((g) => g * h), tall = h * 0.085;
  for (let y = top + 5; y < low; y += 12) { if (clear.some((g) => Math.abs(g - y) < tall)) continue; for (const side of [-1, 1]) { line([[mid + side * half * 0.75, y - 2.5], [mid + side * 2, y - 2.5]], '#8a7a4a', 1.6); line([[mid + side * half * 0.75, y + 2.5], [mid + side * 2, y + 2.5]], '#8a7a4a', 1.6); dot(mid + side * half * 0.85, y, 4.6, '#6fa8d6'); } }
  const crowd = (left, count, color, seed, q, sign) => { const x0 = left ? 8 : mid + half * 1.5, width = mid - half * 1.5 - 14; for (let k = 0; k < count; k++) { const [u, v] = spot(k, seed), sway = r.t * 0.35 + k; const x = x0 + 6 + u * (width - 4) + 3 * Math.sin(sway * 1.7), y = top + 12 + v * (low - top - 24) + 3 * Math.cos(sway); dot(x, y, q, color); if (sign) label('+', x, y + 0.5, '#15263a', 'center', 10); } };
  const gate = (y, color, name) => { ctx.fillStyle = '#1a2d45'; ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(mid - half * 1.1, y - tall * 0.95, half * 2.2, tall * 1.9, 9); ctx.fill(); ctx.stroke(); label(name, mid, y, color, 'center', name.length > 3 ? 11 : 15); };
  if (s.part === 'enter') {
    const color = COLORS[s.goods]; crowd(true, Math.round(3 * s.outside), color, 0.11, 5); crowd(false, Math.round(3 * r.inside), color, 0.29, 5);
    if (gates.length) gate(clear[0], s.goods === 'glucose' ? gold : faint, s.goods === 'glucose' ? '' : '?'); if (s.goods === 'glucose') { box(mid + half * 1.25, clear[0] + tall * 1.35 - 9, 64, 18, '#16314a'); label(T('carrier', 'pembawa'), mid + half * 1.4, clear[0] + tall * 1.35, gold, 'left', 13); }
    const y = s.goods === 'glucose' ? h * 0.49 : h * 0.32, back = s.goods === 'glucose' ? h * 0.55 : h * 0.72, thick = (v) => Math.min(12, 1.5 + 6 * Math.sqrt(v)); if (r.into > 0.004) arrow(mid - half * 2.2, y, mid + half * 2.4, y, color, thick(r.into)); if (r.out > 0.004) arrow(mid + half * 2.2, back, mid - half * 2.4, back, color, thick(r.out));
  } else {
    crowd(true, Math.round(OUT.na / 4), NA, 0.11, 6, true); crowd(true, Math.round(OUT.k / 4), KA, 0.53, 6, true); crowd(false, Math.round(r.na / 4), NA, 0.29, 6, true); crowd(false, Math.round(r.k / 4), KA, 0.77, 6, true);
    gate(clear[0], NA, 'Na⁺'); gate(clear[1], KA, 'K⁺'); gate(clear[2], r.on ? rose : '#5b6b7f', T('pump', 'pompa'));
    arrow(mid - half * 2.2, clear[0], mid - half * 1.25, clear[0], NA, 4); arrow(mid + half * 2.2, clear[1], mid + half * 1.25, clear[1], KA, 4);
    if (r.on) { arrow(mid - half * 1.2, clear[2] - 9, mid - half * 2.7, clear[2] - 9, NA, Math.min(8, 2 + 2 * r.use)); arrow(mid + half * 1.2, clear[2] + 9, mid + half * 2.7, clear[2] + 9, KA, Math.min(8, 2 + 1.4 * r.use)); }
    [[NA, 'Na⁺', 0.02], [KA, 'K⁺', 0.13]].forEach(([c, n, x]) => { dot(w * x + 7, h * 0.98, 5, c); label(n, w * x + 15, h * 0.98, c, 'left', 12); });
  }
}

export function mount(root) {
  return experiment(root, {
    id: 'membrane-transport',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { enter: L('What gets into a cell?', 'Apa yang masuk ke sel?'), ions: L('sodium and potassium', 'natrium dan kalium') }),
      { ...choice('goods', L('Substance', 'Zat'), NAMES), visible: is('enter') },
      { ...range('outside', L('Outside (mmol/L)', 'Di luar (mmol/L)'), 1, 20, 1, 5), format: String, visible: is('enter') },
      { ...choice('energy', L('ATP in the cell', 'ATP di dalam sel'), { on: L('yes', 'ada'), off: L('no, the cell is poisoned', 'tidak ada, sel diracuni') }), visible: is('enter') },
      { ...choice('cut', L('The cell', 'Selnya'), RUNS), visible: is('ions') },
    ],
    timeline: { seconds: 12, initial: 0, keep: ['goods', 'outside', 'energy', 'cut'], label: L('Time', 'Waktu') },
    model: (s, f) => (s.part === 'enter' ? uptake(s, f) : ions(s.cut, f)),
    draw,
    describe: (s, r) => (s.part === 'enter'
      ? [[T('Time: ', 'Waktu: ') + whole(r.t) + ' s', ink], [T('Inside: ', 'Di dalam: ') + one(r.inside) + ' mmol/L', gold], [T('Going in: ', 'Masuk: ') + two(r.into) + T(' mmol/L per second', ' mmol/L per detik'), mint], [T('Going out: ', 'Keluar: ') + two(r.out) + T(' mmol/L per second', ' mmol/L per detik'), rose]]
      : [[T('Time: ', 'Waktu: ') + whole(r.t) + ' min', ink], [T('Inside: sodium ', 'Di dalam: natrium ') + whole(r.na) + T(', potassium ', ', kalium ') + whole(r.k) + ' mmol/L', gold], [T('Pumped so far: sodium ', 'Sudah dipompa: natrium ') + whole(r.naOut) + T(', potassium ', ', kalium ') + whole(r.kIn), mint], [T('ATP used so far: ', 'ATP yang sudah dipakai: ') + whole(r.atp) + ' mmol/L', rose]]),
    note: (s) => (s.part === 'enter' ? L('A cell without the substance is put into a solution at second 0. The film lasts one minute. Arrows: particles that go in and out.', 'Sel tanpa zat itu dimasukkan ke dalam larutan pada detik 0. Film berlangsung satu menit. Panah: partikel yang masuk dan keluar.')
      : L('Outside there are always 145 mmol/L of sodium and 4 mmol/L of potassium. Both can leak through channels. The film lasts one hour. The poison stops the making of ATP.', 'Di luar selalu ada 145 mmol/L natrium dan 4 mmol/L kalium. Keduanya dapat merembes lewat kanal. Film berlangsung satu jam. Racun menghentikan pembuatan ATP.')),
    lab: {
      title: L('Ways through the membrane', 'Jalan menembus membran'),
      predict: L('Cells are put into water with twice as much oxygen or twice as much glucose. Will both enter twice as fast?', 'Sel dimasukkan ke dalam air dengan oksigen atau glukosa dua kali lebih banyak. Apakah keduanya masuk dua kali lebih cepat?'),
      procedure: [
        L('Time 0: record how fast oxygen goes in at 1, 5, 10 and 20 mmol/L outside. Repeat with glucose. Which one reaches a limit, and why?', 'Waktu 0: catat seberapa cepat oksigen masuk pada 1, 5, 10, dan 20 mmol/L di luar. Ulangi dengan glukosa. Mana yang mencapai batas, dan mengapa?'),
        L('Oxygen, 5 mmol/L: move the time to 100%. What are the two speeds now? Has the movement stopped?', 'Oksigen, 5 mmol/L: geser waktu ke 100%. Berapa kedua kecepatannya sekarang? Apakah gerakannya berhenti?'),
        L('Substances X and Y: record the speed at time 0 with 5, 10 and 20 mmol/L, and the amount inside at 100% with 5 mmol/L.', 'Zat X dan Y: catat kecepatan pada waktu 0 dengan 5, 10, dan 20 mmol/L, serta jumlah di dalam pada 100% dengan 5 mmol/L.'),
        L('Poison the cell and repeat 100% with 5 mmol/L for all four. Which substance needs ATP? Decide for X and Y: straight through the fat layer, through a carrier, or pumped?', 'Racuni selnya dan ulangi 100% dengan 5 mmol/L untuk keempat zat. Zat mana yang membutuhkan ATP? Tentukan untuk X dan Y: langsung menembus lapisan lemak, lewat pembawa, atau dipompa?'),
        L('Sodium and potassium: record a healthy cell at 50 and 100%. How many sodium and potassium ions does the pump move with one ATP?', 'Natrium dan kalium: catat sel sehat pada 50 dan 100%. Berapa ion natrium dan kalium yang dipindahkan pompa dengan satu ATP?'),
        L('Poison the cell at minute 10 and record 10, 30 and 60 minutes. Then let it recover at minute 30. Compare the ATP used from minute 30 to 60 with a healthy cell.', 'Racuni sel pada menit 10 dan catat pada 10, 30, dan 60 menit. Lalu biarkan sel pulih pada menit 30. Bandingkan ATP yang dipakai dari menit 30 sampai 60 dengan sel sehat.'),
      ],
      columns: [['name', L('Substance', 'Zat')], ['outside', L('Outside (mmol/L)', 'Di luar (mmol/L)')], ['cell', L('Cell', 'Sel')], ['time', L('Time', 'Waktu')], ['into', L('Going in (mmol/L per s)', 'Masuk (mmol/L per s)'), two], ['out', L('Going out (mmol/L per s)', 'Keluar (mmol/L per s)'), two], ['inside', L('Inside (mmol/L)', 'Di dalam (mmol/L)'), one], ['pumped', L('Pumped Na⁺ and K⁺', 'Na⁺ dan K⁺ yang dipompa')], ['atp', L('ATP used', 'ATP dipakai'), whole]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'outside', y: 'into' },
      measure: (s, r) => (s.part === 'enter' ? { name: say(NAMES[s.goods]), outside: s.outside, cell: s.energy === 'on' ? 'ATP' : T('poisoned', 'diracuni'), time: whole(r.t) + ' s', into: r.into, out: r.out, inside: r.inside, pumped: none, atp: none }
        : { name: 'Na⁺, K⁺', outside: '145, 4', cell: r.on ? 'ATP' : T('poisoned', 'diracuni'), time: whole(r.t) + ' min', into: none, out: none, inside: whole(r.na) + ', ' + whole(r.k), pumped: whole(r.naOut) + ', ' + whole(r.kIn), atp: r.atp }),
      conclude: L('Name the signs by which you can tell whether a substance passes straight through the fat layer, through a carrier or by a pump.', 'Sebutkan tanda-tanda yang menunjukkan apakah suatu zat menembus lapisan lemak secara langsung, lewat pembawa, atau dengan pompa.'),
    },
  });
}
