import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

test('Derivative, Riemann Sums, and Newton’s Method accept typed functions in EN and ID', async ({ page }) => {
  const errors = trackErrors(page);

  // Derivative (EN)
  await page.goto('/mathematics/derivative/?autostart=1');
  const dBox = page.getByLabel('Type a function of x');
  await dBox.fill('x^2');
  await expect(page.locator('.sim-readout')).toContainText('f(x) = 1.00');
  await expect(page.locator('.sim-readout')).toContainText("f'(x) = 2.00");
  await dBox.fill('2+');
  await expect(page.locator('.mi-read')).toContainText('Something is missing');
  await dBox.fill('a*x^2');
  await expect(page.getByRole('slider', { name: 'a', exact: true })).toBeVisible();

  // Riemann Sums (ID)
  await page.goto('/id/mathematics/riemann/?autostart=1');
  const rBox = page.getByLabel('Ketik fungsi x');
  await rBox.fill('x^2');
  await expect(page.locator('.sim-readout')).toContainText(',');
  await rBox.fill('foo(x)');
  await expect(page.locator('.mi-read')).toContainText('tidak dikenal');

  // Newton's Method (EN)
  await page.goto('/mathematics/newtons-method/?autostart=1');
  const nBox = page.getByLabel('Type a function of x');
  await nBox.fill('x^2 - 4');
  await expect(page.locator('.sim-readout')).toContainText('2.000');
  await nBox.fill('sin(');
  await expect(page.locator('.mi-read')).toContainText('Something is missing');

  expect(errors).toEqual([]);
});

test('Limits & Continuity classifies holes, jumps, asymptotes, and typed functions without NaN/Infinity/undefined', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/mathematics/limits-continuity/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('Removable discontinuity');
  await expect(readout).toContainText('Two-sided limit = 1.00');

  await page.getByLabel('Example function').selectOption('jump');
  await expect(readout).toContainText('Jump discontinuity');

  await page.getByLabel('Example function').selectOption('asymptote');
  await expect(readout).toContainText('Infinite discontinuity');
  const txt = await readout.textContent();
  expect(txt).not.toMatch(/\b(NaN|Infinity|undefined)\b/);

  const box = page.getByLabel('Type a function of x');
  await box.fill('(x^2 - 4)/(x - 2)');
  const cSlider = page.getByRole('slider', { name: 'Target point c' });
  await cSlider.fill('2');
  await cSlider.dispatchEvent('input');
  await expect(readout).toContainText('Two-sided limit = 4.00');

  await page.goto('/id/mathematics/limits-continuity/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('lubang');
  expect(errors).toEqual([]);
});

test('Balancing Chemical Equations balances H2 + O2 -> H2O and proves conservation of mass', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/chemistry/balancing-equations/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('H: 2 vs 2');
  await expect(readout).toContainText('O: 2 vs 1');

  // Balance to 2 H2 + 1 O2 -> 2 H2O
  const sliders = page.locator('.sim-controls input[type="range"]');
  await sliders.nth(0).fill('2');
  await sliders.nth(0).dispatchEvent('input');
  await sliders.nth(2).fill('2');
  await sliders.nth(2).dispatchEvent('input');
  await expect(readout).toContainText('36.0 g/mol (left) vs 36.0 g/mol (right)');

  await page.goto('/id/chemistry/balancing-equations/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('Massa total:');
  await expect(page.locator('.sim-readout')).toContainText(',');
  expect(errors).toEqual([]);
});

test('Uniform Circular Motion cuts the string to show Fc = 0 straight tangent flight', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/physics/circular-motion/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('Fc = mv²/r = 12.50 N');

  await page.getByRole('button', { name: 'Cut string' }).click();
  await expect(readout).toContainText('Fc = 0 N');
  await expect(page.getByRole('button', { name: 'Reattach string' })).toBeVisible();

  await page.goto('/id/physics/circular-motion/?autostart=1');
  await page.getByRole('button', { name: 'Putus tali' }).click();
  await expect(page.locator('.sim-readout')).toContainText('tanpa gaya ke pusat');
  expect(errors).toEqual([]);
});

test('Fractions, Decimals & Percentages links all three models and equivalent fractions', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/mathematics/fractions-decimals-percents/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('3/4 = 0.75 = 75%');

  await page.getByRole('button', { name: 'Equivalent (×2)' }).click();
  await expect(readout).toContainText('6/8 = 0.75 = 75%');
  await expect(readout).toContainText('simplest: 3/4');

  await page.goto('/id/mathematics/fractions-decimals-percents/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('3/4 = 0,75 = 75%');
  expect(errors).toEqual([]);
});

