"""Evidence photographs: one object on the exhibits table, scale beside it."""
from s_town2 import *
from s_cctv import whale
from s_living import *
import s_living, sys
def table(seed, dark=True, scale=True, n='', warm=False):
    reset(seed); plane(6, 6, (0, 0, 0), mat((.05, .055, .06) if dark else (.55, .54, .5), .55, bump=.03)); world((.03, .035, .045), 1); area((-.5, .35, .9), (0, 0, 0), .45, 9, (1, .95, .88)); area((.8, -.2, .6), (0, 0, .05), .6, 3.2, (.8, .9, 1)); area((0, 1.1, .5), (0, 0, .05), .8, 2.5)
def ruler(x, y, rot=0, L=.15):
    M = Matrix.Translation((x, y, .001)) @ Matrix.Rotation(R(rot), 4, 'Z'); q = box((L, .022, .0015), (0, 0, 0), mat((.85, .85, .82), .5)); q.matrix_world = M
    for i in range(int(L * 100)):
        if i % 2 == 0: q = box((.01, .007, .0004), (0, 0, 0), mat((.02, .02, .02), .6)); q.matrix_world = M @ Matrix.Translation((-L / 2 + .005 + .01 * i, .0065, .001))
def shot(name, cam, tgt, lens=50, ex=.3, f=7): camera(cam, tgt, lens, f, tgt); render('ev/' + name, 1000, 750, samples=48, exposure=ex, spots=False)
LEA = lambda c: mat(c, .5, bump=.25)
def glassA(): table(1); wineglass((0, 0, 0), .3); ruler(.0, -.09); shot('glassA', (.18, -.62, .3), (0, 0, .09), 62, .5)
def rack_glass(): table(2); wineglass((0, 0, 0)); cyl(.018, .0006, (0, 0, .0995), mat((.16, .02, .07), .3)); ruler(0, -.09); shot('rack_glass', (-.18, -.62, .32), (0, 0, .09), 62, .5)
def glassB(): table(3); wineglass((0, 0, 0), .5, crystal=True); ruler(0, -.09); shot('glassB', (.12, -.62, .26), (0, 0, .09), 62, .5)
def bottle():
    table(4); load('wine_bottles_01', (0, 0, 0), 20, 1, only='wine_bottles_01_bordeaux'); q = box((.034, .001, .022), (.0, -.0378, .05), mat((.95, .85, .25), .6)); text('$38', .012, (0, -.0386, .046), mat((.05, .05, .05), .6)); ruler(.0, -.12); shot('bottle', (.2, -.95, .36), (0, 0, .15), 62, .5)
