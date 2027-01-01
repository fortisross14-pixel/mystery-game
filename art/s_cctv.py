"""Security-camera frames. python s_cctv.py cam:seg [frames…]  ->  out/cctv/<cam>_<seg>_<nn>.png
The clues are only ever in the picture: the frame text is drawn by the game, and nothing says what happened."""
from s_town2 import *
from s_mercer import ext_set
import s_mercer, sys
GREEN = (.03, .17, .06); SILVER = (.56, .58, .6); CAMEL = (.62, .5, .34)
def lerp(a, b, f): return tuple(p + (q - p) * f for p, q in zip(a, b))
def at(keys, i):
    """Position and heading along keyed frames: {frame: (x, y, rot)}"""
    ks = sorted(keys)
    if i <= ks[0]: return keys[ks[0]]
    for a, b in zip(ks, ks[1:]):
        if i <= b:
            A, B = keys[a], keys[b]  # headings turn the short way round
            if len(A) > 2: B = (*B[:2], A[2] + (B[2] - A[2] + 180) % 360 - 180, *B[3:])
            return lerp(A, B, (i - a) / (b - a))
    return keys[ks[-1]]
def volvo(x, y, rot, lights=True, braking=False): return car((x, y, 0), rot, SILVER, 'estate', lights=lights, plate='KRT 4471', braking=braking)
def hatch(x, y, rot, lights=True): return car((x, y, 0), rot, GREEN, 'hatch', lights=lights, plate='MHA 302')
def beams(x, y, rot, p=260):
    for s in (-.6, .6): a = R(rot); c, n = math.cos(a), math.sin(a); X, Y = x + 2.3 * c - s * n, y + 2.3 * n + s * c; spot((X, Y, .7), (X + 9 * c, Y + 9 * n, -.1), p, 52, (1, .93, .8), .6, .06)
def jo(x, y, rot, walk=None, z=0, pose=None, carry=None): return figure((x, y, z), rot, 1.78, pose or ('walk' if walk is not None else 'stand'), coat=CAMEL, legs=(.03, .03, .05), hood=True, phase=walk or 0, skin=(.05, .035, .025) if not pose else (.05, .035, .025), carry=carry)
def marcus(x, y, rot, walk=None, pose=None, carry=None, z=0): return figure((x, y, z), rot, 1.83, pose or ('walk' if walk is not None else 'stand'), coat=None if pose == 'sit' else (.035, .04, .05), top=(.06, .08, .12), legs=(.05, .05, .06), hair=(.35, .34, .33), phase=walk or 0, carry=carry, build=1.12)
def daniel_(x, y, rot, walk=None, pose=None, carry=None, z=0): return figure((x, y, z), rot, 1.8, pose or ('walk' if walk is not None else 'stand'), top=(.2, .26, .32), legs=(.05, .05, .07), hair=(.07, .045, .03), phase=walk or 0, carry=carry, build=.95)
def ray(x, y, rot, walk=None, pose=None, carry=None, z=0): return figure((x, y, z), rot, 1.73, pose or ('walk' if walk is not None else 'stand'), top=(.75, .28, .03), legs=(.06, .06, .05), hair=(.3, .28, .26), phase=walk or 0, carry=carry, build=1.22)
def cop(x, y, rot, walk=None, z=0): o = figure((x, y, z), rot, 1.8, 'walk' if walk is not None else 'stand', top=(.02, .025, .05), legs=(.02, .025, .05), hair=(.02, .02, .04), phase=walk or 0, build=1.1); cyl(.14, .09, (x, y, z + 1.83), mat((.015, .02, .045), .6)); return o
def bottle(M): o = load('wine_bottles_01', (0, 0, 0), 0, 1, only='wine_bottles_01_bordeaux'); [setattr(q, 'matrix_world', M @ Matrix.Translation((.03, 0, -.12)) @ q.matrix_world) for q in o]
def folder(M): q = box((.05, .34, .26), (0, 0, 0), mat((.62, .46, .25), .8)); q.matrix_world = M
def bag(M): q = box((.14, .3, .34), (0, 0, 0), mat((.75, .75, .72), .5, alpha=.95), bevel=.04); q.matrix_world = M @ Matrix.Translation((0, 0, -.2))
def caps_animal(x, y, rot, col, k=1.0, phase=0, tail=True, tip=(.8, .8, .78)):
    M = Matrix.Translation((x, y, 0)) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Scale(k, 4); m = mat(col, .9); dk = mat(tuple(c * .25 for c in col), .9); sw = math.sin(phase * 6.283)
    def b(p, s, mm=m, ry=0): q = ball(1, (0, 0, 0), mm); q.matrix_world = M @ Matrix.Translation(p) @ Matrix.Rotation(R(ry), 4, 'Y') @ Matrix.Diagonal((*s, 1))
    b((0, 0, .36), (.3, .1, .11)); b((.3, 0, .46), (.14, .075, .09), m, -35); b((.42, 0, .55), (.1, .07, .07)); b((.52, 0, .53), (.07, .03, .028), dk); b((-.45, 0, .33), (.26, .065, .065), m, 12); tail and b((-.68, 0, .29), (.08, .05, .05), mat(tip, .9))
    for yy in (-.045, .045): b((.4, yy, .64), (.02, .025, .05), dk)
    for xx, s in ((.2, 1), (-.2, -1)):
        for yy, t in ((-.06, 1), (.06, -1)): b((xx + .09 * sw * s * t, yy, .17), (.03, .028, .18), dk, 22 * sw * s * t)

