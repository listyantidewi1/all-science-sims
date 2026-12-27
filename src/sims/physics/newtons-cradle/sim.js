import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { cradleTrial, speed, LENGTH, RADIUS } from './model.js';

const T = (en, id) => tr({ en, id });
const RAD = Math.PI / 180;
const SLOW = 0.5; // the swing is over in half a second: show it at half speed

export function mount(root) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage, controls);
  const cv = createCanvas(stage, { aspect: (w) => (w < 500 ? 1.15 : 16 / 9) });
  cv.canvas.setAttribute('role', 'img');
  const out = document.createElement('div');
  out.className = 'sim-readout';
  stage.append(out);

  const p = { count: 5, lifted: 1, angle: 40, drag: 0, side: 'left' };
  let trial, elapsed = 0, running = false, drawnSize = -1;

  const scale = () => Math.min((cv.width / 2 - 12) / (p.count * RADIUS + LENGTH * Math.sin(60 * RAD)), (cv.height - 56) / (LENGTH + RADIUS));
  const pivot = (i) => ({ x: cv.width / 2 + (i - (p.count - 1) / 2) * 2 * RADIUS * scale(), y: 36 });
  const place = (i) => {
    const at = pivot(i), { theta } = trial.balls[i];
    return { x: at.x + LENGTH * scale() * Math.sin(theta), y: at.y + LENGTH * scale() * Math.cos(theta) };
  };

  function draw() {
    drawnSize = cv.resizes;
    const { ctx, width: W, height: H } = cv, r = RADIUS * scale();
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);
    const first = pivot(0), last = pivot(p.count - 1);
    ctx.fillStyle = '#64748b';
    ctx.fillRect(first.x - r, first.y - 6, last.x - first.x + 2 * r, 6);
    trial.balls.forEach((ball, i) => {
      const top = pivot(i), at = place(i);
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(top.x, top.y);
      ctx.lineTo(at.x, at.y);
      ctx.stroke();
      const up = p.side === 'left' ? i < p.lifted : i >= p.count - p.lifted;
      ctx.beginPath();
      ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
      ctx.fillStyle = up ? '#38bdf8' : '#cbd5e1';
      ctx.fill();
      ctx.strokeStyle = '#0b1220';
      ctx.stroke();
    });

    const { before, after } = trial;
    const state = after ? (trial.done ? T('The far side has reached its highest point.', 'Sisi seberang sudah mencapai titik tertinggi.') : T('After the impact.', 'Sesudah tumbukan.'))
      : trial.time ? T('Swinging in.', 'Berayun masuk.') : T('Ready to drop.', 'Siap dilepas.');
    const describe = (name, m) => `${name}: ${m ? `${m.moving} × ${num(m.speed, 2)} m/s` : '–'}`;
    const lines = [
      `t = ${num(trial.time, 2)} s · ${state}`,
      describe(T('Moving in', 'Bergerak masuk'), before),
      describe(T('Moving out', 'Bergerak keluar'), after),
    ];
    out.replaceChildren(...lines.map((text) => { const el = document.createElement('p'); el.textContent = text; return el; }));
    cv.canvas.setAttribute('aria-label', `${T(`Row of ${p.count} hanging steel balls, ${p.lifted} lifted.`, `Deretan ${p.count} bola baja yang tergantung, ${p.lifted} diangkat.`)} ${lines.join('. ')}`);
  }

  function sync() {
    play.label = running ? { en: 'Pause', id: 'Jeda' } : { en: 'Let go', id: 'Lepaskan' };
    draw();
  }
  function reset() {
    trial = cradleTrial({ ...p, angle: p.angle * RAD });
    elapsed = 0;
    running = false;
    sync();
  }

  const play = button({ label: { en: 'Let go', id: 'Lepaskan' }, primary: true, onClick: () => { running = !running; sync(); } });
  const finish = button({ label: { en: 'Go to the highest point', id: 'Ke titik tertinggi' }, onClick: () => {
    if (trial.done) reset();
    trial.finish();
    elapsed = trial.time;
    running = false;
    sync();
  } });
  const count = slider({ label: { en: 'Number of balls', id: 'Jumlah bola' }, min: 3, max: 9, step: 1, value: p.count, onInput: (v) => {
    p.count = v;
    if (p.lifted > v - 1) { p.lifted = v - 1; lifted.value = p.lifted; }
    reset();
  } });
  const lifted = slider({ label: { en: 'Balls lifted', id: 'Bola yang diangkat' }, min: 1, max: 8, step: 1, value: p.lifted, onInput: (v) => {
    p.lifted = Math.min(v, p.count - 1); // one ball at least has to hang still
    if (p.lifted !== v) lifted.value = p.lifted;
    reset();
  } });
  const angle = slider({ label: { en: 'Release angle (°)', id: 'Sudut pelepasan (°)' }, min: 5, max: 60, step: 1, value: p.angle, onInput: (v) => { p.angle = v; reset(); } });
  const drag = slider({ label: { en: 'Air drag (1/s)', id: 'Hambatan udara (1/s)' }, key: 'air-drag', min: 0, max: 0.6, step: 0.01, value: p.drag, format: (v) => num(v, 2), onInput: (v) => { p.drag = v; reset(); } });

  const innermost = () => (p.side === 'left' ? p.lifted - 1 : p.count - p.lifted);
  const handle = dragHandle(cv.canvas, {
    hitTest(x, y) {
      let best = null, near = Math.max(RADIUS * scale(), 14);
      trial.balls.forEach((_, i) => { const at = place(i), d = Math.hypot(at.x - x, at.y - y); if (d < near) { near = d; best = i; } });
      return best;
    },
    handles: () => (trial.time ? [] : [{ id: innermost(), ...place(innermost()), label: T('Lifted balls', 'Bola yang diangkat') }]),
    onDrag(i, x, y) {
      // The ball takes along everything on the side it is pulled to.
      const top = pivot(i), lean = Math.atan2(x - top.x, Math.max(1, y - top.y)) / RAD;
      p.side = lean < 0 ? 'left' : 'right';
      const taken = p.side === 'left' ? i + 1 : p.count - i;
      if (taken < p.count) { p.lifted = taken; lifted.value = taken; }
      angle.apply(Math.round(Math.abs(lean)));
    },
    keyStep: 8,
  });

  const note = document.createElement('p');
  note.textContent = T(
    'Pull a ball sideways, or use the sliders. Each ball has a mass of 1 kg and hangs on a 0.50 m string. Playback is at half speed. The collisions in this model lose no energy.',
    'Tarik bola ke samping atau gunakan penggeser. Tiap bola bermassa 1 kg dan tergantung pada tali 0,50 m. Gerak ditampilkan setengah kecepatan. Tumbukan dalam model ini tidak menghilangkan energi.',
  );

  const lab = labPanel({
    title: { en: 'What comes out on the other side?', id: 'Apa yang keluar di sisi lain?' },
    filename: 'newtons-cradle.csv',
    predict: {
      en: 'You drop two balls together onto a row of three. What leaves on the far side: one fast ball, two balls, or all three? How fast, compared with the balls coming in?',
      id: 'Kamu melepas dua bola bersamaan ke deretan tiga bola. Apa yang keluar di sisi seberang: satu bola cepat, dua bola, atau ketiganya? Seberapa cepat dibandingkan bola yang masuk?',
    },
    procedure: [
      { en: 'Use 5 balls, 40° and no air drag. Lift 1 ball, go to the highest point and record.', id: 'Gunakan 5 bola, 40° dan tanpa hambatan udara. Angkat 1 bola, buka titik tertinggi, lalu catat.' },
      { en: 'Lift 2, 3 and 4 balls in turn. Record each time.', id: 'Angkat 2, 3, lalu 4 bola secara bergantian. Catat setiap kali.' },
      { en: 'Lift 2 balls again, now from 20°. Record.', id: 'Angkat lagi 2 bola, kali ini dari 20°. Catat.' },
      { en: 'Work out for the 2-ball row at 40°: what would the momentum and the kinetic energy be if one ball left at twice the speed?', id: 'Hitung untuk baris 2 bola pada 40°: berapa momentum dan energi kinetiknya jika satu bola keluar dengan kelajuan dua kali lipat?' },
    ],
    conclude: {
      en: 'Which outcome keeps both the momentum and the kinetic energy? Support your answer with the rows and with your own calculation.',
      id: 'Hasil mana yang menjaga momentum dan energi kinetik sekaligus? Dukung jawabanmu dengan data tabel dan hitunganmu sendiri.',
    },
    columns: [
      { key: 'lifted', label: { en: 'Balls in', id: 'Bola masuk' } },
      { key: 'angle', label: { en: 'Release (°)', id: 'Pelepasan (°)' } },
      { key: 'vIn', label: { en: 'Speed in (m/s)', id: 'Laju masuk (m/s)' }, format: (v) => num(v, 2) },
      { key: 'out', label: { en: 'Balls out', id: 'Bola keluar' } },
      { key: 'vOut', label: { en: 'Speed out (m/s)', id: 'Laju keluar (m/s)' }, format: (v) => num(v, 2) },
      { key: 'p', label: { en: 'Momentum out (kg·m/s)', id: 'Momentum keluar (kg·m/s)' }, format: (v) => num(v, 2) },
      { key: 'ek', label: { en: 'Kinetic energy out (J)', id: 'Energi kinetik keluar (J)' }, format: (v) => num(v, 2) },
      { key: 'rise', label: { en: 'Highest angle out (°)', id: 'Sudut tertinggi keluar (°)' }, format: (v) => num(v, 1) },
    ],
    graph: { x: 'lifted', y: 'out' },
    source() {
      if (!trial.done) throw new Error(T('Let the balls reach the highest point first.', 'Tunggu sampai bola mencapai titik tertinggi.'));
      const { before, after } = trial;
      return { lifted: before.moving, angle: p.angle, vIn: before.speed, out: after.moving, vOut: after.speed, p: after.momentum, ek: after.kinetic, rise: after.angle / RAD };
    },
  });

  controls.append(count.el, lifted.el, angle.el, drag.el, row(play, finish, button({ label: { en: 'Reset', id: 'Ulangi' }, onClick: reset })), note, lab.el);
  reset();
  const animation = loop((dt) => {
    if (running) {
      elapsed += dt * SLOW;
      trial.advanceTo(elapsed);
      // With drag the balls come to rest in the end: nothing is left to show.
      if (p.drag && elapsed > 30 / p.drag && trial.balls.every((b) => speed(b) < 1e-4)) { running = false; sync(); } else draw();
    } else if (cv.resizes !== drawnSize) draw();
  });
  animation.start();
  return () => { animation.stop(); handle.destroy(); cv.destroy(); };
}
