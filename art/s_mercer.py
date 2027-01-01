from kit import *
import kit
GREY = lambda: tex('painted_plaster_wall', 2.2, tint=(.55, .58, .55))
def hall():
    reset(11); W, D, H = 2.5, 4.6, 2.6; wm = tex('painted_plaster_wall', 2.2, tint=(.62, .6, .54))
    room(W, D, H, wm, tex('herringbone_parquet', 1.4, tint=(.62, .5, .42)), back=[(.75, 1.75, 0, 2.4)])
    door((1.25, D + .05, 0), 0, .86, 2.0, (.08, .16, .14), number=None); box((.86, .02, .26), (1.25, D + .05, 2.27), mat((.75, .82, .9), .3, emit=2.2)); area((1.25, D - .1, 2.27), (1.25, 1, .6), .7, 22, (.75, .85, 1), .25)
    tb = tex('walnut_veneer', .8, tint=(.6, .46, .36)); box((.34, 1.15, .035), (.19, 3.1, .8), tb, bevel=.005)
    for y in (2.58, 3.62):
        for x in (.05, .33): box((.035, .035, .78), (x, y, .39), tb)
    mi = frame(.55, .8, (.02, 3.1, 1.6), 90, fm=tex('walnut_veneer', .6, tint=(.5, .4, .3)), matw=.0); mi[-1].data.materials[0] = mat((.8, .82, .82), .02, 1); spotit('mirror', mi)
    ps = [*paper(.11, .22, (.2, 2.84, .822), 84, 0, (.8, .78, .72)), *paper(.11, .22, (.21, 2.86, .8235), 100, 0, (.86, .85, .82)), *paper(.11, .22, (.2, 2.88, .825), 78, 2, (.82, .82, .84)), box((.02, .05, .001), (.245, 2.92, .8265), mat((.05, .2, .15), .6))]; spotit('post', ps)
    b = load('wooden_bowl_01', (.19, 3.28, .818), 0, .8); ks = [cyl(.014, .003, (.19 + .02 * i, 3.27 + .015 * i, .865 + .004 * i), mat((.55, .5, .4), .25, 1), (20 * i, 15, 0)) for i in range(3)]; load('measuring_tape_01', (.17, 3.31, .85), 40); [ball(.016, (.23 + .01 * i, 3.33 - .02 * i, .865), mat((.3, .3, .3), .6), (1, 1.3, .7)) for i in range(3)]; spotit('bowl', [*b, *ks])
    hb = box((.03, 1.2, .1), (W - .015, 3.15, 1.72), tb, bevel=.004); hk = []
    for i, y in enumerate((2.68, 3.0, 3.32, 3.62)): hk.append(cyl(.008, .07, (W - .06, y, 1.72), mat((.5, .38, .2), .3, 1), (0, 90, 0)))
    j1 = jacket((W - .03, 3.32, 1.74), (.06, .075, .1), rot=-90); j2 = jacket((W - .03, 3.64, 1.74), (.2, .15, .09), rot=-90, h=.8); spotit('hooks', [hb, *j1, *j2])
    load('potted_plant_02', (2.18, 4.2, 0), 20, .75); cyl(.15, .2, (1.25, 2.6, 2.3), mat((.95, .82, .6), .9, emit=1.2)); point((1.25, 2.6, 2.05), 26, (1, .8, .56), .12); cyl(.004, .3, (1.25, 2.6, 2.5), mat((.05, .05, .05)))
    box((1.0, 2.6, .012), (1.25, 2.8, .006), tex('wool_boucle', .5, tint=(.35, .16, .12)), bevel=.004)
    area((1.2, .2, 2.3), (1.3, 4, .8), 1.6, 20, (.9, .9, 1)); camera((1.32, .25, 1.55), (1.22, 4, 1.06), 24); render('mercer_hall', exposure=.5)
