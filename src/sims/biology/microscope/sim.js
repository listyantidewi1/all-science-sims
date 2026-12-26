import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, toggle, row } from '../../../lib/controls.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { registerParam } from '../../../lib/params.js';
import { getLocale, num as numberText, tr } from '../../../i18n/index.js';
import { SLIDES, SLIDE_GROUPS, CREDITS } from './slides.js';
import { createView } from './view.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const num = (v, digits = 0) => numberText(v, digits);

const EYEPIECE = 10;
const FIELD_NUMBER = 15; // mm: width of the opening in the eyepiece; field of view = field number ÷ objective
// na: numerical aperture, how wide a cone of light the lens takes in. It sets the blur and the brightness.
// depth: half the depth of field (µm). off: a change of lens moves the sharp plane a little (µm).
const OBJECTIVES = [
  { mag: 4, name: '4×', na: 0.1, depth: 27, off: 0 },
  { mag: 10, name: '10×', na: 0.25, depth: 4.4, off: 5 },
  { mag: 40, name: '40×', na: 0.65, depth: 0.65, off: -3.4 },
  { mag: 100, name: '100×', na: 1.25, depth: 0.4, off: 2.2 },
];
const FINE = 15; // µm either way
const NORMAL_LAMP = 40; // % of the lamp that lights the 4× view well
const DARK = 0.34, BRIGHT = 1.65;

const field = (o) => (FIELD_NUMBER * 1000) / o.mag; // µm
// Light spreads over the enlarged picture: brightness goes with (aperture ÷ magnification)².
const brightness = (o, lamp) => (lamp / NORMAL_LAMP) * ((o.na / o.mag) / (OBJECTIVES[0].na / OBJECTIVES[0].mag)) ** 2;
const length = (um) => (um >= 1000 ? `${num(um / 1000, 2)} mm` : `${num(um, um < 10 ? 1 : 0)} µm`);

