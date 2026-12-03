import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const base = "src/classes/class-11/physics/chapter-02-motion-straight-line/";
const keys = [
 "referenceFrame","distanceDisplacement","averageSpeed","instantVelocity","acceleration",
 "uniformMotion","positionTime","velocityTime","kinematicEquations","variableAcceleration",
 "freeFall","relativeMotion","averageCases","slopeArea","derivation","verticalHeight",
 "relativeCases","piecewise","stopping","commonErrors","accelerationTime","particleModel","positionCoordinates","speedVelocity","retardation","accelerationArea","olympiadKinematics","calculusMotion"
];
const sandbox = { window: { VENU_DG: {}, VENU_D3: {} } };
vm.runInNewContext(fs.readFileSync(base+"topic-visuals.js","utf8"), sandbox, {filename:"topic-visuals.js"});
const registered = Array.from(sandbox.window.VENU_MOTION_TOPIC_VISUALS);
assert.equal(sandbox.window.VENU_D3.c2_referenceFrame.objectPicker, true, "Reference-frame visual must keep manual vehicle selector");
assert.equal(sandbox.window.VENU_D3.c2_referenceFrame.roadScene, true, "Reference-frame visual must keep roadside scene");
assert.equal(sandbox.window.VENU_D3.c2_freeFall.houseScene, true, "Free-fall visual must keep house scene");
for (const key of keys) {
  assert.ok(registered.includes(key), "Missing registered topic "+key);
  const draw2d = sandbox.window.VENU_DG["c2_"+key];
  assert.equal(typeof draw2d, "function", "Missing 2D diagram "+key);
  assert.match(draw2d("en"), /<svg[\s>]/, "2D diagram did not render "+key);
  assert.match(draw2d("hi"), /<svg[\s>]/, "Hindi 2D diagram did not render "+key);
  assert.notEqual(draw2d("en"), draw2d("hi"), "Bilingual SVG labels missing for "+key);
  const model = sandbox.window.VENU_D3["c2_"+key];
  assert.ok(model && typeof model.frame === "function", "Missing 3D model "+key);
  const params = Object.fromEntries((model.params||[]).map(x=>[x.k,x.val]));
  const noop = ()=>{};
  const S = {grid:noop,axes:noop,line:noop,ball:noop,arrow:noop,text:noop,hud:noop,path:noop,box:noop};
  model.frame(S, 1.25, params, "en");
  model.frame(S, 1.25, params, "hi");
}
const topicFiles = [
 "01-reference-frame.js","02-distance-displacement.js","03-average-speed-velocity.js",
 "04-instantaneous-velocity.js","05-acceleration.js","06-uniform-motion.js",
 "07-position-time-graphs.js","08-velocity-time-graphs.js","09-equations-uniform-acceleration.js",
 "10-variable-acceleration.js","11-free-fall-vertical-throw.js","12-relative-motion.js",
 "13a-acceleration-time-graph.js","13-average-speed-cases.js","14-slope-and-area-graphs.js",
 "15-derivation-kinematic-equations.js","16-vertical-motion-from-height.js",
 "17-relative-motion-cases.js","18-piecewise-motion.js","19-stopping-distance-reaction.js",
 "20-common-errors-strategy.js","22-master-plan-extension.js","23-particle-position-one-dimensional-motion.js","24-speed-velocity-acceleration-details.js","25-acceleration-area-and-initial-velocity.js","26-olympiad-kinematics-problems.js"
];
const loader = fs.readFileSync("src/classes/class-11/content-loader.js","utf8");
for (const file of topicFiles) {
  const full = base+"topics/"+file;
  assert.ok(fs.existsSync(full), "Missing topic content file "+file);
  assert.ok(loader.includes(full), "Topic is not loaded by content-loader: "+file);
  assert.ok(fs.readFileSync(full,"utf8").includes("ch.sections.push"),"Topic has no chapter section: "+file);
}
const examplePath = base+"examples/21-example-21.js";
const formulaPath = base+"formulas/09-formula-9.js";
assert.ok(fs.existsSync(examplePath) && loader.includes(examplePath),"Missing loaded worked example for section 2.13");
assert.ok(fs.existsSync(formulaPath) && loader.includes(formulaPath),"Missing loaded formula for section 2.13");
const exercise = fs.readFileSync(base+"exercises/01-practice-exercise.js","utf8");
assert.ok(exercise.includes("displacement=60 m"),"Velocity-time graph answer key must use 60 m");
assert.ok(exercise.includes("displacement=44 m"),"Acceleration-time challenge answer key must use 44 m");
const topicSource = fs.readFileSync(base+"topics/13a-acceleration-time-graph.js","utf8");
assert.ok(topicSource.includes("2.13 Acceleration-time graph"));
assert.ok(topicSource.includes("Δv = ∫ a(t) dt"));
console.log("Motion topic visual audit passed: "+keys.length+" 2D/3D visual pairs and "+topicFiles.length+" loaded topic sections.");
