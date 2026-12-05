import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
const errs=[]; p.on('pageerror', e=>errs.push(e.message)); p.on('console', m=>m.type()==='error'&&errs.push(m.text()));
await p.goto('file://' + process.cwd() + '/dist/index.html#/'); await p.waitForTimeout(3000);
await p.click('nav[aria-label=Primary] >> text=Work'); await p.waitForTimeout(700);
await p.screenshot({ path: 'docs/screenshots/t-curtain.png' });
await p.waitForTimeout(2000);
console.log('hash after nav:', await p.evaluate(()=>location.hash), '| title:', await p.title());
// archive: search + filter
await p.fill('#q','sensor'); await p.waitForTimeout(300);
console.log('search sensor ->', await p.textContent('[role=status][aria-live=polite]'));
await p.fill('#q',''); await p.click('button:has-text("Paused")'); await p.waitForTimeout(300);
console.log('paused ->', (await p.$$eval('ol[aria-label=Projects] h2', e=>e.map(x=>x.textContent))).join(','));
await p.click('text=Clear filters'); await p.waitForTimeout(300);
// shared element expansion
await p.click('ol[aria-label=Projects] h2 a >> text=ECHOES'); await p.waitForTimeout(650);
await p.screenshot({ path: 'docs/screenshots/t-flip.png' });
await p.waitForTimeout(2500);
console.log('hash after flip:', await p.evaluate(()=>location.hash));
await p.goBack(); await p.waitForTimeout(2500);
console.log('hash after back:', await p.evaluate(()=>location.hash));
// reduced motion
const ctx = await b.newContext({ reducedMotion:'reduce', viewport:{width:1280,height:800} });
const q = await ctx.newPage(); q.on('pageerror', e=>errs.push('RM '+e.message));
await q.goto('file://' + process.cwd() + '/dist/index.html#/'); await q.waitForTimeout(1500);
const vis = await q.evaluate(()=>{const e=document.querySelector('#hero-name .mw > span'); return getComputedStyle(e).transform});
await q.click('nav[aria-label=Primary] >> text=About'); await q.waitForTimeout(600);
console.log('reduced: char transform', vis, '| about hash', await q.evaluate(()=>location.hash));
// keyboard: tab to skip link
console.log('errors:', JSON.stringify(errs));
await b.close();
