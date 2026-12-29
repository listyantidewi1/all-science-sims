import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { generate } from '../src/sims/climate/sea-level-rise/terrain.js';
import { position } from '../src/sims/earth-space/coriolis/model.js';
import { storm, inflow } from '../src/sims/earth-space/hurricane/model.js';

test.use({viewport:{width:360,height:860},reducedMotion:'reduce',hasTouch:true});

test('the curve counts the same land cells as the map for all three slopes',()=>{
  for(const seed of [0,12345,999999]) {
    const [delta,mixed,mountains]=['flat','mixed','mountainous'].map(p=>generate(seed,p));
    expect(delta.landCount).toBe(mixed.landCount);
    expect(mountains.landCount).toBe(mixed.landCount);
    expect(delta.below(1)).toBeGreaterThan(mixed.below(1));
    expect(mixed.below(1)).toBeGreaterThan(mountains.below(1));
    for(const t of [delta,mixed,mountains]) {
      expect(t.elevations.length).toBe(24000);
      expect(t.landCount).toBeGreaterThan(0);
      expect(t.landCount).toBeLessThan(24000);
      for(const e of [0,1,5,50]) {
        expect(t.below(e)).toBe(t.elevations.filter(z=>z>=0 && z<e).length);
      }
    }
  }
});

test('a single throw transforms between the two frames at every speed',()=>{
  for(const speed of [50,200,500]) for(const omega of [-2,0,.6,2]) {
    const t=200/speed;
    const outside=position(omega,speed,t,'inertial');
    const inside=position(omega,speed,t,'rotating');
    expect(outside.x).toEqual(0);
    expect(outside.y).toBeCloseTo(-1);
    expect(outside.disk).toBeCloseTo(-omega*t);
    expect(inside.disk).toBe(0);
    expect(inside.x).toBeCloseTo(Math.sin(omega*t));
    expect(inside.y).toBeCloseTo(-Math.cos(omega*t));
    expect(position(omega,speed,t/8,'rotating').x*omega).toBeGreaterThanOrEqual(0);
    expect(position(omega,speed,t+2,'rotating')).toEqual(inside);
  }
});

test('surface air spirals inward with opposite signs on either side of the equator',()=>{
  for(const latitude of [-15,15]) {
    const s=storm({latitude,sst:28,shear:5});
    expect(s.wind).toBeCloseTo(46.1,1);
    expect(s.category).toBe(2);
    const [x,y]=inflow(s.sign,.25,1),[u,v]=inflow(s.sign,.26,1);
    expect(Math.hypot(u,v)).toBeLessThan(Math.hypot(x,y));
    // Canvas y points down. In the north the signed area must be negative.
    expect((x*v-y*u)*latitude).toBeLessThan(0);
  }
  for(const [sst,latitude,shear] of [[20,30,0],[32,0,0],[32,15,16],[32,30,30]]) {
    expect(storm({sst,latitude,shear})).toMatchObject({wind:0,category:0,sign:0});
  }
  expect(storm({latitude:18,sst:30,shear:2})).toMatchObject({wind:73.5,kmh:265,category:5});
});

