import { chromium } from 'playwright';
const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
const run = async (route, from, to, label) => {
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('file://' + process.cwd() + '/dist/index.html#' + route); await p.waitForTimeout(3000);
  await p.evaluate(y => window.scrollTo(0,y), from); await p.waitForTimeout(1500);
  const fps = await p.evaluate(([a,b2]) => new Promise(r => { let c=0; const s=performance.now(); let y=a; const f=()=>{ c++; y+=30; if(y>b2) y=a; window.scrollTo(0,y); if(performance.now()-s<2500) requestAnimationFrame(f); else r(Math.round(c/2.5)); }; requestAnimationFrame(f); }), [from,to]);
  console.log(label, fps+' fps'); await p.close();
};
await run('/', 1200, 2400, 'home (manifesto/porcelain, hero shader paused):');
await run('/', 3000, 5500, 'home (pinned horizontal showcase):');
await run('/work/echoes', 1000, 6000, 'case study scroll:');
await b.close();
