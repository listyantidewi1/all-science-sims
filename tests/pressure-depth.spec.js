import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { gauge, jet } from '../src/sims/physics/liquid-pressure-depth/model.js';

test('pressure, flight and range match independent limiting cases', () => {
  expect(gauge(0, 1030)).toBe(0);
  expect(gauge(40, 1030)).toBeCloseTo(403760);
  expect(gauge(0.5, 800)).toBeCloseTo(3920);
  expect(jet(0.25, 0.25)).toBeNull();
  expect(jet(0.2, 0.25)).toBeNull();
  const [a, b, c] = [0.75, 0.5, 0.25].map(y => jet(1, y));
  expect(c.flight).toBeLessThan(b.flight);
  expect(a.flight).toBeGreaterThan(b.flight);
  expect(c.speed).toBeGreaterThan(b.speed);
  expect(a.range).toBeCloseTo(Math.sqrt(3) / 2);
  expect(c.range).toBeCloseTo(a.range);
  expect(b.range).toBeCloseTo(1);
});

test.use({ viewport: {width: 360, height: 740}, reducedMotion: 'reduce' });
for (const id of [false, true]) {
  test((id ? 'ID' : 'EN') + ' pressure worksheet follows the probe and distinguishes surface pressure', async ({page}) => {
    const errors = trackErrors(page);
    await page.goto((id ? '/id' : '') + '/physics/liquid-pressure-depth/?autostart=1');
    const local = s => id ? s.replaceAll('.', ',') : s;
    const controls = page.locator('.sim-controls');
    const readout = page.locator('.sim-readout');
    await expect(page.locator('.handle-a11y').first()).toHaveAttribute('aria-label', id ? /kamu geser/ : /Draggable handles/);
    await expect(readout).toContainText(local('B · 3.13 m/s · 1.00 m'));
    const motion = controls.getByRole('button', {name: id ? 'Jalankan gerak' : 'Play motion'});
    await motion.press('Space');
    await controls.getByRole('button', {name: id ? 'Jeda gerak' : 'Pause motion'}).press('Space');
    const depth = controls.getByLabel(id ? 'Kedalaman sensor (m)' : 'Probe depth (m)');
    const record = page.locator('.lab-record').first();
    const row = page.locator('.lab-panel tbody tr').last();
    await depth.press('Home');
    await record.click();
    await expect(row.locator('td').nth(5)).toHaveText(local('0.00'));
    await expect(row.locator('td').nth(6)).toHaveText(local('101.33'));
    await depth.fill('0.5');
    await record.click();
    await expect(row.locator('td').nth(5)).toHaveText(local('4.90'));
    await controls.locator('select').nth(1).selectOption('oil');
    await record.click();
    await expect(row.locator('td').nth(5)).toHaveText(local('3.92'));
    await controls.locator('input[type=range]').first().fill('0.2');
    await expect(depth).toHaveValue('0.2');
    await expect(readout).toContainText(id ? 'Tidak memancar' : 'No jet');
    await controls.getByRole('button', {name: /10 m/}).click();
    await expect(depth).toBeHidden();
    await record.click();
    await expect(row.locator('td').nth(5)).toHaveText(local('100.94'));
    await expect(row.locator('td').nth(6)).toHaveText(local('202.27'));
    await expect(page.locator('.lab-panel')).toContainText(id ? 'Tekanan di bawah permukaan' : 'Pressure below the surface');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}
