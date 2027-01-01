from s_town import *
import s_town
def kestrel():
    reset(31); hdri('farmland_overcast', 1.0, 60); mu = tex('brown_mud', 2.5); plane(80, 80, (0, 10, 0), mu); bl = tex('concrete_wall_008', 1.6); br = tex('factory_brick', 1.7, tint=(.95, .85, .78)); pl = tex('plywood', 1.2)
    for i in range(3):
        x = 1.2 + i * 6.2; wall(6.0, 2.7, (x, 9, 0), br, 0, [(.8, 2.3, .9, 2.1), (3.6, 4.6, 0, 2.15)]); wall(6.0, 2.5, (x, 9, 2.7), br if i == 0 else bl, 0, [(.8, 2.1, .9, 2.0), (3.6, 4.8, .9, 2.0)]) if i < 2 else None; wall(7, 5.2 if i < 2 else 2.7, (x, 16, 0), bl, -90)
        if i < 1:
            for k in range(7): r = poly([(-3.4, 0), (0, 2.1), (3.4, 0), (3.2, 0), (0, 1.95), (-3.2, 0)], .05, tex('oak_veneer_01', 1)); r.matrix_world = Matrix.Translation((x + k * .95, 12.4, 5.2)) @ Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
    # scaffold
    st = mat((.45, .46, .47), .35, 1)
    for x in (1.0, 3.2, 5.4, 7.6, 9.8):
        for y in (7.6, 8.6): cyl(.024, 6.6, (x, y, 3.3), st)
        for z in (2.55, 4.6): cyl(.024, 1.2, (x, 8.1, z), st, (90, 0, 0))
    for z in (2.5, 3.5, 4.55, 5.5): cyl(.024, 9.2, (5.4, 7.6, z), st, (0, 90, 0))
    for z in (2.6, 4.65): [box((8.9, .22, .04), (5.4, 7.75 + .24 * k, z), pl) for k in range(4)]
    # open stairwell in the near house
    so = []
    for k in range(9): so.append(box((.95, .26, .18), (5.3, 9.5 + .26 * k, .09 + .19 * k), tex('concrete_wall_008', 1)))
    fo = mat((.95, .32, .05), .7, bump=.4); rn = random.Random(1)
    for k in range(24): so.append(ball(rn.uniform(.03, .055), (4.8 + .04 * k, 8.98, 2.2 + rn.uniform(-.015, .015)), fo, (1, .7, .7)))
    for k in range(24): [so.append(ball(rn.uniform(.025, .05), (x_, 8.98, .09 * k), fo, (.7, .7, 1))) for x_ in (4.78, 5.83)]
    spotit('stair', so); spot((5.3, 9.4, 2.5), (5.3, 11, 0), 60, 100, (1, .85, .6))
    # site office
    co = tex('corrugated_iron', 1.3, tint=(.4, .5, .55)); ox, oy = -4.6, 5.6; box((4.6, 2.4, 2.5), (ox, oy + 1.2, 1.35), co, bevel=.02); box((4.8, 2.6, .1), (ox, oy + 1.2, 2.65), MT()); d = door((ox + 1.3, oy - .03, .15), 0, .85, 1.98, (.2, .24, .26)); box((1.5, .04, .85), (ox - .8, oy - .01, 1.6), mat((.9, .8, .55), .3, emit=.7)); window(1.5, .85, (ox - .8, oy - .07, 1.18), 0, mat((.1, .1, .1), .5), bars=(1, 0), depth=.08); box((1.3, .8, .15), (ox + 1.3, oy - .4, .075), pl); text('DUNMORE & SON', .17, (ox - .8, oy - .02, 2.28), mat((.9, .88, .8), .6))
    spotit('boots', load('rubber_boots', (ox + 1.72, oy - .35, .15), -14, .95, only=['rubber_boots_dirty_l', 'rubber_boots_dirt_r'])); cb = load('clipboard', (ox + .42, oy - .035, 1.55), 0, 1.25, rx=90); cb += paper(.19, .27, (0, 0, 0), 0, 9)[:0]; spotit('dockets', cb)
    v = car((6.3, 5.6, 0), 205, (.8, .8, .78), 'van', plate='DUN 208'); spotit('van', v); M = v[0].matrix_world
    t = text('DUNMORE & SON', .3, (0, 0, 0), mat((.08, .14, .3), .5)); t.matrix_world = Matrix.Translation((6.3, 5.6, 0)) @ Matrix.Rotation(R(205), 4, 'Z') @ Matrix.Translation((-.75, 1.005, 1.45)) @ Matrix.Rotation(R(180), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X'); [ball(rn.uniform(.05, .14), (-.55 + rn.uniform(-1.5, 2), 3.45 + rn.uniform(-.3, .1), .4), mat((.2, .13, .08), .95), (1, .1, .6)) for _ in range(0)]
    [load('cement_bag', (1.9 + .5 * (i % 3), 6.2 + .1 * (i // 3), .18 * (i // 3)), 90 + 4 * i) for i in range(8)]; load('wooden_ladder', (3.6, 6.9, 0), 20); load('concrete_road_barrier', (.6, 6.6, 0), 15); load('tool_cart', (-2.0, 5.2, 0), 0, .9); [box((1.2, 1.0, .14), (-.9, 7.3, .07 + .15 * i), pl) for i in range(2)]; [box((.215, .1, .065), (-1.25 + .23 * (i % 4), 7.1 + .11 * ((i // 4) % 4), .34 + .068 * (i // 16)), br) for i in range(52)]; load('modular_chainlink_fence', (-9, 9, 0), 0, 1)
    plane(3.2, 2.1, (.9, 2.6, .004), mat((.05, .045, .04), .03)); plane(1.6, 1.0, (-2.3, 2.9, .004), mat((.05, .045, .04), .03)); camera((.4, -.9, 1.7), (.75, 6, 1.7), 22); render('kestrel_site')

def fore_set(night=True):
    """Shop front on y=0 facing -y, pumps along y=-6, road along y=-13."""
    hdri('moonless_golf' if night else 'autumn_road', .22 if night else .9, 200 if night else 30, (.5, .65, 1.1) if night else None); K = {}
    plane(120, 60, (0, -20, -.03), mat((.05, .06, .03), 1)); plane(26, 11.6, (0, -5, 0), tex('concrete_pavement', 3, tint=(.55, .55, .55))); plane(120, 7.5, (0, -14.4, -.015), tex('asphalt_02', 3, tint=(.62, .62, .65))); [box((2.6, .13, .004), (-40 + 6 * i, -14.4, -.012), mat((.75, .74, .7), .7)) for i in range(14)]; box((120, .12, .004), (0, -17.9, -.012), mat((.75, .74, .7), .7))
    wh = mat((.72, .72, .7), .5); gr = mat((.03, .16, .11), .4, coat=.4); wall(11, 3.3, (-5.5, 0, 0), wh, 0, [(1.0, 5.6, .7, 2.5), (6.4, 7.5, 0, 2.3)]); box((11.2, 6.2, .3), (0, 3, 3.35), wh); box((11.3, .2, .75), (0, -.1, 3.35), gr, bevel=.02); text('FENNER’S GARAGE', .46, (-1.4, -.21, 3.33), mat((1, .9, .7), .4, emit=5 if night else .6), depth=.01); box((11, .1, 3.2), (0, 5.5, 1.6), mat((.75, .74, .7), .8)); plane(11, 5.5, (0, 2.75, .01), tex('square_tiled_wall', 1.5, tint=(.8, .8, .78))); [box((.1, 5.5, 3.2), (s * 5.45, 2.75, 1.6), wh) for s in (-1, 1)]
    window(4.6, 1.8, (-2.2, 0, .7), 0, mat((.12, .13, .13), .4, .6), bars=(2, 0)); rn = random.Random(6)
    for z in (.5, .95, 1.4, 1.85):
        box((4.4, .35, .03), (-2.2, 1.6, z), wh); [box((rn.uniform(.09, .2), .12, rn.uniform(.14, .3)), (-4.3 + .23 * i, 1.55, z + .14), mat((rn.uniform(.1, .8), rn.uniform(.1, .6), rn.uniform(.05, .5)), .5)) for i in range(19)]
    d = [box((1.02, .03, 2.22), (1.45, .07, 1.13), glass((.95, 1, 1))), box((.04, .1, 2.3), (.9, .05, 1.15), MT()), box((.04, .1, 2.3), (2.0, .05, 1.15), MT()), box((.03, .05, .5), (1.05, .0, 1.1), CHROME())]; K['door'] = d
    for x in (-3.5, 0, 3.5): box((1.4, .3, .04), (x, 2.4, 3.15), mat((1, .96, .9), .5, emit=10 if night else 3)); area((x, 2.4, 3.1), (x, 2.4, 0), 1, 130 if night else 40, (1, .96, .88))
    # canopy
    box((12, 6.4, .55), (0, -6.3, 4.75), wh, bevel=.03); box((12.1, .08, .5), (0, -9.52, 4.75), gr); box((12.1, .08, .5), (0, -3.08, 4.75), gr); [box((.3, .3, 4.5), (x, -6.3, 2.25), wh, bevel=.02) for x in (-4.6, 4.6)]
    for x in (-3.4, 0, 3.4):
        for y in (-5, -7.7): box((.9, .5, .03), (x, y, 4.46), mat((1, .97, .9), .5, emit=16 if night else 2)); night and area((x, y, 4.42), (x, y, 0), .8, 210, (1, .96, .86))
    for n, x in ((1, -2.2), (2, 2.2)):
        box((1.9, .9, .16), (x, -6.3, .08), tex('concrete_wall_008', 1), bevel=.03); p = [box((.85, .48, 1.75), (x, -6.3, 1.03), mat((.75, .75, .73), .35), bevel=.03), box((.87, .5, .3), (x, -6.3, 1.9), gr, bevel=.02)]
        for s in (-1, 1): p.append(box((.5, .01, .3), (x, -6.3 + s * .246, 1.5), mat((.02, .03, .03), .2))); p.append(box((.3, .01, .1), (x, -6.3 + s * .252, 1.54), mat((.8, .9, .7), .4, emit=1.5))); p.append(text(str(n), .22, (x, -6.3 + s * .256, 1.9), mat((.9, .88, .8), .5), (90, 0, 0 if s < 0 else 180)))
        for s in (-1, 1):
            for j, c in enumerate(((.03, .03, .03), (.05, .35, .12))): xx = x + s * .36 * (1 if j else 1) - s * (.15 if j else 0); p.append(box((.08, .09, .22), (xx, -6.3 - .27, 1.05), mat(c, .4), (18, 0, 0), bevel=.015)); cv = [(xx, -6.5, .95), (xx, -6.72, .5), (xx, -6.6, .25), (x + s * .45, -6.52, .6)]; [cyl(.013, (Vector(a) - Vector(b)).length, [(a[q] + b[q]) / 2 for q in range(3)], mat((.02, .02, .02), .5)).__setattr__('rotation_euler', (Vector(b) - Vector(a)).to_track_quat('Z', 'Y').to_euler()) for a, b in zip(cv, cv[1:])]
        K['pump%d' % n] = p
    bx, by = 3.75, -6.3; K['bin'] = [box((.48, .48, .95), (bx, by, .5), mat((.09, .1, .1), .5), bevel=.03), box((.5, .5, .2), (bx, by, 1.06), gr, bevel=.05), box((.3, .01, .12), (bx, by - .25, .86), mat((.01, .01, .01), .9)), ball(.13, (bx, by - .2, .88), mat((.7, .7, .68), .7), (1, .6, .5))]
    sg = (-9.2, -9.5); box((.25, .25, 6), (sg[0], sg[1], 3), wh); box((2.0, .25, 2.4), (sg[0], sg[1], 5.2), gr, bevel=.03); [text(a, .32, (sg[0], sg[1] + s * .14, 5.8 - .55 * i), mat((1, .95, .8), .4, emit=4 if night else .4), (90, 0, 0 if s < 0 else 180)) for s in (-1, 1) for i, a in enumerate(('FENNER’S', 'DIESEL', 'OPEN LATE'))]
    K['cam'] = load('security_camera_01', (-5.1, -.3, 2.75), 30, 1.2); load('wooden_crate_01', (-4.3, -.4, 0), 5); load('trashbag', (4.6, -.5, 0), 0, .8); load('korean_fire_extinguisher_01', (.45, -.25, 0), 0, 1); [load('potted_plant_02', (x, -.4, 0), 0, .7) for x in (2.6, 3.4)]; return K
def fore():
    reset(32); K = fore_set(False); spotit('bin', K['bin']); spotit('cam', K['cam']); spotit('pump', K['pump2']); leaves(500, (-9, 9, -12, -1)); camera((6.2, -11.4, 1.7), (.1, -2.2, 1.95), 24); render('fenner_fore', exposure=.1)
def shop_set(night=True):
    W, D, H = 5.6, 5.0, 2.75; K = {}; wh = mat((.72, .72, .68), .7); room(W, D, H, wh, tex('granite_tile', 1.4, tint=(.85, .83, .78)), back=[(3.0, 4.1, 0, 2.2), (.3, 2.4, .9, 2.2)], trim=mat((.1, .1, .1), .6)); dk = mat((.12, .13, .13), .4, .6)
    window(2.1, 1.3, (1.35, D, .9), 0, dk, bars=(1, 0)); [box((.05, .12, 2.25), (x, D + .03, 1.12), dk) for x in (3.0, 4.1)]; box((1.15, .12, .06), (3.55, D + .03, 2.22), dk); box((1.0, .02, 2.15), (3.55, D + .06, 1.1), glass((.95, 1, 1)))
    if night: plane(14, 7, (2.8, D + 9, 2), mat((.004, .005, .008), 1), (90, 0, 0)); plane(14, 9, (2.8, D + 4.6, 0), mat((.06, .06, .06), .8)); area((3, D + 5, 4.2), (3, D + 4, 0), 2, 260, (1, .96, .86))
    else: backdrop('bg_autumn_road_0', 'back', D, W, e=1.1, off=4, size=(13, 7.3), at=3.0, z=1.9); area((2.5, D + .5, 2), (2.5, 2, .5), 2, 90, (.85, .92, 1), 1.5)
    # height strip on the door frame
    ye, bk = mat((.95, .7, .03), .5), mat((.02, .02, .02), .6); hs = [box((.1, .008, 1.95), (4.24, D - .006, 1.0), ye)]; FT = .3048
    for i in range(0, 13): z = FT * .5 * i + .05; z < 1.95 and hs.append(box((.1, .004, .012), (4.24, D - .012, z), bk))
    for lab, ft in (('6′0', 6), ('5′6', 5.5), ('5′0', 5), ('4′6', 4.5)): z = ft * FT; hs.append(box((.3, .006, .018), (4.34, D - .012, z), bk)); q = box((.25, .006, .13), (4.43, D - .01, z + .075 if 0 else z), ye); hs.append(q); hs.append(text(lab, .105, (4.43, D - .0145, z), bk)); hs.append(box((.14, .008, .014), (4.24, D - .016, z), bk))
    K['strip'] = hs
    # counter on the left, gum rack over its end
    co = tex('laminate_floor_02', 1, tint=(.5, .42, .36)); box((.75, 2.6, .95), (.55, 2.5, .475), co, bevel=.01); box((.85, 2.7, .04), (.55, 2.5, .97), dk, bevel=.01); K['till'] = load('CashRegister_01', (.5, 2.75, .99), 115, .62); rn = random.Random(3)
    gum = [box((.5, .03, .03), (.72, 3.72, 1.86), CHROME()), box((.03, .03, .9), (.5, 3.72, 1.42), CHROME())]
    for r_ in range(3):
        gum.append(box((.46, .1, .012), (.74, 3.72, 1.42 + .15 * r_), CHROME())); [gum.append(box((.05, .08, .09), (.55 + .058 * i, 3.72, 1.475 + .15 * r_), mat(rn.choice([(.1, .5, .3), (.7, .1, .12), (.1, .25, .6), (.85, .7, .1), (.6, .2, .5)]), .35), bevel=.004)) for i in range(7)]
    K['rack'] = gum; [box((.05, .035, .08), (.75 + .06 * (i % 3), 2.2 + .05 * (i // 3), 1.03), mat(rn.choice([(.8, .2, .1), (.1, .3, .7), (.1, .5, .2), (.9, .7, .1)]), .3)) for i in range(9)]
    for z in (1.5, 1.85, 2.2): box((.2, 2.4, .02), (.1, 1.9, z), wh); [box((.06, .1, .2), (.1, .8 + .11 * i, z + .11), mat((rn.uniform(.1, .7), rn.uniform(.1, .5), rn.uniform(.1, .5)), .4)) for i in range(20)]
    gx, gy = 4.75, 4.55
    for z in (.25, .55, .85): box((.75, .5, .025), (gx, gy, z), wh); [box((rn.uniform(.1, .15), .16, rn.uniform(.14, .22)), (gx - .29 + .145 * i, gy - .12, z + .11), mat((rn.uniform(.15, .6), rn.uniform(.1, .5), rn.uniform(.05, .4)), .5)) for i in range(5)]
    box((.75, .03, 1.15), (gx, D - .08, .58), wh); K['wash'] = door((W - .03, 3.9, 0), -90, .8, 2.0, (.3, .38, .38)); box((.004, .22, .22), (W - .075, 3.9, 1.6), mat((.08, .2, .45), .4)); text('WC', .11, (W - .079, 3.9, 1.6), mat((.9, .9, .88), .5), (90, 0, -90))
    fr = (W - .4, 1.9); box((.7, 1.9, 2.1), (*fr, 1.05), dk); box((.02, 1.8, 1.8), (W - .76, 1.9, 1.1), mat((.7, .85, .95), .3, emit=1.6 if night else 1)); [cyl(.033, .2, (W - .79, 1.1 + .085 * i, .42 + .42 * k), mat(rn.choice([(.6, .08, .06), (.1, .4, .2), (.8, .6, .1), (.1, .25, .6)]), .15)) for i in range(20) for k in range(4)]
    for x in (1.4, 3.9):
        for y in (1.4, 3.6): box((.25, 1.2, .04), (x, y, H - .03), mat((1, .97, .92), .5, emit=14)); area((x, y, H - .06), (x, y, 0), .5, 42, (1, .96, .9), 1.2)
    K['mat'] = box((1.1, .7, .012), (3.55, D - .5, .006), mat((.05, .05, .05), .9)); load('mounted_fluorescent_lights', (2.6, 2.6, H - .05), 0, .01) if 0 else None; return K
def shop():
    reset(33); K = shop_set(False); [spotit(k, K[k]) for k in ('strip', 'till', 'wash', 'rack')]; camera((2.9, .15, 1.66), (2.62, 4.4, 1.2), 20); render('fenner_shop', exposure=-.2)

def bridge_set(night=True):
    """Road runs along +y toward Wick Hollow; downstream parapet at +x; river crosses under."""
    hdri('moonless_golf' if night else 'belfast_open_field', .3 if night else 1.0, 120 if night else 200, (.5, .65, 1.1) if night else None); K = {}; st = tex('stone_wall', 2.0, tint=(.75, .72, .66)); rd = tex('asphalt_04', 3, tint=(.7, .7, .7))
    plane(6.4, 90, (0, 18, 0), rd); [box((.1, 2.0, .004), (0, -18 + 5 * i, .003), mat((.72, .71, .66), .7)) for i in range(18)]; [plane(.08, 90, (s * 2.95, 18, .003), mat((.72, .71, .66), .7)) for s in (-1, 1)]
    for s in (-1, 1):
        K['par%d' % s] = [box((.42, 26, .95), (s * 3.5, 9, .47), st), box((.56, 26.2, .14), (s * 3.5, 9, 1.0), tex('granite_tile', 1.6, tint=(.7, .7, .66)), bevel=.03)]; box((.3, 26, 1.4), (s * 3.45, 9, -.7), st)
        for y0, y1 in ((-30, -4), (22, 60)):
            gm = tex('forest_leaves_02', 2.5, tint=(.6, .62, .5)); box((40, y1 - y0, 4), (s * 23.3, (y0 + y1) / 2, -2.06), gm); e = y1 if y0 < 0 else y0; k = 1 if y0 < 0 else -1; q = box((40, 6.5, .5), (s * 23.3, e + k * 2.1, -1.75), gm, (-k * 38, 0, 0))
    for y in (4, 14): box((7.3, 1.6, 6), (0, y, -3.3), st)
    K['water'] = plane(140, 40, (0, 9, -3.4), mat((.028, .02, .01), .12, bump=.35)); rn = random.Random(4)
    for s in (-1, 1):
        for i in range(9): load('shrub_02', (s * (5.5 + 2.1 * i), 22.6 + rn.uniform(-1.2, 1), -.6), rn.uniform(0, 360), rn.uniform(.5, 1), only=rn.choice(['shrub_02_a', 'shrub_02_b', 'shrub_02_c', 'shrub_02_d']))
        for y0, y1 in ((22, 30), (-12, -5)): hedge(s * 4.6 - (.5 if s < 0 else 0), s * 4.6 + (.5 if s > 0 else 0) + (0 if s < 0 else 0), y0, y1, 1.1, color=(.05, .065, .025), density=1100, leaf=.08)
    for x, y, sc in ((7.5, 25, 1.7), (-7, 27, 1.9), (12, 30, 1.6), (-12, 24, 1.5), (9, -6, 1.5)): load('tree_small_02', (x, y, -.1), rn.uniform(0, 360), sc)
    K['pole'] = [cyl(.07, 6, (-4.0, 15, 3), mat((.35, .36, .37), .4, .8)), cyl(.03, 1.1, (-3.5, 15, 5.8), mat((.35, .36, .37), .4, .8), (0, 90, 0)), box((.45, .2, .22), (-3.0, 15, 5.72), mat((.7, .7, .68), .4), (0, 12, 0), bevel=.03), box((.35, .2, .5), (-4.0, 14.8, 1.5), mat((.45, .46, .46), .4, .6), bevel=.02)]
    K['scr'] = [box((.16, .09, .004), (3.42, 7.05, 1.072), mat((.55, .38, .2), .35, .8), (0, 0, 20)), box((.1, .03, .004), (3.5, 7.15, 1.073), mat((.72, .7, .64), .8), (0, 0, 50))]; [ball(rn.uniform(.05, .14), (s * 3.5 + rn.uniform(-.2, .2), rn.uniform(-3, 21), 1.07), mat((.07, .1, .03), .95, bump=.6), (1, 1.4, .1)) for _ in range(60) for s in (-1, 1)]; return K
def span():
    reset(34); K = bridge_set(False); leaves(260, (-3, 3, -3, 14)); spotit('tcam', K['pole']); spotit('parapet', K['scr'] + [(3.25, 6.5, .9), (3.75, 7.7, 1.12)], .01); spotit('river', [(6.5, 12, -3.4), (14, 20, -3.4)]); camera((1.9, -.2, 2.25), (4.3, 14, -.35), 20); render('bridge_span', exposure=.1)

def pdrive_set(night=False, volvo=False, front=True):
    hdri('moonless_golf' if night else 'farmland_overcast', .3 if night else 1.0, 300 if night else 100, (.5, .65, 1.1) if night else None); K = {}; st = tex('stone_wall', 2.2, tint=(.85, .8, .72)); rf = tex('slate_floor', 1.5, tint=(.6, .6, .65))
    plane(80, 60, (0, 5, -.02), mat((.05, .06, .025), 1)); plane(80, 4.5, (0, -7, .0), tex('asphalt_04', 2.5, tint=(.8, .78, .75))); lawn(-8, 2.8, -4.6, 0); house(-6.6, 0, 8.6, 6.5, 4.6, 2.6, st, rf, [(-4.4, .9, 1.5, 1.3, 1.2 if night else 0), (.6, .9, 1.3, 1.3, 0), (-4.4, 3.0, 1.2, 1.1, 1.0 if night else 0), (.6, 3.0, 1.2, 1.1, 0)]); K['door'] = door((-1.9, -.06, .1), 0, .92, 2.05, (.08, .24, .13)); box((1.6, .7, .1), (-1.9, -.4, .05), tex('granite_tile', 1)); plane(1.1, 4.6, (-1.9, -2.5, .012), tex('slate_driveway', 1.3)); ball(.06, (-1.2, -.1, 2.0), mat((1, .75, .45), .5, emit=5 if night else .3)).visible_shadow = False; night and point((-1.2, -.3, 2.0), 9, (1, .72, .42))
    w = mat((.82, .82, .8), .35); K['gut'] = [cyl(.06, 9.0, (-2.3, -.42, 4.66), w, (0, 90, 0)), cyl(.04, 4.5, (1.85, -.08, 2.3), w)]; K['drive'] = plane(3.0, 11, (3.9, .2, .006), tex('concrete_pavement', 1.6, tint=(.78, .76, .72)))
    K['ecar'] = car((3.9, 2.4, 0), 90, (.06, .15, .32), 'hatch', plate='LVD 207'); box((.18, .1, .3), (2.12, 3.0, 1.2), w, bevel=.02); [cyl(.012, .55, (2.2 + .22 * i, 2.9 + (.05 * i), .9 - .32 * i if i < 2 else .06), mat((.02, .02, .02), .5), (0, 30 if i < 2 else 90, 0)) for i in range(4)]
    for a, b in ((-8, -2.6), (-1.2, 2.2)): box((b - a, .35, .75), ((a + b) / 2, -4.75, .37), st); box((b - a, .42, .07), ((a + b) / 2, -4.75, .78), rf)
    if volvo: K['volvo'] = car((3.9, -2.4, 0), 90 if volvo == 'in' else -90, (.56, .58, .6), 'estate')
    house(7.0, 2, 7.5, 6, 2.9, 2.2, tex('white_plaster_02', 2), rf, [(8.6, .9, 1.4, 1.2, .9 if night else 0), (12.4, .9, 1.4, 1.2, 0)]); door((10.5, 1.94, 0), 0, .9, 2.0, (.3, .06, .05)); hedge(5.8, 6.3, -4.8, 5, 1.0, density=1300, leaf=.07)
    sx, sy = 7.9, -1.4; bk = MT(); rd_ = mat((.6, .04, .03), .4); sgx = [cyl(.06, 3.4, (sx, sy, 1.7), wh_ := mat((.8, .8, .78), .5)), box((1.0, .03, .26), (sx + .55, sy - .03, 2.95), rd_, (0, -12, 0)), box((.1, .035, .26), (sx + .85, sy - .032, 3.015), wh_, (0, -12, 0)), cyl(.09, .2, (sx, sy, 3.5), bk), cyl(.08, .03, (sx - .2, sy - .05, 2.85), mat((.7, .05, .04), .2), (90, 0, 0)), cyl(.08, .03, (sx - .2, sy - .05, 3.05), mat((.05, .4, .2), .2), (90, 0, 0))]; K['next'] = sgx
    load('tree_small_02', (-9.5, 3, 0), 60, 1.5); load('tree_small_02', (15.5, 1, 0), 10, 1.4); leaves(300, (-8, 8, -6, -.2), .02); return K
def drive():
    reset(35); K = pdrive_set(); spotit('pdrive', [(2.5, -4.6, 0), (5.3, -.2, 0), (2.5, -.2, 0), (5.3, -4.6, 0)]); spotit('ecar', K['ecar']); spotit('gutters', K['gut']); spotit('next', K['next'] + [(7.2, 2, 2.9), (10, 2, .3)]); camera((1.6, -11.6, 1.72), (2.2, 0, 1.9), 25); render('pryce_drive', exposure=.1)
def pkitchen():
    reset(36); W, D, H = 4.8, 4.2, 2.45; room(W, D, H, tex('painted_plaster_wall', 2.2, tint=(1.0, .93, .8)), tex('granite_tile', 1.3, tint=(1.0, .88, .72)), back=[(2.55, 3.65, 1.05, 2.05), (.25, 1.15, 0, 2.1)]); window(1.1, 1.0, (3.1, D, 1.05), 0, bars=(1, 1)); backdrop('bg_farmland_overcast_120', 'back', D + 1, W, e=1.2, at=3.1, size=(8, 4.5)); [box((.12, D, .16), (x, D / 2, H - .08), tex('dark_wood', 1.2, tint=(.8, .65, .5))) for x in (1.3, 2.9, 4.4)]
    # hall seen through the doorway
    plane(2.4, 1.6, (.7, D + .9, .0), tex('wood_floor', 1.5)); box((2.6, .1, 2.45), (.7, D + 1.55, 1.22), tex('painted_plaster_wall', 2.2, tint=(1.0, .93, .8))); hb = box((.9, .03, .09), (.7, D + 1.48, 1.78), tex('dark_wood', 1)); cl = jacket((.5, D + 1.5, 1.78), (.8, .5, .25), h=1.05, hood=True); jc = jacket((.95, D + 1.5, 1.78), (.1, .12, .07), h=.9); spotit('hookp', cl + jc + [hb]); point((.7, D + .7, 2.2), 16, (1, .8, .58), .12)
    m = mat((.5, .56, .5), .5); top = tex('dark_wood', 1, tint=(.9, .7, .5)); units(1.95, 4.8, D, m, top, n=5); tap((3.1, D - .08, .895)); box((.6, .42, .006), (3.1, D - .3, .897), mat((.82, .82, .78), .2), bevel=.002); load('vintage_electric_kettle', (4.3, D - .3, .895), 200); load('jug_01', (2.25, D - .25, .895), 20)
    # wood stove on the right wall
    box((1.1, 1.3, .05), (W - .5, 2.75, .025), tex('stone_wall', 1.5)); sv = woodstove((W - .5, 2.75, .05), -90); spotit('stove', sv); load('wicker_basket_01', (W - .45, 1.9, 0), 0, 1.2); [cyl(.045, .32, (W - .47 + .05 * i, 1.9, .12 + .05 * i), tex('dark_wood', .5), (90, 0, 20 * i)) for i in range(3)]
    spotit('wallphone', load('vintage_telephone_wall_clock', (1.55, D - .1, 1.42), 0, .9)); box((.8, .24, .03), (W - .12, 3.72, 1.45), top, (0, 0, 90)); ph = []; [ph.extend(frame(a, b, (W - .14, y, 1.47 + b / 2 + .02), -90, img=f'assets/gen/{n}.png', matw=.01, fm=mat((.35, .24, .1), .35, .7))) for y, a, b, n in ((3.98, .14, .18, 'ph_award'), (3.73, .18, .14, 'ph_family'), (3.48, .14, .18, 'ph_wedding'))]; spotit('tv', ph)
    load('round_wooden_table_01', (2.35, 2.2, 0), 0, .74, tint=(.9, .8, .7)); mug((2.2, 2.3, .742), (.6, .3, .2), fill=(.12, .06, .02)); mug((2.6, 2.1, .742), (.7, .68, .6), fill=(.12, .06, .02)); load('ceramic_vase_01', (2.4, 2.35, .742), 0, .6); [load('wooden_stool_01', p, 20) for p in ((1.55, 2.1, 0), (3.0, 1.55, 0))]
    area((3.1, D + .4, 1.6), (2.8, 1, .5), 1.1, 80, (.85, .92, 1)); area((2, .1, 2.2), (2.4, 3.5, .8), 2, 30, (1, .88, .72)); camera((2.1, .05, 1.55), (2.45, 3.6, 1.12), 19); render('pryce_kitchen', exposure=.55)
def utility():
    reset(37); W, D, H = 2.8, 2.9, 2.3; room(W, D, H, tex('painted_plaster_wall', 2.2, tint=(.95, .95, .88)), tex('granite_tile', 1.2, tint=(.9, .85, .75)), back=[(.3, 1.0, 1.25, 1.95)]); window(.7, .7, (.65, D, 1.25), 0, bars=(1, 0)); backdrop('bg_farmland_overcast_0', 'back', D, W, e=1.1, at=.65, size=(6, 3.4))
    wh = mat((.8, .8, .79), .25, coat=.3); mx, my = .75, D - .34; ma = [box((.62, .6, .86), (mx, my, .44), wh, bevel=.015), cyl(.2, .03, (mx, my - .31, .44), mat((.5, .5, .52), .2, .9), (90, 0, 0)), cyl(.155, .035, (mx, my - .315, .44), mat((.03, .04, .05), .05, coat=1), (90, 0, 0)), box((.56, .008, .1), (mx, my - .303, .79), mat((.68, .68, .67), .4)), cyl(.03, .03, (mx + .18, my - .315, .79), CHROME(), (90, 0, 0)), box((.08, .006, .03), (mx - .02, my - .309, .79), mat((1, .3, .1), .3, emit=2))]; spotit('machine', ma)
    w = tex('oak_veneer_01', 1, tint=(.75, .62, .5)); box((1.5, .4, .035), (1.95, D - .2, 1.15), w); box((1.5, .4, .035), (1.95, D - .2, 1.65), w); bf = [box((.1, .3, .3), (1.62, D - .2, 1.32), mat((.22, .26, .2), .7), bevel=.004), box((.075, .002, .13), (1.62, D - .352, 1.36), mat((.86, .84, .76), .8))]; bf += [text('MUM', .035, (1.62, D - .3545, 1.39), mat((.1, .1, .25), .8)), text('c.s.s.', .02, (1.62, D - .3545, 1.33), mat((.1, .1, .25), .8))]; spotit('box', bf); binder((1.75, D - .2, 1.168), .09, .29, .28, (.3, .1, .08)); binder((1.86, D - .2, 1.168), .09, .29, .28, (.3, .1, .08)); load('multi_cleaner_bottle', (2.2, D - .2, 1.168)); load('all_purpose_cleaner', (2.38, D - .2, 1.168), 20); load('plastic_bottle_gallon', (2.58, D - .2, 1.168)); load('wicker_basket_01', (1.8, D - .2, 1.668), 0, 1.1); load('cardboard_box_01', (2.4, D - .2, 1.668), 90, .8)
    nw = mat((.76, .74, .68), .9); sx, sy = 1.95, 1.95; [box((.5, .36, .0015), (sx + .02 * i, sy - .03 * i, .002 + .002 * i), nw, (0, 0, 6 - 9 * i)) for i in range(3)]; [box((.18, .006, .001), (sx - .1 + .2 * (i % 2), sy - .12 + .03 * (i // 2), .0085), mat((.3, .3, .3), .9), (0, 0, -12)) for i in range(14)]; sh = []
    for k, x in enumerate((-.07, .07)):
        na = mat((.02, .03, .075), .35, coat=.3); prof = [(.0, -.14), (.035, -.13), (.04, -.05), (.036, .0), (.048, .08), (.042, .125), (.02, .148), (0, .15)]; pts = [(a, b) for a, b in prof] + [(-a, b) for a, b in reversed(prof[1:-1])]
        for z_, s_, h_ in ((.012, 1.04, .014),): q = poly([(a * s_, b * s_) for a, b in pts], h_, mat((.25, .15, .08), .6), bevel=.003); q.matrix_world = Matrix.Translation((sx + x, sy - .03, z_)) @ Matrix.Rotation(R(8 - 16 * k), 4, 'Z'); sh.append(q)
        u = ball(1, (0, 0, 0), na, (.045, .095, .045)); u.matrix_world = Matrix.Translation((sx + x, sy - .03, .035)) @ Matrix.Rotation(R(8 - 16 * k), 4, 'Z') @ Matrix.Translation((0, .055, 0)) @ Matrix.Diagonal((.045, .093, .036, 1)); sh.append(u)
        v = cyl(.043, .045, (0, 0, 0), na, seg=32); v.matrix_world = Matrix.Translation((sx + x, sy - .03, .048)) @ Matrix.Rotation(R(8 - 16 * k), 4, 'Z') @ Matrix.Translation((0, -.075, 0)) @ Matrix.Diagonal((.9, 1.5, 1, 1)); sh.append(v); i_ = cyl(.0355, .003, (0, 0, 0), mat((.05, .03, .022), .9)); i_.matrix_world = Matrix.Translation((sx + x, sy - .03, .0715)) @ Matrix.Rotation(R(8 - 16 * k), 4, 'Z') @ Matrix.Translation((0, -.075, 0)) @ Matrix.Diagonal((.9, 1.5, 1, 1)); sh.append(i_)
    spotit('shoes', sh); load('rubber_boots', (2.5, 2.5, 0), 10, .9, only=['rubber_boots_l', 'rubber_boots_r']); jacket((2.6, 1.9, 1.7), (.1, .12, .07), rot=-90, h=.8); load('wicker_basket_01', (1.4, 2.55, 0), 30, 1.3)
    area((.65, D + .3, 1.7), (1.4, 1, .2), .7, 30, (.85, .92, 1)); point((1.4, 1.5, 2.1), 24, (1, .9, .76), .15); camera((1.35, .15, 1.5), (1.55, 2.5, .72), 20); render('pryce_utility', exposure=.35)
def phall():
    reset(38); W, D, H = 2.6, 3.2, 2.45; room(W, D, H, tex('painted_plaster_wall', 2.2, tint=(.8, .7, .58)), tex('wood_floor', 1.5, tint=(.6, .5, .42)), back=[(1.5, 2.4, 0, 2.1)]); door((1.95, D + .05, 0), 0, .88, 2.03, (.08, .24, .13)); hb = box((1.0, .03, .09), (.75, D - .015, 1.78), tex('dark_wood', 1)); jacket((.55, D, 1.78), (.8, .5, .25), h=1.08, hood=True); jacket((1.05, D, 1.78), (.1, .12, .07), h=.9); load('ClassicNightstand_01', (.35, 1.9, 0), 90, 1); phone((.35, 1.9, .7), 60, (.5, .46, .36)); load('vintage_grandfather_clock_01', (2.3, 2.1, 0), -90, .9); point((1.3, 2.3, 2.2), 15, (1, .68, .38), .12); camera((1.75, .3, 1.45), (.85, 3.1, 1.28), 34, 4, (.6, 3.1, 1.3)); render('pryce_hall', spots=False, exposure=.4)

def hq():
    """The hub. Everything you can touch is a real thing on or behind the desk."""
    reset(40); W, D, H = 6.6, 4.6, 2.9; wm = tex('painted_plaster_wall', 2.4, tint=(.3, .36, .33)); room(W, D, H, wm, tex('wood_floor', 1.8, tint=(.42, .34, .28)), back=[(4.72, 5.95, 1.15, 2.45)], trim=tex('dark_wood', 1, tint=(.7, .5, .4)), ceil=mat((.3, .29, .27), .9)); wd = tex('walnut_veneer', 1.1, tint=(.6, .44, .34)); window(1.23, 1.3, (5.335, D, 1.15), 0, mat((.1, .08, .06), .5), bars=(1, 1)); plane(5, 3, (5.3, D + 2.4, 1.8), mat((.02, .03, .05), 1), (90, 0, 0)); rn = random.Random(8)
    for i in range(70): ball(rn.uniform(.01, .035), (rn.uniform(3.6, 7.2), D + 2.2, rn.uniform(.6, 2.3)), mat(rn.choice([(1, .6, .25), (1, .75, .45), (.5, .7, 1), (1, .3, .15)]), .5, emit=rn.uniform(3, 14)))
    gl = mat((.9, .95, 1), .05, trans=1, ior=1.3); [ball(rn.uniform(.002, .006), (rn.uniform(4.74, 5.93), D + .06, rn.uniform(1.17, 2.43)), gl, (1, .5, rn.uniform(1, 2.2))) for _ in range(420)]
    for i in range(9): box((1.2, .03, .004), (5.335, D - .04, 2.44 - .05 * i), mat((.45, .42, .36), .6), (38, 0, 0))
    # corkboard, with somebody's start on it
    cork = mat((.36, .23, .13), .95, bump=.9); bo = [box((2.35, .03, 1.35), (2.05, D - .016, 1.72), cork)] + [box(s, p, wd, bevel=.005) for s, p in (((2.45, .05, .06), (2.05, D - .025, 2.42)), ((2.45, .05, .06), (2.05, D - .025, 1.02)), ((.06, .05, 1.45), (.85, D - .025, 1.72)), ((.06, .05, 1.45), (3.25, D - .025, 1.72)))]; pins = []
    for x, z, a, b, im in ((1.25, 2.1, .2, .26, 'ph_award'), (1.75, 2.0, .28, .2, 'view_mercer'), (2.25, 2.14, .2, .25, 'ph_wedding'), (2.8, 2.02, .28, .2, 'plan_a'), (1.35, 1.5, .3, .2, 'bg_autumn_road_0'), (1.95, 1.5, .2, .27, 'ph_family'), (2.45, 1.45, .28, .2, 'bg_cloudy_vondelpark_0'), (2.95, 1.55, .2, .15, 'plan_b')):
        t_ = rn.uniform(-5, 5); q = box((a, .002, b), (x, D - .034, z), mat((.86, .84, .78), .7), (0, t_, 0)); p_ = plane(a - .025, b - .025, (x, D - .0365, z), image_mat(f'assets/gen/{im}.png'), (90, 0, 0)); p_.rotation_euler = (R(90), R(t_), 0); pins.append((x, z + b / 2 - .02)); ball(.009, (x, D - .045, z + b / 2 - .02), mat((.7, .05, .04), .25))
    for x, z in ((1.6, 1.25), (2.2, 1.2), (2.75, 1.22), (3.05, 1.8)): box((.13, .002, .13), (x, D - .034, z), mat((.9, .78, .3), .8), (0, rn.uniform(-6, 6), 0)); [box((.08, .001, .006), (x, D - .036, z + .03 - .025 * i), mat((.1, .1, .25), .9), (0, rn.uniform(-3, 3), 0)) for i in range(3)]
    for a, b in ((0, 1), (1, 2), (1, 5), (4, 5), (5, 6), (2, 6), (3, 7), (6, 7)):
        A, B = Vector((pins[a][0], D - .047, pins[a][1])), Vector((pins[b][0], D - .047, pins[b][1])); c_ = cyl(.0022, (B - A).length, (A + B) / 2, mat((.65, .03, .03), .7)); c_.rotation_euler = (B - A).to_track_quat('Z', 'Y').to_euler()
    spotit('board', bo); spot((2.05, D - 1.3, 2.75), (2.05, D, 1.6), 70, 88, (1, .78, .52), .7, .08)
    # wall map
    spotit('map', frame(.95, .68, (4.02, D - .01, 1.78), 0, img='assets/gen/wallmap.png', fm=wd, matw=.02)); spot((4.02, D - .9, 2.65), (4.02, D, 1.7), 22, 62, (1, .8, .56), .7)
    # calendar
    ca = [box((.3, .004, .42), (4.02, D - .006, 1.14), mat((.86, .84, .78), .7))]; [ca.append(box((.27, .002, .002), (4.02, D - .01, 1.22 - .045 * i), mat((.3, .3, .3)))) for i in range(6)]; [ca.append(box((.002, .002, .225), (3.887 + .0386 * i, D - .01, 1.107), mat((.3, .3, .3)))) for i in range(8)]; ca.append(text('NOVEMBER', .035, (4.02, D - .0105, 1.285), mat((.5, .05, .04), .7))); ca.append(box((.03, .002, .006), (3.945, D - .0115, 1.11), mat((.65, .05, .04)), (0, 40, 0))); spotit('calendar', ca)
    # filing cabinet + evidence boxes
    fc = mat((.15, .2, .18), .42, .5); cb = [box((.52, .62, 1.32), (.42, D - .36, .66), fc, bevel=.008)]
    for i in range(4): cb += [box((.48, .02, .3), (.42, D - .68, .18 + .32 * i), fc, bevel=.005), box((.14, .025, .02), (.42, D - .7, .22 + .32 * i), CHROME(), bevel=.005), box((.1, .004, .05), (.42, D - .692, .28 + .32 * i), mat((.85, .83, .74), .8))]
    spotit('cabinet', cb); eb = []
    for x, y, z, r_ in ((5.5, 3.35, 0, 8), (6.0, 3.15, 0, -6), (5.72, 3.3, .31, 3)): eb += [box((.42, .34, .28), (x, y, z + .14), mat((.5, .36, .2), .85), (0, 0, r_), bevel=.004), box((.44, .36, .06), (x, y, z + .28), mat((.56, .41, .24), .85), (0, 0, r_), bevel=.004)]; q = box((.2, .002, .11), (0, 0, 0), mat((.85, .83, .76), .8)); q.matrix_world = Matrix.Translation((x, y, z + .13)) @ Matrix.Rotation(R(r_), 4, 'Z') @ Matrix.Translation((0, -.1715, 0)); q2 = text('EVIDENCE', .03, (0, 0, 0), mat((.5, .05, .04), .8)); q2.matrix_world = Matrix.Translation((x, y, z + .15)) @ Matrix.Rotation(R(r_), 4, 'Z') @ Matrix.Translation((0, -.1735, 0)) @ Matrix.Rotation(R(90), 4, 'X'); eb += [q]
    spotit('boxes', eb)
    # Iris's desk at the back right
    ds, z = desk(4.55, 3.75, 1.5, .62, wd, .74); fl = load('plastic_thermos', (4.15, 3.72, z), 30, .95, tint=(.7, .25, .2)); mu = mug((4.32, 3.62, z), (.62, .15, .1)); pa = paper(.21, .3, (4.62, 3.66, z + .002), 8, 10) + paper(.21, .3, (4.66, 3.68, z + .004), -4, 10); la = load('desk_lamp_arm_01', (5.1, 3.85, z), 130, .6); point((4.85, 3.7, z + .35), 8, (1, .72, .4), .04); oc = officechair((4.5, 3.05, 0), 175, (.12, .07, .04)); spotit('iris', fl + mu + pa + la + [ds[0]])
    # your desk, in the foreground
    dz = .76; top = box((3.9, 1.25, .06), (3.25, 1.5, dz - .03), wd, bevel=.01); box((3.6, .05, .6), (3.25, 1.95, .42), wd); z = dz
    fo = [box((.34, .46, .006), (3.1, 1.28, z + .004), mat((.62, .46, .25), .85), (0, 0, 5)), *paper(.29, .41, (3.105, 1.275, z + .01), 7, 14), *paper(.29, .41, (3.1, 1.28, z + .0125), 3, 14), box((.34, .46, .005), (3.1, 1.28, z + .018), mat((.68, .51, .29), .85), (0, 0, 4), bevel=.001), box((.1, .07, .001), (3.21, 1.44, z + .0212), mat((.85, .83, .76), .8), (0, 0, 4)), text('CASE FILE', .026, (3.06, 1.33, z + .0215), mat((.45, .05, .04), .8), (0, 0, 4)), text('HALDEN CID', .02, (3.06, 1.29, z + .0215), mat((.15, .15, .2), .8), (0, 0, 4))]; spotit('desk', fo)
    nb = [box((.17, .24, .018), (2.55, 1.2, z + .009), mat((.02, .02, .022), .6), (0, 0, -12), bevel=.003), *paper(.155, .225, (2.55, 1.2, z + .0195), -12, 9, (.86, .83, .72), hand=True), cyl(.0045, .15, (2.68, 1.18, z + .006), mat((.1, .1, .12), .25, .6), (90, 0, 20))]; spotit('notebook', nb)
    spotit('phone', phone((2.15, 1.62, z), 14, (.05, .05, .055))); spotit('computer', monitor((3.82, 1.72, z), -14, .56, 'assets/gen/cctv_screen.png', .9) + [box((.4, .13, .015), (3.74, 1.42, z + .008), mat((.07, .07, .075), .5), (0, 0, -12), bevel=.004)])
    tr = []; [tr.append(box((.28, .36, .008), (4.5, 1.5, z + .012 + .075 * i), MT(), bevel=.003)) for i in range(2)]; [tr.append(cyl(.003, .15, (4.5 + a * .13, 1.5 + b * .17, z + .08), CHROME())) for a in (-1, 1) for b in (-1, 1)]; tr += paper(.21, .29, (4.5, 1.5, z + .02), 3, 9) + paper(.21, .29, (4.49, 1.5, z + .096), -4, 9) + [box((.22, .3, .003), (4.51, 1.5, z + .1), mat((.25, .42, .5), .7), (0, 0, 5))]; spotit('lab', tr)
    la = load('desk_lamp_arm_01', (2.62, 1.8, z), -50, .78); point((2.84, 1.62, z + .47), 20, (1, .7, .38), .04); mug((3.5, 1.2, z), (.1, .15, .2), .044, .1, (.05, .025, .012)); load('round_spectacles', (2.86, 1.06, z), 24); load('magnifying_glass_01', (3.42, 1.0, z + .01), 70, .8, rx=-90); load('wooden_bowl_01', (1.72, 1.7, z), 0, .5); load('potted_plant_02', (6.15, 4.1, 0), 20, .9); load('CashRegister_01', (0, -9, 0)) if 0 else None
    cyl(.15, .02, (2.9, 3.0, H - .02), MT()); area((5.35, D - .2, 1.9), (4.6, 2, .8), 1.1, 11, (.45, .6, 1)); world((.006, .008, .012), 1); camera((3.22, -.38, 1.72), (3.18, 3.6, 1.12), 21); render('hq_office', exposure=.75, w=1920, h=1080)
def interview():
    reset(41); W, D, H = 4.0, 3.6, 2.7; room(W, D, H, tex('concrete_wall_008', 2.4, tint=(.42, .46, .46)), tex('concrete_floor_02', 2, tint=(.55, .55, .55)), trim=mat((.05, .05, .05), .6)); fr = frame(1.7, .85, (2.0, D - .01, 1.55), 0, fm=mat((.05, .05, .05), .4), matw=0); fr[-1].data.materials[0] = mat((.05, .06, .065), .03, .6, coat=1)
    st = mat((.35, .36, .37), .3, .9); box((1.4, .75, .04), (2, 2.0, .74), st, bevel=.01); [cyl(.02, .72, (2 + a * .62, 2 + b * .3, .36), st) for a in (-1, 1) for b in (-1, 1)]; box((.16, .22, .05), (2.45, 1.95, .785), mat((.05, .05, .05), .5), bevel=.01); ball(.005, (2.42, 1.86, .812), mat((1, .05, .03), .4, emit=20)); cyl(.033, .1, (1.72, 2.1, .81), mat((.8, .8, .78), .5)); paper(.21, .3, (1.95, 1.8, .762), -6, 7); load('dining_chair_02', (2, 2.75, 0), 0, .9, tint=(.4, .4, .4)); pendant(2, 2.0, 1.85, H, 22, (1, .88, .7), .2); load('security_camera_01', (3.7, D - .3, 2.45), 30, .9); camera((2.0, .1, 1.42), (2.0, 3.0, 1.12), 26); render('interview_room', spots=False, exposure=.5)
S = dict(kestrel=kestrel, fore=fore, shop=shop, span=span, drive=drive, pkitchen=pkitchen, utility=utility, phall=phall, hq=hq, interview=interview)
if __name__ == '__main__':
    for a in sys.argv[1:]: S[a]()
