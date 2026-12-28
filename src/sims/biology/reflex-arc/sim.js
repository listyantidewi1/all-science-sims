import { anatomy, geometry } from './anatomy.js';
import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, select, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';

import { SCENES, C, buildStages } from './model.js';

export function mount(rootEl) {
  const canvasWrap = document.createElement('div');
  rootEl.appendChild(canvasWrap);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);
  const cv = createCanvas(canvasWrap, { aspect: w=>Math.min(1.6,w/390) });
  const T = (en, id) => (getLocale() === 'id' ? id : en);
  const tr = (o) => (getLocale() === 'id' ? o.id : o.en);

  const params = { scene: 'knee', vSens: 80, vMotor: 80, brainMs: 150, slowmo: 50, showBrain: true };
  const state = {
    active: false,        // a stimulus has been fired and the sim clock is running
    simMs: 0,             // simulated time since the stimulus (ms)
    clockStop: null,      // simMs at which the stopwatch froze
    reflex: null, conscious: null,
    effectorT: null,      // simMs when the muscle was activated
    awareAt: null,        // simMs when the brain received the signal
    results: { reflex: null, conscious: null, reaction: null },
    rt: { phase: 'idle', goAt: 0, goTime: 0, result: null, early: false, msg: '' },
    labRow: 'reflex',
  };
  let now = 0, paused = false;
  function setPaused(v) {
    paused = v;
    pauseB.label = v ? {en:'Resume',id:'Lanjutkan'} : {en:'Pause',id:'Jeda'};
  }
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const report = document.createElement('p');
  report.className = 'sim-readout';
  report.setAttribute('aria-live','polite');
  canvasWrap.append(report);
  cv.canvas.setAttribute('role','img');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const safe = (v) => (Number.isFinite(v) ? v : 0);

  // Effector contraction level 0..1 (sim time). Knee: a twitch; hand: stays withdrawn.
  function effectorLevel() {
    if (state.effectorT == null) return 0;
    const t = state.simMs - state.effectorT;
    if (t < 0) return 0;
    if (params.scene === 'hand') return clamp(t / 60, 0, 1);
    if (t < 40) return t / 40;
    if (t < 140) return 1;
    return clamp(1 - (t - 140) / 200, 0, 1);
  }

  function alongPath(pts, f) {
    let total = 0; const segs = [];
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y); segs.push(d); total += d; }
    if (!(total > 0)) return pts[0];
    let target = clamp(f, 0, 1) * total;
    for (let i = 0; i < segs.length; i++) {
      if (target <= segs[i] || i === segs.length - 1) {
        const u = segs[i] > 0 ? clamp(target / segs[i], 0, 1) : 0;
        return { x: pts[i].x + (pts[i + 1].x - pts[i].x) * u, y: pts[i].y + (pts[i + 1].y - pts[i].y) * u };
      }
      target -= segs[i];
    }
    return pts[pts.length - 1];
  }

  function pulsePos(p, g) {
    const t = state.simMs;
    for (const s of p.stages) {
      if (t >= s.start && t < s.start + s.dur) {
        if (s.kind === 'travel') return { ...alongPath(g[s.path], safe((t - s.start) / s.dur)), stage: s };
        return { ...g[s.at], stage: s, waiting: true };
      }
    }
    return null;
  }

  function reset() {
    setPaused(false);
    state.active = false; state.simMs = 0; state.clockStop = null;
    state.reflex = null; state.conscious = null; state.effectorT = null; state.awareAt = null;
    state.rt.phase = 'idle'; state.rt.msg = ''; state.rt.early = false; state.results.reaction = null;
    state.results.reflex = null; state.results.conscious = null;
  }
  function fire() {
    reset();
    state.active = true;
    state.reflex = buildStages(params,false);
    state.conscious = params.showBrain ? buildStages(params,true) : null;
  }

  function step(dt) {
    if (state.active && !paused) {
      state.simMs += dt * 1000 / Math.max(1, params.slowmo);
      const r = state.reflex, c = state.conscious, sc = SCENES[params.scene];
      if (r && !r.done && state.simMs >= r.total) {
        r.done = true; state.effectorT = r.total;
        state.results.reflex = { pathway: T('Reflex arc','Lengkung refleks'), brain: 0, scene: tr(sc.name), dist: r.dist, vs: params.vSens, vm: params.vMotor, syn: r.synapses, time: r.total };
      }
      if (c) {
        if (state.awareAt == null && state.simMs >= c.awareAt) state.awareAt = c.awareAt;
        if (!c.done && state.simMs >= c.total) {
          c.done = true;
          state.results.conscious = { pathway: T('Via brain','Lewat otak'), brain: params.brainMs, scene: tr(sc.name), dist: c.dist, vs: params.vSens, vm: params.vMotor, syn: c.synapses, time: c.total };
        }
      }
      if (state.clockStop == null && r && r.done && (!c || c.done)) state.clockStop = c ? c.total : r.total;
    }
    // Reaction-time test runs in real time.
    const rt = state.rt;
    if (rt.phase === 'waiting' && performance.now()/1000 >= rt.goAt) { rt.phase = 'go'; rt.goTime = performance.now(); }
    if (rt.phase === 'go' && performance.now() - rt.goTime > 3000) { rt.phase = 'idle'; rt.msg = T('Too slow! Try again.', 'Terlalu lambat! Coba lagi.'); }
  }

  function react() {
    const rt = state.rt;
    if (rt.phase === 'go') {
      rt.result = performance.now() - rt.goTime; rt.phase = 'done'; rt.msg = '';
      state.results.reaction = { pathway: T('Reaction test','Tes reaksi'), brain: null, scene: '-', dist: null, vs: null, vm: null, syn: null, time: rt.result };
    } else if (rt.phase === 'waiting') {
      rt.phase = 'idle'; rt.early = true; rt.msg = T('Too early! Wait for Go.', 'Terlalu cepat! Tunggu Mulai.');
    }
  }
  function startTest() {
    const rt = state.rt;
    state.results.reaction = null; rt.result = null;
    rt.phase = 'waiting'; rt.goAt = performance.now()/1000 + 1 + Math.random() * 2.5; rt.msg = ''; rt.early = false;
  }

  // ---------- drawing ----------
  function font(px, bold) { return `${bold ? 'bold ' : ''}${Math.max(9, Math.round(px))}px system-ui, -apple-system, Roboto, sans-serif`; }
  function poly(ctx, pts, color, w, dash) {
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.setLineDash(dash || []);
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
    ctx.setLineDash([]);
  }
  function dot(ctx, p, r, color, glow) {
    if (glow) { ctx.shadowColor = color; ctx.shadowBlur = r * 2.5; }
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
  }
  function drawScene(ctx) {
    const knee = params.scene==='knee', level = effectorLevel();
    const g = geometry(knee,level);
    const tap = state.active ? clamp(1-state.simMs/15,0,1) : .84;
    anatomy(ctx,knee,level,tap,params.showBrain);
    const path = (points,color,dash) => {
      poly(ctx,points,'#0b1220bc',5);
      poly(ctx,points,color,2.8,dash);
    };
    if (params.showBrain) {
      path(g.ascend,C.inter,[4,4]);
      path(g.descend,C.inter,[4,4]);
    }
    path(g.sensory,C.sensory);
    if(g.inter) path(g.inter,C.inter);
    path(g.motor,C.motor);
    for(const [p,col] of [[g.receptor,C.sensory],[g.effector,C.motor],[g.motorCell,C.motor]]) {
      dot(ctx,p,6,C.bg);
      dot(ctx,p,4,col);
    }
    if(g.inter) dot(ctx,g.synapse,4,C.sensory);
    if(knee) {
      ctx.strokeStyle=C.sensory; ctx.lineWidth=2;
      ctx.beginPath(); ctx.ellipse(g.receptor.x,g.receptor.y,12,6,0,0,2*Math.PI); ctx.stroke();
    }
    const text = (msg,x,y,color=C.text)=>{
      ctx.font=font(14,true);ctx.fillStyle=color;ctx.textAlign='center';ctx.fillText(msg,x,y);
    };
    text(T('Brain','Otak'),117,50);
    T('Spinal cord','Sumsum tulang|belakang').split('|').forEach((word,i)=>text(word,62,244+i*16));
    text(T('← Sensory','← Sensorik'),162,24,C.sensory);
    text(T('Motor →','Motorik →'),282,24,C.motor);
    if(!knee) {
      poly(ctx,[{x:49,y:147},{x:86,y:211},{x:92,y:211}],C.inter,1.4,[2,4]);
      text(T('Relay','Penghubung'),143,216,C.inter);
    }
    const pulse=(p,color)=>{
      if(!p)return;
      const at=pulsePos(p,g);
      if(!at)return;
      const radius=at.waiting?7+1.5*Math.sin(now*8):6;
      dot(ctx,at,radius+2,C.bg);
      dot(ctx,at,radius,color,true);
    };
    pulse(state.conscious,C.inter);
    pulse(state.reflex,'#fff7ed');
  }

  function drawPanel(ctx,W,H,side) {
    const w=side?W*.31:W, x=W-w, y=side?0:H-100;
    const text=(s,u,v,color=C.text,size=14)=>{
      ctx.fillStyle=color; ctx.font=font(size,true); ctx.textAlign='center';
      ctx.fillText(s,u,v,w-12);
    };
    ctx.fillStyle=C.panel;ctx.fillRect(x,y,w,H-y);
    const elapsed=state.active?num(state.clockStop??state.simMs,1)+' ms':'—';
    text(T('Elapsed','Waktu')+'  '+elapsed+'   × '+params.slowmo,x+w/2,y+(side?40:18));
    const total=state.conscious?.total??state.reflex?.total??1;
    const bar=(name,i,pulse,color)=>{
      const mid=side?x+w/2:w*(params.showBrain ? .25+.5*i : .5);
      const top=side?H*(.24+i*.22):y+40;
      const width=side?w-32:w*.41;
      text(name,mid,top,color);
      ctx.fillStyle='#4d5e78';ctx.fillRect(mid-width/2,top+6,width,5);
      if (pulse) {
        ctx.fillStyle=color;
        ctx.fillRect(mid-width/2,top+6,width*Math.min(pulse.total,state.simMs)/total,5);
      }
      text(pulse?.done?num(pulse.total,1)+' ms':'—',mid,top+26);
    };
    bar(T('Reflex','Refleks'),0,state.reflex,C.ok);
    if(params.showBrain)bar(T('Via brain','Lewat otak'),1,state.conscious,C.inter);
    const rt=state.rt;
    ctx.fillStyle=rt.phase==='go'?'#075c3f':'#27354b';
    ctx.fillRect(x+4,side?H-103:H-24,w-8,side?99:24);
    const cue=rt.phase==='go'?T('GO!','MULAI!'):rt.phase==='waiting'?T('Wait…','Tunggu…'):
      rt.phase==='done'?Math.round(rt.result)+' ms':rt.early?T('Too early','Terlalu cepat'):'—';
    const title=T('Reaction test','Tes reaksi');
    if(side) {
      text(title,x+w/2,H-69);
      text(cue,x+w/2,H-35,C.text,17);
    } else text(title+'   '+cue,w/2,H-7);
  }

  let lastFrame;
  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    const finished = state.clockStop!=null && state.simMs>=state.effectorT+340;
    const key = [cv.resizes,params.scene,params.showBrain,params.slowmo,
      finished?state.clockStop:state.simMs,finished,state.active,state.rt.phase,
      state.rt.result,state.rt.early,state.rt.msg,getLocale()].join('/');
    if(key===lastFrame)return;
    lastFrame=key;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const side = W>=540, width = side?W*.69:W, height = side?H:H-100;
    const scale = Math.min(width/350,height/280);
    ctx.save();
    ctx.translate((width-350*scale)/2,(height-280*scale)/2);
    ctx.scale(scale,scale);
    drawScene(ctx);
    ctx.restore();
    drawPanel(ctx,W,H,side);
    const scene = SCENES[params.scene];
    const budget = state.reflex?.done ? state.reflex.stages.map(s=>T(...s.label)+' '+num(s.dur,2)+' ms').join(' + ') : '';
    const readings = Object.values(state.results).filter(Boolean).map(r=>r.pathway+' '+num(r.time,1)+' ms');
    const cue = state.rt.phase==='go' ? T('Go!','Mulai!') : state.rt.phase==='waiting' ? T('Wait…','Tunggu…') : state.rt.msg;
    const text = [tr(scene.name), tr(scene.stimulus), tr(scene.receptor), tr(scene.effector), ...readings, cue, budget].filter(Boolean).join(' · ');
    if (report.textContent !== text) {
      report.textContent = text;
      cv.canvas.setAttribute('aria-label',text);
    }
  }

  // Pointer: clicking anywhere on the canvas counts as a reaction when the light is green.
  cv.canvas.style.touchAction = 'manipulation';
  const onDown = () => { if (state.rt.phase === 'go' || state.rt.phase === 'waiting') react(); };
  cv.canvas.addEventListener('pointerdown', onDown);

  // ---------- controls ----------
  const sceneSel = select({
    label: { en: 'Scene', id: 'Adegan' }, key: 'scene', value: 'knee',
    options: [{ value: 'knee', label: { en: 'Knee-jerk (hammer tap)', id: 'Refleks lutut' } }, { value: 'hand', label: { en: 'Hot plate (hand withdrawal)', id: 'Menarik tangan (simulasi)' } }],
    onChange: (v) => { params.scene = v; reset(); },
  });
  const vsS = slider({ label: { en: 'Sensory neuron speed (m/s)', id: 'Kecepatan neuron sensorik (m/s)' }, key: 'vs', min: 1, max: 120, step: 1, value: params.vSens, onInput: (v) => { params.vSens = v; reset(); } });
  const vmS = slider({ label: { en: 'Motor neuron speed (m/s)', id: 'Kecepatan neuron motorik (m/s)' }, key: 'vm', min: 1, max: 120, step: 1, value: params.vMotor, onInput: (v) => { params.vMotor = v; reset(); } });
  const myel = button({ label: { en: 'Fast (80 m/s)', id: 'Cepat (80 m/s)' }, onClick: () => { vsS.apply(80); vmS.apply(80); } });
  const unmyel = button({ label: { en: 'Slow (2 m/s)', id: 'Lambat (2 m/s)' }, onClick: () => { vsS.apply(2); vmS.apply(2); } });
  const brainS = slider({ label: { en: 'Brain processing (ms)', id: 'Pemrosesan otak (ms)' }, key: 'brain', min: 50, max: 400, step: 10, value: params.brainMs, onInput: (v) => { params.brainMs = v; reset(); } });
  const slowS = slider({ label: { en: 'Slow motion (×)', id: 'Gerak lambat (×)' }, key: 'slowmo', min: 1, max: 200, step: 1, value: params.slowmo, onInput: (v) => { params.slowmo = v; } });
  const brainT = toggle({ label: { en: 'Show conscious route via brain', id: 'Tampilkan jalur sadar lewat otak' }, key: 'via-brain', value: true, onChange: (v) => { params.showBrain = v; reset(); } });
  const fireB = button({ label: { en: 'Stimulus!', id: 'Beri rangsangan' }, primary: true, onClick: fire });
  const pauseB=button({label:{en:'Pause',id:'Jeda'},onClick:()=>{
    if (state.active) setPaused(!paused);
  }});
  const finishB=button({label:{en:'Finish trial',id:'Selesaikan percobaan'},onClick:()=>{
    if(!state.active)fire();
    setPaused(false);
    state.simMs=(state.conscious??state.reflex).total+400;
    step(0);draw();
  }});
  const resetB = button({ label: { en: 'Reset', id: 'Atur ulang' }, onClick: reset });
  const startRT = button({ label: { en: 'Start reaction test', id: 'Mulai tes reaksi' }, onClick: startTest });
  const reactB = button({ label: { en: 'React!', id: 'Reaksi!' }, onClick: react });
  const labSel = select({
    label: { en: 'Lab row to record', id: 'Baris yang dicatat' }, key: 'lab-row', value: 'reflex',
    options: [{ value: 'reflex', label: { en: 'Reflex arc result', id: 'Hasil refleks' } }, { value: 'conscious', label: { en: 'Conscious route result', id: 'Hasil jalur sadar' } }, { value: 'reaction', label: { en: 'Reaction test result', id: 'Hasil tes reaksi' } }],
    onChange: (v) => { state.labRow = v; },
  });
  ctrlPanel.append(sceneSel.el, row(fireB, pauseB, finishB, resetB), vsS.el, vmS.el, row(myel, unmyel), brainS.el, slowS.el, brainT.el, row(startRT, reactB), labSel.el);

  const hint = document.createElement('p');
  hint.textContent = T('Diagram not to scale. Use only the simulation. Never touch a hot surface. Each knee fibre is 0.6 m and each hand fibre 0.8 m. Allow 0.7 ms per spinal synapse, 0.3 ms for the hand relay and 1 ms at the muscle. Speeds are hypothetical. The timer ends at muscle activation.',
    'Gambar tidak berskala. Gunakan simulasi saja. Jangan sentuh permukaan panas. Panjang tiap serabut lutut 0,6 m dan tangan 0,8 m. Tambahkan 0,7 ms per sinapsis spinal, 0,3 ms untuk neuron penghubung tangan dan 1 ms di otot. Kecepatan hanya contoh. Waktu berakhir saat otot mulai aktif.');
  ctrlPanel.prepend(hint);
  const lab = labPanel({
    title: {en:'Where does the time go?', id:'Waktu terpakai di mana?'},
    filename: 'reflex-timing.csv',
    columns: [
      { key: 'pathway', label: { en: 'Pathway', id: 'Jalur' } },
      { key: 'scene', label: { en: 'Scene', id: 'Adegan' } },
      { key: 'dist', label: { en: 'Main fibre length (m)', id: 'Panjang serabut utama (m)' }, format: (v) => v.toFixed(1) },
      { key: 'vs', label: { en: 'v sensory (m/s)', id: 'v sensorik (m/s)' } },
      { key: 'vm', label: { en: 'v motor (m/s)', id: 'v motorik (m/s)' } },
      { key: 'syn', label: { en: 'Spinal synapses', id: 'Sinapsis spinal' } },
      { key: 'brain', label: {en:'Brain delay (ms)',id:'Jeda otak (ms)'} },
      { key: 'time', label: { en: 'Time (ms)', id: 'Waktu (ms)' }, format: (v) => v.toFixed(1) },
    ],
    predict: {en:'Will halving both speeds exactly double reflex time?',id:'Jika kedua kecepatan menjadi separuh, apakah waktu refleks tepat dua kali lipat?'},
    procedure: [
      {en:'Use the knee at 80 m/s in both directions. Give a stimulus. Record the reflex, then select and record the completed brain route.',id:'Gunakan lutut dengan kecepatan 80 m/s pada kedua arah. Beri rangsangan. Catat refleks, lalu pilih dan catat jalur otak setelah selesai.'},
      {en:'Select reflex again. Set both speeds to 40 m/s. Give a new stimulus and record. Keep these speeds for a hand trial.',id:'Pilih kembali refleks. Atur kedua kecepatan ke 40 m/s. Beri rangsangan baru dan catat. Pertahankan kecepatan ini untuk percobaan tangan.'},
      {en:'Optional: run three reaction tests. Press React when Go appears. Compare the middle time after sorting all three.',id:'Pilihan tambahan, lakukan tiga tes reaksi. Tekan Reaksi saat Mulai muncul. Urutkan tiga waktu lalu bandingkan nilai tengahnya.'},
    ],
    conclude: {en:'Separate distance divided by speed from fixed delays. Why is the hand comparison affected by more than one change?',id:'Pisahkan waktu tempuh dari jeda tetap. Mengapa ada lebih dari satu perubahan saat kamu beralih ke tangan?'},
    source: () => {
      const result = state.results[state.labRow];
      if (!result) throw new Error(T('Complete the selected route or test first.','Selesaikan jalur atau tes yang kamu pilih dahulu.'));
      return result;
    },
  });
  ctrlPanel.appendChild(lab.el);

  const animator = loop((dt, t) => { if (!reduced && !paused && state.active) now=t; step(dt); draw(); });
  animator.start();
  return () => { animator.stop(); cv.canvas.removeEventListener('pointerdown', onDown); cv.destroy(); };
}
