import { spawnSync } from "node:child_process";

const checks = [
  "tests/math-topic-visual-audit.mjs",
  "tests/math-question-bank-audit.mjs",
  "tests/motion-topic-visuals-audit.mjs",
  "tests/laws-of-motion-audit.mjs",
  "tests/motion-plane-topic-audit.mjs",
  "tests/work-energy-power-audit.mjs",
  "tests/rotational-motion-audit.mjs",
  "tests/gravitation-audit.mjs",
  "tests/solids-audit.mjs",
  "tests/fluids-audit.mjs",
  "tests/thermal-audit.mjs",
  "tests/thermodynamics-audit.mjs",
  "tests/kinetic-theory-audit.mjs",
  "tests/oscillations-audit.mjs",
  "tests/physics-practical-skills-audit.mjs",
  "tests/waves-audit.mjs",
  "tests/physics-core-ten-pass-audit.mjs",
  "tests/motion-kinematics.mjs",
  "tests/manual-driving.mjs"
];

for (let pass = 1; pass <= 20; pass++) {
  for (const check of checks) {
    const result = spawnSync(process.execPath, [check], {
      encoding: "utf8",
      timeout: 120000,
      maxBuffer: 4 * 1024 * 1024
    });
    if (result.error || result.status !== 0) {
      process.stderr.write(result.stdout || "");
      process.stderr.write(result.stderr || "");
      throw new Error("20-pass audit failed on pass " + pass + " at " + check);
    }
  }
  process.stdout.write("Pass " + pass + "/20: " + checks.length + " Math/Physics audits passed.\\n");
}
console.log("All 20 repeat passes completed for Class XI Mathematics and Physics. Chemistry, Class XII and Mock Test were excluded.");
