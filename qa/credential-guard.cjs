// Narrow, offline guard for accidentally committed high-risk credentials.
// This supplements, not replaces, GitHub Secret Protection.
'use strict';
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict');
const patterns=[
  ['Supabase secret key',/\bsb_secret_[A-Za-z0-9_-]{15,}/],
  ['GitHub access token',/\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\b/],
  ['Private key',/-----BEGIN (?:RSA |EC |DSA |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/],
  ['Stripe live secret',/\b(?:sk_live|rk_live)_[A-Za-z0-9]{16,}/],
  ['AWS access key ID',/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/]
];
function findings(s){
 const found=patterns.filter(([,p])=>p.test(s)).map(([name])=>name);
 for(const m of s.matchAll(/\beyJ[A-Za-z0-9_-]+\.(eyJ[A-Za-z0-9_-]+)\.[A-Za-z0-9_-]+\b/g)){
   try {if(JSON.parse(Buffer.from(m[1],'base64url').toString('utf8')).role==='service_role')found.push('Supabase service-role JWT');} catch {}
 }
 return [...new Set(found)];
}
assert.equal(findings('sb_'+'secret_'+'a'.repeat(24)).length,1);
assert.equal(findings('gh'+'p_'+'a'.repeat(40)).length,1);
assert.equal(findings('sb_'+'publishable_'+'a'.repeat(24)).length,0);
const jwt=role=>['eyJhbGciOiJIUzI1NiJ9',Buffer.from(JSON.stringify({role})).toString('base64url'),'testSignature'].join('.');
assert.equal(findings(jwt('service_role')).length,1);
assert.equal(findings(jwt('anon')).length,0);
let count=0, failures=0;
for(const path of cp.execFileSync('git',['ls-files','-z'],{encoding:'utf8',maxBuffer:20*1024*1024}).split('\0').filter(Boolean)){
 if(!fs.existsSync(path)||!fs.lstatSync(path).isFile())continue;
 const data=fs.readFileSync(path);
 if(data.includes(0))continue;
 count++;
 for(const type of findings(data.toString('utf8'))){
   // Never print the matching credential.
   console.error(JSON.stringify({path,type}));failures++;
 }
}
console.log('Credential guard scanned '+count+' tracked text files; '+failures+' findings.');
if(failures)process.exitCode=1;
