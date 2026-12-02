import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";

const root = process.cwd();
const counts = [84, 102, 78, 108, 120, 80, 48, 121, 109];
const context = { window: { VENU_CHAPTERS_DATA: [], VENU_DG: {}, VENU_D3: {} } };
context.window.window = context.window;
vm.createContext(context);

const paths = [
  "src/classes/class-11/chemistry/master-850/engine.js",
  ...counts.map((_, i) => "src/classes/class-11/chemistry/master-850/chapter-" + String(i + 1).padStart(2, "0") + ".js")
];
for (const path of paths) vm.runInContext(fs.readFileSync(path, "utf8"), context, { filename: path });

const w = context.window;
const chapters = w.VENU_CHAPTERS_DATA.filter((c) => c.subject === "chemistry" && c.cls === 11);
assert.equal(chapters.length, 9, "exactly nine active Class XI Chemistry chapters must load");
assert.equal(w.VENU_CHEMISTRY_TOPIC_AUDIT.total, 850, "master audit must total 850");
assert.equal(w.VENU_CHEMISTRY_TOPIC_AUDIT.complete, true, "master audit must be complete");
assert.equal(w.VENU_CHEMISTRY_DUPLICATE_AUDIT.uniqueTopicTitles, 850, "all topic titles must be unique");

let total = 0;
const allIds = new Set();
const allTitles = new Set();
const allD2 = new Set();
const allD3 = new Set();
const shapesByChapter = [];
chapters.sort((a,b) => a.ord - b.ord).forEach((chapter, i) => {
  assert.equal(chapter.ord, i + 1);
  assert.equal(chapter.sections.length, counts[i], "wrong topic count in chapter " + (i + 1));
  assert.ok(chapter.formulas.length >= 2, "formula page missing in chapter " + (i + 1));
  assert.ok(chapter.examples.length >= 2, "worked examples missing in chapter " + (i + 1));
  const distinct2D = new Set();
  const distinct3D = new Set();
  for (const section of chapter.sections) {
    total++;
    assert.ok(section.topicId && !allIds.has(section.topicId), "duplicate or missing topic id");
    allIds.add(section.topicId);
    assert.ok(section.h?.en && section.h?.hi, "bilingual topic heading missing");
    const titleKey = section.h.en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    assert.ok(!allTitles.has(chapter.ord + ":" + titleKey), "duplicate title in chapter " + chapter.ord);
    allTitles.add(chapter.ord + ":" + titleKey);
    assert.ok(section.body?.en?.length > 500 && section.body?.hi?.length > 500, "topic note is too shallow or missing a language");
    assert.ok(section.dg && w.VENU_DG[section.dg], "topic-specific 2D diagram missing");
    assert.ok(section.d3 && w.VENU_D3[section.d3]?.frame, "topic-specific 3D model missing");
    assert.ok(!allD2.has(section.dg), "2D diagram key reused");
    assert.ok(!allD3.has(section.d3), "3D model key reused");
    allD2.add(section.dg);
    allD3.add(section.d3);
    const svg = w.VENU_DG[section.dg]("en");
    assert.ok(svg.includes("<svg") && svg.includes("</svg>"), "invalid 2D SVG for " + section.topicId);
    let shape = svg;
    while (shape.includes("<text")) { const a = shape.indexOf("<text"), b = shape.indexOf("</text>", a); if (b < 0) break; shape = shape.slice(0, a) + shape.slice(b + 7); }
    distinct2D.add(shape.slice(shape.indexOf(">") + 1, shape.lastIndexOf("</svg>")));
    const operations = [];
    const scene = new Proxy({}, { get: (_target, key) => (...args) => { if (key !== "hud" && key !== "text") operations.push([key, ...args]); } });
    w.VENU_D3[section.d3].frame(scene, 0.75, {}, "en");
    w.VENU_D3[section.d3].frame(scene, 0.75, {}, "hi");
    distinct3D.add(JSON.stringify(operations));
  }
  assert.equal(distinct2D.size, chapter.sections.length, "chapter " + chapter.ord + " must give every topic its own distinct 2D geometry");
  assert.equal(distinct3D.size, chapter.sections.length, "chapter " + chapter.ord + " must give every topic its own distinct 3D geometry");
  shapesByChapter.push({chapter:chapter.ord,distinct2D:distinct2D.size,distinct3D:distinct3D.size});
});
assert.equal(total, 850);
assert.equal(allD2.size, 850);
assert.equal(allD3.size, 850);

const loader = fs.readFileSync("src/classes/class-11/content-loader.js", "utf8");
const match = loader.match(/var files=(\[[\s\S]*?\]);/);
assert.ok(match, "content loader manifest not found");
const manifest = JSON.parse(match[1].replace(/,\s*\]/g, "]"));
const chemistry = manifest.filter((p) => p.includes("/chemistry/"));
assert.equal(chemistry.length, 10, "only the new engine and nine chapter files may be active");
assert.ok(chemistry.every((p) => p.includes("/chemistry/master-850/")), "legacy Chemistry topic packs are still active");
console.log("Chemistry master audit passed: 850 unique bilingual topics, 850 unique 2D keys, 850 unique 3D keys, one distinct 2D/3D geometry per topic, exact counts, formulas and examples. " + JSON.stringify(shapesByChapter));
