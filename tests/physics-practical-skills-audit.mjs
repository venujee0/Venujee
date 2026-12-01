import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const root='src/classes/class-11/physics/experimental-skills/';
const window={VENU_CHAPTERS_DATA:[],VENU_DG:{},VENU_D3:{}};
const c={window,Math,Number,String,Array,Object,JSON};vm.createContext(c);
const run=p=>vm.runInContext(fs.readFileSync(p,'utf8'),c,{filename:p});
run(root+'index.js');
for(const f of fs.readdirSync(root+'topics').filter(x=>x.endsWith('.js')).sort())run(root+'topics/'+f);
run(root+'diagrams-2d/topic-diagrams.js');run(root+'models-3d/topic-models.js');run(root+'visuals.js');
const ch=window.VENU_CHAPTERS_DATA[0];assert.equal(ch.sections.length,30);
for(let pass=0;pass<10;pass++){const d=new Set(),m=new Set();for(const s of ch.sections){
 assert.ok(s.h.en&&s.h.hi);assert.ok(s.body.en.length>500&&s.body.hi.length>500);
 assert.match(s.body.en,/Worked example/);assert.match(s.body.hi,/हल किया(?: हुआ)? उदाहरण/);
 assert.match(s.body.en,/Question steps|Procedure|Question-solving steps/);
 assert.ok(s.dg&&window.VENU_DG[s.dg]);assert.ok(s.d3&&window.VENU_D3[s.d3]?.frame);
 assert.ok(!d.has(s.dg)&&!m.has(s.d3));d.add(s.dg);m.add(s.d3);
 assert.match(window.VENU_DG[s.dg]('en'),/<svg/);assert.match(window.VENU_DG[s.dg]('hi'),/<svg/);
 const model=window.VENU_D3[s.d3],S=new Proxy({}, {get:(_t,k)=>(...a)=>{}});model.frame(S,1,{},'en');model.frame(S,1,{},'hi');
 }assert.equal(d.size,30);assert.equal(m.size,30);}
console.log('Practical Physics audit passed: 10 passes over 30 bilingual practical modules, 30 unique 2D SVGs and 30 3D frames.');
