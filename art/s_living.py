from kit import *
import kit
K = {}
def build(night=False, body=True):
    reset(3)
    W, D, H = 6.4, 5.2, 2.7
    wallm = tex('painted_plaster_wall', 2.2, tint=(.50, .56, .55)); trim = mat((.72, .71, .67), .45)
    plane(W, D, (W / 2, D / 2, 0), tex('herringbone_parquet', 1.6, tint=(.62, .5, .42)), name='floor')
    plane(W, D, (W / 2, D / 2, H), mat((.75, .74, .71), .9), (180, 0, 0))
    wall(W, H, (0, D, 0), wallm, 0, skirting=trim)
    wall(D, H, (0, 0, 0), wallm, 90, [(1.3, 3.5, .75, 2.3)], skirting=trim)
    wall(D, H, (W, D, 0), wallm, -90, [(.5, 1.45, 0, 2.1)], skirting=trim)
    window(2.2, 1.55, (0, 2.4, .75), 90, bars=(2, 0))
    cm = tex('rough_linen', .5, tint=(.36, .4, .42))
    curtain(.55, 2.35, (.16, 1.05, .05), cm, (0, 0, 90), 5); curtain(.55, 2.35, (.16, 3.75, .05), cm, (0, 0, 90), 5)
    cyl(.014, 3.4, (.16, 2.4, 2.42), mat((.05, .05, .05), .4, .8), (90, 0, 0))
    # built-in shelves + fireplace wall at the back
    wood = tex('walnut_veneer', 1.0, tint=(.62, .5, .42))
    fx = 3.1; br = mat((.78, .77, .73), .5)
    box((1.55, .28, 1.18), (fx, D - .14, .59), br, bevel=.006); box((1.75, .36, .055), (fx, D - .18, 1.2), br, bevel=.01)
    box((.78, .03, .72), (fx, D - .285, .42), mat((.015, .014, .013), .9)); box((1.5, .45, .05), (fx, D - .36, .025), tex('slate_floor', 1.2))
    for i in range(3): cyl(.045, .42, (fx - .12 + .12 * i, D - .34, .12 + .05 * (i % 2)), mat((.06, .04, .03), .95), (0, 90, 12 * i))
    for side, x0 in (('L', 0.25), ('R', 4.15)):
        x1 = x0 + 1.95
        for x in (x0, x1): box((.03, .32, 2.35), (x, D - .16, 1.175), wood)
        for z in (.45, .85, 1.25, 1.65, 2.05, 2.35): box((1.95, .32, .03), ((x0 + x1) / 2, D - .16, z), wood)
        box((1.95, .3, .42), ((x0 + x1) / 2, D - .15, .22), wood, bevel=.004)
        for z in (.865, 1.265, 1.665, 2.065):
            if side == 'L' or z != 1.265: books(x0 + .05 + random.random() * .3, x1 - .1 - random.random() * .5, D - .17, z, hmax=.27)
            else: K['books'] = books(x0 + .05, x0 + .62, D - .17, z)
    gap = box((.5, .3, .36), (5.3, D - .17, 1.46), None); gap.hide_render = True; spotit('shelf', gap); K['gap'] = gap
    dust = mat((.36, .33, .29), .95); oval = mat((.15, .09, .055), .35)
    box((1.9, .285, .0008), ((4.15 + 6.1) / 2, D - .16, 1.2656), dust); cyl(1, .0008, (5.36, D - .17, 1.2664), oval).scale = (.15, .07, 1)
    K['award'] = frame(.16, .2, (4.98, D - .2, 1.385), -8, img='assets/gen/ph_award.png', matw=.012); K['family'] = frame(.2, .15, (5.85, D - .2, 1.36), 10, img='assets/gen/ph_family.png', matw=.012)
    load('potted_plant_04', (.55, D - .17, 2.06)); load('ceramic_vase_02', (1.9, D - .17, .865))
    load('mantel_clock_01', (fx - .5, D - .2, 1.228)); load('ceramic_vase_03', (fx + .62, D - .19, 1.228), scale=.8)
    spotit('mantel', frame(.15, .2, (fx + .28, D - .17, 1.345), 6, img='assets/gen/ph_wedding.png', matw=.01))
    spotit('print', frame(1.0, .72, (fx, D - .02, 1.95), 0, img='assets/gen/plan_centre.png', matw=.06))
    # furniture
    rug = box((2.9, 2.1, .018), (3.0, 2.75, .009), tex('wool_boucle', .5, tint=(.55, .52, .47)), bevel=.008)
    sofa = load('sofa_03', (2.55, 1.35, 0), 180, tint=(.55, .62, .66)); spotit('sofa', sofa)
    load('throw_pillows_01', (1.6, 1.4, .5), 180, .8)
    ac = load('modern_arm_chair_01', (4.95, 2.1, 0), -62); spotit('chair', ac)
    tbl = box((1.25, .62, .035), (2.85, 2.55, .40), tex('walnut_veneer', .8, tint=(.55, .42, .34)), bevel=.006)
    for x in (2.3, 3.4):
        for y in (2.31, 2.79): cyl(.014, .385, (x, y, .192), mat((.02, .02, .02), .4, .8))
    z = .418; lit = load('wine_bottles_01', (2.72, 2.68, z), 30, only='wine_bottles_01_bordeaux')
    a = wineglass((3.12, 2.45, z), .32); b = wineglass((2.5, 2.38, z), .5, crystal=True, h=.2, r=.039)
    spotit('table', [*lit, *a, *b, tbl]); K.update(lit=lit, a=a, b=b)
    cork = mat((.16, .13, .1), .8); K['coast'] = [cyl(.048, .005, (2.3 + .002 * i, 2.66 - .002 * i, z + .003 + i * .0055), cork) for i in range(3)]; cyl(.048, .003, (3.12, 2.45, z + .0005), cork)
    K['mag'] = [box((.21, .28, .012), (2.98, 2.7, z + .006), mat((.5, .48, .42), .7), (0, 0, 14)), frame(.19, .26, (2.985, 2.7, z + .016), 8, img='assets/gen/plan_centre.png', matw=.012, tilt=0, fm=mat((.1, .14, .18), .6))[0]]
    # floor lamp, still on
    lx, ly = 1.15, 4.45
    cyl(.14, .02, (lx, ly, .01), mat((.05, .05, .05), .4, .8)); cyl(.012, 1.5, (lx, ly, .75), mat((.05, .05, .05), .4, .8))
    sh = cyl(.2, .28, (lx, ly, 1.6), mat((.95, .78, .52), .9, emit=2.2), r2=.15); spotit('lamp', sh)
    point((lx, ly, 1.42), 38, (1, .68, .36), .12); point((lx, ly, 1.8), 26, (1, .68, .36), .12)
    if body:
        q = (3.75, 3.65); forms = [
            ball(.13, (q[0] - .82, q[1] + .12, .12), None), ball(.26, (q[0] - .42, q[1] + .04, .1), None, (1.25, .85, .62)), ball(.2, (q[0] + .05, q[1], .09), None, (1.2, .85, .65)),
            cyl(.085, .95, (q[0] + .55, q[1] + .12, .08), None, (0, 90, 8)), cyl(.085, .9, (q[0] + .5, q[1] - .14, .08), None, (0, 90, -14)), cyl(.05, .6, (q[0] - .55, q[1] - .4, .05), None, (0, 90, 60))]
        sh = sheet_over(forms, (2.35, 1.35), (q[0] - .02, q[1], 0), rot=4)
        for f in forms: f.hide_render = True
        spotit('body', sh)
        bl = ball(.17, (q[0] - 1.06, q[1] + .3, .0015), mat((.09, .004, .004), .18, coat=.5), (1.15, .75, .01)); spotit('blood', bl)
        for i in range(16): ball(random.uniform(.004, .012), (q[0] - 1.1 - random.random() * .5, q[1] + .3 + random.uniform(-.1, .6), .001), mat((.09, .004, .004), .2), (1, 1.5, .1))
        marker(1, (2.45, 3.72, 0), 10, 1.2); marker(2, (2.15, 2.28, z), 20, .8); marker(3, (4.75, 3.1, 0), -14, 1.2)
    # door to the hall
    box((.05, .9, 2.06), (W + .32, D - .9 - .08 + .1, 1.03), mat((.7, .69, .65), .5), (0, 0, -68), bevel=.004)
    plane(3, 3, (W + 1.2, D - 1, 0), tex('wood_floor', 1.5), name='hallfloor'); box((.1, 4, 2.7), (W + 2, D - 1, 1.35), wallm)
    point((W + .9, D - 1, 2.3), 20, (1, .82, .6), .2)
    if night: plane(6, 9, (-2.2, 2.4, 1.5), mat((.006, .008, .014), 1), (0, 90, 0))
    else: backdrop('bg_cloudy_vondelpark_0', 'left', D, W, e=1.5, size=(11, 6.2))
    if night: area((-.5, 2.4, 1.7), (3, 2.6, .6), 2, 10, (.45, .6, 1), 1.5); world((.01, .013, .02), 1)
    else: area((-.35, 2.4, 1.7), (3.2, 2.8, .4), 2.1, 190, (.72, .84, 1), 1.5); area((3.4, .2, 2.5), (3.2, 3, .4), 2.5, 28, (.8, .88, 1))
