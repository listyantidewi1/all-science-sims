import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, button, row, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { num, tr } from '../../../i18n/index.js';
import { orbitTrial, KMS } from './model.js';

const T = (en, id) => tr({ en, id });
const ARROW = 0.025; // AU on the picture for each km/s
const RATE = 0.25;   // years per second at playback speed 1

export function mount(root) {
  const stage = document.createElement('div'), controls = document.createElement('div');
  controls.className = 'sim-controls';
  root.append(stage, controls);
  const cv = createCanvas(stage, { aspect: (w) => (w < 500 ? 1 : 1.5) });
  cv.canvas.setAttribute('role', 'img');
  const out = document.createElement('div');
  out.className = 'sim-readout';
  stage.append(out);

  const p = { mass: 1, r: 1, v: 25, angle: 90, speed: 1, trail: true };
  let trial, elapsed = 0, running = false, drawnSize = -1, held = null;

  const tip = () => {
    const a = (p.angle * Math.PI) / 180;
    return { x: p.r + ARROW * p.v * Math.cos(a), y: ARROW * p.v * Math.sin(a) };
  };
  /** How many AU fit between the star and the edge. The picture zooms out as the planet moves away, never before. */
  function reach() {
    if (held) return held;
    if (trial.time) return Math.max(2.4, 1.12 * trial.far);
    const t = tip();
    return Math.max(2.4, 1.12 * Math.max(Math.abs(t.x), Math.abs(t.y)));
  }
  const scale = () => Math.min(cv.width, cv.height) / 2 / reach();
  const at = (x, y) => ({ x: cv.width / 2 + x * scale(), y: cv.height / 2 - y * scale() });

  function arrow(from, to, color) {
    const { ctx } = cv, a = Math.atan2(to.y - from.y, to.x - from.x);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    for (const side of [2.6, -2.6]) { ctx.moveTo(to.x, to.y); ctx.lineTo(to.x + 9 * Math.cos(a + side), to.y + 9 * Math.sin(a + side)); }
    ctx.stroke();
  }
  /** After one full turn: the areas swept in a twelfth of the period, around the nearest and around the farthest point. */
  function sectors() {
    if (trial.end !== 'orbit') return [];
    const dt = trial.period / 12, size = (q) => Math.hypot(q.x, q.y);
    const near = trial.path.reduce((a, b) => (size(b) < size(a) ? b : a)), far = trial.path.reduce((a, b) => (size(b) > size(a) ? b : a));
    return [near, far].map((q) => trial.sector(Math.max(0, Math.min(trial.period - dt, q.t - dt / 2)), dt));
  }
  const fate = () => ({
    orbit: T('Came back to its start', 'Kembali ke titik awal'),
    star: T('Fell into the star', 'Jatuh ke bintang'),
    escape: T('Left for good', 'Pergi selamanya'),
  })[trial.end];

  function draw() {
    drawnSize = cv.resizes;
    const { ctx, width: W, height: H } = cv, star = at(0, 0);
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, W, H);
    ctx.font = '12px system-ui, -apple-system, Roboto, sans-serif';
    ctx.lineWidth = 1;
    const ring = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find((d) => d * 2.4 >= reach()) ?? 1000;
    ctx.strokeStyle = '#475569';
    ctx.setLineDash([3, 5]);
    ctx.beginPath();
    ctx.arc(star.x, star.y, ring * scale(), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#cbd5e1';
    ctx.textAlign = 'center';
    ctx.fillText(`${num(ring)} AU`, star.x, star.y + ring * scale() - 6);

    const swept = sectors();
    swept.forEach(({ points }, i) => {
      ctx.fillStyle = i ? 'rgba(52,211,153,0.45)' : 'rgba(251,191,36,0.45)';
      ctx.beginPath();
      ctx.moveTo(star.x, star.y);
      for (const q of points) { const s = at(q.x, q.y); ctx.lineTo(s.x, s.y); }
      ctx.closePath();
      ctx.fill();
    });
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(star.x, star.y, 8, 0, Math.PI * 2);
    ctx.fill();
    if (p.trail) {
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (const q of trial.path) { const s = at(q.x, q.y); ctx.lineTo(s.x, s.y); }
      ctx.stroke();
    }
    const planet = at(trial.s[0], trial.s[1]);
    if (!trial.time) { const t = tip(); arrow(planet, at(t.x, t.y), '#34d399'); }
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(planet.x, planet.y, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const now = Math.hypot(trial.s[0], trial.s[1]);
    const lines = [
      `t = ${num(trial.time, 2)} ${T('yr', 'thn')} · r = ${num(now, 2)} AU · v = ${num(Math.hypot(trial.s[2], trial.s[3]) * KMS, 1)} km/s`,
      `E = ${num(Math.round(trial.energy * KMS ** 2) || 0)} MJ/kg${trial.end ? ` · ${fate()}` : ''}`,
    ];
    if (trial.end === 'orbit') {
      lines.push(`${T('Nearest', 'Terdekat')} ${num(trial.near, 2)} AU · ${T('farthest', 'terjauh')} ${num(trial.far, 2)} AU · T = ${num(trial.period, 3)} ${T('yr', 'thn')}`);
      lines.push(`${T('Shaded areas, each swept in T/12', 'Daerah berwarna, masing-masing disapu dalam T/12')}: ${swept.map((s) => num(s.area, 3)).join(T(' and ', ' dan '))} AU²`);
    }
    out.replaceChildren(...lines.map((text) => { const el = document.createElement('p'); el.textContent = text; return el; }));
    cv.canvas.setAttribute('aria-label', `${T('A star in the middle with a planet and its path.', 'Bintang di tengah dengan planet dan lintasannya.')} ${lines.join('. ')}`);
  }

  const stopped = () => trial.end === 'star' || trial.end === 'escape';
  function sync() {
    play.label = running ? { en: 'Pause', id: 'Jeda' } : { en: 'Launch', id: 'Luncurkan' };
    draw();
  }
  function reset() {
    trial = orbitTrial(p);
    elapsed = 0;
    running = false;
    sync();
  }

  const play = button({ label: { en: 'Launch', id: 'Luncurkan' }, primary: true, onClick: () => {
    if (stopped()) reset();
    running = !running;
    sync();
  } });
  const finish = button({ label: { en: 'Run one full trial', id: 'Jalankan satu percobaan penuh' }, onClick: () => {
    trial.finish();
    elapsed = trial.time;
    running = false;
    sync();
  } });
  const set = (key) => (v) => { p[key] = v; reset(); };
  const distance = slider({ label: { en: 'Starting distance (AU)', id: 'Jarak awal (AU)' }, min: 0.5, max: 2, step: 0.05, value: p.r, format: (v) => num(v, 2), onInput: set('r') });
  const launch = slider({ label: { en: 'Launch speed (km/s)', id: 'Laju peluncuran (km/s)' }, min: 0, max: 70, step: 0.1, value: p.v, format: (v) => num(v, 1), onInput: set('v') });
  const angle = slider({ label: { en: 'Launch direction (90° = sideways)', id: 'Arah peluncuran (90° = menyamping)' }, key: 'launch-direction', min: 0, max: 180, step: 1, value: p.angle, format: (v) => `${v}°`, onInput: set('angle') });
  // Old links hold G·M in screen units, where 25 000 was the usual star.
  const mass = slider({ label: { en: 'Star mass (Suns)', id: 'Massa bintang (kali Matahari)' }, key: 'gm-sun-mass-g', min: 5000, max: 80000, step: 500, value: 25000, format: (v) => num(v / 25000, 2), onInput: (v) => { p.mass = v / 25000; reset(); } });
  const speed = slider({ label: { en: 'Playback speed', id: 'Kecepatan putar' }, key: 'speed', min: 0.1, max: 3, step: 0.05, value: p.speed, format: (v) => `${num(v, 2)}×`, onInput: (v) => { p.speed = v; } });
  const trail = toggle({ label: { en: 'Show trail', id: 'Tampilkan jejak' }, value: p.trail, onChange: (v) => { p.trail = v; draw(); } });

  const ends = () => { const t = tip(); return { planet: at(p.r, 0), arrow: at(t.x, t.y) }; };
  const handle = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (trial.time) return null;
      const e = ends(), d = (q) => Math.hypot(q.x - x, q.y - y);
      if (d(e.arrow) < 18 && d(e.arrow) <= d(e.planet)) return 'arrow';
      return d(e.planet) < 20 ? 'planet' : null;
    },
    handles: () => {
      if (trial.time) return [];
      const e = ends();
      return [{ id: 'planet', ...e.planet, label: T('Planet', 'Planet') }, { id: 'arrow', ...e.arrow, label: T('Launch arrow', 'Panah peluncuran') }];
    },
    onStart() { held = reach(); }, // no zoom while the hand is on the picture
    onDrag(id, x, y) {
      const X = (x - cv.width / 2) / scale(), Y = (cv.height / 2 - y) / scale();
      if (id === 'planet') { distance.apply(X); return; }
      const dx = X - p.r;
      launch.apply(Math.hypot(dx, Y) / ARROW);
      if (p.v > 0) angle.apply((Math.atan2(Math.abs(Y), dx) * 180) / Math.PI);
    },
    onEnd() { held = null; draw(); },
    keyStep: 4,
  });

  const note = document.createElement('p');
  note.textContent = T(
    '1 AU is the distance from Earth to the Sun. Drag the planet or the tip of the green arrow before the launch. The star and the planet are drawn far too large. A trial ends after one full turn, within 0.05 AU of the star, or 12 AU away when the planet has the energy to escape.',
    '1 AU adalah jarak Bumi ke Matahari. Geser planet atau ujung panah hijau sebelum peluncuran. Bintang dan planet digambar jauh lebih besar daripada ukuran sebenarnya. Percobaan berakhir setelah satu putaran penuh, pada jarak 0,05 AU dari bintang, atau pada 12 AU jika energi planet cukup untuk lepas.',
  );

  const two = (v) => num(v, 2), three = (v) => num(v, 3);
  const lab = labPanel({
    title: { en: 'Which launch gives which orbit?', id: 'Peluncuran mana menghasilkan orbit mana?' },
    filename: 'orbits.csv',
    predict: {
      en: 'A planet starts 1 AU from the Sun and moves sideways. What happens to its path if you launch it slower, faster and much faster than the speed for a circle?',
      id: 'Sebuah planet mulai pada jarak 1 AU dari Matahari dan bergerak menyamping. Apa yang terjadi pada lintasannya jika diluncurkan lebih lambat, lebih cepat, dan jauh lebih cepat daripada laju untuk lingkaran?',
    },
    procedure: [
      { en: 'Use a star of 1 Sun, 1 AU and 90°. Try speeds until the nearest and the farthest distance are as equal as you can get them. Record.', id: 'Gunakan bintang 1 kali Matahari, jarak 1 AU, dan 90°. Coba beberapa laju sampai jarak terdekat dan terjauh sesama mungkin. Catat.' },
      { en: 'Record one slower launch and one launch at 35 km/s.', id: 'Catat satu peluncuran yang lebih lambat dan satu peluncuran pada 35 km/s.' },
      { en: 'Find the lowest speed at which the planet leaves for good. Record.', id: 'Cari laju terendah yang membuat planet pergi selamanya. Catat.' },
      { en: 'Find the speed for a circle at 0.5 AU and at 2 AU. Record both.', id: 'Cari laju untuk lingkaran pada 0,5 AU dan 2 AU. Catat keduanya.' },
    ],
    conclude: {
      en: 'How many times the circle speed was the escape speed? Compare T² with a³ in every row that came back. What do you notice?',
      id: 'Laju lepas berapa kali laju lingkaran? Bandingkan T² dengan a³ pada setiap baris yang kembali. Apa yang kamu temukan?',
    },
    columns: [
      { key: 'mass', label: { en: 'Star (Suns)', id: 'Bintang (× Matahari)' }, format: two },
      { key: 'r', label: { en: 'Start (AU)', id: 'Awal (AU)' }, format: two },
      { key: 'v', label: { en: 'Launch (km/s)', id: 'Peluncuran (km/s)' }, format: (v) => num(v, 1) },
      { key: 'angle', label: { en: 'Direction (°)', id: 'Arah (°)' } },
      { key: 'fate', label: { en: 'Result', id: 'Hasil' } },
      { key: 'near', label: { en: 'Nearest (AU)', id: 'Terdekat (AU)' }, format: two },
      { key: 'far', label: { en: 'Farthest (AU)', id: 'Terjauh (AU)' }, format: two },
      { key: 'period', label: { en: 'T (yr)', id: 'T (thn)' }, format: three },
      { key: 'a3', label: 'a³ (AU³)', format: three },
      { key: 't2', label: { en: 'T² (yr²)', id: 'T² (thn²)' }, format: three },
    ],
    graph: { x: 'a3', y: 't2' },
    source() {
      if (!trial.end) throw new Error(T('Run one full trial first.', 'Jalankan satu percobaan penuh dahulu.'));
      const back = trial.end === 'orbit';
      return {
        mass: p.mass, r: p.r, v: p.v, angle: p.angle, fate: fate(),
        near: back ? trial.near : null, far: back ? trial.far : null, period: trial.period,
        a3: back ? ((trial.near + trial.far) / 2) ** 3 : null, t2: back ? trial.period ** 2 : null,
      };
    },
  });

  controls.append(distance.el, launch.el, angle.el, mass.el, speed.el, trail.el,
    row(play, finish, button({ label: { en: 'Reset', id: 'Ulangi' }, onClick: reset })), note, lab.el);
  reset();
  const animation = loop((dt) => {
    if (running) {
      elapsed += dt * p.speed * RATE;
      trial.advanceTo(elapsed);
      if (stopped()) { running = false; sync(); } else draw();
    } else if (cv.resizes !== drawnSize) draw();
  });
  animation.start();
  return () => { animation.stop(); handle.destroy(); cv.destroy(); };
}
