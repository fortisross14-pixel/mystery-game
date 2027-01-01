"""Small Blender scene kit used to render every picture in the game (Cycles, CC0 assets from Poly Haven)."""
import bpy, math, os, json, random, bmesh, sys
from mathutils import Vector, Matrix, Euler
ASSETS = os.environ.get('CASE_ASSETS', 'assets')
OUT = os.environ.get('CASE_OUT', 'out')
FAST = os.environ.get('FAST') == '1'
R = math.radians
_mats = {}; _lib = {}; _spots = []

def reset(seed=1):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _mats.clear(); _lib.clear(); _spots.clear(); random.seed(seed)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'
    s.cycles.use_denoising = True
    s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = 0.03
    s.cycles.max_bounces = 7; s.cycles.transparent_max_bounces = 12; s.cycles.transmission_bounces = 7
    s.cycles.caustics_reflective = False; s.cycles.caustics_refractive = False
    s.cycles.sample_clamp_indirect = 6
    s.render.use_persistent_data = True
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    world((0.02, 0.025, 0.035), 1)
    return s

def world(color, strength=1.0):
    n = bpy.context.scene.world.node_tree; n.nodes.clear()
    o = n.nodes.new('ShaderNodeOutputWorld'); b = n.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value = (*color, 1); b.inputs[1].default_value = strength
    n.links.new(b.outputs[0], o.inputs[0])

def hdri(name, strength=1.0, rot=0, tint=None):
    n = bpy.context.scene.world.node_tree; n.nodes.clear()
    o = n.nodes.new('ShaderNodeOutputWorld'); b = n.nodes.new('ShaderNodeBackground')
    e = n.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(os.path.abspath(f'{ASSETS}/hdri/{name}.hdr'))
    m = n.nodes.new('ShaderNodeMapping'); c = n.nodes.new('ShaderNodeTexCoord'); m.inputs['Rotation'].default_value[2] = R(rot)
    n.links.new(c.outputs['Generated'], m.inputs[0]); n.links.new(m.outputs[0], e.inputs[0])
    b.inputs[1].default_value = strength
    if tint:
        mx = n.nodes.new('ShaderNodeVectorMath'); mx.operation = 'MULTIPLY'; mx.inputs[1].default_value = tint
        n.links.new(e.outputs[0], mx.inputs[0]); n.links.new(mx.outputs[0], b.inputs[0])
    else: n.links.new(e.outputs[0], b.inputs[0])
    n.links.new(b.outputs[0], o.inputs[0])

# ---------- materials
def mat(color=(.5, .5, .5), rough=.5, metal=0, emit=0, alpha=1, trans=0, coat=0, name=None, bump=0, ior=1.45):
    key = ('m', tuple(color), rough, metal, emit, alpha, trans, coat, bump)
    if key in _mats: return _mats[key]
    m = bpy.data.materials.new(name or 'm'); m.use_nodes = True
    p = m.node_tree.nodes['Principled BSDF']
    p.inputs['Base Color'].default_value = (*color, 1); p.inputs['Roughness'].default_value = rough
    p.inputs['Metallic'].default_value = metal; p.inputs['Alpha'].default_value = alpha
    p.inputs['Transmission Weight'].default_value = trans; p.inputs['Coat Weight'].default_value = coat
    p.inputs['IOR'].default_value = ior
    if emit:
        p.inputs['Emission Color'].default_value = (*color, 1); p.inputs['Emission Strength'].default_value = emit
    if bump:
        t = m.node_tree; nz = t.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 60
        b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump
        t.links.new(nz.outputs[0], b.inputs['Height']); t.links.new(b.outputs[0], p.inputs['Normal'])
    _mats[key] = m; return m

def tex(name, size=1.0, tint=None, rough=None, rot=0, dark=None):
    """Poly Haven texture, box-projected in world space; size = metres per tile."""
    key = ('t', name, size, tint, rough, rot, dark)
    if key in _mats: return _mats[key]
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; p = t.nodes['Principled BSDF']
    geo = t.nodes.new('ShaderNodeNewGeometry'); mp = t.nodes.new('ShaderNodeMapping')
    mp.inputs['Scale'].default_value = (1 / size,) * 3; mp.inputs['Rotation'].default_value[2] = R(rot)
    t.links.new(geo.outputs['Position'], mp.inputs[0])
    def im(suffix, data=True):
        f = f'{ASSETS}/tex/{name}_{suffix}.jpg'
        if not os.path.exists(f): return None
        i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(f), check_existing=True)
        if data: i.image.colorspace_settings.name = 'Non-Color'
        i.projection = 'BOX'; i.projection_blend = .15; t.links.new(mp.outputs[0], i.inputs[0]); return i
    d = im('Diffuse', False); out = d.outputs[0]
    if tint or dark:
        mx = t.nodes.new('ShaderNodeVectorMath'); mx.operation = 'MULTIPLY'
        mx.inputs[1].default_value = tint or (dark,) * 3
        t.links.new(out, mx.inputs[0]); out = mx.outputs[0]
    t.links.new(out, p.inputs['Base Color'])
    r = im('Rough')
    if rough is not None: p.inputs['Roughness'].default_value = rough
    elif r: t.links.new(r.outputs[0], p.inputs['Roughness'])
    # cheap relief from the colour map: world box projection has no tangent space
    b = t.nodes.new('ShaderNodeBump'); b.inputs['Strength'].default_value = .18; b.inputs['Distance'].default_value = .01
    t.links.new(d.outputs[0], b.inputs['Height']); t.links.new(b.outputs[0], p.inputs['Normal'])
    _mats[key] = m; return m

def glass(tint=(1, 1, 1), rough=0.0): return mat(tint, rough, trans=1, ior=1.47)

def image_mat(path, emit=0, rough=.5):
    m = bpy.data.materials.new('img'); m.use_nodes = True; t = m.node_tree; p = t.nodes['Principled BSDF']
    i = t.nodes.new('ShaderNodeTexImage'); i.image = bpy.data.images.load(os.path.abspath(path))
    t.links.new(i.outputs[0], p.inputs['Base Color']); p.inputs['Roughness'].default_value = rough
    if emit: t.links.new(i.outputs[0], p.inputs['Emission Color']); p.inputs['Emission Strength'].default_value = emit
    return m

# ---------- geometry
def _add(me, name, m, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if m: me.materials.append(m)
    o.location = loc; o.rotation_euler = [R(a) for a in rot]; return o

def box(size, loc, m, rot=(0, 0, 0), bevel=0.0, name='box'):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = _add(me, name, m, loc, rot)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 3
        for f in me.polygons: f.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    return o

def cyl(r, h, loc, m, rot=(0, 0, 0), r2=None, seg=40, name='cyl', smooth=True):
    bm = bmesh.new(); bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    if smooth:
        for f in me.polygons: f.use_smooth = len(f.vertices) == 4
    return _add(me, name, m, loc, rot)

def ball(r, loc, m, scale=(1, 1, 1), rot=(0, 0, 0), name='ball'):
    bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=32, v_segments=20, radius=r)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    for f in me.polygons: f.use_smooth = True
    o = _add(me, name, m, loc, rot); o.scale = scale; return o

def lathe(profile, loc, m, seg=64, name='lathe', rot=(0, 0, 0)):
    """profile: [(r,z)...] revolved around z."""
    vs = []; fs = []; n = len(profile)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        vs += [(r * math.cos(a), r * math.sin(a), z) for r, z in profile]
    for i in range(seg):
        j = (i + 1) % seg
        for k in range(n - 1): fs.append((i * n + k, j * n + k, j * n + k + 1, i * n + k + 1))
    me = bpy.data.meshes.new(name); me.from_pydata(vs, [], fs); me.update()
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
    for f in me.polygons: f.use_smooth = True
    return _add(me, name, m, loc, rot)

