import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { responses, stream } from '../src/sims/biology/photosynthesis/model.js';

test.use({ viewport: { width: 360, height: 800 }, reducedMotion: 'reduce', hasTouch: true });

test('the bars and bubble stream agree at saturation and at zero', () => {
  const sample = { light:.6, co2:.04, temp:25 };
  const [light,gas,temp] = responses(sample);
  expect(light).toBeCloseTo(.90928,5);
  expect(gas).toBeCloseTo(.69881,5);
  expect(temp).toBe(1);
  expect(responses({...sample,light:.3})[0]).toBeCloseTo(gas);
  for (const missing of [{light:0},{co2:0}]) {
    const rate=Math.min(...responses({...sample,...missing}));
    expect(rate).toBe(0);
    expect(stream(rate,1000)).toEqual([]);
  }
  expect(stream(1,30)).toHaveLength(6);
  expect(stream(.5,30)).toHaveLength(3);
  expect(stream(responses({...sample,temp:60})[2],.29)).toEqual([]);
});

for(const id of [false,true]) {
  const base=(id?'/id':'')+'/biology/', lang=id?'id':'en';
  const start=async (page,lesson,args='')=>{
    await page.goto(base+lesson+'/?autostart=1'+args);
    const canvas=page.locator('.sim-stage canvas').first();
    await expect(canvas).toBeVisible();
    return canvas;
  };
  test(lang+' flower stages and maximum wind distance',async ({page})=>{
    const errors=trackErrors(page);
    const canvas=await start(page,'flower-pollination');
    const control=page.locator('.sim-controls');
    const progress=control.getByRole('slider').first();
    for(const [value,stage] of [[27,1],[28,2],[56,3],[80,4]]) {
      await progress.fill(String(value));
      await expect(canvas).toHaveAttribute('aria-label',new RegExp('^'+stage+'\\. '));
    }
    await control.getByRole('button',{name:id?'Ulangi':'Rewind'}).press('Enter');
    await expect(progress).toHaveValue('0');
    await start(page,'flower-pollination','&mode=dispersal&seed=wind&wind=12&height=10');
    await expect(canvas).toHaveAttribute('aria-label',id?/160,0 m/:/160\.0 m/);
    expect(errors).toEqual([]);
  });

  test(lang+' food results remain readable through sample, heat and reset changes',async ({page})=>{
    const errors=trackErrors(page);
    const canvas=await start(page,'food-tests');
    const panel=page.locator('.sim-controls');
    await panel.getByRole('combobox').first().selectOption('milk');
    await expect(canvas).toHaveAttribute('aria-label',id?/Belum diuji/:/Untested/);
    await panel.getByRole('button',{name:id?'Mulai empat uji':'Start four tests'}).tap();
    await expect(canvas).toHaveAttribute('aria-label',id?/Biru \(belum panas\)/:/Blue \(not heated!\)/);
    await panel.getByRole('checkbox').first().press('Space');
    await expect(canvas).toHaveAttribute('aria-label',id?/Merah bata.*Ungu.*Tembus cahaya/:/Brick-red.*Violet.*Translucent/);
    await panel.getByRole('button',{name:id?'Tabung bersih':'Fresh tubes'}).press('Enter');
    await expect(canvas).toHaveAttribute('aria-label',id?/Belum diuji/:/Untested/);
    expect(errors).toEqual([]);
  });

  test(lang+' pondweed controls work while motion is paused',async ({page})=>{
    const errors=trackErrors(page);
    const canvas=await start(page,'photosynthesis');
    const panel=page.locator('.sim-controls');
    await expect(panel.getByRole('button',{name:id?'Lanjut':'Play',exact:true})).toBeVisible();
    await expect(canvas).toHaveAttribute('aria-label',/70%.*CO₂.*91%.*70%.*100%/);
    await panel.getByRole('slider').first().press('Home');
    await expect(canvas).toHaveAttribute('aria-label',id?/Cahaya.*0,00 \/ s/:/Light.*0\.00 \/ s/);
    await panel.getByRole('button',{name:id?'Gelombang panas':'Heatwave'}).tap();
    await expect(canvas).toHaveAttribute('aria-label',id?/Faktor pembatas · Suhu/:/Limiting factor · Temperature/);
    await panel.getByRole('slider').nth(2).press('End');
    await expect(canvas).toHaveAttribute('aria-label',id?/<1%.*<0,01/:/<1%.*<0\.01/);
    expect(errors).toEqual([]);
  });
}
