import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

// cv.readout(): the numbers that belong to a picture stand as text under it, not in a box on it.
const start = async (page, address) => {
  await page.goto(address);
  await page.locator('.sim-start__btn').click();
};
const lines = (page) => page.locator('.sim-readout p').allInnerTexts();

test('the numbers stand under the picture and follow the sliders', async ({ page }) => {
  const errors = trackErrors(page);
  await start(page, '/engineering/heat-sink/');
  const strip = page.locator('.sim-readout');
  await expect(strip).toHaveCount(1);
  await expect.poll(() => lines(page)).toEqual(['P = 65 W', 'R_θ = 0.50 K/W', 'T_ss = 57.5 °C']);
  const [picture, text] = [await page.locator('.sim-stage canvas').boundingBox(), await strip.boundingBox()];
  expect(text.y).toBeGreaterThanOrEqual(picture.y + picture.height - 1);
  await page.locator('.sim-controls input[type="range"]').first().evaluate((el) => { el.value = 100; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await expect.poll(() => lines(page)).toEqual(['P = 100 W', 'R_θ = 0.50 K/W', 'T_ss = 75.0 °C']);
  expect(errors).toEqual([]);
});

test('the key of a chart becomes coloured marks', async ({ page }) => {
  await start(page, '/finance/black-scholes/');
  await expect(page.locator('.sim-readout .is-mark')).toHaveCount(2);
  const colours = await page.locator('.sim-readout .is-mark').evaluateAll((all) => all.map((e) => e.style.background));
  expect(new Set(colours).size).toBe(2);
});

test('numbers that no longer count are taken away', async ({ page }) => {
  await start(page, '/psychology/reaction-time/');
  const canvas = page.locator('.sim-stage canvas').first();
  const strip = page.locator('.sim-readout p');
  await expect(strip).toHaveCount(0);
  await canvas.click();
  // The picture turns green after a random wait: then press.
  await expect.poll(() => canvas.evaluate((c) => c.getContext('2d').getImageData(4, 4, 1, 1).data[1]), { timeout: 9000, intervals: [50] }).toBeGreaterThan(150);
  await canvas.click();
  await expect(strip.first()).toContainText('Trials: 1');
  await page.getByRole('button', { name: 'Reset trials' }).click();
  await expect(strip).toHaveCount(0);
});

test('the numbers are printed with the picture', async ({ page }) => {
  await page.addInitScript(() => { window.print = () => { window.printed = document.querySelector('.print-sheet__numbers')?.textContent; }; });
  await start(page, '/engineering/heat-sink/');
  await expect(page.locator('.sim-readout p')).toHaveCount(3);
  await page.locator('.lab-record').click();
  await page.getByRole('button', { name: 'Print results' }).click();
  await expect.poll(() => page.evaluate(() => window.printed)).toBe('P = 65 W · R_θ = 0.50 K/W · T_ss = 57.5 °C');
});
