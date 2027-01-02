"""서울 하늘 여행에 나오는 모델. 사용: python3 models.py <저장 폴더> [이름,이름] [확인용 그림 폴더]
색은 꼭짓점 색에 담고, 네 번째 값(알파)이 작을수록 밤에 밝게 빛난다."""
import math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
import bpy, bmesh
from mathutils import Vector, Matrix
from kit import reset, obj, place, box, cyl, ball, tube, skin, loft, both, flat, join, cut, mirror, look

OUT = sys.argv[1]
ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 and sys.argv[2] else None
SHOT = sys.argv[3] if len(sys.argv) > 3 else None
TAU = math.tau


def C(hexa, glow=0.0):
    name = f'{hexa}|{glow}'
    return bpy.data.materials.get(name) or bpy.data.materials.new(name)


lin = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4


def finish(parts, name, smooth=35, origin=(0, 0, 0), shade=None, ground=0.0):
    """재질 색을 꼭짓점 색으로 옮기고 한 덩어리로 합친다. shade는 (높이, 어두운 정도): 아래쪽을 어둡게 한다."""
    o = join(parts, name, origin, smooth)
    me = o.data
    cols = []
    for m in me.materials:
        h, g = m.name.split('|')
        cols.append([lin(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)] + [1 - float(g)])
    a = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER')
    me.color_attributes.active_color = a
    for p in me.polygons:
        c = cols[p.material_index]
        for l in p.loop_indices:
            z = me.vertices[me.loops[l].vertex_index].co.z + origin[2] - ground
            k = 1
            if shade: k = 1 - shade[1] * max(0, 1 - z / shade[0])
            if p.normal.z < -.5: k *= .72
            a.data[l].color = (c[0] * k, c[1] * k, c[2] * k, c[3])
    me.materials.clear()
    me.materials.append(C('#ffffff'))
    for p in me.polygons: p.material_index = 0
    return o


def save(name, objects):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb', export_format='GLB', use_selection=True, export_yup=True, export_apply=True, export_vertex_color='ACTIVE', export_texcoords=False, export_animations=False)
    print('SAVED', name, [(o.name, sum(len(p.vertices) - 2 for p in o.data.polygons)) for o in objects])


def ring(points, material, close=True):
    """점 목록의 목록을 이어 면을 만든다."""
    bm = bmesh.new()
    skin(bm, [[bm.verts.new(p) for p in r] for r in points], close)
    return obj(bm, material)


def rect(w, d, n=8):
    """둘레를 도는 점(네 모서리에 점이 오게)"""
    out = []
    for (ax, ay), (bx, by) in zip([(-1, -1), (1, -1), (1, 1), (-1, 1)], [(1, -1), (1, 1), (-1, 1), (-1, -1)]):
        out += [((ax + (bx - ax) * i / n) * w / 2, (ay + (by - ay) * i / n) * d / 2) for i in range(n)]
    return out


# ---------- 기와지붕 ----------
def roof(w, d, z, h, over=2.2, ridge=.62, tile='#454c54', lift=None):
    lift = over * .55 if lift is None else lift
    n = 8
    a, b = rect(w + over * 2, d + over * 2, n), rect(w * ridge, max(.5, d * .05), n)
    rows = []
    for s in range(7):
        t = s / 6
        row = []
        for i, (p, q) in enumerate(zip(a, b)):
            e = abs((i % n) / n - .5) * 2 if i % n else 1
            row.append((p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, z + h * t ** 1.45 + lift * e ** 3 * (1 - t) ** 2))
        rows.append(row)
    parts = [ring(rows, C(tile))]
    low = [[(x, y, c - .05) for x, y, c in rows[0]], [(x * .985, y * .985, c - .55) for x, y, c in rows[0]], [(x * w / (w + over * 2), y * d / (d + over * 2), z - .5) for x, y, c in rows[0]]]
    parts.append(ring(low, C('#2f6f62')))
    parts.append(box((w * ridge + .8, .7, .9), (0, 0, z + h + .2), C('#d9d6cc')))
    for sx in (-1, 1):
        parts.append(box((.9, .9, 1.5), (sx * (w * ridge / 2 + .4), 0, z + h + .6), C('#3a4046')))
        for sy in (-1, 1):
            parts.append(tube([(sx * w * ridge / 2, sy * d * .02, z + h), (sx * (w * .41), sy * d * .28, z + h * .38), (sx * (w / 2 + over), sy * (d / 2 + over), z + lift + .1)], .32, C('#cfccc2'), 5))
    return parts