def dining():
    reset(12); W, D, H = 5.0, 4.4, 2.6; wm = tex('painted_plaster_wall', 2.2, tint=(.34, .42, .38))
    room(W, D, H, wm, tex('herringbone_parquet', 1.4, tint=(.62, .5, .42)), back=[(.5, 1.9, .8, 2.2)]); wi = window(1.4, 1.4, (1.2, D, .8), 0, bars=(1, 2)); backdrop('bg_cloudy_vondelpark_120', 'back', D, W, e=1.5, at=1.2); spotit('window', [(.5, D, .8), (1.9, D, 2.2)])
    c = tex('rough_linen', .5, tint=(.5, .46, .36)); curtain(.35, 2.2, (.34, D - .1, .05), c, (0, 0, 0), 4); curtain(.35, 2.2, (2.05, D - .1, .05), c, (0, 0, 0), 4)
    dt = load('dining_table', (1.55, 2.2, 0), 90, .9, tint=(.8, .7, .6)); [load('dining_chair_02', p, r) for p, r in (((.75, 1.75, 0), 90), ((.75, 2.65, 0), 90), ((2.35, 1.75, 0), -90), ((2.35, 2.65, 0), -90))]
    zt = .783; bo = load('wooden_bowl_01', (1.55, 2.25, zt + .004), 0, 1.1); [load('food_apple_01', (1.55 + .06 * math.cos(a), 2.25 + .06 * math.sin(a), zt + .05), a * 50) for a in (0, 2, 4)]; spotit('dtable', [*dt])
    # sideboard, doors open
    w = tex('walnut_veneer', .9, tint=(.62, .48, .38)); x, y = 3.6, D - .25; z1 = .86
    for p, s in [((x, y, .87), (2.3, .5, .035)), ((x, y, .12), (2.3, .5, .03)), ((x - 1.135, y, .5), (.03, .5, .76)), ((x + 1.135, y, .5), (.03, .5, .76)), ((x - .4, y, .5), (.025, .48, .74)), ((x + .4, y, .5), (.025, .48, .74)), ((x, y + .235, .5), (2.3, .02, .76))]: box(s, p, w, bevel=.003)
    for s in (-1, 1): box((.72, .02, .72), (x + s * .77, y - .25, .5), w, bevel=.003)
    dl = box((.38, .02, .72), (x - .58, y - .42, .5), w, (0, 0, -62), bevel=.003); dr = box((.38, .02, .72), (x + .58, y - .42, .5), w, (0, 0, 62), bevel=.003)
    for s in (-1, 1): cyl(.02, .1, (x + s * 1.0, y - .18, .05), w); cyl(.02, .1, (x + s * 1.0, y + .18, .05), w)
    case = box((.62, .26, .07), (x, y - .1, .175), mat((.035, .04, .08), .6), bevel=.006); lid = box((.62, .24, .03), (x, y + .07, .31), mat((.4, .42, .5), .35), (78, 0, 0), bevel=.006); gs = []
    for i in range(6):
        gx = x - .25 + .1 * i
        if i == 3: gs.append(cyl(.036, .004, (gx, y - .1, .2135), mat((.02, .022, .05), .7))); continue
        gs += wineglass((gx, y - .1, .2), 0, .2, .036, crystal=True)
    pl = [cyl(.12, .006, (x - .8, y - .1, .47 + .008 * i), mat((.8, .8, .78), .25)) for i in range(6)]; box((.55, .3, .012), (x, y, .46), w); [cyl(.1, .006, (x + .0, y - .08, .472 + .008 * i), mat((.8, .8, .78), .25)) for i in range(5)]; spotit('sideboard', [case, lid, *gs, dl, dr])
    spotit('card', [box((.1, .002, .065), (x + .12, y - .005, .335), mat((.9, .89, .85), .8), (-12, 0, 0))])
    spot((x, 2.9, 1.9), (x, y - .1, .25), 26, 40, (1, .9, .75)); load('ceramic_vase_04', (x - .8, y, .888)); load('brass_candleholders', (x + .7, y, .888), 0, .5); frame(.9, .6, (x - .1, D - .01, 1.6), 0, img='assets/gen/bg_cloudy_vondelpark_0.png', matw=.05)
    load('modern_ceiling_lamp_01', (1.55, 2.2, 1.66), 0, 1); point((1.55, 2.2, 1.6), 22, (1, .78, .5), .1); area((1.2, D + .3, 1.6), (2.6, 1.5, .5), 1.4, 70, (.75, .86, 1)); area((2, .2, 2.4), (2.6, 4, .6), 2, 22, (.85, .9, 1))
    camera((3.3, .35, 1.5), (2.75, 4.0, .78), 23); render('mercer_dining', exposure=.95)
