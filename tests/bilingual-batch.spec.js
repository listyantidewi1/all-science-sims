import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const PHASE3_SIMS = [
  { path: 'physics/pendulum', idControl: 'Panjang tali L (m)' },
  { path: 'physics/buoyancy', idControl: 'Massa jenis benda (g/cm³)' },
  { path: 'chemistry/gas-laws', idControl: 'Suhu T (K)' },
  { path: 'biology/osmosis', idControl: 'Garam sisi kiri' },
  { path: 'biology/photosynthesis', idControl: 'Intensitas cahaya' },
  { path: 'mathematics/pythagorean', idControl: 'Sisi tegak a' },
];

for (const { path, idControl } of PHASE3_SIMS) {
  test(`${path} works cleanly in EN & ID at 360px with localized controls, decimal commas, and lab recording`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 360, height: 740 });

    await page.goto(`/${path}/`);
    await page.locator('.sim-start__btn').click();
    await expect(page.locator('.sim-stage canvas')).toBeVisible();
    await page.locator('.lab-record').click();
    await expect(page.locator('.sim-stage table tbody tr')).toHaveCount(1);
    const overflowEn = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflowEn, `${path} EN 360px horizontal overflow`).toBeLessThanOrEqual(2);

    await page.goto(`/id/${path}/`);
    await page.locator('.sim-start__btn').click();
    await expect(page.locator('.sim-stage canvas')).toBeVisible();
    await expect(page.locator('.sim-controls')).toContainText(idControl);
    await page.locator('.lab-record').click();
    const rowText = await page.locator('.sim-stage table tbody tr').first().innerText();
    expect(rowText).toContain(',');
    const stageText = await page.locator('.sim-stage').innerText();
    expect(stageText).not.toMatch(/\bNaN\b|\bInfinity\b|\bundefined\b/);
    const overflowId = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflowId, `${path} ID 360px horizontal overflow`).toBeLessThanOrEqual(2);
    expect(errors).toEqual([]);
  });
}

test('physics/pendulum preserves legacy deep-link key ?length-l-m=2 in EN and ID', async ({ page }) => {
  const errors = trackErrors(page);
  for (const url of ['/physics/pendulum/?length-l-m=2', '/id/physics/pendulum/?length-l-m=2']) {
    await page.goto(url);
    await page.locator('.sim-start__btn').click();
    const firstSliderVal = await page.locator('.sim-controls input[type="range"]').first().inputValue();
    expect(Number(firstSliderVal)).toBeCloseTo(2, 2);
  }
  expect(errors).toEqual([]);
});

test('biology/osmosis compares numeric solute concentrations (fixes "9" > "15" string bug)', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/biology/osmosis/');
  await page.locator('.sim-start__btn').click();
  // Pause so particle counts stay fixed while checking direction for ~15% left vs ~9% right
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('slider', { name: 'Salt left' }).fill('35');
  await page.getByRole('slider', { name: 'Salt right' }).fill('20');
  // Unpause 1 tick? Actually labPanel reads countSide(saltParticles), which updates in step(); unpause briefly
  await page.getByRole('button', { name: 'Play' }).click();
  await page.waitForTimeout(120);
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('R → L');
  expect(errors).toEqual([]);
});

test('mathematics/pythagorean syncs presets, sliders, and localized lab table', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/id/mathematics/pythagorean/');
  await page.locator('.sim-start__btn').click();
  await page.getByRole('button', { name: '5-12-13' }).click();
  await expect(page.getByLabel('Sisi tegak a')).toHaveValue('12');
  await expect(page.getByLabel('Sisi datar b')).toHaveValue('5');
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('13,00');
  expect(errors).toEqual([]);
});
