import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
test.use({viewport:{width:360,height:820},reducedMotion:'reduce',hasTouch:true});

for(const lang of ['id','en']) {
  const id=lang==='id';
  const open=async(page,slug,args='')=>{
    await page.addInitScript(()=>{
      const proto=CanvasRenderingContext2D.prototype, text=proto.fillText, rect=proto.fillRect;
      window.labels=[];
      window.markers=[];
      const clear=proto.clearRect, ellipse=proto.ellipse;
      proto.clearRect=function(...args) {
        if(this.canvas.closest('.sim-stage')) window.markers=[];
        return clear.apply(this,args);
      };
      proto.ellipse=function(x,y,r,...args) {
        if(this.canvas.closest('.sim-stage') && r===3.5) window.markers.push(y);
        return ellipse.call(this,x,y,r,...args);
      };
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

  test(lang+' diluted readings stay nonzero and bottle X stays unknown',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'molarity-dilution','&solute=glucose&mass=0.1&probe=diluted&v1=5&v2=1000');
    await expect(c).toHaveAttribute('aria-label',id?/0,000003 mol/:/0\.000003 mol/);
    await expect.poll(()=>labels(page)).toContain(id?'0,000003 mol/L':'0.000003 mol/L');
    await select(page,id?'Zat terlarut':'Solute','x');
    await expect(c).toHaveAttribute('aria-label',/0[,.]0043 mol/);
    await select(page,id?'Alat ukur berada di':'Meter stands in','stock');
    await expect(c).toHaveAttribute('aria-label',id?/terlalu pekat/:/too strong/);
    expect((await labels(page)).join(' ')).not.toMatch(/0[,.]85/);
    expect(errors).toEqual([]);
  });

  test(lang+' plant changes, rinse and one drop preserve the mystery',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'natural-indicators','&liquid=mystery');
    for(const plant of ['cabbage','hibiscus','turmeric']) {
      await select(page,id?'Indikator alami':'Plant indicator',plant);
      await expect(c).not.toHaveAttribute('aria-label',/pH|Classification|Klasifikasi/);
    }
    await expect(c).toHaveAttribute('aria-label',id?/Coba tumbuhan lain/:/Try a second plant/);
    await controls(page).getByRole('button',{name:id?'Bilas tabung':'Rinse tube'}).tap();
    await expect(c).toHaveAttribute('aria-label',id?/Belum diuji/:/Untested/);
    await controls(page).getByRole('button',{name:id?'Tambah 1 tetes':'Add 1 drop'}).press('Enter');
    await expect(c).toHaveAttribute('aria-label',id?/1 tetes/:/1 drop/);
    expect(errors).toEqual([]);
  });

  test(lang+' log scale reaches both ends and equal ion heights at neutral pH',async({page})=>{
    const errors=trackErrors(page);
    const c=await open(page,'ph-indicator','&indicator=phenolphthalein');
    await expect(c).toHaveAttribute('aria-label',id?/Tak berwarna/:/Colourless/);
    const markers=()=>page.evaluate(()=>window.markers.slice(-2));
    await expect.poll(markers).toHaveLength(2);
    const [neutral,other]=await markers();
    expect(neutral).toBe(other);
    const slider=controls(page).getByRole('slider',{name:'pH',exact:true});
    await slider.press('Home');
    await expect.poll(markers).not.toEqual([neutral,other]);
    const [top,bottom]=await markers();
    expect(top).toBeLessThan(bottom);
    expect((top+bottom)/2).toBeCloseTo(neutral);
    await slider.press('End');
    await expect.poll(markers).toEqual([bottom,top]);
    await page.setViewportSize({width:620,height:820});
    await expect(c).toHaveAttribute('aria-label',/14[,.]0/);
    expect(errors).toEqual([]);
  });

  test(lang+' seven methods keep readings tied to the last step',async({page})=>{
    const errors=trackErrors(page);
    await open(page,'separating-mixtures','&progress=50');
    const end=()=>controls(page).getByRole('slider',{name:id?'Kemajuan':'Progress',exact:true}).press('End');
    for(const [method,mixture,grams] of [
      ['filter','sand-water',[25,95]], ['decant','sand-water',[35,85]],
      ['evaporate','salt-water',[20]], ['distil','alcohol-water',[60,40]],
      ['magnet','iron-sand',[20,10]], ['water','sand-salt',[130]], ['paper','ink',[]],
    ]) {
      await select(page,id?'Campuran':'Mixture',mixture);
      await select(page,id?'Langkah 1':'Step 1',method);
      await expect.poll(async()=>(await labels(page)).filter(v=>/^[0-9]+[.,]0 g$/.test(v))).toEqual([]);
      await end();
      const values=grams.map(n=>n+(id?',0 g':'.0 g'));
      if(method==='paper') values.push(id?'Batas air  10,0 cm':'Water front  10.0 cm');
      await expect.poll(()=>labels(page)).toEqual(expect.arrayContaining(values));
    }
    expect(errors).toEqual([]);
  });
}
