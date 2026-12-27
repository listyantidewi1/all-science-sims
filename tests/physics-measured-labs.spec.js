import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

// Labs in which the pupil measures and the sim gives no formula result: Springs, Doppler, Snell, Inclined Plane, Atwood.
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
    set: (name, value) => page.locator('.sim-controls').getByRole('slider', { name, exact: true }).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value),
    record: () => page.locator('.lab-record').first().evaluate((el) => el.click()),
    cells: () => rows.last().locator('td').allTextContents(),
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('the spring agrees with a step-by-step calculation, damped or not', async () => {
  const { spring, motion } = await model('springs-shm');
  for (const [m, k, b, A] of [[1, 8, 0, 1], [1, 8, 1, 1], [0.1, 30, 3, 2], [1, 1, 2, 1], [1, 8, 12, 1], [5, 1, 15, 2]]) {
    let x = A, v = 0;
    const h = 1e-4, acc = (p, q) => (-k * p - b * q) / m;
    for (let i = 0; i < 20000; i++) { const xm = x + (h / 2) * v, vm = v + (h / 2) * acc(x, v); x += h * vm; v += h * acc(xm, vm); }
    expect(motion({ m, k, b, A }, 2).x).toBeCloseTo(x, 5);
    expect(motion({ m, k, b, A }, 2).v).toBeCloseTo(v, 5);
  }
  for (const [m, k, seconds] of [[1, 8, 2.221], [4, 8, 4.443], [1, 18, 1.481]]) {
    const r = spring({ m, k, b: 0, A: 1 }, 1);
    expect(r.clock / r.swings).toBeCloseTo(seconds, 3);
  }
  expect(spring({ m: 1, k: 8, b: 6, A: 1 }, 1).period).toBe(null);
  expect(spring({ m: 1, k: 8, b: 5.6, A: 1 }, 1).period).not.toBe(null);
});

test('timed crests give the Doppler shift, and silence before a supersonic source', async () => {
  const { passing } = await model('doppler');
  for (const v of [5, 50, 170, 255, 335]) for (const f of [0.5, 2, 5]) {
    const r = passing({ v, c: 340, f, d: 0 }, 1);
    expect(r.before / ((f * 340) / (340 - v))).toBeCloseTo(1, 6);
    expect(r.after / ((f * 340) / (340 + v))).toBeCloseTo(1, 6);
  }
  const fast = passing({ v: 400, c: 340, f: 2, d: 0 }, 1);
  expect(fast.before).toBe(null);
  expect(fast.after).toBeCloseTo((2 * 340) / 740, 6);
  expect(passing({ v: 400, c: 340, f: 2, d: 0 }, 0.4).arrived).toBe(0);
  // Every setting gives readings, also at the ends of the sliders.
  for (let v = 0; v <= 500; v += 25) for (const c of [100, 250, 400]) for (const f of [0.5, 5]) for (const d of [0, 400]) {
    const r = passing({ v, c, f, d }, 1);
    if (v < c) expect(r.before).toBeGreaterThan(0); else expect(r.before).toBe(null);
    if (v) expect(r.after).toBeGreaterThan(0);
  }
});

test('refraction, the ramp and the pulley agree with separate calculations', async () => {
  const { refract } = await model('snell');
  for (const [top, bottom, angle, out] of [['air', 'glass', 30, 19.5], ['air', 'glass', 60, 35.3], ['air', 'block', 60, 31.5], ['water', 'air', 48.5, 86.4]]) expect(refract({ top, bottom, angle }).out).toBeCloseTo(out, 1);
  expect(refract({ top: 'water', bottom: 'air', angle: 49 }).out).toBe(null);
  expect(refract({ top: 'glass', bottom: 'glass', angle: 89 }).out).toBeCloseTo(89, 6);

  const { ramp } = await model('inclined-plane');
  for (const mass of [0.5, 5, 50]) {
    expect(ramp({ angle: 16.5, mass, muS: 0.3, muK: 0.25 }, 1).slides).toBe(false);
    expect(ramp({ angle: 17, mass, muS: 0.3, muK: 0.25 }, 1).slides).toBe(true);
    const r = ramp({ angle: 30, mass, muS: 0.3, muK: 0.25 }, 1); // 9.8 (0.5 − 0.25 · 0.8660)
    expect(r.time).toBeCloseTo(Math.sqrt(20 / 2.7783), 3);
    expect(r.s).toBeCloseTo(10, 9);
  }
  expect(ramp({ angle: 0, mass: 5, muS: 0, muK: 0 }, 1).slides).toBe(false);

  const { atwood } = await model('atwood');
  for (const [m1, m2, a, force] of [[5, 5, 0, 49], [6, 4, 1.96, 47.04], [4, 6, -1.96, 47.04], [15, 0.5, 9.168, 9.48]]) {
    const r = atwood({ m1, m2 }, 1);
    expect(r.a).toBeCloseTo(a, 3);
    expect(r.tension).toBeCloseTo(force, 2);
    expect(m1 * 9.8 - r.tension).toBeCloseTo(m1 * r.a, 9);
    expect(r.tension - m2 * 9.8).toBeCloseTo(m2 * r.a, 9);
  }
});

