import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { evaluateFlame } from '../src/sims/chemistry/flame-test/model.js';
import { cell } from '../src/sims/chemistry/galvanic-cell/model.js';

test.use({ viewport: { width: 360, height: 790 }, reducedMotion: 'reduce' });

test('reference spectra and mystery spectra agree with and without the filter', () => {
  for (const cobaltGlass of [false, true]) {
    for (const [known, mystery] of [['Cu','M1'], ['Li','M2'], ['Ba','M3']]) {
      const a = evaluateFlame(known, { cobaltGlass }), b = evaluateFlame(mystery, { cobaltGlass });
      expect(b.sample.ion).toBe('?');
      expect(b.visibleLines).toEqual(a.visibleLines);
      expect(b.displayHex).toBe(a.displayHex);
    }
  }
});

test('reversing the cell swaps the side losing mass and reverses electron flow only under load', () => {
  const initial = { left:'zn', right:'cu', cl:1, cr:1, wire:'motor' };
  const a = cell(initial,1), b = cell({ ...initial, left:'cu', right:'zn' },1);
  expect(a.runs && b.runs).toBe(true);
  expect([a.toRight,b.toRight]).toEqual([true,false]);
  expect(a.left).toBeLessThan(20);
  expect(b.right).toBeCloseTo(a.left);
  expect(a.right).toBeCloseTo(b.left);
  for (const s of [{wire:'meter'},{left:'cu'},{left:'pb',right:'x'}]) {
    expect(cell({...initial,...s},1)).toMatchObject({runs:false,left:20,right:20});
  }
});

for (const id of [false,true]) {
  const prefix = id ? '/id' : '';
  const locale = id ? 'id' : 'en';
  test(locale+' flame remains interactive with motion paused and peaks stay separated',async ({page}) => {
    const errors = trackErrors(page);
    await page.addInitScript(() => {
      const proto = CanvasRenderingContext2D.prototype, fill = proto.fillText;
      window.peaks = {};
      proto.fillText = function(text,x,y,...args) {
        if (['511','515','522'].includes(text)) window.peaks[text] = [x,this.measureText(text).width];
        return fill.call(this,text,x,y,...args);
      };
    });
    await page.goto(prefix+'/chemistry/flame-test/?autostart=1');
    const canvas = page.locator('.sim-stage canvas').first();
    await expect(canvas).toHaveAttribute('aria-label',/511 nm.*515 nm.*522 nm/);
    const positions = await page.evaluate(()=>Object.values(window.peaks));
    expect(positions).toHaveLength(3);
    for(let i=1;i<positions.length;i++) {
      const [x,len]=positions[i], [prev,other]=positions[i-1];
      expect(x-prev).toBeGreaterThan((len+other)/2);
    }
    const before = await canvas.evaluate(c=>c.toDataURL());
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true)))));
    expect(await canvas.evaluate(c=>c.toDataURL())).toBe(before);
    await page.getByRole('button',{name:id?'Uji trik Na⁺ + K⁺':'Test Na⁺ + K⁺ trick'}).press('Enter');
    await expect(canvas).toHaveAttribute('aria-label',/589 nm/);
    await page.getByLabel(id?/^Lihat lewat kaca/:/^View through Cobalt/).press('Space');
    await expect(canvas).toHaveAttribute('aria-label',/404 nm/);
    await expect(canvas).not.toHaveAttribute('aria-label',/589 nm/);
    await page.getByRole('button',{name:id?'Gerakkan nyala':'Animate flame'}).press('Enter');
    await page.getByRole('button',{name:id?'Jeda nyala':'Pause flame'}).press('Enter');
    expect(errors).toEqual([]);
  });

  test(locale+' arm uses perpendicular distance even at 170 degrees and pauses for manual control',async ({page}) => {
    const errors = trackErrors(page);
    await page.goto(prefix+'/biology/joints-muscles/?autostart=1');
    const slider = page.getByRole('slider',{name:id?/Sudut siku/:/Elbow angle/});
    const play = page.getByRole('button',{name:id?/Gerakkan tekuk/:/Animate flex/});
    await play.click();
    await slider.press('End');
    await expect(play).toBeVisible();
    const theta = 170*Math.PI/180;
    const a = .045*Math.sin(theta), b = .045*Math.cos(theta);
    const arm = (.28*a-.02*b)/Math.hypot(.02-a,.28-b);
    const force = 9.81*(2*.34+1.6*.15)*Math.sin(theta)/arm;
    const fmt = v => v.toFixed(1).replace('.',id?',':'.');
    await expect(page.locator('.sim-readout')).toContainText(fmt(force)+' N');
    await expect(page.locator('.sim-readout')).toContainText(fmt(100*arm)+' cm');
    await page.locator('.lab-record').first().click();
    await expect(page.locator('.lab-table')).toContainText(id?'Menahan beban':'Static hold');
    await page.getByLabel(id?'Mode tampilan':'View mode',{exact:true}).selectOption('ball');
    await expect(page.locator('.sim-stage canvas').first()).toHaveAttribute('aria-label',id?/Sendi peluru/:/Ball-and-socket/);
    await expect(page.locator('.sim-readout')).not.toContainText('Fb =');
    expect(errors).toEqual([]);
  });
}
