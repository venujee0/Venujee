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
  "src/classes/class-11/chemistry/master-850/periodic-table-data.js",
  ...counts.map((_, i) => "src/classes/class-11/chemistry/master-850/chapter-" + String(i + 1).padStart(2, "0") + ".js")
];
for (const path of paths) vm.runInContext(fs.readFileSync(path, "utf8"), context, { filename: path });

const w = context.window;
const chapters = w.VENU_CHAPTERS_DATA.filter((c) => c.subject === "chemistry" && c.cls === 11);
assert.equal(chapters.length, 9, "exactly nine active Class XI Chemistry chapters must load");
assert.equal(w.VENU_CHEMISTRY_TOPIC_AUDIT.total, 850, "master audit must total 850");
assert.equal(w.VENU_PERIODIC_TABLE_DATA.length, 118, "periodic table must contain all 118 confirmed elements");
assert.equal(JSON.stringify(w.VENU_PERIODIC_TABLE_DATA.map(e => e.number)), JSON.stringify(Array.from({length:118}, (_,i)=>i+1)), "periodic table atomic numbers must be complete and ordered");
assert.equal(new Set(w.VENU_PERIODIC_TABLE_DATA.map(e => e.xpos + ":" + e.ypos)).size, 118, "periodic table element positions must be unique");
assert.ok(w.VENU_PERIODIC_TABLE_DATA.every(e => e.atomicMass !== null && e.atomicMass !== undefined && e.xpos >= 1 && e.xpos <= 18 && e.ypos >= 1 && e.ypos <= 10), "periodic table mass or placement data is incomplete");
assert.ok(w.VENU_PERIODIC_TABLE_DATA.every(e => e.symbol && e.name && e.group && e.period && e.configuration), "periodic table element details are incomplete");
assert.ok(w.VENU_PERIODIC_TABLE_DATA.every(e => ["atomicMass","atomicRadiusPm","atomicRadiusMethod","electronDetachmentEnergy","firstIonizationEnergy","meltingPointK","boilingPointK","density","densityUnit","densityGcm3","molarHeat","appearance","discoveredBy","configurationConfirmed"].every(k => Object.prototype.hasOwnProperty.call(e,k))), "periodic table property fields are incomplete");
assert.ok(w.VENU_CHEMISTRY_TOPIC_AUDIT.visualTotals.timelineTopics > 0 && w.VENU_CHEMISTRY_TOPIC_AUDIT.visualTotals.timelineTopics < w.VENU_CHEMISTRY_TOPIC_AUDIT.visualTotals.threeD, "time controls should appear only on time-dependent 3D topics");
assert.equal(w.VENU_PERIODIC_TABLE_META.license, "CC BY-SA 3.0", "periodic-table source licence notice missing");
assert.equal(w.VENU_CHEMISTRY_TOPIC_AUDIT.complete, true, "master audit must be complete");
assert.equal(w.VENU_CHEMISTRY_DUPLICATE_AUDIT.uniqueTopicTitles, 850, "all topic titles must be unique");

const entropyTopic = chapters.find(ch => ch.ord === 5)?.sections.find(section =>
  /entropy and microstate interpretation/i.test(section.h.en)
);
assert.ok(entropyTopic, "Class XI Chemistry entropy/microstate topic must exist");
assert.ok(entropyTopic.body.en.includes("S = k_B ln Ω"), "Boltzmann entropy equation is missing from its own topic");
assert.ok(entropyTopic.body.hi.includes("S = k_B ln Ω"), "Boltzmann entropy equation is missing from Hindi topic content");
assert.ok(entropyTopic.body.en.includes("ΔS = k_B ln(Ω₂/Ω₁)"), "Boltzmann entropy-change equation is missing");

