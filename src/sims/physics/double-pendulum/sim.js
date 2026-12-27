import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, toggle, button, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { chaosTrial, bobs, APART, LIMIT } from './model.js';

const T = (en, id) => tr({ en, id });
const RAD = Math.PI / 180;
const FONT = '12px system-ui, -apple-system, Roboto, sans-serif';
const DIGITS = { 2: 0.01, 3: 0.001, 4: 0.0001, 5: 0.00001, 6: 0.000001, 7: 0.0000001 };

export function mount(root) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage, controls);
  const cv = createCanvas(stage, { aspect: (w) => (w < 560 ? 0.72 : 1.7) });
  cv.canvas.setAttribute('role', 'img');
  const out = document.createElement('div');
  out.className = 'sim-readout';
  stage.append(out);

  const p = { m1: 1, m2: 1, L1: 1, L2: 1, angle1: 90, angle2: 90, digits: '5', ghost: true, trail: true };
  let trial, elapsed = 0, running = false, drawnSize = -1, trails = { a: [], b: [] };
  const settings = () => ({ m1: p.m1, m2: p.m2, L1: p.L1, L2: p.L2, theta1: p.angle1 * RAD, theta2: p.angle2 * RAD, delta: DIGITS[p.digits] });

  // The pendulum is on the left with the graph beside it, or above the graph on a phone.
  function view() {
    const tall = cv.height > cv.width;
    const box = tall ? { w: cv.width, h: cv.height * 0.62 } : { w: cv.width * 0.5, h: cv.height };
    const graph = tall ? { x: 50, y: box.h + 26, w: cv.width - 72, h: cv.height - box.h - 62 } : { x: box.w + 54, y: 34, w: cv.width - box.w - 78, h: cv.height - 74 };
    return { cx: box.w / 2, cy: box.h / 2, scale: (Math.min(box.w, box.h) / 2 - 14) / (p.L1 + p.L2), graph };
  }
  function place(state) {
    const { cx, cy, scale } = view(), b = bobs(state, p);
    return { x1: cx + b.x1 * scale, y1: cy + b.y1 * scale, x2: cx + b.x2 * scale, y2: cy + b.y2 * scale };
  }

  function drawPendulum(state, color, dash) {
    const { ctx } = cv, { cx, cy } = view(), at = place(state);
    ctx.strokeStyle = ctx.fillStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(at.x1, at.y1);
    ctx.lineTo(at.x2, at.y2);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const [x, y, m] of [[at.x1, at.y1, p.m1], [at.x2, at.y2, p.m2]]) {
      ctx.beginPath();
      ctx.arc(x, y, 5 + 4 * Math.cbrt(m), 0, Math.PI * 2);
      if (dash.length) ctx.stroke(); else ctx.fill();
    }
  }
  function drawTrail(points, color) {
    const { ctx } = cv, { cx, cy, scale } = view();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(cx + x * scale, cy + y * scale);
    ctx.stroke();
  }
  /** The separation on a scale where each line is ten times the one below: steady growth by a factor is a straight climb. */
  function drawGraph() {
    const { ctx } = cv, { graph: g } = view(), low = -8, high = 1;
    const X = (t) => g.x + (g.w * t) / LIMIT;
    const Y = (gap) => g.y + (g.h * (high - Math.max(low, Math.min(high, Math.log10(gap || 1e-9))))) / (high - low);
    ctx.font = FONT;
    ctx.fillStyle = '#dbeafe';
    ctx.textAlign = 'left';
    ctx.fillText(T('Separation of the lower bobs (m)', 'Jarak kedua bola bawah (m)'), g.x - 38, g.y - 12);
    for (const [power, label] of [[-8, '10⁻⁸'], [-6, '10⁻⁶'], [-4, '10⁻⁴'], [-2, '10⁻²'], [0, '1']]) {
      const y = Y(10 ** power);
      ctx.fillStyle = '#334155';
      ctx.fillRect(g.x, y, g.w, 1);
      ctx.fillStyle = '#dbeafe';
      ctx.textAlign = 'right';
      ctx.fillText(label, g.x - 6, y + 4);
    }
    ctx.textAlign = 'center';
    for (let t = 0; t <= LIMIT; t += 10) ctx.fillText(t ? `${t} s` : '0', X(t), g.y + g.h + 18);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(g.x, Y(APART));
    ctx.lineTo(g.x + g.w, Y(APART));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#facc15';
    ctx.textAlign = 'left';
    ctx.fillText(num(APART, 2) + ' m', g.x + 4, Y(APART) - 4);
    ctx.strokeStyle = '#fca5a5';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (const [t, gap] of trial.history) ctx.lineTo(X(t), Y(gap));
    ctx.stroke();
  }

  function draw() {
    drawnSize = cv.resizes;
    const { ctx, width: W, height: H } = cv, { cx, cy } = view();
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);
    if (p.trail) {
      if (p.ghost) drawTrail(trails.b, 'rgba(252,165,165,0.45)');
      drawTrail(trails.a, 'rgba(56,189,248,0.55)');
    }
    drawPendulum(trial.a, '#38bdf8', []);
    if (p.ghost) drawPendulum(trial.b, '#fca5a5', [5, 3]);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.fill();
    drawGraph();

    const lines = [
      `t = ${num(trial.time, 1)} s · ${T('separation', 'jarak')} = ${trial.gap < 0.001 ? T('under 0.001 m', 'di bawah 0,001 m') : `${num(trial.gap, 3)} m`}`,
      trial.apartAt !== null ? `${T('0.10 m apart after', 'Berjarak 0,10 m setelah')} ${num(trial.apartAt, 2)} s`
        : trial.done ? T('Still less than 0.10 m apart after 30 s', 'Jaraknya tetap kurang dari 0,10 m setelah 30 s') : T('Not yet 0.10 m apart', 'Belum berjarak 0,10 m'),
    ];
    out.replaceChildren(...lines.map((text) => { const el = document.createElement('p'); el.textContent = text; return el; }));
    cv.canvas.setAttribute('aria-label', `${T('Double pendulum in solid blue, its copy in dashed red, and a graph of their separation.', 'Bandul ganda berwarna biru, salinannya bergaris putus-putus merah, dan grafik jarak keduanya.')} ${lines.join('. ')}`);
  }

  function sync() {
    play.label = running ? { en: 'Pause', id: 'Jeda' } : { en: 'Let go', id: 'Lepaskan' };
    draw();
  }
  function reset() {
    trial = chaosTrial(settings());
    trails = { a: [], b: [] };
    elapsed = 0;
    running = false;
    sync();
  }
  function go(to) {
    // Points 1/60 s apart keep the trail smooth, also when the button runs the whole trial at once.
    while (!trial.done && trial.time + 0.001 <= to + 5e-10) { // the model moves in whole milliseconds
      trial.advanceTo(Math.min(to, trial.time + 1 / 60));
      for (const k of ['a', 'b']) {
        const b = bobs(trial[k], p);
        trails[k].push([b.x2, b.y2]);
        if (trails[k].length > 480) trails[k].shift();
      }
    }
  }

  const play = button({ label: { en: 'Let go', id: 'Lepaskan' }, primary: true, onClick: () => {
    if (trial.done) reset();
    running = !running;
    sync();
  } });
  const finish = button({ label: { en: 'Run to 30 s', id: 'Jalankan sampai 30 s' }, onClick: () => { go(LIMIT); running = false; sync(); } });
  const set = (key) => (v) => { p[key] = v; reset(); };
  const angle1 = slider({ label: { en: 'Upper rod angle (°)', id: 'Sudut batang atas (°)' }, min: -180, max: 180, step: 1, value: p.angle1, onInput: set('angle1') });
  const angle2 = slider({ label: { en: 'Lower rod angle (°)', id: 'Sudut batang bawah (°)' }, min: -180, max: 180, step: 1, value: p.angle2, onInput: set('angle2') });
  const start = select({
    label: { en: 'Difference at the start (rad)', id: 'Selisih awal (rad)' }, key: 'start-difference', value: p.digits,
    options: Object.entries(DIGITS).map(([value, d]) => ({ value, label: num(d, Number(value)) })), onChange: set('digits'),
  });
  const two = (v) => num(v, 2), one = (v) => num(v, 1);
  const m1 = slider({ label: { en: 'Upper mass (kg)', id: 'Massa atas (kg)' }, key: 'mass-1', min: 0.1, max: 5, step: 0.1, value: p.m1, format: one, onInput: set('m1') });
  const m2 = slider({ label: { en: 'Lower mass (kg)', id: 'Massa bawah (kg)' }, key: 'mass-2', min: 0.1, max: 5, step: 0.1, value: p.m2, format: one, onInput: set('m2') });
  const L1 = slider({ label: { en: 'Upper rod (m)', id: 'Batang atas (m)' }, key: 'length-1', min: 0.3, max: 2, step: 0.05, value: p.L1, format: two, onInput: set('L1') });
  const L2 = slider({ label: { en: 'Lower rod (m)', id: 'Batang bawah (m)' }, key: 'length-2', min: 0.3, max: 2, step: 0.05, value: p.L2, format: two, onInput: set('L2') });
  const ghost = toggle({ label: { en: 'Show the copy', id: 'Tampilkan salinan' }, key: 'ghost-perturbed-copy', value: p.ghost, onChange: (v) => { p.ghost = v; draw(); } });
  const trail = toggle({ label: { en: 'Show trail', id: 'Tampilkan jejak' }, value: p.trail, onChange: (v) => { p.trail = v; draw(); } });

  for (const t of [ghost, trail]) t.el.style.minHeight = '44px'; // two checkboxes in a row, for a finger

  const handle = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const at = place(trial.a);
      if (Math.hypot(x - at.x2, y - at.y2) < 20) return 'lower';
      return Math.hypot(x - at.x1, y - at.y1) < 20 ? 'upper' : null;
    },
    handles() {
      const at = place(trial.a);
      return [{ id: 'upper', x: at.x1, y: at.y1, label: T('Upper bob', 'Bola atas') }, { id: 'lower', x: at.x2, y: at.y2, label: T('Lower bob', 'Bola bawah') }];
    },
    onStart() {
      if (!trial.time) return;
      // Take hold of a moving pendulum: it stops where it is, at the nearest whole degree.
      const whole = (rad) => Math.round(Math.atan2(Math.sin(rad), Math.cos(rad)) / RAD);
      const now = [whole(trial.a[0]), whole(trial.a[2])];
      angle1.apply(now[0]);
      angle2.apply(now[1]);
    },
    onDrag(id, x, y) {
      const { cx, cy } = view(), at = place(trial.a);
      const degrees = (dx, dy) => Math.round(Math.atan2(dx, dy) / RAD);
      if (id === 'upper') angle1.apply(degrees(x - cx, y - cy));
      else angle2.apply(degrees(x - at.x1, y - at.y1));
    },
    keyStep: 6,
  });

  const note = document.createElement('p');
  note.textContent = T(
    'Drag either bob or set the angles, measured from straight down. The dashed copy starts with its upper rod turned further by the difference you choose. Each line of the graph is 100 times the one below.',
    'Geser salah satu bola atau atur sudutnya, diukur dari arah lurus ke bawah. Batang atas salinan bergaris putus-putus mulai dengan tambahan sudut sebesar selisih pilihanmu. Setiap garis pada grafik bernilai 100 kali garis di bawahnya.',
  );

  const lab = labPanel({
    title: { en: 'How long can you predict the motion?', id: 'Berapa lama gerak ini bisa diprediksi?' },
    filename: 'double-pendulum.csv',
    predict: {
      en: 'You make the difference at the start ten times smaller. Do the two pendulums stay together ten times longer? Is your answer the same for a small swing and a large one?',
      id: 'Kamu membuat selisih awal sepuluh kali lebih kecil. Apakah kedua bandul tetap bersama sepuluh kali lebih lama? Apakah jawabanmu sama untuk ayunan kecil dan ayunan besar?',
    },
    procedure: [
      { en: 'Set both angles to 120°. Choose a difference of 0.01 rad, run to 30 s and record.', id: 'Atur kedua sudut 120°. Pilih selisih 0,01 rad, jalankan sampai 30 s, lalu catat.' },
      { en: 'Keep the angles. Repeat with 0.001, 0.0001, 0.00001 and 0.000001 rad.', id: 'Pertahankan sudutnya. Ulangi dengan 0,001; 0,0001; 0,00001 dan 0,000001 rad.' },
      { en: 'Set both angles to 10°. Repeat with 0.01 and 0.0001 rad.', id: 'Atur kedua sudut 10°. Ulangi dengan 0,01 dan 0,0001 rad.' },
    ],
    conclude: {
      en: 'About how many extra seconds did each ten times better start give at 120°? What does that say about forecasts far ahead, and what is different at 10°?',
      id: 'Kira-kira berapa detik tambahan yang diberikan setiap keadaan awal yang sepuluh kali lebih teliti pada 120°? Apa artinya bagi ramalan jangka panjang, dan apa yang berbeda pada 10°?',
    },
    columns: [
      { key: 'angle1', label: { en: 'Upper angle (°)', id: 'Sudut atas (°)' } },
      { key: 'angle2', label: { en: 'Lower angle (°)', id: 'Sudut bawah (°)' } },
      { key: 'delta', label: { en: 'Difference (rad)', id: 'Selisih (rad)' }, format: (v) => num(v, 7).replace(/0+$/, '') },
      { key: 'digits', label: { en: 'Decimal places', id: 'Angka desimal' } },
      { key: 'time', label: { en: 'Time to 0.10 m (s)', id: 'Waktu sampai 0,10 m (s)' }, format: (v) => num(v, 2) },
      { key: 'result', label: { en: 'Result at 30 s', id: 'Hasil pada 30 s' } },
    ],
    graph: { x: 'digits', y: 'time' },
    source() {
      if (!trial.done) throw new Error(T('Run to 30 s first.', 'Jalankan sampai 30 s dahulu.'));
      return {
        angle1: p.angle1, angle2: p.angle2, delta: DIGITS[p.digits], digits: Number(p.digits), time: trial.apartAt,
        result: trial.apartAt === null ? T('Stayed together', 'Tetap bersama') : T('Separated', 'Terpisah'),
      };
    },
  });

  controls.append(angle1.el, angle2.el, start.el, m1.el, m2.el, L1.el, L2.el, ghost.el, trail.el,
    row(play, finish, button({ label: { en: 'Reset', id: 'Ulangi' }, onClick: reset })), note, lab.el);
  reset();
  const animation = loop((dt) => {
    if (running) {
      elapsed += dt;
      go(elapsed);
      if (trial.done) { running = false; sync(); } else draw();
    } else if (cv.resizes !== drawnSize) draw();
  });
  animation.start();
  return () => { animation.stop(); handle.destroy(); cv.destroy(); };
}
