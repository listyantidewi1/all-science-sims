import { test, expect } from '@playwright/test';
import { cycle } from '../src/sims/biology/cardiac-cycle/model.js';
import { flight, tickStep } from '../src/sims/physics/projectile-motion/model.js';
import { trackErrors } from './helpers.js';

test('the loop closes continuously at all strengths and both closed-valve segments hold volume',()=>{
  for(const strength of [0.4,1,1.5]){
    for(const t of [0.5,0.55,0.8,1]){
      const before=cycle(t-1e-9,strength), after=cycle(t,strength);
      expect(before.volume).toBeCloseTo(after.volume,4);
      expect(before.pressure).toBeCloseTo(after.pressure,4);
    }
    expect(cycle(0.525,strength).volume).toBe(130);
    expect(cycle(0.92,strength).volume).toBe(50);
    expect(cycle(0.675,strength).pressure).toBeCloseTo(120*strength);
  }
});

test('touchdown, apex and scale for flat, vertical, complementary and long flights',()=>{
  const shot=(angle,speed=35,gravity=9.8,drag=0)=>flight({angle,speed,gravity,drag});
  expect(shot(0).end).toBe(0);
  expect(shot(90).range).toBe(0);
  expect(shot(45).range).toBeCloseTo(125,8);
  expect(shot(45).peak).toBeCloseTo(31.25,8);
  expect(shot(30).range).toBeCloseTo(shot(60).range,8);
  expect(shot(45,60,1).range).toBeCloseTo(3600,8);
  expect(shot(90,60,1).peak).toBeCloseTo(1800,8);
  for(const a of [1,45,90])for(const g of [1,9.8,25])for(const k of [0.01,0.5]){
    const p=shot(a,35,g,k);
    expect(p.at(p.end).y).toBeCloseTo(0,6);
    expect(p.at(p.apex).vy).toBeCloseTo(0,6);
    expect(p.peak).toBeLessThan(shot(a,35,g).peak);
  }
  for(const k of [0.08,0.2,1,11,280,1270])expect(tickStep(k)).toBeGreaterThanOrEqual(k);
});

for(const lang of ['en','id']){
  const id=lang==='id', L=(a,b)=>id?b:a;
  test.describe(lang+' visual checks',()=>{
    test.use({viewport:{width:360,height:800},hasTouch:true,isMobile:true,reducedMotion:'reduce'});
    async function open(page,path,params=''){
      const errors=trackErrors(page);
      await page.goto((id?'/id':'')+'/'+path+'/?autostart=1'+params);
      const canvas=page.locator('.sim-stage canvas').first();
      await expect(canvas).toBeVisible();
      const text=page.locator('.sim-readout').first();
      const check=async()=>{
        await expect(text).not.toContainText(/NaN|Infinity/);
        expect(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)).toBeLessThanOrEqual(1);
        expect(errors).toEqual([]);
      };
      return {canvas,text,check};
    }
    test('a keyboard user can compare flow at the same volume',async({page})=>{
      const {canvas,text,check}=await open(page,'biology/cardiac-cycle','&beat=250');
      await expect(canvas).toHaveAccessibleName(L(/Filling.*Mitral open.*Aortic closed/,/Pengisian.*Mitral terbuka.*Aorta tertutup/));
      await expect(text).toContainText(L('90.0 mL','90,0 mL'));
      await page.getByRole('button',{name:L('Eject','Ejeksi'),exact:true}).press('Enter');
      await expect(canvas).toHaveAccessibleName(L(/Ejection.*Mitral closed.*Aortic open/,/Ejeksi.*Mitral tertutup.*Aorta terbuka/));
      await expect(text).toContainText(L('120.0 mmHg','120,0 mmHg'));
      await expect(text).toContainText(L('90.0 mL','90,0 mL'));
      await page.getByRole('slider',{name:L('Contractility','Kontraktilitas')}).press('End');
      await expect(text).toContainText(L('180.0 mmHg','180,0 mmHg'));
      await check();
    });
    test('a new angle cannot inherit the previous landing',async({page})=>{
      const {canvas,check}=await open(page,'physics/projectile-motion','&angle=45&speed-m-s=5&gravity-m-s2=10');
      await page.getByRole('button',{name:L('Launch','Luncurkan'),exact:true}).click();
      await expect(canvas).toHaveAccessibleName(L(/Range 2\.5 m/,/Jangkauan 2,5 m/));
      await page.getByRole('slider',{name:L('Angle (°)','Sudut (°)'),exact:true}).press('ArrowRight');
      await expect(canvas).toHaveAccessibleName(L(/Ready to launch/,/Siap diluncurkan/));
      await check();
    });
    test('buoy measurements survive a viewport change while paused',async({page})=>{
      const {text,check}=await open(page,'earth-space/tsunami-waves','&probe=295&height=2.5');
      await expect(text).toContainText('295 km');
      const s=await text.textContent();
      await page.setViewportSize({width:1280,height:800});
      await expect.poll(async()=> (await page.locator('.sim-stage canvas').first().boundingBox()).width).toBeGreaterThan(500);
      await expect(text).toHaveText(s);
      await check();
    });
    test('indicator view gives a colour while concealing the meter reading',async({page})=>{
      const {text,check}=await open(page,'chemistry/titration','&tool=phenolphthalein&added=35');
      await expect(text).toContainText(L('deep pink','merah muda tua'));
      await expect(text).not.toContainText('pH');
      await check();
    });
  });
}
