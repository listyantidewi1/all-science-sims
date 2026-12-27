import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Energy Skate Park, Wave Anatomy, Electromagnetic Induction, Eye and Glasses.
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

test('the skater keeps the energy, and only height and gravity set the speed', async () => {
  const { skater, GRAVITY } = await model('energy-skate-park');
  for (const start of [1, 5, 10]) for (const planet of ['earth', 'mars', 'moon']) for (const shape of ['bowl', 'gentle']) for (const mu of [0, 0.1, 0.3]) for (let k = 0; k <= 12; k++) {
    const r = skater({ start, gate: 0, mass: 40, mu, planet, shape }, k / 12);
    expect(Math.abs((r.kinetic + r.potential + r.thermal) / r.total - 1)).toBeLessThan(0.001);
  }
  for (const [start, gate] of [[2.5, 0], [10, 0], [10, 5], [8, 3]]) for (const planet of ['earth', 'moon']) for (const shape of ['bowl', 'gentle']) for (const mass of [20, 80]) {
    const r = skater({ start, gate, mass, mu: 0, planet, shape }, 1);
    expect(r.gate).toBeCloseTo(Math.sqrt(2 * GRAVITY[planet] * (start - gate)), 2);
    expect(r.turn).toBeCloseTo(start, 2);
  }
  expect(skater({ start: 3, gate: 5, mass: 40, mu: 0, planet: 'earth', shape: 'bowl' }, 1).gate).toBe(null);
  expect(skater({ start: 10, gate: 0, mass: 40, mu: 0, planet: 'earth', shape: 'bowl' }, 0.05).gate).toBe(null);
});

test('the wave moves with the speed of the rope, and coils never pass each other', async () => {
  const { shift, places, SPEED, MARK } = await model('wave-anatomy');
  for (const rope of ['loose', 'medium', 'tight']) for (const f of [0.75, 1.5, 2]) {
    const s = { f, amplitude: 15, rope }, v = SPEED[rope];
    expect(shift(3, 3 / v - 0.001, s)).toBe(0); expect(Math.abs(shift(3, 3 / v + 0.01, s))).toBeGreaterThan(0);
    for (let x = 0; x < 6; x += 0.01) expect(x + 0.01 + shift(x + 0.01, 5, s)).toBeGreaterThan(x + shift(x, 5, s));
    const crests = places(0.25, 5, s);
    for (const x of crests) expect(shift(x, 5, s)).toBeCloseTo(0.15, 9);
    if (v / f < 3) expect(crests[0] - crests[1]).toBeCloseTo(v / f, 9);
    expect(shift(MARK, 5 + 1 / f, s)).toBeCloseTo(shift(MARK, 5, s), 9);
  }
});

test('the voltage is minus the change of flux, and one pass has the area turns × flux', async () => {
  const { induction, voltage, motion, flux, AREA } = await model('electromagnetic-induction');
  for (const path of ['through', 'hold', 'back']) for (const front of ['north', 'south']) for (const speed of [0.2, 0.5, 1.5]) {
    const s = { path, front, speed, turns: 100, B: 0.2 }, sign = front === 'north' ? 1 : -1, d = 1e-6, through = (t) => sign * flux(motion(t, s)[0], s.B);
    let area = 0, low = 0, high = 0;
    for (let i = 0; i < 25000; i++) {
      const t = (i + 0.5) * 1e-4, v = voltage(t, s);
      if (i % 500 === 250) expect(v).toBeCloseTo(-100 * (through(t + d) - through(t - d)) / (2 * d), 4);
      if (t < 0.24 / speed) area += v * 1e-4;
      low = Math.min(low, v); high = Math.max(high, v);
    }
    expect(area / (-sign * 100 * 0.2 * AREA)).toBeCloseTo(1, 1);
    const { kicks } = induction(s, 1);
    expect(Math.min(...kicks)).toBeCloseTo(low, 4); expect(Math.max(...kicks)).toBeCloseTo(high, 4);
  }
});

test('the rays in the eye obey the thin-lens equation, and the muscles only add power', async () => {
  const { eye, RELAXED } = await model('eye-and-glasses');
  for (const far of [1.2, 1.4, 2, 3]) for (const length of [21, 24, 27.5]) for (const glasses of [-6, -2, 0, 3]) for (const focus of ['off', 'young', 'old']) {
    const r = eye({ far, length, glasses, focus }), metre = 10 ** far / 100;
    // The glasses make an image; the eye looks at that image 12 mm further on.
    const image = 1 / (glasses - 1 / (metre - 0.012)), power = RELAXED + r.added, v = 1000 / (power + 1 / (image - 0.012));
    expect(r.v / v).toBeCloseTo(1, 6);
    expect(r.blur).toBeCloseTo(6 * Math.abs(1 - length / v), 6);
    expect(r.added).toBeGreaterThanOrEqual(0); expect(r.added).toBeLessThanOrEqual({ off: 0, young: 8, old: 1 }[focus]);
    if (r.added > 0 && r.added < { off: 0, young: 8, old: 1 }[focus]) expect(r.blur).toBeLessThan(1e-9);
  }
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`the skate park records only a finished run (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'energy-skate-park', '&start=10&friction=0.1');
    await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Progress of 12 seconds', 'Kemajuan 12 detik'), 100);
    await lab.record();
    expect((await lab.cells()).slice(-3, -1).concat(await lab.cells())).toEqual(expect.arrayContaining([lab.n('12.2'), lab.n('5.8')]));
    await lab.set(T('Progress of 12 seconds', 'Kemajuan 12 detik'), 0);
    await page.locator('.handle-a11y__btn').last().focus();
    await page.keyboard.press('ArrowDown');
    await expect(lab.slider(T('Start height (m)', 'Ketinggian awal (m)'))).not.toHaveValue('10');
    await lab.clean();
  });

  test(`both ends of the ruler can be moved (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'wave-anatomy', '&frequency=1.5');
    await lab.set(T('Left end of the ruler (m)', 'Ujung kiri penggaris (m)'), 2);
    await lab.set(T('Right end of the ruler (m)', 'Ujung kanan penggaris (m)'), 4);
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([T('medium', 'sedang'), lab.n('1.50'), lab.n('3.00'), lab.n('2.00')]));
    for (const [name, key, was] of [[T('Left end of the ruler', 'Ujung kiri penggaris'), 'ArrowLeft', '2'], [T('Right end of the ruler', 'Ujung kanan penggaris'), 'ArrowRight', '4']]) {
      await page.locator('.handle-a11y__btn').and(page.getByLabel(name, { exact: false })).focus();
      await page.keyboard.press(key);
      await expect(lab.slider(name + ' (m)')).not.toHaveValue(was);
    }
    await lab.clean();
  });

  test(`a magnet at rest gives no voltage, and twice the turns give twice the peak (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'electromagnetic-induction', '&turns=200&progress=50');
    await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Progress of 2.5 seconds', 'Kemajuan 2,5 detik'), 100);
    await lab.record();
    const cells = await lab.cells();
    expect(cells.map((c) => c.replace('−', '-'))).toEqual(expect.arrayContaining(['-562', '562', lab.n('0.120')]));
    await lab.clean();
  });

  test(`glasses bring the light together on the retina (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'eye-and-glasses', '&eye=26');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.48'), T('no', 'tidak')]));
    await lab.set(T('Power of the glasses (D)', 'Kekuatan kacamata (D)'), -3.25);
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.00'), T('yes', 'ya')]));
    await lab.clean();
  });
}
