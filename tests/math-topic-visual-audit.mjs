import fs from "node:fs";
import vm from "node:vm";

const loader = fs.readFileSync("src/classes/class-11/content-loader.js", "utf8");
const match = loader.match(/var files=(\[[\s\S]*?\]);/);
if (!match) throw new Error("Could not read the sequential loader manifest.");
const manifest = JSON.parse(match[1]);
const mathFiles = manifest.filter((p) =>
  p.includes("/mathematics/") &&
  !p.endsWith("/README.md")
);

const chapters = [];
const DG = {};
const D3 = {};
const D3ATT = {};
const window = {
  VENU_CHAPTERS_DATA: chapters,
  VENU_DG: DG,
  VENU_D3: D3,
  VENU_D3ATT: D3ATT
};
window.window = window;

function element() {
  return {
    style: {}, dataset: {}, children: [], classList: { add(){}, remove(){}, toggle(){} },
    appendChild(child){ this.children.push(child); return child; },
    removeChild(){}, setAttribute(){}, getAttribute(){ return null; },
    addEventListener(){}, removeEventListener(){}, querySelector(){ return null; },
    querySelectorAll(){ return []; }, getBoundingClientRect(){ return {width:800,height:600}; },
    innerHTML:"", textContent:"", value:"", checked:false
  };
}
const document = {
  createElement: element,
  createElementNS: element,
  getElementById(){ return null; },
  querySelector(){ return null; },
  querySelectorAll(){ return []; },
  addEventListener(){},
  body: element(),
  head: element(),
  documentElement: element()
};
const context = vm.createContext({
  window, document, console, Math, Number, String, Array, Object, JSON, RegExp,
  Date, Map, Set, Promise, Error, TypeError, parseInt, parseFloat, isNaN,
  setTimeout(){ return 0; }, clearTimeout(){},
  requestAnimationFrame(){ return 0; },
  navigator:{userAgent:"node-audit"},
  location:{href:"https://example.invalid/"}
});

for (const path of mathFiles) {
  const source = fs.readFileSync(path, "utf8");
  try {
    vm.runInContext(source, context, { filename:path, timeout:5000 });
  } catch (error) {
    throw new Error("Mathematics module failed during registry audit: " + path + "\n" + (error.stack || error));
  }
}

const mathChapters = chapters.filter((c) => c.cls === 11 && c.subject === "maths" && c.ord >= 1 && c.ord <= 14);
if (mathChapters.length !== 14) {
  throw new Error("Expected 14 Class XI Mathematics chapters, found " + mathChapters.length);
}

// Syllabus-critical coordinate-geometry topics: triangle centres and the full circle toolkit.
const straightLines = mathChapters.find((c) => c.ord === 9);
const conics = mathChapters.find((c) => c.ord === 10);
const requiredGeometryTopics = [
  { chapter:straightLines, heading:/9\.13 Centroid, orthocentre, circumcentre and incentre/i, key:"line_triangle_centres", labels:["Euler line","एउलर रेखा"] },
  { chapter:conics, heading:/10\.20 Parametric equation of a circle/i, key:"circle_parametric", labels:["tangent","स्पर्शरेखा"] },
  { chapter:conics, heading:/10\.21 Intersection of two circles/i, key:"circle_circle_intersections", labels:["radical axis","मूलाक्ष"] }
];
for (const item of requiredGeometryTopics) {
  const section = (item.chapter.sections || []).find((s) => item.heading.test((s.h && s.h.en) || ""));
  if (!section) throw new Error("Missing syllabus-critical geometry topic: " + item.heading);
  if (section.dg !== item.key || typeof DG[item.key] !== "function") throw new Error("Missing dedicated diagram " + item.key);
  if (!section.body || !section.body.en || !section.body.hi) throw new Error("Missing bilingual explanation for " + item.key);
  for (const lang of ["en","hi"]) {
    const rendered = DG[item.key](lang);
    if (!rendered.includes("<svg")) throw new Error("Invalid SVG for " + item.key + " (" + lang + ")");
    if (!rendered.includes(item.labels[lang === "en" ? 0 : 1])) throw new Error("Missing " + lang + " label for " + item.key);
  }
}


const isTopic = (s) => /^\s*\d+(?:\.\d+)*\s+/.test((s.h && s.h.en) || "") &&
  !/\bpractice\b|challenge set|question bank|formula sheet|revision test/i.test((s.h && s.h.en) || "");

