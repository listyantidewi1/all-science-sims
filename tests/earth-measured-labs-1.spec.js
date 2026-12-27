import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Earthquake Waves, Tides, Air Pressure and Weather, Greenhouse Effect.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/earth-space/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/earth-space/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)'), controls = page.locator('.sim-controls');
  return {
    n: (s) => (locale === 'id' ? s.replaceAll('.', ',') : s),
    set: (name, value) => controls.getByRole('slider', { name, exact: true }).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value),
    pick: (name, value) => controls.getByRole('combobox', { name, exact: true }).selectOption(value),
    async row() { await page.locator('.lab-record').first().evaluate((el) => el.click()); return rows.last().locator('td').allTextContents(); },
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('the time between P and S gives the way to the focus', async () => {
  const { P, S, STATIONS, HIDDEN, quake } = await model('earthquake-waves');
  expect(1 / (1 / S - 1 / P)).toBeCloseTo(8, 1); // km for each second, with the iasp91 speeds of the upper crust
  const near = (x, y, k) => Math.hypot(x - STATIONS[k][0], y - STATIONS[k][1]);
  for (const [name, h] of Object.entries(HIDDEN)) {
    const r = quake({ quake: name, station: 'a', tp: 0, ts: 0 }, 1);
    for (const k of ['a', 'b', 'c']) { const way = 8 * (r.arrivals[k].s - r.arrivals[k].p); expect(Math.abs(way - Math.hypot(near(h.x, h.y, k), h.depth))).toBeLessThan(1); expect(r.arrivals[k].s).toBeLessThan(70); }
    // A search over the whole map finds the place again from the three times alone; only the deep one leaves a large rest.
    let best = [Infinity]; for (let x = 0; x <= 240; x++) for (let y = 0; y <= 160; y++) { const rest = ['a', 'b', 'c'].reduce((t, k) => t + (8 * (r.arrivals[k].s - r.arrivals[k].p) - near(x, y, k)) ** 2, 0); if (rest < best[0]) best = [rest, x, y]; }
    if (h.depth < 20) { expect(Math.hypot(best[1] - h.x, best[2] - h.y)).toBeLessThan(3); expect(best[0]).toBeLessThan(5); } else expect(best[0]).toBeGreaterThan(500);
  }
  for (const [x, y] of [[20, 20], [220, 20], [20, 140], [220, 140]]) for (const k of ['a', 'b', 'c']) expect(quake({ quake: 'own', x, y, depth: 60, station: k, tp: 0, ts: 0 }, 1).at.s).toBeLessThan(70);
});

test('Moon and Sun set the rhythm and the height of the tide', async () => {
  const { MOON, SUN, tide, level } = await model('tides');
  expect([MOON, SUN, SUN / MOON].map((v) => Number(v.toFixed(2)))).toEqual([53.52, 24.58, 0.46]);
  const base = { place: 'ideal', view: 'days', pull: 'both', moon: 'known', far: 100, age: 0 };
  const tops = (change) => { const s = { ...base, ...change }, out = []; for (let t = 0.05; t < 48; t += 0.05) if (level(s, t) > level(s, t - 0.05) && level(s, t) >= level(s, t + 0.05)) out.push(t); return out; };
  const moon = tops({ pull: 'moon' }), sun = tops({ pull: 'sun' });
  for (let i = 1; i < moon.length; i++) expect(Math.abs(moon[i] - moon[i - 1] - 12.42)).toBeLessThan(0.08);
  for (let i = 1; i < sun.length; i++) expect(Math.abs(sun[i] - sun[i - 1] - 12)).toBeLessThan(0.08);
  const range = (change, hours = 24) => { const v = []; for (let t = 0; t <= hours; t += 0.05) v.push(level({ ...base, ...change }, t)); return Math.max(...v) - Math.min(...v); };
  expect([0, 4, 7.5, 11, 15, 22].map((age) => Math.round(range({ age })))).toEqual([78, 54, 31, 65, 78, 30]);
  for (const far of [70, 90, 130]) expect(range({ pull: 'moon', far })).toBeCloseTo(MOON * (100 / far) ** 3, 0);
  expect(range({ pull: 'moon', moon: 'x' })).toBeCloseTo(range({ pull: 'moon', far: 80 }), 6);
  expect(tops({ place: 'siapi' })).toHaveLength(4);
  const high = tops({ place: 'priok' }).filter((t) => level({ ...base, place: 'priok' }, t) > 0); expect(high).toHaveLength(2);
  const days = Array.from({ length: 30 }, (_, age) => range({ place: 'siapi', age })); expect(days.indexOf(Math.max(...days))).toBe(1); expect(Math.min(...days)).toBeLessThan(Math.max(...days) / 2.5);
  for (const place of ['ideal', 'siapi', 'priok']) for (const view of ['days', 'month']) { const r = tide({ ...base, place, view }, 1); expect(Math.max(...r.path.map((p) => Math.abs(p[1])))).toBeLessThan(r.most); }
});

