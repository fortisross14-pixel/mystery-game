"""Case 03 sets: the Alder House Hotel. python s_alder.py <view>…   or   hallcam:seg [frames…]"""
from s_town import *
from s_cctv import at
from PIL import Image as PI, ImageDraw, ImageFont
def gen():
    os.makedirs('assets/gen', exist_ok=True); p = 'assets/gen/chess.png'
    if not os.path.exists(p):
        im = PI.new('RGB', (1024, 1024), (62, 38, 22)); d = ImageDraw.Draw(im)
        for i in range(8):
            for j in range(8): d.rectangle((64 + i * 112, 64 + j * 112, 64 + i * 112 + 111, 64 + j * 112 + 111), fill=(214, 190, 150) if (i + j) % 2 else (96, 58, 34))
        im.save(p)
gen()
GREEN = (.04, .1, .07); BRASS = lambda: mat((.7, .52, .22), .25, 1); LIN = lambda: tex('rough_linen', .5, tint=(1.5, 1.28, 1.02))
def lamp(x, y, z, e=16, s=1):
    o = [cyl(.06 * s, .02, (x, y, z + .01), BRASS()), cyl(.01, .24 * s, (x, y, z + .13 * s), BRASS()), lathe([(.07 * s, .17 * s), (.11 * s, 0)], (x, y, z + .2 * s), mat((.9, .78, .55), .8, emit=1.6))]; point((x, y, z + .28 * s), e, (1, .74, .45), .06); return o
def bed(x, y, w=1.5, L=2.05, rum=0, tint=(1, 1, 1), head=True):
    sh = LIN(); th = tex('velour_velvet', .5, tint=(.28, .42, .34)); o = [box((w, L, .3), (x, y - L / 2, .2), mat((.1, .06, .04), .5), bevel=.02), box((w - .02, L - .03, .24), (x, y - L / 2, .46), sh, bevel=.06)]
    if head: box((w + .2, .09, 1.15), (x, y + .01, .6), th, bevel=.04)
    for s in ((-1, 1) if w > 1.2 else (0,)): o.append(box((.62, .4, .15), (x + s * w * .25, y - .3, .64), sh, (14, 0, 6 * s * rum), bevel=.07))
    if rum: o += [box((w * .72, 1.25, .1), (x + w * .1, y - 1.45, .62), sh, (0, 2, -11), bevel=.05), box((w * .6, .3, .16), (x + w * .16, y - .9, .66), sh, (0, 0, -16), bevel=.07)]
    else: o += [box((w + .05, 1.45, .07), (x, y - 1.28, .6), sh, bevel=.03), box((w + .06, .6, .03), (x, y - 1.66, .645), th, bevel=.01)]
    return o
def hroom(seed, wt=(.5, .56, .46), ft=(1.1, 1.15, 1.0), W=4.8, D=4.3, H=2.6, bd='bg_cobblestone_parish_road_120', e=1.3):
    reset(seed); room(W, D, H, tex('painted_plaster_wall', 2.4, tint=wt), tex('dirty_carpet', 1.1, tint=ft), right=[(1.5, 2.8, .8, 2.15)], trim=mat((.55, .5, .4), .6)); box((W, .03, .05), (W / 2, D - .01, .95), mat((.5, .45, .36), .6)); window(1.3, 1.35, (W, 2.15, .8), -90, bars=(1, 1)); backdrop(bd, 'right', D, W, e=e, at=2.15, size=(6, 4)); c = tex('velour_velvet', .5, tint=(.35, .5, .4)); [curtain(.42, 2.25, (W - .1, y, .06), c, (0, 0, 90), waves=5) for y in (1.25, 3.05)]
    area((W + .3, 2.15, 1.6), (1.8, 2.4, .6), 1.4, 75, (.86, .92, 1), 1.3); area((2.2, .1, 2.4), (2.2, 3.4, .8), 2.2, 22, (1, .9, .78)); return W, D, H
def draped(x, y, color, rot=0):
    """Something thrown over the back of a dining chair."""
    m = tex('wool_boucle', .3, tint=color); M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(rot), 4, 'Z'); o = []
    for s, p, a in (((.46, .1, .1), (0, 0, .91), 0), ((.45, .035, .42), (0, -.075, .71), 4), ((.45, .035, .3), (0, .06, .77), -4), ((.1, .05, .5), (-.24, -.06, .66), 8), ((.1, .05, .46), (.24, -.06, .68), 8)): q = box(s, (0, 0, 0), m, bevel=.03); q.matrix_world = M @ Matrix.Translation(p) @ Matrix.Rotation(R(a), 4, 'X'); o.append(q)
    return o
