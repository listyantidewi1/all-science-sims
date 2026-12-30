import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { passing } from '../src/sims/physics/doppler/model.js';
import { capacitor } from '../src/sims/physics/capacitor/model.js';

test.use({ viewport:{width:360,height:840}, reducedMotion:'reduce', hasTouch:true });

test('crests stay centred on the source position at emission',()=>{
  const state={v:170,c:340,f:2,d:0};
  const {crests,time}=passing(state,.39);
  const [a,b]=crests;
  const front=k=>k.x+(time-k.sent)*state.c;
  const rear=k=>k.x-(time-k.sent)*state.c;
  expect(front(a)-front(b)).toBeCloseTo(85);
  expect(rear(b)-rear(a)).toBeCloseTo(255);
  expect(b.heard-a.heard).toBeCloseTo(.25);
  const sonic=passing({...state,v:340},1);
  expect(sonic.crests[0].heard).toBeCloseTo(sonic.crests[1].heard);
  expect(sonic.before).toBeNull();
});

test('one time constant on each side of the changeover',()=>{
  const s={rc:'1',volts:100,sheet:'air',area:100,gap:1,resistor:1};
  const {tau,half}=capacitor(s);
  expect(tau*1e6).toBeCloseTo(88.59,2);
  expect(capacitor(s,tau/(2*half)).V).toBeCloseTo(63.212,3);
  const peak=capacitor(s,.5);
  expect(peak.charging).toBe(false);
  expect(capacitor(s,.5+tau/(2*half)).V).toBeCloseTo(peak.V/Math.E,8);
});

for(const id of [false,true]){
  const lang=id?'ID':'EN',n=s=>id?s.replaceAll('.',','):s;
  const open=async(page,slug,query='')=>{
    await page.goto((id?'/id/':'/')+'physics/'+slug+'/?autostart=1&'+query);
    const c=page.locator('.sim-stage canvas').first();
    await expect(c).toHaveAttribute('aria-label',/.+/);
    return c;
  };
  const record=async page=>{
    await page.locator('.lab-record').first().tap();
    return page.locator('.lab-table tbody tr').last();
  };
  const check=async(page,errors)=>{
    expect(errors).toEqual([]);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
  };

  test(lang+' buoyancy keeps exact preset density and records neutral, floating and sinking states',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'buoyancy');
    await expect(c).toHaveAttribute('aria-label',new RegExp(n('60.0%')));
    const panel=page.locator('.sim-controls');
    await panel.getByRole('button',{name:id?'Es (0,92)':'Ice (0.92)'}).tap();
    await expect(panel.getByRole('slider').first()).toHaveValue('0.92');
    await expect(await record(page)).toContainText(n('92.0%'));
    await panel.locator('select').first().selectOption('oil');
    await expect(c).toHaveAttribute('aria-label',id?/Melayang/:/Neutral buoyancy/);
    await expect(await record(page)).toContainText(n('100.0%'));
    await panel.getByRole('button',{name:id?'Besi (7,87)':'Iron (7.87)'}).tap();
    await expect(await record(page)).toContainText(id?'tenggelam':'sinks');
    await panel.locator('select').first().selectOption('mercury');
    await expect(c).toHaveAttribute('aria-label',new RegExp(n('57.9%')));
    await panel.getByRole('button',{name:id?'Jatuhkan balok lagi':'Drop new block'}).tap();
    await panel.getByRole('button',{name:id?'Saat diam':'At rest'}).press('Enter');
    await expect(c).toHaveAttribute('aria-label',new RegExp(n('57.9%')));
    await check(page,errors);
  });

  test(lang+' capacitor preserves small voltage, flags breakdown and changes circuit at halfway',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'capacitor','battery=off&area-cm2=1000&gap-mm=0.1&dielectric=water&volts=1');
    await expect(c).toHaveAttribute('aria-label',new RegExp(n('0.000124 V')));
    await expect(await record(page)).toContainText(n('0.000124'));
    await open(page,'capacitor','gap-mm=0.1&volts=301');
    await expect(c).toHaveAttribute('aria-label',id?/Bunga api/:/spark/);
    await open(page,'capacitor','rc=1&progress=50');
    await expect(c).toHaveAttribute('aria-label',id?/Mengosongkan/:/Discharging/);
    await page.locator('.sim-controls input[type=range]').first().press('ArrowLeft');
    await expect(c).toHaveAttribute('aria-label',id?/Mengisi/:/Charging/);
    await check(page,errors);
  });

  test(lang+' Doppler shows actual arrivals and keeps keyboard control of the listener',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'doppler','source-speed=170&progress=39');
    await expect(c).toHaveAttribute('aria-label',id?/dikirim 6 · tiba 4.*4,00 Hz/:/sent 6 · arrived 4.*4\.00 Hz/);
    await page.locator('.handle-a11y button').first().press('ArrowDown');
    await expect(c).toHaveAttribute('aria-label',id?/jarak dari jalan 30 m/:/offset 30 m/);
    await open(page,'doppler','source-speed=400&progress=40');
    await expect(c).toHaveAttribute('aria-label',id?/tiba 0/:/arrived 0/);
    await check(page,errors);
  });

  test(lang+' electromagnet has separated controls, lifts 20, 10 or 2 clips and releases them',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'electromagnet','turns=50&cells=4');
    const panel=page.locator('.sim-controls');
    const toggles=panel.locator('input[type=checkbox]');
    const [a,b]=await toggles.evaluateAll(els=>els.slice(0,2).map(e=>e.getBoundingClientRect()));
    expect(Math.hypot(a.x-b.x,a.y-b.y)).toBeGreaterThanOrEqual(40);
    await expect(toggles.nth(1)).not.toBeChecked();
    await toggles.first().press('Space');
    for(const [core,count] of [['iron',20],['steel',10],['air',2]]){
      await panel.locator('select').first().selectOption(core);
      await expect(c).toHaveAttribute('aria-label',new RegExp(' '+count+'/20'));
      await expect((await record(page)).locator('td').nth(4)).toHaveText(String(count));
    }
    await toggles.first().tap();
    await expect(c).toHaveAttribute('aria-label',/ 0\/20/);
    await check(page,errors);
  });
}
