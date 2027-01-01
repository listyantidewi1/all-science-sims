import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { lift } from '../src/sims/physics/hydraulic-lift/model.js';
import { lever } from '../src/sims/physics/lever-classes/model.js';
import { gauge, jet } from '../src/sims/physics/liquid-pressure-depth/model.js';
import { cradleTrial } from '../src/sims/physics/newtons-cradle/model.js';

test.use({ viewport: { width: 360, height: 840 }, hasTouch: true, reducedMotion: 'reduce' });

test('hydraulic travel conserves volume and stops below the threshold', () => {
  for (const [ratio, F1, d1, up] of [[1,500,30,30], [10,50,15,1.5], [100,10,0.5,0.005], [10,40,30,0]]) {
    const r = lift({ A1: 10, ratio, F1, d1, load: 'box' });
    expect(r.up).toBeCloseTo(up, 8);
    expect(r.A2 * r.up).toBeCloseTo(10 * r.down, 8);
  }
});

test('all four levers reach the threshold at equal initial moments', () => {
  for (const [id, load, arm, effort] of [['class1',200,60,100], ['class2',200,100,80], ['class3',20,40,100], ['forearm',50,5,350]]) {
    const s = { lever: id, load, arm, effort };
    expect(lever(s).lifts).toBe(true);
    expect(lever({ ...s, effort: effort - 5 }).lifts).toBe(false);
    expect(lever(s).rise * load).toBeCloseTo(lever(s).move * effort, 8);
  }
});

test('complementary holes land together at full level with different speeds', () => {
  expect(jet(1,0.25).range).toBeCloseTo(Math.sqrt(0.75), 8);
  expect(jet(1,0.75).range).toBeCloseTo(jet(1,0.25).range, 8);
  expect(jet(1,0.75).speed).toBeLessThan(jet(1,0.25).speed);
  expect(jet(1,0.5).range).toBeCloseTo(1, 8);
  expect(jet(0.75,0.75)).toBeNull();
  expect(gauge(40,1030)).toBeCloseTo(403760, 6);
});

test('stopping at impact preserves the later peak for either release side', () => {
  for (const side of ['left','right']) for (const angle of [5,40,60]) {
    const config = { side, count: 9, lifted: 8, angle: angle*Math.PI/180, drag: 0.6 };
    const a = cradleTrial(config), b = cradleTrial(config);
    a.toImpact();
    expect(a.done).toBe(false);
    expect(a.after.angle).toBeNull();
    expect(a.after.moving).toBe(8);
    expect(a.after.speed).toBeCloseTo(a.before.speed, 2);
    a.finish();
    b.finish();
    expect(a.after).toEqual(b.after);
    expect(a.after.angle).toBeLessThan(config.angle);
  }
});

for (const locale of ['en','id']) {
  const id = locale === 'id';
  const n = value => id ? value.replace('.', ',') : value;
  async function open(page, slug) {
    const errors = trackErrors(page);
    await page.goto((id ? '/id/' : '/') + 'physics/' + slug + '/?autostart=1');
    await page.locator('.sim-stage canvas').first().waitFor();
    return async () => {
      expect(await page.evaluate(() => document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
      await expect(page.locator('.sim-stage')).not.toContainText(/NaN|Infinity/);
      expect(errors).toEqual([]);
    };
  }
  test(locale + ' tiny hydraulic rise remains visible in the recorded row', async ({page}) => {
    const done = await open(page,'hydraulic-lift');
    const sliders = page.locator('.sim-controls input[type=range]');
    await sliders.nth(1).press('End');
    await sliders.nth(3).press('ArrowRight');
    await expect(page.locator('.sim-readout')).toContainText(n('0.05 mm'));
    await page.locator('.lab-record').first().click();
    await expect(page.locator('.lab-panel tbody tr').last().locator('td').nth(6)).toHaveText(n('0.05'));
    await done();
  });
  test(locale + ' moments follow the effort and forearm setting', async ({page}) => {
    const done = await open(page,'lever-classes');
    const out = page.locator('.sim-readout');
    await expect(out).toContainText('60 N·m / 30 N·m');
    await page.locator('.sim-controls select').first().selectOption('forearm');
    await expect(out).toContainText(n('17.50 N·m / 2 N·m'));
    await page.locator('.sim-controls input[type=range]').nth(1).fill('440');
    await expect(out).toContainText(n('17.50 N·m')+' / '+n('17.60 N·m'));
    await done();
  });
  test(locale + ' water at hole A stops its jet and leaves B and C tied', async ({page}) => {
    const done = await open(page,'liquid-pressure-depth');
    await page.locator('.sim-controls input[type=range]').first().fill('0.75');
    const out = page.locator('.sim-readout');
    await expect(out).toContainText(id ? 'A · Tidak memancar' : 'A · No jet');
    await expect(out).toContainText(n('B · 2.21 m/s · ')+n('0.71 m'));
    await expect(out).toContainText(n('C · 3.13 m/s · ')+n('0.71 m'));
    await done();
  });
  test(locale + ' freeze the first impact then reach the peak by keyboard', async ({page}) => {
    const done = await open(page,'newtons-cradle');
    await page.locator('.sim-controls input[type=range]').nth(1).fill('2');
    const impact = page.getByRole('button',{name: id ? 'Berhenti saat tumbukan pertama' : 'Stop at first impact'});
    await impact.press('Space');
    const out = page.locator('.sim-readout');
    await expect(out).toContainText((id ? 'Bergerak keluar' : 'Moving out') + n(': 2 × 1.51 m/s'));
    const peak = id ? 'Puncak pertama' : 'First peak';
    await expect(out).toContainText(peak+' · –');
    await page.getByRole('button',{name: id ? 'Ke titik tertinggi' : 'Go to the highest point'}).press('Enter');
    await expect(out).toContainText(peak+n(' · 40.0°'));
    await impact.press('Enter');
    await expect(out).toContainText(peak+' · –');
    await done();
  });
}
