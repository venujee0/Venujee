import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const sandbox = { window: {} };
for (const path of [
  "src/visuals/models-3d/physics/motion-objects/shared/model-manifest.js",
  "src/visuals/models-3d/physics/motion-objects/shared/motion-kinematics.js"
]) vm.runInNewContext(fs.readFileSync(path, "utf8"), sandbox, { filename: path });

const catalog = sandbox.window.VENU_MOTION_MODELS;
const k = sandbox.window.VENU_MOTION_KINEMATICS;
assert.deepEqual(Object.keys(catalog.models).sort(), ["bike", "car", "man"]);
assert.ok(Array.isArray(catalog.models.car.wheelNodes));
assert.ok(Array.isArray(catalog.models.bike.wheelNodes));
assert.equal(catalog.models.bike.riderAsset, null);
const webglEngine = fs.readFileSync("src/visuals/engines/webgl-model-engine.js", "utf8");
assert.match(webglEngine, /wheel|tire|tyre/i, "Loaded model engine must retain automatic wheel-node detection");
assert.match(catalog.models.bike.sourceDescription, /seated rider model still needs to be connected/);
console.warn("Known visual asset gaps (not kinematics failures): GLB wheel node names are auto-detected at runtime; bike rider asset is not yet connected.");
assert.equal(k.wheelAngle(10, 0.5), 20);
assert.equal(k.wheelAngularSpeed(4, 0.5), 8);
assert.equal(k.gait(0).clip, "idle");
assert.equal(k.gait(1).clip, "walk");
assert.equal(k.gait(4).clip, "run");
assert.equal(k.poseAtTime([{t:0,x:0},{t:10,x:20}], 5).x, 10);
assert.equal(k.poseAtTime([{t:0,x:0},{t:10,x:20}], 20).x, 20);
console.log("Motion 3D catalog and deterministic kinematics tests passed.");
