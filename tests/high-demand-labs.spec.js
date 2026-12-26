import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const PHASE2_SIMS = [
  { path: 'chemistry/build-an-atom', idCheck: 'Rakit Atom' },
  { path: 'physics/caliper-micrometer', idCheck: 'Jangka Sorong' },
  { path: 'biology/food-tests', idCheck: 'Uji Kandungan Makanan' },
  { path: 'chemistry/flame-test', idCheck: 'Uji Nyala Api' },
];

for (const { path, idCheck } of PHASE2_SIMS) {
  test(`${path} renders cleanly in EN and ID at 360px and records lab rows`, async ({ page }) => {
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
    await expect(page.locator('h1')).toContainText(idCheck);
    const text = await page.locator('.sim-stage').innerText();
    expect(text).not.toMatch(/\bNaN\b|\bInfinity\b|\bundefined\b/);
    const overflowId = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflowId, `${path} ID 360px horizontal overflow`).toBeLessThanOrEqual(2);
    expect(errors).toEqual([]);
  });
}

test('biology/food-tests requires heating for Benedict reducing sugar positive result', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/biology/food-tests/');
  await page.locator('.sim-start__btn').click();
  await page.getByLabel('Food sample', { exact: true }).selectOption('juice');
  await page.getByRole('button', { name: 'Add all 4 reagents' }).click();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('Unheated');

  await page.getByLabel(/^Heat water bath/).check();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').nth(1)).toContainText('+');
  expect(errors).toEqual([]);
});

test('chemistry/flame-test cobalt glass filters 589 nm Na+ to reveal 404 nm K+', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/chemistry/flame-test/');
  await page.locator('.sim-start__btn').click();
  await page.getByRole('button', { name: 'Test Na⁺ + K⁺ trick' }).click();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('589 nm');

  await page.getByLabel(/^View through Cobalt-blue glass/).check();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').nth(1)).toContainText('404 nm');
  expect(errors).toEqual([]);
});