def whale_(): table(5, False); whale((0, 0, 0), 24, 1.0); ruler(.0, -.13); text('D. MERCER  2019', .009, (.0, 0, 0), mat((.05, .03, .01), .5)).matrix_world = Matrix.Rotation(R(24), 4, 'Z') @ Matrix.Translation((.0, -.0555, .008)) @ Matrix.Rotation(R(90), 4, 'X'); [ball(random.uniform(.003, .007), (random.uniform(-.11, .11), random.uniform(-.05, .05), .023), mat((.1, .08, .03), 1), (1, 1, .3)) for _ in range(26)]; shot('award', (.12, -.62, .34), (0, 0, .07), 58, .2)
def gloves():
    table(6, False)
    for s, rot, x in ((1, 12, -.075), (-1, -16, .085)):
        M = Matrix.Translation((x, 0, .012)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Diagonal((s, 1, .42, 1)); bm = bmesh.new()
        def cap(a, b, r0, r1):
            a, b = Vector(a), Vector(b); d = b - a; bmesh.ops.create_cone(bm, cap_ends=True, segments=18, radius1=r0, radius2=r1, depth=d.length, matrix=Matrix.Translation((a + b) / 2) @ d.to_track_quat('Z', 'Y').to_matrix().to_4x4()); [bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=r, matrix=Matrix.Translation(p)) for p, r in ((a, r0), (b, r1))]
        for i, (fx, L) in enumerate(((-.03, .062), (-.01, .074), (.011, .07), (.031, .054))): cap((fx * .9, .045, 0), (fx * 1.35, .05 + L, .004 * i), .0115, .0095)
        cap((-.036, -.02, 0), (-.066, .035, .004), .015, .0105); [cap((xx, -.05, 0), (xx * .95, .045, 0), .021, .02) for xx in (-.022, 0, .022)]; [cap((xx, -.1, 0), (xx, -.04, 0), .019, .02) for xx in (-.02, 0, .02)]
        me = bpy.data.meshes.new('glove'); bm.to_mesh(me); bm.free(); o = kit._add(me, 'glove', LEA((.16, .07, .03))); r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = .0028; r.use_smooth_shade = True; sm = o.modifiers.new('s', 'SMOOTH'); sm.iterations = 4; o.matrix_world = M
        cf = cyl(.043, .008, (0, 0, 0), mat((.5, .4, .28), .95, bump=.5)); cf.matrix_world = M @ Matrix.Translation((0, -.119, 0)) @ Matrix.Rotation(R(90), 4, 'X') @ Matrix.Diagonal((1, .5, 1, 1))
        if s == -1: [(lambda b: setattr(b, 'matrix_world', M @ Matrix.Translation((random.uniform(-.018, .018), random.uniform(-.045, .035), .019)) @ Matrix.Diagonal((1, 1, .18, 1))))(ball(random.uniform(.008, .018), (0, 0, 0), mat((.035, .01, .006), .75))) for _ in range(9)]
    ruler(0, -.17); shot('gloves', (.08, -.5, .55), (0, -.01, .0), 50, .1)
def phone_():
    table(7, False); q = poly([(-.036, -.075), (.036, -.075), (.036, .075), (-.036, .075)], .009, mat((.03, .05, .09), .35, coat=.3), bevel=.005); q.matrix_world = Matrix.Rotation(R(14), 4, 'Z'); W = mat((.85, .85, .8), .7); M = Matrix.Rotation(R(14), 4, 'Z') @ Matrix.Translation((0, -.022, .0093))
    for x, y, L, a in ((0, -.012, .03, 0), (0, .008, .03, 0), (-.015, -.002, .02, 90), (.015, -.002, .02, 90), (-.008, .0155, .022, 43), (.008, .0155, .022, -43), (.002, -.007, .01, 90)): b = box((L, .0014, .0003), (0, 0, 0), W); b.matrix_world = M @ Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(a), 4, 'Z')
    for i in range(3): c = cyl(.0065, .002, (0, 0, 0), mat((.01, .01, .012), .05, coat=1)); c.matrix_world = Matrix.Rotation(R(14), 4, 'Z') @ Matrix.Translation((-.021 + .0 * i, .058 - .016 * i, .0095))
    for a in (20, 45, 75): b = box((.022, .0005, .0004), (0, 0, 0), W); b.matrix_world = Matrix.Rotation(R(14), 4, 'Z') @ Matrix.Translation((.031, .068, .0092)) @ Matrix.Rotation(R(a + 180), 4, 'Z') @ Matrix.Translation((.006, 0, 0))
    ruler(0, -.115); shot('phone', (.03, -.3, .34), (0, -.01, 0), 52, .1)
def po_key():
    table(8, False); b = mat((.62, .44, .15), .28, 1); M = Matrix.Rotation(R(24), 4, 'Z'); parts = [cyl(.0115, .0019, (-.016, 0, .0012), b), box((.033, .0072, .0019), (.0105, 0, .0012), b, bevel=.0003)]
    for i, d in enumerate((.0022, .0035, .0012, .003, .0018)): parts.append(box((.0032, d, .0021), (.004 + .0045 * i, .0036 - d / 2 + .0005, .0012), mat((.5, .49, .46), .55)))
    parts.append(cyl(.003, .0024, (-.0235, 0, .0012), mat((.3, .3, .28), .6))); parts.append(text('118', .0068, (-.0145, -.0022, .0023), mat((.12, .07, .02), .6), (0, 0, 0))); [setattr(q, 'matrix_world', M @ q.matrix_world) for q in parts if (bpy.context.view_layer.update() or True)]; ruler(0, -.035, 0, .06); shot('po_key', (.01, -.1, .115), (0, -.006, 0), 52, .1, 9)
