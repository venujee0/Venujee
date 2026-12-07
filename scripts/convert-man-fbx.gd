extends SceneTree

func _initialize() -> void:
    call_deferred("_convert")

func _convert() -> void:
    var source_path := "res://man-base-character-rigged.fbx"
    var output_path := "res://man-base-character-rigged.glb"
    var packed := load(source_path)
    if packed == null or not (packed is PackedScene):
        push_error("Godot ufbx importer could not load the supplied Man FBX as a PackedScene")
        quit(1)
        return
    var instance := (packed as PackedScene).instantiate()
    root.add_child(instance)
    await process_frame
    var mesh_count := 0
    var skeleton_count := 0
    var bone_count := 0
    var animation_count := 0
    var pending: Array[Node] = [instance]
    while not pending.is_empty():
        var node: Node = pending.pop_back()
        if node is MeshInstance3D:
            mesh_count += 1
        if node is Skeleton3D:
            skeleton_count += 1
            bone_count += (node as Skeleton3D).get_bone_count()
        if node is AnimationPlayer:
            animation_count += (node as AnimationPlayer).get_animation_list().size()
        for child in node.get_children():
            pending.append(child)
    if mesh_count == 0 or skeleton_count == 0 or bone_count == 0:
        push_error("Imported Man scene is missing mesh or rig: meshes=%d skeletons=%d bones=%d" % [mesh_count, skeleton_count, bone_count])
        quit(1)
        return
    var document := GLTFDocument.new()
    var state := GLTFState.new()
    var result: Error = document.append_from_scene(instance, state)
    if result != OK:
        push_error("GLTFDocument append_from_scene failed: %s" % error_string(result))
        quit(1)
        return
    result = document.write_to_filesystem(state, output_path)
    if result != OK:
        push_error("GLB export failed: %s" % error_string(result))
        quit(1)
        return
    print("ORIGINAL_MAN_CONVERSION ", JSON.stringify({
        "meshes": mesh_count,
        "skeletons": skeleton_count,
        "bones": bone_count,
        "animations": animation_count,
        "output": output_path
    }))
    quit(0)
