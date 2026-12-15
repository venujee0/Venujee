import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const window = { VENU_CHAPTERS_DATA: [], VENU_DG: {}, VENU_D3: {} };
const context = vm.createContext({ window, console, Math, Number, String, Array, Object, RegExp, Error });
const files = [
  "src/classes/class-11/chemistry/master-850/engine.js",
  "src/classes/class-11/chemistry/master-850/periodic-table-data.js",
  ...Array.from({length:9},(_,i)=>"src/classes/class-11/chemistry/master-850/chapter-"+String(i+1).padStart(2,"0")+".js"),
  "src/classes/class-11/chemistry/master-850/advanced-syllabus-extensions.js",
  "src/classes/class-11/physics/chapter-10-thermal-properties-of-matter/index.js",
  "src/classes/class-11/physics/chapter-11-thermodynamics/index.js",
  "src/classes/class-11/physics/chapter-12-kinetic-theory/index.js",
  "src/classes/class-11/mathematics/chapter-09-straight-lines/index.js",
  "src/classes/class-12/physics/content.js",
  "src/classes/class-12/chemistry/content.js",
  "src/classes/class-12/reference-pack.js",
  "src/classes/class-12/mathematics/content.js",
  "src/classes/class-12/worked-examples.js",
  "src/classes/class-12/worked-examples-extension.js",
  "src/classes/class-12/advanced-syllabus-gap-lessons.js",
  "src/classes/chemistry/topic-reaction-quality.js",
  "src/classes/class-12/advanced-visual-atlas.js"
];
for (const file of files) vm.runInContext(fs.readFileSync(file,"utf8"),context,{filename:file});
const chapters=window.VENU_CHAPTERS_DATA;
const chem=chapters.filter(c=>(c.cls===11||c.cls===12)&&c.subject==="chemistry"&&(/-advanced$/.test(c.id)||c.id==="chemistry-practical-organic-analysis-advanced"));
assert.equal(chem.length,12,"11 supplemental Chemistry chapters plus Practical Organic Chemistry must load");
let chemLessons=0;
for(const ch of chem){
  assert.ok(ch.sections.length>=2,ch.id+" must contain multiple bilingual lessons");
  assert.ok(ch.formulas?.length>=2,ch.id+" formula/reference sheet is missing");
  assert.ok(ch.examples?.length>=1,ch.id+" worked example is missing");
  for(const s of ch.sections){
    chemLessons++;
    assert.ok(s.h?.en&&s.h?.hi&&s.body?.en?.length>250&&s.body?.hi?.length>250,ch.id+" has an incomplete bilingual lesson");
    assert.ok(s.dg&&typeof window.VENU_DG[s.dg]==="function",ch.id+" missing 2D visual: "+s.topicId);
    assert.ok(s.d3&&typeof window.VENU_D3[s.d3]?.frame==="function",ch.id+" missing 3D model: "+s.topicId);
  }
}
const thermal=chapters.find(c=>c.id==="physics-thermal-properties");
assert.ok(thermal?.sections.some(s=>/Blackbody radiation/i.test(s.h?.en||"")),"Blackbody radiation lesson missing");
assert.ok(thermal.sections.some(s=>/Wien displacement/i.test(s.h?.en||"")),"Wien/Stefan lesson missing");
assert.ok(thermal.sections.some(s=>/Newton’s law of cooling/i.test(s.h?.en||"")),"Newton cooling lesson missing");
assert.ok(chapters.some(c=>c.id==="physics-thermodynamics"&&c.sections.some(s=>/Carnot cycle/i.test(s.h?.en||""))),"Carnot cycle lesson missing");
assert.ok(chapters.some(c=>c.id==="physics-kinetic-theory"&&c.sections.some(s=>/Specific heats of ideal gases/i.test(s.h?.en||""))),"Gas specific heat lesson missing");
const hydrocarbons=chapters.find(c=>c.id==="chemistry-hydrocarbons");
assert.ok(hydrocarbons,"Class XI Hydrocarbons chapter missing");
const hydroTitles=hydrocarbons.sections.map(s=>s.h?.en||"").join("\n");
for(const wrong of ["Radial probability distribution","Degenerate orbitals","Shell, subshell and orbital distinction","Electronic configurations of transition-metal ions","Magnetic moment from unpaired electrons","Radial nodes and angular nodes","The n plus l rule and its limitations","Paramagnetic and diamagnetic species","Hydrogen spectral series limits","Energy and wavelength of electronic transitions"]){
  assert.ok(!hydroTitles.includes(wrong),"Misplaced atomic-structure topic remains in Hydrocarbons: "+wrong);
}
for(const right of ["Acid-catalysed hydration of alkenes","Oxymercuration","Acetylide ions","Oxidative cleavage of alkynes","Allylic bromination","Terminal alkyne qualitative tests","Trimerisation of ethyne","Hydrogenation of benzene","Hydrocarbon combustion","Thermal cracking"]){
  assert.ok(hydroTitles.includes(right),"Hydrocarbons replacement topic missing: "+right);
}
for(const id of ["chemistry-solutions","chemistry-electrochemistry","chemistry-chemical-kinetics"]){
  const ch=chapters.find(c=>c.id===id);
  assert.ok(ch?.formulas?.length>=4,id+" formula sheet is missing or incomplete");
}
const practicalChem=chapters.find(c=>c.id==="chemistry-practical-organic-analysis-advanced");
assert.ok(practicalChem?.formulas?.length>=4,"Practical Organic Chemistry formula/reference sheet missing");
assert.ok(practicalChem?.examples?.length>=1,"Practical Organic Chemistry worked example missing");
assert.ok(practicalChem.sections.some(s=>s.reactionExamples?.length>=2),"Practical Chemistry topic-specific reaction panels missing");
const reactionAudit=window.VENU_CHEMISTRY_REACTION_AUDIT;
assert.ok(reactionAudit&&reactionAudit.matchedTopics>=35,"Topic-specific Chemistry reaction coverage is too small");
assert.ok(reactionAudit.reactionExamples>=55,"Chemistry reaction bank is missing distinct reaction examples");
assert.ok(reactionAudit.formulaSheets.solutions&&reactionAudit.formulaSheets.electrochemistry&&reactionAudit.formulaSheets.kinetics,"Class XII physical Chemistry formula sheets are missing");
for(const ch of chapters.filter(c=>c.subject==="chemistry")){
  for(const s of ch.sections.filter(s=>s.reactionExamples)){
    assert.ok(s.body.en.includes("Topic-specific reactions")&&s.body.hi.includes("इस विषय की विशिष्ट अभिक्रियाएँ"),ch.id+" has a one-language reaction sheet");
    assert.ok(s.reactionExamples.length>0,ch.id+" has an empty reaction sheet");
  }
}
const physics=chapters.filter(c=>c.cls===12&&c.subject==="physics");
const physicsTitles=physics.flatMap(c=>c.sections.map(s=>s.h?.en||"")).join("\n");
for(const term of ["RC circuit transients","LR circuit current","Ideal LC oscillations","Series LCR circuit","Characteristic X-rays","Continuous and characteristic X-ray"]){
  assert.ok(physicsTitles.includes(term),"Missing dedicated Physics lesson: "+term);
}
const maths=chapters.filter(c=>c.cls===12&&c.subject==="maths");
const mathsTitles=maths.flatMap(c=>c.sections.map(s=>s.h?.en||"")).join("\n");
for(const term of ["L’Hôpital rule","Intermediate value property","Equation of a plane","Distance of a point from a plane","Coplanarity of lines","Angle between two planes","Scalar triple product","Discrete random variable"]){
  assert.ok(mathsTitles.includes(term),"Missing dedicated Mathematics lesson: "+term);
}
const straight=chapters.find(c=>c.id==="maths-straight-lines");
assert.ok(straight?.sections.some(s=>/Shift of origin/i.test(s.h?.en||"")),"Class XI shift-of-origin lesson missing");
console.log("Advanced syllabus gap audit passed:",chem.length,"supplemental Chemistry chapters,",chemLessons,"paired 2D/3D Chemistry lessons, blackbody/Wien Physics lessons, six dedicated Class XII Physics additions, eight dedicated Class XII Mathematics additions, and",reactionAudit.matchedTopics,"topic-specific Chemistry reaction panels with",reactionAudit.reactionExamples,"reaction examples.");
