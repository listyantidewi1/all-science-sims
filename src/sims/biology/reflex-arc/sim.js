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

  // Geometry in canvas CSS px, recomputed every frame so the canvas can resize.
  function geo() {
    const W = cv.width, H = cv.height;
    const cx = W * 0.16;
    const g = { W, H, cx, brain: { x: cx, y: H * 0.12, rx: W * 0.06, ry: H * 0.095 }, cordTop: H * 0.22, cordBot: H * 0.97 };
    const lvl = effectorLevel();
    if (params.scene === 'knee') {
      g.seg = { x: cx, y: H * 0.58 };
      g.hip = { x: W * 0.33, y: H * 0.40 };
      g.knee = { x: W * 0.45, y: H * 0.60 };
      const ang = Math.PI / 2 - lvl * 0.95;
      const shin = H * 0.28;
      g.ankle = { x: g.knee.x + Math.cos(ang) * shin, y: g.knee.y + Math.sin(ang) * shin };
      g.receptor = { x: W * 0.39, y: H * 0.475 };
      g.effector = { x: W * 0.375, y: H * 0.53 };
      g.synapse = { x: cx + W * 0.012, y: H * 0.57 };
      g.motorCell = g.synapse;
      g.sensory = [g.receptor, { x: W * 0.285, y: H * 0.47 }, { x: cx + W * 0.055, y: H * 0.545 }, g.synapse];
      g.inter = null;
      g.motor = [g.motorCell, { x: cx + W * 0.055, y: H * 0.605 }, { x: W * 0.285, y: H * 0.555 }, g.effector];
      g.hammer = { x: W * 0.50, y: H * 0.635 };
    } else {
      g.seg = { x: cx, y: H * 0.36 };
      g.shoulder = { x: W * 0.33, y: H * 0.33 };
      g.elbow = { x: W * 0.41, y: H * 0.50 };
      const ang = 0.9 - lvl * 2.0;
      const fore = H * 0.19;
      g.hand = { x: g.elbow.x + Math.cos(ang) * fore, y: g.elbow.y + Math.sin(ang) * fore };
      g.plate = { x: W * 0.50, y: H * 0.70, w: W * 0.14, h: H * 0.045 };
      g.receptor = g.hand;
      g.effector = { x: W * 0.37, y: H * 0.405 };
      g.synapse = { x: cx + W * 0.012, y: H * 0.34 };
      g.motorCell = { x: cx + W * 0.012, y: H * 0.385 };
      g.sensory = [g.receptor, { x: g.elbow.x + W * 0.012, y: g.elbow.y - H * 0.03 }, { x: W * 0.34, y: H * 0.315 }, { x: cx + W * 0.055, y: H * 0.325 }, g.synapse];
      g.inter = [g.synapse, g.motorCell];
      g.motor = [g.motorCell, { x: cx + W * 0.055, y: H * 0.40 }, { x: W * 0.33, y: H * 0.36 }, g.effector];
    }
    const brainIn = { x: cx, y: g.brain.y + g.brain.ry * 0.4 };
    g.brainIn = brainIn;
    g.ascend = [g.synapse, { x: cx, y: g.seg.y - H * 0.03 }, { x: cx, y: g.cordTop }, brainIn];
    g.descend = [brainIn, { x: cx, y: g.cordTop }, { x: cx, y: g.seg.y + H * 0.03 }, g.motorCell];
    return g;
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
  function mono(px, bold) { return `${bold ? 'bold ' : ''}${Math.max(9, Math.round(px))}px ui-monospace, SFMono-Regular, Menlo, monospace`; }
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
  function limb(ctx, a, b, w) {
    ctx.strokeStyle = C.skin; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  }

  function drawScene(ctx, g) {
    const { W, H, cx } = g;
    const fs = clamp(W * 0.02, 12, 15);
    // Brain and spinal cord
    ctx.fillStyle = C.cord;
    ctx.beginPath(); ctx.roundRect(cx - W * 0.012, g.cordTop, W * 0.024, g.cordBot - g.cordTop, 6); ctx.fill();
    ctx.fillStyle = C.brain;
    ctx.beginPath(); ctx.ellipse(g.brain.x, g.brain.y, g.brain.rx, g.brain.ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.lineWidth = 1.5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(g.brain.x + i * g.brain.rx * 0.35, g.brain.y - g.brain.ry * 0.7);
      ctx.quadraticCurveTo(g.brain.x + i * g.brain.rx * 0.5, g.brain.y, g.brain.x + i * g.brain.rx * 0.3, g.brain.y + g.brain.ry * 0.7); ctx.stroke();
    }
    if (state.awareAt != null) { ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(g.brain.x, g.brain.y, g.brain.rx + 4, g.brain.ry + 4, 0, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = C.text; ctx.font = font(fs, true); ctx.textAlign = 'center';
    ctx.fillStyle=C.bg; ctx.fillText(T('Brain', 'Otak'), g.brain.x, g.brain.y + 4);
    ctx.save(); ctx.translate(cx - W * 0.085, (g.cordTop + g.cordBot) / 2); ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = C.dim; ctx.font = font(fs); ctx.fillText(T('Spinal cord', 'Sumsum tulang belakang'), 0, 0); ctx.restore();
    // Segment cross-section with grey matter
    const sx = g.seg.x, sy = g.seg.y, rx = W * 0.045, ry = H * 0.06;
    ctx.fillStyle = '#cbd5e1'; ctx.beginPath(); ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7c8ba1';
    ctx.beginPath(); ctx.ellipse(sx - rx * 0.35, sy - ry * 0.3, rx * 0.25, ry * 0.35, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(sx + rx * 0.35, sy - ry * 0.3, rx * 0.25, ry * 0.35, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(sx - rx * 0.35, sy + ry * 0.35, rx * 0.3, ry * 0.38, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(sx + rx * 0.35, sy + ry * 0.35, rx * 0.3, ry * 0.38, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(sx - rx * 0.4, sy - ry * 0.25, rx * 0.8, ry * 0.5);
    ctx.fillStyle = C.dim; ctx.font = font(fs * 0.85); ctx.textAlign = 'left';

    // Body part
    if (params.scene === 'knee') {
      limb(ctx, g.hip, g.knee, W * 0.05);
      limb(ctx, g.knee, g.ankle, W * 0.04);
      const foot = { x: g.ankle.x + (g.ankle.x - g.knee.x) * 0.0 + W * 0.04 * Math.cos(Math.atan2(g.ankle.y - g.knee.y, g.ankle.x - g.knee.x) - Math.PI / 2), y: g.ankle.y + W * 0.04 * Math.sin(Math.atan2(g.ankle.y - g.knee.y, g.ankle.x - g.knee.x) - Math.PI / 2) };
      limb(ctx, g.ankle, foot, W * 0.03);
      // hammer
      const swing = state.active && state.simMs < 12 ? 1 - state.simMs / 12 : (state.active ? 0 : 0.6);
      const hx = g.hammer.x + swing * W * 0.05, hy = g.hammer.y + swing * H * 0.08;
      ctx.strokeStyle = '#a16207'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + W * 0.05, hy + H * 0.09); ctx.stroke();
      ctx.fillStyle = '#374151'; ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.5); ctx.fillRect(-W * 0.012, -H * 0.03, W * 0.024, H * 0.06); ctx.restore();
    } else {
      // hot plate
      ctx.fillStyle = '#7f1d1d'; ctx.fillRect(g.plate.x - g.plate.w / 2, g.plate.y, g.plate.w, g.plate.h);
      ctx.fillStyle = '#ef4444'; ctx.fillRect(g.plate.x - g.plate.w / 2 + 3, g.plate.y + 3, g.plate.w - 6, g.plate.h * 0.4);
      ctx.strokeStyle = 'rgba(248,113,113,0.7)'; ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) {
        const x = g.plate.x + i * g.plate.w * 0.28, wob = Math.sin(now * 4 + i) * 3;
        ctx.beginPath(); ctx.moveTo(x, g.plate.y - 4); ctx.quadraticCurveTo(x + 5 + wob, g.plate.y - H * 0.03, x, g.plate.y - H * 0.055); ctx.stroke();
      }
      limb(ctx, g.shoulder, g.elbow, W * 0.045);
      limb(ctx, g.elbow, g.hand, W * 0.035);
      dot(ctx, g.hand, W * 0.02, C.skin, false);
    }
    // Neurons
    if (params.showBrain) { poly(ctx, g.ascend, 'rgba(167,139,250,0.55)', 3, [6, 5]); }
    poly(ctx, g.sensory, C.sensory, 3.5);
    if (g.inter) poly(ctx, g.inter, C.inter, 3.5);
    poly(ctx, g.motor, C.motor, 3.5);
    // cell bodies
    dot(ctx, g.sensory[g.sensory.length - 2], 6, C.sensory, false);
    dot(ctx, g.motorCell, 6, C.motor, false);
    if (g.inter) dot(ctx, g.synapse, 5, C.inter, false);
    // receptor and effector markers
    ctx.strokeStyle = C.sensory; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g.receptor.x, g.receptor.y, 9, 0, Math.PI * 2); ctx.stroke();
    const lvl = effectorLevel();
    ctx.fillStyle = `rgba(34,197,94,${0.25 + 0.6 * lvl})`;
    ctx.beginPath(); ctx.ellipse(g.effector.x, g.effector.y, W * 0.03 * (1 - 0.25 * lvl), H * 0.03 * (1 + 0.4 * lvl), params.scene === 'knee' ? 1.0 : 1.1, 0, Math.PI * 2); ctx.fill();
    // Short, fixed legend stays clear of the moving limbs.
    ctx.font=font(fs,true);ctx.textAlign='left';
    [ [C.sensory,T('Sensory','Sensorik')], [C.inter,T('Relay','Penghubung')], [C.motor,T('Motor','Motorik')] ].forEach(([color,label],i)=>{
      ctx.fillStyle=color;
      ctx.fillText(label,W*0.30,24+i*20);
    });
    // Pulses
    if (state.active) {
      const pr = state.reflex && pulsePos(state.reflex, g);
      if (pr) {
        const r = pr.waiting ? 7 + 3 * Math.sin(now * 12) : 7;
        dot(ctx, pr, r, '#fff7ed', true);
        ctx.fillStyle = C.text; ctx.font = font(fs); ctx.textAlign = 'left';
      }
      const pc = state.conscious && pulsePos(state.conscious, g);
      if (pc) {
        const r = pc.waiting ? 6 + 2 * Math.sin(now * 8) : 6;
        dot(ctx, pc, r, C.inter, true);
      }
    }
    ctx.textAlign = 'left';
  }

  function drawPanel(ctx, {W,H}) {
    const x=W*0.62, width=W-x-8, mid=x+width/2;
    const text=(s,y,color=C.text,size=14)=>{
      ctx.fillStyle=color;ctx.font=font(size,true);ctx.textAlign='center';
      ctx.fillText(s,mid,y,width-8);
    };
    ctx.fillStyle=C.panel;ctx.fillRect(x,8,width,H-16);
    text(T('Elapsed','Waktu'),33);
    text(state.active?num(state.clockStop??state.simMs,1)+' ms':'—',58,C.text,18);
    text('× '+params.slowmo,80,C.dim);
    const total=state.conscious?.total??state.reflex?.total??1;
    const bar=(name,y,pulse,color)=>{
      text(name,y,color);
      ctx.fillStyle=C.cord;ctx.fillRect(x+9,y+12,width-18,7);
      if (pulse) {
        ctx.fillStyle=color;
        ctx.fillRect(x+9,y+12,(width-18)*Math.min(pulse.total,state.simMs)/total,7);
      }
      text(pulse?.done?num(pulse.total,1)+' ms':'—',y+41);
    };
    bar(T('Reflex','Refleks'),112,state.reflex,C.ok);
    if(params.showBrain)bar(T('Via brain','Lewat otak'),181,state.conscious,C.inter);
    const rt=state.rt;
    ctx.fillStyle=rt.phase==='go'?'#075c3f':'#27354b';
    ctx.fillRect(x+6,H-111,width-12,93);
    text(T('Reaction test','Tes reaksi'),H-84);
    const cue=rt.phase==='go'?T('GO!','MULAI!'):rt.phase==='waiting'?T('Wait…','Tunggu…'):
      rt.phase==='done'?Math.round(rt.result)+' ms':rt.early?T('Too early','Terlalu cepat'):'—';
    text(cue,H-49,C.text,16);
    ctx.textAlign='left';
  }

  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height;
    if (W < 10 || H < 10) return;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    const g = geo();
    drawScene(ctx, g);
    drawPanel(ctx, g);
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
