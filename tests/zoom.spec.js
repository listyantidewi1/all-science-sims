import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

const level = (page) => page.locator('.zoom__level').innerText().then((t) => parseInt(t, 10));

test('a Learn diagram opens large and zooms with buttons, wheel and keys', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/climate/ice-albedo/');
  const open = page.getByRole('button', { name: 'Enlarge' });
  await open.click();
  const dialog = page.locator('dialog.zoom');
  await expect(dialog).toBeVisible();
  expect(await level(page)).toBe(100);
  await page.keyboard.press('+'); // straight away, before any click in the window
  expect(await level(page)).toBe(150);
  await page.keyboard.press('0');
  await page.locator('.zoom [data-act=in]').click();
  const once = await level(page);
  expect(once).toBeGreaterThan(100);
  await page.locator('.zoom__stage').hover();
  await page.mouse.wheel(0, -200);
  await expect.poll(() => level(page)).toBeGreaterThan(once);
  const box = await page.locator('.zoom svg').boundingBox();
  const stage = await page.locator('.zoom__stage').boundingBox();
  expect(box.width).toBeGreaterThan(stage.width); // really larger, not squeezed to the width
  await page.keyboard.press('0');
  expect(await level(page)).toBe(100);
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(open).toBeFocused();
  expect(errors).toEqual([]);
});

test('tapping the diagram itself opens it, in Indonesian and on a sim opened from a list', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/id/climate/');
  await page.locator('a.sim-card[href*="ice-albedo"]').click();
  await page.locator('.learn__figure svg').click();
  await expect(page.getByRole('button', { name: 'Tutup' })).toBeVisible();
  await page.getByRole('button', { name: 'Tutup' }).click();
  await expect(page.locator('dialog.zoom')).toHaveCount(0);
  expect(errors).toEqual([]);
});
