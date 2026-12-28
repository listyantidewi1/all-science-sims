import { glass, linear, oval } from '../../../lib/apparatus.js';
import { bead, liquid, steel, vessel } from '../bench.js';
import { electrolyse } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const METAL = { Cu: L('Copper sulfate, Cu²⁺', 'Tembaga sulfat, Cu²⁺'), Ag: L('Silver nitrate, Ag⁺', 'Perak nitrat, Ag⁺'), x: L('Unknown metal ion X', 'Ion logam X yang belum dikenal') };
const FACE = { Cu: '#c97742', Ag: '#dfe6ee', x: '#a7b4c4' }, BATH = { Cu: 'rgba(40,140,240,.4)', Ag: 'rgba(170,200,230,.18)', x: 'rgba(170,200,230,.18)' };

function tube(g,x,tip,volume,current,r,positive) {
  const {ctx,w,h,line,dot,box,label}=g;
  const radius=Math.min(52,w*.083), zero=90, scale=(tip-zero)/250;
  const Y=ml=>zero+scale*ml, level=Y(volume), right=x+radius;
  const colour=positive?rose:blue;
  const body=new Path2D(`M${x-radius} ${tip} V${zero} H${right} V${tip}`);
  // Both tubes use the same linear mL scale, increasing down from the seal.
  box(x-radius,zero,2*radius,tip-zero,'#0a2139',0);
  box(x-radius,level,2*radius,tip-level,'#245886',0);
  if(volume>0) {
    box(x-radius,zero,2*radius,level-zero,'#d3f4ff32',0);
    line([[x-radius,level],[right,level]],'#d5f7ff',2);
  }
  if(r.time>0 && !r.done) {
    const count=Math.ceil(current*6)*(positive?1:2);
    for(let i=0;i<count;i++) {
      const phase=(i/count+r.time/60*1.05)%1;
      const u=x+Math.cos(i*4+phase*8)*radius*.43;
      const y=tip-(tip-level-6)*phase;
      dot(u,y,3.4,'#afe9ff33','#a6daff',1.2);
      dot(u-1,y-1,1.1,'white');
    }
  }
  glass(ctx,body,x,radius);
  line([[x-radius+5,zero+6],[x-radius+5,tip-5]],'#f7ffff66',2);
  for(let ml=0;ml<=250;ml+=25) {
    const y=Y(ml), major=ml%50===0;
    line([[right-(major?12:6),y],[right+2,y]],ink,1.4);
    if(major) {
      box(right+4,y-8,26,16,'#0b2037',3);
      label(String(ml),right+7,y,ink,'left',12);
    }
  }
  label(fmt(volume,1)+' mL',x,zero-19,colour,'center',15);
  const bottom=h-52;
  box(x-7,tip+3,14,bottom-tip-2,steel(ctx,x-7,14),3);
  label(positive?'+':'−',x-23,tip+21,colour,'center',21);
}

function plating(g,x,other,top,bottom,s,r) {
  const {ctx,w,box,label,line}=g, width=Math.min(55,w*.10);
  const end=bottom-23;
  const layer=r.mass?1+Math.sqrt(r.mass)*7:0;
  const paint=FACE[s.metal];
  for(const u of [x,other]) {
    const l=u-width/2;
    box(l,top-37,width,end-top+37,u===x?steel(ctx,l,width):
      linear(ctx,l,width,['#181e2b','#465368','#202633']),4);
    box(u-10,top-45,20,16,'#8898a9',4);
    g.dot(u,top-57,11,'#081427',u===x?blue:rose,1.5);
    label(u===x?'−':'+',u,top-57,u===x?blue:rose,'center',18);
  }
  if(layer) {
    const left=x-width/2-layer;
    box(left,top+1,width+2*layer,end-top+layer,paint,2);
    box(left,top+1,width+2*layer,end-top+layer,
      linear(ctx,left,width+2*layer,['#46342866','#ffffff60','#13274144']),2);
    line([[left+4,top+5],[left+4,end]],'#ffffffaa',2);
  }
  if(r.time>0&&!r.done) {
    const start=other-width/2-14, finish=x+width/2+layer+12;
    for(let i=0;i<7;i++) {
      const f=(i*.618+r.time/60*.55)%1;
      bead(g,start+(finish-start)*f,top+(end-top)*(.14+i*.12),10,paint,
        s.metal==='Ag'?'+':'2+',12);
    }
  }
  label(T('Weighed plate','Pelat ditimbang'),x,bottom+22,ink,'center',14);
  label(T('Graphite','Grafit'),other,bottom+22,ink,'center',14);
  box(w/2-83,67,166,26,'#081427',6);
  label(r.done?'+'+fmt(r.mass,3)+' g':T('Coating enlarged','Lapisan diperbesar'),w/2,80,mint,'center',14);
}

