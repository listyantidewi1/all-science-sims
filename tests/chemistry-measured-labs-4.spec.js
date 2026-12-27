import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Limiting Reagent, Molarity and Dilution, Titration, Le Chatelier.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/chemistry/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/chemistry/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)');
  return {
    rows,
    n: (s) => (locale === 'id' ? s.replaceAll('.', ',') : s),
    slider: (name) => page.locator('.sim-controls').getByRole('slider', { name, exact: true }),
    set(name, value) { return this.slider(name).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value); },
    record: () => page.locator('.lab-record').first().evaluate((el) => el.click()),
    cells: () => rows.last().locator('td').allTextContents(),
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('no atoms are lost, and one reactant always runs out', async () => {
  const { react, REACTIONS } = await model('limiting-reagent');
  for (const [rxn, r] of Object.entries(REACTIONS)) for (const [na, nb] of [[3, 1], [0.1, 3], [1.2, 1.8]]) for (const part of [0, 0.4, 1]) {
    const q = react({ rxn, na, nb }, part), used = (na - q.left[0]) / r.in[0][1];
    expect((nb - q.left[1]) / r.in[1][1]).toBeCloseTo(used, 9); q.made.forEach((v, i) => expect(v / r.out[i][1]).toBeCloseTo(used, 9));
    expect(Math.min(...q.left)).toBeGreaterThanOrEqual(0); if (part === 1) expect(Math.min(...q.left)).toBeCloseTo(0, 9);
  }
  expect(react({ rxn: 'mgo', na: 2, nb: 2 }, 1).collected).toBeCloseTo(68.5, 1);
});

test('dilution keeps the amount, and a saturated solution takes no more', async () => {
  const { solution } = await model('molarity-dilution');
  const s = { solute: 'cuso4', mass: 8, v: '500', v1: '25', v2: '250', probe: 'diluted' };
  expect(solution(s).stock).toBeCloseTo(0.1002, 4); expect(solution(s).diluted * 250).toBeCloseTo(solution(s).stock * 25, 9);
  const full = solution({ ...s, solute: 'nacl', mass: 50, v: '100' }); expect(full.stock).toBeCloseTo(5.42, 2); expect(full.solid).toBeCloseTo(18.3, 1); expect(full.over).toBe(true);
});

test('the pH curves pass through the values known from textbooks', async () => {
  const { pH, ACIDS } = await model('titration');
  for (const [v, value] of [[0, 1], [25, 7], [25.1, 10.3], [50, 12.52]]) expect(pH('hcl', v)).toBeCloseTo(value, 1);
  for (const [v, value] of [[0, 2.88], [12.5, 4.76], [25, 8.73], [50, 12.52]]) expect(pH('acetic', v)).toBeCloseTo(value, 1);
  expect(pH('x', 15)).toBeCloseTo(3.75, 1);
  for (const acid of Object.keys(ACIDS)) for (let v = 0, last = -1; v <= 50; v += 0.5) { const now = pH(acid, v); if (!(now > last)) throw new Error(`${acid} ${v}`); last = now; }
});

test('every disturbed mixture keeps its atoms and ends in equilibrium', async () => {
  const { shift, constant, REACTIONS, CHANGES } = await model('le-chatelier');
  for (const [rxn, q] of Object.entries(REACTIONS)) for (const change of CHANGES) {
    const r = shift({ rxn, change }, 1), turned = r.now.map((v, i) => (v - r.jump[i]) / q.nu[i]);
    turned.forEach((v) => expect(v).toBeCloseTo(turned[0], 9));
    expect(r.now.reduce((a, v, i) => a * v ** q.nu[i], 1) / constant(q, r.T)).toBeCloseTo(1, 2);
    if (change === 'argon' || change === 'catalyst') r.now.forEach((v, i) => expect(v).toBeCloseTo(r.before[i], 9));
  }
  const gas = (change) => shift({ rxn: 'no2', change }, 1).now[1] * 1000;
  expect(gas('squeeze')).toBeCloseTo(9.54, 1); expect(gas('warm')).toBeGreaterThan(gas('cool')); expect(shift({ rxn: 'haber', change: 'warm' }, 1).now[2]).toBeLessThan(shift({ rxn: 'haber', change: 'cool' }, 1).now[2]);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`a reaction counts when it is over, and X keeps its recipe (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'limiting-reagent', '&progress=40');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${home}/chemistry/limiting-reagent/?autostart=1&progress=100&rxn=mgo&na=2&nb=2&test=weigh`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.00'), lab.n('1.00'), lab.n('2.00'), lab.n('68.5')]));
    await page.goto(`${home}/chemistry/limiting-reagent/?autostart=1&progress=100&rxn=x&na=2&nb=2`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['? A + ? B → P', lab.n('0.67')]));
    await lab.clean();
  });

  test(`X is too strong for the meter until it is diluted (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'molarity-dilution', '&solute=x&v1=10&v2=100');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([T('too strong', 'terlalu pekat')]));
    await page.goto(`${home}/chemistry/molarity-dilution/?autostart=1&solute=x&v1=10&v2=100&probe=diluted`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.0850')])); await lab.clean();
  });

  test(`the meter gives a pH, an indicator only a colour (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'titration', '&acid=acetic&added=12.5');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('12.5'), lab.n('4.76')]));
    await page.goto(`${home}/chemistry/titration/?autostart=1&acid=acetic&added=7.7&tool=orange`); await lab.record();
    const cells = await lab.cells(); expect(cells).toEqual(expect.arrayContaining([lab.n('7.7'), T('yellow', 'kuning')])); expect(cells.join()).not.toContain(lab.n('4.4')); await lab.clean();
  });

  test(`before and after can be recorded, the time between cannot (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'le-chatelier', '&change=squeeze&progress=50');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    for (const [part, values] of [[0, ['6.81', '6.38']], [100, ['15.23', '9.54']]]) { await page.goto(`${home}/chemistry/le-chatelier/?autostart=1&change=squeeze&progress=${part}`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(values.map(lab.n))); }
    await lab.clean();
  });
}
