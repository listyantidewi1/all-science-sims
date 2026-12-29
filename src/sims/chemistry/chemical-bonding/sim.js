import { bead, tester } from '../bench.js';
import { probe, EN, SAMPLES } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const NAMES = {
  nacl: L('sodium chloride, NaCl', 'natrium klorida, NaCl'), copper: L('copper, Cu', 'tembaga, Cu'), water: L('water, H₂O', 'air, H₂O'), mgo: L('magnesium oxide, MgO', 'magnesium oksida, MgO'), lif: L('lithium fluoride, LiF', 'litium fluorida, LiF'),
  sodium: L('sodium, Na', 'natrium, Na'), aluminium: L('aluminium, Al', 'aluminium, Al'), chlorine: L('chlorine, Cl₂', 'klorin, Cl₂'), hcl: L('hydrogen chloride, HCl', 'hidrogen klorida, HCl'), hf: L('hydrogen fluoride, HF', 'hidrogen fluorida, HF'),
  alcl3: L('aluminium chloride, AlCl₃', 'aluminium klorida, AlCl₃'), quartz: L('quartz, SiO₂', 'kuarsa, SiO₂'), x: L('X, a white powder', 'X, serbuk putih'), y: L('Y, silvery lumps', 'Y, bongkahan keperakan'),
};
const STATE = { solid: L('solid', 'padat'), liquid: L('liquid', 'cair'), gas: L('gas', 'gas') };
const say = (v) => T(v.en, v.id), known = (s) => !!SAMPLES[s.sample].a;
const showInside = s => s.view==='particles' && known(s);
const mixed = r => r.kind==='between'||(r.kind==='network' && r.state==='gas');

function caption(r) {
  if(mixed(r)) return T('Complex structure','Struktur kompleks');
  if(r.state==='gas') return T('Gas particles','Partikel gas');
  if(r.kind==='network') return T('Network section','Bagian jaringan');
  if(r.kind==='metal') return T('Mobile electrons','Elektron bergerak');
  if(r.kind==='ions') return r.state==='solid'?T('Fixed ions','Ion terikat'):T('Mobile ions','Ion bergerak');
  return T('Molecules','Molekul');
}

function particles(g,r,p,t) {
  const {x,y,w,h}=p, {label,line,dot}=g;
  const cx=x+w/2, cy=y+h/2+12;
  label(r.formula+' · '+caption(r),cx,y+19,ink,'center',14);
  if(mixed(r)) {
    label(T('No simple diagram','Diagram sederhana'),cx,cy-10,faint,'center',14);
    label(T('fits this state.','kurang tepat di sini.'),cx,cy+11,faint,'center',14);
    return;
  }
  const gas=r.state==='gas', solid=r.state==='solid';
  if(r.kind==='network') {
    // A cut through a silica network. Four oxygen neighbours per shown Si.
    const d=Math.min(w/9,(h-55)/3.2);
    for(let i=-1;i<=1;i++) {
      const u=cx+2*i*d;
      for(const [a,b] of [[0,1],[0,-1],[1,0],[-1,0]]) {
        const v=cy+b*d;
        line([[u,cy],[u+a*d,v]],gold,2.5);
        bead(g,u+a*d,v,10,rose,'O');
      }
      bead(g,u,cy,13,mint,'Si');
    }
    return;
  }
  const molecular=r.kind==='molecules'||gas;
  const cols=molecular?(gas||r.formula==='H₂O'?3:4):6, rows=molecular?(h>260?3:1):(h>260?5:3);
  const dx=(w-12)/cols, dy=(h-39)/rows;
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++) {
    const k=i+j*cols, wave=Math.sin(t*3);
    const plus=(i+j+(solid?0:(i>>1)+Math.floor(j/2)))%2===0;
    const drift=solid?0:Math.cos(k*2.41+t*1.7);
    const offset=solid||molecular?0:Math.sin(k*1.67)*dx*.07;
    const u=x+6+dx*(i+.5)+drift*(gas?6:3)+offset;
    const v=y+34+dy*(j+.5)+(solid?0:Math.sin(k*3.73+t)*Math.min(10,dy*.09));
    if(r.kind==='ions'&&!gas) {
      const sign=(r.a==='Mg'?'²':'')+(plus?'⁺':'⁻');
      const shift=solid?0:(plus?1:-1)*wave*3;
      bead(g,u+shift,v,Math.min(plus?15:17,dy*.355,dx*.36),plus?rose:blue,(plus?r.a:r.b)+sign,11);
    } else if(r.kind==='metal') {
      const n=r.a==='Al'?3:1;
      bead(g,u,v,14,gas?ink:rose,r.a+(gas?'':n===3?'³⁺':'⁺'),11);
      if(!gas) for(let a=0;a<n;a++) {
        // Delocalized electrons oscillate between rows, independently of the cores.
        const fx=(i+(a+.5)/n+.8*wave+cols)%cols;
        dot(x+6+fx*dx,y+34+(j+.96)*dy,2.5,gold);
      }
    } else {
      // Each bond shows the shared pair. Water has a bent geometry.
      const water=r.formula==='H₂O', ionic=r.kind==='ions';
      const angle=(solid?0:k*2.1+drift*.28);
      const atom=(a,b,name)=>bead(g,a,b,name==='H'?10:13,
        ({H:ink,O:rose,Cl:mint,F:blue})[name]||blue,name,12);
      const gap=32;
      const ax=water?u:u-gap/2*Math.cos(angle), ay=water?v:v-gap/2*Math.sin(angle);
      for(const turn of water?[angle-.912,angle+.912]:[angle]) {
        const bx=ax+gap*Math.cos(turn), by=ay+gap*Math.sin(turn);
        line([[ax,ay],[bx,by]],faint,3);
        atom(bx,by,water?r.a:r.b);
        if(!ionic)for(const side of [-1,1])dot((ax+bx)/2+side*3*Math.sin(turn),(ay+by)/2-side*3*Math.cos(turn),2.2,gold);
      }
      atom(ax,ay,water?r.b:r.a);
    }
  }
}

