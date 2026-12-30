import { bench } from './bench.js';
import { drawing } from '../../../lib/experiment.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, select, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale } from '../../../i18n/index.js';

const CORES = {
  air:   { factor: 1,  color: null,      label: { en: 'Air (hollow)', id: 'Udara (kosong)' } },
  steel: { factor: 5,  color: '#94a3b8', label: { en: 'Steel',        id: 'Baja' } },
  iron:  { factor: 10, color: '#475569', label: { en: 'Iron',         id: 'Besi' } },
};
const MAX_CLIPS = 20;

export function mount(rootEl) {
  const L = (en, id) => (getLocale() === 'id' ? id : en);
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: w => Math.min(1.55,w/420) });

  const params = { turns: 20, cells: 2, core: 'iron', on: false };
  cv.canvas.setAttribute('role','img');
  const clips=Array.from({length:MAX_CLIPS},(_,i)=>({i}));
  let needle=-Math.PI/2, phase=0, moving=false, dirty=true, lastSize;
  let motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;

  function strength() {
    return params.on ? params.turns * params.cells * CORES[params.core].factor : 0;
  }
  function clipsLifted() {
    return Math.min(MAX_CLIPS, Math.floor(strength() / 100));
  }

  function draw(dt) {
    const resize=cv.resizes!==lastSize;
    if(!resize && !dirty && !moving && !(motion && params.on)) return;
    const S=strength(),n=clipsLifted(),core=CORES[params.core];
    const target=-Math.PI/2*(1+Math.min(1,S/400));
    const animate=motion && !resize;
    if(animate && params.on) phase=(phase+dt*(26+params.cells*12))%24;
    needle+=animate?(target-needle)*Math.min(1,dt*6):target-needle;
    if(Math.abs(target-needle)<.002) needle=target;
    moving=bench(drawing(cv.ctx,cv.width,cv.height),params,core,S,n,phase,needle,clips,animate?dt:1) || needle!==target;
    if(dirty || resize) {
      const state=params.on?L('Switch closed','Sakelar tertutup'):L('Switch open','Sakelar terbuka');
      const result=L('Clips lifted','Klip terangkat')+' '+n+'/20';
      const direction=params.on?L('The red tip turns towards the south pole of the coil.','Ujung merah berbelok ke arah kutub selatan kumparan.'):L('The red tip points north.','Ujung merah menunjuk utara.');
      cv.canvas.setAttribute('aria-label',[state,params.turns+' '+L('turns','lilitan'),L(core.label.en,core.label.id),result,direction].join('. '));
      cv.readout(0,0,1000,55);
      cv.ctx.textAlign='left';cv.ctx.fillStyle='#e1f5ff';
      cv.ctx.fillText(state+' · '+result,4,14);
      cv.ctx.fillText(direction,4,39);
    }
    lastSize=cv.resizes;dirty=false;
  }

  // Controls
  const turnsS = slider({ label: L('Turns of wire', 'Jumlah lilitan'), key: 'turns', min: 5, max: 50, step: 5, value: params.turns,
    onInput: (v) => { params.turns = v; dirty=true; } });
  const cellsS = slider({ label: L('Battery cells (current)', 'Sel baterai (arus)'), key: 'cells', min: 1, max: 4, step: 1, value: params.cells,
    onInput: (v) => { params.cells = v; dirty=true; } });
  const coreSel = select({ label: L('Core material', 'Bahan inti'), key: 'core', value: params.core,
    options: Object.keys(CORES).map((k) => ({ value: k, label: L(CORES[k].label.en, CORES[k].label.id) })),
    onChange: (v) => { params.core = v; dirty=true; } });
  const sw = toggle({ label: L('Switch on', 'Nyalakan sakelar'), key: 'on', value: params.on, onChange: (v) => { params.on = v; dirty=true; } });
  const animate=toggle({label:{en:'Animate changes',id:'Animasikan perubahan'},key:'motion',value:motion,
    onChange:v=>{motion=v;dirty=true;}});
  // Indonesian labels wrap onto separate rows on a narrow phone.
  for (const control of [sw,animate]) control.el.style.minHeight='44px';
  const hint=document.createElement('p');
  hint.textContent=L('Yellow dots show conventional current. Blue arrows show the field outside the coil. Clip counts and compass deflection are illustrative.',
    'Titik kuning menunjukkan arus konvensional. Panah biru menunjukkan medan di luar kumparan. Jumlah klip dan simpangan kompas hanya ilustrasi.');
  ctrlPanel.append(turnsS.el, cellsS.el, coreSel.el, row(sw,animate),hint);

  const lab = labPanel({
    title: L('Electromagnet lab', 'Lab elektromagnet'),
    filename: 'electromagnet-lab.csv',
    columns: [
      { key: 'turns', label: L('turns', 'lilitan') },
      { key: 'cells', label: L('cells', 'sel') },
      { key: 'core',  label: L('core', 'inti') },
      { key: 'clips', label: L('clips lifted', 'klip terangkat') },
    ],
    procedure: [
      L('Turn the switch on. Set 2 cells, iron core, 10 turns. Record.', 'Nyalakan sakelar. Atur 2 sel, inti besi, 10 lilitan. Catat.'),
      L('Change only the turns: 20, 30, 40, 50. Record each time.', 'Ubah hanya lilitan: 20, 30, 40, 50. Catat setiap kali.'),
      L('Go back to 20 turns. Change only the cells: 1, 2, 3, 4. Record each time.', 'Kembali ke 20 lilitan. Ubah hanya sel: 1, 2, 3, 4. Catat setiap kali.'),
      L('Set 50 turns and 4 cells. Change only the core: air, steel, iron. Record each time.', 'Atur 50 lilitan dan 4 sel. Ubah hanya inti: udara, baja, besi. Catat setiap kali.'),
      L('For each test (turns, cells, core), divide the most clips by the fewest. Which change made the biggest difference?', 'Untuk setiap percobaan (lilitan, sel, inti), bagi jumlah klip terbanyak dengan yang paling sedikit. Perubahan mana yang paling berpengaruh?'),
    ],
    predict: L('If you double the number of turns, will the magnet lift about twice as many clips, or more, or fewer?',
      'Jika jumlah lilitan digandakan, apakah klip yang terangkat jadi dua kali lipat, lebih, atau kurang?'),
    conclude: L('Name three ways to make this magnet stronger. What can it do that a bar magnet cannot?', 'Sebutkan tiga cara memperkuat magnet ini. Apa yang bisa dilakukannya tetapi tidak bisa dilakukan magnet batang?'),
    source: () => ({ turns: params.turns, cells: params.cells, core: L(CORES[params.core].label.en, CORES[params.core].label.id), clips: clipsLifted() }),
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop(draw);
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
