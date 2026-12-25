import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtemp, readFile, rm, realpath, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, basename } from 'node:path';
import { pathToFileURL } from 'node:url';
const chrome = process.env.CHROME_EXE || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const profile = await mkdtemp(join(tmpdir(), 'case-orbit-test-'));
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
const pages=await (async()=>{const fs=await import('node:fs/promises');return (await fs.readdir(resolve('projects'),{withFileTypes:true})).filter(x=>x.isDirectory()).map(x=>x.name).sort()})();
try {
 let port;
 for(let n=0;n<80;n++){try{port=Number((await readFile(join(profile,'DevToolsActivePort'),'utf8')).split(/\r?\n/)[0]);if(port)break;}catch{}await wait(150);}
 assert(port,'Chrome debug port ready');
 const targets=await fetch('http://127.0.0.1:'+port+'/json/list').then(r=>r.json());
 socket=new WebSocket(targets.find(x=>x.type==='page').webSocketDebuggerUrl);
 await new Promise((resolve,reject)=>{socket.addEventListener('open',resolve,{once:true});socket.addEventListener('error',reject,{once:true});});
 socket.addEventListener('message',e=>{const msg=JSON.parse(e.data);if(msg.id){const p=pending.get(msg.id);if(!p)return;pending.delete(msg.id);msg.error?p.reject(Error(JSON.stringify(msg.error))):p.resolve(msg.result);}else if(msg.method==='Runtime.exceptionThrown')errors.push(msg.params.exceptionDetails.text);});
 await rpc('Runtime.enable');await rpc('Page.enable');
 await rpc('Emulation.setDeviceMetricsOverride',{width:1440,height:950,deviceScaleFactor:1,mobile:false});
 check('18 project routes',pages.length,18);
 async function loadCase(name,lang='ar'){
  const url=pathToFileURL(resolve('projects',name,'index.html')).href+'?lang='+lang;
  await rpc('Page.navigate',{url});
  for(let n=0;n<90;n++){try{if(await evaluate("location.href.includes("+JSON.stringify('/projects/'+name+'/')+") && document.readyState!=='loading' && document.querySelector('.case-orbit-portal') && !document.querySelector('#orbit-brand-sun').hidden"))return url;}catch{} await wait(100);}
  throw Error('case navigation timed out: '+name);
 }
 for(const name of pages){
  await loadCase(name);
  check(name+' portal and destinations',await evaluate("(()=>{const g=document.querySelector('.case-mini-orbit');const items=[...g.querySelectorAll('.app-tile')];return g.classList.contains('orbit-mode') && items.length>=3 && items.every(a=>a.getAttribute('href').startsWith('#')?!!document.getElementById(a.hash.slice(1)):a.href.startsWith('https://')&&a.target==='_blank'&&a.rel.includes('noopener')) && new Set([...document.querySelectorAll('[id]')].map(x=>x.id)).size===document.querySelectorAll('[id]').length})()"),true);
  check(name+' original central M7 link',await evaluate("(()=>{const a=document.getElementById('orbit-brand-sun');return !a.hidden&&a.href==='https://www.instagram.com/m7.ai.g/'&&a.target==='_blank'&&a.querySelector('img').naturalWidth>0})()"),true);
  check(name+' original header and favicon',await evaluate("(()=>{const header=document.querySelector('.brand-mark img');const sun=document.querySelector('#orbit-brand-sun img');const icon=document.querySelector('link[rel=icon]');return header.naturalWidth===1254&&header.src===sun.src&&icon.href===sun.src&&icon.type==='image/png'&&header.alt===''&&document.querySelector('.brand [data-l=en]').textContent.includes('Mohammed Al-Saray')})()"),true);
  check(name+' no overflow desktop',await evaluate("document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"),true);
 }
 await loadCase('khatwa');
 await evaluate("document.querySelector('[data-app=section-1]').click()");
 check('selected section centered',await evaluate("document.querySelector('.is-sun').dataset.app"),'section-1');
 check('actual section target',await evaluate("document.getElementById('orbit-open').hash==='#m7-case-section-1'"),true);
 await evaluate("document.getElementById('orbit-open').click()");await wait(350);
 check('section opens on page',await evaluate("location.hash==='#m7-case-section-1'"),true);
 await evaluate("document.getElementById('orbit-brand-reset').click()");
 check('return original sun',await evaluate("!document.getElementById('orbit-brand-sun').hidden"),true);
 await evaluate("document.getElementById('orbit-mode-toggle').click()");
 check('grid view fallback',await evaluate("!document.querySelector('.case-mini-orbit').classList.contains('orbit-mode')"),true);
 await evaluate("document.getElementById('orbit-mode-toggle').click()");
 check('orbit view returns',await evaluate("document.querySelector('.case-mini-orbit').classList.contains('orbit-mode')"),true);
 await evaluate("document.getElementById('lang-toggle').click()");
 check('English case LTR',await evaluate("[document.documentElement.lang,document.documentElement.dir]"),['en','ltr']);
 for(const w of [320,360,768]){
  await rpc('Emulation.setDeviceMetricsOverride',{width:w,height:812,deviceScaleFactor:1,mobile:true});
  await rpc('Emulation.setTouchEmulationEnabled',{enabled:true});await wait(200);
  check('mobile fixed icons '+w,await evaluate("!document.querySelector('.case-mini-orbit').classList.contains('orbit-mode')&&document.documentElement.scrollWidth<=document.documentElement.clientWidth+1"),true);
 }
 await rpc('Emulation.setDeviceMetricsOverride',{width:1440,height:950,deviceScaleFactor:1,mobile:false});await rpc('Emulation.setTouchEmulationEnabled',{enabled:false});await rpc('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});await wait(200);
 check('reduced motion fixed grid',await evaluate("!document.querySelector('.case-mini-orbit').classList.contains('orbit-mode')"),true);
 check('no uncaught errors',errors,[]);
 console.log('All passed:',passed);
}finally{
 try{socket?.close()}catch{}
 child.kill();
 await wait(250);
 const root=await realpath(tmpdir()), target=await realpath(profile).catch(()=>null);
 if(target && dirname(target).toLowerCase()===root.toLowerCase() && basename(target).startsWith('case-orbit-test-')) await rm(target,{recursive:true,force:true,maxRetries:3,retryDelay:150}).catch(()=>{});
}
