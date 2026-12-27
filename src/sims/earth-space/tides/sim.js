import { SUN, MOON, SECRET, tide } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, ink, faint, grid } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), ideal = (s) => s.place === 'ideal', moonPulls = (s) => ideal(s) && s.pull !== 'sun';
const PLACES = { ideal: L('an Earth covered with water', 'Bumi yang tertutup air'), siapi: L('Bagansiapiapi harbour, Riau', 'pelabuhan Bagansiapiapi, Riau'), priok: L('Tanjung Priok harbour, Jakarta', 'pelabuhan Tanjung Priok, Jakarta') };
const SHORT = { ideal: L('only water', 'hanya air'), siapi: L('Bagansiapiapi', 'Bagansiapiapi'), priok: L('Tanjung Priok', 'Tanjung Priok') };
const PULLS = { both: L('Moon and Sun', 'Bulan dan Matahari'), moon: L('only the Moon', 'hanya Bulan'), sun: L('only the Sun', 'hanya Matahari') };
const clock = (t) => { const m = Math.round(t * 60) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + (T('en', 'id') === 'id' ? '.' : ':') + String(m % 60).padStart(2, '0'); };

function draw({ ctx, w, h, line, arrow, dot, label }, s, r) {
  const sky = h * 0.52, size = Math.min(sky * 0.2, w * 0.1), cx = w * 0.36, cy = sky * 0.52, turn = Math.PI / 180, at = (a, d) => [cx + d * Math.cos(a * turn), cy - d * Math.sin(a * turn)], moon = r.sun - r.moon;
  // The Earth from above the North Pole. The Sun stands far away on the right.
  if (ideal(s)) { const far = s.moon === 'x' ? SECRET : s.far; ctx.beginPath(); for (let a = 0; a <= 360; a += 4) { const up = (s.pull === 'sun' ? 0 : MOON * (100 / far) ** 3 * Math.cos(2 * (a - moon) * turn)) + (s.pull === 'moon' ? 0 : SUN * Math.cos(2 * a * turn)); ctx.lineTo(...at(a, size * (1.22 + up * 0.0024))); } ctx.closePath(); ctx.fillStyle = 'rgba(109,218,255,0.55)'; ctx.fill(); }
  else dot(cx, cy, size * 1.1, 'rgba(109,218,255,0.35)');
  dot(cx, cy, size, '#2f7d5b'); const night = ctx.createLinearGradient(cx - size, 0, cx + size, 0); night.addColorStop(0.49, 'rgba(4,10,22,0.6)'); night.addColorStop(0.51, 'rgba(4,10,22,0)'); dot(cx, cy, size, night);
  dot(...at(r.sun, size), 6, gold, ink, 1.5);
  const orbit = Math.min(sky * 0.41, w * 0.27); dot(cx, cy, orbit, null, grid, 1);
  const [mx, my] = at(moon, orbit), ball = Math.max(7, size * 0.3); dot(mx, my, ball, '#dfe6ee'); ctx.beginPath(); ctx.arc(mx, my, ball, Math.PI / 2, -Math.PI / 2); ctx.fillStyle = '#33415a'; ctx.fill();
  label(T('Moon', 'Bulan'), mx, my + (my > cy ? -ball - 9 : ball + 9), faint, 'center', 12);
  if (!ideal(s) || s.pull !== 'moon') for (const y of [-14, 0, 14]) arrow(cx + orbit + 62, cy + y, cx + orbit + 40, cy + y, gold, 2); label(T('sunlight', 'sinar Matahari'), cx + orbit + 51, cy + 32, gold, 'center', 11);
  // A pole in the harbour with the water level now.
  const px = w - Math.max(34, w * 0.09), top = 20, low = sky - 12, Yp = (v) => (top + low) / 2 - (low - top) / 2 * v / r.most, jump = r.most > 150 ? 100 : r.most > 90 ? 40 : 20;
  ctx.fillStyle = 'rgba(109,218,255,0.45)'; ctx.fillRect(px - 16, Yp(r.now), 40, low - Yp(r.now)); line([[px, top], [px, low]], '#c89b6d', 7);
  for (let v = -Math.floor(r.most / jump) * jump; v <= r.most; v += jump) { line([[px - 5, Yp(v)], [px + 5, Yp(v)]], ink, 1.5); label(String(v), px - 9, Yp(v), faint, 'right', 11); }
  label('cm', px, 9, faint, 'center', 11);
  // The curve up to now.
  const left = 40, right = w - 12, high = sky + 16, floor = h - 30, X = (t) => left + (right - left) * t / r.hours, Y = (v) => (high + floor) / 2 - (floor - high) / 2 * v / r.most;
  for (let v = -Math.floor(r.most / jump) * jump; v <= r.most; v += jump) { line([[left, Y(v)], [right, Y(v)]], v ? grid : faint, 1); label(String(v), left - 5, Y(v), faint, 'right', 11); }
  const days = s.view === 'days'; for (let t = 0; t <= r.hours; t += days ? 6 : 120) { line([[X(t), high], [X(t), floor]], grid, 1); label(String(days ? t : t / 24), X(t), floor + 11, faint, t === r.hours ? 'right' : 'center', 11); }
  label(days ? T('hours', 'jam') : T('days', 'hari'), right, h - 6, faint, 'right', 11);
  const seen = r.path.filter(([t]) => t <= r.t).concat([[r.t, r.now]]); line(seen.map(([t, v]) => [X(t), Y(v)]), blue, 2); dot(X(r.t), Y(r.now), 5, gold);
}

