import { glass, linear, oval } from '../../../lib/apparatus.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { INDICATORS, LIQUIDS, testKitchenLiquid } from './model.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

// Botanical key for the selected extract, drawn at a common scale.
function plant(ctx,key,x,y,scale) {
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(scale,scale);
  oval(ctx,0,32,44,6,'#09172a80');
  if (key==='turmeric') {
    ctx.rotate(-.38);
    for (const [dx,dy,a] of [[-8,-17,-.65],[-14,6,.23],[10,0,0]]) {
      ctx.save();
      ctx.translate(dx,dy);
      ctx.rotate(a);
      for (let i=-20;i<=16;i+=6)
        oval(ctx,i,0,13,12,i%4?'#e09439':'#efa74c','#995325');
      oval(ctx,19,0,9,12,'#fb8116','#ffcd59');
      ctx.restore();
    }
    for (const dx of [9,25,38]) {
      oval(ctx,dx,28,13,10,'#a44d16');
      oval(ctx,dx,25,13,9,'#ff8810','#ffcf5b');
      oval(ctx,dx,25,8,6,'#ec6404');
    }
  } else if (key==='cabbage') {
    oval(ctx,0,0,42,35,'#683687','#df99e7');
    for (let i=0;i<5;i++) {
      ctx.save();
      ctx.rotate(i*.77);
      const leaf = new Path2D('M-32 6 Q-42 -12 -22 -20 Q-8 -34 2 -26 Q32 -31 30 -7 Q42 13 19 21 Q-8 39 -27 14');
      ctx.strokeStyle = '#f3cffa';
      ctx.lineWidth = 3;
      ctx.stroke(leaf);
      ctx.restore();
      ctx.scale(.77,.74);
    }
  } else {
    const red = key==='hibiscus';
    oval(ctx,-21,18,27,10,'#408954','#7aca78',-.48);
    oval(ctx,23,19,25,10,'#317444','#7aca78',.42);
    const shade=ctx.createRadialGradient(0,8,1,0,0,41);
    shade.addColorStop(0,red?'#721433':'#ffffff');
    shade.addColorStop(.4,red?'#c11d51':'#659bff');
    shade.addColorStop(1,red?'#ff6979':'#3324b4');
    if (red) {
      for(let i=0;i<5;i++) {
        oval(ctx,0,-17,19,23,shade,'#fd6682');
        ctx.rotate(Math.PI*2/5);
      }
      ctx.fillStyle='#ffaca7';
      ctx.rotate(.8);
      ctx.fillRect(-2,-41,4,41);
      for(let i=0;i<6;i++) oval(ctx,i%2?4:-4,-41+i*2,2.4,2.4,'#ffd35c');
    } else {
      const petal = new Path2D('M0 20 C-7 8 -40 18 -38 -11 Q-39 -35 -18 -30 Q-5 -43 12 -33 Q34 -38 37 -10 C42 12 16 4 0 20');
      ctx.fillStyle=shade;
      ctx.fill(petal);
      ctx.strokeStyle='#b2c9ff99';
      ctx.stroke(petal);
      for(let i=-3;i<=3;i++) {
        ctx.beginPath();
        ctx.moveTo(0,10);
        ctx.quadraticCurveTo(i*4,-9,i*10,-29+Math.abs(i)*4);
        ctx.stroke();
      }
      oval(ctx,0,10,10,13,'#fff4cd');
      oval(ctx,0,19,16,10,shade,'#8184ff');
    }
  }
  ctx.restore();
}

