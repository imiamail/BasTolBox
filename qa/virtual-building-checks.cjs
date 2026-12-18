const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync('virtual-building-diagnostics.js','utf8'),ctx);const {labels,cases,clean,grade,advance}=ctx.window.MB_BUILDING_DIAG;for(const [k,v] of Object.entries(labels)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}assert.equal(new Set(cases.map(c=>c.id)).size,5);assert.equal(cases.find(c=>c.id===4).power,0);assert.equal(cases.find(c=>c.id===3).power,24);assert.equal(cases.find(c=>c.id===1).water,0);let s=clean(null);assert.equal(advance(s).index,0);for(const c of cases){assert.equal(cases[s.index].id,c.id);s=grade(s,c.id);assert.equal(s.score,s.index+1);assert.equal(grade(s,c.id).score,s.score);s=advance(s)}assert.equal(s.index,0);assert.equal(s.score,0);s=grade(s,0);assert.equal(s.score,0);assert.equal(clean({index:99}).index,0);console.log('Virtual Building: five cases, persistent progress validation, first-attempt scoring and twelve locales OK');

vm.runInContext(fs.readFileSync('virtual-building-ddc.js','utf8'),ctx);const ddc=ctx.window.MB_DDC_LAB;for(const [k,v] of Object.entries(ddc.labels)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}const checks=[[{"power":true,"ai":5,"ao":6,"di":true,"fault":false},"DC","AO","0V",6],[{"power":true,"ai":5,"ao":6,"di":true,"fault":false},"DC","0V","AO",-6],[{"power":true,"ai":5,"ao":6,"di":true,"fault":false},"AC","R","C",24],[{"power":true,"ai":5,"ao":6,"di":true,"fault":false},"AC","AO","0V",null],[{"power":true,"ai":5,"ao":6,"di":true,"fault":false},"DC","R","0V",null],[{"power":true,"ai":5,"ao":6,"di":true,"fault":true},"DC","ACT","0V",null],[{"power":false,"ai":5,"ao":6,"di":true,"fault":false},"DC","+24V","0V",0],[{"power":true,"ai":5,"ao":6,"di":false,"fault":false},"DC","DO","0V",0]];for(const [state,mode,red,black,expected] of checks)assert.equal(ddc.measure(state,mode,red,black),expected);assert.equal(ddc.model({...ddc.initial,fault:true}).feedback,0);assert.equal(ddc.model(ddc.initial).feedback,60);console.log('DDC model: polarity, isolated AC/DC, open output, digital output, power and 12 locales OK');

vm.runInContext(fs.readFileSync('virtual-building-wiring.js','utf8'),ctx);const wire=ctx.window.MB_WIRING_LAB;for(const [k,v] of Object.entries(wire.labels)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}assert.equal(wire.cases.length,4);for(const c of wire.cases){const good=c.links.map(p=>wire.key(...p));assert.ok(wire.evaluate(c,good).ok,c.id);assert.ok(!wire.evaluate(c,[]).ok);assert.ok(!wire.evaluate(c,good.slice(1)).ok);assert.equal(wire.simulate(c,good.slice(1),26,true),null);assert.ok(wire.simulate(c,good,26,true));assert.ok(!wire.evaluate(c,[...good,wire.key(c.links[0][0],c.links[1][1])]).ok);assert.equal(wire.clean(c,[...good,good[0],'bad|port']).length,good.length)}const a=wire.cases[1],f=wire.cases[2],e=wire.cases[3];const links=c=>c.links.map(p=>wire.key(...p));assert.equal(wire.simulate(a,links(a),26,true).VA,'100%');assert.equal(wire.simulate(a,links(a),22,true).VA,'0%');assert.equal(wire.simulate(f,links(f),20,true).FCU,0);assert.equal(wire.simulate(f,links(f),26,true).FCU,1);assert.equal(wire.simulate(e,links(e),26,false).DI,0);console.log('Wiring lab: four exercises, twelve locales, validation, simulation and invalid state handling OK');

assert.ok(wire.evaluate(wire.cases[0],[wire.key('TR.AC1','DDC.P2'),wire.key('TR.AC2','DDC.P1')]).ok,'Isolated AC pair has no DC polarity');

