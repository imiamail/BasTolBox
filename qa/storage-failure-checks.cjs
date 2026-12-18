// Isolated local-storage failure injection. Uses only synthetic user data.
const assert=require('node:assert/strict');
const engine=require('playwright')[process.env.TEST_BROWSER||'chromium'];
const base='http://localhost:8083/';
async function deny(page,keys){
 await page.evaluate(keys=>{const original=Storage.prototype.setItem;window.__qaStorageOriginal=original;Storage.prototype.setItem=function(k,v){if(keys.includes(k))throw new DOMException('QA simulated storage refusal','QuotaExceededError');return original.call(this,k,v)}},keys);
}
async function restore(page){await page.evaluate(()=>{Storage.prototype.setItem=window.__qaStorageOriginal;delete window.__qaStorageOriginal})}
(async()=>{const browser=await engine.launch();try{
 async function run(path,fn){const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});try{await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());const p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(base+path,{waitUntil:'domcontentloaded'});await fn(p);assert.deepEqual(errors,[])}finally{await ctx.close()}}
 await run('professional.html?lang=ru#field',async p=>{
  await p.locator('#checks input').first().check();
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('mybas.pro.checks'))),[0]);
  await deny(p,['mybas.pro.checks','mybas.pro.notes']);
  await p.locator('#check-reset').click();assert.match(await p.locator('#check-progress').textContent(),/Не сохранено/);
  assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('mybas.pro.checks'))),[0]);
  await p.locator('#language').selectOption('fr');
  assert.ok((await p.locator('#check-progress').textContent()).includes(await p.evaluate(()=>MB_PRO_TEXT['Not saved'][2])));
  await p.locator('#field .mb-workspace-switch select').selectOption('1');
  await p.locator('#field-notes').fill('Synthetic note: storage denied');
  assert.equal(await p.locator('#save-status').textContent(),await p.evaluate(()=>MB_PRO_TEXT['Storage unavailable; notes not saved.'][2]));
  assert.equal(await p.evaluate(()=>localStorage.getItem('mybas.pro.notes')),null);
  await restore(p);await p.locator('#field-notes').fill('Synthetic note: recovered');
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('mybas.pro.notes'))),'Synthetic note: recovered');
  await p.locator('#field .mb-workspace-switch select').selectOption('0');
  await p.locator('#checks input').first().check();
  assert.equal(await p.locator('#check-progress').textContent(),'1 / 6');
 });
 await run('learning-studio.html?lang=ru',async p=>{
  await p.locator('.ls-course button').first().click();await p.locator('button[data-ls-view=quiz]').click();
  await deny(p,['mybas.learning.sessions.v1']);
  await p.locator('.ls-options button').first().click();
  assert.match(await p.locator('[data-quiz-storage]').textContent(),/Прогресс не сохранён/);
  assert.ok(await p.locator('.ls-options button').first().isDisabled());
  await p.locator('#language').selectOption('en');
  assert.match(await p.locator('[data-quiz-storage]').textContent(),/Progress not saved/);
  await restore(p);await p.locator('#ls-content .ls-primary').click();
  assert.match(await p.locator('[data-quiz-storage]').textContent(),/✓/);
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('mybas.learning.sessions.v1')).electrical.qi),1);
 });
 await run('hvac-academy.html?lang=ru',async p=>{
  await p.locator('.hv-course button').first().click();await p.locator('button[data-hv-view=quiz]').click();
  await deny(p,['mybas.hvac.progress.v1']);
  const count=await p.evaluate(()=>MB_HVAC.topics[0].questions.length);
  for(let i=0;i<count;i++){
   const answer=await p.evaluate(()=>{const id=MB_HVAC.topics[0].id,v=JSON.parse(localStorage.getItem('mybas.hvac.sessions.v1'))['topic:'+id],item=v.items[v.at],t=MB_HVAC.topics.find(t=>t.id===item.id);return item.order.indexOf(t.questions[item.index][4])});
   assert.ok(answer>=0);await p.locator('.hv-quiz .ls-options button').nth(answer).click();await p.locator('.hv-quiz .ls-primary').click();
  }
  assert.match(await p.locator('[data-quiz-storage]').textContent(),/Прогресс не сохранён/);
  assert.equal(await p.evaluate(()=>localStorage.getItem('mybas.hvac.progress.v1')),null);
  assert.match(await p.locator('#hv-stat').textContent(),/0\/13$/);
  await restore(p);await p.locator('#language').selectOption('en');
  assert.match(await p.locator('[data-quiz-storage]').textContent(),/✓/);
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('mybas.hvac.progress.v1'))[MB_HVAC.topics[0].id]),true);
  assert.match(await p.locator('#hv-stat').textContent(),/1\/13$/);
 });
 console.log('Storage failure warnings, language persistence, and recovery checks passed.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
