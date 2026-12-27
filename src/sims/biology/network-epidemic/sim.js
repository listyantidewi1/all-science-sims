import { PEOPLE, DAYS, ILL, epidemic } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), is = (part) => (s) => s.part === part;
const TIES = { mixed: L('by chance', 'secara acak'), near: L('only with near neighbours', 'hanya dengan tetangga dekat'), trips: L('neighbours and a few far away', 'tetangga dan beberapa yang jauh'), stars: L('a few people know very many', 'beberapa orang kenal sangat banyak') };
const WHO = { luck: L('people chosen by lot', 'orang yang diundi'), friends: L('a friend of each person drawn', 'seorang teman dari tiap orang yang diundi'), hubs: L('those with most contacts', 'yang paling banyak kontaknya') };

function draw({ ctx, w, h, line, dot, label }, s, r) {
  if (s.part === 'ten') {
    const left = 40, right = w - 12, top = 30, low = h - 40, X = (d) => left + (right - left) * d / DAYS, Y = (v) => low - (low - top) * v / PEOPLE;
    for (let v = 0; v <= PEOPLE; v += 50) { line([[left, Y(v)], [right, Y(v)]], grid, 1); label(String(v), left - 6, Y(v), faint, 'right', 12); }
    for (let d = 0; d <= DAYS; d += 25) label(String(d), X(d), low + 14, faint, d === DAYS ? 'right' : 'center', 12);
    label(T('people who have caught it', 'orang yang sudah tertular'), left, 13, faint, 'left', 13); label(T('day', 'hari'), right, low + 30, faint, 'right', 12);
    r.runs.forEach((run, k) => { const c = `hsl(${k * 36} 75% 68%)`; line(run.total.slice(0, r.day + 1).map((v, d) => [X(d), Y(v)]), c, 2); dot(X(r.day), Y(run.total[r.day]), 4, c); }); return;
  }
  const most = Math.max(...r.ties.map((t) => t.length)), size = Math.min(w, h) / 2 - 12, far = Math.min(w * 0.47, size * 1.5), at = r.ties.map((t, i) => { const a = i / PEOPLE * 2 * Math.PI - Math.PI / 2, q = s.ties === 'near' ? 1 - 0.07 * (i % 2) : 1 - 0.75 * Math.max(0, t.length - 2) / Math.max(1, most - 2); return [w / 2 + far * q * Math.cos(a), h / 2 + size * q * Math.sin(a)]; });
  ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(142,168,198,0.17)'; ctx.beginPath(); r.ties.forEach((list, i) => list.forEach((j) => { if (j > i) { ctx.moveTo(...at[i]); ctx.lineTo(...at[j]); } })); ctx.stroke();
  const small = Math.max(2.6, size / 62); r.ties.forEach((list, i) => { const state = r.immune[i] ? gold : r.since[i] > r.day ? blue : r.day < r.since[i] + ILL ? rose : mint; dot(at[i][0], at[i][1], state === rose ? small * 1.5 : small * (0.85 + 0.9 * list.length / most), state); });
  const key = [[blue, T('can catch it', 'bisa tertular')], [rose, T('ill', 'sakit')], [mint, T('recovered', 'sembuh')], [gold, T('vaccinated', 'divaksin')]]; key.forEach(([c, name], i) => { const x = i % 2 ? w - 8 : 8, y = i < 2 ? 12 : h - 12; dot(i % 2 ? x - 4 : x + 4, y, 5, c); label(name, i % 2 ? x - 14 : x + 14, y, ink, i % 2 ? 'right' : 'left', 12); });
}

