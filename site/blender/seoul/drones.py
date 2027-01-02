"""서울 하늘에 나타나는 드론 아홉 종류와 모함, 호위. 실제 드론의 짜임을 따르되 특정 제품을 본뜨지 않은 모양이다.
프로펠러는 prop2, prop3 두 가지를 나눠 쓰고, 다는 자리와 움직임은 src/seoul/drones.ts가 정한다. 앞은 +Y."""
import math
import bmesh
import bpy
from mathutils import Vector
from kit import ball, box, cyl, flat, loft, mirror, obj, place, skin, tube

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


DARK, CARBON, STEEL, WHITE = '#2b3040', '#1c2029', '#8d97a5', '#eef1f4'


def motor(C, x, y, z, r=.34, cap='#ffc21a'):
    """프로펠러가 얹히는 모터. 프로펠러는 z + .42에 단다."""
    return [cyl(r, .46, (x, y, z), C(CARBON), seg=14, bevel=.05), cyl(r * 1.04, .1, (x, y, z + .12), C(STEEL), seg=14), cyl(r * .45, .2, (x, y, z + .32), C(cap), seg=10)]


def lamp(C, x, y, z, color, r=.13):
    return ball(r, (x, y, z), C(color, 1), seg=8)


def lens(C, x, y, z, r=.4, color='#57c7ff'):
    """앞을 보는 카메라"""
    return [cyl(r, r * .9, (x, y, z), C(CARBON), axis='Y', seg=18, bevel=.04), cyl(r * .78, r * .2, (x, y + r * .5, z), C(STEEL), axis='Y', seg=18), ball(r * .62, (x, y + r * .45, z), C('#0c1018'), (1, .55, 1), 14), ball(r * .2, (x + r * .15, y + r * .76, z + r * .18), C(color, 1), seg=8)]


def legs(C, w, l, z0, z1, color=DARK, r=.1):
    """썰매 모양 착륙 다리"""
    out = []
    for s in (-1, 1):
        out.append(tube([(s * w, l, z1 + .2), (s * w, l * .8, z1), (s * w, -l * .8, z1), (s * w, -l, z1 + .1)], r, C(color), 8))
        out += [tube([(s * w * .55, y, z0), (s * w, y, z1)], r * .85, C(color), 8) for y in (-l * .5, l * .5)]
    return out


def prop(C, blades, color):
    """반지름 1인 프로펠러"""
    out = [cyl(.1, .14, (0, 0, 0), C(CARBON), seg=10), ball(.09, (0, 0, .07), C(STEEL), (1, 1, .8), 8)]
    for i in range(blades):
        b = sheet([(.06, .05, -.05, .0), (.28, .11, -.1, .02), (.62, .1, -.08, .015), (.9, .06, -.05, .0)], .018, C(color))
        t = sheet([(.9, .06, -.05, .0), (1.0, .03, -.03, .0)], .016, C('#ff7a2e'))
        for o in (b, t): place(o, rot=(.14, 0, 0)); place(o, rot=(0, 0, TAU * i / blades)); out.append(o)
    return out