def clock_(x, y, z, rot=0, tip=0, s=1.0): o = load('alarm_clock_01', (x, y, z), rot, s); return o
def r314():
    W, D, H = hroom(81); B = bed(2.1, D - .08, 1.55, rum=1); st = mat((.16, .03, .02), .85); q = [ball(1, (1.78, D - .42, .735), st, (.1, .07, .012)), ball(1, (1.66, D - .55, .715), st, (.045, .05, .01))]; spotit('bed', B + q)
    for x in (1.0, 3.2): load('ClassicNightstand_01', (x, D - .3, 0), 0, .9)
    lamp(1.0, D - .3, .63, 18); spotit('stand', [cyl(.033, .11, (3.15, D - .36, .69), glass()), box((.14, .2, .03), (3.28, D - .28, .645), mat((.12, .2, .3), .6), (0, 0, 12))]); ck = clock_(.62, 2.95, .0, 40, s=1.3); [setattr(o, 'matrix_world', Matrix.Translation((.62, 2.95, .07)) @ Matrix.Rotation(R(78), 4, 'X') @ Matrix.Translation((-.62, -2.95, -.07)) @ o.matrix_world) for o in ck]; spotit('clock', ck + marker(1, (.86, 2.7, 0), 20, 1.6), .012)
    spotit('dent', [cyl(.05, .004, (.35, D - .012, 1.18), mat((.2, .16, .12), .9), (90, 0, 0))], .02)
    ds, z = desk(4.0, D - .42, 1.1, .6); bc = [box((.42, .3, .1), (4.0, D - .42, z + .05), tex('book_leather', .4, tint=(.5, .3, .2)) if 0 else mat((.16, .08, .04), .45), (0, 0, 7), bevel=.015), cyl(.012, .12, (4.0, D - .57, z + .05), BRASS(), (0, 90, 0))]; spotit('case', bc + paper(.21, .3, (3.66, D - .42, z + .002), 14, 9)); cd = load('dining_chair_02', (3.95, D - 1.1, 0), 160, .9); spotit('jacket', draped(3.9, D - 1.32, (.75, .6, .42), -20))
    sg_ = [box((.16, .01, .1), (4.35, D - .012, 1.42), BRASS(), bevel=.004)]; camera((2.35, .1, 1.58), (2.2, 3.7, .92), 20); render('alder_room', exposure=.5)
def bath():
    reset(82); W, D, H = 3.0, 2.6, 2.5; t = tex('long_white_tiles', .9, tint=(.84, .9, .86)); room(W, D, H, t, tex('granite_tile', .8, tint=(.6, .62, .58)), trim=mat((.3, .34, .3), .5)); po = mat((.86, .86, .83), .12, coat=.5)
    bs = [box((.95, .48, .16), (1.1, D - .25, .82), po, bevel=.05), cyl(.17, .01, (1.1, D - .27, .902), mat((.6, .6, .58), .2)), cyl(.014, .16, (1.1, D - .09, .98), CHROME()), cyl(.01, .13, (1.1, D - .15, 1.05), CHROME(), (90, 0, 0)), cyl(.05, .76, (1.1, D - .2, .38), po)]; spotit('basin', bs)
    mr = [box((.8, .02, .95), (1.1, D - .012, 1.62), mat((.9, .92, .92), .02, 1)), *frame(.86, 1.01, (1.1, D - .008, 1.62), 0, fm=BRASS(), matw=0)] if 0 else [box((.88, .016, 1.03), (1.1, D - .01, 1.62), BRASS(), bevel=.01), box((.8, .02, .95), (1.1, D - .014, 1.62), mat((.9, .92, .92), .02, 1))]; spotit('mirror', mr)
    pl = [box((.1, .035, .06), (1.43, D - .22, .93), mat((.85, .87, .9), .6), (0, 0, -14)), box((.06, .002, .025), (1.426, D - .2395, .935), mat((.1, .25, .5), .6), (0, 0, -14)), cyl(.032, .1, (.8, D - .2, .955), glass()), box((.1, .055, .004), (1.3, D - .36, .905), mat((.65, .68, .7), .25, .8), (0, 0, 20))]; spotit('pills', pl)
    tb = [box((.78, 1.7, .56), (2.58, D - .88, .28), po, bevel=.08), box((.6, 1.5, .02), (2.58, D - .88, .56), mat((.55, .56, .55), .3))]; spotit('tub', tb); tw = [box((.5, .05, .7), (.24, 1.7, 1.05), LIN(), (0, 0, 90), bevel=.02), cyl(.012, .6, (.05, 1.7, 1.42), CHROME(), (90, 0, 0))]; spotit('towel', tw); wb = [box((.26, .14, .15), (.42, D - .2, .08), mat((.1, .12, .2), .7), bevel=.04)]
    cu = mat((.8, .82, .78), .8, alpha=.85); curtain(.5, 1.9, (2.24, D - .4, .35), cu, (0, 0, 90), waves=6, amp=.03); [point((1.1 + s * .55, D - .15, 1.95), 16, (1, .88, .7), .06) for s in (-1, 1)]; [ball(.055, (1.1 + s * .55, D - .09, 1.95), mat((1, .9, .75), .4, emit=9)) for s in (-1, 1)]; area((1.3, .1, 2.2), (1.3, 2.2, .9), 1.4, 20).visible_glossy = False; box((W, .02, H), (W / 2, -.5, H / 2), t); camera((1.55, .08, 1.55), (1.3, 2.4, 1.08), 19); render('alder_bath', exposure=.35)
