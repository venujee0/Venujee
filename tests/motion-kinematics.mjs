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
assert.deepEqual(Array.from(catalog.models.car.wheelNodes), ["wheel_FL", "wheel_FR", "wheel_RL", "wheel_RR"]);
assert.equal(catalog.models.bike.wheelNodes.length, 0, "Cafe-racer wheel pivots are auto-detected from the GLB node names");
assert.equal("riderAsset" in catalog.models.bike, false, "Bike catalog must not include a rider asset");
assert.match(catalog.models.bike.sourceDescription, /rider-free/i);
assert.equal(catalog.models.bike.playAnimations, false, "Bike wheel rotation must be driven by distance, not a looping wheel clip");
assert.match(catalog.models.car.asset, /tevy\.dev\/models\/muscle-car\/v1\/lod0\.glb/);
assert.match(catalog.models.bike.asset, /tevy\.dev\/models\/cruiser-motorcycle\/v1\/lod0\.glb/);
assert.equal(catalog.models.car.license, "CC0-1.0");
assert.equal(catalog.models.bike.license, "CC0-1.0");

const webglEngine = fs.readFileSync("src/visuals/engines/webgl-model-engine.js", "utf8");
assert.match(webglEngine, /KTX2Loader/, "Compressed KTX2 textures must be decoded");
assert.match(webglEngine, /setKTX2Loader/, "GLTFLoader must use the KTX2 decoder");
assert.match(webglEngine, /setMeshoptDecoder/, "GLTFLoader must use the Meshopt decoder");
assert.match(webglEngine, /getStatus/, "The real-model load status must be testable");
assert.match(webglEngine, /modelState = 'error'/, "A failed model load must not silently fall back to the 2D canvas");

assert.equal(k.wheelAngle(10, 0.5), 20);
assert.equal(k.wheelAngularSpeed(4, 0.5), 8);
assert.equal(k.gait(0).clip, "idle");
assert.equal(k.gait(1).clip, "walk");
assert.equal(k.gait(4).clip, "run");
assert.equal(k.poseAtTime([{t:0,x:0},{t:10,x:20}], 5).x, 10);
assert.equal(k.poseAtTime([{t:0,x:0},{t:10,x:20}], 20).x, 20);
console.log("Rider-free motion model catalog, real GLB decoder wiring and deterministic kinematics tests passed.");