export function mount(rootEl) {
  const main = document.createElement('div'); // the picture with its text below; the controls come beside or under it
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  rootEl.appendChild(main);
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const message = document.createElement('div');
  message.setAttribute('aria-live', 'polite');
  message.style.fontWeight = '600';
  const say = document.createElement('span');
  const again = button({ label: T('Try again', 'Coba lagi'), onClick: () => tryAgain() });
  again.el.style.marginInlineStart = 'var(--space-3)';
  again.el.style.display = 'none';
  message.append(say, again.el);
  const hint = document.createElement('div'); // what just happened
  hint.setAttribute('aria-live', 'polite');
  const others = document.createElement('div'); // names that found no room in the picture
  const source = document.createElement('div');
  source.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs)';
  status.append(facts, hint, message, others, source);
  main.appendChild(status);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  // On a phone the stage goes under the round view; on a phone held sideways the whole picture stays inside the window.
  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 560 ? w / (w * 0.94 + 104) : Math.max(1.5, w / Math.max(260, window.innerHeight * 0.9))) });
  cv.canvas.setAttribute('role', 'img');

  const slides = Object.fromEntries(Object.entries(SLIDES).map(([key, s]) => [key, { ...s, layers: s.layers.map((l) => ({ ...l })) }]));
  const view = createView();
  // x, y: the place on the slide in the middle of the view (µm, as the eyepiece shows it)
  const params = { slide: 'onion', obj: 0, x: 0, y: 0, coarse: 0, fine: 0, light: NORMAL_LAMP, labels: false, ruler: false, count: 0 };
  // The ends of the ruler, in parts of the view's radius: like a scale in the eyepiece, it stays when the slide moves.
  const ruler = { a: { x: -0.4, y: 0.25 }, b: { x: 0.4, y: 0.25 } };
  let notice = ''; // something to say about what just happened, until the next step
  const quiet = () => { notice = ''; };
  rootEl.addEventListener('sim:started', quiet, { once: true }); // a link has set the controls: nothing happened yet
  let focusing = null;

  const slide = () => slides[params.slide];
  const lens = () => OBJECTIVES[params.obj];
  const sharpAt = () => slide().z + lens().off;
  const defocus = () => Math.round((params.coarse + params.fine - sharpAt()) * 100) / 100;

  // ---- Where the slide can be
  // On the onion at 100× there is one other photograph, laid where the student was looking.
  const closeUp = () => slide().layers.find((l) => l.centres && l.at.includes(params.obj));
  function limits() {
    const s = slide(), photo = closeUp();
    if (photo) {
      const rx = photo.half[0] - field(lens()) / 2, ry = photo.half[1] - field(lens()) / 2;
      return [photo.x - rx, photo.x + rx, photo.y - ry, photo.y + ry];
    }
    return s.range?.[params.obj] ?? [-s.reach, s.reach, -s.reach, s.reach];
  }
  function moveTo(x, y) {
    const [x0, x1, y0, y1] = limits();
    params.x = Math.min(x1, Math.max(x0, x));
    params.y = Math.min(y1, Math.max(y0, y));
    xS.value = params.x / 1000;
    yS.value = -params.y / 1000;
    return Math.hypot(params.x - x, params.y - y);
  }
  /** A move by hand: say so when the slide cannot follow, or it looks broken. */
  function moveByHand(x, y) {
    const stopped = moveTo(x, y) > field(lens()) * 0.01;
    notice = !stopped ? '' : closeUp() || slide().range?.[params.obj]
      ? T('The photograph ends here.', 'Fotonya berakhir di sini.')
      : T('The stage goes no further.', 'Meja mikroskop tidak bisa digeser lebih jauh.');
  }
  function lensOrSlideChanged() {
    const photo = closeUp();
    if (photo) {
      // A nucleus is in the middle only if the student had one there with the weaker lens.
      const [x, y] = photo.centres[view.distanceTo(slide(), photo.part, params, 60) < 16 ? 0 : 1];
      photo.x = Math.round(params.x - x);
      photo.y = Math.round(params.y - y);
    }
    const jump = moveTo(params.x, params.y);
    notice = jump > field(lens()) * 0.05
      ? T('This part was not photographed with this lens, so the slide moved to the nearest part that was.', 'Bagian ini tidak difoto dengan lensa ini, jadi preparat bergeser ke bagian terdekat yang difoto.')
      : '';
    view.retry();
  }

  // ---- The picture
  let place = { cx: 0, cy: 0, R: 1 };
  function layout() {
    const W = cv.width, H = cv.height, tall = W < H * 1.2;
    const R = tall ? Math.min(W / 2 - 8, (H - 108) / 2) : Math.min(H / 2 - 12, W * 0.35);
    place = { cx: tall ? W / 2 : R + 14, cy: tall ? R + 8 : H / 2, R, tall };
    place.stage = tall ? { x: W / 2 - Math.min(W * 0.46, 170), y: 2 * R + 22, w: Math.min(W * 0.92, 340), h: H - 2 * R - 30 }
      : { x: 2 * R + 34, y: H / 2 - Math.min(H * 0.26, 120), w: W - 2 * R - 46, h: Math.min(H * 0.52, 240) };
  }

  let unnamed = [];
  function draw() {
    const ctx = cv.ctx, W = cv.width, H = cv.height, o = lens(), F = field(o);
    layout();
    const { cx, cy, R } = place;
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(0, 0, W, H);

    const state = view.state(slide(), params.obj);
    const L = brightness(o, params.light);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    if (state === 'ready') {
      const size = Math.min(1100, Math.round(2 * R * (cv.canvas.width / W)));
      let seen = view.draw(slide(), params.obj, params, F, size);
      // The lens takes light in as a cone, so a point that is dz out of focus becomes a disc about dz × aperture wide.
      const spread = Math.min((Math.max(0, Math.abs(defocus()) - o.depth) * o.na * size) / F, size * 0.2);
      if (spread >= 1) seen = view.blur(seen, spread);
      ctx.drawImage(seen, cx - R, cy - R, 2 * R, 2 * R);
    } else {
      ctx.fillStyle = '#fff';
      ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    }
    // The lamp: slightly yellow, weaker at the rim; too much of it washes the picture out.
    const f = Math.min(1, L) ** (1 / 2.2), glow = ctx.createRadialGradient(cx, cy, R * 0.45, cx, cy, R);
    const lamp = (k) => `rgb(${Math.round(255 * f * k)},${Math.round(251 * f * k)},${Math.round(240 * f * k)})`;
    glow.addColorStop(0, lamp(1));
    glow.addColorStop(1, lamp(0.84));
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = glow;
    ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    ctx.globalCompositeOperation = 'source-over';
    if (L > 1) {
      ctx.fillStyle = `rgba(255,253,244,${Math.min(0.85, (L - 1) * 0.42)})`;
      ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    }
    ctx.restore();

    ctx.lineWidth = 3;
    ctx.strokeStyle = '#334155';
    ctx.beginPath();
    ctx.arc(cx, cy, R + 1, 0, Math.PI * 2);
    ctx.stroke();

    const boxes = [];
    unnamed = [];
    if (state === 'ready') {
      scaleBar(ctx, F, boxes);
      if (params.ruler) drawRuler(ctx, F, boxes);
      if (params.labels) drawLabels(ctx, F, boxes);
    } else {
      ctx.fillStyle = '#1e293b';
      ctx.font = '600 14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(state === 'loading' ? T('Loading the photograph…', 'Memuat foto…') : T('The photograph did not load.', 'Foto gagal dimuat.'), cx, cy);
      ctx.textAlign = 'left';
    }
    drawStage(ctx);
    tell(state, L);
    return state;
  }

  const outlined = (ctx, text, x, y) => {
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = '#0b1220';
    ctx.fillText(text, x, y);
  };

  function scaleBar(ctx, F, boxes) {
    const { cx, cy, R } = place, most = F * 0.3;
    const p = 10 ** Math.floor(Math.log10(most)), um = [5, 2, 1].map((m) => m * p).find((v) => v <= most);
    const w = (um / F) * 2 * R, y = cy + R * 0.86, text = um >= 1000 ? `${num(um / 1000)} mm` : `${num(um)} µm`;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(cx - w / 2 - 2, y - 2, w + 4, 8);
    ctx.fillStyle = '#0b1220';
    ctx.fillRect(cx - w / 2, y, w, 4);
    ctx.font = '600 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    outlined(ctx, text, cx, y - 7);
    ctx.textAlign = 'left';
    boxes.push([cx - Math.max(w, 60) / 2, y - 22, Math.max(w, 60), 30]);
  }

  const end = (e) => ({ x: place.cx + ruler[e].x * place.R, y: place.cy + ruler[e].y * place.R });
  const rulerLength = () => Math.hypot(ruler.a.x - ruler.b.x, ruler.a.y - ruler.b.y) * (field(lens()) / 2);
  function drawRuler(ctx, F, boxes) {
    const a = end('a'), b = end('b'), text = length(rulerLength());
    for (const [w, color] of [[5, 'rgba(255,255,255,0.9)'], [2, '#b91c1c']]) {
      ctx.lineWidth = w;
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      for (const p of [a, b]) { ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.stroke(); }
    }
    ctx.font = '700 14px system-ui, sans-serif';
    const w = ctx.measureText(text).width, x = Math.min(place.cx + place.R - w - 4, Math.max(place.cx - place.R + 4, (a.x + b.x) / 2 - w / 2)), y = (a.y + b.y) / 2 - 14;
    outlined(ctx, text, x, y);
    boxes.push([x - 4, y - 16, w + 8, 22], [a.x - 12, a.y - 12, 24, 24], [b.x - 12, b.y - 12, 24, 24]);
  }

  function drawLabels(ctx, F, boxes) {
    const { cx, cy, R } = place, k = (2 * R) / F, taken = [...boxes], small = R < 200, h = small ? 19 : 22;
    ctx.font = `600 ${small ? 11.5 : 13}px system-ui, sans-serif`;
    const labels = view.labels(slide(), params.obj, params, F).map((l) => ({ x: cx + (l.x - params.x) * k, y: cy + (l.y - params.y) * k, text: tr(l.text), ring: l.size * k < 14 ? 8 : 0 }));
    for (const { x, y, ring } of labels) taken.push([x - 5 - ring, y - 5 - ring, 10 + 2 * ring, 10 + 2 * ring]); // no name may cover what another name points at
    const hits = ([bx, by, bw, bh]) => taken.some(([qx, qy, qw, qh]) => bx < qx + qw + 3 && bx + bw + 3 > qx && by < qy + qh + 3 && by + bh + 3 > qy);
    const inView = ([bx, by, bw, bh]) => [[bx, by], [bx + bw, by], [bx, by + bh], [bx + bw, by + bh]].every(([px, py]) => Math.hypot(px - cx, py - cy) < R - 2);
    // Lines from names to things, as rows of points: no line may run through a name.
    const lines = [], line = ([bx, by, bw, bh], x, y) => {
      const tx = Math.min(bx + bw, Math.max(bx, x)), ty = Math.min(by + bh, Math.max(by, y));
      return Array.from({ length: 11 }, (_, i) => [x + ((tx - x) * i) / 10, y + ((ty - y) * i) / 10]);
    };
    const crosses = (points, [bx, by, bw, bh]) => points.some(([px, py]) => px > bx - 2 && px < bx + bw + 2 && py > by - 2 && py < by + bh + 2);
    const names = [];
    for (const { x, y, text, ring } of labels) {
      const w = ctx.measureText(text).width + 12;
      let box = null;
      for (let i = 0; i < 48 && !box; i++) { // look for room all around, close by first
        const turn = (Math.PI * ((i % 12) * 2 + 1.5)) / 12, far = [14, 34, 60, 92][Math.floor(i / 12)] + ring;
        const at = [x + Math.cos(turn) * (far + w / 2) - w / 2, y + Math.sin(turn) * (far + h / 2) - h / 2, w, h];
        if (inView(at) && !hits(at) && !lines.some((l) => crosses(l, at)) && !names.some((n) => crosses(line(at, x, y), n))) box = at;
      }
      if (!box) { unnamed.push(text); continue; }
      taken.push(box);
      names.push(box);
      lines.push(line(box, x, y));
      const [bx, by] = box, tx = Math.min(bx + w, Math.max(bx, x)), ty = Math.min(by + h, Math.max(by, y)), d = Math.hypot(tx - x, ty - y) || 1;
      for (const [lw, color] of [[4, 'rgba(255,255,255,0.9)'], [1.6, '#0b1220']]) {
        ctx.lineWidth = lw;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.moveTo(x + ((tx - x) / d) * ring, y + ((ty - y) / d) * ring);
        ctx.lineTo(tx, ty);
        ctx.stroke();
        if (ring) { ctx.beginPath(); ctx.arc(x, y, ring, 0, Math.PI * 2); ctx.stroke(); } // a small thing gets a ring around it: a dot would hide it
      }
      ctx.fillStyle = '#0b1220';
      if (!ring) { ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); }
      ctx.beginPath();
      ctx.roundRect(bx, by, w, h, 6);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.fillText(text, bx + 6, by + h * 0.7);
    }
  }

  // The stage from above: the slide moves one way, the picture in the eyepiece the other way.
  function drawStage(ctx) {
    const { x, y, w, h } = place.stage, s = slide(), title = T('The slide on the stage', 'Preparat di meja mikroskop');
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, x + w / 2, y + 11, w);
    const top = y + 18, box = h - 18;
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.roundRect(x, top, w, box, 8);
    ctx.fill();
    ctx.save();
    ctx.clip();
    const mx = x + w / 2, my = top + box / 2, hole = Math.min(box * 0.24, w * 0.12), k = (hole * 1.25) / 1500;
    const lit = Math.min(1, params.light / NORMAL_LAMP);
    ctx.fillStyle = `rgba(255,244,200,${0.25 + 0.75 * lit})`;
    ctx.beginPath();
    ctx.arc(mx, my, hole, 0, Math.PI * 2);
    ctx.fill();
    // glass, 76 × 26 mm in shape; its way across the stage is drawn larger than it is
    const gw = Math.min(w * 0.74, box * 1.75), gh = gw * 0.36, gx = mx + params.x * k, gy = my + params.y * k;
    ctx.fillStyle = 'rgba(186,230,253,0.28)';
    ctx.strokeStyle = 'rgba(224,242,254,0.85)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(gx - gw / 2, gy - gh / 2, gw, gh, 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeRect(gx - gh * 0.4, gy - gh * 0.4, gh * 0.8, gh * 0.8);
    if (s.blob === 'e') {
      ctx.fillStyle = '#0b1220';
      ctx.font = `${Math.round(gh * 0.85)}px Georgia, 'Times New Roman', serif`;
      ctx.fillText('e', gx, gy + gh * 0.21);
    } else {
      ctx.fillStyle = s.blob;
      ctx.beginPath();
      ctx.ellipse(gx, gy, gh * 0.3, gh * 0.26, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    // the tip of the lens
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, Math.max(3, hole * 0.4), 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    ctx.textAlign = 'left';
  }

  // ---- What the page says
  let told = '';
  function tell(state, L) {
    const o = lens(), F = field(o), dz = defocus(), s = slide(), total = EYEPIECE * o.mag, isSharp = Math.abs(dz) <= o.depth + 0.001;
    let line, good = false;
    if (state === 'loading') line = T('Loading the photograph…', 'Memuat foto…');
    else if (state === 'failed') line = T('The photograph did not load. Check the connection.', 'Foto gagal dimuat. Periksa koneksi internetmu.');
    else if (L < DARK) line = T('Too dark: turn up the light.', 'Terlalu gelap: tambah cahayanya.');
    else if (L > BRIGHT) line = T('Too bright: turn down the light.', 'Terlalu terang: kurangi cahayanya.');
    else if (!isSharp && Math.abs(params.fine - dz) <= FINE + 0.001) line = T('Blurred: turn the fine focus knob.', 'Kabur: putar pengatur fokus halus.');
    else if (!isSharp && params.obj < 2) line = T('Blurred: turn the coarse focus knob.', 'Kabur: putar pengatur fokus kasar.');
    else if (!isSharp) line = T('Very blurred: go back to the 10× lens, focus there, then change up again.', 'Sangat kabur: kembali ke lensa 10×, fokuskan di sana, lalu naikkan lagi.');
    else { line = T('✓ Sharp', '✓ Tajam'); good = true; }
    const parts = [
      `<span>${T('Total magnification', 'Perbesaran total')}: ${EYEPIECE}× × ${o.name} = <b>${num(total)}×</b></span>`,
      `<span>${T('Width of the view', 'Lebar bidang pandang')}: <b>${F >= 1000 ? `${num(F / 1000, 2)} mm = ${num(F)} µm` : `${num(F / 1000, F < 200 ? 2 : 3)} mm = ${num(F)} µm`}</b></span>`,
    ].join('');
    const more = unnamed.length ? `${T('Also in the view', 'Juga ada di bidang pandang')}: ${unnamed.join(', ')}.` : '';
    const now = [parts, line, notice, more, good, state, params.slide, getLocale()].join('|');
    if (now === told) return;
    told = now;
    facts.innerHTML = parts;
    if (say.textContent !== line) say.textContent = line;
    if (hint.textContent !== notice) hint.textContent = notice;
    others.textContent = more;
    again.el.style.display = state === 'failed' ? '' : 'none';
    message.style.color = good ? 'color-mix(in srgb, var(--color-ok) 55%, var(--color-fg))' : 'var(--color-fg)';
    const c = CREDITS[s.credit];
    source.textContent = `${tr(s.note)} `;
    if (c) {
      const a = document.createElement('a');
      a.href = c.href;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = tr(c.text);
      source.append(a, '.');
    }
    cv.canvas.setAttribute('aria-label', `${T('View through the microscope', 'Pandangan melalui mikroskop')}: ${tr(s.name)}, ${num(total)}×. ${line}`);
  }

  // ---- Controls
  const slideSel = select({
    label: T('Slide', 'Preparat'), key: 'slide', value: params.slide,
    options: SLIDE_GROUPS.map((g) => ({
      label: g.label,
      options: g.slides.map((value) => ({ value, label: SLIDES[value].name })),
    })),
    onChange: (v) => {
      params.slide = v; params.x = 0; params.y = 0;
      if (slide().range?.[params.obj]) { const [x0, x1, y0, y1] = limits(); params.x = (x0 + x1) / 2; params.y = (y0 + y1) / 2; }
      lensOrSlideChanged();
      if (!navigator.connection?.saveData) view.loadAll([slide()], () => alive);
    },
  });
  const objSel = select({
    label: T('Objective lens', 'Lensa objektif'), key: 'objective', value: String(params.obj),
    options: OBJECTIVES.map((o, i) => ({ value: String(i), label: i === 3 ? T('100× (with a drop of oil)', '100× (dengan setetes minyak)') : o.name })),
    onChange: (v) => { params.obj = Number(v); lensOrSlideChanged(); },
  });
  // A link has to remember where that other photograph was laid.
  registerParam('spot', {
    get: () => { const photo = closeUp(); return photo ? `${photo.x},${photo.y}` : ''; },
    set: (v) => {
      const photo = closeUp(), at = v.split(',').map(Number);
      if (photo && at.length === 2 && at.every((n) => Math.abs(n) <= 2000)) { [photo.x, photo.y] = at; moveTo(...at); }
    },
    initial: '',
  });
  const mm = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v), 2)} mm`;
  const xS = slider({ label: T('Move the slide: left ↔ right', 'Geser preparat: kiri ↔ kanan'), key: 'x', min: -1.5, max: 1.5, step: 0.002, value: 0, format: mm,
    onInput: (v) => moveByHand(v * 1000, params.y) });
  const yS = slider({ label: T('Move the slide: towards you ↔ away', 'Geser preparat: mendekat ↔ menjauh'), key: 'y', min: -1.5, max: 1.5, step: 0.002, value: 0, format: mm,
    onInput: (v) => moveByHand(params.x, -v * 1000) });
  const um = (v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${num(Math.abs(v), Number.isInteger(v) ? 0 : 1)} µm`;
  const coarseS = slider({ label: T('Coarse focus knob', 'Pengatur fokus kasar (makrometer)'), key: 'coarse', min: -300, max: 300, step: 2, value: 0, format: um,
    onInput: (v) => {
      focusing = null;
      params.coarse = v;
      notice = params.obj > 1 ? T('Careful: a real 40× or 100× lens almost touches the glass. Use only the fine knob with it.', 'Hati-hati: lensa 40× atau 100× sungguhan hampir menyentuh kaca. Dengan lensa ini pakai pengatur halus saja.') : '';
    } });
  const fineS = slider({ label: T('Fine focus knob', 'Pengatur fokus halus (mikrometer)'), key: 'fine', min: -FINE, max: FINE, step: 0.1, value: 0, format: um,
    onInput: (v) => { focusing = null; notice = ''; params.fine = v; } });
  const lightS = slider({ label: T('Light', 'Cahaya'), key: 'light', min: 0, max: 100, step: 1, value: params.light, format: (v) => `${v}%`,
    onInput: (v) => { quiet(); params.light = v; } });
  const focusB = button({ label: T('Focus for me', 'Fokuskan otomatis'), primary: true, onClick: () => {
    const target = sharpAt(), coarse = Math.round(target / 2) * 2;
    notice = '';
    focusing = { t: 0, coarse0: params.coarse, fine0: params.fine, coarse, fine: Math.round((target - coarse) * 10) / 10 };
  } });
  const middleB = button({ label: T('Slide back to the middle', 'Preparat ke tengah'), onClick: () => { notice = ''; if (closeUp()) { params.x = 0; params.y = 0; lensOrSlideChanged(); } else moveTo(0, 0); } });
  const labelsT = toggle({ label: T('Names', 'Nama bagian'), key: 'names', value: false, onChange: (v) => { quiet(); params.labels = v; } });
  const rulerT = toggle({ label: T('Ruler (drag its ends)', 'Penggaris (seret ujungnya)'), key: 'ruler', value: false, onChange: (v) => { quiet(); params.ruler = v; } });
  const countS = slider({ label: T('For the lab: number of cells across the view', 'Untuk lab: jumlah sel dari tepi ke tepi bidang pandang'), key: 'count', min: 0, max: 60, step: 1, value: 0, format: (v) => (v ? String(v) : '–'),
    onInput: (v) => { quiet(); params.count = v; } });
  const lab = labPanel({
    title: T('Lab: how wide is a cell?', 'Lab: berapa lebar sebuah sel?'),
    filename: 'microscope-cell-size.csv',
    predict: T('Without the ruler: how wide do you think one onion cell is? As wide as a hair (about 70 µm), wider or narrower? (1 mm = 1,000 µm)', 'Tanpa penggaris: menurutmu berapa lebar satu sel bawang? Selebar rambut (sekitar 70 µm), lebih lebar, atau lebih sempit? (1 mm = 1.000 µm)'),
    procedure: [
      T('Choose the onion skin. Focus with the 4× lens, then the 10×, then the 40×.', 'Pilih epidermis bawang bombai. Fokuskan dengan lensa 4×, lalu 10×, lalu 40×.'),
      T('Count the cells side by side across the middle of the view, over their narrow side. Set that number and press Record.', 'Hitung sel yang berdampingan melintasi tengah bidang pandang, pada sisi sempitnya. Atur jumlahnya, lalu tekan Catat.'),
      T('Move the slide to another place, count again and press Record. Do this twice.', 'Geser preparat ke tempat lain, hitung lagi, lalu tekan Catat. Lakukan dua kali.'),
      T('Set the number of cells back to –. Switch the ruler on, measure the width of one cell and press Record.', 'Atur jumlah sel kembali ke –. Nyalakan penggaris, ukur lebar satu sel, lalu tekan Catat.'),
    ],
    conclude: T('Compare the widths. Which way do you trust more, counting or measuring one cell, and why?', 'Bandingkan hasil pengukuran lebar itu. Cara mana yang lebih kamu percaya, menghitung atau mengukur satu sel, dan mengapa?'),
    graph: false,
    columns: [
      { key: 'slide', label: T('Slide', 'Preparat'), format: (v) => (SLIDES[v] ? tr(SLIDES[v].name) : v) },
      { key: 'lens', label: T('Lens', 'Lensa') },
      { key: 'field', label: T('View (µm)', 'Bidang pandang (µm)'), format: (v) => num(v) },
      { key: 'cells', label: T('Cells counted', 'Sel dihitung') },
      { key: 'width', label: T('View ÷ cells (µm)', 'Bidang ÷ sel (µm)'), format: (v) => num(v, 1) },
      { key: 'ruler', label: T('Ruler (µm)', 'Penggaris (µm)'), format: (v) => num(v, 1) },
    ],
    source: () => ({
      slide: params.slide, lens: lens().name, field: field(lens()), cells: params.count || null,
      width: params.count ? Math.round((field(lens()) / params.count) * 10) / 10 : null, ruler: params.ruler ? Math.round(rulerLength() * 10) / 10 : null,
    }),
  });
  ctrlPanel.append(slideSel.el, objSel.el, coarseS.el, fineS.el, row(focusB, middleB), lightS.el, xS.el, yS.el, row(labelsT, rulerT), countS.el, lab.el);

  // ---- Dragging: the picture follows the finger, the slide itself goes the other way
  let last = null;
  const inside = (x, y) => Math.hypot(x - place.cx, y - place.cy) < place.R;
  const drag = dragHandle(cv.canvas, {
    hitTest(x, y) {
      if (params.ruler) {
        const near = ['a', 'b'].map((e) => ({ e, d: Math.hypot(end(e).x - x, end(e).y - y) })).sort((p, q) => p.d - q.d)[0];
        if (near.d < 22) return near.e;
      }
      return inside(x, y) ? 'slide' : null;
    },
    onStart(id, x, y) { last = { x, y }; notice = ''; },
    onDrag(id, x, y) {
      if (id === 'slide') {
        const k = field(lens()) / (2 * place.R);
        moveByHand(params.x - (x - last.x) * k, params.y - (y - last.y) * k);
      } else {
        const dx = (x - place.cx) / place.R, dy = (y - place.cy) / place.R, far = Math.max(1, Math.hypot(dx, dy) / 0.95);
        ruler[id] = { x: dx / far, y: dy / far };
      }
      last = { x, y };
      dirty = true;
    },
    cursor: 'default',
    hoverCursor: 'grab',
    handles: () => [
      { id: 'slide', x: place.cx, y: place.cy, label: T('Move the picture', 'Geser gambar') },
      ...(params.ruler ? [{ id: 'a', ...end('a'), label: T('First end of the ruler', 'Ujung pertama penggaris') }, { id: 'b', ...end('b'), label: T('Second end of the ruler', 'Ujung kedua penggaris') }] : []),
    ],
  });

  // The picture is still: draw it again only when something changed, or while a photograph is loading.
  let shown = '', dirty = true, alive = true;
  function tryAgain() { view.retry(); dirty = true; }
  window.addEventListener('online', tryAgain);
  // Preload the active slide's other objectives gently so switching lenses feels instant without downloading all 23 slides upfront.
  const restLater = setTimeout(() => {
    if (!navigator.connection?.saveData) view.loadAll([slide()], () => alive);
  }, 2000);
  const animator = loop((dt) => {
    if (focusing) {
      focusing.t = Math.min(1, focusing.t + (animator.reduceMotion ? 1 : dt / 0.6));
      const e = 1 - (1 - focusing.t) ** 3;
      params.coarse = focusing.coarse0 + (focusing.coarse - focusing.coarse0) * e;
      params.fine = focusing.fine0 + (focusing.fine - focusing.fine0) * e;
      if (focusing.t === 1) { params.coarse = focusing.coarse; params.fine = focusing.fine; focusing = null; }
      coarseS.value = params.coarse;
      fineS.value = params.fine;
    }
    const now = `${JSON.stringify(params)} ${notice} ${cv.resizes}`;
    if (dirty || now !== shown) { shown = now; dirty = draw() === 'loading'; }
  });
  animator.start();
  return () => { alive = false; clearTimeout(restLater); window.removeEventListener('online', tryAgain); animator.stop(); drag.destroy(); cv.destroy(); };
}
