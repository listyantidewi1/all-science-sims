import { test, expect } from '@playwright/test';
import { trackErrors } from './helpers.js';
import { transformer } from '../src/sims/engineering/transformer/model.js';
import { received, source, C, OFFSET } from '../src/sims/music/doppler-audio/model.js';
import { generator } from '../src/sims/physics/ac-generator/model.js';
import { atwood, TRAVEL } from '../src/sims/physics/atwood/model.js';

test.use({ viewport:{width:360,height:840}, reducedMotion:'reduce', hasTouch:true });

test('both peak currents give the same mean power for a resistive load', () => {
  for (const [N1,N2,V1,R,V2] of [[100,200,120,100,240],[10,2000,240,1,48000],[2000,10,10,1000,.05],[100,100,120,100,120]]) {
    const r=transformer({N1,N2,V1,R});
    expect(r.V2).toBeCloseTo(V2,10);
    expect(r.I2).toBeCloseTo(V2/R,10);
    expect(r.I1/r.I2).toBeCloseTo(N2/N1,10);
    expect(r.P1).toBeCloseTo(V2**2/(2*R),10);
    expect(r.P2).toBeCloseTo(r.P1,10);
  }
});

test('sound received after each pass travels from the earlier position on the correct leg', () => {
  for (const v of [0,60,200]) {
    for (const d of [0,30,130,200,320,400,430,540,600,740,799]) {
      const r=received(d,v,440);
      expect(C*r.delay).toBeCloseTo(Math.hypot(source(d-v*r.delay).x,OFFSET),7);
      // Independently compare successive crest arrival times.
      const dt=1e-6;
      const flight=t => Math.hypot(source(d-v*r.delay+v*t).x,OFFSET)/C;
      const interval=dt+flight(dt)-flight(0);
      expect(r.heard).toBeCloseTo(440*dt/interval,2);
    }
    expect(received(200+v*OFFSET/C,v,440).heard).toBeCloseTo(440,5);
    expect(received(600+v*OFFSET/C,v,440).heard).toBeCloseTo(440,5);
  }
  expect(received(130,200,440).heard).toBeGreaterThan(440);
  expect(received(320,200,440).heard).toBeLessThan(440);
});

test('slip rings change sign and the commutator restores positive voltage', () => {
  for (const rings of ['slip','split']) {
    const s={turns:100,B:.1,area:100,f:50,rings};
    expect(generator(s,.125).volts).toBeCloseTo(10*Math.PI,9);
    expect(generator(s,.375).volts).toBeCloseTo((rings==='slip'?-10:10)*Math.PI,9);
    expect(generator(s,.5).volts).toBeCloseTo(0,10);
    expect(generator(s,.5).effective).toBeCloseTo(10*Math.PI/Math.SQRT2,9);
  }
});

test('the two pulley pointers move the same distance even when masses are exchanged', () => {
  for (const m of [0.5,3,5,15]) {
    for (const f of [0,.5,1]) {
      const a=atwood({m1:5,m2:m},f), b=atwood({m1:m,m2:5},f);
      expect(a.y).toBeCloseTo(Math.sign(5-m)*TRAVEL*f*f,9);
      expect(a.y+b.y).toBeCloseTo(0,9);
      expect(a.tension).toBeCloseTo(b.tension,9);
    }
  }
});

