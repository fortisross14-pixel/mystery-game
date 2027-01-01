from kit import *
import kit
MT = lambda: mat((.03, .03, .032), .4, .8)
CHROME = lambda: mat((.6, .6, .62), .15, 1)
def desk(x, y, w=1.6, d=.75, m=None, h=.74):
    m = m or tex('oak_veneer_01', 1, tint=(.7, .58, .46)); o = [box((w, d, .035), (x, y, h), m, bevel=.005)] + [box((.04, d - .08, h - .02), (x + s * (w / 2 - .05), y, (h - .02) / 2), MT()) for s in (-1, 1)]; return o, h + .018
def monitor(loc, rot=0, w=.56, img=None, e=0, col=(.02, .025, .03)):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); k = mat((.03, .03, .032), .4); o = []
    def b(s, p, m, r=0): q = box(s, (0, 0, 0), m, bevel=.004); q.matrix_world = M @ Matrix.Translation(p) @ Matrix.Rotation(R(r), 4, 'X'); o.append(q)
    b((.22, .17, .012), (0, 0, .006), k); b((.04, .03, .16), (0, .02, .09), k); b((w, .03, w * .6), (0, 0, .13 + w * .3), k)
    q = plane(w - .02, w * .6 - .025, (0, 0, 0), image_mat(img, emit=e) if img else mat(col, .12)); q.matrix_world = M @ Matrix.Translation((0, -.0165, .13 + w * .3)) @ Matrix.Rotation(R(90), 4, 'X'); o.append(q); return o
