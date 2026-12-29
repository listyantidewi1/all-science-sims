import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { eggDepth, density, EGG } from '../src/sims/chemistry/density/model.js';

test.use({viewport:{width:360,height:820},reducedMotion:'reduce',hasTouch:true});

test('egg position displaces the mass of the floating egg',()=>{
  for(let salt=0;salt<=30;salt++) {
    const r=density({block:'wood',size:'1',salt});
    if(salt<=12) { expect(r.egg.layer).toBe(1); continue; }
    const h=eggDepth(r.egg.part);
    // Numerical integration of the elliptical sections from bottom to surface.
    let volume=0;
    for(let i=0;i<1000;i++) {
      const z=2*h*(i+.5)/1000-1;
      volume+=(1-z*z)*2*h/1000;
    }
    expect(volume/(4/3)*r.water).toBeCloseTo(EGG,5);
  }
});

for(const lang of ['id','en']) {
  const id=lang==='id';
  const open=async(page,slug,args='')=>{
    await page.addInitScript(()=>{
      const proto=CanvasRenderingContext2D.prototype, text=proto.fillText, rect=proto.fillRect;
      window.labels=[];
      proto.fillRect=function(x,y,w,h) {
        if(this.canvas.closest('.sim-stage')&&x===0&&y===0&&w===this.canvas.clientWidth&&h===this.canvas.clientHeight) window.labels=[];
        return rect.call(this,x,y,w,h);
      };
      proto.fillText=function(value,...rest) {
        if(this.canvas.closest('.sim-stage')) window.labels.push(String(value));
        return text.call(this,value,...rest);
      };
    });
    await page.goto((id?'/id':'')+'/chemistry/'+slug+'/?autostart=1'+args);
    const canvas=page.locator('.sim-stage canvas').first();
    await expect(canvas).toHaveAttribute('aria-label',/.+/);
    return canvas;
  };
  const labels=page=>page.evaluate(()=>window.labels);
  const controls=page=>page.locator('.sim-controls');
  const select=(page,name,v)=>controls(page).getByRole('combobox',{name,exact:true}).selectOption(v);
  const play=page=>controls(page).getByRole('button',{name:id?'Putar':'Play',exact:true});
  const pause=page=>controls(page).getByRole('button',{name:id?'Jeda':'Pause',exact:true});

  test(lang+' density scale, layered liquids and egg threshold',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'density','&block=gold&size=2');
    await expect(c).toHaveAttribute('aria-label',/96[,.]5 g/);
    expect(await labels(page)).toEqual(expect.arrayContaining(['50 cm³','100',id?'96,5 g':'96.5 g']));
    const part=id?'Percobaan':'Experiment';
    await select(page,part,'column');
    await select(page,id?'Balok':'Block','plastic');
    await expect(c).toHaveAttribute('aria-label',id?/air dan madu/:/water and honey/);
    await select(page,part,'egg');
    const salt=controls(page).getByRole('slider');
    await salt.press('Home');
    for(let i=0;i<12;i++) await salt.press('ArrowRight');
    await expect(c).toHaveAttribute('aria-label',id?/tenggelam/:/sinks/);
    await salt.press('ArrowRight');
    await expect(c).toHaveAttribute('aria-label',id?/108,2 g.*terapung/:/108\.2 g.*floats/);
    expect(errors).toEqual([]);
  });

  test(lang+' fixed ions, mobile ions and unknowns have distinct controls',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'chemical-bonding','&view=particles&temp=800');
    await expect(c).toHaveAttribute('aria-label',id?/Ion terikat.*lampu mati/:/Fixed ions.*lamp is off/);
    await expect(play(page)).toBeHidden();
    await controls(page).getByRole('slider').press('ArrowRight');
    await expect(c).toHaveAttribute('aria-label',id?/Ion bergerak.*lampu menyala/:/Mobile ions.*lamp is on/);
    await play(page).press('Enter');
    await pause(page).tap();
    await select(page,id?'Zat':'Substance','x');
    await expect(play(page)).toBeHidden();
    await expect(c).toHaveAttribute('aria-label',id?/belum diketahui/:/unknown/);
    expect((await labels(page)).join(' ')).not.toMatch(/NaCl|Na⁺|Cl⁻/);
    expect(errors).toEqual([]);
  });

  test(lang+' gas collection, completion-only test and metal change',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'electrolysis','&progress=50&test=splint');
    await expect(c).toHaveAttribute('aria-label',/17[,.]4 mL.*8[,.]7 mL/);
    expect(await labels(page)).not.toContain(id?'Letupan!':'Pop!');
    await controls(page).getByRole('slider',{name:id?'Kemajuan':'Progress',exact:true}).press('End');
    await expect(c).toHaveAttribute('aria-label',/34[,.]8 mL.*17[,.]4 mL/);
    expect(await labels(page)).toContain(id?'Letupan!':'Pop!');
    await select(page,id?'Percobaan':'Experiment','metal');
    await expect(c).toHaveAttribute('aria-label',id?/0,0 menit.*Cu²⁺/:/0\.0 min.*Cu²⁺/);
    expect(await labels(page)).not.toContain(id?'Letupan!':'Pop!');
    expect(errors).toEqual([]);
  });

  test(lang+' current, equal ion counts and reduced motion on the AC tester',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'electrolyte-conductivity','&view=inside');
    await expect(c).toHaveAttribute('aria-label',id?/32,0 mA/:/32\.0 mA/);
    const ions=await labels(page);
    for(const sign of ['+','−']) expect(ions.filter(v=>v===sign)).toHaveLength(80);
    await play(page).tap();
    await pause(page).press('Enter');
    const substance=id?'Di dalam gelas':'In the beaker';
    await select(page,substance,'tap');
    await expect(c).toHaveAttribute('aria-label',/Ca²⁺/);
    const tap=await labels(page);
    expect(tap.filter(v=>v==='2+')).toHaveLength(4);
    expect(tap.filter(v=>v==='−')).toHaveLength(8);
    await select(page,substance,'x');
    await expect(play(page)).toBeHidden();
    await expect(c).not.toHaveAttribute('aria-label',/%|Ca²⁺/);
    expect(await labels(page)).toContain('?');
    expect(errors).toEqual([]);
  });
}