for (const id of [false,true]) {
  const lang=id?'ID':'EN';
  const controls=page => page.locator('.sim-controls');
  const click=(page,name) => controls(page).getByRole('button',{name,exact:true}).tap();
  const n=s => id?s.replaceAll('.',','):s;
  async function open(page,path) {
    const [slug,...params]=path.split('&');
    await page.goto((id?'/id/':'/')+slug+'/?autostart=1&'+params.join('&'));
    const canvas=page.locator('.sim-stage canvas').first();
    await expect(canvas).toHaveAttribute('aria-label',/.+/);
    return canvas;
  }

  test(lang+' transformer presets, stepping and average power record',async({page}) => {
    const errors=trackErrors(page);
    const c=await open(page,'engineering/transformer');
    await expect(c).toHaveAttribute('aria-label',/288[.,]00 W.*45°/);
    await click(page,id?'Maju 45°':'Step 45°');
    await expect(c).toHaveAttribute('aria-label',/90°/);
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-table tbody')).toContainText(n('288.000'));
    await click(page,id?'Turun 20×':'Step-down 20×');
    await expect(c).toHaveAttribute('aria-label',/V₂ = 6[.,]00 V/);
    await click(page,'1:1');
    await expect(c).toHaveAttribute('aria-label',id?/Isolasi/:/Isolation/);
    await controls(page).getByRole('slider').nth(1).press('End');
    await expect(c).toHaveAttribute('aria-label',/N₂\/N₁ = 20[.,]00/);
    expect(errors).toEqual([]);
  });

  test(lang+' the opt-in oscillator follows emission time, pause and a stationary source',async({page}) => {
    const errors=trackErrors(page);
    await page.addInitScript(() => {
      const create=AudioContext.prototype.createOscillator;
      AudioContext.prototype.createOscillator=function() {
        const node=create.call(this);
        window.siren=node;
        return node;
      };
    });
    const c=await open(page,'music/doppler-audio');
    expect(await page.evaluate(() => !!window.siren)).toBe(false);
    await expect(c).toHaveAttribute('aria-label',id?/532,8 Hz/:/532\.8 Hz/);
    await click(page,id?'Putar bunyi':'Play sound');
    const hz=() => page.evaluate(() => window.siren?.frequency.value);
    await expect.poll(hz).toBeCloseTo(532.8,0);
    await click(page,id?'Sejajar':'Level');
    await expect.poll(hz).toBeCloseTo(453.9,0);
    await click(page,id?'Maju 50 ms':'Step 50 ms');
    await expect.poll(hz).toBeCloseTo(425.6,0);
    await click(page,id?'Menjauh':'Recede');
    await expect.poll(hz).toBeCloseTo(374.7,0);
    await controls(page).getByRole('checkbox',{name:id?'Sumber bergerak':'Source moving'}).uncheck();
    await expect.poll(hz).toBeCloseTo(440,1);
    await expect(c).toHaveAttribute('aria-label',/440[.,]0 Hz/);
    await click(page,id?'Matikan bunyi':'Stop sound');
    expect(errors).toEqual([]);
  });

  test(lang+' generator preserves polarity and small recorded voltages',async({page}) => {
    const errors=trackErrors(page);
    const c=await open(page,'physics/ac-generator&progress=37.5&flux=shown');
    await expect(c).toHaveAttribute('aria-label',/-31[.,]4 V/);
    await controls(page).getByRole('combobox').first().selectOption('split');
    await expect(c).toHaveAttribute('aria-label',/ 31[.,]4 V/);
    await open(page,'physics/ac-generator&progress=12.5&turns=1&area-cm2=10&b-tesla=0.01&freq-hz=0.5');
    await expect(c).toHaveAttribute('aria-label',/0[.,]031 mV/);
    await page.locator('.lab-record').click();
    await expect(page.locator('.lab-table tbody')).toContainText(n('0.000031'));
    expect(errors).toEqual([]);
  });

  test(lang+' reversed pulley trial, rewind and equal masses',async({page}) => {
    const errors=trackErrors(page);
    const c=await open(page,'physics/atwood&mass-m1-kg=0.5&mass-m2-kg=15&progress=100');
    await expect(c).toHaveAttribute('aria-label',/1[.,]50 \/ 1[.,]5 m/);
    await click(page,id?'Kembali ke awal':'Rewind');
    await expect(c).toHaveAttribute('aria-label',id?/lepaskan/:/let go/);
    await open(page,'physics/atwood&mass-m1-kg=5&mass-m2-kg=5&progress=100');
    await expect(c).toHaveAttribute('aria-label',/49[.,]00 N.*0[.,]00 \/ 1[.,]5 m/);
    expect(errors).toEqual([]);
  });
}