def kitchen():
    reset(13); W, D, H = 4.4, 3.9, 2.6; wm = tex('painted_plaster_wall', 2.2, tint=(.72, .7, .62)); tile = tex('long_white_tiles', .9, tint=(.8, .82, .78))
    room(W, D, H, wm, tex('concrete_floor_02', 1.6, tint=(.75, .62, .5)), back=[(1.45, 2.75, 1.08, 2.15)]); window(1.3, 1.07, (2.1, D, 1.08), 0, bars=(1, 0)); backdrop('bg_cloudy_vondelpark_240', 'back', D, W, e=1.3)
    m = mat((.13, .2, .17), .45); top = tex('oak_veneer_01', 1, tint=(.7, .55, .4))
    box((1.45, .02, .5), (.72, D - .01, 1.2), tile); box((1.65, .02, 1.3), (3.58, D - .01, 1.5), tile)
    units(0, 2.95, D, m, top, n=5); cooker = load('electric_stove', (3.24, D - .32, 0), 0, 1.02); units(3.52, 4.4, D, m, top, n=2); pan = load('pot_enamel_01', (3.34, D - .28, .885), 30); spotit('stove', [*cooker, *pan])
    box((.62, .42, .006), (2.1, D - .3, .897), mat((.5, .5, .5), .25, 1), bevel=.002); box((.5, .34, .005), (2.1, D - .3, .9), mat((.06, .06, .06), .4, .6)); tap((2.1, D - .08, .895))
    # draining rack
    c = mat((.6, .6, .6), .2, 1); rx, ry = 1.45, D - .3; rk = []
    for i in range(9): rk.append(cyl(.0025, .36, (rx - .2 + .05 * i, ry, .93), c, (90, 0, 0)))
    for y in (-.18, .18): rk.append(cyl(.004, .42, (rx, ry + y, .93), c, (0, 90, 0))); rk.append(cyl(.004, .42, (rx, ry + y, 1.0), c, (0, 90, 0)))
    for x in (-.21, .21):
        for y in (-.18, .18): cyl(.004, .11, (rx + x, ry + y, .95), c)
    rk.append(cyl(.12, .008, (rx + .1, ry, 1.03), mat((.85, .85, .83), .25), (0, 78, 0))); g = wineglass((0, 0, 0), 0)
    for o in g: o.matrix_world = Matrix.Translation((rx - .1, ry - .04, 1.148)) @ Matrix.Rotation(math.pi, 4, 'X')
    spotit('rack', rk + g)
    ke = load('vintage_electric_kettle', (.55, D - .3, .895), 150); spotit('kettle', ke); load('wooden_cutting_board', (.95, D - .08, .9), 0, 1, rx=78); load('all_purpose_cleaner', (2.6, D - .12, .895), 0, .8); load('wicker_basket_01', (3.95, D - .3, .895)); [load('food_apple_01', (3.9 + .07 * i, D - .3, .95), 30 * i) for i in range(3)]
    # glass cupboard, open front
    wu = mat((.13, .2, .17), .45); x0, x1, z0, z1 = .15, 1.25, 1.5, 2.2; cu = [box((x1 - x0, .3, .02), ((x0 + x1) / 2, D - .15, z), wu) for z in (z0, (z0 + z1) / 2, z1)] + [box((.02, .3, z1 - z0), (x, D - .15, (z0 + z1) / 2), wu) for x in (x0, x1)]; box((x1 - x0, .01, z1 - z0), ((x0 + x1) / 2, D - .01, (z0 + z1) / 2), mat((.5, .5, .46), .6))
    for i in range(6):
        for j in range(2):
            if j == 1 and i in (3, 4): continue
            wineglass((x0 + .13 + .165 * i, D - .1 - .13 * j, z0 + .011), 0, .2, .038, seg=32)
    [cyl(.035, .12, (x0 + .1 + .11 * i, D - .14, (z0 + z1) / 2 + .07), glass((.97, 1, 1))) for i in range(8)]; spotit('cupboard', cu)
    units(3.0, 4.4, D - .0, wu, None, h=2.2, d=.32, n=2, z0=1.62)
    cal = [box((.006, .3, .42), (W - .004, 2.75, 1.5), mat((.88, .87, .82), .7)), plane(.28, .17, (W - .009, 2.75, 1.6), image_mat('assets/gen/bg_cloudy_vondelpark_0.png'), (90, 0, -90))]
    for i in range(6): box((.002, .26, .0015), (W - .008, 2.75, 1.49 - .033 * i), mat((.3, .3, .3)))
    for i in range(8): box((.002, .0015, .165), (W - .008, 2.62 + .037 * i, 1.407), mat((.3, .3, .3)))
    for y, z, c_ in ((2.84, 1.44, (.1, .1, .4)), (2.72, 1.405, (.4, .05, .05)), (2.66, 1.44, (.1, .1, .4)), (2.8, 1.375, (.1, .1, .4))): box((.002, .026, .008), (W - .0085, y, z), mat(c_))
    spotit('calendar', cal); load('round_wooden_table_01', (3.2, 1.65, 0), 0, .72); load('wooden_stool_01', (2.4, 1.5, 0)); mug((3.1, 1.75, .725), fill=(.1, .05, .02))
    area((2.1, D + .3, 1.7), (2.1, 1, .6), 1.4, 75, (.78, .88, 1), 1); area((2, .3, 2.5), (2.2, 3.5, .8), 2, 30, (1, .88, .7)); point((3.3, D - .25, 1.58), 5, (1, .8, .55))
    camera((1.35, .1, 1.58), (2.35, 3.6, 1.12), 22); render('mercer_kitchen', exposure=.5)
