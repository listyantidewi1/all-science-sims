import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

// The shared lab panel, tried on one sim: predict, steps, measure, conclude, and the sheets for paper.
const start = async (page, address = '/physics/snell/') => {
  await page.goto(address);
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.lab-panel')).toBeVisible();
};
const setFirstSlider = (page, part) => page.locator('.sim-controls input[type="range"]').first().evaluate((el, f) => {
  el.value = Number(el.min) + f * (el.max - el.min);
  el.dispatchEvent(new Event('input', { bubbles: true }));
}, part);
const rows = (page) => page.locator('.lab-table tbody tr:has(.lab-num)');

test('the panel has its own row, and Record is also beside the controls', async ({ page }) => {
  const errors = trackErrors(page);
  await start(page);
  await expect(page.locator('.sim-stage > .lab-panel')).toHaveCount(1);
  const quick = page.locator('.sim-controls .lab-quick .btn');
  for (const part of [0.2, 0.5, 0.8]) { await setFirstSlider(page, part); await quick.click(); }
  await expect(rows(page)).toHaveCount(3);
  await expect(page.locator('.sim-controls .lab-quick__said')).toContainText('Row 3 recorded');
  await expect(page.locator('.lab-graph__dot')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('everything is kept after a reload; Clear data empties it and Undo brings it back', async ({ page }) => {
  await start(page);
  await page.locator('.lab-answer--predict').fill('It bends more.');
  await page.locator('.lab-record').click();
  await page.locator('.lab-procedure input').first().check();
  await page.locator('.lab-answer--conclude').fill('It does.');
  await start(page);
  await expect(page.locator('.lab-saved-hint')).toContainText('Restored from last time');
  await expect(page.locator('.lab-recall')).toHaveText('Your prediction: “It bends more.”');
  await expect(page.locator('.lab-answer--conclude')).toHaveValue('It does.');
  await expect(page.locator('.lab-procedure input').first()).toBeChecked();
  await expect(rows(page)).toHaveCount(1);

  await page.getByRole('button', { name: 'Clear data' }).click();
  await expect(rows(page)).toHaveCount(0);
  await expect(page.locator('.lab-answer--predict')).toHaveValue('');
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(rows(page)).toHaveCount(1);
  await expect(page.locator('.lab-answer--predict')).toHaveValue('It bends more.');
});

// The graph is drawn while the panel is still being built, so this failed when only one row was tried.
test('a sim with saved rows and a graph opens again after a reload', async ({ page }) => {
  const errors = trackErrors(page);
  await start(page);
  for (const part of [0.2, 0.5, 0.8]) { await setFirstSlider(page, part); await page.locator('.lab-record').click(); }
  await expect(page.locator('.lab-graph__dot')).toHaveCount(3);
  await start(page);
  await expect(rows(page)).toHaveCount(3);
  await expect(page.locator('.lab-graph__dot')).toHaveCount(3);
  await page.locator('.lab-record').click();
  await expect(rows(page)).toHaveCount(4);
  expect(errors).toEqual([]);
});

test('prints the results, or an empty worksheet, and cleans up afterwards', async ({ page }) => {
  await page.addInitScript(() => { window.print = () => { window.printed = document.querySelector('.print-sheet')?.outerHTML; }; });
  await start(page);
  await page.locator('.lab-answer--predict').fill('<b>More</b>');
  await setFirstSlider(page, 0.2); await page.locator('.lab-record').click();
  await setFirstSlider(page, 0.8); await page.locator('.lab-record').click();
  await page.getByRole('button', { name: 'Print results' }).click();
  await expect.poll(() => page.evaluate(() => window.printed ?? '')).toContain('&lt;b&gt;More&lt;/b&gt;');
  expect(await page.evaluate(() => [document.querySelectorAll('.print-sheet tbody tr').length, document.querySelectorAll('.print-sheet .lab-graph__dot').length, document.querySelectorAll('.print-sheet img').length])).toEqual([2, 2, 1]);
  await page.evaluate(() => { window.printed = ''; window.dispatchEvent(new Event('afterprint')); });
  await expect(page.locator('.print-sheet')).toHaveCount(0);

  await page.getByRole('button', { name: 'Print empty worksheet' }).click();
  await expect.poll(() => page.evaluate(() => window.printed ?? '')).toContain('print-sheet__grid');
  expect(await page.evaluate(() => window.printed.includes('More'))).toBe(false);
});

test('the empty worksheet has a row for every test of a long lab', async ({ page }) => {
  await page.addInitScript(() => { window.print = () => { window.rowsPrinted = document.querySelectorAll('.print-sheet tbody tr').length; }; });
  await start(page, '/physics/magnets/');
  await page.getByRole('button', { name: 'Print empty worksheet' }).click();
  await expect.poll(() => page.evaluate(() => window.rowsPrinted)).toBe(16);
});

test('is in Indonesian with a decimal comma, and fits a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await start(page, '/id/physics/pendulum/');
  await expect(page.locator('.lab-panel')).toContainText('Prediksi');
  await setFirstSlider(page, 0.35);
  await page.locator('.lab-quick--phone .btn').click();
  await expect(rows(page).first().locator('td').nth(1)).toHaveText(/^\d,\d+$/);
  await expect(page.locator('.sim-controls .value').first()).toHaveText(/^\d,\d+$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
});

test('a picture says what it shows to a screen reader, and the mistake link names the page', async ({ page }) => {
  await start(page, '/physics/double-slit/'); // describes nothing itself, so the page does
  await expect(page.getByRole('img', { name: /^Picture of the simulation/ })).toHaveCount(1);
  await start(page); // describes its own picture, with the numbers
  await expect(page.getByRole('img', { name: /θ₁ = 30\.0°/ })).toHaveCount(1);
  const link = page.getByRole('link', { name: 'Found a mistake? Tell us' });
  await expect(link).toHaveAttribute('href', /issues\/new\?title=physics%2Fsnell/);
});

test('deleting a row keeps the keyboard in the table, and the message beside Record follows', async ({ page }) => {
  await start(page);
  for (const part of [0.2, 0.5, 0.8]) { await setFirstSlider(page, part); await page.locator('.lab-record').click(); }
  await page.locator('.lab-del').first().focus();
  await page.keyboard.press('Enter');
  await expect(rows(page)).toHaveCount(2);
  await expect(page.locator('.lab-del').first()).toBeFocused();
  await expect(page.locator('.sim-controls .lab-quick__said')).toHaveText('Row 1 deleted.');
  await page.getByRole('button', { name: 'Clear data' }).click();
  await expect(page.locator('.sim-controls .lab-quick__said')).toHaveText('Everything in this lab is cleared.');
});

test('Indonesian tables: numbers take the comma, Python code and zero do as they should', async ({ page }) => {
  await start(page, '/id/computer-science/variables-types/');
  await page.getByRole('tab', { name: 'Tipe data' }).click();
  await page.getByRole('button', { name: 'float("7.5")' }).click();
  await page.locator('.lab-record').click();
  await expect(rows(page).first()).toContainText('float("7.5")');
  await start(page, '/id/biology/photosynthesis/');
  await page.locator('.sim-controls input[type="range"]').nth(1).evaluate((el) => { el.value = el.min; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await expect(page.locator('.sim-controls .value').nth(1)).toHaveText(/^0,000%/);
});
