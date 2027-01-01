from kit import *
import sys
def go(names):
    for n in names:
        for rot in (0, 120, 240):
            reset(); hdri(n, 1.0); camera((0, 0, 1.6), (math.cos(R(rot)), math.sin(R(rot)), 1.62), 24)
            s = bpy.context.scene; s.cycles.use_denoising = False
            s.render.resolution_x = 1000; s.render.resolution_y = 560; s.cycles.samples = 4; s.render.image_settings.file_format = 'PNG'; s.render.filepath = os.path.abspath(f'assets/gen/bg_{n}_{rot}.png'); bpy.ops.render.render(write_still=True)
go(sys.argv[1:] or sorted(f[:-4] for f in os.listdir('assets/hdri')))
