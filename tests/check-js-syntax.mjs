import fs from "node:fs";
import vm from "node:vm";

const loaderPath = "src/classes/class-11/content-loader.js";
const motionModules = [
  "src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/shared/model-manifest.js",
  "src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/shared/motion-kinematics.js",
  "src/visuals/engines/webgl-model-engine.js"
];
const loader = fs.readFileSync(loaderPath, "utf8");
const match = loader.match(/var files=(\[[\s\S]*?\]);/);
if (!match) throw new Error("Could not find sequential loader manifest.");
// JavaScript array literals allow trailing commas; normalise before JSON parsing.
const files = JSON.parse(match[1].replace(/,\s*\]/g, "]"));
const filesToCheck = [...files, ...motionModules];
const missing = filesToCheck.filter((p) => !fs.existsSync(p));
if (missing.length) throw new Error("Missing loader files:\n" + missing.join("\n"));

let failed = 0;
for (const filePath of filesToCheck) {
  try {
    const code = fs.readFileSync(filePath, "utf8");
    new vm.Script(code, { filename: filePath });
  } catch (err) {
    failed += 1;
    process.stderr.write("\nSyntax error in " + filePath + "\n");
    process.stderr.write((err && (err.stack || err.message)) ? String(err.stack || err.message) + "\n" : "vm.Script syntax check failed\n");
  }
}
if (failed) process.exit(1);
console.log("Syntax check passed for " + files.length + " active loader modules and " + motionModules.length + " motion 3D modules.");
