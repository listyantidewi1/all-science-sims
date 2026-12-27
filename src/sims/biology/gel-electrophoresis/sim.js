import { GEL_MM, CYCLES, gel, pcr } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), is = (part) => (s) => s.part === part, onGel = (s) => s.part !== 'copy';
const LANES = { ladder: L('ladder', 'tangga'), x: L('sample X', 'sampel X'), father: L('father', 'ayah'), mother: L('mother', 'ibu'), one: L('child 1', 'anak 1'), two: L('child 2', 'anak 2') };
const TUBES = { one: L('1 molecule', '1 molekul'), ten: L('10 molecules', '10 molekul'), hundred: L('100 molecules', '100 molekul'), thousand: L('1,000 molecules', '1.000 molekul'), sample: L('sample from a hair', 'sampel dari rambut') };
const GELS = { g2: L('2% agarose', 'agarosa 2%'), g1: L('1% agarose', 'agarosa 1%') };
const power = (n) => { const e = Math.floor(Math.log10(n)); return n < 1e5 ? fmt(n, 0).replace(/(\d)(?=(\d{3})+$)/g, '$1' + T(',', '.')) : fmt(n / 10 ** e, 2) + ' × 10' + [...String(e)].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join(''); };
const frame = (w, h) => ({ left: 44, right: w - 12, top: 30, low: h - 12, Y: (mm) => 38 + (h - 54) * mm / GEL_MM });

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  if (s.part === 'copy') {
    const left = 46, right = w * 0.8, top = 34, low = h - 40, X = (c) => left + (right - left) * c / CYCLES, Y = (n) => low - (low - top) * Math.log10(n) / 13;
    for (let e = 0; e <= 12; e += 3) { line([[left, Y(10 ** e)], [right, Y(10 ** e)]], grid, 1); label(e ? '10' + [...String(e)].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('') : '1', left - 5, Y(10 ** e), faint, 'right', 12); }
    for (let c = 0; c <= CYCLES; c += 10) label(String(c), X(c), low + 14, faint, 'center', 12);
    label(T('copies in the tube', 'salinan di dalam tabung'), left, 15, faint, 'left', 13); label(T('cycle', 'siklus'), right, low + 30, faint, 'right', 12);
    if (r.known || r.seen) dot(X(r.cycle), Y(r.n), 7, gold);
    const x = w * 0.9, half = Math.min(28, w * 0.065); box(x - half, top, half * 2, low - top, '#1c3350', 5); label('gel', x, 15, faint, 'center', 13); box(x - half * 0.65, top + 8, half * 1.3, 5, '#050b13', 1);
    if (r.seen) { const a = Math.min(1, 0.25 + 0.75 * Math.log10(r.n / 2.5e10) / 2); ctx.globalAlpha = a; box(x - half * 0.65, h * 0.6, half * 1.3, 6, gold, 2); ctx.globalAlpha = 1; }
    return;
  }
  const { left, right, top, low, Y } = frame(w, h), names = Object.keys(r.bands), space = (right - left) / (names.length + 0.55), X = (i) => left + space * (i + (i ? 1.05 : 0.5));
  box(left, top, right - left, low - top, '#1c3350', 6);
  for (let mm = 0; mm <= GEL_MM; mm += 10) { line([[left - 8, Y(mm)], [left, Y(mm)]], faint, 2); label(String(mm), left - 11, Y(mm), faint, 'right', 12); }
  label('mm', 8, 14, faint, 'left', 12);
  names.forEach((name, i) => {
    const x = X(i), half = Math.min(30, space * 0.34); label(say(LANES[name]), x, 14, ink, 'center', w < 420 ? 12 : 14); box(x - half, Y(0) - 5, half * 2, 5, '#050b13', 1);
    for (const b of r.bands[name]) {
      if (b.mm > GEL_MM - 0.5) continue; const thick = Math.max(2.4, (Y(1) - Y(0)) * 1.05), y = Y(b.mm), g = ctx.createLinearGradient(0, y - thick, 0, y + thick);
      g.addColorStop(0, 'rgba(255,212,121,0)'); g.addColorStop(0.5, 'rgba(255,220,140,1)'); g.addColorStop(1, 'rgba(255,212,121,0)'); ctx.fillStyle = g; ctx.fillRect(x - half, y - thick, half * 2, thick * 2);
    }
  });
  const y = Y(s.ruler); line([[left - 8, y], [right, y]], mint, 1.5, [6, 4]); dot(right - 7, y, 7, mint);
  label('−', right - 13, Y(0) + 3, blue, 'center', 20); label('+', right - 13, low - 12, rose, 'center', 20);
}