def poly(pts, depth, m, loc=(0, 0, 0), rot=(0, 0, 0), bevel=0, name='poly'):
    """Extrude a 2D polygon (x,y) by depth along z."""
    bm = bmesh.new(); f = bm.faces.new([bm.verts.new((x, y, 0)) for x, y in pts])
    r = bmesh.ops.extrude_face_region(bm, geom=[f])
    bmesh.ops.translate(bm, vec=(0, 0, depth), verts=[v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = _add(me, name, m, loc, rot)
    if bevel:
        b = o.modifiers.new('b', 'BEVEL'); b.width = bevel; b.segments = 3
        for p in me.polygons: p.use_smooth = True
        o.modifiers.new('n', 'WEIGHTED_NORMAL')
    return o

def text(s, size, loc, m, rot=(90, 0, 0), align='CENTER', depth=0.0):
    c = bpy.data.curves.new('t', 'FONT'); c.body = s; c.size = size; c.align_x = align; c.align_y = 'CENTER'; c.extrude = depth
    o = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(o); c.materials.append(m)
    o.location = loc; o.rotation_euler = [R(a) for a in rot]; return o

def plane(w, h, loc, m, rot=(0, 0, 0), name='plane'):
    me = bpy.data.meshes.new(name); me.from_pydata([(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [], [(0, 1, 2, 3)])
    uv = me.uv_layers.new()
    for l, c in zip(uv.data, [(0, 0), (1, 0), (1, 1), (0, 1)]): l.uv = c
    return _add(me, name, m, loc, rot)

def curtain(w, h, loc, m, rot=(0, 0, 0), waves=9, amp=.05):
    nx, nz = waves * 10, 8; vs = []; fs = []
    for k in range(nz + 1):
        for i in range(nx + 1):
            x = -w / 2 + w * i / nx; z = h * k / nz; a = amp * (0.7 + .5 * (1 - k / nz))
            vs.append((x + .01 * math.sin(i * .9 + k), a * math.sin(i / nx * waves * 2 * math.pi + .3 * math.sin(k * .8)), z))
    for k in range(nz):
        for i in range(nx): a = k * (nx + 1) + i; fs.append((a, a + 1, a + nx + 2, a + nx + 1))
    me = bpy.data.meshes.new('curtain'); me.from_pydata(vs, [], fs)
    for f in me.polygons: f.use_smooth = True
    o = _add(me, 'curtain', m, loc, rot); s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 1; return o

def wall(length, height, loc, m, rot=0, holes=(), thick=.15, skirting=None):
    """Wall along local +x from 0..length, facing local -y. holes: (x0,x1,z0,z1)."""
    xs = sorted({0, length, *[h[0] for h in holes], *[h[1] for h in holes]}); out = []
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z')
    for a, b in zip(xs, xs[1:]):
        spans = sorted((h[2], h[3]) for h in holes if h[0] <= a and h[1] >= b); z = 0
        for s, e in spans + [(height, height)]:
            if s > z + 1e-6:
                o = box((b - a, thick, s - z), (0, 0, 0), m); o.data.transform(Matrix.Rotation(R(rot), 4, 'Z')); o.location = (M @ Matrix.Translation(((a + b) / 2, thick / 2, (z + s) / 2))).translation; out.append(o)
            z = max(z, e)
    if skirting:
        for a, b in zip(xs, xs[1:]):
            if any(h[0] <= a and h[1] >= b and h[2] <= .01 for h in holes): continue
            o = box((b - a, .02, .12), (0, 0, 0), skirting); o.matrix_world = M @ Matrix.Translation(((a + b) / 2, -.01, .06))
    return out

def window(w, h, loc, rot=0, m=None, bars=(1, 1), depth=.15, pane=True):
    m = m or mat((.8, .8, .78), .4); M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z')
    def b(size, p): o = box(size, (0, 0, 0), m, bevel=.004); o.matrix_world = M @ Matrix.Translation(p)
    for x in (-w / 2, w / 2): b((.07, depth, h), (x, depth / 2, h / 2))
    for z in (0, h): b((w + .07, depth, .07), (0, depth / 2, z))
    for i in range(1, bars[0] + 1): b((.035, .05, h), (-w / 2 + w * i / (bars[0] + 1), depth / 2, h / 2))
    for i in range(1, bars[1] + 1): b((w, .05, .035), (0, depth / 2, h * i / (bars[1] + 1)))
    b((w + .24, .22, .035), (0, -.02, -.04))

# ---------- imported models
def load(name, loc=(0, 0, 0), rot=0, scale=1.0, only=None, center=True, tint=None, rx=0, ry=0):
    if name not in _lib:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=os.path.abspath(f'{ASSETS}/{name}/{name}.gltf'))
        new = [o for o in bpy.data.objects if o not in before]
        bpy.context.view_layer.update()
        recs = [(o.name.split('.')[0], o.data, o.matrix_world.copy()) for o in new if o.type == 'MESH']
        for o in new: bpy.data.objects.remove(o)
        _lib[name] = recs
    recs = [r for r in _lib[name] if only is None or any(r[0] == k or (k.endswith('*') and r[0].startswith(k[:-1])) for k in ([only] if isinstance(only, str) else only))]
    pts = [mw @ Vector(c) for _, d, mw in recs for v in [d.vertices] for c in _bb(d)]
    lo = Vector([min(p[i] for p in pts) for i in range(3)]); hi = Vector([max(p[i] for p in pts) for i in range(3)])
    off = Vector((-(lo.x + hi.x) / 2, -(lo.y + hi.y) / 2, -lo.z)) if center else Vector((0, 0, 0))
    M = Matrix.Translation(loc) @ Euler((R(rx), R(ry), R(rot))).to_matrix().to_4x4() @ Matrix.Scale(scale, 4) @ Matrix.Translation(off)
    out = []
    for nm, d, mw in recs:
        me = d
        if tint:
            me = d.copy()
            for i, mm in enumerate(me.materials): me.materials[i] = _tinted(mm, tint)
        o = bpy.data.objects.new(nm, me); bpy.context.collection.objects.link(o); o.matrix_world = M @ mw; out.append(o)
    return out

def _bb(d):
    k = d.get('_bb')
    vs = [v.co for v in d.vertices]; lo = [min(v[i] for v in vs) for i in range(3)]; hi = [max(v[i] for v in vs) for i in range(3)]
    return [(x, y, z) for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])]

def _tinted(m, tint):
    key = ('tint', m.name, tint)
    if key in _mats: return _mats[key]
    c = m.copy(); t = c.node_tree
    p = next((n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if p:
        s = p.inputs['Base Color']
        mx = t.nodes.new('ShaderNodeVectorMath'); mx.operation = 'MULTIPLY'; mx.inputs[1].default_value = tint
        if s.links: t.links.new(s.links[0].from_socket, mx.inputs[0])
        else: mx.inputs[0].default_value = s.default_value[:3]
        t.links.new(mx.outputs[0], s)
    _mats[key] = c; return c

# ---------- lights, camera, hotspots, render
def area(loc, target, size, power, color=(1, 1, 1), size_y=None):
    l = bpy.data.lights.new('a', 'AREA'); l.energy = power; l.color = color; l.size = size
    if size_y: l.shape = 'RECTANGLE'; l.size_y = size_y
    o = bpy.data.objects.new('a', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o

def point(loc, power, color=(1, .78, .5), r=.05):
    l = bpy.data.lights.new('p', 'POINT'); l.energy = power; l.color = color; l.shadow_soft_size = r
    o = bpy.data.objects.new('p', l); bpy.context.collection.objects.link(o); o.location = loc; o.visible_camera = False; return o

def spot(loc, target, power, angle=50, color=(1, 1, 1), blend=.5, r=.05):
    l = bpy.data.lights.new('s', 'SPOT'); l.energy = power; l.color = color; l.spot_size = R(angle); l.spot_blend = blend; l.shadow_soft_size = r
    o = bpy.data.objects.new('s', l); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); o.visible_camera = False; return o

def sun(rot, power, color=(1, 1, 1), angle=2):
    l = bpy.data.lights.new('sun', 'SUN'); l.energy = power; l.color = color; l.angle = R(angle)
    o = bpy.data.objects.new('sun', l); bpy.context.collection.objects.link(o); o.rotation_euler = [R(a) for a in rot]; return o

def camera(loc, target, lens=28, fstop=None, focus=None):
    c = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); c.lens = lens
    if fstop: c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    bpy.context.scene.camera = o; return o

def spotit(id, objs, pad=.006):
    """Register objects (or explicit world points) as an interactive area."""
    if not isinstance(objs, (list, tuple)): objs = [objs]
    _spots.append((id, list(objs), pad)); return objs

def _project():
    from bpy_extras.object_utils import world_to_camera_view as w2c
    s = bpy.context.scene; bpy.context.view_layer.update(); res = {}
    for id, objs, pad in _spots:
        ps = []
        for o in objs:
            if isinstance(o, bpy.types.Object):
                ps += [w2c(s, s.camera, o.matrix_world @ Vector(c)) for c in o.bound_box]
            else: ps.append(w2c(s, s.camera, Vector(o)))
        ps = [p for p in ps if p.z > 0]
        if not ps: print('OFFSCREEN', id); continue
        x0 = max(0, min(p.x for p in ps) - pad); x1 = min(1, max(p.x for p in ps) + pad)
        y0 = max(0, 1 - max(p.y for p in ps) - pad); y1 = min(1, 1 - min(p.y for p in ps) + pad)
        if x1 <= x0 or y1 <= y0: print('OFFSCREEN', id); continue
        res[id] = [round(x0, 4), round(y0, 4), round(x1 - x0, 4), round(y1 - y0, 4)]
    return res

def render(name, w=1600, h=900, samples=56, exposure=0.0, spots=True, look=None, noise=False):
    s = bpy.context.scene; f = .4 if FAST else 1
    s.render.resolution_x = int(w * f); s.render.resolution_y = int(h * f); s.render.resolution_percentage = 100
    s.cycles.samples = 24 if FAST else samples; s.view_settings.exposure = exposure
    if look: s.view_settings.look = look
    s.render.image_settings.file_format = 'PNG'; s.render.filepath = os.path.abspath(f'{OUT}/{name}.png')
    os.makedirs(os.path.dirname(s.render.filepath), exist_ok=True)
    if spots and _spots: json.dump(_project(), open(f'{OUT}/{name}.json', 'w'))
    bpy.ops.render.render(write_still=True); print('DONE', name, flush=True)

# ---------- shared props
def wineglass(loc, fill=0.0, h=.21, r=.041, crystal=False, seg=64, m=None):
    g = m or glass((.97, .99, .98)); k = h / .21
    prof = [(0.0001, 0), (.034 * k, 0), (.034 * k, .002), (.008 * k, .007), (.0042 * k, .018), (.0042 * k, .088 * k), (.012 * k, .098 * k), (.032 * k, .118 * k), (r, .15 * k), (.9 * r, .19 * k), (.8 * r, .21 * k)]
    inner = [(.8 * r - .0012, .21 * k), (.9 * r - .0014, .19 * k), (r - .0014, .15 * k), (.0305 * k, .12 * k), (.011 * k, .102 * k), (.0001, .1 * k)]
    o = [lathe(prof + inner, loc, g, seg=(12 if crystal else seg))]
    if crystal:
        for p in o[0].data.polygons: p.use_smooth = False
        o[0].data.materials[0] = mat((.96, .98, 1), .0, trans=1, ior=1.55)
    if fill:
        z1 = .1 * k + fill * .1 * k
        def ri(z):
            pts = sorted((zz, rr) for rr, zz in inner)
            for (a, ra), (b, rb) in zip(pts, pts[1:]):
                if a <= z <= b: return ra + (rb - ra) * (z - a) / (b - a or 1)
            return r
        n = 10; zs = [.1005 * k + (z1 - .1005 * k) * i / n for i in range(n + 1)]
        o.append(lathe([(.0001, zs[0])] + [(max(.0002, ri(z) - .0006), z) for z in zs] + [(.0001, z1)], loc, mat((.22, .006, .02), .02, trans=.55, ior=1.34)))
    return o

def marker(n, loc, rot=0, s=1.0):
    y = mat((.95, .68, .03), .45); k = mat((.02, .02, .02), .6); M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Scale(s, 4)
    a = poly([(-.045, 0), (.045, 0), (.04, .11), (-.04, .11)], .003, y); a.matrix_world = M @ Matrix.Translation((0, -.03, 0)) @ Matrix.Rotation(R(74), 4, 'X')
    b = poly([(-.045, 0), (.045, 0), (.04, .11), (-.04, .11)], .003, y); b.matrix_world = M @ Matrix.Translation((0, .034, 0)) @ Matrix.Rotation(R(106), 4, 'X')
    t = text(str(n), .085, (0, 0, 0), k); t.matrix_world = M @ Matrix.Translation((0, -.0195, .05)) @ Matrix.Rotation(R(74), 4, 'X'); return [a, b, t]

def books(x0, x1, y, z, depth=.17, hmax=.26, axis='x', palette=None):
    pal = palette or [(.16, .05, .04), (.05, .08, .13), (.06, .11, .08), (.32, .27, .2), (.08, .07, .07), (.4, .36, .3), (.2, .13, .07), (.28, .09, .06), (.12, .15, .19)]
    x = x0; out = []
    while x < x1 - .05:
        if random.random() < .1: x += random.uniform(.03, .1); continue
        w = random.uniform(.018, .045); h = random.uniform(.62, 1) * hmax; d = depth * random.uniform(.8, 1)
        p = (x + w / 2, y, z + h / 2) if axis == 'x' else (y, x + w / 2, z + h / 2)
        out.append(box((w, d, h) if axis == 'x' else (d, w, h), p, mat(random.choice(pal), random.uniform(.5, .8)), bevel=.002)); x += w + .001
    return out

def frame(w, h, loc, rot=0, img=None, fm=None, matw=.05, tilt=90, glassy=True):
    """Framed picture; local face points to -y at rot 0."""
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Rotation(R(tilt), 4, 'X'); fm = fm or mat((.03, .03, .03), .4); t = .018; out = []
    for s, p in [((w + 2 * t, t, .025), (0, h / 2 + t / 2, .012)), ((w + 2 * t, t, .025), (0, -h / 2 - t / 2, .012)), ((t, h, .025), (w / 2 + t / 2, 0, .012)), ((t, h, .025), (-w / 2 - t / 2, 0, .012))]:
        o = box(s, (0, 0, 0), fm, bevel=.002); o.matrix_world = M @ Matrix.Translation(p); out.append(o)
    b = plane(w, h, (0, 0, 0), mat((.85, .83, .78), .8)); b.matrix_world = M @ Matrix.Translation((0, 0, .004)); out.append(b)
    i = plane(w - 2 * matw, h - 2 * matw, (0, 0, 0), image_mat(img) if img else mat((.3, .32, .34), .7)); i.matrix_world = M @ Matrix.Translation((0, 0, .006)); out.append(i)
    return out

def sheet_over(forms, size, loc, color=(.78, .8, .8), rot=0, top=.6, frames=45):
    """Drop a cloth over collision forms and freeze it."""
    s = bpy.context.scene; n = 70
    for f in forms: f.modifiers.new('c', 'COLLISION'); f.collision.thickness_outer = .012
    bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=n, y_segments=int(n * size[1] / size[0]), size=.5)
    bmesh.ops.scale(bm, vec=(size[0], size[1], 1), verts=bm.verts)
    me = bpy.data.meshes.new('sheet'); bm.to_mesh(me); bm.free()
    for f in me.polygons: f.use_smooth = True
    o = _add(me, 'sheet', mat(color, .85, bump=.05), (loc[0], loc[1], loc[2] + top), (0, 0, rot))
    c = o.modifiers.new('cloth', 'CLOTH'); c.settings.quality = 6; c.settings.mass = .25; c.settings.tension_stiffness = 12; c.settings.bending_stiffness = .3
    c.collision_settings.distance_min = .008
    fl = box((6, 6, .1), (loc[0], loc[1], loc[2] - .05), None); fl.modifiers.new('c', 'COLLISION'); fl.hide_render = True
    c.point_cache.frame_end = frames
    for f in range(1, frames + 1): s.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); ev = bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    q = _add(ev, 'sheetF', None, o.location, (0, 0, rot)); bpy.data.objects.remove(o); bpy.data.objects.remove(fl); s.frame_set(1)
    sm = q.modifiers.new('s', 'SUBSURF'); sm.levels = sm.render_levels = 1
    return q