def hall(w, d, z, h, bays, tiers=2, rows=3, scale=1.0):
    """붉은 기둥과 겹지붕이 있는 전각"""
    p = []
    for t in range(tiers):
        k = 1 - t * .2
        W, D = w * k, d * k
        p.append(box((W - 1, D - 1, h), (0, 0, z + h / 2), C('#b0583f' if t == 0 else '#3f7f70')))
        p.append(box((W - .8, D - .8, h * .34), (0, 0, z + h * .36), C('#e8b46a', .75)))
        for i in range(bays + 1):
            for y in (-D / 2, D / 2): p.append(cyl(.38 * scale, h, (-W / 2 + W * i / bays, y, z + h / 2), C('#8f3326'), seg=6))
        for i in range(1, rows):
            for x in (-W / 2, W / 2): p.append(cyl(.38 * scale, h, (x, -D / 2 + D * i / rows, z + h / 2), C('#8f3326'), seg=6))
        rh = D * (.2 if t < tiers - 1 else .36)
        p += roof(W, D, z + h + .5, rh, over=2.6 * scale, ridge=.8 if t < tiers - 1 else .62)
        z += h + rh * .72 + .3
        h *= .62
    return p


def gate(w, d, base, arches, hw, hd, stone='#b9b09d'):
    p = [box((w, d, base), (0, 0, base / 2), C(stone), taper=.97)]
    for a in range(arches):
        x = (a - (arches - 1) / 2) * (w / (arches + 1.4))
        s = 1.25 if arches == 1 or a == arches // 2 else 1
        for y in (-d / 2, d / 2):
            p.append(box((4.2 * s, .5, 3.4 * s), (x, y, 1.7 * s), C('#3a2a26')))
            p.append(cyl(2.1 * s, .5, (x, y, 3.4 * s), C('#3a2a26'), axis='Y', seg=14))
    p += [box((w * .97, .6, 1.3), (0, s * (d * .485 - .3), base + .65), C('#8d877a')) for s in (-1, 1)]
    return p + hall(hw, hd, base, 4.2, 5, 2, 2, .8)


# ---------- 명소 ----------
def ntower():
    w, g = '#e9e6de', '#8fb7c9'
    p = [cyl(30, 9, (0, 0, 4.5), C('#cfc7b6'), r2=27, seg=28), cyl(20, 7, (0, 0, 12), C('#b9c7cc', .5), seg=24), cyl(23, 1.4, (0, 0, 16), C(w), seg=24)]
    p += [cyl(5.6, 90, (0, 0, 60), C(w), r2=4.2, seg=14)]
    p += [cyl(5, 8, (0, 0, 104), C(w), r2=13, seg=28), cyl(14, 5, (0, 0, 110.5), C(g, .8), seg=28), cyl(15, 1.6, (0, 0, 113.8), C(w), seg=28), cyl(14.5, 5, (0, 0, 117), C(g, .9), seg=28), cyl(15, 1.6, (0, 0, 120.3), C(w), seg=28), cyl(13, 4, (0, 0, 123), C(g, .7), seg=28), cyl(13.5, 5, (0, 0, 127.5), C(w), r2=6, seg=28)]
    p += [cyl(5, 14, (0, 0, 137), C('#d8d4c8'), seg=12), cyl(6.5, 1.2, (0, 0, 144), C('#9aa0a6'), seg=12)]
    z = 144
    for i, (r, l) in enumerate([(3, 16), (2.5, 14), (2, 14), (1.5, 14), (1.1, 12), (.7, 14)]):
        p.append(cyl(r, l, (0, 0, z + l / 2), C('#d8402f' if i % 2 == 0 else '#f4f1ea', .25), seg=8)); z += l
    p.append(ball(1.6, (0, 0, z), C('#ff5040', 1), seg=8))
    return finish(p, 'ntower', shade=(20, .25))


def lotte():
    def section(z, k, rot=0):
        n = 36; out = []
        for i in range(n):
            a = TAU * i / n; c, s = math.cos(a), math.sin(a); p = 2 / 3.6
            out.append((k * math.copysign(abs(c) ** p, c), k * math.copysign(abs(s) ** p, s), z))
        return out
    size = lambda z: 35.5 * (1 - .16 * (z / 500) - .58 * (z / 500) ** 2.6)
    zs = [0, 20, 60, 110, 170, 230, 290, 345, 395, 440, 480, 505]
    p = [ring([section(z, size(z)) for z in zs], C('#a9c3cf'))]
    for z in range(14, 500, 9): p.append(ring([section(z, size(z) + .25), section(z + 2.6, size(z + 2.6) + .25)], C('#6f93a6', .55), False))
    for s in (-1, 1):
        p.append(ring([[(s * (2 + i), y, 490 + 0) for i in (0, k * 1.15)] + [(s * (2 + i), -y, 490) for i in (k * 1.15, 0)] for k, y in [(12, 12)]] + [[(s * 2.4, y, z), (s * (2.4 + k), y * .8, z), (s * (2.4 + k), -y * .8, z), (s * 2.4, -y, z)] for z, k, y in [(520, 9, 11), (540, 5.5, 8), (555, 2, 4)]], C('#c4dbe4', .6)))
        for y in (-1, 1): p.append(tube([(s * size(z) * .99 if s else 0, y * 1.2, z) for z in zs], .9, C('#e9f4f7', .5), 4))
    return finish(p, 'lotte', shade=(80, .25))


