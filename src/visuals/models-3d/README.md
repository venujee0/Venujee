# Shared 3D visual infrastructure

This folder contains shared rendering infrastructure and model asset catalogs only. Actual chapter-specific models and scene configuration belong inside the owning chapter's models-3d/ and assets/ folders.

Use one shared engine, load chapter models on demand, lazy-load large assets, compress geometry/textures, and provide a non-WebGL fallback for low-end mobile. Each downloaded asset must have source URL, license, attribution requirements, original filename, optimized filename, file size, and intended topic recorded in the chapter README. Verify licenses and scientific suitability before use.
