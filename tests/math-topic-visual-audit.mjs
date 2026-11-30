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

console.log(JSON.stringify({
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