def book_light(): pass

# ---------- vehicles (own models, no real make)
def car(loc, rot=0, color=(.55, .57, .58), kind='estate', lights=False, plate='KRT 4471', braking=False, mod=.7, driver=None):
    P = {
        'estate': [(-2.35, .35), (-2.38, .78), (-2.3, 1.02), (-2.12, 1.36), (-1.9, 1.44), (.1, 1.46), (.42, 1.4), (1.05, .98), (1.95, .86), (2.28, .7), (2.33, .4), (2.2, .28), (-2.2, .28)],
        'hatch': [(-1.95, .35), (-2.0, .8), (-1.9, 1.05), (-1.45, 1.4), (-1.1, 1.46), (.1, 1.46), (.4, 1.38), (1.0, .98), (1.7, .86), (1.95, .7), (2.0, .4), (1.9, .28), (-1.85, .28)],
        'saloon': [(-2.3, .35), (-2.33, .85), (-2.2, .98), (-1.6, 1.02), (-1.05, 1.4), (-.7, 1.45), (.1, 1.45), (.42, 1.38), (1.05, .97), (1.95, .85), (2.28, .68), (2.33, .4), (2.2, .28), (-2.2, .28)],
        'van': [(-2.5, .4), (-2.52, 2.0), (-2.4, 2.12), (1.1, 2.12), (1.35, 2.0), (1.95, 1.2), (2.45, 1.05), (2.55, .8), (2.56, .42), (2.4, .32), (-2.4, .32)],
    }[kind]
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); hw = .99 if kind == 'van' else .9; objs = []
    def put(o, m): o.matrix_world = M @ m; objs.append(o); return o
    paint = mat(color, .28, .35, coat=.8); blk = mat((.012, .012, .013), .5); gl = mat((.015, .02, .025), .06, coat=1)
    b = poly(P, 2 * hw, paint, bevel=.07); put(b, Matrix.Translation((0, hw, 0)) @ Matrix.Rotation(R(90), 4, 'X'))
    # taper the cabin inward
    zc = 1.0 if kind != 'van' else 1.3
    for v in b.data.vertices:
        if v.co.y > zc: k = (v.co.y - zc) / .5; v.co.z = hw + (v.co.z - hw) * (1 - (.16 if kind != 'van' else .04) * k)
    # glasshouse
    def side(pts):
        for s in (1, -1):
            o = poly(pts, .012, gl); ang = 14 if kind != 'van' else 3
            put(o, Matrix.Translation((0, s * (hw - .004), 0)) @ Matrix.Translation((0, 0, zc)) @ Matrix.Rotation(R(s * ang), 4, 'X') @ Matrix.Translation((0, 0, -zc)) @ Matrix.Rotation(R(90), 4, 'X') @ Matrix.Translation((0, 0, -.006)))
    if kind == 'estate': side([(-2.05, 1.05), (-1.95, 1.32), (-1.2, 1.37), (-1.16, 1.05)]); side([(-1.08, 1.05), (-1.1, 1.37), (-.22, 1.38), (-.18, 1.03)]); side([(-.1, 1.03), (-.12, 1.38), (.3, 1.35), (.82, 1.02)])
    elif kind == 'hatch': side([(-1.6, 1.08), (-1.28, 1.36), (-.5, 1.38), (-.46, 1.04)]); side([(-.38, 1.04), (-.4, 1.38), (.28, 1.35), (.78, 1.02)])
    elif kind == 'saloon': side([(-1.35, 1.05), (-1.0, 1.35), (-.35, 1.38), (-.3, 1.03)]); side([(-.22, 1.03), (-.25, 1.38), (.3, 1.34), (.82, 1.02)])
    else: side([(1.0, 1.3), (1.02, 1.95), (1.3, 1.92), (1.72, 1.3)])
    # wind- and rear screens as slightly raised quads between profile points
    def screen(a, c, inset=.1, lift=.012):
        (x0, z0), (x1, z1) = a, c; L = math.hypot(x1 - x0, z1 - z0); an = math.atan2(z1 - z0, x1 - x0)
        o = box((L * .84, 2 * hw * .8, .012), (0, 0, 0), gl, bevel=.01); put(o, Matrix.Translation(((x0 + x1) / 2, 0, (z0 + z1) / 2)) @ Matrix.Rotation(-an, 4, 'Y') @ Matrix.Translation((0, 0, lift if x1 > x0 and z1 < z0 or x1 > x0 else -lift)))
    ix = {'estate': ((6, 7), (2, 3)), 'hatch': ((6, 7), (2, 3)), 'saloon': ((7, 8), (3, 4)), 'van': ((4, 5), None)}[kind]
    screen(P[ix[0][0]], P[ix[0][1]])
    if ix[1]: screen(P[ix[1][0]], P[ix[1][1]])
    xr, xf = min(p[0] for p in P), max(p[0] for p in P); wx = (1.45, -1.42) if kind != 'hatch' else (1.25, -1.25)
    if kind == 'van': wx = (1.65, -1.55)
    wr = .33 if kind != 'van' else .36
    for x in wx:
        for s in (1, -1):
            put(cyl(wr + .055, .3, (0, 0, 0), blk), Matrix.Translation((x, s * (hw - .13), wr)) @ Matrix.Rotation(R(90), 4, 'X'))
            put(cyl(wr, .22, (0, 0, 0), mat((.02, .02, .02), .85)), Matrix.Translation((x, s * (hw - .08), wr)) @ Matrix.Rotation(R(90), 4, 'X'))
            put(cyl(wr * .62, .03, (0, 0, 0), mat((.45, .46, .47), .3, .9)), Matrix.Translation((x, s * (hw + .03), wr)) @ Matrix.Rotation(R(90), 4, 'X'))
            for q in range(5): put(box((.05, .035, wr * .55), (0, 0, 0), mat((.1, .1, .1), .5, .5)), Matrix.Translation((x, s * (hw + .035), wr)) @ Matrix.Rotation(R(72 * q), 4, 'Y') @ Matrix.Translation((0, 0, wr * .33)))
    hl = mat((1, .95, .82), .2, emit=(26 if lights else .0)) if lights else mat((.8, .82, .84), .1, .2, coat=1)
    tl = mat((.9, .02, .015), .2, emit=(14 if braking else 5)) if lights else mat((.28, .01, .01), .15, coat=1)
    zl = .72 if kind != 'van' else .86
    for s in (1, -1):
        put(box((.1, .36, .13), (0, 0, 0), hl, bevel=.03), Matrix.Translation((xf - .05, s * (hw - .27), zl)))
        put(box((.07, .13 if kind != 'hatch' else .2, .42 if kind in ('estate', 'van') else .16), (0, 0, 0), tl, bevel=.02), Matrix.Translation((xr + .015, s * (hw - .1), zl + .18)))
        put(box((.12, .2, .12), (0, 0, 0), paint, bevel=.03), Matrix.Translation((.78 if kind != 'van' else 1.55, s * (hw + .1), 1.05 if kind != 'van' else 1.4)))
    put(box((.05, 1.0, .18), (0, 0, 0), blk, bevel=.02), Matrix.Translation((xf - .01, 0, .48)))
    wp = mat((.85, .85, .82), .5)
    for x, rz in ((xf + .025, 90), (xr - .02, -90)):
        put(box((.02, .52, .12), (0, 0, 0), wp), Matrix.Translation((x, 0, .5 if x > 0 else .72)))
        t = text(plate, .105, (0, 0, 0), mat((.02, .02, .05), .6)); put(t, Matrix.Translation((x + (.012 if x > 0 else -.012), 0, .5 if x > 0 else .72)) @ Matrix.Rotation(R(rz), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X'))
    if lights:
        for s in (1, -1):
            l = spot((0, 0, 0), (1, 0, 0), 900 * mod, 62, (1, .93, .78), .6, .06); l.matrix_world = M @ Matrix.Translation((xf + .1, s * (hw - .27), zl)) @ Matrix.Rotation(R(-94), 4, 'Y') @ Matrix.Rotation(R(90), 4, 'Z'); objs.append(l)
    return objs

# ---------- a plain adult figure, for footage seen at a distance
def figure(loc, rot=0, height=1.75, pose='stand', coat=None, top=(.1, .1, .12), legs=(.05, .05, .07), skin=(.55, .36, .27), hair=(.08, .05, .03), hood=False, phase=0.0, carry=None, longhair=False, build=1.0):
    """Limbs are capsules merged by voxel remesh, so the silhouette reads as a person on camera."""
    k = height / 1.75; M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Scale(k, 4); out = []
    def caps(parts, m, vox=.018):
        bm = bmesh.new()
        for a, b, ra, rb in parts:
            a, b = Vector(a), Vector(b); d = b - a; L = max(d.length, 1e-4); q = d.to_track_quat('Z', 'Y').to_matrix().to_4x4()
            bmesh.ops.create_cone(bm, cap_ends=True, segments=16, radius1=ra, radius2=rb, depth=L, matrix=Matrix.Translation((a + b) / 2) @ q)
            for p, r in ((a, ra), (b, rb)): bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=r, matrix=Matrix.Translation(p))
        me = bpy.data.meshes.new('fig'); bm.to_mesh(me); bm.free(); o = _add(me, 'fig', m)
        r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = vox; r.use_smooth_shade = True
        s = o.modifiers.new('s', 'SMOOTH'); s.factor = .5; s.iterations = 6
        o.matrix_world = M; out.append(o); return o
    w = build; sw = math.sin(phase * 2 * math.pi) if pose == 'walk' else 0; sit = pose == 'sit'
    hipz = .52 if sit else .92; lean = .05 if pose == 'walk' else 0
    hips = [(-.0, .09 * w, hipz), (-.0, -.09 * w, hipz)]; shz = hipz + .5; neck = (lean, 0, shz + .09)
    lg = []
    for i, h in enumerate(hips):
        s = sw * (1 if i == 0 else -1); y = h[1]
        if sit: knee = (.43, y * 1.2, hipz); foot = (.43, y * 1.2, .08)
        else:
            knee = (.2 * s + (.05 if pose == 'walk' else .01), y, .49); bend = max(0, -s) * .16
            foot = (.33 * s - bend * .6, y, .08 + bend)
        lg += [(h, knee, .088 * w, .06 * w), (knee, foot, .06 * w, .045), (foot, (foot[0] + .15, foot[1], foot[2] - .035), .045, .035)]
    caps(lg, mat(legs, .8))
    c = coat or top; body = [((0, 0, hipz + .02), (0, 0, hipz + .22), .135 * w, .125 * w), ((0, 0, hipz + .2), (lean, 0, shz - .05), .125 * w, .15 * w), ((lean, .1 * w, shz), (lean, -.1 * w, shz), .085, .085), ((lean, 0, shz), neck, .075, .06)]
    for i, sgn in enumerate((1, -1)):
        s = -sw * (1 if i == 0 else -1); sh = (lean, sgn * .19 * w, shz)
        if pose == 'reach' and i == 1: el = (.24, sgn * .2, shz - .12); ha = (.5, sgn * .14, shz - .02)
        elif pose == 'throw': el = (.24, sgn * .2, shz + .06); ha = (.5, sgn * .1, shz + .16)
        elif carry and i == 1: el = (.02, sgn * .24, shz - .28); ha = (.24, sgn * .2, shz - .24)
        elif sit: el = (.1, sgn * .24, shz - .27); ha = (.34, sgn * .16, shz - .25)
        else: el = (.1 * s, sgn * .245 * w, shz - .28); ha = (.26 * s + .05, sgn * .25 * w, shz - .53)
        body += [(sh, el, .062 * w, .048), (el, ha, .048, .038)]
        caps([(ha, (ha[0] + .05, ha[1], ha[2] - .05), .035, .03)], mat(skin, .6), .012)
        if carry and i == 1: carry(M @ Matrix.Translation(ha))
    caps(body, mat(c, .85))
    if coat and not sit:
        vs, fs, S_ = [], [], 40
        for q in range(9):
            f = q / 8
            for j in range(S_):
                a = 2 * math.pi * j / S_; g = 1 + .07 * f * math.sin(7 * a + 1); rx = (.13 + .075 * f + abs(sw) * .07 * f) * w * g; ry = (.165 + .045 * f) * w * g; vs.append((lean * .3 * (1 - f) + rx * math.cos(a) + .02 * sw * f * math.sin(a), ry * math.sin(a), hipz + .2 - (hipz - .22) * f))
        for q in range(8):
            for j in range(S_): a, b = q * S_ + j, q * S_ + (j + 1) % S_; fs.append((a, b, b + S_, a + S_))
        me = bpy.data.meshes.new('skirt'); me.from_pydata(vs, [], fs); [setattr(pp, 'use_smooth', True) for pp in me.polygons]; o = _add(me, 'skirt', mat(c, .85)); so = o.modifiers.new('s', 'SOLIDIFY'); so.thickness = .012; o.matrix_world = M; out.append(o)
    hz = shz + .25; hc = (lean + .02, 0, hz)
    caps([((hc[0], 0, hz - .03), (hc[0], 0, hz + .03), .085, .098), (neck, (hc[0], 0, hz - .05), .052, .055), ((hc[0] + .09, 0, hz - .03), (hc[0] + .1, 0, hz - .035), .014, .014)], mat(skin, .6), .011)
    if hood: caps([((hc[0] - .035, 0, hz - .06), (hc[0] - .035, 0, hz + .045), .118, .118), ((hc[0] - .05, 0, hz - .1), (hc[0] - .07, 0, hz - .2), .12, .14)], mat(c, .9), .014)
    else:
        hr = [((hc[0] - .028, 0, hz + .01), (hc[0] - .01, 0, hz + .05), .1, .098)]
        if longhair: hr += [((hc[0] - .05, .05, hz), (hc[0] - .05, .06, hz - .16), .07, .055), ((hc[0] - .05, -.05, hz), (hc[0] - .05, -.06, hz - .16), .07, .055)]
        caps(hr, mat(hair, .6), .012)
    return out

# ---------- rooms, houses, backdrops
def room(W, D, H, wm, fm, back=(), left=(), right=(), trim=None, ceil=None, rightm=None, leftm=None):
    """Three-walled set: camera stands at y=0 looking toward +y. left/right holes are (y0,y1,z0,z1)."""
    trim = trim or mat((.7, .69, .65), .45)
    plane(W, D + 1, (W / 2, D / 2 - .5, 0), fm); plane(W, D + 1, (W / 2, D / 2 - .5, H), ceil or mat((.72, .71, .68), .9), (180, 0, 0))
    wall(W, H, (0, D, 0), wm, 0, back, skirting=trim); wall(D, H, (0, 0, 0), leftm or wm, 90, left, skirting=trim)
    wall(D, H, (W, D, 0), rightm or wm, -90, [(D - h[1], D - h[0], h[2], h[3]) for h in right], skirting=trim)
def backdrop(img, side, D=0, W=0, z=1.6, size=(9, 5), e=1.0, off=2.2, at=None):
    m = image_mat(f'assets/gen/{img}.png', emit=e, rough=1); m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0, 0, 0, 1)
    for l in list(m.node_tree.links):
        if l.to_socket.name == 'Base Color': m.node_tree.links.remove(l)
    if side == 'back': return plane(*size, (at if at is not None else W / 2, D + off, z), m, (90, 0, 0))
    if side == 'left': return plane(*size, (-off, at if at is not None else D / 2, z), m, (90, 0, 90))
    return plane(*size, (W + off, at if at is not None else D / 2, z), m, (90, 0, -90))
