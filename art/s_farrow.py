"""The first case: a sitting room, a kitchen, a hardware shop, and one camera."""
from s_cctv import *
from s_ev import table, ruler, shot
from s_alder import board, lamp, wclock, BRASS
import kit, sys
RED = (.42, .02, .018)
PORT = lambda: mat((.09, .004, .01), .08, trans=.25, coat=.6)
def dressed(x, y, rot, scarf=True, cap=True, stick=True, walk=None, pose=None, coat=(.16, .13, .09), z=0, h=1.77, hair=(.45, .43, .4), skin=(.58, .38, .3), carry=None):
    """A figure, with or without a flat cap, a long scarf and a walking stick."""
    figure((x, y, z), rot, h, pose or ('walk' if walk is not None else 'stand'), coat=coat, legs=(.07, .065, .06), hair=hair, skin=skin, phase=walk or 0, carry=carry)
    k = h / 1.75; M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Scale(k, 4); lean = .05 if walk is not None else 0
    def put(o, T_): o.matrix_world = M @ T_
    if cap:
        m = mat((.2, .17, .12), .95, bump=.3); put(ball(1, (0, 0, 0), m), Matrix.Translation((lean + .015, 0, 1.755)) @ Matrix.Rotation(R(8), 4, 'Y') @ Matrix.Diagonal((.135, .118, .05, 1))); put(ball(1, (0, 0, 0), m), Matrix.Translation((lean + .125, 0, 1.727)) @ Matrix.Rotation(R(14), 4, 'Y') @ Matrix.Diagonal((.065, .085, .012, 1)))
    if scarf:
        m = mat(RED, .9, bump=.4)
        for a, zz, r in ((0, 1.5, .1), (14, 1.535, .09)): bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=.036, major_segments=32, minor_segments=12); o = bpy.context.object; o.data.materials.append(m); put(o, Matrix.Translation((lean, 0, zz)) @ Matrix.Rotation(R(a), 4, 'Y'))
        put(box((.03, .1, .62), (0, 0, 0), m, bevel=.01), Matrix.Translation((lean + .185, .055, 1.2)) @ Matrix.Rotation(R(3), 4, 'Y')); put(box((.03, .1, .78), (0, 0, 0), m, bevel=.01), Matrix.Translation((lean + .17, -.05, 1.12)) @ Matrix.Rotation(R(5), 4, 'Y'))
        for j in range(5): put(box((.012, .012, .07), (0, 0, 0), m), Matrix.Translation((lean + .14, -.09 + .02 * j, .71)))
    if stick: m = mat((.12, .06, .025), .4); put(cyl(.012, .88, (0, 0, 0), m), Matrix.Translation((.16, -.27, .44)) @ Matrix.Rotation(R(-5), 4, 'Y')); put(cyl(.014, .13, (0, 0, 0), m, (90, 0, 0)), Matrix.Translation((.12, -.27, .885)))
def decanter(x, y, z, fill=.6, s=1):
    pr = [(.0, .004), (.052, .004), (.058, .02), (.058, .11), (.05, .135), (.018, .165), (.016, .22), (.026, .232)]
    o = [lathe([(r * s, h * s) for r, h in pr] + [((r - .004) * s, (h + .002) * s) for r, h in reversed(pr)], (x, y, z), glass((.98, 1, 1))), lathe([(0, 0), (.014 * s, 0), (.014 * s, .02 * s), (.026 * s, .045 * s), (.02 * s, .075 * s), (0, .08 * s)], (x, y, z + .222 * s), glass((.98, 1, 1)))]
    o.append(cyl(.0535 * s, .115 * fill * s, (x, y, z + (.008 + .0575 * fill) * s), PORT())); return o
