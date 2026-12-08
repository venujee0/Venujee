import fs from "node:fs";
import vm from "node:vm";

const chapterIds = [
  "maths-sets","maths-relations-functions","maths-trigonometric-functions",
  "maths-complex-numbers","maths-linear-inequalities","maths-permutations-combinations",
  "maths-binomial-theorem","maths-sequences-series","maths-straight-lines",
  "maths-conic-sections","maths-introduction-3d-geometry","maths-limits-derivatives",
  "maths-statistics","maths-probability"
];
const chapters = chapterIds.map(id => ({ id, sections: [] }));
const window = { VENU_CHAPTERS_DATA: chapters };
window.window = window;
const context = vm.createContext({ window, console, Math, Number, String, Array, Object, JSON, RegExp, Error });

for (const path of [
  "src/classes/class-11/mathematics/chapter-specific-advanced-banks.js",
  "src/classes/class-11/mathematics/chapter-specific-advanced-banks-extension.js",
  "src/classes/class-11/mathematics/chapter-09-straight-lines/exercises/jee-advanced-challenge.js",
  "src/classes/class-11/mathematics/chapter-10-conic-sections/exercises/jee-advanced-challenge.js",
  "src/classes/class-11/mathematics/enhanced-practice-banks.js"
]) {
  vm.runInContext(fs.readFileSync(path, "utf8"), context, { filename: path, timeout: 5000 });
}

function strip(html) {
  return String(html).replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&")
    .replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ").trim();
}
function questionsFrom(html, chapter, language) {
  const rows = [...String(html).matchAll(/<article class="practice-question"[^>]*>([\s\S]*?)<\/article>/g)];
  return rows.map((match, index) => {
    const block = match[1];
    const prompt = block.match(/<h4>[\s\S]*?<\/h4>\s*<p>([\s\S]*?)<\/p>/);
    if (!prompt) throw new Error(chapter + " " + language + " question " + (index + 1) + " has no prompt paragraph");
    if (!/<details>[\s\S]*?<\/details>/.test(block)) throw new Error(chapter + " " + language + " question " + (index + 1) + " has no collapsed hint/solution");
    const text = strip(prompt[1]);
    if (text.length < 18) throw new Error(chapter + " " + language + " question " + (index + 1) + " prompt is suspiciously short");
    return { chapter, language, prompt: text, block };
  });
}
const byChapter = {};
const all = [];
for (const chapter of chapters) {
  const sections = chapter.sections || [];
  const advanced = sections.filter(s => /Original JEE Advanced challenge set|Additional original JEE Advanced challenge set/i.test((s.h&&s.h.en)||""));
  let en = [], hi = [];
  for (const section of advanced) {
    en.push(...questionsFrom(section.body.en, chapter.id, "en"));
    hi.push(...questionsFrom(section.body.hi, chapter.id, "hi"));
  }
  if (chapter.id === "maths-straight-lines" || chapter.id === "maths-conic-sections") {
    const local = sections.filter(s => /^9\.14 |^10\.20 /.test((s.h&&s.h.en)||""));
    for (const section of local) {
      en.push(...questionsFrom(section.body.en, chapter.id, "en"));
      hi.push(...questionsFrom(section.body.hi, chapter.id, "hi"));
    }
  }
  if (en.length !== hi.length) throw new Error(chapter.id + ": English/Hindi question counts differ (" + en.length + " vs " + hi.length + ")");
  const expected = chapter.id === "maths-straight-lines" || chapter.id === "maths-conic-sections" ? 12 : 10;
  if (en.length !== expected) throw new Error(chapter.id + ": expected " + expected + " original challenge questions, found " + en.length);
  byChapter[chapter.id] = en.length;
  all.push(...en);
}
const seen = new Map();
const duplicates = [];
for (const q of all) {
  const key = q.prompt.toLocaleLowerCase("en").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  if (seen.has(key)) duplicates.push({ prompt: q.prompt, chapters: [seen.get(key), q.chapter] });
  else seen.set(key, q.chapter);
}
if (duplicates.length) throw new Error("Duplicate original challenge prompts: " + JSON.stringify(duplicates));
if (all.length !== 144) throw new Error("Expected 144 individually authored challenge questions, found " + all.length);

const drillSummary = {};
for (const chapter of chapters) {
  const section = chapter.sections.find(s => /40-question foundation and mixed concept drills/i.test((s.h&&s.h.en)||""));
  if (!section) throw new Error(chapter.id + ": missing 40-question concept-drill section");
  for (const [language,html] of [["en",section.body.en],["hi",section.body.hi]]) {
    if (!/<details class="practice-bank-collapsed">/.test(html)) throw new Error(chapter.id + ": " + language + " concept drills are not collapsed by default");
    const articles = [...html.matchAll(/<article class="practice-question" data-level="([^"]+)"/g)];
    if (articles.length !== 40) throw new Error(chapter.id + ": " + language + " concept-drill count is " + articles.length + ", expected 40");
    const counts = articles.reduce((out,m) => { out[m[1]]=(out[m[1]]||0)+1; return out; },{});
    if (counts.foundation!==20 || counts.main!==10 || counts.mixed!==10 || counts.advanced) {
      throw new Error(chapter.id + ": " + language + " drill levels are misclassified: " + JSON.stringify(counts));
    }
  }
  drillSummary[chapter.id] = { conceptDrills:40, originalAdvanced:byChapter[chapter.id] };
}
console.log(JSON.stringify({ status:"PASS", chapters:byChapter, totalOriginalQuestions:all.length, exactDuplicatePrompts:0, generatedDrills:drillSummary }, null, 2));
