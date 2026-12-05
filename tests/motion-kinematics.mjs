import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const sandbox = { window: {} };
for (const path of [
  "src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/shared/model-manifest.js",
  "src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/shared/motion-kinematics.js"
]) vm.runInNewContext(fs.readFileSync(path, "utf8"), sandbox, { filename: path });

const catalog = sandbox.window.VENU_MOTION_MODELS;
const k = sandbox.window.VENU_MOTION_KINEMATICS;
assert.deepEqual(Object.keys(catalog.models).sort(), ["bike", "car", "man"]);
assert.deepEqual(Array.from(catalog.models.car.wheelNodes), ["wheel_FL", "wheel_FR", "wheel_RL", "wheel_RR"]);
assert.deepEqual(Array.from(catalog.models.bike.wheelNodes), ["wheel_F", "wheel_R"], "The uploaded bike model exposes two wheel pivots");
assert.equal("riderAsset" in catalog.models.bike, false, "Bike catalog must not load a separate rider asset");
assert.match(catalog.models.car.asset, /assets\/lod0-1\.glb$/);
assert.match(catalog.models.bike.asset, /assets\/lod0-2\.glb$/);
assert.match(catalog.models.man.asset, /assets\/ninja-rigged\.glb$/);
assert.equal(catalog.models.man.format, "glb");
assert.deepEqual(Array.from(catalog.models.man.clips), ["walk", "run"], "Ninja GLB exposes walk and run clips");
assert.equal(catalog.models.man.defaultClip, "walk", "The Ninja rig must use a real available movement clip as its configured default");
assert.match(catalog.audio.car, /assets\/mustang-gt\.mp3$/);
assert.match(catalog.audio.bike, /assets\/continental-gt650\.mp3$/);

const indexHtml = fs.readFileSync("index.html", "utf8");
assert.match(indexHtml, /model-manifest\\.js\\?v=/, "The motion model manifest must be loaded with a cache key");
assert.match(indexHtml, /webgl-model-engine\\.js\\?v=/, "The WebGL model engine must be loaded with a cache key");

const webglEngine = fs.readFileSync("src/visuals/engines/webgl-model-engine.js", "utf8");
assert.match(webglEngine, /KTX2Loader/, "Compressed KTX2 textures must be decoded");
assert.match(webglEngine, /setKTX2Loader/, "GLTFLoader must use the KTX2 decoder");
assert.match(webglEngine, /setMeshoptDecoder/, "GLTFLoader must use the Meshopt decoder");
assert.match(webglEngine, /getStatus/, "The real-model load status must be testable");
assert.match(webglEngine, /modelState = 'error'/, "A failed model load must not silently fall back to the 2D canvas");
assert.match(webglEngine, /function addSky\(scene\)/, "The roadside scene must include a sky dome, sun and clouds");
assert.match(webglEngine, /function collectRigBones\(root\)/, "Rigged characters need a procedural animation fallback");
assert.match(webglEngine, /rigBones: \(state\.rigBones \|\| \[\]\)\.length/, "Character rig status must be testable");

assert.equal(k.wheelAngle(10, 0.5), 20);
assert.equal(k.wheelAngularSpeed(4, 0.5), 8);
assert.equal(k.gait(0).clip, "idle");
assert.equal(k.gait(1).clip, "walk");
assert.equal(k.gait(4).clip, "run");
assert.equal(k.poseAtTime([{t:0,x:0},{t:10,x:20}], 5).x, 10);
assert.equal(k.poseAtTime([{t:0,x:0},{t:10,x:20}], 20).x, 20);
console.log("Rider-free motion model catalog, real GLB decoder wiring and deterministic kinematics tests passed.");

const forwardDrive = { gear: "F", throttle: true, brake: false, speed: 0, distance: 0, displacement: 0, elapsed: 0 };
for (let i = 0; i < 20; i++) k.stepDrive(forwardDrive, 0.05);
assert.ok(forwardDrive.speed > 0, "Accelerator in F gear must move forward");
const reverseDrive = { gear: "R", throttle: true, brake: false, speed: 0, distance: 0, displacement: 0, elapsed: 0 };
for (let i = 0; i < 20; i++) k.stepDrive(reverseDrive, 0.05);
assert.ok(reverseDrive.speed < 0, "Accelerator in R gear must move backward");
assert.ok(reverseDrive.displacement < 0, "Reverse gear must produce negative displacement");