def portglass(x, y, z, fill=.7):
    pr = [(0, .0), (.03, .0), (.03, .003), (.004, .008), (.004, .05), (.02, .062), (.026, .085), (.024, .12)]
    o = [lathe(pr + [(r - .0015, h + .001) for r, h in reversed(pr[4:])], (x, y, z), glass((.98, 1, 1)))]
    if fill > .1: o.append(lathe([(0, .064), (.0185, .064), (.0243, .085), (.0238, .062 + .05 * fill), (0, .062 + .05 * fill)], (x, y, z), PORT()))
    else: o.append(cyl(.012, .002, (x, y, z + .064), PORT()))
    return o
def tin(x, y, z, rot=0, s=1):
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Scale(s, 4); o = [cyl(.045, .12, (0, 0, .06), mat((.62, .1, .05), .35)), cyl(.046, .006, (0, 0, .122), mat((.6, .6, .6), .25, 1)), box((.07, .002, .05), (0, -.0446, .062), mat((.9, .85, .6), .6)), text('MOLGON', .016, (0, -.0462, .068), mat((.05, .05, .05), .6)), text('POISON', .012, (0, -.0462, .046), mat((.6, .05, .03), .6))]
    bpy.context.view_layer.update()
    for q in o: q.matrix_world = M @ q.matrix_world
    return o
def photo():
    reset(71); hdri('cloudy_vondelpark', 1.0, 210); plane(30, 30, (0, 0, 0), tex('leafy_grass', 3))
    backdrop('bg_cloudy_vondelpark_120', 'back', 6, 4, e=1.1, off=5, size=(22, 12), at=.3, z=2.6)
    dressed(-.42, 0, -82, h=1.77); figure((.42, .02, 0), -98, 1.7, 'stand', coat=(.09, .12, .1), legs=(.08, .08, .08), hair=(.62, .6, .56), skin=(.6, .4, .32)); load('wooden_picnic_table', (1.9, 1.6, 0), 20)
    camera((.15, -4.9, 1.5), (.15, 0, 1.06), 46, 5, (0, -.6, 1.2)); render('_photo', 1000, 750, samples=48, exposure=.2, spots=False)
def gent(x, y, rot):
    """A wing-back armchair."""
    m = tex('velour_velvet', .5, tint=(.2, .09, .07)); M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(rot), 4, 'Z'); o = []
    for s, p, r in (((.74, .7, .26), (0, 0, .3), (0, 0, 0)), ((.56, .58, .14), (0, -.05, .47), (0, 0, 0)), ((.66, .16, .66), (0, .32, .7), (-9, 0, 0)), ((.14, .68, .34), (.33, -.02, .5), (0, 0, 0)), ((.14, .68, .34), (-.33, -.02, .5), (0, 0, 0)), ((.1, .3, .34), (.33, .24, .82), (-6, 0, 8)), ((.1, .3, .34), (-.33, .24, .82), (-6, 0, -8))):
        q = box(s, (0, 0, 0), m, bevel=.055); q.matrix_world = M @ Matrix.Translation(p) @ Matrix.Rotation(R(r[0]), 4, 'X') @ Matrix.Rotation(R(r[2]), 4, 'Z'); o.append(q)
    for a in (-.3, .3):
        for b in (-.28, .28): q = cyl(.022, .17, (0, 0, 0), mat((.08, .04, .02), .4)); q.matrix_world = M @ Matrix.Translation((a, b, .085)); o.append(q)
    return o
