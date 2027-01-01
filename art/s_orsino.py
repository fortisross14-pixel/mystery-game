"""Case 02 sets. python s_orsino.py <view>…   or   cam:seg [frames…] for the recordings."""
from s_town import *
from s_cctv import at, beams
CREAM = (.72, .66, .5); NAVY = (.03, .05, .1); RED = (.3, .03, .03); LAUN = (.75, .78, .8); SCARF = (.55, .05, .04)
# road y -7…0, restaurant x -8…2 y 2…11, staff door on the side wall at (2, 8), car park x 2…16
def coupe(x, y, rot, z=0):
    o = car((x, y, z), rot, CREAM, 'saloon', plate='ORS 1'); M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z')
    for s in (1, -1):
        q = cyl(.15, .1, (0, 0, 0), CHROME()); q.matrix_world = M @ Matrix.Translation((2.3, s * .62, .72)) @ Matrix.Rotation(R(90), 4, 'Y'); o.append(q)
        q = ball(1, (0, 0, 0), mat((.9, .9, .82), .1, emit=1.2)); q.matrix_world = M @ Matrix.Translation((2.35, s * .62, .72)) @ Matrix.Diagonal((.04, .13, .13, 1)); o.append(q)
        q = box((.1, .5, .05), (0, 0, 0), CHROME(), bevel=.02); q.matrix_world = M @ Matrix.Translation((2.36, s * .35, .42)); o.append(q)
    return o
