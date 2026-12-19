extends SceneTree
func _initialize():
 var model=load('res://pilot.glb').instantiate()
 root.add_child(model)
 var rig=model.find_children('*','Skeleton3D')[0]
 var player=model.find_children('*','AnimationPlayer')[0]
 var mesh=model.find_children('*','MeshInstance3D')[0]
 print("BONES ",rig.get_bone_count()," CLIPS ",player.get_animation_list()," SPAN ",mesh.get_aabb().size," SURFACES ",mesh.mesh.get_surface_count())
 for anim in player.get_animation_list():
  var clip=player.get_animation(anim)
  player.play(anim)
  player.advance(0)
  var before=rig.get_bone_pose(1)
  player.advance(clip.length*0.4)
  print(anim," ",clip.length," tracks ",clip.get_track_count()," body changed ",not before.is_equal_approx(rig.get_bone_pose(1)))
 model.free()
 quit()
