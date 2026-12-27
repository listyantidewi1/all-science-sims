import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const NEW_SIMS = [
  { path: 'chemistry/isotopes', idCheck: 'Isotop' },
  { path: 'chemistry/redox', idCheck: 'Bilangan Oksidasi' },
  { path: 'chemistry/solubility-product', idCheck: 'Hasil Kali Kelarutan' },
  { path: 'chemistry/natural-indicators', idCheck: 'Indikator Alami' },
  { path: 'biology/blood-types', idCheck: 'Golongan Darah' },
  { path: 'biology/flower-pollination', idCheck: 'Penyerbukan' },
  { path: 'biology/plant-transpiration', idCheck: 'Transpirasi' },
  { path: 'biology/ecological-succession', idCheck: 'Suksesi Ekologis' },
];

for (const { path, idCheck } of NEW_SIMS) {
  test(`${path} renders cleanly in EN and ID at 360px and records lab rows`, async ({ page }) => {
    const errors = trackErrors(page);
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/${path}/`);
    await page.locator('.sim-start__btn').click();
    await expect(page.locator('.sim-stage canvas')).toBeVisible();
    if (path === 'biology/flower-pollination') {
      await page.locator('.lab-record').click();
      await expect(page.locator('.lab-panel tbody .lab-num')).toHaveCount(0);
      await page.locator('.sim-controls select').first().selectOption('dispersal');
    }
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-panel tbody .lab-num')).toHaveCount(1);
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

test('biology/blood-types mystery patients and donor-recipient compatibility behave accurately', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/biology/blood-types/');
  await page.locator('.sim-start__btn').click();
  await page.getByLabel('Blood sample', { exact: true }).selectOption('M1');
    if (path === 'biology/flower-pollination') {
      await page.locator('.lab-record').click();
      await expect(page.locator('.lab-panel tbody .lab-num')).toHaveCount(0);
      await page.locator('.sim-controls select').first().selectOption('dispersal');
    }
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('Smooth / Clump / Clump');

  await page.getByLabel('Mode', { exact: true }).selectOption('transfusion');
  await page.getByLabel('Donor RBC type', { exact: true }).selectOption('O+');
  await page.getByLabel('Recipient blood type', { exact: true }).selectOption('O-');
    if (path === 'biology/flower-pollination') {
      await page.locator('.lab-record').click();
      await expect(page.locator('.lab-panel tbody .lab-num')).toHaveCount(0);
      await page.locator('.sim-controls select').first().selectOption('dispersal');
    }
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').nth(1)).toContainText('Mismatch · D');
  expect(errors).toEqual([]);
});

test('chemistry/solubility-product flips from dissolved to precipitate when [I-] rises', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/chemistry/solubility-product/?salt=PbI2&log-cat=-3&log-an=-4');
  await page.locator('.sim-start__btn').click();
    if (path === 'biology/flower-pollination') {
      await page.locator('.lab-record').click();
      await expect(page.locator('.lab-panel tbody .lab-num')).toHaveCount(0);
      await page.locator('.sim-controls select').first().selectOption('dispersal');
    }
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').first()).toContainText('Dissolved');

  await page.getByRole('slider', { name: /Anion/ }).evaluate((el) => {
    el.value = '-2';
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
    if (path === 'biology/flower-pollination') {
      await page.locator('.lab-record').click();
      await expect(page.locator('.lab-panel tbody .lab-num')).toHaveCount(0);
      await page.locator('.sim-controls select').first().selectOption('dispersal');
    }
  await page.locator('.lab-record').click();
  await expect(page.locator('.sim-stage table tbody tr').nth(1)).toContainText('Precipitate');
  expect(errors).toEqual([]);
});