function draw(g,s,r,t) {
  const light=r.conducts?1:0;
  tester(g,showInside(s),{
    reading:r.formula+'   '+fmt(s.temp,0)+' °C',state:r.state,colour:r.color,light,
    status:say(STATE[r.state])+' · '+(light?T('lamp on','lampu menyala'):T('lamp off','lampu mati')),
  },p=>particles(g,r,p,t));
}

export function mount(root) {
  return experiment(root, {
    id: 'chemical-bonding', model: probe, draw,
    live:s=>{
      if(!showInside(s)) return false;
      const r=probe(s);
      return !mixed(r) && r.kind!=='network' && (r.state!=='solid'||r.kind==='metal');
    },
    fields: [
      choice('sample', L('Substance', 'Zat'), NAMES),
      { ...range('temp', L('Temperature (°C)', 'Suhu (°C)'), -200, 3000, 10, 20), format: (v) => fmt(v, 0) },
      { ...choice('view', L('Show', 'Tampilkan'), { bench: L('the test only', 'hanya pengujian'), particles: L('also the particles', 'juga partikelnya') }), visible: known },
    ],
    describe: (s, r) => [
      ...(showInside(s)?[[caption(r),blue]]:[]),
      [r.a ? T('Electronegativity: ', 'Keelektronegatifan: ') + (r.a === r.b ? r.a + ' ' + fmt(EN[r.a]) : r.a + ' ' + fmt(EN[r.a]) + ', ' + r.b + ' ' + fmt(EN[r.b])) : T('Elements: unknown', 'Unsurnya: belum diketahui'), ink],
      [say(STATE[r.state]) + ', ' + (r.conducts ? T('the lamp is on', 'lampu menyala') : T('the lamp is off', 'lampu mati')), r.conducts ? gold : faint],
    ],
    note: L('The powered tester touches the sample. Its lamp indicates conduction in this simplified model. Electronegativity (Pauling) tells how strongly an atom pulls shared electrons. Yellow dots: electrons that are shared or free. Pressure 1 atm.', 'Alat uji bertegangan menyentuh sampel. Lampu menandakan hantaran listrik dalam model sederhana ini. Keelektronegatifan (Pauling) menyatakan seberapa kuat atom menarik elektron yang dipakai bersama. Titik kuning: elektron yang dipakai bersama atau bebas. Tekanan 1 atm.'),
    lab: {
      title: L('What holds a substance together?', 'Apa yang mengikat suatu zat?'),
      predict: L('Table salt and copper are both hard solids at room temperature. Which of them conducts as a solid? And which when molten?', 'Garam dapur dan tembaga sama-sama padatan keras pada suhu kamar. Mana yang menghantar saat padat? Dan mana saat meleleh?'),
      procedure: [
        L('Test the first three substances as a solid and as a liquid. Record each one.', 'Uji tiga zat pertama saat padat dan saat cair. Catat masing-masing.'),
        L('Test all other known substances in the same way. Make groups that behave alike, and give each group a name.', 'Uji semua zat lain yang dikenal dengan cara yang sama. Buat kelompok yang berperilaku sama, dan beri nama tiap kelompok.'),
        L('Now show the particles. Which kind of particle can carry the current in each group?', 'Sekarang tampilkan partikelnya. Partikel jenis apa yang membawa arus pada tiap kelompok?'),
        L('Compare ΔEN with your groups. Often you read “above 1.7 is ionic”. Which substance breaks this rule? And does AlCl₃ behave like a salt?', 'Bandingkan ΔEN dengan kelompokmu. Sering tertulis “di atas 1,7 berarti ionik”. Zat mana yang melanggar aturan ini? Dan apakah AlCl₃ berperilaku seperti garam?'),
        L('X and Y: find the melting point of each to the nearest 10 °C, test them, and decide which bonding they have.', 'X dan Y: cari titik leleh masing-masing dengan ketelitian 10 °C, uji, dan tentukan jenis ikatannya.'),
      ],
      columns: [{ ...column('name', L('Substance', 'Zat')), format: String }, { ...column('dEN', L('ΔEN', 'ΔEN')), format: (v) => typeof v === 'number' ? fmt(v) : v }, { ...column('temp', L('T (°C)', 'T (°C)')), format: (v) => fmt(v, 0) }, { ...column('state', L('State', 'Wujud')), format: String }, { ...column('lamp', L('Lamp', 'Lampu')), format: String }],
      graph: false,
      measure: (s, r) => ({ name: r.formula, dEN: r.dEN ?? '?', temp: s.temp, state: say(STATE[r.state]), lamp: r.conducts ? T('on', 'menyala') : T('off', 'mati') }),
      conclude: L('Which two tests are enough to tell ions, metal and molecules apart? Why is ΔEN alone not enough?', 'Dua uji mana yang cukup untuk membedakan ion, logam, dan molekul? Mengapa ΔEN saja tidak cukup?'),
    },
  });
}