export function mount(root) {
  return experiment(root, {
    id: 'gel-electrophoresis',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { size: L('How long are the pieces?', 'Berapa panjang potongannya?'), family: L('a test for one family', 'tes untuk satu keluarga'), copy: L('copying DNA (PCR)', 'menyalin DNA (PCR)') }),
      { ...choice('gel', L('Gel', 'Gel'), GELS), visible: onGel },
      { ...range('field', L('Voltage for each cm (V/cm)', 'Tegangan tiap cm (V/cm)'), 1, 10, 1, 5), format: String, visible: onGel },
      { ...choice('enzyme', L('Enzyme that cuts DNA', 'Enzim pemotong DNA'), { no: L('not added', 'tidak diberikan'), yes: L('added', 'diberikan') }), visible: is('family') },
      { ...range('ruler', L('Ruler (mm)', 'Penggaris (mm)'), 0, GEL_MM, 0.5, 40), format: one, visible: onGel },
      { ...choice('tube', L('DNA at the start', 'DNA pada awal'), TUBES), visible: is('copy') },
    ],
    timeline: { seconds: 12, initial: 0, keep: ['gel', 'field', 'enzyme', 'ruler', 'tube'], label: L('Progress', 'Kemajuan') },
    model: (s, f) => (s.part === 'copy' ? pcr(s, f) : gel(s, f)),
    draw,
    drag: { sideways: false, handle: (s, r, w, h) => (s.part === 'copy' ? {} : { x: w - 19, y: frame(w, h).Y(s.ruler), label: T('Ruler', 'Penggaris') }), move: (x, y, s, w, h) => ({ ruler: Math.round(2 * Math.max(0, Math.min(GEL_MM, (y - 38) * GEL_MM / (h - 54)))) / 2 }) },
    describe: (s, r) => (s.part === 'copy' ? [[T('Cycles: ', 'Siklus: ') + r.cycle, ink], [T('Copies: ', 'Salinan: ') + (r.known || r.seen ? power(r.n) : '?'), gold], [T('Band on a gel: ', 'Pita pada gel: ') + (r.seen ? T('visible', 'terlihat') : T('nothing to see', 'tidak terlihat')), mint]]
      : [[T('Time: ', 'Waktu: ') + fmt(r.minutes, 0) + ' min', ink], [T('Ruler: ', 'Penggaris: ') + one(s.ruler) + ' mm', mint], [T('Ladder band here: ', 'Pita tangga di sini: ') + (r.under ? r.under + T(' base pairs', ' pasang basa') : T('none', 'tidak ada')), gold]]),
    note: (s) => ({
      size: L('The ladder holds pieces of known length: 100, 200, 300, 400, 500, 700, 1000, 1500 and 3000 base pairs. The film lasts two hours. Pull the ruler onto a band.', 'Tangga berisi potongan yang panjangnya diketahui: 100, 200, 300, 400, 500, 700, 1000, 1500, dan 3000 pasang basa. Film berlangsung dua jam. Tarik penggaris ke sebuah pita.'),
      family: L('From each person the same piece of the beta-globin gene was copied, 376 base pairs long. The enzyme cuts it in the usual allele A. The sickle cell allele S has lost this cutting place. Ladder: 100 to 3000 base pairs.', 'Dari setiap orang disalin potongan gen beta-globin yang sama, sepanjang 376 pasang basa. Enzim memotongnya pada alel biasa A. Alel sel sabit S kehilangan tempat potong ini. Tangga: 100 sampai 3000 pasang basa.'),
      copy: L('One cycle: 94 °C opens the double strand, about 55 °C lets short starter pieces stick, 72 °C lets the enzyme build. A piece of 376 base pairs shows as a band from about 25 billion copies.', 'Satu siklus: 94 °C membuka untai ganda, sekitar 55 °C membuat potongan awal menempel, 72 °C membuat enzim membangun. Potongan 376 pasang basa tampak sebagai pita mulai sekitar 25 miliar salinan.'),
    })[s.part],
    lab: {
      title: L('Sorting DNA by length', 'Memilah DNA menurut panjang'),
      predict: L('One piece of DNA is ten times as long as another. Will it travel one tenth of the distance?', 'Satu potongan DNA sepuluh kali lebih panjang dari potongan lain. Apakah ia menempuh sepersepuluh jaraknya?'),
      procedure: [
        L('2% agarose, 5 V/cm, 100% of the film: pull the ruler onto each ladder band and record. Draw distance against length.', 'Agarosa 2%, 5 V/cm, film 100%: tarik penggaris ke setiap pita tangga dan catat. Gambar jarak terhadap panjang.'),
        L('Read the three bands of sample X with the ruler. Find their lengths from your graph.', 'Baca ketiga pita sampel X dengan penggaris. Tentukan panjangnya dari grafikmu.'),
        L('Change one thing at a time: half the time, double the voltage, 1% agarose. What happens to the short and the long pieces?', 'Ubah satu hal setiap kali: setengah waktu, dua kali tegangan, agarosa 1%. Apa yang terjadi pada potongan pendek dan panjang?'),
        L('Family: add the enzyme. Compare 1% agarose at 50% of the film with 2% agarose at 100%. Which gel shows the two shortest pieces apart?', 'Keluarga: berikan enzim. Bandingkan agarosa 1% pada 50% film dengan agarosa 2% pada 100%. Gel mana yang memperlihatkan dua potongan terpendek terpisah?'),
        L('Write down the two alleles of the father, the mother and both children. Which alleles could a third child have?', 'Tuliskan kedua alel ayah, ibu, dan kedua anak. Alel apa saja yang mungkin dimiliki anak ketiga?'),
        L('Copying: for 1, 10, 100 and 1,000 molecules find the first cycle with a visible band. Then do the hair. How many molecules did it hold?', 'Menyalin: untuk 1, 10, 100, dan 1.000 molekul, cari siklus pertama yang pitanya terlihat. Lalu lakukan untuk rambut. Berapa molekul yang ada di dalamnya?'),
      ],
      columns: [['what', L('Gel or tube', 'Gel atau tabung')], ['field', L('Voltage (V/cm)', 'Tegangan (V/cm)')], ['time', L('Time (min)', 'Waktu (min)')], ['mm', L('Ruler (mm)', 'Penggaris (mm)'), one], ['pairs', L('Ladder band (base pairs)', 'Pita tangga (pasang basa)')], ['cycle', L('Cycle', 'Siklus')], ['seen', L('Band visible', 'Pita terlihat')]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'pairs', y: 'mm' },
      measure: (s, r) => (s.part === 'copy' ? { what: say(TUBES[s.tube]), field: none, time: none, mm: none, pairs: none, cycle: r.cycle, seen: r.seen ? T('yes', 'ya') : T('no', 'tidak') }
        : { what: say(GELS[s.gel]) + (s.part === 'family' && s.enzyme === 'yes' ? T(', enzyme', ', enzim') : ''), field: s.field, time: Math.round(r.minutes), mm: s.ruler, pairs: r.under ?? none, cycle: none, seen: none }),
      conclude: L('Explain why short pieces run ahead, and why a ladder must run in every gel.', 'Jelaskan mengapa potongan pendek berjalan lebih jauh, dan mengapa tangga harus dijalankan di setiap gel.'),
    },
  });
}