K = {}
def sitting():
    reset(72); W, D, H = 5.2, 4.6, 2.6; wm = tex('painted_plaster_wall', 2.2, tint=(.3, .37, .32)); tr = mat((.62, .59, .5), .5); wood = tex('walnut_veneer', 1, tint=(.55, .42, .34))
    room(W, D, H, wm, tex('wood_floor', 1.6, tint=(.5, .38, .3)), left=[(1.5, 2.9, .8, 2.2)]); window(1.4, 1.4, (0, 2.2, .8), 90, bars=(1, 1)); backdrop('bg_autumn_road_0', 'left', D, W, e=1.3, size=(11, 6.2))
    c = tex('rough_linen', .5, tint=(.4, .2, .15)); curtain(.45, 2.2, (.16, 1.2, .1), c, (0, 0, 90), 5); curtain(.45, 2.2, (.16, 3.2, .1), c, (0, 0, 90), 5)
    box((2.9, 2.2, .016), (2.55, 2.3, .008), tex('wool_boucle', .5, tint=(.4, .16, .13)), bevel=.008)
    # fireplace
    fx = 2.6; br = mat((.5, .47, .4), .6); box((1.5, .28, 1.14), (fx, D - .14, .57), br, bevel=.006); box((1.7, .36, .055), (fx, D - .18, 1.16), wood, bevel=.01); box((.78, .03, .7), (fx, D - .285, .4), mat((.015, .014, .013), .9)); [cyl(.045, .42, (fx - .12 + .12 * i, D - .34, .1 + .05 * (i % 2)), mat((.06, .04, .03), .95), (0, 90, 12 * i)) for i in range(3)]
    K['clock'] = load('mantel_clock_01', (fx, D - .2, 1.188)); K['photo'] = frame(.3, .225, (fx + .5, D - .19, 1.33), -6, img='assets/gen/ph_chess.png', matw=.012); load('wooden_candlestick', (fx - .55, D - .2, 1.188)); frame(.9, .62, (fx, D - .02, 1.85), 0, img='assets/gen/bg_farmland_overcast_120.png', matw=.05)
    # the game
    tx, ty = 2.55, 2.35; cyl(.4, .03, (tx, ty, .6), wood); cyl(.035, .58, (tx, ty, .3), wood); cyl(.2, .03, (tx, ty, .02), wood); z = .616
    K['board'] = board(tx, ty + .04, z, 90, seed=8); K['dec'] = decanter(tx + .05, ty - .29, z, .55); K['gA'] = portglass(tx - .29, ty - .17, z, 0); K['gB'] = portglass(tx + .3, ty - .13, z, .8); K['book'] = [box((.11, .15, .008), (tx - .22, ty + .3, z + .004), mat((.1, .16, .13), .6), (0, 0, 20)), *paper(.1, .14, (tx - .22, ty + .3, z + .009), 20, 9, hand=True)]
    K['chairA'] = gent(tx - .98, ty + .05, 78); K['chairB'] = gent(tx + 1.0, ty + .05, -82)
    # the desk, under the lamp
    dx, dy = 4.72, 3.35; box((.62, 1.2, .04), (dx, dy, .75), wood, bevel=.006); [box((.56, .32, .7), (dx, dy + s * .42, .36), wood, bevel=.004) for s in (-1, 1)]; z2 = .772
    K['lamp'] = lamp(dx + .12, dy + .42, z2, 15); K['letter'] = paper(.21, .29, (dx - .1, dy + .1, z2), -78, 11, hand=True) ; cyl(.005, .14, (dx - .14, dy - .1, z2 + .008), mat((.02, .02, .03), .3, .4), (90, 0, 30)); K['album'] = album(dx - .05, dy - .36, z2, -84)
    books(3.9, 4.9, D - .16, 1.32); books(3.9, 4.75, D - .16, 1.68); [box((1.2, .25, .025), (4.5, D - .13, zz), wood) for zz in (1.305, 1.665, 2.0)]; books(3.95, 5.0, D - .16, 2.02, hmax=.22)
    # coats by the door
    px, py = 1.3, 4.1; cyl(.02, 1.75, (px, py, .88), wood); cyl(.2, .03, (px, py, .02), wood); [cyl(.01, .2, (px + .08 * math.cos(a), py + .08 * math.sin(a), 1.68), wood, (0, 60, math.degrees(a))) for a in (0, 1.57, 3.14, 4.71)]; jacket((px + .04, py - .12, 1.62), (.09, .11, .09), .95, .44, 10)
    K['coats'] = [cyl(.3, .06, (px, py, .03), None), cyl(.26, 1.1, (px, py - .05, 1.15), None)]; [setattr(o, 'hide_render', True) for o in K['coats']]
    M = Matrix.Translation((px + .27, py - .22, .012)) @ Matrix.Rotation(R(25), 4, 'Z'); q = box((.07, .15, .002), (0, 0, 0), mat((.9, .89, .84), .8)); q.matrix_world = M @ Matrix.Rotation(R(9), 4, 'Y'); K['coats'].append(q)
    lamp(.55, 1.0, .62, 10); load('side_table_01', (.55, 1.0, 0), 0, 1)
    area((-.3, 2.2, 1.6), (3, 2.5, .5), 1.6, 120, (.75, .85, 1), 1.4); area((2.6, .2, 2.5), (2.6, 3, .5), 2.2, 20, (1, .88, .72)); marker(1, (tx - .62, ty - .5, 0), 12, 1.1)
