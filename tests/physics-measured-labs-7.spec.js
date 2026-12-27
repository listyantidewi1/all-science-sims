import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Coulomb's Law, Capacitor, Charge in a Magnetic Field, Standing Waves.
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

test('the electric force is the slope of the energy, and three charges leave no net push', async () => {
  const { charges, K } = await model('coulombs-law');
  const s = { q1: 3, q2: 5, second: 'set', r: 0.3, third: '1', q3: -4, x3: 0.42, y3: 0.17 }, d = 1e-6;
  const energy = (r) => { const { all: [a, b, c] } = charges({ ...s, r }); return K * 1e-12 * (a.q * b.q / Math.hypot(a.x - b.x, a.y - b.y) + b.q * c.q / Math.hypot(b.x - c.x, b.y - c.y)); };
  const { net } = charges(s);
  expect(net[1].x).toBeCloseTo(-(energy(0.3 + d) - energy(0.3 - d)) / (2 * d), 5);
  for (const axis of ['x', 'y']) expect(net[0][axis] + net[1][axis] + net[2][axis]).toBeCloseTo(0, 12);
});

test('the plates obey the circuit equation, and an isolated charge stays', async () => {
  const { capacitor } = await model('capacitor');
  const s = { area: 300, gap: 0.6, sheet: 'paper', volts: 120, battery: 'on', rc: '1', resistor: 3 };
  for (const part of [0.02, 0.2, 0.45, 0.55, 0.8]) {
    const r = capacitor(s, part), dt = r.tau * 1e-4, current = r.C * (r.at(r.t + dt) - r.at(r.t - dt)) / (2 * dt);
    expect(current * 3e6 + r.V).toBeCloseTo(part < 0.5 ? 120 : 0, 4);
    expect(r.half).toBeGreaterThanOrEqual(5 * r.tau);
  }
  const off = (more) => capacitor({ area: 100, gap: 1, sheet: 'air', volts: 100, battery: 'off', rc: '0', ...more });
  expect(off({ gap: 2 }).Q).toBeCloseTo(off({}).Q, 18); expect(off({ gap: 2 }).V).toBeCloseTo(200, 9);
  expect(capacitor({ ...s, rc: '0', sheet: 'air', gap: 0.1, volts: 300 }).spark).toBe(false);
  expect(capacitor({ ...s, rc: '0', sheet: 'air', gap: 0.1, volts: 301 }).spark).toBe(true);
});

test('the drawn paths follow the Lorentz force, and the straight beam does not depend on the particle', async () => {
  const { lorentz, place, PARTICLES, E_CHARGE } = await model('lorentz-force');
  for (const [name, E, out] of [['proton', 0, 1], ['electron', 0, -1], ['alpha', 3e4, 1], ['unknown', 6e4, -1]]) {
    const p = PARTICLES[name][0], B = 0.1, v = 4.2e5, a = p.q * E_CHARGE / p.m, n = 20000, dt = Math.PI / Math.abs(a * B) / n;
    let x = 0, y = 0, vx = v, vy = 0; // a step by step solution of m·a = q(E + v × B)
    for (let i = 0; i < n; i++) {
      const f = (ux, uy) => [a * uy * B * out, a * (E * out - ux * B * out)], [ax, ay] = f(vx, vy), mx = vx + ax * dt / 2, my = vy + ay * dt / 2, [bx, by] = f(mx, my);
      x += mx * dt; y += my * dt; vx += bx * dt; vy += by * dt;
    }
    const [X, Y] = place(n * dt, p, v, B, E, out), size = Math.hypot(X, Y);
    expect(Math.hypot(X - x, Y - y) / size).toBeLessThan(1e-5);
  }
  for (const particle of ['proton', 'alpha', 'unknown', 'ms-ne']) for (const side of ['0', '1']) for (const path of lorentz({ particle, B: 0.2, side, selector: '1', field: 84 }, 1).paths) { expect(path.hits).toBe(true); expect(path.landing).toBeCloseTo(0, 9); }
});

test('the pipe adds up all reflections, and its ends behave as open or closed ends', async () => {
  const { standing } = await model('standing-waves-pipes');
  const s = { gas: 'air', length: 0.8, f: 300, tension: 50, mu: 2 };
  for (const system of ['open-open', 'open-closed', 'string']) {
    const r = standing({ ...s, system }), k = 2 * Math.PI * 300 / r.v, far = system === 'open-closed' ? 1 : -1, x = 0.3;
    // Waves that have travelled x, 2L − x, 2L + x, …; each is turned over at an open end and at the driver.
    let re = 0, im = 0;
    for (let n = 0; n < 400; n++) for (const [path, sign] of [[2 * n * 0.8 + x, (-far) ** n], [2 * (n + 1) * 0.8 - x, far * (-far) ** n]]) { const a = sign * Math.exp(-0.08 * path / 0.8); re += a * Math.cos(k * path); im -= a * Math.sin(k * path); }
    expect(Math.hypot(...r.pressure(x)) / Math.sinh(0.08)).toBeCloseTo(Math.hypot(re, im), 9);
  }
  expect(Math.hypot(...standing({ ...s, system: 'open-open' }).pressure(0.8))).toBeCloseTo(0, 12);
  expect(Math.hypot(...standing({ ...s, system: 'open-closed' }).motion(0.8))).toBeCloseTo(0, 12);
});

for (const locale of ['en', 'id']) {
  const T = (en, id) => (locale === 'id' ? id : en);

  test(`the unknown charge is not printed, but its force is (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'coulombs-law', '&second=hidden&r=0.3');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['?', lab.n('1.748'), T('to the left', 'ke kiri')]));
    await lab.clean();
  });

  test(`plates without a battery keep their charge (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'capacitor', '&battery=off&gap-mm=2');
    await expect(page.getByRole('button', { name: T('Play', 'Putar'), exact: true })).toBeHidden(); // nothing moves here
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('200.0'), lab.n('8.86')]));
    await lab.clean();
  });

  test(`a flight counts only after the landing (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'lorentz-force', '&progress=50');
    await lab.record(); await expect(lab.rows).toHaveCount(0);
    await page.goto(`${locale === 'id' ? '/id' : ''}/physics/lorentz-force/?autostart=1&progress=100`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('8.3517'), T('below', 'di bawah'), lab.n('327.972')]));
    await page.goto(`${locale === 'id' ? '/id' : ''}/physics/lorentz-force/?autostart=1&particle=electron&progress=100`); await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining([lab.n('0.0045'), T('above', 'di atas')]));
    await lab.clean();
  });

  test(`a closed pipe is loud at three times its lowest note (${locale})`, async ({ page }) => {
    const lab = await open(page, locale, 'standing-waves-pipes', '&system=open-closed&f=257');
    await lab.record();
    expect(await lab.cells()).toEqual(expect.arrayContaining(['257', '100', T('air', 'udara')]));
    await lab.clean();
  });
}
