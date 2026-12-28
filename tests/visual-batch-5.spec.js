import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { geometry } from '../src/sims/biology/reflex-arc/anatomy.js';

test.use({ viewport:{width:360,height:800}, hasTouch:true, reducedMotion:'reduce' });

test('signal paths connect to the same landmarks before and after contraction',()=>{
  for(const knee of [true,false]) for(const level of [0,.5,1]) {
    const g=geometry(knee,level);
    expect(g.sensory[0]).toEqual(g.receptor);
    expect(g.sensory.at(-1)).toEqual(g.synapse);
    expect(g.motor[0]).toEqual(g.motorCell);
    expect(g.motor.at(-1)).toEqual(g.effector);
    expect(g.ascend[0]).toEqual(g.synapse);
    expect(g.ascend.at(-1)).toEqual(g.descend[0]);
    expect(g.descend.at(-1)).toEqual(g.motorCell);
    if(knee) {
      expect(g.synapse).toEqual(g.motorCell);
      expect(g.inter).toBeNull();
    } else {
      expect(g.inter[0]).toEqual(g.synapse);
      expect(g.inter.at(-1)).toEqual(g.motorCell);
    }
  }
  expect(geometry(false,1).receptor.y).toBeLessThan(geometry(false,0).receptor.y-90);
});

for(const lang of ['id','en']) {
  const id=lang==='id';
  const open=async(page,slug,args='')=>{
    await page.addInitScript(()=>{
      const proto=CanvasRenderingContext2D.prototype, fill=proto.fillText;
      window.labels=[];
      // The app draws once before it restores the URL controls. Keep the visible frame.
      const rect=proto.fillRect;
      proto.fillRect=function(x,y,w,h) {
        if(this.canvas.closest('.sim-stage') && x===0 && y===0 &&
          w===this.canvas.clientWidth && h===this.canvas.clientHeight) window.labels=[];
        return rect.call(this,x,y,w,h);
      };
      proto.fillText=function(value,...args) {
        if(this.canvas.closest('.sim-stage')) window.labels.push(String(value));
        return fill.call(this,value,...args);
      };
    });
    const subject=slug==='reflex-arc'?'biology':'chemistry';
    await page.goto((id?'/id':'')+'/'+subject+'/'+slug+'/?autostart=1'+args);
    const canvas=page.locator('.sim-stage canvas').first();
    await expect(canvas).toHaveAttribute('aria-label',/.+/);
    return canvas;
  };
  const labels=page=>page.evaluate(()=>window.labels.join('|'));
  const progress=page=>page.locator('.sim-controls').getByRole('slider',{name:id?'Kemajuan':'Progress',exact:true});

  test(lang+' hand withdrawal shows a relay and records the two routes',async({page})=>{
    const errors=trackErrors(page);
    const canvas=await open(page,'reflex-arc','&scene=hand');
    expect(await labels(page)).toContain(id?'Penghubung':'Relay');
    await page.getByRole('button',{name:id?'Selesaikan percobaan':'Finish trial'}).press('Enter');
    await expect(canvas).toHaveAttribute('aria-label',id?/22,7 ms.*179,9 ms/:/22\.7 ms.*179\.9 ms/);
    expect(errors).toEqual([]);
  });

  test(lang+' the unknown energy stays hidden and the two clocks reset together',async({page})=>{
    const errors=trackErrors(page);
    const canvas=await open(page,'activation-energy','&reaction=x&progress=30&catalyst=yes');
    await expect(canvas).toHaveAttribute('aria-label',id?/Sisa di labumu <0,1%/:/Left in your flask <0\.1%/);
    expect(await labels(page)).toContain('Eₐ = ?');
    expect(await labels(page)).not.toMatch(/Eₐ \d|ΔH [+-]?\d/);
    await progress(page).press('Home');
    await expect(canvas).toHaveAttribute('aria-label',id?/larutan ungu/:/violet solution/);
    expect(errors).toEqual([]);
  });

  test(lang+' the acid and base scales stay readable across both dose limits',async({page})=>{
    const errors=trackErrors(page);
    const canvas=await open(page,'buffer-ph','&pair=phosphate');
    await expect(canvas).toHaveAttribute('aria-label',id?/H₂PO₄⁻ 5,00 mmol.*HPO₄²⁻ 5,00 mmol/:/H₂PO₄⁻ 5\.00 mmol.*HPO₄²⁻ 5\.00 mmol/);
    const dose=page.locator('.sim-controls').getByRole('slider').last();
    await dose.press('End');
    await expect(canvas).toHaveAttribute('aria-label',/H₂PO₄⁻ <0[,.]01 mmol/);
    await dose.press('Home');
    await expect(canvas).toHaveAttribute('aria-label',/HPO₄²⁻ <0[,.]01 mmol/);
    expect(errors).toEqual([]);
  });

  test(lang+' oil above a small water charge can be rewound after the last reading',async({page})=>{
    const errors=trackErrors(page);
    const canvas=await open(page,'calorimetry','&sample=oil&m1=300&m2=50&progress=100');
    await expect(canvas).toHaveAttribute('aria-label',id?/240 s.*79,3 °C/:/240 s.*79\.3 °C/);
    expect(await labels(page)).toContain(id?'Kenaikan suhu air':'Water rise');
    await progress(page).press('Home');
    await expect(canvas).toHaveAttribute('aria-label',id?/300 g.*20,0 °C/:/300 g.*20\.0 °C/);
    expect(errors).toEqual([]);
  });
}
