import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, select, button, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { dragHandle } from '../../../lib/handle.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num } from '../../../i18n/index.js';
import { createMoon, loadPictures } from './moon.js';
import { drawLand, drawPerson, skyColors } from './view.js';

const T = (en, id) => (getLocale() === 'id' ? id : en);

// Everything follows from one angle, `turn`: Moon - Earth - Sun in degrees, 0 at new Moon, growing with time.
// The map looks down on the North Pole with the Sun on the right, so the Moon goes round anticlockwise.
const MONTH = 29.53; // days from new Moon to new Moon
const PLACES = [
  { id: 'jakarta', name: 'Jakarta', lat: -6.2, lon: 106.8, where: ['near the Equator', 'dekat khatulistiwa'], up: ['look straight up', 'lihat tepat ke atas'], south: false },
  { id: 'london', name: 'London', lat: 51.5, lon: -0.1, where: ['Northern Hemisphere', 'belahan Bumi utara'], up: ['look south', 'lihat ke selatan'], south: true },
  { id: 'sydney', name: 'Sydney', lat: -33.9, lon: 151.2, where: ['Southern Hemisphere', 'belahan Bumi selatan'], up: ['look north', 'lihat ke utara'], south: false },
];
// Where the Moon stands in the sky: degrees before (-) or after its highest point. 15 degrees take one hour.
const SKY = { west: 75, high: 0, east: -75 };
const SIDES = [['right', 'kanan'], ['lower right', 'kanan bawah'], ['bottom', 'bawah'], ['lower left', 'kiri bawah'], ['left', 'kiri'], ['upper left', 'kiri atas'], ['top', 'atas'], ['upper right', 'kanan atas']];
const TAU = Math.PI * 2, RAD = Math.PI / 180;
const STARS = Array.from({ length: 80 }, (_, i) => [((i * 97 + 13) % 211) / 211, ((i * 53 + 7) % 157) / 157, 0.45 + (i % 4) * 0.25]);
const wrap = (v, n) => ((v % n) + n) % n;

const litPart = (turn) => (1 - Math.cos(turn * RAD)) / 2;
/** How far the Moon's picture is turned clockwise for somebody at this latitude; the Moon stands above the Equator. */
const leanOf = (place, hour) => Math.atan2(Math.sin(hour * RAD) * Math.cos(place.lat * RAD), Math.sin(place.lat * RAD)) / RAD;
const sunHeight = (place, hour, turn) => Math.asin(Math.cos(place.lat * RAD) * Math.cos((hour + turn) * RAD)) / RAD;

