/** What can be counted, and the questions about the graphs. No drawing here. */
export const MAX = 20; // votes for one answer in a survey

const FRUIT = [
  { pic: 0, color: '#d3392b', name: { en: 'Apple', id: 'Apel' }, many: { en: 'apples', id: 'apel' } },
  { pic: 1, color: '#e8b923', name: { en: 'Banana', id: 'Pisang' }, many: { en: 'bananas', id: 'pisang' } },
  { pic: 2, color: '#ee7a1a', name: { en: 'Orange', id: 'Jeruk' }, many: { en: 'oranges', id: 'jeruk' } },
  { pic: 3, color: '#4f9a35', name: { en: 'Mango', id: 'Mangga' }, many: { en: 'mangoes', id: 'mangga' } },
];
const icon = (emoji, color, en, id) => ({ emoji, color, name: { en, id } });

export const SETS = {
  fruit: { title: { en: 'Fruit in the crate', id: 'Buah di dalam peti' }, option: { en: 'Fruit in the crate', id: 'Buah di dalam peti' }, items: FRUIT, crate: true },
  favourite: { title: { en: 'Our favourite fruit', id: 'Buah kesukaan kelas kami' }, option: { en: 'My class: favourite fruit', id: 'Kelasku: buah kesukaan' }, ask: { en: 'Which fruit do you like best?', id: 'Buah apa yang paling kamu suka?' }, items: FRUIT },
  pets: {
    title: { en: 'Our favourite pets', id: 'Hewan kesukaan kami' }, option: { en: 'My class: favourite pet', id: 'Kelasku: hewan kesukaan' }, ask: { en: 'Which pet do you like best?', id: 'Hewan apa yang paling kamu suka?' },
    items: [icon('🐱', '#c98a2b', 'Cat', 'Kucing'), icon('🐶', '#8a6bd1', 'Dog', 'Anjing'), icon('🐟', '#2f8fc4', 'Fish', 'Ikan'), icon('🐦', '#4f9a35', 'Bird', 'Burung')],
  },
  transport: {
    title: { en: 'How we get to school', id: 'Cara kami ke sekolah' }, option: { en: 'My class: way to school', id: 'Kelasku: cara ke sekolah' }, ask: { en: 'How do you get to school?', id: 'Bagaimana kamu pergi ke sekolah?' },
    items: [icon('🚶', '#4f9a35', 'Walk', 'Jalan kaki'), icon('🚲', '#2f8fc4', 'Bicycle', 'Sepeda'), icon('🛵', '#cf4f8c', 'Motorbike', 'Motor'), icon('🚗', '#c98a2b', 'Car', 'Mobil')],
  },
};
/** Apples, bananas, oranges and mangoes in each crate. */
export const CRATES = [[7, 4, 12, 6], [5, 10, 3, 8], [9, 6, 2, 11]];

export const SCALES = {
  1: { step: 1, from: 0 },
  2: { step: 2, from: 0 },
  5: { step: 5, from: 0 },
  trick: { step: 1, from: 3 },
};

/** 3.5 as pictures are counted: 3½. */
export function pictures(n) {
  const whole = Math.floor(n), rest = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[n - whole] ?? '';
  return whole || !rest ? `${whole}${rest}` : rest;
}

const pick = (list) => list[Math.floor(Math.random() * list.length)];
/**
 * A question about the graph as it is on the screen: { kind, text, options: [{ label, ok, why }] }, or null when there is
 * nothing to ask. The wrong answers are the ones that students give, and `why` says what went wrong.
 * `T(en, id)` picks the language; `not` is the kind of the question before, so that it changes.
 */
