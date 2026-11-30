# Motion Objects – VenuJEE

Dedicated asset and runtime boundary for the Class 11 Physics Motion in a Straight Line scene.

## Planned structure

- `car/`: black Mustang-inspired muscle car mesh, PBR textures, wheel pivots and driving clips.
- `man/`: athletic character mesh, skeleton/rig, idle, walk and run clips.
- `bike/`: Continental GT 650-inspired motorcycle mesh, wheel pivots, chain/sprocket and suspension.
- `rider/`: helmeted rider mesh and riding pose/animation.
- `environments/`: road, grass, lane markings, trees, sky and lighting presets.
- `shared/`: model manifest, deterministic motion controller, camera and viewer integration.

## Asset format and coordinate convention

Use optimized glTF binary (`.glb`) for runtime and retain editable Blender source (`.blend`) outside the runtime bundle or in the project asset source store. Use meters, +Y up, +Z forward, and keep each model origin at the ground contact midpoint. Wheels must have independent pivot nodes; the character must be rigged; the bike rider must be a separate attachable rig.

## Animation requirements

All movement is time-deterministic: the displayed pose is derived from the simulation time, not accumulated frame deltas. Seeking backward, pausing, resetting, or changing playback speed must reproduce the same pose. Wheel rotation is derived from traveled distance and wheel radius. Walk/run clips are selected from speed; the rider uses a dedicated riding pose/clip.

## Current status

This commit establishes the isolated architecture and motion math contract. It does **not** contain finished photorealistic GLB assets or a Three.js renderer yet. Do not show placeholder geometry as final production models.