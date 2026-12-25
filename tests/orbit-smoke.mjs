import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, realpath, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
const chrome = process.env.CHROME_EXE || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = await mkdtemp(join(tmpdir(), 'orbit-test-'));
const child = spawn(chrome, ['--headless=new','--remote-debugging-port=0','--user-data-dir='+profile,'--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-sync','--disable-default-apps','--window-size=1400,950','about:blank'], {stdio:'ignore',windowsHide:true});
const wait = ms => new Promise(r=>setTimeout(r,ms));
let socket, seq = 0;
const pending = new Map(), errors=[];
let passed=0;
async function rpc(method,params={}) {
 const id=++seq;
 return new Promise((resolve,reject)=>{
  pending.set(id,{resolve,reject});
  socket.send(JSON.stringify({id,method,params}));
 });
}
async function evaluate(expression) {
 const reply=await rpc('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
 if(reply.exceptionDetails) throw new Error(JSON.stringify(reply.exceptionDetails));
 return reply.result.value;
}
function check(name,value,expected){assert.deepEqual(value,expected,name);console.log('PASS',name);passed++;}
const page=pathToFileURL(resolve('index.html')).href;
try {
 let port;
 for(let n=0;n<80;n++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0]);if(port)break;}catch{}await wait(150);}
 assert(port,'Chrome debug port ready');
 const targets=await fetch('http://127.0.0.1:'+port+'/json/list').then(r=>r.json());
 socket=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
 socket.addEventListener('message',e=>{
  const msg=JSON.parse(e.data);
  if(msg.id){const p=pending.get(msg.id);if(!p)return;pending.delete(msg.id);msg.error?p.reject(Error(JSON.stringify(msg.error))):p.resolve(msg.result);}
  else if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text);
 });
 await rpc('Runtime.enable');await rpc('Page.enable');
 await rpc('Emulation.setDeviceMetricsOverride',{width:1440,height:950,deviceScaleFactor:1,mobile:false});
 await rpc('Page.navigate',{url:page+'?lang=ar'});
 for(let n=0;n<70;n++){if(await evaluate("document.readyState!=='loading' && !document.querySelector('#orbit-brand-sun').hidden"))break;await wait(100);}
 await wait(200);
 check('17 visible planets',await evaluate("document.querySelectorAll('.app-tile:not(.is-hidden)').length"),17);
 check('Arabic viewport',await evaluate("[document.documentElement.lang,document.documentElement.dir,document.documentElement.scrollWidth<=document.documentElement.clientWidth+1]"),['ar','rtl',true]);
 check('initial M7 sun',await evaluate("!document.getElementById('orbit-brand-sun').hidden && !document.querySelector('.is-sun')"),true);
 check('original logo loaded',await evaluate("document.querySelector('#orbit-brand-sun img').naturalWidth===1254"),true);
  check('original header and favicon',await evaluate("(()=>{const header=document.querySelector('.brand-mark img');const sun=document.querySelector('#orbit-brand-sun img');const icon=document.querySelector('link[rel=icon]');return header.naturalWidth===1254&&header.src===sun.src&&icon.href===sun.src&&icon.type==='image/png'&&header.alt===''&&document.querySelector('.brand [data-l=en]').textContent.includes('Mohammed Al-Saray')})()"),true);
 check('brand safe instagram link',await evaluate("(()=>{const el=document.getElementById('orbit-brand-sun');return [el.href,el.target,el.rel]})()"),['https://www.instagram.com/m7.ai.g/','_blank','noopener noreferrer']);
 check('transparent stage',await evaluate("((s)=>[s.backgroundColor,s.backgroundImage,s.borderTopWidth])(getComputedStyle(document.querySelector('.launcher-grid')))"),['rgba(0, 0, 0, 0)','none','0px']);
 await rpc('Input.dispatchMouseEvent',{type:'mouseMoved',x:2,y:2});await wait(300);
 const before=await evaluate("document.querySelector('[data-app=reelvet]').style.getPropertyValue('--orbit-x')");
 await wait(350);
 const after=await evaluate("document.querySelector('[data-app=reelvet]').style.getPropertyValue('--orbit-x')");
 check('continuous drift',before!==after,true);
 const point=await evaluate("(()=>{const r=document.querySelector('[data-app=reelvet]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2-8}})()");
 await rpc('Input.dispatchMouseEvent',{type:'mouseMoved',...point});await wait(650);
 const hoverBefore=await evaluate("document.querySelector('[data-app=reelvet]').style.getPropertyValue('--orbit-x')");
 await wait(500);
 const hoverAfter=await evaluate("document.querySelector('[data-app=reelvet]').style.getPropertyValue('--orbit-x')");
 check('pointer hover slows rather than freezes',hoverBefore!==hoverAfter,true);
 const stablePoint=await evaluate("(()=>{const r=document.querySelector('[data-app=reelvet] .app-icon').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()");
 await rpc('Input.dispatchMouseEvent',{type:'mouseMoved',...stablePoint});await rpc('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,...stablePoint});await rpc('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,...stablePoint});await wait(1000);
 check('pointer selection chooses ReelVet',await evaluate("document.querySelector('.is-sun').dataset.app"),'reelvet');
 check('center settles',await evaluate("Math.abs(parseFloat(document.querySelector('.is-sun').style.getPropertyValue('--orbit-x')))<3 && Math.abs(parseFloat(document.querySelector('.is-sun').style.getPropertyValue('--orbit-y')))<3"),true);
 check('open target matches selected',await evaluate("document.getElementById('orbit-open').href.endsWith('/projects/reelvet/')"),true);
 check('logo hidden when project selected',await evaluate("document.getElementById('orbit-brand-sun').hidden"),true);
 await evaluate("document.getElementById('orbit-brand-reset').click()");check('return to brand',await evaluate("!document.getElementById('orbit-brand-sun').hidden && !document.querySelector('.is-sun')"),true);
 await evaluate("document.getElementById('orbit-brand-sun').blur()");
 await evaluate("document.querySelector('#orbit-pause').click()");check('manual pause aria state',await evaluate("document.querySelector('#orbit-pause').getAttribute('aria-pressed')"),'true');
 await evaluate("document.querySelector('#orbit-pause').click()");check('manual resume',await evaluate("document.querySelector('#orbit-pause').getAttribute('aria-pressed')"),'false');
 check('speed defaults 1x',await evaluate("document.querySelector('.speed-rate').textContent"),'1×');
 await evaluate("document.querySelector('#orbit-speed').click()");check('speed 2x',await evaluate("document.querySelector('.speed-rate').textContent"),'2×');
 await evaluate("document.querySelector('#orbit-speed').click()");check('speed 3x',await evaluate("document.querySelector('.speed-rate').textContent"),'3×');
 await evaluate("document.querySelector('#orbit-speed').click()");check('speed wraps',await evaluate("document.querySelector('.speed-rate').textContent"),'1×');
 await evaluate("document.querySelector('[data-filter=live]').click()");check('filter three live apps',await evaluate("document.querySelectorAll('.app-tile:not(.is-hidden)').length"),3);check('brand remains center while filtering',await evaluate("!document.getElementById('orbit-brand-sun').hidden && !document.querySelector('.is-sun')"),true);
 await evaluate("document.querySelector('[data-filter=all]').click()");await evaluate("document.querySelector('#orbit-mode-toggle').click()");check('grid mode preserved',await evaluate("!document.querySelector('.launcher-grid').classList.contains('orbit-mode')"),true);
 check('all 17 direct links',await evaluate("new Set([...document.querySelectorAll('.app-tile')].map(a=>a.href)).size"),17);
 await evaluate("document.querySelector('#orbit-mode-toggle').click()");check('orbit mode restored',await evaluate("document.querySelector('.launcher-grid').classList.contains('orbit-mode')"),true);
 await evaluate("document.querySelector('#lang-toggle').click()");check('English LTR',await evaluate("[document.documentElement.lang,document.documentElement.dir]"),['en','ltr']);
 for(const width of [320,360,768]){
  await rpc('Emulation.setDeviceMetricsOverride',{width,height:812,deviceScaleFactor:1,mobile:true});
  await rpc('Emulation.setTouchEmulationEnabled',{enabled:true});await wait(250);
  check('grid fallback '+width,await evaluate("!document.querySelector('.launcher-grid').classList.contains('orbit-mode') && document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"),true);
 }
 await rpc('Emulation.setDeviceMetricsOverride',{width:1440,height:950,deviceScaleFactor:1,mobile:false});await rpc('Emulation.setTouchEmulationEnabled',{enabled:false});
 await rpc('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await wait(250);
 check('reduced-motion grid',await evaluate("!document.querySelector('.launcher-grid').classList.contains('orbit-mode')"),true);
 check('no browser JS errors',errors,[]);
 console.log('All passed:',passed);
}finally{
 try{socket?.close()}catch{}
 child.kill();
 await wait(250);
 const root=await realpath(tmpdir()), target=await realpath(profile).catch(()=>null);
 if(target && dirname(target).toLowerCase()===root.toLowerCase() && basename(target).startsWith('orbit-test-')) await rm(target,{recursive:true,force:true,maxRetries:3,retryDelay:150}).catch(()=>{});
}
