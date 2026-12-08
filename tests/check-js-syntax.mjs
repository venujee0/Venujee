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
const files = JSON.parse(match[1].replace(/,\s*\]/g, "]"));
const filesToCheck = [...new Set([...files, ...motionModules])];
const missing = filesToCheck.filter((path) => !fs.existsSync(path));
if (missing.length) throw new Error("Missing loader files:\n" + missing.join("\n"));

const failures = [];
for (const path of filesToCheck) {
  try {
    new vm.Script(fs.readFileSync(path, "utf8"), { filename: path });
  } catch (error) {
    failures.push(path + ": " + (error.stack || error.message));
  }
}
if (failures.length) {
  process.stderr.write(failures.join("\n\n") + "\n");
  process.exit(1);
}
console.log("Syntax check passed for " + filesToCheck.length + " active loader and motion modules.");
