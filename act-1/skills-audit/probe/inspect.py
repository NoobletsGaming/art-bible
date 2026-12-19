import bpy,os
s=bpy.context.scene
print('SOURCE',bpy.app.version_string,s.unit_settings.scale_length,[(o.type,o.name) for o in s.objects][:16],[(a.name,list(a.frame_range)) for a in bpy.data.actions])
bpy.ops.object.select_all(action="DESELECT")
for o in s.objects:
 if o.type in ('MESH','ARMATURE'):o.select_set(True)
bpy.ops.export_scene.gltf(filepath=os.path.abspath('pilot.glb'),use_selection=True,export_animations=True,export_animation_mode='ACTIONS')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=os.path.abspath('pilot.glb'))
print('RETURN', [(o.name,len(o.data.bones)) for o in bpy.context.scene.objects if o.type=='ARMATURE'],[a.name for a in bpy.data.actions])
