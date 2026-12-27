import { lab, total, DYES } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, ink, faint } from '../../../lib/experiment.js';

const MIX = { 'sand-water': L('Sand and water', 'Pasir dan air'), 'salt-water': L('Salt water', 'Air garam'), 'sugar-water': L('Sugar water', 'Air gula'), 'alcohol-water': L('Alcohol and water', 'Alkohol dan air'), 'iron-sand': L('Iron filings and sand', 'Serbuk besi dan pasir'), 'sand-salt': L('Sand and dry salt', 'Pasir dan garam kering'), ink: L('Black ink', 'Tinta hitam') };
const METHOD = { filter: L('Pour through filter paper', 'Tuang lewat kertas saring'), decant: L('Let it settle and pour off', 'Endapkan lalu tuang'), evaporate: L('Heat in an open dish', 'Panaskan di cawan terbuka'), distil: L('Boil and cool the vapour', 'Didihkan dan dinginkan uapnya'), magnet: L('Use a magnet', 'Pakai magnet'), paper: L('Paper strip in water', 'Strip kertas dalam air'), water: L('Add 100 g of water and stir', 'Tambah 100 g air dan aduk') };
const AFTER = { stop: L('Stop here', 'Berhenti di sini'), ...METHOD };
const VESSEL = { filter: [L('on the paper', 'di kertas'), L('in the beaker', 'di gelas')], decant: [L('in the first beaker', 'di gelas pertama'), L('in the second beaker', 'di gelas kedua')], evaporate: [L('in the dish', 'di cawan')], distil: [L('in the flask', 'di labu'), L('collected', 'tertampung')], magnet: [L('left behind', 'tertinggal'), L('on the magnet', 'di magnet')], paper: [L('on the strip', 'di strip')], water: [L('in the beaker', 'di gelas')] };
const SOLID = { iron: [L('iron', 'besi'), '#6f7c8d'], sand: [L('sand', 'pasir'), '#d9a867'], salt: [L('white crystals', 'kristal putih'), '#f4f8ff'], sugar: [L('white crystals', 'kristal putih'), '#f4f8ff'], dyes: [L('black powder', 'serbuk hitam'), '#4b3d78'] };
const wet = (mix) => total(mix, ['water', 'alcohol']) > 0.01, full = { salt: 0.36, sugar: 2 }; // g that one g of water can dissolve
const grains = (mix) => Object.keys(mix).filter((n) => n in SOLID && (!wet(mix) || n === 'iron' || n === 'sand' || mix[n] > full[n] * (mix.water ?? 0)));

/** Only what the eye, the nose and the balance tell: dissolved substances are not named. */
export function looks(mix) {
  if (total(mix) < 0.01) return T('nothing', 'kosong');
  const names = grains(mix).map((n) => T(SOLID[n][0].en, SOLID[n][0].id)), liquid = total(mix) - total(mix, grains(mix));
  if (wet(mix)) names.push(names.length && liquid < total(mix, grains(mix)) ? T('a little liquid', 'sedikit cairan') : mix.dyes ? T('black liquid', 'cairan hitam') : mix.alcohol / total(mix) > 0.7 ? T('liquid that burns', 'cairan yang bisa terbakar') : T('clear liquid', 'cairan jernih'));
  return names.join(' + ');
}
const colour = (mix) => mix.dyes ? 'rgba(62,42,120,.9)' : 'rgba(80,165,245,.5)';

