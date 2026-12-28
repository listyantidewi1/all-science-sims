import { breathe, pull, exchange, PEOPLE, SECONDS } from './model.js';
import { experiment, L, T, fmt, range, choice, column, blue, gold, mint, rose, ink, faint, grid } from '../../../lib/experiment.js';

const PARTS = { jar: L('the bell jar model', 'model toples'), chest: L('a person at a spirometer', 'orang dengan spirometer'), sac: L('blood passing an air sac', 'darah yang melewati alveolus') };
const NAMES = { rest: L('resting', 'istirahat'), walking: L('walking', 'berjalan'), running: L('running', 'berlari'), x: L('patient X, in bed', 'pasien X, di tempat tidur') };
const say = (v) => T(v.en, v.id), whole = (v) => fmt(v, 0), signed = (v) => { const t = fmt(v, 1); return Number(v.toFixed(1)) > 0 ? '+' + t : t.replace('-', '−'); };

/** The jar with its two balloons. The sheet hangs down as far as it is pulled. */
const jarPlace = (w, h) => { const wide = w < 480 ? w * 0.56 : w * 0.4, x = w < 480 ? w * 0.06 : w * 0.14; return { x, wide, top: h * 0.2, bottom: h * 0.74, deep: h * 0.18, middle: x + wide / 2 }; };
function shine(ctx, x, y, radius, light, middle, dark) {
  const g = ctx.createRadialGradient(x,y,0,x,y,radius);
  g.addColorStop(0,light); g.addColorStop(.45,middle); g.addColorStop(1,dark);
  return g;
}

function jar({ ctx, w, h, line, arrow, dot, box, label }, s, r) {
  const { x, wide, top, bottom, deep, middle:m } = jarPlace(w,h);
  const low = bottom + deep * s.sheet / 40, closed = s.tube === 'closed';
  const fork = top + (bottom-top)*.22, arm = Math.min(wide*.225,h*.18), tie = top + (bottom-top)*.4;
  const radius = Math.min(wide*.19,h*.122) * (.63 + .37*r.entered/200);
  const wall = new Path2D();
  wall.moveTo(x,bottom); wall.lineTo(x,top+32);
  wall.quadraticCurveTo(x,top,x+35,top); wall.lineTo(x+wide-35,top);
  wall.quadraticCurveTo(x+wide,top,x+wide,top+32); wall.lineTo(x+wide,bottom);
  ctx.strokeStyle='#b7deef'; ctx.lineWidth=3; ctx.stroke(wall);
  wall.quadraticCurveTo(m,2*low-bottom,x,bottom);
  const glass = ctx.createLinearGradient(x,0,x+wide,0);
  for (const [at,color] of [[0,'#95eaff55'],[.08,'#7ddcff20'],[.5,'#7dbbff08'],[.94,'#68cbfa25'],[1,'#acf6ff55']]) glass.addColorStop(at,color);
  ctx.fillStyle=glass; ctx.fill(wall);
  line([[x+10,top+36],[x+10,bottom-23]],'#e4fbff55',4);
  line([[x+wide-10,top+55],[x+wide-10,top+100]],'#e4fbff66',3);
  box(m-22,top-8,44,20,'#91604c',5);
  box(m-24,top-10,48,6,'#dfa980',3);
  const mouth = top*.42;
  for(const [width,color] of [[15,'#c1ebfa'],[10,'#4d7293'],[5,'#132c45']]) {
    line([[m,mouth],[m,fork]],color,width);
    line([[m-arm,tie],[m-arm,tie-11],[m,fork],[m+arm,tie-11],[m+arm,tie]],color,width);
  }
  for(const side of [-1,1]) {
    ctx.save(); ctx.translate(m+side*arm,tie);
    const balloon = new Path2D();
    balloon.moveTo(-6,-5);
    balloon.bezierCurveTo(-7,8,-radius,6,-radius,radius*1.35);
    balloon.bezierCurveTo(-radius,radius*2.92,radius,radius*2.92,radius,radius*1.35);
    balloon.bezierCurveTo(radius,6,7,8,6,-5); balloon.closePath();
    ctx.fillStyle=shine(ctx,-.35*radius,radius*.8,1.8*radius,'#ffe4da','#f57685','#92234a');
    ctx.fill(balloon); ctx.strokeStyle='#ffb3ad'; ctx.lineWidth=1; ctx.stroke(balloon);
    box(-10,-7,20,6,'#ff9c9d',3);
    ctx.restore();
  }
  ctx.beginPath(); ctx.ellipse(m,mouth-5,7,3,0,0,Math.PI*2);
  ctx.fillStyle='#061728'; ctx.fill(); ctx.strokeStyle='#c1ebfa'; ctx.lineWidth=1.5; ctx.stroke();
  if(closed) line([[m-11,mouth-4],[m+11,mouth-4]],rose,10);
  label(closed?T('closed','tertutup'):T('open','terbuka'),m+21,mouth,closed?rose:mint,'left',14);
  ctx.beginPath(); ctx.moveTo(x,bottom); ctx.quadraticCurveTo(m,2*low-bottom,x+wide,bottom);
  ctx.strokeStyle=gold; ctx.lineWidth=6; ctx.stroke();
  dot(m,low,12,gold,'#112238',2);
  for(const i of [-1,0,1]) line([[m-4,low+i*4],[m+4,low+i*4]],'#75421a',1.6);
  if(!s.sheet) arrow(m,low+20,m,low+deep-6,gold,2);

  // Differential gauge in hPa. Upright is room pressure.
  const gx=w<480?w*.81:w*.77, gy=h*.46, size=Math.min(w*.14,h*.2);
  const turn=r.pressure/100*1.25;
  dot(gx,gy,size,'#142e47','#82a4bf',3);
  dot(gx,gy,size-5,'#081728','#3e566b',1);
  for(let k=-5;k<=5;k++) {
    const at = d => [gx+size*d*Math.sin(k*.25),gy-size*d*Math.cos(k*.25)];
    line([at(k%5?.76:.68),at(.86)],k%5?faint:ink,k%5?1.5:3);
  }
  label('0',gx,gy-size-14,ink,'center',13);
  arrow(gx,gy,gx+size*.68*Math.sin(turn),gy-size*.68*Math.cos(turn),gold,3);
  dot(gx,gy,4,gold);
  label(signed(r.pressure),gx,gy+size*.35,gold,'center',13);
  label('hPa',gx,gy+size*.64,faint,'center',11);
  label(T('pressure in','tekanan di'),gx,gy+size+18,ink,'center',13);
  label(T('the balloons','dalam balon'),gx,gy+size+34,ink,'center',13);
}

