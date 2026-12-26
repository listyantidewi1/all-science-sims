import { test, expect } from '@playwright/test';
import { parseFunction, MathError } from '../src/lib/mathexpr.js';
import { study, slope } from '../src/sims/mathematics/function-plotter/graph.js';
import { trackErrors } from './helpers.js';

const at = (text, x, values) => parseFunction(text).compile(values)(x);
const graphOf = (text) => { const e = parseFunction(text); return study(e.compile(), e.cuts(), -6, 6, 800); };

test('typed functions are read the way people write them', () => {
  const { sin, cos, E, PI } = Math;
  for (const [text, x, y, values] of [
    ['x^2', 2, 4], ['2x+1', -2, -3], ['sin(x)/x', 2, sin(2)/2], ['1/x', -2, -0.5],
    ['tan(x)', PI/4, 1], ['sqrt(x)', 4, 2], ['ln(x)', E, 1], ['e^(-x^2)', 2, Math.exp(-4)],
    ['abs(x)', -3, 3], ['3sin(x)', PI/2, 3], ['asin(x)', 1, PI/2], ['acos(x)', 0, PI/2], ['atan(x)', 1, PI/4], ['exp(x)', 0, 1],
    ['1e-3x', 2, .002], ['(-8)^(1e0/3)', 0, -2], ['cot(x)', 1e-20, 1e20], ['max(x; 0,5)', 0, .5],
    ['2x^2+3x-1', 2, 13], ['-x^2', 3, -9], ['2^3^2', 0, 512], ['1/2x', 4, 2], ['1/(2x)', 4, 0.125], ['x^-2', 2, 0.25], ['3 - -x', 1, 4], ['x : 2', 4, 2],
    ['sin 2x', 1, sin(2)], ['sinx cosx', 1, sin(1) * cos(1)], ['sin²x', 1, sin(1) ** 2], ['sin^-1 x', 0.5, Math.asin(0.5)], ['Sin(X)', 1, sin(1)], ['x/2 sin x', 2, sin(2)],
    ['√x', 9, 3], ['√(x+1)', 8, 3], ['x^(1/3)', -8, -2], ['x^(2/3)', -8, 4], ['0,5x', 2, 1], ['max(x, 2.5)', 1, 2.5],
    ['ln e^x', 3, 3], ['log x', 1000, 3], ['log2(x)', 8, 3], ['²log x', 8, 3], ['2πx', 1, 2 * PI], ['xe^x', 1, E],
    ['y = |x-3|/2', 1, 1], ['f(x) = 2|x|+|x-1|', -2, 7], ['||x|-2|', 1, 1], ['ax² + b', 2, 11, { a: 2, b: 3 }],
  ]) expect(at(text, x, values), text).toBeCloseTo(y, 9);
});

test('what is not a function of x is explained in both languages', () => {
  for (const text of ['', '2+', 'sin(', 'foo(x)', '[x+1)', 'max'.repeat(60) + 'z', 'x^', '(x+1', 'x+1)', 'x^2+y^2=1', 'x=3', 'y', 'sinus x', 'x2', 'sin', '|x', 'x!', 'x>2', '()', '1, 2', '@', 'alert(1)', 'constructor', '('.repeat(150), 'x'.repeat(300)]) {
    let error = null;
    try { parseFunction(text); } catch (e) { error = e; }
    expect(error, text).toBeInstanceOf(MathError);
    expect(error.text.en && error.text.id, text).toBeTruthy();
  }
});

test('roots, turning points, asymptotes and holes are where they should be', () => {
  const cubic = graphOf('x^3 - 4x');
  expect(cubic.roots).toEqual([-2, 0, 2]);
  expect(cubic.turns.map((p) => p.high)).toEqual([true, false]);
  expect(cubic.turns[1].x).toBeCloseTo(2 / Math.sqrt(3), 5);
  expect(graphOf('1/(x^2-4)').walls).toEqual([-2, 2]);
  expect(graphOf('tan x')).toMatchObject({ ends: [], turns: [] });
  expect(graphOf('tan x').walls).toHaveLength(4);
  expect(graphOf('1/x').roots).toEqual([]);
  expect(graphOf('ln x').walls).toEqual([0]);
  const hole = graphOf('(x^2-1)/(x-1)');
  expect(hole.walls).toEqual([]);
  expect(hole.ends).toHaveLength(1);
  expect(hole.ends[0].filled).toBe(false);
  expect(hole.ends[0].y).toBeCloseTo(2, 3);
  expect(graphOf('sin(x)/x').ends).toHaveLength(1);
  expect(graphOf('sin(x)/x').ends[0].filled).toBe(false);
  expect(graphOf('sin(x)/x').ends[0].y).toBeCloseTo(1, 3);
  expect(graphOf('e^(-x^2)').turns).toHaveLength(1);
  expect(graphOf('abs(x)').turns[0].x).toBeCloseTo(0, 6);
  expect(graphOf('sin(x)/0').roots).toEqual([]);
  expect(graphOf('sin(x)/0').lines).toEqual([]);
  expect(graphOf('1/0').lines).toEqual([]);
  expect(graphOf('√(4-x²)').roots).toEqual([-2, 2]);
  expect(graphOf('5').turns).toEqual([]);
  expect(graphOf('sin(1000x)').wild).toBe(true);
  expect(slope(parseFunction('x^2').compile(), 3)).toBeCloseTo(6, 6);
  expect(slope(parseFunction('|x|').compile(), 0)).toBeNull();
});

