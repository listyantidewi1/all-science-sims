import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Collision Theory, Radioactive Decay, Stoichiometry, Electrolysis.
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

test('the share of successful collisions follows the Arrhenius rule, and nothing leaves the box', async () => {
  const { collide, run, fraction, BOX } = await model('collision-theory');
  const total = (s) => { let hits = 0, good = 0; for (let trial = 1; trial <= 10; trial++) { const r = collide({ ...s, trial }, 1); hits += r.collisions; good += r.reactions; } return { hits, share: good / hits }; };
  const cold = total({ temp: 300, a: 40, b: 40, Ea: 5 }), hot = total({ temp: 600, a: 40, b: 40, Ea: 5 }), few = total({ temp: 300, a: 20, b: 40, Ea: 5 });
  expect(cold.share).toBeCloseTo(fraction(5, 300), 1); expect(Math.abs(cold.share / fraction(5, 300) - 1)).toBeLessThan(0.08); expect(Math.abs(hot.share / fraction(5, 600) - 1)).toBeLessThan(0.05);
  expect(hot.hits / cold.hits).toBeGreaterThan(1.3); expect(hot.hits / cold.hits).toBeLessThan(1.5); expect(cold.hits / few.hits).toBeGreaterThan(1.85); expect(cold.hits / few.hits).toBeLessThan(2.2);
  for (const frame of run({ temp: 600, a: 40, b: 40, trial: 3 }).frames) expect(frame.every((v, i) => v >= 0 && v <= (i % 2 ? BOX.h : BOX.w))).toBe(true);
});

test('many samples together follow the half-life, and one sample never gains nuclei', async () => {
  const { decay, ISOTOPES } = await model('radioactive-decay');
  for (const [isotope, { half, span }] of Object.entries(ISOTOPES)) {
    for (const lives of [1, 2, 3]) { let left = 0; for (let trial = 1; trial <= 10; trial++) left += decay({ isotope, count: 1000, trial }, lives * half / span).left; expect(Math.abs(left / 10000 - 2 ** -lives)).toBeLessThan(0.025); }
    let before = 100; for (let part = 0; part <= 1; part += 0.05) { const { left } = decay({ isotope, count: 100, trial: 1 }, part); expect(left).toBeLessThanOrEqual(before); before = left; }
  }
});

test('the closed jar keeps its mass, and one reactant is used up', async () => {
  const { react, REACTIONS } = await model('stoichiometry');
  for (const reaction of Object.keys(REACTIONS)) for (const m1 of [1, 24, 60]) for (const m2 of [1, 32, 60]) for (const part of [0, 0.4, 1]) {
    const r = react({ reaction, m1, m2 }, part); expect(r.total).toBeCloseTo(m1 + m2, 1);
    if (part === 1) expect(Math.min(r.list[0].grams, r.list[1].grams)).toBeCloseTo(0, 9);
  }
  expect(react({ reaction: 'Al', m1: 54, m2: 48 }, 1).list[2].grams).toBeCloseTo(102, 1);
});

test('equal charge makes equal amounts, and hydrogen is twice the oxygen', async () => {
  const { electrolyse } = await model('electrolysis');
  const slow = electrolyse({ current: 0.5, minutes: 20, metal: 'Cu' }, 1), fast = electrolyse({ current: 1, minutes: 10, metal: 'Cu' }, 1);
  expect(slow.minus).toBeCloseTo(fast.minus, 9); expect(slow.minus).toBeCloseTo(2 * slow.plus, 9); expect(slow.minus).toBeCloseTo(69.7, 1); expect(slow.mass).toBeCloseTo(0.1976, 3);
  expect(electrolyse({ current: 1, minutes: 30, metal: 'Ag' }, 1).mass).toBeCloseTo(2.012, 3); expect(electrolyse({ current: 1, minutes: 30, metal: 'Ag' }, 1).minus).toBeLessThan(250);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`collisions count only after a whole run, and X hides its energies (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'collision-theory', '&progress=100');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['300', '263', '47']));
    await lab.set(T('Energy barrier (kJ/mol)', 'Penghalang energi (kJ/mol)'), '10'); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['263', '10']));
    await lab.set(T('Temperature (K)', 'Suhu (K)'), '600'); await lab.record(); await expect(lab.rows).toHaveCount(2);
    await page.goto(`${home}/chemistry/collision-theory/?autostart=1&progress=100&reaction=x&temp=600&a=40&b=40`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['?', '1362', '351']));
    await lab.clean();
  });

  test(`a link keeps the moment that was chosen, and samples differ (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'radioactive-decay', '&progress=12&n=1000&isotope=Tc');
    await lab.record(); const first = await lab.cells(); expect(first).toEqual(expect.arrayContaining([lab.n('6.00'), T('hours', 'jam'), '476']));
    await lab.set(T('Sample number', 'Sampel ke-'), '2'); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('6.00'), '511']));
    await lab.clean();
  });

  test(`what is left and what is made is weighed at the end (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'stoichiometry');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${home}/chemistry/stoichiometry/?autostart=1&progress=100`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['24', '32', lab.n('16.2'), lab.n('39.8')]));
    await page.goto(`${home}/chemistry/stoichiometry/?autostart=1&progress=100&reaction=x&show=moles`); await expect(page.locator('.sim-stage canvas').first()).toHaveAttribute('aria-label', /X: \? mol/);
    await lab.clean();
  });

  test(`gas volumes and the gain of the plate are measured (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'electrolysis', '&progress=100');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('34.8'), lab.n('17.4')]));
    await page.goto(`${home}/chemistry/electrolysis/?autostart=1&progress=100&part=metal&metal=x&current=1&minutes=30`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['X', lab.n('1.107')]));
    await lab.clean();
  });
}
