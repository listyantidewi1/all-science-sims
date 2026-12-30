import {test,expect} from '@playwright/test';
import {trackErrors} from './helpers.js';
import {induction} from '../src/sims/physics/electromagnetic-induction/model.js';
import {skater, ramp} from '../src/sims/physics/energy-skate-park/model.js';
import {current,stepCan} from '../src/sims/physics/heat-transfer/model.js';
import {stretchOf,forceOf,scales} from '../src/sims/physics/hookes-law/model.js';

test.use({viewport:{width:360,height:840},hasTouch:true,reducedMotion:'reduce'});

test('spring graph stays invertible and covers every selectable load',()=>{
  let residual=0;
  for(const k of [20,80,200]) for(let i=1;i<=200;i++){
    const f=i*.98,x=stretchOf({k},f),{xmax,ymax}=scales(x,f);
    residual=Math.max(residual,Math.abs(forceOf({k},x)-f));
    expect(x<=xmax && f<=ymax).toBe(true);
  }
  expect(residual).toBeLessThan(1e-10);
  expect(stretchOf({k:200},.98)).toBeCloseTo(.0049,8);
  expect(stretchOf({k:80},9.8)).toBeCloseTo(.1225,8);
  expect(stretchOf({k:20},196)).toBeCloseTo(31.26667,5);
});

test('magnet at the centre gives zero voltage even at maximum flux',()=>{
  const s={turns:100,speed:.5,B:.2,front:'north',path:'through'};
  const peak=induction(s,.168), centre=induction(s,.192);
  expect(peak.x).toBeCloseTo(-.03);
  expect(peak.emf).toBeCloseTo(-.281,3);
  expect(centre.flux*1e6).toBeCloseTo(392.699,3);
  expect(centre.emf).toBeCloseTo(0);
  expect(induction({...s,front:'south'},.168).emf).toBeCloseTo(-peak.emf,9);
  expect(induction({...s,path:'hold'},1).emf).toBe(0);
});

test('gate and first turn use the measured track and account for energy',()=>{
  for(const shape of ['bowl','gentle']){
    const s={shape,planet:'earth',start:10,gate:0,mass:40,mu:0};
    const r=skater(s,1);
    expect(r.gate).toBeCloseTo(14,2);
    expect(r.turn).toBeCloseTo(10,2);
    expect(r.height).toBeCloseTo(ramp(r.x,shape)[0],8);
    expect(skater({...s,start:2,gate:3},1).gate).toBeNull();
    const slowed=skater({...s,mu:.1},.7);
    expect(slowed.thermal).toBeGreaterThan(0);
    expect(slowed.kinetic+slowed.thermal+slowed.potential).toBeCloseTo(3920,0);
  }
});

test('convection rises at centre, returns at sides and stays inside the vessel',()=>{
  expect(current(.5,.5,.17)[1]).toBeLessThan(0);
  expect(current(.05,.5,.17)[1]).toBeGreaterThan(0);
  for(const wall of [0,1]){
    expect(current(.3,wall,.17)[1]).toBeCloseTo(0);
    expect(current(wall,.3,.17)[0]).toBeCloseTo(0);
  }
  expect(stepCan(20,'black',0,30)).toBe(20);
  expect(stepCan(20,'black',100,30)).toBeCloseTo(69.79,1);
  expect(stepCan(20,'shiny',100,30)).toBeCloseTo(25.24,1);
});

for(const id of [false,true]){
  const locale=id?'ID':'EN';
  const open=async(page,slug,params='')=>{
    await page.goto((id?'/id/':'/')+'physics/'+slug+'/?autostart=1&'+params);
    const c=page.locator('.sim-stage canvas').first();
    await expect(c).toHaveAttribute('aria-label',/.+/);
    return c;
  };
  const button=(page,name)=>page.locator('.sim-controls').getByRole('button',{name,exact:true});
  const read=async page=>{
    await page.locator('.lab-record').first().tap();
    return page.locator('.lab-table tbody tr').last();
  };
  const clean=async(page,errors)=>{
    expect(errors).toEqual([]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  };
  test(locale+' induction hold, pole change and small recorded voltage',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'electromagnetic-induction','movement=hold&progress=50&flux=shown');
    await expect(c).toHaveAttribute('aria-label',/0 mV.*392[.,]70 μWb/);
    await open(page,'electromagnetic-induction','progress=16.8&coil-poles=shown&pole=south');
    await expect(c).toHaveAttribute('aria-label',id?/\+281 mV.*S → U/:/\+281 mV.*S → N/);
    await open(page,'electromagnetic-induction','speed=0.2&turns=10&b=0.05&progress=100');
    await expect(await read(page)).toContainText(id?'2,8':'2.8');
    await clean(page,errors);
  });

  test(locale+' skater gate instructions, energy visibility and recording',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'energy-skate-park','start=1&gate=8&shape=gentle');
    await expect(c).toHaveAttribute('aria-label',id?/di bawah titik awal/:/below the start/);
    await expect(c).not.toHaveAttribute('aria-label',/ J/);
    await open(page,'energy-skate-park','start=10&progress=100&bar=shown&friction=0.1');
    await expect(c).toHaveAttribute('aria-label',/12[.,]2 m\/s.*5[.,]8 m.* J/);
    await expect(await read(page)).toContainText(id?'5,8':'5.8');
    await clean(page,errors);
  });

  test(locale+' heat steps pause at the stop and show both cans and dye',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'heat-transfer','stop=10');
    const step=button(page,id?'Maju 1 s':'Step 1 s');
    await expect(c).toHaveAttribute('aria-label',/0[.,]0 s.*20[.,]0 °C/);
    await step.press('Enter');
    await expect(c).toHaveAttribute('aria-label',/1[.,]0 s/);
    await step.evaluate(b=>{for(let i=0;i<11;i++)b.click();});
    await expect(c).toHaveAttribute('aria-label',/10[.,]0 s.*124[.,]9 °C/);
    await expect(await read(page)).toContainText(id?'124,9':'124.9');
    await button(page,id?'Konveksi':'Convection').tap();
    await button(page,id?'Teteskan pewarna':'Add dye').tap();
    await step.tap();
    await expect(c).toHaveAttribute('aria-label',id?/ada pewarna/:/dye added/);
    await button(page,id?'Radiasi':'Radiation').tap();
    await step.tap();
    await expect(c).toHaveAttribute('aria-label',/22[.,]8 °C.*20[.,]3 °C/);
    await clean(page,errors);
  });

  test(locale+' spring measurement goes beyond the old limit and responds to keys',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'hookes-law','mass-kg=20');
    await button(page,id?'Lunak (20 N/m)':'Soft (20 N/m)').tap();
    await expect(c).toHaveAttribute('aria-label',id?/3\.126,7 cm.*Melewati/:/3,126\.7 cm.*Beyond/);
    await expect(await read(page)).toContainText(id?'31,2667':'31.2667');
    await page.locator('.handle-a11y__btn').first().press('ArrowUp');
    await expect(page.locator('.sim-controls input[type=range]').first()).not.toHaveValue('20');
    await clean(page,errors);
  });
}
