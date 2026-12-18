// Run with node qa/calculator-checks.cjs. Uses shipped calculator functions and input parser.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const html = fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const lang = html;
const normalize = lang.slice(lang.indexOf('function normalizeNumber')).split('\n}')[0]+'\n}';
const helpers = html.slice(html.indexOf('const {sin,cos'),html.indexOf('const angles='));
const core = html.slice(html.indexOf('function measure()'),html.indexOf('function reference(')>0?html.indexOf('function reference('):html.indexOf('function payroll()'));
const payroll = html.slice(html.indexOf('function payroll()')).split('\nfunction ')[0];
const ctx=vm.createContext({});
vm.runInContext(`let j,inputs,rows,guide,note,drawing,key='test',db={};const arr=s=>s.split(';'),$=id=>({value:'1/16'}); `+normalize+helpers+core+(core.includes('function payroll()')?'':payroll),ctx);
let checks=0;
function run(fn,index,fields={}){
 ctx.fixture=Object.fromEntries(Object.entries(fields).map(([i,v])=>['f'+i,String(v)]));
 return vm.runInContext(`j=${index};db.test=fixture;rows=[];inputs=[];guide=note=drawing='';${fn}();Object.fromEntries(rows.map(([k,v])=>[k.split('|')[0],v]))`,ctx);
}
function value(fn,i,fields,key,target,eps=.00002){
 const actual=run(fn,i,fields)[key];
 if(typeof target==='string')assert.equal(actual,target);else assert.ok(Math.abs(parseFloat(actual.replace('$',''))-target)<=eps,fn+' '+i+' '+key+' '+actual+' vs '+target);
 checks++;
}
function invalid(fn,i,fields){assert.throws(()=>run(fn,i,fields));checks++}
value('measure',0,{},'Metric',403.225);
value('measure',1,{},'Metric',1317.625);
value('measure',2,{0:1,1:2},'Metric',1000);
value('measure',3,{},'Clear gap','15 3/16″ · 15.16667″');
value('measure',4,{},'Pitch','24″ · 24″');
value('measure',5,{},'Metric',381);
value('measure',6,{},'Angle',36.869898);
value('measure',7,{},'Metric',228.6);
value('measure',8,{},'Stock pieces',1);
invalid('measure',0,{1:0,2:3});invalid('measure',3,{1:0});
value('electric',0,{},'Power',48);
value('electric',1,{3:5},'Drop',.6);
value('electric',2,{0:20,2:'15 20 30 40 55',3:1,4:'15 20 30 40 55'},'Ampacity candidate only','AWG 12');
value('electric',3,{0:36},'Solid diameter',.127);
value('electric',4,{0:100,1:10,2:2},'Limit',31);
value('electric',5,{1:8},'Remaining',4);
value('electric',6,{},'Real power',48);
value('electric',7,{2:.5},'Real power',24);
value('electric',8,{0:600,1:10,2:.8},'Real power',8313.84388);
value('electric',9,{0:'10 20'},'Equivalent',30);
value('electric',10,{0:'60 30'},'Equivalent',20);
value('electric',11,{},'Current',9.375);
value('electric',12,{},'Feet',45.33333);
invalid('electric',1,{3:10000});invalid('electric',2,{});invalid('electric',5,{0:1,1:1});
for(const i of [0,1,2,3,8,9,10])value('bas',i,{},'Command',50);
value('bas',4,{},'Load',23);value('bas',5,{},'Load',18);
value('bas',6,{},'Resistance',10000);value('bas',6,{1:1,2:680},'Temperature',100);
value('bas',7,{0:32,1:1},'Celsius',0);
value('bas',11,{0:1,1:10,2:10,3:1},'Flow',100/144*60/.3048);
value('bas',12,{0:1,1:1},'Pa (Па)',1000);
invalid('bas',7,{0:-1,1:2});invalid('bas',0,{1:11});
value('payroll',0,{0:2200,1:600},'Paid hours',7.5);
for(const i of [1,2,3])value('payroll',i,{0:'10 10 10 10 10 6 0',1:'10 10 10 10 10 0 0'},'OT hours',22);
value('payroll',2,{},'Gross',2000);
value('payroll',2,{},'CPP / CPP2',110.99);
value('payroll',2,{},'EI',32.60);
value('payroll',4,{},'After benefits',1650);
value('payroll',5,{},'Due',37);
for(const i of [6,7])value('payroll',i,{0:1560},'Period 1 left',0);
invalid('payroll',0,{0:1260});invalid('payroll',1,{0:'25 0 0 0 0 0 0'});
value('electric',0,{0:1,1:0,2:12},'Current',0);
value('electric',1,{1:0,3:3},'Drop',0);
value('electric',7,{2:0},'Real power',0);
value('electric',10,{0:'5 0 5'},'Equivalent',0);
value('bas',4,{1:'0 0'},'Load',0);
value('bas',11,{2:0},'Flow',0);
value('bas',1,{0:1,1:25,4:1},'Signal',8);
value('bas',2,{1:4,4:1},'Command',100);
value('measure',0,{0:'-1 1/2',1:'1/4'},'Metric',-31.75);
value('measure',1,{0:0,1:'11 63/64',2:0,3:0},'Feet & inches','1′ 0″');
invalid('electric',5,{1:'2.5'});invalid('bas',6,{1:1,2:0});
const capped=run('payroll',2,{2:60,11:85000,12:4230.45,13:1123.07,15:70000});
assert.equal(capped['CPP / CPP2'],'$0.00');assert.equal(capped.EI,'$0.00');
// 4800 biweekly gross with YTD contributions at both caps, AB annual taxable 124800.
// CRA T4127 Option 1 K5P applies here because TD1AB is intentionally elevated.
const credits=(70000+3519.45+1123.07)*.08;
const abDue=((124800*.1-1224)-credits-(credits-4896)*.25)/26;
assert.equal(capped['Alberta tax'],'$'+abDue.toFixed(2));
checks+=3;