def study():
    reset(14); W, D, H = 4.0, 3.8, 2.55; wm = tex('painted_plaster_wall', 2.2, tint=(.5, .5, .46))
    room(W, D, H, wm, tex('wood_floor', 1.6, tint=(.55, .45, .38)), left=[(1.9, 3.1, .95, 2.15)]); window(1.2, 1.2, (0, 2.5, .95), 90, bars=(1, 1)); backdrop('bg_autumn_road_0', 'left', D, W, e=1.3)
    for i in range(14): box((.02, 1.14, .03), (.0 + .05, 2.5, 2.13 - .045 * i), mat((.6, .58, .52), .5), (0, 30, 0))
    dx, dy = 1.95, 3.2; tb = tex('oak_veneer_01', .9, tint=(.62, .5, .4)); box((2.2, .8, .04), (dx, dy, .74), tb, bevel=.005); dw = box((.45, .7, .6), (dx + .82, dy, .42), tb, bevel=.005); dr = []
    for i, z in enumerate((.63, .45, .23)): dr.append(box((.42, .02, .16 if i < 2 else .25), (dx + .82, dy - (.36 if i else .47), z), tb, bevel=.003)); cyl(.006, .1, (dx + .82, dy - (.385 if i else .495), z), mat((.3, .3, .3), .3, 1), (0, 90, 0))
    box((.4, .14, .1), (dx + .82, dy - .4, .62), tb); dr += paper(.18, .1, (dx + .78, dy - .41, .675), 5, 2); spotit('drawer', dr)
    for x in (-1.05, .55): box((.05, .7, .72), (dx + x, dy, .36), tb)
    al = mat((.42, .43, .44), .3, .9); z = .762; lp = [box((.34, .235, .012), (dx - .12, dy - .1, z + .006), al, (0, 0, 4), bevel=.004), box((.336, .23, .007), (dx - .12, dy - .1, z + .0165), al, (0, 0, 4), bevel=.003), ball(.002, (dx - .0, dy - .222, z + .008), mat((1, 1, 1), .5, emit=20))]; spotit('laptop', lp)
    pr = [box((.42, .36, .16), (dx + .78, dy + .12, .84), mat((.1, .1, .105), .5), bevel=.015), box((.3, .2, .012), (dx + .78, dy - .14, .79), mat((.14, .14, .145), .5), (6, 0, 0)), box((.06, .01, .03), (dx + .66, dy - .062, .88), mat((.1, .4, .25), .4, emit=.5))]; spotit('printer', pr)
    fo = [box((.24, .33, .004), (dx - .62, dy - .12, z + .002), mat((.62, .48, .28), .8), (0, 0, 12)), *paper(.21, .295, (dx - .615, dy - .125, z + .005), 15, 12), box((.24, .33, .003), (dx - .625, dy - .12, z + .0085), mat((.66, .51, .3), .8), (0, 0, 11))]; t = text('?', .12, (dx - .62, dy - .1, z + .0112), mat((.2, .2, .2), .9), (0, 0, 11)); spotit('folder', fo)
    load('desk_lamp_arm_01', (dx - .98, dy + .2, .76), -60, .62); point((dx - .72, dy + .02, 1.14), 7, (1, .78, .48), .04); load('stationery_supplies', (dx + .32, dy + .22, .76), 20); mug((dx + .2, dy - .05, .76), (.16, .22, .2), fill=(.05, .03, .02)); load('round_spectacles', (dx - .4, dy + .1, .762), 20, .9)
    ps = []
    for i, (x, w_, h_) in enumerate(((.95, .78, .55), (1.85, .78, .55), (2.75, .78, .55))): ps.append(box((w_, .002, h_), (x, D - .004, 1.72 - .03 * (i == 1)), mat((.86, .85, .8), .8), (0, .6 * (i - 1), 0))); ps.append(plane(w_ * .95, h_ * .93, (x, D - .0065, 1.72 - .03 * (i == 1)), image_mat(f'assets/gen/plan_{"abc"[i]}.png'), (90, 0, 0)))
    red = mat((.6, .04, .03), .7)
    for x, z_ in ((1.05, 1.8), (1.72, 1.62), (2.85, 1.7)):
        for k in range(22): a = k / 22 * 6.283; o = box((.021, .002, .005), (x + .07 * math.cos(a), D - .009, z_ + .07 * math.sin(a)), red, (0, -R(0) - math.degrees(a) + 90, 0))
    spotit('plans', ps); load('mid_century_lounge_chair', (1.55, 2.25, 0), 190, .82); sb = box((.85, 1.7, .4), (W - .5, 1.7, .22), tex('wool_boucle', .5, tint=(.22, .27, .32)), bevel=.06); box((.2, 1.7, .4), (W - .12, 1.7, .6), tex('wool_boucle', .5, tint=(.22, .27, .32)), bevel=.06); load('throw_pillows_01', (W - .45, 2.2, .42), -90, .6)
    wb = tex('oak_veneer_01', .9, tint=(.62, .5, .4)); [box((.28, .9, .025), (W - .14, 3.25, z_), wb) for z_ in (1.35, 1.7)]; kit.books(2.85, 3.65, W - .15, 1.365, axis='y', hmax=.24); kit.books(2.85, 3.5, W - .15, 1.715, axis='y', hmax=.22)
    area((-.4, 2.5, 1.7), (2, 2.5, .6), 1.3, 75, (.76, .87, 1)); area((2, .1, 2.3), (2, 3.5, .7), 2, 20, (1, .9, .75)); camera((1.0, .45, 1.62), (2.1, 3.3, .98), 23); render('mercer_study', exposure=.75)
