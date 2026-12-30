import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: RLC Resonance, Carnot, Energy Transfers, Electromagnet, Heat Transfer.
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

test('coil and capacitor cancel at resonance, and R sets only the height and width of the peak', async () => {
  const { circuit } = await model('rlc-resonance');
  for (const R of [5, 50, 200]) for (const [coil, cap] of [[50, 10], [50, 2.5], [200, 10], [127, 20]]) {
    const f0 = 1 / (2 * Math.PI * Math.sqrt((coil / 1e3) * (cap / 1e6))), width = R / (2 * Math.PI * (coil / 1e3));
    const peak = circuit({ R, coil, cap, f: f0 });
    expect(peak.I).toBeCloseTo(5 / R, 9); expect(peak.VL).toBeCloseTo(peak.VC, 9);
    const side = Math.sqrt(f0 ** 2 + (width / 2) ** 2);
    for (const f of [side - width / 2, side + width / 2]) expect(circuit({ R, coil, cap, f }).I).toBeCloseTo(peak.I / Math.SQRT2, 9);
    const r = circuit({ R, coil, cap, f: 137 });
    expect(Math.hypot(r.VR, r.VL - r.VC)).toBeCloseTo(5, 9);
  }
});

test('the Carnot cycle closes, and its heat and work agree with the area of the loop', async () => {
  const { carnot, GAMMA } = await model('carnot');
  for (const s of [{ Th: 600, Tc: 300, V2: 20 }, { Th: 900, Tc: 200, V2: 30 }, { Th: 400, Tc: 350, V2: 12 }]) {
    const end = carnot(s, 1), first = carnot(s, 0);
    expect(end.V).toBeCloseTo(first.V, 9); expect(end.temp).toBeCloseTo(first.temp, 6);
    expect(end.Qout / end.Qin).toBeCloseTo(s.Tc / s.Th, 9);
    let area = 0, before = first; // kPa × L = J
    for (let i = 1; i <= 8000; i++) { const now = carnot(s, i / 8000); area += (now.P + before.P) / 2 * (now.V - before.V); before = now; }
    expect(area / (end.Qin - end.Qout)).toBeCloseTo(1, 3);
    for (const part of [0.3, 0.45]) { const r = carnot(s, part); expect(r.P * r.V ** GAMMA).toBeCloseTo(carnot(s, 0.25).P * s.V2 ** GAMMA, 3); }
  }
});

test('the ride keeps its energy, turns at the start height and stops with friction', async () => {
  const { cart, ride, track } = await model('energy-transfers');
  for (const start of [10, 30, 40]) for (const hill of [5, 20, 45]) for (const mu of [0, 0.05, 0.3]) for (let k = 0; k <= 20; k++) {
    const r = cart({ start, hill, mu, mass: 5 }, k / 20);
    expect((r.kinetic + r.potential + r.thermal) / r.total).toBeCloseTo(1, 3);
    expect(r.x).toBeGreaterThanOrEqual(0); expect(r.x).toBeLessThan(100);
  }
  const top = (s, from) => Math.max(...ride(s).filter(([x]) => x > from).map(([x]) => track(x, s)[0]));
  expect(top({ start: 30, hill: 35, mu: 0 }, 25)).toBeCloseTo(30, 2);
  expect(ride({ start: 40, hill: 31, mu: 0.1 }).some(([x]) => x > 50)).toBe(true);
  expect(ride({ start: 40, hill: 32, mu: 0.1 }).some(([x]) => x > 50)).toBe(false);
  const rest = cart({ start: 30, hill: 20, mu: 0.3, mass: 1 }, 1);
  expect(rest.speed).toBe(0); expect(rest.thermal).toBeCloseTo(245, 0);
});