export function mount(root) {
  return experiment(root, {
    id: 'tides',
    fields: [
      choice('place', L('Coast', 'Pantai'), PLACES),
      choice('view', L('Watch for', 'Amati selama'), { days: L('two days', 'dua hari'), month: L('30 days', '30 hari') }),
      { ...range('age', L('Days since new Moon at the start', 'Hari sejak bulan baru pada awalnya'), 0, 29, 0.5, 0), format: one },
      { ...choice('pull', L('Pull of', 'Tarikan'), PULLS), visible: ideal },
      { ...choice('moon', L('Which Moon?', 'Bulan yang mana?'), { known: L('our Moon', 'Bulan kita'), x: L('Moon X', 'Bulan X') }), visible: moonPulls },
      { ...range('far', L('Distance of the Moon (% of today)', 'Jarak Bulan (% dari sekarang)'), 70, 130, 5, 100), format: String, visible: (s) => moonPulls(s) && s.moon === 'known' },
    ],
    timeline: { seconds: (s) => (s.view === 'days' ? 16 : 40), initial: 0, keep: ['place', 'view', 'age', 'pull', 'moon', 'far'], label: L('Time', 'Waktu') },
    model: tide,
    draw,
    describe: (s, r) => [[T('Day ', 'Hari ') + (Math.floor(r.t / 24 + 1e-9) + 1) + ', ' + clock(r.t) + ' (' + T('hour ', 'jam ke-') + one(r.t) + ')', ink], [T('Water level: ', 'Tinggi air: ') + one(r.now) + ' cm', blue]],
    note: (s) => (ideal(s) ? L('Seen from above the North Pole; the water is drawn far too high. The yellow dot is your coast at the equator. Levels are measured from the mean level.', 'Dilihat dari atas Kutub Utara; airnya digambar jauh terlalu tinggi. Titik kuning adalah pantaimu di khatulistiwa. Tinggi air diukur dari tinggi rata-rata.')
      : L('The curve is built from the four largest tides measured in this harbour. The heights are real, the clock times are an example for June or December.', 'Kurva ini disusun dari empat pasang terbesar yang diukur di pelabuhan ini. Tingginya nyata, jamnya hanya contoh untuk bulan Juni atau Desember.')),
    lab: {
      title: L('What sets the time and height of a tide?', 'Apa yang menentukan waktu dan tinggi pasang?'),
      predict: L('How often does the water rise in a day, and is it equally high in every week?', 'Berapa kali air naik dalam sehari, dan apakah sama tingginya setiap minggu?'),
      procedure: [
        L('Earth covered with water, only the Moon: move the time to each high and low water and record it. How many hours lie between two high waters?', 'Bumi tertutup air, hanya Bulan: geser waktu ke setiap air pasang dan surut lalu catat. Berapa jam di antara dua air pasang?'),
        L('Only the Sun: do the same. Which two differences do you find?', 'Hanya Matahari: lakukan hal yang sama. Dua perbedaan apa yang kamu temukan?'),
        L('Moon and Sun: find the highest and lowest water of the first day for 0, 4, 7.5, 11, 15 and 22 days since new Moon. What do you notice?', 'Bulan dan Matahari: cari air tertinggi dan terendah pada hari pertama untuk 0; 4; 7,5; 11; 15; dan 22 hari sejak bulan baru. Apa yang kamu perhatikan?'),
        L('Only the Moon: find high minus low at distances of 100, 90, 80 and 70%. How far away is Moon X?', 'Hanya Bulan: cari selisih pasang dan surut pada jarak 100, 90, 80, dan 70%. Berapa jauh Bulan X?'),
        L('Both harbours, two days from new Moon: how many clear high waters a day does each one have?', 'Kedua pelabuhan, dua hari sejak bulan baru: berapa air pasang yang jelas per hari di masing-masing?'),
        L('Bagansiapiapi, 30 days: on which days is the difference between high and low largest and smallest? Compare with the Moon.', 'Bagansiapiapi, 30 hari: pada hari ke berapa selisih pasang dan surut paling besar dan paling kecil? Bandingkan dengan Bulan.'),
      ],
      columns: [['place', L('Coast', 'Pantai')], ['pull', L('Pull of', 'Tarikan')], ['far', L('Moon distance (%)', 'Jarak Bulan (%)')], ['age', L('Days since new Moon', 'Hari sejak bulan baru'), one], ['t', L('Hours since the start', 'Jam sejak awal'), one], ['level', L('Water level (cm)', 'Tinggi air (cm)'), one]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 't', y: 'level' },
      measure: (s, r) => ({ place: say(SHORT[s.place]), pull: ideal(s) ? say(PULLS[s.pull]) : none, far: moonPulls(s) ? (s.moon === 'x' ? 'X' : s.far) : none, age: r.age, t: r.t, level: r.now }),
      conclude: L('A fishing boat can leave this harbour only at high water. Use your records to explain when it can sail this week and how that changes next week.', 'Sebuah perahu nelayan hanya bisa keluar dari pelabuhan ini saat air pasang. Pakai catatanmu untuk menjelaskan kapan perahu itu bisa berlayar minggu ini dan bagaimana itu berubah minggu depan.'),
    },
  });
}
