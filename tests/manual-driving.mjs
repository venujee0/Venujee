import fs from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const sandbox = { window: {} };
const helperPath = "src/classes/class-11/physics/chapter-02-motion-straight-line/models-3d/motion-objects/shared/motion-kinematics.js";
vm.runInNewContext(fs.readFileSync(helperPath, "utf8"), sandbox, { filename: helperPath });
const stepDrive = sandbox.window.VENU_MOTION_KINEMATICS.stepDrive;

function fresh() {
  return { speed: 0, acceleration: 0, distance: 0, displacement: 0, elapsed: 0,
    sceneX: -5, throttle: false, brake: false, reverse: false };
}

const car = fresh();
car.throttle = true;
for (let i = 0; i < 20; i++) stepDrive(car, 0.05);
assert.ok(car.speed > 0, "accelerator must increase forward speed");
assert.ok(car.distance > 0 && car.displacement > 0, "forward driving increases distance and displacement");
assert.ok(car.acceleration > 0, "forward acceleration should be positive");

const forwardSpeed = car.speed;
car.throttle = false;
car.brake = true;
for (let i = 0; i < 20; i++) stepDrive(car, 0.05);
assert.ok(car.speed < forwardSpeed, "brake must reduce forward speed");
assert.ok(car.acceleration <= 0, "braking forward motion has negative acceleration");
assert.ok(car.speed >= 0, "braking must stop forward motion without accidentally reversing");
assert.ok(car.distance >= Math.abs(car.displacement), "total distance cannot be smaller than displacement magnitude");

const reverse = fresh();
reverse.gear = "R";
reverse.throttle = true;
for (let i = 0; i < 20; i++) stepDrive(reverse, 0.05);
assert.ok(reverse.speed < 0, "accelerator in Reverse gear must produce negative velocity");
assert.ok(reverse.displacement < 0, "Reverse gear must produce negative displacement");
assert.ok(reverse.distance > 0, "reverse motion still increases total distance");

const brakingReverse = reverse.speed;
reverse.throttle = false;
reverse.brake = true;
stepDrive(reverse, 0.05);
assert.ok(reverse.speed > brakingReverse, "brake must oppose reverse velocity too");

console.log("Manual driving physics tests passed.");
