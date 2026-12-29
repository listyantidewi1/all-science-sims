import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { W, H, mantle } from '../src/sims/earth-space/mantle-convection/model.js';
import { equilibrium, evolve } from '../src/sims/engineering/heat-sink/model.js';
import { engine, efficiency, gamma, rodRatio } from '../src/sims/engineering/otto-cycle/model.js';

test.use({ viewport:{width:360,height:860}, reducedMotion:'reduce', hasTouch:true });

test('warm plume rises, cool rock sinks and brush respects walls', () => {
  const params = {Ra:5000,diffusion:.1}, m = mantle(params);
  for (let i=0; i<180; i++) m.step();
  expect(m.velocity(20*W+40)[1]).toBeLessThan(0);
  expect(m.velocity(20*W+20)[1]).toBeGreaterThan(0);
  const edge = m.temperature[21*W-2];
  m.paint(1,20,true);
  expect(m.temperature[21*W-2]).toBe(edge);
  m.paint(1,1,true);
  m.paint(40,H-2,false);
  expect(m.temperature[1]).toBe(0);
  expect(m.temperature[(H-1)*W+40]).toBe(1);
  params.Ra = 50000;
  params.diffusion = .5;
  for (let i=0; i<300; i++) m.step();
  expect(m.temperature.every(t => t>=0 && t<=1)).toBe(true);
});

test('thermal history is continuous and follows the exact time constant', () => {
  const p = {P:65,Tamb:25,Rtheta:.5,C:30};
  expect(equilibrium(p)).toBe(57.5);
  const temp = evolve(25,15,p);
  expect(temp).toBeCloseTo(57.5-32.5/Math.E,10);
  expect(evolve(evolve(25,5,p),10,p)).toBeCloseTo(temp,10);
  p.Rtheta = .15;
  expect(evolve(temp,0,p)).toBe(temp);
  expect(evolve(temp,1,p)).toBeLessThan(temp);
  expect(equilibrium({P:300,Tamb:60,Rtheta:5})).toBe(1560);
});

test('piston, fixed-length rod and normalized pressure agree through two turns', () => {
  for (const r of [4,8,18]) {
    const heat = 1.5;
    for (let a=0; a<720; a+=5) {
      const s = engine(a,r,heat);
      expect(Math.hypot(s.x,rodRatio+1+s.y-2*s.displacement)).toBeCloseTo(rodRatio,10);
      if ([1,2].includes(s.stroke)) {
        expect(s.pressure*s.volume**gamma).toBeCloseTo(s.stroke===1 ? 1 : heat,10);
      } else expect(s.pressure).toBe(1);
    }
    for (const a of [0,180,360,540,720]) expect(engine(a,r,heat).volume).toBeCloseTo(a%360 ? 1 : 1/r,10);
    expect(engine(360,r,heat).pressure).toBeCloseTo(heat*r**gamma,10);
  }
  expect(efficiency(8)).toBeCloseTo(.5647,4);
});

