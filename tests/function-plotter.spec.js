import { test, expect } from '@playwright/test';
import { parseFunction, MathError } from '../src/lib/mathexpr.js';
import { study, slope } from '../src/sims/mathematics/function-plotter/graph.js';
import { trackErrors } from './helpers.js';

const at = (text, x, values) => parseFunction(text).compile(values)(x);
const graphOf = (text) => { const e = parseFunction(text); return study(e.compile(), e.cuts(), -6, 6, 800); };

test('typed functions are read the way people write them', () => {
  const { sin, cos, E, PI } = Math;
  for (const [text, x, y, values] of [
    ['2x^2+3x-1', 2, 13], ['-x^2', 3, -9], ['2^3^2', 0, 512], ['1/2x', 4, 2], ['1/(2x)', 4, 0.125], ['x^-2', 2, 0.25], ['3 - -x', 1, 4], ['x : 2', 4, 2],
    ['sin 2x', 1, sin(2)], ['sinx cosx', 1, sin(1) * cos(1)], ['sin²x', 1, sin(1) ** 2], ['sin^-1 x', 0.5, Math.asin(0.5)], ['Sin(X)', 1, sin(1)], ['x/2 sin x', 2, sin(2)],
    ['√x', 9, 3], ['√(x+1)', 8, 3], ['x^(1/3)', -8, -2], ['x^(2/3)', -8, 4], ['0,5x', 2, 1], ['max(x, 2.5)', 1, 2.5],
    ['ln e^x', 3, 3], ['log x', 1000, 3], ['log2(x)', 8, 3], ['²log x', 8, 3], ['2πx', 1, 2 * PI], ['xe^x', 1, E],
    ['y = |x-3|/2', 1, 1], ['f(x) = 2|x|+|x-1|', -2, 7], ['||x|-2|', 1, 1], ['ax² + b', 2, 11, { a: 2, b: 3 }],
  ]) expect(at(text, x, values), text).toBeCloseTo(y, 9);
});

test('what is not a function of x is explained in both languages', () => {
  for (const text of ['', 'x^', '(x+1', 'x+1)', 'x^2+y^2=1', 'x=3', 'y', 'sinus x', 'x2', 'sin', '|x', 'x!', 'x>2', '()', '1, 2', '@', 'alert(1)', 'constructor', '('.repeat(150), 'x'.repeat(300)]) {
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
  await box.fill('sin(');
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
