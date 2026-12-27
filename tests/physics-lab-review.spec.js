import { expect, test } from '@playwright/test';
import { fastClock } from './fast-clock.js';
import { trackErrors } from './helpers.js';

test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

async function open(page, locale, slug, args = '') {
  const errors = trackErrors(page);
  await page.addInitScript(fastClock);
  await page.goto((locale === 'id' ? '/id' : '') + '/physics/' + slug + '/?autostart=1' + args);
  await page.locator('.lab-panel').first().waitFor({ state: 'attached' });
  const controls = page.locator('.sim-controls');
  const advance = seconds => page.evaluate(s => window.fastClock.advance(s), seconds);
  await advance(0.1);
  const click = el => el.evaluate(node => node.click());
  const record = () => click(page.locator('.lab-record').first());
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)');
  const screen = async () => {
    expect(errors).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    expect(await page.locator('.sim-stage').innerText()).not.toMatch(/NaN|Infinity|undefined/);
  };
  return { controls, advance, click, record, rows, screen, output: page.locator('.sim-readout') };
}

for (const locale of ['en','id']) {
  const id = locale === 'id';
  const n = s => id ? s.replaceAll('.', ',') : s;
  test(locale + ' cart separates static friction, sliding friction and slope samples', async ({page}) => {
    const {controls, advance, click, record, rows, screen, output} = await open(page, locale, 'newtons-second-law', '&force=5&mass=4&friction=1');
    await record();
    await expect(rows).toHaveCount(0);
    await click(controls.getByRole('button', {name: id ? 'Mulai' : 'Start', exact:true}));
    await advance(0.5);
    await record();
    await expect(rows).toHaveCount(1);
    const cell = i => rows.last().locator('td').nth(i);
    expect(Number((await cell(4).innerText()).replace(',', '.'))).toBe(0);
    expect(await page.evaluate(() => [...window.fastClock.drawn].filter(s=>s.startsWith('f = ')))).not.toContain(id ? 'f = μmg = 7,8 N' : 'f = μmg = 7.8 N');
    await expect(cell(4)).toHaveText(n('0.00'));
    await expect(output).toContainText(n('f = 5.00 N'));
    await expect(output).toContainText(n('7.84 N'));
    await controls.locator('input[type=range]').first().fill('20');
    await record();
    await expect(rows).toHaveCount(1);
    await advance(1);
    await record();
    await expect(rows).toHaveCount(2);
    await expect(cell(4)).toHaveText(n('12.16'));
    await expect(cell(6)).toHaveText(n('3.04'));
    await expect(output).toContainText(n('1.52 m'));
    await controls.locator('input[type=range]').first().fill('0');
    await advance(0.5);
    await record();
    await expect(cell(6)).toHaveText(n('-1.96'));
    await advance(2);
    await record();
    await expect(cell(6)).toHaveText(n('0.00'));
    await advance(10);
    await screen();
  });
}

test('cart stops and reaches the track endpoint at analytically predicted times', async () => {
  const {advance, forces} = await import('../src/sims/physics/newtons-second-law/model.js');
  expect(advance(0,0,0,0.05).x).toBe(0);
  const stop = advance(1,0.02,-2,0.05);
  expect(stop.v).toBe(0);
  expect(stop.x).toBeCloseTo(1.0001,8);
  for (const [F, m] of [[1,10],[20,4],[50,1]]) {
    const {a} = forces({F, m, friction:false},0);
    let x=0, v=0, t=0;
    while (x < 12 && t < 20) {
      const s = advance(x,v,a,0.05);
      x=s.x; v=s.v; t+=s.elapsed;
    }
    expect(t).toBeCloseTo(Math.sqrt(24*m/F),8);
    expect(v).toBeCloseTo(Math.sqrt(24*F/m),8);
  }
});
