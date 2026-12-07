'use strict';
const assert=require('node:assert/strict');
const generator=require('../src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/test-generator.js');
const realEasy=require('../src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/easy.js');
const realMedium=require('../src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/medium.js');
const realHard=require('../src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/hard.js');
const realKeys=require('../src/features/mock-tests/class-11/mathematics/chapter-01-sets-relations/answer-keys.js');
function q(id,difficulty){return{id,difficulty,question:{en:'Question '+id,hi:'प्रश्न '+id},options:[0,1,2,3].map(n=>({en:'Option '+n,hi:'विकल्प '+n}))};}
const bank={easy:[],medium:[],hard:[]},keys={};
for(let i=0;i<30;i++){const level=i<10?'easy':i<20?'medium':'hard';const item=q('Q'+i,level);bank[level].push(item);keys[item.id]={correctOption:i%4,explanation:{en:'Verified explanation',hi:'सत्यापित व्याख्या'}};}
const selected=generator.generateTest(bank,keys,()=>0.37);
assert.equal(selected.length,20);assert.equal(new Set(selected.map(x=>x.id)).size,20);
assert.ok(selected.some(x=>x.difficulty==='easy')&&selected.some(x=>x.difficulty==='medium')&&selected.some(x=>x.difficulty==='hard'));
assert.throws(()=>generator.generateTest({easy:[],medium:[],hard:[]},{},()=>0.5),/only 0 verified questions/);
assert.throws(()=>generator.validate({easy:[q('dup','easy')],medium:[q('dup','medium')],hard:[]},{dup:{correctOption:0,explanation:{en:'x',hi:'य'}}}),/duplicate question id/);
const broken=q('bad','easy');broken.options[2].hi='';
assert.throws(()=>generator.validate({easy:[broken],medium:[],hard:[]},{bad:{correctOption:0,explanation:{en:'x',hi:'य'}}}),/missing a translation/);
const realBank={easy:realEasy,medium:realMedium,hard:realHard};
assert.equal(generator.validate(realBank,realKeys).length,499);
const realTest=generator.generateTest(realBank,realKeys,()=>0.37);
assert.equal(realTest.length,20);assert.equal(new Set(realTest.map(x=>x.id)).size,20);
console.log('Mock test generator tests passed.');
