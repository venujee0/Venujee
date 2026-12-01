import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const loader=fs.readFileSync('src/classes/class-11/content-loader.js','utf8');
const manifest=[...loader.matchAll(/^\s*"([^"]+)",?\s*$/gm)].map(x=>x[1]);
const specs=[
 ['src/classes/class-11/physics/chapter-01-units-dimensions/','physics-units-dimensions',41],
 ['src/classes/class-11/physics/chapter-02-motion-straight-line/','physics-motion-straight-line',22],
 ['src/classes/class-11/physics/chapter-03-motion-in-a-plane/','physics-motion-in-a-plane',22]
];
const window={VENU_CHAPTERS_DATA:[],VENU_DG:{},VENU_D3:{},VENU_D3ATT:{},VENU_PHOTOS:{},VENU_RUNTIME:{esc:s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}};
const c={window,Math,Number,String,Array,Object,JSON,console};vm.createContext(c);
const run=p=>vm.runInContext(fs.readFileSync(p,'utf8'),c,{filename:p});
for(const [root] of specs){
 const wanted=manifest.filter(p=>p.startsWith(root)&&p.endsWith('.js')&&(
  p.endsWith('/index.js')||p.includes('/topics/')||p.includes('/diagrams-2d/')||p.includes('/models-3d/')||p.includes('/exercises/')||
  p.endsWith('/visuals.js')||p.endsWith('/topic-visuals.js')||p.endsWith('/deep-dive.js')||
  p.endsWith('/supplement.js')||p.endsWith('/advanced-topic-visuals.js')
 ));
 for(const p of wanted)run(p);
}
run('src/classes/class-11/physics/physics-math-typography.js');
for(const [root,id,count] of specs){
 const ch=window.VENU_CHAPTERS_DATA.find(x=>x.id===id);assert.ok(ch,'chapter loaded: '+id);assert.equal(ch.sections.length,count,id+' section count');
 let visual2d=0,visual3d=0;
 for(let pass=0;pass<10;pass++){
  const unique2d=new Set(),unique3d=new Set();
  for(const s of ch.sections){
   assert.ok(s.h?.en&&s.h?.hi,'bilingual heading: '+s.h?.en);
   assert.ok(typeof s.body?.en==='string'&&typeof s.body?.hi==='string','bilingual body: '+s.h.en);
   assert.ok(s.body.en.length>150&&s.body.hi.length>150,'substantive body: '+s.h.en);
   if(root===specs[0][0]){assert.ok(s.dg,'Chapter 1 missing 2D mapping: '+s.h.en);assert.ok(s.d3,'Chapter 1 missing 3D mapping: '+s.h.en);assert.ok(!unique2d.has(s.dg),'Chapter 1 reused 2D key: '+s.dg);assert.ok(!unique3d.has(s.d3),'Chapter 1 reused 3D key: '+s.d3);unique2d.add(s.dg);unique3d.add(s.d3);}
   if(s.dg){const draw=window.VENU_DG[s.dg];assert.equal(typeof draw,'function','2D key exists: '+s.dg);assert.match(draw('en'),/<svg/);assert.match(draw('hi'),/<svg/);if(pass===0)visual2d++;}
   if(s.d3){const model=window.VENU_D3[s.d3];assert.ok(model?.frame,'3D frame exists: '+s.d3);const p=Object.fromEntries((model.params||[]).map(x=>[x.k,x.val]));const S=new Proxy({}, {get:(_t,k)=>(...a)=>{}});model.frame(S,0,p,'en');model.frame(S,.5,p,'hi');if(pass===0)visual3d++;}
  }
  if(root===specs[0][0]){assert.equal(unique2d.size,ch.sections.length,'Chapter 1 unique 2D topic coverage');assert.equal(unique3d.size,ch.sections.length,'Chapter 1 unique 3D topic coverage');}
  }
 }
 console.log(id+': '+count+' topics; 10 bilingual passes; visual mappings '+visual2d+' 2D / '+visual3d+' 3D.');
}
console.log('Physics core ten-pass audit passed for chapters 1–3.');
