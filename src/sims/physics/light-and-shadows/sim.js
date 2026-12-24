import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, slider, toggle } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { MIDDLE, RANGE, shadow } from './optics.js';
import { camera, drawLamp, drawRoom, drawToy, loadPictures, makeLight } from './draw.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const TOYS = { teddy: { en: 'Teddy', id: 'Boneka beruang' }, cup: { en: 'Cup', id: 'Cangkir' }, circle: { en: 'Circle', id: 'Lingkaran' }, letter: { en: 'Letter T', id: 'Huruf T' } };
const MATERIALS = { solid: { en: 'Thick card', id: 'Karton tebal' }, frost: { en: 'Frosted plastic', id: 'Plastik buram' }, clear: { en: 'Clear plastic', id: 'Plastik bening' } };
const LOOKS = {
  solid: { en: 'No light comes through the toy.', id: 'Tidak ada cahaya yang menembus mainan.' },
  frost: { en: 'About half of the light comes through the toy.', id: 'Sekitar setengah cahaya menembus mainan.' },
  clear: { en: 'Nearly all the light comes through the toy.', id: 'Hampir semua cahaya menembus mainan.' },
};
// Highest and lowest point of each toy and how far it reaches to the right (cm from its middle).
const ENDS = { teddy: [[0, 5], [2.1, -5]], cup: [[-1.1, 5], [-1.1, -5]], circle: [[0, 5], [0, -5]], letter: [[0, 5], [0, -5]] };
const REACH = { teddy: 4.2, cup: 4.7, circle: 5, letter: 4 };
const css = (el, text) => { el.style.cssText = text; return el; };
const make = (tag, text = '') => css(document.createElement(tag), text);