def door(loc, rot=0, w=.84, h=2.03, color=(.62, .61, .57), glassy=False, knob=1, number=None):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); m = mat(color, .4); out = []
    def b(size, p, mm=m, bev=.004): o = box(size, (0, 0, 0), mm, bevel=bev); o.matrix_world = M @ Matrix.Translation(p); out.append(o); return o
    b((w, .045, h), (0, 0, h / 2))
    for x in (-w / 2 - .05, w / 2 + .05): b((.1, .07, h + .1), (x, 0, h / 2 + .05), mat((.72, .71, .67), .45))
    b((w + .2, .07, .1), (0, 0, h + .05), mat((.72, .71, .67), .45))
    for z, hh in ((.5, .62), (1.38, .85)):
        for x in (-w * .22, w * .22): b((w * .34, .02, hh), (x, -.02, z), mat((.05, .07, .08), .1) if glassy and z > 1 else m, .008)
    o = ball(.028, (0, 0, 0), mat((.5, .38, .2), .25, 1)); o.matrix_world = M @ Matrix.Translation((knob * (w / 2 - .07), -.06, 1.0)); out.append(o)
    if number: t = text(number, .1, (0, 0, 0), mat((.6, .5, .3), .3, .9), depth=.004); t.matrix_world = M @ Matrix.Translation((0, -.035, 1.62)) @ Matrix.Rotation(R(90), 4, 'X')
    return out
