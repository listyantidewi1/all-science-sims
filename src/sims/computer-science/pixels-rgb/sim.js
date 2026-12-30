import { createCanvas, loop } from '../../../lib/canvas.js';
import { slider, toggle, button, select, row } from '../../../lib/controls.js';
import { labPanel } from '../../../lib/lab.js';
import { drawing, L, T, fmt, gold, ink, faint } from '../../../lib/experiment.js';
import { DEPTHS, hex, bin, bytes, stored, COLOUR_X, FILE_X, rowsOf, blank, resample, smiley, blend } from './model.js';

const CSS = `
.pxl { padding: 0 12px 12px; display: grid; gap: 8px; }
.pxl [hidden], .pxl-tools[hidden], .ctrl[hidden] { display: none !important; }
.pxl p { margin: 0; line-height: 1.5; }
.pxl table { justify-self: start; border-collapse: collapse; font: 15px/1.6 var(--font-mono, monospace); }
.pxl th, .pxl td { padding: 1px 12px 1px 0; text-align: right; font-weight: 400; white-space: nowrap; }
.pxl th { color: var(--color-muted); font-size: 13px; }
.pxl th:first-child { text-align: left; }
.pxl-size { font-size: 18px; font-weight: 700; }
.pxl code { font: 15px/1.5 var(--font-mono, monospace); overflow-wrap: anywhere; }
.pxl-tools { display: grid; gap: 10px; }
`;
const css = (rgb) => `rgb(${rgb.join(',')})`;

