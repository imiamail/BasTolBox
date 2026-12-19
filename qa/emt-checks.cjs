// Run: node qa/emt-checks.cjs
// Tests the shipped EMT calculation functions, not browser rendering.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
function between(a,b) {
  const start=html.indexOf(a),end=html.indexOf(b,start+1);
  assert.ok(start>=0&&end>start,'Missing source section: '+a);
  return html.slice(start,end);
}
const norm=html.slice(html.indexOf('function normalizeNumber')).split('\n}')[0]+'\n}';
const helpers=between('const {sin,cos','const angles=');
const angles=between('const angles=','function emtHasModel');
const emt=between('function emt(){','function measure(){');
const model=html.match(/function preferredModel\(\)\{[^\n]+\}/)[0]+'\n'+html.match(/function profileTakeup\(m\)\{[^\n]+\}/)[0];
const calculate=new Function('j','fixture', "let inputs=[],rows=[],guide='',note='',drawing='',key='test',db={test:fixture};const arr=s=>s.split(';'),$=id=>({value:'1/16'});"+[norm,helpers,angles,model,emt].join('\n')+"\nemt();return {rows:Object.fromEntries(rows.map(([k,v])=>[k.split('|')[0],v])),drawing,sheets};");
let checks=0;
function run(j,fields={}) {
  return calculate(j,Object.fromEntries(Object.entries(fields).map(([i,v])=>['f'+i,String(v)])));
}
function verify(j,key,expected,fields={}) {
  const result=run(j,fields);
  assert.ok(result.drawing.length>0,'Missing drawing: '+j);
  const actual=result.rows[key];
  assert.ok(actual,'Missing result: '+j+' '+key);
  const value=parseFloat(actual.split(' · ').at(-1));
  assert.ok(Math.abs(value-expected)<0.00002, j+' '+key+': '+actual+' vs '+expected);
  checks++;
}
verify(0,'Mark 1',13);
verify(0,'Mark 1',12,{0:1});
verify(0,'Mark 1',10,{0:2});
verify(1,'Between bends',12);
verify(2,'Between bends',3);
verify(3,'② ★ From outside back',36);
verify(4,'Mark 2',20.375);
verify(5,'Total shrink',3);
verify(6,'True offset',Math.hypot(6,4));
verify(7,'Total projection',24,{2:6});
verify(8,'Total projection',24,{4:6});
verify(9,'Stagger',2*Math.tan(Math.PI/12));
verify(10,'Arc 3',22*Math.PI/2);
verify(11,'Pitch',Math.PI);
verify(12,'Gain',18*(2-Math.PI/2));
verify(13,'Remaining',120);
verify(13,'Excess',90,{0:'90 90 90 90 90'});
for(const [j,fields] of [[0,{1:4}],[1,{1:0}],[1,{2:1}],[7,{}],[11,{2:0}],[13,{0:'91'}]]) {
  assert.throws(()=>run(j,fields));checks++;
}
// Ideal geometry acceptance vectors (method = Geometry, not the Klein chart).
verify(1,'Between bends',12,{1:6,3:2,4:1});
verify(1,'Between bends',6/Math.sin(Math.PI/4),{1:6,3:3,4:1});
verify(1,'Total shrink',6*Math.tan(Math.PI/12),{1:6,3:2,4:1});
verify(6,'True offset',5,{1:3,3:2,4:4,5:1});
verify(6,'Between bends',10,{1:3,3:2,4:4,5:1});
verify(10,'Arc 1',6*Math.PI,{0:12,1:90});
assert.equal(run(1,{1:6,3:3,4:1}).rows['Between bends'].split(' · ')[0],'8 1/2″');checks++;
assert.equal(run(1,{1:6,3:2,4:1}).rows['Total shrink'].split(' · ')[0],'1 5/8″');checks++;
console.log(checks+' checks passed across all 14 EMT calculators.');