function phaseName(turn) {
  const a = wrap(turn, 360), near = (b, w) => Math.abs(wrap(a - b + 180, 360) - 180) <= w;
  // 8.1 degrees: there the lit part rounds to 0% or to 100%, so name and number agree
  if (near(0, 8.1)) return T('new Moon', 'bulan baru');
  if (near(90, 6)) return T('first quarter', 'perbani awal');
  if (near(180, 8.1)) return T('full Moon', 'purnama');
  if (near(270, 6)) return T('last quarter', 'perbani akhir');
  if (a < 90) return T('waxing crescent', 'sabit awal');
  if (a < 180) return T('waxing gibbous', 'cembung awal');
  if (a < 270) return T('waning gibbous', 'cembung akhir');
  return T('waning crescent', 'sabit akhir');
}

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  const below = document.createElement('div');
  below.style.cssText = 'display:grid;gap:var(--space-3);padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const places = document.createElement('div');
  places.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-2)';
  places.setAttribute('role', 'group');
  places.setAttribute('aria-label', T('Where you stand', 'Tempat kamu berdiri'));
  const facts = document.createElement('div');
  facts.style.cssText = 'display:flex;flex-wrap:wrap;gap:2px var(--space-5);font-variant-numeric:tabular-nums';
  const note = document.createElement('div');
  note.style.cssText = 'color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  note.append(
    `${T('Not to scale: the Moon is really only about a quarter as wide as the Earth and 30 Earth widths away. In the sky it looks much smaller than here.', 'Tidak sesuai skala: lebar Bulan sebenarnya hanya sekitar seperempat lebar Bumi, dan jaraknya 30 kali lebar Bumi. Di langit, Bulan tampak jauh lebih kecil daripada di sini.')} `,
    `${T('Pictures: Moon by', 'Gambar: Bulan dari')} `,
    link('https://science.nasa.gov/svs/cgi-moon-kit/', "NASA's Scientific Visualization Studio, CGI Moon Kit"),
    T('; Earth by ', '; Bumi dari '),
    link('https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/', 'NASA Earth Observatory, Blue Marble'),
    T(' (free to use under NASA’s media guidelines; contrast changed).', ' (boleh dipakai sesuai pedoman media NASA; kontras diubah).'),
  );
  below.append(places, facts, note);
  main.appendChild(below);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const width = canvasWrap.clientWidth || 600;
  const cv = createCanvas(canvasWrap, { aspect: width < 540 ? 0.61 : width < 760 ? 1.5 : 1.72 });
  cv.canvas.setAttribute('role', 'img');

  const state = { day: 4, place: 0, sky: 'west', playing: false, speed: 0.6, pics: null, failed: false };
  const turn = () => (state.day / MONTH) * 360;
  const place = () => PLACES[state.place];
  const hour = () => SKY[state.sky];
  const clock = () => `${String(Math.round(wrap(12 + (turn() + hour()) / 15, 24)) % 24).padStart(2, '0')}${T(':', '.')}00`;
  /** Where the lit edge points on the screen: degrees clockwise from the right. */
  const litSide = (p) => wrap(leanOf(p, hour()) + (turn() % 360 < 180 ? 0 : 180), 360);
  const sideName = (p) => {
    const lit = litPart(turn());
    return lit < 0.005 ? T('none', 'tidak ada') : lit > 0.995 ? T('all', 'semua') : T(...SIDES[Math.round(litSide(p) / 45) % 8]);
  };

  const moon = createMoon();
  let gone = false, dirty = true;
  loadPictures([
    new URL('./moon.webp', import.meta.url).href, new URL('./relief.webp', import.meta.url).href, new URL('./above.webp', import.meta.url).href,
  ]).then((p) => { if (!gone) { state.pics = p; dirty = true; } }, () => { state.failed = true; dirty = true; });

  // ---- The picture
  let G = null;
  function layout() {
    const W = cv.width, H = cv.height, tall = W < H;
    const map = tall ? { x: 0, y: 0, w: W, h: Math.round(H * 0.53) } : { x: 0, y: 0, w: Math.round(W * 0.54), h: H };
    const sky = tall ? { x: 0, y: map.h, w: W, h: H - map.h } : { x: map.w, y: 0, w: W - map.w, h: H };
    const m = Math.min(map.w, map.h - 38), cx = map.x + map.w * (tall ? 0.47 : 0.46), cy = map.y + map.h * 0.525;
    const orbit = m * 0.335, a = turn() * RAD;
    G = { W, H, tall, map, sky, m, cx, cy, orbit, earth: m * 0.095, r: m * 0.078, x: cx + Math.cos(a) * orbit, y: cy - Math.sin(a) * orbit };
  }

  function draw() {
    layout();
    if (G.W < 40) return;
    const { ctx } = cv;
    // north up, unturned; both the sky and the small pictures use it
    const R = skyMoon().R, dpr = cv.canvas.width / cv.width;
    const face = moon.paint(state.pics, turn(), R * 2 * dpr * (state.playing ? 0.7 : 1));
    drawMap(ctx);
    drawSky(ctx, face);
    ctx.fillStyle = '#475569';
    if (G.tall) ctx.fillRect(0, G.sky.y - 1, G.W, 2); else ctx.fillRect(G.sky.x - 1, 0, 2, G.H);
    tell(face);
  }

  function drawMap(ctx) {
    const { map, m, cx, cy, orbit, earth, r, x, y } = G, D = turn() * RAD;
    ctx.save();
    ctx.beginPath(); ctx.rect(map.x, map.y, map.w, map.h); ctx.clip();
    ctx.fillStyle = '#060a17';
    ctx.fillRect(map.x, map.y, map.w, map.h);
    ctx.fillStyle = '#dbe4f5';
    for (const [a, b, s] of STARS) { if (b * map.h < 34 || b * map.h > map.h - 24) continue; ctx.globalAlpha = 0.3 + s * 0.3; ctx.beginPath(); ctx.arc(map.x + a * map.w, map.y + b * map.h, s, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;

    // the Sun on the right and its light
    const sx = map.x + map.w + m * 0.06, sr = m * 0.13;
    const glow = ctx.createRadialGradient(sx, cy, sr * 0.7, sx, cy, sr * 2.2);
    glow.addColorStop(0, 'rgba(255,226,130,0.95)');
    glow.addColorStop(0.3, 'rgba(255,190,70,0.4)');
    glow.addColorStop(1, 'rgba(255,170,50,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(sx - sr * 2.3, cy - sr * 2.3, sr * 2.3, sr * 4.6);
    ctx.fillStyle = '#ffe07a';
    ctx.beginPath(); ctx.arc(sx, cy, sr, 0, TAU); ctx.fill();
    ctx.strokeStyle = ctx.fillStyle = 'rgba(255,214,102,0.85)';
    ctx.lineWidth = 1.6;
    for (const k of [-0.41, -0.29, 0.29, 0.41]) {
      const yy = cy + k * m, from = map.x + map.w - 6, to = from - m * 0.13;
      ctx.beginPath(); ctx.moveTo(from, yy); ctx.lineTo(to + 6, yy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(to, yy); ctx.lineTo(to + 8, yy - 4); ctx.lineTo(to + 8, yy + 4); ctx.fill();
    }

    // the path of the Moon, with an arrow for the way it goes
    ctx.strokeStyle = 'rgba(203,213,225,0.45)';
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 5]);
    ctx.beginPath(); ctx.arc(cx, cy, orbit, 0, TAU); ctx.stroke();
    ctx.setLineDash([]);
    const from = D + (r + 16) / orbit, to = from + 0.36;
    ctx.strokeStyle = ctx.fillStyle = '#e2e8f0';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy, orbit, -from, -to, true); ctx.stroke();
    ctx.save();
    ctx.translate(cx + Math.cos(to) * orbit, cy - Math.sin(to) * orbit);
    ctx.rotate(-to - Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-3, -5); ctx.lineTo(-3, 5); ctx.fill();
    ctx.restore();

    // the Earth, turned so that the person has the Moon at the chosen place in the sky
    const at = D + hour() * RAD;
    globe(ctx, 1, cx, cy, earth, at - place().lon * RAD, '#2f6fd0');
    const px = cx + Math.cos(at) * earth, py = cy - Math.sin(at) * earth, tallness = Math.max(13, m * 0.05);
    // the line of sight, from the eyes to the Moon
    const ex = cx + Math.cos(at) * (earth + tallness * 0.85), ey = cy - Math.sin(at) * (earth + tallness * 0.85), far = Math.hypot(x - ex, y - ey) || 1;
    ctx.strokeStyle = 'rgba(103,232,249,0.9)';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([2, 4]);
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(x - ((x - ex) / far) * (r + 12), y - ((y - ey) / far) * (r + 12)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(Math.PI / 2 - at);
    drawPerson(ctx, tallness);
    ctx.restore();

    // the Moon always turns the same side to us
    globe(ctx, 0, x, y, r, D + Math.PI, '#b9b5ae');
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#fcd34d';
    ctx.beginPath(); ctx.arc(x, y, r + 4, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.strokeStyle = '#67e8f9';
    ctx.setLineDash([5, 3]);
    const toEarth = Math.PI - D;
    ctx.beginPath(); ctx.arc(x, y, r + 9, toEarth - Math.PI / 2, toEarth + Math.PI / 2); ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '600 12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    outlined(ctx, T('Earth', 'Bumi'), cx - Math.cos(at) * (earth + 14 + 10 * Math.abs(Math.cos(at))), cy + Math.sin(at) * (earth + 12) + 4, '#93c5fd');
    const ux = Math.sin(D), uy = Math.cos(D); // behind the Moon, where the arrow is not
    ctx.textAlign = ux > 0.4 ? 'left' : ux < -0.4 ? 'right' : 'center';
    outlined(ctx, T('Moon', 'Bulan'), x + ux * (r + 15), y + uy * (r + 20) + 4, '#f8fafc');
    ctx.textAlign = 'right';
    outlined(ctx, T('Sun', 'Matahari'), map.x + map.w - 6, cy + sr + 15, '#fde68a');

    // what the two curved lines at the Moon mean
    ctx.textAlign = 'left';
    ctx.font = '600 12px system-ui, sans-serif';
    let lx = map.x + 12;
    const ly = map.y + map.h - 10;
    for (const [color, dash, text] of [['#fcd34d', [], T('lit by the Sun', 'disinari Matahari')], ['#67e8f9', [5, 3], T('facing the Earth', 'menghadap Bumi')]]) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.setLineDash(dash);
      ctx.beginPath(); ctx.moveTo(lx, ly - 4); ctx.lineTo(lx + 21, ly - 4); ctx.stroke();
      ctx.setLineDash([]);
      outlined(ctx, text, lx + 27, ly, color);
      lx += 27 + ctx.measureText(text).width + 16;
    }
    ctx.font = '700 14px system-ui, sans-serif';
    ctx.fillStyle = '#f1f5f9';
    ctx.fillText(T('From above the North Pole', 'Dari atas Kutub Utara'), map.x + 12, map.y + 21);
    ctx.restore();
  }

  // Moon (0) or Earth (1) from above, turned anticlockwise by `angle`; the half away from the Sun is dark.
  function globe(ctx, which, x, y, r, angle, plain) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU);
    ctx.fillStyle = plain;
    ctx.fill();
    ctx.save();
    ctx.clip();
    if (state.pics) {
      const s = state.pics.above.height;
      ctx.rotate(-angle);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(state.pics.above, which * s + 0.5, 0.5, s - 1, s - 1, -r, -r, 2 * r, 2 * r);
    }
    ctx.restore();
    ctx.fillStyle = 'rgba(4,8,20,0.84)';
    ctx.beginPath(); ctx.arc(0, 0, r + 0.6, Math.PI / 2, Math.PI * 1.5); ctx.fill();
    ctx.strokeStyle = 'rgba(148,163,184,0.7)';
    ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  function skyMoon() {
    const { sky } = G, ground = Math.max(26, sky.h * 0.1), top = 48; // the words at the top
    const R = Math.min(sky.w * 0.33, (sky.h - top - ground) / 2 - 27); // 27: room for the arrow to the Sun
    return { R, ground, x: sky.x + sky.w / 2, y: sky.y + top + (sky.h - top - ground) / 2 };
  }

  function drawSky(ctx, face) {
    const { sky } = G, p = place(), { R, ground, x, y } = skyMoon(), lit = litPart(turn());
    const colors = skyColors(sunHeight(p, hour(), turn())), overhead = p.id === 'jakarta' && state.sky === 'high';
    ctx.save();
    ctx.beginPath(); ctx.rect(sky.x, sky.y, sky.w, sky.h); ctx.clip();
    const air = ctx.createLinearGradient(0, sky.y, 0, sky.y + sky.h);
    air.addColorStop(0, colors.top);
    air.addColorStop(1, overhead ? colors.top : colors.low);
    ctx.fillStyle = air;
    ctx.fillRect(sky.x, sky.y, sky.w, sky.h);
    if (colors.dark > 0.5) {
      ctx.fillStyle = '#f1f5ff';
      for (const [a, b, s] of STARS) {
        const X = sky.x + a * sky.w, Y = sky.y + b * sky.h;
        if (b * sky.h < 48 || Math.hypot(X - x, Y - y) < R + 3) continue;
        ctx.globalAlpha = (colors.dark - 0.5) * 2 * (0.35 + s * 0.4);
        ctx.beginPath(); ctx.arc(X, Y, s, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    const D = wrap(turn(), 360), apart = Math.min(D, 360 - D), side = litSide(p) * RAD;
    if (apart < 26 && colors.dark < 0.5) { // close to the Sun the sky dazzles
      const X = x + Math.cos(side) * R * (apart / 10), Y = y + Math.sin(side) * R * (apart / 10);
      const g = ctx.createRadialGradient(X, Y, R * 0.2, X, Y, R * 2.4);
      g.addColorStop(0, `rgba(255,252,235,${0.95 * (1 - apart / 26)})`);
      g.addColorStop(1, 'rgba(255,252,235,0)');
      ctx.fillStyle = g;
      ctx.fillRect(sky.x, sky.y, sky.w, sky.h);
    }
    if (lit > 0.02 && colors.dark > 0.5) {
      const g = ctx.createRadialGradient(x, y, R * 0.95, x, y, R * 1.5);
      g.addColorStop(0, `rgba(226,232,255,${0.2 * lit})`);
      g.addColorStop(1, 'rgba(226,232,255,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, R * 1.5, 0, TAU); ctx.fill();
    }
    // Air is in front of the Moon: its light is added to the light of the sky, and the dark part looks like the sky.
    disc(ctx, face, x, y, R, leanOf(p, hour()), colors.dark < 0.5 ? 0.86 : 1);
    if (lit < 0.02) {
      ctx.strokeStyle = colors.dark < 0.5 ? 'rgba(15,23,42,0.7)' : 'rgba(226,232,240,0.8)';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 5]);
      ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = colors.dark < 0.5 ? '#0b1220' : '#f8fafc';
      ctx.font = '600 13px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(T('The Moon is here,', 'Bulan ada di sini,'), x, y - 4);
      ctx.fillText(T('you cannot see it.', 'tidak terlihat.'), x, y + 14);
    }
    drawLand(ctx, sky, ground, p.id, overhead, colors);
    if (lit >= 0.02 && lit < 0.98) toSun(ctx, x, y, R, side, colors);
    ctx.textAlign = 'center';
    ctx.font = '600 13px system-ui, sans-serif';
    const facing = state.sky === 'west' ? T('west', 'barat') : state.sky === 'east' ? T('east', 'timur') : p.south ? T('south', 'selatan') : T('north', 'utara');
    outlined(ctx, facing, x, sky.y + sky.h - ground / 2 + 5, '#f8fafc');

    ctx.textAlign = 'left';
    const ink = colors.dark > 0.08 ? '#f8fafc' : '#0b1220'; // dark letters only on the light blue of full day
    ctx.fillStyle = ink;
    ctx.font = '700 15px system-ui, sans-serif';
    ctx.fillText(p.name, sky.x + 12, sky.y + 22);
    ctx.font = '600 13px system-ui, sans-serif';
    const look = state.sky === 'west' ? T('look west', 'lihat ke barat') : state.sky === 'east' ? T('look east', 'lihat ke timur') : T(...p.up);
    ctx.fillText(`${T('about', 'sekitar pukul')} ${clock()}, ${look}`, sky.x + 12, sky.y + 40);
    if (!state.pics) {
      ctx.textAlign = 'left';
      outlined(ctx, state.failed ? T('The picture of the Moon did not load.', 'Gambar Bulan gagal dimuat.') : T('Loading the picture of the Moon…', 'Memuat gambar Bulan…'), sky.x + 12, sky.y + 58, '#f8fafc');
    }
    ctx.restore();
  }

  function disc(ctx, face, x, y, r, lean, strength) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = strength;
    ctx.rotate(lean * RAD);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(face, -r, -r, 2 * r, 2 * r);
    ctx.restore();
    ctx.strokeStyle = 'rgba(226,232,240,0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.stroke();
  }

  // The lit edge points to the Sun, also when the Sun is below the ground.
  function toSun(ctx, x, y, R, side, colors) {
    const c = Math.cos(side), s = Math.sin(side), a = R + 6, b = R + 24;
    ctx.strokeStyle = ctx.fillStyle = colors.dark > 0.42 ? '#fcd34d' : '#7c2d12';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(x + c * a, y + s * a); ctx.lineTo(x + c * (b - 5), y + s * (b - 5)); ctx.stroke();
    ctx.save();
    ctx.translate(x + c * b, y + s * b);
    ctx.rotate(side);
    ctx.beginPath(); ctx.moveTo(1, 0); ctx.lineTo(-8, -5); ctx.lineTo(-8, 5); ctx.fill();
    ctx.restore();
    const words = T(['to the', 'Sun'], ['ke arah', 'Matahari']);
    ctx.font = '600 12px system-ui, sans-serif';
    const beside = Math.abs(c) > 0.7, halo = colors.dark > 0.42 ? 'rgba(6,10,23,0.8)' : 'rgba(255,255,255,0.75)';
    ctx.textAlign = beside ? 'center' : c >= 0 ? 'left' : 'right';
    const tx = x + c * (R + 14) + (beside ? Math.sign(c) * 17 : c >= 0 ? 11 : -11);
    const ty = y + s * (R + 14) + (!beside ? (s < 0 ? 9 : -1) : s < -0.2 ? -24 : 20);
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3;
    ctx.strokeStyle = halo;
    words.forEach((t, i) => { ctx.strokeText(t, tx, ty + i * 13); ctx.fillText(t, tx, ty + i * 13); });
  }
  const outlined = (ctx, text, x, y, color) => { ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(6,10,23,0.85)'; ctx.strokeText(text, x, y); ctx.fillStyle = color; ctx.fillText(text, x, y); };

  // ---- What the page says
  let told = '', described = '';
  function tell(face) {
    const p = place(), lit = `${num(Math.round(litPart(turn()) * 100))}%`, name = phaseName(turn()), day = num(Math.round(state.day * 10) / 10);
    const part = litPart(turn()), half = Math.abs(part - 0.5) < 0.0523 ? T(' (half Moon)', ' (bulan separuh)') : '';
    // the three on one line look like an eclipse: say why it mostly is none
    const tilted = state.playing || (part > 0.005 && part < 0.995) ? '' : `<span>${T('The path of the Moon is really a little tilted.', 'Jalur Bulan sebenarnya agak miring.')} ${part > 0.5
      ? T('So the full Moon mostly passes above or below the shadow of the Earth.', 'Karena itu, purnama biasanya lewat di atas atau di bawah bayangan Bumi.')
      : T('So the new Moon mostly passes above or below the Sun and does not cover it.', 'Karena itu, bulan baru biasanya lewat di atas atau di bawah Matahari dan tidak menutupinya.')}</span>`;
    const text = [
      [T('Phase', 'Fase'), name + half],
      [T('Lit part of the disc', 'Bagian piringan yang terang'), lit],
      [T(`Lit side in ${p.name}`, `Sisi terang di ${p.name}`), sideName(p)],
    ].map(([a, b]) => `<span>${a}: <b>${b}</b></span>`).join('') + tilted;
    if (text !== told) { told = text; facts.innerHTML = text; }
    placeBtns.forEach(({ b, canvas, side }, i) => {
      const o = PLACES[i], chosen = i === state.place, s = canvas.width, ctx = canvas.getContext('2d'), colors = skyColors(sunHeight(o, hour(), turn()));
      ctx.fillStyle = colors.top;
      ctx.fillRect(0, 0, s, s);
      disc(ctx, face, s / 2, s / 2, s * 0.4, leanOf(o, hour()), colors.dark < 0.5 ? 0.86 : 1);
      side.textContent = `, ${T('lit side', 'sisi terang')}: ${sideName(o)}`;
      b.setAttribute('aria-pressed', String(chosen));
      b.style.borderColor = chosen ? 'var(--accent)' : '';
      b.style.boxShadow = chosen ? 'inset 0 0 0 1px var(--accent)' : '';
    });
    const key = `${name} ${state.place} ${state.sky} ${state.playing ? '' : day}`; // a new text when something important changes, not at each frame
    if (key !== described) {
      described = key;
      cv.canvas.setAttribute('aria-label', T(
        `The Moon goes round the Earth, the Sun shines from the right. Day ${day}: ${name}, ${lit} of the disc is lit. Seen from ${p.name} at about ${clock()}, lit side: ${sideName(p)}.`,
        `Bulan mengelilingi Bumi, Matahari bersinar dari kanan. Hari ke-${day}: ${name}, ${lit} piringan terang. Dilihat dari ${p.name} sekitar pukul ${clock()}, sisi terang: ${sideName(p)}.`,
      ));
    }
  }

  // ---- Controls
  const placeBtns = PLACES.map((p, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.style.cssText = 'display:grid;gap:2px;justify-items:center;text-align:center;padding:8px 4px;line-height:1.25;min-width:0;align-content:start';
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 144;
    canvas.style.cssText = 'width:72px;height:72px;border-radius:12px';
    canvas.setAttribute('aria-hidden', 'true');
    const name = document.createElement('span');
    name.style.cssText = 'font-weight:700;font-size:14px';
    name.textContent = p.name;
    const where = document.createElement('span');
    where.style.cssText = 'font-size:12px;font-weight:500;white-space:normal';
    where.textContent = T(...p.where);
    const side = document.createElement('span'); // for students who cannot see the small picture
    side.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)';
    b.append(canvas, name, where, side);
    b.addEventListener('click', () => { state.place = i; dirty = true; b.dispatchEvent(new Event('change', { bubbles: true })); }); // the shared link follows
    places.appendChild(b);
    return { b, canvas, side };
  });
  registerParam('place', {
    get: () => place().id, initial: PLACES[0].id,
    set: (v) => { const i = PLACES.findIndex((p) => p.id === v); if (i >= 0) { state.place = i; dirty = true; } },
  });
  const dayS = slider({ label: { en: 'Days since new Moon', id: 'Hari sejak bulan baru' }, key: 'day', min: 0, max: 29.5, step: 0.5, value: state.day,
    format: (v) => num(Math.round(v * 10) / 10), onInput: (v) => { pause(); state.day = v; } });
  // links from before: the angle with 0 at full Moon and 180 at new Moon
  registerParam('phase-angle', { get: () => '', initial: '', set: (v) => { const a = Number(v); if (v !== '' && Number.isFinite(a)) setDay((wrap(a - 180, 360) / 360) * MONTH); } });
  const setDay = (d) => { state.day = wrap(d, MONTH); dayS.value = state.day; };
  const big = (b) => { b.el.style.minHeight = '46px'; return b; };
  const label = () => (state.playing ? { en: '❚❚ Pause', id: '❚❚ Jeda' } : { en: '▶ Let the Moon move', id: '▶ Gerakkan Bulan' });
  const play = (on) => { state.playing = on; playBtn.label = label(); dirty = true; };
  const playBtn = big(button({ label: label(), primary: true, onClick: () => play(!state.playing) }));
  const pause = () => { if (state.playing) play(false); };
  registerParam('auto-orbit', { get: () => (state.playing ? 1 : 0), initial: 0, set: (v) => play(['1', 'true', 'on', 'yes'].includes(String(v))) });
  const time = document.createElement('div'); // right under the picture, so that a phone shows both at once
  time.style.cssText = 'display:grid;gap:var(--space-2)';
  time.append(dayS.el, row(playBtn));
  below.prepend(time);

  const skyS = select({ label: { en: 'Where the Moon stands in the sky', id: 'Letak Bulan di langit' }, key: 'sky', value: state.sky,
    options: [
      { value: 'east', label: { en: 'low in the east, just risen', id: 'rendah di timur, baru terbit' } },
      { value: 'high', label: { en: 'at its highest', id: 'di titik tertinggi' } },
      { value: 'west', label: { en: 'low in the west, soon to set', id: 'rendah di barat, hampir terbenam' } },
    ],
    onChange: (v) => { state.sky = v; dirty = true; } });
  const speedS = slider({ label: { en: 'Speed', id: 'Kecepatan' }, key: 'speed-rad-s', min: 0.1, max: 3, step: 0.1, value: state.speed,
    format: (v) => `${num(Math.round((v / TAU) * MONTH * 10) / 10)} ${T('days per second', 'hari per detik')}`, onInput: (v) => { state.speed = v; } });
  ctrlPanel.append(skyS.el, speedS.el);

  const lab = labPanel({
    title: { en: 'Lab: how the lit part grows and shrinks', id: 'Lab: bagian terang yang bertambah dan berkurang' },
    filename: 'moon-phases-lab.csv',
    predict: {
      en: 'New Moon is on day 0 and full Moon on day 15. In the sky the Moon is a round disc. How much of that disc is lit on day 11: half, three quarters, or more than three quarters? Why do you think so?',
      id: 'Bulan baru terjadi pada hari ke-0 dan purnama pada hari ke-15. Di langit, Bulan tampak seperti piringan bundar. Seberapa besar bagian piringan itu yang terang pada hari ke-11: separuh, tiga perempat, atau lebih dari tiga perempat? Mengapa menurutmu begitu?',
    },
    procedure: [
      { en: 'Choose Jakarta and the Moon low in the west. Set day 4 and press Record.', id: 'Pilih Jakarta dan Bulan rendah di barat. Atur hari ke-4, lalu tekan Catat.' },
      { en: 'Change only the day. Record day 7.5, day 11, day 15 and day 22.', id: 'Ubah harinya saja. Catat hari ke-7,5, ke-11, ke-15, dan ke-22.' },
      { en: 'Go back to day 4. Now change only the place: record London, then Sydney.', id: 'Kembali ke hari ke-4. Sekarang ubah tempatnya saja: catat London, lalu Sydney.' },
    ],
    columns: [
      { key: 'place', label: { en: 'Place', id: 'Tempat' } },
      { key: 'day', label: { en: 'Day', id: 'Hari ke-' }, format: (v) => (typeof v === 'number' ? num(v) : v) },
      { key: 'lit', label: { en: 'Lit part (%)', id: 'Terang (%)' }, format: (v) => (typeof v === 'number' ? v.toFixed(0) : v) },
      { key: 'side', label: { en: 'Lit side', id: 'Sisi terang' } },
      { key: 'phase', label: { en: 'Phase', id: 'Fase' } }, // last: on a phone the table scrolls sideways
    ],
    graph: { x: 'day', y: 'lit' },
    conclude: {
      en: 'How does the lit part change from day 4 to day 22? What changes and what stays the same when you look from another place? Use numbers from your table.',
      id: 'Bagaimana bagian terang berubah dari hari ke-4 sampai hari ke-22? Apa yang berubah dan apa yang tetap saat kamu melihat dari tempat lain? Pakai angka dari tabelmu.',
    },
    source: () => ({ place: place().name, day: Math.round(state.day * 10) / 10, phase: phaseName(turn()), lit: Math.round(litPart(turn()) * 100), side: sideName(place()) }),
  });
  ctrlPanel.appendChild(lab.el);

  // ---- Moving the Moon by hand
  const drag = dragHandle(cv.canvas, {
    hitTest: (x, y) => (G && Math.hypot(x - G.x, y - G.y) < Math.max(28, G.r + 12) ? 'moon' : null),
    onStart: pause,
    onDrag(_, x, y) { setDay((wrap(Math.atan2(G.cy - y, x - G.cx) / RAD, 360) / 360) * MONTH); },
    handles: () => (G ? [{ id: 'moon', x: G.x, y: G.y, label: T('Move the Moon along its path (arrow keys)', 'Gerakkan Bulan di jalurnya (tombol panah)') }] : []),
    cursor: 'default',
    hoverCursor: 'grab',
  });

  // On a phone the picture fills the screen: a finger beside the Moon must still scroll the page.
  cv.canvas.style.touchAction = 'pan-y';
  cv.canvas.addEventListener('touchstart', (e) => { if (drag.isDragging()) e.preventDefault(); }, { passive: false });

  // Draw again only when something changed.
  let shown = '';
  const animator = loop((dt) => {
    if (state.playing) setDay(state.day + (dt * state.speed * MONTH) / TAU);
    const now = `${state.day} ${state.place} ${state.sky} ${state.playing} ${cv.resizes}`;
    if (dirty || now !== shown) { shown = now; dirty = false; draw(); }
  });
  animator.start();
  return () => { gone = true; animator.stop(); drag.destroy(); cv.destroy(); };
}

function link(href, text) {
  const a = document.createElement('a');
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = text;
  return a;
}
