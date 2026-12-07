import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const root='src/classes/class-11/physics/chapter-03-motion-in-a-plane/';
const window={VENU_CHAPTERS_DATA:[],VENU_DG:{},VENU_D3:{},VENU_D3ATT:{}};
const ctx={window,Math,Number,String,Array,Object,JSON};vm.createContext(ctx);
const run=p=>vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{filename:p});
run(root+'index.js');run(root+'topics/21-motion-in-three-dimensions.js');run(root+'topics/22-projectile-on-inclined-plane.js');
run(root+'diagrams-2d/space3d2d.js');run(root+'diagrams-2d/inclinedprojectile2d.js');run(root+'models-3d/space3d.js');run(root+'models-3d/inclined-projectile.js');run(root+'advanced-topic-visuals.js');
const ch=window.VENU_CHAPTERS_DATA[0];assert.equal(ch.sections.length,2);
for(const s of ch.sections){assert.ok(s.body.en.length>700&&s.body.hi.length>700);assert.ok(window.VENU_DG[s.dg]);assert.ok(window.VENU_D3[s.d3]?.frame);assert.match(window.VENU_DG[s.dg]('en'),/<svg/);assert.match(window.VENU_DG[s.dg]('hi'),/<svg/);const m=window.VENU_D3[s.d3],p=Object.fromEntries((m.params||[]).map(x=>[x.k,x.val]));const calls=[];const S=new Proxy({}, {get:(_t,k)=>(...a)=>calls.push([k,...a])});for(let i=0;i<10;i++){m.frame(S,i/2,p,'en');m.frame(S,i/2,p,'hi');}assert.ok(calls.length>50);}
const loader=fs.readFileSync('src/classes/class-11/content-loader.js','utf8');for(const p of ['topics/21-motion-in-three-dimensions.js','topics/22-projectile-on-inclined-plane.js','diagrams-2d/space3d2d.js','diagrams-2d/inclinedprojectile2d.js','models-3d/space3d.js','models-3d/inclined-projectile.js','advanced-topic-visuals.js'])assert.ok(loader.includes(root+p));
console.log('Motion in a Plane extension audit passed: two bilingual topics and their 2D/3D scenes; ten frame passes in both languages.');