def house(x0, y0, w, d, h, rh, wm, rm, wins=(), drawn=(), gable='x', trim=None):
    """Front faces -y. wins: (x, z, w, h, lit)."""
    trim = trim or mat((.78, .77, .73), .5); cx, cy = x0 + w / 2, y0 + d / 2
    box((w, d, h), (cx, cy, h / 2), wm); ov = .35
    X = Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))  # profile (y,z) extruded along x
    if gable == 'x':
        r = poly([(-d / 2 - ov, -.1), (0, rh), (d / 2 + ov, -.1), (d / 2 + ov, -.26), (0, rh - .2), (-d / 2 - ov, -.26)], w + .5, rm); r.matrix_world = Matrix.Translation((x0 - .25, cy, h + .12)) @ X
        g = poly([(-d / 2, 0), (0, rh - .1), (d / 2, 0)], w, wm); g.matrix_world = Matrix.Translation((x0, cy, h - .02)) @ X
    else:
        Y = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
        r = poly([(-w / 2 - ov, -.1), (0, rh), (w / 2 + ov, -.1), (w / 2 + ov, -.26), (0, rh - .2), (-w / 2 - ov, -.26)], d + .5, rm); r.matrix_world = Matrix.Translation((cx, y0 + d + .25, h + .12)) @ Y
        g = poly([(-w / 2, 0), (0, rh - .1), (w / 2, 0)], d, wm); g.matrix_world = Matrix.Translation((cx, y0 + d, h - .02)) @ Y
    box((w + .5, .12, .14), (cx, y0 - ov, h + .0), trim)
    for (x, z, ww, hh, lit) in wins:
        m = mat((1, .62, .3), .5, emit=lit) if lit else mat((.02, .028, .034), .04, coat=1)
        box((ww, .04, hh), (x, y0 - .01, z + hh / 2), m); window(ww, hh, (x, y0 - .07, z), 0, trim, depth=.1, bars=(1, 1))
        if lit: [curtain(.3, hh, (x + s * (ww / 2 - .16), y0 - .035, z), mat((.5, .3, .2), .9), waves=3, amp=.012) for s in (-1, 1)]
