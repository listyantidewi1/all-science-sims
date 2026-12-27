import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Thermal Expansion, Static Electricity, AC Generator, Measurement and Units.
test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/physics/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/physics/${id}/?autostart=1${args}`);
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

test('every length grows by the same fraction, and the strip bends as its two layers demand', async () => {
  const { expansion, grown, ALPHA, STRIP, STACK } = await model('thermal-expansion');
  const s = { scene: 'rail', material: 'steel', temp: 120, length: 10, gap: 60, ring: 'cold' };
  expect(expansion(s).left).toBeCloseTo(48, 9);
  expect(expansion({ ...s, length: 20 }).growth / expansion(s).growth).toBeCloseTo(2, 9);
  expect(expansion({ ...s, material: 'unknown' }).growth).toBe(expansion({ ...s, material: 'copper' }).growth);
  for (let temp = 0; temp <= 300; temp += 10) expect(expansion({ ...s, scene: 'ring', ring: 'hot', temp }).event).toBe(false);
  // The middles of the layers are half the total thickness apart. Bonded layers of equal stiffness share 3/4 of the free difference (Timoshenko).
  const { bend, tip } = expansion({ ...s, scene: 'bimetal', temp: 220 });
  const free = (grown(STRIP, 'brass', 220) - grown(STRIP, 'steel', 220)) / STRIP;
  expect(bend * STACK / 2 / free).toBeCloseTo(0.75, 9);
  let x = 0, y = 0; for (let i = 0; i < 10000; i++) { const a = bend * STRIP * (i + 0.5) / 10000; x += Math.cos(a) / 100; y += Math.sin(a) / 100; }
  expect(tip).toBeCloseTo(y, 5); expect(ALPHA.brass).toBeGreaterThan(ALPHA.steel);
});

test('the generator voltage is minus the change of flux, and its effective value is the mean square', async () => {
  const { flux, coilVoltage, generator } = await model('ac-generator');
  for (const s of [{ turns: 100, B: 0.1, area: 100, f: 50 }, { turns: 7, B: 0.8, area: 30, f: 0.5 }]) {
    let sum = 0;
    for (let i = 0; i < 360; i++) {
      const t = (i + 0.5) / 360 / s.f, w = 2 * Math.PI * s.f, d = 1e-6 / s.f;
      const slope = -(flux(w * (t + d), s) - flux(w * (t - d), s)) / (2 * d);
      expect(Math.abs(coilVoltage(w * t, s) - slope)).toBeLessThan(1e-6 * generator(s).peak);
      sum += coilVoltage(w * t, s) ** 2 / 360;
    }
    for (const rings of ['slip', 'split']) expect(generator({ ...s, rings }).effective).toBeCloseTo(Math.sqrt(sum), 6);
  }
});

test('charged balls obey the inverse square, neutral ones are always pulled, and induction needs the right order', async () => {
  const { statics, leaf, swing } = await model('static-electricity');
  for (const q of [0.5, 3, 9.6]) { const a = leaf(q); expect(Math.tan(a) * Math.sin(a) ** 2).toBeCloseTo((q / 13.6) ** 2, 9); }
  for (const q of [-10, 10]) {
    expect(Math.tan(swing(q, '+', 5)) / Math.tan(swing(q, '+', 10))).toBeCloseTo(4, 9);
    expect(swing(q, 'neutral', 5)).toBeGreaterThan(0); expect(Math.sign(swing(q, '+', 5))).toBe(-Math.sign(q));
  }
  const s = { scene: 'sphere', rubs: 10, distance: 8 };
  for (const [object, sign] of [['balloon', 1], ['glass', -1]]) {
    expect(statics({ ...s, object, stage: 2, order: 'wire' }).charge).toBe(0);
    expect(statics({ ...s, object, stage: 5, order: 'wire' }).charge).toBeCloseTo(sign * 5, 9);
    expect(statics({ ...s, object, stage: 5, order: 'object' }).charge).toBe(0);
  }
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`the rail gives a gap, not a growth (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'thermal-expansion', '&gap=60&temp=120');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([T('steel', 'baja'), '120', lab.n('48.0'), T('gap open', 'celah terbuka')]));
    await page.goto(`${locale === 'id' ? '/id' : ''}/physics/thermal-expansion/?autostart=1&scene=ring&temp=76`);
    await expect(page.locator('canvas').first()).toHaveAttribute('aria-label', new RegExp(T('stuck', 'tersangkut')));
    await lab.clean();
  });

  test(`the AC voltmeter reads the peak divided by √2 (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'ac-generator', '&turns=200&progress=12.5');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['90', lab.n('62.83'), lab.n('44.43')]));
    await lab.clean();
  });

  test(`repulsion shows which ball has the charge of the balloon (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'static-electricity', '&experiment=ball&rubs=10&distance=5&ball=-');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('38.7'), T('away', 'menjauh')]));
    await lab.clean();
  });

  test(`a caliper reading is typed with the decimal sign of the language (${locale})`, async ({ page }) => {
    await page.addInitScript(() => { Math.random = () => 0.5; });
    const lab = await open(page, locale, 'measurement-units', '&instrument=caliper');
    const input = page.getByLabel(T('Your reading (number only)', 'Hasil bacaanmu (angka saja)'));
    const check = () => page.getByRole('button', { name: T('Check', 'Periksa'), exact: true }).evaluate((el) => el.click());
    await input.fill(lab.n('15.1')); await check(); await lab.record();
    await expect(lab.rows).toHaveCount(0); // 0.1 mm too much
    await input.fill(lab.n('15.0')); await check(); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([T('marble', 'kelereng'), lab.n('0.05'), '3']));
    await lab.clean();
  });
}