def b63():
    p = []
    half = lambda z: 1 - .26 * (1 - min(1, z / 150)) ** 2 * -1
    def sec(z): k = 1 + .34 * max(0, 1 - z / 120) ** 2.2; return [(x * 52 / 2 * (1 + (k - 1) * .5), y * 25 / 2 * k, z) for x, y in [(-1, -1), (-.45, -1.12), (.45, -1.12), (1, -1), (1, 1), (.45, 1.12), (-.45, 1.12), (-1, 1)]]
    zs = [0, 12, 30, 55, 85, 120, 170, 249]
    p.append(ring([sec(z) for z in zs], C('#c58f35')))
    for z in range(10, 246, 5): p.append(ring([[(x * 1.006, y * 1.006, c) for x, y, c in sec(z)], [(x * 1.006, y * 1.006, c) for x, y, c in sec(z + 2.2)]], C('#e7b955' if z % 2 else '#dba945', .45), False))
    p += [box((44, 18, 4), (0, 0, 251), C('#8b6a32')), box((72, 46, 11), (4, 0, 5.5), C('#a88749', .1))]
    return finish(p, 'b63', shade=(60, .25))


def assembly():
    st = '#d8d3c6'
    p = [box((196, 150, 3), (0, -6, 1.5), C('#c9c3b4')), box((150, 110, 3), (0, -3, 4.5), C('#d2ccbe')), box((106, 66, 24), (0, 0, 18), C('#8f9a98', .35))]
    p += [box((126, 86, 3.4), (0, 0, 31.7), C(st)), box((112, 72, 3), (0, 0, 34.9), C('#c4beb0'))]
    for i in range(9):
        for y in (-40, 40): p.append(box((2.6, 2.6, 24), (-56 + i * 14, y, 18), C(st)))
    for i in range(1, 6):
        for x in (-56, 56): p.append(box((2.6, 2.6, 24), (x, -40 + i * 80 / 6, 18), C(st)))
    p += [cyl(33, 5, (0, 0, 38.5), C('#a7b3a9'), seg=40), cyl(32, 2, (0, 0, 41.5), C('#f1d79a', .8), seg=40)]
    b = ball(32, (0, 0, 42), C('#6f9687'), (1, 1, .62), seg=32)
    p += [b, cyl(3, 4, (0, 0, 63), C('#6f9687'), seg=10)]
    for i in range(6): p.append(box((60, 2.6, .6), (0, -81 - i * 2.4, 2.7 - i * .5), C('#bdb7a8')))
    return finish(p, 'assembly', shade=(14, .15))


def palace():
    s = '#d6d1c4'
    p = [box((58, 52, 2), (0, -5, 1), C(s)), box((48, 40, 2), (0, -3, 3), C('#dcd8cc'))]
    for w, d, z, y in ((58, 52, 2, -5), (48, 40, 4, -3)):
        for sx in (-1, 1): p.append(box((.5, d, 1), (sx * w / 2, y, z + .5), C('#c5c0b2')))
        for sy in (-1, 1): p.append(box((w, .5, 1), (0, y + sy * d / 2, z + .5), C('#c5c0b2')))
    p.append(box((7, 8, 2.5), (0, -33, 1), C('#c9c4b6')))
    return finish(p + hall(30, 21, 4, 6.4, 5, 2, 5, 1.1), 'palace')


def gwanghwamun():
    p = gate(46, 13, 7.2, 3, 26, 9.5)
    for s in (-1, 1): p.append(box((34, 2, 5), (s * 40, 0, 2.5), C('#c4bba6'))); p += [box((34, 3, .7), (s * 40, 0, 5.3), C('#454c54'))]
    return finish(p, 'gwanghwamun')


def sungnyemun(): return finish(gate(34, 17, 8, 1, 25, 11), 'sungnyemun')


def heunginjimun():
    p = gate(30, 16, 7.5, 1, 24, 10)
    arc = [(-15, -8), (-21, -12), (-21, -22), (-14, -30), (0, -33), (14, -30), (21, -22), (21, -14)]
    for (a, b), (c, d) in zip(arc, arc[1:]):
        l = math.dist((a, b), (c, d)); p.append(box((l + 1.4, 3, 7), ((a + c) / 2, (b + d) / 2, 3.5), C('#b9b09d'), rot=(0, 0, math.atan2(d - b, c - a))))
        p.append(box((l + 1.2, .6, 1.2), ((a + c) / 2, (b + d) / 2, 7.6), C('#8d877a'), rot=(0, 0, math.atan2(d - b, c - a))))
    return finish(p, 'heunginjimun')


