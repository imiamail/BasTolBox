// Cross-page visual tokens in both system themes; all requests stay on the test server.
const assert=require('node:assert/strict');
const engine=require('playwright')[process.env.TEST_BROWSER||'chromium'];
const base='http://localhost:8084/';
const pages=[
 ['index.html','#mb-paths [data-path=calc]','.welcome-hero'],
 ['field-guides.html','main#top>section:not(.hero)','.hero'],
 ['fittings.html','#grid article',null],
 ['apprenticeship.html','#academy-start','.hero'],
 ['about-project.html','main article',null],
 ['professional.html','#trouble .card','.pro-hero'],
 ['learning-studio.html','.ls-card','.ls-hero'],
 ['hvac-academy.html','.hv-course','.hv-hero'],
 ['field-markup.html','.panel.project','.hero'],
 ['virtual-building.html','.vb-3d-entry','.vb-hero'],
 ['installation-studio.html','#build3d','.is-hero']
];
const rgb=s=>s.match(/\d+(?:\.\d+)?/g).map(Number).slice(0,3);
function luminance(s){const [r,g,b]=rgb(s).map(v=>{const n=v/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});return .2126*r+.7152*g+.0722*b}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
(async()=>{const browser=await engine.launch();try{
 for(const scheme of ['light','dark']){
  const ctx=await browser.newContext({colorScheme:scheme,viewport:{width:390,height:844},serviceWorkers:'block'});
  await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
  const p=await ctx.newPage();
  const expected=scheme==='light'?{bg:'rgb(238, 242, 244)',surface:'rgb(255, 255, 255)',raised:'rgb(245, 248, 249)',ink:'rgb(23, 45, 55)',meta:'#eef2f4'}:{bg:'rgb(16, 28, 35)',surface:'rgb(26, 43, 52)',raised:'rgb(36, 57, 67)',ink:'rgb(234, 243, 244)',meta:'#101c23'};
  for(const [path,card,hero] of pages){
   await p.goto(base+path+'?lang=en',{waitUntil:'domcontentloaded'});
   // Theme CSS arrives asynchronously on standalone pages. Wait for the dock's
   // background transition to finish, but still assert the exact final token below.
   await p.waitForFunction(({bg,raised})=>{
    const dock=document.querySelector('#mb-bottom-dock button');
    return document.body.classList.contains('mb-dock-active')&&getComputedStyle(document.body).backgroundColor===bg&&dock&&getComputedStyle(dock).backgroundColor===raised;
   },{bg:expected.bg,raised:expected.raised},{timeout:5000});
   await p.locator(card).first().waitFor({state:'attached'});
   const stats=await p.evaluate(({card,hero})=>{
    const style=n=>{const c=getComputedStyle(n);return {bg:c.backgroundColor,ink:c.color}};
    const h=document.querySelector(hero||'not-present');
    return {body:style(document.body),header:style(document.querySelector('body>header')),card:style(document.querySelector(card)),hero:h?style(h):null,dock:style(document.querySelector('#mb-bottom-dock button')),meta:document.querySelector('meta[name=theme-color]').content,overflow:document.documentElement.scrollWidth>innerWidth+1};
   },{card,hero});
   assert.equal(stats.body.bg,expected.bg,path+' body '+scheme);
   assert.equal(stats.body.ink,expected.ink,path+' text '+scheme);
   assert.equal(stats.header.bg,expected.surface,path+' header '+scheme);
   assert.equal(stats.header.ink,expected.ink,path+' header text '+scheme);
   assert.equal(stats.card.bg,expected.surface,path+' card '+scheme);
   assert.equal(stats.dock.bg,expected.raised,path+' dock '+scheme);
   assert.equal(stats.meta,expected.meta,path+' theme metadata');
   if(stats.hero){assert.equal(stats.hero.bg,'rgb(35, 60, 71)',path+' hero '+scheme);assert.ok(contrast(stats.hero.ink,stats.hero.bg)>=4.5,path+' hero contrast')}
   assert.ok(contrast(stats.body.ink,stats.body.bg)>=4.5,path+' text contrast');
   assert.ok(contrast(stats.header.ink,stats.header.bg)>=4.5,path+' header contrast');
   assert.equal(stats.overflow,false,path+' horizontal overflow');
   const sectionTrigger=p.locator('#mb-bottom-dock [data-dock=sections]');
   await sectionTrigger.click();
   const directory=p.locator('#mb-section-sheet'),filter=directory.locator('input[type=search]');
   assert.equal(await directory.locator('.mb-sheet-grid').first().locator('button').count(),19,path);
   await filter.fill('EMT');
   assert.equal(await directory.locator('.mb-sheet-grid').first().locator('button:visible').count(),1,path);
   assert.ok(await directory.locator('[data-sheet-section=emt]').isVisible());
   await filter.fill('zzzz-no-section');
   assert.ok(await directory.locator('.mb-directory-empty').isVisible());
   await filter.fill('');
   assert.ok(await directory.locator('[data-sheet-section=markup]').isVisible());
   assert.ok(await directory.evaluate(d=>d.scrollWidth<=d.clientWidth+1),path+' sheet width');
   await directory.locator('.mb-sheet-head button').click();
  }
  await ctx.close();
 }
 const ctx=await browser.newContext({colorScheme:'light',viewport:{width:390,height:844},serviceWorkers:'block'});
 await ctx.route('**/*',r=>r.request().url().startsWith(base)?r.continue():r.abort());
 const p=await ctx.newPage();
 const choose=async choice=>{
  await p.locator('#mb-bottom-dock [data-dock=sections]').click();
  const b=p.locator('[data-mb-theme-choice='+choice+']');await b.click();
  assert.equal(await b.getAttribute('aria-pressed'),'true');
  await p.locator('#mb-section-sheet .mb-sheet-head button').click();
 };
 const expectTheme=async(dark)=>{
  await p.waitForFunction(d=>document.documentElement.dataset.mbTheme===(d?'dark':'light')&&getComputedStyle(document.body).backgroundColor===(d?'rgb(16, 28, 35)':'rgb(238, 242, 244)'),dark);
  assert.equal(await p.locator('meta[name=theme-color]').getAttribute('content'),dark?'#101c23':'#eef2f4');
 };
 await p.goto(base+'index.html?lang=en');await expectTheme(false);
 await choose('dark');await expectTheme(true);
 await p.goto(base+'professional.html?lang=ru');await expectTheme(true);
 await p.locator('#mb-bottom-dock [data-dock=sections]').click();
 assert.equal(await p.locator('#mb-theme-label').innerText(),'Оформление');
 assert.equal(await p.locator('[data-mb-theme-choice=dark]').getAttribute('aria-pressed'),'true');
 await p.locator('#mb-section-sheet .mb-sheet-head button').click();
 await p.emulateMedia({colorScheme:'dark'});await choose('light');await expectTheme(false);
 await p.goto(base+'hvac-academy.html?lang=en');await expectTheme(false);
 await choose('system');await expectTheme(true);
 await p.emulateMedia({colorScheme:'light'});await expectTheme(false);
 // Professional desk: compact information disclosure while keeping functional cards and inputs intact.
 for(const width of [320,390,1440]){
  await p.setViewportSize({width,height:844});
  await p.goto(base+'professional.html?lang=ru#field');await expectTheme(false);
  const context=p.locator('#pro-context'),summary=p.locator('#pro-context-label');
  assert.equal(await summary.innerText(),'Только обучение · Безопасность');
  assert.equal(await context.evaluate(n=>n.open),false);
  assert.equal(await p.locator('#notice').isVisible(),false);
  await summary.click();assert.equal(await p.locator('#notice').isVisible(),true);
  assert.equal(await context.locator('footer a').isVisible(),true);
  await summary.click();assert.equal(await context.evaluate(n=>n.open),false);
  const pick=p.locator('#field .mb-workspace-switch select');
  await pick.selectOption('1');await p.locator('#field-notes').fill('Desk regression note');
  await pick.selectOption('0');await pick.selectOption('1');
  assert.equal(await p.locator('#field-notes').inputValue(),'Desk regression note');
  assert.equal(await p.locator('#field .grid > article:visible').count(),1);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
  assert.ok(await p.locator('#field .grid').evaluate(n=>n.getBoundingClientRect().top<document.querySelector('#mb-bottom-dock').getBoundingClientRect().top),'active tool starts above dock at '+width);
 }
 // The two academies share the compact chrome and keep the safety/source details reachable.
 for(const width of [320,390,1440]){
  await p.setViewportSize({width,height:844});
  for(const [file,grid,notice] of [['learning-studio.html','#ls-content .ls-catalog-grid','#ls-safety'],['hvac-academy.html','#hv-content>.ls-grid','#hv-notice']]){
   await p.goto(base+file+'?lang=ru#courses');await expectTheme(false);
   const details=p.locator('.mb-study-context'),summary=details.locator('summary');
   assert.equal(await summary.innerText(),'Только обучение · Безопасность');
   assert.equal(await details.evaluate(n=>n.open),false);
   await summary.click();assert.equal(await p.locator(notice).isVisible(),true);
   assert.equal(await details.locator('footer a').first().isVisible(),true);
   await summary.click();
   assert.ok(await p.locator(grid).evaluate(n=>n.getBoundingClientRect().top<document.querySelector('#mb-bottom-dock').getBoundingClientRect().top));
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
   if(file==='learning-studio.html'){
    await p.locator('.ls-course button').first().click();
    await p.locator('.ls-study-desk').waitFor();
    assert.equal(await p.evaluate(()=>scrollY),0);
    await p.locator('[data-ls-view=field]').click();
    assert.equal(await p.locator('.ls-study-reading .ls-block:visible').count(),1);
    await p.locator('.ls-study-head button').first().click();
    await p.locator(grid).waitFor();
   }
  }
 }
 // EMT sequential mark animation uses calculator sheets, including middle-first saddle order.
 await p.setViewportSize({width:390,height:844});await p.emulateMedia({reducedMotion:'reduce'});
 await p.goto(base+'index.html?lang=ru&tool=0:1');
 const animationTab=p.locator('#mb-calc-toolbar button[data-mb-calc-view=animation]');
 const steps=p.locator('#mb-emt-steps');
 await animationTab.waitFor();assert.equal(await animationTab.innerText(),'Как гнуть');
 const live=p.locator('#mb-emt-live-preview'),livePlay=live.locator('.mb-emt-live-play'),liveResults=live.locator('.mb-emt-live-results');
 await live.waitFor();await p.waitForFunction(()=>document.querySelector('#mb-emt-live-preview')?.dataset.ready==='true'&&!document.querySelector('.mb-emt-live-play').disabled);
 assert.equal(await p.locator('body').getAttribute('data-mb-calc-view'),'work');
 assert.equal(await p.locator('#form').isVisible(),true);
 assert.equal(await p.locator('#out .cb-marks').first().isVisible(),true);
 assert.equal(await p.locator('#mb-calc-toolbar button[data-mb-calc-view=inputs]').isVisible(),false);
 assert.equal(await p.locator('#mb-calc-toolbar button[data-mb-calc-view=results]').isVisible(),false);
 assert.equal(await steps.isVisible(),false);
 assert.equal(await p.locator('#form').evaluate(n=>getComputedStyle(n).maxHeight),'none');
 assert.equal(await p.locator('#out').evaluate(n=>getComputedStyle(n).maxHeight),'none');
 const shortcut=p.locator('#mb-emt-quick-diagram'),viewer=p.locator('#mb-emt-viewer');
 const beforeOffset=await shortcut.locator('polyline').first().getAttribute('points');
 const original=await live.locator('.mb-emt-live-art').innerText();
 await p.locator('#f1').fill('8');
 await p.waitForFunction(prev=>document.querySelector('#mb-emt-live-preview .mb-emt-live-art')?.innerText!==prev,original);
 assert.match(await live.locator('.mb-emt-live-art').innerText(),/8″/);
 assert.equal(await live.locator('.mb-emt-live-marks strong').count(),2);
 assert.deepEqual(await live.locator('.mb-emt-live-marks strong').allTextContents(),await p.locator('#out .cb-marks tbody tr td:nth-child(2)').allTextContents());
 assert.equal(await p.locator('#f1').inputValue(),'8');
 assert.equal(await live.locator('svg').evaluate(n=>n.outerHTML),await p.locator('#out .cb-drawing svg').first().evaluate(n=>n.outerHTML));
 assert.notEqual(await shortcut.locator('polyline').first().getAttribute('points'),beforeOffset);
 assert.match(await shortcut.innerText(),/8″/);
 await shortcut.evaluate(n=>n.scrollIntoView({block:"center",behavior:"instant"}));
 const diagramY=await p.evaluate(()=>scrollY);
 await shortcut.click();await viewer.waitFor();
 assert.equal(await viewer.locator('svg').count(),1);
 await viewer.locator('select').selectOption('200');
 assert.ok(await viewer.locator('.diagram-frame').evaluate(n=>n.scrollWidth>n.clientWidth*1.9));
 assert.ok(await viewer.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
 await p.keyboard.press('Escape');await viewer.waitFor({state:'hidden'});
 const afterDiagram=await p.evaluate(()=>scrollY);
 assert.ok(Math.abs(afterDiagram-diagramY)<4,JSON.stringify({diagramY,afterDiagram}));
 assert.equal(await p.locator('#f1').inputValue(),'8');
 const metrics=await live.evaluate(n=>({fields:document.querySelector('#fields').getBoundingClientRect().bottom,card:n.getBoundingClientRect().top,button:n.querySelector('.mb-emt-live-play').getBoundingClientRect().top,body:document.documentElement.scrollWidth,w:innerWidth}));
 assert.ok(metrics.card>=metrics.fields-1&&metrics.card-metrics.fields<=24,JSON.stringify(metrics));
 assert.ok(metrics.button-metrics.card<65&&metrics.body<=metrics.w+1,JSON.stringify(metrics));
 await liveResults.click();
 assert.ok(await p.locator('#out .cb-marks').first().isVisible());
 await livePlay.click();await steps.waitFor();
 await p.waitForFunction(()=>{const header=document.querySelector('body>header'),bar=document.querySelector('#mb-calc-toolbar');return bar.getBoundingClientRect().top>=header.getBoundingClientRect().bottom-1});
 assert.match(await steps.locator('.mb-emt-facts').innerText(),/0 → M2/);
 assert.equal(await steps.locator('.mb-emt-active-distance').innerText(),'0 → M2 = 26″');
 assert.match(await steps.locator('.mb-emt-active-index').innerText(),/↑ · 30°/);
 await steps.locator('[data-emt-neighbor=next]').click();
 assert.equal(await steps.locator('.mb-emt-active-distance').innerText(),'0 → M1 = 10″');
 await steps.locator('[data-emt-neighbor=previous]').click();
 assert.equal(await steps.locator('.mb-emt-active-distance').innerText(),'0 → M2 = 26″');
 await p.locator('#mb-calc-toolbar button[data-mb-calc-view=work]').click();
 assert.equal(await p.locator('#f1').inputValue(),'8');
 await p.locator('#f1').fill('0');
 await p.waitForFunction(()=>document.querySelector('#mb-emt-live-preview')?.dataset.ready==='false');
 assert.equal(await livePlay.isEnabled(),false);
 assert.equal(await live.locator('svg').count(),0);
 assert.equal(await shortcut.isVisible(),false);
 assert.equal(await shortcut.locator('svg').count(),0);
 await p.locator('#f1').fill('6');
 await p.waitForFunction(()=>document.querySelector('#mb-emt-live-preview')?.dataset.ready==='true'&&!document.querySelector('.mb-emt-live-play').disabled);
 await livePlay.click();await steps.waitFor();
 assert.equal(await p.locator('body').getAttribute('data-mb-calc-view'),'animation');
 assert.equal(await p.locator('#form').isVisible(),false);
 assert.equal(await p.locator('#quick').isVisible(),false);
 assert.equal(await p.locator('#out').evaluate(n=>getComputedStyle(n).maxHeight),'none');
 assert.equal(await p.locator('#out').evaluate(n=>getComputedStyle(n).overflowY),'visible');
 assert.equal(await p.locator('#mb-emt-animation-notice').isVisible(),false);
 assert.equal(await p.locator('#out').evaluate(n=>[...n.children].filter(el=>!el.matches('.mb-emt-steps,.validation-report')&&getComputedStyle(el).display!=='none').length),0);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 await p.locator('#mb-calc-toolbar button[data-mb-calc-view=work]').click();
 assert.equal(await p.locator('#form').isVisible(),true);
 await animationTab.click();await steps.waitFor();
 
 assert.equal(await steps.locator('select option').count(),2);
 // The calculator's corrected Klein sequence starts at the FAR mark, M2.
 const profile=steps.locator('.mb-emt-canvas'),overview=steps.locator('.mb-emt-overview'),play=steps.locator('[data-emt-play]');
 assert.match(await steps.locator('.mb-emt-facts').innerText(),/0 → M2/);
 assert.equal(await profile.getAttribute('data-completed'),'0');
 assert.equal(await profile.getAttribute('data-phase'),'align');
 assert.equal(await profile.getAttribute('data-alignment-progress'),'0');
 assert.equal(await profile.getAttribute('data-alignment-detail'),'true');
 assert.equal(await steps.locator('[data-emt-neighbor=next]').getAttribute('data-target-mark'),'M1');
 assert.match(await steps.locator('[data-emt-neighbor=next]').innerText(),/M1/);
 assert.equal(await steps.locator('[data-emt-neighbor=previous]').isDisabled(),true);
 assert.equal(await steps.locator('.mb-emt-phase[aria-current=step]').count(),1);
 assert.equal(await profile.getAttribute('data-mode'),'technique');
 assert.equal(await profile.getAttribute('height'),'752');
 assert.equal(await overview.getAttribute('height'),'248');
 assert.equal(await overview.isVisible(),true);
 assert.match(await overview.getAttribute('aria-label'),/M2/);
 assert.equal(await profile.getAttribute('data-overview'),'true');
 assert.equal(await profile.getAttribute('data-overview-mark'),'M2');
 assert.equal(await profile.getAttribute('data-overview-done'),'0');
 const overviewPixels=()=>overview.evaluate(n=>{const d=n.getContext('2d').getImageData(0,0,n.width,n.height).data;let h=2166136261;for(const v of d)h=Math.imul(h^v,16777619);return h>>>0;});
 const overviewStraight=await overviewPixels();
 assert.equal(await profile.getAttribute('data-technique-direction'),'right');
 assert.equal(await steps.locator('.mb-emt-phase').count(),4);
 assert.ok(await steps.locator('.mb-emt-tech-instruction').isVisible());
 assert.match(await steps.locator('.mb-emt-tech-instruction').innerText(),/^M2 · ↑/);
 await steps.locator('[data-emt-phase=stance]').click();
 assert.equal(await profile.getAttribute('data-phase'),'stance');
 assert.equal(await profile.getAttribute('data-alignment-detail'),'false');
 assert.equal(await profile.getAttribute('data-stance-progress'),'0');
 assert.equal(await profile.getAttribute('data-foot-contact'),'false');
 const raisedFoot=await profile.evaluate(n=>n.toDataURL());
 await steps.locator('[data-emt-phase=bend]').click();
 assert.equal(await profile.getAttribute('data-stance-progress'),'100');
 assert.equal(await profile.getAttribute('data-foot-contact'),'true');
 assert.equal(await profile.getAttribute('data-phase'),'bend');
 assert.match(await steps.locator('.mb-emt-tech-instruction').innerText(),/^30°/);
 assert.notEqual(await profile.evaluate(n=>n.toDataURL()),raisedFoot);
 await steps.locator('[data-emt-phase=align]').click();
 const straight=await profile.evaluate(n=>n.toDataURL());
 await play.click();
 assert.equal(await profile.getAttribute('data-completed'),'1');
 assert.notEqual(await profile.evaluate(n=>n.toDataURL()),straight);
 assert.equal(await profile.getAttribute('data-alignment-progress'),'100');
 assert.equal(await profile.getAttribute('data-phase'),'complete');
 assert.equal(await profile.getAttribute('data-overview-done'),'1');
 assert.equal(await overview.getAttribute('data-completed'),'1');
 assert.notEqual(await overviewPixels(),overviewStraight);
 // Stepwise mode pauses with the completed action still visible, including
 // under reduced-motion settings, and does not change the selected bend.
 const guided=steps.locator('[data-emt-guided]');
 assert.equal(await guided.getAttribute('aria-pressed'),'false');
 await guided.click();assert.equal(await guided.getAttribute('aria-pressed'),'true');
 await play.click();assert.equal(await profile.getAttribute('data-time'),'1199');
 assert.equal(await profile.getAttribute('data-phase'),'align');
 assert.equal(await profile.getAttribute('data-alignment-detail'),'true');
 assert.equal(await profile.getAttribute('data-alignment-progress'),'100');
 assert.equal(await profile.getAttribute('data-stage-stop'),'true');
 assert.equal(await play.innerText(),'След. этап');
 await play.click();assert.equal(await profile.getAttribute('data-time'),'2299');
 assert.equal(await profile.getAttribute('data-foot-contact'),'true');
 await play.click();assert.equal(await profile.getAttribute('data-time'),'4499');
 assert.equal(await profile.getAttribute('data-phase'),'bend');
 assert.equal(await play.getAttribute('data-state'),'paused');
 await play.click();assert.equal(await profile.getAttribute('data-time'),'5500');
 assert.equal(await play.getAttribute('data-state'),'complete');
 await guided.click();assert.equal(await guided.getAttribute('aria-pressed'),'false');
 assert.equal(await profile.getAttribute('data-time'),'5500');
 // 3D remains an optional view; orbit, focus, zoom and 2D profile are preserved.
 await steps.locator('[data-emt-view="3d"]').click();
 assert.equal(await profile.getAttribute('data-mode'),'3d');
 assert.equal(await profile.getAttribute('data-alignment-detail'),null);
 assert.equal(await guided.isVisible(),false);
 assert.equal(await profile.getAttribute('height'),'684');
 assert.equal(await profile.getAttribute('data-overview'),'false');
 assert.equal(await overview.isVisible(),false);
 assert.equal(await profile.evaluate(n=>getComputedStyle(n).touchAction),'none');
 const firstView=await profile.evaluate(n=>n.toDataURL()),yaw=await profile.getAttribute('data-yaw');
 await steps.locator('[data-emt-camera=right]').click();
 assert.notEqual(await profile.getAttribute('data-yaw'),yaw);
 assert.notEqual(await profile.evaluate(n=>n.toDataURL()),firstView);
 await steps.locator('[data-emt-camera=focus]').click();
 assert.equal(await profile.getAttribute('data-focus'),'true');
 await steps.locator('[data-emt-camera=in]').click();
 assert.equal(await profile.getAttribute('data-zoom'),'1.20');
 // Pointer-based pinch is bounded and does not accumulate after release.
 const pinch=await profile.evaluate(n=>{
  const emit=(type,id,x,y)=>n.dispatchEvent(new PointerEvent(type,{pointerId:id,pointerType:'touch',clientX:x,clientY:y,bubbles:true,cancelable:true}));
  const before=Number(n.dataset.zoom);emit('pointerdown',17,100,100);emit('pointerdown',18,140,100);emit('pointermove',18,180,100);const enlarged=Number(n.dataset.zoom);
  emit('pointermove',18,140,100);const restored=Number(n.dataset.zoom);emit('pointerup',17,100,100);emit('pointerup',18,140,100);
  return {before,enlarged,restored};
 });
 assert.ok(pinch.enlarged>pinch.before&&pinch.enlarged<=2.8);
 assert.ok(Math.abs(pinch.restored-pinch.before)<=.01);
 await steps.locator('[data-emt-camera=reset]').click();
 assert.equal(await profile.getAttribute('data-zoom'),'1.00');
 assert.equal(await profile.getAttribute('data-focus'),'false');
 await steps.locator('[data-emt-view="2d"]').click();
 assert.equal(await profile.getAttribute('data-mode'),'2d');
 assert.equal(await profile.getAttribute('height'),'504');
 assert.equal(await steps.locator('.mb-emt-camera').isVisible(),false);
 assert.equal(await steps.locator('.mb-emt-phases').isVisible(),false);
 assert.equal(await profile.getAttribute('data-completed'),'1');
 await steps.locator('[data-emt-view="3d"]').click();
 assert.equal(await profile.getAttribute('data-mode'),'3d');
 assert.equal(await profile.getAttribute('data-completed'),'1');

 await steps.locator('select').selectOption('1');
 assert.match(await steps.locator('.mb-emt-facts').innerText(),/0 → M1/);
 assert.match(await steps.locator('.mb-emt-facts').innerText(),/M1 → M2/);
 assert.match(await steps.locator('.mb-emt-facts').innerText(),/180°/);
 assert.equal(await profile.getAttribute('data-completed'),'1');
 assert.equal(await profile.getAttribute('data-roll-progress'),'0');
 await p.emulateMedia({reducedMotion:'no-preference'});
 await play.click();
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='roll');
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='align',{},{timeout:10000});
 assert.equal(await steps.locator('.mb-emt-phase[aria-current=step]').count(),1);
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='bend',{},{timeout:10000});
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='complete',{},{timeout:10000});
 assert.equal(await profile.getAttribute('data-alignment-progress'),'100');
 assert.equal(await profile.getAttribute('data-roll-progress'),'100');
 assert.equal(await profile.getAttribute('data-completed'),'2');
 await steps.locator('[data-emt-view=technique]').click();
 await steps.locator('[data-emt-phase=roll]').click();
 assert.equal(await profile.getAttribute('data-overview-mark'),'M1');
 assert.equal(await overview.getAttribute('data-mark'),'M1');
 assert.equal(await overview.isVisible(),true);
 assert.equal(await profile.getAttribute('data-overview-done'),'1');
 assert.equal(await profile.getAttribute('data-overview-roll'),'0');
 const overviewUnrolled=await overviewPixels();
 // Real playback (not reduced motion) stops at rotation while remaining on
 // the exact same visual step; continue to the seated alignment close-up.
 await guided.click();await play.click();
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.stageStop==='true',{},{timeout:10000});
 assert.equal(await profile.getAttribute('data-time'),'999');
 assert.equal(await profile.getAttribute('data-phase'),'roll');
 await p.waitForTimeout(180);assert.equal(await profile.getAttribute('data-time'),'999');
 await play.click();
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.stageStop==='true',{},{timeout:10000});
 assert.equal(await profile.getAttribute('data-time'),'2199');
 assert.equal(await profile.getAttribute('data-phase'),'align');
 assert.equal(await profile.getAttribute('data-alignment-progress'),'100');
 await guided.click();assert.equal(await profile.getAttribute('data-time'),'2199');
 await steps.locator('[data-emt-phase=roll]').click();
 await play.click();
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='stance',{},{timeout:10000});
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='bend',{},{timeout:10000});
 assert.equal(await profile.getAttribute('data-stance-progress'),'100');
 assert.equal(await profile.getAttribute('data-overview-roll'),'100');
 assert.equal(await overview.getAttribute('data-roll'),'100');
 assert.notEqual(await overviewPixels(),overviewUnrolled);
 assert.equal(await profile.getAttribute('data-overview-done'),'1');
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='release',{},{timeout:10000});
 assert.equal(await profile.getAttribute('data-foot-contact'),'false');
 assert.equal(await profile.getAttribute('data-completed'),'2');
 assert.equal(await steps.locator('[data-emt-phase=complete]').getAttribute('aria-current'),'step');
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.phase==='complete',{},{timeout:10000});
 assert.equal(await profile.getAttribute('data-release-progress'),'100');
 assert.equal(await profile.getAttribute('data-overview-done'),'2');
 await steps.locator('[data-emt-view="3d"]').click();
 // Manual timeline, explicit stage jumps and pause/resume at any speed.
 const scrub=steps.locator('[data-emt-scrub]'),speed=steps.locator('[data-emt-speed]');
 const phase=name=>steps.locator('[data-emt-phase='+name+']');
 assert.equal(await play.getAttribute('data-state'),'complete');
 await phase('roll').click();assert.equal(await profile.getAttribute('data-time'),'0');
 await phase('align').click();assert.equal(await profile.getAttribute('data-phase'),'align');assert.equal(await profile.getAttribute('data-time'),'700');
 await phase('bend').click();assert.equal(await profile.getAttribute('data-phase'),'bend');assert.equal(await profile.getAttribute('data-time'),'1500');
 await scrub.evaluate(el=>{el.value='760';el.dispatchEvent(new Event('input',{bubbles:true}))});
 assert.equal(await profile.getAttribute('data-time'),'2204');
 assert.equal(await profile.getAttribute('data-completed'),'1');
 const seekAngle=await steps.locator('output').innerText();
 await steps.locator('[data-emt-view="2d"]').click();
 assert.equal(await profile.getAttribute('data-time'),'704');assert.equal(await steps.locator('output').innerText(),seekAngle);
 await steps.locator('[data-emt-view="3d"]').click();
 assert.equal(await profile.getAttribute('data-time'),'2204');assert.equal(await steps.locator('output').innerText(),seekAngle);
 // Appearance redraw retains the selected frame and camera; then test a real play/pause cycle.
 await choose('dark');await expectTheme(true);
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.time==='2204');
 await choose('light');await expectTheme(false);
 await phase('roll').click();
 await speed.click();assert.equal(await profile.getAttribute('data-playback-rate'),'1.5');
 await speed.click();assert.equal(await profile.getAttribute('data-playback-rate'),'0.5');
 await play.click();await p.waitForFunction(()=>Number(document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.time)>=100,{},{timeout:10000});
 await play.click();assert.equal(await play.getAttribute('data-state'),'paused');
 const paused=await profile.getAttribute('data-time');assert.ok(Number(paused)>0&&Number(paused)<2900);
 await p.waitForTimeout(180);assert.equal(await profile.getAttribute('data-time'),paused);
 await play.click();await p.waitForFunction(t=>Number(document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.time)>Number(t),paused,{timeout:10000});
 await speed.click();assert.equal(await profile.getAttribute('data-playback-rate'),'1');
 assert.ok(Number(await profile.getAttribute('data-time'))>=Number(paused));
 await scrub.press('End');assert.equal(await profile.getAttribute('data-time'),'2900');assert.equal(await play.getAttribute('data-state'),'complete');
 await scrub.press('Home');assert.equal(await profile.getAttribute('data-time'),'0');assert.equal(await profile.getAttribute('data-completed'),'1');
 await phase('complete').click();assert.equal(await profile.getAttribute('data-completed'),'2');
 await p.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await steps.locator('output').innerText(),'30° / 30°');
 assert.equal(await steps.locator('.mb-emt-level-value').innerText(),'0°');
 await choose('dark');await expectTheme(true);
 await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.completed==='2');
 assert.equal(await profile.getAttribute('data-mode'),'3d');
 await choose('light');await expectTheme(false);
 // Replay starts from the accumulated previous stage, not a new straight tube.
 await steps.locator('select').selectOption('0');
 assert.equal(await profile.getAttribute('data-completed'),'0');
 await p.goto(base+'index.html?lang=ru&tool=0:4');await animationTab.click();await steps.waitFor();
 await steps.locator('[data-emt-view="3d"]').click();
 assert.equal(await steps.locator('select option').count(),3);
 assert.match(await steps.locator('select option').first().innerText(),/M2/);
 for(let i=0;i<3;i++){
  await steps.locator('select').selectOption(String(i));
  assert.equal(await profile.getAttribute('data-completed'),String(i));
  await play.click();
  assert.equal(await profile.getAttribute('data-completed'),String(i+1));
 }
 assert.equal(await steps.locator('.mb-emt-level-value').innerText(),'0°');
 // Parallel offset: second pipe begins independently.
 await p.goto(base+'index.html?lang=en&tool=0:9');await animationTab.click();await steps.waitFor();
 assert.equal(await steps.locator('select option').count(),4);
 await steps.locator('select').selectOption('1');
 assert.match(await steps.locator('[data-emt-neighbor=next]').getAttribute('data-target-mark'),/^B · M/);
 await steps.locator('[data-emt-neighbor=next]').click();
 assert.equal(await steps.locator('select').inputValue(),'2');
 assert.match(await steps.locator('[data-emt-neighbor=previous]').getAttribute('data-target-mark'),/^A · M/);
 assert.equal(await profile.getAttribute('data-completed'),'0');
 assert.equal(await profile.getAttribute('data-bends'),'2');
 await steps.locator('[data-emt-view=technique]').click();
 assert.equal(await profile.getAttribute('data-overview-done'),'0');
 await play.click();assert.equal(await profile.getAttribute('data-completed'),'1');
 assert.equal(await profile.getAttribute('data-overview-done'),'1');
 // Rolling offset and segmented bends retain the same completed-count contract.
 for(const [tool,count] of [[5,4],[6,2],[11,9]]){
  await p.goto(base+'index.html?lang=en&tool=0:'+tool);await animationTab.click();await steps.waitFor();
  assert.equal(await steps.locator('select option').count(),count);
  await steps.locator('select').selectOption(String(count-1));
  assert.equal(await profile.getAttribute('data-completed'),String(count-1));
  await play.click();assert.equal(await profile.getAttribute('data-completed'),String(count));
 }

 // A very long segmented sweep opens at its current mark; the full pipe is still one tap away.
 await p.locator('#mb-calc-toolbar button[data-mb-calc-view=work]').click();
 await p.locator('#f2').fill('60');
 await animationTab.click();await steps.waitFor();
 await p.waitForFunction(()=>document.querySelectorAll('#mb-emt-steps select option').length===60);
 await steps.locator('[data-emt-view="3d"]').click();
 assert.equal(await profile.getAttribute('data-focus'),'true');
 await steps.locator('select').selectOption('59');await play.click();
 assert.equal(await profile.getAttribute('data-completed'),'60');
 await steps.locator('[data-emt-camera=focus]').click();
 assert.equal(await profile.getAttribute('data-focus'),'false');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 // Direct lesson links, switching to another bend, and returning from invalid dimensions.
 await p.goto(base+'index.html?lang=ru&tool=0:1&view=animation');await steps.waitFor();
 assert.equal(await p.locator('body').getAttribute('data-mb-calc-view'),'animation');
 await p.locator('#mb-calc-toolbar button[data-mb-calc-view=work]').click();
 await p.locator('#f1').fill('0');
 await animationTab.click();
 await p.locator('#mb-emt-animation-notice').waitFor();assert.equal(await steps.count(),0);
 await p.locator('#mb-emt-animation-notice button').click();
 await p.locator('#f1').fill('6');
 await animationTab.click();await steps.waitFor();
 await steps.locator('[data-emt-view="3d"]').click();
 await p.locator('#mb-calc-tool').selectOption('0');await p.waitForFunction(()=>document.querySelector('#mb-emt-steps .mb-emt-canvas')?.dataset.bends==='1');
 assert.equal(await p.locator('body').getAttribute('data-mb-calc-view'),'animation');
 assert.equal(await profile.getAttribute('data-mode'),'technique');
 assert.equal(await profile.getAttribute('data-overview'),'false');
 assert.equal(await overview.isVisible(),false);
 assert.equal(await profile.getAttribute('height'),'752');
 await p.locator('#mb-calc-tool').selectOption('10');await p.waitForFunction(()=>document.querySelector('#mb-calc-toolbar button[data-mb-calc-view=animation]')?.hidden===true);
 assert.notEqual(await p.locator('body').getAttribute('data-mb-calc-view'),'animation');
 // Multi-view calculators retain the additional end/initial-bend drawing in the results.
 for(const tool of ['6','8']){
  await p.goto(base+'index.html?lang=ru&tool=0:'+tool);await live.waitFor();
  if(tool==='8')await p.locator('#f4').fill('5'); // Kicked 90 requires the measured shoe radius.
  await p.waitForFunction(()=>document.querySelector('#mb-emt-live-preview')?.dataset.ready==='true');
  assert.equal(await p.locator('#out > .cb-panel > .cb-drawing').count(),2);
  assert.equal(await p.locator('#out > .cb-panel > .cb-drawing').nth(1).isVisible(),true);
  assert.ok(await live.locator('svg').isVisible());
  await live.locator('#mb-emt-expand').click();await viewer.waitFor();
  assert.equal(await viewer.locator('svg').count(),2);
  await viewer.locator('button').click();await viewer.waitFor({state:'hidden'});
 }
 // Switching from EMT to another calculator preserves the legacy mobile tabs.
 await p.goto(base+'index.html?lang=ru&tool=1:0');
 await p.locator('#mb-calc-toolbar button[data-mb-calc-view=inputs]').waitFor();
 assert.equal(await live.isVisible(),false);
 assert.equal(await p.locator('#mb-calc-toolbar button[data-mb-calc-view=results]').isVisible(),true);
 // All supported locales expose the cumulative animation and model-only reference level.
 await p.setViewportSize({width:320,height:844});
 for(const lang of ['en','ru','uk','fr','es','ar','hi','pa','ur','tl','zh-CN','zh-TW']){
  await p.goto(base+'index.html?lang='+lang+'&tool=0:1');await live.waitFor();await p.waitForFunction(()=>document.querySelector('#mb-emt-live-preview')?.dataset.ready==='true'&&!document.querySelector('.mb-emt-live-play').disabled);
  assert.ok(await shortcut.isVisible(),lang);
  assert.ok(await shortcut.evaluate(n=>n.scrollWidth<=n.clientWidth+1),lang+' diagram width');
  assert.ok((await livePlay.innerText()).trim(),lang+' flow CTA');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,lang+' calculator overflow');
  await livePlay.click();await steps.waitFor();
  assert.ok((await animationTab.innerText()).trim());
  assert.equal(await p.locator('body').getAttribute('data-mb-calc-view'),'animation');
  assert.equal(await p.locator('html').getAttribute('lang'),lang);
  assert.ok((await steps.locator('.mb-emt-tech-instruction').innerText()).trim());
  assert.ok((await steps.locator('[data-emt-presentation]').innerText()).trim(),lang+' presentation label');
  assert.ok((await steps.locator('[data-emt-practice]').innerText()).trim(),lang+' practice label');
  assert.ok((await guided.innerText()).trim(),lang+' playback mode label');
  assert.equal(await profile.getAttribute('data-mode'),'technique');
  assert.ok((await steps.locator('.mb-emt-model-hint').innerText()).trim());
 assert.equal(await steps.locator('.mb-emt-phase').count(),4);
 assert.ok((await steps.locator('.mb-emt-phases').innerText()).trim());
  assert.ok((await steps.locator('[data-emt-scrub]').getAttribute('aria-label')).trim());
  assert.ok((await steps.locator('[data-emt-speed]').getAttribute('aria-label')).trim());
  assert.ok(await steps.locator('[data-emt-play]').evaluate(el=>el.getBoundingClientRect().height>=44));
  assert.equal(await profile.getAttribute('data-bends'),'2');
  assert.equal(await profile.getAttribute('data-overview'),'true');
  assert.equal(await overview.isVisible(),true);
  assert.equal(await profile.getAttribute('height'),'752');
  assert.ok((await overview.getAttribute('aria-label')).trim());
  const mobileDesk=await steps.evaluate(n=>{
   const main=n.querySelector('.mb-emt-canvas').getBoundingClientRect(),summary=n.querySelector('.mb-emt-overview').getBoundingClientRect(),controls=n.querySelector('.mb-emt-transport').getBoundingClientRect();
   return {mainBottom:main.bottom,controlTop:controls.top,controlBottom:controls.bottom,summaryTop:summary.top,mainWidth:main.width,summaryWidth:summary.width};
  });
  assert.ok(mobileDesk.controlTop>=mobileDesk.mainBottom-1&&mobileDesk.summaryTop>=mobileDesk.controlBottom-1,JSON.stringify(mobileDesk));
  assert.ok(mobileDesk.mainWidth>=240&&mobileDesk.summaryWidth>=240,JSON.stringify(mobileDesk));
  const operation=await steps.evaluate(n=>{
   const r=x=>n.querySelector(x).getBoundingClientRect();
   return {markBottom:r('.mb-emt-active-mark').bottom,playTop:r('[data-emt-play]').top,playBottom:r('[data-emt-play]').bottom,canvasTop:r('.mb-emt-canvas').top,canvasBottom:r('.mb-emt-canvas').bottom,modesTop:r('.mb-emt-modes').top};
  });
  assert.ok(operation.markBottom<=operation.playTop+1&&operation.playBottom<=operation.canvasTop+1&&operation.modesTop>=operation.canvasBottom-1,lang+' operation-first layout '+JSON.stringify(operation));
  assert.equal(await steps.locator('.mb-emt-active-mark').getAttribute('data-mark'),'M2');
  assert.ok((await profile.getAttribute('aria-label')).trim());
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,lang+' EMT overflow');
 }
 // Focus mode moves the same live lesson into a modal; no cloned IDs, lost phase,
 // recalculated markings, document jump or stranded scroll lock on close.
 await p.setViewportSize({width:390,height:844});
 await p.goto(base+'index.html?lang=ru&tool=0:1&view=animation');await steps.waitFor();
 await steps.locator('select').selectOption('1');
 await steps.locator('[data-emt-phase=bend]').click();
 await steps.locator('[data-emt-speed]').click();
 const focusTrigger=steps.locator('[data-emt-presentation]'),focusDialog=p.locator('#mb-emt-presentation');
 const stateBefore=await profile.evaluate(n=>({time:n.dataset.time,roll:n.dataset.rollProgress,foot:n.dataset.footContact,mark:n.dataset.overviewMark,rate:n.dataset.playbackRate,done:n.dataset.completed}));
 await focusTrigger.scrollIntoViewIfNeeded();
 const scrollBefore=await p.evaluate(()=>window.scrollY);
 await focusTrigger.click();await focusDialog.waitFor();
 assert.equal(await focusDialog.evaluate(n=>n.matches(':modal')),true);
 assert.equal(await focusTrigger.getAttribute('aria-expanded'),'true');
 assert.equal(await p.locator('#out>#mb-emt-steps').count(),0);
 assert.equal(await p.locator('#mb-emt-steps').count(),1);
 assert.equal(await p.locator('#mb-emt-animation-notice').isVisible(),false);
 assert.equal(await p.evaluate(()=>document.documentElement.classList.contains('mb-emt-presentation-open')),true);
 assert.deepEqual(await profile.evaluate(n=>({time:n.dataset.time,roll:n.dataset.rollProgress,foot:n.dataset.footContact,mark:n.dataset.overviewMark,rate:n.dataset.playbackRate,done:n.dataset.completed})),stateBefore);
 const focusedLayout=await focusDialog.evaluate(n=>{
  const main=n.querySelector('.mb-emt-canvas').getBoundingClientRect(),whole=n.querySelector('.mb-emt-overview').getBoundingClientRect(),controls=n.querySelector('.mb-emt-transport').getBoundingClientRect(),close=n.querySelector('[data-emt-presentation]').getBoundingClientRect(),rect=n.getBoundingClientRect();
  return {mainWidth:main.width,mainBottom:main.bottom,controlTop:controls.top,controlBottom:controls.bottom,wholeTop:whole.top,wholeBottom:whole.bottom,closeHeight:close.height,dialogHeight:rect.height,clientWidth:n.clientWidth,scrollWidth:n.scrollWidth};
 });
 assert.ok(focusedLayout.mainWidth>=270&&focusedLayout.controlTop>=focusedLayout.mainBottom-1&&focusedLayout.wholeTop>=focusedLayout.controlBottom-1,JSON.stringify(focusedLayout));
 assert.ok(focusedLayout.controlBottom<=focusedLayout.dialogHeight&&focusedLayout.wholeBottom<=focusedLayout.dialogHeight+2,JSON.stringify(focusedLayout));
 assert.ok(focusedLayout.closeHeight>=44&&focusedLayout.scrollWidth<=focusedLayout.clientWidth+1,JSON.stringify(focusedLayout));
 // Practice runs as an independent modal over the same lesson.
 const practice=steps.locator('[data-emt-practice]'),practiceDialog=p.locator('#mb-emt-practice');
 await practice.click();await practiceDialog.waitFor();
 assert.equal(await practiceDialog.evaluate(n=>n.matches(':modal')),true);
 assert.equal(await practiceDialog.getAttribute('data-completed'),'0');
 assert.ok(await practiceDialog.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
 const pf=id=>practiceDialog.locator('[data-practice-field='+id+']'),pc=practiceDialog.locator('[data-practice-check]'),pn=practiceDialog.locator('[data-practice-next]');
 assert.equal(await pc.isDisabled(),true);
 // For the default offset, choosing the near mark first must fail.
 await pf('mark').selectOption('1');await pf('index').selectOption('↑');await pf('angle').selectOption('30');await pf('hook').selectOption('1');
 await pc.click();assert.equal(await practiceDialog.getAttribute('data-completed'),'0');
 assert.equal(await practiceDialog.getAttribute('data-incorrect'),'1');
 assert.equal(await pf('mark').getAttribute('aria-invalid'),'true');
 await pf('mark').selectOption('2');await pc.click();
 assert.equal(await practiceDialog.getAttribute('data-completed'),'1');assert.equal(await pn.isVisible(),true);
 await pn.click();assert.equal(await practiceDialog.getAttribute('data-task'),'1');
 await pf('mark').selectOption('1');await pf('index').selectOption('↑');await pf('angle').selectOption('30');await pf('hook').selectOption('1');await pf('roll').selectOption('180');
 await pc.click();assert.equal(await practiceDialog.getAttribute('data-completed'),'2');
 await pn.click();assert.equal(await practiceDialog.getAttribute('data-task'),'2');
 assert.match(await practiceDialog.locator('.mb-emt-practice-feedback').innerText(),/Упражнение пройдено/);
 await pn.click();assert.equal(await practiceDialog.getAttribute('data-completed'),'0');assert.equal(await practiceDialog.getAttribute('data-incorrect'),'0');
 await practiceDialog.locator('[data-practice-close]').click();await practiceDialog.waitFor({state:'detached'});
 assert.equal(await focusDialog.isVisible(),true);
 assert.deepEqual(await profile.evaluate(n=>({time:n.dataset.time,roll:n.dataset.rollProgress,foot:n.dataset.footContact,mark:n.dataset.overviewMark,rate:n.dataset.playbackRate,done:n.dataset.completed})),stateBefore);
 // Seek and change view inside the modal; dismissal restores the same step and time.
 await steps.locator('[data-emt-phase=complete]').click();
 assert.equal(await profile.getAttribute('data-completed'),'2');
 assert.equal(await overview.getAttribute('data-completed'),'2');
 await p.keyboard.press('Escape');await focusDialog.waitFor({state:'detached'});
 assert.equal(await p.locator('#out>#mb-emt-steps').count(),1);
 assert.equal(await p.evaluate(()=>document.documentElement.classList.contains('mb-emt-presentation-open')),false);
 assert.equal(await profile.getAttribute('data-completed'),'2');
 assert.equal(await focusTrigger.getAttribute('aria-expanded'),'false');
 assert.ok(Math.abs(await p.evaluate(()=>window.scrollY)-scrollBefore)<=3,'Focus exit restores page scroll');
 // Reopen on a smaller phone: no horizontal scroll, all controls remain reachable.
 await p.setViewportSize({width:320,height:700});
 await focusTrigger.click();await focusDialog.waitFor();
 assert.ok(await focusDialog.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
 await practice.click();await practiceDialog.waitFor();assert.ok(await practiceDialog.evaluate(n=>n.scrollWidth<=n.clientWidth+1));
 await practiceDialog.locator('[data-practice-close]').click();await practiceDialog.waitFor({state:'detached'});
 await steps.locator('[data-emt-view="3d"]').click();
 assert.equal(await profile.getAttribute('data-mode'),'3d');
 assert.equal(await overview.isVisible(),false);
 await focusTrigger.click();await focusDialog.waitFor({state:'detached'});
 assert.equal(await profile.getAttribute('data-mode'),'3d');
 assert.equal(await p.locator('#out>#mb-emt-steps').count(),1);
 // The legacy global section grid used to split the trainer into two narrow desktop columns.
 await p.setViewportSize({width:1440,height:900});
 await p.goto(base+'index.html?lang=ru&tool=0:1&view=animation');await steps.waitFor();
 assert.equal(await p.locator('body').getAttribute('data-mb-calc-view'),'animation');
 assert.equal(await steps.evaluate(n=>getComputedStyle(n).display),'grid');
 const desktopDesk=await steps.evaluate(n=>{
  const box=n.getBoundingClientRect(),main=n.querySelector('.mb-emt-canvas').getBoundingClientRect(),whole=n.querySelector('.mb-emt-overview').getBoundingClientRect(),controls=n.querySelector('.mb-emt-transport').getBoundingClientRect();
  return {boxWidth:box.width,mainLeft:main.left,mainRight:main.right,mainHeight:main.height,mainWidth:main.width,mainTop:main.top,mainBottom:main.bottom,wholeLeft:whole.left,wholeTop:whole.top,wholeBottom:whole.bottom,controlsLeft:controls.left,controlTop:controls.top,controlBottom:controls.bottom};
 });
 // Side by side: the full-pipe overview must not extend or overlap the local floor picture.
 assert.ok(desktopDesk.mainRight<=desktopDesk.wholeLeft+1,JSON.stringify(desktopDesk));
 assert.ok(desktopDesk.mainRight<=desktopDesk.controlsLeft+1,JSON.stringify(desktopDesk));
 assert.ok(desktopDesk.mainWidth>=350&&desktopDesk.mainHeight<=desktopDesk.mainWidth*376/360+2,JSON.stringify(desktopDesk));
 assert.ok(desktopDesk.wholeTop>=desktopDesk.mainTop-1&&desktopDesk.wholeBottom<=desktopDesk.controlTop+1,JSON.stringify(desktopDesk));
 assert.ok(desktopDesk.controlBottom<=desktopDesk.mainBottom+65,JSON.stringify(desktopDesk));
 const toolbarButtons=await p.locator('#mb-calc-toolbar .mb-calc-views button:visible').evaluateAll(nodes=>nodes.map(n=>({width:n.getBoundingClientRect().width,text:n.textContent,wrap:getComputedStyle(n).overflowWrap})));
 assert.equal(toolbarButtons.length,3,JSON.stringify(toolbarButtons));
 assert.ok(toolbarButtons.every(b=>b.width>=100&&b.wrap==='normal'),JSON.stringify(toolbarButtons));
 assert.equal(await p.locator('#out').evaluate(n=>getComputedStyle(n).maxHeight),'none');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 await focusTrigger.click();await focusDialog.waitFor();
 const focusWide=await steps.evaluate(n=>({main:n.querySelector('.mb-emt-canvas').getBoundingClientRect().right,overview:n.querySelector('.mb-emt-overview').getBoundingClientRect().left,view:getComputedStyle(n).display}));
 assert.equal(focusWide.view,'grid');assert.ok(focusWide.main<=focusWide.overview+1,JSON.stringify(focusWide));
 await focusTrigger.click();await focusDialog.waitFor({state:'detached'});
 await p.locator('#mb-calc-toolbar button[data-mb-calc-view=work]').click();
 await live.waitFor();assert.equal(await steps.isVisible(),false);
 assert.equal(await live.locator('svg').isVisible(),true);
 const layout=await live.evaluate(n=>({form:document.querySelector('#form').getBoundingClientRect().toJSON(),out:document.querySelector('#out').getBoundingClientRect().toJSON(),card:n.getBoundingClientRect().toJSON(),scroll:getComputedStyle(document.querySelector('#form')).overflowY}));
 assert.ok(layout.form.right<=layout.out.left+1,JSON.stringify(layout));
 assert.ok(layout.card.width>=300&&layout.card.width<=layout.form.width,JSON.stringify(layout));
 assert.equal(layout.scroll,'visible');
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 await ctx.close();
 console.log('All 11 pages share the same light and dark chrome and surface colors; appearance preference persists across pages.');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