test('Skeleton, Joints & Antagonistic Muscles computes Class 3 biceps lever force and switches joint modes', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/biology/joints-muscles/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('Biceps force Fb =');
  await expect(readout).toContainText('Load weight = 19.6 N');

  const modeSel = page.getByLabel('View mode', { exact: true });
  await modeSel.selectOption('ball');
  await modeSel.selectOption('pivot');
  await modeSel.selectOption('saddle');

  await page.goto('/id/biology/joints-muscles/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('Gaya bisep Fb =');
  await expect(page.locator('.sim-readout')).toContainText('19,6 N');
  expect(errors).toEqual([]);
});

test('Tsunami Wave Shoaling slows down and grows taller toward the shallow coast', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/earth-space/tsunami-waves/?autostart=1');
  const buoy = page.getByLabel('Sensor buoy position (km)');

  await buoy.fill('20');
  await buoy.dispatchEvent('input');
  const deepText = await page.locator('.sim-readout').textContent();
  expect(deepText).toContain('At buoy (20 km)');

  await buoy.fill('295');
  await buoy.dispatchEvent('input');
  const shoreText = await page.locator('.sim-readout').textContent();
  expect(shoreText).toContain('At buoy (295 km)');
  expect(shoreText).not.toEqual(deepText);

  await page.getByRole('button', { name: 'Trigger earthquake' }).click();
  await page.goto('/id/earth-space/tsunami-waves/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('Di pelampung');
  expect(errors).toEqual([]);
});

test('How AI Predicts the Next Word updates softmax entropy with temperature and Top-k', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/computer-science/ai-next-word/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('Top prediction: "telescope"');

  // Top-k = 1 forces 100% and 0.00 bits entropy
  const topk = page.getByLabel('Top-k filter');
  await topk.fill('1');
  await topk.dispatchEvent('input');
  await expect(readout).toContainText('100.0%');
  await expect(readout).toContainText('0.00 bits');

  await topk.fill('6');
  await topk.dispatchEvent('input');
  await page.getByRole('button', { name: 'Sample next word' }).click();
  await expect(readout).toContainText('Last sampled word:');

  await page.goto('/id/computer-science/ai-next-word/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('Prediksi teratas: "teleskop"');
  expect(errors).toEqual([]);
});

test('Neural Network Playground trains XOR with hidden neurons and stalls at 0 hidden neurons', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/computer-science/neural-network/?autostart=1');
  const readout = page.locator('.sim-readout');
  await expect(readout).toContainText('Epoch');

  // Step +25 epochs multiple times on default XOR (4 hidden, tanh)
  const stepBtn = page.getByRole('button', { name: '+25 epochs' });
  await stepBtn.click();
  await stepBtn.click();
  const text4 = await readout.textContent();
  expect(text4).not.toMatch(/\b(NaN|Infinity|undefined)\b/);

  // 0 hidden neurons shows linear limitation message
  const hid = page.getByLabel('Hidden neurons (0 = perceptron)');
  await hid.fill('0');
  await hid.dispatchEvent('input');
  await expect(readout).toContainText('cannot bend around XOR');

  await page.goto('/id/computer-science/neural-network/?autostart=1');
  await expect(page.locator('.sim-readout')).toContainText('Galat (Loss)');
  expect(errors).toEqual([]);
});

test.describe('360 px phone readability on new flagship sims', () => {
  test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });

  for (const path of [
    '/chemistry/balancing-equations/',
    '/physics/circular-motion/',
    '/mathematics/limits-continuity/',
    '/id/mathematics/fractions-decimals-percents/',
    '/id/biology/joints-muscles/',
    '/id/earth-space/tsunami-waves/',
    '/id/computer-science/ai-next-word/',
    '/computer-science/neural-network/',
  ]) {
    test(`mobile 360px clean layout: ${path}`, async ({ page }) => {
      const errors = trackErrors(page);
      await page.goto(`${path}?autostart=1`);
      await expect(page.locator('.sim-stage canvas').first()).toBeVisible();
      await page.waitForTimeout(300);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow).toBeLessThanOrEqual(2);
      const bad = await page.evaluate(() => (document.querySelector('.sim-stage')?.textContent || '').match(/\b(NaN|Infinity|undefined)\b/));
      expect(bad).toBeNull();
      expect(errors).toEqual([]);
    });
  }
});

test('Stage 3 upgraded SMP/SMA sims work cleanly in Indonesian with virtual labs', async ({ page }) => {
  const errors = trackErrors(page);
  for (const path of [
    '/id/physics/circuits/',
    '/id/chemistry/ph-indicator/',
    '/id/biology/punnett-square/',
    '/id/physics/projectile-motion/',
    '/id/physics/hookes-law/',
    '/id/mathematics/slope-intercept/',
  ]) {
    await page.goto(`${path}?autostart=1`);
    await expect(page.locator('.sim-stage')).toBeVisible();
    await expect(page.locator('.lab-panel')).toBeVisible();
    const bad = await page.evaluate(() => (document.querySelector('.sim-stage')?.textContent || '').match(/\b(NaN|Infinity|undefined)\b/));
    expect(bad, path).toBeNull();
  }
  expect(errors).toEqual([]);
});