def gyeonghoeru():
    p = [box((44, 42, 2.4), (0, 0, 1), C('#cfc9ba'))]
    for i in range(8):
        for j in range(6): p.append(box((.9, .9, 5), (-15.4 + i * 4.4, -12.5 + j * 5, 4.6), C('#d9d4c6')))
    p.append(box((33, 27, .8), (0, 0, 7.3), C('#8f4636')))
    p += hall(33, 27, 7.6, 5, 7, 1, 5)
    return finish(p, 'gyeonghoeru')


def ddp():
    def path(t): a = 2.9 - t * 4.9; return Vector((math.cos(a) * (82 + 16 * t), math.sin(a) * (52 + 10 * math.sin(t * 5)), 0))
    rows, N = [], 30
    for i in range(N + 1):
        t = i / N; c = path(t); d = (path(min(1, t + .02)) - path(max(0, t - .02))).normalized(); s = Vector((d.y, -d.x, 0))
        w = (16 + 22 * math.sin(math.pi * t) ** .7 + 7 * math.sin(t * 9)) * min(1, .25 + 4 * min(t, 1 - t)); h = (11 + 15 * math.sin(math.pi * min(1, t * 1.15)) ** 1.2) * min(1, .4 + 4 * min(t, 1 - t))
        rows.append([tuple(c + s * w * math.copysign(abs(math.cos(a)) ** .7, math.cos(a)) + Vector((0, 0, max(0, 5 + h * math.sin(a) * (1 if math.sin(a) > 0 else .5))))) for a in (TAU * k / 18 for k in range(18))])
    p = [ring(rows, C('#b7bcc3'))]
    for i in range(2, N - 2, 1):
        for k in (2, 3, 6, 7):
            v = (Vector(rows[i][k]) + Vector(rows[i + 1][k + 1])) / 2
            p.append(ball(1, tuple(v), C('#e8f1ff', .9), seg=5))
    p.append(cyl(30, .6, (0, -8, .4), C('#7fae62'), seg=26))
    return finish(p, 'ddp', 50, shade=(10, .35))


def bowl(a, b, h, inner, rows, seg=56, square=2.0):
    """경기장: 바깥 벽, 안쪽 좌석. rows는 좌석 색"""
    q = 2 / square
    e = lambda k, z, t: [(k * a * math.copysign(abs(math.cos(x)) ** q, math.cos(x)), k * b * math.copysign(abs(math.sin(x)) ** q, math.sin(x)), z + t * math.cos(2 * x)) for x in (TAU * i / seg for i in range(seg))]
    p = [ring([e(.96, 0, 0), e(.98, h * .5, 0), e(1, h, h * .12)], C('#e4e0d5'), False)]
    for i, c in enumerate(rows):
        u, v = i / len(rows), (i + 1) / len(rows)
        k = lambda s: inner + (.97 - inner) * s
        p.append(ring([e(k(u), 1 + h * .86 * u, h * .1 * u), e(k(v), 1 + h * .86 * v, h * .1 * v)][::-1], C(c), False))
    return p, e


def olympic():
    p, e = bowl(134, 131, 32, .66, ['#c97a4a', '#d9a06b', '#5f8f7a', '#8fb39b'])
    p.append(ring([e(1.02, 33, 4), e(.86, 39, 5), e(.78, 38, 5)], C('#f1eee6'), False))
    for i in range(0, 56):
        x = TAU * i / 56; c, s = math.cos(x), math.sin(x); t = 4 * math.cos(2 * x)
        p.append(tube([(c * 134 * 1.06, s * 131 * 1.06, 0), (c * 134 * .99, s * 131 * .99, 16), (c * 134 * 1.03, s * 131 * 1.03, 33 + t)], 1.4, C('#efece3'), 4))
    p += [cyl(1, .8, (0, 0, .6), C('#b9583f'), seg=40), box((105, 68, .5), (0, 0, 1.3), C('#6fae54'))]
    bm = p[-2]; bm.data.transform(Matrix.Diagonal((88, 86, 1, 1)))
    return finish(p, 'olympic', shade=(14, .2))


def worldcup():
    p, e = bowl(112, 92, 30, .58, ['#b8433a', '#d9d4c8', '#b8433a', '#d9d4c8'], 48, 3.4)
    p.append(ring([e(1.13, 34, 5), e(1.0, 41, 4), e(.72, 37, 3), e(.66, 36, 3)], C('#f6f3ea', .35), False))
    for i in range(16):
        x = TAU * (i + .5) / 16; q = 2 / 3.4; c, s = math.copysign(abs(math.cos(x)) ** q, math.cos(x)), math.copysign(abs(math.sin(x)) ** q, math.sin(x))
        p.append(tube([(c * 126, s * 104, 0), (c * 122, s * 100, 62)], .9, C('#dfe3e6'), 5))
        for k in (.74, 1.1): p.append(tube([(c * 122, s * 100, 61), (c * 112 * k, s * 92 * k, 39)], .25, C('#dfe3e6'), 3))
    for i in range(7): p.append(box((105 / 7, 68, .5), (-45 + i * 15, 0, 1), C('#6fae54' if i % 2 else '#62a04a')))
    return finish(p, 'worldcup', shade=(14, .2))


