import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_CORE).href);
const runtime=(await import(pathToFileURL(process.env.CHROMIUM_RUNTIME).href)).default;
const url='http://127.0.0.1:8646';
const s=spawn('python3',['-m','http.server','8646','--bind','127.0.0.1','--directory',fileURLToPath(new URL('../',import.meta.url))],{stdio:'ignore'});
let b;
try{for(let i=0;i<45;i++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,85));}
 b=await chromium.launch({executablePath:await runtime.executablePath(),args:runtime.args});
 for(const mobile of [false,true]){
  const p=await b.newPage({viewport:{width:mobile?390:1100,height:810},isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
  assert.equal(await p.locator('.card').count(),5);
  const action=async target=>{await target.scrollIntoViewIfNeeded();if(!mobile){await target.click();return;}const q=await target.boundingBox();await p.touchscreen.tap(q.x+q.width/2,q.y+q.height/2);};
  const ink=p.locator('ink-knife'),slider=ink.getByRole('slider',{name:'Ink coverage'});
  if(mobile){await slider.scrollIntoViewIfNeeded();const q=await slider.boundingBox();await p.touchscreen.tap(q.x+q.width*.75,q.y+q.height*.5);assert.ok(await ink.evaluate(x=>x.value>60));}
  else{await slider.press('ArrowRight');assert.equal(await ink.evaluate(x=>x.value),45);}
  await slider.press('End');assert.equal(await p.locator('#ink-knife-form').evaluate(x=>new FormData(x).get('coverage')),'100');
  await p.locator('#ink-knife-form').evaluate(x=>x.reset());assert.equal(await ink.evaluate(x=>x.value),40);
  const feed=p.locator('feed-gauge');
  await action(feed.getByRole('button',{name:'Increase feed gap'}));assert.equal(await feed.evaluate(x=>x.value),4);
  await feed.getByRole('spinbutton').press('ArrowUp');assert.equal(await feed.evaluate(x=>x.value),5);
  await feed.getByRole('spinbutton').fill('11');await feed.getByRole('spinbutton').press('Tab');
  assert.equal(await p.locator('#feed-gauge-form').evaluate(x=>new FormData(x).get('gap')),'8');
  assert.ok(await feed.getByRole('button',{name:'Increase feed gap'}).isDisabled());
  await p.locator('#feed-gauge-form').evaluate(x=>x.reset());assert.equal(await feed.evaluate(x=>x.value),3);
  const frame=p.locator('frisket-fold'),latch=frame.locator('summary');
  await action(latch);assert.equal(await frame.evaluate(x=>x.open),true);
  await latch.press('Enter');assert.equal(await frame.evaluate(x=>x.open),false);
  const proof=p.locator('proof-flip'),button=proof.getByRole('button',{name:'Show aligned proof'});
  await action(button);assert.equal(await button.getAttribute('aria-pressed'),'true');
  assert.equal(await p.locator('#proof-flip-form').evaluate(x=>new FormData(x).get('proof')),'aligned');
  await button.press('Space');assert.equal(await proof.evaluate(x=>x.value),'offset');
  if(mobile)assert.equal(await proof.locator('.face').first().evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  for(const slug of ['ink-knife','feed-gauge','frisket-fold','proof-flip']){await p.goto(url+'/'+slug+'/');await p.locator(slug).waitFor();}
  assert.deepEqual(errors,[]);await p.close();
 }
 console.log('Four companions: real mouse, touch, keyboard, constraints, form reset, reduced motion, and standalone previews passed.');
}finally{await b?.close();s.kill();}
