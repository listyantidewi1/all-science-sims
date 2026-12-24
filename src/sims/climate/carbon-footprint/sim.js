import { createCanvas, loop } from '../../../lib/canvas.js';
import { button, select, slider, toggle, row } from '../../../lib/controls.js';
import { registerParam } from '../../../lib/params.js';
import { labPanel } from '../../../lib/lab.js';
import { getLocale, num, tr } from '../../../i18n/index.js';
import { AVERAGE, CHANGES, COURT, FACTOR, GROUPS, ITEMS, TRIP, YEARS, change, groupTotal, height, total, year } from './model.js';
// Rendered with Blender for this sim.
import thingsPic from './things.webp';
import scenePic from './scene.webp';

const T = (en, id) => (getLocale() === 'id' ? id : en);
const FONT = 'system-ui, -apple-system, Roboto, sans-serif';
const INK = '#23272e', SOFT = '#5b6470';
const UP = Math.cos(Math.PI / 12), BACK = Math.sin(Math.PI / 12); // the pictures look down at 15 degrees
const Q = 34; // pixels for one metre in scene.webp
const PIECES = { // where they stand in scene.webp: x, y, w, h and the point on the ground
  court: [0, 0, 558, 144, 278.8, 98.6], house: [0, 148, 340, 296, 170, 399.6], palm: [344, 148, 279, 462, 452.8, 596.8],
};
const KID = { x: 627, y: 148, w: 42, h: 103, tall: 1.61 }; // a student of 1.55 m
const css = (c, a = 1) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
const kilos = (v) => `${num(v, 0)}\u00a0kg`;

const YEAR_NAMES = {
  moto: { letter: 'A', en: 'A: motorbike to school', id: 'A: diantar naik motor' },
  car: { letter: 'B', en: 'B: by car, and a flight', id: 'B: naik mobil, dan terbang' },
  foot: { letter: 'C', en: 'C: on foot and by bus', id: 'C: jalan kaki dan naik bus' },
  own: { en: 'My own numbers', id: 'Angkaku sendiri' },
};
const CHANGE_NAMES = {
  video: { en: 'One hour less video a day', id: 'Video 1 jam lebih sedikit sehari', short: { en: 'video −1 h', id: 'video −1 jam' } },
  beef: { en: 'Beef once a week becomes tempe', id: 'Seporsi sapi seminggu jadi tempe', short: { en: 'beef → tempe', id: 'sapi → tempe' } },
  charger: { en: 'Phone charger out of the socket', id: 'Pengisi daya ponsel dicabut', short: { en: 'charger', id: 'pengisi daya' } },
  grid: { en: 'Cleaner power stations', id: 'Pembangkit listrik lebih bersih', short: { en: 'power stations', id: 'pembangkit' } },
  walk: { en: '4 km on foot, not by motorbike', id: '4 km jalan kaki, bukan motor', short: { en: 'walk 4 km', id: 'jalan 4 km' } },
  phone: { en: 'Use the phone 2 years longer', id: 'Ponsel dipakai 2 tahun lebih', short: { en: 'phone +2 years', id: 'ponsel +2 tahun' } },
  trip: { en: 'No flight to Bali and back', id: 'Tanpa terbang ke Bali (PP)', short: { en: 'no flight', id: 'tidak terbang' } },
  rice: { en: 'Cook a tenth less rice', id: 'Masak nasi 10% lebih sedikit', short: { en: 'rice', id: 'nasi' } },
  ac: { en: 'Air conditioner 2 h less a day', id: 'AC 2 jam lebih singkat sehari', short: { en: 'AC −2 h', id: 'AC −2 jam' } },
  bus: { en: 'Go 10 km by bus, not by car', id: 'Naik bus 10 km, bukan mobil', short: { en: 'car → bus', id: 'mobil → bus' } },
  clothes: { en: 'Buy half as many clothes', id: 'Membeli baju setengahnya', short: { en: 'clothes', id: 'baju' } },
  share: { en: 'One more person in the car', id: 'Satu orang lagi ikut naik mobil', short: { en: 'share the car', id: 'berbagi mobil' } },
};

/** The bar that shows most of a change. */
const CHANGED = { video: 'video', beef: 'beef', charger: 'power', grid: 'power', walk: 'motorbike', phone: 'phone', trip: 'plane', rice: 'rice', ac: 'power', bus: 'car', clothes: 'clothes', share: 'car' };