export function mount(root) {
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  root.append(make('style', '', CSS));
  const pic = make('div'), under = make('div', 'pxl'), controls = make('div', 'sim-controls');
  root.append(pic, under, controls);
  const cv = createCanvas(pic, { aspect: (w) => (w < 560 ? 0.84 : 1.7) }), canvas = cv.canvas;

  const state = { part: 'mix', rgb: [255, 0, 0], filter: 'none', n: 16, depth: 24, pick: false, at: 0, width: 5 };
  let img = smiley(state.n), painting = false, dirty = true, seen = -1;
  const names = [L('Red', 'Merah'), L('Green', 'Hijau'), L('Blue', 'Biru')];

  // ---- text under the picture ----
  const table = make('table'), info = make('p'), size = make('p', 'pxl-size'), file = make('code');
  info.setAttribute('role', 'status');
  under.append(table, info, size, file);
  function words() {
    const mix = state.part === 'mix', paint = state.part === 'paint';
    table.hidden = !mix; size.hidden = mix; file.hidden = mix || paint; info.hidden = mix;
    if (mix) {
      const line = (tag, cells) => { const tr = make('tr'); tr.append(...cells.map((c) => make(tag, '', c))); return tr; };
      table.replaceChildren(line('th', [T('Your colour', 'Warnamu'), T('number', 'angka'), T('binary', 'biner'), T('hex', 'heksa')]),
        ...state.rgb.map((v, i) => { const tr = line('td', [T(names[i].en, names[i].id), v, bin(v), hex(v)]); tr.firstChild.style.textAlign = 'left'; return tr; }));
    } else if (paint) {
      const x = state.at % state.n, y = Math.floor(state.at / state.n), s = stored(img[state.at], state.depth);
      info.textContent = T(`Marked pixel: column ${x + 1}, row ${y + 1}. In the file: ${s.bits}`, `Piksel yang ditandai: kolom ${x + 1}, baris ${y + 1}. Di dalam berkas: ${s.bits}`);
      size.textContent = T(`File size: ${fmt(bytes(state.n, state.n, state.depth), 0)} bytes`, `Ukuran berkas: ${fmt(bytes(state.n, state.n, state.depth), 0)} byte`);
    } else {
      size.textContent = T('File X: 24 bytes, one bit for each pixel', 'Berkas X: 24 byte, satu bit untuk setiap piksel');
      info.textContent = T('1 = light pixel, 0 = dark pixel. The bits are laid out from left to right, a new row after each full width.', '1 = piksel terang, 0 = piksel gelap. Bit disusun dari kiri ke kanan, baris baru setiap kali lebarnya penuh.');
      file.textContent = FILE_X.join('').replace(/(.{8})/g, '$1 ').trim();
    }
    if (paint) canvas.tabIndex = 0; else canvas.removeAttribute('tabindex');
    canvas.setAttribute('role', paint ? 'application' : 'img');
    canvas.setAttribute('aria-label', mix
      ? T(`Three lamps and two colour patches. Your colour: red ${state.rgb[0]}, green ${state.rgb[1]}, blue ${state.rgb[2]}`, `Tiga lampu dan dua petak warna. Warnamu: merah ${state.rgb[0]}, hijau ${state.rgb[1]}, biru ${state.rgb[2]}`)
      : paint ? T('Picture of pixels. Arrow keys move the mark, Enter paints.', 'Gambar dari piksel. Tombol panah memindahkan tanda, Enter melukis.')
        : T(`The bits of File X in rows of ${state.width}`, `Bit Berkas X dalam baris berisi ${state.width}`));
    canvas.style.touchAction = paint ? 'none' : '';
    canvas.style.cursor = paint ? 'crosshair' : '';
    dirty = true;
  }

  // ---- the picture ----
  const phone = () => cv.width < 560;
  function gridBox() {
    const g = phone() ? Math.min(cv.width - 24, cv.height - 104) : cv.height - 32;
    return { x: phone() ? (cv.width - g) / 2 : 20, y: phone() ? 10 : 16, g, cell: g / state.n };
  }
  function draw() {
    const { ctx, width: w, height: h } = cv, d = drawing(ctx, w, h), small = phone();
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, w, h);
    if (state.part === 'mix') {
      const x = small ? w / 2 : w * 0.27, y = small ? h * 0.27 : h * 0.5, r = small ? w * 0.19 : h * 0.25;
      ctx.globalCompositeOperation = 'lighter';
      state.rgb.forEach((v, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3;
        d.dot(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r, css([0, 1, 2].map((k) => (k === i ? v : 0))));
      });
      ctx.globalCompositeOperation = 'source-over';
      state.rgb.forEach((v, i) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 3;
        d.dot(x + r * 0.62 * Math.cos(a), y + r * 0.62 * Math.sin(a), r, null, ['#ff8a8a', '#7be3a0', '#8fb8ff'][i], 1.2);
      });
      const pw = small ? w - 40 : w * 0.42, px = small ? 20 : w * 0.53, ph = small ? h * 0.3 : h * 0.6, py = small ? h * 0.61 : h * 0.22;
      const keep = ['red', 'green', 'blue'].indexOf(state.filter), seenAs = (rgb) => css(keep < 0 ? rgb : rgb.map((v, i) => (i === keep ? v : 0)));
      ctx.fillStyle = seenAs(state.rgb); ctx.fillRect(px, py, pw / 2, ph);
      ctx.fillStyle = seenAs(COLOUR_X); ctx.fillRect(px + pw / 2, py, pw / 2, ph);
      d.line([[px, py], [px + pw, py], [px + pw, py + ph], [px, py + ph], [px, py]], faint, 1.5);
      d.label(T('Your colour', 'Warnamu'), px + pw / 4, py - 14, ink, 'center', 14);
      d.label(T('Colour X', 'Warna X'), px + (pw * 3) / 4, py - 14, gold, 'center', 14);
    } else if (state.part === 'paint') {
      const { x, y, g, cell } = gridBox(), n = state.n;
      img.forEach((rgb, i) => {
        ctx.fillStyle = css(stored(rgb, state.depth).rgb);
        ctx.fillRect(x + (i % n) * cell, y + Math.floor(i / n) * cell, cell + 0.4, cell + 0.4);
      });
      for (let i = 0; i <= n; i++) {
        d.line([[x + i * cell, y], [x + i * cell, y + g]], 'rgba(148,163,184,.35)', 1);
        d.line([[x, y + i * cell], [x + g, y + i * cell]], 'rgba(148,163,184,.35)', 1);
      }
      const mx = x + (state.at % n) * cell, my = y + Math.floor(state.at / n) * cell;
      ctx.strokeStyle = '#000'; ctx.lineWidth = 5; ctx.strokeRect(mx, my, cell, cell);
      ctx.strokeStyle = gold; ctx.lineWidth = 2.5; ctx.strokeRect(mx, my, cell, cell);
      // the marked pixel, enlarged: its red, green and blue lamps
      const rgb = stored(img[state.at], state.depth).rgb, s = small ? 62 : Math.min(150, (w - g - 70) * 0.5), zx = small ? x : x + g + 26, zy = small ? y + g + 24 : h * 0.3;
      ctx.fillStyle = css(rgb); ctx.fillRect(zx, zy, s, s);
      ctx.strokeStyle = gold; ctx.lineWidth = 2; ctx.strokeRect(zx, zy, s, s);
      const lx = zx + s + (small ? 48 : 12), lw = s / 3;
      rgb.forEach((v, i) => { ctx.fillStyle = css([0, 1, 2].map((k) => (k === i ? v : 0))); ctx.fillRect(lx + i * lw, zy, lw - 4, s); ctx.strokeStyle = faint; ctx.lineWidth = 1; ctx.strokeRect(lx + i * lw, zy, lw - 4, s); });
      d.label(T('marked pixel', 'piksel bertanda'), zx, zy - 11, gold, 'left', small ? 11.5 : 13);
      d.label(T('its three lamps', 'tiga lampunya'), lx, small ? zy - 11 : zy + s + 16, ink, 'left', small ? 11.5 : 13);
    } else {
      const c = state.width, r = rowsOf(c), cell = Math.min((w - 24) / c, (h - 24) / r), x = (w - cell * c) / 2, y = (h - cell * r) / 2;
      FILE_X.forEach((bit, i) => { ctx.fillStyle = bit ? '#f1f5f9' : '#1c2a40'; ctx.fillRect(x + (i % c) * cell, y + Math.floor(i / c) * cell, cell - 0.6, cell - 0.6); });
    }
  }

  // ---- painting by touch, mouse and keys ----
  function touch(i) {
    state.at = i;
    if (state.pick) img[i].forEach((v, k) => rgbS[k].apply(v)); else img[i] = [...state.rgb];
    words();
  }
  function pixel(e) {
    const p = cv.at(e), { x, y, cell } = gridBox(), c = Math.floor((p.x - x) / cell), r = Math.floor((p.y - y) / cell);
    return c >= 0 && r >= 0 && c < state.n && r < state.n ? r * state.n + c : -1;
  }
  const down = (e) => {
    const i = state.part === 'paint' ? pixel(e) : -1;
    if (i < 0) return;
    painting = !state.pick;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* a pointer that is already gone */ }
    touch(i);
  };
  const move = (e) => { const i = painting ? pixel(e) : -1; if (i >= 0 && i !== state.at) touch(i); };
  const up = () => { painting = false; };
  const key = (e) => {
    if (state.part !== 'paint') return;
    const n = state.n, x = state.at % n, y = Math.floor(state.at / n), [dx, dy] = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key] ?? [0, 0];
    if (e.key === 'Enter' || e.key === ' ') touch(state.at);
    else if (dx || dy) { state.at = Math.max(0, Math.min(n - 1, y + dy)) * n + Math.max(0, Math.min(n - 1, x + dx)); words(); } else return;
    e.preventDefault();
  };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('keydown', key);

  // ---- controls ----
  const partS = select({
    label: L('Part', 'Bagian'), key: 'part', value: state.part,
    options: [{ value: 'mix', label: L('A. Mix light', 'A. Mencampur cahaya') }, { value: 'paint', label: L('B. Paint a picture', 'B. Melukis gambar') }, { value: 'file', label: L('C. Read File X', 'C. Membaca Berkas X') }],
    onChange: (v) => { state.part = v; parts(); },
  });
  const rgbS = names.map((label, i) => slider({ label, key: 'rgb'[i], min: 0, max: 255, step: 1, value: state.rgb[i], onInput: (v) => { state.rgb = state.rgb.map((o, k) => (k === i ? v : o)); words(); } }));
  const filterS = select({
    label: L('Look at both patches through', 'Lihat kedua petak melalui'), key: 'filter', value: 'none',
    options: [{ value: 'none', label: L('no filter', 'tanpa filter') }, { value: 'red', label: L('a red filter', 'filter merah') }, { value: 'green', label: L('a green filter', 'filter hijau') }, { value: 'blue', label: L('a blue filter', 'filter biru') }],
    onChange: (v) => { state.filter = v; words(); },
  });
  const sizeS = select({
    label: L('Pixels', 'Piksel'), key: 'size', value: '16', options: [8, 16, 32].map((n) => ({ value: String(n), label: `${n} × ${n}` })),
    onChange: (v) => { const n = Number(v); img = resample(img, state.n, n); state.n = n; state.at = 0; words(); },
  });
  const depthS = select({
    label: L('Bits for each pixel', 'Bit untuk setiap piksel'), key: 'depth', value: '24',
    options: DEPTHS.map((v, i) => ({ value: String(v), label: [L('1 bit: black or white', '1 bit: hitam atau putih'), L('8 bits: grey', '8 bit: abu-abu'), L('24 bits: colour', '24 bit: warna')][i] })),
    onChange: (v) => { state.depth = Number(v); words(); },
  });
  const put = (make2) => () => { img = make2(state.n); words(); };
  const pickT = toggle({ label: L('Pick up a colour from the picture', 'Ambil warna dari gambar'), key: 'pick', onChange: (v) => { state.pick = v; } });
  const tools = make('div', 'pxl-tools');
  tools.append(sizeS.el, depthS.el, row(
    button({ label: L('Smiley', 'Wajah'), onClick: put(smiley) }), button({ label: L('Blend', 'Gradasi'), onClick: put(blend) }),
    button({ label: L('Fill all', 'Isi semua'), onClick: put((n) => blank(n, state.rgb)) }), button({ label: L('Clear', 'Hapus'), onClick: put((n) => blank(n)) })), pickT.el);
  const widthS = slider({ label: L('Pixels in one row', 'Piksel dalam satu baris'), key: 'width', min: 4, max: 32, step: 1, value: state.width, onInput: (v) => { state.width = v; words(); } });
  controls.append(partS.el, filterS.el, tools, ...rgbS.map((s) => s.el), widthS.el);
  function parts() {
    filterS.el.hidden = state.part !== 'mix';
    tools.hidden = state.part !== 'paint';
    widthS.el.hidden = state.part !== 'file';
    rgbS.forEach((s) => { s.el.hidden = state.part === 'file'; });
    words();
  }

  const lab = labPanel({
    title: L('Pictures as numbers', 'Gambar sebagai angka'),
    filename: 'pixels-rgb.csv',
    predict: L('A picture of 8 × 8 pixels becomes 16 × 16, with the same number of bits for each pixel. What happens to the file size? And which lamps do you need for yellow?',
      'Gambar 8 × 8 piksel menjadi 16 × 16, dengan jumlah bit yang sama untuk setiap piksel. Apa yang terjadi pada ukuran berkasnya? Dan lampu mana yang kamu perlukan untuk kuning?'),
    procedure: [
      L('Part A: make yellow, white and grey. Record each.', 'Bagian A: buat kuning, putih dan abu-abu. Catat masing-masing.'),
      L('Part A: match Colour X. Work with one filter at a time, until the border between the patches disappears. Record it.', 'Bagian A: samakan dengan Warna X. Pakai satu filter setiap kali, sampai batas antara kedua petak hilang. Catat.'),
      L('Part B: record 8 × 8, 16 × 16 and 32 × 32 with 24 bits. Then record 32 × 32 with 8 bits and with 1 bit.', 'Bagian B: catat 8 × 8, 16 × 16 dan 32 × 32 dengan 24 bit. Lalu catat 32 × 32 dengan 8 bit dan 1 bit.'),
      L('Part C: change the pixels in one row until File X shows a picture. Record that width, and one wrong width.', 'Bagian C: ubah jumlah piksel dalam satu baris sampai Berkas X menunjukkan gambar. Catat lebar itu, dan satu lebar yang salah.'),
    ],
    columns: [
      { key: 'part', label: L('Part', 'Bagian') }, { key: 'r', label: L('Red', 'Merah') }, { key: 'g', label: L('Green', 'Hijau') }, { key: 'b', label: L('Blue', 'Biru') },
      { key: 'width', label: L('Pixels in a row', 'Piksel sebaris') }, { key: 'rows', label: L('Rows', 'Baris') },
      { key: 'depth', label: L('Bits per pixel', 'Bit per piksel') }, { key: 'bytes', label: L('Bytes', 'Byte') },
    ],
    graph: { x: 'width', y: 'bytes' },
    source: () => {
      const none = { r: '–', g: '–', b: '–', width: '–', rows: '–', depth: '–', bytes: '–' };
      if (state.part === 'mix') return { ...none, part: 'A', r: state.rgb[0], g: state.rgb[1], b: state.rgb[2] };
      if (state.part === 'paint') return { ...none, part: 'B', width: state.n, rows: state.n, depth: state.depth, bytes: bytes(state.n, state.n, state.depth) };
      return { ...none, part: 'C', width: state.width, rows: rowsOf(state.width), depth: 1, bytes: FILE_X.length / 8 };
    },
    conclude: L('Write the rule for the file size and test it on one of your rows. Give the three numbers of Colour X and how sure you are of them. How did you find the width of File X, and what must a real picture file store besides the pixels?',
      'Tulis aturan untuk ukuran berkas dan uji pada salah satu barismu. Sebutkan ketiga angka Warna X dan seberapa yakin kamu. Bagaimana kamu menemukan lebar Berkas X, dan apa yang harus disimpan berkas gambar sungguhan selain pikselnya?'),
  });
  controls.append(lab.el);
  parts();

  const clock = loop(() => { if (dirty || seen !== cv.resizes) { draw(); dirty = false; seen = cv.resizes; } });
  clock.start();
  return () => { clock.stop(); cv.destroy(); };
}
