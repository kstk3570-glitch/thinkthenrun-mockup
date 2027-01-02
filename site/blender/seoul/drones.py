"""서울 하늘에 나타나는 드론 다섯 종류와 대장. 모두 새로 만든 모양이다.
움직이는 부품은 따로 내보내고, 움직임은 src/seoul/drones.ts가 계산한다. 앞은 +Y."""
import math
import bmesh
import bpy
from mathutils import Vector
from kit import ball, box, cyl, loft, mirror, obj, place, skin, tube

TAU = math.tau


def _ring(rows, material, close=True):
    bm = bmesh.new()
    skin(bm, [[bm.verts.new(p) for p in r] for r in rows], close)
    return obj(bm, material)


def lathe(rows, C, seg=28):
    """(반지름, 높이, 색) 목록을 돌려 만든 몸체. 색이 바뀌는 곳에서 조각을 나눈다."""
    out = []
    for (r0, z0, c), (r1, z1, _) in zip(rows, rows[1:]):
        bm = bmesh.new()
        a = [[bm.verts.new((r * math.cos(TAU * i / seg), r * math.sin(TAU * i / seg), z)) for i in range(seg)] for r, z in ((r0, z0), (r1, z1))]
        for i in range(seg): bm.faces.new((a[0][i], a[0][(i + 1) % seg], a[1][(i + 1) % seg], a[1][i]))
        out.append(obj(bm, C(*c) if isinstance(c, tuple) else C(c)))
    return out


def sheet(outline, thick, material):
    """위에서 본 윤곽 [(x, 앞 y, 뒤 y, z)]을 얇은 날개로 만든다."""
    return _ring([[(x, a, z), (x, (a * 2 + b) / 3, z + thick), (x, b, z), (x, (a * 2 + b) / 3, z - thick * .6)] for x, a, b, z in outline], material)


def hoop(r, w, h, material, seg=40, axis='Z'):
    rows = []
    for i in range(seg + 1):
        a = TAU * i / seg; c, s = math.cos(a), math.sin(a)
        rows.append([((r + dx) * c, (r + dx) * s, z) for dx, z in ((-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2))])
    o = _ring(rows, material, False)
    if axis == 'X': place(o, rot=(0, math.pi / 2, 0))
    return o


def eye(C, loc, r, color='#ff4a2e'):
    x, y, z = loc
    return [ball(r, loc, C('#11141d'), (1, .7, 1), 18), ball(r * .66, (x, y + r * .38, z), C(color, 1), (1, .6, 1), 16), ball(r * .26, (x, y + r * .68, z + r * .12), C('#fff4d8', 1), (1, .5, 1), 10)]


