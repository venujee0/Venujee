import fs from "node:fs";
import vm from "node:vm";

const loader = fs.readFileSync("src/classes/class-11/content-loader.js", "utf8");
const match = loader.match(/var files=(\[[\s\S]*?\]);/);
if (!match) throw new Error("Could not read the sequential loader manifest.");
// JavaScript array literals allow trailing commas; normalise before JSON parsing.
const manifest = JSON.parse(match[1].replace(/,\s*\]/g, "]"));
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

const orderedMathFiles = [...mathFiles.filter((p) => p.endsWith("/index.js")), ...mathFiles.filter((p) => !p.endsWith("/index.js"))];

for (const path of orderedMathFiles) {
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

const allSectionRows = mathChapters.flatMap((ch) => (ch.sections || []).map((s) => ({chapter:ch.ord,heading:(s.h&&s.h.en)||"",hindi:(s.h&&s.h.hi)||"",dg:s.dg||null,d3:s.d3||null,bodyEn:(s.body&&s.body.en||"").length,bodyHi:(s.body&&s.body.hi||"").length})));
const planText = fs.readFileSync("src/classes/class-11/mathematics/MASTER-SYLLABUS-PLAN-CLASS-11.md","utf8");
const planTopics = [];
let activeChapter = 0;
for (const line of planText.split(/\r?\n/)) {
  const chapterMatch = line.match(/^###\s+(\d{2})\.\s+/);
  if (chapterMatch) { activeChapter = Number(chapterMatch[1]); continue; }
  const topicMatch = line.match(/^\d+\.\s+(.+)$/);
  if (activeChapter >= 1 && activeChapter <= 14 && topicMatch) planTopics.push({chapter:activeChapter,title:topicMatch[1]});
}
const requiredGapLessons = [
  [1,"Cartesian product preview","sets_cartesian_product_preview"],
  [1,"Nested sets and chains","sets_nested_chains"],
  [3,"Reciprocal and quotient identities","trig_reciprocal_quotient"],
  [3,"Fundamental Pythagorean identities","trig_pythagorean_identities"],
  [3,"Amplitude, period and phase shift","trig_amplitude_period_phase"],
  [8,"Inequalities involving sequences","sequence_inequality"],
  [9,"Intercepts and axis-parallel lines","line_intercepts_axis_parallel"],
  [10,"Circle through three non-collinear points","circle_three_points"],
  [10,"Position of a point relative to a circle","circle_point_position"],
  [10,"Parabola intersections and locus problems","parabola_intersections_locus"],
  [11,"Distance from coordinate axes and planes","space_distance_axes_planes"],
  [11,"Locus in three-dimensional space","space_locus_sphere"],
  [11,"Sphere: equation and basic properties","space_sphere_equation"]
];
if (planTopics.length !== 441) throw new Error("Master Plan parser must read 441 core topics; found "+planTopics.length);
for (const [chapter,title,key] of requiredGapLessons) {
  const section = (mathChapters.find(c=>c.ord===chapter).sections||[]).find(s=>(s.h&&s.h.en)===title);
  if (!section || !section.body || !section.body.en || !section.body.hi) throw new Error("Missing bilingual gap lesson: "+title);
  if (section.dg!==key || typeof DG[key]!=="function") throw new Error("Missing dedicated 2D diagram for "+title);
  for (const lang of ["en","hi"]) if (!String(DG[key](lang)).includes("<svg")) throw new Error("Invalid diagram for "+title+" ("+lang+")");
}
console.log(JSON.stringify({
  mathFilesLoaded:mathFiles.length,
  chapterCount:mathChapters.length,
  totalSections:mathChapters.reduce((n,c)=>n+(c.sections||[]).length,0),
  topicCount:topicRows.length,
  diagramRegistryKeys:Object.keys(DG).length,
  modelRegistryKeys:Object.keys(D3).length,
  chapterSummary,
  topicRows,
  allSectionRows,
  planTopics,
  missingVisuals,
  invalidSvg,
  missingBilingual,
  missing3d
}, null, 2));

if (missingVisuals.length || invalidSvg.length || missingBilingual.length || missing3d.length) {
  process.exitCode = 1;
}
