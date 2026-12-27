import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';

test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/earth-space/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/earth-space/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)'), controls = page.locator('.sim-controls');
  return {
    n: (s) => (locale === 'id' ? s.replaceAll('.', ',') : s),
    set: (name, value) => controls.getByRole('slider', { name, exact: true }).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value),
    pick: (name, value) => controls.getByRole('combobox', { name, exact: true }).selectOption(value),
    async row() { await page.locator('.lab-record').first().evaluate((el) => el.click()); return rows.last().locator('td').allTextContents(); },
    async clean() {
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('phases, nodes and seasonal geometry are independent measurements', async () => {
  const { sky, advance } = await model('earth-moon-sun-positions');
  const june = { earth: 180, angle: 0, node: 0, hemi: 'north' };
  const at = (angle, node = 0) => sky({ ...june, angle, node });
  expect(at(0).alignment).toBe('solar');
  expect(at(180).alignment).toBe('lunar');
  expect(at(0, 90).latitude).toBeCloseTo(-5.145, 5);
  expect(at(0, 90).alignment).toBe('off');
  expect(at(180, 90).alignment).toBe('off');
  expect([0, 45, 90, 135, 180, 270].map(a => Math.round(at(a).lit))).toEqual([0, 15, 50, 85, 100, 50]);
  expect([0, 90, 180, 270].map(a => at(a).amplitude)).toEqual([1.46, 0.54, 1.46, 0.54]);
  expect(at(0).declination).toBeCloseTo(23.44);
  expect(sky({ ...june, earth: 0 }).declination).toBeCloseTo(-23.44);
  expect(sky({ ...june, hemi: 'south' }).season).toBe(0);
  expect(advance({ ...june, angle: 45 }, 29.53063).angle).toBeCloseTo(45, 3);
});

test('parallax scales inversely and a third observation removes linear drift', async () => {
  const { observe } = await model('stellar-parallax');
  const series = (distance, drift = 0, target = 'custom') =>
    [0, 0.25, 0.5, 0.75, 1].map(t => observe({ target, distance, drift }, t).offset);
  expect(series(10)).toEqual([100, 0, -100, 0, 100]);
  for (const d of [1, 20, 40, 200]) expect(series(d)[0] - series(d)[2]).toBeCloseTo(2000 / d);
  for (const drift of [-40, 0, 20, 40]) {
    const [a, , b, , c] = series(1, drift, 'x');
    expect(c - a).toBeCloseTo(drift);
    expect(2000 / ((a + c) / 2 - b)).toBeCloseTo(25);
  }
  expect(observe({ target: 'polaris', drift: 0 }, 0).offset).toBeCloseTo(7.52);
});

test('burn signs, times, equal radii and Kepler motion in both reference frames', async () => {
  const { transfer } = await model('hohmann');
  for (const [route, first, second, hours] of [
    ['mars', 2.929, 2.636, 258.2999 * 24], ['venus', -2.532, -2.749, 145.6519 * 24],
    ['geo', 2.426, 1.467, 5.275],
  ]) {
    const a = transfer({ route }, 0), b = transfer({ route }, 1);
    expect(a.delta).toBeCloseTo(first, 3);
    expect(b.delta).toBeCloseTo(second, 3);
    expect(b.seconds / 3600).toBeCloseTo(hours, 2);
  }
  const custom = (r1, r2, t) => transfer({ route: 'custom', r1, r2 }, t);
  expect(custom(1, 3, 1).seconds).toBe(transfer({ route: 'x' }, 1).seconds);
  expect(custom(1, 1, 1)).toMatchObject({ same: true, duration: 0, delta: 0 });
  for (const [from, to] of [[0.3, 30], [5, 0.3], [1, 1.52]]) {
    const a = custom(from, to, 0), b = custom(from, to, 1);
    expect(a.x).toBeCloseTo(from);
    expect(b.x).toBeCloseTo(-to);
    expect(a.speed * from).toBeCloseTo(b.speed * to, 7);
    for (const t of [0.25, 0.5, 0.75]) {
      const r = custom(from, to, t);
      expect(r.E - r.e * Math.sin(r.E)).toBeCloseTo(t * Math.PI, 10);
      expect(r.radius).toBeCloseTo(custom(to, from, 1 - t).radius, 8);
      expect(r.before).toBe(r.after);
    }
  }
});

for (const lang of ['en', 'id']) {
  const L = (en, id) => lang === 'en' ? en : id;
  test(lang + ' · hold new Moon fixed, rotate the nodes and switch hemispheres', async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, lang, 'earth-moon-sun-positions');
    await page.getByRole('slider', { name: L('Moon angle from Sun', 'Sudut Bulan dari Matahari') }).press('Home');
    expect((await row()).slice(2, 7)).toEqual([n('0.0'), '0', n('0.00'), n('0.0'), n('1.46')]);
    await set(L('Node line rotation', 'Putaran garis simpul'), 90);
    await pick(L('Hemisphere for seasons', 'Belahan Bumi untuk musim'), 'south');
    const r = await row();
    expect(r[4]).toMatch(/^-5[.,]1[45]$/);
    expect(r.slice(7, 10)).toEqual([L('South', 'Selatan'), n('23.44'), L('Winter', 'Musim dingin')]);
    await clean();
  });

  test(lang + ' · measure star X at three dates without revealing distance', async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, lang, 'stellar-parallax');
    await pick(L('Target', 'Sasaran'), 'x');
    await set(L('Proper motion (mas/year)', 'Gerak diri (mas/tahun)'), 20);
    const time = L('Month', 'Bulan');
    for (const [t, y] of [[0, 40], [50, -30], [100, 60]]) {
      await set(time, t);
      const r = await row();
      expect([r[2], r[4], r[6]]).toEqual(['?', n((0.12 * t).toFixed(2)), n(y.toFixed(2))]);
    }
    await clean();
  });

  test(lang + ' · separate solar and Earth radii, hide orbit X and handle identical circles', async ({ page }) => {
    const { n, set, pick, row, clean } = await open(page, lang, 'hohmann');
    const route = L('Route', 'Rute'), time = L('Time through transfer', 'Persentase waktu transfer');
    await pick(route, 'geo');
    const slider = page.getByRole('slider', { name: time });
    await slider.press('End');
    const geo = await row();
    expect([geo[2], geo[7], geo[9], geo[10]]).toEqual(['km', n('5.28'), n('1.608'), n('3.075')]);
    await pick(route, 'x');
    await set(time, 100);
    const x = await row();
    expect([x[2], x[4], x[6]]).toEqual(['AU', '?', n('516.55')]);
    await pick(route, 'custom');
    await set(L('Arrival radius', 'Jari-jari tujuan'), 1);
    await expect(slider).toBeHidden();
    expect((await row())[6]).toBe(n('0.00'));
    await clean();
  });
}

test('touch drag changes lunar phase without changing the season', async ({ page }) => {
  const { clean } = await open(page, 'en', 'earth-moon-sun-positions');
  const canvas = page.locator('.sim-stage canvas').first();
  await canvas.evaluate(el => el.scrollIntoView({ block: 'center' }));
  const handles = page.locator('.handle-a11y__btn');
  await expect(handles).toHaveCount(2);
  const [earth, moon] = await handles.evaluateAll(els => els.map(el => {
    const b = el.getBoundingClientRect();
    return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
  }));
  const radius = Math.hypot(moon.x - earth.x, moon.y - earth.y);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, ...touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints });
  await touch('touchStart', moon);
  await touch('touchMove', { x: earth.x, y: earth.y - radius });
  await touch('touchEnd');
  await expect(page.getByRole('slider', { name: 'Moon angle from Sun' })).toHaveValue('90');
  await expect(page.getByRole('slider', { name: 'Earth from December solstice' })).toHaveValue('180');
  await clean();
});
