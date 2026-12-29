import { apparatus, undissolved } from './apparatus.js';
import { lab, total } from './model.js';
import { experiment, L, T, fmt, choice, column, gold, mint, ink, faint } from '../../../lib/experiment.js';

const MIX = { 'sand-water': L('Sand and water', 'Pasir dan air'), 'salt-water': L('Salt water', 'Air garam'), 'sugar-water': L('Sugar water', 'Air gula'), 'alcohol-water': L('Alcohol and water', 'Alkohol dan air'), 'iron-sand': L('Iron filings and sand', 'Serbuk besi dan pasir'), 'sand-salt': L('Sand and dry salt', 'Pasir dan garam kering'), ink: L('Black ink', 'Tinta hitam') };
const METHOD = { filter: L('Pour through filter paper', 'Tuang lewat kertas saring'), decant: L('Let it settle and pour off', 'Endapkan lalu tuang'), evaporate: L('Heat in an open dish', 'Panaskan di cawan terbuka'), distil: L('Boil and cool the vapour', 'Didihkan dan dinginkan uapnya'), magnet: L('Use a magnet', 'Pakai magnet'), paper: L('Paper strip in water', 'Strip kertas dalam air'), water: L('Add 100 g of water and stir', 'Tambah 100 g air dan aduk') };
const AFTER = { stop: L('Stop here', 'Berhenti di sini'), ...METHOD };
const VESSEL = { filter: [L('on the paper', 'di kertas'), L('in the beaker', 'di gelas')], decant: [L('in the first beaker', 'di gelas pertama'), L('in the second beaker', 'di gelas kedua')], evaporate: [L('in the dish', 'di cawan')], distil: [L('in the flask', 'di labu'), L('collected', 'tertampung')], magnet: [L('left behind', 'tertinggal'), L('on the magnet', 'di magnet')], paper: [L('on the strip', 'di strip')], water: [L('in the beaker', 'di gelas')] };
const SOLID = {
  iron: L('iron', 'besi'), sand: L('sand', 'pasir'),
  salt: L('white crystals', 'kristal putih'), sugar: L('white crystals', 'kristal putih'),
  dyes: L('black powder', 'serbuk hitam'),
};

/** Only what the eye, the nose and the balance tell: dissolved substances are not named. */
export function looks(mix) {
  if (total(mix) < 0.01) return T('nothing', 'kosong');
  const grains = Object.keys(mix).filter(n => SOLID[n] && undissolved(mix,n)>0);
  const names = grains.map(n => T(SOLID[n].en,SOLID[n].id));
  const solid = grains.reduce((sum,n) => sum+undissolved(mix,n),0);
  if (total(mix,['water','alcohol']) > .01) names.push(total(mix)-solid < solid ? T('a little liquid', 'sedikit cairan') : mix.dyes ? T('black liquid', 'cairan hitam') : mix.alcohol / total(mix) > 0.7 ? T('liquid that burns', 'cairan yang bisa terbakar') : T('clear liquid', 'cairan jernih'));
  return names.join(' + ');
}

function draw(g, s, r) {
  const {w, label, box} = g;
  const {method,a,b} = r.last;
  label(T(METHOD[method].en,METHOD[method].id), w/2, 22, ink, 'center', w<540 ? 16 : 19);
  const [x1,x2,base] = apparatus(g,r.last,r.part);
  if (!r.done || method==='paper') return;
  const two = VESSEL[method].length === 2;
  VESSEL[method].forEach((name,i)=>{
    const x = two ? (i ? x2 : x1) : w/2;
    label(T(name.en,name.id),x,base+28,ink,'center',14);
    box(x-49,base+42,98,32,'#082c32');
    label(fmt(total(i?b:a),1)+' g',x,base+58,i ? gold : mint,'center',17);
  });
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
    note: L('The film shows the last step. Liquid levels are schematic. Never heat alcohol at home. The balance shows everything in the vessel together. Something that is dissolved cannot be seen, but it can be weighed.', 'Film menunjukkan langkah terakhir. Tinggi cairan hanya ilustrasi. Jangan memanaskan alkohol di rumah. Timbangan menunjukkan massa semua isi wadah. Zat yang larut tidak terlihat, tetapi bisa ditimbang.'),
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
