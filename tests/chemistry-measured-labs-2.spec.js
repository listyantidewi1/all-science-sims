import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Food Label Detective, Bohr Atom Model, Calorimetry, Solubility.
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

test('heat given off equals heat taken in, and the film ends at the common temperature', async () => {
  const { mix, HEAT, C_GLASS, GLASS } = await model('calorimetry');
  for (const sample of Object.keys(HEAT)) for (const m1 of [50, 300]) for (const m2 of [50, 300]) for (const cup of ['foam', 'glass']) {
    const s = { sample, m1, T1: 95, m2, T2: 10, cup };
    for (const part of [0.05, 0.4, 1]) { const r = mix(s, part); expect(m1 * HEAT[sample] * (95 - r.hot)).toBeCloseTo((m2 * HEAT.water + (cup === 'glass' ? GLASS * C_GLASS : 0)) * (r.cool - 10), 5); }
    expect(Math.abs(mix(s, 1).cool - mix(s, 1).end)).toBeLessThan(0.03);
  }
});

test('no crystal is lost, and nothing dissolves above the limit', async () => {
  const { dissolve, solubility, SOLUBILITY } = await model('solubility');
  for (const solute of Object.keys(SOLUBILITY)) for (let temp = 0; temp <= 100; temp += 5) {
    if (temp) expect(solubility(solute, temp)).toBeGreaterThanOrEqual(solubility(solute, temp - 5));
    for (const added of [0, 30, 400]) { const r = dissolve({ solute, temp, water: 150, added }); expect(r.dissolved + r.solid).toBeCloseTo(added, 9); expect(r.dissolved).toBeLessThanOrEqual(1.5 * solubility(solute, temp) + 1e-9); }
  }
  expect(solubility('KNO3', 20)).toBeCloseTo(31.6, 9); expect(solubility('KNO3', 60)).toBeCloseTo(110, 9);
});

test('shells hold all electrons, and the big energy jumps come where a shell is empty', async () => {
  const { shells, atom, FIRST, NEXT } = await model('bohr-atom');
  for (let z = 1; z <= 36; z++) expect(shells(z).reduce((a, b) => a + b)).toBe(z);
  expect(shells(19)).toEqual([2, 8, 8, 1]); expect(shells(24)).toEqual([2, 8, 13, 1]); expect(shells(26)).toEqual([2, 8, 14, 2]); expect(shells(29)).toEqual([2, 8, 18, 1]); expect(shells(36)).toEqual([2, 8, 18, 8]);
  for (const [element, z] of [['Na', 11], ['Mg', 12], ['C', 6], ['x', 13]]) {
    expect(NEXT[element]).toHaveLength(z); expect(NEXT[element][0]).toBeCloseTo(FIRST[z], 2);
    const jumps = NEXT[element].map((e, i, all) => i ? e / all[i - 1] : 0), biggest = NEXT[element].slice(0, z - 2).length > 4 ? jumps.indexOf(Math.max(...jumps)) : 4;
    for (let pull = 1; pull <= z; pull++) expect(atom({ part: 'next', element, pull }).shells.reduce((a, b) => a + b)).toBe(z + 1 - pull);
    expect(atom({ part: 'next', element, pull: biggest + 1 }).shells.length).toBeLessThan(atom({ part: 'next', element, pull: biggest }).shells.length);
  }
});

test('every ingredient is explained, and each amount belongs to something on the label', async () => {
  const { PRODUCTS, KIND, label } = await model('food-additives'), source = { sugar: ['sugar', 'glucose'], salt: ['salt'], caffeine: ['caffeine', 'tea'], aspartame: ['aspartame'], benzoate: ['benzoate'] };
  for (const [product, p] of Object.entries(PRODUCTS)) {
    p.items.forEach((k, i) => { expect(KIND[k], k).toBeTruthy(); expect(label({ product, row: i + 1, sort: KIND[k], substance: 'sugar', packs: 3 }).right).toBe(true); });
    for (const k of ['salt', 'caffeine', 'aspartame', 'benzoate']) expect(p.items.some((x) => source[k].includes(x)), product + k).toBe(p[k] > 0);
  }
  expect(label({ product: 'diet', row: 1, sort: 'none', substance: 'aspartame', packs: 9 }).total).toBe(1620);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`the thermometer counts only at the end, and the calculation is left to the pupil (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'calorimetry', '&sample=x&m1=200&progress=50');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${home}/chemistry/calorimetry/?autostart=1&sample=x&m1=200&progress=100`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['200', lab.n('27.8')]));
    await lab.clean();
  });

  test(`what is left over is weighed (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'solubility', '&added=50');
    await lab.record(); expect(await lab.cells()).toContain(T('some', 'ada'));
    await page.goto(`${home}/chemistry/solubility/?autostart=1&added=50&test=weigh`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['50', lab.n('18.4')]));
    await lab.clean();
  });

  test(`the unknown atom keeps its number to itself (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'bohr-atom', '&z=10');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['Ne', '10', '2, 8']));
    await page.goto(`${home}/chemistry/bohr-atom/?autostart=1&part=next&element=x&pull=4`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['X', '?', lab.n('119.99')]));
    await expect(page.locator('.sim-stage canvas').first()).toHaveAttribute('aria-label', new RegExp(T('hidden', 'disembunyikan')));
    await page.getByRole('combobox', { name: T('Element', 'Unsur'), exact: true }).selectOption('C'); await lab.set(T('Which electron is pulled off now', 'Elektron ke berapa yang dilepas'), '11'); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['C', '6', lab.n('489.99')])); await lab.clean();
  });

  test(`a new line on the label needs a new decision (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'food-additives', '&product=yog&row=4&sort=nature');
    await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([T('Pectin (INS 440)', 'Pektin (INS 440)'), T('Additive taken from nature', 'Zat aditif dari alam')]));
    await lab.set(T('Line on the label', 'Baris pada label'), '5'); await lab.record(); expect(await lab.cells()).toContain('?');
    await page.goto(`${home}/chemistry/food-additives/?autostart=1&part=day&product=energy&substance=caffeine&packs=2`); await lab.record(); expect(await lab.cells()).toContain('160 mg');
    await lab.clean();
  });
}