function draw(g,s,r) {
  const {w,h,ctx,line,box,label,dot}=g;
  const gas=s.part==='gas', mid=w/2, b=h-52;
  const x=w*(gas ? .285 : .245), other=w-x, surface=gas?h*.55:h*.46;
  const test=gas&&r.done&&s.test==='splint';
  const current=fmt(s.current,1)+' A';
  const clock=fmt(r.time/60,1)+T(' min',' menit');
  for(const side of [-1,1]) {
    const u=side<0?x:other, edge=mid+side*w*.46;
    const wire=gas?[[mid,30],[edge,30],[edge,b+16],[u,b+16],[u,b-5]]:
      [[mid,30],[u,30],[u,surface-33]];
    line(wire,'#061020',7);
    line(wire,side<0?blue:rose,3);
  }
  box(mid-93,9,186,43,steel(ctx,mid-93,186),9);
  box(mid-70,14,140,33,'#072731',6);
  label(current+'   '+clock,mid,31,mint,'center',14);
  for(const side of [-1,1]) {
    dot(mid+side*81,30,10,'#142536');
    label(side<0?'−':'+',mid+side*81,30,side<0?blue:rose);
  }
  vessel(g,mid,w*.39,surface-21,b,(l,e)=>{
    liquid(g,l,e,surface,b,gas?'#25527b':BATH[s.metal]);
    if(!gas) plating(g,x,other,surface,b,s,r);
  });
  if(gas) {
    tube(g,x,b-48,r.minus,s.current,r,false);
    tube(g,other,b-48,r.plus,s.current,r,true);
    const minus=test?T('Pop!','Letupan!'):T('Cathode','Katode');
    const plus=test?T('Brighter flame','Nyala lebih terang'):T('Anode','Anode');
    label(minus,x,h-14,blue,'center',14);
    label(plus,other,h-14,rose,'center',14);
  }
}

