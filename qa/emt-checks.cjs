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
