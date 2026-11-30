# User-supplied Motion Simulator Assets

The motion model manifest now points to these exact local asset paths:

- `lod0-1.glb` — user supplied red/black car
- `lod0-2.glb` — user supplied motorcycle
- `man-base-character-rigged.fbx` — rename the uploaded `man-base-character-rigged.txt.temp` file to this name (it is binary FBX data)
- `mustang-gt.mp3` — user supplied Mustang GT recording
- `continental-gt650.mp3` — user supplied Continental GT650 recording
- `Road008A_1K-JPG_Color.jpg` — extract this color map from `Road008A_1K-JPG.zip`

Upload the six binary files into this directory on the `main` branch. The FBX loader is included and reads animation clips embedded in the character file. The sound toggle plays the matching recording for the selected car or bike.

Do not upload the ZIP itself as a texture; extract the named JPG first.