test('the wind balances push, turning and friction', async () => {
  const { HIDDEN, pressure, wind, chart, rising, weather } = await model('air-pressure-weather');
  const s = { part: 'map', high: 10, low: 10, gap: 900, lat: 0, x: 750, y: 500 }, at = (change) => weather({ ...s, ...change });
  expect([1200, 1000, 800, 600].map((gap) => Math.round(at({ gap }).speed))).toEqual([47, 75, 107, 133]);
  expect([0, 15, 30, 60, -30].map((lat) => Math.round(at({ lat }).from))).toEqual([270, 298, 320, 341, 220]);
  for (const lat of [-60, -30, 0, 5, 45]) for (const [x, y] of [[600, 420], [1000, 650], [300, 800]]) {
    const map = chart({ ...s, lat }), w = wind(map, x, y), d = 0.01, slope = [(pressure(map, x + d, y) - pressure(map, x - d, y)) / 20 / d, (pressure(map, x, y + d) - pressure(map, x, y - d)) / 20 / d];
    // Forces per kilogram, each worked out on its own: pressure, rotation of the Earth and friction leave nothing over.
    const u = w.u / 3.6, v = w.v / 3.6, speed = Math.hypot(u, v), f = 2 * 7.292e-5 * Math.sin(lat * Math.PI / 180);
    expect(Math.abs(-slope[0] / 1.2 + f * v - 3e-6 * speed * u)).toBeLessThan(2e-5); expect(Math.abs(-slope[1] / 1.2 - f * u - 3e-6 * speed * v)).toBeLessThan(2e-5);
    expect(u * slope[0] + v * slope[1]).toBeLessThan(0); // always towards lower pressure
  }
  for (const [storm, h] of Object.entries(HIDDEN)) { const r = at({ part: 'hidden', storm, x: h.x, y: h.y }); expect(r.p).toBeCloseTo(1013 - h.deep, 6); expect(r.speed).toBe(0); expect(rising(r.map, h.x, h.y)).toBeGreaterThan(50); }
});