const topicRows = [];
const missingVisuals = [];
const missingBilingual = [];
const missing3d = [];
const invalidSvg = [];
const chapterSummary = [];

for (const ch of mathChapters.sort((a,b)=>a.ord-b.ord)) {
  const topics = (ch.sections || []).filter(isTopic);
  const keys = topics.map((s)=>s.dg).filter(Boolean);
  const unique = new Set(keys);
  if (unique.size !== keys.length) missingVisuals.push(ch.ord + ": duplicate 2D diagram keys across numbered topics");
  const scenes = (ch.sections || []).filter((s)=>s.d3);
  for (const s of topics) {
    const heading = (s.h && s.h.en) || "(no English heading)";
    if (!s.h || !s.h.en || !s.h.hi) missingBilingual.push(ch.ord + ": " + heading);
    if (!s.dg || typeof DG[s.dg] !== "function") missingVisuals.push(ch.ord + ": " + heading + " [dg=" + s.dg + "]");
    else {
      for (const lang of ["en","hi"]) {
        try { const svg = DG[s.dg](lang); if (typeof svg !== "string" || !svg.includes("<svg")) invalidSvg.push(ch.ord + ": " + heading + " [" + lang + "]"); }
        catch (error) { invalidSvg.push(ch.ord + ": " + heading + " [" + lang + "] " + error.message); }
      }
    }
    topicRows.push({chapter:ch.ord,heading,key:s.dg});
  }
  for (const s of scenes) {
    const model = D3[s.d3];
    const validModel = typeof model === "function" || (model && typeof model.frame === "function");
    if (!validModel) missing3d.push(ch.ord + ": " + ((s.h&&s.h.en)||"") + " [d3=" + s.d3 + "]");
    else if (model && typeof model.frame === "function") {
      try {
        const S = new Proxy({}, { get: () => () => {} });
        const params = Object.fromEntries((model.params || []).map(p => [p.k, p.val]));
        model.frame(S, 1.25, params, "en");
        model.frame(S, 1.25, params, "hi");
      } catch (error) {
        missing3d.push(ch.ord + ": " + ((s.h&&s.h.en)||"") + " [frame error: " + error.message + "]");
      }
    }
  }
  chapterSummary.push({
    chapter:ch.ord,
    sections:(ch.sections||[]).length,
    numberedTopics:topics.length,
    unique2dKeys:unique.size,
    assigned3d:scenes.length
  });
}


const calculusChapter = mathChapters.find((c) => c.ord === 12);
const statisticsChapter = mathChapters.find((c) => c.ord === 13);
const calculusTopics = (calculusChapter.sections || []).filter(isTopic);
const notationSamples = calculusTopics.flatMap(s => [s.body?.en || "", s.body?.hi || ""]).join(" ");
if (!notationSamples.includes("math-radical")) throw new Error("Class XI radical notation was not rendered with a textbook overbar.");
if (!notationSamples.includes("math-limit")) throw new Error("Class XI limit notation was not rendered with its subscript.");
if (!notationSamples.includes("math-frac")) throw new Error("Class XI algebraic fractions were not rendered in stacked form.");
const statisticsTopics = (statisticsChapter.sections || []).filter(isTopic);
if (calculusTopics.length !== 41) throw new Error("Calculus chapter must contain all 41 numbered topics; found " + calculusTopics.length);
if (statisticsTopics.length < 15) throw new Error("Statistics chapter must contain at least the 15 core numbered topics; found " + statisticsTopics.length);
const statisticsHeadings = statisticsTopics.map(s => ((s.h && s.h.en) || "").trim().toLowerCase());
if (new Set(statisticsHeadings).size !== statisticsHeadings.length) throw new Error("Statistics chapter contains duplicate numbered topic headings.");
for (const section of calculusTopics) {
  if (!section.d3) throw new Error("Calculus topic missing its matching 3D model: " + section.h.en);
  const model = D3[section.d3];
  if (!(typeof model === "function" || (model && typeof model.frame === "function"))) {
    throw new Error("Calculus topic points to an unregistered 3D model: " + section.h.en + " [d3=" + section.d3 + "]");
  }
}
for (const [chapterName, topics] of [["Calculus",calculusTopics],["Statistics",statisticsTopics]]) {
  for (const section of topics) {
    const heading = section.h.en;
    if (!section.body?.en || !section.body?.hi) throw new Error(chapterName + " topic missing bilingual body: " + heading);
    if (section.body.en.length < 500 || section.body.hi.length < 500) throw new Error(chapterName + " topic explanation is too short: " + heading);
    if (!/Worked example/i.test(section.body.en) || !/हल किया(?: हुआ)? उदाहरण/i.test(section.body.hi)) throw new Error(chapterName + " topic missing a worked example in both languages: " + heading);
  }
}
if ((statisticsChapter.examples || []).length < 8) throw new Error("Statistics needs at least 8 complete worked examples");
for (const [i,example] of statisticsChapter.examples.entries()) {
  for (const lang of ["en","hi"]) {
    if (!example.q?.[lang] || example.q[lang].length < 18) throw new Error("Statistics example " + (i+1) + " has an incomplete " + lang + " question");
    if (!example.a?.[lang] || example.a[lang].length < 70) throw new Error("Statistics example " + (i+1) + " has an incomplete " + lang + " worked solution");
  }
}

