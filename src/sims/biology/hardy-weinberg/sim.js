import { GROUPS, GENERATIONS, counted, islands, selection } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', two = (v) => fmt(v, 2), three = (v) => fmt(v, 3), whole = (v) => fmt(v, 0), is = (part) => (s) => s.part === part;
const NAMES = { a: L('valley A', 'lembah A'), b: L('valley B', 'lembah B'), adults: L('12,387 adults in Nigeria', '12.387 orang dewasa di Nigeria') };
const kinds = (s) => (s.group === 'adults' ? ['AA', 'AS', 'SS'] : ['AA', 'Aa', 'aa']);
const COLORS = [blue, '#b79cf7', rose];

function frame({ w, h, line, label }, top, bottom, y) {
  const left = 38, right = w - 12, X = (g) => left + (right - left) * g / GENERATIONS, Y = (v) => bottom - (bottom - top) * v;
  for (const v of [0, 0.25, 0.5, 0.75, 1]) { line([[left, Y(v)], [right, Y(v)]], grid, 1); label(fmt(v, v % 0.5 ? 2 : 1), left - 5, Y(v), faint, 'right', 11); }
  for (const g of [0, 25, 50, 75, 100]) label(String(g), X(g), bottom + 13, faint, g === 100 ? 'right' : 'center', 11);
  label(y, left, top - 15, faint, 'left', 13); label(T('generation', 'generasi'), right, bottom + 30, faint, 'right', 12);
  return { X, Y };
}
function draw(d, s, r) {
  const { ctx, w, h, line, dot, box, label } = d;
  if (s.part === 'count') {
    const bottom = h * 0.86, top = h * 0.16, most = Math.max(...r.seen, ...r.expected), names = kinds(s);
    names.forEach((name, i) => {
      const x = w * (0.18 + 0.32 * i), half = Math.min(44, w * 0.11), tall = (v) => (bottom - top) * v / most;
      box(x - half, bottom - tall(r.seen[i]), half * 0.95, Math.max(1, tall(r.seen[i])), COLORS[i], 3);
      ctx.strokeStyle = gold; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]); ctx.strokeRect(x + half * 0.1, bottom - tall(r.expected[i]), half * 0.95, Math.max(1, tall(r.expected[i]))); ctx.setLineDash([]);
      label(name, x, bottom + 18, ink, 'center', 16);
    });
    line([[10, bottom], [w - 10, bottom]], faint, 1.5);
    box(12, h * 0.045 - 6, 12, 12, blue, 2); label(T('counted', 'dihitung'), 30, h * 0.045, ink, 'left', 13);
    ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.strokeRect(w * 0.42, h * 0.045 - 6, 12, 12); ctx.setLineDash([]); label(T('expected from p', 'diharapkan dari p'), w * 0.42 + 18, h * 0.045, gold, 'left', 13);
    return;
  }
  const { X, Y } = frame(d, 34, h - 42, T('p, share of allele A', 'p, bagian alel A'));
  if (s.part === 'drift') { r.paths.forEach((path, k) => { const c = `hsl(${k * 36} 75% 68%)`; line(path.slice(0, r.g + 1).map((p, g) => [X(g), Y(p)]), c, 1.8); dot(X(r.g), Y(r.now[k]), 4, c); }); return; }
  line(r.path.slice(0, r.g + 1).map((p, g) => [X(g), Y(p)]), mint, 3.5); dot(X(r.g), Y(r.p), 6, mint);
}

