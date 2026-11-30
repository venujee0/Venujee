# Motion Objects – VenuJEE

Interactive, selectable 3D objects for the Class 11 Physics Motion in a Straight Line lesson.

## Scene

- 2D physics graph remains above the 3D viewer.
- The 3D viewer sits below it on a green grass ground plane with a marked road.
- Object selector: Car / Man / Bike.
- Drag to orbit around the model; pinch or scroll to zoom; pan and front/side/center camera controls are available.
- Automatic motion follows the lesson timeline. Car and bike also support manual accelerator, brake and reverse controls.
- Vehicle wheel pivots rotate from simulated travel distance. The man model selects idle, walk or run clips from speed.
- The bike is rider-free by design; no rider asset is loaded or attached.

## Current model sources

- **Car:** Tevy Muscle Car, CC0 1.0. It is darkened by the viewer to create a black Mustang-style muscle-car appearance; it is a generic model, not a Ford-licensed Mustang.
- **Man:** CC0 rigged human asset with idle, walk and run clips.
- **Bike:** 3DAssets.dev Cafe Racer, CC0 1.0. It is a rider-free cafe-racer silhouette chosen as the closest available free visual match to the requested Continental GT 650 style; it is not an exact Royal Enfield replica.

The GLB loader initializes the Meshopt and KTX2 decoders required by the Tevy model. If WebGL or an asset fails, the viewer reports a visible model-load error rather than silently presenting the 2D canvas animation as an advanced 3D model.

## Coordinate and animation contract

Use meters, +Y up and +Z forward. Model roots are fitted to ground contact. Wheel pivots rotate about their local X axis from travelled distance and wheel radius. Human gait changes between idle, walk and run according to motion speed.

## Audio status

The current sound control still uses the built-in synthesized engine sound. The Mustang and Continental GT650 recordings previously uploaded to the ChatGPT Library are not yet hosted in the website repository, so they are not represented as connected production audio files.