def chip():
    table(9); g = mat((.28, .02, .03), .4); w = mat((.8, .78, .7), .45); cyl(.0195, .0033, (0, 0, .0017), g); [box((.005, .0072, .0035), (.0175 * math.cos(R(60 * i)), .0175 * math.sin(R(60 * i)), .00175), w, (0, 0, 60 * i + 0)) for i in range(6)]; cyl(.0125, .0037, (0, 0, .0019), w); text('5', .013, (0, -.0046, .0039), g, (0, 0, 0)); text('GRAND MERIDIAN', .0026, (0, .0065, .0039), g, (0, 0, 0)); ruler(0, -.035, 0, .06); shot('casino_chip', (.02, -.1, .1), (0, -.006, 0), 52, .5, 9)
def boot():
    reset(10); plane(3, 3, (0, 0, 0), tex('granite_tile', 1.2, tint=(.8, .8, .78))); mud = mat((.13, .085, .05), 1, bump=.9); rn = random.Random(4); O = lambda y: .052 * (1 - .22 * math.exp(-((y + .02) / .05) ** 2)) * max(0, 1 - ((y) / .157) ** 6) ** .5
    for i in range(15):
        y = -.143 + .0205 * i
        if -.05 < y < -.02: continue
        w = O(y)
        for s in (-1, 1): q = box((w * .8, .011, .0035), (s * w * .47, y, .0018), mud, (0, 0, s * 24), bevel=.001)
    for _ in range(50): ball(rn.uniform(.001, .005), (rn.uniform(-.08, .08), rn.uniform(-.18, .18), .001), mud, (1, 1, .5))
    world((.05, .055, .065), 1); area((-.9, .3, .25), (0, 0, 0), .3, 9, (1, .96, .9)); area((.3, -.3, 1), (0, 0, 0), .8, 4); ruler(.1, 0, 90, .3); marker(6, (-.14, .1, 0), 10); shot('bootprint', (.0, -.42, .62), (.0, -.005, 0), 50, .3)