// Cumulative schematic profile: marks are in physical order while bending follows the sheet sequence.
const profileSource=fs.readFileSync(path.join(__dirname,'../subject-library.js'),'utf8');
const profileStart=profileSource.indexOf(' function makeProfile(');
const profileEnd=profileSource.indexOf(' const levelCopy=',profileStart);
assert.ok(profileStart>=0&&profileEnd>profileStart);
const makeProfile=require('node:vm').runInNewContext('('+profileSource.slice(profileStart,profileEnd).trim()+')');
const fixtureSteps=(values,angles,order,si=0)=>order.map(id=>({id,si,mark:id+1,value:values[id],angle:angles[id]??angles[0]}));
const f=fixtureSteps;
const approx=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' != '+b);
for(const [tool,a,turn] of [
 [0,f([13],[90],[0]),90],[1,f([13,25],[30],[1,0]),0],[2,f([13,25],[10],[1,0]),0],
 [3,[...f([13],[90],[0]),...f([36],[90],[0],1)],180],
 [4,f([10,15,20],[22.5,45,22.5],[1,0,2]),0],[5,f([10,22,34,46],[30],[0,1,2,3]),0],
 [6,f([10,22],[30],[1,0]),0],[7,f([12],[30],[0]),30],
 [11,f(Array.from({length:60},(_,i)=>i+1),[2],[...Array(60).keys()]),120]
]){
 for(let n=0;n<a.length;n++){
  const model=makeProfile(a,n,tool,tool===6?Math.atan2(4,6):0);
  const before=model.shape(n,0),after=model.shape(n,1);
  assert.equal(before.marks.filter(m=>m.amount===1).length,n);
  assert.equal(after.marks.filter(m=>m.amount===1).length,n+1);
  assert.ok(after.points.every(p=>p.every(Number.isFinite)));
  assert.notEqual(JSON.stringify(before.points),JSON.stringify(after.points));
  if(n===a.length-1){approx(after.turn,turn);if([1,2,4,5,6].includes(tool))approx(after.elevation,0)}
 }
}
const parallel=[...f([10,22],[30],[1,0],0),...f([8,20],[30],[1,0],1)],parallelModel=makeProfile(parallel,2,9,0);
assert.equal(parallelModel.group.length,2);
assert.equal(parallelModel.shape(2,0).marks.filter(x=>x.amount===1).length,0);
approx(parallelModel.shape(3,1).turn,0);
const kick=[...f([13],[90],[0],0),...f([10],[30],[0],1)];
assert.equal(makeProfile(kick,1,8,0).group.length,1);
approx(makeProfile(kick,1,8,0).shape(1,1).turn,30);
console.log('Cumulative EMT profile: nine bend families, 60-hit curve, separate parallel pipes and kick datum passed.');

// Spatial model is made of true world-space meshes. Rendering must never change the numeric sheets.
const spatialStart=profileSource.indexOf(' const emtSpatial=')+' const emtSpatial='.length;
const spatialEnd=profileSource.indexOf(' // Profile order is physical mark order',spatialStart);
assert.ok(spatialEnd>spatialStart);
const spatial=require('node:vm').runInNewContext(profileSource.slice(spatialStart,spatialEnd).trim().replace(/;$/,''));
const length=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
for(const angle of [0,10,30,45,90,160,179]){
 const t=angle*Math.PI/180,a=[-1,0,0],v=[0,0,0],b=[Math.cos(t),Math.sin(t),0],c=spatial.corner(a,v,b,[0,0,1],.18);
 approx(length(c.start,c.arc(0)),0);
 approx(length(c.end,c.arc(c.theta)),0);
 assert.ok(length(c.start,v)<=.38+1e-7&&length(c.end,v)<=.38+1e-7);
 assert.ok(c.arc(c.theta/2).every(Number.isFinite));
}
const off3=f([13,25],[30],[1,0]);off3[1].roll=180;
const model3=makeProfile(off3,1,1,0),start=model3.shape(1,0),finish=model3.shape(1,1);
const beforeRoll=spatial.geometry(start,1,0,0,180),afterRoll=spatial.geometry(start,1,0,1,180),afterBend=spatial.geometry(finish,1,1,1,180);
assert.notEqual(JSON.stringify(beforeRoll.pipePoints),JSON.stringify(afterRoll.pipePoints));
approx(length(beforeRoll.pipePoints[0],beforeRoll.pipePoints.at(-1)),length(afterRoll.pipePoints[0],afterRoll.pipePoints.at(-1)));
assert.notEqual(JSON.stringify(afterRoll.handleEnd),JSON.stringify(afterBend.handleEnd));
assert.equal(length(afterBend.handleBase,afterBend.shoe[7]),0,'Handle remains attached to the shoe');
assert.ok(afterBend.markPoints.every(m=>m.point.every(Number.isFinite)&&m.tangent.every(Number.isFinite)));
const curved=spatial.tubeFaces(afterBend.pipePoints,.041,16,[170,186,195],afterBend.plane);
assert.ok(curved.length>48&&curved.every(f=>f.v.every(p=>p.length===3&&p.every(Number.isFinite))));
const shoe=spatial.shoeFaces(afterBend,[77,99,112]);assert.ok(shoe.length>=60&&shoe.every(f=>f.v.every(p=>p.every(Number.isFinite))));
const rollModel=makeProfile(off3,1,6,Math.atan2(4,6));
assert.ok(rollModel.shape(1,1).world.some(p=>Math.abs(p[2])>.1),'Rolling offset has actual third-axis coordinates');
const frame=spatial.frameFor(rollModel,1,180);assert.ok(frame.length>30&&frame.every(p=>p.every(Number.isFinite)));
const camA=spatial.makeCamera(.32,.19,100,[0,0,0],[180,210]),camB=spatial.makeCamera(.92,.19,100,[0,0,0],[180,210]);
assert.notEqual(JSON.stringify(camA.project([1,0,0])),JSON.stringify(camB.project([1,0,0])));
const hits=f(Array.from({length:60},(_,i)=>i+1),[2],[...Array(60).keys()]),longModel=makeProfile(hits,59,11,0),longMesh=spatial.geometry(longModel.shape(59,1),59,1,1,0);
assert.equal(longMesh.markPoints.length,60);assert.ok(longMesh.pipePoints.length<=210);assert.ok(longMesh.pipePoints.every(p=>p.every(Number.isFinite)));
console.log('Spatial EMT: circular fillets, rigid roll, attached moving handle, real third-axis meshes, camera orbit and 60-hit limits passed.');