export function mount(root) {
  return experiment(root, {
    id: 'network-epidemic',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { village: L('one village', 'satu desa'), ten: L('ten villages at once', 'sepuluh desa sekaligus') }),
      choice('ties', L('People meet', 'Orang bertemu'), TIES),
      choice('illness', L('Illness', 'Penyakit'), { known: L('chance that you choose', 'peluang yang kamu pilih'), x: L('illness X', 'penyakit X') }),
      { ...range('catch', L('Chance to infect a contact in a day (%)', 'Peluang menulari satu kontak per hari (%)'), 1, 50, 1, 15), format: String, visible: (s) => s.illness === 'known' },
      { ...range('dose', L('Vaccinated beforehand (%)', 'Sudah divaksin (%)'), 0, 90, 5, 0), format: String },
      { ...choice('who', L('Who gets the vaccine?', 'Siapa yang divaksin?'), WHO), visible: (s) => s.dose > 0 },
      { ...range('run', L('Village number', 'Nomor desa'), 1, 10, 1, 2), format: String, visible: is('village') },
    ],
    timeline: { seconds: 12, initial: 0, keep: ['part', 'ties', 'illness', 'catch', 'dose', 'who', 'run'], label: L('Days', 'Hari') },
    model: epidemic,
    draw,
    describe: (s, r) => (s.part === 'ten' ? [[T('Day: ', 'Hari: ') + r.day, ink], [T('Caught it, mean of ten villages: ', 'Tertular, rata-rata sepuluh desa: ') + one(r.mean), gold], [T('Villages with 20 or more: ', 'Desa dengan 20 orang atau lebih: ') + r.big, rose]]
      : [[T('Day: ', 'Hari: ') + r.day, ink], [T('Ill now: ', 'Sakit sekarang: ') + r.now + T(' · most so far: ', ' · terbanyak: ') + r.peak, rose], [T('Caught it so far: ', 'Sudah tertular: ') + r.sofar + T(' of ', ' dari ') + PEOPLE, gold]]),
    note: L('Each village has 200 people with four contacts on average (grey lines). One person brings the illness. Who catches it is ill for five days and immune afterwards. Large dots and dots near the middle have many contacts.', 'Setiap desa berisi 200 orang dengan rata-rata empat kontak (garis abu-abu). Satu orang membawa penyakit. Yang tertular sakit lima hari lalu kebal. Titik besar dan titik di dekat tengah punya banyak kontak.'),
    lab: {
      title: L('How an illness finds its way', 'Cara penyakit menemukan jalannya'),
      predict: L('Doses are enough for one person in five. Does it matter who gets them?', 'Dosisnya hanya cukup untuk satu dari lima orang. Apakah penting siapa yang mendapatkannya?'),
      procedure: [
        L('One village, day 100, 15%: record villages 1 to 5. Why do equal villages end so differently?', 'Satu desa, hari ke-100, 15%: catat desa 1 sampai 5. Mengapa desa yang serupa berakhir sangat berbeda?'),
        L('Ten villages, people meet by chance, day 100: record a chance of 2, 5, 10, 15, 20 and 40%. Where does it change most?', 'Sepuluh desa, orang bertemu secara acak, hari ke-100: catat peluang 2, 5, 10, 15, 20, dan 40%. Di mana perubahannya paling besar?'),
        L('Illness X in the same ten villages: record it and find its chance.', 'Penyakit X di sepuluh desa yang sama: catat dan tentukan peluangnya.'),
        L('15%: compare contacts only with near neighbours and with a few far away. The number of contacts is the same. What do the few long ties do?', '15%: bandingkan kontak hanya dengan tetangga dekat dan dengan beberapa yang jauh. Jumlah kontaknya sama. Apa pengaruh beberapa ikatan jauh itu?'),
        L('A few people know very many, 20%: vaccinate 20% by lot, then those with most contacts, then a friend of each person drawn.', 'Beberapa orang kenal sangat banyak, 20%: vaksin 20% lewat undian, lalu yang paling banyak kontaknya, lalu seorang teman dari tiap orang yang diundi.'),
        L('People meet by chance, 20%, by lot: record 0, 20, 40, 60 and 80% vaccinated. Are people without the vaccine safer too?', 'Orang bertemu secara acak, 20%, lewat undian: catat 0, 20, 40, 60, dan 80% divaksin. Apakah orang yang tidak divaksin juga lebih aman?'),
      ],
      columns: [['ties', L('People meet', 'Orang bertemu')], ['catch', L('Chance (%)', 'Peluang (%)')], ['dose', L('Vaccinated (%)', 'Divaksin (%)')], ['who', L('Who', 'Siapa')], ['run', L('Village', 'Desa')], ['day', L('Day', 'Hari')], ['peak', L('Most ill at once', 'Sakit terbanyak')], ['total', L('Caught it', 'Tertular'), one], ['big', L('Villages with 20 or more', 'Desa dengan 20 atau lebih')]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'catch', y: 'total' },
      measure: (s, r) => ({ ties: say(TIES[s.ties]), catch: s.illness === 'known' ? s.catch : 'X', dose: s.dose, who: s.dose ? say(WHO[s.who]) : none, day: r.day, ...(s.part === 'ten' ? { run: '1–10', peak: none, total: r.mean, big: r.big } : { run: s.run, peak: r.peak, total: r.sofar, big: none }) }),
      conclude: L('Write advice for a village council with few doses. Support it with numbers from your table.', 'Tulis saran untuk dewan desa yang hanya punya sedikit dosis. Dukung dengan angka dari tabelmu.'),
    },
  });
}
