import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Activation Energy, Electrolyte Conductivity, Hess's Law, Galvanic Cell.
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

test('the slope of the Arrhenius line gives the barrier back', async () => {
  const { race, barrier } = await model('activation-energy');
  const half = (s) => race({ reaction: 'own', barrier: 85, heat: -30, catalyst: 'no', temp: 35, ...s }, 1).half;
  for (const s of [{ barrier: 75 }, { barrier: 100, catalyst: 'yes' }, { reaction: 'x' }]) {
    const slope = (Math.log(1 / half({ ...s, temp: 75 })) - Math.log(1 / half({ ...s, temp: 5 }))) / (1 / 348 - 1 / 278);
    expect(-slope * 8.314 / 1000).toBeCloseTo(barrier({ reaction: 'own', catalyst: 'no', ...s }), 6);
  }
  expect(half({ heat: 40 })).toBe(half({ heat: -60 })); expect(half({})).toBeCloseTo(180.6, 1);
  for (const temp of [5, 75]) { const r = race({ reaction: 'own', barrier: 85, catalyst: 'no', temp }, 1); expect(Math.max(r.left, r.leftReference)).toBeLessThan(0.5); }
});

test('currents follow measured conductivities, and only ions carry them', async () => {
  const { test: probe, share, STRENGTHS } = await model('electrolyte-conductivity');
  const mA = (solution, c = '0.1') => probe({ solution, c }).mA;
  expect(mA('nacl')).toBeCloseTo(32, 1); expect(mA('hcl')).toBeCloseTo(117.4, 1); expect(mA('acetic')).toBeCloseTo(1.56, 2); expect(mA('sugar', '1')).toBe(mA('pure'));
  for (const c of STRENGTHS) { const a = share('acetic', Number(c)); expect(Number(c) * a * a / (1 - a)).toBeCloseTo(1.8e-5, 9); }
  for (const solution of ['nacl', 'hcl', 'naoh', 'acetic', 'ammonia', 'x']) STRENGTHS.slice(1).forEach((c, i) => { const factor = mA(solution, c) / mA(solution, STRENGTHS[i]); expect(factor).toBeGreaterThan(2.5); expect(factor).toBeLessThan(10); });
});

test('every wanted reaction can be built, and its heat is the published one', async () => {
  const { combine, key, TARGETS } = await model('hess-law');
  const ways = { co: [[1, 0, -1], -110.5], methane: [[-1, 1, 2], -74.8], no2: [[0, 1, 1], 66.4], lime: [[-1, 1, 1], 178.3], ethanol: [[-1, 2, 3], -1366.7], diamond: [[1, 0, -1], 1.9] };
  expect(Object.keys(ways)).toEqual(Object.keys(TARGETS));
  for (const [target, [times, heat]] of Object.entries(ways)) {
    const r = combine({ target, ...Object.fromEntries(times.map((v, i) => [key(target, i), v])) });
    expect(r.total).toBe(heat); expect(JSON.stringify([r.from, r.to])).toBe(JSON.stringify([TARGETS[target].goal.from, TARGETS[target].goal.to]));
  }
});

test('voltages add up like steps, and equal charge moves matching masses', async () => {
  const { cell, METALS } = await model('galvanic-cell');
  const volts = (left, right, more) => cell({ left, right, cl: '1', cr: '1', wire: 'meter', ...more }, 0).volts;
  for (const a of Object.keys(METALS)) for (const b of Object.keys(METALS)) { expect(volts(a, 'cu') + volts('cu', b)).toBeCloseTo(volts(a, b), 9); expect(volts(a, b)).toBeCloseTo(-volts(b, a), 9); }
  expect(volts('zn', 'cu')).toBeCloseTo(1.1, 9); expect(volts('cu', 'cu', { cl: '0.01' })).toBeCloseTo(0.059, 3);
  const run = (left, right) => cell({ left, right, cl: '1', cr: '1', wire: 'motor' }, 1);
  expect((20 - run('zn', 'cu').left) / 65.38).toBeCloseTo((run('zn', 'cu').right - 20) / 63.55, 9); expect(run('ag', 'cu').right).toBeCloseTo(18.81, 2); expect(run('x', 'pb').runs).toBe(false);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`a race counts when both flasks are timed, and X shows no barrier (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'activation-energy', '&progress=30');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${home}/chemistry/activation-energy/?autostart=1&progress=100`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['308', '181']));
    await page.goto(`${home}/chemistry/activation-energy/?autostart=1&reaction=x&temp=55&progress=100`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['X', '328', '311']));
    await expect(lab.slider(T('Energy barrier Eₐ (kJ/mol)', 'Penghalang energi Eₐ (kJ/mol)'))).toBeHidden(); await lab.clean();
  });

  test(`salt lights the lamp, sugar does not (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'electrolyte-conductivity');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.100'), lab.n('32.0'), T('bright', 'terang')]));
    await page.goto(`${home}/chemistry/electrolyte-conductivity/?autostart=1&solution=sugar&c=1&view=inside`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('1.000'), T('dark', 'gelap')]));
    await lab.clean();
  });

  test(`sliders build the forming of methane (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'hess-law', '&target=methane&methane1=-1');
    await lab.record(); expect((await lab.cells()).join()).toContain(lab.n('+890.3'));
    await page.goto(`${home}/chemistry/hess-law/?autostart=1&target=methane&methane1=-1&methane2=1&methane3=2`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['C + 2 H₂ → CH₄', lab.n('−74.8')])); await lab.clean();
  });

  test(`the voltmeter shows a sign, the motor changes the masses (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'galvanic-cell', '&left=ag');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('−0.460')]));
    await page.goto(`${home}/chemistry/galvanic-cell/?autostart=1&wire=motor&progress=100`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('18.78'), lab.n('21.19')]));
    await lab.clean();
  });
}
