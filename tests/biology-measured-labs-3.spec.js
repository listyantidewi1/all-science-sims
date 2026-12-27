import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Enzymes, Nitrogen Cycle, Virus Replication, Membrane Transport.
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

test('the best temperature of an enzyme depends on the time', async () => {
  const { tube, minute } = await model('enzyme-activity');
  const share = (s, minutes) => tube({ enzyme: 'trypsin', temp: 37, pH: 8, before: 'fresh', ...s }, minutes / 10).share;
  const best = (minutes) => Array.from({ length: 101 }, (_, t) => t).reduce((a, t) => (share({ temp: t }, minutes) > share({ temp: a }, minutes) ? t : a), 0);
  expect(best(1)).toBeGreaterThan(best(10)); expect(best(10)).toBeGreaterThan(45); expect(best(10)).toBeLessThan(54);
  for (const [enzyme, pH] of [['pepsin', 2], ['trypsin', 8], ['amylase', 7], ['x', 9.5]]) for (let v = 1; v <= 12; v += 0.5) if (v !== pH) expect(share({ enzyme, pH: v }, 5)).toBeLessThan(share({ enzyme, pH }, 5));
  expect(share({ before: 'ice' }, 5)).toBeCloseTo(share({}, 5), 6); expect(share({ before: 'boiled' }, 5)).toBeLessThan(0.05); expect(share({ enzyme: 'x', pH: 9.5, before: 'hot' }, 5)).toBeGreaterThan(38);
  const made = (food, poison) => minute({ food, poison }).made;
  expect(made(4, 'a')).toBeCloseTo(20, 6); expect(made(4, 'b')).toBeCloseTo(20, 6); expect(made(16, 'a')).toBeCloseTo(50, 6); expect(made(4, 'none')).toBeCloseTo(50, 6);
  expect(made(4000, 'a')).toBeGreaterThan(99); expect(made(4000, 'b')).toBeLessThan(41);
  const left = (minutes) => tube({ enzyme: 'trypsin', temp: 55, pH: 8, before: 'fresh' }, minutes / 10).folded; expect(left(3)).toBeGreaterThan(0.5); expect(left(4)).toBeLessThan(0.5);
});

test('no nitrogen gets lost in the field', async () => {
  const { field, tagged } = await model('nitrogen-cycle');
  const run = (s, f = 1) => field({ field: 'own', fert: 0, beans: 'no', soil: 'airy', ...s }, f);
  const stock = (r) => ['nh4', 'no3', 'plants', 'animals', 'dead'].reduce((a, k) => a + r.pools[k], 0), net = ({ flows: q }) => q.A + q.B + q.C - q.J - q.K - q.L;
  for (const s of [{ fert: 200 }, { fert: 100, beans: 'yes' }, { fert: 300, soil: 'wet' }]) { // what is stored changes by what comes in minus what goes out
    let sum = 0; for (let i = 0; i < 400; i++) sum += (net(run(s, i / 400)) + net(run(s, (i + 1) / 400))) / 2 * 20 / 400;
    expect(Math.abs(stock(run(s)) - stock(run(s, 0)) - sum)).toBeLessThan(5);
  }
  expect([0, 100, 200, 300].map((fert) => Math.round(run({ fert }).flows.L))).toEqual([21, 73, 94, 102]); expect([0, 100, 200, 300].map((fert) => Math.round(run({ fert }).flows.K))).toEqual([2, 30, 78, 133]);
  expect(run({ field: 'x' }).flows.K).toBeCloseTo(run({ fert: 175 }).flows.K, 6);
  const beans = run({ beans: 'yes' }).flows, wet = run({ fert: 200, soil: 'wet' }).flows; expect([beans.L, beans.K, wet.L, wet.K, wet.J].map(Math.round)).toEqual([75, 14, 91, 24, 108]);
  for (const from of ['nh4', 'no3', 'dead', 'plants']) for (const f of [0, 0.1, 0.2, 0.4, 1]) expect(Object.values(tagged(from, f).pools).reduce((a, v) => a + v, 0)).toBeCloseTo(100, 6);
});

