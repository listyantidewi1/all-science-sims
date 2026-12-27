import { expect, test } from '@playwright/test';
import { fastClock } from './fast-clock.js';
import { trackErrors } from './helpers.js';

test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const RAD = Math.PI / 180;

async function open(page, locale, slug, args = '') {
  const errors = trackErrors(page);
  await page.addInitScript(fastClock);
  await page.goto(`${locale === 'id' ? '/id' : ''}/physics/${slug}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const click = (el) => el.evaluate((node) => node.click());
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)');
  const n = (s) => (locale === 'id' ? s.replace('.', ',') : s);
  return {
    n, rows, click,
    output: page.locator('.sim-readout'),
    slider: (i) => page.locator('.sim-controls input[type=range]').nth(i),
    press: (name) => click(page.locator('.sim-controls').getByRole('button', { name })),
    advance: (s) => page.evaluate((t) => window.fastClock.advance(t), s),
    record: () => click(page.locator('.lab-record').first()),
    cell: (i) => rows.last().locator('td').nth(i),
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('cradle hands on speed, momentum and energy for any number of lifted balls', async () => {
  const { cradleTrial } = await import('../src/sims/physics/newtons-cradle/model.js');
  for (const count of [3, 5, 9]) for (let lifted = 1; lifted < count; lifted++) for (const side of ['left', 'right']) {
    const trial = cradleTrial({ count, lifted, angle: 40 * RAD, drag: 0, side });
    trial.finish();
    const v = Math.sqrt(2 * 9.81 * 0.5 * (1 - Math.cos(40 * RAD)));
    expect(trial.before.moving).toBe(lifted);
    expect(trial.after.moving).toBe(lifted);
    expect(trial.after.speed).toBeCloseTo(v, 3);
    expect(trial.after.momentum).toBeCloseTo(lifted * v, 2);
    expect(trial.after.kinetic).toBeCloseTo((lifted * v * v) / 2, 2);
    expect(trial.after.angle / RAD).toBeCloseTo(40, 1);
  }
  const slow = cradleTrial({ count: 5, lifted: 2, angle: 40 * RAD, drag: 0.3 });
  slow.finish();
  expect(slow.after.angle / RAD).toBeCloseTo(35.8, 1);
});

test('orbits agree with Kepler, conserve energy and sweep equal areas', async () => {
  const { orbitTrial, GM_SUN, KMS } = await import('../src/sims/physics/orbital-mechanics/model.js');
  for (const [mass, r, v, angle] of [[1, 1, 29.8, 90], [1, 1, 25, 90], [1, 1, 35, 90], [1, 1, 29.8, 45], [2, 1, 42.1, 90], [3.2, 0.5, 70, 90], [1, 1, 42, 90]]) {
    const trial = orbitTrial({ mass, r, v, angle });
    trial.finish();
    const a = 1 / (2 / r - (v / KMS) ** 2 / (GM_SUN * mass));
    expect(trial.end).toBe('orbit');
    expect((trial.near + trial.far) / 2 / a).toBeCloseTo(1, 5);
    expect(trial.period / Math.sqrt(a ** 3 / mass)).toBeCloseTo(1, 5);
    const [x, y, vx, vy] = trial.s;
    expect(((vx ** 2 + vy ** 2) / 2 - (GM_SUN * mass) / Math.hypot(x, y)) / trial.energy).toBeCloseTo(1, 5);
    const T = trial.period, [one, two] = [0, T / 2].map((t) => trial.sector(t, T / 12).area);
    expect(one / two).toBeCloseTo(1, 3);
  }
  const ends = (v) => { const t = orbitTrial({ mass: 1, r: 1, v, angle: 90 }); t.finish(); return t.end; };
  expect([0, 42.1, 42.2].map(ends)).toEqual(['star', 'orbit', 'escape']);
});

test('double pendulum keeps its energy and gives the same time at any frame rate', async () => {
  const { chaosTrial, energy } = await import('../src/sims/physics/double-pendulum/model.js');
  const p = { m1: 1, m2: 1, L1: 1, L2: 1 };
  const run = (degrees, delta, extra = {}) => chaosTrial({ ...p, theta1: degrees * RAD, theta2: degrees * RAD, delta, ...extra });
  for (const extra of [{}, { m1: 0.1, m2: 5, L1: 0.3, L2: 0.3 }, { m1: 5, m2: 0.1, L1: 2 }]) {
    const q = { ...p, ...extra }, trial = run(179, 1e-5, extra), start = energy(trial.a, q);
    trial.advanceTo(30);
    expect(energy(trial.a, q) / start).toBeCloseTo(1, 2);
  }
  const whole = run(120, 1e-4), frames = run(120, 1e-4), small = run(10, 1e-2), same = run(120, 0);
  for (const t of [whole, small, same]) t.advanceTo(30);
  for (let i = 1; i <= 600; i++) frames.advanceTo(i / 20);
  expect(whole.apartAt).toBeCloseTo(6.925, 2);
  expect(frames.apartAt).toBe(whole.apartAt);
  expect(small.apartAt).toBeNull();
  expect(same.gap).toBe(0);
});

for (const locale of ['en', 'id']) {
  const id = locale === 'id';

  test(`${locale} cradle records only after the far side has risen`, async ({ page }) => {
    const s = await open(page, locale, 'newtons-cradle', '&number-of-balls=5');
    await s.record();
    await expect(s.rows).toHaveCount(0);
    await s.press(id ? 'Lepaskan' : 'Let go');
    await s.advance(2);
    await s.record();
    await expect(s.rows).toHaveCount(1);
    await s.slider(1).fill('2');
    await s.record();
    await expect(s.rows).toHaveCount(1);
    await s.press(id ? 'Ke titik tertinggi' : 'Go to the highest point');
    await s.record();
    for (const [i, text] of [[1, '2'], [3, '1.51'], [4, '2'], [5, '1.51'], [6, '3.03'], [7, '2.30'], [8, '40.0']]) await expect(s.cell(i)).toHaveText(s.n(text));
    // One ball at least hangs still, also when the row gets shorter.
    await s.slider(1).fill('8');
    await expect(s.slider(1)).toHaveValue('4');
    await s.slider(0).fill('3');
    await expect(s.slider(1)).toHaveValue('2');
    await s.clean();
  });

  test(`${locale} double pendulum measures the time to separate`, async ({ page }) => {
    const s = await open(page, locale, 'double-pendulum', '&mass-1=1');
    const end = id ? 'Jalankan sampai 30 s' : 'Run to 30 s';
    for (const i of [0, 1]) await s.slider(i).fill('120');
    await page.locator('.sim-controls select').first().selectOption('4');
    await s.record();
    await expect(s.rows).toHaveCount(0);
    await s.press(end);
    await s.record();
    await expect(s.cell(3)).toHaveText(s.n('0.0001'));
    await expect(s.cell(5)).toHaveText(/^6[.,]9[23]$/);
    for (const i of [0, 1]) await s.slider(i).fill('10');
    await s.press(end);
    await s.record();
    await expect(s.cell(5)).toHaveText('–');
    await expect(s.cell(6)).toHaveText(id ? 'Tetap bersama' : 'Stayed together');
    await s.clean();
  });

  test(`${locale} orbit reports a closed path, an escape and a fall`, async ({ page }) => {
    const s = await open(page, locale, 'orbital-mechanics', '&gm-sun-mass-g=25000');
    const full = id ? 'Jalankan satu percobaan penuh' : 'Run one full trial';
    await s.slider(1).fill('35');
    await s.press(id ? 'Luncurkan' : 'Launch');
    await s.advance(1);
    await s.record();
    await expect(s.rows).toHaveCount(0);
    await s.press(full);
    await s.record();
    for (const [i, text] of [[1, '1.00'], [6, '1.00'], [7, '2.23'], [8, '2.052']]) await expect(s.cell(i)).toHaveText(s.n(text));
    await expect(s.output).toContainText(s.n('0.631') + (id ? ' dan ' : ' and ') + s.n('0.631'));
    for (const [v, text] of [['42.2', id ? 'Pergi selamanya' : 'Left for good'], ['0', id ? 'Jatuh ke bintang' : 'Fell into the star']]) {
      await s.slider(1).fill(v);
      await s.press(full);
      await s.record();
      await expect(s.cell(5)).toHaveText(text);
      await expect(s.cell(8)).toHaveText('–');
    }
    await s.clean();
  });
}

test('the lifted balls, the bobs and the launch arrow follow the arrow keys', async ({ page }) => {
  const errors = trackErrors(page);
  for (const [slug, label, slider] of [['newtons-cradle', 'Lifted balls', 2], ['double-pendulum', 'Lower bob', 1], ['orbital-mechanics', 'Launch arrow', 1]]) {
    await page.goto(`/physics/${slug}/?autostart=1`);
    const control = page.locator('.sim-controls input[type=range]').nth(slider);
    const before = await control.inputValue();
    await page.getByRole('button', { name: label }).focus();
    await page.keyboard.press('Shift+ArrowUp');
    await expect(control).not.toHaveValue(before);
  }
  expect(errors).toEqual([]);
});