function draw({ ctx, w, h, line, dot, box, label }, s, r) {
  const { method, before, a, b } = r.last, f = r.part, base = h * 0.7, wide = Math.min(w * 0.27, 130), tall = h * 0.3, x1 = w * 0.24, x2 = w * 0.74;
  const heap = (mix, x, y, span, share = 1) => { let i = 0; for (const n of grains(mix)) { const count = Math.round(Math.min(34, 1.6 * mix[n]) * share); for (let k = 0; k < count; k++, i++) { const row = Math.floor(i / 14); dot(x + span * (((i * 0.618) % 1) - 0.5) * (1 - row * 0.12), y - 4 - row * 6, 3.2, SOLID[n][1]); } } };
  const beaker = (x, y, mix, share = 1) => { const liquid = total(mix) - total(mix, grains(mix)), deep = wet(mix) ? tall * 0.7 * liquid * share / 120 : 0; box(x - wide / 2, y - deep, wide, deep, colour(mix), 0); heap(mix, x, y, wide - 12, share); line([[x - wide / 2, y - tall], [x - wide / 2, y], [x + wide / 2, y], [x + wide / 2, y - tall]], '#c9d6e4', 3); };
  const fire = (x, y) => { ctx.beginPath(); ctx.moveTo(x - 11, y); ctx.quadraticCurveTo(x - 9, y - 14, x, y - 28); ctx.quadraticCurveTo(x + 9, y - 14, x + 11, y); ctx.closePath(); ctx.fillStyle = '#ffa247'; ctx.fill(); };
  const vapour = (x, y) => { for (let i = 0; i < 6; i++) { const u = (i / 6 + f * 5) % 1; ctx.globalAlpha = 0.5 * (1 - u); dot(x + 14 * Math.sin(i * 2 + f * 20), y - u * h * 0.2, 5, '#dbe9f7'); } ctx.globalAlpha = 1; }, busy = f > 0 && f < 1;
  const mixed = Object.fromEntries(Object.entries(before).map(([n, g]) => [n, g + ((a[n] ?? 0) - g) * f]));
  label(T(METHOD[method].en, METHOD[method].id), w / 2, h * 0.055, ink, 'center', 17);
  if (method === 'filter') { // at the end the paper lies on the left
    if (!r.done) beaker(x1, base, before, 1 - f); const y = h * 0.42, k = wide * 0.62, at = r.done ? x1 : x2, low = r.done ? base - 8 : y; if (wet(before) && busy) { box(x2 - 2, y, 4, base - y - 4, colour(b), 0); ctx.beginPath(); ctx.moveTo(x2 - k * 0.7, y - k * 0.62); ctx.lineTo(x2 + k * 0.7, y - k * 0.62); ctx.lineTo(x2, y); ctx.fillStyle = colour(before); ctx.fill(); }
    heap(a, at, low - 12, k * 0.7, f); line([[at - k, low - k * 0.9], [at, low], [at + k, low - k * 0.9]], '#f0ead8', 4); beaker(x2, base, b, f);
  } else if (method === 'decant') {
    ctx.save(); ctx.translate(x1 + wide / 2, base); ctx.rotate(0.5 * Math.sin(Math.PI * Math.min(1, f))); beaker(-wide / 2, 0, mixed); ctx.restore(); if (busy && wet(before)) line([[x1 + wide / 2 + tall * 0.45, base - tall * 0.85], [x2 - wide / 2 + 10, base - tall * 0.6], [x2 - wide / 2 + 12, base - 4]], colour(before), 5); beaker(x2, base, b, f);
  } else if (method === 'evaporate') {
    const x = w / 2, y = base - 38, k = wide * 0.75, left = 1 - f; fire(x, base + 4); if (wet(before) && left > 0) { ctx.beginPath(); ctx.ellipse(x, y - 18, k * 0.86, 16 * left + 1, 0, 0, Math.PI); ctx.fillStyle = colour(before); ctx.fill(); }
    heap(f > 0.7 ? a : before, x, y - 2, k * 1.1); ctx.beginPath(); ctx.ellipse(x, y - 20, k, 22, 0, 0, Math.PI); ctx.strokeStyle = '#c9d6e4'; ctx.lineWidth = 3; ctx.stroke(); if (busy && wet(before)) vapour(x, y - 26);
  } else if (method === 'distil') {
    const R = wide * 0.45, y = base - 34 - R; fire(x1, base + 4); ctx.save(); ctx.beginPath(); ctx.arc(x1, y, R, 0, 7); ctx.clip(); if (wet(mixed)) { const deep = 2 * R * 0.62 * (total(mixed) - total(mixed, grains(mixed))) / 120; box(x1 - R, y + R - deep, 2 * R, deep, colour(mixed), 0); } heap(mixed, x1, y + R - 3, R); ctx.restore();
    dot(x1, y, R, null, '#c9d6e4', 3); line([[x1, y - R], [x1, h * 0.17], [x2, h * 0.34], [x2, base - tall + 6]], '#c9d6e4', 4); line([[w * 0.36, h * 0.212], [w * 0.62, h * 0.3]], 'rgba(90,170,250,.55)', 18); label(T('cold water', 'air dingin'), w * 0.55, h * 0.19, faint, 'center', 14);
    if (busy && wet(before)) { vapour(x1, y - R * 0.3); dot(x2, h * 0.4 + ((f * 12) % 1) * h * 0.2, 4, blue); } beaker(x2, base, b, f);
  } else if (method === 'magnet') {
    beaker(x1, base, Object.fromEntries(Object.entries(before).map(([n, g]) => [n, n === 'iron' ? g * (f > 0.4 ? 0 : 1) : g]))); const x = f < 0.4 ? x1 : x1 + (x2 - x1) * (f - 0.4) / 0.6, y = base - tall * 0.62 + (f < 0.4 ? 0 : 12), lift = f < 0.4 ? -h * 0.25 * (1 - f / 0.4) : -h * 0.12 * Math.sin(Math.PI * (f - 0.4) / 0.6);
    if (b.iron && f >= 0.4) heap(b, x, y + lift + 28, 54); box(x - 32, y + lift - 12, 32, 24, '#e5484d', 3); box(x, y + lift - 12, 32, 24, '#4b8dff', 3); label('N', x - 16, y + lift, '#fff', 'center', 15); label('S', x + 16, y + lift, '#fff', 'center', 15);
  } else if (method === 'paper') {
    const x = w * 0.4, side = x + wide / 2 + 12, start = base - 30, long = h * 0.46, X = 10 * f; box(x - wide / 2, base - 18, wide, 18, 'rgba(80,165,245,.5)', 0); line([[x - wide / 2, base - tall], [x - wide / 2, base], [x + wide / 2, base], [x + wide / 2, base - tall]], '#c9d6e4', 3); box(x - 20, start - long - 12, 40, long + 34, '#f4efe2', 2); box(x - 20, start - long * f, 40, long * f + 22, 'rgba(80,165,245,.28)', 0); line([[x - 20, start], [x + 20, start]], '#7a7466', 1);
    if (before.dyes) for (const [c, far] of f < 0.05 ? [['#3e2a78', 0]] : DYES) { ctx.globalAlpha = 0.9; dot(x, start - long * far * f, 8, c); ctx.globalAlpha = 1; } else if (wet(before)) dot(x, start - long * f * 0.5, 7, 'rgba(120,130,140,.15)');
    for (let i = 0; i <= 10; i++) { const y = start - long * i / 10; line([[side, y], [side + (i % 5 ? 8 : 14), y]], ink, 1.5); if (i % 5 === 0) label(String(i) + (i ? '' : ' cm'), side + 20, y, ink, 'left', 14); } label(T('water has climbed', 'air sudah naik') + ' ' + fmt(X, 1) + ' cm', w / 2, h * 0.79, blue, 'center', 14); return;
  } else { const x = w / 2; beaker(x, base, f < 0.5 ? before : a); if (f < 0.5) box(x - 5, h * 0.12, 10, (base - h * 0.12 - 8) * Math.min(1, f * 4), 'rgba(80,165,245,.6)', 4); else line([[x + 20 * Math.sin(f * 40), base - 8], [x + 30, base - tall - 30]], '#e4efff', 4); }
  if (!r.done) return;
  const two = VESSEL[method].length === 2;
  (two ? [[a, x1, 0], [b, x2, 1]] : [[a, w / 2, 0]]).forEach(([mix, x, i]) => { label(T(VESSEL[method][i].en, VESSEL[method][i].id), x, h * 0.775, faint, 'center', 14); box(x - 44, h * 0.81, 88, 30, '#062617', 5); label(fmt(total(mix), 1) + ' g', x, h * 0.81 + 15, i ? gold : mint, 'center', 17); });
}