test('undefined intermediate values remain undefined and do not become real graph points', () => {
  for (const [text, x] of [
    ['1/x', 0], ['sin(x)/x', 0], ['tan(x)', Math.PI/2], ['tan(x)', 5*Math.PI/2], ['cot(x)', Math.PI], ['sqrt(x)', -1], ['ln(x)', 0],
    ['1/(1/x)', 0], ['(1/x)^0', 0], ['1/0', 1], ['exp(1000)', 1],
  ]) expect(Number.isNaN(at(text, x)), text).toBe(true);
  for (const text of ['1/0', '1/(x-x)', 'exp(1000)', 'sqrt(-1)']) expect(graphOf(text).lines, text).toEqual([]);
  for (const text of ['sin(x)/x', '1/(1/x)', '1/x', 'tan(x)']) {
    const g = graphOf(text);
    const cuts = text === 'tan(x)' ? g.walls : [0];
    for (const cut of cuts) {
      expect(g.lines.some((l) => l[0][0] < cut && l.at(-1)[0] > cut), text).toBe(false);
    }
    for (const l of g.lines) expect(l.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y))).toBe(true);
  }
  expect(graphOf('sin(x)/x').ends[0]).toMatchObject({ x: 0, filled: false });
  expect(graphOf('1/(1/x)').ends[0]).toMatchObject({ x: 0, filled: false });
  for (const text of ['sqrt(x)', 'ln(x)']) expect(graphOf(text).lines.flat().every(([x]) => x >= 0)).toBe(true);
  expect(graphOf('x^2 + 0.000000001').roots).toEqual([]);
});

const PAGE = '/mathematics/function-plotter/?autostart=1';