CL = lambda c: mat(tuple(min(.85, v * .62) for v in c), .95, bump=.35)
def suitcase():
    table(11, False); k = mat((.05, .1, .14), .45, bump=.1); li = tex('rough_linen', .3, tint=(.5, .48, .42)); w, d, h = .66, .44, .15
    def shell(M, mm=k):
        for s, p in (((w, d, .012), (0, 0, .006)), ((w, .012, h), (0, d / 2, h / 2)), ((w, .012, h), (0, -d / 2, h / 2)), ((.012, d, h), (w / 2, 0, h / 2)), ((.012, d, h), (-w / 2, 0, h / 2))): q = box(s, (0, 0, 0), mm, bevel=.004); q.matrix_world = M @ Matrix.Translation(p)
        q = box((w - .03, d - .03, .004), (0, 0, 0), li); q.matrix_world = M @ Matrix.Translation((0, 0, .016))
    shell(Matrix()); shell(Matrix.Translation((0, d / 2 + .005, h)) @ Matrix.Rotation(R(78), 4, 'X') @ Matrix.Translation((0, d / 2, 0)) @ Matrix.Translation((0, 0, h)) @ Matrix.Diagonal((1, 1, -1, 1)))
    lab = Matrix.Translation((0, d / 2 + .005, h)) @ Matrix.Rotation(R(78), 4, 'X'); q = box((.15, .09, .001), (0, 0, 0), mat((.85, .82, .72), .8)); q.matrix_world = lab @ Matrix.Translation((.17, d * .62, h - .022))
    for n, (x, y, c) in enumerate(((-.19, .09, (1.1, 1.05, .95)), (-.19, -.11, (.5, .7, .85)), (.04, .09, (.95, .8, .6)), (.04, -.11, (1.1, 1.1, 1.1)))):
        for j in range(4): q = box((.2, .17, .022), (x + random.uniform(-.006, .006), y + random.uniform(-.006, .006), .03 + .026 * j), CL(tuple(v * (1 - .08 * (j % 2)) for v in c)), (random.uniform(-2, 2), 0, random.uniform(-3, 3)), bevel=.01)
    for s in (-1, 1):
        q = poly([(.034 * math.cos(a) * (1 - .15 * math.sin(a)), .11 * math.sin(a)) for a in [2 * math.pi * i / 30 for i in range(30)]], .014, mat((.35, .19, .09), .6), bevel=.003); q.matrix_world = Matrix.Translation((.225 + .037 * s, .08, .105)) @ Matrix.Rotation(R(4 * s), 4, 'Z'); st = cyl(.034, .016, (0, 0, 0), mat((.2, .09, .04), .5)); st.matrix_world = Matrix.Translation((.225 + .037 * s, .115, .12)) @ Matrix.Rotation(R(90), 4, 'X') @ Matrix.Diagonal((1, .6, 1, 1))
    box((.2, .17, .085), (.235, .08, .06), CL((.8, .5, .45)), bevel=.012); box((.2, .17, .09), (.235, -.11, .06), CL((.3, .4, .45)), bevel=.012); M = Matrix.Translation((.2, -.11, .125)) @ Matrix.Rotation(R(20), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X'); q = cyl(.024, .13, (0, 0, 0), mat((.95, .62, .08), .35)); q.matrix_world = M; q = cyl(.014, .025, (0, 0, 0), mat((.9, .9, .88), .4)); q.matrix_world = M @ Matrix.Translation((0, 0, -.077))
    q = box((.05, .05, .04), (.29, -.12, .125), mat((.9, .9, .88), .4), (0, 0, 15), bevel=.006); [(lambda b: setattr(b, 'matrix_world', Matrix.Translation((.29, -.12, .145)) @ Matrix.Rotation(R(15), 4, 'Z') @ Matrix.Translation((s * .01, 0, .008)) @ Matrix.Rotation(R(30 * s), 4, 'Z')))(box((.0025, .014, .018), (0, 0, 0), CHROME())) for s in (-1, 1)]
    shot('suitcase', (.3, -1.15, .95), (0, .06, .1), 50, .1)
def tray():
    build(True, False); [setattr(o, 'hide_render', True) for k in ('lit', 'b', 'mag') for o in K[k]]; z = .418; c = mat((.16, .13, .1), .8); a = wineglass((2.55, 2.5, z)); cyl(.048, .003, (2.55, 2.5, z + .0005), c); [setattr(o, 'hide_render', True) for o in K['a'] + K['coast'][1:]]; wineglass((3.12, 2.45, z)); area((3.2, 3.4, 1.7), (2.8, 2.5, .4), .6, 30, (1, .8, .55)); camera((2.9, 3.75, 1.35), (2.82, 2.5, .42), 38); render('ev/tray_photo', 1000, 750, samples=48, exposure=.5, spots=False)
def mark():
    build(); area((4.4, 3.6, 2.0), (5.3, 5.1, 1.3), .4, 30, (1, .9, .78)); area((5.5, 4.4, 1.36), (5.36, 5.03, 1.27), .1, 2.2, (1, 1, 1)); marker(3, (5.62, 4.98, 1.267), -12, .8); ruler(5.36, 4.935, 0); camera((5.3, 4.1, 1.66), (5.34, 5.02, 1.28), 46, 7, (5.36, 5.03, 1.27)); render('ev/shelf_mark', 1000, 750, samples=48, exposure=.5, spots=False)
def awardp():
    build(True, False); W = whale((5.36, 5.02, 1.266), 170); area((4.2, 3.0, 2.3), (4.9, 4.8, 1.4), .7, 70, (1, .86, .68)); figure((4.5, 3.75, 0), 65, 1.8, 'stand', top=(.2, .26, .32), legs=(.05, .05, .07), hair=(.07, .045, .03), skin=(.6, .42, .33), build=.95); camera((5.0, 2.3, 1.45), (5.08, 5, 1.36), 56, .9, (5.3, 5, 1.35)); render('ev/award_photo', 1000, 750, samples=48, exposure=.6, spots=False)
def clock():
    import s_mercer; old = s_mercer.render; s_mercer.render = lambda *a, **k: None; s_mercer.bedroom(); s_mercer.render = old; area((3.3, 3.2, 1.5), (3.6, 4, .85), .3, 7, (1, .9, .75)); camera((3.62, 3.3, 1.0), (3.6, 4.02, .86), 46, 6, (3.6, 4.02, .86)); render('ev/clock', 1000, 750, samples=48, exposure=.6, spots=False)
def coat():
    reset(12); wall(4, 4, (-2, 0, -1), mat((.5, .52, .52), .9), 0); jacket((0, 0, 1.78), (.8, .5, .25), h=1.05, hood=True); cyl(.012, .5, (0, -.07, 1.82), CHROME(), (0, 90, 0)); world((.04, .045, .05), 1); area((-1.3, -1.4, 2.4), (0, 0, 1.2), .8, 60, (1, .95, .88)); area((1.5, -1.2, 1.4), (0, 0, 1.2), .8, 22, (.8, .9, 1)); [box((.02, .002, .1), (.42, -.005, .6 + .2 * i), mat((.05, .05, .05) if i % 2 else (.9, .9, .9), .6)) for i in range(8)]; camera((.0, -2.6, 1.32), (0, 0, 1.24), 52); render('ev/coat', 1000, 750, samples=48, exposure=-.1, spots=False)
def ash():
    table(13); rn = random.Random(5); box((.3, .2, .004), (0, 0, .003), mat((.2, .2, .21), .5, .8), bevel=.002); [box(s, p, mat((.2, .2, .21), .5, .8)) for s, p in (((.3, .004, .03), (0, .1, .015)), ((.3, .004, .03), (0, -.1, .015)), ((.004, .2, .03), (.15, 0, .015)), ((.004, .2, .03), (-.15, 0, .015)))]
    for _ in range(420): r_ = rn.uniform(.0015, .006); c = rn.uniform(.01, .2); ball(r_, (rn.uniform(-.14, .14), rn.uniform(-.09, .09), .006 + rn.uniform(0, .004)), mat((c, c, c * .96), 1), (1, 1, .35))
    def flake(x, y, z, r_, rot, col, seed):
        rr = random.Random(seed); pts = [((r_ * (1 + rr.uniform(-.28, .2))) * math.cos(2 * math.pi * k / 26) * 1.35, (r_ * (1 + rr.uniform(-.3, .2))) * math.sin(2 * math.pi * k / 26)) for k in range(26)]; q = poly(pts, .0006, mat(col, .9)); q.matrix_world = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Rotation(R(4), 4, 'X'); return q
    for i in range(16): flake(rn.uniform(-.12, .12), rn.uniform(-.07, .07), .011 + .0008 * i, rn.uniform(.012, .03), rn.uniform(0, 360), (.018, .017, .016), i)
    flake(0, -.01, .0285, .036, 8, (.02, .016, .012), 40); flake(0, -.01, .0295, .03, 8, (.55, .42, .26), 41)
    for s, x, y in (('LDER SUR', -.0, .004), ('0417', -.01, -.008), ('JP', .018, -.008)): t = text(s, .009, (0, 0, 0), mat((.03, .03, .03), .9)); t.matrix_world = Matrix.Translation((0, -.01, .0325)) @ Matrix.Rotation(R(8), 4, 'Z') @ Matrix.Rotation(R(4), 4, 'X') @ Matrix.Translation((x, y, .0006))
    shot('stove_ash', (.02, -.25, .24), (0, -.008, .02), 52, .5)
def laptop():
    table(14); k = mat((.3, .31, .32), .35, .9); bl_ = mat((.015, .015, .016), .5); box((.31, .215, .014), (0, 0, .008), k, bevel=.004); [box((.0155, .0145, .002), (-.126 + .018 * (i % 15), .078 - .0185 * (i // 15), .016), bl_, bevel=.0005) for i in range(75)]; box((.1, .062, .001), (0, -.062, .0156), mat((.36, .37, .38), .3, .8)); M = Matrix.Translation((0, .105, .015)) @ Matrix.Rotation(R(-14), 4, 'X'); q = box((.31, .006, .205), (0, 0, 0), k, bevel=.003); q.matrix_world = M @ Matrix.Translation((0, 0, .103)); q = plane(.296, .186, (0, 0, 0), mat((.05, .09, .13), .2, emit=.9)); q.matrix_world = M @ Matrix.Translation((0, -.0036, .105)) @ Matrix.Rotation(R(90), 4, 'X'); q = cyl(.016, .0005, (0, 0, 0), mat((.5, .6, .65), .3, emit=1)); q.matrix_world = M @ Matrix.Translation((0, -.0042, .125)) @ Matrix.Rotation(R(90), 4, 'X'); q = box((.07, .0005, .011), (0, 0, 0), mat((.7, .75, .78), .3, emit=1)); q.matrix_world = M @ Matrix.Translation((0, -.0042, .085))
    shot('laptop', (.22, -.62, .42), (0, .03, .07), 50, .4)
def shoes():
    import s_town2; old = s_town2.render; s_town2.render = lambda *a, **k: None; utility(); s_town2.render = old; area((1.5, 1.3, 1.2), (1.95, 1.9, 0), .4, 9, (1, .95, .88)); ruler(1.95, 1.72, -4); camera((2.02, 1.28, .62), (1.95, 1.91, .03), 52, 8, (1.95, 1.9, .04)); render('ev/shoes', 1000, 750, samples=48, exposure=.6, spots=False)
def crystal():
    table(15); vel = tex('velour_velvet', .4, tint=(.22, .05, .07)); w = tex('dark_wood', .5, tint=(.8, .5, .4)); box((.44, .3, .03), (0, 0, .02), vel); [box(s, p, w, bevel=.003) for s, p in (((.46, .012, .07), (0, .156, .035)), ((.46, .012, .07), (0, -.156, .035)), ((.012, .3, .07), (.227, 0, .035)), ((.012, .3, .07), (-.227, 0, .035)))]; M = Matrix.Translation((0, .162, .07)) @ Matrix.Rotation(R(-16), 4, 'X'); q = box((.46, .014, .3), (0, 0, 0), w, bevel=.003); q.matrix_world = M @ Matrix.Translation((0, 0, .15)); q = box((.42, .004, .26), (0, 0, 0), tex('velour_velvet', .4, tint=(.3, .07, .1))); q.matrix_world = M @ Matrix.Translation((0, -.009, .15)); t = text('ALDRIDGE & CO · CRYSTAL', .012, (0, 0, 0), mat((.6, .45, .18), .3, 1)); t.matrix_world = M @ Matrix.Translation((0, -.012, .15)) @ Matrix.Rotation(R(90), 4, 'X') if 0 else M @ Matrix.Translation((0, -.9, 0))
    for i in range(6):
        x, y = -.145 + .145 * (i % 3), .07 - .14 * (i // 3)
        if i == 4: cyl(.037, .002, (x, y, .0355), mat((.03, .008, .01), 1)); continue
        wineglass((x, y, .036), 0, .2, crystal=True, m=None)
    shot('crystal_set', (.28, -.95, .68), (0, .02, .1), 52, .7)
S = dict(tray=tray, mark=mark, awardp=awardp, clock=clock, glassA=glassA, rack_glass=rack_glass, glassB=glassB, bottle=bottle, award=whale_, gloves=gloves, phone=phone_, po_key=po_key, chip=chip, boot=boot, suitcase=suitcase, coat=coat, ash=ash, laptop=laptop, shoes=shoes, crystal=crystal)
if __name__ == '__main__':
    for a in sys.argv[1:]: S[a]()