export function question({ votes, key, scale, set, T, not }) {
  const { items } = set, most = Math.max(...votes), least = Math.min(...votes), crate = Boolean(set.crate);
  if (!most) return null;
  const name = (i) => T(items[i].name.en, items[i].name.id), many = (i) => T(items[i].many?.en, items[i].many?.id);
  const count = (i) => (crate ? T(`How many ${many(i)} are there?`, `Ada berapa ${many(i)}?`) : T(`How many children are in the row “${name(i)}”?`, `Ada berapa anak di baris “${name(i)}”?`));
  const thing = (n) => (crate ? T(n === 1 ? 'fruit' : 'fruits', 'buah') : T(n === 1 ? 'child' : 'children', 'anak'));
  const { step, from } = SCALES[scale], between = (v) => (v - from) % step !== 0;
  const rows = [0, 1, 2, 3], some = rows.filter((i) => votes[i] > from), pairs = rows.flatMap((a) => rows.filter((b) => votes[a] > votes[b] && votes[b] > 0).map((b) => [a, b]));
  const kinds = [];
  if (some.length) kinds.push('bar');
  kinds.push('picture');
  if (pairs.length) kinds.push('more');
  if (votes.filter((v) => v === most).length === 1) kinds.push('most');
  if (votes.filter((v) => v <= Math.max(least, from)).length === 1) kinds.push('least'); // bars below the start of the scale cannot be compared
  const kind = pick(kinds.filter((k) => k !== not).length ? kinds.filter((k) => k !== not) : kinds);

  /** Numbers as answers: the right one, the usual mistakes, then neighbours until there are four. */
  const numbers = (right, yes, mistakes, near) => {
    const options = [{ n: right, ok: true, why: yes }];
    const add = (n, why) => { if (options.length < 4 && n >= 0 && Number.isInteger(n) && !options.some((o) => o.n === n)) options.push({ n, why }); };
    for (const [n, why] of mistakes) add(n, why);
    for (const d of [1, -1, 2, -2, 3, 4, 5]) add(right + d, near);
    return options.sort((a, b) => a.n - b.n).map(({ n, ok, why }) => ({ label: String(n), ok: Boolean(ok), why }));
  };

  if (kind === 'bar') {
    const hard = some.filter((i) => between(votes[i])), i = pick(hard.length ? hard : some), v = votes[i], low = from + Math.floor((v - from) / step) * step, high = low + step;
    const near = T('Go from the top of the bar straight to the scale once more.', 'Dari ujung atas batang, lihat lurus ke skala sekali lagi.');
    return {
      kind, row: i, text: `${T('Read the bar chart.', 'Baca diagram batangnya.')} ${count(i)}`,
      options: numbers(v, between(v) ? T(`Right. The bar ends between ${low} and ${high}, at ${v}.`, `Benar. Batangnya berakhir di antara ${low} dan ${high}, yaitu di ${v}.`) : T(`Right. The top of the bar is level with ${v}.`, `Benar. Ujung batangnya sejajar dengan ${v}.`), [
        ...(between(v) ? [[low, T(`The mark ${low} is below the top of the bar. The bar goes on.`, `Tanda ${low} berada di bawah ujung batang. Batangnya masih naik.`)], [high, T(`The mark ${high} is above the top of the bar. The bar ends lower.`, `Tanda ${high} berada di atas ujung batang. Batangnya berakhir lebih rendah.`)]] : []),
        ...(step > 1 ? [[Math.ceil((v - from) / step), T(`You counted the steps. One step on this scale means ${step}, not 1.`, `Kamu menghitung langkahnya. Satu langkah pada skala ini berarti ${step}, bukan 1.`)]] : []),
        ...(from ? [[v - from, T(`This scale starts at ${from}, not at 0. Read the number beside the top of the bar.`, `Skala ini mulai dari ${from}, bukan 0. Baca bilangan di samping ujung batang.`)]] : []),
      ], near),
    };
  }
  if (kind === 'picture') {
    const has = rows.filter((i) => votes[i] > 0), part = has.filter((i) => votes[i] % key), i = pick(part.length ? part : has), v = votes[i], whole = Math.floor(v / key), rest = v % key;
    return {
      kind, row: i, text: `${T('Read the picture graph.', 'Baca diagram gambarnya.')} ${count(i)}`,
      options: numbers(v, key === 1 ? T(v === 1 ? 'Right. There is 1 picture, and it means 1.' : `Right. There are ${v} pictures, and each one means 1.`, `Benar. Ada ${v} gambar, dan tiap gambar berarti 1.`)
        : T(`Right. ${{ 0.25: 'A quarter of a picture', 0.5: 'Half a picture', 0.75: 'Three quarters of a picture', 1: '1 picture' }[v / key] ?? `${pictures(v / key)} pictures`}, and one whole picture means ${key} ${thing(key)}.`, `Benar. Ada ${pictures(v / key)} gambar, dan satu gambar utuh berarti ${key} ${thing(key)}.`), key === 1 ? [] : [
        [whole + (rest ? 1 : 0), T(`You counted the pictures. The key says that each picture means ${key}.`, `Kamu menghitung gambarnya. Menurut keterangan, tiap gambar berarti ${key}.`)],
        ...(rest ? [[(whole + 1) * key, T('The last picture is not a whole one.', 'Gambar terakhir tidak utuh.')], [whole * key, T('You left out the piece of a picture at the end.', 'Kamu melewatkan potongan gambar di ujung.')]] : []),
      ], T('Count the pictures once more and look at the key.', 'Hitung gambarnya sekali lagi dan lihat keterangannya.')),
    };
  }
  if (kind === 'more') {
    const [a, b] = pick(pairs), d = votes[a] - votes[b];
    return {
      kind, row: a, text: crate ? T(`How many more ${many(a)} than ${many(b)} are there?`, `Berapa selisih banyak ${many(a)} dan ${many(b)}?`) : T(`How many more children are in the row “${name(a)}” than in the row “${name(b)}”?`, `Berapa selisih banyak anak di baris “${name(a)}” dan “${name(b)}”?`),
      options: numbers(d, T(`Right. ${votes[a]} − ${votes[b]} = ${d}.`, `Benar. ${votes[a]} − ${votes[b]} = ${d}.`), [
        [votes[a], T(`That is the whole row “${name(a)}”. Take away the row “${name(b)}”.`, `Itu seluruh baris “${name(a)}”. Kurangi dengan baris “${name(b)}”.`)],
        [votes[a] + votes[b], T('You added the two rows. “How many more” means the difference.', 'Kamu menjumlahkan kedua baris. Selisih dicari dengan mengurangkan.')],
      ], T('Read both bars once more and find the difference.', 'Baca kedua batang sekali lagi, lalu cari selisihnya.')),
    };
  }
  const right = votes.indexOf(kind === 'most' ? most : least);
  return {
    kind, row: right, text: kind === 'most' ? T('Which row has the most?', 'Baris mana yang paling banyak?') : T('Which row has the fewest?', 'Baris mana yang paling sedikit?'),
    options: rows.map((i) => ({
      label: name(i), ok: i === right,
      why: i === right ? (kind === 'most' ? T('Right. Its bar is the tallest.', 'Benar. Batangnya paling tinggi.') : T('Right. Its bar is the shortest.', 'Benar. Batangnya paling pendek.'))
        : (kind === 'most' ? T('Another bar is taller.', 'Ada batang lain yang lebih tinggi.') : T('Another bar is shorter.', 'Ada batang lain yang lebih pendek.')),
    })),
  };
}