vm.runInContext(fs.readFileSync('virtual-building-commission.js','utf8'),ctx);
const cc=ctx.window.MB_COMMISSIONING;
for(const [k,v] of Object.entries(cc.L)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}
for(const f of cc.faults){let s=cc.blank();assert.equal(cc.advance(s,f).stage,0);s.wire=[...cc.ends];s=cc.advance(s,f);assert.equal(s.stage,1);assert.equal(cc.advance(s,f).stage,1);s.setpoint=22;s=cc.advance(s,f);assert.equal(s.stage,2);s.read=[...cc.required];s=cc.advance(s,f);assert.equal(s.stage,3);assert.equal(cc.advance(s,f,'bad').stage,3);assert.equal(cc.advance(s,f,f).stage,3);assert.equal(cc.advance(s,f,f,f==="open"?"power":"open").stage,3);s=cc.advance(s,f,f,f);assert.equal(s.stage,4);assert.equal(cc.advance(s,f).stage,4);assert.equal(ddc.model(cc.model(f,4,20,22)).feedback,0);assert.equal(ddc.model(cc.model(f,4,26,22)).feedback,100);s.checks=[20,26];s=cc.advance(s,f);assert.equal(s.stage,5);assert.equal(cc.clean(s).stage,5)}
assert.equal(cc.clean({stage:5}).stage,0);
assert.equal(ddc.measure(cc.model('power',2,26,22),'AC','R','C'),0);
assert.equal(ddc.measure(cc.model('open',2,26,22),'DC','ACT','0V'),null);
assert.equal(ddc.measure(cc.model('normal',2,26,22),'DC','ACT','0V'),10);
console.log('Commissioning: 3 tickets, 5 gates, persistence, fault model and 12 locales OK');

vm.runInContext(fs.readFileSync('virtual-building-systems.js','utf8'),ctx);
const sys=ctx.window.MB_BUILDING_SYSTEMS;
assert.equal(sys.cases.length,7);
for(const [k,v] of Object.entries(sys.L)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}
const ids=new Set(sys.nodes.map(n=>n.id));assert.equal(ids.size,sys.nodes.length);
for(const n of sys.nodes)for(const d of n.deps)assert.ok(ids.has(d),n.id+' dependency '+d);
assert.ok(sys.nodes.some(n=>n.discipline==='electrical'&&n.planned));
for(const c of sys.cases){
  let s=sys.blank();const bad=sys.model(c.id);assert.equal(bad.feedback,0);
  assert.equal(sys.act(c.id,s,'diagnose',c.fault).diagnosed,false);
  assert.equal(sys.act(c.id,s,'verify',100).checks.length,0);
  for(const k of sys.points)s=sys.act(c.id,s,'read',k);
  s=sys.act(c.id,s,'diagnose','wrong');assert.equal(s.attempts,1);
  s=sys.act(c.id,s,'diagnose',c.fault);assert.ok(s.diagnosed);
  s=sys.act(c.id,s,'repair','wrong');assert.equal(s.repaired,false);
  s=sys.act(c.id,s,'repair',c.fault);assert.ok(s.repaired);
  s=sys.act(c.id,s,'verify',0);s=sys.act(c.id,s,'verify',100);
  assert.equal(s.checks.length,2);assert.equal(sys.clean(s).checks.length,2);
  assert.equal(sys.model(c.id,true,100,{power:false}).feedback,0);
  assert.equal(sys.model(c.id,true,100,{network:false}).feedback,0);
}
assert.equal(sys.clean({diagnosed:true,repaired:true,checks:[0,100]}).checks.length,0);
console.log('Building systems: 7 tickets, 12 locales, dependency registry, guarded progression and power/network interruptions OK');

vm.runInContext(fs.readFileSync('virtual-building-electrical.js','utf8'),ctx);
const electrical=ctx.window.MB_ELECTRICAL_LAB;
assert.equal(electrical.cases.length,4);
for(const [k,v] of Object.entries(electrical.L)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}
for(const c of electrical.cases){
 let s=electrical.clean(null);
 assert.equal(electrical.model(c.id).light,false);
 assert.equal(electrical.model(c.id).current,0);
 assert.equal(electrical.act(c.id,s,'diagnose',c.cause).diagnosed,false);
 assert.equal(electrical.act(c.id,s,'verify').verified,false);
 s=electrical.act(c.id,s,'inspect');
 assert.equal(electrical.act(c.id,s,'diagnose','wrong').diagnosed,false);
 s=electrical.act(c.id,s,'diagnose',c.cause);
 assert.ok(s.diagnosed);
 s=electrical.act(c.id,s,'verify');
 assert.ok(s.verified);
 assert.ok(electrical.clean(s).verified);
 assert.equal(electrical.model(c.id,true).current,5);
 assert.ok(electrical.model(c.id,true).light);
}
assert.equal(electrical.model('c').demandAmps,20);
assert.equal(electrical.model('c').branch,'tripped');
assert.equal(electrical.clean({verified:true}).verified,false);
console.log('Electrical lab: 4 scenarios, 12 locales, load model and guarded progression OK');

