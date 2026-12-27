import { label as read, PRODUCTS, GRAMS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const PRODUCT = { cola: L('Cola (330 mL can)', 'Kola (kaleng 330 mL)'), diet: L('Diet cola (330 mL can)', 'Kola diet (kaleng 330 mL)'), energy: L('Energy drink (250 mL can)', 'Minuman energi (kaleng 250 mL)'), tea: L('Sweet tea (350 mL bottle)', 'Teh manis (botol 350 mL)'), orange: L('Orange-flavoured drink (250 mL)', 'Minuman rasa jeruk (250 mL)'), yog: L('Strawberry yoghurt drink (200 mL)', 'Minuman yoghurt stroberi (200 mL)'), noodles: L('Instant noodles (80 g)', 'Mi instan (80 g)'), crisps: L('Potato crisps (68 g)', 'Keripik kentang (68 g)'), jelly: L('Fruit jelly sweets (40 g)', 'Permen jeli buah (40 g)') };
const COLOUR = { noodles: '#d98a1f', cola: '#b3262b', orange: '#e8742a', crisps: '#d3a51c', jelly: '#d9468f', tea: '#8a4b1c', diet: '#6b7686', yog: '#e07aa5', energy: '#2f7fd0' };
// Name on the label and what it does.
const ITEM = {
  water: [L('Water', 'Air'), L('the drink itself', 'minumannya sendiri')], co2: [L('Carbonated water', 'Air berkarbonasi'), L('water with carbon dioxide for the fizz', 'air dengan karbon dioksida agar bersoda')],
  sugar: [L('Sugar', 'Gula'), L('sweet taste and energy', 'rasa manis dan energi')], flour: [L('Wheat flour', 'Tepung terigu'), L('starch and protein', 'pati dan protein')], palmoil: [L('Palm oil', 'Minyak sawit'), L('fat for frying', 'lemak untuk menggoreng')], vegoil: [L('Vegetable oil', 'Minyak nabati'), L('fat for frying', 'lemak untuk menggoreng')],
  salt: [L('Salt', 'Garam'), L('salty taste', 'rasa asin')], potato: [L('Potatoes', 'Kentang'), L('the food itself', 'makanannya sendiri')], milk: [L('Milk', 'Susu'), L('protein, fat and calcium', 'protein, lemak, dan kalsium')], tea: [L('Tea extract', 'Ekstrak teh'), L('the tea itself, with a little caffeine', 'tehnya sendiri, dengan sedikit kafein')],
  glucose: [L('Glucose syrup', 'Sirup glukosa'), L('sugar made from starch', 'gula yang dibuat dari pati')], gelatin: [L('Gelatin', 'Gelatin'), L('animal protein that sets the jelly', 'protein hewan yang mengentalkan jeli')], strawb: [L('Strawberry juice', 'Sari stroberi'), L('fruit', 'buah')],
  citric: [L('Citric acid (INS 330)', 'Asam sitrat (INS 330)'), L('sour taste. Lemons contain it, but microbes make it in factories', 'rasa asam. Ada di lemon, tetapi di pabrik dibuat oleh mikroba')], ascorbic: [L('Ascorbic acid (INS 300)', 'Asam askorbat (INS 300)'), L('vitamin C; protects from oxygen', 'vitamin C; melindungi dari oksigen')],
  paprika: [L('Paprika extract (INS 160c)', 'Ekstrak paprika (INS 160c)'), L('orange colour from peppers', 'warna jingga dari paprika')], carmine: [L('Carmine (INS 120)', 'Karmin (INS 120)'), L('red colour from insects', 'warna merah dari serangga')], beet: [L('Beetroot red (INS 162)', 'Merah bit (INS 162)'), L('red colour from beetroot', 'warna merah dari bit')],
  carrag: [L('Carrageenan (INS 407)', 'Karagenan (INS 407)'), L('thickener from seaweed', 'pengental dari rumput laut')], pectin: [L('Pectin (INS 440)', 'Pektin (INS 440)'), L('thickener from fruit peel', 'pengental dari kulit buah')], natflav: [L('Natural flavouring', 'Perasa alami'), L('aroma from plants', 'aroma dari tumbuhan')],
  msg: [L('MSG (INS 621)', 'MSG (INS 621)'), L('stronger savoury taste; made by microbes', 'penguat rasa gurih; dibuat oleh mikroba')], tbhq: [L('TBHQ (INS 319)', 'TBHQ (INS 319)'), L('keeps the oil from going rancid', 'mencegah minyak menjadi tengik')], caramel: [L('Caramel colour (INS 150d)', 'Pewarna karamel (INS 150d)'), L('brown colour', 'warna cokelat')],
  phosacid: [L('Phosphoric acid (INS 338)', 'Asam fosfat (INS 338)'), L('sour taste', 'rasa asam')], tartrazine: [L('Tartrazine (INS 102)', 'Tartrazin (INS 102)'), L('yellow colour', 'warna kuning')], sunset: [L('Sunset yellow (INS 110)', 'Kuning FCF (INS 110)'), L('orange colour', 'warna jingga')], blue: [L('Brilliant blue (INS 133)', 'Biru berlian (INS 133)'), L('blue colour', 'warna biru')],
  benzoate: [L('Sodium benzoate (INS 211)', 'Natrium benzoat (INS 211)'), L('stops moulds and yeasts', 'menghambat jamur dan khamir')], artflav: [L('Artificial flavouring', 'Perasa buatan'), L('aroma made in a factory', 'aroma buatan pabrik')], aspartame: [L('Aspartame (INS 951)', 'Aspartam (INS 951)'), L('sweet, almost no energy', 'manis, hampir tanpa energi')], acek: [L('Acesulfame K (INS 950)', 'Asesulfam K (INS 950)'), L('sweet, no energy', 'manis, tanpa energi')],
  caffeine: [L('Caffeine', 'Kafein'), L('keeps you awake and can be addictive', 'membuat terjaga dan bisa membuat ketagihan')],
};
const SORT = { none: L('Not decided yet', 'Belum memutuskan'), basic: L('Part of the food itself', 'Bahan makanan itu sendiri'), nature: L('Additive taken from nature', 'Zat aditif dari alam'), made: L('Additive made in a factory', 'Zat aditif buatan pabrik') };
const SUBSTANCE = { sugar: L('Sugar', 'Gula'), salt: L('Salt', 'Garam'), caffeine: L('Caffeine', 'Kafein'), aspartame: L('Aspartame', 'Aspartam'), benzoate: L('Sodium benzoate', 'Natrium benzoat') };
const tr = (l) => T(l.en, l.id), unit = (s) => GRAMS.includes(s.substance) ? 'g' : 'mg', amount = (v) => fmt(v, 0);

function draw({ w, h, line, box, label }, s, r) {
  label(tr(PRODUCT[s.product]), w / 2, h * 0.055, ink, 'center', 16);
  if (s.part === 'label') {
    const pw = Math.min(w - 20, 440), l = (w - pw) / 2, t = h * 0.11, high = h * 0.085; box(l, t, pw, h * 0.86, COLOUR[s.product], 10); box(l + 10, t + 10, pw - 20, h * 0.86 - 20, '#fbf7ec', 6);
    label(T('INGREDIENTS', 'KOMPOSISI'), l + 24, t + 10 + h * 0.05, '#2b3442', 'left', 14);
    r.p.items.forEach((k, i) => { const y = t + 10 + h * 0.13 + i * high, on = i + 1 === Math.min(s.row, r.p.items.length); if (on) box(l + 16, y - high * 0.46, pw - 32, high * 0.92, '#ffd479', 5); label(`${i + 1}. ${tr(ITEM[k][0])}`, l + 24, y, '#1b2430', 'left', 15); }); return;
  }
  // One day: all packs, what they contain together on a scale, and the body mass.
  const k = Math.min(w * 0.05, 32), n = s.packs; for (let i = 0; i < n; i++) { const x = w * 0.07 + (i % 5) * k * 1.35, y = h * 0.16 + Math.floor(i / 5) * k * 2.3; box(x, y, k, k * 1.9, COLOUR[s.product], 4); box(x + 3, y + k * 0.6, k - 6, k * 0.6, '#fbf7ec', 2); }
  const c = w * 0.75, y = h * 0.42; line([[c - w * 0.17, y], [c + w * 0.17, y]], '#aab8c8', 6); box(c - w * 0.14, y + 6, w * 0.28, h * 0.19, '#24364d', 6); box(c - w * 0.12, y + 14, w * 0.24, h * 0.12, '#062617', 4); label(amount(r.total) + ' ' + unit(s), c, y + 14 + h * 0.06, mint, 'center', 19); label(tr(SUBSTANCE[s.substance]), c, h * 0.68, faint, 'center', 14);
  if (r.total) { const cubes = GRAMS.includes(s.substance) ? Math.min(45, Math.ceil(r.total / 4)) : 2, a = Math.min(10, w * 0.026); for (let i = 0; i < cubes; i++) { const row = Math.floor(i / 9); box(c + (i % 9 - 4.5) * a, y - 4 - (row + 1) * a, a - 1, a - 1, '#f4f8ff', 1.5); } }
  const u = w * 0.22, base = h * 0.95, z = h * 0.3 * Math.cbrt(s.mass / 80); line([[u, base - z * 0.72], [u, base - z * 0.34]], '#7aa7d8', z * 0.24); line([[u - z * 0.07, base - z * 0.32], [u - z * 0.09, base]], '#7aa7d8', z * 0.1); line([[u + z * 0.07, base - z * 0.32], [u + z * 0.09, base]], '#7aa7d8', z * 0.1); box(u - z * 0.13, base - z * 1.13, z * 0.26, z * 0.26, '#e0b48c', z * 0.13);
  label(s.mass + ' kg', u + z * 0.35 + 8, base - z * 0.4, ink, 'left', 18);
}

export function mount(root) {
  const only = (part) => ({ visible: (s) => s.part === part });
  return experiment(root, {
    id: 'food-additives', model: read, draw,
    fields: [
      choice('part', L('Task', 'Tugas'), { label: L('Read the label', 'Baca labelnya'), day: L('Add up one day', 'Hitung untuk satu hari') }), choice('product', L('Product', 'Produk'), PRODUCT),
      { ...range('row', L('Line on the label', 'Baris pada label'), 1, 8, 1, 1), format: String, ...only('label') },
      { ...choice('sort', L('What is it?', 'Termasuk apa?'), SORT), ...only('label') },
      { ...choice('substance', L('Look for', 'Cari'), SUBSTANCE), ...only('day') },
      { ...range('packs', L('Packs in one day', 'Kemasan dalam satu hari'), 1, 10, 1, 1), format: String, ...only('day') },
      { ...range('mass', L('Body mass (kg)', 'Massa tubuh (kg)'), 20, 80, 5, 40, 'kg'), ...only('day') },
    ],
    limit: (s, key) => { const last = PRODUCTS[s.product].items.length; return { ...(s.row > last ? { row: last } : {}), ...(key === 'row' || key === 'product' ? { sort: 'none' } : {}) }; },
    describe: (s, r) => s.part === 'day' ? [[T('One pack: ', 'Satu kemasan: ') + amount(r.one) + ' ' + unit(s), ink], [s.packs + T(s.packs === 1 ? ' pack: ' : ' packs: ', ' kemasan: ') + amount(r.total) + ' ' + unit(s), mint]]
      : [[tr(ITEM[r.item][0]), ink], r.right === null ? [T('Food itself, or an additive?', 'Bahan makanan, atau zat aditif?'), faint] : r.right ? [T('Yes: ', 'Benar: ') + tr(SORT[r.kind]).toLowerCase(), mint] : [T('Not quite. Read the hint below.', 'Belum tepat. Baca petunjuk di bawah.'), rose]],
    note: (s) => { const r = read(s); return s.part === 'day' ? L('Recommended for each day. Sugar: up to 25 g for a child. Salt: up to 5 g for an adult, less for a child. For each kg of body mass: caffeine 3 mg, aspartame 40 mg, benzoate 5 mg. The amounts in the products are typical values.', 'Anjuran untuk setiap hari. Gula: paling banyak 25 g untuk anak. Garam: paling banyak 5 g untuk orang dewasa, lebih sedikit untuk anak. Untuk setiap kg massa tubuh: kafein 3 mg, aspartam 40 mg, benzoat 5 mg. Jumlah dalam produk adalah nilai yang lazim.')
      : r.right === null ? L('An additive is added in small amounts for a purpose, such as colour, sweetness or a longer life. “Made in a factory” also counts if the same substance occurs in nature.', 'Zat aditif ditambahkan dalam jumlah kecil untuk tujuan tertentu, misalnya warna, rasa manis, atau agar tahan lama. “Buatan pabrik” berlaku juga jika zat yang sama ada di alam.')
        : L(`${ITEM[r.item][0].en}: ${ITEM[r.item][1].en}.`, `${ITEM[r.item][0].id}: ${ITEM[r.item][1].id}.`); },
    lab: {
      title: L('What is in it, and how much is too much?', 'Apa isinya, dan berapa yang terlalu banyak?'),
      predict: L('Which has more sugar: a can of cola, a bottle of sweet tea or a pack of jelly sweets? How many cubes of 4 g is that?', 'Mana yang gulanya lebih banyak: sekaleng kola, sebotol teh manis, atau sebungkus permen jeli? Berapa butir gula batu 4 g itu?'),
      procedure: [
        L('Read the label of the cola. Decide for every line what it is, and record.', 'Baca label kola. Putuskan setiap baris termasuk apa, lalu catat.'),
        L('Do the same with the yoghurt drink. Which of the two has more additives from nature?', 'Lakukan hal yang sama dengan minuman yoghurt. Mana di antara keduanya yang memiliki lebih banyak zat aditif dari alam?'),
        L('Add up one day: record the sugar in one pack of each product. Which ones go over 25 g with a single pack?', 'Hitung untuk satu hari: catat gula dalam satu kemasan setiap produk. Mana yang melewati 25 g dengan satu kemasan saja?'),
        L('Body mass 40 kg: how much caffeine is recommended at most? Find the number of energy drinks and of colas that goes over it. Then do it for 60 kg.', 'Massa tubuh 40 kg: berapa paling banyak kafein yang dianjurkan? Cari jumlah minuman energi dan kola yang melewatinya. Lalu hitung untuk massa tubuh 60 kg.'),
        L('Diet cola, 40 kg: which limit is passed first, the one for caffeine, aspartame or benzoate?', 'Kola diet, 40 kg: batas mana yang terlewati lebih dulu, kafein, aspartam, atau benzoat?'),
      ],
      columns: [{ ...column('what', L('Product', 'Produk')), format: String }, { ...column('item', L('Substance', 'Zat')), format: String }, { ...column('sort', L('My decision', 'Keputusanku')), format: String }, column('packs', L('Packs', 'Kemasan'), 0), column('mass', L('Body mass (kg)', 'Massa tubuh (kg)'), 0), { ...column('total', L('Amount in one day', 'Jumlah dalam satu hari')), format: String }],
      graph: false,
      measure: (s, r) => s.part === 'day' ? { what: tr(PRODUCT[s.product]), item: tr(SUBSTANCE[s.substance]), sort: '–', packs: s.packs, mass: s.mass, total: amount(r.total) + ' ' + unit(s) } : { what: tr(PRODUCT[s.product]), item: tr(ITEM[r.item][0]), sort: s.sort === 'none' ? '?' : tr(SORT[s.sort]), packs: '–', mass: '–', total: '–' },
      conclude: L('Is an additive from nature always safer than one from a factory? What else do you need to know before you can say “too much”?', 'Apakah zat aditif dari alam selalu lebih aman daripada buatan pabrik? Apa lagi yang perlu kamu ketahui sebelum bisa berkata “terlalu banyak”?'),
    },
  });
}
