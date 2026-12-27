import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Breathing and Lungs, Double Circulation, River Health, Dichotomous Key.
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
    press: (name) => controls.getByRole('button', { name, exact: true }).click(),
    record: () => page.locator('.lab-record').first().evaluate((el) => el.click()),
    cells: () => rows.last().locator('td').allTextContents(),
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('a larger space lowers the pressure, and the air per minute is rate times breath', async () => {
  const { pull, breathe, exchange, PEOPLE, SECONDS, LEFT } = await model('breathing-lungs');
  expect(pull({ sheet: 25, tube: 'open' }).entered).toBeCloseTo(125, 6); expect(pull({ sheet: 40, tube: 'open' }).pressure).toBeCloseTo(0, 9);
  expect(pull({ sheet: 20, tube: 'closed' }).entered).toBe(0); expect(pull({ sheet: 20, tube: 'closed' }).pressure).toBeCloseTo(-48.2, 1); expect(pull({ sheet: 40, tube: 'closed' }).pressure).toBeCloseTo(-92.1, 1);
  for (const [id, { rate, tidal }] of Object.entries(PEOPLE)) {
    const film = Array.from({ length: SECONDS * 100 + 1 }, (_, i) => breathe(id, i / 100)), v = film.map((p) => p.volume);
    expect(Math.min(...v)).toBeCloseTo(LEFT, 0); expect(Math.max(...v)).toBeCloseTo(LEFT + tidal, 0);
    expect(v.filter((x, i) => i && i < v.length - 1 && x > v[i - 1] && x >= v[i + 1]).length).toBeGreaterThanOrEqual(Math.floor(rate / 2));
    for (let i = 1; i < film.length; i++) if (Math.abs(v[i] - v[i - 1]) > 0.5 && Math.sign(v[i] - v[i - 1]) !== -Math.sign(film[i].pressure + film[i - 1].pressure)) throw new Error(`${id} ${i}`);
  }
  expect(PEOPLE.x.rate * PEOPLE.x.tidal).toBe(PEOPLE.rest.rate * PEOPLE.rest.tidal);
  expect(exchange(1).oxygen - exchange(0).oxygen).toBeCloseTo(50, 0); expect(exchange(0).carbon - exchange(1).carbon).toBeCloseTo(40, 0); expect(exchange(0.25).oxygen).toBeCloseTo(195, 0);
});

test('both loops carry the same flow, except with a hole between the ventricles', async () => {
  const { probe, locate, PLACES } = await model('double-circulation');
  const all = (person, doing = 'rest') => { const at = {}; for (let i = 0; i <= 1000; i++) { const r = probe({ person, doing }, i / 1000); at[r.place] = r; } return at; };
  for (const [person, doing] of [['healthy', 'rest'], ['healthy', 'run'], ['narrow'], ['blocked']]) { const at = all(person, doing); expect(Object.keys(at)).toEqual(PLACES); expect(at.pa.flow).toBeCloseTo(at.aorta.flow, 9); expect(at.ra.oxygen).toBeCloseTo(at.rv.oxygen, 9); expect(at.la.oxygen).toBeCloseTo(at.aorta.oxygen, 9); }
  const rest = all('healthy'), run = all('healthy', 'run'), blocked = all('blocked'), x = all('x');
  expect(1000 * rest.aorta.flow / rest.aorta.pulse).toBeCloseTo(70, 0); expect(1000 * run.aorta.flow / run.aorta.pulse).toBeCloseTo(110, 0); expect(1000 * blocked.aorta.flow / blocked.aorta.pulse).toBeCloseTo(40, 0);
  expect(all('narrow').aorta.flow).toBeCloseTo(rest.aorta.flow, 9); expect(x.ra.oxygen).toBeCloseTo(75, 0); expect(x.rv.oxygen).toBeCloseTo(85, 0);
  // oxygen balance of patient X: what crosses the hole raises the load of the right ventricle
  const { flow } = x.pa, body = x.veins.flow; expect((body * x.ra.oxygen + (flow - body) * x.la.oxygen) / flow).toBeCloseTo(x.rv.oxygen, 0);
  expect(locate(0).place).toBe('veins');
});