vm.runInContext(fs.readFileSync('virtual-building-systems.js','utf8'),ctx);
const ip=ctx.window.MB_INTEGRATED_POWER;
for(const [k,v] of Object.entries(ip.L)){assert.equal(v.length,12,k);assert.ok(v.every(Boolean),k)}
const normal=ip.model();assert.equal(normal.ac,24);assert.equal(normal.dc,24);assert.ok(normal.running&&normal.feedback&&!normal.alarm);
for(const k of Object.keys(ip.initial)){const m=ip.model({[k]:false});assert.equal(m.feedback,false,k);assert.equal(m.running,k==='proof',k)}
const noAC=ip.model({transformer:false});assert.equal(noAC.ac,0);assert.equal(noAC.dc,24);assert.ok(noAC.command&&noAC.alarm&&!noAC.coil);
const noDC=ip.model({dcSupply:false});assert.equal(noDC.ac,24);assert.equal(noDC.dc,0);assert.ok(!noDC.command&&!noDC.coil&&!noDC.alarm);
const motorTrip=ip.model({motorBreaker:false});assert.ok(motorTrip.coil&&motorTrip.contacts&&!motorTrip.running&&motorTrip.alarm);
const sensor=ip.model({proof:false});assert.ok(sensor.running&&!sensor.feedback&&sensor.alarm);
assert.ok(!ip.model({demand:false}).alarm);assert.ok(!ip.model({source:false}).alarm);
console.log('Integrated power and control: independent AC/DC, all eleven interruptions, proof mismatch and 12 locales OK');

// Exercise the actual riser update with mock render meshes, including remote floor demand.
{
 const source=fs.readFileSync('virtual-build-3d.js','utf8');
 const update=source.match(/^function animateTowerFlow\(now\)\{[^\n]+/m);assert.ok(update);
 const make=(mode,floor,from,to,offset=0)=>({mode,floor,from,to,offset,mesh:{enabled:false,position:{y:from},isEnabled(){return this.enabled},setEnabled(on){this.enabled=on}}});
 const flow=[make('heat',1,0,3),make('heat',2,6,3),make('heat',3,6,9),make('cool',1,0,3)];
 const state={hvacTowerFlow:flow,hvacCentralPlant:true,hvacFloorSnapshots:new Map([[2,{plantPresent:true,relayPermissive:true,zones:[{demand:'heat',fault:'normal'}]}]]),host:{dataset:{}},pump:false,sourceFault:true};
 state.activePumpFault=()=>state.pump;state.activeSourceFault=()=>state.sourceFault;
 vm.createContext(state);vm.runInContext(update[0],state);state.animateTowerFlow(1000);
 assert.equal(state.host.dataset.buildHvacTowerFlow,'2');assert.ok(flow[0].mesh.position.y>0&&flow[1].mesh.position.y<6);assert.ok(!flow[2].mesh.isEnabled()&&!flow[3].mesh.isEnabled());
 const first=flow[0].mesh.position.y;state.animateTowerFlow(1500);assert.notEqual(flow[0].mesh.position.y,first);
 state.pump=true;state.animateTowerFlow(1600);assert.equal(state.host.dataset.buildHvacTowerFlow,'0');
 state.pump=false;state.hvacFloorSnapshots.get(2).zones[0].fault='valve';state.animateTowerFlow(1700);assert.equal(state.host.dataset.buildHvacTowerFlow,'0');
 state.hvacFloorSnapshots.get(2).zones[0].fault='normal';state.hvacCentralPlant=false;state.animateTowerFlow(1800);assert.equal(state.host.dataset.buildHvacTowerFlow,'0');
 assert.match(source,/!hvacTowerFlow\.some\(p=>p\.mesh===m\)/,'Moving risers must never freeze their world matrices');
 console.log('Central risers: directional movement, pump interruption, source-fault circulation, zone faults and matrix protection OK');
}

{
 const source=fs.readFileSync('virtual-build-3d.js','utf8');
 const funcs=['estimateCostRows','summarizeCost'].map(n=>source.match(new RegExp('^function '+n+'\\([^\\n]+','m'))?.[0]);assert.ok(funcs.every(Boolean));
 const state={eqTypes:{ddc:[]},costRates:{ddc:{price:100,hours:2},bas:{price:3,hours:.25}},materialRows:()=>[['ddc','DDC',2,'ea'],['bas','BAS',10,'m'],['bas_vertical','BAS',4,'m'],['bas_reserve','BAS',12,'m'],['bas_turns','BAS',3,'turns']]};
 vm.createContext(state);vm.runInContext(funcs.join('\n'),state);let rows=state.estimateCostRows();assert.equal(rows.length,2);assert.equal(rows[1].material,36);assert.equal(rows[1].laborHours,2.5);let a=state.summarizeCost(rows,40);assert.equal(a.total,496);assert.equal(a.hours,6.5);assert.equal(state.summarizeCost(rows,null).total,null);state.costRates.bas.price=null;assert.equal(state.summarizeCost(state.estimateCostRows(),40).total,null);state.costRates.bas.price=0;assert.equal(state.summarizeCost(state.estimateCostRows(),40).total,460);
 console.log('Estimator: no double counting, material reserve only, missing vs zero rate and labor calculations OK');
}
