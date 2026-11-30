# Turns the film frames into an H.264 MP4 using Blender's built-in encoder.
#   blender -b --factory-startup --python encode_with_blender.py -- <frames folder> <output.mp4> <frame count>
import bpy, sys, os
args = sys.argv[sys.argv.index('--') + 1:]; frames_dir, out, n = args[:3]; n = int(n); crf = args[3] if len(args) > 3 else 'HIGH'
sc = bpy.context.scene
sc.render.resolution_x, sc.render.resolution_y, sc.render.resolution_percentage = 1920, 1080, 100
sc.render.fps = 30; sc.frame_start = 1; sc.frame_end = n
sc.sequence_editor_create()
se = sc.sequence_editor
strips = se.strips if hasattr(se, 'strips') else se.sequences
st = strips.new_image(name='film', filepath=os.path.join(frames_dir, 'f_00000.jpg'), channel=1, frame_start=1)
for i in range(1, n): st.elements.append('f_%05d.jpg' % i)
try: sc.view_settings.view_transform = 'Standard'
except Exception as e: print('view transform', e)
im = sc.render.image_settings
try: im.media_type = 'VIDEO'
except Exception: pass
im.file_format = 'FFMPEG'
ff = sc.render.ffmpeg
ff.format = 'MPEG4'; ff.codec = 'H264'; ff.constant_rate_factor = crf; ff.ffmpeg_preset = 'GOOD'; ff.audio_codec = 'NONE'
sc.render.use_sequencer = True
sc.render.filepath = out
bpy.ops.render.render(animation=True)
print('ENCODED', out, os.path.getsize(out) if os.path.isfile(out) else 'MISSING')