def build(C, finish):
    out = []
    add = lambda name, parts, origin=(0, 0, 0), smooth=40: out.append(finish(flat(parts), name, smooth, origin))
    add('prop2', prop(C, 2, CARBON))
    add('prop3', prop(C, 3, '#3a4256'))

    # 1. 레이싱 드론: 탄소판 뼈대가 드러난 납작한 X자 기체
    b = [box((1.5, 3.3, .16), (0, 0, 0), C(CARBON), .04), box((1.2, 2.7, .12), (0, .1, .75), C(CARBON), .04), box((1.0, 1.9, .55), (0, -.3, 1.12), C('#e8442f'), .12), box((1.06, .3, .6), (0, -.3, 1.12), C('#fff3da'), .03)]
    b += [loft([(1.9, 0, .5, .3, .2, 3), (1.3, 0, .5, .62, .36, 3), (.4, 0, .62, .62, .3, 3)], C('#ffc21a'), 14)] + lens(C, 0, 1.95, .5, .36)
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = sx * 2.35, sy * 2.1
            b += [tube([(sx * .5, sy * .7, 0), (x, y, 0)], .2, C(CARBON), 6), tube([(sx * .9, sy * 1.0, .17), (sx * 1.9, sy * 1.74, .17)], .07, C('#ffc21a'), 6), cyl(.07, .7, (sx * .45, sy * 1.05, .38), C('#e8442f'), seg=8), lamp(C, x, y - sy * .1, -.28, '#ff4a2e' if sy < 0 else '#6dff8a', .17)] + motor(C, x, y, .25, .38, '#e8442f')
        b.append(tube([(sx * .25, -1.5, .5), (sx * .7, -2.5, 1.7)], [.07, .05], C(DARK), 6))
        b.append(lamp(C, sx * .7, -2.5, 1.75, '#ff4a2e', .14))
    add('quadBody', b)

    # 2. 날개형 드론: 꼬리 없는 삼각 날개와 뒤쪽 프로펠러
    b = [loft([(3.4, 0, .05, .12, .1), (2.7, 0, .1, .55, .42), (1.0, 0, .16, .85, .66), (-1.0, 0, .14, .75, .58), (-2.3, 0, .1, .42, .36)], C(WHITE), 20), loft([(2.3, 0, .46, .2, .12), (1.4, 0, .62, .48, .3), (.2, 0, .7, .4, .2)], C('#1b2a44'), 14), ball(.42, (0, 1.9, -.42), C(CARBON), seg=16), ball(.2, (0, 2.2, -.5), C('#57c7ff', 1), seg=8), cyl(.36, .5, (0, -2.5, .1), C(CARBON), axis='Y', seg=14, bevel=.05)]
    half = [sheet([(.5, 1.7, -2.0, .08), (2.4, .3, -2.1, .12), (4.6, -1.3, -2.5, .2)], .2, C(WHITE)), sheet([(4.6, -1.3, -2.5, .2), (5.5, -1.95, -2.75, .26)], .15, C('#ff6a1f')), sheet([(1.2, -1.75, -2.3, .12), (4.2, -2.15, -2.62, .2)], .1, C('#5b6676')), sheet([(1.3, .75, .25, .3), (3.9, -1.1, -1.5, .33)], .03, C('#ff6a1f'))]
    f = _ring([[(5.5, -1.95, .2), (5.58, -2.3, .2), (5.5, -2.85, .2), (5.42, -2.3, .2)], [(5.8, -2.5, 1.7), (5.84, -2.7, 1.7), (5.8, -3.1, 1.7), (5.76, -2.7, 1.7)]], C('#ff6a1f'))
    b += half + [f] + [mirror(o) for o in half + [f]] + [lamp(C, 5.5, -1.8, .28, '#6dff8a', .16), lamp(C, -5.5, -1.8, .28, '#ff4a2e', .16)]
    add('wingBody', b)

    # 3. 방제 드론: 물통을 안고 노즐로 뿌리는 여섯 날개 기체
    b = lathe([(.02, .95, '#ffc21a'), (.9, .85, '#ffc21a'), (1.25, .45, '#2f8a57'), (1.3, .05, '#2f8a57'), (.9, -.2, DARK), (.02, -.25, DARK)], C, 24)
    b += [loft([(1.35, 0, -1.1, .75, .6, 4), (.9, 0, -1.1, 1.15, .85, 4), (-.9, 0, -1.1, 1.15, .85, 4), (-1.35, 0, -1.1, .75, .6, 4)], C('#dff0ef'), 20), box((2.4, .2, 1.8), (0, .45, -1.1), C('#2f8a57'), .05), box((2.4, .2, 1.8), (0, -.45, -1.1), C('#2f8a57'), .05), cyl(.3, .25, (0, -1.0, -.2), C('#ffc21a'), seg=14)] + lens(C, 0, 1.45, .2, .3)
    for i in range(6):
        a = TAU * (i + .5) / 6; c, n = math.cos(a), math.sin(a); x, y = 3.7 * c, 3.7 * n
        b += [tube([(c, n, .25), (x, y, .3)], .14, C(CARBON), 8), cyl(.2, .5, (1.7 * c, 1.7 * n, .28), C('#ffc21a'), seg=10)] + motor(C, x, y, .5, .36, '#2f8a57') + [lamp(C, x, y, .15, '#ff4a2e' if n < 0 else '#6dff8a', .15)]
    for s in (-1, 1): b += [tube([(s * .9, -.2, -1.5), (s * 3.3, -.2, -1.6)], .07, C(STEEL), 6)] + [cyl(.13, .4, (s * x, -.2, -1.8), C('#57c7ff', .7), r2=.05, seg=8) for x in (1.7, 2.5, 3.2)]
    b += legs(C, 1.7, 1.6, -.6, -2.5, DARK, .11)
    add('sprayBody', b)

    # 4. 촬영 드론: 접이식 팔과 짐벌 카메라
    b = [loft([(2.2, 0, .1, .45, .22, 3), (1.6, 0, .15, .8, .48, 3), (-.6, 0, .18, .9, .55, 3), (-1.9, 0, .1, .6, .36, 3)], C('#dfe4ea'), 20), loft([(1.1, 0, .6, .45, .1, 3), (-.2, 0, .68, .62, .14, 3), (-1.5, 0, .52, .4, .1, 3)], C('#178f8f'), 16), box((.9, .1, .1), (0, -1.9, .15), C('#ff4a2e', 1), .02)]
    for s in (-1, 1):
        b += [tube([(s * .6, 1.2, .1), (s * 1.3, 1.7, .22), (s * 2.9, 2.3, .3)], [.24, .2, .17], C('#c6ced7'), 10), tube([(s * .6, -1.2, .05), (s * 1.3, -1.5, .05), (s * 2.8, -2.2, .05)], [.24, .2, .17], C('#c6ced7'), 10), cyl(.3, .5, (s * .75, 1.3, .1), C('#178f8f'), seg=14), cyl(.3, .5, (s * .75, -1.25, .05), C('#178f8f'), seg=14)]
        b += motor(C, s * 2.9, 2.3, .55, .32, '#178f8f') + motor(C, s * 2.8, -2.2, .3, .32, '#178f8f') + [lamp(C, s * 2.9, 2.55, .25, '#6dff8a', .15), lamp(C, s * 2.8, -2.45, 0, '#ff4a2e', .15), ball(.2, (s * .32, 2.15, .2), C('#0c1018'), (1, .5, .8), 10), tube([(s * 2.9, 2.3, .2), (s * 2.9, 2.35, -.9)], .09, C('#c6ced7'), 6)]
    b += [tube([(-.55, 1.9, -.25), (-.75, 2.0, -.8), (-.55, 2.1, -1.1)], .09, C(STEEL), 8), box((.95, .85, .8), (0, 2.2, -.95), C(DARK), .15)] + lens(C, 0, 2.75, -.95, .42, '#ff8ad0')
    add('camBody', b)

    # 5. 행렬 드론: 앞장서는 기체 뒤로 작은 기체가 줄지어 난다.
    def carrier(k, lead):
        p = [loft([(1.5 * k, 0, 0, .4 * k, .3 * k, 3), (.8 * k, 0, 0, .95 * k, .6 * k, 3), (-.8 * k, 0, 0, .95 * k, .6 * k, 3), (-1.4 * k, 0, 0, .5 * k, .35 * k, 3)], C('#e2702a' if lead else WHITE), 16), box((1.95 * k, .5 * k, .2 * k), (0, 0, .55 * k), C('#e2702a' if not lead else DARK), .04), ball(.24 * k, (0, 0, .7 * k), C('#ffd23c', 1), (1, 1, .7), 10)]
        for sx in (-1, 1):
            for sy in (-1, 1): p += [tube([(sx * .7 * k, sy * .5 * k, .1), (sx * 1.75 * k, sy * 1.45 * k, .2)], .13 * k, C(DARK), 6)] + motor(C, sx * 1.75 * k, sy * 1.45 * k, .3, .26 * k, '#e2702a')
        return p
    b = carrier(1.5, True) + lens(C, 0, 2.2, .1, .5, '#ffd23c')
    for s in (-1, 1): b += [cyl(.24, .3, (s * .85, 1.75, .1), C('#fff4d8', 1), axis='Y', seg=12), tube([(s * .4, -1.2, .8), (s * .9, -1.7, 2.0)], [.07, .04], C(DARK), 6), lamp(C, s * .9, -1.7, 2.05, '#ff4a2e', .15)]
    add('trainHead', b)
    add('trainCar', carrier(1.0, False) + [box((1.1, 1.3, .8), (0, 0, -.85), C('#e2702a'), .08), box((1.14, .2, .84), (0, 0, -.85), C(WHITE), .02)])

    # 6. 헬기형 드론: 큰 날개 하나와 꼬리 프로펠러
    b = [loft([(3.0, 0, -.25, .2, .18), (2.5, 0, -.15, .75, .62), (1.2, 0, 0, 1.05, .98), (-.4, 0, .1, .95, .9), (-1.6, 0, .3, .45, .45), (-5.2, 0, .6, .17, .17)], C('#c8372f'), 20), loft([(2.78, 0, .0, .45, .3), (2.1, 0, .25, .82, .62), (1.1, 0, .5, .85, .6)], C('#16202e'), 16), loft([(.9, 0, 1.0, .35, .22, 3), (-.2, 0, 1.15, .5, .35, 3), (-1.5, 0, .9, .3, .2, 3)], C(WHITE), 14), cyl(.13, 1.1, (0, .1, 1.7), C(STEEL), seg=10), cyl(.3, .22, (0, .1, 2.1), C(CARBON), seg=12)]
    b += [_ring([[(0, -4.5, .6), (.08, -4.9, .6), (0, -5.5, .6), (-.08, -4.9, .6)], [(0, -5.4, 2.1), (.06, -5.6, 2.1), (0, -6.1, 2.1), (-.06, -5.6, 2.1)]], C(WHITE)), sheet([(-1.2, -3.9, -4.5, .55), (0, -3.7, -4.5, .55), (1.2, -3.9, -4.5, .55)], .06, C(WHITE)), cyl(.12, .5, (.25, -5.3, .9), C(STEEL), axis='X', seg=10), lamp(C, 0, -6.0, 2.15, '#ff4a2e', .15)]
    for s in (-1, 1): b += [cyl(.3, 1.9, (s * 1.35, .7, -.5), C(DARK), axis='Y', seg=14, bevel=.05), cyl(.17, .1, (s * 1.35, 1.68, -.5), C('#ffb347', 1), axis='Y', seg=10), box((.7, .5, .12), (s * 1.0, .5, -.35), C('#8d2a24'), .03)]
    b += legs(C, 1.25, 1.9, -.8, -1.9, DARK, .09)
    add('heliBody', b)

    # 7. 택배 드론: 위아래로 겹친 프로펠러 여덟 개로 상자를 나른다.
    b = [box((2.6, 2.6, .7), (0, 0, .5), C('#3a5fc8'), .2), box((1.7, 1.7, .4), (0, 0, 1.0), C(WHITE), .12), cyl(.35, .2, (0, 0, 1.28), C(DARK), seg=16), ball(.2, (0, 0, 1.45), C('#ffd23c', 1), seg=8), box((2.9, 2.9, 2.3), (0, 0, -1.25), C('#c79a63'), .06), box((.5, 2.94, 2.34), (0, 0, -1.25), C('#e9d3a4'), .02), box((2.96, .22, 2.36), (0, .75, -1.25), C('#3a5fc8'), .02), box((2.96, .22, 2.36), (0, -.75, -1.25), C('#3a5fc8'), .02), box((.9, .05, .7), (-.75, 1.47, -1.6), C(WHITE), .01)] + lens(C, 0, 1.5, .5, .32)
    for sx in (-1, 1):
        for sy in (-1, 1):
            x, y = sx * 3.1, sy * 3.1
            b += [box((.34, 3.0, .3), (0, 0, 0), C(WHITE), .06)]; place(b[-1], (0, 2.7, .5)); place(b[-1], rot=(0, 0, math.atan2(-x, y)))
            b += motor(C, x, y, .85, .4, '#3a5fc8') + [cyl(.4, .46, (x, y, .15), C(CARBON), seg=14, bevel=.05), lamp(C, x + sx * .35, y + sy * .35, .5, '#ff4a2e' if sy < 0 else '#6dff8a', .17)]
            b += [tube([(sx * 1.25, sy * 1.25, .2), (sx * 1.95, sy * 1.95, -2.9)], .11, C(DARK), 8), ball(.2, (sx * 1.95, sy * 1.95, -2.9), C(DARK), seg=8)]
    add('cargoBody', b)

    # 8. 기둥 드론: 세로로 선 몸통에 거꾸로 도는 두 날개
    b = lathe([(.02, 3.1, WHITE), (.45, 2.95, WHITE), (.6, 2.5, CARBON), (.6, 1.3, '#7a4fc0'), (.85, .9, '#7a4fc0'), (.95, .2, ('#57c7ff', .9)), (.95, -.1, '#7a4fc0'), (.9, -1.4, WHITE), (.7, -2.1, DARK), (.35, -2.5, DARK), (.02, -2.55, DARK)], C, 24)
    b += lens(C, 0, .85, -.7, .42) + [cyl(.68, .16, (0, 0, 2.2), C(STEEL), seg=18), cyl(.68, .16, (0, 0, 1.5), C(STEEL), seg=18)]
    for i in range(4):
        a = TAU * (i + .5) / 4; c, n = math.cos(a), math.sin(a)
        b += [tube([(.7 * c, .7 * n, -1.5), (1.7 * c, 1.7 * n, -2.6), (1.8 * c, 1.8 * n, -3.3)], [.12, .1, .08], C('#7a4fc0'), 8), ball(.17, (1.8 * c, 1.8 * n, -3.3), C(DARK), seg=8), lamp(C, 1.72 * c, 1.72 * n, -2.5, '#ff8ad0', .15)]
    add('coaxBody', b)

    # 9. 틸트로터 드론: 날개 끝 프로펠러를 세웠다 눕혔다 한다.
    b = [loft([(3.6, 0, -.1, .15, .12), (3.0, 0, -.02, .55, .45), (1.4, 0, .05, .8, .72), (-1.2, 0, .1, .72, .64), (-3.6, 0, .35, .25, .25)], C('#26406e'), 20), loft([(3.1, 0, .2, .3, .2), (2.4, 0, .42, .5, .36), (1.4, 0, .6, .45, .3)], C('#0f1826'), 14), box((1.64, .5, .5), (0, .2, .1), C('#ffc21a'), .1), ball(.4, (0, 2.3, -.65), C(CARBON), seg=14), ball(.18, (0, 2.6, -.72), C('#57c7ff', 1), seg=8)]
    half = [sheet([(.4, .95, -.75, .72), (2.4, .85, -.65, .78), (3.9, .7, -.55, .85)], .2, C(WHITE)), sheet([(1.0, -.5, -.85, .74), (3.6, -.4, -.7, .84)], .09, C('#ffc21a')), _ring([[(.1, -2.7, .4), (.2, -3.1, .36), (.1, -3.8, .4), (0, -3.1, .46)], [(1.6, -3.3, 1.8), (1.66, -3.6, 1.76), (1.6, -4.1, 1.8), (1.54, -3.6, 1.84)]], C('#ffc21a'))]
    b += half + [mirror(o) for o in half] + [lamp(C, 1.6, -3.7, 1.9, '#6dff8a', .14), lamp(C, -1.6, -3.7, 1.9, '#ff4a2e', .14)]
    add('tiltBody', b)
    add('tiltPod', [loft([(.9, 0, 0, .3, .3), (.3, 0, 0, .46, .46), (-.8, 0, 0, .42, .42), (-1.5, 0, 0, .16, .16)], C('#26406e'), 16), cyl(.2, .3, (0, 1.0, 0), C(STEEL), axis='Y', seg=12), cyl(.47, .16, (0, 0, 0), C('#ffc21a'), axis='Y', seg=16)])

    # 10. 모함: 여섯 덕트가 떠받치는 거대한 기체. 배 밑에서 레이싱 드론을 내보낸다.
    b = lathe([(.02, 2.5, DARK), (2.2, 2.4, DARK), (3.4, 1.7, '#39405a'), (4.9, .7, '#39405a'), (5.1, -.1, '#c8372f'), (4.7, -.9, '#39405a'), (3.2, -1.9, DARK), (.02, -2.1, DARK)], C, 12)
    for i in range(6):
        a = TAU * (i + .5) / 6; c, n = math.cos(a), math.sin(a); x, y = 8.9 * c, 8.9 * n
        arm = [box((1.3, 3.4, .8), (0, 0, 0), C('#39405a'), .15), box((.5, 3.5, .84), (0, 0, .05), C('#ffc21a'), .04)]
        for o in arm: place(o, (0, 5.6, 0)); place(o, rot=(0, 0, a - math.pi / 2))
        duct = [hoop(3.25, .5, 1.5, C('#39405a'), 36), hoop(3.3, .5, .3, C('#c8372f'), 36), cyl(.8, 1.0, (0, 0, -.1), C(DARK), seg=16, bevel=.1)] + [box((6.2, .2, .3), (0, 0, -.45), C(STEEL), .03, rot=(0, 0, k * math.pi / 2 + a)) for k in range(2)] + [lamp(C, 3.55 * math.cos(a), 3.55 * math.sin(a), .1, '#ff4a2e' if n < 0 else '#6dff8a', .3)]
        place(duct[1], (0, 0, .7))
        for o in duct: place(o, (x, y, 0))
        b += arm + duct
    for i in range(12): a = TAU * (i + .5) / 12; w = box((.9, .16, .4), (0, 4.45, .95), C('#ffe2a0', 1), .03, rot=(.9, 0, 0)); place(w, rot=(0, 0, a)); b.append(w)
    b += [box((3.0, .5, 1.0), (0, 4.6, -.7), C(DARK), .1), box((2.6, .3, .6), (0, 4.85, -.7), C('#ff6a2e', 1), .05)] + lens(C, 0, 2.9, -2.5, 1.0, '#ff4a2e') + [ball(1.2, (0, 2.2, -2.3), C(DARK), seg=18)]
    for s in (-1, 1): b += [cyl(.3, 2.6, (s * 2.3, 4.4, -1.2), C(CARBON), axis='Y', seg=12, bevel=.04), cyl(.2, .1, (s * 2.3, 5.72, -1.2), C('#ffb347', 1), axis='Y', seg=10), box((1.6, 2.4, 1.0), (s * 1.9, -2.0, -2.3), C('#c8372f'), .1), tube([(s * 1.4, -2.2, 2.2), (s * 1.9, -3.0, 4.6)], [.14, .06], C(STEEL), 6), lamp(C, s * 1.9, -3.0, 4.7, '#ff4a2e', .24)]
    add('bossCore', b)
    add('bossRadar', [cyl(.35, 1.5, (0, 0, 3.0), C(STEEL), seg=12), loft([(.2, 0, 4.2, 2.6, .75, 3), (-.15, 0, 4.2, 2.6, .75, 3)], C(WHITE), 16), box((4.4, .12, .2), (0, .25, 4.2), C('#ffc21a', .6), .02)])

    # 11. 호위: 덕트 하나로 나는 작은 기체
    b = [hoop(2.0, .42, 1.1, C(WHITE), 28), hoop(2.02, .5, .26, C('#c8372f'), 28), cyl(.5, 1.5, (0, 0, -.2), C(DARK), r2=.62, seg=16, bevel=.08), ball(.5, (0, 0, -1.0), C('#c8372f'), seg=14)]
    for i in range(4): a = TAU * (i + .5) / 4; b += [box((1.7, .12, .7), (1.1 * math.cos(a), 1.1 * math.sin(a), -.35), C(STEEL), .02, rot=(0, 0, a)), tube([(1.9 * math.cos(a), 1.9 * math.sin(a), -.5), (2.2 * math.cos(a), 2.2 * math.sin(a), -1.7)], [.12, .08], C(DARK), 6), lamp(C, 2.28 * math.cos(a), 2.28 * math.sin(a), .1, '#57c7ff', .17)]
    add('bossPod', b + lens(C, 0, 2.25, -.1, .36, '#ff4a2e'))
    return out
