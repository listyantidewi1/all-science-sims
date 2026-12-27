import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Kidney, Natural Selection, Fermentation, Biodiversity.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/biology/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/biology/${id}/?autostart=1${args}`);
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

test('the kidney keeps its balance of water, urea and glucose', async () => {
  const { FILTRATE, PEOPLE, STOPS, places, probe, sugar } = await model('nephron-filter');
  for (const id of Object.keys(PEOPLE)) {
    const at = places(id), flows = ['filtrate', 'first', 'bend', 'loop', 'urine'].map((k) => at[k].flow);
    for (let i = 1; i < flows.length; i++) expect(flows[i]).toBeLessThanOrEqual(flows[i - 1]);
    expect(at.filtrate.glucose).toBe(at.blood.glucose); expect(at.filtrate.protein).toBe(0);
    expect(at.urine.flow * at.urine.urea).toBeLessThan(FILTRATE * at.filtrate.urea);
  }
  const day = (id) => places(id).urine.flow * places(id).urine.solutes;
  expect(day('dry')).toBeCloseTo(900, 6); expect(day('wet')).toBeCloseTo(900, 6); expect(places('dry').loop).toEqual(places('wet').loop);
  expect(places('normal').first.flow).toBeCloseTo(63, 6); expect(places('normal').loop.flow).toBeCloseTo(36, 6);
  expect(places('x').loop).toEqual(places('normal').loop); expect(places('x').urine.glucose).toBe(0); expect(places('x').urine.flow).toBe(8);
  expect(sugar(10).grams).toBe(0); expect(sugar(11).grams).toBeCloseTo(3, 0); expect(sugar(16).grams).toBeCloseTo(88, 0); expect(sugar(16).litres).toBeCloseTo(2.9, 1);
  for (let g = 5; g <= 24; g++) expect(sugar(g).grams).toBeGreaterThanOrEqual(sugar(g - 1).grams);
  expect(STOPS.map((s) => probe('normal', s).place)).toEqual(['blood', 'filtrate', 'first', 'bend', 'loop', 'urine']);
});

test('beetles follow the ground only if their young vary', async () => {
  const { at, history } = await model('natural-selection');
  const mean = (g, s) => at({ place: 'sand', size: '200', spread: 'small', repeat: '1', ...s }, g / 40).mean;
  for (const repeat of ['1', '2', '3', '4', '5']) {
    expect(mean(40, { repeat })).toBeLessThan(24); expect(mean(40, { repeat, place: 'lava' })).toBeGreaterThan(80); expect(Math.abs(mean(40, { repeat, place: 'x' }) - 36)).toBeLessThan(2);
    const late = ['none', 'small', 'large'].map((spread) => mean(40, { repeat, spread, place: 'change' }));
    expect(late[0]).toBeLessThan(late[1]); expect(late[1]).toBeLessThan(late[2]);
    for (const size of ['20', '200']) for (const beetles of history({ place: 'sand', size, spread: 'large', repeat })) { expect(beetles.length).toBe(+size); expect(beetles.every((d) => d >= 0 && d <= 100)).toBe(true); }
  }
  const drift = (size) => { const m = ['1', '2', '3', '4', '5'].map((repeat) => mean(40, { place: 'nobody', spread: 'none', size, repeat })); return Math.max(...m) - Math.min(...m); };
  expect(drift('20')).toBeGreaterThan(3 * drift('200'));
  // the tasks beside the sim
  const first = (test) => Array.from({ length: 41 }, (_, g) => g).find(test);
  expect(first((g) => mean(g) < 35)).toBe(5);
  expect(first((g) => { const r = at({ place: 'sand', size: '20', spread: 'none', repeat: '1' }, g / 40); return r.light === r.dark; })).toBe(22);
});

test('sugar sets the amount of gas, temperature the speed', async () => {
  const { FOOD, GAS, left, run } = await model('fermentation');
  const gas = (temp, sugar, minutes) => run({ food: 'yeast', temp, sugar }, minutes / 20).value;
  expect([5, 15, 25, 35, 45, 55].map((t) => Math.round(gas(t, 8, 10)))).toEqual([40, 161, 314, 412, 274, 0]);
  for (const sugar of [0, 1, 2, 4, 8]) expect(gas(35, sugar, 20)).toBeLessThanOrEqual(sugar * GAS + 1e-6);
  expect(gas(35, 1, 20)).toBeCloseTo(GAS, 0); expect(gas(35, 2, 20)).toBeCloseTo(2 * GAS, -1);
  // the exact time law agrees with a step by step calculation
  let s = 4; for (let i = 0; i < 20000; i++) s -= (left(s, 1, 1e-3)) < s ? s - left(s, 1, 1e-3) : 0; expect(s).toBeCloseTo(left(4, 1, 20), 3);
  expect(run({ food: 'juice', temp: 35 }, 1).value / GAS / FOOD.juice.sugar).toBeCloseTo(1, 2);
  const sour = (temp) => { let k = 0; while (k < 1000 && run({ food: 'yoghurt', temp }, k / 1000).value > 4.6) k++; return k / 100; };
  expect(sour(43)).toBeCloseTo(4, 0); expect(sour(37)).toBeGreaterThan(4.5); for (const t of [30, 37, 40, 47, 50]) expect(sour(t)).toBeGreaterThan(sour(43));
  const tempe = (temp, h) => run({ food: 'tempe', temp }, h / 48).value; expect(tempe(30, 38)).toBeCloseTo(90, 0); expect([20, 30, 37, 45].map((t) => Math.round(tempe(t, 36)))).toEqual([11, 87, 97, 13]);
});

test('the counts give the indices, and the path misleads', async () => {
  const { CELLS, order, simpson, survey } = await model('biodiversity-index');
  const look = (place, squares, way = 'lot', repeat = '1') => survey({ place, squares, way, repeat });
  for (const place of ['forest', 'palms', 'x']) for (const way of ['lot', 'path']) for (const repeat of ['1', '3', '5']) {
    expect([...new Set(order(way, repeat))].length).toBe(CELLS);
    for (const squares of [0, 1, 7, 60]) { const r = look(place, squares, way, repeat), all = r.list.flatMap(([id, n]) => Array(n).fill(id)); let same = 0; all.forEach((a, i) => all.forEach((b, j) => { if (i !== j && a === b) same++; })); expect(r.N).toBe(all.length); expect(r.pairs).toBe(same); expect(r.S).toBe(r.list.length); }
    expect(look(place, 60, way, repeat).N).toBe(360);
  }
  expect(simpson(look('forest', 60))).toBeCloseTo(0.877, 3); expect(simpson(look('forest', 10))).toBeCloseTo(0.865, 3); expect(simpson(look('forest', 10, 'path'))).toBeCloseTo(0.581, 3);
  expect(simpson(look('x', 60))).toBeCloseTo(0.375, 3); expect(simpson(look('palms', 20))).toBeCloseTo(0.312, 3);
  expect(look('forest', 60).S).toBe(9); expect(look('x', 60).S).toBe(8); expect(look('x', 24).S).toBeLessThan(8); expect(look('x', 25).S).toBe(8);
  expect(['1', '2', '3', '4', '5'].map((r) => look('forest', 1, 'lot', r).S)).toEqual([4, 2, 3, 4, 3]);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`patient X loses water in the duct only (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'nephron-filter', '&person=x'), way = T('Way of the fluid', 'Perjalanan cairan');
    await lab.set(way, 76); expect((await lab.row()).slice(3, 10)).toEqual(expect.arrayContaining(['36', '110']));
    await lab.set(way, 100); expect((await lab.row()).slice(3, 10)).toEqual(expect.arrayContaining([lab.n('8.0'), '0', '113'])); await lab.clean();
    await lab.pick(T('Look at', 'Amati'), 'sugar'); await lab.set(T('Glucose in the blood (mmol/L)', 'Glukosa dalam darah (mmol/L)'), 16);
    expect(await lab.row()).toEqual(expect.arrayContaining(['16', lab.n('2.9'), '88'])); await lab.clean();
  });

  test(`the light beetles do not turn dark without variation (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'natural-selection', '&place=change&spread=none'), film = T('Generations 0 to 40', 'Generasi 0 sampai 40'), young = T('Young beetles are', 'Anak kumbang');
    await lab.set(film, 50); expect((await lab.row()).slice(3, 7)).toEqual(['200', '1', '20', lab.n('24.7')]);
    await lab.set(film, 100); expect((await lab.row()).slice(3, 7)).toEqual(['200', '1', '40', lab.n('25.8')]);
    await lab.pick(young, 'large'); expect((await lab.row()).slice(3, 7)).toEqual(['200', '1', '40', lab.n('84.9')]); await lab.clean();
  });

  test(`the gas shows how much sugar the juice holds (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'fermentation'), time = T('Time', 'Waktu'), warm = T('Temperature (°C)', 'Suhu (°C)'), what = T('Experiment', 'Percobaan');
    await lab.set(warm, 35); await lab.set(time, 100); await lab.set(T('Sugar in the water (g)', 'Gula dalam air (g)'), 1); expect(await lab.row()).toEqual(expect.arrayContaining(['35', lab.n('1.0'), '270']));
    await lab.pick(what, 'juice'); await lab.set(warm, 35); await lab.set(time, 100); expect(await lab.row()).toContain('647');
    await lab.pick(what, 'yoghurt'); await lab.set(warm, 43); await lab.set(time, 40); expect(await lab.row()).toContain(lab.n('4.6'));
    await lab.pick(what, 'tempe'); await lab.set(warm, 45); await lab.set(time, 75); expect(await lab.row()).toContain('13'); await lab.clean();
  });

  test(`the replanted hill has many species and little diversity (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'biodiversity-index', '&place=x'), squares = T('Squares of 1 m² counted', 'Petak 1 m² yang dihitung');
    await lab.set(squares, 60); expect((await lab.row()).slice(3, 8)).toEqual(['60', '360', '8', '80778', lab.n('0.86')]);
    await lab.pick(T('Plot', 'Lahan'), 'forest'); await lab.pick(T('The squares are', 'Petaknya'), 'path'); await lab.set(squares, 10); expect((await lab.row()).slice(3, 8)).toEqual(['10', '60', '3', '1484', lab.n('0.95')]);
    await lab.set(squares, 0); await lab.clean();
  });
}