for (const id of [false,true]) {
  const lang = id ? 'ID' : 'EN';
  const controls = page => page.locator('.sim-controls');
  const button = (page,name) => controls(page).getByRole('button',{name,exact:true});
  async function open(page,path) {
    const [slug,...args] = path.split('&');
    await page.goto((id ? '/id/' : '/')+slug+'/?autostart=1&'+args.join('&'));
    const c = page.locator('.sim-stage canvas').first();
    await expect(c).toHaveAttribute('aria-label',/.+/);
    await expect(controls(page).getByRole('checkbox',{name:id?'Berjalan':'Running',exact:true})).not.toBeChecked();
    return c;
  }

  test(lang+' mantle brush responds to keyboard, touch, reset and step',async({page}) => {
    const errors = trackErrors(page);
    const c = await open(page,'earth-space/mantle-convection');
    const initial = await c.getAttribute('aria-label');
    await c.press('ArrowRight');
    await c.press('Space');
    await expect(c).toHaveAttribute('aria-label',/\(41, 20\) = 1[.,]00/);
    await controls(page).getByRole('combobox').selectOption('cool');
    await c.tap({position:{x:150,y:132}});
    await expect(c).toHaveAttribute('aria-label',id?/ = 0,00$/:/ = 0\.00$/);
    await button(page,id?'Atur ulang':'Reset').tap();
    await expect(c).toHaveAttribute('aria-label',initial);
    await button(page,id?'Satu langkah':'Step').tap();
    await expect(c).not.toHaveAttribute('aria-label',initial);
    expect(errors).toEqual([]);
  });

  test(lang+' boundary switch changes viewpoint and preserves paused rendering',async({page}) => {
    const errors = trackErrors(page);
    const c = await open(page,'earth-space/plate-tectonics&boundary-type=transform');
    await expect(c).toHaveAttribute('aria-label',id?/Tampak atas/:/Map view/);
    const snap = () => c.evaluate(el => el.toDataURL());
    const before = await snap();
    await button(page,id?'Satu langkah':'Step').tap();
    await expect.poll(async() => (await snap()) !== before).toBe(true);
    const boundary = controls(page).getByRole('combobox');
    await boundary.selectOption('divergent');
    await expect(c).toHaveAttribute('aria-label',id?/Kerak baru/:/New crust/);
    await boundary.selectOption('convergent');
    await expect(c).toHaveAttribute('aria-label',id?/menunjam/:/sinks/);
    await page.setViewportSize({width:1280,height:800});
    await expect.poll(() => c.evaluate(el => el.clientWidth)).toBeGreaterThan(500);
    expect(errors).toEqual([]);
  });

  test(lang+' heat step, presets, record and maximum range',async({page}) => {
    const errors = trackErrors(page);
    const c = await open(page,'engineering/heat-sink');
    await button(page,id?'Maju 1 s':'Step 1 s').tap();
    await expect(c).toHaveAttribute('aria-label',id?/27,1 °C/:/27\.1 °C/);
    await button(page,id?'Pendingin bawaan':'Stock cooler').tap();
    await expect(c).toHaveAttribute('aria-label',/27[.,]1 °C.*122[.,]5 °C/);
    await button(page,id?'Pendingin cair':'Liquid cooling').tap();
    await expect(c).toHaveAttribute('aria-label',/34[.,]8 °C/);
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-panel table')).toContainText(/27[.,]1/);
    for (let i=0; i<3; i++) await controls(page).getByRole('slider').nth(i).press('End');
    await expect(c).toHaveAttribute('aria-label',/1[.,]560[.,]0 °C/);
    for (let i=0; i<3; i++) await controls(page).getByRole('slider').nth(i).press('Home');
    await button(page,id?'Atur ulang':'Reset').click();
    await expect(c).toHaveAttribute('aria-label',id?/-10,00 °C.*-9,95 °C/:/-10\.00 °C.*-9\.95 °C/);
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-panel table')).toContainText(/-9[.,]95/);
    expect(errors).toEqual([]);
  });

  test(lang+' Otto steps through every stroke and changes pressure scales',async({page}) => {
    const errors = trackErrors(page);
    const c = await open(page,'engineering/otto-cycle&running=0');
    const next = button(page,id?'Maju 45°':'Next 45°');
    const strokes = id ? ['Isap','Kompresi','Kerja','Buang'] : ['Intake','Compression','Power','Exhaust'];
    for (let i=0; i<16; i++) {
      const angle = (90+i*45)%720;
      await expect(c).toHaveAttribute('aria-label',new RegExp(strokes[Math.floor(angle/180)]+' · '+angle+'°'));
      await next.click();
    }
    await controls(page).getByRole('checkbox',{name:id?'Skala tekanan logaritmik':'Log pressure scale'}).uncheck();
    await controls(page).getByRole('slider').first().press('End');
    await expect(c).toHaveAttribute('aria-label',/r = 18[.,]0/);
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-panel table')).toContainText(id?'risiko ketukan':'knock risk');
    expect(errors).toEqual([]);
  });
}