export function mount(root) {
  const fitness = (key, name, value) => ({ ...range(key, L('Children of ' + name + ' (1 = most)', 'Anak dari ' + name + ' (1 = terbanyak)'), 0, 1, 0.01, value), format: two, visible: is('choose') });
  return experiment(root, {
    id: 'hardy-weinberg',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { count: L('Does the rule fit?', 'Apakah aturannya cocok?'), drift: L('ten small islands', 'sepuluh pulau kecil'), choose: L('selection', 'seleksi') }),
      { ...choice('group', L('People counted', 'Orang yang dihitung'), NAMES), visible: is('count') },
      { ...range('guess', L('Your p', 'Nilai p-mu'), 0, 1, 0.001, 0.5), format: three, visible: is('count') },
      { ...choice('size', L('People on each island', 'Orang di tiap pulau'), { n10: '10', n100: '100', n1000: L('1,000', '1.000') }), visible: is('drift') },
      { ...range('round', L('Repeat number', 'Ulangan ke-'), 1, 10, 1, 1), format: String, visible: is('drift') },
      { ...range('start', L('p at the start', 'p pada awal'), 0.01, 0.99, 0.01, 0.5), format: two, visible: (s) => s.part !== 'count' },
      fitness('wAA', 'AA', 1), fitness('wAa', 'Aa', 1), fitness('waa', 'aa', 0.14),
    ],
    timeline: { seconds: 10, initial: 0, keep: ['group', 'guess', 'size', 'round', 'start', 'wAA', 'wAa', 'waa'], label: L('Generations', 'Generasi'), visible: (s) => s.part !== 'count' },
    model: (s, f) => (s.part === 'count' ? counted(s.group, s.guess) : s.part === 'drift' ? islands(s, f) : selection(s, f)),
    draw,
    describe: (s, r) => {
      if (s.part === 'count') { const list = (v) => kinds(s).map((k, i) => k + ' ' + whole(v[i])).join(' · '); return [[T('Counted: ', 'Dihitung: ') + list(r.seen), ink], [T('Expected: ', 'Diharapkan: ') + list(r.expected), gold]]; }
      const first = [T('Generation: ', 'Generasi: ') + r.g, ink];
      if (s.part === 'drift') return [first, [T('Lowest p: ', 'p terendah: ') + two(r.low) + T(' · highest: ', ' · tertinggi: ') + two(r.high), gold], [T('Mean of ten islands: ', 'Rata-rata sepuluh pulau: ') + two(r.mean), mint], [T('Islands with one allele left: ', 'Pulau yang tinggal punya satu alel: ') + r.fixed, rose]];
      return [first, ['p = ' + three(r.p) + ' · q = ' + three(1 - r.p), mint], [T('Newborns: ', 'Bayi: ') + ['AA', 'Aa', 'aa'].map((k, i) => k + ' ' + fmt(100 * r.born[i], 1) + '%').join(' · '), gold]];
    },
    note: (s) => ({
      count: L('Expected numbers follow from p² , 2pq and q² with q = 1 − p. In Nigeria the two alleles are A (usual haemoglobin) and S (sickle cell haemoglobin).', 'Jumlah yang diharapkan mengikuti p², 2pq, dan q² dengan q = 1 − p. Di Nigeria kedua alelnya adalah A (hemoglobin biasa) dan S (hemoglobin sel sabit).'),
      drift: L('Ten islands start alike. Nobody moves, no allele is better than the other. Each child gets its two alleles by chance.', 'Sepuluh pulau berawal sama. Tidak ada yang berpindah, tidak ada alel yang lebih baik. Setiap anak mendapat kedua alelnya secara kebetulan.'),
      choose: L('A very large population, so chance plays no part. The three sliders say how many children each kind has compared with the best one.', 'Populasi yang sangat besar, jadi kebetulan tidak berperan. Ketiga penggeser menyatakan banyaknya anak tiap jenis dibandingkan dengan yang terbaik.'),
    })[s.part],
    lab: {
      title: L('What keeps alleles the same, and what changes them?', 'Apa yang membuat alel tetap, dan apa yang mengubahnya?'),
      predict: L('Allele A is dominant and allele a is recessive. Neither gives an advantage. Will A become more common over 100 generations?', 'Alel A dominan dan alel a resesif. Keduanya tidak memberi keuntungan. Apakah A menjadi makin umum selama 100 generasi?'),
      procedure: [
        L('Valley A: count the A alleles. Two for each AA, one for each Aa, divided by all alleles. Set this p and record.', 'Lembah A: hitung alel A. Dua untuk tiap AA, satu untuk tiap Aa, dibagi semua alel. Atur p ini lalu catat.'),
        L('Do the same for valley B. Which kind of person is missing? It has two villages that never marry each other.', 'Lakukan hal yang sama untuk lembah B. Jenis orang mana yang kurang? Di sana ada dua desa yang tidak pernah saling menikah.'),
        L('Nigeria: find p and record. Divide counted by expected for AA, AS and SS, then divide all three by the largest. Who survived best?', 'Nigeria: tentukan p lalu catat. Bagi yang dihitung dengan yang diharapkan untuk AA, AS, dan SS, lalu bagi ketiganya dengan yang terbesar. Siapa yang paling banyak bertahan hidup?'),
        L('Ten islands: record generation 100 for 10, 100 and 1,000 people. Repeat with other repeat numbers. When do alleles get lost?', 'Sepuluh pulau: catat generasi 100 untuk 10, 100, dan 1.000 orang. Ulangi dengan nomor ulangan lain. Kapan alel hilang?'),
        L('Selection: enter your three numbers from Nigeria. Start at p = 0.5 and at p = 0.99, and record generation 100. Compare with the p that you counted.', 'Seleksi: masukkan ketiga angkamu dari Nigeria. Mulai dari p = 0,5 dan p = 0,99, lalu catat generasi 100. Bandingkan dengan p yang kamu hitung.'),
        L('A place without malaria: set AA and Aa to 1 and leave aa. Start at p = 0.88. Record generations 0, 25, 50 and 100. Why does the S allele not vanish quickly?', 'Tempat tanpa malaria: atur AA dan Aa ke 1 dan biarkan aa. Mulai dari p = 0,88. Catat generasi 0, 25, 50, dan 100. Mengapa alel S tidak cepat lenyap?'),
      ],
      columns: [['who', L('Population', 'Populasi')], ['p', L('p', 'p'), three], ['g', L('Generation', 'Generasi'), whole], ['seen', L('Counted AA, Aa, aa', 'Dihitung AA, Aa, aa')], ['expected', L('Expected AA, Aa, aa', 'Diharapkan AA, Aa, aa')], ['spread', L('Lowest and highest p', 'p terendah dan tertinggi')], ['fixed', L('Islands with one allele', 'Pulau dengan satu alel')]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'g', y: 'p' },
      measure: (s, r) => (s.part === 'count' ? { who: say(NAMES[s.group]), p: s.guess, g: none, seen: r.seen.map(whole).join(' / '), expected: r.expected.map(whole).join(' / '), spread: none, fixed: none }
        : s.part === 'drift' ? { who: T('10 islands of ', '10 pulau berisi ') + s.size.slice(1), p: r.mean, g: r.g, seen: none, expected: none, spread: two(r.low) + ' / ' + two(r.high), fixed: r.fixed }
          : { who: [s.wAA, s.wAa, s.waa].map(two).join(' / '), p: r.p, g: r.g, seen: none, expected: r.born.map((v) => fmt(100 * v, 1) + '%').join(' / '), spread: none, fixed: none }),
      conclude: L('Name three things that make a population differ from p², 2pq and q², or that change p. Give a number from your table for each.', 'Sebutkan tiga hal yang membuat populasi berbeda dari p², 2pq, dan q², atau yang mengubah p. Berikan satu angka dari tabelmu untuk masing-masing.'),
    },
  });
}