def scatter(name, n, area_, only=None, s=(.8, 1.2), seed=5, avoid=None):
    rnd = random.Random(seed); x0, x1, y0, y1 = area_; out = []
    for _ in range(n):
        x, y = rnd.uniform(x0, x1), rnd.uniform(y0, y1)
        if avoid and avoid(x, y): continue
        out += load(name, (x, y, 0), rnd.uniform(0, 360), rnd.uniform(*s), only=rnd.choice(only) if only else None)
    return out
LEAF = ['grass_medium_01_small_a_LOD0', 'grass_medium_01_small_b_LOD0', 'grass_medium_01_mid_b_LOD0', 'grass_medium_01_mid_c_LOD0']
def paper(w, h, loc, rot=0, lines=8, color=(.86, .84, .78), z=0, hand=False):
    o = [box((w, h, .0012), loc, mat(color, .8), (0, 0, rot))]; M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); ink = mat((.12, .13, .2) if hand else (.25, .25, .25), .9); rnd = random.Random(lines)
    for i in range(lines):
        L = w * rnd.uniform(.4, .8); q = box((L, h * .012, .0004), (0, 0, 0), ink); q.matrix_world = M @ Matrix.Translation((-w * .4 + L / 2, h * (.38 - .8 * i / max(1, lines)), .0009)); o.append(q)
    return o
def mug(loc, color=(.7, .68, .62), r=.04, h=.095, fill=None):
    o = [lathe([(.0001, 0), (r, 0), (r, h), (r - .004, h), (r - .004, .006), (.0001, .006)], loc, mat(color, .35))]
    if fill: o.append(cyl(r - .005, .002, (loc[0], loc[1], loc[2] + h * .8), mat(fill, .1)))
    t = bpy.data.meshes.new('h'); bm = bmesh.new(); M = Matrix.Translation((r + .008, 0, h * .5)) @ Matrix.Rotation(R(90), 4, 'X')
    vs = []; n = 12
    for i in range(n + 1):
        a = -1.6 + 3.2 * i / n; c = Vector((.024 * math.cos(a), .028 * math.sin(a), 0)); vs.append([bm.verts.new(M @ (c + Vector((.0045 * math.cos(b) * math.cos(a), .0045 * math.cos(b) * math.sin(a), .0045 * math.sin(b))))) for b in [k * math.pi / 3 for k in range(6)]])
    for a, b in zip(vs, vs[1:]):
        for k in range(6): bm.faces.new((a[k], a[(k + 1) % 6], b[(k + 1) % 6], b[k]))
    bm.to_mesh(t); bm.free(); o.append(_add(t, 'h', mat(color, .35), loc)); return o