// Loading is a separate transform of the tool, never a deformation of the conduit.
const unseated=spatial.geometry(start,1,0,1,180,0),halfSeated=spatial.geometry(start,1,0,1,180,.5),seated=spatial.geometry(start,1,0,1,180,1);
assert.equal(JSON.stringify(unseated.pipePoints),JSON.stringify(seated.pipePoints));
assert.equal(JSON.stringify(halfSeated.markPoints),JSON.stringify(seated.markPoints));
assert.ok(length(unseated.indexPoint,seated.indexPoint)>.3);
approx(length(halfSeated.indexPoint,seated.indexPoint),length(unseated.indexPoint,seated.indexPoint)/2);
approx(length(seated.indexPoint,seated.markPoints.find(m=>m.active).point),0);
for(const g of [unseated,halfSeated,seated])approx(length(g.handleBase,g.shoe[7]),0);
console.log('Spatial EMT: separate alignment, convergent index and attached tool passed.');

// The same timeline controls manual seeking, phase jumps, normal/slow play and view changes.
const timelineStart=profileSource.indexOf(' function emtTimeline('),timelineEnd=profileSource.indexOf(' const E=(tag,cls,value)=>',timelineStart);
assert.ok(timelineStart>=0&&timelineEnd>timelineStart);
const timelineFactory=require('node:vm').runInNewContext('('+profileSource.slice(timelineStart,timelineEnd).trim()+')');
const t3=timelineFactory(true,'3d'),t2=timelineFactory(true,'2d'),noRoll=timelineFactory(false,'3d');
assert.equal(t3.duration,2900);assert.equal(noRoll.duration,2200);assert.equal(t2.duration,1400);
for(const [time,rp,alignment,p] of [[0,0,0,0],[350,.5,0,0],[700,1,0,0],[1100,1,.5,0],[1500,1,1,0],[2200,1,1,.5],[2900,1,1,1]]){
 const state=t3.sample(time);approx(state.rp,rp);approx(state.alignment,alignment);approx(state.p,p);
}
assert.equal(t3.sample(-2).t,0);assert.equal(t3.sample(Infinity).t,0);assert.equal(t3.sample(1e6).t,t3.duration);
assert.equal(t2.from(350,t3),0);assert.equal(t2.from(1100,t3),0);assert.equal(t2.from(2200,t3),700);
assert.equal(t3.from(700,t2),2200);assert.equal(t3.from(t2.duration,t2),t3.duration);
for(const mode of ['2d','3d'])for(const roll of [true,false]){
 const t=timelineFactory(roll,mode);let previous={p:0,rp:0,alignment:0};
 for(let i=0;i<=1000;i++){const state=t.sample(i*t.duration/1000);for(const k of ['p','rp','alignment']){assert.ok(state[k]>=0&&state[k]<=1&&state[k]>=previous[k]-1e-10)}previous=state}
}
console.log('EMT timeline: phase boundaries, reversible seeking, monotonic progress and projection mapping passed.');

