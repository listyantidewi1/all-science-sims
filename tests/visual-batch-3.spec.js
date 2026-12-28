import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { rhythm, peaks, wave, WINDOW } from '../src/sims/biology/ecg/model.js';
import { PLACES } from '../src/sims/biology/double-circulation/model.js';
import { route } from '../src/sims/biology/double-circulation/route.js';

test.use({ viewport: { width: 360, height: 790 }, reducedMotion: 'reduce' });

test('the probe follows a closed circuit in the same order as the readings', () => {
  expect(Object.keys(route)).toEqual(PLACES);
  PLACES.forEach((key, i) => {
    expect(route[key].at(-1)).toEqual(route[PLACES[(i+1)%PLACES.length]][0]);
  });
});

test('ECG landmarks, six-second strip and regular intervals agree at each rate', () => {
  for (const peak of Object.values(peaks)) {
    expect(wave.some(([p,v]) => Math.abs(p-peak)<1e-8 && v>0)).toBeTruthy();
  }
  for (const bpm of [30,45,50,75,130,170,200]) {
    const signal = rhythm(bpm,0);
    const { now, beats, event, span, period } = signal.advance(0);
    expect(event).toBe('QRS');
    expect(beats[0]).toBeLessThanOrEqual(now-WINDOW);
    expect(span*wave.at(-1)[0]).toBeLessThan(period);
    for (let i=1;i<beats.length;i++) expect(beats[i]-beats[i-1]).toBeCloseTo(60/bpm);
    for (const name of ['T','P','QRS']) expect(signal.nextWave().event).toBe(name);
    expect(signal.advance(0).now-now).toBeCloseTo(60/bpm);
  }
});

test('an omitted beat leaves a gap before the next P wave', () => {
  const signal = rhythm(75,.3,()=>0);
  const { now, period } = signal.advance(0);
  expect(signal.advance(period).event).toBe('gap');
  expect(signal.nextWave().event).toBe('P');
  expect(signal.nextWave().now-now).toBeCloseTo(2*period);
});

for (const lang of ['en','id']) {
  const id = lang==='id', base = id ? '/id/biology/' : '/biology/';
  test(lang+' ECG starts still, steps by keyboard and redraws at a new rate', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto(base+'ecg/?autostart=1');
    const canvas = page.locator('.sim-stage canvas').first();
    const button = name => page.locator('.sim-controls').getByRole('button',{name,exact:true});
    await expect(canvas).toHaveAttribute('aria-label',id?/0,80 s.*QRS/:/0\.80 s.*QRS/);
    await expect(button(id?'Putar':'Play')).toBeVisible();
    for (const name of ['T','P','QRS']) {
      await button(id?'Gelombang berikutnya':'Next wave').press('Enter');
      await expect(canvas).toHaveAttribute('aria-label',new RegExp(name+' ·'));
    }
    await page.getByRole('slider',{name:id?/Denyut jantung/:/Heart rate/}).press('End');
    await expect(canvas).toHaveAttribute('aria-label',id?/200 bpm.*0,30 s/:/200 bpm.*0\.30 s/);
    await button(id?'Tidur (50)':'Sleep (50)').click();
    await expect(canvas).toHaveAttribute('aria-label',id?/50 bpm.*1,20 s/:/50 bpm.*1\.20 s/);
    await button(id?'Putar':'Play').press('Enter');
    await button(id?'Jeda':'Pause').press('Enter');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });

  test(lang+' apparatus labels follow the illustrated state', async ({page}) => {
    const errors = trackErrors(page);
    for (const [lesson,query,reading] of [
      ['enzyme-activity','temp=37&progress=100',id?/Terlipat.*10\/10/i:/Folded.*10\/10/],
      ['enzyme-activity','before=boiled&progress=100',id?/Terlipat.*\) 0\/10/i:/Folded.*\) 0\/10/],
      ['fermentation','food=yeast&progress=0',/ 0 mL/],
      ['fermentation','food=yeast&progress=100',/ [1-9]\d* mL/],
      ['fermentation','food=yoghurt&progress=100',id?/pH: \d,\d/:/pH: \d\.\d/],
      ['fermentation','food=tempe&progress=100',id?/Kedelai.*%/:/Beans.*%/],
    ]) {
      await page.goto(base+lesson+'/?autostart=1&'+query);
      await expect(page.locator('.sim-stage canvas').first()).toHaveAttribute('aria-label',reading);
    }
    expect(errors).toEqual([]);
  });
}
