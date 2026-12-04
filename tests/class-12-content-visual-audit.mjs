import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const window = { VENU_CHAPTERS_DATA: [], VENU_DG: {}, VENU_D3: {} };
const context = vm.createContext({ window, console, Math, Number, String, Array, Object, RegExp, Error });
const modules = [
  "src/classes/class-12/physics/content.js",
  "src/classes/class-12/chemistry/content.js",
  "src/classes/class-12/mathematics/content.js",
  "src/classes/class-12/worked-examples.js",
  "src/classes/class-12/worked-examples-extension.js",
  "src/classes/class-12/visuals.js",
  "src/classes/class-12/advanced-visual-atlas.js",
  "src/classes/class-12/reference-pack.js",
  "src/classes/class-12/teaching-coach.js",
  "src/classes/class-12/advanced-learning-layer.js"
];
for (const file of modules) vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });

const chapters = window.VENU_CHAPTERS_DATA.filter(ch => ch.cls === 12 && ["physics", "chemistry", "maths"].includes(ch.subject));
const bySubject = Object.fromEntries(["physics", "chemistry", "maths"].map(subject => [subject, chapters.filter(ch => ch.subject === subject)]));
assert.equal(bySubject.physics.length, 14, "Class 12 Physics must have 14 chapters");
assert.equal(bySubject.chemistry.length, 10, "Class 12 Chemistry must have 10 chapters");
assert.equal(bySubject.maths.length, 13, "Class 12 Mathematics must have 13 chapters");

let topics = 0, coached = 0, missing2d = [], missing3d = [], examples = 0, emptyBodies = [];
assert.equal(window.VENU_CLASS12_ADVANCED_VISUALS?.enabled, true, "Advanced Class XII visual atlas must load");
assert.ok(window.VENU_CLASS12_ADVANCED_LEARNING?.totalTopics > 500, "Advanced bilingual learning layer must cover Class XII topics");
const visualConcepts = new Set();
assert.equal(window.VENU_CLASS12_ADVANCED_VISUALS?.enabled, true, "Advanced Class XII visual atlas must load");
const visualConcepts = new Set();
for (const ch of chapters) {
  assert.ok(Array.isArray(ch.sections) && ch.sections.length, ch.id + " has no topic lessons");
  examples += (ch.examples || []).length;
  for (const [index, section] of ch.sections.entries()) {
    topics++;
    if (section.coached) coached++;
    if (!section.body?.en || section.body.en.replace(/<[^>]+>/g, " ").trim().length < 80) emptyBodies.push(ch.id + "#" + (index + 1));
    if (!section.dg || typeof window.VENU_DG[section.dg] !== "function") missing2d.push(ch.id + "#" + (index + 1));
    else {
      const rendered = window.VENU_DG[section.dg]("en");
      const concept = rendered.match(/data-concept="([^"]+)"/)?.[1];
      if (!rendered.includes("<svg") || !concept) missing2d.push(ch.id + "#" + (index + 1) + " (invalid/untagged diagram)");
      else visualConcepts.add(concept);
    }
    if (!section.advanced) emptyBodies.push(ch.id + "#" + (index + 1) + " (missing advanced bilingual layer)");
    else {
      const rendered = window.VENU_DG[section.dg]("en");
      const concept = rendered.match(/data-concept="([^"]+)"/)?.[1];
      if (!rendered.includes("<svg") || !concept) missing2d.push(ch.id + "#" + (index + 1) + " (invalid or untagged SVG)");
      else visualConcepts.add(concept);
    }
    if (!section.d3 || typeof window.VENU_D3[section.d3]?.frame !== "function") missing3d.push(ch.id + "#" + (index + 1));
  }
}
console.log("Class XII diagnostic:", JSON.stringify({topics,coached,examples,chapterExamples:chapters.map(ch=>({id:ch.id,examples:(ch.examples||[]).length,formulas:(ch.formulas||[]).length}))}));
assert.ok(topics >= 500, "Expected at least 500 Class 12 topic lessons; found " + topics);
assert.ok(coached >= topics * 0.75, "At least 75% of topics must receive subject-specific coaching; found " + coached + "/" + topics);
assert.equal(missing2d.length, 0, "Missing 2D topic diagrams: " + missing2d.slice(0, 12).join(", "));
assert.equal(missing3d.length, 0, "Missing interactive 3D topic models: " + missing3d.slice(0, 12).join(", "));
assert.ok(visualConcepts.size >= 20, "Expected at least 20 distinct Class XII concept diagram families; found " + visualConcepts.size);
assert.ok(visualConcepts.size >= 20, "Expected at least 20 concept-specific 2D diagram families; found " + visualConcepts.size);
assert.equal(emptyBodies.length, 0, "Empty topic explanations: " + emptyBodies.slice(0, 12).join(", "));
const lowExampleChapters = chapters.filter(ch => (ch.examples || []).length < 3).map(ch => ch.id + ":" + (ch.examples || []).length);
assert.equal(lowExampleChapters.length, 0, "Each Class 12 chapter must have at least three worked examples: " + lowExampleChapters.join(", "));
for (const ch of chapters) assert.ok(ch.formulas?.length >= 3, ch.id + " must have a populated formula/reference sheet");
console.log("Class 12 audit passed:", chapters.length, "chapters,", topics, "topic lessons,", Object.keys(window.VENU_DG).length, "2D diagrams,", Object.keys(window.VENU_D3).length, "3D models,", examples, "worked examples; coached", coached, "topics.");
