import { relativity, HEIGHT, MUONS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

function clock({ line, dot }, x, low, high, px, up, trail) {
  for (const y of [low, high]) line([[x - px, y], [x + px, y]], '#c9d3de', 5);
  if (trail) line(trail, gold, 2); dot(x, low + (high - low) * up, 6, gold);
}
function draw(g, s, r) {
  const { ctx, w, h, line, arrow, dot, box, label } = g;
  if (s.scene === 'clock') {
    // Above: on board. Below: seen from the ground, with a scale in metres.
    const a = h * 0.36, b = h * 0.1, up = r.up; label(T('on board the ship', 'di dalam pesawat'), 14, h * 0.045, ink, 'left', 14);
    clock(g, w / 2, a, b, 26, up, up > 0 ? [[w / 2, a], [w / 2, r.done ? a : a + (b - a) * (r.t < r.tick / 2 ? up : 1)]] : null);
    line([[w / 2 + 46, a], [w / 2 + 46, b]], faint, 1.5); label(fmt(HEIGHT, 1) + ' m', w / 2 + 54, (a + b) / 2, faint, 'left', 14);
    label(T('seen from the ground', 'dilihat dari tanah'), 14, h * 0.47, ink, 'left', 14);
    const px = Math.min((w - 130) / Math.max(r.way, 1), h * 0.3 / HEIGHT), x0 = (w - r.way * px) / 2, low = h * 0.85, high = low - HEIGHT * px, X = (m) => x0 + m * px, first = Math.min(r.t / r.tick, 0.5) * 2;
    const trail = [[X(0), low], [X(r.way / 2 * first), low + (high - low) * first]]; if (r.t > r.tick / 2) trail.push([X(r.x), low + (high - low) * up]);
    line([[X(0) - 20, low + 12], [X(r.way) + 20, low + 12]], '#496079', 2); clock(g, X(r.x), low, high, Math.min(20, 5 + px * 0.4), up, r.t ? trail : null);
    if (s.beta) arrow(X(r.x) + 24, (low + high) / 2, X(r.x) + 24 + 26 * s.beta, (low + high) / 2, blue, 2.5); return;
  }
  if (s.scene === 'rod') {
    const px = (w - 24) / 24, X = (m) => w / 2 + m * px, y = h * 0.46, thick = 30;
    box(X(r.front - r.length), y - thick / 2, r.length * px, thick, blue, 5); arrow(X(r.front) + 6, y, X(r.front) + 8 + 34 * s.beta, y, ink, 2.5);
    box(X(0) - 12, h * 0.16, 24, 20, '#5d7390', 4); box(X(0) - 12, h * 0.72, 24, 20, '#5d7390', 4);
    line([[X(0), h * 0.16 + 20], [X(0), r.blocked ? y - thick / 2 : h * 0.72]], rose, 2.5); dot(X(0), h * 0.72 + 10, 5, r.blocked ? '#334155' : rose);
    label(T('light gate', 'gerbang cahaya'), X(0), h * 0.12, faint, 'center', 14); label(T('beam', 'berkas') + ': ' + (r.blocked ? T('blocked', 'terhalang') : T('free', 'bebas')), X(0), h * 0.84, r.blocked ? rose : faint, 'center', 15); return;
  }
  const top = h * 0.08, low = h * 0.88, Y = (km) => low - (low - top) * km / 10, x0 = 66, x1 = w - 20, height = 10 - s.fall, sky = ctx.createLinearGradient(0, top, 0, low);
  sky.addColorStop(0, '#0d1c33'); sky.addColorStop(1, '#2c5a86'); ctx.fillStyle = sky; ctx.fillRect(x0, top, x1 - x0, low - top); box(x0, low, x1 - x0, 8, '#4d7a4a', 0);
  for (let km = 0; km <= 10; km += 2) { line([[x0 - 7, Y(km)], [x0, Y(km)]], faint, 1.5); label(km + ' km', x0 - 11, Y(km), faint, 'right', 13); }
  box(x0 + 8, Y(height) - 3, x1 - x0 - 16, 7, '#d5dde6', 3); label(T('detector', 'detektor'), x1 - 12, Y(height) - 13, ink, 'right', 14);
  const n = 80, alive = Math.round(n * r.left); for (let i = 0; i < alive; i++) dot(x0 + 14 + (x1 - x0 - 28) * ((i * 0.618034) % 1), Y(10 - r.depth) - 4 - 14 * ((i * 0.7549) % 1), 2.8, gold);
}

export function mount(root) {
  const only = (scene) => ({ visible: (s) => s.scene === scene }), count = (r) => Math.round(MUONS * r.left);
  return experiment(root, {
    id: 'special-relativity', model: relativity, draw,
    fields: [
      choice('scene', L('Experiment', 'Percobaan'), { clock: L('Clock on a ship', 'Jam di pesawat'), rod: L('Rod through a light gate', 'Batang melewati gerbang cahaya'), muon: L('Muons from the upper air', 'Muon dari atmosfer atas') }),
      { ...range('beta', L('Speed, as part of the speed of light', 'Kelajuan, sebagai bagian dari laju cahaya'), 0, 0.99, 0.01, 0.6), format: (v) => fmt(v, 2) + ' c' },
      { ...range('rest', L('Length of the rod at rest (m)', 'Panjang batang saat diam (m)'), 1, 10, 0.5, 10), paramKey: 'L0', format: (v) => fmt(v, 1) + ' m', ...only('rod') },
      { ...range('fall', L('Distance from the start to the detector (km)', 'Jarak dari awal ke detektor (km)'), 0, 10, 0.1, 10), paramKey: 'fall', format: (v) => fmt(v, 1) + ' km', ...only('muon') },
    ],
    timeline: { seconds: 5, initial: 0, keep: ['beta', 'rest', 'fall'] },
    describe: (s, r) => s.scene === 'clock' ? [[T('Clocks on the ground', 'Jam di tanah') + ': ' + fmt(r.t, 1) + ' ns', mint], [T('Clock on the ship', 'Jam di pesawat') + ': ' + fmt(r.ship, 1) + ' ns' + (r.done ? T(', light is back', ', cahaya kembali') : ''), gold]]
      : s.scene === 'rod' ? [[s.beta ? T('Beam blocked for', 'Berkas terhalang selama') + ': ' + fmt(r.timer, 2) + ' ns' : T('The rod stands still', 'Batang diam'), gold], [r.done ? T('The rod has passed', 'Batang sudah lewat') : T('not finished', 'belum selesai'), r.done ? mint : faint]]
        : [[T('Time on the ground', 'Waktu di tanah') + ': ' + fmt(r.t, 1) + ' μs', mint], [T('Muons left', 'Muon tersisa') + ': ' + fmt(count(r), 0) + T(' of 10,000', ' dari 10.000'), gold]],
    note: (s) => s.scene === 'clock' ? L('A pulse of light runs up to a mirror and back. Light always travels 0.30 m in 1 ns, for everyone. The film is slowed down very much, and its speed does not show the real time: read the clocks.', 'Satu pulsa cahaya naik ke cermin lalu kembali. Cahaya selalu menempuh 0,30 m dalam 1 ns, bagi semua orang. Film diperlambat sangat banyak, dan kecepatannya tidak menunjukkan waktu sebenarnya: baca jamnya.')
      : s.scene === 'rod' ? L('The gate stands on the ground and measures how long the rod blocks its beam. Light travels 0.30 m in 1 ns.', 'Gerbang berdiri di tanah dan mengukur berapa lama batang menghalangi berkasnya. Cahaya menempuh 0,30 m dalam 1 ns.')
        : L('Muons are born about 10 km up. At rest, half of them decay in 1.5 μs. Each dot stands for 125 muons. Light travels 0.30 km in 1 μs. The loss of speed in the air is left out.', 'Muon lahir pada ketinggian sekitar 10 km. Saat diam, separuhnya meluruh dalam 1,5 μs. Setiap titik mewakili 125 muon. Cahaya menempuh 0,30 km dalam 1 μs. Berkurangnya kelajuan di udara diabaikan.'),
    lab: {
      title: L('Measure time and length at high speed', 'Ukur waktu dan panjang pada kelajuan tinggi'),
      predict: L('A clock flies past you at 0.60 c and ticks once. Do your own clocks show more time, less time or the same?', 'Sebuah jam melintas di depanmu dengan 0,60 c dan berdetak sekali. Apakah jammu sendiri menunjukkan waktu lebih lama, lebih singkat, atau sama?'),
      procedure: [
        L('Clock on a ship. Let the light come back and record at 0, 0.30, 0.60, 0.80 and 0.99 c.', 'Jam di pesawat. Biarkan cahaya kembali dan catat pada 0; 0,30; 0,60; 0,80; dan 0,99 c.'),
        L('Divide the ground time by the ship time in every row. Draw this number against the speed.', 'Bagi waktu di tanah dengan waktu di pesawat pada setiap baris. Gambar bilangan ini terhadap kelajuan.'),
        L('Rod of 10 m. Let it pass and record at 0.10, 0.60, 0.80 and 0.99 c. Calculate its length: speed × time, with c = 0.30 m/ns.', 'Batang 10 m. Biarkan lewat dan catat pada 0,10; 0,60; 0,80; dan 0,99 c. Hitung panjangnya: kelajuan × waktu, dengan c = 0,30 m/ns.'),
        L('Muons at 0.99 c. Count how many reach the ground 10 km below. Then find the distance at which half are left, and record the time.', 'Muon pada 0,99 c. Hitung berapa yang mencapai tanah 10 km di bawah. Lalu cari jarak saat separuhnya tersisa, dan catat waktunya.'),
        L('At rest, half of the muons are gone after 1.5 μs. Explain the difference.', 'Saat diam, separuh muon hilang setelah 1,5 μs. Jelaskan perbedaannya.'),
      ],
      columns: [
        { ...column('scene', L('Experiment', 'Percobaan')), format: String }, column('beta', L('Speed (c)', 'Kelajuan (c)'), 2), column('time', L('Time on the ground', 'Waktu di tanah'), 2), { ...column('unit', L('Unit', 'Satuan')), format: String },
        column('ship', L('Ship clock (ns)', 'Jam pesawat (ns)'), 2), column('fall', L('Distance (km)', 'Jarak (km)'), 1), column('left', L('Muons left', 'Muon tersisa'), 0),
      ],
      graph: { x: 'beta', y: 'time' },
      measure: (s, r) => !r.done ? null : { scene: { clock: T('clock', 'jam'), rod: T('rod ', 'batang ') + fmt(s.rest, 1) + ' m', muon: 'muon' }[s.scene], beta: s.beta, time: s.scene === 'rod' ? r.timer : r.t, unit: s.scene === 'muon' ? 'μs' : 'ns', ship: s.scene === 'clock' ? r.ship : '–', fall: s.scene === 'muon' ? s.fall : '–', left: s.scene === 'muon' ? count(r) : '–' },
      conclude: L('What do people on the ground measure for a moving clock and for a moving rod? Why do we never notice this in a car?', 'Apa yang diukur orang di tanah untuk jam yang bergerak dan batang yang bergerak? Mengapa kita tidak pernah menyadarinya di dalam mobil?'),
    },
  });
}
