# Shared rendering engines

## Current state
- `3d-engine.js` is the existing Canvas-based fallback renderer used by the site's current chapter visuals.
- `webgl-model-engine.js` is an optional GLB/WebGL renderer using Three.js r170, GLTFLoader, and OrbitControls. It is loaded after the motion model catalog and only imports Three.js when a catalog entry is marked `status: 'ready'`.
- The GLB renderer supports drag rotation, pinch/scroll zoom, model framing, basic lighting/shadows, and GLTF animation clips. It does not yet implement wheel-node animation, rider/character choreography, physics synchronization, or audio playback from the user's uploaded clips.

## Asset activation contract
A catalog entry must not be marked ready until the GLB exists at its chapter-owned path, has been inspected, its license and attribution have been recorded, and required node/animation names have been verified. Until then the Canvas fallback remains visible.

## Runtime dependency
Three.js is pinned to r170 through the import map in `index.html`. The app is a static-script site without a package.json/npm build; do not introduce an npm build pipeline without a deliberate migration plan. CDN access is required for the optional GLB runtime. The current website should remain usable if the CDN is unavailable.

## Mobile and accessibility
Cap device pixel ratio, lazy-load GLB runtime, use compressed/mobile-LOD assets, honor reduced-motion preferences, keep touch interactions available, and retain the existing fallback for unsupported WebGL devices.
