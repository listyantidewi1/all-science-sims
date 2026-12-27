// Run after npm run build. Screenshots are local review material, never published.
import { chromium } from 'playwright';
import { preview } from 'vite';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { SIMS } from '../src/catalog/index.js';

const out = process.env.VISUAL_DIR || 'test-results/visual';
mkdirSync(out, { recursive:true });
const server = await preview({ preview:{host:'127.0.0.1',port:4196,strictPort:true},build:{outDir:process.env.VISUAL_DIST || 'dist'} });
const browser = await chromium.launch({ executablePath:process.env.PW_CHROMIUM_PATH });
const queue = SIMS.filter(s => process.argv.length === 2 || process.argv.slice(2).includes(s.id))
  .sort((a,b) => (a.subject+'/'+a.id).localeCompare(b.subject+'/'+b.id));
async function worker(width) {
  const page = await browser.newPage({ viewport:{width,height:870},serviceWorkers:'block',reducedMotion:'reduce',hasTouch:width===360 });
  page.setDefaultTimeout(14000);
  // Log edge and size warnings for review. A clipped decorative string may be intentional.
  await page.addInitScript(() => {
    const proto = CanvasRenderingContext2D.prototype, fill = proto.fillText;
    window.issues = { small:new Set(), edge:new Set() };
    proto.fillText = function(str,x,y,...extra) {
      if (this.canvas.isConnected && this.canvas.clientWidth && str) {
        const m=this.getTransform(), k=this.canvas.clientWidth/this.canvas.width;
        const size=parseFloat(this.font.match(/[\d.]+px/)?.[0])*k*Math.hypot(m.a,m.b);
        if (size<9.9) window.issues.small.add(String(str));
        if (m.b===0 && m.a>0 && !extra.length) {
          const r=this.measureText(str), left=m.e+m.a*(x-r.actualBoundingBoxLeft), right=m.e+m.a*(x+r.actualBoundingBoxRight);
          if (left*k < -2 || (right-this.canvas.width)*k>2) window.issues.edge.add(String(str));
        }
      }
      return fill.call(this,str,x,y,...extra);
    };
  });
  while(queue.length) {
    const {subject,id}=queue.shift(), path=subject+'/'+id;
    const base=out+'/'+subject+'_'+id+'_'+width;
    if (existsSync(base+'.json') && existsSync(base+'.jpg')) continue;
    try {
      await page.goto('http://127.0.0.1:4196/'+(width===360?'id/':'')+path+'/?autostart=1',{waitUntil:'domcontentloaded'});
      const stage=page.locator('.sim-stage');
      await stage.locator('canvas,svg,.sim-controls,.lab-panel').first().waitFor({state:'attached'});
      await page.evaluate(()=>document.fonts.ready.then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true))))));
      const box=await stage.evaluate(el=>{
        const candidates=[...el.querySelectorAll('canvas,svg')].map(n=>n.getBoundingClientRect());
        const r=candidates.find(r=>r.width>145 && r.height>100)||el.getBoundingClientRect();
        return {x:Math.max(0,r.x+scrollX),y:Math.max(0,r.y+scrollY),width:Math.min(r.width,innerWidth),height:Math.min(660,r.height)};
      });
      await page.screenshot({path:base+'.jpg',quality:83,clip:box,fullPage:true});
      const flags=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,small:[...window.issues.small].slice(0,5),edge:[...window.issues.edge].slice(0,5),error:!!document.querySelector('.sim-error')}));
      writeFileSync(base+'.json',JSON.stringify({path,width,...flags}));
    } catch(e) {console.error(path,width,e.message.slice(0,140));}
  }
}
try {
  const all=[...queue];
  for (const width of [360,1280]) {
    queue.splice(0,queue.length,...all);
    await Promise.all(Array.from({length:4},()=>worker(width)));
  }
} finally { await browser.close();server.httpServer.close(); }
