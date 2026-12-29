import { bead, tester } from '../bench.js';
import { test, SOLUTIONS, STRENGTHS, VOLTS } from './model.js';
import { experiment, L, T, fmt, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAME = {
  nacl: L('Table salt, NaCl', 'Garam dapur, NaCl'), hcl: L('Hydrochloric acid, HCl', 'Asam klorida, HCl'), naoh: L('Sodium hydroxide, NaOH', 'Natrium hidroksida, NaOH'), acetic: L('Acetic acid, CH₃COOH', 'Asam asetat, CH₃COOH'), ammonia: L('Ammonia, NH₃', 'Amonia, NH₃'),
  sugar: L('Sugar, C₁₂H₂₂O₁₁', 'Gula, C₁₂H₂₂O₁₁'), ethanol: L('Alcohol, C₂H₅OH', 'Alkohol, C₂H₅OH'), pure: L('Pure water', 'Air murni'), tap: L('Drinking water from the tap', 'Air minum dari keran'), x: L('Acid X, label lost', 'Asam X, labelnya hilang'),
};
const UNITS = 80, water = (s) => s.solution === 'pure' || s.solution === 'tap';
const reading = (v) => fmt(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 0.1 ? 2 : 5);
const lamp = (r) => r.light === 0 ? T('dark', 'gelap') : r.light < 0.55 ? T('dim', 'redup') : T('bright', 'terang');

function insetLabel(s,r) {
  if(s.solution==='x') return T('Unknown acid','Asam tak dikenal');
  if(s.solution==='pure') return T('Trace ions below this scale','Ion terlalu sedikit untuk terlihat');
  if(s.solution==='tap') return T('Example ions','Contoh ion')+' · Ca²⁺, HCO₃⁻';
  const q=SOLUTIONS[s.solution];
  if(!q.ions) return q.whole+' · '+T('neutral','netral');
  return q.ions.join('  /  ')+'   ·   '+fmt(r.split*100,2)+'% '+T('as ions','berupa ion');
}

function particles(g,p,s,r,t) {
  const {x,y,w,h}=p, {label,dot}=g;
  const cx=x+w/2;
  label(insetLabel(s,r),cx,y+17,ink,'center',14);
  if(s.solution==='x'||s.solution==='pure') {
    label(s.solution==='x'?'?':'H₂O',cx,y+h*.57,blue,'center',30);
    return;
  }
  const tap=s.solution==='tap';
  const split=Math.round(r.split*UNITS);
  // One neutral unit gives two ions. An illustrative tap-water group is
  // Ca²⁺ with TWO bicarbonates. Counts are normalized, not particles per mL.
  const count=tap?12:UNITS+split;
  const cols=tap?4:Math.ceil(Math.sqrt(count*w/(h-38)));
  const rows=Math.ceil(count/cols), dx=(w-14)/cols, dy=(h-36)/rows;
  const radius=tap?11:Math.min(9,dx*.37,dy*.37);
  for(let i=0;i<count;i++) {
    const sign=tap?(i%3===0?2:-1):i>=2*split?0:i%2?-1:1;
    // Scatter the ion pairs among the neutral particles without overlap.
    const slot=(i*197)%count;
    const drift=Math.sin(t*3)*Math.sign(sign)*dx*.075;
    const u=x+7+(slot%cols+.5)*dx+drift+Math.sin(t+i*11)*dx*.05;
    const v=y+30+(Math.floor(slot/cols)+.5)*dy+Math.sin(t*1.5+i*7)*dy*.105;
    if(sign) {
      dot(u,v,radius,sign>0?rose:mint);
      label(sign===2?'2+':sign>0?'+':'−',u,v,'#0c1d35','center',tap?12:11);
    } else bead(g,u,v,radius*.88,gold);
  }
}

function draw(g,s,r,t) {
  tester(g,s.view==='inside',{
    reading:reading(r.mA)+' mA', light:r.light, state:'liquid', colour:'#3478b0',
    status:VOLTS+' V ∿  ·  '+lamp(r),
  },p=>particles(g,p,s,r,t));
}

export function mount(root) {
  const name = (s) => T(NAME[s.solution].en, NAME[s.solution].id);
  return experiment(root, {
    id: 'electrolyte-conductivity', model: test, draw,
    live:s=>s.view==='inside' && !['x','pure'].includes(s.solution),
    fields: [
      choice('solution', L('In the beaker', 'Di dalam gelas'), NAME),
      { key: 'c', label: L('Concentration', 'Konsentrasi'), value: '0.1', options: STRENGTHS.map((value) => ({ value, label: L(value + ' mol/L', value.replace('.', ',') + ' mol/L') })), visible: (s) => !water(s) },
      choice('view', L('Picture', 'Gambar'), { meter: L('Only the test', 'Alat ujinya saja'), inside: L('Show the dissolved particles', 'Tampilkan partikel terlarut') }),
    ],
    describe: (s, r) => [[name(s) + (water(s) ? '' : ', ' + fmt(Number(s.c), 3) + ' mol/L'), ink], [T('Current: ', 'Arus: ') + reading(r.mA) + ' mA', mint], [T('Lamp: ', 'Lampu: ') + lamp(r), gold], ...(s.view==='inside'?[[insetLabel(s,r),blue]]:[])],
    note: (s) => s.view !== 'inside' ? L('Two plates of 1 cm² stand 1 cm apart. The tester uses 3 V alternating voltage, so nothing is deposited on the plates. The lamp is an LED and lights from about 0.1 mA. 25 °C.', 'Dua pelat 1 cm² berjarak 1 cm. Alat uji memakai tegangan bolak-balik 3 V, jadi tidak ada endapan di pelat. Lampunya LED dan menyala mulai sekitar 0,1 mA. 25 °C.')
      : s.solution === 'x' ? L('You cannot see inside X. Compare its currents with those of hydrochloric acid.', 'Kamu tidak bisa melihat isi X. Bandingkan arusnya dengan arus asam klorida.')
      : s.solution === 'pure' ? L('Pure water has very few ions. They carry a tiny current even when the lamp stays dark.', 'Air murni mengandung sangat sedikit ion. Ion tetap menghantarkan arus yang sangat kecil meski lampu gelap.')
      : s.solution === 'tap' ? L('Tap water contains small amounts of dissolved minerals, such as Ca²⁺ and HCO₃⁻.', 'Air keran mengandung sedikit mineral terlarut, misalnya Ca²⁺ dan HCO₃⁻.')
      : { en: `The picture always shows ${UNITS} dissolved units, whatever the concentration. Yellow dots represent neutral molecules. Counts are rounded.${SOLUTIONS[s.solution].ions ? ` Pink: ${SOLUTIONS[s.solution].ions[0]}, green: ${SOLUTIONS[s.solution].ions[1]}.` : ''} Water is not drawn.`, id: `Gambar selalu menunjukkan ${UNITS} satuan terlarut, berapa pun konsentrasinya. Titik kuning menunjukkan molekul netral. Jumlahnya dibulatkan.${SOLUTIONS[s.solution].ions ? ` Merah muda: ${SOLUTIONS[s.solution].ions[0]}, hijau: ${SOLUTIONS[s.solution].ions[1]}.` : ''} Air tidak digambar.` },
    lab: {
      title: L('Which solutions carry a current?', 'Larutan mana yang menghantarkan arus?'),
      predict: L('Salt, sugar, alcohol, vinegar acid and hydrochloric acid all dissolve in water. With which of them will the lamp light, and with which most brightly?', 'Garam, gula, alkohol, asam cuka, dan asam klorida semuanya larut dalam air. Dengan yang mana lampunya menyala, dan dengan yang mana paling terang?'),
      procedure: [
        L('Pure water and tap water first. Then test all the named solutions at 0.100 mol/L. Sort them into three groups.', 'Air murni dan air keran dulu. Lalu uji semua larutan yang diberi nama pada 0,100 mol/L. Kelompokkan menjadi tiga.'),
        L('Now show the dissolved particles. What do the solutions in each group have in common?', 'Sekarang tampilkan partikel terlarutnya. Apa persamaan larutan dalam setiap kelompok?'),
        L('Table salt at 0.001, 0.010, 0.100 and 1.000 mol/L. How does the current change with every step of ten?', 'Garam dapur pada 0,001; 0,010; 0,100; dan 1,000 mol/L. Bagaimana arus berubah pada setiap langkah sepuluh kali?'),
        L('The same with acetic acid. How does its current change? Look at the share of split molecules.', 'Lakukan hal yang sama dengan asam asetat. Bagaimana arusnya berubah? Lihat bagian molekul yang terurai.'),
        L('Acid X: measure at 0.010 mol/L and compare with hydrochloric acid at 0.010 mol/L. Is X strong or weak, and roughly what share of its molecules is split?', 'Asam X: ukur pada 0,010 mol/L dan bandingkan dengan asam klorida 0,010 mol/L. Apakah X kuat atau lemah, dan kira-kira berapa bagian molekulnya yang terurai?'),
      ],
      columns: [{ ...column('what', L('In the beaker', 'Di gelas')), format: String }, column('c', L('Concentration (mol/L)', 'Konsentrasi (mol/L)'), 3), { ...column('mA', L('Current (mA)', 'Arus (mA)')), format: reading }, { ...column('lamp', L('Lamp', 'Lampu')), format: String }],
      graph: { x: 'c', y: 'mA' },
      measure: (s, r) => ({ what: name(s), c: water(s) ? null : Number(s.c), mA: r.mA, lamp: lamp(r) }),
      conclude: L('What must be in a liquid for it to carry a current? What is the difference between a weak acid and a dilute acid?', 'Apa yang harus ada dalam cairan agar bisa menghantarkan arus? Apa bedanya asam lemah dan asam encer?'),
    },
  });
}
