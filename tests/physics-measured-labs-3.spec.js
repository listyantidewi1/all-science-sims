import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Hydraulic Lift, Lever Classes, Pressure in Solids, Speed Distance Time, Motion Graphs.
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

test('the lift needs load ÷ ratio, and gives back in distance what it saves in force', async () => {
  const { lift, LOADS } = await model('hydraulic-lift');
  for (const load of Object.keys(LOADS)) for (const ratio of [1, 7, 20, 100]) for (const A1 of [1, 10, 100]) {
    const F = LOADS[load] / ratio, s = { A1, ratio, load, d1: 20 };
    expect(lift({ ...s, F1: F * 0.999 })).toMatchObject({ lifts: false, down: 0, up: 0 });
    const r = lift({ ...s, F1: F });
    expect(r.lifts).toBe(true);
    expect(r.up * r.A2).toBeCloseTo(r.down * A1, 9); // same volume of liquid
    expect(F * r.down).toBeCloseTo(LOADS[load] * r.up, 6); // same work
  }
});

test('levers balance by moments, and the smaller force has the longer path', async () => {
  const { lever, LEVERS } = await model('lever-classes');
  for (const [id, v] of Object.entries(LEVERS)) for (const arm of [v.from, v.arm, v.to]) {
    const effort = (v.load * v.loadArm) / arm;
    expect(lever({ lever: id, load: v.load, effort: effort * 0.999, arm }).lifts).toBe(false);
    const r = lever({ lever: id, load: v.load, effort, arm });
    expect(r.lifts).toBe(true);
    expect(effort * r.move).toBeCloseTo(v.load * r.rise, 6);
  }
});

test('the depth follows force ÷ area until the hard floor', async () => {
  const { press, area } = await model('pressure-solids');
  for (const [force, A, firmness, depth] of [[600, 200, 2, 15], [600, 400, 2, 7.5], [300, 200, 2, 7.5], [600, 1000, 2, 3], [800, 2500, 2, 1.6], [400, 200, 2, 10], [5, 0.01, 20, 20], [1000, 0.01, 0.5, 20]]) {
    const r = press({ power: Math.log10(A), force, firmness });
    expect(r.A).toBe(A); expect(r.depth).toBeCloseTo(depth, 9); expect(r.bottom).toBe(depth === 20);
  }
  // Areas named in the texts can be set with the slider.
  const steps = Array.from({ length: 301 }, (_, i) => area(-2 + i * 0.02));
  for (const A of [400, 600, 1000]) expect(steps).toContain(A);
});

test('races end, meet and wait where the arithmetic says', async () => {
  const { race, SPEEDS, TRACK } = await model('speed-distance-time');
  const r = race({ a: 10, second: 'runner', b: 15, head: 60 }, 10 / 35);
  expect(r.t).toBeCloseTo(10, 9); expect(r.A).toBeCloseTo(100, 9); expect(r.B).toBeCloseTo(100, 9);
  for (const second of [...Object.keys(SPEEDS), '1', '0']) for (const a of [1, 10, 30]) for (const head of [0, 50, 100]) {
    const e = race({ a, second, b: 7, head });
    expect(e.A).toBeCloseTo(TRACK, 9); expect(e.doneA).toBe(true);
    if (second === '0') expect(e.B).toBe(null); else { expect(e.B).toBeCloseTo(TRACK, 9); expect(e.endB * e.speed + head).toBeCloseTo(TRACK, 9); }
  }
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`the hydraulic lift leaves a load that is too heavy where it is (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'hydraulic-lift', '&load=car&ratio=20&f1=590&d1=20');
    await expect(page.locator('body')).toContainText(T('The load does not move', 'Beban tidak bergerak'));
    await lab.set(T('Force on the small piston (N)', 'Gaya pada piston kecil (N)'), 600);
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['10', '200', '600', lab.n('20.0'), lab.n('10.0')]));
    await lab.clean();
  });

  test(`each lever has its own arms and smallest effort (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'lever-classes', '&lever=class3&effort=100');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['20', '200', '100', '40']));
    await page.locator('.sim-controls select').first().selectOption('forearm');
    await expect(lab.slider(T('Effort arm: fulcrum to effort (cm)', 'Lengan kuasa: titik tumpu ke kuasa (cm)'))).toHaveValue('4');
    await lab.set(T('Effort arm: fulcrum to effort (cm)', 'Lengan kuasa: titik tumpu ke kuasa (cm)'), 90);
    await expect(lab.slider(T('Effort arm: fulcrum to effort (cm)', 'Lengan kuasa: titik tumpu ke kuasa (cm)'))).toHaveValue('12');
    await lab.clean();
  });

  test(`pressing records a depth and no pressure (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'pressure-solids');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['600', '200', lab.n('15.0')]));
    await expect(page.locator('.lab-table thead')).not.toContainText(T('Pressure', 'Tekanan'));
    await page.locator('.sim-controls select').first().selectOption('snowshoe');
    await lab.record();
    expect(await lab.cells()).toContain(lab.n('1.2'));
    await lab.clean();
  });

  test(`the stopwatch gives times and distances, not speeds (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'speed-distance-time', '&speed-a=10&race=cyclist&head-start=40&progress=100');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('20.0'), lab.n('200.0'), '40']));
    await expect(page.locator('.lab-table thead')).not.toContainText(T('speed', 'kelajuan'), { ignoreCase: true });
    await lab.clean();
  });

  test(`motion graphs read two moments of one journey (${locale})`, async ({ page }) => {
    await page.clock.install();
    const lab = await open(page, locale, 'motion-graphs', '&preset=slowing&time-a=5&time-b=15');
    await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await page.locator('.sim-controls').getByRole('button', { name: T('Start', 'Mulai'), exact: true }).evaluate((el) => el.click());
    await page.clock.runFor(22000);
    await lab.record();
    const cells = await lab.cells();
    expect(cells).toEqual(expect.arrayContaining([lab.n('5.0'), lab.n('12.0'), lab.n('15.0'), lab.n('4.0')]));
    const number = (label) => Number(cells[label].replace(',', '.'));
    const at = cells.indexOf(lab.n('5.0')) + 1;
    expect(Math.abs(number(at) - 70)).toBeLessThan(0.6);
    expect(Math.abs(number(at + 3) - 150)).toBeLessThan(0.6);
    await lab.clean();
  });
}
