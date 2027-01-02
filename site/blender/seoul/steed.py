"""여행자가 타는 큰 날개 생물 '나래'. 두루미의 흰 몸과 검은 날개 끝, 붉은 정수리에서 색을 가져왔다.
뼈대는 모두 세계 축과 나란히 두어, 화면에서 회전값을 그대로 읽고 쓸 수 있다. 움직임은 src/seoul/steed.ts에 있다."""
import math
import bpy
from mathutils import Vector
from kit import ball, box, both, cyl, flat, loft, mirror, obj, place, skin, tube
import bmesh

IVORY, CREAM, INK, STONE, RED, JADE, HORN = '#f4efe2', '#e6d3ac', '#20263a', '#8f98a6', '#c8372f', '#2f7f74', '#d8c08c'
lin = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
rgb = lambda h: Vector([lin(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)])
step = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(min(1, max(0, (v - a) / (b - a))))
mix = lambda a, b, t: a + (b - a) * t


def line(points, x):
    """점을 잇는 매끈한 선에서 x의 값"""
    for i in range(len(points) - 1):
        (x0, y0), (x1, y1) = points[i], points[i + 1]
        if x <= x1 or i == len(points) - 2:
            t = (x - x0) / (x1 - x0)
            p, q = points[max(0, i - 1)], points[min(len(points) - 1, i + 2)]
            m0, m1 = (y1 - p[1]) / (x1 - p[0]) * (x1 - x0), (q[1] - y0) / (q[0] - x0) * (x1 - x0)
            return (2 * t ** 3 - 3 * t * t + 1) * y0 + (t ** 3 - 2 * t * t + t) * m0 + (3 * t * t - 2 * t ** 3) * y1 + (t ** 3 - t * t) * m1


# 몸의 뼈 (y 순서)와 날개의 뼈 (x 순서)
SPINE = [('tail5', -7.0), ('tail4', -5.7), ('tail3', -4.5), ('tail2', -3.4), ('tail1', -2.3), ('hip', -1.1), ('chest', .5), ('neck1', 1.75), ('neck2', 2.7), ('head', 3.75)]
TOP = [(-8.4, .12), (-7.0, .08), (-5.7, .04), (-4.5, .0), (-3.4, -.02), (-2.3, 0), (-1.1, .02), (.5, .08), (1.75, .3), (2.7, .78), (3.75, 1.16), (6.4, .8)]
ARM = [('arm', .6), ('fore', 2.2), ('hand', 4.0), ('tip', 6.0)]
LEAD = [(.45, 1.5), (1.6, 1.5), (2.8, 1.85), (4.0, 2.2), (5.2, 1.85), (6.6, .9), (7.7, -.25), (8.5, -1.7)]
ENDS = [(.45, -2.1), (3.5, -3.0), (6.1, -2.75), (8.5, -1.7)]
TRAIL = [('flap1', 2.0, -2.0), ('flap2', 4.8, -2.3), ('flap3', 7.1, -1.7)]


def trail(x):
    for (x0, y0), (x1, y1) in zip(ENDS, ENDS[1:]):
        if x <= x1 + 1e-6:
            t = (x - x0) / (x1 - x0)
            return y0 + (y1 - y0) * t + math.sin(math.pi * t) * .2 * (x1 - x0)
    return ENDS[-1][1]


def chain(joints, v, soft):
    """이웃한 두 뼈가 마디에서 부드럽게 나눠 갖는 무게"""
    out = {joints[0][0]: 1.0}
    for (a, _), (b, at) in zip(joints, joints[1:]):
        t = step(at - soft, at + soft, v)
        if t > 0: out = {a: 1 - t, b: t} if t < 1 else {b: 1.0}
    return out


def bodyw(p): return chain(SPINE, p.y, .55)


def wingw(p):
    x = abs(p.x); side = 'R' if p.x > 0 else 'L'
    w = {(k if k == 'chest' else k + side): v for k, v in chain([('chest', 0)] + ARM, x, .5 if x > 1.2 else .3).items()}
    a, b = line(LEAD, min(x, 8.5)), trail(min(x, 8.5))
    c = step(.35, 1, (a - p.y) / max(.1, a - b)) * step(.5, 1.5, x) * .85
    f = {n + side: math.exp(-((x - fx) / 1.15) ** 2) for n, fx, _ in TRAIL}
    top = sorted(f, key=f.get)[-2:]; s = sum(f[k] for k in top)
    w = {k: v * (1 - c) for k, v in w.items()}
    for k in top: w[k] = c * f[k] / s
    return w