for(const id of [false,true]) {
  const lang=id?'ID':'EN';
  async function open(page,path) {
    const [slug,...params]=path.split('&');
    await page.goto((id?'/id/':'/')+slug+'/?autostart=1&'+params.join('&'));
    const c=page.locator('.sim-stage canvas').first();
    await expect(c).toHaveAttribute('aria-label',/.+/);
    return c;
  }
  const controls=page=>page.locator('.sim-controls');
  const button=(page,name)=>controls(page).getByRole('button',{name,exact:true});

  test(lang+' mass before mixing and dry residue are distinct',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'chemistry/solubility&added=50');
    await expect(c).not.toHaveAttribute('aria-label',/18[.,]4/);
    await controls(page).getByRole('combobox',{name:id?'Uji':'Test',exact:true}).selectOption('weigh');
    await expect(c).toHaveAttribute('aria-label',id?/Sisa: 18,4 g/:/Left over: 18\.4 g/);
    const temperature=controls(page).getByRole('slider').first();
    await temperature.press('End');
    await expect(c).toHaveAttribute('aria-label',/90 °C.* 0[.,]0 g/);
    await temperature.press('Home');
    await expect(c).toHaveAttribute('aria-label',/0 °C.* 36[.,]7 g/);
    expect(errors).toEqual([]);
  });

  test(lang+' coast shares a seed and the graph works with touch and arrows',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'climate/sea-level-rise&sea-level-rise-m=1&coastal-profile=flat&seed=12345');
    await expect(c).toHaveAttribute('aria-label',id?/14,4%/:/14\.4%/);
    await controls(page).getByRole('combobox').selectOption('mountainous');
    await expect(c).toHaveAttribute('aria-label',id?/3,8%/:/3\.8%/);
    const slider=controls(page).getByRole('slider');
    await page.locator('.handle-a11y__btn').press('ArrowUp');
    expect(Number(await slider.inputValue())).toBeGreaterThan(1);
    const {width,height}=await c.boundingBox();
    await c.tap({position:{x:width/2,y:height-100}});
    expect(Number(await slider.inputValue())).toBeGreaterThan(10);
    await slider.press('Home');
    await expect(c).toHaveAttribute('aria-label',/ 0[.,]0%/);
    await button(page,id?'Garis pantai baru':'New coastline').tap();
    await expect(c).toHaveAttribute('aria-label',/ 0[.,]0%/);
    expect(errors).toEqual([]);
  });

  test(lang+' throw, switch frames at the rim, resize, then step',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'earth-space/coriolis&ball-speed=200&disk-angular-speed-rad-s=0.6');
    await button(page,id?'Lempar bola':'Throw ball').tap();
    await expect(c).toHaveAttribute('aria-label',id?/1,00 s.*34,4°.*kanan/:/1\.00 s.*34\.4°.*right/);
    await controls(page).getByRole('combobox').selectOption('inertial');
    await page.setViewportSize({width:1080,height:720});
    await expect(c).toHaveAttribute('aria-label',id?/34,4°.*lurus/:/34\.4°.*Straight/);
    await button(page,id?'Atur ulang':'Reset').press('Enter');
    await button(page,id?'Maju 0,1 s':'Step 0.1 s').press('Enter');
    await expect(c).toHaveAttribute('aria-label',/0[.,]10 s.*3[.,]4°/);
    expect(errors).toEqual([]);
  });

  test(lang+' southern storm, suppressed formation and wind presets',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'earth-space/hurricane&latitude=-15');
    await expect(c).toHaveAttribute('aria-label',id?/46,1 m.*LS.*Searah/:/46\.1 m.* S.*Clockwise/);
    const play=button(page,id?'Putar':'Play');
    await play.press('Enter');
    await button(page,id?'Jeda':'Pause').tap();
    await button(page,id?'Khatulistiwa':'Equator').tap();
    await expect(play).toBeDisabled();
    await expect(c).toHaveAttribute('aria-label',id?/khatulistiwa/:/equator/);
    await button(page,id?'Air dingin':'Cool water').tap();
    await expect(c).toHaveAttribute('aria-label',id?/laut dingin/:/Cool surface/);
    await button(page,id?'Depresi tropis':'Tropical depression').tap();
    await expect(c).toHaveAttribute('aria-label',/12[.,]1 m/);
    await button(page,id?'Kategori 5':'Cat 5').tap();
    await expect(c).toHaveAttribute('aria-label',id?/Kategori 5.*73,5 m.*Berlawanan/:/Category 5.*73\.5 m.*Counterclockwise/);
    await controls(page).getByRole('slider').last().press('End');
    await expect(c).toHaveAttribute('aria-label',id?/Geseran angin kuat/:/Strong wind shear/);
    await expect(play).toBeDisabled();
    expect(errors).toEqual([]);
  });
}