def corridor():
    reset(83); W, D, H = 2.5, 13, 2.6; wm = tex('painted_plaster_wall', 2.4, tint=(.5, .55, .44)); room(W, D, H, wm, tex('dirty_carpet', 1.0, tint=(1.7, .6, .5)), trim=mat((.5, .45, .36), .6)); [box((.02, D, .9), (x, D / 2, .45), tex('dark_wood', 1.3, tint=(.75, .55, .45))) for x in (.005, W - .005)]
    dc = (.12, .07, .045); nm = []
    for i, (s, y, n) in enumerate(((1, 3.0, '314'), (1, 6.2, '316'), (1, 9.4, '318'), (0, 3.9, '311'), (0, 7.1, '313'), (0, 10.3, '315'))):
        x = W - .03 if s else .03; d = door((x, y, 0), -90 if s else 90, .92, 2.05, dc); rd = [box((.03, .07, .13), (x + (-.02 if s else .02), y - .62 if s else y - .62, 1.05), mat((.04, .04, .045), .3), bevel=.006), box((.004, .02, .008), (x + (-.037 if s else .037), y - .62, 1.09), mat((.1, 1, .3) if n != '314' else (1, .1, .05), .4, emit=12))]; t = text(n, .17, (x + (-.075 if s else .075), y, 1.6), BRASS(), rot=(90, 0, -90 if s else 90)); nm.append((n, d + rd + [t], rd))
    spotit('d314', nm[0][1]); spotit('reader', nm[0][2], .012); tp = [box((.008, 1.0, .05), (W - .09, 3.0, z), mat((.85, .7, .05), .6), (a, 0, 0)) for z, a in ((1.0, 18), (1.25, -14))]
    ex = door((1.25, D - .03, 0), 0, .95, 2.05, (.1, .16, .13), True); sg_ = [box((.5, .03, .18), (1.25, D - .05, 2.3), mat((.05, .5, .2), .4, emit=2.2)), text('SERVICE STAIRS', .055, (1.25, D - .07, 2.28), mat((1, 1, 1), .5, emit=3))]; spotit('stairs', ex + sg_)
    ch = [box((.03, .5, .5), (.03, 5.5, 1.1), mat((.5, .51, .52), .3, .9), bevel=.008), box((.03, .2, .03), (.06, 5.5, 1.28), CHROME()), *[text('LINEN', .07, (.05, 5.5, .98), mat((.1, .1, .1), .5), rot=(90, 0, 90))]]; spotit('chute', ch)
    tr = [box((.5, .95, .04), (.42, 8.5, z), mat((.5, .5, .48), .4, .7)) for z in (.2, .6, 1.0)] + [cyl(.014, 1.1, (.42 + a * .23, 8.5 + b * .45, .58), CHROME()) for a in (-1, 1) for b in (-1, 1)] + [box((.4, .3, .09), (.42, 8.3 + .32 * i, .665 + 0), LIN(), bevel=.03) for i in range(2)] + [box((.3, .22, .06), (.42, 8.3 + .25 * i, 1.05), LIN(), bevel=.02) for i in range(3)] + [box((.42, .3, .5), (.42, 9.2, .6), tex('rough_linen', .4, tint=(.5, .7, .6)), bevel=.05)]; spotit('trolley', tr)
    for y in (1.6, 5.0, 8.2, 11.4): sc = [cyl(.05, .2, (W - .08, y, 1.85), mat((1, .85, .6), .5, emit=6))]; point((W - .25, y, 1.9), 26, (1, .76, .48), .08); cyl(.05, .2, (.08, y + .9 if y != 5 else 5.0 + 1.2, 1.85), mat((1, .85, .6), .5, emit=6)); point((.25, y + .9, 1.9), 18, (1, .76, .48), .08)
    area((1.25, .1, 2.3), (1.25, 4, 1), 1, 14, (1, .92, .82)); camera((1.02, .15, 1.6), (1.45, 7, 1.22), 24); render('alder_corridor', exposure=.55)
