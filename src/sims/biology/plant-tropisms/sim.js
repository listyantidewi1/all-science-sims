import { oval, linear } from '../apparatus.js';
import { lamp, block, turned } from './model.js';
import { experiment, L, T, fmt, range, choice, column, gold, mint, rose, ink, faint } from '../../../lib/experiment.js';

const say = (v) => T(v.en, v.id), none = '–', one = (v) => fmt(v, 1), is = (part) => (s) => s.part === part, RAD = Math.PI / 180;
const TIPS = {
  whole: L('nothing done', 'tidak diapa-apakan'), cut: L('tip cut off', 'ujung dipotong'), cap: L('dark cap on the tip', 'tudung gelap di ujung'), sleeve: L('dark sleeve below the tip', 'selubung gelap di bawah ujung'),
  jelly: L('tip cut, jelly under it', 'ujung dipotong, diberi agar di bawahnya'), shade: L('plate in the shaded half', 'pelat di separuh sisi teduh'), lit: L('plate in the lit half', 'pelat di separuh sisi terang'),
};
const LAMPS = { side: L('lamp on the right', 'lampu di kanan'), none: L('dark', 'gelap') };
const JELLIES = { known: L('auxin that you choose', 'auksin yang kamu pilih'), dark: L('from half a tip in the dark', 'dari separuh ujung di tempat gelap'), shaded: L('from the shaded half of a tip', 'dari separuh ujung yang teduh'), lit: L('from the lit half of a tip', 'dari separuh ujung yang terang') };
const PLANTS = { whole: L('nothing done', 'tidak diapa-apakan'), shoot: L('shoot tip cut off', 'ujung batang dipotong'), root: L('root cap taken off', 'tudung akar dilepas'), spin: L('turned slowly all the time', 'diputar pelan terus-menerus') };
const GREEN = '#5fcf86', ROOT = '#e7d3b1';

// Bend along the growth zone. The final straight section is parallel to the pointer.
function organ(d, x, y, start, angle, length, width, root=false) {
  const points = [[x,y]];
  for(let i=1;i<=40;i++) {
    const u = Math.max(0,Math.min(1,(i/40-.25)/.55));
    const a = start+angle*RAD*u*u*(3-2*u);
    x+=length*Math.cos(a)/40; y+=length*Math.sin(a)/40;
    points.push([x,y]);
  }
  const palette=root?['#a97b49','#dcc394','#ffeece']:['#296342','#77bd56','#c0ea7c'];
  const {ctx:c,line}=d;
  c.save(); c.lineCap='butt';
  line(points,palette[0],width);
  line(points,palette[1],width*.8);
  line(points.map(([x,y])=>[x-width*.14,y]),palette[2],width*.18);
  c.restore();
  if(root) {
    for(let i=6;i<28;i+=2) {
      const [u,v]=points[i];
      for(const k of [-1,1]) line([[u,v],[u+4,v+k*(9+3*Math.sin(i))]],'#edd9aa9c',1.2);
    }
  }
  return { x,y,angle:start+angle*RAD };
}

function tip(d,end,width,kind) {
  const {ctx:c,box,line}=d, r=width/2;
  c.save(); c.translate(end.x,end.y); c.rotate(end.angle+Math.PI/2);
  if(kind==='cut'||kind==='block') {
    oval(c,0,0,r,2.6,'#edf6b6','#67994b');
    if(kind==='block') box(-r,-width*.74,r,width*.74,gold,2);
  } else {
    c.fillStyle=linear(c,-r,width,['#3e894b','#cbeb74','#69ad4e']);
    c.beginPath(); c.moveTo(-r,1); c.quadraticCurveTo(-r,-r,1,-r*1.6);
    c.quadraticCurveTo(r,-r,r,1); c.fill();
    line([[0,-r],[r*.15,r],[0,3*r]],'#436531a1',1.2);
    if(kind==='sleeve'||kind==='cap') {
      const y=kind==='cap'?-2*r:1.1*r;
      box(-r-4,y,width+8,3.1*r,'#cadae4',5);
      box(-r-2,y+2,width+4,3.1*r-4,linear(c,-r,width,['#060912','#304055','#050714']),4);
    }
    if(kind==='jelly') box(-r,r,width,7,gold,1);
    if(kind==='shade'||kind==='lit') box(kind==='shade'?-r-8:0,r,r+8,5,'#f7faff',1);
  }
  c.restore();
}