def peace():
    p = [box((58, 34, 1.6), (0, 0, .8), C('#cbc5b6'))]
    for x in (-15, 15):
        for y in (-7, 7): p.append(box((5, 4, 16), (x, y, 9), C('#d9d4c8'), taper=.8))
    for s in (-1, 1):
        rows = []
        for i in range(9):
            t = i / 8; x = s * (1 + t * 30); z = 17 + 7.5 * t ** 1.7; d = 17 - 4 * t
            rows.append([(x, -d, z + 1.3), (x, 0, z + 2.6), (x, d, z + 1.3), (x, d * .9, z), (x, 0, z + .6), (x, -d * .9, z)])
        p.append(ring(rows, C('#8d9aa0')))
        for i in range(5): p.append(box((3.4, 24 - i * 2, .4), (s * (5 + i * 5.3), 0, 17.2 + 7.5 * ((4 + i * 5.3) / 30) ** 1.7), C(['#c8433a', '#3f79b5', '#e2b13c', '#3f8f6c', '#c8433a'][i], .3)))
    return finish(p, 'peace')


# ---------- 여행자 ----------
def traveler():
    """방패연에 매달려 나는 여행자와 까치"""
    skin_, hair, coat, dark, red = '#f2c49b', '#3b2a25', '#ffb81f', '#27324f', '#e2452f'
    out = []
    # 방패연: 한지와 대나무 살, 가운데 둥근 방구멍
    W, H = 2.5, 3.1
    def cloth(x0, x1, y0, y1, color, n=6):
        z = lambda x, y: 2.1 + .34 * (1 - (x / (W / 2)) ** 2) + .1 * y
        rows = []
        for i in range(n + 1):
            x = x0 + (x1 - x0) * i / n
            rows.append([(x, y0, z(x, y0)), (x, y1, z(x, y1)), (x, y1, z(x, y1) - .03), (x, y0, z(x, y0) - .03)])
        return ring(rows, C(color))
    z0 = lambda x, y: 2.1 + .34 * (1 - (x / (W / 2)) ** 2) + .1 * y
    k = [cloth(-W / 2, W / 2, .98, H / 2, '#e2452f'), cloth(-W / 2, W / 2, .72, .98, '#fff6e2', 6), cloth(-W / 2, W / 2, -H / 2, -.95, '#2b58a8'), cloth(-W / 2, W / 2, -.95, -.75, '#fff6e2')]
    k += [cloth(-W / 2, -.5, -.75, .72, '#fff6e2', 3), cloth(.5, W / 2, -.75, .72, '#fff6e2', 3)]
    # 가운데 원판에 구멍
    hole = []
    for r0 in (.34, 1):
        row = []
        for i in range(24):
            a = TAU * i / 24; c, s = math.cos(a), math.sin(a)
            if r0 == 1: m = max(abs(c) / .5, abs(s) / .735); x, y = c / m, s / m - .015
            else: x, y = c * r0, s * r0 - .015
            row.append((x, y, z0(x, y)))
        hole.append(row)
    k.append(ring([hole[0], hole[1], [(x, y, z - .03) for x, y, z in hole[1]], [(x, y, z - .03) for x, y, z in hole[0]], hole[0]], C('#fff6e2'), False))
    k.append(tube([(.37 * math.cos(TAU * i / 20), .37 * math.sin(TAU * i / 20) - .015, z0(.37 * math.cos(TAU * i / 20), .37 * math.sin(TAU * i / 20)) + .01) for i in range(21)], .035, C('#27324f'), 5))
    for pts in ([(-W / 2, -H / 2), (0, 0), (W / 2, H / 2)], [(W / 2, -H / 2), (0, 0), (-W / 2, H / 2)], [(-W / 2, H / 2), (0, H / 2), (W / 2, H / 2)], [(0, -H / 2), (0, 0), (0, H / 2)]):
        q = [(a[0] + (b[0] - a[0]) * t / 4, a[1] + (b[1] - a[1]) * t / 4) for a, b in zip(pts, pts[1:]) for t in range(5)]
        k.append(tube([(x, y, z0(x, y) - .05) for x, y in q], .022, C('#c99a5b'), 5))
    bar = [(-.62, .12, 1.5), (.62, .12, 1.5)]
    k.append(tube(bar, .035, C('#8a5a33'), 8))
    for s in (-1, 1):
        for y in (-1.2, 1.3): k.append(tube([(s * .6, .12, 1.5), (s * 1.02, y, z0(1.02, y) - .09)], .009, C('#e9e2d0'), 4))
    for s, c in ((-1, '#e2452f'), (1, '#ffb81f'), (0, '#2b58a8')):
        k.append(tube([(s * .9, -H / 2, z0(.9, -H / 2)), (s * 1.0, -H / 2 - .5, 1.95), (s * .86, -H / 2 - 1.0, 2.05), (s * 1.0, -H / 2 - 1.55, 1.9), (s * .9, -H / 2 - 2.1, 2.0)], [.05, .045, .04, .03, .01], C(c), 4))
    out.append(finish(k, 'kite', 30))
    # 몸: 머리가 큰 비율
    b = [loft([(-.16, 0, 0, .01, .01), (-.15, 0, 0, .17, .15), (0, 0, 0, .24, .2), (.3, 0, 0, .22, .18), (.42, 0, 0, .12, .11), (.45, 0, 0, .01, .01)], C(coat), 18)]
    place(b[0], (0, 0, .42), (math.pi / 2, 0, 0))
    b += [cyl(.235, .07, (0, 0, .36), C(dark), seg=18, bevel=.02), tube([(.13 * math.cos(TAU * i / 12), .12 * math.sin(TAU * i / 12), .86) for i in range(13)], .055, C(red), 8)]
    head = (0, .02, 1.14)
    b += [ball(.29, head, C(skin_), (1, .95, .97), 24), ball(.315, (0, -.035, 1.2), C(hair), (1, .97, .92), 24), ball(.325, (0, -.02, 1.24), C(red), (1, 1, .8), 24), cyl(.327, .09, (0, -.02, 1.22), C('#fff2d6'), seg=24, bevel=.03), ball(.075, (0, -.04, 1.52), C('#fff2d6'), seg=10)]
    for s in (-1, 1):
        b += [ball(.042, (s * .11, .275, 1.12), C('#241c1c'), (1, .5, 1.3), 10), ball(.05, (s * .18, .235, 1.04), C('#f09a86'), (1, .5, .7), 10)]
        b += [tube([(s * .2, 0, .8), (s * .36, .05, 1.0), (s * .4, .1, 1.24), (s * .38, .12, 1.45)], [.085, .08, .075, .07], C(coat), 10), ball(.085, (s * .38, .12, 1.5), C('#fff2d6'), seg=12)]
    b += [box((.36, .2, .46), (0, -.27, .62), C('#2f8f8a'), .07), box((.26, .08, .2), (0, -.39, .54), C('#27756f'), .03), cyl(.075, .4, (0, -.27, .9), C('#e9dfc4'), axis='X', seg=12, bevel=.02)]
    b += [box((.1, .02, .08), (.06, -.435, .56), C('#fff2d6')), box((.05, .24, .03), (-.14, -.05, .84), C('#27756f')), box((.05, .24, .03), (.14, -.05, .84), C('#27756f'))]
    out.append(finish(b, 'body', 50))
    for s, n in ((-1, 'legL'), (1, 'legR')):
        l = [tube([(s * .11, 0, .36), (s * .12, .05, .1), (s * .12, -.06, -.16)], [.11, .095, .085], C(dark), 10), box((.16, .3, .13), (s * .12, 0, -.24), C('#fff2d6'), .05), box((.17, .31, .05), (s * .12, 0, -.3), C(red), .02)]
        out.append(finish(l, n, 50, (s * .11, 0, .34)))
    sc = [tube([(.05, -.1, .88), (.09, -.5, .93), (.05, -.9, .86), (.1, -1.25, .92)], [.05, .075, .07, .05], C(red), 6)]
    out.append(finish(sc, 'scarf', 50, (.05, -.1, .88)))
    # 까치
    m = [loft([(.34, 0, .02, .005, .005), (.24, 0, .02, .05, .05), (.12, 0, .03, .09, .09), (-.06, 0, 0, .12, .11), (-.26, 0, .01, .06, .05), (-.34, 0, .02, .03, .02)], C('#1b2030'), 14), ball(.105, (0, -.03, -.035), C('#f7f4ec'), (1, 1.5, .8), 12), tube([(0, .32, .02), (0, .43, 0)], [.03, .004], C('#2a2a2a'), 6)]
    m += [box((.1, .5, .015), (0, -.55, .03), C('#1f4a6b'), rot=(.05, 0, 0), taper=1)]
    for s in (-1, 1): m.append(ball(.016, (s * .07, .2, .055), C('#ffffff'), seg=6))
    out.append(finish(m, 'magpie', 50))
    for s, n in ((-1, 'wingL'), (1, 'wingR')):
        w = [ring([[(s * x, le, 0), (s * x, te, 0), (s * x, te, .012), (s * x, le, .02)] for x, le, te in [(.06, .12, -.14), (.3, .16, -.12), (.52, .06, -.14)]], C('#1d3f63')), ring([[(s * x, le, .001), (s * x, te, .001), (s * x, te, .018), (s * x, le, .024)] for x, le, te in [(.06, .09, -.05), (.24, .12, -.04)]], C('#f7f4ec'))]
        out.append(finish(w, n, 30, (s * .06, 0, 0)))
    return out


