import { expect, test } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { fastClock } from './fast-clock.js';

test.use({ viewport: { width: 360, height: 740 }, hasTouch: true, reducedMotion: 'reduce' });

const model = (id) => import(`../src/sims/biology/${id}/model.js`);

async function open(page, locale, id, args = '') {
  const errors = trackErrors(page);
  await page.goto(`${locale === 'id' ? '/id' : ''}/biology/${id}/?autostart=1${args}`);
  await page.locator('.lab-panel').waitFor({ state: 'attached' });
  const rows = page.locator('.lab-table tbody tr:has(.lab-num)'), controls = page.locator('.sim-controls');
  return { rows, controls,
    n: (s) => (locale === 'id' ? s.replaceAll('.', ',') : s),
    set: (name, value) => controls.getByRole('slider', { name, exact: true }).evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, value),
    pick: (name, value) => controls.getByRole('combobox', { name, exact: true }).selectOption(value),
    async row() { await page.locator('.lab-record').first().evaluate((el) => el.click()); return rows.last().locator('td').allTextContents(); },
    async clean() {
      await expect(page.locator('.sim-stage')).not.toContainText(/NaN|Infinity|undefined/);
      expect(errors).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    },
  };
}

test('assay separates baseline from recall and a different antigen',async()=>{
  const {response}=await model('immune-response');
  for (const history of ['first','other','same','vaccine']) {
    const r=response({history},1);
    const matched=['same','vaccine'].includes(history);
    expect(r.lag).toBe(matched?2:6);
    expect(r.peak.day).toBe(matched?6:12);
    expect(r.peak.added).toBe(matched?32:10);
    expect(r.points[2].total).toBe(matched?6:0);
    expect(response({history},0).lag).toBeNull();
  }
});

test('all 12 feedback trials account for every gram at every step',async()=>{
  const {glucose}=await model('blood-glucose');
  for(const meal of [0,30,60]) for(const activity of ['rest','walk']) for(const feedback of ['usual','reduced']) {
    const r=glucose({meal,activity,feedback},1);
    const error=r.points.map(p=>Math.abs(p.gut+p.used+p.store+p.value*2.7-(meal+80+13.5)));
    expect(Math.max(...error)).toBeLessThan(1e-8);
    expect(r.points.every(p=>p.value>=4 && p.value<=12 && p.store>=0 && p.store<=120 && p.insulin<=4 && p.glucagon<=4)).toBe(true);
    if(meal===30 && activity==='rest') {
      expect(r.peak.minute).toBe(feedback==='usual'?15:28);
      expect(r.peak.value).toBeCloseTo(feedback==='usual'?7.09:8.35,2);
      expect(r.store).toBeCloseTo(feedback==='usual'?89.87:85.86,2);
    }
    if(!meal && activity==='walk' && feedback==='usual') {
      expect(Math.min(...r.points.map(p=>p.value))).toBeCloseTo(4.55,2);
      expect(r.store).toBeCloseTo(72.94,2);
    }
  }
});

test('two observation windows preserve event order and match before implantation',async()=>{
  const {cycle}=await model('menstrual-cycle');
  for (const length of [28,32]) {
    const points=Array.from({length:length*2-1},(_,i)=>cycle(i*0.5+1,length));
    const peak=k=>points.reduce((a,b)=>b[k]>a[k]?b:a).day;
    expect([peak('e2'),peak('lh'),peak('p4')]).toEqual([length-16,length-14.5,length-6.5]);
    for(const p of points.filter(p=>p.d<7)) expect(cycle(p.day,length,true)).toEqual(p);
    expect(cycle(length,length,true).lining).toBeCloseTo(12.8);
    expect(cycle(length,length,false).lining).toBe(10);
    expect(cycle(length,length,false).p4).toBeCloseTo(0.194,3);
  }
});