// Independent physical / boundary cases.
value('electric',2,{0:110,1:'2 0 -1 -2 -3',2:'95 125 145 165 195',3:1,4:'95 125 145 165 195'},'Ampacity candidate only','AWG 0');
value('electric',2,{0:130,1:'0 -1 -2 -3',2:'125 145 165 195',3:1,4:'125 145 165 195'},'Ampacity candidate only','AWG 00');
invalid('electric',2,{0:20,1:'12 12',2:'20 25',3:1,4:'20 25'});
value('electric',8,{0:208,1:10,2:.8},'Real power',Math.sqrt(3)*208*10*.8);
value('electric',1,{0:120,1:10,2:30,3:5,4:0,5:0},'Drop',3);
value('electric',1,{0:208,1:10,2:30,3:5,4:1,5:0},'Drop',Math.sqrt(3)*10*30*5/1000);
value('bas',6,{0:1,1:0,2:25,3:3950,4:10000},'Resistance',10000);
value('bas',6,{0:1,1:1,2:10000,3:3950,4:10000},'Temperature',25);
invalid('bas',6,{0:1,1:0,2:-274,3:3950,4:10000});
invalid('bas',6,{0:1,1:1,2:0,3:3950,4:10000});
value('payroll',1,{0:'10 10 10 10 10 6 0',1:'10 10 10 10 10 0 0',2:25},'Gross',2925);

// Independent acceptance vectors from docs/qa-calculator-vectors.md.
value('measure',2,{0:25.4,1:0},'Length','1″ · 1″');
value('measure',2,{0:304.8,1:0},'Length','12″ · 12″');
value('measure',2,{0:2,1:4},'Length','24″ · 24″');
value('measure',0,{0:'12 3/8',1:'1/2'},'Length','12 7/8″ · 12.875″');
value('measure',0,{0:0.99,1:0},'Feet & inches','0′ 1″');
value('measure',0,{0:-0.01,1:0},'Feet & inches','0′ 0″');
value('measure',0,{0:11.99,1:0},'Feet & inches','1′ 0″');
value('measure',5,{0:3,1:4},'Length','5″ · 5″');
console.log(checks+' numeric and invalid-input checks passed across 43 non-EMT calculators.');