def album(x, y, z, rot):
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z'); o = []; rn = random.Random(4)
    def b(s, p, m, r=(0, 0, 0)): q = box(s, (0, 0, 0), m); q.matrix_world = M @ Matrix.Translation(p) @ Matrix.Rotation(R(r[1]), 4, 'Y'); o.append(q); return q
    b((.5, .3, .008), (0, 0, .004), mat((.12, .03, .03), .6)); pg = mat((.82, .78, .66), .8)
    for s in (-1, 1): b((.235, .285, .014), (s * .12, 0, .015), pg, (0, s * 2, 0))
    for s in (-1, 1):
        for i in range(3):
            for j in range(3):
                if s == 1 and i == 1 and j == 1: continue
                col = mat(rn.choice([(.45, .08, .06), (.08, .2, .4), (.1, .3, .16), (.45, .3, .07), (.3, .1, .3)]), .6); xx, yy = s * .12 + (i - 1) * .066, (j - 1) * .08; b((.042, .052, .0006), (xx, yy, .0245), mat((.9, .88, .8), .7)); b((.034, .044, .0006), (xx, yy, .025), col)
    b((.05, .06, .0004), (.12, 0, .0244), mat((.66, .62, .5), .8)); return o
def room_(): sitting(); [spotit(k, v) for k, v in (('game', [*K['board'], *K['dec'], *K['gA'], *K['gB']]), ('chair', K['chairA']), ('chair2', K['chairB']), ('letter', K['letter']), ('album', K['album']), ('photo', K['photo']), ('coats', K['coats']), ('clock', K['clock']))]; camera((2.3, .12, 1.98), (2.72, 3.6, .72), 20); render('farrow_room', exposure=.75)
def table_(): sitting(); [spotit(k, K[k]) for k in ('dec', 'gA', 'gB', 'book')]; spotit('board', K['board']); area((3.4, 1.0, 1.7), (2.55, 2.3, .6), .5, 10, (1, .84, .62)); camera((2.62, 1.3, 1.22), (2.55, 2.34, .66), 36, 9, (2.55, 2.2, .68)); render('farrow_table', exposure=.45)
def kitchen_():
    reset(73); W, D, H = 3.9, 3.5, 2.55; wm = tex('painted_plaster_wall', 2.2, tint=(.74, .7, .54)); tile = tex('long_white_tiles', .9, tint=(.8, .8, .7)); room(W, D, H, wm, tex('concrete_floor_02', 1.6, tint=(.6, .5, .42)), back=[(1.1, 2.3, 1.08, 2.1)]); window(1.2, 1.02, (1.7, D, 1.08), 0, bars=(1, 1)); backdrop('bg_cloudy_vondelpark_0', 'back', D, W, e=1.3)
    m = mat((.55, .5, .36), .5); top = tex('oak_veneer_01', 1, tint=(.5, .38, .28)); box((1.1, .02, .5), (.55, D - .01, 1.15), tile); box((1.6, .02, .5), (3.1, D - .01, 1.15), tile); units(0, 2.75, D, m, top, n=4); load('electric_stove', (3.1, D - .32, 0), 0, 1.02); units(3.4, 3.9, D, m, top, n=1)
    tap((1.7, D - .08, .895)); K['sink'] = [box((.55, .4, .006), (1.7, D - .3, .897), mat((.5, .5, .5), .25, 1), bevel=.002), box((.44, .32, .005), (1.7, D - .3, .9), mat((.06, .06, .06), .4, .6)), box((.3, .02, .28), (1.7, D - .1, 1.04), None)]; K['sink'][-1].hide_render = True
    load('vintage_electric_kettle', (.35, D - .3, .895), 150); z = .895
    K['bottle'] = load('wine_bottles_01', (2.28, D - .36, z), 20, 1, only='wine_bottles_01_bordeaux'); K['bottle'] += [cyl(.012, .03, (2.42, D - .42, z + .012), mat((.5, .34, .18), .9), (90, 0, 40))]
    # the delivery, on the table
    load('round_wooden_table_01', (2.9, 1.45, 0), 0, .72); cb = mat((.42, .29, .17), .85); bx, by, bz = 2.86, 1.5, .725; K['box'] = [box((.34, .012, .16), (bx, by + s * .12, bz + .08), cb) for s in (-1, 1)] + [box((.012, .24, .16), (bx + s * .164, by, bz + .08), cb) for s in (-1, 1)] + [box((.34, .24, .006), (bx, by, bz + .004), cb), box((.34, .1, .006), (bx, by - .165, bz + .17), cb, (-28, 0, 0)), *paper(.13, .18, (bx - .24, by - .15, bz + .001), 15, 7)]; [box((.1, .01, .05), (bx - .1 + .05 * i, by - .02 + .03 * (i % 3), bz + .05 + .015 * i), mat((.7, .66, .5), .9), (30 * i, 20, 40 * i)) for i in range(5)]
    load('wooden_stool_01', (2.15, 1.25, 0)); K['bin'] = [cyl(.15, .42, (.45, 2.55, .21), mat((.5, .5, .48), .35, .8), r2=.18), cyl(.172, .01, (.45, 2.55, .415), mat((.03, .03, .03), .9)), *[box((.1, .008, .07), (.4 + .05 * i, 2.5 + .06 * i, .425), mat((.8, .78, .7), .9), (40 * i, 20, 50 * i)) for i in range(3)]]
    cal = [box((.3, .006, .42), (.62, D - .025, 1.72), mat((.88, .87, .82), .7)), plane(.28, .17, (.62, D - .03, 1.82), image_mat('assets/gen/bg_farmland_overcast_0.png'), (90, 0, 0))] + [box((.26, .002, .0015), (.62, D - .03, 1.71 - .033 * i), mat((.3, .3, .3))) for i in range(6)] + [box((.0015, .002, .165), (.49 + .037 * i, D - .03, 1.627), mat((.3, .3, .3))) for i in range(8)]; spotit('calendar', cal)
    for k in ('sink', 'bottle', 'box', 'bin'): spotit(k, K[k])
    area((1.7, D + .3, 1.7), (1.9, 1, .6), 1.3, 75, (.8, .88, 1), 1); area((1.9, .3, 2.45), (1.9, 3, .8), 2, 32, (1, .88, .7)); camera((1.55, .1, 1.62), (2.0, 3.2, 1.02), 21); render('farrow_kitchen', exposure=.5)