test('typing a function draws it, and the shared link brings it back', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto(PAGE);
  const box = page.getByLabel('Type a function of x'), numbers = page.locator('.sim-readout');
  await expect(numbers).toContainText('Roots: x ≈ −2; 0; 2');
  await box.fill('x^2 - 9');
  await expect(numbers).toContainText('Roots: x ≈ −3; 3');
  await box.fill('2+');
  await expect(page.locator('.fp-read')).toContainText('Something is missing');
  await expect(numbers).toContainText('Roots: x ≈ −3; 3'); // the last good curve stays
  await expect(page.locator('.fp-previous')).toContainText('Showing the last valid function: x^2 - 9');
  await expect(page.locator('.sim-stage canvas').first()).toHaveAttribute('aria-label', /Graph of f\(x\) = x\^2 - 9\./);
  expect(new URL(await page.locator('.share input').inputValue()).searchParams.get('f')).toBe('x^2 - 9');
  await box.fill('sin(');
  await box.press('Enter');
  await expect(page.locator('.fp-read')).toContainText('Something is missing');
  await box.fill('foo(x)');
  await expect(page.locator('.fp-read')).toContainText('I do not know');
  await box.fill('log(x)');
  await expect(page.locator('.fp-read msub')).toContainText('10');
  await box.fill('k|x| - 2');
  await expect(page.getByRole('slider', { name: 'k', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Zoom out' }).click();
  await expect(numbers).toContainText('Roots: x ≈ −2; 2');
  const link = await page.locator('.share input').inputValue();
  await page.goto(`${link}&autostart=1`);
  await expect(box).toHaveValue('k|x| - 2');
  await expect(page.locator('.share input')).toHaveValue(link);
  expect(errors).toEqual([]);
});

test('picking Sine wave or Exponential from Examples draws a real curve, not a flat line', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto(PAGE);
  const sel = page.getByLabel('Examples');
  await sel.selectOption('sine');
  await expect(page.getByRole('slider', { name: 'b', exact: true })).toHaveValue('1');
  await expect(page.locator('.sim-readout')).toContainText('Roots: x ≈');
  await sel.selectOption('cosine');
  const b = page.getByRole('slider', { name: 'b', exact: true });
  await expect(b).toHaveValue('1');
  await b.fill('0');
  const saved = await page.locator('.share input').inputValue();
  await page.goto(saved + '&autostart=1');
  await expect(sel).toHaveValue('cosine');
  await expect(b).toHaveValue('0');
  await sel.selectOption('expo');
  await expect(page.getByRole('slider', { name: 'b', exact: true })).toHaveValue('1');
  await expect(page.locator('.sim-readout')).toContainText('f(x) = 2.72');
  expect(errors).toEqual([]);
});

test('the keys write into the text box', async ({ page }) => {
  await page.goto(PAGE);
  const box = page.getByLabel('Type a function of x');
  await box.fill('');
  for (const key of ['√', 'x', 'x²', ')']) await page.getByRole('button', { name: `Insert ${key}`, exact: true }).click();
  await expect(box).toHaveValue('√(x^2)');
  await expect(page.locator('.sim-readout')).toContainText('Turning points ≈ (0; 0)');
});

test('links from before typing was possible still work', async ({ page }) => {
  await page.goto(`${PAGE}&function=sine&a=2&b=3&c=0`);
  await expect(page.getByLabel('Type a function of x')).toHaveValue('a sin(bx + c) + d');
  await expect(page.getByRole('slider', { name: 'b', exact: true })).toHaveValue('3');
  await expect(page.locator('.sim-readout')).toContainText('π/6; 2)');
});

test('Indonesian page: decimal comma and Indonesian messages', async ({ page }) => {
  await page.goto(`/id${PAGE}`);
  const box = page.getByLabel('Ketik fungsi x');
  await box.fill('0,5x - 0,75');
  await expect(page.locator('.sim-readout')).toContainText('Akar: x ≈ 1,5');
  await box.fill('x = 3');
  await expect(page.locator('.fp-read')).toContainText('Ini persamaan, bukan fungsi');
});

for (const lang of ['en', 'id']) {
  test(`360 px, keyboard and invalid/domain inputs: ${lang}`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const errors = trackErrors(page);
    const id = lang === 'id';
    await page.goto(id ? '/id' + PAGE : PAGE);
    const box = page.getByLabel(id ? 'Ketik fungsi x' : 'Type a function of x');
    const numbers = page.locator('.sim-readout').first();
    for (const [text, y] of [
      ['x^2', '1'], ['-x^2', '−1'], ['2x+1', '3'], ['sin(x)/x', id ? '0,84' : '0.84'],
      ['1/x', '1'], ['tan(x)', id ? '1,56' : '1.56'], ['sqrt(x)', '1'],
      ['ln(x)', '0'], ['e^(-x^2)', id ? '0,37' : '0.37'], ['abs(x)', '1'],
    ]) {
      await box.fill(text);
      await box.press('Enter');
      await expect(numbers).toContainText(`f(x) = ${y}`);
      await expect(box).not.toHaveAttribute('aria-invalid', 'true');
    }
    for (const text of ['2+', 'sin(', 'foo(x)']) {
      await box.fill(text);
      await box.press('Enter');
      await expect(box).toHaveAttribute('aria-invalid', 'true');
      await expect(page.locator('.fp-previous')).toContainText('abs(x)');
    }
    await box.fill('1/0');
    await box.press('Enter');
    await expect(numbers).toContainText(id ? 'Tidak ditemukan nilai real berhingga' : 'No finite real values');
    await expect(numbers).not.toContainText(/NaN|Infinity/);
    await box.fill('1/x');
    await box.press('Enter');
    const slider = page.getByRole('slider', { name: id ? 'Titik di x' : 'Point at x' });
    await slider.fill('0');
    await expect(numbers).toContainText(id ? 'tidak ada nilai di sini' : 'no value here');
    await slider.press('ArrowRight');
    await expect(numbers).toContainText('f(x) = 20');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const canvas = await page.locator('.sim-stage canvas').first().boundingBox();
    expect(canvas.width).toBeGreaterThan(350);
    expect(canvas.height).toBeGreaterThan(330);
    expect(errors).toEqual([]);
  });
}

test('the lab records five hand-calculable values, and drawing can pause and resume', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto(PAGE);
  const box = page.getByLabel('Type a function of x');
  await box.fill('x^2');
  await box.press('Enter');
  const slider = page.getByRole('slider', { name: 'Point at x' });
  await page.getByRole('button', { name: 'Back to the normal view' }).click();
  const lab = page.locator('.lab-panel');
  for (const x of [-2, -1, 0, 1, 2]) {
    await slider.fill(String(x));
    await lab.locator('.lab-record').click();
  }
  const rows = await lab.locator('tbody tr').allTextContents();
  expect(rows).toHaveLength(5);
  for (const [i, x] of [-2, -1, 0, 1, 2].entries()) {
    await expect(lab.locator('tbody tr').nth(i).locator('td').nth(2)).toHaveText(String(x).replace('-', '−'));
    await expect(lab.locator('tbody tr').nth(i).locator('td').nth(3)).toHaveText(String(x*x));
  }
  await page.getByRole('button', { name: /Draw it again/ }).click();
  await page.getByRole('button', { name: 'Pause drawing' }).click();
  await expect(page.getByRole('button', { name: 'Resume drawing' })).toBeVisible();
  await page.getByRole('button', { name: 'Resume drawing' }).click();
  await expect(page.getByRole('button', { name: 'Pause drawing' })).toBeVisible();
  expect(errors).toEqual([]);
});