// Local floor technique: exact seating, mirror direction, constant centerline length,
// fixed ground tangent, continuous handle, visible placement before any bending.
const techniqueStart=profileSource.indexOf(' const emtTechnique=')+' const emtTechnique='.length;
const techniqueEnd=profileSource.indexOf(' // Timeline time is independent',techniqueStart);
const technique=require('node:vm').runInNewContext(profileSource.slice(techniqueStart,techniqueEnd).trim().replace(/;$/,''));
const tt=timelineFactory(true,'technique'),tn=timelineFactory(false,'technique');
assert.equal(tt.duration,6500);assert.equal(tn.duration,5500);
for(const [t,expected,phases] of [[tt,[999,2199,3299,5499,6500],['roll','align','stance','bend','complete']],[tn,[1199,2299,4499,5500],['align','stance','bend','complete']]]){
 assert.deepEqual(Array.from(t.guideStops),expected);
 let time=0;
 for(let i=0;i<expected.length;i++){
  time=t.nextStop(time);assert.equal(time,expected[i]);assert.equal(t.sample(time).phase,phases[i]);
  if(phases[i]==='align')assert.equal(t.sample(time).alignment,1);
  if(phases[i]==='stance')assert.ok(t.sample(time).stance>.999);
  if(phases[i]==='bend')assert.ok(t.sample(time).p>.999);
 }
 assert.equal(t.nextStop(time),t.duration);
}
assert.deepEqual(Array.from(t3.guideStops),[t3.duration]);
console.log('Guided playback: exact stage gates, correct optional rotation, and finite finish passed.');
assert.deepEqual(Object.keys(tt.starts),['roll','align','stance','bend','complete']);
for(const [name,time] of Object.entries(tt.starts))assert.equal(tt.sample(time).phase,name);
assert.equal(tt.sample(tt.starts.stance).stance,0);
 // Hold the seated index at the end of the alignment stage so it is readable.
 assert.equal(tt.sample(tt.starts.align+tt.align*.8).alignment,1);
 assert.equal(tt.sample(tt.starts.align+tt.align*.8).phase,'align');
 assert.equal(tt.sample(tt.starts.align+tt.align*.8).stance,0);