only = lambda bone: (lambda p: {bone: 1.0})


def membrane():
    """날개막: 손가락 사이가 살짝 부푼 얇은 막"""
    bm = bmesh.new(); rows = []
    nx, ny = 54, 14
    for i in range(nx + 1):
        x = .45 + 8.05 * (i / nx); a, b = line(LEAD, x), trail(x); row = []
        for j in range(ny + 1):
            v = j / ny
            t = next(((x - p[0]) / (q[0] - p[0]) for p, q in zip(ENDS, ENDS[1:]) if x <= q[0] + 1e-6), 1)
            z = .1 + .3 * math.sin(math.pi * min(1, v * 1.15)) * math.sin(math.pi * t) ** .7 * (1 - x / 11) - .1 * v
            row.append(bm.verts.new((x, mix(a, b, v), z)))
        rows.append(row)
    for p, q in zip(rows, rows[1:]):
        for j in range(ny): bm.faces.new((p[j], p[j + 1], q[j + 1], q[j]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    return obj(bm, None)


def wingc(p):
    x = abs(p.x); a, b = line(LEAD, min(x, 8.5)), trail(min(x, 8.5)); v = (a - p.y) / max(.1, a - b)
    wave = .35 * math.sin(p.y * 2.3 + x * 1.1) + .2 * math.sin(p.y * 5.1 - x * 2.7)
    c = mix(rgb(IVORY), rgb(CREAM), step(.2, .9, v) * .75)
    edge = x + v * 1.5 + wave
    c = mix(c, rgb(JADE), step(5.0, 5.35, edge) * .9)
    c = mix(c, rgb(INK), step(5.6, 6.0, edge))
    return mix(c, rgb(INK), step(.93, .985, v) * .85)


def backc(p):
    """등은 옅은 잿빛 깃무늬, 배는 희다"""
    top = line(TOP, p.y)
    c = mix(rgb(IVORY), rgb(STONE), step(.1, .42, p.z - top) * (.42 + .3 * math.sin(p.y * 7 + abs(p.x) * 5)) * step(-3, -1, p.y) * step(3.4, 2.2, p.y))
    c = mix(c, rgb(INK), step(-4.3, -6.3, p.y))
    return mix(c, rgb(INK), step(1.9, 2.5, p.y) * step(3.75, 3.2, p.y) * step(.06, -.12, p.z - top) * .9)


plain = lambda h, n=.06: (lambda p: rgb(h) * (1 + n * math.sin(p.x * 9 + p.y * 7 + p.z * 11)))


def build():
    P = []   # (물체, 색, 무게)
    add = lambda o, c, w: P.extend((i, c if callable(c) else plain(c), w) for i in flat([o]))
    # 몸통과 목, 꼬리
    add(loft([(-8.0, 0, line(TOP, -8), .03, .03)] + [(y, 0, line(TOP, y), rx, rz) for y, rx, rz in [(-7, .07, .07), (-5.7, .11, .11), (-4.5, .16, .15), (-3.4, .24, .22), (-2.6, .34, .31), (-1.9, .48, .42), (-1.1, .62, .52), (-.3, .74, .6), (.5, .8, .66), (1.1, .72, .62), (1.6, .52, .5), (2.0, .38, .38), (2.5, .31, .31), (3.0, .28, .28), (3.5, .29, .29), (3.85, .33, .32)]], None, 20), backc, bodyw)
    # 머리와 긴 부리
    hz = 1.16
    add(loft([(3.55, 0, hz, .22, .24), (3.8, 0, hz + .03, .35, .33), (4.1, 0, hz + .04, .36, .33), (4.4, 0, hz, .27, .25), (4.75, 0, hz - .05, .17, .16), (5.4, 0, hz - .13, .1, .1), (6.15, 0, hz - .26, .025, .03)], None, 18), lambda p: mix(mix(rgb(IVORY), rgb(RED), step(.1, .2, p.z - hz) * step(4.55, 4.3, p.y)), rgb(HORN), step(4.5, 4.85, p.y)), only('head'))
    add(loft([(3.85, 0, hz - .24, .2, .1), (4.4, 0, hz - .25, .17, .08), (5.0, 0, hz - .27, .09, .05), (5.85, 0, hz - .33, .02, .02)], None, 12), lambda p: mix(rgb(IVORY), rgb(HORN), step(4.3, 4.7, p.y)), only('jaw'))
    add(both([ball(.085, (.29, 4.13, hz + .1), None, (.7, 1, 1), 12)]), '#f2b632', only('head'))
    add(both([ball(.05, (.335, 4.15, hz + .1), None, (.6, .7, 1.2), 10)]), '#14161f', only('head'))
    # 뒤로 누운 두 가닥 뿔과 목덜미 깃
    add(both([tube([(.17, 3.85, hz + .24), (.27, 3.45, hz + .46), (.38, 2.95, hz + .56), (.46, 2.4, hz + .52)], [.085, .07, .045, .008], None, 8)]), lambda p: mix(rgb(HORN), rgb(INK), step(3.1, 2.6, p.y)), only('head'))
    for i in range(13):
        y = 3.45 - i * .15; z = line(TOP, y); k = math.sin(math.pi * (i + 2) / 16); r = line([(1.6, .5), (2.0, .38), (2.5, .31), (3.5, .29)], max(1.6, y))
        for a in (-.5, 0, .5):
            d = Vector((math.sin(a), 0, math.cos(a))); q = Vector((0, y, z)) + d * (r - .05)
            add(tube([q, q + d * .16 * k + Vector((0, -.22, 0)) * k, q + d * .2 * k + Vector((0, -.55, 0)) * k], [.05, .04, .004], None, 5), (lambda p, i=i: mix(rgb(RED), rgb(INK), step(3, 10, i))), (lambda p, y=y: chain(SPINE, y, .55)))
    # 꼬리 끝의 깃막
    fan = []
    bm = bmesh.new()
    ys = [(-6.5, .07), (-7.0, .42), (-7.5, .8), (-8.0, .88), (-8.5, .55), (-9.0, .08)]
    rows = [[bm.verts.new((w * s, y - abs(s) * .35, line(TOP, max(-8.4, y)) + .05 * (1 - abs(s)))) for s in (-1, -.5, 0, .5, 1)] for y, w in ys]
    for p, q in zip(rows, rows[1:]):
        for j in range(4): bm.faces.new((p[j], p[j + 1], q[j + 1], q[j]))
    add(obj(bm, None), lambda p: mix(rgb(JADE), rgb(RED), step(-7.7, -8.4, p.y)), bodyw)
    # 뒷다리는 몸에 붙여 뒤로 뻗는다.
    leg = [tube([(.42, -1.0, -.2), (.62, -1.75, -.42), (.55, -2.5, -.3)], [.27, .2, .1], None, 10), tube([(.55, -2.45, -.3), (.5, -3.2, -.38)], [.1, .065], None, 8)]
    add(both(leg), lambda p: mix(rgb(IVORY), rgb(INK), step(-1.9, -2.6, p.y)), only('hip'))
    add(both([tube([(.5, -3.15, -.38), (.5 + d, -3.75, -.44)], [.055, .012], None, 6) for d in (-.16, 0, .16)]), HORN, only('hip'))
    # 날개
    Z = .13
    wing = membrane(); add([wing, mirror(wing)], wingc, wingw)
    lead = [(x, line(LEAD, x), Z) for x in (4.0, 4.6, 5.2, 5.9, 6.6, 7.2, 7.7, 8.15, 8.5)]
    bones = [tube([(.45, .75, .15), (1.3, .6, .17), (2.2, .75, Z)], [.3, .21, .15], None, 10), tube([(2.2, .75, Z), (3.1, 1.45, Z + .02), (4.0, 2.2, Z)], [.15, .13, .11], None, 10), ball(.15, (2.2, .75, Z), None, seg=10), ball(.14, (4.0, 2.2, Z), None, seg=10), tube(lead, [.1, .09, .08, .07, .06, .05, .04, .03, .01], None, 8)]
    bones += [tube([(4.0 + (x - 4.0) * t + bend * math.sin(math.pi * t), 2.2 + (y - 2.2) * t, Z + .16 * math.sin(math.pi * t) - .1 * t) for t in [i / 8 for i in range(9)]], [.085 - .009 * i for i in range(9)], None, 6) for x, y, bend in ((6.1, -2.75, .45), (3.5, -3.0, .2))]
    bonec = lambda p: mix(mix(rgb(IVORY), rgb(STONE), .35), rgb(INK), step(3.6, 5.6, abs(p.x) + .25 * (2.2 - p.y)))
    add(both(bones), bonec, wingw)
    add(both([tube([(3.95, 2.25, Z), (3.9, 2.55, Z + .03), (4.02, 2.8, Z - .06)], [.06, .045, .006], None, 6), tube([(4.1, 2.25, Z), (4.2, 2.5, Z + .02), (4.38, 2.66, Z - .06)], [.05, .035, .006], None, 6)]), HORN, wingw)
    # 안장: 색동 깔개와 가죽, 손잡이 끈
    for i, c in enumerate(('#c8372f', '#f0b429', '#f6f1e4', '#2f7f74', '#27406f')):
        y = .62 - i * .24
        band = [[(rx * math.sin(a), yy, line(TOP, yy) + rz * math.cos(a)) for a in [-1.25 + 2.5 * k / 14 for k in range(15)]] for yy in (y, y - .24) for rx, rz in [(line([(-1.1, .62), (-.3, .74), (.5, .8), (1.1, .72)], yy) + .035, line([(-1.1, .52), (-.3, .6), (.5, .66), (1.1, .62)], yy) + .035)]]
        bm = bmesh.new(); r = [[bm.verts.new(p) for p in row] for row in band]
        for k in range(14): bm.faces.new((r[0][k], r[1][k], r[1][k + 1], r[0][k + 1]))
        add(obj(bm, None), c, only('chest'))
    add([box((.62, .85, .16), (0, .12, .8), None, .07), box((.56, .16, .34), (0, -.32, .93), None, .07, rot=(.25, 0, 0)), box((.34, .14, .26), (0, .56, .92), None, .06)], '#7a4a2c', only('chest'))
    add(both([tube([(.16, .78, 1.12), (.3, 1.25, .95), (.36, 1.75, .62)], .028, None, 5)]), '#7a4a2c', only('chest'))
    ringp = [(.5 * math.cos(a), 1.68, .36 + .48 * math.sin(a)) for a in [math.tau * k / 18 for k in range(19)]]
    add(tube(ringp, .05, None, 6), RED, only('chest'))

    # 한 덩어리로 합치고 색과 무게를 적는다.
    me = bpy.data.meshes.new('steed'); co, faces, cols, weights, smooth = [], [], [], [], []
    for o, c, w in P:
        base = len(co)
        for v in o.data.vertices: co.append(v.co.copy()); cols.append(c(v.co)); weights.append(w(v.co))
        faces += [[base + i for i in p.vertices] for p in o.data.polygons]
        bpy.data.objects.remove(o)
    me.from_pydata(co, [], faces); me.update()
    me.materials.append(bpy.data.materials.new('steed'))
    a = me.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT'); me.color_attributes.active_color = a
    for i, c in enumerate(cols): a.data[i].color = (*[max(0, min(1, v)) for v in c], 1)
    for p in me.polygons: p.use_smooth = True
    body = bpy.data.objects.new('steed', me); bpy.context.collection.objects.link(body)
    arm = bpy.data.objects.new('steedBones', bpy.data.armatures.new('steedBones')); bpy.context.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    bpy.ops.object.mode_set(mode='EDIT')
    E = arm.data.edit_bones
    def bone(name, at, parent=None):
        b = E.new(name); b.head = at; b.tail = Vector(at) + Vector((0, .3, 0)); b.roll = 0
        if parent: b.parent = E[parent]
    at = {n: (0, y, line(TOP, y)) for n, y in SPINE}
    bone('root', (0, 0, 0)); bone('chest', at['chest'], 'root'); bone('hip', at['hip'], 'root')
    for a_, b_ in (('tail1', 'hip'), ('tail2', 'tail1'), ('tail3', 'tail2'), ('tail4', 'tail3'), ('tail5', 'tail4'), ('neck1', 'chest'), ('neck2', 'neck1'), ('head', 'neck2')): bone(a_, at[a_], b_)
    bone('jaw', (0, 3.85, hz - .18), 'head')
    for s, side in ((1, 'R'), (-1, 'L')):
        bone('arm' + side, (s * .6, .7, .15), 'chest'); bone('fore' + side, (s * 2.2, .75, Z), 'arm' + side)
        bone('hand' + side, (s * 4.0, 2.2, Z), 'fore' + side); bone('tip' + side, (s * 6.0, line(LEAD, 6.0), Z), 'hand' + side)
        for (n, x, y), up in zip(TRAIL, ('fore', 'hand', 'tip')): bone(n + side, (s * x, y, 0), up + side)
    bpy.ops.object.mode_set(mode='OBJECT')
    groups = {b.name: body.vertex_groups.new(name=b.name) for b in arm.data.bones}
    for i, w in enumerate(weights):
        for k, v in w.items():
            if v > .001: groups[k].add([i], v, 'REPLACE')
    body.parent = arm
    body.modifiers.new('bones', 'ARMATURE').object = arm
    return [arm, body]
