import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { advance, forces, slope, TRACK, TICK } from './model.js';

const T = (en, id) => tr({en, id});
const WINDOW = 8;

export function mount(rootEl) {
  const stage = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'sim-controls';
  rootEl.append(stage, controls);
  const cv = createCanvas(stage, {aspect: w => w < 520 ? 1 : 1.7});
  cv.canvas.setAttribute('role', 'img');
  const output = document.createElement('div');
  output.className = 'sim-readout';
  stage.append(output);

  const p = { F: 10, m: 2, friction: false };
  let x, v, t, done, running, tick, samples, phase, lastResize;
  function reset() {
    x = v = t = phase = 0;
    done = running = false;
    tick = 1;
    samples = [{x, v, t}];
    start.label = T('Start', 'Mulai');
    draw();
  }

  function change(key, value) {
    if (p[key] === value) return;
    p[key] = value;
    // Changing the load defines a fresh trial, without an artificial jump in momentum.
    if (key === 'm' || done) reset();
    else {
      phase = t === 0 ? 0 : samples.length;
      draw();
    }
  }

  function step(dt) {
    while (dt > 1e-9 && !done) {
      const untilTick = tick * TICK - t;
      const next = advance(x, v, forces(p, v).a, Math.min(dt, untilTick));
      if (v > 0 && next.v === 0) phase = samples.length;
      x = next.x;
      v = next.v;
      t += next.elapsed;
      dt -= next.elapsed;
      if (t >= tick * TICK - 1e-9) {
        samples.push({ x, v, t: tick++ * TICK });
        if (samples.length > WINDOW / TICK + 1) {
          samples.shift();
          phase = Math.max(0, phase - 1);
        }
      }
      if (next.done) {
        done = true;
        running = false;
        start.label = T('Start', 'Mulai');
      }
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    lastResize = cv.resizes;
    const { f, limit, net, a } = forces(p, v);
    const measured = slope(samples.slice(phase));
    const size = Math.min(16, Math.max(12, W / 48));
    const line = (x1, y1, x2, y2, color, width = 1) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    };
    const label = (s, at, y, align = 'center', color = '#cbd5e1') => {
      ctx.font = size + 'px system-ui, sans-serif';
      ctx.textAlign = align; ctx.fillStyle = color;
      ctx.fillText(s, at, y);
    };
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);
    // Force diagram uses one scale for all three arrows and stays visible at both track ends.
    const origin = W / 2, scale = (W / 2 - 24) / 50;
    function arrow(value, y, color) {
      if (!value) return;
      const end = origin + value * scale;
      const head = Math.sign(value) * Math.min(8, Math.abs(value * scale));
      line(origin, y, end, y, color, 3);
      for (const dir of [-1, 1]) line(end, y, end - head, y + dir * Math.abs(head) * 0.6, color, 2);
    }
    label('f', 12, 21, 'center', '#fb923c');
    label('F', W - 12, 21, 'center', '#4ade80');
    line(origin, 6, origin, 49, '#94a3b8');
    arrow(-f, 17, '#fb923c');
    arrow(p.F, 17, '#4ade80');
    label('ΣF', 12, 45, 'center', '#fbbf24');
    arrow(net, 41, '#fbbf24');
    if (!net) label('0 N', origin + 8, 45, 'left', '#fbbf24');
    const pad = Math.max(36, W * 0.09), px = (W - pad * 2) / TRACK;
    const trackY = H * 0.34;
    const cx = pad + x * px;
    line(pad, trackY, W - pad, trackY, '#94a3b8', 3);
    for (let i = 0; i <= TRACK; i += 2) {
      line(pad + i * px, trackY, pad + i * px, trackY + 5, '#94a3b8');
      label(i + ' m', pad + i * px, trackY + 19);
    }
    ctx.fillStyle = '#2563eb';
    ctx.beginPath(); ctx.roundRect(cx - 32, trackY - 38, 64, 27, 5); ctx.fill();
    label(num(p.m) + ' kg', cx, trackY - 19, 'center', '#fff');
    for (const offset of [-18, 18]) {
      const wx = cx + offset;
      ctx.fillStyle = '#475569';
      ctx.beginPath(); ctx.arc(wx, trackY - 7, 7, 0, 2 * Math.PI); ctx.fill();
      const angle = x * px / 7;
      line(wx, trackY - 7, wx + 6 * Math.cos(angle), trackY - 7 + 6 * Math.sin(angle), '#fff', 2);
    }
    const tapeY = trackY + 38;
    ctx.fillStyle = '#f8fafc'; ctx.fillRect(pad - 6, tapeY - 8, W - pad * 2 + 12, 16);
    ctx.fillStyle = '#0f172a';
    for (const point of samples) {
      ctx.beginPath(); ctx.arc(pad + point.x * px, tapeY, 2.4, 0, 2 * Math.PI); ctx.fill();
    }

    const left = 44, top = tapeY + 40, bottom = H - 31, right = W - 24;
    const maxV = Math.ceil(Math.max(1, v, ...samples.map(s => s.v)));
    const startTime = samples[0].t;
    const X = time => left + (time - startTime) / WINDOW * (right - left);
    const Y = speed => bottom - speed / maxV * (bottom - top);
    label('v (m/s)', left, top - 11, 'left');
    label('t (s)', right, top - 11, 'right');
    for (let i = 0; i <= 4; i++) {
      const speed = maxV * i / 4;
      line(left, Y(speed), right, Y(speed), '#334155');
      label(num(speed), left - 6, Y(speed) + 4, 'right');
      const time = startTime + 2 * i;
      line(X(time), top, X(time), bottom, '#334155');
      label(num(time, 1), X(time), bottom + 19);
    }
    samples.forEach((s, i) => {
      const prev = samples[i - 1];
      if (prev) line(X(prev.t), Y(prev.v), X(s.t), Y(s.v), '#38bdf8', 3);
    });
    if (measured !== null) {
      const first = samples[Math.max(phase, samples.length - 11)], last = samples.at(-1);
      line(X(first.t), Y(first.v), X(last.t), Y(first.v), '#fbbf24', 2);
      line(X(last.t), Y(first.v), X(last.t), Y(last.v), '#fbbf24', 2);
    }
    const lines = [
      't = ' + num(t, 2) + ' s · x = ' + num(x, 2) + ' m · v = ' + num(v, 2) + ' m/s',
      'F = ' + num(p.F) + ' N · f = ' + num(f, 2) + ' N · ΣF = ' + num(net, 2) + ' N',
      T('Calculated', 'Hasil hitung') + ' a = ' + num(a, 2) + ' m/s²',
      measured === null ? T('Run to collect four points.', 'Jalankan untuk mengumpulkan empat titik.')
        : T('Measured slope', 'Kemiringan terukur') + ' = ' + num(measured, 2) + ' m/s²',
    ];
    if (p.friction) lines.push(T('Static limit', 'Batas gesekan statis') + ' = ' + num(limit, 2) + ' N');
    if (done) lines.push(T('End of track. Start a new trial.', 'Ujung lintasan. Mulai percobaan baru.'));
    output.replaceChildren(...lines.map(text => {
      const el = document.createElement('p'); el.textContent = text; return el;
    }));
    cv.canvas.setAttribute('aria-label', T(
      'Cart on a 12 m track, force arrows, ticker tape and velocity graph. ',
      'Kereta pada lintasan 12 m, panah gaya, pita ketik dan grafik kecepatan. '
    ) + lines.join('. '));
  }

  const push = slider({ label: {en: 'Applied force F (N)', id: 'Gaya dorong F (N)'}, key: 'force', min: 0, max: 50, step: 1, value: p.F, onInput: F => change('F', F) });
  const mass = slider({ label: {en: 'Mass m (kg)', id: 'Massa m (kg)'}, key: 'mass', min: 1, max: 10, step: 0.5, value: p.m, format: v => num(v, 1), onInput: m => change('m', m) });
  const friction = toggle({ label: {en: 'Friction (μ = 0.2)', id: 'Gesekan (μ = 0,2)'}, key: 'friction', value: false, onChange: on => change('friction', on) });
  const start = button({ label: T('Start', 'Mulai'), primary: true, onClick() {
    if (done) reset();
    running = !running;
    start.label = running ? T('Pause', 'Jeda') : T('Start', 'Mulai');
  } });
  const note = document.createElement('p');
  note.textContent = T(
    'The arrows share a force scale. The tape and graph show the last 8 s, sampled every 0.1 s. Changing mass resets the cart. The model uses the same friction coefficient at rest and in motion.',
    'Panah gaya memakai skala yang sama. Pita dan grafik menampilkan 8 detik terakhir dengan selang 0,1 detik. Mengubah massa mengulang gerak dari awal. Koefisien gesekan saat diam dan bergerak dianggap sama.'
  );
  controls.append(push.el, mass.el, friction.el, row(start, button({label: T('Reset', 'Ulangi'), onClick: reset})), note);
  const fixed = v => num(v, 2);
  const lab = labPanel({
    title: { en: 'A push and a change of speed', id: 'Dorongan dan perubahan kelajuan' },
    filename: 'cart-force-and-slope.csv',
    columns: [
      {key:'F',label:'F (N)'}, {key:'m',label:'m (kg)',format:v=>num(v,1)},
      {key:'friction',label:{en:'Friction',id:'Gesekan'}},
      {key:'net',label:'ΣF (N)',format:fixed},
      {key:'a',label:{en:'Calculated (m/s²)',id:'Hasil hitung (m/s²)'},format:fixed},
      {key:'slope',label:{en:'Measured (m/s²)',id:'Terukur (m/s²)'},format:fixed},
      {key:'f',label:'f (N)',format:fixed},
      {key:'inverse',label:'1/m (kg⁻¹)',format:v=>num(v,3)},
    ],
    graph: {x:'inverse', y:'slope'},
    predict: {
      en: 'Two carts get the same push without friction. How will doubling the mass affect the slope of the velocity graph?',
      id: 'Dua kereta mendapat dorongan yang sama tanpa gesekan. Jika massanya dua kali lipat, bagaimana kemiringan grafik kecepatannya?',
    },
    procedure: [
      {en:'Turn friction off. Set 20 N and 1 kg. Reset, start and record after the measured slope appears.',id:'Matikan gesekan. Atur 20 N dan 1 kg. Tekan Ulangi lalu Mulai. Catat setelah kemiringan terukur muncul.'},
      {en:'Keep 20 N. Repeat at 2, 4 and 8 kg. Start again each time. Plot measured acceleration against 1/m.',id:'Pertahankan 20 N. Ulangi dengan 2, 4 dan 8 kg. Tekan Mulai setiap kali. Buat grafik percepatan terukur terhadap 1/m.'},
      {en:'At 4 kg switch friction on. Run from rest at 5 N, then from rest at 20 N. Record both trials. Compare f with its limit.',id:'Pada 4 kg nyalakan gesekan. Jalankan dari keadaan diam dengan 5 N, lalu dari diam dengan 20 N. Catat keduanya. Bandingkan f dengan batasnya.'},
    ],
    conclude: {
      en:'Use two rows with the same push to check your prediction. Use both friction trials to explain when the push is balanced.',
      id:'Gunakan dua baris dengan dorongan sama untuk memeriksa dugaanmu. Gunakan kedua percobaan dengan gesekan untuk menjelaskan kapan gaya seimbang.',
    },
    source() {
      const measured = slope(samples.slice(phase));
      if (measured === null) throw new Error(T('Run until four points are recorded.', 'Jalankan hingga ada empat titik.'));
      const { f, net, a } = forces(p, v);
      return { F:p.F, m:p.m, friction:p.friction ? T('On','Aktif') : T('Off','Mati'), net, a, slope:measured, f, inverse:1/p.m };
    },
  });
  controls.append(lab.el);
  reset();
  const animator = loop(dt => {
    if (running) { step(dt); draw(); }
    else if (lastResize !== cv.resizes) draw();
  });
  animator.start();
  return () => { animator.stop(); cv.destroy(); };
}