def fdesk():
    reset(84); W, D, H = 6.2, 4.6, 2.9; dw = tex('dark_wood', 1.3, tint=(.8, .58, .45)); room(W, D, H, tex('painted_plaster_wall', 2.4, tint=(.46, .52, .42)), tex('granite_tile', 1.3, tint=(.7, .66, .58)), trim=dw); box((W, .03, 1.1), (W / 2, D - .01, .55), dw)
    C_ = [box((3.6, .6, 1.02), (2.7, 2.75, .51), dw, bevel=.01), box((3.8, .76, .05), (2.7, 2.75, 1.05), tex('walnut_veneer', 1.2), bevel=.015)]; z = 1.077
    bk = [box((.52, .36, .035), (1.9, 2.68, z + .018), mat((.08, .12, .2), .6), (0, 0, 9), bevel=.006)] + paper(.24, .33, (1.78, 2.66, z + .038), 9, 14) + paper(.24, .33, (2.02, 2.7, z + .038), 9, 7) + [cyl(.005, .15, (2.06, 2.62, z + .047), mat((.03, .03, .1), .3), (0, 90, 30))]; spotit('book', bk)
    mn = monitor((3.55, 2.9, z), 24, .5, col=(.05, .12, .16)) + [box((.38, .13, .015), (3.45, 2.6, z + .008), mat((.05, .05, .055), .5), (0, 0, 20), bevel=.004)]; spotit('pc', mn); lathe([(0, .045), (.03, .038), (.045, .01), (.05, 0)], (2.72, 2.52, z), BRASS()); lamp(1.15, 2.85, z, 14)
    pg = [box((1.9, .26, 1.0), (2.5, D - .13, 1.75), dw)]; rn = random.Random(4)
    for i in range(8):
        for j in range(5):
            pg.append(box((.2, .02, .16), (1.68 + .235 * i, D - .262, 1.38 + .19 * j), mat((.015, .01, .008), .9))); rn.random() < .4 and pg.append(box((.12, .03, .11), (1.68 + .235 * i, D - .27, 1.36 + .19 * j), mat((.85, .83, .75), .8), (0, 8, 0)))
    spotit('pigeon', pg); ck = load('wall_clock', (4.25, D - .04, 2.05), 0, 1.1); spotit('wclock', ck)
    ps = [box((.72, .012, 1.05), (5.25, D - .02, 1.72), mat((.03, .1, .08), .5)), box((.64, .004, .64), (5.25, D - .029, 1.6), image_mat('assets/gen/chess.png')) if 0 else box((.5, .004, .02), (5.25, D - .029, 1.9), BRASS()), text('ALDER OPEN', .1, (5.25, D - .03, 2.02), mat((.9, .8, .55), .5)), text('CHESS', .15, (5.25, D - .03, 1.66), mat((.9, .88, .8), .5)), text('12 - 14 APRIL', .06, (5.25, D - .03, 1.45), mat((.9, .88, .8), .5)), text('BROADCAST LIVE*', .045, (5.25, D - .03, 1.32), mat((.9, .8, .55), .5)), text('*15 MINUTES DELAYED', .022, (5.25, D - .03, 1.26), mat((.8, .78, .7), .5))]; spotit('poster', ps)
    tc = [box((.24, .16, .3), (5.9, 3.2, 1.35), mat((.3, .32, .3), .4, .5), bevel=.01)] if 0 else []; load('modern_arm_chair_01', (5.35, 3.55, 0), -35, .95, tint=(.5, .6, .5)); load('potted_plant_01', (.45, 4.1, 0), 0, 1); ph = phone((.98 + 1.5, 2.95, z), 0); cr = [box((.3, .16, .012), (3.02, 2.64, z + .006), mat((.1, .1, .1), .5), (0, 0, -6)), *[box((.085, .054, .002), (2.97 + .03 * i, 2.64 + .01 * i, z + .014 + .002 * i), mat((.85, .84, .78), .3), (0, 0, 8 * i)) for i in range(4)]]; spotit('cards', cr)
    for x in (1.4, 2.9, 4.4): pendant(x, 2.4, 2.1, H, 30, (1, .75, .46), .16, GREEN)
    area((3, .1, 2.6), (3, 3.6, 1), 2.6, 46, (1, .92, .82)); camera((3.1, .1, 1.68), (3.0, 3.6, 1.24), 21); render('alder_desk', exposure=.55)

PV = {'p': ((.0, 0), (.014, 0), (.013, .006), (.006, .012), (.005, .026), (.009, .03), (.008, .04), (0, .046)), 'k': ((.0, 0), (.018, 0), (.016, .008), (.008, .016), (.007, .05), (.013, .058), (.01, .07), (.003, .074), (.003, .086), (0, .087)), 'r': ((.0, 0), (.016, 0), (.014, .008), (.009, .014), (.009, .036), (.013, .04), (.013, .052), (0, .052))}
def board(x, y, z, rot=0, full=False, seed=1):
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z'); q = plane(.46, .46, (0, 0, 0), image_mat('assets/gen/chess.png')); b = box((.47, .47, .016), (0, 0, 0), mat((.12, .07, .04), .4)); q.matrix_world = M @ Matrix.Translation((0, 0, .0175)); b.matrix_world = M @ Matrix.Translation((0, 0, .008)); o = [q, b]; rn = random.Random(seed); wh, bl = mat((.75, .66, .48), .35), mat((.05, .03, .025), .35)
    for c, m in ((0, wh), (1, bl)):
        for i in range(8):
            for k, row in (('p', 1), (('r' if i in (0, 7) else 'k'), 0)):
                if full or rn.random() < .62:
                    r_ = row if full or rn.random() < .5 else row + rn.randint(1, 2); yy = (r_ - 3.5) if c == 0 else (3.5 - r_); l = lathe([(a, h) for a, h in PV[k]], (0, 0, 0), m); l.matrix_world = M @ Matrix.Translation(((i - 3.5) * .05, yy * .05, .018)); o.append(l)
    return o
def dclock(x, y, z, rot): M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(R(rot), 4, 'Z'); q = box((.17, .09, .08), (0, 0, 0), mat((.05, .06, .07), .4), bevel=.01); q.matrix_world = M @ Matrix.Translation((0, 0, .04)); s = box((.14, .002, .04), (0, 0, 0), mat((.5, .62, .5), .3, emit=.5)); s.matrix_world = M @ Matrix.Translation((0, -.046, .045)); return [q, s]
def wclock(x, y, z, h, m, s=.24):
    o = [cyl(s, .05, (x, y, z), mat((.06, .05, .04), .4), (90, 0, 0)), cyl(s * .92, .052, (x, y - .002, z), mat((.9, .88, .8), .6), (90, 0, 0))]
    for i in range(12): a = math.radians(30 * i); o.append(box((.012, .004, s * .16), (x + math.sin(a) * s * .78, y - .03, z + math.cos(a) * s * .78), mat((.05, .05, .05), .5), (0, 30 * i, 0)))
    for ang, L, w in (((h % 12 + m / 60) * 30, .5, .022), (m * 6, .74, .014)): a = math.radians(ang); o.append(box((w, .004, s * L), (x + math.sin(a) * s * L / 2, y - .036, z + math.cos(a) * s * L / 2), mat((.02, .02, .02), .4), (0, ang, 0)))
    return o