def bedroom():
    reset(15); W, D, H = 5.5, 4.3, 2.55; wm = tex('painted_plaster_wall', 2.2, tint=(.66, .6, .55))
    room(W, D, H, wm, tex('wood_floor', 1.6, tint=(.62, .52, .44)), right=[(1.7, 3.0, .8, 2.1)]); window(1.3, 1.3, (W, 2.35, .8), -90, bars=(1, 1)); backdrop('bg_cloudy_vondelpark_120', 'right', D, W, e=1.5)
    c = tex('rough_linen', .5, tint=(.72, .68, .6)); curtain(.35, 2.2, (W - .1, 1.5, .05), c, (0, 0, 90), 4); curtain(.35, 2.2, (W - .1, 3.2, .05), c, (0, 0, 90), 4)
    # bed
    wd = tex('walnut_veneer', .8, tint=(.6, .46, .36)); bx, by = 1.1, 3.05; bd = [box((1.6, 2.05, .2), (bx, by, .28), wd, bevel=.01), box((1.6, .06, 1.05), (bx, D - .06, .55), wd, bevel=.01), box((1.56, 1.98, .24), (bx, by, .48), mat((.8, .79, .75), .9), bevel=.07), box((1.68, 1.45, .12), (bx, by - .3, .58), tex('rough_linen', .5, tint=(.36, .44, .46)), bevel=.055)]
    for s in (-1, 1): box((.66, .42, .16), (bx + s * .38, D - .42, .68), mat((.84, .83, .79), .9), (18, 0, 0), bevel=.07)
    for s in (-.7, .7): box((.07, .07, .2), (bx + s, 2.1, .1), wd)
    spotit('bed', bd)
    sc = (.3, .12, .09); su = [box((.66, .44, .2), (2.3, 2.0, .11), mat(sc, .45, bump=.03), (0, 0, 14), bevel=.035), box((.67, .45, .008), (2.3, 2.0, .135), mat((.1, .1, .1), .5), (0, 0, 14)), box((.16, .03, .03), (2.25, 1.765, .13), mat((.05, .04, .03), .5), (0, 0, 14), bevel=.01), box((.07, .1, .004), (2.16, 1.72, .012), mat((.88, .87, .82), .8), (0, 0, 40))]; spotit('suitcase', su)
    # the envelope lies on the open floor beside the case
    spotit('envelope', [box((.16, .11, .003), (2.78, 1.98, .004), mat((.86, .82, .72), .85), (0, 0, -18))]); text('Dan', .035, (2.78, 1.98, .0058), mat((.1, .1, .3), .9), (0, 0, -18))
    dx, dy = 3.95, 3.95; box((1.5, .6, .035), (dx, dy, .74), wd, bevel=.005); [box((.04, .04, .73), (dx + x, dy + y, .365), wd) for x in (-.7, .7) for y in (-.26, .26)]; z = .758
    hands = mat((.03, .03, .03), .5); ck = []
    for i, (x, hh, mm) in enumerate(((dx - .48, 8, 50), (dx - .24, 2, 50))):
        ck += [cyl(.085, .05, (x, dy + .1, z + .09), mat((.42, .32, .18) if i else (.12, .13, .14), .35, .6), (90, 0, 0)), cyl(.076, .004, (x, dy + .074, z + .09), mat((.88, .87, .82), .6), (90, 0, 0))]
        for k in range(12): a = k * math.pi / 6; box((.003, .002, .012), (x + .064 * math.sin(a), dy + .0715, z + .09 + .064 * math.cos(a)), hands, (0, k * 30, 0))
        for L, w_, a in ((.038, .006, (hh + mm / 60) * 30), (.058, .004, mm * 6)): box((w_, .002, L), (x + L / 2 * math.sin(R(a)), dy + .0705, z + .09 + L / 2 * math.cos(R(a))), hands, (0, a, 0))
    spotit('clock', ck)
    lp = load('desk_lamp_arm_01', (dx + .55, dy + .12, z), 130, .6); point((dx + .3, dy - .05, z + .36), 6, (1, .8, .5), .04); spotit('diary', [box((.076, .002, .076), (dx + .28, dy - .06, z + .33), mat((.95, .8, .25), .8), (12, 0, 0))]); box((.05, .002, .003), (dx + .28, dy - .063, z + .345), hands, (12, 0, 0)); box((.055, .002, .003), (dx + .28, dy - .065, z + .33), hands, (12, 0, 0))
    paper(.3, .21, (dx, dy - .08, z + .002), -6, 5, hand=True); load('stationery_supplies', (dx + .12, dy + .18, z), 0, 1); load('dining_chair_02', (dx + .42, 3.3, 0), 28); [frame(.3, .4, (dx - .35 + .5 * i, D - .01, 1.65), 0, img=f'assets/gen/{n}.png', matw=.03) for i, n in enumerate(('bg_farmland_overcast_240', 'bg_belfast_open_field_120'))]
    ns = box((.82, .45, .8), (2.55, D - .24, .4), wd, bevel=.01); [box((.78, .02, .24), (2.55, D - .475, z_), wd, bevel=.004) for z_ in (.16, .41, .66)]; jw = [cyl(.06, .01, (2.4, D - .3, .806), mat((.8, .8, .78), .3))] + [cyl(.011, .004, (2.39 + .018 * i, D - .31 + .012 * i, .815), mat((.8, .6, .25), .15, 1)) for i in range(3)]; load('ceramic_vase_03', (2.75, D - .2, .8), 0, .8); spotit('jewel', jw + [(2.2, D - .3, .78), (2.85, D - .2, 1.05)])
    area((W + .3, 2.35, 1.6), (2, 2.3, .4), 1.4, 85, (.78, .88, 1)); area((2.6, .1, 2.3), (2.6, 3.5, .5), 2, 24, (1, .9, .78)); camera((3.35, .15, 1.62), (2.6, 3.3, .66), 21); render('mercer_bedroom', exposure=.8)