function chest({ctx,line,arrow,label}, r, tidal, x,y,w,h) {
  const m=x+w/2, swell=r.filled*tidal/2000;
  const half=Math.min(w*.48,h*.51)*(.9+.1*swell), flat=h*(.81+.08*swell);
  const dome=h*(.17-.12*swell), base=u=>flat-dome*(1-u*u);
  ctx.save(); ctx.translate(m,y);
  for(const side of [-1,1]) {
    ctx.save(); ctx.scale(side,1);
    const lung=new Path2D();
    lung.moveTo(half*.12,h*.34);
    lung.bezierCurveTo(half*.1,h*.02,half*.84,h*.02,half*.98,flat-6);
    lung.quadraticCurveTo(half*.55,flat-dome-6,half*.14,base(.14)-6);
    // The cardiac notch is on the person's left (viewer's right).
    lung.quadraticCurveTo(half*(side>0?.5:.03),h*.5,half*.12,h*.34);
    ctx.fillStyle=shine(ctx,half*.48,h*.32,h*.6,'#ffb9a6','#ce5467','#672542');
    ctx.fill(lung); ctx.strokeStyle='#ffa8a8'; ctx.lineWidth=1.3; ctx.stroke(lung);
    for(let i=0;i<5;i++) {
      const ry=h*(.19+i*.108);
      ctx.beginPath(); ctx.moveTo(half*.06,ry+.04*h);
      ctx.quadraticCurveTo(half*.95,ry-.18*h,half*1.04,ry+.09*h);
      ctx.strokeStyle='#e1eaf32e'; ctx.lineWidth=h*.024; ctx.stroke();
    }
    const branch=(a,b,c,d,n)=>line([[a*half,b*h],[c*half,d*h]],'#ffedcf',n*h);
    branch(0,.28,.43,.415,.037);
    branch(.43,.415,.65,.59,.023);
    for(const [a,b,c,d] of [[.34,.39,.45,.23],[.43,.415,.69,.395],[.54,.5,.42,.59],[.59,.54,.8,.52],[.65,.59,.78,.67]]) {
      branch(a,b,c,d,.013); branch(c,d,c+.06,d-.055,.007);
    }
    ctx.restore();
  }
  line([[0,0],[0,h*.27]],'#e6ded4',h*.063);
  for(let i=0;i<8;i++) line([[-h*.03,h*i*.033],[h*.03,h*i*.033]],'#7698ac',h*.009);
  line(Array.from({length:41},(_,i)=>[(i/20-1)*half,base(i/20-1)]),gold,5);
  label(T('diaphragm','diafragma'),0,flat+13,gold,'center',13);
  if(Math.abs(r.flow)>.02) {
    const a=h*.09, b=h*.115;
    arrow(a,r.flow>0?0:b,a,r.flow>0?b:0,r.flow>0?blue:rose,3);
  }
  ctx.restore();
}
function trace({ line, dot, label }, id, r, x, y, w, h) {
  const X = (t) => x + w * t / SECONDS, Y = (v) => y + h * (5000 - v) / 3000;
  for (let v = 2000; v <= 5000; v += 500) { line([[x, Y(v)], [x + w, Y(v)]], v % 1000 ? 'rgba(41,65,94,0.6)' : grid, 1); if (v % 1000 === 0) label(whole(v), x - 5, Y(v), faint, 'right', 12); }
  for (let t = 0; t <= SECONDS; t += 5) { line([[X(t), y], [X(t), y + h]], grid, 1); if (t % 10 === 0) label(t === SECONDS ? t+' s' : String(t), X(t), y + h + 11, faint, t === SECONDS ? 'right' : 'center', 12); }
  label(T('air in the lungs (mL)', 'udara di paru-paru (mL)'), x, y - 12, faint, 'left', 13);
  const points = []; for (let t = 0; t < r.t; t += 0.05) points.push([X(t), Y(breathe(id, t).volume)]); points.push([X(r.t), Y(r.volume)]); line(points, gold, 2.5); dot(X(r.t), Y(r.volume), 5, gold);
}
function sac({ctx,w,h,dot,label,line,arrow}, way, r) {
  const m=w/2, start=Math.max(w*.09,h*.09+4), span=w-2*start, height=u=>h*(.66-.31*(u-.5)**2);
  const wall = new Path2D();
  wall.moveTo(m-w*.075,h*.04);
  wall.bezierCurveTo(m-w*.075,h*.22,start,h*.08,start,height(0)-h*.1);
  for(let i=0;i<=50;i++) wall.lineTo(start+span*i/50,height(i/50)-h*.1);
  wall.bezierCurveTo(w-start,h*.08,m+w*.075,h*.22,m+w*.075,h*.04);
  ctx.fillStyle=shine(ctx,m,h*.36,w*.51,'#583e37','#453541','#251e31');
  ctx.fill(wall); ctx.strokeStyle='#ffa695'; ctx.lineWidth=5; ctx.stroke(wall);
  label(T('air sac','alveolus'),m,h*.24,gold);
  const tube = Array.from({length:51},(_,i)=>[start+span*i/50,height(i/50)]);
  line(tube,'#ff9d9a',h*.18);
  const blood=ctx.createLinearGradient(start,0,start+span,0);
  blood.addColorStop(0,'#50142b'); blood.addColorStop(.35,'#b02837'); blood.addColorStop(1,'#cb3042');
  line(tube,blood,h*.16);
  const rx=Math.min(w*.033,h*.042);
  function cell(u, fraction, offset) {
    ctx.save(); ctx.translate(start+span*u,height(u)+offset); ctx.rotate(.42*Math.sin(u*30));
    ctx.beginPath(); ctx.ellipse(0,0,rx,.66*rx,0,0,Math.PI*2);
    ctx.fillStyle=shine(ctx,0,0,rx,'#942238','rgb('+Math.round(170+80*fraction)+',77,75)','#75142d');
    ctx.fill(); ctx.strokeStyle='#ffafa1'; ctx.lineWidth=1; ctx.stroke(); ctx.restore();
  }
  for(let i=0;i<=10;i++) cell(i/10,exchange(i/10).done,(i%2?1:-1)*h*.038);
  const u=start+span*way;
  dot(u,height(way),rx+5,'#381527',ink,2); cell(way,r.done,0);
  for(const [a,gas,color] of [[.31,'O₂',blue],[.69,'CO₂',ink]]) {
    const x=start+span*a, y=height(a);
    label(gas,x,h*.33,color);
    arrow(x,a<.5?h*.38:y-h*.065,x,a<.5?y-h*.065:h*.38,color,3);
  }
  arrow(start,h*.79,w-start,h*.79,faint,2);
  label(T('from the heart','dari jantung'),start,h*.84,faint,'left',13);
  label(T('back to the heart','kembali ke jantung'),w-start,h*.84,faint,'right',13);
  label(T('O₂ oxygen','O₂ oksigen'),w*.23,h*.94,blue,'center',13);
  label(T('CO₂ carbon dioxide','CO₂ karbon dioksida'),w*.66,h*.94,ink,'center',13);
}