for(const locale of ['en','id']){
  const id=locale==='id';
  const title=(en,bahasa)=>id?bahasa:en;
  test(locale+' compare equal days and control histories',async({page})=>{
    const {controls,n,set,pick,row,clean}=await open(page,locale,'immune-response');
    const day=title('Day','Hari');
    await pick(title('Prior exposure','Riwayat paparan'),'same');
    const time=controls.getByRole('slider',{name:day,exact:true});
    await time.press('ArrowRight');await time.press('ArrowRight');
    expect(await row()).toEqual(expect.arrayContaining(['2',n('2.0'),n('6.0'),n('4.0')]));
    await pick(title('Prior exposure','Riwayat paparan'),'other');
    await expect(time).toHaveValue('0');
    await set(day,60);
    expect(await row()).toContain(n('10.0'));
    await clean();
  });

  test(locale+' glucose comparison and input reset',async({page})=>{
    const {n,set,pick,row,clean}=await open(page,locale,'blood-glucose');
    const time=title('Time (min)','Waktu (menit)');
    await set(time,8.3);
    expect(await row()).toEqual(expect.arrayContaining(['15',n('7.09')]));
    await pick(title('Insulin response','Respons insulin'),'reduced');
    expect(await row()).toContain(n('5.00'));
    await set(time,15.6);
    expect(await row()).toEqual(expect.arrayContaining(['28',n('8.35')]));
    await clean();
  });

  test(locale+' cycle readings and day marker survive scenario changes',async({page})=>{
    const {controls,n,set,pick,row,clean}=await open(page,locale,'menstrual-cycle');
    const day=title('Day','Hari');
    await set(day,28);
    expect(await row()).toEqual(expect.arrayContaining([n('0.194'),n('10.0')]));
    await controls.getByRole('checkbox').first().check();
    expect(await row()).toEqual(expect.arrayContaining([n('1.000'),n('12.8')]));
    await pick(title('Observation window','Rentang pengamatan'),'32');
    await set(day,17.5);
    expect(await row()).toContain(n('1.000'));
    await controls.getByRole('slider',{name:day,exact:true}).press('ArrowRight');
    expect(await row()).toContain(title('Ovulation','Ovulasi'));
    await clean();
  });

  test(locale+' timed reflex records only completed and current trials',async({page})=>{
    const {controls,n,set,pick,row,rows,clean}=await open(page,locale,'reflex-arc','&slowmo=1');
    const fire=()=>controls.getByRole('button',{name:title('Stimulus!','Beri rangsangan')}).click();
    const record=()=>page.locator('.lab-record').first().evaluate(el=>el.click());
    const output=page.locator('.sim-readout').first();
    await record();await expect(rows).toHaveCount(0);
    await fire();await expect(output).toContainText(n('184.9'));
    expect(await row()).toContain(n('16.7'));
    const path=title('Lab row to record','Baris yang dicatat');
    await pick(path,'conscious');
    expect(await row()).toContain(n('184.9'));
    await set(title('Sensory neuron speed (m/s)','Kecepatan neuron sensorik (m/s)'),40);
    await record();await expect(rows).toHaveCount(2);
    await set(title('Motor neuron speed (m/s)','Kecepatan neuron motorik (m/s)'),40);
    await pick(path,'reflex');await fire();await expect(output).toContainText(n('31.7'));
    expect(await row()).toContain(n('31.7'));
    await pick(title('Scene','Adegan'),'hand');await fire();await expect(output).toContainText(n('42.7'));
    expect(await row()).toContain(n('42.7'));
    await clean();
  });
}

test('fixed spinal delays and separate brain processing survive extreme speed settings',async()=>{
  const {buildStages}=await model('reflex-arc');
  for(const scene of ['hand','knee']) for(const vSens of [1,20,80,120]) for(const vMotor of [1,40,80,120]) {
    const params={scene,vSens,vMotor,brainMs:150};
    const reflex=buildStages(params,false);
    const hand=scene==='hand';
    expect(reflex.total).toBeCloseTo((hand?800:600)*(1/vSens+1/vMotor)+(hand?2.7:1.7),8);
    expect(reflex.synapses).toBe(hand?2:1);
    expect(buildStages({...params,brainMs:200},true).total-buildStages(params,true).total).toBeCloseTo(50,8);
  }
});

test('finish without watching motion, then reject an early reaction',async({page})=>{
  const {controls,rows,pick,row,clean}=await open(page,'id','reflex-arc','&vs=20&vm=80');
  await controls.getByRole('button',{name:'Selesaikan percobaan'}).press('Enter');
  expect(await row()).toContain('39,2');
  await pick('Baris yang dicatat','reaction');
  await controls.evaluate(node=>{
    const press=label=>[...node.querySelectorAll('button')].find(b=>b.textContent===label).click();
    press('Mulai tes reaksi');
    press('Reaksi!');
  });
  await expect(page.locator('.sim-readout').first()).toContainText('Terlalu cepat');
  await page.locator('.lab-record').first().evaluate(el=>el.click());
  await expect(rows).toHaveCount(1);
  await clean();
});

test('pausing the reflex freezes the impulse but the reaction task keeps its own clock',async({page})=>{
  await page.addInitScript(fastClock);
  const {controls,rows,row,pick,clean}=await open(page,'en','reflex-arc');
  const press=name=>controls.getByRole('button',{name,exact:true}).evaluate(el=>el.click());
  const advance=t=>page.evaluate(seconds=>window.fastClock.advance(seconds),t);
  await advance(0.1);
  await press('Stimulus!');
  await advance(0.2);
  await press('Pause');
  await advance(1);
  await page.locator('.lab-record').first().evaluate(el=>el.click());
  await expect(rows).toHaveCount(0);
  await press('Start reaction test');
  await advance(3.6);
  await press('React!');
  await pick('Lab row to record','reaction');
  expect(await row()).toContain('Reaction test');
  await pick('Lab row to record','reflex');
  await press('Resume');
  await advance(1);
  expect(await row()).toContain('16.7');
  await clean();
});