def garden():
    reset(16); hdri('cloudy_vondelpark', .95, 200)
    wm = tex('red_brick_03', 1.6, tint=(.8, .72, .66)); plane(30, 24, (0, -8, -.02), tex('leafy_grass', 2.4, tint=(.8, .85, .7))); plane(9, 3.4, (0, -1.6, .0), tex('slate_driveway', 1.5, tint=(.85, .85, .85)))
    wall(5.8, 5.2, (-4, 0, 0), wm, 0, [(3.2, 4.1, .15, 2.25), (.6, 2.3, 1.0, 2.2)]); wall(.5, 5.2, (1.8, 0, 0), wm, 0)
    window(1.7, 1.2, (-2.55, .0, 1.0), 0, bars=(2, 0)); box((1.7, .02, 1.2), (-2.55, .1, 1.6), mat((.03, .04, .045), .05, coat=1)); bd = door((-.35, .08, .15), 0, .86, 2.05, (.1, .2, .18), glassy=True); spotit('backdoor', bd)
    st = box((1.3, .55, .15), (-.35, -.27, .075), tex('concrete_pavement', 1)); mud = mat((.11, .065, .035), .95, bump=.5)
    fp = [ball(.05, (-.42, -.78, .002), mud, (1, 1.55, .06)), ball(.036, (-.425, -.63, .002), mud, (1, 1.0, .07))] + [box((.085, .012, .005), (-.42, -.84 + .03 * i, .0045), mud, (0, 0, 8)) for i in range(5)]; spotit('print', fp, .012); marker(4, (-.2, -.78, 0), 8, 1.1); box((.3, .025, .002), (-.43, -.96, .002), mat((.85, .84, .8), .7)); [box((.0015, .012, .003), (-.57 + .03 * i, -.955, .003), mat((.05, .05, .05))) for i in range(10)]
    mg = mug((.12, -.3, .15), (.66, .6, .48), fill=(.12, .06, .02)) + mug((.24, -.22, .15), (.13, .2, .28), fill=(.12, .06, .02)); cyl(.004, .03, (.13, -.31, .235), mat((.8, .6, .3)), (60, 20, 0)); spotit('mugs', mg)
    load('planter_box_01', (-2.5, -.4, 0), 0); load('shrub_04', (-2.5, -.4, .3), 0, 1.2); load('potted_plant_01', (.85, -.5, 0), 40, .8); load('painted_wooden_bench', (-3.4, -2.2, 0), 70)
    gm = tex('weathered_plank_siding', 1.2, tint=(.55, .45, .36)); gt = [box((1.0, .05, 1.7), (2.9, -.3, .9), gm)] + [box((.1, .1, 1.95), (x, -.3, .97), gm) for x in (2.35, 3.45)] + [box((.9, .03, .09), (2.9, -.35, .5 + .8 * i), gm) for i in range(2)]; spotit('gate', gt); box((4, .05, 1.8), (5.5, -.3, .9), gm); box((.05, 9, 1.8), (-5.4, -4, .9), gm)
    lawn(-5.3, 7, -7, -3.3); leaves(260, (-5, 5, -5, -.3), .01); spot((-.35, -.3, 2.6), (-.35, -.8, 0), 12, 90, (1, .8, .5))
    camera((1.2, -4.9, 1.7), (.3, .1, .9), 25); render('mercer_garden', exposure=.1)
