const assert=require('node:assert/strict'),engine=require('playwright')[process.env.TEST_BROWSER||'chromium'];
const origin='http://localhost:8081',base=origin+'/field-markup.html?lang=en';
const records=new Map(),requests=[],comments=[];let unavailable=false,slowPublish=false;
const cors={'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'apikey, content-type, authorization','cache-control':'no-store'};
const publicRow=(p,full=false)=>({id:p.p_id,title:p.p_title,author:p.p_author,comment_count:comments.filter(c=>c.id===p.p_id).length,comment:p.p_comment,width:p.p_width,height:p.p_height,thumb:p.p_thumb,updated_at:p.updated_at,...(full?{image:p.p_image}:{})});
async function install(ctx){
 await ctx.route('**/field-share-config.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.MB_SHARE_CONFIG={url:"https://markup-test.supabase.co",key:"sb_publishable_test_only_123456789"};'}));
 await ctx.route('https://markup-test.supabase.co/rest/v1/rpc/**',async r=>{
  if(r.request().method()==='OPTIONS')return r.fulfill({status:204,headers:cors});
  const name=r.request().url().split('/').at(-1),a=r.request().postDataJSON();requests.push({name,args:a});if(unavailable&&['markup_publish_named','markup_unpublish'].includes(name))return r.fulfill({status:503,headers:cors,contentType:'application/json',body:'{}'});
  if(slowPublish&&name==='markup_publish_named')await new Promise(resolve=>setTimeout(resolve,2500));
  const old=records.get(a.p_id);let result;
  if(name==='markup_list')result=[...records.values()].filter(x=>x.active).slice(a.p_offset,a.p_offset+30).map(x=>publicRow(x));
  else if(name==='markup_read')result=old?.active?publicRow(old,true):null;
  else if(name==='markup_publish_named'){result=(!old||old.p_token===a.p_token)&&(a.p_activate||!!old?.active);if(result)records.set(a.p_id,{...a,active:true,updated_at:new Date().toISOString()})}
  else if(name==='markup_discuss')result=old?.active?comments.filter(c=>c.id===a.p_id):null;
  else if(name==='markup_activity')result=a.p_ids.filter(id=>records.get(id)?.active).map(id=>({id,comment_count:comments.filter(c=>c.id===id).length,last_seq:Math.max(0,...comments.filter(c=>c.id===id).map(c=>c.seq))}));
  else if(name==='markup_comment_add'){result=!!old?.active;if(result&&!comments.some(c=>c.request===a.p_request))comments.push({id:a.p_id,request:a.p_request,seq:comments.length+1,author:a.p_author,body:a.p_body,created_at:new Date().toISOString()})}
  else if(name==='markup_unpublish'){result=!old||old.p_token===a.p_token;if(result&&old)old.active=false}
  else return r.fulfill({status:404,headers:cors});
  return r.fulfill({status:200,headers:cors,contentType:'application/json',body:JSON.stringify(result)})
 });
}
async function waitSaved(p){await p.waitForFunction(()=>document.getElementById('status').textContent==='Saved on this device')}
async function localRows(p){return p.evaluate(()=>new Promise((resolve,reject)=>{const r=indexedDB.open('mybas.fieldmarkup',1);r.onsuccess=()=>{const d=r.result,q=d.transaction('projects').objectStore('projects').getAll();q.onsuccess=()=>{resolve(q.result.map(({id,comment,marks,shared})=>({id,comment,marks:marks.length,shared})));d.close()};q.onerror=reject};r.onerror=reject}))}
async function stroke(p,dy=0){
 await p.locator('#viewport').scrollIntoViewIfNeeded();
 const b=await p.locator('#viewport').evaluate(v=>{const r=v.getBoundingClientRect(),d=v.dataset;return {x:r.left+v.clientLeft+Number(d.imageX),y:r.top+v.clientTop+Number(d.imageY),w:Number(d.imageWidth),h:Number(d.imageHeight)}});
 await p.mouse.move(b.x+b.w*.3,b.y+b.h*.35+dy);await p.mouse.down();await p.mouse.move(b.x+b.w*.6,b.y+b.h*.55+dy,{steps:4});await p.mouse.up();
}
(async()=>{
 const browser=await engine.launch();try{
 const owner=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}),reader=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,serviceWorkers:'block'});
 await install(owner);await install(reader);
 const p=await owner.newPage(),q=await reader.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.text().startsWith('Markup import failed:'))console.log(m.text())});q.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.accept());
 await p.goto(base);
 assert.equal(await p.locator('.projectWorkspace .projectControls').count(),1);
 assert.equal(await p.locator('.projectWorkspace .profileCard').count(),1);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Markup landing must fit mobile width');
 await p.locator('#displayName').fill('Journeyman');await p.locator('#blank').click();await waitSaved(p);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Markup editor must fit mobile width');
 await p.locator('#name').fill('BAS route 204');await p.locator('#notes').fill('Use the red route above the ceiling.');
 await stroke(p);assert.equal((await localRows(p))[0].marks,0,'Drawing must be disabled until explicitly enabled');
 assert.equal(await p.locator('#startNearCanvas').isVisible(),true);
 await p.locator('#startNearCanvas').click();await p.waitForFunction(()=>document.getElementById('editor').dataset.drawing==='true');
 assert.equal(await p.locator('#startNearCanvas').isVisible(),false);
 assert.equal(await p.locator('#tools').isVisible(),false);assert.equal(await p.locator('#quickHistory').isVisible(),false);
 await p.locator('#viewport').click();assert.equal((await localRows(p))[0].marks,0,'A stationary mouse click must not create a stroke');
 await stroke(p);await stroke(p,10);await stroke(p,20);await waitSaved(p);
 await p.locator('#focusToggle').click();await p.waitForFunction(()=>document.getElementById('editor').dataset.drawing==='false');
 await stroke(p);assert.equal((await localRows(p))[0].marks,3,'Done must prevent new marks');
 let local=await localRows(p);assert.equal(local.length,1);assert.equal(local[0].marks,3);assert.equal(local[0].comment,'Use the red route above the ceiling.');const id=local[0].id;
 await p.locator('#plus').click();await p.locator('#plus').click();
 const camera=()=>p.locator('#viewport').evaluate(v=>[v.dataset.zoom,v.dataset.imageX,v.dataset.imageY,v.dataset.imageWidth,v.dataset.imageHeight]);
 const stable=await camera();
 for(let i=0;i<3;i++)await p.locator('#undo').click();
 for(let i=0;i<3;i++)await p.locator('#redo').click();
 assert.deepEqual(await camera(),stable,'Undo/redo must not alter image camera');
 await p.locator('#focusToggle').click();assert.equal(await p.locator('#tools').isVisible(),false);assert.equal(await p.locator('#quickHistory').isVisible(),false);
 assert.equal(await p.locator('#plus').isVisible(),false);assert.equal(await p.locator('#focusToggle').isVisible(),true);
 await p.locator('#focusToggle').click();assert.equal(await p.locator('#tools').isVisible(),true);
 await waitSaved(p);
 await p.locator('#modeReview').click();await stroke(p);
 assert.equal((await localRows(p))[0].marks,3);assert.equal(await p.locator('#tools').isVisible(),false);assert.equal(await p.locator('#notes').evaluate(n=>n.readOnly),true);
 assert.equal(await p.locator('#plus').isVisible(),false);await p.locator('#focusToggle').click();assert.equal(await p.locator('#tools').isVisible(),true);
 await p.reload();await p.waitForFunction(()=>document.getElementById('notes').value==='Use the red route above the ceiling.');assert.equal((await localRows(p))[0].id,id);
 await p.locator('#shareProject').click();await p.waitForFunction(()=>document.getElementById('shareInfo').textContent==='Published');
 assert.equal(records.size,1);assert.equal(records.get(id).p_comment,'Use the red route above the ceiling.');assert.match(records.get(id).p_token,/^[a-f0-9]{64}$/);
 const dl=p.waitForEvent('download');await p.locator('#backup').click();const backup=await dl;
 const raw=require('node:fs').readFileSync(await backup.path(),'utf8');const data=JSON.parse(raw);
 assert.equal(data.projects.length,1);assert.equal(data.projects[0].id,id);assert.equal(data.projects[0].marks.length,3);assert.equal(data.projects[0].comment,'Use the red route above the ceiling.');
 await q.goto(base);await q.locator('#sharedLibrary .sharedCard').waitFor();assert.match(await q.locator('#sharedLibrary .sharedCard').textContent(),/Journeyman/);assert.match(await q.locator('#sharedLibrary .sharedCard').textContent(),/Use the red route/);
 await q.locator('#sharedLibrary .sharedOpen').click();await q.waitForFunction(()=>document.getElementById('viewOnly').hidden===false);
 assert.equal(await q.locator('#modeMarkup').isDisabled(),true);assert.equal(await q.locator('#name').isDisabled(),true);assert.equal(await q.locator('#notes').evaluate(n=>n.readOnly),true);
 assert.equal(await q.locator('#notes').inputValue(),'Use the red route above the ceiling.');
 await stroke(q);assert.equal((await localRows(q)).length,0);await q.locator('#focusToggle').click();
 assert.equal(await q.locator('#modeMarkup').isDisabled(),true);
 assert.equal(await q.locator('#notes').isVisible(),false,'Read-only author notes must not resemble a text input');
 assert.match(await q.locator('#notesPreview').textContent(),/Use the red route/);
 await q.locator('#writeComment').tap();
 assert.equal(await q.locator('#commentName').evaluate(n=>document.activeElement===n),true,'Tap must focus name synchronously on mobile');
 await q.locator('#commentName').pressSequentially('Apprentice');
 assert.equal(await q.locator('#displayName').inputValue(),'Apprentice');
 await q.locator('#commentInput').tap();
 assert.equal(await q.locator('#commentInput').evaluate(n=>document.activeElement===n&&!n.readOnly),true,'Discussion must allow native text focus');
 assert.equal(await q.locator('#mb-bottom-dock').isVisible(),false,'Navigation must not cover active text input');
 await q.locator('#commentInput').pressSequentially('Which ceiling route?');
 await q.locator('#discussionRefresh').click();
 assert.equal(await q.locator('#commentInput').inputValue(),'Which ceiling route?','Refreshing discussion must keep draft');
 await q.locator('#sendComment').click();await q.locator('#discussionList').getByText('Which ceiling route?').waitFor();
 assert.equal(comments.find(c=>c.body==='Which ceiling route?')?.author,'Apprentice');
 assert.equal(await q.locator('#commentInput').inputValue(),'');
 await p.locator('#refresh').click();await p.waitForFunction(()=>document.querySelector('#library .discussionBadge')?.textContent.includes('New comments'));
 await p.locator('#discussionRefresh').click();await p.locator('#discussionList').getByText('Which ceiling route?').waitFor();
 await q.locator('#plus').click();await stroke(q);assert.equal(await q.locator('#undo').isDisabled(),true);assert.equal((await localRows(q)).length,0);
 unavailable=true;
 await p.locator('#modeMarkup').click();await p.locator('#notes').fill('Updated note for Room 205');await waitSaved(p);
 await p.waitForFunction(()=>document.getElementById('shareInfo').textContent.includes('Sync not confirmed'));
 assert.equal(records.get(id).p_comment,'Use the red route above the ceiling.');
 await p.reload();await p.waitForFunction(()=>document.getElementById('notes').value==='Updated note for Room 205');
 assert.equal((await localRows(p))[0].id,id);unavailable=false;
 await p.locator('#refresh').click();
 await p.waitForFunction(()=>document.getElementById('shareInfo').textContent==='Published');
 assert.equal(records.get(id).p_comment,'Updated note for Room 205');
 await q.locator('#boardRefresh').click();await q.waitForFunction(()=>document.getElementById('sharedLibrary').textContent.includes('Updated note for Room 205'));
 unavailable=true;await p.locator('#shareProject').click();await p.waitForFunction(()=>document.getElementById('shareInfo').textContent.includes('Sync not confirmed'));
 assert.equal(records.get(id).active,true);
 await p.reload();await p.waitForFunction(()=>document.getElementById('notes').value==='Updated note for Room 205');unavailable=false;
 await p.locator('#refresh').click();await p.waitForFunction(()=>document.getElementById('shareProject').getAttribute('aria-checked')==='false');
 await q.locator('#boardRefresh').click();await q.waitForFunction(()=>document.getElementById('boardStatus').textContent==='No shared drawings yet.');
 assert.equal(records.get(id).active,false);assert.equal((await localRows(p)).length,1);
 await p.locator('#jumpNew').click();assert.equal(await p.locator('#newProjectDialog').isVisible(),true);
 await p.locator('#newProjectCancel').click();assert.equal((await localRows(p)).length,1);
 await p.locator('#jumpNew').click();await p.locator('#newBlank').click();
 await p.waitForFunction(()=>document.querySelectorAll('#library .saved').length===2);assert.equal((await localRows(p)).length,2);assert.ok((await localRows(p)).some(row=>row.id===id));
 // Reopening a saved photo/project must navigate to the editor; refresh without changes must keep card identity.
 await p.locator('#library .saved[data-project-id="'+id+'"] .open').click();
 await p.waitForFunction(id=>document.querySelector('#library .saved[data-active=true]')?.dataset.projectId===id,id);
 assert.equal(await p.locator('#notes').inputValue(),'Updated note for Room 205');
 await p.evaluate(()=>{window.originalCard=document.querySelector('#library .saved[data-active=true]')});
 await p.locator('#refresh').click();await p.waitForTimeout(1000);
 assert.equal(await p.evaluate(()=>window.originalCard===document.querySelector('#library .saved[data-active=true]')),true);
 const photo=await p.evaluate(()=>{const c=document.createElement('canvas');c.width=1320;c.height=1080;const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.strokeStyle='black';for(let x=20;x<1320;x+=80){g.strokeRect(x,20,60,1040)}return c.toDataURL('image/png').split(',')[1]});
 await p.locator('#file').setInputFiles({name:'test-floor.png',mimeType:'image/png',buffer:Buffer.from(photo,'base64')});
 try{await p.waitForFunction(()=>document.getElementById('name').value==='test-floor'&&document.getElementById('status').textContent==='Saved on this device')}catch(e){console.error('Photo import state',await p.evaluate(()=>({name:document.getElementById('name').value,status:document.getElementById('status').textContent,editorHidden:document.getElementById('editor').hidden,rows:document.querySelectorAll('#library .saved').length})),errors);throw e}
 await p.waitForFunction(()=>document.querySelectorAll('#library .saved').length===3);
 const photoId=await p.locator('#library .saved[data-active=true]').getAttribute('data-project-id');
 await p.locator('#focusToggle').click();await stroke(p);await waitSaved(p);await p.locator('#focusToggle').click();
 await p.reload();await p.waitForFunction(()=>document.getElementById('name').value==='test-floor');
 assert.equal((await localRows(p)).find(row=>row.id===photoId).marks,1);
 slowPublish=true;await p.locator('#shareProject').click();
 await p.locator('#library .saved[data-project-id="'+id+'"] .open').click();
 await p.waitForFunction(id=>document.querySelector('#library .saved[data-active=true]')?.dataset.projectId===id,id,{timeout:2000});
 slowPublish=false;
 await p.locator('#library .saved[data-project-id="'+photoId+'"] .open').click();
 await p.waitForFunction(()=>document.getElementById('name').value==='test-floor');
 assert.equal((await localRows(p)).find(row=>row.id===photoId).marks,1);
 const recovery=await browser.newContext({serviceWorkers:'block'});await recovery.route('**/field-share-config.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.MB_SHARE_CONFIG={url:"",key:""};'}));const rp=await recovery.newPage();await rp.goto(base);
 await rp.locator('#backupFile').setInputFiles({name:'restore.json',mimeType:'application/json',buffer:Buffer.from(raw)});
 await rp.waitForFunction(()=>document.querySelectorAll('#library .saved').length===1);
 const restored=await localRows(rp);assert.equal(restored[0].id,id);assert.equal(restored[0].marks,3);assert.equal(restored[0].comment,'Use the red route above the ceiling.');
 await rp.locator('#backupFile').setInputFiles({name:'restore.json',mimeType:'application/json',buffer:Buffer.from(raw)});
 await rp.waitForFunction(()=>document.getElementById('backupStatus').textContent.includes('0 / 1'));assert.equal((await localRows(rp)).length,1);await recovery.close();
 // A rename must not cancel a pending removal from the public board.
 await p.locator('#library .saved[data-project-id="'+id+'"] .open').click();
 await p.waitForFunction(id=>document.querySelector('#library .saved[data-active=true]')?.dataset.projectId===id,id);
 await p.locator('#shareProject').click();await p.waitForFunction(()=>document.getElementById('shareInfo').textContent==='Published');
 await p.locator('#library .saved[data-project-id="'+id+'"] .rename').click();
 await p.locator('#renameValue').fill('Shared drawing – rename check');await p.locator('#renameForm button[type=submit]').click();
 await p.waitForFunction(()=>!document.getElementById('renameDialog').open);
 assert.equal(await p.locator('#shareProject').isEnabled(),true,'Share control must recover after rename');
 await p.waitForFunction(()=>document.getElementById('shareInfo').textContent==='Published');
 unavailable=true;
 await p.locator('#shareProject').click();await p.waitForFunction(()=>document.getElementById('shareInfo').textContent.includes('Sync not confirmed'));
 await p.locator('#library .saved[data-project-id="'+photoId+'"] .open').click();
 await p.locator('#library .saved[data-project-id="'+id+'"] .rename').click();
 await p.locator('#renameValue').fill('Private drawing – pending revoke');await p.locator('#renameForm button[type=submit]').click();
 await p.waitForFunction(()=>!document.getElementById('renameDialog').open);
 const pending=await p.evaluate(id=>new Promise((resolve,reject)=>{const r=indexedDB.open('mybas.fieldmarkup',1);r.onerror=reject;r.onsuccess=()=>{const d=r.result,q=d.transaction('projects').objectStore('projects').get(id);q.onsuccess=()=>{resolve(q.result.syncIntent);d.close()};q.onerror=reject}}),id);
 assert.equal(pending,'unpublish','Renaming another project must preserve pending revocation');
 unavailable=false;await p.locator('#refresh').click();
 await p.waitForFunction(id=>document.querySelector('#library .saved[data-project-id="'+id+'"] .shareToggle')?.getAttribute('aria-checked')==='false',id);
 assert.equal(records.get(id).active,false);
 // Independent Virtual Building browser regression in a separate context.
 const vb=await browser.newContext({viewport:{width:320,height:720},serviceWorkers:'block'});
 try{
 const v=await vb.newPage(),vbErrors=[];v.on('pageerror',e=>vbErrors.push(e.message));
 await v.goto(origin+'/virtual-building.html?lang=en');
 await v.locator('#building button').first().waitFor();
 assert.equal(await v.locator('#building button').count(),4);
 assert.match(await v.locator('#metrics').innerText(),/75%/);
 await v.locator('#fault').selectOption('sensor');
 assert.match(await v.locator('#alarms').innerText(),/temperature is invalid/);
 assert.match(await v.locator('#metrics').innerText(),/0%/);
 await v.locator('#fault').selectOption('fan');
 await v.locator('#building button').first().click();
 assert.match(await v.locator('#alarms').innerText(),/feedback is missing/);
 await v.locator('#power').uncheck();
 assert.match(await v.locator('#metrics').innerText(),/Unknown/);
 await v.reload();
 assert.equal(await v.locator('#power').isChecked(),false);
 assert.equal(await v.locator('#fault').inputValue(),'fan');
 await v.locator('#reset').click();
 assert.equal(await v.locator('#power').isChecked(),true);
 assert.equal(await v.locator('#fault').inputValue(),'normal');
 for(const lang of ['en','ru','uk','fr','es','ar','hi','pa','ur','tl','zh-CN','zh-TW']){
 await v.locator('#language').selectOption(lang);
 assert.equal(await v.locator('html').getAttribute('lang'),lang);
 assert.equal(await v.locator('html').getAttribute('dir'),['ar','ur'].includes(lang)?'rtl':'ltr');
 assert.ok((await v.locator('h1').innerText()).length>2);
 assert.equal(await v.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'Virtual Building mobile overflow '+lang);
 }
 assert.deepEqual(vbErrors,[]);
 console.log('Virtual Building: mobile, all 12 locales, faults, reset and persistence passed.');
 }finally{await vb.close()}
 assert.deepEqual(errors,[]);console.log('Markup persistence, review-only interaction, public notes, two-session share and revoke: passed with simulated API. SQL ownership tested separately.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