def dial(x, y, z, h, m, s=.05):
    k = mat((.03, .03, .03), .5); cyl(s, .002, (x, y, z), mat((.85, .82, .7), .6), (90, 0, 0))
    for i in range(12): a = math.radians(30 * i); box((.0022, .0006, s * (.2 if i % 3 == 0 else .1)), (x + math.sin(a) * s * .82, y - .0016, z + math.cos(a) * s * .82), k, (0, 30 * i, 0))
    for ang, L, w in (((h % 12 + m / 60) * 30, .5, .005), (m * 6, .74, .003)): a = math.radians(ang); box((w, .0006, s * L), (x + math.sin(a) * s * L / 2, y - .003, z + math.cos(a) * s * L / 2), k, (0, ang, 0))
    cyl(.003, .002, (x, y - .0035, z), k, (90, 0, 0))
def hall_set(people=False):
    W, D, H = 9.5, 8.0, 3.6; dw = tex('dark_wood', 1.5, tint=(.75, .55, .42)); room(W, D, H, tex('painted_plaster_wall', 2.6, tint=(.48, .52, .4)), tex('wood_floor', 1.8, tint=(.68, .54, .44)), trim=dw); box((W, .05, 1.2), (W / 2, D - .01, .6), dw); K = {}
    bn = [box((3.6, .02, .75), (3.2, D - .05, 2.6), mat((.03, .12, .09), .8)), text('ALDER OPEN 2024', .28, (3.2, D - .07, 2.52), mat((.9, .76, .45), .5))]; K['door'] = door((8.3, D - .03, 0), 0, 1.0, 2.15, (.1, .06, .04)); K['tables'] = []
    gm = tex('velour_velvet', .5, tint=(.25, .42, .34))
    for i, (x, y) in enumerate(((2.9, 3.7), (.9, 5.9), (6.2, 2.0))):
        t = [box((1.3, .8, .04), (x, y, .74), dw), box((1.34, .84, .3), (x, y, .6), gm, bevel=.01)] + [cyl(.03, .5, (x + a * .55, y + b * .3, .25), MT()) for a in (-1, 1) for b in (-1, 1)]; b = board(x, y, .76, 90, full=i > 0, seed=5 + i) + dclock(x, y + .33, .76, 0); K['tables'].append(t + b)
        for s in (-1, 1): load('dining_chair_02', (x + s * .95, y, 0), 90 if s > 0 else -90, .92, tint=(.7, .6, .5))
    # spectators' armchairs along the back wall, under the clock
    K['seats'] = [load('modern_arm_chair_01', (4.3 + 1.05 * i, 7.0, 0), 0, .9, tint=(.55, .7, .55)) for i in range(3)]; load('side_table_tall_01', (7.3, 7.3, 0), 0, .8); rope = [cyl(.025, .95, (x, 5.6, .47), BRASS()) for x in (3.8, 5.4, 7.0)] + [cyl(.14, .02, (x, 5.6, .01), BRASS()) for x in (3.8, 5.4, 7.0)] + [cyl(.014, 1.6, (x, 5.6, .86), gm, (0, 90, 0)) for x in (4.6, 6.2)]; K['rope'] = rope
    for x, y in ((2.9, 3.7), (6.0, 2.3), (1.0, 6.0), (7.2, 6.4)): pendant(x, y, 2.92, H, 60, (1, .78, .5), .2, GREEN)
    area((W / 2, .1, 3.2), (W / 2, 5, 1), 4, 90, (1, .92, .82), 1); K['banner'] = bn; K['desk'] = arb(); return W, D, H, K
def arb():
    ds, z = desk(7.9, 4.1, 1.5, .7); return monitor((8.1, 4.25, z), -14, .5, col=(.08, .12, .1)) + paper(.21, .3, (7.55, 4.05, z + .002), 12, 12) + paper(.21, .3, (7.62, 4.1, z + .006), 2, 12) + [box((.5, .002, .1), (7.9, 3.73, .66), mat((.85, .83, .75), .7)), text('ARBITER', .07, (7.9, 3.727, .635), mat((.05, .05, .05), .5))] + ds
def hall():
    reset(85); W, D, H, K = hall_set(); spotit('wclock', wclock(5.7, D - .06, 2.5, 8, 50, s=.48)); spotit('board1', K['tables'][0]); spotit('seats', [o for s in K['seats'] for o in s]); spotit('banner', K['banner'])
    cm = [cyl(.012, 1.5, (4.55 + math.cos(a) * .18, 1.65 + math.sin(a) * .18, .72), MT(), (math.degrees(.24) * -math.sin(a), math.degrees(.24) * math.cos(a), 0)) for a in (0, 2.1, 4.2)] + [box((.14, .26, .14), (4.55, 1.68, 1.55), mat((.04, .04, .045), .4), (0, 0, 30), bevel=.01), cyl(.045, .1, (4.45, 1.85, 1.55), mat((.02, .02, .02), .2), (90, 0, 30)), box((.01, .01, .01), (4.6, 1.56, 1.6), mat((1, .05, .05), .4, emit=20))]; spotit('bcam', cm)
    spotit('arbiter', K['desk']); camera((5.0, .12, 1.72), (4.85, 6.0, 1.28), 20); render('alder_hall', exposure=.5)