export function mount(rootEl) {
  const main = make('div'), canvasWrap = make('div'), ctrlPanel = make('div');
  main.appendChild(canvasWrap);
  ctrlPanel.className = 'sim-controls';
  rootEl.append(main, ctrlPanel);
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? 0.98 : 1.38) });
  cv.canvas.setAttribute('role', 'img');

  const state = { shape: 'teddy', material: 'solid', distance: 60, wall: 40, lamp: 1, height: 0, rays: false };
  const light = makeLight();
  const pics = loadPictures(() => { dirty = true; });
  let dirty = true, relight = true, drawnAt = -1, told = '';
  const change = (what) => { Object.assign(state, what); relight = dirty = true; };

  // ---- Under the picture
  const cards = make('div', 'display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:var(--space-3);padding:var(--space-3) var(--space-4) 0;font-size:var(--type-sm);line-height:1.45');
  const [sizeCard, edgeCard, throughCard] = [0, 1, 2].map(() => {
    const el = make('div', 'min-width:0;border-top:3px solid var(--accent, var(--color-accent));padding-top:6px');
    cards.appendChild(el);
    return el;
  });
  const notes = make('p', 'margin:0;padding:var(--space-2) var(--space-4) var(--space-3);color:var(--color-muted);font-size:var(--type-xs);line-height:1.45');
  notes.textContent = T('Everything is drawn to scale. The toy is flat and 10 cm tall. The squares on the wall are 5 cm wide. The height of the shadow is measured from the middle of one edge to the middle of the other.',
    'Semua digambar sesuai skala. Mainannya pipih dan tingginya 10 cm. Lebar kotak di dinding 5 cm. Tinggi bayangan diukur dari tengah tepi yang satu ke tengah tepi yang lain.');
  main.append(cards, notes);

  // ---- The picture
  const wide = (ctx, text, size) => { ctx.font = `700 ${size}px system-ui, sans-serif`; return ctx.measureText(text).width + size * 0.9; };
  function chip(ctx, text, x, y, size) { // x: its left side, y: its middle
    const w = wide(ctx, text, size), left = Math.max(3, Math.min(cv.width - w - 3, x));
    ctx.fillStyle = 'rgba(11,18,32,0.86)';
    ctx.beginPath();
    ctx.roundRect(left, y - size * 0.82, w, size * 1.64, size * 0.42);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, left + size * 0.45, y + size * 0.06);
    ctx.textBaseline = 'alphabetic';
  }
  /** Lines that stay readable on the light wall and in the dark. */
  function lines(ctx, list, colour, width, rim = 'rgba(11,18,32,0.7)') {
    for (const [w, c] of [[width + 1.8, rim], [width, colour]]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = c;
      ctx.beginPath();
      for (const line of list) line.forEach((p, i) => ctx[i ? 'lineTo' : 'moveTo'](p.x, p.y));
      ctx.stroke();
    }
  }

  function draw() {
    const { ctx, width: W, height: H } = cv;
    if (relight) { light.update(state); relight = false; }
    const dpr = cv.canvas.width / W, cam = drawRoom(ctx, W, H, dpr, state, pics, light), s = shadow(state), size = W < 560 ? 12 : 15;
    ctx.lineCap = ctx.lineJoin = 'round';

    // How tall the shadow is, measured on the wall beside it.
    const u = Math.min(28.5, REACH[state.shape] * s.times + s.edge / 2 + 2.4), up = s.middle + s.size / 2, low = s.middle - s.size / 2, on = (uu, z) => cam.at(0, uu, z);
    lines(ctx, [[on(u, low), on(u, up)], [on(u - 1.2, up), on(u + 1.2, up)], [on(u - 1.2, low), on(u + 1.2, low)]], '#fff', 2);

    drawToy(ctx, cam, state, pics);

    if (state.rays) {
      const from = -(state.distance + state.wall), z = MIDDLE + state.height, r = state.lamp / 2, list = [];
      for (const [eu, ez] of ENDS[state.shape]) {
        for (const side of [r, -r]) {
          const lz = z + side;
          list.push([cam.at(from, 0, lz), cam.at(-state.wall, eu, MIDDLE + ez), cam.at(0, eu * s.times, lz + (MIDDLE + ez - lz) * s.times)]);
        }
      }
      lines(ctx, list, '#ffd34d', W < 560 ? 1.2 : 1.6, 'rgba(60,35,0,0.55)');
      ctx.fillStyle = '#ffd34d';
      ctx.strokeStyle = '#3b2500';
      ctx.lineWidth = 1;
      for (const [, , end] of list) { ctx.beginPath(); ctx.arc(end.x, end.y, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
    }
    drawLamp(ctx, cam, state, pics);
    // The number stands beside its measuring line, or below the line where the picture ends.
    const tall = `${num(Math.round(s.size))} cm`, beside = on(u, s.middle), below = on(u, low), room = wide(ctx, tall, size) + 7 + 3;
    if (beside.x + room <= W) chip(ctx, tall, beside.x + 7, beside.y, size);
    else chip(ctx, tall, below.x - room / 2, below.y + size * 0.82 + 7, size);

    // Distances along the table.
    const drop = 5.4 * cam.s, feet = [-(state.distance + state.wall), -state.wall, 0].map((x) => { const p = cam.at(x, 0, 0); return { x: p.x, y: p.y + drop }; });
    const tick = (p) => [{ x: p.x, y: p.y - 6 }, { x: p.x, y: p.y + 6 }];
    lines(ctx, [feet, ...feet.map(tick)], '#fff', 1.6);
    // Each number just below its part of the line, clear of the ticks and of the other number.
    const under = (text, x) => chip(ctx, text, x, feet[0].y + (x - feet[0].x) * (feet[2].y - feet[0].y) / (feet[2].x - feet[0].x) + 4 + size * 0.82, size);
    const away = `${num(state.distance)} cm`;
    under(away, Math.max(feet[0].x + 7, (feet[0].x + feet[1].x) / 2 + 6 - wide(ctx, away, size)));
    under(`${num(state.wall)} cm`, (feet[1].x + feet[2].x) / 2 - 1);
  }

  // ---- What the page says
  const oneDecimal = (v) => num(Math.round(v * 10) / 10);
  function tell() {
    const s = shadow(state), tall = `${num(Math.round(s.size))}\u00a0cm`, edge = `${oneDecimal(s.edge)}\u00a0cm`;
    const now = JSON.stringify(state);
    if (now === told) return;
    told = now;
    sizeCard.innerHTML = `<b>${T('Shadow', 'Bayangan')}</b><br>${T(`<b>${tall}</b> tall`, `tinggi <b>${tall}</b>`)}`;
    edgeCard.innerHTML = `<b>${T('Edge of the shadow', 'Tepi bayangan')}</b><br>${T(`blurred over <b>${edge}</b>`, `kabur selebar <b>${edge}</b>`)}`;
    throughCard.innerHTML = `<b>${tr(MATERIALS[state.material])}</b><br>${tr(LOOKS[state.material])}`;
    cv.canvas.setAttribute('aria-label', T(
      `A lamp ${num(state.lamp)} cm wide shines on a flat toy (${tr(TOYS[state.shape])}, ${tr(MATERIALS[state.material])}). Lamp to toy: ${num(state.distance)} cm. Toy to wall: ${num(state.wall)} cm. Height of the lamp: ${sayHeight(state.height)}. The shadow on the wall is ${tall} tall. Its edge is blurred over ${edge}.`,
      `Lampu selebar ${num(state.lamp)} cm menyinari mainan pipih (${tr(TOYS[state.shape])}, ${tr(MATERIALS[state.material])}). Lampu ke mainan: ${num(state.distance)} cm. Mainan ke dinding: ${num(state.wall)} cm. Tinggi lampu: ${sayHeight(state.height)}. Bayangan di dinding tingginya ${tall}. Tepinya kabur selebar ${edge}.`));
  }
  const sayHeight = (v) => (v === 0 ? T('level with the toy', 'setinggi mainan') : v > 0 ? T(`${num(v)} cm higher`, `${num(v)} cm lebih tinggi`) : T(`${num(-v)} cm lower`, `${num(-v)} cm lebih rendah`));

  // ---- Controls
  function choice({ label, key, options, value, onChange }) {
    const el = make('div', 'display:grid;gap:4px'), lab = make('span', 'font-size:var(--type-sm);color:var(--color-muted)'), line = make('div', 'display:flex;flex-wrap:wrap;gap:6px');
    el.setAttribute('role', 'group');
    el.setAttribute('aria-label', tr(label));
    lab.textContent = tr(label);
    let now = value;
    const btns = Object.entries(options).map(([v, text]) => {
      const b = css(button({ label: text, onClick: () => apply(v) }).el, 'min-height:44px;flex:1 1 auto;justify-content:center;padding:6px 8px');
      line.appendChild(b);
      return [v, b];
    });
    const show = () => btns.forEach(([v, b]) => { b.classList.toggle('btn--primary', v === now); b.setAttribute('aria-pressed', v === now); });
    const apply = (v) => { if (!(v in options)) return; now = v; show(); onChange(v); };
    show();
    el.append(lab, line);
    registerParam(key, { get: () => now, set: apply, initial: value });
    return el;
  }
  const slide = (key, label, format) => {
    const [min, max, step] = RANGE[key];
    return slider({ label, key, min, max, step, value: state[key], format, onInput: (v) => change({ [key]: v }) });
  };
  const inCm = (v) => `${num(v)} cm`;
  const distanceS = slide('distance', { en: 'Lamp to toy', id: 'Lampu ke mainan' }, inCm);
  const wallS = slide('wall', { en: 'Toy to wall', id: 'Mainan ke dinding' }, inCm);
  const lampS = slide('lamp', { en: 'Width of the lamp', id: 'Lebar lampu' }, inCm);
  const heightS = slide('height', { en: 'Height of the lamp', id: 'Tinggi lampu' }, sayHeight);
  const raysT = toggle({ label: { en: 'Show light rays', id: 'Tampilkan sinar cahaya' }, key: 'rays', value: state.rays, onChange: (v) => { state.rays = v; dirty = true; } });

  // ---- Drag the lamp or the toy
  const snap = (v, [min, max, step]) => Math.min(max, Math.max(min, Math.round(v / step) * step));
  let grab = null;
  const places = () => {
    const cam = camera(cv.width, cv.height), away = state.distance + state.wall;
    return { cam, lamp: cam.at(-away, 0, MIDDLE + state.height), toy: cam.at(-state.wall, 0, MIDDLE) };
  };
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      const p = places(), reach = (q, r) => Math.hypot(x - q.x, y - q.y) < r;
      return reach(p.lamp, Math.max(24, state.lamp * 0.5 * p.cam.s + 10)) ? 'lamp' : reach(p.toy, Math.max(24, 5.5 * p.cam.s)) ? 'toy' : null;
    },
    onStart(id, x, y) { const p = places()[id]; grab = { dx: x - p.x, dy: y - p.y, x, y, away: state.distance + state.wall }; grab.key = Math.abs(grab.dx) + Math.abs(grab.dy) < 1e-6; },
    onDrag(id, x, y) {
      let to = camera(cv.width, cv.height).back(x - grab.dx, y - grab.dy);
      // An arrow key moves one step of the slider, with Shift two.
      if (grab.key) { const go = (d) => Math.sign(d) * (Math.abs(d) > 1 ? 2 : 1); to = { x: -(id === 'lamp' ? grab.away : state.wall) + 5 * go(x - grab.x), z: MIDDLE + state.height - go(y - grab.y) }; }
      if (id === 'lamp') {
        distanceS.value = snap(-to.x - state.wall, RANGE.distance);
        heightS.value = snap(to.z - MIDDLE, RANGE.height);
        change({ distance: distanceS.value, height: heightS.value });
      } else { // the lamp stays where it is
        const [near, far] = [Math.max(RANGE.wall[0], grab.away - RANGE.distance[1]), Math.min(RANGE.wall[1], grab.away - RANGE.distance[0])];
        wallS.value = snap(-to.x, [near, far, 5]);
        distanceS.value = grab.away - wallS.value;
        change({ wall: wallS.value, distance: distanceS.value });
      }
    },
    handles: () => {
      const p = places();
      return [
        { id: 'lamp', x: p.lamp.x, y: p.lamp.y, label: T('Lamp: left and right along the table, up and down', 'Lampu: ke kiri dan kanan di meja, naik dan turun') },
        { id: 'toy', x: p.toy.x, y: p.toy.y, label: T('Toy: left and right between lamp and wall', 'Mainan: ke kiri dan kanan di antara lampu dan dinding') },
      ];
    },
    keyStep: 1,
    cursor: 'default',
    hoverCursor: 'grab',
  });

  const lab = labPanel({
    title: { en: 'Shadow lab', id: 'Lab bayangan' },
    filename: 'light-and-shadows-lab.csv',
    predict: {
      en: 'The lamp moves from 60 cm to 20 cm from the toy. The toy and the wall stay where they are. What happens to the height of the shadow? Write how many centimetres you expect at 20 cm.',
      id: 'Lampu dipindahkan dari 60 cm menjadi 20 cm dari mainan. Mainan dan dinding tetap di tempatnya. Apa yang terjadi pada tinggi bayangan? Tulis berapa sentimeter perkiraanmu pada jarak 20 cm.',
    },
    procedure: [
      { en: 'Set “Lamp to toy” to 60 cm, “Toy to wall” to 40 cm and “Width of the lamp” to 1 cm. Press Record.', id: 'Atur “Lampu ke mainan” 60 cm, “Mainan ke dinding” 40 cm, dan “Lebar lampu” 1 cm. Tekan Catat.' },
      { en: 'Change only “Lamp to toy”: 50, 40, 30 and 20 cm. Press Record each time.', id: 'Ubah “Lampu ke mainan” saja: 50, 40, 30, dan 20 cm. Tekan Catat setiap kali.' },
      { en: 'Turn on the light rays at 60 cm and at 20 cm. Compare how the lines spread out.', id: 'Nyalakan sinar cahaya pada jarak 60 cm dan 20 cm. Bandingkan cara garisnya melebar.' },
    ],
    columns: [
      { key: 'distance', label: { en: 'Lamp to toy (cm)', id: 'Lampu ke mainan (cm)' } },
      { key: 'size', label: { en: 'Shadow height (cm)', id: 'Tinggi bayangan (cm)' } },
      { key: 'edge', label: { en: 'Blurred edge (cm)', id: 'Tepi kabur (cm)' } },
      { key: 'wall', label: { en: 'Toy to wall (cm)', id: 'Mainan ke dinding (cm)' } },
      { key: 'lamp', label: { en: 'Lamp width (cm)', id: 'Lebar lampu (cm)' } },
      { key: 'material', label: { en: 'Material', id: 'Bahan' } },
    ],
    graph: { x: 'distance', y: 'size' },
    conclude: {
      en: 'How does the height of the shadow change when the lamp comes closer? Is every step of 10 cm the same for the shadow? Use numbers from your table.',
      id: 'Bagaimana tinggi bayangan berubah ketika lampu didekatkan? Apakah setiap langkah 10 cm sama pengaruhnya pada bayangan? Gunakan angka dari tabelmu.',
    },
    source: () => {
      const s = shadow(state);
      return { distance: state.distance, wall: state.wall, lamp: state.lamp, size: Math.round(s.size), edge: Math.round(s.edge * 10) / 10, material: tr(MATERIALS[state.material]) };
    },
  });

  const group = (...els) => { const g = make('div', 'display:grid;gap:var(--space-3);padding-top:var(--space-3);border-top:1px solid var(--color-border)'); g.append(...els); return g; };
  ctrlPanel.append(
    distanceS.el, wallS.el, lampS.el, heightS.el, raysT.el,
    group(choice({ label: { en: 'Toy', id: 'Mainan' }, key: 'object', options: TOYS, value: state.shape, onChange: (v) => change({ shape: v }) }),
      choice({ label: { en: 'The toy is made of', id: 'Mainan terbuat dari' }, key: 'material', options: MATERIALS, value: state.material, onChange: (v) => change({ material: v }) })),
    lab.el);

  const animator = loop(() => {
    if (!dirty && cv.resizes === drawnAt) return;
    drawnAt = cv.resizes;
    dirty = false;
    draw();
    tell();
  });
  animator.start();
  return () => { animator.stop(); drag.destroy(); cv.destroy(); };
}