def living(): build(); camera((4.45, .32, 1.62), (2.95, 3.5, .78), 21); render('mercer_living')
def table():
    build(); kit._spots.clear(); spotit('bottle', K['lit']); spotit('glassA', K['a']); spotit('glassB', K['b']); spotit('coasters', K['coast']); spotit('mag', K['mag'])
    area((3.9, 3.2, 1.6), (2.8, 2.5, .4), .5, 9, (1, .8, .55)); camera((2.68, 3.78, .98), (2.72, 2.5, .5), 48, 6.3, (2.8, 2.5, .5)); render('mercer_table')
def shelf():
    build(); kit._spots.clear(); spotit('gap', K['gap']); spotit('award', K['award']); spotit('family', K['family']); spotit('books', K['books'])
    area((4.4, 3.2, 2.2), (5.2, 5.1, 1.4), .6, 26, (1, .84, .64)); camera((5.2, 3.72, 1.62), (5.14, 5.1, 1.42), 34, 6.3, (5.2, 5, 1.4)); render('mercer_shelf')
def night_living(): build(True, False); camera((4.45, .32, 1.62), (2.95, 3.5, .78), 21); render('night_living', spots=False)
def night_table(): build(True, False); area((3.2, 3.4, 1.5), (2.6, 2.4, .5), .4, 16, (1, .74, .44)); camera((2.55, 3.3, .8), (2.6, 2.4, .5), 60, 2.8, (2.5, 2.38, .52)); render('night_table', spots=False)
S = dict(living=living, table=table, shelf=shelf, night_living=night_living, night_table=night_table)
if __name__ == '__main__':
    for a in sys.argv[1:]: S[a]()
