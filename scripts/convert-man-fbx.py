import bpy
import json
import os
import sys

root = os.getcwd()
src = os.path.join(root, "src/visuals/models-3d/physics/motion-objects/assets/man-base-character-rigged.fbx")
out = os.path.join(root, "src/visuals/models-3d/physics/motion-objects/assets/man-base-character-rigged.glb")
manifest = os.path.join(root, "src/visuals/models-3d/physics/motion-objects/shared/model-manifest.js")

if not os.path.isfile(src) or os.path.getsize(src) < 1024:
    raise RuntimeError("Original user-supplied Man FBX is missing or unexpectedly small")

bpy.ops.wm.read_factory_settings(use_empty=True)
fbx_op = bpy.ops.import_scene.fbx
fbx_props = {p.identifier for p in fbx_op.get_rna_type().properties}
print("Blender FBX importer properties:", sorted(fbx_props))
fbx_kwargs = {"filepath": src}
if "directory" in fbx_props:
    fbx_kwargs["directory"] = os.path.dirname(src) + os.sep
if "files" in fbx_props:
    fbx_kwargs["files"] = [{"name": os.path.basename(src)}]
if "use_anim" in fbx_props:
    fbx_kwargs["use_anim"] = True
if "automatic_bone_orientation" in fbx_props:
    fbx_kwargs["automatic_bone_orientation"] = False
fbx_op(**fbx_kwargs)
meshes = [o for o in bpy.context.scene.objects if o.type == "MESH"]
armatures = [o for o in bpy.context.scene.objects if o.type == "ARMATURE"]
if not meshes:
    raise RuntimeError("Blender imported the FBX but found no mesh objects")
if not armatures or not any(len(a.data.bones) for a in armatures):
    raise RuntimeError("Original Man FBX did not import a usable armature")
bone_count = sum(len(a.data.bones) for a in armatures)
action_names = [a.name for a in bpy.data.actions]
os.makedirs(os.path.dirname(out), exist_ok=True)
bpy.ops.export_scene.gltf(
    filepath=out,
    export_format="GLB",
    export_animations=True,
    export_skins=True,
    export_apply=True,
    export_yup=True,
)
if not os.path.isfile(out) or os.path.getsize(out) < 1024:
    raise RuntimeError("Blender GLB export is missing or empty")
with open(manifest, encoding="utf-8") as f:
    source = f.read()
old = "asset:assets+'man-base-character-rigged.fbx',format:'fbx',"
new = "asset:assets+'man-base-character-rigged.glb',format:'glb',"
if old not in source:
    raise RuntimeError("Expected original Man FBX entry was not found in the model manifest")
with open(manifest, "w", encoding="utf-8") as f:
    f.write(source.replace(old, new, 1))
print(json.dumps({
    "source": src,
    "output": out,
    "mesh_objects": len(meshes),
    "armatures": len(armatures),
    "bones": bone_count,
    "animations": action_names,
    "glb_bytes": os.path.getsize(out),
}, indent=2))
