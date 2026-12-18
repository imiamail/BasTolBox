const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const sw=fs.readFileSync(require('node:path').join(__dirname,'../sw.js'),'utf8'),loader=fs.readFileSync(require('node:path').join(__dirname,'../premium-ui.js'),'utf8');
const rev=sw.match(/const SUBJECT_REVISION='([^']+)'/)[1];
assert.ok(fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8').includes('premium-ui.js?v='+rev));
assert.ok(loader.includes('subject-library.js?v='+rev));assert.ok(loader.includes('subject-library.css?v='+rev));
const entries=new Map(),handlers={},scope='https://mybastools.com/';let online=true;
const getKey=r=>typeof r==='string'?r:r.url;
const cache={async addAll(requests){for(const r of requests)entries.set(getKey(r),new Response('new:'+getKey(r)))},async match(r){return entries.get(getKey(r))?.clone()},async put(r,val){entries.set(getKey(r),val.clone())}};
const self={registration:{scope},location:{origin:scope.slice(0,-1)},addEventListener(type,fn){(handlers[type]??=[]).push(fn)},async skipWaiting(){},clients:{async claim(){}}};
const world={URL,Request,Response,self,caches:{async open(){return cache},async keys(){return []}},fetch:async r=>{if(!online)throw Error('offline');return new Response('network:'+r.url)}};
vm.runInNewContext(sw,world);
(async()=>{
 let p;handlers.install[0]({waitUntil(v){p=v}});await p;
 for(const f of ['premium-ui.js','subject-library.js','subject-library.css']){
  const key=scope+f+'?v='+rev;
  assert.ok(entries.has(key),'versioned offline asset missing');
  assert.equal(await entries.get(key).clone().text(),'new:'+key,'precache must load the exact revision from the network');
  const event={request:new Request(key),respondWith(v){p=v}};
  online=true;handlers.fetch[0](event);assert.equal(await (await p).text(),'network:'+key);
  online=false;handlers.fetch[0](event);assert.equal(await (await p).text(),'network:'+key);
 }
 console.log('Versioned EMT assets: both preload, online and offline exact-version requests pass.');
})().catch(e=>{console.error(e);process.exitCode=1});