function draw(d,s,r) {
  const {ctx:c,w,h,line,arrow,dot,box,label}=d;
  const size=Math.min(w*.85,h*.94);
  if(s.part==='turn') {
    const x=w/2,y=h*.52,spin=s.plant==='spin';
    if(spin) dot(x,y,size*.45,'#112f42','#426078',2);
    c.save(); c.translate(x,y);
    if(spin) c.rotate(r.t*2*Math.PI);
    line([[-size*.42,0],[size*.42,0]],faint,1,[4,5]);
    const top=organ(d,0,0,0,-r.shoot,size*(.3+.018*r.grown),15);
    tip(d,top,15,s.plant==='shoot'?'cut':'whole');
    const root=organ(d,0,0,Math.PI,r.root,size*(.28+.018*r.rootGrown),10,true);
    if(s.plant!=='root') oval(c,root.x,root.y,9,5,'#dab279','#f6d998',root.angle);
    oval(c,0,0,21,13,linear(c,-20,40,['#936336','#e1ad60','#885732']),'#ffda8c',-.45);
    line([[-13,5],[-3,2],[9,-5]],'#926232',2);
    c.restore();
    arrow(24,24,24,76,faint,3);
    label(T('gravity','gravitasi'),37,38,ink,'left',13);
    if(spin) label(T('one turn in an hour','satu putaran tiap jam'),x,h-16,faint,'center',13);
    else {
      label(T('shoot','batang'),w*.79,y+34,GREEN,'center',15);
      label(T('root','akar'),w*.21,y-34,ROOT,'center',15);
    }
    return;
  }

  const lamp=s.part==='lamp', on=lamp&&s.light==='side';
  const ground=h-37, x=w*.38, width=Math.min(w*.073,34);
  const length=h*(lamp ? .46+.035*r.grown : .51);
  if(lamp) {
    const a=w-31,b=h*.5;
    if(on) {
      const cone=linear(c,x-45,a-x+45,['#ffde7900','#ffe9902c','#ffdc7a72']);
      c.fillStyle=cone; c.beginPath(); c.moveTo(a,b-20); c.lineTo(x-45,h*.25);
      c.lineTo(x-45,ground); c.lineTo(a,b+20); c.fill();
    }
    line([[a+9,ground],[a+9,b]],'#8199a9',6);
    box(a-8,ground-7,36,7,'#bacee5',3);
    box(a-9,b-21,23,42,'#54829c',6);
    oval(c,a-10,b,7,21,on?'#fff6ab':'#364a5a','#b7cbde');
    if(on) for(const offset of [-22,0,22]) arrow(a-26,b+offset,a-54,b+offset,gold,2);
  } else {
    box(w-84,35,15,15,gold,2); label(T('jelly','agar'),w-60,43,ink,'left',13);
  }

  // The gauge is independent of length. Its needle follows the terminal tangent.
  const gaugeX=w*.23, pivot=h*.32, radius=Math.min(h*.22,w*.24);
  const polar=(a,l)=>[gaugeX+l*Math.sin(a*RAD),pivot-l*Math.cos(a*RAD)];
  line(Array.from({length:61},(_,a)=>polar(a,radius)),'#8faecb',1.5);
  for(let a=0;a<=60;a+=5) {
    line([polar(a,radius-(a%15?5:10)),polar(a,radius)],ink,1.5);
    if(a%30===0) label(a+'°',...polar(a,radius+18),ink,'center',13);
  }
  line([[gaugeX,pivot],polar(0,radius-10)],faint,1,[3,4]);
  arrow(gaugeX,pivot,...polar(r.bend,radius-3),gold,3);
  dot(gaugeX,pivot,5,gold);
  label(one(r.bend)+'°',gaugeX-12,pivot,gold,'right',15);
  const end=organ(d,x,ground,-Math.PI/2,r.bend,length,width);
  tip(d,end,width,lamp?s.tip:'block');
  box(0,ground,w,37,'#513725',0);
  for(let i=0;i<w/5;i++) oval(c,(i*77.6)%w,ground+4+(i*13.7)%32,3+i%4,2.5,['#906343','#795236','#443123'][i%3]);
  line([[0,ground],[w,ground]],'#ce9464',2);
}