def hardware(people=False):
    W, D, H = 5.0, 4.6, 2.6; wood = tex('oak_veneer_01', 1, tint=(.5, .38, .28)); dk = mat((.1, .13, .11), .5); rn = random.Random(11); k = {}
    room(W, D, H, tex('painted_plaster_wall', 2.2, tint=(.6, .56, .42)), tex('wood_floor', 1.5, tint=(.45, .36, .3)), back=[(3.4, 4.4, 0, 2.15), (.4, 2.9, .85, 2.1)]); window(2.5, 1.25, (1.65, D, .85), 0, dk, bars=(2, 0)); [box((.06, .12, 2.2), (x, D + .03, 1.1), dk) for x in (3.4, 4.4)]; box((1.0, .02, 2.1), (3.9, D + .05, 1.07), glass((.95, 1, 1))); backdrop('bg_cobblestone_parish_road_0', 'back', D, W, e=1.2, off=4, size=(13, 7.3), at=2.5, z=1.9)
    box((.7, 2.3, .92), (.75, 2.2, .46), wood, bevel=.01); box((.8, 2.4, .04), (.75, 2.2, .94), tex('walnut_veneer', 1), bevel=.008); k['till'] = load('CashRegister_01', (.7, 2.75, .96), 110, .6); k['pad'] = [box((.16, .22, .012), (.85, 1.95, .966), mat((.1, .07, .05), .6), (0, 0, -80)), *paper(.14, .2, (.85, 1.95, .974), -80, 8, hand=True)]
    def stock(x0, x1, y, z, ax='x', s=1):
        p = x0
        while p < x1 - .06:
            w, h = rn.uniform(.06, .14), rn.uniform(.08, .24); col = mat(rn.choice([(.5, .1, .06), (.08, .22, .36), (.14, .3, .14), (.55, .42, .1), (.5, .48, .42), (.2, .18, .16)]), .5); pos = (p + w / 2, y, z + h / 2) if ax == 'x' else (y, p + w / 2, z + h / 2); (cyl(w / 2, h, pos, col) if rn.random() < .45 else box((w * .95, .14, h) if ax == 'x' else (.14, w * .95, h), pos, col, bevel=.004)); p += w + .012
    for z in (.35, .8, 1.25, 1.7, 2.1):
        box((.3, 3.2, .025), (W - .16, 2.0, z), wood); box((.24, 2.6, .025), (.12, 2.1, z + .2), wood) if z > .8 else None
        if z < 2: (stock(.45, 2.0, W - .16, z + .013, 'y'), stock(2.62, 3.55, W - .16, z + .013, 'y')) if abs(z - 1.25) < .01 else stock(.45, 3.55, W - .16, z + .013, 'y')
        if .8 < z < 2: stock(.9, 3.3, .12, z + .213, 'y')
    k['shelf'] = [*tin(W - .2, 2.52, 1.263, -90), box((.01, .34, .06), (W - .31, 2.3, 1.23), mat((.9, .86, .5), .6)), text('MOLES', .045, (W - .318, 2.3, 1.215), mat((.05, .05, .05), .6), (90, 0, -90)), box((.02, .5, .01), (W - .1, 2.3, 1.27), None)]; k['shelf'][-1].hide_render = True
    [cyl(.014, 1.4, (2.2 + .09 * i, D - .2, .75), mat((.4, .28, .15), .7), (8, 0, 0)) for i in range(5)]; [cyl(.13 + .0 * i, .26, (2.0 + .32 * i, 4.15, .13), mat((.5, .5, .5), .35, .9), r2=.16) for i in range(3)]
    M = (4.72, 4.3, 2.35); k['cam'] = [*load('security_camera_01', M, 215, 1)]; box((1.1, .7, .012), (3.9, D - .5, .006), mat((.05, .05, .05), .9)); [box((.9, .12, .05), (x, y, H - .04), mat((1, .97, .9), .5, emit=10)) for x in (1.7, 3.5) for y in (1.3, 3.1)]; [area((x, y, H - .08), (x, y, 0), .6, 40, (1, .94, .84)) for x in (1.7, 3.5) for y in (1.3, 3.1)]; area((1.65, D + .5, 2), (2, 2, .5), 2, 80, (.85, .92, 1), 1.3); return k
