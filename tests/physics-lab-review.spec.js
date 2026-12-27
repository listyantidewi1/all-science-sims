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

for (const locale of ['en','id']) {
  test(locale + ' lens distinguishes equal size, parallel rays and virtual images', async ({page}) => {
    const {controls, record, rows, screen, output, advance} = await open(page, locale, 'lenses', '&focal-length-f=4&object-position=-8');
    const id = locale === 'id';
    const position = controls.locator('input[type=range]').nth(1);
    await record();
    await expect(rows.last()).toContainText(id ? 'sama besar' : 'same size');
    await position.fill('-4');
    await advance(0.1);
    await record();
    await expect(output).toContainText(id ? 'sejajar' : 'parallel');
    await expect(rows.last()).toContainText(id ? 'sejajar' : 'parallel');
    await expect(rows.last().locator('td').nth(4)).toHaveText('–');
    await position.fill('-2');
    await record();
    await expect(rows.last()).toContainText(id ? 'Maya' : 'Virtual');
    await expect(rows.last().locator('td').nth(4)).toHaveText(id ? '-4,00' : '-4.00');
    await controls.locator('select').first().selectOption('diverging');
    await record();
    await expect(rows.last().locator('td').nth(4)).toHaveText(id ? '-1,33' : '-1.33');
    await screen();
  });
}

test('three incident heights produce consistent rays through and around the focal plane', async () => {
  const {image,refractedSlope} = await import('../src/sims/physics/lenses/model.js');
  for (const f of [-12,-4,-1,1,4,12]) for (const d of [0.3,1,2,4,8,12,15]) {
    const {di,m} = image(f,d);
    if (d===f) expect(di).toBeNull();
    for(const y of [2,0,-1]) {
      const slope=refractedSlope(f,d,2,y);
      if (di===null) expect(slope).toBeCloseTo(-2/d,9);
      else expect(y+di*slope).toBeCloseTo(m*2,9);
    }
  }
});

test('wave response uses a common sampling interval at different frame rates', async () => {
  const {stringTrial}=await import('../src/sims/physics/waves-on-string/model.js');
  for (const rightEnd of ['free','fixed']) for(const [speed,freq,damping] of [[20,.1,0],[80,.4,.001],[80,.8,.001],[200,10,.02]]) {
    const p={speed,freq,damping,rightEnd};
    const trial=stringTrial(p), continuous=stringTrial(p);
    expect(trial.mode).toBeGreaterThan(0);
    trial.advanceTo(5.9);
    expect(trial.rms).toBeNull();
    trial.advanceTo(6);
    for(let frame=1;frame<=120;frame++) continuous.advanceTo(frame/20);
    expect(trial.rms).toBe(continuous.rms);
    expect(trial.rms).toBeGreaterThan(0);
    expect(trial.peak).toBeLessThan(100);
    if (rightEnd==='fixed') expect(trial.envelope.at(-1)).toBe(0);
    expect(trial.fundamental).toBeCloseTo(speed*.02/(rightEnd==='fixed'?2:4));
  }
});
for(const locale of ['en','id']) test(locale + ' string records only complete, comparable measurements',async ({page})=>{
  const {record,rows,controls,click,screen}=await open(page,locale,'waves-on-string','&drive-frequency-hz=0.8');
  const finish=controls.getByRole('button',{name:/6 s/});
  const measure=async value=>{
    await record();
    const count=await rows.count();
    await click(finish);
    await record();
    await expect(rows).toHaveCount(count+1);
    await expect(rows.last().locator('td').nth(5)).toHaveText(locale==='id'?value.replace('.',','):value);
  };
  await measure('3.077');
  await controls.locator('select').first().selectOption('free');
  await measure('0.572');
  await controls.locator('input[type=range]').first().fill('0.4');
  await measure('2.878');
  await expect(rows).toHaveCount(3);
  await screen();
});

test('superposition in SI units includes the singular point and a 3-4-5 triangle',async()=>{
  const {fieldAt}=await import('../src/sims/physics/electric-field/model.js');
  const q=[{q:1,x:0,y:0}];
  expect(fieldAt(q,0,0)).toBeNull();
  expect(fieldAt(q,3,4).ex).toBeCloseTo(8.99*3/125,8);
  expect(fieldAt(q,3,4).ey).toBeCloseTo(8.99*4/125,8);
  for(const r of [1,2,4]) {
    expect(fieldAt(q,r,0).magnitude).toBeCloseTo(8.99/r**2,8);
    expect(fieldAt(q,r,0).potential).toBeCloseTo(8.99/r,8);
  }
});
for (const locale of ['en','id']) test(locale+' probe distinguishes zero potential from zero field',async({page})=>{
  const {controls,click,record,rows,screen,output}=await open(page,locale,'electric-field');
  const id=locale==='id', n=s=>id?s.replace('.',','):s;
  await record();
  const cell=i=>rows.last().locator('td').nth(i);
  await expect(cell(6)).toHaveText(n('4.495'));
  await expect(cell(7)).toHaveText(n('0.000'));
  await click(controls.getByRole('button',{name:id?'Dua positif sama':'Equal positives'}));
  await record();
  await expect(cell(6)).toHaveText(n('0.000'));
  await expect(cell(7)).toHaveText(n('8.990'));
  await click(controls.getByRole('button',{name:/1 nC/}));
  const x=controls.locator('input[type=range]').first();
  await x.fill('0');
  await expect(output).toContainText(id?'tidak terdefinisi':'no finite field');
  await record();
  await expect(rows).toHaveCount(2);
  await x.fill('2');
  await record();
  await expect(cell(6)).toHaveText(n('2.248'));
  await controls.locator('select').first().selectOption('potential');
  await screen();
});

for(const locale of ['en','id']) test(locale+' wire strength and direction change independently',async ({page})=>{
  const {controls,record,rows,screen}=await open(page,locale,'magnetic-field');
  const id=locale==='id', n=v=>id?v.replace('.',','):v;
  const cell=i=>rows.last().locator('td').nth(i);
  const sliders=controls.locator('input[type=range]');
  for(const [r,b] of [['0.5','2.000'],['1','1.000'],['2','0.500']]){
    await sliders.nth(1).fill(r);
    await record();
    await expect(cell(3)).toHaveText(n(b));
  }
  await sliders.first().fill('20');
  await controls.locator('select').first().selectOption('in');
  await record();
  await expect(cell(3)).toHaveText(n('2.000'));
  await expect(cell(5)).toHaveText(id?'Searah jarum jam':'Clockwise');
  await sliders.first().fill('0');
  await record();
  await expect(cell(3)).toHaveText(n('0.000'));
  await expect(cell(5)).toHaveText(id?'Tidak ada medan':'No field');
  await screen();
});