test('phages are built before they come out', async () => {
  const { cell, culture } = await model('virus-replication');
  const t4 = (minutes, drug = 'none') => cell({ phage: 't4', drug, uv: 'no' }, minutes / 40);
  expect(t4(10).dna).toBeCloseTo(20, 0); expect(t4(10).inside).toBe(0); expect(t4(25).cells).toBeCloseTo(50, 0); expect(t4(40).free).toBeCloseTo(150, 0);
  for (let m = 1; m <= 40; m++) expect(t4(m).free).toBeGreaterThanOrEqual(t4(m - 1).free - 1);
  expect(t4(40, 'a').dna).toBe(0); expect(t4(40, 'a').cells).toBeGreaterThan(200); expect(Math.round(t4(40, 'b').dna)).toBe(1); expect(t4(40, 'c').dna).toBeCloseTo(200, 0); expect(t4(40, 'c').inside).toBe(0); expect(t4(25, 'd').inside).toBeCloseTo(150, 0); expect(t4(40, 'd').inside).toBeCloseTo(300, 0); expect(t4(40, 'd').free).toBe(0);
  expect(cell({ phage: 'lambda', uv: 'no' }, 1).cells).toBeCloseTo(635, 0); expect(cell({ phage: 'lambda', uv: 'yes' }, 1).free).toBeCloseTo(150, 0); expect(cell({ phage: 'x' }, 1).free).toBeCloseTo(60, 0);
  const clear = (phage, begin) => { for (let m = 0; m <= 180; m++) { const r = culture({ phage, begin }, m / 180); if (r.healthy + r.infected < 1e6) return m; } return Infinity; };
  expect(clear('t4', '100000')).toBeLessThan(clear('t4', '1000') - 20); expect(clear('t4', '1000')).toBeLessThan(clear('x', '1000') - 50);
});

test('only the pump works against the difference', async () => {
  const { ions, uptake } = await model('membrane-transport');
  const go = (goods, outside, energy = 'on', f = 0) => uptake({ goods, outside, energy }, f);
  for (const goods of ['oxygen', 'y']) expect(go(goods, 20).into / go(goods, 10).into).toBeCloseTo(2, 9);
  for (const goods of ['glucose', 'x']) expect(go(goods, 20).into / go(goods, 10).into).toBeLessThan(1.15);
  for (const goods of ['oxygen', 'glucose', 'y']) for (const energy of ['on', 'off']) for (const f of [0.2, 0.6, 1]) expect(go(goods, 5, energy, f).inside).toBeLessThanOrEqual(5);
  expect(go('x', 5, 'on', 1).inside).toBeGreaterThan(30); expect(go('x', 5, 'off', 1).inside).toBe(0);
  for (const cut of ['on', 'back']) { const r = ions(cut, 1); expect(r.naOut / r.atp).toBeCloseTo(3, 6); expect(r.kIn / r.atp).toBeCloseTo(2, 6); expect(r.na).toBeCloseTo(12, 0); }
  expect(ions('off', 1).na).toBeGreaterThan(100); expect(ions('off', 1).k).toBeLessThan(70); expect(ions('off', 1).atp).toBeCloseTo(10, 6);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), film = T('Time', 'Waktu');

  test(`ice slows trypsin and boiling destroys it (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'enzyme-activity'), before = T('Before the test', 'Sebelum percobaan');
    await lab.set(T('Temperature (°C)', 'Suhu (°C)'), 37); await lab.set(T('Time: 10 minutes', 'Waktu: 10 menit'), 50);
    await lab.pick(before, 'ice'); expect(await lab.row()).toContain(lab.n('39.7')); await lab.pick(before, 'boiled'); expect(await lab.row()).toContain(lab.n('0.0'));
    await lab.pick(T('Experiment', 'Percobaan'), 'food'); await lab.set(T('Food (mmol/L)', 'Makanan (mmol/L)'), 40); await lab.pick(T('Added', 'Ditambahkan'), 'b'); expect(await lab.row()).toEqual(expect.arrayContaining(['40', 'B', lab.n('36.4')])); await lab.clean();
  });

  test(`more fertiliser helps the river more than the harvest (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'nitrogen-cycle'), bag = T('Fertiliser (kg of nitrogen per year)', 'Pupuk (kg nitrogen per tahun)');
    await lab.set(film, 100); await lab.set(bag, 100); expect(await lab.row()).toEqual(expect.arrayContaining(['100', '73', '30', '20'])); await lab.set(bag, 200); expect(await lab.row()).toEqual(expect.arrayContaining(['200', '94', '78', '52']));
    await lab.pick(T('Look at', 'Amati'), 'tag'); await lab.pick(T('The marked atoms start in', 'Atom bertanda mulai dari'), 'no3'); await lab.set(film, 20); expect(await lab.row()).toContain('23%'); await lab.clean();
  });

  test(`substance D keeps the phages inside (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'virus-replication');
    await lab.set(film, 60); expect((await lab.row()).slice(3, 8)).toEqual([lab.n('24.0'), '138', '96', '38', '75']);
    await lab.pick(T('Added', 'Ditambahkan'), 'd'); await lab.set(film, 100); expect((await lab.row()).slice(2, 7)).toEqual(['D', lab.n('40.0'), '200', '300', '0']);
    await lab.pick(T('Look at', 'Amati'), 'culture'); await lab.set(film, 70); await lab.row(); await lab.clean();
  });

  test(`the pump moves three and two ions for one ATP (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'membrane-transport');
    await lab.pick(T('Substance', 'Zat'), 'x'); await lab.set(film, 100); expect(await lab.row()).toContain(lab.n('34.0'));
    await lab.pick(T('Experiment', 'Percobaan'), 'ions'); await lab.set(film, 100); expect((await lab.row()).slice(7, 10)).toEqual(['12, 140', '180, 120', '60']); await lab.clean();
  });
}