def shop_():
    reset(74); k = hardware(); [spotit(a, k[a]) for a in ('till', 'pad', 'shelf', 'cam')]; camera((2.3, .14, 1.62), (2.75, 4.2, 1.28), 19); render('garrity_shop', exposure=-.1)
def decanter_(): table(75); decanter(0, 0, 0, .55); ruler(0, -.1); shot('q_decanter', (.16, -.78, .32), (0, 0, .13), 62, .6)
def album_(): table(76, False); album(0, 0, 0, 0); load('magnifying_glass_01', (.21, -.16, .0), 30, .7); ruler(-.02, -.2); shot('q_album', (.06, -.72, .58), (.03, 0, 0), 50, .1)
def photo_ev(): table(77); frame(.3, .225, (0, 0, .012), 0, img='assets/gen/ph_chess.png', matw=.014, tilt=0); shot('q_photo', (0, -.16, .62), (0, -.004, 0), 50, .7, 12)
def tin_(): table(78); tin(0, 0, 0, 12, 1); ruler(0, -.1); shot('q_tin', (.1, -.5, .2), (0, 0, .06), 62, .5)
# ---- the shop's camera: over the door side, looking down the counter
def garcam(seg):
    reset(79); hardware(); camera((4.5, .35, 2.4), (2.25, 3.1, .85), 19); norah = lambda i: figure((.3, 2.2 + .04 * (i % 2), 0), 4 * (i % 3), 1.6, 'stand', top=(.05, .11, .17), hair=(.72, .7, .68), skin=(.6, .42, .35))
    def can(M): o = tin(0, 0, 0, 90); bpy.context.view_layer.update(); [setattr(q, 'matrix_world', M @ Matrix.Translation((.05, 0, -.03)) @ q.matrix_world) for q in o]
    def f(i):
        norah(i)
        if seg == 'g1':  # a younger man: light bulbs
            if i >= 1:
                q = at({1: (3.85, 4.2, -95), 3: (2.9, 2.9, 215), 4: (1.55, 2.5, 185), 6: (1.5, 2.5, 180), 7: (2.9, 3.2, 45)}, i); figure((q[0], q[1], 0), q[2], 1.8, 'walk' if i not in (5, 6) else 'reach', coat=(.07, .1, .17), top=(.3, .05, .04), legs=(.05, .06, .1), hair=(.12, .08, .045), phase=i * .4)
                if 4 <= i <= 6: [box((.06, .06, .1), (1.0, 2.35 + .08 * j, 1.01), mat((.85, .8, .3), .5)) for j in range(2)]
        else:
            if i >= 1:
                q = at({1: (3.85, 4.25, -95), 3: (4.15, 2.75, -40), 4: (4.2, 2.5, 0), 5: (4.15, 2.5, 5), 7: (2.3, 2.3, 180), 8: (1.55, 2.25, 180), 10: (1.55, 2.25, 176), 11: (3.0, 3.2, 40)}, i); dressed(q[0], q[1], q[2], walk=i * .4 if i not in (4, 5, 8, 9, 10) else None, pose='reach' if i in (4, 5, 9) else None, stick=i not in (4, 5), carry=can if i in (6, 7, 11) else None)
                if 8 <= i <= 10: tin(1.02, 2.3, .96, 90)
                if i >= 9 and i <= 10: [box((.065, .14, .002), (.98 + .01 * j, 2.12, .963 + .002 * j), mat((.4, .28, .2), .8), (0, 0, 20 * j)) for j in range(2)]
    return f, .0, .7
if __name__ == '__main__':
    a = sys.argv[1]
    if a.startswith('garcam:'):
        seg = a[7:]; fr = [int(x) for x in sys.argv[2:]] or range({'g1': 8, 'g2': 12}[seg]); f, ex, sat = garcam(seg); keep = set(bpy.data.objects); bpy.context.scene.render.use_persistent_data = False
        for i in fr:
            f(i); render(f'cctv/garcam_{seg}_{i:02d}', 960, 540, samples=16, exposure=ex, spots=False)
            for o in set(bpy.data.objects) - keep: bpy.data.objects.remove(o, do_unlink=True)
    else: dict(photo=photo, room=room_, table=table_, kitchen=kitchen_, shop=shop_, decanter=decanter_, album=album_, photoev=photo_ev, tin=tin_)[a]()