test('sewage makes an oxygen sag, poison spares the oxygen', async () => {
  const { flow, sample } = await model('river-health');
  const s = { river: 'own', sewage: 0, fert: 0, factory: 0, treat: 'off', km: 10 }, at = (km, more) => sample({ ...s, ...more, km });
  const low = flow({ ...s, sewage: 100 }).reduce((a, b) => (b.DO < a.DO ? b : a)); expect(low.km).toBeGreaterThan(55); expect(low.km).toBeLessThan(65); expect(low.DO).toBeCloseTo(2.1, 1);
  const deepest = (sewage) => Math.min(...flow({ ...s, sewage }).map((p) => p.DO)); expect(deepest(40)).toBeGreaterThan(5); expect(deepest(50)).toBeLessThan(5);
  expect(at(61, { factory: 100 }).DO).toBeCloseTo(at(61, {}).DO, 2); expect(at(61, { factory: 100 }).fish).toBe(0); expect(at(59, { factory: 100 }).fish).toBe(at(59, {}).fish);
  expect(at(100, { fert: 100, treat: 'on' }).DO).toBeCloseTo(at(100, { fert: 100 }).DO, 9); expect(at(100, { fert: 100 }).DO).toBeCloseTo(3.5, 1);
  const x = Array.from({ length: 101 }, (_, km) => at(km, { river: 'x' }).stonefly); expect(x.findIndex((n) => n === 0)).toBe(73);
  for (const sewage of [0, 50, 100]) for (const fert of [0, 100]) for (const factory of [0, 100]) for (const treat of ['on', 'off']) for (const p of flow({ ...s, sewage, fert, factory, treat })) if (!(p.DO >= 0 && p.DO <= 8.1)) throw new Error(JSON.stringify({ sewage, fert, factory, treat, ...p }));
});

test('the key names its twelve, and every complete key has eleven questions', async () => {
  const { KEY, NUMBERS, ORG, QUESTIONS, has, start, split, groups, measure } = await model('dichotomous-key');
  const walk = (id) => { let node = KEY, n = 0; while (typeof node !== 'string') { node = has(ORG(id), node.q) ? node.yes : node.no; n++; } return [node, n]; };
  for (const id of NUMBERS.slice(0, 12)) expect(walk(id)[0]).toBe(id);
  expect(['cat', 'shark', 'mushroom', 'butterfly'].map((id) => walk(id)[1])).toEqual([5, 6, 2, 4]); expect(walk('bat')).toEqual(['cat', 5]);
  for (const first of QUESTIONS) for (const order of [QUESTIONS, [...QUESTIONS].reverse()]) {
    const tree = start(); split(groups(tree)[0], first.key);
    for (let open; (open = groups(tree).find((g) => g.ids.length > 1));) if (!order.some((q) => split(open, q.key))) throw new Error(`stuck: ${open.ids}`);
    const m = measure(tree); expect(m.complete).toBe(true); expect(m.questions).toBe(11); expect(m.longest).toBeGreaterThanOrEqual(4);
  }
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`the closed jar shows a lower pressure and no air (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'breathing-lungs'), sheet = T('Rubber sheet pulled down (mm)', 'Lembar karet ditarik ke bawah (mm)');
    await lab.set(sheet, 40); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([T('jar, open', 'toples, terbuka'), '40 mm', '200']));
    await lab.pick(T('Tube of the jar', 'Pipa toples'), 'closed'); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([T('jar, closed', 'toples, tertutup'), '0', lab.n('−92.1')])); await lab.clean();
    await page.goto(`${home}/biology/breathing-lungs/?autostart=1&part=sac&way=100`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['200', '480'])); await lab.clean();
  });

  test(`the probe shows where the oxygen of patient X jumps (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'double-circulation', '&person=x'), go = (v) => lab.set(T('Way of the drop', 'Perjalanan tetes darah'), v);
    await go(5); await lab.record(); expect((await lab.cells()).join(' ')).toContain('75'); await go(24); await lab.record(); const row = (await lab.cells()).join(' '); expect(row).toContain('85'); expect(row).toContain(lab.n('8.8')); await lab.clean();
  });

  test(`the meter misses the poison, the net does not (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'river-health'), boat = T('Boat at (km)', 'Perahu di (km)');
    await lab.set(T('Poison from the factory', 'Racun dari pabrik'), 100);
    await lab.set(boat, 59); await lab.record(); expect((await lab.cells()).slice(2, 9)).toEqual(['59', lab.n('7.5'), '12', '15', '2', '3', '10']);
    await lab.set(boat, 61); await lab.record(); expect((await lab.cells()).slice(2, 9)).toEqual(['61', lab.n('7.5'), '0', '0', '0', '3', '0']); await lab.clean();
  });

  test(`the key misnames the visitor, and an own key is measured (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'dichotomous-key', '&specimen=x'), [yes, no] = [T('Yes', 'Ya'), T('No', 'Tidak')];
    for (const answer of [yes, yes, no, yes, no]) await lab.press(answer);
    await lab.record(); expect((await lab.cells()).join(' ')).toMatch(T(/cat.*5/i, /kucing.*5/i));
    await lab.pick(T('Part', 'Bagian'), 'build'); await lab.press(T('Split the group', 'Bagi kelompok')); await lab.clean();
  });
}