test('a planet settles where infrared to space equals sunlight absorbed', async () => {
  const { planet, flows } = await model('greenhouse');
  const end = (change, f = 1) => planet({ air: 'known', co2: 280, bright: 30, sun: 100, start: 0, ...change }, f);
  expect([140, 280, 560, 1120, 2240].map((co2) => Math.round(end({ co2 }).T))).toEqual([12, 15, 18, 21, 24]);
  expect(end({ air: 'none' }).T).toBeCloseTo((1361 / 4 * 0.7 / 5.670374e-8) ** 0.25 - 273.15, 1);
  expect(end({ air: 'x' }).T).toBeCloseTo(end({ co2: 800 }).T, 6);
  for (const start of [-30, 0, 40]) { const r = end({ start }); expect(Math.abs(r.taken - r.space)).toBeLessThan(0.3); expect(r.T).toBeCloseTo(15, 0); }
  for (const co2 of [140, 700, 2240]) for (const T of [-30, 15, 50]) { const q = flows({ air: 'known', co2, bright: 30, sun: 100 }, T); expect(q.share).toBeLessThan(1); expect(q.up - q.down).toBeCloseTo(q.space, 6); }
  expect([end({ bright: 31 }).T, end({ sun: 101 }).T].map((v) => v.toFixed(1))).toEqual(['14.0', '15.7']);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), time = T('Time', 'Waktu');
  test(`earthquake lab in ${locale}`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'earthquake-waves');
    const p = T('P mark (s)', 'Tanda P (s)'), s = T('S mark (s)', 'Tanda S (s)');
    await set(s, 23.2); await set(p, 13.4); expect((await row()).slice(1, 9)).toEqual([T('own', 'sendiri'), 'A', '0', '78', n('13.4'), n('23.2'), n('9.8'), '–']);
    await set(p, 30); expect((await row()).slice(5, 8)).toEqual([n('30.0'), n('30.0'), n('0.0')]); // S never comes before P
    await pick(T('Earthquake', 'Gempa'), 'one'); await pick(T('Station', 'Stasiun'), 'b'); await set(s, 43); await set(p, 27.8);
    await set(T('Circle around B: radius (km)', 'Lingkaran di sekitar B: jari-jari (km)'), 121); expect((await row()).slice(1, 9)).toEqual(['1', 'B', '?', '?', n('27.8'), n('43.0'), n('15.2'), '121']);
    await clean();
  });

  test(`tides lab in ${locale}`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'tides');
    await pick(T('Pull of', 'Tarikan'), 'moon'); await set(time, 25.9); expect((await row()).slice(1, 7)).toEqual([T('only water', 'hanya air'), T('only the Moon', 'hanya Bulan'), '100', n('0.5'), n('12.4'), n('26.8')]);
    await pick(T('Which Moon?', 'Bulan yang mana?'), 'x'); const x = await row(); expect([x[3], x[6]]).toEqual(['X', n('52.3')]);
    await pick(T('Coast', 'Pantai'), 'siapi'); await set(time, 26.5); const port = await row(); expect(port.slice(1, 4)).toEqual(['Bagansiapiapi', '–', '–']); expect(Number(port[6].replace(',', '.'))).toBeGreaterThan(240);
    await pick(T('Watch for', 'Amati selama'), 'month'); await set(time, 100); expect((await row())[5]).toBe(n('720.0'));
    await clean();
  });

  test(`air pressure lab in ${locale}`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'air-pressure-weather');
    const x = T('Ship: km from the left edge', 'Kapal: km dari tepi kiri'), y = T('Ship: km from the lower edge', 'Kapal: km dari tepi bawah');
    expect((await row()).slice(1, 9)).toEqual(['H +10, L −10', '900', '0', '750', '500', n('1013.0'), '91', T('west (270°)', 'barat (270°)')]);
    await set(T('Latitude (° north; minus = south)', 'Lintang (° utara; minus = selatan)'), 30); expect((await row())[8]).toBe(T('north-west (320°)', 'barat laut (320°)'));
    await pick(T('Map', 'Peta'), 'hidden'); await pick(T('Storm', 'Badai'), 'two'); await set(x, 450); await set(y, 350);
    expect((await row()).slice(1, 9)).toEqual([T('storm 2', 'badai 2'), '–', '?', '450', '350', n('991.0'), '0', '–']);
    await clean();
  });

  test(`greenhouse lab in ${locale}`, async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, locale, 'greenhouse');
    const years = T('Years', 'Tahun'), air = T('Air', 'Udara');
    expect((await row()).slice(1, 8)).toEqual(['280', '30', '100', n('0.0'), n('0.0'), n('238.2'), n('192.3')]);
    await set(years, 100); expect((await row())[5]).toBe(n('15.0'));
    await set(T('Carbon dioxide (ppm)', 'Karbon dioksida (ppm)'), 560); expect((await row())[5]).toBe(n('18.0'));
    await pick(air, 'x'); const x = await row(); expect([x[1], x[5]]).toEqual(['X', n('19.5')]);
    await pick(air, 'none'); expect((await row())[5]).toBe(n('-18.6'));
    await clean();
  });
}
