import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';

// The microscope shows photographs at their true size: what a student sees and reads has to agree.
const open = async (page, query = '', prefix = '') => {
  await page.goto(`${prefix}/biology/microscope/${query}`);
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.sim-stage')).not.toContainText(/Loading the photograph|Memuat foto/);
};
const slider = (page, name) => page.getByRole('slider', { name });
const set = (page, name, value) => slider(page, name).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value);

/** Mean brightness, share of dark pixels and sharpness (mean step between neighbours) in the middle of the view. */
const look = (page) => page.locator('.sim-stage canvas').evaluate(async (canvas) => {
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))); // the last change is drawn in the next frame
  const c = document.createElement('canvas'); c.width = c.height = 160;
  const ratio = canvas.width / canvas.clientWidth, tall = canvas.clientWidth < canvas.clientHeight * 1.2;
  const R = tall ? Math.min(canvas.clientWidth / 2 - 8, (canvas.clientHeight - 108) / 2) : Math.min(canvas.clientHeight / 2 - 12, canvas.clientWidth * 0.35);
  const x = tall ? canvas.clientWidth / 2 : R + 14, y = tall ? R + 8 : canvas.clientHeight / 2, s = R * 1.2 * ratio;
  c.getContext('2d').drawImage(canvas, x * ratio - s / 2, y * ratio - s / 2, s, s, 0, 0, 160, 160);
  const d = c.getContext('2d').getImageData(0, 0, 160, 160).data, g = [];
  for (let i = 0; i < d.length; i += 4) g.push((d[i] + d[i + 1] + d[i + 2]) / 3);
  let edge = 0, top = 0, bottom = 0;
  g.forEach((v, i) => { if (i % 160) edge += Math.abs(v - g[i - 1]); if (v < 90) { if (i < g.length / 2) top++; else bottom++; } });
  return { mean: g.reduce((a, b) => a + b, 0) / g.length, sharp: edge / g.length, top, bottom };
});

test('every slide shows a photograph at every power', async ({ page }) => {
  test.setTimeout(180_000);
  const errors = trackErrors(page);
  await open(page);
  const allSlides = [
    'letter', 'onion', 'mitosis', 'stem', 'monocot-stem', 'woody-stem', 'dicot-leaf', 'stomata', 'dicot-root', 'monocot-root',
    'blood', 'cheek', 'skeletal-muscle', 'cardiac-muscle', 'smooth-muscle', 'compact-bone', 'cartilage', 'trachea', 'motor-neuron', 'adipose',
    'paramecium', 'pondwater', 'bacteria',
  ];
  for (const slide of allSlides) {
    await page.getByLabel('Slide', { exact: true }).selectOption(slide);
    for (const objective of ['0', '1', '2', '3']) {
      await page.getByLabel('Objective lens').selectOption(objective);
      await set(page, 'Light', objective > 1 ? 100 : 40);
      await page.getByRole('button', { name: 'Focus for me' }).click();
      await expect(page.locator('.sim-stage')).toContainText('✓ Sharp');
      const { sharp, mean } = await look(page);
      expect(sharp, `${slide} ${objective}: something to see`).toBeGreaterThan(0.25);
      expect(mean).toBeGreaterThan(20);
    }
  }
  expect(errors).toEqual([]);
});

test('focus, light and magnification work as on a real microscope', async ({ page }) => {
  await open(page, '?slide=onion&objective=1');
  const stage = page.locator('.sim-stage');
  await expect(stage).toContainText('10× × 10× = 100×');
  await expect(stage).toContainText('1.50 mm = 1,500 µm');
  await page.getByRole('button', { name: 'Focus for me' }).click();
  await expect(stage).toContainText('✓ Sharp');
  const sharp = await look(page);
  await set(page, 'Coarse focus knob', 80);
  await expect(stage).toContainText('Blurred: turn the coarse focus knob');
  expect((await look(page)).sharp).toBeLessThan(sharp.sharp / 2);
  await set(page, 'Coarse focus knob', 6);
  await set(page, 'Fine focus knob', -1);
  await expect(stage).toContainText('✓ Sharp');

  await page.getByLabel('Objective lens').selectOption('2'); // the stronger lens needs the fine knob and more light
  await expect(stage).toContainText('Blurred: turn the fine focus knob');
  await set(page, 'Fine focus knob', -9.4);
  await expect(stage).toContainText('✓ Sharp');
  expect((await look(page)).mean).toBeLessThan(sharp.mean - 15);
  await set(page, 'Light', 10);
  await expect(stage).toContainText('Too dark');
  await set(page, 'Coarse focus knob', 40);
  await expect(stage).toContainText('Use only the fine knob with it');
  await expect(stage).toContainText('Too dark'); // the warning does not hide the advice
  await set(page, 'Light', 60);
  await expect(stage).not.toContainText('Use only the fine knob with it');
});

test('the letter e is upside down, and the picture goes the other way than the slide', async ({ page }) => {
  await open(page, '?slide=letter');
  const e = await look(page); // an upright e has its bar and its closed bowl in the upper half; here they are in the lower half
  expect(e.bottom).toBeGreaterThan(e.top * 1.2);
  await set(page, /towards you/, -0.6); // the slide comes towards you: the letter goes up, away from you
  const near = await look(page);
  expect(near.top).toBeGreaterThan(near.bottom * 2);
  await set(page, /towards you/, 0.6);
  const far = await look(page);
  expect(far.bottom).toBeGreaterThan(far.top * 2);
});