# ---------- 거리 ----------
def wheels(x, ys, r=.34, w=.24): return [cyl(r, w, (s * x, y, r), C('#1e2024'), axis='X', seg=10) for s in (-1, 1) for y in ys]


def car(name, kind):
    """몸체는 흰색으로 두고 화면에서 색을 곱한다."""
    white, glass = '#ffffff', '#26303a'
    if kind == 'bus':
        p = [box((2.5, 11, 2.5), (0, 0, 1.75), C(white), .18), box((2.54, 10.2, .95), (0, -.1, 2.15), C(glass), .05), box((2.2, .1, 1.3), (0, 5.48, 1.9), C(glass)), box((2.52, 11.02, .28), (0, 0, .75), C('#e8e8e4')), box((1.7, 3, .25), (0, -1.5, 3.1), C('#d8dadb'), .05)] + wheels(1.15, (3.4, -3.2), .5, .3)
        f, r, z = 5.53, -5.53, .95
    elif kind == 'truck':
        p = [box((1.9, 1.7, 1.7), (0, 1.9, 1.25), C(white), .15), box((1.7, .1, .7), (0, 2.76, 1.6), C(glass)), box((1.94, .8, .55), (0, 2, 1.65), C(glass)), box((1.9, 3.5, 1.7), (0, -.8, 1.6), C('#e9eae8'), .04), box((1.6, 5, .3), (0, 0, .55), C('#33363b'))] + wheels(.85, (1.9, -1.6))
        f, r, z = 2.77, -2.56, .75
    else:
        p = [loft([(2.25, 0, .62, .7, .18, 4), (2.15, 0, .64, .86, .26, 4), (.9, 0, .7, .92, .36, 5), (-1.3, 0, .72, .92, .38, 5), (-2.1, 0, .72, .88, .32, 4), (-2.25, 0, .7, .7, .22, 4)], C(white), 16)]
        p.append(loft([(1.1, 0, 1.0, .74, .05, 4), (.35, 0, 1.2, .72, .24, 4), (-.9, 0, 1.22, .72, .24, 4), (-1.7, 0, 1.02, .7, .05, 4)], C(glass), 12)); p.append(box((1.24, 1.5, .08), (0, -.28, 1.46), C(white), .03))
        p += wheels(.82, (1.35, -1.35))
        if kind == 'taxi': p.append(box((.55, .22, .18), (0, -.2, 1.58), C('#ffe9a8', 1), .03))
        f, r, z = 2.26, -2.26, .68
    w = .62 if kind != 'bus' else .95
    for s in (-1, 1): p += [box((.3, .06, .16), (s * w, f - .03, z), C('#fff3cf', 1)), box((.28, .06, .14), (s * w, r + .03, z), C('#ff3326', .9))]
    return finish(p, name, 40)