const incompleteExamples = [];
for (const chapter of mathChapters) {
  const examples = chapter.examples || [];
  if (!examples.length) incompleteExamples.push(chapter.ord + ": no worked examples registered");
  for (const [index,example] of examples.entries()) {
    for (const lang of ["en","hi"]) {
      const question = example.q && example.q[lang];
      const answer = example.a && example.a[lang];
      if (typeof question !== "string" || question.trim().length < 15) {
        incompleteExamples.push(chapter.ord + " example " + (index+1) + ": incomplete " + lang + " question");
      }
      if (typeof answer !== "string" || answer.trim().length < 30) {
        incompleteExamples.push(chapter.ord + " example " + (index+1) + ": incomplete " + lang + " worked solution (type=" + typeof answer + ", length=" + String(answer || "").length + ", value=" + String(answer || "").slice(0,140) + ")");
      }
    }
  }
}
if (incompleteExamples.length) throw new Error("Incomplete Mathematics worked examples: " + incompleteExamples.slice(0,40).join(" | "));

const sequenceChapter = mathChapters.find((c) => c.ord === 8);
const sequenceRequirements = ["Harmonic progression","Arithmetic–geometric progression","Miscellaneous sequence"];
for (const required of sequenceRequirements) {
  if (!(sequenceChapter.sections || []).some(s => ((s.h&&s.h.en)||"").toLowerCase().includes(required.toLowerCase()))) {
    throw new Error("Sequence & Series missing required topic: " + required);
  }
}
for (let pass=1; pass<=20; pass++) {
  for (const chapter of mathChapters) {
    for (const section of (chapter.sections||[]).filter(isTopic)) {
      if (!section.h?.en || !section.h?.hi || !section.body?.en || !section.body?.hi) throw new Error("Pass "+pass+": incomplete bilingual topic in chapter "+chapter.ord);
      if (!section.dg || typeof DG[section.dg] !== "function") throw new Error("Pass "+pass+": missing 2D diagram in chapter "+chapter.ord+": "+section.h.en);
      const svgEn=DG[section.dg]("en");
      const svgHi=DG[section.dg]("hi");
      if (!svgEn.includes("<svg") || !svgHi.includes("<svg")) throw new Error("Pass "+pass+": invalid bilingual SVG: "+section.h.en);
      if (section.d3) {
        const model=D3[section.d3];
        if (!(typeof model==="function" || typeof model?.frame==="function")) throw new Error("Pass "+pass+": invalid 3D model: "+section.h.en);
      }
    }
  }
}

console.log(JSON.stringify({
  repeatedContentVisualPasses:20,
  mathFilesLoaded:mathFiles.length,
  chapterCount:mathChapters.length,
  totalSections:mathChapters.reduce((n,c)=>n+(c.sections||[]).length,0),
  topicCount:topicRows.length,
  diagramRegistryKeys:Object.keys(DG).length,
  modelRegistryKeys:Object.keys(D3).length,
  chapterSummary,
  missingVisuals,
  invalidSvg,
  missingBilingual,
  missing3d
}, null, 2));

if (missingVisuals.length || invalidSvg.length || missingBilingual.length || missing3d.length) {
  process.exitCode = 1;
}