def ext_o(night=True, door_=True, sign=True):
    K = {}; asp = tex('asphalt_02', 3.2); plane(90, 90, (0, 20, -.01), asp); plane(90, 7.2, (0, -3.5, .001), tex('asphalt_04', 3)); pv = tex('concrete_pavement', 1.6)
    box((90, 2, .1), (-41, 1.0, .05), pv); box((12, 2, .1), (23, 1.0, .05), pv); box((90, 4, .1), (0, -9.1, .05), pv)
    for i in range(-10, 12): box((1.6, .1, .004), (i * 4, -3.5, .004), mat((.7, .7, .66), .7))
    br = tex('white_plaster_02', 2.2, tint=(1.9, 1.75, 1.5)); rf = tex('grey_roof_tiles', 1.8, tint=(.6, .5, .46)); dk = mat((.03, .07, .05), .4); lit = 3.2 if night else 0
    house(-8, 2, 10, 9, 5.9, 2.0, br, rf, wins=[(x, 3.7, 1.0, 1.35, 0) for x in (-6.2, -3, .2)])
    box((10.04, .06, .75), (-3, 1.97, 3.0), dk); K['sign'] = text('O R S I N O', .5, (-3, 1.92, 2.84), mat((.85, .68, .36), .4, .3, emit=1.6 if night else 0))
    gl = mat((1, .66, .34), .4, emit=lit) if night else mat((.03, .035, .04), .05, coat=1)
    for x, w in ((-5.9, 3.2), (.6, 2.0)): box((w, .05, 1.7), (x, 1.98, 1.65), gl); window(w, 1.7, (x, 1.9, .8), 0, dk, bars=(3 if w > 3 else 1, 0), depth=.1); [curtain(.5, .8, (x + s * (w / 2 - .25), 1.94, .82), mat((.6, .5, .38), .9), waves=4, amp=.015) for s in (-1, 1)]
    K['front'] = door((-2.4, 1.95, .1), 0, 1.0, 2.1, (.05, .12, .09), True); aw = poly([(0, 0), (1.1, -.35), (1.1, -.5), (0, -.05)], 9.4, mat((.05, .16, .11), .8)); aw.matrix_world = Matrix.Translation((-7.7, 1.95, 2.62)) @ Matrix(((0, 0, 1, 0), (-1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
    for x in (-3.3, -1.5): load('potted_plant_01', (x, 1.5, .1), 0, .8)
    # side wall
    if door_: K['staff'] = door((2.03, 8, .0), 90, .9, 2.05, (.16, .2, .2))
    K['lampbox'] = box((.14, .2, .1), (2.1, 8, 2.35), mat((.9, .85, .7), .4, emit=.4 if night else 0)); window(.9, .7, (2.08, 5, 1.5), 90, dk, bars=(1, 0)); box((.03, .9, .7), (2.02, 5, 1.85), mat((1, .9, .7), .5, emit=1.1 if night else 0) if night else gl)
    K['drums'] = [o for i, (x, y) in enumerate(((2.55, 9.6), (3.15, 9.75))) for o in (cyl(.29, .85, (x, y, .43), mat((.08, .16, .3), .45, .5)), cyl(.295, .03, (x, y, .3), mat((.06, .12, .22), .5, .5)), cyl(.295, .03, (x, y, .6), mat((.06, .12, .22), .5, .5)))]
    K['bins'] = [o for i, c in enumerate(((.05, .1, .07), (.05, .07, .12))) for o in (box((.75, .7, 1.05), (2.65 + i * .0, 6.2 - i * .85, .55), mat(c, .5), bevel=.04), box((.8, .74, .07), (2.65, 6.2 - i * .85, 1.11), mat(tuple(a * .7 for a in c), .5), bevel=.02))]
    for i in range(6): box((.1, 4.6, .005), (4.4 + 2.45 * i, 7.2, .003), mat((.7, .7, .66), .8))
    wall(16, 2.2, (2, 14.6, 0), tex('red_brick_03', 1.8), 0); house(17, 3.2, 9, 11, 5.6, 2, tex('red_brick_03', 1.8), rf, wins=[(19.5, 1, 1.8, 1.5, 0), (23.5, 1, 1.8, 1.5, 0)]); text('BAKERY', .4, (21.5, 3.12, 3.1), mat((.8, .78, .7), .6))
    K['bcam'] = load('security_camera_01', (16.8, 10.2, 3.5), 70, 1.5); load('street_lamp_01', (3.0, .8, .1), 180, 1); load('street_lamp_01', (-10, .8, .1), 180, 1)
    for x, y, s in ((-12, 9, 1.4), (-15, 5, 1.2), (20, 19, 1.6), (9, 19, 1.5), (3, 21, 1.7), (14, 22, 1.5)): load('tree_small_02', (x, y, 0), x * 31, s)
    if night:
        hdri('moonless_golf', .35, 40)
        for x in (3.0, -10): spot((x, .1, 4.6), (x, -.5, 0), 420, 130, (1, .72, .42), .8, .12)
        point((2.5, 8, 2.3), 20, (1, .8, .55), .08); area((-5.9, 1.7, 1.8), (-5.9, -2, .2), 2.6, 90, (1, .62, .3), 1.4); area((.6, 1.7, 1.8), (.6, -2, .2), 1.6, 45, (1, .62, .3), 1.4); point((9, 11.5, 4.8), 420, (.8, .88, 1), .3)
    else: hdri('farmland_overcast', 1.15, 200)
    return K
def ecar(l=False): return car((11.5, 7.0, 0), 90, RED, 'hatch', plate='EMR 219', lights=l)
def estate(x=4.9, y=11.9, rot=180, l=False, low=False, br=False):
    o = car((0, 0, 0), 0, NAVY, 'estate', plate='ORS 114', lights=l, braking=br); M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Rotation(R(-2.6 if low else 0), 4, 'Y') @ Matrix.Translation((0, 0, -.035 if low else 0)); bpy.context.view_layer.update()
    for q in o: q.matrix_world = M @ q.matrix_world
    return o
def shelter():
    st = MT(); g = mat((.6, .7, .7), .05, alpha=.05); o = [box((3.2, .05, .08), (5.6, -10.6, z), st) for z in (.2, 2.3)] + [box((3.1, .012, 2.0), (5.6, -10.6, 1.25), g), box((3.5, 1.5, .08), (5.6, -9.9, 2.4), st)] + [cyl(.035, 2.3, (x, y, 1.2), st) for x in (4.0, 7.2) for y in (-10.6, -9.25)]
    o += [box((2.2, .36, .05), (5.4, -10.25, .55), tex('oak_veneer_01', 1)), box((.05, .3, .45), (4.6, -10.25, .32), st), box((.05, .3, .45), (6.2, -10.25, .32), st)]; return o
def yard():
    reset(61); K = ext_o(False); estate(); e = ecar(); spotit('ecar', e); p = box((.075, .15, .01), (10.15, 5.75, .012), mat((.02, .02, .025), .1, coat=1), (0, 0, 25), bevel=.003); spotit('phone', [p, marker(1, (9.9, 5.35, 0), 10, 1.6)[0]], .012)
    spotit('staff', K['staff']); spotit('drums', K['drums']); spotit('bins', K['bins']); spotit('bcam', K['bcam'], .012); lb = [load('trashbag', (2.75, 7.15 - .0, 0), 20, .9)]; M = None
    spotit('estate', [o for o in bpy.data.objects if o.type == 'MESH' and 3.0 < o.matrix_world.translation.x < 7.6 and 10.6 < o.matrix_world.translation.y < 13.2])
    leaves(260, (2.5, 16, 0, 14), seed=6); camera((7.6, -1.9, 1.75), (7.9, 9, 1.15), 20); render('orsino_yard', exposure=.25)
def stop():
    reset(62); K = ext_o(False); S_ = shelter(); ecar(); spotit('bench', S_[7:]); cm = load('security_camera_01', (7.1, -9.3, 2.62), 200, 1.1); spotit('scam', cm, .015); tt = [box((.5, .03, .75), (7.9, -9.2, 1.5), mat((.85, .84, .78), .6)), cyl(.03, 2.7, (7.9, -9.15, 1.35), MT())] + [box((.4, .004, .012), (7.9, -9.22, 1.78 - .07 * i), mat((.2, .2, .25))) for i in range(9)]; spotit('times', tt)
    spotit('view', K['front'] + [K['sign']]); gl = [box((.9, .03, .012), (1.2 + .2 * i, -7.45 - .07 * i, .11), mat((.5, .42, .3), .9), (0, 0, 30 * i)) for i in range(0)]; kb = [cyl(.006, .05, (1.0 + random.uniform(-.25, .25), -7.35 + random.uniform(-.15, .2), .112), mat((.8, .7, .5), .9), (90, 0, random.uniform(0, 180))) for _ in range(9)]; spotit('butts', kb, .012)
    spotit('side', [(2, 8, 0), (2, 6.8, 2.2), (4.2, 9, 0)]); camera((4.6, -14.2, 1.75), (4.2, 2, 1.55), 24); render('orsino_stop', exposure=.25)
def opening():
    reset(63); K = ext_o(True); coupe(-2.2, -.9, 180); rn = random.Random(3)
    for i in range(26): ball(.05, (-7.6 + .38 * i, 1.0, 3.62 - .12 * math.sin(i / 25 * math.pi * 3) ** 2), mat([(1, .5, .2), (1, .85, .5), (.9, .2, .1)][i % 3], .4, emit=7))
    figure((-3.6, .7, .1), -90, 1.74, 'stand', top=(.8, .8, .78), legs=(.06, .06, .07), hair=(.6, .6, .58), build=1.2); figure((-1.9, .7, .1), -95, 1.82, 'stand', top=(.75, .75, .75), legs=(.03, .03, .04), hair=(.015, .012, .01)); figure((-4.5, .8, .1), -80, 1.64, 'stand', coat=(.3, .05, .1), hair=(.1, .05, .03), longhair=True); figure((-.9, .8, .1), -110, 1.7, 'stand', top=(.12, .2, .3))
    area((-3, -7, 4), (-3, 1, 1), 3, 210, (1, .9, .78)); camera((-3.4, -7.6, 1.7), (-2.9, 1.5, 1.75), 31); render('ev/open_photo', 1000, 750, samples=48, exposure=.35, spots=False)
def night_front(): reset(64); ext_o(True); ecar(); camera((3.5, -11.5, 1.8), (.3, 3, 2.1), 24); render('night_orsino', exposure=.5, spots=False)

# ---------- recordings
def elena(x, y, rot, walk=None, pose=None, z=0, carry=None): return figure((x, y, z), rot, 1.66, pose or ('walk' if walk is not None else 'stand'), coat=(.08, .2, .22), legs=(.04, .04, .05), hair=(.24, .14, .07), longhair=True, phase=walk or 0, carry=carry)
def matteo(x, y, rot, walk=None, pose=None, z=0, carry=None): return figure((x, y, z), rot, 1.84, pose or ('walk' if walk is not None else 'stand'), top=(.82, .82, .8), legs=(.02, .02, .025), hair=(.012, .01, .01), phase=walk or 0, carry=carry)
def vittorio(x, y, rot, walk=None, pose=None, z=0): return figure((x, y, z), rot, 1.7, pose or ('walk' if walk is not None else 'stand'), top=(.85, .85, .83), legs=(.25, .25, .25), hair=(.8, .8, .78), phase=walk or 0, build=1.28)
def paul(x, y, rot, walk=None, pose=None, z=0): return figure((x, y, z), rot, 1.76, pose or ('walk' if walk is not None else 'stand'), top=(.06, .065, .08), legs=(.05, .05, .06), hair=(.01, .01, .01), phase=walk or 0)
def sadie(x, y, rot, walk=None, pose=None, z=0): return figure((x, y, z), rot, 1.62, pose or ('walk' if walk is not None else 'stand'), top=(.015, .015, .018), legs=(.02, .02, .02), hair=(.03, .015, .01), skin=(.42, .26, .18), phase=walk or 0)
def laundry(x, y, rot, l=True, b=False):
    o = car((x, y, 0), rot, LAUN, 'van', plate='HLS 77', lights=l, braking=b); M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(rot), 4, 'Z')
    for s in (1, -1): t = text('HALDEN LINEN', .34, (0, 0, 0), mat((.05, .2, .3), .5)); t.matrix_world = M @ Matrix.Translation((-.75, s * 1.005, 1.4)) @ Matrix.Rotation(R(180 if s > 0 else 0), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X')
    return o
VAN = {3: (13.6, 13.4, -95), 5: (13.5, 9.4, -90), 7: (13.4, 6.2, -90), 8: (12.7, 4.2, -90), 9: (12.6, 2.7, -90), 10: (12.5, 1.0, -93), 11: (11.6, -2.2, -130), 12: (7, -5, 180), 13: (0, -5.1, 180), 14: (-9, -5.1, 180)}
EL = {0: (1.0, 1.0, 10), 2: (5.4, 2.8, 30), 4: (9.9, 5.5, 25), 7: (10.1, 5.8, 30), 8: (10.1, 5.8, 165), 9: (9.8, 5.9, 165), 10: (7.9, 6.7, 168), 11: (5.2, 7.4, 172), 12: (3.1, 7.9, 178)}
def parkcam(seg):
    reset(65); ext_o(True); keepc = camera((15.6, -.6, 2.75), (11.4, 8.4, .8), 36)
    def f(i):
        ecar(); estate(); q = at(EL, i); i >= 6 and i <= 12 and staff_open(1)
        if 3 <= i <= 9: elena(q[0], q[1], q[2], walk=i * .4 if i < 5 or i > 8 else None, pose='reach' if i in (5, 6) else None)
        p = at(VAN, i); 3 <= i <= 14 and (laundry(*p), beams(*p))
    return f, .9, .6
def staff_open(n):
    """the staff door standing open, n of the way"""
    box((.02, .84, 2.0), (2.07, 8, 1.0), mat((1, .9, .72), .5, emit=9 * n)); area((2.2, 8, 1.3), (5, 7.3, .1), .8, 190 * n, (1, .88, .66), 1.8); q = box((.85, .05, 2.0), (2.5, 8.47, 1.0), mat((.16, .2, .2), .5)); return q
def stopcam(seg):
    reset(66); ext_o(True); camera((9.4, -11.3, 3.5), (4.2, 3.2, 1.35), 30)
    def adam(x, l, b=False): car((x, -6.05, 0), 180, (.2, .21, .2), 'saloon', plate='AMR 560', lights=l, braking=b)
    def f(i):
        if seg != 'i3': ecar()
        if seg == 'i1':
            estate()
            x = 3.4 if i < 5 else 3.4 - (i - 4) ** 1.35 * 1.5; i < 12 and adam(x, i >= 3, i in (3, 4)); i >= 3 and beams(x, -6.05, 180)
            i < 5 and box((.02, .1, .07), (2.55, -6.2, 1.12), mat((1, .5, .2), .4, emit=1.5))
            if i <= 3: pass
        elif seg == 'i2':
            estate()
            q = at(EL, i); i <= 12 and elena(q[0], q[1], q[2], walk=i * .4 if i < 5 or i > 8 else None, z=.1 if q[1] < 1.8 else 0)
            p = at(VAN, i); 3 <= i <= 14 and (laundry(*p), beams(*p))
            if 6 <= i <= 13: staff_open(1); (i <= 10 and matteo(2.75, 7.75, 15, pose='reach' if i in (7, 8, 9) else None))
            if i in (11, 12): matteo(2.45, 8.5, -30)
        else:
            ecar(); p = at({1: (4.9, 11.9, 200), 2: (5.6, 10.4, 250), 4: (7.0, 6.2, 275), 6: (7.3, 1.6, 265), 7: (8.6, -2.0, 320), 8: (13, -2.3, 0), 9: (19, -2.2, 0)}, i)
            if i <= 9: estate(p[0], p[1], p[2], i >= 1, True, i in (5, 6)); i >= 1 and beams(*p)
    return f, .95, .6
def insidecam(seg):
    reset(67); dining_set(True); wall(7, 3, (7, 0, 0), tex('painted_plaster_wall', 2.4, tint=(.62, .42, .32)), 180); camera((6.6, 5.45, 2.72), (1.9, 2.6, .55), 21)
    def f(i):
        sadie(3.4 + .1 * (i % 3), 1.5, 30 + 10 * (i % 2)) if seg == 'g1' or i < 6 else None
        figure((5.2, 4.55, 0), 200, 1.7, 'sit', top=(.2, .22, .16), hair=(.05, .04, .035)); figure((4.1, 4.3, 0), 20, 1.62, 'sit', top=(.3, .2, .1), longhair=True)
        if seg == 'g1':
            elena(2.0, 4.95, -90, pose='sit')
            if i <= 1: paul(2.0, 3.35, 90, pose='sit')
            else: q = at({2: (2.3, 2.9, -90), 5: (1.7, 1.9, -150), 7: (.5, 1.6, 180), 8: (-.3, 1.6, 180)}, i); i <= 8 and paul(q[0], q[1], q[2], walk=i * .4)
        else:
            if i <= 1: elena(2.0, 4.95, -90, pose='sit')
            else: q = at({2: (2.75, 4.6, -60), 5: (2.6, 2.9, -100), 7: (1.5, 1.8, -170), 9: (.1, 1.6, 180)}, i); i <= 8 and elena(q[0], q[1], q[2], walk=i * .4)
            if i >= 7: q = at({7: (1.15, 3.1, 20), 9: (1.45, 4.3, 50), 10: (1.55, 4.75, 40)}, i); matteo(q[0], q[1], q[2], walk=i * .4 if i < 10 else None, pose='reach' if i >= 10 else None)
            if i >= 9: pass
        if seg == 'g1' or i < 11: scarf(2.02, 5.28)
        else: scarf(1.95, 4.95, 1.25)
    return f, .5, .75
def scarf(x, y, z=.98):
    m = tex('wool_boucle', .3, tint=(1.5, .16, .13)); return [box((.34, .09, .05), (x, y, z), m, bevel=.02), box((.1, .045, .5), (x - .09, y + .06, z - .25), m, (4, 0, 3), bevel=.015), box((.1, .045, .38), (x + .07, y + .065, z - .19), m, (4, 0, -4), bevel=.015)]

# ---------- inside Orsino's. Camera side is y=0; the photographs hang on the back wall
def rack(x, y, w=1.5, h=1.95, d=.45):
    st = mat((.35, .37, .38), .4, .8); return [box((.035, .035, h), (x + s * w / 2, y + q * d / 2, h / 2), st) for s in (-1, 1) for q in (-1, 1)] + [box((w, d, .03), (x, y, z), st) for z in (.12, .55, 1.03, 1.5, h - .05)]
def table_(x, y, n=2, rot=0, cloth=True, set_=True, r=.42):
    c = mat((.86, .84, .78), .9); o = [cyl(r, .03, (x, y, .74), c)] + [lathe([(r, .0), (r + .01, -.02), (r + .02, -.3), (r - .02, -.3), (r - .01, 0)], (x, y, .755), c)] + [cyl(.04, .72, (x, y, .36), MT()), cyl(.22, .03, (x, y, .015), MT())]
    ca = [cyl(.032, .06, (x, y, .79), mat((.5, .12, .05), .2, alpha=.7)), cyl(.006, .02, (x, y, .835), mat((1, .6, .2), .3, emit=30))]; return o + ca
def dining_set(night=False):
    K = {}; W, D, H = 7.0, 5.8, 3.0; w = tex('painted_plaster_wall', 2.4, tint=(.62, .42, .32)); room(W, D, H, w, tex('wood_floor', 1.6, tint=(.62, .5, .42)), back=[], left=[(1.0, 2.2, 0, 2.3)], trim=mat((.06, .1, .08), .5)); box((W, .04, 1.05), (W / 2, D - .01, .52), tex('dark_wood', 1.4, tint=(.8, .62, .5))); box((W, .07, .05), (W / 2, D - .02, 1.06), tex('dark_wood', 1))
    plane(1.6, 2.6, (-.5, 1.6, 1.2), mat((.02, .03, .05), .9), (90, 0, 90)) if night else backdrop('bg_cobblestone_parish_road_0', 'left', D, W, e=1.2, off=1.6, at=1.9, size=(6, 4)); rn = random.Random(8); fr = []; ph = ['ph_house', 'bg_cobblestone_parish_road_0', 'ph_family', 'bg_blaubeuren_outskirts_120', 'ph_wedding', 'bg_autumn_road_0', 'ph_boys', 'bg_belfast_open_field_120']
    sp = [(.7, 1.75, .34, .26), (1.3, 1.98, .26, .34), (1.3, 1.5, .28, .2), (3.0, 1.95, .34, .26), (3.0, 1.52, .24, .3), (3.65, 1.75, .3, .4), (4.4, 1.9, .4, .3), (4.4, 1.45, .28, .22)]
    for (x, z, a, b), p in zip(sp, ph): fr += frame(a, b, (x, D - .02, z), rn.uniform(-.6, .6) * 0, img=f'assets/gen/{p}.png', fm=mat((.25, .18, .08), .35, .6), matw=.02)
    K['frames'] = fr
    K['gap'] = [box((.56, .004, .43), (2.1, D - .003, 1.78), mat((.72, .55, .43), .9)), cyl(.006, .03, (2.1, D - .02, 2.0), CHROME(), (90, 0, 0))]; lab = [box((.46, .008, .075), (2.1, D - .012, 1.46), mat((.62, .5, .24), .35, .8))]; lab.append(text('OPENING NIGHT   2 NOV 2019', .026, (2.1, D - .018, 1.45), mat((.04, .03, .02), .6))); K['gap'] += lab
    K['t6'] = table_(2.0, 4.15); [table_(x, y) for x, y in ((4.65, 4.4), (5.3, 2.3))]
    K['chairs'] = []
    for x, y, r in ((2.0, 5.0, 0), (2.1, 3.25, 176), (4.1, 4.3, 90), (5.25, 4.55, -90), (5.3, 3.1, 0), (5.3, 1.5, 180)): K['chairs'] += load('dining_chair_02', (x, y, 0), r, .9, tint=(.75, .55, .45))
    K['desk'] = [box((.45, .9, 1.08), (.5, 3.15, .54), tex('dark_wood', 1.2, tint=(.9, .7, .55)), bevel=.01), box((.55, 1.0, .04), (.5, 3.15, 1.1), tex('walnut_veneer', 1), bevel=.01)]
    for x, y in ((2.0, 4.15), (4.65, 4.4), (.7, 3.1), (5.3, 2.3)): pendant(x, y, 2.05, H, 30, (1, .7, .42), .17, (.05, .12, .09))
    K['cam'] = load('security_camera_01', (6.72, 5.5, 2.72), -50, 1); load('potted_plant_02', (.35, 5.35, 0), 0, 1.1); area((.3, 1.6, 1.6), (3, 3, .8), 1.4, 20 if night else 50, (1, .9, .8) if night else (.85, .92, 1), 1.9); area((3.5, .1, 2.8), (3.2, 4.6, .9), 3, 42, (1, .8, .6), 1); return K
def dining():
    reset(68); K = dining_set(); z = .757; gs = wineglass((1.82, 4.05, z), .25) + wineglass((2.2, 4.3, z), 0) + [cyl(.1, .012, (1.98, 4.4, z + .006), mat((.85, .84, .8), .2)), cyl(.1, .012, (2.12, 3.95, z + .006), mat((.85, .84, .8), .2)), ball(.045, (1.98, 4.4, z + .03), mat((.2, .1, .04), .6), (1, 1, .6)), box((.17, .004, .02), (2.02, 4.38, z + .016), CHROME(), (0, 0, 40))]; nap = box((.2, .14, .02), (1.78, 4.35, z + .01), mat((.5, .07, .06), .9), (0, 0, 30), bevel=.005)
    spotit('table', gs + [nap] + K['t6'][:2]); spotit('wall', K['frames'] + K['gap']); ch = [o for o in K['chairs'] if abs(o.matrix_world.translation.x - 2) < .4 and o.matrix_world.translation.y > 4.6]; spotit('chair', ch or [(1.8, 5, .5), (2.2, 5.2, 1)])
    bk = [box((.34, .5, .03), (.52, 3.1, 1.135), mat((.12, .03, .03), .6), (0, 0, 8), bevel=.006)] + paper(.23, .31, (.53, 2.98, 1.152), 98, 12) + paper(.23, .31, (.51, 3.22, 1.152), 98, 9); spotit('book', bk + K['desk']); spotit('till', load('CashRegister_01', (5.9, 2.1, 1.12), 20, .0001) or bk) if 0 else None
    spotit('cam', K['cam'], .012); camera((5.9, .1, 1.66), (3.5, 4.3, 1.12), 20); render('orsino_dining', exposure=.75)
def dwall():
    reset(69); K = dining_set(); spotit('gap', K['gap']); f_ = K['frames']; n = len(f_) // 8; spotit('family', f_[2 * n:3 * n]); spotit('town', f_[1 * n:2 * n] + f_[0:n]); spotit('fleet', f_[3 * n:4 * n] + f_[4 * n:5 * n]); area((2.2, 3.0, 2.3), (2.1, 5.8, 1.7), .8, 16, (1, .86, .7)); camera((2.35, 3.35, 1.72), (2.05, 5.8, 1.72), 26); render('orsino_wall', exposure=.75)
def okitchen():
    reset(70); W, D, H = 6.0, 4.6, 2.8; t = tex('long_white_tiles', 1.0, tint=(.85, .86, .82)); room(W, D, H, t, tex('granite_tile', 1.2, tint=(.5, .45, .42)), back=[(4.35, 5.25, 0, 2.1)]); st = tex('concrete_wall_008', 2, tint=(.1, .1, .1)); ss = mat((.5, .51, .52), .28, .95)
    # the staff door, left
    d = door((.04, 3.1, 0), 90, .9, 2.05, (.16, .2, .2), knob=-1); spotit('staff', d); units(.9, 4.1, D, ss, ss, n=5, h=.9, d=.7)
    hob = [cyl(.11, .02, (1.3 + .32 * i, D - .35 - .28 * j, .93), mat((.02, .02, .02), .5)) for i in range(3) for j in range(2)]; pans = load('pot_enamel_01', (1.3, D - .36, .94), 20) + load('brass_pan_01', (1.95, D - .62, .94), 60); box((1.5, .6, .35), (1.65, D - .3, 2.25), ss, bevel=.02); spotit('hob', hob + pans)
    # the pass: an island with lamps and a rail of tickets
    ps = [box((2.3, .7, .05), (3.15, 2.0, .93), ss, bevel=.01), box((2.2, .6, .88), (3.15, 2.0, .45), ss), cyl(.014, 2.2, (3.15, 1.78, 1.52), CHROME(), (0, 90, 0))] + [cyl(.012, .58, (x, 1.78, 1.23), CHROME()) for x in (2.1, 4.2)]; rn = random.Random(4); tk = []
    for i in range(9): q = box((.085, .002, rn.uniform(.17, .25)), (2.28 + .2 * i, 1.762, 1.42), mat((.88, .87, .8), .8)); tk.append(q); [tk.append(box((rn.uniform(.03, .06), .001, .004), (2.27 + .2 * i, 1.76, 1.47 - .025 * k), mat((.15, .15, .25)))) for k in range(5)]
    spotit('tickets', tk + [ps[2]]); [pendant(x, 2.05, 1.85, H, 20, (1, .72, .4), .1, (.5, .3, .12)) for x in (2.6, 3.7)]; [cyl(.14, .015, (2.5 + .4 * i, 2.05, .965 + 0), mat((.88, .87, .84), .2)) for i in range(4)]
    # store room through the doorway
    sd = [box((1.9, .05, 2.8), (4.8, D + 2.1, 1.4), tex('concrete_wall_008', 1.6, tint=(.7, .68, .62))), plane(2.4, 2.2, (4.8, D + 1.1, .002), tex('concrete_floor_02', 1.4)), box((.05, 2.2, 2.8), (3.85, D + 1.28, 1.4), tex('concrete_wall_008', 1.6, tint=(.7, .68, .62))), box((.05, 2.2, 2.8), (5.75, D + 1.28, 1.4), tex('concrete_wall_008', 1.6, tint=(.7, .68, .62)))]; sh = rack(4.75, D + 1.75, 1.5); [load('cardboard_box_01', (4.5 + .42 * i, D + 1.7, .6), 8 * i, .55) for i in range(2)]; point((4.8, D + 1.0, 2.5), 34, (1, .9, .75), .1); spotit('store', [(4.36, D + .1, 0), (5.24, D + .1, 2.08)])
    hk = jacket((5.94, 3.3, 1.75), (.5, .5, .48), h=.8, w=.34, rot=90); hk += jacket((5.94, 2.85, 1.75), (.03, .03, .03), h=.8, w=.34, rot=90); spotit('aprons', hk); lb = [ball(.3, (5.5, 3.75, .3), tex('rough_linen', .5, tint=(1.3, 1.3, 1.25)), (1, 1, 1.15)), cyl(.09, .14, (5.5, 3.75, .68), tex('rough_linen', .3, tint=(1.3, 1.3, 1.25)))]; spotit('laundry', lb)
    kh = [cyl(.002, .05, (.62 + .09 * i, D - .02, 1.62), CHROME(), (90, 0, 0)) for i in range(0)]; kb = [box((.42, .02, .3), (4.05 - 3.55, D - .02, 1.6), tex('oak_veneer_01', .6))] + [box((.02, .01, .07), (.36 + .07 * i, D - .04, 1.58), CHROME()) for i in range(5) if i != 3]; spotit('keys', kb)
    [point((x, 2.6, 2.72), 30, (.9, .95, 1), .3) for x in (1.5, 4.0)]; [box((1.2, .12, .05), (x, 2.6, 2.78), mat((.95, .97, 1), .4, emit=5)) for x in (1.5, 4.0)]; area((3.1, .1, 2.3), (3.1, 2, 1.3), 2.4, 60, (.95, .97, 1), .8); camera((3.3, .08, 1.68), (3.25, 4.0, 1.0), 20); render('orsino_kitchen', exposure=.3)
def flat():
    reset(71); W, D, H = 4.8, 4.0, 2.6; room(W, D, H, tex('painted_plaster_wall', 2.2, tint=(.56, .62, .6)), tex('laminate_floor_02', 1.5, tint=(.9, .75, .6)), left=[(1.6, 2.9, .85, 2.15)]); window(1.3, 1.3, (-.0, 2.25, .85), 90, bars=(1, 0)); backdrop('bg_cobblestone_parish_road_120', 'left', D, W, e=1.5, at=2.25, size=(6, 4)); c = tex('rough_linen', .5, tint=(.8, .6, .4)); [curtain(.45, 2.1, (.09, y, .2), c, (0, 0, 90), waves=5) for y in (1.45, 3.05)]
    ds, z = desk(3.0, D - .42, 1.7, .72); ck = tex('plywood', .8, tint=(.9, .62, .42)); pb = [box((1.5, .02, .95), (3.0, D - .012, 1.62), ck)]; rn = random.Random(12)
    for i in range(11): x, zz = 2.4 + .3 * (i % 5) + rn.uniform(-.04, .04), 1.95 - .32 * (i // 5) + rn.uniform(-.04, .04); w, h = rn.choice([(.2, .26), (.24, .18), (.16, .22)]); pb.append(box((w, .002, h), (x, D - .026, zz), mat(rn.choice([(.8, .76, .64), (.85, .84, .8), (.7, .68, .6)]), .9), (0, rn.uniform(-5, 5), 0))); [pb.append(box((w * .7, .001, .006), (x, D - .028, zz + h * (.32 - .1 * k)), mat((.15, .15, .15)))) for k in range(6)]; pb.append(ball(.009, (x, D - .032, zz + h * .42), mat((.7, .05, .04), .3)))
    for a, b in (((2.4, 1.95), (3.3, 1.62)), ((3.3, 1.62), (2.72, 1.33)), ((3.6, 1.95), (3.3, 1.62))): L = math.dist(a, b); pb.append(cyl(.0025, L, ((a[0] + b[0]) / 2, D - .034, (a[1] + b[1]) / 2), mat((.6, .04, .03), .8), (0, 90 - math.degrees(math.atan2(b[1] - a[1], b[0] - a[0])), 0)))
    spotit('pinboard', pb); lt = [box((.34, .24, .016), (2.95, D - .48, z + .01), mat((.5, .5, .52), .3, .8), bevel=.004), box((.34, .012, .22), (2.95, D - .34, z + .125), mat((.03, .03, .035), .3), (-14, 0, 0), bevel=.004), box((.3, .1, .002), (2.95, D - .46, z + .019), mat((.05, .05, .05), .6))]; spotit('laptop', lt); bx = load('cardboard_box_01', (3.62, D - .4, z), 12, .62); spotit('box', bx); load('desk_lamp_arm_01', (2.35, D - .28, z), 30, .8); point((2.5, D - .5, z + .4), 9, (1, .75, .45), .05); load('dining_chair_02', (2.9, 2.75, 0), 190, .92); so = load('sofa_02', (.95, 1.15, 0), 90, .8, tint=(.6, .5, .4)) if 0 else load('mid_century_lounge_chair', (1.0, 3.2, 0), -30, 1)
    bs = load('wooden_display_shelves_01', (4.55, 2.3, 0), -90, 1); pf = frame(.3, .22, (1.75, D - .01, 1.6), 0, img='assets/gen/ph_family.png', matw=.03); spotit('photo', pf); hm = load('bronze_shark_statue', (2.2, D - .55, z), 0, .0001) if 0 else []; ca = load('calathea_orbifolia_01', (.45, 3.6, 0), 0, 1); tb = load('round_wooden_table_01', (1.9, 1.7, 0), 0, .6); cup = mug((1.95, 1.7, .6), (.75, .4, .2), fill=(.06, .03, .02)); inv = paper(.12, .17, (1.75, 1.62, .605), 24, 5); spotit('card', inv + cup)
    area((-.3, 2.25, 1.6), (2.4, 2.6, .8), 1.4, 85, (.9, .95, 1), 1.4); area((2.6, .1, 2.4), (2.8, 3.6, 1), 2, 22, (1, .88, .74)); camera((2.2, .1, 1.56), (2.65, 3.6, 1.2), 22); render('elena_flat', exposure=.95)
def garage():
    reset(72); W, D, H = 6.4, 6.0, 2.9; room(W, D, H, tex('concrete_wall_008', 2, tint=(.85, .82, .75)), tex('concrete_floor_02', 2), right=[(3.4, 4.6, 1.3, 2.2)]); window(1.2, .9, (W, 4.0, 1.3), -90, bars=(1, 0)); backdrop('bg_blaubeuren_outskirts_0', 'right', D, W, e=1.5, at=4)
    st = [poly([(math.cos(a) * r, math.sin(a) * r * .8) for a, r in [(k * .449, .3 + .05 * math.sin(k * 1.35)) for k in range(14)]], .001, mat((.02, .018, .015), .25), (3.3, 2.9, .002)), plane(1.75, 4.1, (3.3, 3.2, .0015), tex('concrete_floor_02', 2, tint=(1.35, 1.33, 1.28)))]; spotit('floor', [(2.4, 1.6, 0), (4.2, 1.6, 0), (2.4, 5.2, 0), (4.2, 5.2, 0)])
    sh = rack(1.5, D - .4, 1.7); bx = load('cardboard_box_01', (1.2, D - .45, 1.05), 5, .7); [load('cardboard_box_01', (1.75, D - .42, .55), 10, .6), load('metal_toolbox', (1.75, D - .42, 1.05), 5, 1)]; spotit('spares', bx); tc = load('metal_tool_chest', (3.6, D - .4, 0), 0, 1); spotit('chest', tc); cv = [box((.7, .5, .1), (5.1, D - .45, .8), tex('cotton_jersey', .4, tint=(.7, .7, .68)), (0, 0, 6), bevel=.04), box((.68, .48, .08), (5.1, D - .45, .9), tex('cotton_jersey', .4, tint=(.7, .7, .68)), (0, 0, 2), bevel=.04), box((.95, .6, .04), (5.1, D - .45, .73), tex('plywood', 1)), *[box((.05, .05, .72), (5.1 + s * .42, D - .45 + t * .22, .36), tex('plywood', 1)) for s in (-1, 1) for t in (-1, 1)]]; spotit('cover', cv)
    pc = [*frame(.6, .42, (3.5, D - .01, 1.85), 0, img='final/ev/open_photo.png' if os.path.exists('final/ev/open_photo.png') else 'assets/gen/ph_house.png', matw=.03)]; spotit('poster', pc); load('wooden_ladder', (.35, 3.9, 0), 90, .9); load('rubber_boots', (5.9, 4.9, 0), -20, .9); load('plastic_bottle_gallon', (4.5, D - .3, 0), 0); pendant(3.2, 3.2, 2.45, H, 55, (1, .9, .75), .22)
    area((W + .2, 4, 1.8), (3, 3, .3), 1.2, 60, (.85, .92, 1), .9); area((3.2, .1, 2.5), (3.2, 4, .6), 3, 30, (1, .93, .84)); camera((3.5, .1, 1.65), (3.15, 4.4, .85), 21); render('orsi_garage', exposure=.5)
def creek():
    reset(73); hdri('farmland_overcast', 1.0, 120); wt = mat((.03, .045, .045), .05, coat=1, bump=.15); plane(90, 90, (0, 40, -.5), wt); mu = tex('brown_mud', 2.5); plane(60, 16, (0, -2, 0), tex('leafy_grass', 2.4, tint=(.7, .66, .5))); plane(4.2, 14, (-3.0, -1.5, .012), tex('brown_mud', 2, tint=(1.1, 1, .9)))
    pk = tex('weathered_plank_siding', 1.8, tint=(.5, .56, .6)); x0, y0, w, d, h = -5.6, 4.2, 7.4, 8, 3.2; house(x0, y0, w, d, h, 1.9, pk, tex('corrugated_iron', 1.5, tint=(.55, .42, .36)), gable='y', trim=mat((.5, .5, .48), .7)); gd = tex('weathered_plank_siding', 1.1, tint=(.36, .44, .5)); D_ = [box((1.45, .08, 2.6), (-3.0 + s * .75, y0 - .05, 1.3), gd) for s in (-1, 1)]; D_ += [box((2.9, .05, .12), (-3, y0 - .11, z), gd) for z in (.5, 2.1)]; ch = [cyl(.012, .5, (-3.0, y0 - .15, 1.15), CHROME(), (0, 90, 0)), box((.09, .05, .11), (-3.0, y0 - .17, 1.05), mat((.7, .55, .2), .25, .9), bevel=.01)]
    spotit('doors', D_ + ch); wn = [box((.8, .05, .6), (.6, y0 - .03, 1.5), mat((.03, .035, .04), .1)), box((.95, .04, .22), (.6, y0 - .09, 1.62), tex('plywood', 1, tint=(.8, .7, .6)), (0, 4, 0)), box((.95, .04, .22), (.6, y0 - .09, 1.9), tex('plywood', 1, tint=(.8, .7, .6)), (0, -3, 0))]; spotit('window', wn)
    tr = [box((.2, 7.5, .004), (-3.0 + s * .75 + .03 * k, .2, .02), mat((.03, .025, .02), .6)) for s in (-1, 1) for k in (0,)]; spotit('tracks', [(-4, -2, 0), (-2, -2, 0), (-4, 3.4, 0), (-2, 3.4, 0)])
    jt = tex('plywood', 1.5, tint=(.6, .56, .5)); [box((1.5, .2, .05), (5.5, 4.5 + .24 * i, .1), jt) for i in range(34)]; [cyl(.07, 1.8, (5.5 + s * .7, 4.8 + 2.4 * i, -.1), tex('dark_wood', .6)) for s in (-1, 1) for i in range(4)]; b_ = poly([(-2.2, 0), (-1.9, .5), (1.7, .55), (2.6, .62), (1.9, 0)], 1.3, mat((.5, .5, .46), .5), bevel=.04); b_.matrix_world = Matrix.Translation((8.6, 9.2, -.5)) @ Matrix.Rotation(R(70), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X')
    house(11.5, 13, 6, 5, 2.9, 1.7, tex('white_plaster_02', 2), tex('grey_roof_tiles', 1.6), wins=[(12.8, 1, .9, 1, 2.0), (16, 1, .9, 1, 0)]); spotit('cottage', [(11.5, 13, 0), (17.5, 13, 4.4)]); scatter('grass_medium_01', 150, (-9, 12, 1.0, 4.0), only=LEAF, s=(1.0, 1.7), avoid=lambda x, y: -5.2 < x < -.8); scatter('grass_medium_01', 120, (3.2, 20, 3.5, 5.2), only=LEAF, s=(1.2, 2.0), seed=9, avoid=lambda x, y: 4.5 < x < 6.5); [load('tree_small_02', (x, y, 0), x * 40, 1.3) for x, y in ((-9.5, 8), (-12, 4), (-8.5, 12))]; camera((.9, -6.4, 1.75), (.2, 5, 1.7), 23); render('creek_front', exposure=.15)
def shed():
    reset(74); W, D, H = 7.0, 6.4, 3.1; pk = tex('weathered_plank_siding', 1.6, tint=(.62, .5, .4)); room(W, D, H, pk, tex('concrete_floor_02', 2.2, tint=(.62, .58, .52)), trim=tex('dark_wood', 1), ceil=tex('dark_wood', 2)); [box((.14, D, .2), (x, D / 2, H - .1), tex('dark_wood', 1)) for x in (1.2, 3.5, 5.8)]
    cc = load('covered_car', (2.7, 3.9, 0), 62, 1); spotit('car', cc); d = door((5.85, D - .03, 0), 0, .95, 2.05, (.3, .34, .36), knob=-1); pl = [box((.12, .03, .05), (5.42, D - .09, 1.25), CHROME()), box((.075, .05, .09), (5.42, D - .11, 1.16), mat((.85, .65, .2), .2, 1), bevel=.01), cyl(.022, .012, (5.42, D - .1, 1.22), CHROME(), (90, 0, 0))]; spotit('netdoor', d + pl)
    bt = [o for i in range(3) for o in (cyl(.035, .2, (4.75 + .1 * i, D - .3, .1), glass((.85, .95, 1))), cyl(.014, .03, (4.75 + .1 * i, D - .3, .215), mat((.1, .3, .7), .4)))]; tk = box((.34, .24, .09), (4.35, D - .35, .05), mat((.8, .78, .7), .5), (0, 0, 12), bevel=.02); spotit('bag', bt + [tk])
    nt = mat((.1, .2, .16), .95); [ball(.34 + .05 * i, (.7 + .25 * i, 5.7 - .3 * i, .2), tex('wool_boucle', .15, tint=(.25, .4, .34)), (1, .8, .55)) for i in range(4)]; [cyl(.09, .11, (1.9 + .2 * i, 5.95, 1.9 - .12 * (i % 2)), mat((.8, .3, .08), .6), (90, 0, 0)) for i in range(5)]; cyl(.008, 1.4, (2.3, 6.1, 2.0), tex('wool_boucle', .1), (0, 90, 0)); bn = load('painted_wooden_bench', (.5, 2.2, 0), 90, .9); load('wooden_crate_01', (6.4, 4.6, 0), 10, .8); load('wooden_ladder', (6.7, 3.2, 0), -90, .9); pendant(3.6, 3.4, 2.5, H, 70, (1, .8, .52), .2)
    area((.1, 3, 2.2), (3, 3.6, .4), 1, 30, (.8, .9, 1), .6); area((3.5, .1, 2.6), (3.5, 4.5, .8), 3, 26, (.95, .95, 1)); camera((3.9, .1, 1.66), (3.6, 4.8, 1.0), 20); render('creek_shed', exposure=1.25)
def ev(name, seed, build, cam, tgt, lens=50, ex=.4):
    import s_ev; s_ev.table(seed); build(); s_ev.shot(name, cam, tgt, lens, ex)
def e_scarf():
    def b():
        m = tex('wool_boucle', .12, tint=(1.5, .16, .13)); [box((.5 - .03 * i, .13, .022), (.01 * (i % 2), 0 + .004 * i, .014 + .024 * i), m, (0, 0, 2 * (i % 3) - 2), bevel=.01) for i in range(4)]
        for i in range(15): cyl(.0035, .05, (-.24 - .02, -.055 + .0078 * i, .012), m, (0, 90, 4 * (i % 3)))
    ev('scarf', 81, b, (.1, -.75, .55), (0, 0, .03), 50, .4)
def e_glass():
    def b():
        import s_ev; g = glass((.96, .98, .93)); rn = random.Random(5); p = [(0, 0), (.05, .008), (.072, .04), (.045, .07), (.01, .052)]; q = poly(p, .006, g, bevel=.001); q.matrix_world = Matrix.Translation((-.04, -.03, .002)); 
        for i in range(8): u = box((.0035, .05 - .003 * abs(i - 4), .004), (-.03 + .0078 * i, .005, .009), g, (0, 0, -8), bevel=.001)
        p2 = [(0, 0), (.03, .004), (.022, .026)]; q = poly(p2, .005, g, bevel=.001); q.matrix_world = Matrix.Translation((.06, .02, .002)); s_ev.ruler(0, -.075)
    ev('lampglass', 82, b, (.03, -.3, .26), (.01, 0, 0), 55, .6)
def e_shirt():
    def b():
        m = tex('cotton_jersey', .2, tint=(1.25, 1.25, 1.22)); box((.42, .5, .03), (0, 0, .018), m, bevel=.012); box((.36, .2, .02), (0, .1, .042), m, bevel=.01); [box((.1, .36, .02), (s * .15, -.03, .05), m, (0, 0, s * 9), bevel=.01) for s in (-1, 1)]; box((.17, .05, .035), (0, .23, .055), m, bevel=.012); [cyl(.006, .003, (0, .14 - .07 * i, .055), mat((.9, .9, .88), .3)) for i in range(4)]
        for x, y, r_ in ((.165, -.15, .02), (.185, -.11, .011), (.15, -.19, .008), (.17, -.07, .005)): ball(1, (x, y, .0605), mat((.16, .02, .012), .8), (r_, r_ * 1.3, .0012))
    ev('shirt', 83, b, (.15, -.8, .8), (0, 0, .02), 46, .1)
def e_lock():
    def b():
        import s_ev; br = mat((.75, .55, .18), .22, 1); box((.05, .045, .022), (0, 0, .012), br, bevel=.004); o = [cyl(.0042, .05, (s * .016, .045, .012), CHROME(), (90, 0, 0)) for s in (-1, 1)]; lathe([(.0118, -.0042), (.0202, -.0042), (.0202, .0042), (.0118, .0042), (.0118, -.0042)], (0, .068, .012), CHROME()); text('NOVA 50', .008, (0, .004, .0235), mat((.2, .14, .04), .5), rot=(0, 0, 0)); [cyl(.007, .002, (.09 + .02 * k, -.0, .004 + .002 * k), br) for k in range(2)]; [box((.04, .006, .002), (.115 + .004 * k, .012 * k, .005 + .002 * k), br, (0, 0, 15 * k)) for k in range(2)]; s_ev.ruler(0, -.06)
    ev('padlock', 84, b, (.05, -.32, .27), (.03, .015, 0), 55, .4)
V = dict(scarf=e_scarf, glass=e_glass, shirt=e_shirt, lock=e_lock, yard=yard, stop=stop, opening=opening, night=night_front, dining=dining, wall=dwall, kitchen=okitchen, flat=flat, garage=garage, creek=creek, shed=shed)
CAM = dict(insidecam=insidecam, parkcam=parkcam, stopcam=stopcam); FR = dict(g1=10, g2=12, i1=12, i2=16, h1=16, i3=11)
if __name__ == '__main__':
    if ':' in sys.argv[1]:
        cam, seg = sys.argv[1].split(':'); fr = [int(x) for x in sys.argv[2:]] or range(FR[seg]); f, ex, sat = CAM[cam](seg); keep = set(bpy.data.objects); bpy.context.scene.render.use_persistent_data = False
        for i in fr:
            f(i); render(f'cctv/{cam}_{seg}_{i:02d}', *((1200, 675) if cam == 'stopcam' else (960, 540)), samples=16, exposure=ex, spots=False)
            for o in set(bpy.data.objects) - keep: bpy.data.objects.remove(o, do_unlink=True)
    else:
        for a in sys.argv[1:]: V[a]()
