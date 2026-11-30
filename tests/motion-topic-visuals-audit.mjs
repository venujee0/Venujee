import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const base = "src/classes/class-11/physics/chapter-02-motion-straight-line/";
const keys = [
 "referenceFrame","distanceDisplacement","averageSpeed","instantVelocity","acceleration",
 "uniformMotion","positionTime","velocityTime","kinematicEquations","variableAcceleration",
 "freeFall","relativeMotion","averageCases","slopeArea","derivation","verticalHeight",
 "relativeCases","piecewise","stopping","commonErrors","accelerationTime"
];
const sandbox = { window: { VENU_DG: {}, VENU_D3: {} } };
vm.runInNewContext(fs.readFileSync(base+"topic-visuals.js","utf8"), sandbox, {filename:"topic-visuals.js"});
const registered = Array.from(sandbox.window.VENU_MOTION_TOPIC_VISUALS);
for (const key of keys) {
  assert.ok(registered.includes(key), "Missing registered topic "+key);
  const draw2d = sandbox.window.VENU_DG["c2_"+key];
  assert.equal(typeof draw2d, "function", "Missing 2D diagram "+key);
  assert.match(draw2d("en"), /<svg[\s>]/, "2D diagram did not render "+key);
  const model = sandbox.window.VENU_D3["c2_"+key];
  assert.ok(model && typeof model.frame === "function", "Missing 3D model "+key);
  const params = Object.fromEntries((model.params||[]).map(x=>[x.k,x.val]));
  const noop = ()=>{};
  const S = {grid:noop,axes:noop,line:noop,ball:noop,arrow:noop,text:noop,hud:noop,path:noop,box:noop};
  model.frame(S, 1.25, params, "en");
}
const topicFile = base+"topics/13a-acceleration-time-graph.js";
assert.ok(fs.existsSync(topicFile), "Missing section 2.13 content file");
const topicSource = fs.readFileSync(topicFile,"utf8");
assert.match(topicSource,/2\.13 Acceleration-time graph/);
assert.match(topicSource,/Δv = ∫ a\(t\) dt/);
console.log("Motion topic visual audit passed: "+keys.length+" topics each have a working 2D SVG and executable 3D frame.");