export function mount(root) {
  const is = (part) => (s) => s.part === part, none = '–';
  return experiment(root, {
    id: 'breathing-lungs',
    model: (s, f) => s.part === 'jar' ? pull(s) : s.part === 'sac' ? exchange(s.way / 100) : breathe(s.person, f * SECONDS),
    draw(g, s, r) {
      const { w, h } = g;
      if (s.part === 'jar') jar(g, s, r); else if (s.part === 'sac') sac(g, s.way / 100, r);
      else if (w < 480) { chest(g, r, PEOPLE[s.person].tidal, w * 0.22, h * 0.05, w * 0.56, h * 0.48); trace(g, s.person, r, w * 0.13, h * 0.64, w * 0.83, h * 0.28); }
      else { chest(g, r, PEOPLE[s.person].tidal, w * 0.02, h * 0.1, w * 0.36, h * 0.78); trace(g, s.person, r, w * 0.47, h * 0.14, w * 0.5, h * 0.72); }
    },
    fields: [
      choice('part', L('Look at', 'Amati'), PARTS),
      { ...choice('tube', L('Tube of the jar', 'Pipa toples'), { open: L('open', 'terbuka'), closed: L('closed with a finger', 'ditutup dengan jari') }), visible: is('jar') },
      { ...range('sheet', L('Rubber sheet pulled down (mm)', 'Lembar karet ditarik ke bawah (mm)'), 0, 40, 1, 0), format: String, visible: is('jar') },
      { ...choice('person', L('Who is breathing', 'Siapa yang bernapas'), NAMES), visible: is('chest') },
      { ...range('way', L('Way along the air sac (%)', 'Jarak menyusuri alveolus (%)'), 0, 100, 5, 0), format: String, visible: is('sac') },
    ],
    timeline: { seconds: SECONDS, initial: 0, visible: is('chest'), keep: ['tube', 'sheet', 'way'], label: L('Film of 30 seconds', 'Film 30 detik') },
    drag: { handle: (s, r, w, h) => { if (s.part !== 'jar') return {}; const at = jarPlace(w, h); return { x: at.middle, y: at.bottom + at.deep * s.sheet / 40, label: L('Rubber sheet', 'Lembar karet') }; }, move: (x, y, s, w, h) => { const at = jarPlace(w, h); return { sheet: 40 * (y - at.bottom) / at.deep }; } },
    describe: (s, r) => s.part === 'jar' ? [[T('Air that came in: ', 'Udara yang masuk: ') + whole(r.entered) + ' mL', blue], [T('Pressure against the room: ', 'Tekanan terhadap ruangan: ') + signed(r.pressure) + ' hPa', gold]]
      : s.part === 'sac' ? [[T('Oxygen in 1 L of blood: ', 'Oksigen dalam 1 L darah: ') + whole(r.oxygen) + ' mL', blue], [T('Carbon dioxide in 1 L: ', 'Karbon dioksida dalam 1 L: ') + whole(r.carbon) + ' mL', ink]]
        : [[T('Time: ', 'Waktu: ') + fmt(r.t, 1) + ' s', faint], [T('Air in the lungs: ', 'Udara di paru-paru: ') + whole(r.volume) + ' mL', gold], [T('Pressure against outside: ', 'Tekanan terhadap luar: ') + signed(r.pressure) + ' hPa', ink]],
    note: (s) => ({
      jar: L('The jar stands for the ribcage, the balloons for the lungs and the sheet for the diaphragm. Drag the sheet or use the slider. The values are read when the air has come to rest. The air outside has 1013 hPa.', 'Toples mewakili rongga dada, balon mewakili paru-paru, dan lembar karet mewakili diafragma. Seret lembar itu atau pakai penggeser. Nilainya dibaca saat udara sudah tenang. Udara luar bertekanan 1013 hPa.'),
      chest: L('A spirometer writes down how much air is in the lungs. Play the film, count the breaths and move the time slider to the highest and the lowest point. The numbers are typical round values.', 'Spirometer mencatat banyaknya udara di paru-paru. Putar film, hitung napasnya, lalu geser waktu ke titik tertinggi dan terendah. Angkanya nilai bulat yang umum.'),
      sac: L('Follow one spot of blood along the wall of an air sac. Dark red blood carries less oxygen. The wall is thinner than a thousandth of a millimetre.', 'Ikuti satu titik darah menyusuri dinding alveolus. Darah merah tua membawa lebih sedikit oksigen. Dindingnya lebih tipis dari seperseribu milimeter.'),
    })[s.part],
    lab: {
      title: L('Measuring breath', 'Mengukur napas'),
      predict: L('When you run, do you breathe faster, deeper or both? How many times more air per minute do you expect?', 'Saat berlari, apakah kamu bernapas lebih cepat, lebih dalam, atau keduanya? Menurutmu berapa kali lebih banyak udara per menit?'),
      procedure: [
        L('Bell jar: record with the tube open at 0, 20 and 40 mm. Close the tube and do it again. What happens to the pressure when no air can come in?', 'Model toples: catat dengan pipa terbuka pada 0, 20, dan 40 mm. Tutup pipanya dan ulangi. Apa yang terjadi pada tekanan ketika udara tidak bisa masuk?'),
        L('Person, resting: play the film and count the breaths in 30 s. Record one lowest and one highest point. Calculate the air in one breath and in one minute.', 'Orang, istirahat: putar film dan hitung napas dalam 30 s. Catat satu titik terendah dan satu titik tertinggi. Hitung udara dalam satu napas dan dalam satu menit.'),
        L('Do the same with running. How many times more air moves in a minute?', 'Lakukan hal yang sama untuk berlari. Berapa kali lebih banyak udara bergerak dalam satu menit?'),
        L('Patient X breathes fast. Is it enough? In every breath the last 150 mL only fill the windpipe and never reach an air sac. Compare the fresh air per minute in the sacs with resting.', 'Pasien X bernapas cepat. Apakah itu cukup? Pada setiap napas, 150 mL terakhir hanya mengisi saluran napas dan tidak sampai ke alveolus. Bandingkan udara segar per menit di alveolus dengan keadaan istirahat.'),
        L('Air sac: record the blood at 0, 10, 30 and 100% of its way. How much oxygen does a litre of blood take with it?', 'Alveolus: catat darah pada 0, 10, 30, dan 100% jaraknya. Berapa banyak oksigen yang dibawa satu liter darah?'),
      ],
      columns: [{ ...column('name', L('What', 'Apa')), format: String }, { ...column('at', L('Where or when', 'Di mana atau kapan')), format: String }, ...[['volume', L('Air (mL)', 'Udara (mL)'), whole], ['pressure', L('Pressure (hPa)', 'Tekanan (hPa)'), signed], ['oxygen', L('Oxygen (mL/L)', 'Oksigen (mL/L)'), whole], ['carbon', L('Carbon dioxide (mL/L)', 'Karbon dioksida (mL/L)'), whole]].map(([key, name, show]) => ({ ...column(key, name), format: (v) => typeof v === 'number' ? show(v) : v }))],
      graph: false,
      measure: (s, r) => ({ volume: none, pressure: none, oxygen: none, carbon: none, ...(s.part === 'jar' ? { name: s.tube === 'open' ? T('jar, open', 'toples, terbuka') : T('jar, closed', 'toples, tertutup'), at: s.sheet + ' mm', volume: r.entered, pressure: r.pressure } : s.part === 'sac' ? { name: T('blood', 'darah'), at: s.way + ' %', oxygen: r.oxygen, carbon: r.carbon } : { name: say(NAMES[s.person]), at: fmt(r.t, 1) + ' s', volume: r.volume, pressure: r.pressure }) }),
      conclude: L('What pushes air into the lungs, and what decides how much fresh air reaches the air sacs in a minute? Use your measurements.', 'Apa yang mendorong udara masuk ke paru-paru, dan apa yang menentukan banyaknya udara segar yang sampai ke alveolus dalam satu menit? Gunakan pengukuranmu.'),
    },
  });
}