assert.equal(tt.sample(tt.starts.bend).stance,1);
assert.equal(tt.sample(tt.starts.bend).p,0);
assert.equal(tt.sample(tt.endBend).phase,'release');assert.equal(tt.sample(tt.endBend).p,1);
assert.equal(tt.sample(tt.endBend).release,0);approx(tt.sample(tt.endBend+tt.release/2).release,.5);
assert.equal(tt.sample(tt.duration).release,1);assert.equal(tt.from(t3.duration,t3),tt.duration);
assert.equal(t3.from(tt.endBend+tt.release/2,tt),t3.duration);
for(let i=0;i<=100;i++){const q=tt.sample(tt.endBend+tt.release*i/100);assert.equal(q.p,1);assert.equal(q.stance,1);assert.ok(q.release>=0&&q.release<=1)}
approx(tt.sample(tt.pre+tt.bend/2).p,.5);
approx(tt.from(t3.pre+t3.bend/2,t3),tt.pre+tt.bend/2);
approx(t3.from(tt.pre+tt.bend/2,tt),t3.pre+t3.bend/2);
for(const angle of [10,22.5,30,45,60,90])for(const progress of [0,.1,.5,.9,1]){
 const a=technique.pose(angle,progress,1,1,1),b=technique.pose(angle,progress,1,1,-1);
 approx(length(a.index,a.mark),0);
 approx(length(b.index,b.mark),0);
 approx(length(a.grip,a.handleBase),93);
 approx(length(a.foot,a.contact),0);approx(length(a.foot,a.pedal),1);
 approx(a.foot[0]+b.foot[0],360);approx(a.foot[1],b.foot[1]);
 const stepping=technique.pose(angle,progress,1,.5,1);
 assert.ok(stepping.foot[1] < (stepping.footStart[1]+stepping.contact[1])/2);
 assert.ok(stepping.foot[1]<stepping.ground);
 assert.ok(a.end[1]<=a.ground-6);
 const l=a.points.slice(1).reduce((sum,p,i)=>sum+length(p,a.points[i]),0);
 assert.ok(Math.abs(l-306)<.01,String(l));
 for(let i=0;i<a.points.length;i++){approx(a.points[i][0]+b.points[i][0],360);approx(a.points[i][1],b.points[i][1])}
 const before=technique.pose(angle,progress,0,0,1);
 assert.ok(length(before.index,a.index)>40);
 assert.deepEqual(JSON.stringify(before.points),JSON.stringify(a.points));
 approx(length(before.foot,before.footStart),0);approx(before.foot[1],before.ground-2);
}
for(const dir of [-1,1]){
 const details=[0,.5,1].map(t=>technique.alignmentDetail(technique.pose(30,0,t,0,dir)));
 for(const d of details){
  assert.ok(d.x>=6&&d.x+d.w<=354&&d.index[0]>=d.x+10&&d.index[0]<=d.x+d.w-10);
  assert.ok(d.index[1]>=d.y+20&&d.index[1]<=d.y+d.h-10);
  approx(d.mark[0],details[0].mark[0]);approx(d.mark[1],details[0].mark[1]);
 }
 assert.ok(length(details[0].index,details[0].mark)>length(details[1].index,details[1].mark));
 approx(details[2].index[0],details[2].mark[0]);approx(details[2].index[1],details[2].mark[1]-8);
}
console.log('Alignment magnifier: fixed pencil mark, converging index, mirrored directions, seated hold passed.');
for(const deg of [10,30,45,90,180,270,360])for(const dir of [-1,1]){
 const a=technique.rollDetail(deg,0,dir),b=technique.rollDetail(deg,1,dir),mid=technique.rollDetail(deg,.5,dir);
 approx(length(a.tip,a.start),0);approx(length(b.tip,b.goal),0);
 for(const q of [a.start,b.goal,mid.tip])approx(length(q,b.center),b.rad);
 for(const q of a.path)approx(length(q,b.center),b.rad+8);
 const angle=deg*Math.PI/180;
 approx(b.goal[0],b.center[0]+dir*b.rad*Math.sin(angle));
 approx(b.goal[1],b.center[1]-b.rad*Math.cos(angle));
}
console.log('End-on rotation: start, target and swept arc match calculated roll for both mirrored views.');

console.log('Floor technique: rigid shoe and handle, mirrored hooks, mark seating, pedal contact, invariant tube length, foot trajectory and release-to-check passed.');