def jacket(loc, color, h=.95, w=.42, rot=0, hood=False):
    """A coat hanging from its loop against a wall behind it (+y)."""
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Translation((0, -.075, .03)); m = tex('rough_linen', .22, tint=tuple(min(1.6, c * (2.1, 1.95, 1.7)[i]) for i, c in enumerate(color)), rough=.95); dk = mat(tuple(c * .28 for c in color), .95); out = []; k = w / .42; rnd = random.Random(int(loc[0] * 97 + loc[1] * 31))
    def lerp(tab, v):
        for (a, *x), (b, *y) in zip(tab, tab[1:]):
            if a <= v <= b: f = (v - a) / (b - a); f = f * f * (3 - 2 * f); return [p + (q - p) * f for p, q in zip(x, y)]
        return tab[-1][1:]
    def tube(tab, path, n, seg, folds, ph, mm):
        vs = []; fs = []
        for i in range(n + 1):
            f = i / n; rx, ry, fo = lerp(tab, f); cx, cy, cz = path(f)
            for j in range(seg):
                a = 2 * math.pi * j / seg; g = 1 + fo * (math.sin(folds * a + ph + 1.2 * f) + .6 * math.sin((folds * 2 - 1) * a + ph * 2 - f * 2)); vs.append((cx + rx * g * math.cos(a), cy + ry * g * math.sin(a), cz + .006 * math.sin(3 * a + ph) * f))
        for i in range(n):
            for j in range(seg): a, b = i * seg + j, i * seg + (j + 1) % seg; fs.append((a, b, b + seg, a + seg))
        me = bpy.data.meshes.new('coat'); me.from_pydata(vs, [], fs); [setattr(p, 'use_smooth', True) for p in me.polygons]; o = _add(me, 'coat', mm); s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .006; s2 = o.modifiers.new('u', 'SUBSURF'); s2.levels = s2.render_levels = 1; o.matrix_world = M; out.append(o)
    tube([(0, .045 * k, .03, 0), (.05, .075 * k, .045, .02), (.14, .185 * k, .07, .02), (.3, .18 * k, .075, .035), (.62, .185 * k, .07, .06), (1, .225 * k, .075, .1)], lambda f: (.012 * math.sin(f * 5), 0, -.02 - h * f), 34, 72, 6, rnd.random() * 6, m)
    for s in (-1, 1): tube([(0, .055, .05, .0), (.12, .066, .058, .04), (.5, .057, .05, .09), (.9, .05, .044, .05), (1, .053, .046, .02)], lambda f, s=s: (s * k * (.165 + .05 * math.sin(f * 2.2)), -.018 - .03 * f, -.11 - .66 * min(h, .95) * f), 20, 28, 3, rnd.random() * 6, m)
    st = box((.018, .006, h * .8), (0, 0, 0), dk, bevel=.002); st.matrix_world = M @ Matrix.Translation((.012, -.078, -.13 - h * .42)); out.append(st)
    for i in range(5): q = cyl(.0085, .006, (0, 0, 0), mat((.12, .08, .05), .35)); q.matrix_world = M @ Matrix.Translation((-.012, -.083, -.2 - h * .15 * i)) @ Matrix.Rotation(R(90), 4, 'X'); out.append(q)
    for s in (-1, 1):
        q = box((.11, .012, .03), (0, 0, 0), m, bevel=.005); q.matrix_world = M @ Matrix.Translation((s * .1, -.078, -h * .62)) @ Matrix.Rotation(R(s * 9), 4, 'Y'); out.append(q)
        if not hood: q = poly([(0, 0), (.085, -.02), (.06, -.13), (.0, -.15)], .012, m, bevel=.004); q.matrix_world = M @ Matrix.Translation((.012, -.07, -.05)) @ Matrix.Diagonal((s, 1, 1, 1)) @ Matrix.Rotation(R(90), 4, 'X') @ Matrix.Rotation(R(-8), 4, 'X'); out.append(q)
    if hood:
        tube([(0, .03, .03, 0), (.12, .09, .06, .03), (.45, .115, .075, .05), (.8, .1, .06, .05), (1, .06, .03, 0)], lambda f: (0, -.06 - .03 * math.sin(f * 3), -.005 - .24 * f), 16, 40, 4, 1, m); q = ball(1, (0, 0, 0), dk); q.matrix_world = M @ Matrix.Translation((0, -.125, -.11)) @ Matrix.Diagonal((.06, .02, .075, 1)); out.append(q)
    return out
def tap(loc, rot=0):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); c = mat((.6, .6, .6), .12, 1)
    for a in (cyl(.014, .26, (0, 0, 0), c), cyl(.011, .2, (0, 0, 0), c)): pass
    bpy.context.scene.collection.objects[-2].matrix_world = M @ Matrix.Translation((0, 0, .13)); bpy.context.scene.collection.objects[-1].matrix_world = M @ Matrix.Translation((0, -.09, .26)) @ Matrix.Rotation(R(90), 4, 'X')
def units(x0, x1, y, m, top, h=.86, d=.6, n=None, face=-1, z0=.1):
    """Row of kitchen units along x with a worktop; fronts toward -y."""
    n = n or max(1, round((x1 - x0) / .6)); w = (x1 - x0) / n; k = mat((.35, .33, .3), .3, .9)
    box((x1 - x0, d - .03, h - z0), ((x0 + x1) / 2, y - d / 2 + .015, (h + z0) / 2), m); box((x1 - x0, d - .1, z0), ((x0 + x1) / 2, y - d / 2 + .05, z0 / 2), mat((.03, .03, .03), .7))
    for i in range(n): box((w - .008, .02, h - z0 - .01), (x0 + w * (i + .5), y - d + .008, (h + z0) / 2), m, bevel=.003); cyl(.006, .12, (x0 + w * (i + .5) + (w / 2 - .05) * (1 if i % 2 else -1), y - d - .025, h - .14), k)
    if top: box((x1 - x0 + .02, d + .03, .035), ((x0 + x1) / 2, y - d / 2 - .01, h + .0175), top, bevel=.004)

def _leaf(w, h, m):
    k = ('leaf', w, h, m.name)
    if k not in _mats:
        me = bpy.data.meshes.new('leaf'); me.from_pydata([(0, 0, 0), (w / 2, h * .45, .2 * w), (0, h, 0), (-w / 2, h * .45, .2 * w)], [], [(0, 1, 2), (0, 2, 3)]); o = _add(me, 'leaf', m); o.location = (0, 0, -50); _mats[k] = o
    return _mats[k]
def _emit(o, inst, n, size, rnd=.5, seed=1, upright=False):
    ps = o.modifiers.new('p', 'PARTICLE_SYSTEM').particle_system; s = ps.settings; s.type = 'HAIR'; s.count = int(n * (.5 if FAST else 1)); s.hair_length = 1; s.render_type = 'OBJECT'; s.instance_object = inst; s.particle_size = size; s.size_random = rnd
    s.use_advanced_hair = True; s.use_rotations = True; s.rotation_mode = 'NOR' if not upright else 'GLOB_Z'; s.phase_factor_random = 2; s.rotation_factor_random = .18 if upright else .45; ps.seed = seed; s.use_modifier_stack = False; return o