def person(name, skirt=False):
    """흰 윗옷에 색을 곱한다. 다리는 화면에서 흔든다."""
    p = [loft([(0, 0, 0, .15, .1), (.3, 0, 0, .2, .13), (.52, 0, 0, .2, .12), (.6, 0, 0, .07, .06)], C('#ffffff'), 8)]
    place(p[0], (0, 0, .82), (math.pi / 2, 0, 0))
    p += [ball(.145, (0, .01, 1.58), C('#f0c29c'), (1, 1, 1.1), 8), ball(.16, (0, -.03, 1.63), C('#2c211f'), (1, 1, 1.0), 8)]
    if skirt: p += [cyl(.2, .4, (0, 0, .7), C('#4a4f63'), r2=.14, seg=8), box((.1, .22, .3), (.27, 0, .95), C('#b9814f')), ball(.14, (0, -.1, 1.5), C('#2c211f'), (1, .7, 1.4), 8)]
    for s in (-1, 1):
        p += [box((.13, .15, .84), (s * .09, 0, .42), C('#f0c29c' if skirt else '#39415a')), box((.13, .26, .09), (s * .09, .05, .045), C('#e9e5dc')), box((.09, .1, .56), (s * .25, 0, 1.1), C('#ffffff'), rot=(0, s * -.12, 0))]
    return finish(p, name, 50)


def blob(r, loc, color, scale=(1, 1, 1), seed=0, seg=8):
    o = ball(r, loc, C(color), scale, seg)
    for i, v in enumerate(o.data.vertices):
        k = 1 + .13 * math.sin(i * 12.9 + seed * 7.3); v.co = Vector(loc) + (v.co - Vector(loc)) * k
    return o


