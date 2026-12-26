import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const PHASE1_SIMS = [
  { path: 'mathematics/law-of-sines-cosines', idCheck: 'Aturan Sinus' },
  { path: 'mathematics/eigenvalues', idCheck: 'Nilai Eigen' },
  { path: 'mathematics/solids-volume', idCheck: 'Luas Permukaan' },
  { path: 'earth-space/soil-erosion', idCheck: 'Erosi Tanah' },
  { path: 'computer-science/image-convolution', idCheck: 'Konvolusi Citra' },
  { path: 'computer-science/compression', idCheck: 'Kompresi RLE' },
  { path: 'social-science/barter-vs-money', idCheck: 'Barter vs Uang' },
  { path: 'finance/discounts-tax-change', idCheck: 'Diskon, Pajak' },
];

for (const { path, idCheck } of PHASE1_SIMS) {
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

test('mathematics/law-of-sines-cosines shows 2 triangles in SSA ambiguous case and 0 when a < h', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/mathematics/law-of-sines-cosines/');
  await page.locator('.sim-start__btn').click();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('2');

  await page.getByRole('button', { name: '0 Triangles (a < h)' }).click();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').nth(1)).toContainText('0');
  expect(errors).toEqual([]);
});

test('finance/discounts-tax-change gives identical total for Discount->Tax and Tax->Discount', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/finance/discounts-tax-change/');
  await page.locator('.sim-start__btn').click();
  await page.locator('.lab-record').click();
  await page.getByRole('button', { name: 'Flip order (test!)' }).click();
  await page.locator('.lab-record').click();
  const r0 = await page.locator('.sim-stage table tbody tr').nth(0).locator('td').nth(4).innerText();
  const r1 = await page.locator('.sim-stage table tbody tr').nth(1).locator('td').nth(4).innerText();
  expect(r0).toBe(r1);
  expect(errors).toEqual([]);
});

test('social-science/barter-vs-money completes 3-step barter chain and 2-step money exchange', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/social-science/barter-vs-money/');
  await page.locator('.sim-start__btn').click();
  await page.getByRole('button', { name: /Pak Budi/ }).click();
  await page.getByRole('button', { name: /Bu Sari/ }).click();
  await page.getByRole('button', { name: /Pak Joko/ }).click();
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('Yes');
  expect(errors).toEqual([]);
});