def r402():
    W, D, H = hroom(86, (.62, .52, .38), (1.25, 1.05, .95)); spotit('bed', bed(1.55, D - .08, 1.55)); load('ClassicNightstand_01', (2.65, D - .3, 0), 0, .9); lamp(2.65, D - .3, .63, 16); ds, z = desk(3.95, D - .42, 1.25, .62); spotit('notes', board(3.72, D - .42, z, 0, seed=9) + paper(.21, .3, (4.18, D - .42, z + .002), 8, 13) + paper(.21, .3, (4.24, D - .5, z + .005), -6, 13) + [cyl(.005, .14, (4.2, D - .6, z + .012), mat((.5, .05, .04), .3), (0, 90, 30))]); load('dining_chair_02', (3.9, D - 1.15, 0), 190, .9)
    sc = load('vintage_suitcase', (.62, 1.9, 0), 90, .6); spotit('case', sc); wr = [box((.5, .03, .03), (4.72, 2.0, .86), mat((.6, .55, .45), .6))]; kc = [box((.22, .004, .14), (3.35, D - .012, 1.5), mat((.86, .84, .76), .8)), text('402', .05, (3.35, D - .016, 1.5), mat((.1, .1, .1), .5)), box((.14, .001, .008), (3.35, D - .016, 1.465), mat((.1, .1, .1), .5))]; spotit('cardholder', kc, .01); camera((2.3, .1, 1.58), (2.45, 3.7, 1.0), 20); render('alder_402', exposure=.5)
def r207():
    W, D, H = hroom(87, (.44, .5, .56), (1.0, 1.05, 1.2)); spotit('bedA', bed(.95, D - .08, 1.0, head=True)); spotit('bedB', bed(2.55, D - .08, 1.0, rum=1)); load('ClassicNightstand_01', (1.75, D - .3, 0), 0, .9); lamp(1.75, D - .3, .63, 16); ds, z = desk(4.0, D - .42, 1.25, .62); lp = [box((.34, .24, .016), (3.9, D - .48, z + .01), mat((.06, .06, .065), .3, .5), bevel=.004), box((.34, .012, .22), (3.9, D - .34, z + .125), mat((.02, .05, .08), .25, emit=.05), (-14, 0, 0), bevel=.004)]; spotit('laptop', lp)
    bx = [box((.12, .09, .05), (4.38, D - .45, z + .025), mat((.03, .03, .035), .4), (0, 0, 15), bevel=.008), box((.1, .07, .01), (4.38, D - .45, z + .052), mat((.3, .3, .32), .8), (0, 0, 15))]; spotit('case', bx, .012); load('dining_chair_02', (3.85, D - 1.15, 0), 170, .9); sh = [box((.1, .28, .09), (3.3 + .15 * i, 1.75, .05), mat((.1, .05, .03), .35), (0, 0, 8 - 14 * i), bevel=.03) for i in range(2)]; spotit('shoes', sh); spotit('jumper', draped(3.9, D - 1.37, (.3, .42, .8), -10))
    tp = [box((.18, .18, .22), (.95, D - .2, .0001), MT())] if 0 else []; rs = [*[box((.13, .002, .18), (3.3 + .17 * i, D - .012, 1.55), mat((.86, .84, .76), .8), (0, 4 - 6 * i, 0)) for i in range(3)]]; spotit('photos', rs); camera((2.45, .1, 1.58), (2.45, 3.7, .95), 20); render('alder_207', exposure=.5)
def laundry():
    reset(88); W, D, H = 6.0, 4.6, 2.7; room(W, D, H, tex('long_white_tiles', 1, tint=(.8, .84, .78)), tex('concrete_floor_02', 1.8), trim=mat((.3, .32, .3), .6)); wh = mat((.72, .73, .7), .35); mc = []
    for i in range(3):
        x = 3.3 + .88 * i; mc += [box((.8, .75, 1.35), (x, D - .4, .68), wh, bevel=.02), cyl(.26, .04, (x, D - .79, .72), CHROME(), (90, 0, 0)), cyl(.21, .045, (x, D - .795, .72), mat((.03, .04, .045), .05, coat=1), (90, 0, 0)), box((.6, .01, .12), (x, D - .78, 1.22), mat((.1, .12, .13), .4)), box((.03, .01, .03), (x + .22, D - .787, 1.22), mat((.1, 1, .3), .4, emit=5))]
    spotit('machines', mc); ct = [box((.75, .75, 1.35), (1.35, D - .38, 2.05), mat((.5, .51, .52), .3, .9), bevel=.01), box((.55, .02, .5), (1.35, D - .77, 1.62), mat((.02, .02, .02), .8))]; spotit('chute', ct)
    bk = [box((1.15, .05, .7), (1.35, D - 1.32, .45), tex('rough_linen', .6, tint=(.5, .68, .6))), box((.05, .95, .7), (.79, D - .86, .45), tex('rough_linen', .6, tint=(.5, .68, .6))), box((.05, .95, .7), (1.91, D - .86, .45), tex('rough_linen', .6, tint=(.5, .68, .6)))]; rn = random.Random(7); hp = [box((rn.uniform(.3, .6), rn.uniform(.25, .45), rn.uniform(.1, .2)), (1.35 + rn.uniform(-.3, .3), D - .82 + rn.uniform(-.2, .2), .72 + .06 * i), LIN(), (rn.uniform(-25, 25), rn.uniform(-25, 25), rn.uniform(0, 90)), bevel=.06) for i in range(7)]; spotit('bin', bk + hp)
    tb = [box((1.5, .7, .04), (4.4, 2.0, .9), tex('plywood', 1))] + [cyl(.02, .88, (4.4 + a * .7, 2.0 + b * .3, .44), MT()) for a in (-1, 1) for b in (-1, 1)] + [box((.42, .32, .05), (4.0, 2.0, .945 + .052 * i), LIN(), (0, 0, rn.uniform(-3, 3)), bevel=.02) for i in range(6)]; cs = [box((.3, .008, .42), (2.45, D - .012, 1.6), tex('plywood', .5)), box((.24, .002, .34), (2.45, D - .018, 1.58), mat((.88, .87, .8), .8))] + [box((.19, .001, .005), (2.45, D - .02, 1.7 - .028 * i), mat((.15, .15, .3))) for i in range(9)]; spotit('sheet', cs, .01); spotit('folding', tb); lk = [box((.34, .4, 1.8), (.2, 1.2 + .36 * i, .9), mat((.2, .28, .26), .4, .3), bevel=.006) for i in range(3)]; spotit('lockers', lk)
    [box((1.2, .12, .05), (x, 2.4, 2.66), mat((.95, .97, 1), .4, emit=5)) for x in (1.6, 4.4)]; [point((x, 2.4, 2.55), 42, (.9, .96, 1), .3) for x in (1.6, 4.4)]; area((3, .1, 2.3), (3, 3.5, 1), 2, 20); camera((3.0, .1, 1.64), (2.85, 4.0, 1.02), 20); render('alder_laundry', exposure=.25)