let total = 0, noStandaloneFormulaTopics = 0;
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
  let chapter2D = 0, chapter3D = 0, chapterPhotos = 0, chapterNoVisual = 0;
  for (const section of chapter.sections) {
    total++;
    assert.ok(section.topicId && !allIds.has(section.topicId), "duplicate or missing topic id");
    allIds.add(section.topicId);
    assert.ok(section.h?.en && section.h?.hi, "bilingual topic heading missing");
    const titleKey = section.h.en.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    assert.ok(!allTitles.has(titleKey), "duplicate topic title across Chemistry chapters: " + section.h.en);
    allTitles.add(titleKey);
    assert.ok(section.body?.en?.length > 500 && section.body?.hi?.length > 500, "topic note is too shallow or missing a language");
    if (section.body.en.includes("No single standalone equation applies to every subtopic here")) noStandaloneFormulaTopics++;
    const hindiBody = section.body.hi.replace(/<[^>]*>/g, " ");
    assert.ok(!/[\u0900-\u097F]/.test(section.body.en), "Devanagari text leaked into English body: " + section.h.en);
    assert.ok(!/\b(?:undefined|TODO|TBD)\b/i.test(section.body.en + " " + hindiBody), "placeholder token in topic body: " + section.h.en);
    assert.ok(!/<h[1-6][^>]*>\s*<\/h[1-6]>/i.test(section.body.en) && !/<h[1-6][^>]*>\s*<\/h[1-6]>/i.test(hindiBody), "empty heading in topic body: " + section.h.en);
    const englishLeak = hindiBody.match(/\b(?:along|core concept|core idea|very important|worked example|question[- ]solving steps|common mistake|common mistakes|exam depth|practical record|procedure)\b/gi);
    assert.ok(!englishLeak, "English phrase leaked into Hindi body: " + section.h.en + " [" + (englishLeak||[]).join(", ") + "]");
    const examLabelLeak = hindiBody.match(/\\b(?:Board|JEE Main|JEE Advanced|Olympiad)\\b/gi);
    assert.ok(!examLabelLeak, "English exam label leaked into Hindi body: " + section.h.en + " [" + (examLabelLeak||[]).join(", ") + "]");
    assert.ok(section.visualPlan && typeof section.visualPlan.kind === "string", "visual need classification missing");
    if (section.visualPlan.d2) {
      assert.ok(section.dg && w.VENU_DG[section.dg], "required 2D diagram missing");
      assert.ok(!allD2.has(section.dg), "2D diagram key reused");
      allD2.add(section.dg); chapter2D++;
      const rendered = w.VENU_DG[section.dg]("en");
      if (section.visualPlan.kind === "periodic-table") {
        assert.ok(rendered.includes('role="grid"') && (rendered.match(/data-pt-element=/g)||[]).length === 118, "interactive 118-element periodic table is incomplete");
      } else {
        assert.ok(rendered.includes("<svg") && rendered.includes("</svg>"), "invalid 2D visual for " + section.topicId);
      }
      assert.ok(rendered.includes(section.h.en.split(" ").slice(1,4).join(" ")) || rendered.includes('role="img"'), "2D visual missing accessible topic context");
    } else {
      assert.equal(section.dg, null, "unnecessary 2D diagram registered for " + section.topicId);
    }
    if (section.visualPlan.d3) {
      assert.ok(section.d3 && w.VENU_D3[section.d3]?.frame, "required 3D model missing");
      assert.equal(w.VENU_D3[section.d3].timeline, section.visualPlan.time, "3D timeline controls must appear only for time-dependent concepts: " + section.h.en);
      assert.ok(!allD3.has(section.d3), "3D model key reused");
      assert.ok(section.visualPlan.d2, "3D scene must have a matching 2D companion: " + section.topicId);
      allD3.add(section.d3); chapter3D++;
      const operations = [];
      const scene = new Proxy({}, { get: (_target, key) => (...args) => { if (key !== "hud" && key !== "text") operations.push([key, ...args]); } });
      w.VENU_D3[section.d3].frame(scene, 0.75, {}, "en");
      w.VENU_D3[section.d3].frame(scene, 0.75, {}, "hi");
      assert.ok(operations.length >= 2, "3D scene has no meaningful geometry for " + section.topicId);
    } else {
      assert.equal(section.d3, null, "unnecessary 3D model registered for " + section.topicId);
    }
    if (section.photo) {
      assert.ok(/^https:\/\//.test(section.photo.url) && /^https:\/\//.test(section.photo.source), "real-photo reference missing source/licence link");
      chapterPhotos++;
    }
    if (!section.dg && !section.d3 && !section.photo) chapterNoVisual++;
  }
  assert.ok(chapter2D >= 1 && chapter3D >= 1, "chapter " + chapter.ord + " has no useful visual coverage");
  assert.equal(chapter2D, chapter.sections.filter(s => s.visualPlan.d2).length);
  assert.equal(chapter3D, chapter.sections.filter(s => s.visualPlan.d3).length);
  assert.equal(chapterPhotos, chapter.sections.filter(s => s.photo).length);
  shapesByChapter.push({chapter:chapter.ord,twoD:chapter2D,threeD:chapter3D,photos:chapterPhotos,topicsWithoutVisual:chapterNoVisual});
});
assert.equal(total, 850);
assert.ok(allD2.size >= 250, "expected meaningful selective 2D coverage");
assert.ok(allD3.size >= 100, "expected meaningful selective 3D coverage");
assert.ok(shapesByChapter.reduce((n,x)=>n+x.photos,0) >= 5, "real laboratory photo references are missing");
assert.equal(allD2.size, shapesByChapter.reduce((n,x)=>n+x.twoD,0));
assert.equal(allD3.size, shapesByChapter.reduce((n,x)=>n+x.threeD,0));

const loader = fs.readFileSync("src/classes/class-11/content-loader.js", "utf8");
const match = loader.match(/var files=(\[[\s\S]*?\]);/);
assert.ok(match, "content loader manifest not found");
const manifest = JSON.parse(match[1].replace(/,\s*\]/g, "]"));
const chemistry = manifest.filter((p) => p.includes("/class-11/chemistry/"));
assert.equal(chemistry.length, 12, "engine, periodic table data, nine core chapter files and the advanced syllabus extension must be active");
assert.ok(chemistry.every((p) => p.includes("/chemistry/master-850/")), "legacy Chemistry topic packs are still active");
console.log("Chemistry master audit passed: 850 bilingual topics; selective topic-relevant 2D/3D registrations; sourced real-photo references; exact chapter counts, formulas and examples. " + JSON.stringify(shapesByChapter));