# ---- doorbell: house door (0,-.06), path straight down to the pavement at y=-7.5, drive at x=6.9, lane y=-12.7…-9.8
def doorbell(seg):
    dawn = seg in ('a7', 'a8'); K = ext_set(not dawn, wins=(1.5, 0, 0, .0) if seg in ('a2', 'a3', 'a5') else (1.3, 0, 0, 0) if seg in ('a1', 'a4', 'a6') else (0, 0, 0, 0))
    if dawn: hdri('cloudy_vondelpark', .2, 150, (.62, .78, 1.15))
    camera((1.9, -19.6, 1.6), (2.0, -4, 1.85), 28); DP = [(6.9, -3.3, 90)]
    def dooropen(who=None, glow=1):
        for o in K['door']: o.hide_render = True
        plane(.95, 2.1, (0, .02, 1.2), mat((1, .72, .42), .8, emit=2.2 * glow), (90, 0, 0)); point((0, -.35, 1.5), 26 * glow, (1, .74, .45))
        if who: who()
    def f(i):
        for o in K['door']: o.hide_render = False
        if seg == 'a1': x = -9 + 2.5 * i; figure((x, -14.9 + 0, 0), 0, 1.68, 'walk', coat=(.05, .07, .1), hair=(.5, .5, .48), phase=i * .37); caps_animal(x + 1.3, -14.7, 0, (.35, .26, .16), .85, i * .45, tip=(.35, .26, .16))
        elif seg == 'a2':
            p = at({0: (17, -10.0, 180), 1: (11, -10.0, 180), 3: (1.0, -9.9, 180), 4: (-2.9, -9.75, 180), 99: (-2.9, -9.75, 180)}, i); hatch(*p, lights=i < 5); i < 5 and beams(*p)
            if i >= 5 and i < 14: q = at({5: (-2.7, -8.55, 90), 7: (-.1, -7.6, 20), 8: (0, -6.6, 90), 12: (0, -1.3, 90), 13: (0, -1.2, 90)}, i); marcus(*q, walk=i * .4 if i not in (5, 12, 13) else None, carry=bottle, z=.03 if i < 12 else .15)
            if i in (13, 14): dooropen(lambda: daniel_(.12, -.45, -90, z=.15) if i == 13 else None)
        elif seg == 'a3':
            p = (-2.9, -9.75, 180) if i < 10 else (-6.5 - 6 * (i - 10), -10, 180); hatch(*p, lights=i >= 9); i >= 9 and beams(*p)
            if i <= 5: dooropen(lambda: daniel_(.05, [-.45, -.5, -.72, -.75, -.72, -.4][i], -90, z=.15, pose='reach' if i in (2, 3, 4) else None))
            if i < 9: q = at({0: (.05, -1.1, 90), 4: (.05, -1.02, 90), 5: (0, -1.7, -90), 7: (-.3, -7.2, -95), 8: (-3.0, -8.5, 190)}, i); marcus(*q, walk=i * .4 if i > 4 else None, pose='reach' if i in (2, 3, 4) else None, z=.15 if i < 5 else .03)
        elif seg == 'a4': caps_animal(6.5 - 1.5 * i, -9.2 - .5 * math.sin(i), 188 - 8 * (i % 3), (.5, .17, .04), 1.15, i * .31)
        elif seg == 'a5':
            p = at({0: (-24, -12.8, 0), 2: (-12, -12.7, 0), 4: (1.5, -12.5, 0), 5: (5.6, -11.1, 42), 6: (6.9, -6.5, 86), 7: (6.9, -3.3, 90)}, i); i > 0 and volvo(*p, lights=i < 8, braking=i in (5, 6, 7)); 0 < i < 8 and beams(*p); i == 1 and None
            if i >= 7 and i < 15: q = at({7: (5.55, -3.2, 180), 8: (5.5, -4.0, -100), 10: (4.2, -7.6, 190), 11: (1.5, -7.6, 180), 12: (0, -6.2, 90), 14: (0, -1.4, 90)}, i); jo(*q, walk=i * .4 if i not in (7, 14) else None, z=.03 if i < 14 else .15)
            if i == 14: dooropen(glow=.7)
            if i == 15: pass
        elif seg == 'a6':
            p = at({9: (6.9, -3.3, 90), 11: (6.9, -8.2, 88), 12: (7.6, -11.0, 128), 13: (4.0, -10.4, 178), 14: (-7, -10.1, 180), 15: (-26, -10, 180)}, i); volvo(*p, lights=i > 7, braking=i in (8, 9, 10)) if i < 15 else None; 7 < i < 15 and beams(*p)
            if 1 <= i < 8: q = at({1: (0, -1.3, -90), 4: (0, -6.4, -90), 5: (1.4, -7.6, 0), 6: (4.0, -7.5, 10), 7: (5.5, -3.9, 70)}, i); jo(*q, walk=i * .4, z=.03 if i > 1 else .15)
        elif seg == 'a7':
            p = at({0: (-22, -12.8, 0), 2: (1.5, -12.5, 0), 3: (5.6, -11.1, 42), 4: (6.9, -6.5, 86), 5: (6.9, -3.3, 90)}, i); volvo(*p, lights=i < 6, braking=i in (3, 4, 5)); i < 6 and beams(*p, 60)
            if 6 <= i < 11: q = at({6: (5.5, -3.9, -100), 7: (4.2, -7.5, 190), 8: (.6, -7.5, 175), 9: (0, -5, 90), 10: (0, -1.3, 90)}, i); figure((q[0], q[1], .03), q[2], 1.63, 'walk', top=(.16, .1, .14), legs=(.04, .05, .09), hair=(.16, .08, .04), phase=i * .4, longhair=True)
        elif seg == 'a8':
            volvo(6.9, -3.3, 90, False); p = at({0: (22, -10, 180), 3: (9, -10, 180), 5: (-1.6, -9.8, 180)}, i)
            if i >= 2:
                car((p[0], p[1], 0), p[2], (.75, .76, .78), 'saloon', lights=True, plate='HCP 012'); M = Matrix.Translation((p[0], p[1], 0)) @ Matrix.Rotation(R(p[2]), 4, 'Z')
                for s in (-1, 1): q = box((1.9, .012, .3), (0, 0, 0), mat((.02, .035, .12), .4)); q.matrix_world = M @ Matrix.Translation((-.1, s * .915, .68)); t = text('POLICE', .24, (0, 0, 0), mat((.95, .95, .95), .4, emit=.3)); t.matrix_world = M @ Matrix.Translation((-.1, s * .925, .68)) @ Matrix.Rotation(R(0 if s < 0 else 180), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X')
                for s, c in ((-.3, (1, .03, .02)), (.3, (.03, .1, 1))): on = (i % 2 == 0) == (s > 0); q = box((.16, .5, .12), (0, 0, 0), mat(c, .2, emit=40 if on else 1)); q.matrix_world = M @ Matrix.Translation((-.35, s, 1.52)); on and point(tuple(M @ Vector((-.35, s, 1.8))), 190, c)
                if i >= 7:
                    for k in (0, 1): q = at({7: (-1.2 + k, -8.3, 60), 8: (.1, -7.2 - .7 * k, 90), 11: (0, -2.0 - 1.0 * k, 90)}, i); cop(q[0] + .25 * k, q[1], q[2], i * .4 + .5 * k)
    return f, (1.7 if not dawn else .9), .75

def lobby(seg):
    reset(50); W, D, H = 5.0, 6.5, 3.0; gy = mat((.5, .5, .48), .8); room(W, D, H, tex('factory_brick', 1.7, tint=(.9, .88, .84)), tex('granite_tile', 1.6, tint=(.9, .9, .88)), back=[(1.7, 3.3, 0, 2.4)], trim=mat((.08, .09, .09), .5)); dk = mat((.05, .06, .06), .4, .5)
    for x in (1.7, 2.5, 3.3): box((.07, .12, 2.4), (x, D, 1.2), dk)
    box((1.7, .12, .08), (2.5, D, 2.4), dk); dr = [box((.72, .02, 2.25), (x, D + .02, 1.18), glass((.95, 1, 1))) for x in (2.1, 2.9)]; e = {'e1': 1.3, 'e2': .75, 'e3': .25}[seg]; hdri('autumn_road', .05); backdrop('bg_canary_wharf_240', 'back', D, W, z=1.9, e=e, size=(9, 5), off=5, at=2.5); plane(8, 5, (2.5, D + 2.6, -.01), tex('concrete_pavement', 1.6, tint=(.6, .6, .6))); area((2.5, D + 1.2, 2.3), (2.5, 3, 0), 1.6, 40 * e, (.8, .88, 1))
    box((.12, 1.6, 1.1), (.07, 4.0, 1.5), dk, bevel=.01); [box((.02, .36, .2), (.14, 3.42 + .39 * (i % 4), 1.15 + .24 * (i // 4)), mat((.55, .55, .52), .35, .8), bevel=.004) for i in range(16)]; load('potted_plant_01', (.5, 5.8, 0), 0, 1.2); box((1.3, .5, .42), (4.6, 4.4, .21), tex('dark_wood', 1), (0, 0, 90)); box((1.6, 1.0, .015), (2.5, D - .7, .008), mat((.06, .06, .06), .95)); text('MERCER HALE', .2, (4.94, 4.3, 1.9), dk, (90, 0, -90), depth=.01)
    for y in (2, 4.6): box((1.2, .22, .04), (2.5, y, H - .03), mat((1, .97, .92), .5, emit=12)); area((2.5, y, H - .08), (2.5, y, 0), .9, 110, (1, .95, .88))
    camera((4.55, .5, 2.65), (1.9, 5.2, .75), 22)
    def f(i):
        if seg == 'e1':
            p = (2.3 + .1 * math.sin(i), 6.2 - .85 * i, -92); figure((p[0], p[1], 0), p[2], 1.72, 'walk', top=(.6, .62, .1), legs=(.05, .05, .07), phase=i * .38, carry=lambda M: (lambda q: setattr(q, 'matrix_world', M))(box((.25, .3, .2), (0, 0, 0), mat((.5, .36, .2), .85))))
        elif seg == 'e2':
            if 1 <= i <= 10: figure((2.9 - .06 * i, .6 + .62 * i, 0), 92, 1.78, 'walk', coat=(.05, .09, .07), legs=(.03, .03, .05), hair=(.16, .08, .04), skin=(.6, .42, .33), phase=i * .38, longhair=True, carry=bag)
            if i == 11: figure((2.5, 7.3, 0), 60, 1.78, 'walk', coat=(.05, .09, .07), legs=(.03, .03, .05), hair=(.16, .08, .04), phase=.3, longhair=True)
        else: figure((2.8 - .04 * i, .8 + .68 * i, 0), 92, 1.8, 'walk', coat=(.06, .07, .1), legs=(.05, .05, .07), hair=(.07, .045, .03), skin=(.6, .42, .33), phase=i * .38, carry=folder, build=.95)
    return f, .1, .6

def forecourt(seg):
    reset(51); K = fore_set(True); camera((-5.0, -.55, 3.05), (1.3, -7.6, .55), 21); V = lambda x, y, r, l=True, b=False: volvo(x, y, r, l, b)
    def van(x, l=False, b=False): v = car((x, -8.15, 0), 0, (.8, .8, .78), 'van', plate='DUN 208', lights=l, braking=b); t = text('DUNMORE & SON', .3, (0, 0, 0), mat((.08, .14, .3), .5)); t.matrix_world = Matrix.Translation((x - .75, -8.15 + 1.005, 1.45)) @ Matrix.Rotation(R(180), 4, 'Z') @ Matrix.Rotation(R(90), 4, 'X'); l and beams(x, -8.15, 0)
    def f(i):
        if seg == 'b1':
            if 2 <= i <= 6: p = (-20 + 7 * i - 1, -13.0 if 0 else -15.8, 0); V(*p); beams(*p)
        elif seg == 'b2':
            if i >= 1: x = at({1: (-16, 0, 0), 2: (-10.5, 0, 0), 4: (-3.0, 0, 0)}, i)[0]; van(x, l=i < 6, b=i in (3, 4))
            if i >= 6: q = at({6: (-3.1, -6.95, 60), 9: (.9, -2.2, 62)}, i); ray(q[0], q[1], q[2], walk=i * .4)
        elif seg == 'b3':
            if i <= 8: x = -3.0 if i < 5 else -3.0 + 6.5 * (i - 4) * .55; (i < 5 and van(-3.0, l=i >= 3)) or None
            if 5 <= i <= 8: pass
            if i in (1, 2): q = at({1: (-.9, -4.5, 240), 2: (-2.3, -6.6, 235)}, i); ray(q[0], q[1], q[2], walk=i * .4)
            if i >= 5 and i <= 8: x = [-3, -3, -3, -3][i - 5] ; car((-3.0 - 0, -8.15, 0), 0, (.8, .8, .78), 'van', plate='DUN 208', lights=True) if i == 5 else None; i > 5 and car((-3.0 + (i - 5) * 2.0, -8.15 - 1.4 * (i - 5), 0), -32, (.8, .8, .78), 'van', plate='DUN 208', lights=True)
            if i >= 2:
                p = at({2: (12.5, -14.2, 180), 3: (9.5, -12.3, 150), 4: (7.0, -10.6, 160), 5: (6.6, -8.5, 180), 8: (6.6, -8.5, 180), 9: (4.2, -8.15, 180), 10: (2.9, -8.1, 180)}, i); V(*p, i < 11, i in (8, 9, 10)); i < 11 and beams(*p)
            if i >= 11: q = at({11: (3.0, -6.95, 180), 13: (1.35, -6.9, 90)}, i); jo(q[0], q[1], q[2], walk=.2 if i == 12 else None, pose='reach' if i == 13 else None)
        else:
            x = 2.9 if i < 13 else 2.9 - (i - 12) * 2.4; y = -8.1 if i < 13 else -8.1 - .9 * (i - 12); r = 180 if i < 13 else 200; V(x, y, r, i >= 12); i >= 12 and beams(x, y, r)
            if i <= 10: q = at({0: (1.5, -1.6, -62), 2: (3.55, -5.3, -62), 7: (3.55, -5.45, -75), 8: (3.5, -5.45, -75), 10: (3.5, -6.95, 250)}, i); jo(q[0], q[1], q[2], walk=i * .4 if i in (0, 1, 2, 9, 10) else None, pose='reach' if 3 <= i <= 8 else None)
            if 3 <= i <= 5: [(lambda b_: setattr(b_, 'rotation_euler', (.4, .2, 1.2)))(box((.09, .2, .03), (3.72 + .06 * s, -5.98, 1.28 - .03 * s), mat((.12, .05, .02), .6), bevel=.01)) for s in (0, 1)]
            if 6 <= i <= 8: box((.075, .15, .011), (3.72, -5.97, 1.3), mat((.01, .01, .012), .1, emit=0, coat=1), (30, 0, 10), bevel=.003)
    return f, .25, .8

def shopcam(seg):
    reset(52); K = shop_set(True); camera((1.55, .55, 2.5), (3.0, 4.6, .95), 22); cash = figure
    def dev_(): figure((.05, 2.3, 0), 0, 1.72, 'stand', top=(.03, .2, .14), hair=(.02, .018, .015), skin=(.36, .2, .12))
    def f(i):
        if seg == 'c1':
            if 1 <= i <= 9: q = at({1: (3.55, 4.75, -90), 3: (3.3, 3.3, -120), 5: (4.6, 2.6, -20), 6: (4.5, 2.5, 170), 8: (1.5, 2.7, 180), 9: (1.4, 2.7, 180)}, i); ray(q[0], q[1], q[2], walk=i * .4 if i not in (6, 9) else None, carry=None if i < 7 else (lambda M: (lambda c: setattr(c, 'matrix_world', M @ Matrix.Translation((.04, 0, .05))))(cyl(.035, .13, (0, 0, 0), mat((.7, .1, .05), .2)))))
        else:
            if i <= 8:
                q = at({1: (3.6, 5.5, -90), 2: (3.6, 4.8, -95), 4: (3.74, 4.68, -92), 5: (3.74, 4.66, -88), 7: (3.7, 4.62, -130), 8: (3.3, 3.7, -140)}, i); i >= 1 and jo(q[0], q[1], q[2], walk=i * .4 if i not in (4, 5, 6) else None)
            else:
                q = at({9: (1.9, 2.95, 190), 10: (1.45, 2.8, 185), 13: (1.42, 2.8, 183)}, i); jo(q[0], q[1], q[2], walk=.3 if i == 9 else None, pose='reach' if i >= 10 else None)
                [box((.24, .32, .12), (.86, 2.35, 1.05 + .0 * k), mat((.25, .45, .75), .8), bevel=.02) for k in range(1)]; i >= 11 and [box((.15, .065, .002), (.9 + .012 * k, 2.72 + .01 * k, .996 + .002 * k), mat((.3, .42, .28), .8), (0, 0, 20 * k - 20)) for k in range(4)]
    return f, .05, .75

def bridgecam(seg):
    reset(53); K = bridge_set(True); camera((-2.9, -6.4, 4.5), (.55, 6.5, .2), 36); spot((-2.9, -2, 6.2), (0, 7, 0), 900, 130, (1, .72, .42), .8, .2); spot((-3.2, 22, 6.2), (0, 16, 0), 700, 130, (1, .72, .42), .8, .2)
    def f(i):
        if seg == 'd1':
            if 1 <= i <= 8: y = [0, 44, 30, 19, 11.5, 7.6, 4.9, 2.7, .9][i]; volvo(-1.5, y, -90); beams(-1.5, y, -90, 120 if i < 4 else 30)
        elif seg == 'd2':
            if 1 <= i <= 6:
                y = -9 + 8 * i; M = Matrix.Translation((1.5, y, 0)); wh = mat((.7, .7, .68), .5); [box(s, (1.5, y + dy, z), m, bevel=.04) for s, dy, z, m in (((2.4, 7.5, 2.7), 0, 2.3, mat((.1, .22, .16), .5)), ((2.3, 2.0, 2.4), 5.0, 1.7, wh), ((2.2, 9.5, .3), .6, .75, MT()))]; [cyl(.5, .35, (1.5 + sx * 1.0, y + yy, .5), mat((.02, .02, .02), .8), (0, 90, 0)) for sx in (-1, 1) for yy in (-2.8, -1.6, 5)]; [box((.3, .05, .15), (1.5 + sx * .9, y - 3.78, .95), mat((.9, .02, .01), .3, emit=8)) for sx in (-1, 1)]; text('BARLOW HAULAGE', .32, (1.5, y - 3.77, 2.7), mat((.8, .78, .7), .5)); beams(1.5, y + 4, 90)
        else:
            y = at({1: (-3, 0, 0), 2: (3, 0, 0), 3: (7, 0, 0), 4: (8.3, 0, 0), 16: (8.3, 0, 0), 17: (16, 0, 0), 18: (30, 0, 0), 19: (48, 0, 0)}, i)[0]
            if i >= 1: volvo(1.55, y, 90, True, braking=3 <= i <= 16); beams(1.55, y, 90)
            if 5 <= i <= 15:
                q = at({5: (.35, 8.6, -120), 7: (.5, 5.2, -60), 8: (2.3, 5.4, 10), 9: (2.95, 6.3, 20), 12: (2.95, 6.3, 20), 13: (2.4, 5.5, 200), 15: (.35, 8.2, 80)}, i); th = i in (9, 10); jo(q[0], q[1], q[2], walk=i * .4 if not 9 <= i <= 12 else None, pose='throw' if th else None)
                if i <= 9: z = 1.15 if i < 9 else 1.62; d = .34 if i < 9 else .55; a = R(q[2]); whale((q[0] + d * math.cos(a), q[1] + d * math.sin(a), z - .05), q[2] + 90, .95)
                elif i == 10: whale((4.6, 6.9, .75), 40, .95)
    return f, .3, .7
def whale(loc, rot=0, s=1.0, m=None):
    """The Halden Prize: a bronze whale, breaching, on an oval base 24 by 11 cm."""
    br = m or mat((.24, .125, .05), .28, 1, bump=.15); M = Matrix.Translation(loc) @ Matrix.Rotation(R(rot), 4, 'Z') @ Matrix.Scale(s, 4); o = []
    def put(q, T): q.matrix_world = M @ T; o.append(q); return q
    put(cyl(1, .022, (0, 0, 0), br, seg=64), Matrix.Translation((0, 0, .011)) @ Matrix.Diagonal((.12, .055, 1, 1))); bm = bmesh.new(); N = 30; rings = []
    def rad(f): return .007 + .043 * math.sin(min(1, f / .62) * math.pi / 2) ** 1.5 if f < .62 else max(.002, .05 * math.sqrt(max(0, 1 - ((f - .62) / .385) ** 2.6)))
    def mid(f): return -.098 + .205 * f, .068 + .062 * (1 - min(1, f / .42)) ** 2 + .05 * max(0, f - .42) ** 1.35
    for i in range(N + 1):
        f = i / N; f = f if f < .9 else .9 + .1 * math.sin((f - .9) * 10 * math.pi / 2); x, z = mid(f); r = rad(f); rings.append([bm.verts.new((x, .86 * r * math.cos(a), z + r * math.sin(a) * (1 if math.sin(a) > 0 else .9))) for a in [2 * math.pi * k / 24 for k in range(24)]])
    for a, b in zip(rings, rings[1:]): [bm.faces.new((a[k], a[(k + 1) % 24], b[(k + 1) % 24], b[k])) for k in range(24)]
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1]); me = bpy.data.meshes.new('whale'); bm.to_mesh(me); bm.free(); [setattr(p, 'use_smooth', True) for p in me.polygons]; w = kit._add(me, 'whale', br); w.modifiers.new('s', 'SUBSURF').render_levels = 1; put(w, Matrix())
    for sg in (-1, 1): put(ball(1, (0, 0, 0), br), Matrix.Translation((-.108, sg * .026, .137)) @ Matrix.Rotation(R(sg * 26), 4, 'Z') @ Matrix.Rotation(R(28), 4, 'Y') @ Matrix.Diagonal((.018, .034, .004, 1))); put(ball(1, (0, 0, 0), br), Matrix.Translation((.022, sg * .052, .055)) @ Matrix.Rotation(R(sg * -34), 4, 'X') @ Matrix.Rotation(R(-28), 4, 'Y') @ Matrix.Diagonal((.036, .016, .004, 1)))
    put(cyl(.014, .05, (0, 0, 0), br, r2=.011), Matrix.Translation((.01, 0, .035))); return o

def barcam(seg):
    K = bar_set(); wall(8, 3, (0, 0, 0), tex('dark_wood', 2, tint=(.55, .42, .34)), 0); [setattr(o, 'hide_render', True) for o in K['bcam']]; camera((2.9, 5.55, 2.55), (.9, 3.1, .55), 17); brandt = lambda *a, **k: figure((a[0], a[1], 0), a[2], 1.68, k.get('pose', 'stand'), top=(.3, .04, .06), legs=(.03, .03, .04), hair=(.75, .74, .7), skin=(.62, .45, .37), phase=k.get('phase', 0)); [point(p, 14, (1, .72, .45), .25) for p in ((1.3, 3.9, 2.5), (1.0, 2.0, 2.5), (3.6, 2.8, 2.5))]
    def extras(i): figure((3.55, 2.55, 0), 190 + 6 * (i % 2), 1.7, 'sit', top=(.1, .14, .1), legs=(.05, .05, .06)); figure((1.75, 2.85, 0), 10, 1.74, 'sit', top=(.15, .12, .1), legs=(.05, .05, .06), hair=(.02, .02, .02))
    def f(i):
        extras(i)
        if seg == 'f1':
            brandt(.28, 4.55, 0, pose='sit')
            if i >= 2: q = at({2: (.55, 1.75, 20), 4: (1.5, 2.1, 60), 7: (1.6, 4.3, 100), 8: (1.45, 4.9, 170), 9: (1.15, 5.55, -90)}, i); marcus(q[0], q[1], q[2], walk=i * .4 if i < 9 else None, pose='sit' if i == 9 else None)
        elif seg == 'f2':
            brandt(.28, 4.55, 8 * (i % 2), pose='sit'); marcus(1.1, 5.55, -95 + 9 * (i % 3), pose='sit'); wineglass((.62, 4.8, .76), .4); wineglass((.95, 5.05, .76), .25 if i < 4 else .2)
        else:
            if i <= 7: a = at({0: (1.5, 4.7, -90), 3: (1.45, 2.9, -100), 6: (.55, 1.75, 190), 7: (.35, 1.7, 180)}, i); marcus(a[0], a[1], a[2], walk=i * .4)
            if i <= 8: b = at({0: (.95, 4.0, -80), 2: (1.0, 3.2, -90), 5: (.8, 1.9, 200), 8: (.3, 1.7, 180)}, i); (figure((b[0], b[1], 0), b[2], 1.68, 'walk', coat=(.28, .04, .06), hair=(.75, .74, .7), phase=i * .4) if i < 7 else None)
    return f, 1.1, .7

CAMS = dict(doorbell=doorbell, lobby=lobby, forecourt=forecourt, shopcam=shopcam, bridgecam=bridgecam, barcam=barcam)
SIZE = {'bridgecam': (1200, 675)}
N = dict(a1=8, a2=16, a3=12, a4=8, a5=16, a6=16, a7=12, a8=12, e1=8, e2=12, e3=10, b1=8, b2=10, b3=14, b4=16, c1=10, c2=14, d1=10, d2=8, d3=20, f1=10, f2=8, f3=10)
if __name__ == '__main__':
    cam, seg = sys.argv[1].split(':'); fr = [int(x) for x in sys.argv[2:]] or range(N[seg])
    if cam == 'doorbell': reset(54 + ord(seg[1]))
    f, ex, sat = CAMS[cam](seg); keep = set(bpy.data.objects); w, h = SIZE.get(cam, (800, 450)); bpy.context.scene.render.use_persistent_data = False
    for i in fr:
        f(i); render(f'cctv/{cam}_{seg}_{i:02d}', w, h, samples=16, exposure=ex, spots=False)
        for o in set(bpy.data.objects) - keep: bpy.data.objects.remove(o, do_unlink=True)