def trees():
    a = [cyl(.22, 2.4, (0, 0, 1.2), C('#7a5a3e'), r2=.15, seg=5), blob(1.9, (0, 0, 3.9), '#6fa84a', (1, 1, .95), 1, 7), blob(1.25, (1.0, .5, 3.1), '#5f9843', seed=2, seg=5), blob(1.2, (-.8, -.7, 4.7), '#83bb57', seed=3, seg=5)]
    b = [cyl(.2, 1.6, (0, 0, .8), C('#6b4b36'), seg=5)] + [cyl(r, h, (0, 0, z), C(c), r2=.06, seg=7) for r, h, z, c in ((1.9, 2.8, 2.7, '#3f7a4a'), (1.5, 2.5, 4.2, '#478553'), (1.0, 2.2, 5.7, '#55945d'))]
    c = [cyl(.2, 2.8, (0, 0, 1.4), C('#8a6b4b'), r2=.14, seg=5), blob(1.5, (0, 0, 4.2), '#8cba4c', (1, 1, 1.35), 5)]
    return [finish(a, 'round', 60, shade=(5, .35)), finish(b, 'pine', 20, shade=(6, .35)), finish(c, 'street', 60, shade=(5, .3))]


def street():
    boat = [loft([(17, 0, 1.4, .3, .9, 3), (11, 0, 1.2, 3.2, 1.3, 4), (-14, 0, 1.2, 4, 1.4, 5), (-16, 0, 1.3, 3.6, 1.1, 5)], C('#f6f6f2'), 14), box((6.6, 22, 2.4), (0, -2.5, 3.5), C('#2d3b48', .5), .3), box((6.8, 22.4, .4), (0, -2.5, 4.9), C('#f6f6f2'), .1), box((5, 9, 2), (0, 1, 6), C('#39495a', .6), .3), box((5.2, 9.4, .3), (0, 1, 7.1), C('#f6f6f2')), box((8.1, 26, .5), (0, -2, 1.9), C('#2f74b8'))]
    train = [box((3, 19.4, 3), (0, 0, 2.2), C('#e6e8ea'), .2), box((3.04, 18.4, 1), (0, 0, 2.6), C('#25303a', .6)), box((3.05, 19.3, .35), (0, 0, 1.5), C('#3aa35c')), box((2, 6, .4), (0, 0, 3.8), C('#b9bec2'))]
    return [car('sedan', 'sedan'), car('taxi', 'taxi'), car('bus', 'bus'), car('truck', 'truck'), person('man'), person('woman', True), finish(boat, 'boat'), finish(train, 'train')] + trees()


LAND = [ntower, lotte, b63, assembly, palace, gwanghwamun, sungnyemun, heunginjimun, gyeonghoeru, ddp, olympic, worldcup, peace]
for name, make in (('traveler', traveler), ('street', street), ('landmarks', lambda: [f() for f in LAND])):
    if ONLY and name not in ONLY: continue
    reset()
    parts = make()
    save(name, parts)
    if SHOT:
        for m in bpy.data.materials:
            m.use_nodes = True
            n = m.node_tree; b = next(x for x in n.nodes if x.type == 'BSDF_PRINCIPLED'); v = n.nodes.new('ShaderNodeVertexColor'); v.layer_name = 'Color'; n.links.new(v.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .8
        s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 12; s.cycles.device = 'CPU'
        s.world = s.world or bpy.data.worlds.new('w'); s.world.use_nodes = True
        next(x for x in s.world.node_tree.nodes if x.type == 'BACKGROUND').inputs[0].default_value = (.6, .75, 1, 1)
        if name == 'landmarks':
            x = 0
            for o in parts:
                r = max(o.dimensions); o.scale = (60 / r,) * 3; o.location = ((parts.index(o) % 5) * 72, -(parts.index(o) // 5) * 90, 0)
            eye, target, lens = (145, -420, 300), (145, -80, 10), 45
        elif name == 'street':
            for i, o in enumerate(parts): r = max(o.dimensions); o.scale = (3 / r,) * 3; o.location = (i % 6 * 3.6, -(i // 6) * 4.5, 0)
            eye, target, lens = (16, -15, 9), (9, -2, 1), 45
        else:
            for o in parts:
                if o.name in ('magpie', 'wingL', 'wingR'): o.location += Vector((1.7, .5, 1))
            eye, target, lens = (2.6, 5.2, 2.2), (.3, 0, 1.3), 42
        look(f'{SHOT}/{name}.png', eye, target, lens=lens)
        s.render.resolution_x, s.render.resolution_y = 1000, 700; s.render.filepath = f'{SHOT}/{name}.png'; bpy.ops.render.render(write_still=True)