test('the ruler measures in micrometres and can be moved with the keyboard', async ({ page }) => {
  await open(page, '?slide=onion&objective=2&ruler=1');
  await page.locator('.lab-record').click();
  const measured = (row) => page.locator('.sim-stage table tbody tr').nth(row).locator('td').nth(-2); // the last cell holds the delete button
  await expect(measured(0)).toHaveText('150.0'); // 0.8 of half of 375 µm
  const end = page.getByRole('button', { name: 'Second end of the ruler' });
  await end.focus();
  for (let i = 0; i < 5; i++) await page.keyboard.press('Shift+ArrowLeft');
  await page.locator('.lab-record').click();
  expect(Number(await measured(1).textContent())).toBeLessThan(140);
});

test('the slide stops where the stem was not photographed, and says so', async ({ page }) => {
  await open(page, '?slide=stem&objective=1');
  await page.getByLabel('Objective lens').selectOption('3');
  await expect(page.locator('.sim-stage')).toContainText('was not photographed with this lens');
  await expect(slider(page, /left/)).not.toHaveValue('0');
  await set(page, /towards you/, 0);
  await expect(page.locator('.sim-stage')).toContainText('The photograph ends here');
});

test('is in Indonesian, with decimal commas, and names its sources', async ({ page }) => {
  await open(page, '?slide=cheek&objective=2', '/id');
  await expect(page.locator('.sim-stage')).toContainText('Perbesaran total: 10× × 40× = 400×');
  await expect(page.locator('.sim-stage')).toContainText('0,375 mm = 375 µm');
  await expect(page.locator('.sim-stage a[href*="commons.wikimedia.org"]')).toContainText('CC BY 4.0');
  await expect(page.locator('.sim-stage select optgroup')).toHaveCount(3);
  await page.getByLabel('Preparat', { exact: true }).selectOption('bacteria');
  await expect(page.locator('.sim-stage a[href*="commons.wikimedia.org"]')).toContainText('CC0');
});

test('a link to the onion with the strongest lens opens at the same place', async ({ page, context }) => {
  await open(page, '?slide=onion&objective=2&x=0.6&y=-0.4&light=100');
  await page.getByLabel('Objective lens').selectOption('3');
  await set(page, /left/, 0.65);
  const x = await slider(page, /left/).inputValue(), y = await slider(page, /towards you/).inputValue();
  expect(Math.abs(x - 0.6)).toBeLessThan(0.12);
  const link = await page.evaluate(async () => {
    let copied = '';
    navigator.clipboard.writeText = async (text) => { copied = text; };
    [...document.querySelectorAll('button')].find((b) => /Copy link/.test(b.textContent)).click();
    await new Promise((done) => setTimeout(done, 100));
    return copied;
  });
  const other = await context.newPage();
  await open(other, new URL(link).search);
  await expect(slider(other, /left/)).toHaveValue(x);
  await expect(slider(other, /towards you/)).toHaveValue(y);
});

test('a photograph that did not load can be asked for again', async ({ page }) => {
  await page.route('**/blood*.webp', (route) => route.abort());
  await page.goto('/biology/microscope/?slide=blood');
  await page.locator('.sim-start__btn').click();
  await expect(page.locator('.sim-stage')).toContainText('The photograph did not load');
  await page.unroute('**/blood*.webp');
  await page.getByRole('button', { name: 'Try again' }).click();
  await expect(page.locator('.sim-stage')).not.toContainText('did not load');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeHidden();
});

test('rows of the lab are read in the language of the page', async ({ page }) => {
  await open(page, '?slide=onion&objective=0&count=12');
  await page.locator('.lab-record').click();
  const cells = page.locator('.sim-stage table tbody tr').first();
  await expect(cells).toContainText('Onion skin (epidermis)4×3,75012312.5–');
  await open(page, '', '/id');
  await expect(cells).toContainText('Epidermis bawang bombai4×3.75012312,5–');
});

test('a second finger does not pull the picture away', async ({ page }) => {
  await open(page, '?slide=blood&objective=2');
  const at = await page.locator('.sim-stage canvas').evaluate((canvas) => {
    const box = canvas.getBoundingClientRect(), x = box.left + box.width * 0.3, y = box.top + box.height / 2;
    const send = (type, id, dx) => canvas.dispatchEvent(new PointerEvent(type, { pointerId: id, isPrimary: id === 5, clientX: x + dx, clientY: y, bubbles: true }));
    send('pointerdown', 5, 0);
    send('pointerdown', 6, 100);
    send('pointermove', 6, 120);
    send('pointermove', 5, 10);
    send('pointermove', 6, 140);
    send('pointerup', 6, 140);
    send('pointerup', 5, 10);
    return canvas.clientHeight;
  });
  const moved = (10 / (2 * (at / 2 - 12))) * 0.375; // mm
  expect(Math.abs(Number(await slider(page, /left/).inputValue()) + moved)).toBeLessThan(0.004);
});