export function mount(rootEl) {
  const main = document.createElement('div');
  const canvasWrap = document.createElement('div');
  main.appendChild(canvasWrap);
  const status = document.createElement('div');
  status.style.cssText = 'display:grid;gap:4px;padding:var(--space-3) var(--space-4);font-size:var(--type-sm)';
  const headline = document.createElement('div');
  headline.style.fontWeight = '600';
  const sumLine = document.createElement('div');
  const changeLine = document.createElement('div');
  const averageLine = document.createElement('div');
  averageLine.style.color = 'var(--color-muted)';
  status.append(headline, sumLine, changeLine, averageLine);
  main.appendChild(status);
  rootEl.appendChild(main);
  const ctrlPanel = document.createElement('div');
  ctrlPanel.className = 'sim-controls';
  rootEl.appendChild(ctrlPanel);

  const cv = createCanvas(canvasWrap, { aspect: (w) => (w < 600 ? w / 408 : w < 740 ? w / 520 : w / 560) });
  cv.canvas.setAttribute('role', 'img');

  const v = { ...YEARS.moto };
  const state = { group: 'travel', change: 'none', averages: false, last: 'motorbike' };
  let kg = year(v), result = null;
  const shown = { ...kg, ghost: 0, top: 0 }; // what the picture shows on its way to the new numbers
  let dirty = true, resizes = -1;

  const pics = {};
  for (const [name, src] of Object.entries({ things: thingsPic, scene: scenePic })) {
    const img = new Image();
    img.onload = () => { pics[name] = img; dirty = true; };
    img.src = src; // until it is there, and if it fails, plain shapes are drawn
  }

  // ---- Texts
  const times = (n) => `${num(n)} × `;
  /** The sum behind one item, in words that can be checked with a calculator. */
  function sum(id) {
    const f = (x, d) => num(x, d), days = T('365 days', '365 hari'), weeks = T('52 weeks', '52 minggu'), home = T(`÷ ${v.people} ${v.people === 1 ? 'person' : 'people'}`, `÷ ${v.people} orang`);
    switch (id) {
      case 'motorbike': case 'car': case 'bus': return `${f(v[id])} km × ${days} × ${f(FACTOR[id])} kg`;
      case 'plane': return `${f(v.plane)} km × ${f(FACTOR.plane)} kg`;
      case 'power': return `${f(v.power)} kWh × ${T('12 months', '12 bulan')} × ${f(FACTOR.power)} kg ${home}`;
      case 'gas': return `${f(v.gas)} ${T(v.gas === 1 ? 'cylinder' : 'cylinders', 'tabung')} × ${T('12 months', '12 bulan')} × ${f(FACTOR.cylinder)} kg ${home}`;
      case 'rice': return `${f(v.rice / 1000)} kg × ${days} × ${f(FACTOR.rice)}`;
      case 'milk': return `${times(v.milk)}${f(0.2)} kg × ${weeks} × ${f(FACTOR.milk)}`;
      case 'beef': case 'chicken': case 'tempe': return `${times(v[id])}${f(0.1)} kg × ${weeks} × ${f(FACTOR[id])}`;
      case 'clothes': return `${f(v.clothes)} × ${FACTOR.clothes} kg`;
      case 'phone': return `${FACTOR.phone} kg ÷ ${f(v.phone)} ${T(v.phone === 1 ? 'year' : 'years', 'tahun')}`;
      default: return `${f(v.video)} ${T(v.video === 1 ? 'hour' : 'hours', 'jam')} × ${days} × ${f(FACTOR.video)} kg`;
    }
  }
  const NONE = {
    video: () => T('This year has no video, so nothing can be saved here.', 'Tahun ini tidak ada video, jadi tidak ada yang bisa dihemat di sini.'),
    beef: () => T('This year has no beef, so nothing can be saved here.', 'Tahun ini tidak ada daging sapi, jadi tidak ada yang bisa dihemat di sini.'),
    power: () => T('This home uses no electricity.', 'Rumah ini tidak memakai listrik.'),
    motorbike: () => T('This year has no motorbike rides, so nothing can be saved here.', 'Tahun ini tidak ada perjalanan dengan motor, jadi tidak ada yang bisa dihemat di sini.'),
    car: () => T('This year has no car rides, so nothing can be saved here.', 'Tahun ini tidak ada perjalanan dengan mobil, jadi tidak ada yang bisa dihemat di sini.'),
    plane: () => T(`Jakarta–Bali and back is ${num(TRIP)} km. This year has fewer kilometres by plane.`, `Jakarta–Bali pulang pergi ${num(TRIP)} km. Tahun ini jarak terbangnya kurang dari itu.`),
    rice: () => T('This year has no rice, so nothing can be saved here.', 'Tahun ini tidak ada nasi, jadi tidak ada yang bisa dihemat di sini.'),
    ac: () => T('A home with less than 100 kWh a month is not likely to have an air conditioner.', 'Rumah yang memakai kurang dari 100 kWh sebulan kemungkinan besar tidak punya AC.'),
    clothes: () => T('This year has no new clothes, so nothing can be saved here.', 'Tahun ini tidak ada baju baru, jadi tidak ada yang bisa dihemat di sini.'),
  };
  /** How the saving of a change comes about. */
  function how(id) {
    const f = num, home = v.people === 1 ? '' : T(`, shared by ${v.people} people`, `, dibagi ${v.people} orang`);
    switch (id) {
      case 'video': return v.video < 1 ? T('all video', 'semua video') : `1 ${T('hour', 'jam')} × 365 × ${f(FACTOR.video)} kg`;
      case 'beef': return T(`${f(Math.min(1, v.beef) * 5.2)} kg of beef out, the same weight of tempe in`, `${f(Math.min(1, v.beef) * 5.2)} kg daging sapi diganti tempe yang sama beratnya`);
      case 'charger': return T(`it takes ${f(0.26)} W all year: ${f(2.3)} kWh × ${f(FACTOR.power)} kg`, `alat ini memakai ${f(0.26)} W sepanjang tahun: ${f(2.3)} kWh × ${f(FACTOR.power)} kg`);
      case 'grid': return T(`each kWh makes ${f(FACTOR.power / 2)} kg, not ${f(FACTOR.power)} kg. A country decides this, not one student`, `tiap kWh menghasilkan ${f(FACTOR.power / 2)} kg, bukan ${f(FACTOR.power)} kg. Ini diputuskan negara, bukan satu siswa`);
      case 'walk': return `${f(Math.min(4, v.motorbike))} km × 365 × ${f(FACTOR.motorbike)} kg`;
      case 'phone': return T(`60 kg over ${v.phone + 2} years, not ${v.phone}`, `60 kg dibagi ${v.phone + 2} tahun, bukan ${v.phone}`);
      case 'trip': return `${T('Jakarta–Bali and back,', 'Jakarta–Bali pulang pergi,')} ${f(TRIP)} km × ${f(FACTOR.plane)} kg`;
      case 'rice': return T(`nothing is thrown away, ${f(v.rice / 10)} g a day less`, `tidak ada yang dibuang, ${f(v.rice / 10)} g sehari lebih sedikit`);
      case 'ac': return `${f(0.8)} kW × 2 ${T('h', 'jam')} × 365 = 584 kWh, × ${f(FACTOR.power)} kg${home}`;
      case 'bus': return T(`${f(FACTOR.bus)} kg, not ${f(FACTOR.car)} kg, for each km`, `${f(FACTOR.bus)} kg, bukan ${f(FACTOR.car)} kg, untuk setiap km`);
      case 'clothes': return `${f(v.clothes / 2)} × ${FACTOR.clothes} kg`;
      default: return T('the same drive, divided by two', 'perjalanan yang sama, dibagi dua');
    }
  }
  const say = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  let speaking = 0;
  function write() {
    const all = total(kg), it = ITEMS.find((i) => i.id === state.last), one = groupTotal;
    const next = result?.after?.[it.id];
    if (result?.saves) say(headline, T(`This year: ${kilos(all)} of CO₂e. After the change: ${kilos(all - result.saves)}.`, `Tahun ini: ${kilos(all)} CO₂e. Setelah diubah: ${kilos(all - result.saves)}.`));
    else say(headline, T(`This year: ${kilos(all)} of CO₂e. On a badminton court the gas would be ${num(height(all), 1)}\u00a0m high.`, `Tahun ini: ${kilos(all)} CO₂e. Di atas lapangan bulu tangkis, gasnya setinggi ${num(height(all), 1)}\u00a0m.`));
    say(sumLine, `${tr(it.name)}: ${sum(it.id)} = ${kilos(kg[it.id])}${next === undefined || next === kg[it.id] ? '' : `. ${T('After the change', 'Setelah diubah')}: ${kilos(next)}`}`);
    changeLine.hidden = state.change === 'none';
    averageLine.hidden = !state.averages;
    say(averageLine, T(`Average person: all emissions of 2024 divided by all people, ${kilos(AVERAGE)} in Indonesia and in the world. This also counts factories, roads and cleared forests, for which there is no slider.`, `Rata-rata per orang: semua emisi tahun 2024 dibagi semua orang, ${kilos(AVERAGE)} di Indonesia dan di dunia. Di sini pabrik, jalan, dan pembukaan hutan ikut dihitung, padahal tidak ada penggesernya.`));
    if (result?.none) say(changeLine, NONE[result.none]());
    else if (result) {
      const part = (100 * result.saves) / (all || 1), high = height(result.saves), size = high < 1 ? `${num(high * 100, high < 0.1 ? 1 : 0)}\u00a0cm` : `${num(high, 1)}\u00a0m`;
      say(changeLine, `${tr(CHANGE_NAMES[state.change])}: ${how(state.change)}. ${T(`Saves ${kilos(result.saves)} a year, ${num(part, part < 1 ? 1 : 0)}% of this year: a layer of ${size}.`, `Menghemat ${kilos(result.saves)} setahun, ${num(part, part < 1 ? 1 : 0)}% dari tahun ini: lapisan setinggi ${size}.`)}`);
    }
    clearTimeout(speaking);
    speaking = setTimeout(() => cv.canvas.setAttribute('aria-label', [
      T(`A column of coloured gas on a badminton court beside a coconut palm, and a bar for every part of the year. Total ${kilos(all)}.`, `Tiang gas berwarna di atas lapangan bulu tangkis di samping pohon kelapa, dan satu batang untuk setiap bagian dari tahun ini. Seluruhnya ${kilos(all)}.`),
      ...GROUPS.map((g) => `${tr(g.name)} ${kilos(one(kg, g.id))}: ${ITEMS.filter((i) => i.group === g.id && kg[i.id]).map((i) => `${tr(i.name)} ${kilos(kg[i.id])}`).join(', ') || '0'}.`),
      result?.saves ? T(`After the change ${kilos(all - result.saves)}.`, `Setelah diubah ${kilos(all - result.saves)}.`) : '',
      `${T('Chosen bar', 'Batang yang dipilih')}: ${sumLine.textContent}. ${T('Arrow keys up and down choose another one.', 'Tombol panah atas dan bawah memilih batang lain.')}`,
      state.averages ? T(`Average per person in Indonesia and in the world: ${kilos(AVERAGE)}.`, `Rata-rata per orang di Indonesia dan di dunia: ${kilos(AVERAGE)}.`) : '',
    ].join(' ')), 500);
  }

  // ---- The picture
  function piece(ctx, name, x, y, s) {
    const [sx, sy, w, h, ox, oy] = PIECES[name];
    ctx.drawImage(pics.scene, sx, sy, w, h, x - ((ox - sx) * s) / Q, y - ((oy - sy) * s) / Q, (w * s) / Q, (h * s) / Q);
  }
  function shadow(ctx, x, y, rx, ry, a = 0.22) {
    ctx.save();
    ctx.translate(x, y); ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0.4, 0, 0, 1);
    g.addColorStop(0, `rgba(30,45,20,${a})`); g.addColorStop(1, 'rgba(30,45,20,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, 1, 0, 2 * Math.PI); ctx.fill();
    ctx.restore();
  }

  function place(W, H, narrow) {
    const sw = narrow ? Math.round(W * 0.42) : Math.round(W * 0.405), left = narrow ? 38 : 52, base = narrow ? 25 : 42, free = H - base - (narrow ? 44 : 46);
    // Pixels for a metre: all three example years and the average must fit without a change of scale.
    const wide = Math.min((sw - left - 4) / (narrow ? 14.8 : 21.6), free / (UP * height(7500)));
    return { sw, left, wide, free, base, fits: free / (UP * height(1) * wide) };
  }
  /** Highest amount in the scene: what fits at the normal size, or 1.5, 2, 3 … times as much. */
  function topFor(fits) {
    const need = Math.max(total(kg) * 1.02, state.averages ? AVERAGE * 1.1 : 0, 1);
    return fits * ([1, 2, 4].find((k) => fits * k >= need) ?? 8);
  }

  function scene(ctx, W, H, narrow) {
    const { sw, left, wide, base, free, fits } = place(W, H, narrow), s0 = wide, s = (wide * fits) / shown.top;
    const cx = left + 6.7 * s + (narrow ? 8 * Math.min(1, Math.max(0, shown.top / fits - 1)) : 0), gy = H - base, tall = (m) => gy - m * s * UP; // gy: the middle of the court
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, sw, H); ctx.clip();
    const sky = ctx.createLinearGradient(0, 0, 0, gy);
    sky.addColorStop(0, '#86bbe2'); sky.addColorStop(1, '#e6f2f6');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, sw, H);
    const far = gy - 19 * wide * BACK;
    ctx.fillStyle = '#9dbf9f'; // trees far away
    ctx.beginPath(); ctx.moveTo(0, far + 2);
    for (let x = 0; x <= sw + 6; x += 6) ctx.lineTo(x, far - 5 - 3 * Math.sin(x * 0.05) - 2 * Math.sin(x * 0.17 + 1));
    ctx.lineTo(sw, far + 2); ctx.closePath(); ctx.fill();
    const grass = ctx.createLinearGradient(0, far, 0, H);
    grass.addColorStop(0, '#b5cf97'); grass.addColorStop(1, '#7fa95e');
    ctx.fillStyle = grass; ctx.fillRect(0, far, sw, H - far);

    const spot = (x, y) => [cx + x * s, gy - y * s * BACK];
    if (pics.scene) {
      const room = (sw - cx) / s0, [px, py] = spot(narrow ? 7.9 : 10, 13), [hx, hy] = spot(13.2, 8); // room: metres to the right edge
      shadow(ctx, px + 0.6 * s, py, 1.6 * s, 0.4 * s);
      piece(ctx, 'palm', px, py, s);
      if (room > 17.6) { shadow(ctx, hx + 0.6 * s, hy + 0.4 * s, 6.2 * s, 1.5 * s, 0.34); piece(ctx, 'house', hx, hy, s); }
      piece(ctx, 'court', cx, gy, s);
    } else {
      ctx.fillStyle = '#8d9c92'; ctx.fillRect(cx - 7.8 * s, gy - 4.1 * s * BACK, 15.6 * s, 8.2 * s * BACK);
      ctx.fillStyle = '#38896a'; ctx.fillRect(cx - 6.7 * s, gy - 3.05 * s * BACK, 13.4 * s, 6.1 * s * BACK);
    }

    // the scale
    const step = [1000, 2000, 5000, 10000].find((k) => k * height(1) * s * UP > (narrow ? 34 : 40)) ?? 20000;
    ctx.font = `${narrow ? 10 : 11}px ${FONT}`; ctx.textAlign = 'right';
    const front = 3.05 * s * BACK, x0 = cx - 6.7 * s, x1 = cx + 6.7 * s;
    for (let k = 0; tall(height(k)) + front > (narrow ? 38 : 44); k += step) {
      const y = tall(height(k)) + front;
      ctx.strokeStyle = 'rgba(35,39,46,0.55)'; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(x0 - 5, y); ctx.lineTo(x0, y); ctx.stroke();
      ctx.fillStyle = INK;
      ctx.fillText(num(k, 0), x0 - 7, y + 3.5);
    }

    // the gas: one layer for each group, each as high as its share
    const labels = [];
    let from = 0;
    const slab = (a, b, rgb, alpha) => {
      const yb = tall(height(b)), ya = tall(height(a)), face = ctx.createLinearGradient(x0, 0, x1, 0);
      face.addColorStop(0, css(rgb, alpha + 0.12)); face.addColorStop(0.35, css(rgb, alpha - 0.06)); face.addColorStop(1, css(rgb, alpha + 0.06));
      ctx.fillStyle = face; ctx.fillRect(x0, yb + front, x1 - x0, ya - yb);
      ctx.strokeStyle = css(rgb, 0.95); ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, yb + front, x1 - x0 - 1, ya - yb);
    };
    for (const g of GROUPS) {
      const amount = ITEMS.reduce((n, i) => n + (i.group === g.id ? shown[i.id] : 0), 0);
      if (amount > 0.5) {
        slab(from, from + amount, g.color, 0.62);
        labels.push({ g, y: (tall(height(from)) + tall(height(from + amount))) / 2 + front, h: height(amount) * s * UP });
      }
      from += amount;
    }

    // what the change takes away, on top
    if (shown.ghost > 0.3) {
      const y1 = tall(height(from)) + front, y0 = tall(height(from + shown.ghost)) + front;
      ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
      hatch(ctx, x0, y0, x1 - x0, y1 - y0);
      ctx.setLineDash([4, 3]); ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.strokeRect(x0 + 0.6, y0, x1 - x0 - 1.2, Math.max(0.5, y1 - y0)); ctx.setLineDash([]);
      if (result?.saves) tag(ctx, `−${kilos(result.saves)}`, cx, y0 - 2 * front - 6, narrow ? 12 : 13, sw);
    }
    // The top of the block goes back at the camera's angle. It is pale, so that the front edge is read on the scale.
    if (from + shown.ghost > 0.5) {
      const y = tall(height(from + shown.ghost)) - front;
      ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(x0, y, x1 - x0, 2 * front);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1; ctx.strokeRect(x0 + 0.5, y, x1 - x0 - 1, 2 * front);
    }
    if (from > 0.5) { ctx.fillStyle = INK; ctx.fillRect(x0 - 5, tall(height(from)) + front - 1, x1 - x0 + 5, 2); }
    for (const l of labels) {
      const size = narrow ? 11 : 13;
      if (l.h < size + 2) continue;
      ctx.textAlign = 'center'; ctx.font = `600 ${size}px ${FONT}`;
      const text = `${tr(l.g.name)} ${num(groupTotal(result?.after ?? kg, l.g.id), 0)}`;
      ctx.strokeStyle = 'rgba(20,24,30,0.55)'; ctx.lineWidth = 2.6; ctx.lineJoin = 'round';
      if (ctx.measureText(text).width > x1 - x0 - 4) continue;
      ctx.strokeText(text, cx, l.y + size * 0.36); ctx.fillStyle = '#fff'; ctx.fillText(text, cx, l.y + size * 0.36);
    }
    if (pics.scene) {
      const [kx, ky] = spot(narrow ? 7.6 : 8.7, -2.6), k = s / 64;
      shadow(ctx, kx + 0.15 * s, ky, 0.5 * s, 0.16 * s, 0.4);
      ctx.drawImage(pics.scene, KID.x, KID.y, KID.w, KID.h, kx - (KID.w * k) / 2, ky - (KID.h - 2) * k, KID.w * k, KID.h * k);
    }

    if (state.averages) {
      const y = tall(height(AVERAGE)) + front;
      if (y > 20) {
        ctx.setLineDash([7, 4]); ctx.strokeStyle = '#9b1c1c'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x0 - 4, y); ctx.lineTo(sw, y); ctx.stroke(); ctx.setLineDash([]);
        const size = narrow ? 10.5 : 12, step = size + 3, lines = [T('Average person,', 'Rata-rata orang,'), T('Indonesia, world', 'Indonesia, dunia')];
        ctx.textAlign = 'right'; ctx.font = `600 ${size}px ${FONT}`;
        const w = Math.max(...lines.map((text) => ctx.measureText(text).width));
        const over = y - 2 * step - 7 > (narrow ? 38 : 36) ? y - 2 * step - 11 : y; // above the line, where the column does not reach, if there is room
        ctx.fillStyle = 'rgba(255,255,255,0.82)'; ctx.beginPath(); ctx.roundRect(sw - w - 10, over + 4, w + 8, 2 * step + 3, 4); ctx.fill();
        ctx.fillStyle = '#7f1414';
        lines.forEach((text, i) => ctx.fillText(text, sw - 6, over + 4 + step * (i + 1) - 1));
      }
    }
    ctx.restore();
    // heading
    ctx.textAlign = 'left'; ctx.fillStyle = INK;
    ctx.font = `700 ${narrow ? 15 : 20}px ${FONT}`;
    ctx.fillText(`${kilos(total(result?.after ?? kg))}`, narrow ? 8 : 14, narrow ? 19 : 27);
    if (!narrow) { const w = ctx.measureText(kilos(total(result?.after ?? kg))).width; ctx.font = `13px ${FONT}`; ctx.fillText(result?.saves ? T('CO₂e after the change', 'CO₂e setelah diubah') : T('CO₂e in one year', 'CO₂e dalam setahun'), 14 + w + 8, 27); } else { ctx.font = `10.5px ${FONT}`; ctx.fillText(result?.saves ? T('CO₂e after the change', 'CO₂e setelah diubah') : T('CO₂e in a year', 'CO₂e setahun'), 8, 33); }
    return sw;
  }
  function hatch(ctx, x, y, w, h) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = 'rgba(35,39,46,0.5)'; ctx.lineWidth = 1;
    ctx.beginPath();
    for (let k = x - h; k < x + w; k += 6) { ctx.moveTo(k, y + h); ctx.lineTo(k + h, y); }
    ctx.stroke();
    ctx.restore();
  }
  function tag(ctx, text, x, y, size, max) {
    ctx.font = `700 ${size}px ${FONT}`; ctx.textAlign = 'center';
    const w = ctx.measureText(text).width / 2 + 5, at = Math.min(Math.max(x, w + 2), max - w - 2);
    ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.beginPath(); ctx.roundRect(at - w, y - size - 1, 2 * w, size + 6, 4); ctx.fill();
    ctx.fillStyle = '#14532d'; ctx.fillText(text, at, y);
  }

  function rows(ctx, x, W, H, narrow) {
    ctx.fillStyle = '#fbfaf6'; ctx.fillRect(x, 0, W - x, H);
    ctx.fillStyle = 'rgba(35,39,46,0.25)'; ctx.fillRect(x, 0, 1, H);
    const head = narrow ? 24 : 30, rowH = (H - head - 6) / ITEMS.length, icon = Math.min(rowH - 3, narrow ? 24 : 34);
    const tx = x + 10 + icon + 6, bx = narrow ? tx : tx + Math.min(150, (W - x) * 0.31), numW = narrow ? 0 : 62, bw = W - (narrow ? 10 : 14) - numW - bx;
    const most = Math.max(...ITEMS.map((i) => shown[i.id])), end = [500, 1000, 2500, 5000].find((k) => most <= k) ?? 10000;
    // the scale of the bars
    ctx.font = `${narrow ? 10 : 11}px ${FONT}`; ctx.fillStyle = SOFT;
    for (let k = 0; k <= 2; k++) {
      const gx = bx + (bw * k) / 2;
      ctx.fillStyle = 'rgba(35,39,46,0.14)'; ctx.fillRect(gx - 0.5, head - 4, 1, H - head);
      ctx.fillStyle = SOFT; ctx.textAlign = k === 0 ? 'left' : k === 1 ? 'center' : 'right';
      ctx.fillText(k === 2 ? `${num(end, 0)} kg` : num((end * k) / 2, 0), gx + (k === 2 && !narrow ? numW * 0.4 : 0), head - 9);
    }
    ITEMS.forEach((it, i) => {
      const y = head + i * rowH, g = GROUPS.find((o) => o.id === it.group), mid = y + rowH / 2, now = shown[it.id], after = result?.after?.[it.id] ?? kg[it.id];
      if (it.id === state.last) { ctx.fillStyle = 'rgba(35,39,46,0.07)'; ctx.fillRect(x + 1, y, W - x, rowH); }
      ctx.fillStyle = css(g.color); ctx.fillRect(x + 1, y + 0.5, narrow ? 4 : 5, rowH - 1);
      if (pics.things) { // the shadow gives white things an edge on the pale ground
        const q = 100;
        ctx.save(); ctx.shadowColor = 'rgba(20,24,30,0.75)'; ctx.shadowBlur = 2.5 * (cv.canvas.width / W);
        ctx.drawImage(pics.things, (it.pic % 7) * q, Math.floor(it.pic / 7) * q, q, q, x + 9, mid - icon / 2, icon, icon);
        ctx.restore();
      }
      ctx.textAlign = 'left'; ctx.fillStyle = INK; ctx.font = `600 ${narrow ? 11 : 13}px ${FONT}`;
      const barY = narrow ? y + rowH - 10 : mid - 7, barH = narrow ? 7 : 14, len = (k) => (bw * k) / end;
      ctx.fillText(tr(it.name), tx, narrow ? y + 13 : mid + 4.5);
      ctx.fillStyle = css(g.color); if (now > 0.4) ctx.fillRect(bx, barY, Math.max(1, len(now)), barH);
      if (result?.after && after !== kg[it.id]) { // less: the part that goes away; more: the part that comes
        const a = Math.min(after, kg[it.id]), b = Math.max(after, kg[it.id]), wide = Math.max(2, len(b - a));
        ctx.fillStyle = '#fff'; ctx.fillRect(bx + len(a), barY, wide, barH);
        if (after < kg[it.id]) hatch(ctx, bx + len(a), barY, wide, barH); else { ctx.fillStyle = css(g.color, 0.45); ctx.fillRect(bx + len(a), barY, wide, barH); }
        ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.strokeRect(bx + len(a), barY + 0.5, wide, barH - 1);
      }
      ctx.textAlign = 'right'; ctx.fillStyle = INK; ctx.font = `${narrow ? 11 : 13}px ${FONT}`;
      ctx.fillText(kilos(after), W - (narrow ? 13 : 12), narrow ? y + 13 : mid + 4.5);
    });
  }

  function draw() {
    const { ctx, width: W, height: H } = cv, narrow = W < 600;
    ctx.clearRect(0, 0, W, H);
    const x = scene(ctx, W, H, narrow);
    rows(ctx, x, W, H, narrow);
    ctx.textAlign = 'left';
  }

  // ---- Controls
  const everyDay = (u) => (n) => `${num(n)} ${u} ${T('a day', 'sehari')}`, weekly = (n) => T(`${num(n)} × a week`, `${num(n)} × seminggu`);
  const SLIDERS = [
    ['motorbike', 'travel', { en: 'Motorbike', id: 'Sepeda motor' }, 0, 60, 1, everyDay('km')],
    ['car', 'travel', { en: 'Car', id: 'Mobil' }, 0, 60, 1, everyDay('km')],
    ['bus', 'travel', { en: 'Bus', id: 'Bus' }, 0, 60, 1, everyDay('km')],
    ['plane', 'travel', { en: 'Plane', id: 'Pesawat' }, 0, 30000, 500, (n) => `${num(n)} km ${T('a year', 'setahun')}`, 'flights-km-yr'],
    ['power', 'home', { en: 'Electricity of the home', id: 'Listrik serumah' }, 0, 1000, 10, (n) => `${num(n)} kWh ${T('a month', 'sebulan')}`, 'electricity'],
    ['gas', 'home', { en: 'Gas cylinders of 3 kg', id: 'Tabung elpiji 3 kg' }, 0, 8, 0.5, (n) => `${num(n)} ${T('a month', 'sebulan')}`],
    ['people', 'home', { en: 'People who share the home', id: 'Penghuni rumah' }, 1, 8, 1, (n) => `${num(n)}${T('', ' orang')}`],
    ['rice', 'food', { en: 'Rice, uncooked', id: 'Beras' }, 0, 500, 25, everyDay('g')],
    ['beef', 'food', { en: 'Beef, 100 g', id: 'Daging sapi, 100 g' }, 0, 14, 0.5, weekly],
    ['chicken', 'food', { en: 'Chicken, 100 g', id: 'Daging ayam, 100 g' }, 0, 14, 0.5, weekly],
    ['milk', 'food', { en: 'Milk, one glass', id: 'Susu, satu gelas' }, 0, 28, 1, weekly],
    ['tempe', 'food', { en: 'Tofu or tempe, 100 g', id: 'Tahu atau tempe, 100 g' }, 0, 21, 1, weekly],
    ['clothes', 'things', { en: 'New clothes', id: 'Baju baru' }, 0, 60, 1, (n) => `${num(n)} ${T('a year', 'setahun')}`],
    ['phone', 'things', { en: 'One phone lasts', id: 'Satu ponsel dipakai' }, 1, 8, 1, (n) => `${num(n)} ${T(n === 1 ? 'year' : 'years', 'tahun')}`],
    ['video', 'things', { en: 'Video from the internet', id: 'Video dari internet' }, 0, 10, 0.5, (n) => `${num(n)} ${T(n === 1 ? 'hour a day' : 'hours a day', 'jam sehari')}`],
  ];
  const sliders = {};
  const changeSelect = select({
    label: { en: 'Try a change', id: 'Coba satu perubahan' }, key: 'change', value: 'none',
    options: [{ value: 'none', label: { en: 'no change', id: 'tidak ada perubahan' } }, ...CHANGES.map((id) => ({ value: id, label: CHANGE_NAMES[id] }))],
    onChange: (id) => { state.change = id; if (CHANGED[id]) pick(CHANGED[id]); update(); },
  });
  ctrlPanel.appendChild(changeSelect.el);
  const tabs = document.createElement('div');
  tabs.setAttribute('role', 'group');
  tabs.setAttribute('aria-label', T('Part of the year', 'Bagian dari tahun ini'));
  tabs.style.cssText = 'display:flex;flex-wrap:wrap;gap:5px';
  const tabButtons = GROUPS.map((g) => {
    const b = button({ label: g.name, onClick: () => showGroup(g.id) }).el;
    b.style.cssText = `padding:8px 4px;flex:1 1 auto;justify-content:center;font-size:13px;border-bottom:4px solid ${css(g.color)}`;
    tabs.appendChild(b);
    return b;
  });
  ctrlPanel.appendChild(tabs);
  for (const [id, group, label, min, max, step, format, key] of SLIDERS) {
    sliders[id] = slider({
      label, key: key ?? id, min, max, step, value: v[id], format,
      onInput: (n) => { v[id] = n; state.last = id === 'people' ? 'power' : id; showGroup(group); update(); },
    });
    sliders[id].el.dataset.group = group;
    sliders[id].el.addEventListener('focusin', () => pick(id === 'people' ? 'power' : id));
    ctrlPanel.appendChild(sliders[id].el);
  }
  /** Shows the sum of one bar, and the sliders of its part of the year. */
  function pick(id) {
    if (state.last === id) return;
    state.last = id;
    showGroup(ITEMS.find((i) => i.id === id).group);
    write();
    dirty = true;
  }
  function showGroup(id) {
    state.group = id;
    GROUPS.forEach((g, i) => {
      const on = g.id === id;
      tabButtons[i].setAttribute('aria-pressed', String(on));
      tabButtons[i].style.background = on ? css(g.color, 0.22) : '';
      tabButtons[i].style.fontWeight = on ? '700' : '';
    });
    for (const s of Object.values(sliders)) s.el.style.display = s.el.dataset.group === id ? '' : 'none';
  }

  const yearSelect = select({
    label: { en: 'Example year (made up)', id: 'Contoh setahun (rekaan)' }, key: 'year', value: 'moto',
    options: ['moto', 'car', 'foot', 'own'].map((value) => ({ value, label: YEAR_NAMES[value] })),
    onChange: (id) => { if (YEARS[id]) setYear(YEARS[id]); else if (which() !== 'own') setYear({ ...Object.fromEntries(Object.keys(v).map((k) => [k, 0])), people: v.people, phone: v.phone }, 'motorbike'); }, // own numbers start with empty bars
  });
  const averages = toggle({ label: { en: 'Show the average person', id: 'Tampilkan rata-rata per orang' }, key: 'averages', value: false, onChange: (on) => { state.averages = on; update(); } });
  const again = button({ label: { en: 'Start again', id: 'Mulai lagi' }, onClick: () => { changeSelect.value = state.change = 'none'; averages.value = state.averages = false; setYear(YEARS.moto, 'motorbike'); } });
  ctrlPanel.append(yearSelect.el, row(averages, again));

  const note = document.createElement('p');
  note.style.cssText = 'margin:0;color:var(--color-muted);font-size:var(--type-xs);line-height:1.5';
  note.textContent = T(
    'CO₂e counts all greenhouse gases as if they were CO₂. The real gas is invisible and mixes with all the air; here it has colours and stands on one place. Factors are averages from the sources in Learn; real ones differ.',
    'CO₂e menghitung semua gas rumah kaca seolah-olah CO₂. Gas aslinya tidak terlihat dan bercampur dengan seluruh udara; di sini gas diberi warna dan ditumpuk di satu tempat. Faktornya rata-rata dari sumber di bagian Belajar; di dunia nyata bisa berbeda.');
  ctrlPanel.appendChild(note);

  function setYear(numbers, first = CHANGED[state.change]) {
    Object.assign(v, numbers);
    for (const k of Object.keys(sliders)) sliders[k].value = v[k];
    state.last = first ?? ITEMS.find((i) => i.kg(v) > 0).id; // the first bar that there is
    showGroup(ITEMS.find((i) => i.id === state.last).group);
    update();
  }
  const which = () => Object.keys(YEARS).find((id) => Object.keys(v).every((k) => v[k] === YEARS[id][k])) ?? 'own';
  function update() {
    kg = year(v);
    result = state.change === 'none' ? null : change(state.change, v);
    yearSelect.value = which();
    write();
    dirty = true;
  }

  // Links from the first version of this sim, which counted in kilograms and kilowatt-hours a year.
  for (const [key, id, k] of [['car-driving-km-yr', 'car', 1 / 365], ['electricity-kwh-yr', 'power', 1 / 12], ['heating-therms-yr', 'gas', 5.3 / 12 / FACTOR.cylinder], ['beef-kg-yr', 'beef', 1 / 5.2], ['pork-poultry-kg-yr', 'chicken', 1 / 5.2], ['dairy-kg-yr', 'milk', 1 / 10.4], ['vegetables-grains-kg-yr', 'rice', 1000 / 365]]) {
    registerParam(key, { get: () => 0, set: (n) => { if (Number.isFinite(Number(n))) sliders[id].apply(Number(n) * k); }, initial: 0 });
  }

  const lab = labPanel({
    title: { en: 'Which change saves how much?', id: 'Perubahan mana menghemat berapa?' },
    filename: 'carbon-footprint-data.csv',
    predict: {
      en: 'Year A is the year of a made-up student who is taken to school on a motorbike and shares a home with three other people. Five changes: the phone charger out of the socket when it is not used; the air conditioner 2 hours less a day; 4 km a day on foot or by bicycle, not by motorbike; one beef meal a week becomes tempe; a tenth less rice, because nothing is thrown away. Put them in order, from the smallest to the largest saving in a year.',
      id: 'Tahun A adalah satu tahun seorang siswa rekaan yang diantar ke sekolah naik motor dan tinggal serumah berempat. Lima perubahan: pengisi daya ponsel dicabut saat tidak dipakai; AC menyala 2 jam lebih sedikit sehari; 4 km sehari berjalan kaki atau bersepeda, bukan naik motor; satu porsi daging sapi seminggu diganti tempe; nasi sepersepuluh lebih sedikit karena tidak ada yang dibuang. Urutkan dari yang paling sedikit sampai yang paling banyak menghemat dalam setahun.',
    },
    procedure: [
      { en: 'Press “Start again”. This is year A. Read the total under the picture.', id: 'Tekan “Mulai lagi”. Ini tahun A. Baca jumlah seluruhnya di bawah gambar.' },
      { en: 'Under “Try a change”, choose “Phone charger out of the socket”. Record.', id: 'Di “Coba satu perubahan”, pilih “Pengisi daya ponsel dicabut”. Catat.' },
      { en: 'Do the same with the other four changes from your prediction. Leave the sliders as they are.', id: 'Lakukan hal yang sama dengan empat perubahan lain dari prediksimu. Jangan ubah penggesernya.' },
      { en: 'Now a change that one student cannot make alone: “Cleaner power stations”. Record.', id: 'Sekarang perubahan yang tidak bisa dilakukan satu siswa sendiri: “Pembangkit listrik lebih bersih”. Catat.' },
      { en: 'Set the example year to B. Record the air conditioner, the beef and the power stations again.', id: 'Atur contoh setahun ke B. Catat lagi AC, daging sapi, dan pembangkit listrik.' },
    ],
    columns: [
      { key: 'year', label: { en: 'Year', id: 'Tahun' }, format: (id) => YEAR_NAMES[id]?.letter ?? (id === 'own' ? T('mine', 'milikku') : id) },
      { key: 'change', label: { en: 'Change', id: 'Perubahan' }, format: (id) => (CHANGE_NAMES[id] ? tr(CHANGE_NAMES[id].short) : id) },
      { key: 'saves', label: { en: 'Saves (kg)', id: 'Hemat (kg)' }, format: (n) => num(n, 0) },
    ],
    graph: false,
    sheetRows: 9,
    conclude: {
      en: 'What makes a change large or small? Use at least three numbers from your table. Why does the same change not always save the same amount in years A and B?',
      id: 'Apa yang membuat suatu perubahan besar atau kecil hematnya? Gunakan paling sedikit tiga angka dari tabelmu. Mengapa perubahan yang sama tidak selalu menghemat sama banyak pada tahun A dan B?',
    },
    source: () => {
      if (!result) throw new Error(T('Choose a change first.', 'Pilih dulu satu perubahan.'));
      if (result.none) throw new Error(NONE[result.none]());
      return { year: which(), change: state.change, saves: result.saves };
    },
  });
  ctrlPanel.appendChild(lab.el);

  showGroup('travel');
  update();

  // ---- A press on a bar, or the arrow keys, show its sum
  const rowAt = (e) => {
    const p = cv.at(e), narrow = cv.width < 600, head = narrow ? 24 : 30, i = Math.floor((p.y - head) / ((cv.height - head - 6) / ITEMS.length));
    return p.x > place(cv.width, cv.height, narrow).sw ? ITEMS[i] : undefined;
  };
  cv.canvas.tabIndex = 0;
  cv.canvas.addEventListener('click', (e) => { const it = rowAt(e); if (it) pick(it.id); });
  cv.canvas.addEventListener('pointermove', (e) => { cv.canvas.style.cursor = rowAt(e) ? 'pointer' : ''; });
  cv.canvas.addEventListener('keydown', (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    pick(ITEMS[(ITEMS.findIndex((i) => i.id === state.last) + step + ITEMS.length) % ITEMS.length].id);
  });

  // ---- The picture follows the numbers
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const animator = loop((dt) => {
    if (cv.resizes !== resizes) { resizes = cv.resizes; shown.top = 0; dirty = true; }
    if (!dirty) return;
    const { fits } = place(cv.width, cv.height, cv.width < 600), target = { ...(result?.after ?? kg), ghost: result?.saves ?? 0, top: topFor(fits) };
    const k = still || !shown.top ? 1 : 1 - Math.exp(-dt * 11);
    let far = false;
    for (const key of Object.keys(target)) {
      const d = target[key] - shown[key];
      if (Math.abs(d) < 0.4) shown[key] = target[key]; else { shown[key] += d * k; if (k < 1) far = true; }
    }
    draw();
    dirty = far;
  });
  animator.start();
  return () => { animator.stop(); clearTimeout(speaking); cv.destroy(); };
}