def ext_set(night=False, lamp=1, volvo=None, wins=(0, 0, 0, 0)):
    hdri('moonless_golf' if night else 'cloudy_vondelpark', .32 if night else .95, 40 if night else 150, (.55, .7, 1.1) if night else None)
    g = tex('leafy_grass', 2.4, tint=(.75, .8, .65)); plane(90, 16, (0, 1.0, -.02), g); plane(90, 6, (0, -19, -.01), g); plane(90, 1.5, (0, -7.75, .06), tex('concrete_pavement', 1.6, tint=(.8, .8, .8))); box((90, .14, .12), (0, -8.52, .02), tex('granite_tile', 1)); plane(90, 6, (0, -11.5, -.03), tex('asphalt_02', 3, tint=(.75, .75, .78))); plane(90, 1.5, (0, -15.2, .06), tex('concrete_pavement', 1.6, tint=(.8, .8, .8)))
    br = tex('red_brick_03', 1.6, tint=(.8, .7, .64)); rf = tex('grey_roof_tiles', 1.8, tint=(.6, .6, .65)); wh = mat((.78, .77, .73), .5)
    house(-5.2, 0, 10.4, 8, 5.3, 2.7, br, rf, [(-3.1, .85, 2.3, 1.5, wins[0]), (-3.1, 3.5, 1.5, 1.2, wins[1]), (0, 3.5, 1.1, 1.2, wins[2]), (3.2, 3.5, 1.5, 1.2, wins[3]), (2.1, 1.0, 1.3, 1.35, 0)])
    K = {'door': door((0, -.06, .15), 0, .95, 2.1, (.08, .16, .14), number='14')}
    box((1.9, 1.1, .15), (0, -.55, .075), tex('concrete_pavement', 1)); box((2.1, 1.15, .12), (0, -.55, 2.62), wh); [cyl(.06, 2.45, (x, -1.0, 1.37), wh) for x in (-.9, .9)]; ball(.07, (.68, -.12, 2.05), mat((1, .75, .45), .5, emit=6 if night else .8)); point((.68, -.3, 2.05), 10 if night else 1, (1, .72, .42), .06)
    plane(1.3, 6.9, (0, -3.9, .012), tex('slate_driveway', 1.4, tint=(.8, .78, .75))); plane(3.2, 8.6, (6.9, -3.9, .01), tex('asphalt_04', 2, tint=(.8, .8, .8)))
    house(5.2, 1.0, 3.6, 6, 2.6, 1.2, br, rf, (), gable='y'); gd = box((2.6, .08, 2.15), (7.0, .97, 1.1), tex('wooden_garage_door', 2.6), bevel=.01)
    house(-22, .5, 10, 8, 5.2, 2.6, tex('white_plaster_02', 2), rf, [(-19, .9, 2, 1.4, 1.2 if night else 0), (-14.5, .9, 1.6, 1.4, 0), (-19, 3.5, 1.4, 1.1, 0), (-14.5, 3.5, 1.4, 1.1, 0)]); house(13.5, .5, 10, 8, 5.2, 2.6, tex('factory_brick', 1.8, tint=(.8, .75, .7)), rf, [(16, .9, 2, 1.4, 0), (20.5, .9, 1.6, 1.4, 0), (16, 3.5, 1.4, 1.1, .8 if night else 0), (20.5, 3.5, 1.4, 1.1, 0)])
    sb = ['shrub_02_a', 'shrub_02_b', 'shrub_02_c', 'shrub_02_d']
    for a, b in ((-5.4, -.85), (.85, 5.1)): hedge(a, b, -6.85, -6.3, .75); lawn(a, b, -6.3, -.2)
    lawn(-12, -5.4, -6.9, 1); lawn(8.7, 13, -6.9, 1); hedge(-5.0, -1.2, -.75, -.2, .5, color=(.05, .07, .03)); leaves(900, (-9, 9, -9.3, -.5), .06); leaves(160, (-9, 9, -11, -8.6), 0)
    load('tree_small_02', (-7.6, -3.6, 0), 40, 1.5); load('tree_small_02', (11.2, -2.6, 0), 190, 1.35);
    load('street_lamp_01', (-6.3, -7.3, .06), 0, 1.35); ball(.14, (-6.3, -7.3, 5.0), mat((1, .7, .35), .5, emit=30 if night else 0)).visible_shadow = False
    if night: spot((-6.15, -7.6, 4.3), (-5.4, -8.6, 0), 1400 * lamp, 150, (1, .66, .34), .8, .12)
    c1, c2 = mat((.06, .14, .09), .5), mat((.07, .09, .14), .5); K['bins'] = []
    for x, c in ((4.35, c1), (4.95, c2)): K['bins'] += [box((.5, .55, .95), (x, -.75, .5), c, bevel=.03), box((.53, .6, .06), (x, -.76, 1.0), c, (-3, 0, 0), bevel=.02)]
    if volvo: K['volvo'] = car(*volvo[0], **volvo[1])
    return K
def ext():
    reset(17); K = ext_set(volvo=(((6.75, -3.1, .01), 84), dict(kind='estate', color=(.56, .58, .6))))
    spotit('door', K['door']); spotit('volvo', K['volvo']); spotit('bins', K['bins']); spotit('lane', [(-3.6, -12.6, 0), (4, -8.7, 0)])
    camera((-2.2, -15.6, 1.72), (1.5, -1, 2.05), 28); render('mercer_ext', exposure=.1)
def night_ext():
    reset(18); ext_set(True, wins=(1.5, 0, 0, 0)); camera((-4.6, -15.2, 1.6), (.2, -1, 2.35), 29); render('night_ext', spots=False, exposure=.5)
S = dict(hall=hall, dining=dining, kitchen=kitchen, study=study, bedroom=bedroom, garden=garden, ext=ext, night_ext=night_ext)
if __name__ == '__main__':
    for a in sys.argv[1:]: S[a]()