for (const [locale, w] of [
  ['en', { end: 'Progress', k: 'Stiffness k (N/m)', b: 'Damping (N·s/m)', v: 'Source speed (m/s)', angle: 'Ramp angle θ (°)', muS: 'Static friction μₛ', muK: 'Kinetic friction μₖ', m1: 'Mass m₁ (kg)', wait: 'Play to the end first', creep: 'without swinging', gone: 'No refracted ray', yes: 'yes', no: 'no' }],
  ['id', { end: 'Kemajuan', k: 'Kekakuan k (N/m)', b: 'Redaman (N·s/m)', v: 'Kelajuan sumber (m/s)', angle: 'Sudut bidang θ (°)', muS: 'Gesekan statis μₛ', muK: 'Gesekan kinetis μₖ', m1: 'Massa m₁ (kg)', wait: 'Putar sampai selesai', creep: 'tanpa berayun', gone: 'Tidak ada sinar bias', yes: 'ya', no: 'tidak' }],
]) {
  test(`springs and Doppler are measured, not looked up (${locale})`, async ({ page }) => {
    let lab = await open(page, locale, 'springs-shm');
    await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await lab.set(w.k, 18); await lab.set(w.end, 100); await lab.record();
    expect((await lab.cells()).slice(5, 8)).toEqual(['6', lab.n('8.89'), lab.n('1.481')]);
    await lab.set(w.b, 15); await lab.set(w.end, 100); await lab.record();
    await expect(page.locator('.lab-record').first()).toContainText(w.creep);
    await lab.clean();

    lab = await open(page, locale, 'doppler');
    await lab.record();
    await expect(page.locator('.lab-record').first()).toContainText(w.wait);
    for (const [v, before, after] of [[255, '8.00', '1.14'], [400, '–', '0.92']]) {
      await lab.set(w.v, v); await lab.set(w.end, 100); await lab.record();
      expect((await lab.cells()).slice(5, 7)).toEqual([lab.n(before), lab.n(after)]);
    }
    await lab.clean();
  });

  test(`rays, ramp and pulley record what is seen (${locale})`, async ({ page }) => {
    let lab = await open(page, locale, 'snell', '&medium-1-top=water&medium-2-bottom=air&angle-of-incidence=48.5');
    await lab.record();
    expect((await lab.cells()).slice(3, 5)).toEqual([lab.n('48.5'), lab.n('86.4')]);
    await page.locator('.handle-key, .drag-handle, button[aria-label="Incoming ray"], button[aria-label="Sinar datang"]').first().press('ArrowLeft');
    await expect(page.getByRole('img', { name: new RegExp(w.gone) })).toHaveCount(1);
    await lab.record();
    expect((await lab.cells())[4]).toBe('–');
    await lab.clean();

    lab = await open(page, locale, 'inclined-plane', '&ramp-angle=16.5');
    for (const [angle, slides, a] of [[16.5, w.no, '0.00'], [40, w.yes, '4.42']]) {
      await lab.set(w.angle, angle); await lab.set(w.end, 100); await lab.record();
      const cells = await lab.cells();
      expect([cells[5], cells[7]]).toEqual([slides, lab.n(a)]);
    }
    await lab.set(w.muK, 0.5); // a sliding block is never held better than a resting one
    await expect(page.locator('.sim-controls').getByRole('slider', { name: w.muS })).toHaveValue('0.5');
    await lab.clean();

    lab = await open(page, locale, 'atwood');
    await lab.set(w.m1, 8); await lab.record();
    await expect(lab.rows).toHaveCount(0);
    await lab.set(w.end, 100); await lab.record();
    expect((await lab.cells()).slice(3, 8)).toEqual(['5.0', '11.0', '0.82', '4.45', '42.76'].map(lab.n));
    await lab.clean();
  });
}