test('heat reaches the far end in the order of the materials, whatever the frame rate', async () => {
  const { stepRod, stepCan, CELLS, ROOM } = await model('heat-transfer');
  const far = (material, dt) => { let rod = Array(CELLS).fill(ROOM); for (let t = 0; t < 30 - 1e-9; t += dt) rod = stepRod(rod, material, dt); return rod.at(-1); };
  expect(far('copper', 1 / 60)).toBeCloseTo(179.3, 1); expect(far('steel', 1 / 60)).toBeCloseTo(45.8, 1);
  for (const material of ['copper', 'steel']) expect(Math.abs(far(material, 0.1) - far(material, 1 / 60))).toBeLessThan(0.3);
  for (const material of ['glass', 'wood']) expect(far(material, 0.05)).toBeCloseTo(20, 1);
  let T = ROOM; for (let i = 0; i < 1800; i++) T = stepCan(T, 'black', 100, 1 / 60);
  expect(T).toBeCloseTo(stepCan(ROOM, 'black', 100, 30), 9); expect(T).toBeCloseTo(69.8, 1);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`the current peak has to be found with the meters (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'rlc-resonance');
    for (const [f, current] of [[100, '36.4'], [225, '100.0'], [400, '50.3']]) {
      await lab.set(T('Frequency of the source (Hz)', 'Frekuensi sumber (Hz)'), f);
      await lab.record();
      expect(await lab.cells()).toEqual(expect.arrayContaining([String(f), lab.n(current)]));
    }
    await lab.clean();
  });

  test(`only a full Carnot cycle is recorded (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'carnot', '&cold-reservoir-t-c-k=300&hot-reservoir-t-h-k=600&progress=60');
    await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await lab.set(T('Progress of one cycle', 'Kemajuan satu siklus'), 100);
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['600', '300', '20', '3458', '1729']));
    await lab.set(T('Cold side (K)', 'Sisi dingin (K)'), 500);
    await lab.set(T('Hot source (K)', 'Sumber panas (K)'), 400);
    await expect(lab.slider(T('Cold side (K)', 'Sisi dingin (K)'))).toHaveValue('350');
    await lab.clean();
  });

  test(`mass changes neither place nor speed of the cart (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'energy-transfers', '&height=30&progress=10');
    await lab.record();
    const light = await lab.cells();
    await lab.set(T('Mass of the cart (kg)', 'Massa kereta (kg)'), 5);
    await lab.record();
    const heavy = await lab.cells();
    expect(light.slice(5, 7)).toEqual(heavy.slice(5, 7));
    expect(Number(light[6].replace(',', '.'))).toBeGreaterThan(20);
    await page.locator('.handle-a11y__btn').last().focus();
    await page.keyboard.press('ArrowUp');
    await expect(lab.slider(T('Height of the middle hill (m)', 'Tinggi bukit tengah (m)'))).not.toHaveValue('20');
    await lab.clean();
  });

  test(`the electromagnet shows clips, not a formula (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'electromagnet', '&turns=30&cells=3');
    await lab.record();
    expect((await lab.cells()).at(-2)).toBe('0');
    await page.locator('.sim-controls').getByRole('switch').or(page.locator('.sim-controls input[type=checkbox]')).first().evaluate((el) => el.click());
    await lab.record();
    expect((await lab.cells()).at(-2)).toBe('9');
    await lab.clean();
  });

  test(`the heat clock stops, so that trials can be compared (${locale})`, async ({ page }) => {
    await page.clock.install();
    const lab = await open(page, locale, 'heat-transfer', '&stop=10');
    // This suite requests reduced motion, so the clock starts paused.
    await page.locator('.sim-controls').getByRole('button', { name: locale === 'id' ? 'Putar' : 'Play', exact: true }).click();
    await page.clock.runFor(12000);
    await lab.record();
    await page.clock.runFor(3000);
    await lab.record();
    await expect(lab.rows).toHaveCount(2);
    const cells = await lab.cells();
    expect(cells).toContain(lab.n('10.0'));
    expect(Math.abs(Number(cells.at(-2).replace(',', '.')) - 124.9)).toBeLessThan(0.6);
    await lab.clean();
  });
}
