import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
const {chromium}=await import(pathToFileURL(process.env.PLAYWRIGHT_CORE).href);
const c=(await import(pathToFileURL(process.env.CHROMIUM_RUNTIME).href)).default;
const url='http://127.0.0.1:8645';
const s=spawn('python3',['-m','http.server','8645','--bind','127.0.0.1','--directory',fileURLToPath(new URL('../',import.meta.url))],{stdio:'ignore'});
let b;
try{for(let i=0;i<45;i++){try{if((await fetch(url)).ok)break}catch{}await new Promise(r=>setTimeout(r,85));}
 b=await chromium.launch({executablePath:await c.executablePath(),args:c.args});
 for(const width of [1120,390,320]){
  const mobile=width<500;const p=await b.newPage({viewport:{width,height:810},isMobile:mobile,hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(url);
  const reg=p.locator('register-chase');
  await p.getByRole('slider',{name:'Horizontal registration',exact:true}).press('ArrowRight');
  await p.getByRole('slider',{name:'Vertical registration',exact:true}).press('ArrowLeft');
  assert.deepEqual(await reg.evaluate(e=>e.value),[1,-1]);assert.equal(await p.locator('#register').evaluate(f=>new FormData(f).get('offset')),'1,-1');
  await p.locator('#register').evaluate(f=>f.reset());assert.deepEqual(await reg.evaluate(e=>e.value),[0,0]);
  const target=reg.locator('.bed');await target.evaluate(e=>e.scrollIntoView({block:'center',behavior:'instant'}));
  const q=await target.boundingBox(),x=q.x+q.width*.5,y=q.y+q.height*.5,d=q.width*.08;
  await reg.evaluate(e=>{window.changes=0;e.addEventListener('change',()=>window.changes++);});
  if(mobile){const cd=await p.context().newCDPSession(p);await cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+d,y:y-d}]});await cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});}
  else{await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+d,y-d,{steps:6});await p.mouse.up();}
  assert.deepEqual(await reg.evaluate(e=>e.value),[3,-3]);assert.equal(await p.evaluate(()=>window.changes),1);
  if(!mobile){await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x-d,y+d);await target.evaluate(e=>e.dispatchEvent(new PointerEvent('pointercancel',{pointerId:1})));await p.mouse.up();assert.deepEqual(await reg.evaluate(e=>e.value),[3,-3]);assert.equal(await p.evaluate(()=>window.changes),1);}
  if(mobile)assert.equal(await reg.locator('.sheet').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert.deepEqual(errors,[]);
  if(process.env.CHASE_SHOTS)await p.screenshot({path:process.env.CHASE_SHOTS+'/'+width+'.png',fullPage:true});
  await p.locator('.card').first().getByRole('link',{name:'Open full preview'}).click();assert.ok(p.url().endsWith('/register-chase/'));assert.deepEqual(await p.locator('register-chase').evaluate(e=>e.value),[0,0]);
  await p.close();
 }
 console.log('Register Chase: real mouse/touch, keyboard, 390/320 responsive controls, pointer cancellation, independent axes, form/reset and reduced motion passed.');
}finally{await b?.close();s.kill();}