export function mount(root) {
  const only = (part) => ({ visible: (s) => s.part === part }), metal = (s) => T(METAL[s.metal].en, METAL[s.metal].id);
  return experiment(root, {
    id: 'electrolysis', model: electrolyse, draw,
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { gas: L('Split water', 'Uraikan air'), metal: L('Coat a plate with metal', 'Lapisi pelat dengan logam') }),
      { ...choice('metal', L('Solution', 'Larutan'), METAL), ...only('metal') },
      range('current', L('Current (A)', 'Arus (A)'), 0.1, 1, 0.1, 0.5, 'A'), range('minutes', L('Time (min)', 'Waktu (menit)'), 5, 30, 5, 10),
      { ...choice('test', L('Test the gases', 'Uji gasnya'), { no: L('Not yet', 'Belum'), splint: L('Hold a burning stick to each tube', 'Dekatkan lidi menyala ke tiap tabung') }), ...only('gas') },
    ].map((f) => f.key === 'current' ? { ...f, format: (v) => fmt(v, 1) + ' A' } : f),
    timeline: { seconds: 8, initial: 0, keep: ['test'] },
    describe: (s, r) => [[T('After ', 'Setelah ') + fmt(r.time / 60, 1) + T(' min at ', ' menit pada ') + fmt(s.current, 1) + ' A', ink],
      ...(s.part === 'metal' ? [[metal(s), faint], [r.done ? T('The plate has gained ', 'Massa pelat bertambah ') + fmt(r.mass, 3) + ' g' : T('Play the film to the end', 'Putar film sampai selesai'), r.done ? mint : faint]]
        : [[T('Tube at −: ', 'Tabung di −: ') + fmt(r.minus, 1) + ' mL', blue], [T('Tube at +: ', 'Tabung di +: ') + fmt(r.plus, 1) + ' mL', rose],
          ...(s.test === 'splint' ? [[r.done ? T('At −: a pop. At +: the flame grows bright.', 'Di −: bunyi letup. Di +: nyala membesar terang.') : T('Play the film to the end', 'Putar film sampai selesai'), r.done ? mint : faint]] : [])])],
    note: (s) => s.part === 'gas' ? L('A little sodium sulfate lets the water conduct; it is not used up. One mole of electrons carries 96,485 C. One mole of any gas fills 22.4 L; the volumes are given for 0 °C and 1 atm. The film runs faster than real time.', 'Sedikit natrium sulfat membuat air menghantarkan listrik; zat ini tidak habis. Satu mol elektron membawa 96.485 C. Satu mol gas apa pun mengisi 22,4 L; volumenya diberikan untuk 0 °C dan 1 atm. Film berjalan lebih cepat dari waktu sebenarnya.')
      : s.metal === 'x' ? L('One mole of electrons carries 96,485 C. X is one of these (molar mass in g/mol): nickel Ni²⁺ 58.7, tin Sn²⁺ 118.7, lead Pb²⁺ 207.2.', 'Satu mol elektron membawa 96.485 C. X adalah salah satu dari ini (massa molar dalam g/mol): nikel Ni²⁺ 58,7; timah Sn²⁺ 118,7; timbal Pb²⁺ 207,2.')
        : L('One mole of electrons carries 96,485 C. Molar masses in g/mol: copper 63.5, silver 107.9. Here every electron deposits metal; in a real cell a few are lost to other reactions. The coating is drawn far too thick.', 'Satu mol elektron membawa 96.485 C. Massa molar dalam g/mol: tembaga 63,5; perak 107,9. Di sini setiap elektron mengendapkan logam; pada sel sungguhan sebagian kecil terpakai untuk reaksi lain. Lapisannya digambar jauh terlalu tebal.'),
    lab: {
      title: L('What do electrons make?', 'Apa yang dihasilkan elektron?'),
      predict: L('Water is H₂O. The current makes a gas at each pole. Will the two tubes fill equally fast? If not, which one is faster?', 'Air adalah H₂O. Arus menghasilkan gas di tiap kutub. Apakah kedua tabung terisi sama cepat? Jika tidak, mana yang lebih cepat?'),
      procedure: [
        L('Split water with 0.5 A for 10 minutes. Play the film to the end and record. Which gas is in which tube? Use the burning stick.', 'Uraikan air dengan 0,5 A selama 10 menit. Putar film sampai selesai dan catat. Gas apa di tabung mana? Gunakan lidi menyala.'),
        L('Then 0.5 A for 20 minutes, and 1 A for 10 minutes. What do these two have in common?', 'Lalu 0,5 A selama 20 menit, dan 1 A selama 10 menit. Apa persamaan keduanya?'),
        L('Charge = current × time in seconds. How many moles of electrons made how many moles of gas at the − pole? And at the + pole?', 'Muatan = arus × waktu dalam detik. Berapa mol elektron menghasilkan berapa mol gas di kutub −? Dan di kutub +?'),
        L('Coat the plate with copper and then with silver, 1 A for 30 minutes each. How many electrons does each atom need?', 'Lapisi pelat dengan tembaga lalu perak, masing-masing 1 A selama 30 menit. Berapa elektron yang diperlukan tiap atom?'),
        L('Do the same with X and find out which metal it is.', 'Lakukan hal yang sama dengan X dan cari tahu logam apa itu.'),
      ],
      columns: [{ ...column('what', L('Cell', 'Sel')), format: String }, column('I', L('Current (A)', 'Arus (A)'), 1), column('t', L('Time (min)', 'Waktu (menit)'), 0), column('minus', L('Gas at − (mL)', 'Gas di − (mL)'), 1), column('plus', L('Gas at + (mL)', 'Gas di + (mL)'), 1), column('mass', L('Metal (g)', 'Logam (g)'), 3)],
      graph: { x: 't', y: 'minus' },
      measure: (s, r) => !r.done ? null : { what: s.part === 'gas' ? T('Water', 'Air') : s.metal === 'x' ? 'X' : s.metal, I: s.current, t: s.minutes, minus: s.part === 'gas' ? r.minus : null, plus: s.part === 'gas' ? r.plus : null, mass: s.part === 'metal' ? r.mass : null },
      conclude: L('What decides how much gas or metal you get? Why is there twice as much of one gas as of the other?', 'Apa yang menentukan banyaknya gas atau logam yang kamu dapat? Mengapa gas yang satu dua kali lebih banyak daripada yang lain?'),
    },
  });
}
