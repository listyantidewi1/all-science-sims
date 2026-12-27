import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no result: Beer-Lambert, Buffer pH, Colligative Properties.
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

test('absorbance grows with concentration times path until stray light takes over', async () => {
  const { shine, SAMPLES } = await model('beer-lambert');
  const A = (more) => shine({ sample: 'kmno4', kmno4: 0.2, cuso4: 50, yellow: 20, blue: 4, path: '1', wave: 525, ...more }).A;
  expect(A({})).toBeCloseTo(0.479, 3); expect(A({ kmno4: 0.4 })).toBeCloseTo(A({ path: '2' }), 9); expect(A({ kmno4: 0.2 }) / A({ kmno4: 0.1 })).toBeCloseTo(2, 1);
  expect(A({ kmno4: 1, path: '4' })).toBeCloseTo(3, 2); expect(A({ kmno4: 0 })).toBeCloseTo(0, 9);
  for (const [sample, q] of Object.entries(SAMPLES)) { const at = (wave) => A({ sample, wave }); expect(at(q.peak)).toBeGreaterThan(at(q.peak - 5)); expect(at(q.peak)).toBeGreaterThan(at(q.peak + 5)); }
  const step = (A({ sample: 'blue', blue: 8, wave: 630 }) - A({ sample: 'blue', blue: 4, wave: 630 })) / 4; expect(4 + (A({ sample: 'x', wave: 630 }) - A({ sample: 'blue', blue: 4, wave: 630 })) / step).toBeCloseTo(6.4, 1);
});

test('a buffer follows Henderson and Hasselbalch while both partners last', async () => {
  const { mix, PAIRS, solve } = await model('buffer-ph');
  const at = (more) => mix({ pair: 'acetate', strength: '0.1', share: 50, added: 0, ...more });
  for (const pair of Object.keys(PAIRS)) for (const added of [-3, -1, 0, 2, 4]) expect(at({ pair, added }).pH).toBeCloseTo(PAIRS[pair] + Math.log10((5 + added) / (5 - added)), 1);
  expect(at({ added: 1 }).water).toBeCloseTo(12, 1); expect(at({ added: -1 }).water).toBeCloseTo(2, 1); expect(at({}).water).toBeCloseTo(7, 9);
  expect(at({ added: -6 }).pH).toBeLessThan(2.1); expect(at({ added: 6 }).pH).toBeGreaterThan(11.9);
  expect(solve(0.1, 0, 4.75)).toBeCloseTo(2.88, 2); expect(solve(0.1, 0.1, 4.75)).toBeCloseTo(8.875, 2); // pure acetic acid and pure acetate
  for (const pair of Object.keys(PAIRS)) for (const strength of ['0.02', '0.5']) for (const share of [0, 50, 100]) { let last = -1; for (let added = -20; added <= 20; added += 2.5) { const r = at({ pair, strength, share, added }); if (!(r.pH > last && r.pH < 14 && r.acid >= 0 && r.base >= 0)) throw new Error(JSON.stringify({ pair, strength, share, added, ...r })); last = r.pH; } }
});

test('equal numbers of particles lower the freezing point equally', async () => {
  const { dissolve, run, SOLUTES } = await model('colligative-properties');
  const freezes = (solute, grams) => dissolve({ solute, grams }).freezes;
  expect(freezes('nacl', 1000 / 9)).toBeCloseTo(-6.56, 6); expect(freezes('cacl2', 250)).toBeCloseTo(-18.3, 6); expect(freezes('nacl', 250)).toBeCloseTo(-16.46, 6);
  expect(freezes('sucrose', 171) / freezes('glycol', 31)).toBeCloseTo(1, 0); expect(freezes('nacl', 29) / freezes('glycol', 31)).toBeCloseTo(1.8, 1); expect(freezes('cacl2', 55) / freezes('glycol', 31)).toBeCloseTo(2.7, 1);
  expect(1.86 * 100 / -freezes('x', 100) / 180.16).toBeCloseTo(1, 1); expect(dissolve({ solute: 'nacl', grams: 9 }).pressure).toBeCloseTo(7, 1);
  for (const solute of Object.keys(SOLUTES)) for (let g = 1; g <= 250; g++) if (!(freezes(solute, g) < freezes(solute, g - 1))) throw new Error(`${solute} ${g}`);
  expect(Object.is(freezes('nacl', 0), 0)).toBe(true); expect(run({ solute: 'nacl', grams: 58, test: 'freeze' }, 0.59).done).toBe(false); expect(run({ solute: 'nacl', grams: 58, test: 'freeze' }, 0.6).now).toBeCloseTo(freezes('nacl', 58), 9);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en), home = locale === 'id' ? '/id' : '';

  test(`the photometer gives light and absorbance, and the drink hides its concentration (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'beer-lambert');
    await lab.set(T('Wavelength (nm)', 'Panjang gelombang (nm)'), 525); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.20'), '525', lab.n('33.2'), lab.n('0.479')])); await lab.clean();
    await page.goto(`${home}/chemistry/beer-lambert/?autostart=1&sample=x&wave=630`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['?', 'µmol/L', lab.n('0.829')])); await lab.clean();
  });

  test(`water jumps while the buffer moves a little, until it breaks down (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'buffer-ph'), add = T('Added to both beakers (1 mol/L)', 'Ditambahkan ke kedua gelas (1 mol/L)');
    await lab.set(add, -2); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('−2.0'), lab.n('4.38'), lab.n('1.71')]));
    await lab.set(add, -6); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('2.02'), lab.n('1.25')])); await lab.clean();
    await page.goto(`${home}/chemistry/buffer-ph/?autostart=1&pair=x`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['HX / X⁻', lab.n('3.75')])); await lab.clean();
  });

  test(`a freezing point counts only once there is ice (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'colligative-properties', '&solute=nacl&grams=29&progress=40');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    for (const [test_, value] of [['freeze', '−1.69'], ['boil', '100.46'], ['osmosis', '22.4']]) { await page.goto(`${home}/chemistry/colligative-properties/?autostart=1&solute=nacl&grams=29&test=${test_}&progress=100`); await lab.record(); expect(await lab.cells()).toEqual(expect.arrayContaining(['NaCl', '29', lab.n(value)])); }
    await lab.clean();
  });
}