def lawn(x0, x1, y0, y1, density=1100, h=.055, z=0, color=(.085, .12, .035)):
    """Real blades of grass."""
    w, d = x1 - x0, y1 - y0; n = int(w * d * density); o = plane(w, d, ((x0 + x1) / 2, (y0 + y1) / 2, z), mat((.06, .065, .03), .95)); bm = bmesh.new(); m = [mat(color, .7), mat((color[0] * 1.5, color[1] * 1.15, color[2]), .7)]
    tuft = bpy.data.meshes.new('tuft'); vs = []; fs = []; r = random.Random(2)
    for i in range(16):
        a = r.uniform(0, 6.28); q = r.uniform(0, .05); x, y = q * math.cos(a), q * math.sin(a); L = r.uniform(.6, 1.2); b = r.uniform(.1, .5) * L; c = r.uniform(0, 6.28); W = .0035; k = len(vs)
        vs += [(x - W * math.sin(c), y + W * math.cos(c), 0), (x + W * math.sin(c), y - W * math.cos(c), 0), (x + b * .35 * h * math.cos(c) + W * .7 * math.sin(c), y + b * .35 * h * math.sin(c) - W * .7 * math.cos(c), L * h * .6), (x + b * h * math.cos(c), y + b * h * math.sin(c), L * h)]; fs += [(k, k + 1, k + 2), (k, k + 2, k + 3)]
    tuft.from_pydata(vs, [], fs); t = _add(tuft, 'tuft', m[0]); tuft.materials.append(m[1]); t.location = (0, 0, -50); t.rotation_euler = (0, 0, 0)
    for i, f in enumerate(tuft.polygons): f.material_index = (i // 2) % 2
    rnd = random.Random(7); n = int(n / 16 * (.6 if FAST else 1)); me = bpy.data.meshes.new('pts'); me.from_pydata([(rnd.uniform(x0, x1), rnd.uniform(y0, y1), z) for _ in range(n)], [], [])
    _points(me, t, .7, 1.35); return o
def _points(me, inst, s0, s1, tilt=.12, full=False):
    """Scatter an object on loose points with geometry nodes."""
    o = bpy.data.objects.new('scatter', me); bpy.context.collection.objects.link(o); g = bpy.data.node_groups.new('sc', 'GeometryNodeTree'); g.interface.new_socket('G', in_out='INPUT', socket_type='NodeSocketGeometry'); g.interface.new_socket('G', in_out='OUTPUT', socket_type='NodeSocketGeometry'); N = g.nodes; L = g.links
    i, u = N.new('NodeGroupInput'), N.new('NodeGroupOutput'); q = N.new('GeometryNodeInstanceOnPoints'); ob = N.new('GeometryNodeObjectInfo'); ob.inputs['Object'].default_value = inst; ob.inputs['As Instance'].default_value = True
    rv = N.new('FunctionNodeRandomValue'); rv.data_type = 'FLOAT_VECTOR'; a = 3.14 if full else tilt; rv.inputs[0].default_value = (-a, -a, -3.14); rv.inputs[1].default_value = (a, a, 3.14); sv = N.new('FunctionNodeRandomValue'); sv.data_type = 'FLOAT'; [s_ for s_ in sv.inputs if s_.name == 'Min' and s_.type == 'VALUE'][0].default_value = s0; [s_ for s_ in sv.inputs if s_.name == 'Max' and s_.type == 'VALUE'][0].default_value = s1
    L.new(i.outputs[0], q.inputs['Points']); L.new(ob.outputs['Geometry'], q.inputs['Instance']); L.new(rv.outputs[0], q.inputs['Rotation']); L.new([s_ for s_ in sv.outputs if s_.type == 'VALUE'][0], q.inputs['Scale']); L.new(q.outputs[0], u.inputs[0]); md = o.modifiers.new('g', 'NODES'); md.node_group = g; return o
def hedge(x0, x1, y0, y1, h, z=0, color=(.035, .06, .02), density=2600, leaf=.05):
    core = box((x1 - x0 - .1, y1 - y0 - .1, h - .05), ((x0 + x1) / 2, (y0 + y1) / 2, z + h / 2), mat((.012, .018, .008), .95)); rnd = random.Random(x0 * 7 + y0); pts = []; w, d = x1 - x0, y1 - y0
    for _ in range(int((2 * h * (w + d) + w * d) * density * (.6 if FAST else 1))):
        f = rnd.choices('fbrlt', (w * h, w * h, d * h, d * h, w * d))[0]; j = rnd.gauss(0, .035); u, v = rnd.random(), rnd.random()
        pts.append({'f': (x0 + u * w, y0 + j, z + v * h), 'b': (x0 + u * w, y1 + j, z + v * h), 'l': (x0 + j, y0 + u * d, z + v * h), 'r': (x1 + j, y0 + u * d, z + v * h), 't': (x0 + u * w, y0 + v * d, z + h + j)}[f])
    me = bpy.data.meshes.new('pts'); me.from_pydata(pts, [], []); k = len(pts) // 3
    for i, c in enumerate((color, (color[0] * 1.6, color[1] * 1.3, color[2]), (color[0] * 2.6, color[1] * 1.25, color[2] * .8))):
        mm = bpy.data.meshes.new('pts'); mm.from_pydata(pts[i * k:(i + 1) * k], [], []); _points(mm, _leaf(leaf * .6, leaf, mat(c, .5)), .6, 1.3, full=True)
    return core
def leaves(n, area_, z=.01, seed=3, size=.07):
    rnd = random.Random(seed); x0, x1, y0, y1 = area_
    for i, c in enumerate(((.35, .16, .02), (.28, .1, .02), (.4, .25, .04))):
        me = bpy.data.meshes.new('pts'); me.from_pydata([(rnd.uniform(x0, x1), rnd.uniform(y0, y1), z) for _ in range(n // 3)], [], []); _points(me, _leaf(size * .8, size, mat(c, .7)), .6, 1.3, .25)

def woodstove(loc, rot=0, lit=False, flue=1.7):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); k = mat((.022, .022, .024), .55, .5); c = mat((.55, .42, .2), .3, 1); out = []
    def put(o, p, r=None): o.matrix_world = M @ Matrix.Translation(p) @ (r or Matrix()); out.append(o)
    put(box((.56, .42, .5), (0, 0, 0), k, bevel=.015), (0, 0, .42)); put(box((.64, .5, .04), (0, 0, 0), k, bevel=.012), (0, 0, .69)); put(box((.6, .46, .03), (0, 0, 0), k, bevel=.01), (0, 0, .165))
    for x in (-.24, .24):
        for y in (-.17, .17): put(cyl(.025, .16, (0, 0, 0), k, r2=.035), (x, y, .08))
    put(box((.42, .025, .34), (0, 0, 0), k, bevel=.01), (0, -.215, .46)); put(box((.32, .01, .22), (0, 0, 0), mat((1, .35, .08), .2, emit=2.5) if lit else mat((.012, .011, .01), .08, coat=1), bevel=.01), (0, -.229, .47)); put(box((.44, .02, .07), (0, 0, 0), k, bevel=.006), (0, -.215, .225)); put(cyl(.009, .09, (0, 0, 0), c), (.17, -.25, .46)); put(cyl(.008, .06, (0, 0, 0), c, rot=(0, 0, 0)), (0, -.235, .225), Matrix.Rotation(R(90), 4, 'Y')); put(cyl(.07, flue, (0, 0, 0), k), (0, .06, .7 + flue / 2)); put(cyl(.08, .05, (0, 0, 0), k), (0, .06, 1.25)); return out