// Whole-pipe overview uses one stable design projection for every selected mark and phase.
const overviewStart=profileSource.indexOf(' const emtOverview=')+' const emtOverview='.length;
const overviewEnd=profileSource.indexOf(' const spatialCopy=',overviewStart);
const overview=require('node:vm').runInNewContext(profileSource.slice(overviewStart,overviewEnd).trim().replace(/;$/,''),{emtSpatial:spatial});
const offsetOverview=overview.frameFor(model3);
const firstOverview=overview.scene(model3,0,0,1),firstDone=overview.scene(model3,0,1,1);
const rollStart=overview.scene(model3,1,0,0),rollMiddle=overview.scene(model3,1,0,.5),rollEnd=overview.scene(model3,1,0,1),offsetDone=overview.scene(model3,1,1,1);
assert.equal(firstOverview.marks.find(m=>m.active).mark,2);
assert.equal(firstDone.marks.filter(m=>m.done).length,1);
assert.equal(rollStart.marks.find(m=>m.active).mark,1);
assert.equal(rollStart.marks.filter(m=>m.done).length,1);
assert.equal(firstDone.points.length,rollStart.points.length);
for(const [i,q] of firstDone.points.entries())approx(length(q,rollStart.points[i]),0);
assert.notEqual(JSON.stringify(rollStart.points),JSON.stringify(rollMiddle.points));
assert.notEqual(JSON.stringify(rollMiddle.points),JSON.stringify(rollEnd.points));
assert.equal(JSON.stringify(offsetDone.points),JSON.stringify(offsetOverview.target.points));
assert.equal(offsetDone.marks.filter(m=>m.done).length,2);
assert.equal(JSON.stringify(overview.frameFor(makeProfile(off3,0,1,0))),JSON.stringify(offsetOverview));
for(const [tool,steps,indices,phi] of [
 [1,off3,[0,1],0],[4,f([10,15,20],[22.5,45,22.5],[1,0,2]),[0,1,2],0],
 [5,f([10,22,34,46],[30],[0,1,2,3]),[0,1,2,3],0],[6,off3,[0,1],Math.atan2(4,6)],
 [9,parallel,[2,3],0],[11,hits,Array.from({length:60},(_,i)=>i),0]
]){
 const a=makeProfile(steps,indices[0],tool,phi),frame=overview.frameFor(a),fit=overview.fit(frame);
 for(const [i,n] of indices.entries())for(const p of [0,.35,1])for(const rp of p===0?[0,.5,1]:[1]){
  const s=overview.scene(a,n,p,rp);
  assert.equal(s.marks.filter(m=>m.done).length,i+(p===1?1:0));
  assert.equal(s.marks.find(m=>m.active).mark,steps[n].mark);
  for(const q of s.points.map(fit)){
   assert.ok(q[0]>=overview.rect.x+4&&q[0]<=overview.rect.x+overview.rect.w-4,tool+' x '+q);
   assert.ok(q[1]>=overview.rect.y+22&&q[1]<=overview.rect.y+overview.rect.h-4,tool+' y '+q);
  }
 }
 assert.equal(JSON.stringify(overview.scene(a,indices.at(-1),1,1).points),JSON.stringify(frame.target.points));
 for(let i=1;i<indices.length;i++){const end=overview.scene(a,indices[i-1],1,1),begin=overview.scene(a,indices[i],0,0);assert.equal(end.points.length,begin.points.length);for(const [j,q] of end.points.entries())approx(length(q,begin.points[j]),0);}
}
console.log('Whole-pipe overview: stable framing, selected marks, distinct axial roll, finished geometry, independent pipes and 60-hit bounds passed.');

// Practice uses the calculator's step order and known values, without guessing
// unspecified hook orientation or marking method.
const practiceStart=profileSource.indexOf(' function practicePlan(');
const practiceEnd=profileSource.indexOf(' const presentationCopy=',practiceStart);
const practicePlan=require('node:vm').runInNewContext('('+profileSource.slice(practiceStart,practiceEnd).trim()+')');
const exercise=[{mark:2,si:0,value:25.5,angle:30,symbol:"↑",hook:1,roll:0},{mark:1,si:0,value:13.5,angle:30,symbol:"↑",hook:1,roll:180},{mark:2,si:1,value:24,angle:22.5,symbol:"⌒",hook:0,roll:0}];
for(let i=0;i<exercise.length;i++){
 const tasks=practicePlan(exercise,i);
 assert.ok(tasks.every(t=>t.options.some(o=>o.value===t.answer)));
 assert.equal(tasks.find(t=>t.id==='mark').answer,String(exercise[i].mark));
 assert.equal(tasks.find(t=>t.id==='index').answer,exercise[i].symbol);
 assert.equal(tasks.find(t=>t.id==='angle').answer,String(exercise[i].angle));
 assert.equal(tasks.some(t=>t.id==='hook'),Boolean(exercise[i].hook));
 assert.equal(tasks.some(t=>t.id==='roll'),Boolean(exercise[i].roll));
 assert.ok(tasks.find(t=>t.id==='mark').options.every(o=>exercise.some(s=>s.si===exercise[i].si&&String(s.mark)===o.value)));
}
assert.deepEqual(Array.from(practicePlan(exercise,0)[0].options,o=>o.value),["1","2"]);
assert.equal(practicePlan(exercise,1).find(t=>t.id==='roll').answer,"180");
assert.equal(practicePlan(exercise,3).length,0);
const sixty=Array.from({length:60},(_,i)=>({mark:i+1,si:0,value:i*2,angle:1.5,symbol:"⌒"}));
assert.equal(practicePlan(sixty,59)[0].options.length,60);
assert.equal(practicePlan(sixty,59).find(t=>t.id==='angle').answer,"1.5");
console.log('EMT practice: actual bend order, pipe groups, known indices, exact angles, optional orientation and 60-hit coverage passed.');