export function mount(rootEl) {
  const stage = document.createElement('div');
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.append(stage, ctrlPanel);

  const cv = createCanvas(stage, { aspect: (w) => (Math.min(1.38, w / 410)) });
  cv.canvas.setAttribute('role', 'img');

  const state = { ind: 'telang', liq: 'lime', drops: 5 };
  let dropAnim = 0;
  let dirty = true;
  let lastResize = -1;

  const indSel = select({
    label: { en: 'Plant indicator', id: 'Indikator alami' },
    key: 'indicator',
    value: state.ind,
    options: Object.entries(INDICATORS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.ind = v; dropAnim = 1; dirty = true; },
  });

  const liqSel = select({
    label: { en: 'Kitchen liquid', id: 'Cairan dapur' },
    key: 'liquid',
    value: state.liq,
    options: Object.entries(LIQUIDS).map(([k, v]) => ({ value: k, label: v.name })),
    onChange: (v) => { state.liq = v; dropAnim = 1; dirty = true; },
  });

  const dropsS = slider({
    label: { en: 'Drops of plant extract', id: 'Tetes ekstrak tumbuhan' },
    key: 'drops',
    min: 0,
    max: 10,
    step: 1,
    value: state.drops,
    format: (v) => `${num(v, 0)}`,
    onInput: (v) => { dropAnim = v > state.drops ? 1 : 0; state.drops = v; dirty = true; },
  });

  const addDropBtn = button({
    label: { en: 'Add 1 drop', id: 'Tambah 1 tetes' },
    primary: true,
    onClick: () => {
      if (state.drops === 10) return;
      state.drops++;
      dropsS.value = state.drops;
      dropAnim = 1;
      dirty = true;
    },
  });

  const rinseBtn = button({
    label: { en: 'Rinse tube', id: 'Bilas tabung' },
    onClick: () => {
      state.drops = 0;
      dropsS.value = 0;
      dropAnim = 0;
      dirty = true;
    },
  });

  const note = document.createElement('p');
  note.style.cssText = 'font-size:0.88rem;line-height:1.45;color:var(--color-muted);margin:0';
  note.textContent = T(
    'The chart compares lime juice, plain water and soapy water at five drops. Extract colours vary. Turmeric can look yellow in both acidic and neutral liquids. Always test safe food-grade liquids and never taste lab samples.',
    'Bagan membandingkan air jeruk nipis, air mineral, dan air sabun dengan lima tetes ekstrak. Warna ekstrak bisa berbeda. Kunyit bisa tampak kuning dalam cairan asam maupun netral. Gunakan cairan aman dan jangan mencicipi sampel percobaan.',
  );

  const lab = labPanel({
    title: { en: 'Classify five kitchen liquids', id: 'Kelompokkan lima cairan dapur' },
    filename: 'natural-indicators-observations.csv',
    predict: {
      en: 'Butterfly pea flower tea is deep blue in plain water. What colour do you think it turns when you squeeze lime juice into it, and when you add soap water?',
      id: 'Teh bunga telang berwarna biru tua di air biasa. Menurutmu berubah jadi warna apa saat diberi perasan jeruk nipis, dan saat diberi air sabun?',
    },
    procedure: [
      { en: 'Choose Butterfly pea flower and keep Drops at 5 for every test (fair test).', id: 'Pilih Bunga telang dan jaga jumlah Tetes tetap 5 pada tiap uji (uji adil).' },
      { en: 'Test Lime juice, Plain water, Baking soda water, Soapy water, and Mystery kitchen drink, pressing Record after each.', id: 'Uji Air jeruk nipis, Air mineral, Larutan soda kue, Air sabun, dan Minuman dapur misteri, lalu tekan Catat setelah tiap uji.' },
      { en: 'With five drops of turmeric, compare lime juice, plain water, soapy water and the mystery drink. Record each colour.', id: 'Gunakan lima tetes kunyit untuk membandingkan air jeruk nipis, air mineral, air sabun, dan minuman misteri. Catat setiap warna.' },
    ],
    conclude: {
      en: 'Which known sample has the most similar colours? Decide whether the Mystery kitchen drink is an acid, neutral, or base, and explain why turmeric alone could not prove it.',
      id: 'Warna sampel mana yang paling mirip? Tentukan apakah Minuman dapur misteri bersifat asam, netral, atau basa, dan jelaskan mengapa kunyit saja tidak bisa membuktikannya.',
    },
    columns: [
      { key: 'indicator', label: { en: 'Indicator', id: 'Indikator' } },
      { key: 'liquid', label: { en: 'Liquid', id: 'Cairan' } },
      { key: 'drops', label: { en: 'Drops', id: 'Tetes' }, format: (v) => num(v, 0) },
      { key: 'color', label: { en: 'Colour seen', id: 'Warna terlihat' } },
      { key: 'type', label: { en: 'Group', id: 'Kelompok' } },
    ],
    graph: false,
    source: () => {
      const m = testKitchenLiquid(state.ind, state.liq, state.drops);
      return {
        indicator: tr(m.ind.name).split('(')[0].trim(),
        liquid: tr(m.liq.name),
        drops: m.drops,
        color: tr(m.colorLabel),
        type: m.drops > 0 && !m.liq.mystery ? tr(m.kindLabel) : null,
      };
    },
  });

  ctrlPanel.append(indSel.el, liqSel.el, dropsS.el, row(addDropBtn, rinseBtn), note, lab.el);

  function render() {
    const m = testKitchenLiquid(state.ind, state.liq, state.drops);
    const { ctx, width: w, height: h } = cv;
    ctx.save();
    const bg = ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#122e49');
    bg.addColorStop(1,'#091524');
    ctx.fillStyle=bg;
    ctx.fillRect(0,0,w,h);
    const x=w*.18, rx=w*.36, width=w-rx-10, center=rx+width/2;
    function card(left,y,bw,bh,fill='#193551',radius=12) {
      ctx.fillStyle=fill;
      ctx.beginPath();
      ctx.roundRect(left,y,bw,bh,radius);
      ctx.fill();
    }
    function text(value,tx,ty,max,size=15,color='#eff8ff') {
      ctx.textAlign='center';
      ctx.textBaseline='middle';
      ctx.font='600 '+(size+(w>580?3:0))+'px system-ui';
      ctx.fillStyle=color;
      ctx.fillText(value,tx,ty,max);
    }

    const end=h-106, split=end*.54;
    card(rx,10,width,split-14);
    plant(ctx,state.ind,center,(split-50)/2,Math.min(1.8,(split-72)/83));
    text(tr(m.ind.name).split('(')[0].trim(),center,split-44,width-14,17);
    text(tr(m.ind.pigment),center,split-20,width-12,13,'#c0dbf5');
    card(rx,split+6,width,end-split-6);
    text(T('At 5 drops','Pada 5 tetes'),center,split+29,width-16);
    [T('Acid','Asam'),T('Neutral','Netral'),T('Base','Basa')].forEach((label,i)=>{
      const c=rx+width*(i+.5)/3;
      const sample=testKitchenLiquid(state.ind,['lime','water','soap'][i],5);
      card(c-width*.14,split+49,width*.28,end-split-89,sample.css,8);
      text(label,c,end-20,width*.31,13);
    });

    // Keep the centre of the liquid free of reflections for colour matching.
    const r=Math.min(x*.53,h*.085), top=end*.31, bottom=end-17, level=top+(bottom-top)*.32;
    const wood=linear(ctx,8,2*x-16,['#985438','#ecb06c','#b26535']);
    card(12,level-16,9,end-level,wood,3);
    card(x*2-21,level-16,9,end-level,wood,3);
    card(7,level-18,x*2-14,11,wood,3);
    card(7,end-16,x*2-14,16,wood,4);
    const tube=new Path2D();
    tube.moveTo(x-r,top);
    tube.arc(x,bottom-r,r,Math.PI,0,true);
    tube.lineTo(x+r,top);
    ctx.save();
    ctx.clip(tube);
    ctx.fillStyle=m.drops ? m.css : m.liq.baseColor;
    ctx.fillRect(x-r,level,2*r,bottom-level);
    oval(ctx,x,level,r,5,'#ffffff38','#ffffffab');
    ctx.restore();
    glass(ctx,tube,x,r);
    oval(ctx,x,top,r+3,5,'#a7d8ff18','#d4efff');
    card(x-r+6,top+10,4,bottom-r-top-10,'#ffffff66',2);

    const tip=top-21;
    card(x-10,29,20,tip-32,'#c3e3f3',8);
    card(x-5,tip-12,10,15,'#b5d8ed',4);
    card(x-7,tip-33,14,28,m.ind.extractColor,5);
    card(x-15,9,30,33,linear(ctx,x-15,30,['#202130','#728495','#252b3b']),14);
    card(x-17,34,34,8,'#859aae',3);
    if (dropAnim>0 && m.drops) oval(ctx,x,tip+6+(1-dropAnim)*(level-tip-6),5,7,m.ind.extractColor,'#fff9');

    card(10,h-96,w-20,86);
    text(tr(m.liq.name)+' · '+m.drops+T(m.drops===1?' drop':' drops',' tetes'),w/2,h-77,w-32,14);
    text(tr(m.colorLabel),w/2,h-52,w-32,18,'#ffd479');
    const result = !m.drops ? T('Add a drop to test','Tambahkan satu tetes')
      : state.ind==='turmeric' && m.liq.ph<=7 ? T('Yellow? Try a second plant.','Kuning? Coba tumbuhan lain.')
      : m.liq.mystery ? T('Which colour matches?','Warna mana yang cocok?')
      : tr(m.kindLabel)+' · pH ≈ '+num(m.liq.ph,1);
    text(result,w/2,h-27,w-36,14,'#c0dbf5');
    ctx.restore();

    const lines = [
      [`${tr(m.liq.name)} + ${num(m.drops, 0)} ${T(m.drops===1?'drop':'drops', 'tetes')} ${tr(m.ind.name).split('(')[0].trim()} → ${tr(m.colorLabel)}`, '#ffd479'],
      [state.drops === 0 ? T('No indicator added yet.', 'Belum ada indikator diteteskan.') : (m.liq.mystery ? T('Mystery sample: use colour change to decide acid, neutral, or base.', 'Sampel misteri: pakai perubahan warna untuk menentukan asam, netral, atau basa.') : `${T('Classification', 'Klasifikasi')}: ${tr(m.kindLabel)} (pH ${num(m.liq.ph, 1)})`), '#e4efff'],
    ];
    cv.readout(0, 0, 1500, lines.length * 24 + 4);
    ctx.textAlign = 'left';
    ctx.font = '600 14px system-ui, sans-serif';
    lines.forEach(([txt, col], idx) => { ctx.fillStyle = col; ctx.fillText(txt, 4, 16 + idx * 24); });

    cv.canvas.setAttribute(
      'aria-label',
      lines.map(([value]) => value).join('. ') + ' ' + result,
    );
    dirty = false;
    lastResize = cv.resizes;
  }

  const clock = loop((dt) => {
    if (dropAnim > 0) {
      dropAnim = Math.max(0, dropAnim - (clock.reduceMotion ? 1 : dt * 2.6));
      dirty = true;
    }
    if (dirty || cv.resizes !== lastResize) render();
  });
  render();
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
