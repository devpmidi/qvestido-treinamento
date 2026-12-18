const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const root=path.resolve(__dirname,'..');
let seedSQL=fs.readFileSync(root+'/supabase/02_seed.sql','utf8');
let jsonParts=[...seedSQL.matchAll(/'((?:''|[^'])*)'::jsonb/g)].map(x=>JSON.parse(x[1].replace(/''/g,"'")));
let [modules,contents]=jsonParts;
assert.equal(modules.length,6);assert.equal(contents.filter(x=>x.kind==='lesson').length,65);
assert.equal(contents.filter(x=>x.kind==='message').length,11);assert(contents.filter(x=>x.kind==='lesson').every(x=>!x.published));
assert.equal(new Set(contents.map(c=>c.id)).size,contents.length);
assert.equal(new Set(contents.map(c=>c.code)).size,contents.length);
assert(contents.every(c=>modules.some(m=>m.id===c.module_id)));
assert(contents.every(c=>!c.parent_id||contents.some(x=>x.id===c.parent_id)));
const nodes={};function n(key){return nodes[key]??=({innerHTML:'',textContent:'',value:'',dataset:{},classList:{add(){},remove(){},toggle(){}},addEventListener(){}})}
const ctx={console,structuredClone,window:{addEventListener:(t,f)=>{if(t==='hashchange')ctx.hashchange=f},scrollTo(){}},document:{querySelector:n,querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem(){}},location:{hash:''},setTimeout,clearTimeout};
ctx.window.ACADEMY_CONFIG={supabaseUrl:'',supabaseKey:''};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(root+'/site/assets/seed.js','utf8'),ctx);
assert(ctx.window.ACADEMY_SEED.entries.every(c=>c.published));
vm.runInContext(fs.readFileSync(root+'/site/assets/app.js','utf8'),ctx);
setImmediate(()=>{
 assert(n('#main').innerHTML.includes('Aprenda. Consulte.'));
 assert.equal((n('#main').innerHTML.match(/card module/g)||[]).length,6);
 // Real DOM interactions additionally covered by smoke.py.
 ctx.location.hash='#message';ctx.hashchange();assert(n('#main').innerHTML.includes('Liberação de vale-compra'));assert(!n('#main').innerHTML.includes('Repasse de estorno ao André'));
 ctx.location.hash='#admin';ctx.hashchange();assert(n('#main').innerHTML.includes('login-form'));assert(n('#main').innerHTML.includes('disabled'));
 ctx.location.hash='#lesson';ctx.hashchange();assert(n('#main').innerHTML.includes('Nenhum conteúdo publicado'));
 console.log('OK: estrutura SQL/seed, 65 rascunhos, 11 mensagens, integridade de IDs, inicialização JS e rotas públicas em DOM simulado.');
});