def phone(loc, rot=0, color=(.06, .06, .065), light=False):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); m = mat(color, .35); o = []
    def put(q, T): q.matrix_world = M @ T; o.append(q)
    put(poly([(-.1, 0), (.1, 0), (.1, .025), (-.1, .07)], .2, m, bevel=.006), Matrix.Translation((.1, 0, 0)) @ Matrix.Rotation(R(90), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X') @ Matrix.Translation((0, 0, -.0)))
    for y in range(4):
        for x in range(3): put(box((.018, .014, .006), (0, 0, 0), mat((.5, .5, .5), .5), bevel=.002), Matrix.Translation((.02 + .028 * x, -.06 + .026 * y, .034 + .0115 * y)) @ Matrix.Rotation(R(13), 4, 'X'))
    put(box((.05, .2, .03), (0, 0, 0), m, bevel=.012), Matrix.Translation((-.065, 0, .078)) @ Matrix.Rotation(R(13), 4, 'X'))
    for y in (-.08, .08): put(box((.055, .05, .035), (0, 0, 0), m, bevel=.014), Matrix.Translation((-.065, y, .062 + y * .22)) @ Matrix.Rotation(R(13), 4, 'X'))
    if light: put(box((.02, .008, .006), (0, 0, 0), mat((1, .12, .05), .4, emit=14)), Matrix.Translation((.05, .07, .072)))
    return o
def officechair(loc, rot=0, color=(.05, .055, .06)):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); m = mat(color, .8); k = MT(); o = []
    def put(q, T): q.matrix_world = M @ T; o.append(q)
    put(box((.48, .47, .07), (0, 0, 0), m, bevel=.03), Matrix.Translation((0, 0, .47))); put(box((.44, .06, .5), (0, 0, 0), m, bevel=.03), Matrix.Translation((0, .25, .85)) @ Matrix.Rotation(R(-8), 4, 'X')); put(box((.05, .03, .4), (0, 0, 0), k), Matrix.Translation((0, .27, .58))); put(cyl(.025, .36, (0, 0, 0), k), Matrix.Translation((0, 0, .26)))
    for a in range(5): put(box((.3, .035, .025), (0, 0, 0), k), Matrix.Rotation(R(72 * a), 4, 'Z') @ Matrix.Translation((.15, 0, .085))); put(ball(.03, (0, 0, 0), k), Matrix.Rotation(R(72 * a), 4, 'Z') @ Matrix.Translation((.3, 0, .035)))
    return o
def binder(loc, w, h, d, color, rot=0, label=True):
    M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z'); q = box((w, d, h), (0, 0, 0), mat(color, .6), bevel=.003); q.matrix_world = M @ Matrix.Translation((0, 0, h / 2)); o = [q]
    if label: l = box((w * .7, .001, h * .35), (0, 0, 0), mat((.85, .84, .78), .8)); l.matrix_world = M @ Matrix.Translation((0, -d / 2 - .0006, h * .6)); o.append(l)
    return o
def pendant(x, y, z, H, e=14, color=(1, .74, .45), r=.16, shade=(.03, .05, .045)):
    cyl(.004, H - z, (x, y, (H + z) / 2), MT()); lathe([(.02, .16), (.05, .15), (r, 0), (r - .006, 0), (.045, .142), (.0001, .145)], (x, y, z), mat(shade, .4)); ball(.035, (x, y, z + .05), mat(color, .5, emit=18)).visible_shadow = False; spot((x, y, z + .04), (x, y, 0), e * 5, 130, color, .6, .05); point((x, y, z - .06), e * .25, color)

def whitlow():
    reset(21); W, D, H = 4.8, 4.0, 2.6; wm = tex('painted_plaster_wall', 2.2, tint=(.66, .56, .5)); room(W, D, H, wm, tex('dirty_carpet', 1.2, tint=(.6, .45, .42)), back=[(1.5, 3.5, .8, 2.15)]); window(2.0, 1.35, (2.5, D, .8), 0, bars=(3, 0)); backdrop('view_mercer', 'back', D, W, z=1.75, e=1.25, off=2.6, size=(7.6, 4.3), at=2.35); spotit('window', [(1.5, D, .75), (3.5, D, 2.15)])
    lace = mat((.85, .84, .8), .9, alpha=.35); curtain(.55, 1.5, (1.75, D - .06, .72), lace, waves=8, amp=.02); curtain(.55, 1.5, (3.25, D - .06, .72), lace, waves=8, amp=.02); c = tex('velour_velvet', .5, tint=(.5, .2, .2)); curtain(.4, 2.3, (1.25, D - .12, .05), c, waves=4); curtain(.4, 2.3, (3.75, D - .12, .05), c, waves=4); box((.6, .24, .07), (2.5, D - .16, .86), tex('wool_boucle', .3, tint=(.5, .3, .25)), (6, 0, 2), bevel=.03)
    # upright piano on the left wall
    w = tex('dark_wood', 1, tint=(.75, .5, .36)); pw = mat((.11, .045, .02), .18, coat=.6); py = 2.35; P = [box((.32, 1.5, 1.2), (.18, py, .6), pw, bevel=.01), box((.3, 1.5, .1), (.45, py, .66), pw, bevel=.008), box((.38, 1.56, .03), (.2, py, 1.215), pw, bevel=.006)]
    for s in (-1, 1): P.append(box((.06, .06, .62), (.56, py + s * .7, .31), pw, bevel=.01)); P.append(box((.3, .04, .16), (.45, py + s * .73, .72), pw, bevel=.01))
    for i in range(36): box((.15, .0375, .02), (.5, py - .69 + .0395 * i, .725), mat((.86, .84, .76), .2), bevel=.002)
    for i in range(36):
        if i % 7 not in (2, 6): box((.09, .02, .02), (.465, py - .67 + .0395 * i, .745), mat((.01, .01, .01), .2), bevel=.002)
    for s in (-.5, .5): q = paper(.23, .31, (0, 0, 0), 0, 9); M = Matrix.Translation((.37, py + s * .235, 1.0)) @ Matrix.Rotation(R(90), 4, 'Z') @ Matrix.Rotation(R(76), 4, 'X'); [setattr(o, 'matrix_world', M @ o.matrix_world) for o in q]
    spotit('piano', P); st = cyl(.19, .07, (.95, py, .5), mat((.2, .04, .05), .8)); cyl(.03, .46, (.95, py, .25), pw); cyl(.16, .03, (.95, py, .02), pw)
    spotit('wclock', load('vintage_grandfather_clock_01', (4.35, D - .28, 0), 0)); load('potted_plant_04', (.2, 2.95, 1.23)); fr = []
    for i, (y, z, a, b) in enumerate(((1.55, 1.75, .2, .26), (1.95, 1.85, .26, .2), (2.4, 1.75, .2, .28), (2.85, 1.85, .26, .2), (3.25, 1.72, .2, .26), (1.95, 1.52, .2, .18), (2.85, 1.52, .2, .18))): fr += frame(a, b, (.01, y, z), 90, img=f'assets/gen/{("ph_family", "ph_award", "ph_wedding")[i % 3]}.png', fm=mat((.35, .24, .1), .35, .7), matw=.015)
    spotit('photos', fr); load('Sofa_01', (3.6, 1.5, 0), -75, 1, tint=(.8, .6, .55)); load('side_table_01', (4.3, 2.6, 0), 0, .9); load('tea_set_01', (4.3, 2.6, .5), 20, .5)
    area((2.5, D + .3, 1.7), (2.4, 1, .6), 2, 90, (.85, .9, 1), 1.3); point((4.2, 1.7, 1.7), 30, (1, .76, .5), .15); area((2, .1, 2.3), (2, 3.5, .8), 2, 20, (1, .9, .78)); camera((2.9, .1, 1.5), (2.05, 3.6, 1.15), 21); render('whitlow_front', exposure=.6)

def office_shell(W, D, H, seed, holes, floor=None):
    reset(seed); wm = tex('factory_brick', 1.7, tint=(.82, .78, .74)); room(W, D, H, wm, floor or tex('wood_floor', 1.8, tint=(.75, .64, .54)), back=holes, trim=mat((.08, .09, .09), .5), ceil=mat((.55, .54, .5), .9))
    for h in holes: window(h[1] - h[0], h[3] - h[2], ((h[0] + h[1]) / 2, D, h[2]), 0, mat((.05, .06, .06), .4, .5), bars=(3, 2))
    for i in range(3): box((.16, D + 1, .22), (W * (i + .5) / 3, D / 2 - .5, H - .11), tex('dark_wood', 1.2, tint=(.8, .65, .5)))
def studio():
    W, D, H = 8.5, 6.5, 3.5; office_shell(W, D, H, 22, [(1.0, 3.3, 1.0, 2.9), (4.0, 6.3, 1.0, 2.9)]); backdrop('bg_canary_wharf_240', 'back', D, W, z=2.2, size=(12, 6.7), e=1.3, off=3)
    for i, (x, y) in enumerate(((1.6, 4.9), (4.1, 5.0), (6.4, 5.0))):
        _, z = desk(x, y); monitor((x - .2, y + .12, z), 8, img='assets/gen/plan_a.png' if i == 1 else None, e=.7); officechair((x + .1, y - .75, 0), 200 + 30 * i); box((.42, .14, .015), (x - .2, y - .18, z + .008), mat((.1, .1, .1), .5), bevel=.004); mug((x + .5, y, z), ((.5, .2, .12), (.12, .2, .28), (.6, .58, .5))[i]); paper(.21, .3, (x + .5, y - .2, z + .001), 10 * i); load('industrial_pipe_lamp', (x + .68, y + .2, z), 40, 1)
    # Marcus's desk, nearest: a foot of paper
    ds, z = desk(2.25, 2.55, 1.9, .85); rnd = random.Random(3); tr = [box((.34, .26, .015), (2.78, 2.55, z + .008), MT())]
    for i in range(60): tr.append(box((rnd.uniform(.2, .3), rnd.uniform(.15, .215), .0042), (2.78 + rnd.uniform(-.025, .025), 2.55 + rnd.uniform(-.02, .02), z + .02 + .0045 * i), mat(rnd.choice([(.86, .85, .8), (.8, .78, .7), (.75, .8, .82), (.85, .76, .6)]), .8), (0, 0, rnd.uniform(-14, 14))))
    spotit('tray', tr); monitor((2.2, 2.75, z), -12); mug((2.4, 2.35, z), (.15, .25, .2), fill=(.06, .03, .02)); mug((2.52, 2.62, z), (.55, .5, .42)); mug((2.02, 2.35, z), (.3, .1, .08)); paper(.3, .21, (2.4, 2.4, z + .001), 14, 5, hand=True); paper(.21, .3, (2.95, 2.3, z + .003), -24, 9); load('round_spectacles', (2.3, 2.5, z + .003), 30)
    # the model
    tx, ty = 5.3, 2.8; tt = box((1.9, 1.1, .05), (tx, ty, .86), tex('plywood', 1), bevel=.004); [box((.05, .05, .84), (tx + a * .85, ty + b * .45, .42), MT()) for a in (-1, 1) for b in (-1, 1)]; mo = [tt, box((1.7, .95, .012), (tx, ty, .891), mat((.42, .46, .34), .9))]; wh, ca = mat((.85, .84, .8), .7), mat((.55, .42, .28), .8); box((1.7, .2, .002), (tx, ty, .898), mat((.5, .5, .5), .9))
    for r_ in (-1, 1):
        for i in range(6): hx, hy = tx - .68 + .27 * i, ty + r_ * .27; mo.append(box((.2, .17, .12), (hx, hy, .957), wh)); g = poly([(-.1, 0), (0, .075), (.1, 0)], .2, ca); g.matrix_world = Matrix.Translation((hx - .105, hy, 1.017)) @ Matrix(((0, 0, 1.05, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1))); mo.append(g); box((.03, .002, .05), (hx, hy - r_ * .086, .925), mat((.3, .12, .08), .7)); ball(.03, (hx + .13, hy + r_ * .12, .94), mat((.25, .32, .18), .95), (1, 1, 1.3))
    box((.018, .007, .009), (tx - .28, ty + .39, .908), mat((.2, .1, .04), .8)); ball(.005, (tx - .268, ty + .39, .916), mat((.2, .1, .04), .8)); spotit('model', mo)
    # plan chest + staff board + camera on the right wall
    pc = [box((.75, 1.5, .95), (W - .4, 4.3, .48), mat((.16, .2, .18), .45, .3), bevel=.006)]
    for i in range(8): pc.append(box((.015, 1.44, .1), (W - .78, 4.3, .1 + .112 * i), mat((.19, .24, .22), .45, .3), bevel=.003)); [box((.012, .16, .018), (W - .795, 4.3 + s * .42, .1 + .112 * i), CHROME()) for s in (-1, 1)]
    spotit('plans', pc); [cyl(.03, .8, (W - .4 + .05 * i, 4.0 + .12 * i, .99 + .005 * i), mat((.8, .78, .7), .8), (90, 0, 20 - 12 * i)) for i in range(4)]
    bo = [box((.03, 1.05, .75), (W - .02, 4.35, 1.85), mat((.85, .85, .82), .3), bevel=.004)]
    for i in range(11): box((.002, .42, .022), (W - .037, 4.58, 2.13 - .056 * i), mat((.12, .14, .2), .8)); cyl(.013, .006, (W - .039, 4.15 - (.16 if i in (0, 4, 7) else 0), 2.13 - .056 * i), mat((.1, .4, .18) if i not in (0, 4, 7) else (.6, .08, .05), .4), (0, 90, 0))
    spotit('board', bo); dd = door((7.15, D - .02, 0), 0, .9, 2.1, (.08, .1, .1)); spotit('cam', load('security_camera_01', (7.15, D - .3, 2.42), 20, 1.0)); load('calathea_orbifolia_01', (.5, 5.6, 0), 0, .5); load('potted_plant_01', (.6, 3.9, 0), 0, 1.2)
    for x, y in ((2.2, 2.6), (5.3, 2.8), (2.4, 5), (6.2, 5)): pendant(x, y, 2.25, H, 8)
    area((2.1, D + .3, 2.1), (2.6, 2, .8), 2.2, 130, (.8, .9, 1), 1.8); area((5.2, D + .3, 2.1), (5, 2, .8), 2.2, 130, (.8, .9, 1), 1.8); area((4, .2, 3.2), (4, 4, .8), 3, 50, (1, .9, .8)); camera((3.5, .25, 1.72), (4.45, 4.3, 1.28), 20); render('office_studio', exposure=.35)
def daniel():
    W, D, H = 4.4, 4.2, 3.0; office_shell(W, D, H, 23, [(.9, 2.7, 1.0, 2.5)]); backdrop('bg_canary_wharf_240', 'back', D, W, z=2.0, size=(9, 5), e=1.2, off=2.6); _, z = desk(2.0, 2.75, 1.9, .9)
    spotit('phone', phone((1.35, 2.65, z), -18, light=True)); sk = [box((.3, .21, .012), (2.25, 2.5, z + .006), mat((.05, .05, .05), .7), (0, 0, -8), bevel=.002), *paper(.28, .2, (2.25, 2.5, z + .013), -8, 0, (.88, .86, .78))]; rot = R(-8); ink = mat((.1, .1, .12), .9)
    for i in range(4):
        hx, hy = -.09 + .06 * i, (.03 if i % 2 else -.02); M = Matrix.Translation((2.25, 2.5, z + .0148)) @ Matrix.Rotation(rot, 4, 'Z')
        for (x, y, L, a) in ((0, -.02, .04, 0), (0, .01, .04, 0), (-.02, -.005, .03, 90), (.02, -.005, .03, 90), (-.011, .02, .029, 42), (.011, .02, .029, -42)): q = box((L, .0016, .0006), (0, 0, 0), ink); q.matrix_world = M @ Matrix.Translation((hx + x, hy + y, 0)) @ Matrix.Rotation(R(a), 4, 'Z')
    spotit('sketch', sk); load('stationery_supplies', (2.75, 2.9, z), 10); monitor((1.9, 2.95, z), 4); load('desk_lamp_arm_01', (2.7, 3.02, z), 150, .6); point((2.45, 2.85, z + .36), 6, (1, .8, .5), .04)
    pl = [box((1.1, .02, .75), (3.55, D - .012, 1.75), mat((.84, .83, .78), .6), bevel=.003)]; cols = [(.1, .25, .4), (.5, .1, .06), (.1, .3, .15), (.6, .45, .08)]
    for i in range(6): box((1.04, .002, .003), (3.55, D - .024, 1.44 + .1 * i), mat((.4, .4, .4)))
    for i in range(6): box((.003, .002, .6), (3.1 + .18 * i, D - .024, 1.72), mat((.4, .4, .4)))
    rn = random.Random(2)
    for i in range(13): box((rn.uniform(.06, .15), .003, .03), (3.14 + .18 * rn.randrange(5), D - .026, 1.5 + .1 * rn.randrange(5)), mat(rn.choice(cols), .7))
    spotit('diary', pl); c1 = officechair((1.35, 1.75, 0), 165); c2 = officechair((3.75, 3.35, 0), -60); box((.12, .003, .05), (4.38, 3.05, .95), mat((.5, .46, .4), .9), (0, 20, 90)); spotit('chair', c2)
    sh = tex('oak_veneer_01', 1, tint=(.6, .48, .38)); [box((.3, 1.9, .03), (.16, 2.9, z_), sh) for z_ in (1.35, 1.75, 2.15)]; [kit.books(2.0, 3.7, .17, z_ + .016, axis='y') for z_ in (1.35, 1.75)]; frame(.3, .22, (.05, 2.9, 2.32), 90, img='assets/gen/plan_centre.png', matw=.02)
    pendant(2, 2.6, 2.1, H, 7); area((1.8, D + .3, 1.9), (2, 2, .7), 1.8, 90, (.8, .9, 1), 1.5); area((2, .1, 2.6), (2, 3, .8), 2, 26, (1, .9, .8)); camera((2.55, .15, 1.62), (2.25, 3.6, 1.18), 21); render('office_daniel', exposure=.5)
def accounts():
    W, D, H = 3.8, 3.4, 2.9; office_shell(W, D, H, 24, [(.5, 1.7, 1.15, 2.4)]); backdrop('bg_cobblestone_parish_road_120', 'back', D, W, z=1.9, e=1.2, size=(7, 4)); _, z = desk(1.9, 2.55, 2.1, .85)
    wall_ = tex('oak_veneer_01', 1, tint=(.6, .48, .38)); box((1.7, .28, .03), (2.75, D - .15, 1.5), wall_); box((1.7, .28, .03), (2.75, D - .15, 1.95), wall_); cs = [(.1, .16, .24), (.1, .16, .24), (.24, .07, .06), (.07, .16, .12), (.1, .16, .24), (.24, .07, .06)]
    for i in range(18): binder((2.0 + .078 * i, D - .15, 1.515), .07, .3, .25, cs[i % 6])
    for i in range(13): binder((2.05 + .078 * i, D - .15, 1.965), .07, .3, .25, cs[(i + 2) % 6])
    fo = [box((.26, .33, .035), (1.75, 2.4, z + .018), mat((.1, .16, .24), .6), (0, 0, 6), bevel=.004)] + [box((.03, .018, .002), (1.895 + (.0 if i % 2 else .006), 2.27 + .034 * i, z + .02 + .002 * (i % 3)), mat([(.7, .2, .1), (.75, .6, .15), (.15, .45, .25), (.2, .35, .6)][i % 4], .7), (0, 0, 6)) for i in range(8)]; text('SUPPLIERS', .032, (1.74, 2.46, z + .0365), mat((.85, .83, .75), .8), (0, 0, 6)); spotit('folder', fo)
    spotit('pot', load('stationery_supplies', (2.32, 2.6, z), 0, 1.1) + [box((.03, .012, .002), (2.37, 2.44, z + .002), CHROME(), (0, 0, 30)), cyl(.011, .002, (2.353, 2.43, z + .002), CHROME())])
    mu = mug((1.32, 2.5, z), (.72, .7, .62), .042, .1, (.08, .04, .02)); t = text('World’s\nOkayest\nSister', .017, (1.335, 2.4575, z + .055), mat((.1, .12, .25), .8), (90, 0, 18)); spotit('mug', mu)
    fp = frame(.2, .15, (2.78, 2.68, z + .1), -16, img='assets/gen/ph_house.png', matw=.012, tilt=80); spotit('photo', fp)
    ca = [box((.2, .05, .002), (.98, 2.72, z + .002), mat((.1, .1, .1))), box((.21, .003, .16), (.98, 2.7, z + .08), mat((.87, .86, .8), .7), (-14, 0, 10))] + [box((.016, .002, .012), (.9 + .027 * (i % 7), 2.69 - .001 + (i % 7) * .0045, z + .125 - .024 * (i // 7)), mat((.15, .4, .2) if i % 7 in (0, 2, 3) else (.55, .55, .52), .8), (-14, 0, 10)) for i in range(28)]; spotit('calend', ca)
    monitor((1.95, 2.83, z), 0); box((.42, .14, .015), (1.95, 2.72, z + .008), mat((.12, .12, .12), .5), bevel=.004) if 0 else None; load('vintage_stapler', (2.62, 2.38, z), 20); officechair((1.3, 1.45, 0), 150); load('potted_plant_04', (.95, 2.95, z)); load('desk_lamp_arm_01', (2.85, 2.9, z), 140, .55); point((2.62, 2.72, z + .33), 5, (1, .8, .5), .04)
    pendant(1.9, 2.3, 2.1, H, 7); area((1.1, D + .3, 1.9), (1.6, 1.6, .7), 1.2, 60, (.8, .9, 1), 1.2); area((2, .1, 2.5), (2, 3, .8), 2, 18, (1, .9, .8)); camera((1.95, .85, 1.52), (1.95, 2.9, 1.02), 24); render('office_accounts', exposure=.5)

def bar_set(warm=1, people=False):
    reset(25); W, D, H = 8.0, 6.0, 3.0; room(W, D, H, tex('dark_wood', 2, tint=(.55, .42, .34)), tex('wood_floor', 1.8, tint=(.5, .36, .28)), trim=mat((.04, .03, .025), .5), ceil=mat((.06, .05, .045), .9), left=[(1.2, 2.2, 0, 2.2)], leftm=tex('factory_brick', 1.6, tint=(.7, .55, .48)))
    K = {}; w = tex('walnut_veneer', 1.2, tint=(.55, .38, .28)); box((4.6, .6, .06), (5.2, 4.25, 1.1), w, bevel=.01); box((4.5, .42, 1.07), (5.2, 4.3, .54), tex('dark_wood', 1, tint=(.7, .5, .38))); cyl(.02, 4.4, (5.2, 3.92, .2), mat((.6, .42, .18), .25, 1), (0, 90, 0)); [load('bar_chair_round_01', (3.4 + .85 * i, 3.65, 0), 20 * i) for i in range(5)]
    for z in (1.25, 1.65, 2.05):
        box((4.4, .26, .03), (5.2, D - .15, z), w); rn = random.Random(int(z * 100))
        for i in range(34):
            if rn.random() < .12: continue
            load('wine_bottles_01', (3.1 + .125 * i + rn.uniform(-.01, .01), D - .15 + rn.uniform(-.03, .03), z + .015), rn.uniform(0, 360), rn.uniform(.85, 1.02), only=rn.choice(['wine_bottles_01_bordeaux', 'wine_bottles_01_alsace', 'wine_bottles_01_burgundy']))
        area((5.2, D - .4, z + .36), (5.2, D, z + .1), .06, 9 * warm, (1, .62, .3), 4.2)
    box((4.4, .01, 1.3), (5.2, D - .012, 1.7), mat((.3, .22, .14), .1, 1)); K['photo'] = frame(.26, .2, (2.72, D - .02, 1.72), 0, img='assets/gen/ph_award.png', fm=mat((.5, .36, .14), .3, .8), matw=.012); spot((2.72, D - .8, 2.5), (2.72, D, 1.7), 22, 35, (1, .8, .55)); [wineglass((4.0 + .11 * i, 4.35, 1.13), 0, .2, seg=32) for i in range(5)]; mug((6.3, 4.2, 1.13), (.8, .8, .78)); load('brass_pan_01', (6.8, 4.2, 1.13))
    # tables; the corner one is hidden from the street
    def tb(x, y, lit=True):
        cyl(.36, .035, (x, y, .74), w); cyl(.03, .72, (x, y, .37), MT()); cyl(.22, .02, (x, y, .01), MT()); [load('wooden_stool_01', (x + .62 * math.cos(a), y + .62 * math.sin(a), 0), R(a)) for a in (.4, 3.6)]
        if lit: lathe([(.0001, 0), (.035, 0), (.04, .06), (.036, .06), (.032, .005), (.0001, .005)], (x, y, .758), glass((1, .8, .6))); ball(.012, (x, y, .79), mat((1, .6, .2), .5, emit=60), (1, 1, 1.6)).visible_shadow = False; point((x, y, .86), 2.2, (1, .6, .28), .03)
    tb(2.6, 2.6); tb(6.9, 2.0); ctab = (.75, 4.95); cyl(.4, .035, (*ctab, .74), w); cyl(.03, .72, (*ctab, .37), MT()); se = [box((.5, 1.6, .45), (.27, 5.1, .225), mat((.16, .03, .03), .45, bump=.05), bevel=.05), box((.14, 1.6, .7), (.08, 5.1, .75), mat((.16, .03, .03), .45, bump=.05), bevel=.05), box((1.5, .5, .45), (.95, D - .27, .225), mat((.16, .03, .03), .45, bump=.05), bevel=.05), box((1.5, .14, .7), (.95, D - .08, .75), mat((.16, .03, .03), .45, bump=.05), bevel=.05)]; ball(.012, (.75, 4.95, .79), mat((1, .6, .2), .5, emit=60), (1, 1, 1.6)).visible_shadow = False; point((.75, 4.95, .9), 3, (1, .6, .28), .03); K['corner'] = se; pendant(.9, 5.0, 1.75, H, 5 * warm)
    door((.03, 1.7, 0), 90, .9, 2.1, (.05, .09, .08), glassy=True); [pendant(x, 3.9, 2.0, H, 6 * warm, r=.12, shade=(.25, .16, .05)) for x in (3.8, 5.2, 6.6)]; pendant(2.6, 2.6, 1.95, H, 4 * warm); K['bcam'] = load('security_camera_01', (2.3, D - .28, 2.55), 0, 1); area((4, .3, 2.8), (4, 4, .8), 2.5, 7 * warm, (1, .7, .5)); world((.01, .008, .008), 1); return K
def lantern():
    K = bar_set(); spotit('corner', K['corner']); spotit('photo', K['photo']); spotit('bcam', K['bcam']); camera((3.7, .6, 1.6), (3.35, 5, 1.22), 20); render('lantern_bar', exposure=.9)

def tom():
    reset(26); W, D, H = 4.2, 3.8, 2.5; room(W, D, H, tex('painted_plaster_wall', 2.2, tint=(.5, .48, .44)), tex('dirty_carpet', 1.3, tint=(.5, .5, .52)), back=[(.5, 1.6, .9, 2.1)]); window(1.1, 1.2, (1.05, D, .9), 0, bars=(1, 0)); backdrop('bg_canary_wharf_0', 'back', D, W, e=1.0, at=1.2); c = tex('rough_linen', .5, tint=(.28, .22, .2)); curtain(.72, 2.05, (.72, D - .08, .2), c, waves=7); curtain(.42, 2.05, (1.55, D - .08, .2), c, waves=4)
    _, z = desk(2.9, 3.35, 1.5, .7); k = mat((.035, .035, .04), .4); ds = []; b = poly([(-.26, 0), (.26, 0), (.26, .13), (-.26, .04)], 1.0, k, bevel=.006); b.matrix_world = Matrix.Translation((2.4, 3.28, z)) @ Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1))); ds.append(b); rn = random.Random(4)
    for i in range(16):
        x = 2.46 + .058 * i; sl = .173; f = lambda yy: z + .04 + (yy + .26) * sl + .003
        for j, yy in enumerate((.2, .15, .1, .05)): cyl(.009, .014, (x, 3.28 + yy, f(yy) + .006), mat([(.6, .15, .1), (.15, .3, .5), (.55, .5, .15), (.5, .5, .5)][j], .4), (9.8, 0, 0), seg=14)
        box((.004, .16, .002), (x, 3.28 - .12, f(-.12)), mat((.3, .3, .3)), (9.8, 0, 0)); yy = -.12 + rn.uniform(-.06, .06); box((.02, .032, .014), (x, 3.28 + yy, f(yy) + .006), mat((.7, .7, .68), .4), (9.8, 0, 0), bevel=.003)
        for q in range(rn.randrange(2, 5)): box((.008, .006, .003), (x + .02, 3.28 - .02 - .012 * q, f(-.02 - .012 * q)), mat((.1, .9, .25), .4, emit=6), (9.8, 0, 0))
    spotit('desk', ds); [box((.2, .22, .32), (x, 3.55, z + .16), k, bevel=.01) for x in (2.3, 3.52)]; [cyl(r_, .01, (x, 3.437, z + h_), mat((.1, .1, .11), .6), (90, 0, 0)) for x in (2.3, 3.52) for r_, h_ in ((.07, .1), (.03, .24))]
    load('dining_chair_02', (1.75, 2.35, 0), 25); jk = jacket((1.72, 2.02, .98), (.07, .09, .07), h=.55, w=.4, rot=205); spotit('coat', jk); load('sofa_02', (.55, 1.9, 0), 92, .85, tint=(.5, .5, .55)); tb_ = load('modern_coffee_table_01', (3.05, 2.0, 0), 90, .9, tint=(.6, .5, .45)); z2 = .352; ml = []; rr = random.Random(9)
    for i in range(9): q = box((.22, .11, .003), (2.95 + rr.uniform(-.14, .14), 1.98 + rr.uniform(-.07, .07), z2 + .003 * (i + 1)), mat(rr.choice([(.86, .85, .8), (.8, .77, .68), (.86, .85, .8)]), .8), (0, 0, rr.uniform(-50, 50))); ml.append(q)
    M = ml[-1].matrix_basis; q = box((.08, .03, .001), (0, 0, 0), mat((.6, .04, .03), .6)); bpy.context.view_layer.update(); q.matrix_world = ml[-1].matrix_world @ Matrix.Translation((.04, .01, .002)); spotit('mail', ml); mug((3.35, 2.1, z2), (.2, .22, .3), fill=(.06, .03, .02)); mug((3.28, 1.92, z2), (.55, .5, .42)); cyl(.033, .12, (3.4, 1.95, z2 + .06), mat((.5, .1, .08), .25, .8))
    spotit('pic', frame(.42, .32, (2.05, D - .01, 1.72), 1.5, img='assets/gen/ph_boys.png', matw=.03)); [box((.3, .35, .3), (3.9, 2.7 - .4 * i, .15 + .0 * i), tex('wooden_crate_01', 1) if 0 else tex('plywood', .8, tint=(.7, .6, .5))) for i in range(2)]; [cyl(.16, .003, (3.88, 2.55 + .03 * i, .47), mat((.02, .02, .02), .3), (84, 0, 90)) for i in range(0)]
    g = lathe([(.0001, 0), (.1, 0), (.1, .006), (.012, .012), (.01, 1.25), (.0001, 1.25)], (3.85, 3.0, 0), MT()); lathe([(.17, 0), (.1, .2), (.094, .2), (.164, 0)], (3.85, 3.0, 1.2), mat((.9, .75, .5), .9, emit=1.5)); point((3.85, 3.0, 1.28), 22, (1, .7, .4), .08); area((1.0, D + .2, 1.6), (1.6, 1.5, .5), 1, 40, (.75, .85, 1), 1.2); area((2, .1, 2.2), (2, 3, .6), 2, 13, (1, .88, .75)); camera((2.3, .1, 1.55), (2.1, 3.3, .88), 21); render('tom_room', exposure=1.1)
S = dict(whitlow=whitlow, studio=studio, daniel=daniel, accounts=accounts, lantern=lantern, tom=tom)
if __name__ == '__main__':
    for a in sys.argv[1:]: S[a]()