export function mount(root) {
  const step2 = (s) => s.second !== 'stop', two = (m) => VESSEL[m].length === 2, KEEP = { a: L('What is left', 'Yang tersisa'), b: L('What was separated off', 'Yang dipisahkan') };
  const strip = (r) => r.last.method === 'paper' && (r.last.before.dyes ? T('three colours', 'tiga warna') : T('no colours', 'tanpa warna'));
  const lines = (r) => VESSEL[r.last.method].map((name, i) => [T(name.en, name.id), i ? r.last.b : r.last.a]);
  return experiment(root, {
    id: 'separating-mixtures', model: lab, draw,
    fields: [
      choice('mixture', L('Mixture', 'Campuran'), MIX), { ...choice('first', L('Step 1', 'Langkah 1'), METHOD), paramKey: 'method' },
      { ...choice('second', L('Step 2', 'Langkah 2'), AFTER), value: 'stop' }, { ...choice('keep1', L('Step 2 is done with', 'Langkah 2 dilakukan pada'), KEEP), visible: (s) => step2(s) && two(s.first) },
      { ...choice('third', L('Step 3', 'Langkah 3'), AFTER), value: 'stop', visible: step2 }, { ...choice('keep2', L('Step 3 is done with', 'Langkah 3 dilakukan pada'), KEEP), visible: (s) => step2(s) && s.third !== 'stop' && two(s.second) },
    ],
    // A step with one vessel leaves nothing to choose.
    limit: (s) => ({ ...(two(s.first) ? {} : { keep1: 'a' }), ...(step2(s) ? (two(s.second) ? {} : { keep2: 'a' }) : { third: 'stop' }) }),
    timeline: { seconds: 5, initial: 0 },
    describe: (s, r) => r.done ? lines(r).map(([name, mix], i) => [name + ': ' + (strip(r) || looks(mix)), i ? gold : mint]) : [[T('Step', 'Langkah') + ' ' + r.steps.length + ': ' + looks(r.last.before), ink], [T('Play the film to the end', 'Putar film sampai selesai'), faint]],
    note: L('The film shows the last step. The balance shows everything in the vessel together. Something that is dissolved cannot be seen, but it can be weighed.', 'Film menunjukkan langkah terakhir. Timbangan menunjukkan massa semua isi wadah. Zat yang larut tidak terlihat, tetapi bisa ditimbang.'),
    lab: {
      title: L('Get it back out', 'Pisahkan kembali'),
      predict: L('You stir 20 g of salt into 100 g of water and pour it through filter paper. What stays on the paper? How much does the beaker below weigh?', 'Kamu mengaduk 20 g garam ke dalam 100 g air lalu menuangnya lewat kertas saring. Apa yang tertinggal di kertas? Berapa massa isi gelas di bawahnya?'),
      procedure: [
        L('Sand and water (20 g and 100 g): filter, then let it settle and pour off. Record both. Which gives drier sand?', 'Pasir dan air (20 g dan 100 g): saring, lalu coba endapkan dan tuang. Catat keduanya. Mana yang memberi pasir lebih kering?'),
        L('Salt water (20 g and 100 g): filter it and record. The water is clear. How do you know from the mass where the salt is?', 'Air garam (20 g dan 100 g): saring dan catat. Airnya jernih. Bagaimana kamu tahu dari massanya di mana garamnya?'),
        L('Salt water again: heat it in an open dish, then boil it and cool the vapour. Which method gives you salt, and which gives you water?', 'Air garam lagi: panaskan di cawan terbuka, lalu didihkan dan dinginkan uapnya. Metode mana yang memberimu garam, dan mana yang memberimu air?'),
        L('Black ink: use the paper strip. Read how far each colour has climbed.', 'Tinta hitam: pakai strip kertas. Baca seberapa jauh tiap warna naik.'),
        L('Sand and dry salt: find three steps that give you the salt without the sand.', 'Pasir dan garam kering: temukan tiga langkah yang memberimu garam tanpa pasir.'),
      ],
      columns: [
        { ...column('mixture', L('Mixture', 'Campuran')), format: String }, { ...column('steps', L('Steps', 'Langkah')), format: String }, { ...column('left', L('What is left', 'Yang tersisa')), format: String }, column('mass', L('Mass (g)', 'Massa (g)'), 1),
        { ...column('off', L('Separated off', 'Yang dipisahkan')), format: String }, column('mass2', L('Mass (g)', 'Massa (g)'), 1),
      ],
      graph: false,
      measure: (s, r) => {
        if (!r.done) return null; const [one, other] = lines(r);
        return { mixture: T(MIX[s.mixture].en, MIX[s.mixture].id), steps: r.steps.map((x) => T(METHOD[x.method].en, METHOD[x.method].id)).join('; '), left: strip(r) || looks(one[1]), mass: strip(r) ? '–' : total(one[1]), off: other ? looks(other[1]) : '–', mass2: other ? total(other[1]) : '–' };
      },
      conclude: L('For each method, name the property in which the substances must differ.', 'Untuk setiap metode, sebutkan sifat yang harus berbeda pada zat-zatnya.'),
    },
  });
}
