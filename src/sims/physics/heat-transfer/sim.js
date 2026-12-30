import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, select, toggle, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { tr } from '../../../i18n/index.js';
import { drawing, fmt, ink, gold } from '../../../lib/experiment.js';
import { conduction, convection, radiation, temp } from './bench.js';
import { ROOM, CELLS, MATERIALS, CANS, current, stepRod, stepCan } from './model.js';

const L = (en, id) => tr({ en, id });
const FLUID = 150;
const MODES = {
  conduction: { en: 'Conduction', id: 'Konduksi' },
  convection: { en: 'Convection', id: 'Konveksi' },
  radiation:  { en: 'Radiation', id: 'Radiasi' },
};
export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);
  const cv = createCanvas(canvasWrap, { aspect: w=>Math.min(1.56,w/420) });

  cv.canvas.setAttribute('role','img');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing=!reduced,dirty=true,lastSize;
  const st = { mode: 'conduction', mat: 'copper', time: 0, heater: true, lamp: 100, can: 'black', stop: 30 };
  let rod = new Array(CELLS).fill(ROOM);
  let fluid = [], circulation=0;
  const cans = { black: ROOM, shiny: ROOM };
  const topTemp = () => {
    const top = fluid.filter((p) => p.y < 0.25);
    return top.length ? top.reduce((s, p) => s + p.T, 0) / top.length : ROOM;
  };

  function reset() {
    st.time = 0;
    dirty=true;
    rod = new Array(CELLS).fill(ROOM);
    fluid = []; circulation=0;
    // Same initial sample for repeated trials, with no flow in unheated water.
    for(let i=0;i<FLUID;i++){
      fluid.push({x:((i+.5)*.618033989)%1,y:(i+.5)/FLUID,vx:0,vy:0,T:ROOM,dye:0});
    }
    cans.black = ROOM; cans.shiny = ROOM;
  }
  reset();

  // ---- physics -----------------------------------------------------------
  function stepFluid(dt) {
    circulation+=((st.heater ? .17 : 0)-circulation)*(1-Math.exp(-dt*.9));
    for (const p of fluid) {
      if (st.heater && p.y > 0.9 && Math.abs(p.x - 0.5) < 0.18) p.T = Math.min(90, p.T + 50 * dt);
      p.T += (ROOM - p.T) * (p.y < 0.12 ? 0.6 : 0.1) * dt;
      // Midpoint advection keeps the tracers on their circulating paths.
      const [u,v]=current(p.x,p.y,circulation);
      [p.vx,p.vy]=current(p.x+dt*u/2,p.y+dt*v/2,circulation);
      p.x+=p.vx*dt; p.y+=p.vy*dt;
      if (p.dye > 0) p.dye = Math.max(0, p.dye - dt / 30);
    }
  }

  function stepCans(dt) {
    for (const key of Object.keys(CANS)) cans[key] = stepCan(cans[key], key, st.lamp, dt);
  }

  const finished=()=>st.stop>0 && st.time>=st.stop;
  function run(on) {
    playing=on;
    play.label=playing?L('Pause','Jeda'):L('Play','Putar');
    dirty=true;
  }
  function advance(dt) {
    if(st.stop) dt=Math.min(dt,Math.max(0,st.stop-st.time));
    if(st.mode==='conduction') rod=stepRod(rod,st.mat,dt);
    else if(st.mode==='convection') stepFluid(dt);
    else stepCans(dt);
    st.time+=dt;
    if(st.stop && Math.abs(st.time-st.stop)<1e-8) st.time=st.stop;
    if(finished()) run(false);
    dirty=true;
  }
  function draw(dt) {
    if(playing && dt>0) advance(dt);
    if(!dirty && lastSize===cv.resizes) return;
    const {ctx,width:w,height:h}=cv;
    const g=drawing(ctx,w,h);
    const bg=ctx.createLinearGradient(0,0,0,h);
    bg.addColorStop(0,'#152f46');bg.addColorStop(1,'#091727');
    g.box(0,0,w,h,bg,0);
    const title=tr(MODES[st.mode]),time=fmt(st.time,1)+' s';
    let value;
    if(st.mode==='conduction') {
      conduction(g,st,rod);
      value=tr(MATERIALS[st.mat].name)+' · '+L('far end','ujung jauh')+' '+temp(rod.at(-1));
    } else if(st.mode==='convection'){
      const mean=topTemp();
      convection(g,st,fluid,mean);
      value=L('Top quarter','Seperempat atas')+' '+temp(mean)+' · '+(st.heater?L('heater on','pemanas nyala'):L('heater off','pemanas mati'));
      if(fluid.some(p=>p.dye>0)) value+=' · '+L('dye added','ada pewarna');
    } else {
      radiation(g,st,cans);
      value=L('Black','Hitam')+' '+temp(cans.black)+' · '+L('shiny','mengilap')+' '+temp(cans.shiny);
    }
    g.label(title,12,h-15,ink,'left',13);
    g.label(time,w-12,h-15,gold,'right',14);
    cv.canvas.setAttribute('aria-label',[title,time,value].join(' · '));
    cv.readout(0,0,1200,54);
    ctx.textAlign='left';ctx.fillStyle=ink;
    ctx.fillText(title+' · '+time,5,15);ctx.fillText(value,5,39);
    dirty=false;lastSize=cv.resizes;
  }

  // ---- controls ----------------------------------------------------------
  const modeBtns = Object.keys(MODES).map((m) => button({ label: tr(MODES[m]), onClick: () => { st.mode = m; reset(); run(!reduced); syncControls(); } }));
  const matSel = select({ label: L('Rod material', 'Bahan batang'), key: 'material',
    options: Object.keys(MATERIALS).map((k) => ({ value: k, label: tr(MATERIALS[k].name) })), value: st.mat,
    onChange: (v) => { st.mat = v; reset(); run(!reduced); } });
  const heaterT = toggle({ label: L('Heater on', 'Pemanas nyala'), key: 'heater', value: st.heater, onChange: (v) => { st.heater = v; dirty=true; } });
  const dyeBtn = button({ label: L('Add dye', 'Teteskan pewarna'), onClick: () => {
    dirty=true;
    for (const p of fluid) if (Math.hypot(p.x - 0.5, p.y - 0.2) < 0.22) p.dye = 1;
  } });
  const lampS = slider({ label: L('Lamp brightness (%)', 'Terang lampu (%)'), key: 'lamp', min: 0, max: 100, step: 5, value: st.lamp, onInput: (v) => { st.lamp = v; dirty=true; } });
  const canSel = select({ label: L('Can to record', 'Kaleng yang direkam'), key: 'can', value: st.can,
    options: [{ value: 'black', label: L('black can', 'kaleng hitam') }, { value: 'shiny', label: L('shiny can', 'kaleng mengkilap') }],
    onChange: (v) => { st.can = v; dirty=true; } });
  const stopSel = select({ label: L('Stop the clock after', 'Hentikan waktu setelah'), key: 'stop', value: '30',
    options: ['10', '20', '30', '60', '0'].map((v) => ({ value: v, label: v === '0' ? L('do not stop', 'jangan berhenti') : v + ' s' })),
    onChange: (v) => { st.stop = Number(v); if(st.stop && st.time>st.stop) reset(); run(!reduced); } });
  const resetBtn = button({ label: L('Start again', 'Mulai lagi'), onClick: () => {reset();run(!reduced);} });
  const play=button({label:playing?L('Pause','Jeda'):L('Play','Putar'),primary:true,onClick:()=>{
    if(finished()) reset();
    run(!playing);
  }});
  const step=button({label:L('Step 1 s','Maju 1 s'),onClick:()=>{
    run(false);
    if(finished()) return;
    for(let i=0;i<60 && !finished();i++) advance(1/60);
  }});
  const hint=document.createElement('p');
  const convRow = row(heaterT, dyeBtn);
  ctrlPanel.append(row(...modeBtns), matSel.el, convRow, lampS.el, canSel.el, stopSel.el, row(play,step,resetBtn),hint);
  function syncControls() {
    modeBtns.forEach((b,i)=>b.el.setAttribute('aria-pressed',String(Object.keys(MODES)[i]===st.mode)));
    hint.textContent=st.mode==='conduction'?L('The colours represent temperature. Compare the far end of each rod at the same time.','Warna menunjukkan suhu. Bandingkan suhu ujung jauh setiap batang pada waktu yang sama.')
      :st.mode==='convection'?L('Pink rings track dye. The probe averages the upper quarter of the water. The simulation uses two simplified loops.','Cincin merah muda menandai pewarna. Alat ukur menampilkan suhu rata-rata seperempat bagian atas air. Simulasi ini memakai dua pola putaran sederhana.')
      :L('The tick marks the can to record. Rays show the direction of radiation. Compare both temperatures after the same exposure.','Tanda centang menunjukkan kaleng yang akan dicatat. Sinar menunjukkan arah radiasi. Bandingkan kedua suhu setelah lama penyinaran yang sama.');
    matSel.el.style.display = st.mode === 'conduction' ? '' : 'none';
    convRow.style.display = st.mode === 'convection' ? '' : 'none';
    lampS.el.style.display = st.mode === 'radiation' ? '' : 'none';
    canSel.el.style.display = st.mode === 'radiation' ? '' : 'none';
  }
  syncControls();

  const lab = labPanel({
    title: L('Heat transfer lab', 'Lab perpindahan kalor'),
    filename: 'heat-transfer-lab.csv',
    columns: [
      { key: 'mode', label: L('mode', 'cara') },
      { key: 'mat', label: L('material / surface', 'bahan / permukaan') },
      { key: 't', label: L('time (s)', 'waktu (s)'), format: (v) => v.toFixed(1) },
      { key: 'T', label: L('temperature on the thermometer (°C)', 'suhu pada termometer (°C)'), format: (v) => v.toFixed(1) },
    ],
    procedure: [
      L('Stop the clock after 30 s. Conduction: heat the copper rod, wait until the clock stops, and record.', 'Hentikan waktu setelah 30 s. Konduksi: panaskan batang tembaga, tunggu sampai waktunya berhenti, lalu catat.'),
      L('Do the same with steel, glass and wood.', 'Lakukan hal yang sama dengan baja, kaca, dan kayu.'),
      L('Convection: press Start again and add dye after a few seconds. Draw the path of the dye. Record after 30 s.', 'Konveksi: tekan Mulai lagi dan teteskan pewarna setelah beberapa detik. Gambarlah jalur pewarnanya. Catat setelah 30 s.'),
      L('Radiation: use the lamp at 100% for 30 s. Record the black can, then the shiny can.', 'Radiasi: gunakan lampu 100% selama 30 s. Catat kaleng hitam, lalu kaleng mengkilap.'),
      L('Set the lamp to 50%, press Start again, and record both cans after 30 s.', 'Atur lampu menjadi 50%, tekan Mulai lagi, lalu catat kedua kaleng setelah 30 s.'),
    ],
    predict: L('Which rod will be hottest at the far end after 30 seconds? Which can will get hotter under the lamp?',
      'Batang mana yang ujung jauhnya paling panas setelah 30 detik? Kaleng mana yang lebih panas di bawah lampu?'),
    conclude: L('In which of the three cases does the warm material itself move? In which case does heat need no material at all?', 'Pada kasus mana bahan yang hangat ikut bergerak? Pada kasus mana kalor tidak memerlukan bahan sama sekali?'),
    source: () => {
      if (st.mode === 'conduction') return { mode: tr(MODES.conduction), mat: tr(MATERIALS[st.mat].name), t: st.time, T: rod[CELLS - 1] };
      if (st.mode === 'convection') return { mode: tr(MODES.convection), mat: `${L('water', 'air')} (${st.heater ? L('heater on', 'pemanas nyala') : L('heater off', 'pemanas mati')})`, t: st.time, T: topTemp() };
      return { mode: tr(MODES.radiation), mat: st.can === 'black' ? L('black can', 'kaleng hitam') : L('shiny can', 'kaleng mengkilap'), t: st.time, T: cans[st.can] };
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt) => draw(dt));
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
