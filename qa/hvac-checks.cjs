const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const context={window:{}};vm.runInNewContext(fs.readFileSync('hvac-data.js','utf8'),context);
const d=context.window.MB_HVAC;assert.equal(d.langs.length,12);assert.equal(new Set(d.langs).size,12);
assert.equal(d.topics.length,13);assert.equal(new Set(d.topics.map(t=>t.id)).size,d.topics.length);
for(const [k,v] of Object.entries(d.labels)){assert.equal(v.length,12,k);assert.ok(v.every(x=>typeof x==='string'&&x.trim()),k)}
let n=0;for(const t of d.topics){assert.equal(t.title.length,12,t.id);assert.ok(t.title.every(Boolean));assert.equal(t.en.length,4);assert.equal(t.ru.length,4);assert.ok(t.en.every(Boolean)&&t.ru.every(Boolean));assert.ok(d.photos[t.photo]);assert.ok(t.diagram.length>=3);for(const q of t.questions){assert.equal(q.length,6);assert.equal(q[2].length,4);assert.equal(q[3].length,4);assert.equal(new Set(q[2]).size,4);assert.equal(new Set(q[3]).size,4);assert.ok(Number.isInteger(q[4])&&q[4]>=0&&q[4]<4);assert.equal(q[5].length,2);assert.ok(q[0]&&q[1]&&q[5].every(Boolean));n++}}
assert.equal(n,44);console.log('HVAC bank: 13 modules, 44 keyed questions and 12 navigation locales validated. Detailed lessons currently EN/RU.');

vm.runInNewContext(fs.readFileSync('hvac-locales.js','utf8'),context);for(const [id,locales] of Object.entries(context.window.MB_HVAC_LOCALES)){const t=d.topics.find(x=>x.id===id);assert.ok(t);for(const lang of d.langs.filter(x=>!['en','ru'].includes(x))){const row=locales[lang];assert.equal(row.length,4+t.questions.length);assert.ok(row.slice(0,4).every(x=>typeof x==='string'&&x.trim()));for(const q of row.slice(4)){assert.equal(q.length,3);assert.equal(q[1].split('|').length,4);assert.ok(q.every(Boolean))}}}

// Course covers must be unique by actual file, not just the alias.
assert.equal(new Set(d.topics.map(t=>d.photos[t.photo][0])).size,d.topics.length,'Duplicate HVAC course cover');