def ext():
    reset(89); hdri('moonless_golf', .45, 200); plane(80, 60, (0, 0, 0), tex('asphalt_02', 3)); plane(30, 6, (0, -1.5, .01), tex('cobblestone_floor_04', 2) if os.path.exists('assets/cobblestone_floor_04') else tex('concrete_pavement', 1.6)); wn = [(x, z, .95, 1.35, 1 if (x * 7 + z * 3) % 5 < 2 else 0) for z in (1.0, 4.0, 7.0) for x in (-7, -4.6, -2.2, 2.2, 4.6, 7) if not (z == 1.0 and abs(x) < 2)]
    house(-8.5, 2, 17, 9, 9.6, 2.4, tex('red_brick_03', 2, tint=(.95, .85, .8)), tex('grey_roof_tiles', 1.8), wins=wn); dk = mat((.03, .07, .05), .4); box((3.2, 1.6, .16), (0, 1.2, 3.1), dk, bevel=.02); [cyl(.09, 3.0, (s * 1.4, .55, 1.5), mat((.75, .72, .64), .6)) for s in (-1, 1)]; door((0, 1.95, .1), 0, 1.3, 2.3, (.05, .12, .09), True); text('ALDER HOUSE', .46, (0, 1.9, 4.3), mat((.9, .72, .4), .4, .2, emit=2.6)); text('HOTEL', .26, (0, .38, 3.03), mat((.9, .72, .4), .4, .2, emit=2))
    point((0, .9, 2.8), 90, (1, .78, .5), .2); spot((0, -3, 6), (0, 2, 4), 260, 100, (1, .76, .5), .8, .4); [load('potted_plant_01', (s * 1.9, 1.1, 0), 0, 1.1) for s in (-1, 1)]; [load('street_lamp_01', (x, -2.2, 0), 180, 1) for x in (-6, 7)]; [spot((x, -2.6, 4.2), (x, -2.6, 0), 380, 130, (1, .74, .44), .8, .12) for x in (-6, 7)]; car((-5.2, -4.2, 0), 0, (.05, .06, .08), 'saloon', plate='LV 64'); car((4.6, -4.0, 0), 180, (.24, .25, .24), 'estate', plate='HGR 207'); [load('tree_small_02', (x, 4, 0), x * 20, 1.7) for x in (-12, 12.5)]; camera((2.2, -11.5, 1.7), (.2, 2, 3.7), 24); render('alder_ext', exposure=.6, spots=False)

def graham(x, y, rot, walk=None, pose=None, z=0): return figure((x, y, z), rot, 1.75, pose or ('walk' if walk is not None else 'stand'), top=(.03, .045, .1), legs=(.1, .09, .08), hair=(.5, .4, .26), phase=walk or 0)
def hallcam(seg):
    reset(90); W, D, H, K = hall_set(); camera((1.15, .6, 2.55), (4.35, 6.0, 1.0), 23); keep = None
    # the hall's own clock. What is happening in the room at h:m; the broadcast shows it fifteen minutes later
    HM = dict(j1=(22, 36), j2=(22, 44), j3=(22, 55), j4=(23, 12))[seg]; wclock(5.7, D - .06, 2.5, *HM, s=.48)
    def f(i):
        figure((1.95, 3.7, 0), 0, 1.7, 'reach' if seg == 'j3' and i in (5, 6) else 'sit', top=(.5, .36, .08), legs=(.05, .05, .06), hair=(.05, .03, .02)); th = (3.85, 3.7, 0)
        figure(th, 180, 1.78, 'sit', top=(.05, .06, .07), legs=(.08, .08, .1), hair=(.55, .42, .25))
        figure((5.35, 6.95, 0), -90 + 4 * (i % 2), 1.68, 'sit', top=(.35, .08, .1), hair=(.25, .24, .23), longhair=True); figure((4.3, 6.95, 0), -90, 1.8, 'sit', top=(.2, .22, .18), hair=(.12, .1, .08))
        if seg in ('j1',) or (seg == 'j2' and i <= 2) or (seg == 'j4' and i >= 8): graham(6.4, 6.95, -90, pose='sit')
        elif seg == 'j2': q = at({3: (6.4, 6.3, -20), 5: (7.5, 6.6, 20), 7: (8.3, 7.5, 90)}, i); i <= 7 and graham(q[0], q[1], q[2], walk=i * .4)
        elif seg == 'j4': q = at({2: (8.3, 7.5, -90), 4: (7.5, 6.6, 200), 7: (6.4, 6.4, 180)}, i); i >= 2 and graham(q[0], q[1], q[2], walk=i * .4)
        if seg in ('j2', 'j4') and (3 <= i <= 8 if seg == 'j2' else 1 <= i <= 5): box((.9, .05, 2.05), (8.75, D - .5, 1.05), mat((.1, .06, .04), .5), (0, 0, -62)); plane(.95, 2.1, (8.3, D - .035, 1.07), mat((1, .85, .6), .9, emit=1.2), (90, 0, 0))
        if seg != 'j1' or i % 4 < 2: figure((7.9, 4.6, 0), -90, 1.66, 'sit', top=(.28, .05, .09), skin=(.2, .11, .07), hair=(.3, .3, .3))
    return f, .55, .8