def build(C, finish):
    out = []
    add = lambda name, parts, origin=(0, 0, 0), smooth=40: out.append(finish(parts, name, smooth, origin))
    # 1. 팽이: 줄무늬 몸이 돌고 바깥 칼날 고리가 거꾸로 돈다.
    body = lathe([(.05, -3.0, '#d9dde2'), (.35, -2.3, '#d9dde2'), (1.0, -1.5, '#e8442f'), (1.75, -.55, '#fff3da'), (2.1, .1, '#2557a7'), (1.9, .65, '#ffc21a'), (1.15, 1.15, '#e8442f'), (.5, 1.35, '#2b3040'), (.42, 2.1, '#2b3040'), (.02, 2.25, '#2b3040')], C)
    for i in range(3):
        a = TAU * i / 3; body += eye(C, (0, 0, 0), .5); [place(o, (0, 1.75, .1)) or place(o, rot=(0, 0, a)) for o in body[-3:]]
    add('topBody', body)
    blade = [hoop(3.1, .28, .34, C('#3a4256'))]
    for i in range(8):
        a = TAU * i / 8; b = sheet([(0, .55, -.35, 0), (.7, .35, -.5, .06), (1.35, -.1, -.62, .1)], .1, C('#ffc21a' if i % 2 else '#eef1f4')); place(b, (3.1, 0, 0)); place(b, rot=(0, 0, a)); blade.append(b)
    for i in range(4): blade.append(place(box((1.1, .16, .12), (2.5, 0, 0), C('#3a4256')), rot=(0, 0, TAU * i / 4)))
    add('topRing', blade)
    # 2. 가오리: 넓은 날개를 물결치며 미끄러진다.
    b = [loft([(3.3, 0, 0, .25, .08), (2.5, 0, .05, 1.0, .34), (1.0, 0, .12, 1.45, .62), (-.8, 0, .1, 1.2, .55), (-2.4, 0, .02, .5, .28), (-3.0, 0, 0, .2, .12)], C('#2b6f8f'), 20), loft([(2.2, 0, -.2, .7, .2), (.6, 0, -.3, 1.1, .36), (-1.4, 0, -.22, .7, .26)], C('#dff0ef'), 16)]
    for s in (-1, 1):
        b += eye(C, (s * .85, 2.2, .3), .3, '#ffd23c') + [tube([(s * .5, 3.0, 0), (s * .8, 3.7, -.05), (s * .55, 4.2, -.1)], [.2, .15, .05], C('#1f4f6a'), 8), cyl(.34, 1.2, (s * .62, -2.3, .25), C('#39404f'), axis='Y', seg=14, bevel=.05), cyl(.25, .1, (s * .62, -2.92, .25), C('#5fe3ff', 1), axis='Y', seg=14)]
    for i in range(5): b.append(ball(.13, (0, 1.6 - i * .75, .72 - abs(i - 1) * .06), C('#8ff0ff', 1), (1, 1.4, .5), 8))
    add('rayBody', b)
    wing = lambda: [sheet([(.9, 2.1, -1.9, .1), (2.1, 1.75, -1.9, .12), (3.4, .9, -1.75, .06), (4.6, -.25, -1.75, -.02), (5.5, -1.45, -1.95, -.08)], .2, C('#2b6f8f')), sheet([(2.9, 1.25, .75, .2), (3.9, .5, .05, .15), (5.0, -.6, -.95, .05)], .1, C('#8ff0ff', .8)), sheet([(1.2, -1.5, -2.1, .08), (3.0, -1.5, -2.1, .05), (4.6, -1.6, -2.05, -.03)], .1, C('#184259'))]
    add('rayWingR', wing(), (1.0, 0, .1)); right = wing(); add('rayWingL', [mirror(o) for o in right], (-1.0, 0, .1)); [bpy.data.objects.remove(o) for o in right]
    add('rayTail', [tube([(0, -2.9, 0), (0, -4.6, .06), (0, -6.4, 0), (0, -7.6, .05)], [.16, .11, .07, .03], C('#1f4f6a'), 8), sheet([(-.5, -7.0, -7.9, .05), (0, -6.8, -8.5, .05), (.5, -7.0, -7.9, .05)], .06, C('#8ff0ff', .8))], (0, -2.9, 0))
    # 3. 해파리: 갓을 오므렸다 펴며 떠다니고 아래로 팔을 늘어뜨린다.
    rows = [(2.9 * math.cos(t) if t < 1.5 else .02, 2.5 * math.sin(t), ('#b77bd8', .25) if i % 2 else ('#efd9ff', .35)) for i, t in enumerate([0, .25, .5, .75, 1.0, 1.25, 1.55])]
    bell = lathe(rows, C, 32) + [hoop(2.85, .5, .35, C('#6d3f93'))]
    for i in range(12): a = TAU * i / 12; bell.append(ball(.24, (2.95 * math.cos(a), 2.95 * math.sin(a), -.1), C('#ff8bd0', 1), seg=10))
    add('jellyBell', bell)
    add('jellyCore', [ball(1.15, (0, 0, .2), C('#3a2456'), seg=20), hoop(1.2, .2, .22, C('#ff8bd0', 1)), cyl(.7, .8, (0, 0, -.75), C('#4b4f63'), r2=1.0, seg=16)] + [o for a in (0, math.pi) for o in [place(e, rot=(0, 0, a)) for e in eye(C, (0, 1.0, .2), .45, '#ff8bd0')]])
    add('jellyArm', [tube([(0, 0, 0), (.1, .12, -1.3), (-.06, .16, -2.7), (.08, 0, -4.0), (0, -.1, -5.0)], [.2, .17, .14, .1, .06], C('#8e5cb8'), 8)] + [ball(.24, (0, -.1, -5.1), C('#ff8bd0', 1), seg=10)])
    # 4. 잠자리: 네 날개가 떨리고, 멈췄다가 쏜살같이 옮겨 간다.
    b = [ball(.95, (0, 1.0, 0), C('#2f8a57'), (1, 1.25, .95), 20), loft([(.4, 0, 0, .6, .55), (-.4, 0, .08, .45, .42), (-.7, 0, .08, .3, .3)], C('#236b44'), 16)]
    for i in range(7): b.append(cyl(.34 - i * .024, .66, (0, -1.0 - i * .68, .1 + .018 * i * i), C('#37a568' if i % 2 else '#1d3d33'), axis='Y', seg=14, bevel=.05))
    b += [tube([(0, -5.5, .8), (.3, -6.1, 1.05)], [.14, .03], C('#ffc21a'), 6), tube([(0, -5.5, .8), (-.3, -6.1, 1.05)], [.14, .03], C('#ffc21a'), 6)]
    for s in (-1, 1):
        b += [ball(.72, (s * .62, 2.0, .28), C('#d83a2b', .7), (1, 1, 1.05), 18), ball(.2, (s * .85, 2.5, .6), C('#ffffff', .6), seg=8)]
        b += [tube([(s * .4, .6, -.7), (s * .9, 1.1, -1.2), (s * .6, 1.9, -1.25)], [.11, .09, .05], C('#1d3d33'), 6)]
    b += [cyl(.2, 1.5, (0, 2.1, -.72), C('#39404f'), axis='Y', seg=12, bevel=.03), cyl(.13, .1, (0, 2.9, -.72), C('#ffb347', 1), axis='Y', seg=10)]
    add('flyBody', b)
    add('flyWing', [sheet([(0, .22, -.18, 0), (1.4, .42, -.45, .04), (3.2, .48, -.62, .06), (4.6, .2, -.45, .05), (5.0, -.05, -.2, .04)], .03, C('#cfeee4', .35)), tube([(0, .2, .02), (2.4, .47, .07), (4.9, -.02, .06)], [.09, .06, .03], C('#1d3d33'), 6), box((.7, .3, .07), (4.0, .22, .07), C('#d83a2b', .5))])
    # 5. 마디벌레: 머리를 따라 마디가 줄지어 구불거린다.
    h = [loft([(2.1, 0, 0, .5, .4, 3), (1.3, 0, .05, 1.2, .95, 3), (-.2, 0, .05, 1.35, 1.1, 3), (-1.2, 0, 0, .9, .8, 3)], C('#e2702a'), 20), box((1.3, 1.5, .25), (0, .2, 1.1), C('#2b3040'), .08)]
    for s in (-1, 1):
        h += eye(C, (s * .75, 1.5, .55), .36, '#7dff6a') + [tube([(s * .8, 1.6, -.4), (s * 1.35, 2.7, -.45), (s * .75, 3.6, -.35), (s * .2, 3.8, -.3)], [.26, .22, .14, .03], C('#eef1f4'), 8), tube([(s * .4, .8, 1.1), (s * .9, .5, 2.1), (s * 1.3, -.3, 2.6)], [.08, .06, .03], C('#2b3040'), 6), ball(.16, (s * 1.3, -.3, 2.6), C('#7dff6a', 1), seg=8)]
    add('wormHead', h)
    s_ = [loft([(1.0, 0, 0, .7, .6, 3), (.55, 0, 0, 1.15, .98, 3), (-.55, 0, 0, 1.15, .98, 3), (-1.0, 0, 0, .7, .6, 3)], C('#e2702a'), 18), cyl(1.22, .3, (0, 0, 0), C('#2b3040'), axis='Y', seg=20, bevel=.05), ball(.3, (0, 0, 1.02), C('#7dff6a', 1), (1, 1, .6), 10)]
    for s in (-1, 1): s_ += [tube([(s * 1.0, 0, 0), (s * 1.9, 0, .15)], .12, C('#2b3040'), 6), hoop(.72, .12, .22, C('#eef1f4'), 20)]; place(s_[-1], (s * 2.5, 0, .2)); s_ += [cyl(.6, .05, (s * 2.5, 0, .2), C('#9fb0bb', .15), seg=14)]
    add('wormSeg', s_)
    # 6. 대장: 도는 고리 두 개와 네 호위가 지키는 둥근 요새
    core = [ball(5.2, (0, 0, 0), C('#39405a'), seg=32)]
    for lat in (-.9, -.3, .3, .9):
        n = 10 if abs(lat) < .5 else 7
        for i in range(n):
            a = TAU * (i + (.5 if lat in (-.3, .9) else 0)) / n
            d = Vector((math.cos(a) * math.cos(lat), math.sin(a) * math.cos(lat), math.sin(lat)))
            if d.y > .8: continue
            p = cyl(1.15, .5, (0, 0, 5.15), C('#c8372f' if (i + int(lat * 10)) % 3 else '#ffc21a'), seg=6, bevel=.1); p.data.transform(Vector((0, 0, 1)).rotation_difference(d).to_matrix().to_4x4()); core.append(p)
    core += [cyl(2.7, .8, (0, 4.6, 0), C('#eef1f4'), axis='Y', seg=32, bevel=.15)] + eye(C, (0, 4.7, 0), 2.1, '#ff4a2e')
    for s in (-1, 1): core += [tube([(s * 1.6, 1.0, 4.8), (s * 2.6, .4, 7.0), (s * 2.2, -1.4, 8.6)], [.5, .38, .06], C('#eef1f4'), 10)]
    add('bossCore', core)
    for name, r, c1, c2 in (('bossRingA', 7.4, '#eef1f4', '#ff8a3c'), ('bossRingB', 8.9, '#39405a', '#ffd23c')):
        p = [hoop(r, .7, .9, C(c1), 64)]
        for i in range(12): a = TAU * i / 12; p.append(place(box((.5, 1.3, 1.1), (r, 0, 0), C(c2, 1), .1), rot=(0, 0, a)))
        for i in range(4): a = TAU * (i + .5) / 4; f = sheet([(0, .9, -.9, 0), (1.5, .3, -1.1, 0), (2.4, -.7, -1.2, 0)], .22, C(c1)); place(f, (r, 0, 0)); place(f, rot=(0, 0, a)); p.append(f)
        add(name, p)
    pod = lathe([(.05, -2.0, '#eef1f4'), (1.0, -1.2, '#c8372f'), (1.5, 0, '#eef1f4'), (1.0, 1.2, '#39405a'), (.05, 2.0, '#39405a')], C, 20) + [hoop(1.9, .3, .3, C('#ffc21a', .7), 28)]
    for i in range(3): e = eye(C, (0, 1.3, 0), .5, '#5fe3ff'); [place(o, rot=(0, 0, TAU * i / 3)) for o in e]; pod += e
    add('bossPod', pod)
    return out