export function mount(root) {
  return experiment(root, {
    id: 'plant-tropisms',
    fields: [
      choice('part', L('Experiment', 'Percobaan'), { lamp: L('a seedling and a lamp', 'kecambah dan lampu'), block: L('blocks of jelly with auxin', 'balok agar berisi auksin'), turn: L('a seedling laid flat', 'kecambah yang direbahkan') }),
      { ...choice('tip', L('Seedling', 'Kecambah'), TIPS), visible: is('lamp') }, { ...choice('light', L('Light', 'Cahaya'), LAMPS), visible: is('lamp') },
      { ...choice('jelly', L('Jelly', 'Agar'), JELLIES), visible: is('block') }, { ...range('dose', L('Auxin in the jelly (µg/L)', 'Auksin di dalam agar (µg/L)'), 0, 200, 5, 50), format: String, visible: (s) => s.part === 'block' && s.jelly === 'known' },
      { ...choice('plant', L('Seedling laid flat', 'Kecambah yang direbahkan'), PLANTS), visible: is('turn') },
    ],
    timeline: { seconds: 10, initial: 0, keep: ['tip', 'light', 'jelly', 'dose', 'plant'], label: L('Time', 'Waktu'), visible: (s) => s.part !== 'block' },
    model: (s, f) => ({ lamp, block, turn: turned })[s.part](s, f),
    draw,
    describe: (s, r) => [[T('Time: ', 'Waktu: ') + one(r.t) + T(' h', ' jam'), ink], ...(s.part === 'turn'
      ? [[T('Shoot: ', 'Batang: ') + one(r.shoot) + T('° upwards', '° ke atas'), GREEN], [T('Root: ', 'Akar: ') + one(-r.root) + T('° downwards', '° ke bawah'), ROOT], [T('Grown: shoot ', 'Bertambah: batang ') + one(r.grown) + T(' mm, root ', ' mm, akar ') + one(r.rootGrown) + ' mm', mint]]
      : [[T('Bend: ', 'Bengkok: ') + one(r.bend) + '°', gold], [s.part === 'lamp' ? T('Grown: ', 'Bertambah: ') + one(r.grown) + ' mm' : T('Auxin in the jelly: ', 'Auksin di dalam agar: ') + (r.known ? s.dose + ' µg/L' : '?'), mint]])],
    note: (s) => ({
      lamp: L('Young grass seedlings, seen from the side. The film lasts three hours. The plate is thin mica: nothing can pass through it. Jelly lets dissolved substances through.', 'Kecambah rumput muda dilihat dari samping. Film berlangsung tiga jam. Pelatnya mika tipis: tidak ada yang dapat menembusnya. Agar dapat dilewati zat terlarut.'),
      block: L('The tip of the seedling is cut off and a block of jelly is put on the left half. The angle is read after 90 minutes in the dark. Other blocks first stood under half a tip for a while.', 'Ujung kecambah dipotong lalu balok agar diletakkan di separuh kiri. Sudutnya dibaca setelah 90 menit di tempat gelap. Balok lain sebelumnya diletakkan di bawah separuh ujung selama beberapa waktu.'),
      turn: L('A seedling with a shoot and a root is laid flat in the dark. The film lasts six hours.', 'Kecambah dengan batang dan akar direbahkan di tempat gelap. Film berlangsung enam jam.'),
    })[s.part],
    lab: {
      title: L('How a plant finds its direction', 'Cara tumbuhan menemukan arahnya'),
      predict: L('A seedling is lit from the right, but its tip wears a dark cap. The rest of it is in the light. Will it bend?', 'Kecambah disinari dari kanan, tetapi ujungnya memakai tudung gelap. Bagian lainnya terkena cahaya. Apakah kecambah itu membengkok?'),
      procedure: [
        L('Lamp on the right, time 100%: record every seedling. Which part feels the light? Which part bends?', 'Lampu di kanan, waktu 100%: catat setiap kecambah. Bagian mana yang merasakan cahaya? Bagian mana yang membengkok?'),
        L('Compare the jelly and the two plates. What travels down from the tip, and on which side?', 'Bandingkan agar dan kedua pelat. Apa yang turun dari ujung, dan di sisi mana?'),
        L('Blocks of jelly: record 0, 25, 50, 75 and 100 µg/L of auxin, then 150 and 200. How far is the graph straight?', 'Balok agar: catat auksin 0, 25, 50, 75, dan 100 µg/L, lalu 150 dan 200. Sampai mana grafiknya lurus?'),
        L('Record the three blocks that stood under half a tip. Find the auxin in each from your graph.', 'Catat ketiga balok yang diletakkan di bawah separuh ujung. Tentukan auksin di masing-masing dari grafikmu.'),
        L('Add the auxin of the shaded and the lit half and compare it with two dark halves. Was new auxin made, or did it move?', 'Jumlahkan auksin separuh teduh dan separuh terang, lalu bandingkan dengan dua paruh di tempat gelap. Apakah auksin baru dibuat, atau auksinnya berpindah?'),
        L('A seedling laid flat: record all four at 50 and 100%. Which part of the root feels gravity? What does the slow turning show?', 'Kecambah yang direbahkan: catat keempatnya pada 50 dan 100%. Bagian akar mana yang merasakan gravitasi? Apa yang ditunjukkan oleh putaran pelan?'),
      ],
      columns: [['what', L('Seedling or block', 'Kecambah atau balok')], ['light', L('Light', 'Cahaya')], ['time', L('Time (h)', 'Waktu (jam)'), one], ['dose', L('Auxin (µg/L)', 'Auksin (µg/L)')], ['bend', L('Bend of the shoot (°)', 'Bengkok batang (°)'), one], ['root', L('Root, downwards (°)', 'Akar, ke bawah (°)'), one], ['grown', L('Shoot grown (mm)', 'Batang bertambah (mm)'), one]].map(([key, name, show = String]) => ({ ...column(key, name), format: (v) => (typeof v === 'number' ? show(v) : v) })),
      graph: { x: 'dose', y: 'bend' },
      measure: (s, r) => (s.part === 'lamp' ? { what: say(TIPS[s.tip]), light: say(LAMPS[s.light]), time: r.t, dose: none, bend: r.bend, root: none, grown: r.grown }
        : s.part === 'block' ? { what: say(JELLIES[s.jelly]), light: say(LAMPS.none), time: r.t, dose: r.known ? s.dose : '?', bend: r.bend, root: none, grown: none }
          : { what: say(PLANTS[s.plant]), light: say(LAMPS.none), time: r.t, dose: none, bend: r.shoot, root: -r.root, grown: r.grown }),
      conclude: L('Explain with your numbers how light on one side makes a shoot bend, and why the same substance bends a root the other way.', 'Jelaskan dengan angkamu bagaimana cahaya dari satu sisi membengkokkan batang, dan mengapa zat yang sama membengkokkan akar ke arah sebaliknya.'),
    },
  });
}