def ev(name, seed, build, cam, tgt, lens=50, ex=.4):
    import s_ev; s_ev.table(seed); build(s_ev); s_ev.shot(name, cam, tgt, lens, ex)
def e_card():
    def b(E): M = Matrix.Rotation(R(12), 4, 'Z'); o = [box((.0856, .054, .0012), (0, 0, .001), mat((.82, .83, .78), .3), bevel=.0004), box((.0856, .011, .0004), (0, .014, .0018), mat((.03, .12, .09), .35)), text('ALDER HOUSE', .0065, (0, .0118, .0021), mat((.85, .72, .42), .4), rot=(0, 0, 0)), text('STAFF   HOUSEKEEPING', .0048, (0, -.004, .0018), mat((.1, .1, .1), .5), rot=(0, 0, 0)), text('M. VEGA', .0075, (0, -.018, .0018), mat((.1, .1, .1), .5), rot=(0, 0, 0))]; bpy.context.view_layer.update(); [setattr(q, 'matrix_world', M @ q.matrix_world) for q in o]; E.ruler(0, -.055)
    ev('passcard', 91, b, (.02, -.2, .2), (0, -.008, 0), 55, .3)
def e_ear():
    def b(E): k = mat((.62, .44, .34), .45, coat=.3); o = [ball(1, (-.02, .0, .006), k, (.0065, .005, .0055)), cyl(.0025, .006, (-.02, .0045, .011), k, (40, 0, 0)), cyl(.0006, .016, (-.02, .01, .0135), mat((.8, .8, .8), .3), (62, 0, 0))]; box((.045, .03, .014), (.035, .004, .008), mat((.03, .03, .035), .4), (0, 0, -14), bevel=.003); cyl(.004, .002, (.024, .007, .0158), mat((.1, .3, .12), .4, emit=1.5)); E.ruler(0, -.03)
    ev('earpiece', 92, b, (.01, -.115, .1), (.004, -.005, .004), 60, .3)
def e_tab():
    def b(E): M = Matrix.Rotation(R(-9), 4, 'Z'); o = [box((.25, .175, .007), (0, 0, .004), mat((.05, .05, .055), .35, .5), bevel=.003), box((.232, .157, .0006), (0, 0, .0078), mat((.02, .025, .03), .04, coat=1))]; q = plane(.14, .14, (-.035, 0, .0085), image_mat('assets/gen/chess.png', emit=.5)); o.append(q); o += [box((.06 - .006 * (i % 3), .004, .0004), (.075, .055 - .014 * i, .0085), mat((.75, .78, .72) if i not in (3, 4, 5, 6) else (.85, .25, .15), .4, emit=.6)) for i in range(9)]; bpy.context.view_layer.update(); [setattr(q, 'matrix_world', M @ q.matrix_world) for q in o]; E.ruler(0, -.13)
    ev('tablet', 93, b, (.04, -.42, .42), (0, -.015, 0), 52, .3)
def e_clock():
    def b(E): load('alarm_clock_01', (0, 0, 0), 0, 1); dial(0, -.034, .068, 10, 53); E.ruler(0, -.1)
    ev('bedclock', 94, b, (.03, -.48, .3), (0, 0, .07), 55, .3)
V = dict(room=r314, bath=bath, corridor=corridor, desk=fdesk, hall=hall, r402=r402, r207=r207, laundry=laundry, ext=ext, card=e_card, ear=e_ear, tab=e_tab, clock=e_clock)
FR = dict(j1=6, j2=10, j3=8, j4=10)
if __name__ == '__main__':
    if ':' in sys.argv[1]:
        cam, seg = sys.argv[1].split(':'); fr = [int(x) for x in sys.argv[2:]] or range(FR[seg]); f, ex, sat = hallcam(seg); keep = set(bpy.data.objects); bpy.context.scene.render.use_persistent_data = False
        for i in fr:
            f(i); render(f'cctv/{cam}_{seg}_{i:02d}', 960, 540, samples=16, exposure=ex, spots=False)
            for o in set(bpy.data.objects) - keep: bpy.data.objects.remove(o, do_unlink=True)
    else:
        for a in sys.argv[1:]: V[a]()
