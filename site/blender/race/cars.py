"""너울 레이스의 자동차. 모두 새로 지은 모양이며 실제 차나 다른 게임의 차를 본뜨지 않는다.
사용: python cars.py <나갈 폴더> <차 이름> [확인 그림 폴더]
+Y가 앞, +Z가 위, 단위는 미터. 바퀴는 따로 담고 자리는 사용자 속성(extras)에 적는다."""
import math
import os
import sys
import bpy
import bmesh
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from kit import reset, mat, obj, place, box, cyl, ball, tube, both, flat, join, bake, look  # noqa: E402


def curve(keys, t):
    """(자리, 값...) 목록을 부드럽게 잇는다(단조 에르미트라 튀어나오지 않는다)."""
    if t <= keys[0][0]:
        return keys[0][1:]
    if t >= keys[-1][0]:
        return keys[-1][1:]
    i = next(i for i in range(len(keys) - 1) if keys[i][0] <= t <= keys[i + 1][0])
    a, b = keys[i], keys[i + 1]
    h = b[0] - a[0]
    u = (t - a[0]) / h
    out = []
    for k in range(1, len(a)):
        d = (b[k] - a[k]) / h

        def slope(j):
            if j <= 0 or j >= len(keys) - 1:
                return d
            p = (keys[j][k] - keys[j - 1][k]) / (keys[j][0] - keys[j - 1][0])
            q = (keys[j + 1][k] - keys[j][k]) / (keys[j + 1][0] - keys[j][0])
            return 0 if p * q <= 0 else 2 * p * q / (p + q)
        m0, m1 = slope(i), slope(i + 1)
        out.append((2 * u**3 - 3 * u**2 + 1) * a[k] + (u**3 - 2 * u**2 + u) * h * m0 + (-2 * u**3 + 3 * u**2) * b[k] + (u**3 - u**2) * h * m1)
    return out


# 몸통 단면: (너비 비율, 높이 비율) 아래 가운데에서 어깨를 지나 위 가운데까지
SECTION = [(0, 0), (.55, 0), (.84, .01), (.93, .07), (.965, .2), (.985, .38), (1, .55), (.995, .68), (.975, .8), (.935, .9), (.87, .965), (.76, 1), (.5, 1.022), (.25, 1.034), (0, 1.038)]


def hull(keys, length, material, steps=64, section=SECTION):
    """keys: (앞에서부터 0~1, 반너비, 아래 높이, 위 높이)"""
    bm = bmesh.new()
    rings = []
    for i in range(steps + 1):
        u = i / steps
        t = (1 - math.cos(u * math.pi)) / 2 * .5 + u * .5
        w, lo, hi = curve(keys, t)
        y = length / 2 - t * length
        half = [(x * w, lo + z * (hi - lo)) for x, z in section]
        ring = [(-x, z) for x, z in half[1:-1]][::-1]
        pts = half + ring
        rings.append([bm.verts.new((x, y, z)) for x, z in pts])
    for a, b in zip(rings, rings[1:]):
        n = len(a)
        for k in range(n):
            bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    bm.faces.new(rings[0])
    bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    return obj(bm, material)


def boolean(o, tool):
    m = o.modifiers.new('b', 'BOOLEAN')
    m.operation = 'DIFFERENCE'
    m.solver = 'EXACT'
    m.object = tool
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.modifier_apply(modifier='b')
    bpy.data.objects.remove(tool)


def cabin(c, glass, paint, dark):
    """유리로 된 윗몸과 그 위에 얹는 지붕, 기둥. c: 앞유리 아래, 지붕 앞, 지붕 뒤, 뒷유리 아래의 (y, z, 반너비)"""
    wb, rf, rr, rb = c['cabin']
    parts = []
    rows = 9

    def ring(p, drop, grow=0.0):
        y, z, w = p
        out = []
        for k in range(rows):
            a = -1 + 2 * k / (rows - 1)
            out.append((a * (w + grow), y, z - drop * abs(a)**2.6 + grow))
        return out

    def sheet(rings, material, thick=0.0):
        bm = bmesh.new()
        vs = [[bm.verts.new(v) for v in r] for r in rings]
        for a, b in zip(vs, vs[1:]):
            for k in range(rows - 1):
                bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        if sum(f.normal.z for f in bm.faces) < 0:
            bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        return obj(bm, material)

    def between(a, b, n):
        return [tuple(a[i] + (b[i] - a[i]) * k / n for i in range(3)) for k in range(n + 1)]

    bow = c.get('bow', .05)
    # 앞유리, 지붕, 뒷유리
    parts.append(sheet([ring(p, .03 + .02 * i / 4) for i, p in enumerate(between(wb, rf, 4))], glass))
    parts.append(sheet([ring(p, .05) for p in between(rr, rb, 4)], glass))
    roof = []
    for i in range(7):
        k = i / 6
        p = tuple(rf[j] + (rr[j] - rf[j]) * k for j in range(3))
        roof.append(ring((p[0], p[1] + bow * math.sin(k * math.pi), p[2]), .05, .012))
    parts.append(sheet(roof, paint))
    # 옆유리: 지붕 가장자리에서 어깨선까지
    belt = c['belt']
    n = 14
    top, low = [], []
    for i in range(n + 1):
        k = i / n
        y = wb[0] + (rb[0] - wb[0]) * k
        if y > rf[0]:
            q = (wb[0] - y) / (wb[0] - rf[0])
            z, w = wb[1] + (rf[1] - wb[1]) * q, wb[2] + (rf[2] - wb[2]) * q
        elif y < rr[0]:
            q = (rr[0] - y) / (rr[0] - rb[0])
            z, w = rr[1] + (rb[1] - rr[1]) * q, rr[2] + (rb[2] - rr[2]) * q
        else:
            q = (rf[0] - y) / (rf[0] - rr[0])
            z, w = rf[1] + (rr[1] - rf[1]) * q + bow * math.sin(q * math.pi), rf[2] + (rr[2] - rf[2]) * q
        bw, bz = belt(y)
        top.append((w, y, z - .05))
        low.append((max(bw, w), y, min(bz, z - .06)))
    bm = bmesh.new()
    a = [bm.verts.new(v) for v in top]
    mid = [bm.verts.new(((t[0] * .52 + l[0] * .48) + .018, t[1], (t[2] + l[2]) / 2)) for t, l in zip(top, low)]
    b = [bm.verts.new(v) for v in low]
    for r, s in ((a, mid), (mid, b)):
        for k in range(n):
            bm.faces.new((r[k], r[k + 1], s[k + 1], s[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    if sum(f.normal.x for f in bm.faces) < 0:
        bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
    parts.append(both(obj(bm, glass)))
    # 기둥
    r = c.get('pillar', .032)
    edge = lambda p: (p[2] - .004, p[0], p[1] - .045)  # noqa: E731
    parts.append(both(tube([edge(wb), edge(rf)], r, paint, seg=8)))
    parts.append(both(tube([edge(rf)] + [edge((rf[0] + (rr[0] - rf[0]) * k / 4, rf[1] + (rr[1] - rf[1]) * k / 4 + bow * math.sin(k / 4 * math.pi), rf[2] + (rr[2] - rf[2]) * k / 4)) for k in (1, 2, 3)] + [edge(rr)], r, paint, seg=8)))
    parts.append(both(tube([edge(rr), edge(rb)], r * 1.25, paint, seg=8)))
    for y in c.get('posts', []):
        q = (rf[0] - y) / (rf[0] - rr[0])
        w, z = rf[2] + (rr[2] - rf[2]) * q, rf[1] + (rr[1] - rf[1]) * q + bow * math.sin(q * math.pi)
        bw, bz = belt(y)
        parts.append(both(tube([(w, y, z - .05), ((w + bw) / 2 + .02, y, (z + bz) / 2 - .02), (bw, y, bz - .02)], r * .95, dark, seg=8)))
    return parts


def wheel(r, width, style, tire, rim, dark, glow=None):
    """X축이 바퀴 축. 바깥은 +X"""
    parts = []
    prof = [(.60, -.5), (.90, -.5), (.97, -.42), (1, -.28), (1, .28), (.97, .42), (.90, .5), (.66, .5), (.62, .36)]
    bm = bmesh.new()
    seg = 36
    rings = [[bm.verts.new((x * width, math.cos(a) * r * q, math.sin(a) * r * q)) for q, x in prof] for a in (2 * math.pi * k / seg for k in range(seg))]
    for i in range(seg):
        a, b = rings[i], rings[(i + 1) % seg]
        for k in range(len(prof) - 1):
            bm.faces.new((a[k], a[k + 1], b[k + 1], b[k]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    parts.append(obj(bm, tire))
    parts.append(cyl(r * .64, width * .3, (-width * .02, 0, 0), dark, axis='X', seg=28))
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=32, radius1=r * .655, radius2=r * .6, depth=width * .3)
    lip = place(obj(bm, rim), rot=(0, math.pi / 2, 0))
    parts.append(place(lip, (width * .38, 0, 0)))
    spokes, thick, twist = {'five': (5, .2, 0), 'ten': (10, .085, .16), 'dish': (0, 0, 0), 'block': (6, .26, 0), 'blade': (7, .15, .32)}[style]
    for k in range(spokes):
        s = box((width * .16, r * thick, r * .6), (width * .33, 0, r * .33), rim, bevel=.008, taper=.75)
        place(s, rot=(twist, 0, 0)) if twist else None
        parts.append(place(s, rot=(2 * math.pi * k / spokes, 0, 0)))
    if style == 'dish':
        parts.append(ball(r * .56, (width * .3, 0, 0), rim, scale=(.16, 1, 1), seg=24))
        parts.append(ball(r * .2, (width * .42, 0, 0), dark, scale=(.3, 1, 1), seg=16))
    else:
        parts.append(cyl(r * .15, width * .24, (width * .34, 0, 0), rim, axis='X', seg=16, bevel=.008))
    if glow:
        parts.append(cyl(r * .66, .012, (width * .44, 0, 0), glow, axis='X', seg=32))
        parts.append(cyl(r * .62, .016, (width * .445, 0, 0), dark, axis='X', seg=32))
    return parts


CARS = {
    'pebble': dict(l=3.62, hull=[(0, .56, .30, .56), (.03, .68, .25, .66), (.10, .77, .2, .76), (.24, .83, .18, .9), (.5, .845, .18, .96), (.8, .83, .2, .99), (.94, .76, .25, .97), (1, .66, .34, .86)],
                   cabin=((.86, .9, .66), (.38, 1.45, .55), (-1.12, 1.48, .55), (-1.66, .98, .64)), posts=[-.34], bow=.045, wheel=(.315, .2, 'dish'), axles=(1.16, -1.2), track=.735, glow='round'),
    'gull': dict(l=4.24, hull=[(0, .58, .3, .5), (.03, .72, .2, .6), (.1, .82, .16, .7), (.24, .88, .15, .82), (.45, .87, .15, .85), (.7, .9, .16, .92), (.88, .87, .2, .97), (.97, .78, .28, .95), (1, .7, .36, .9)],
                 cabin=((.62, .83, .7), (-.06, 1.25, .53), (-.72, 1.27, .52), (-1.66, .96, .62)), posts=[], bow=.03, wheel=(.335, .23, 'ten'), axles=(1.3, -1.28), track=.79, glow='slim'),
    'breeze': dict(l=4.3, hull=[(0, .62, .34, .7), (.025, .74, .28, .8), (.1, .81, .25, .86), (.25, .84, .24, .93), (.5, .85, .24, .96), (.8, .84, .25, .97), (.96, .79, .3, .96), (1, .72, .38, .9)],
                   cabin=((.72, .93, .7), (.34, 1.5, .6), (-1.72, 1.53, .6), (-1.98, .97, .7)), posts=[-.3, -1.05], bow=.03, wheel=(.33, .2, 'dish'), axles=(1.34, -1.3), track=.75, glow='round'),
    'boulder': dict(l=4.86, hull=[(0, .74, .52, .9), (.02, .86, .44, 1.0), (.08, .92, .42, 1.08), (.25, .94, .42, 1.14), (.5, .94, .42, 1.15), (.8, .94, .44, 1.15), (.97, .92, .5, 1.14), (1, .88, .58, 1.1)],
                    cabin=((.92, 1.14, .78), (.46, 1.78, .68), (-.52, 1.8, .68), (-.74, 1.15, .76)), posts=[-.1], bow=.02, pillar=.042, wheel=(.44, .3, 'block'), axles=(1.5, -1.48), track=.83, glow='block'),
    'swallow': dict(l=4.36, hull=[(0, .66, .2, .36), (.03, .82, .13, .44), (.1, .92, .11, .66), (.2, .955, .11, .87), (.3, .945, .11, .86), (.45, .9, .11, .78), (.66, .96, .12, .84), (.85, .965, .16, .88), (.97, .88, .24, .86), (1, .82, .32, .82)],
                    cabin=((.98, .8, .72), (.1, 1.11, .5), (-.42, 1.12, .48), (-1.62, .88, .5)), posts=[], bow=.015, wheel=(.345, .28, 'blade'), axles=(1.34, -1.3), track=.83, glow='slim'),
    'cloud': dict(l=4.82, hull=[(0, .74, .32, .66), (.02, .86, .24, .74), (.08, .92, .2, .82), (.22, .945, .18, .9), (.5, .92, .18, .92), (.72, .955, .19, .98), (.9, .93, .24, .99), (.98, .86, .3, .96), (1, .82, .38, .92)],
                  cabin=((.36, .92, .74), (-.22, 1.35, .58), (-.98, 1.37, .57), (-1.78, .99, .66)), posts=[], bow=.02, pillar=.042, wheel=(.365, .28, 'five'), axles=(1.5, -1.38), track=.82, glow='block'),
    'bolt': dict(l=4.68, hull=[(0, .6, .2, .38), (.03, .84, .12, .48), (.1, .95, .1, .7), (.2, .985, .1, .9), (.3, .965, .1, .88), (.45, .92, .1, .78), (.64, .97, .1, .82), (.84, .96, .14, .84), (.96, .84, .22, .76), (1, .72, .32, .68)],
                 cabin=((1.12, .82, .66), (.16, 1.12, .46), (-.42, 1.13, .42), (-2.0, .78, .2)), posts=[], bow=.015, wheel=(.36, .28, 'blade'), axles=(1.42, -1.42), track=.84, glow='line'),
    'sedan': dict(l=4.5, hull=[(0, .68, .3, .62), (.025, .8, .22, .7), (.1, .86, .19, .8), (.25, .89, .18, .9), (.5, .895, .18, .94), (.8, .89, .19, .98), (.95, .84, .25, .97), (1, .78, .36, .9)],
                  cabin=((.82, .91, .72), (.2, 1.42, .58), (-.92, 1.43, .57), (-1.52, .98, .67)), posts=[-.36], bow=.03, wheel=(.33, .21, 'five'), axles=(1.38, -1.36), track=.79, glow='slim'),
    'van': dict(l=4.9, hull=[(0, .74, .36, .86), (.02, .86, .28, .98), (.08, .92, .25, 1.06), (.25, .94, .24, 1.14), (.5, .94, .24, 1.16), (.9, .94, .26, 1.16), (.98, .91, .32, 1.15), (1, .88, .38, 1.12)],
                cabin=((1.76, 1.13, .8), (1.16, 2.0, .74), (-2.28, 2.04, .76), (-2.42, 1.16, .86)), posts=[.5], bow=.02, pillar=.045, wheel=(.35, .22, 'five'), axles=(1.58, -1.5), track=.82, glow='block'),
}
COLORS = {'pebble': (.95, .42, .25), 'gull': (.9, .92, .95), 'breeze': (.25, .6, .58), 'boulder': (.75, .55, .2), 'swallow': (.1, .25, .75), 'cloud': (.12, .13, .18), 'bolt': (.7, .85, .1), 'sedan': (.55, .6, .68), 'van': (.9, .88, .8)}


def build(name):
    c = CARS[name]
    L = c['l']
    paint = mat('paint', COLORS[name], .28, .25)
    glass = mat('glass', (.035, .045, .06), .06, .3)
    dark = mat('dark', (.03, .032, .038), .6)
    chrome = mat('chrome', (.8, .82, .85), .18, 1)
    rim = mat('rim', (.72, .74, .78), .3, .9)
    tire = mat('tire', (.028, .028, .03), .85)
    lamp = mat('lamp', (.95, .95, .9), .2, glow=(1, .95, .82), strength=1)
    tail = mat('tail', (.6, .02, .03), .3, glow=(1, .05, .05), strength=1)
    accent = mat('accent', (.95, .95, .95), .35)
    keys = c['hull']
    at = lambda y: curve(keys, .5 - y / L)  # noqa: E731

    def belt(y):
        w, lo, hi = at(y)
        return w * .87, lo + (hi - lo) * .955
    c['belt'] = belt
    body = hull(keys, L, paint)
    r, ww, style = c['wheel']
    for ay in c['axles']:
        for s in (1, -1):
            boolean(body, cyl(r * 1.17, .62, (s * (c['track'] + .15), ay, r * 1.02), dark, axis='X', seg=40))
    skinmap = BVHTree.FromObject(body, bpy.context.evaluated_depsgraph_get())

    def face(x, z):
        """앞에서 본 (x, z) 자리의 차체 표면 y"""
        hit = skinmap.ray_cast(Vector((x, L, z)), Vector((0, -1, 0)))[0]
        return hit.y if hit else None
    parts = [body] + cabin(c, glass, paint, dark)
    # 바퀴집 안쪽, 바닥, 문틈
    half = c['track'] - .06
    parts.append(box((half * 2, L * .86, .3), (0, 0, .15 + keys[3][2] + .03), dark))
    for ay in c['axles']:
        parts.append(both(cyl(r * 1.13, .03, (half - .1, ay, r * 1.02), dark, axis='X', seg=28)))
        # 바퀴집 테두리
        w = at(ay)[0]
        pts = []
        for k in range(13):
            a = math.pi * (k / 12) * 1.04 - .06
            y, z = ay + math.cos(a) * r * 1.19, r * 1.02 + math.sin(a) * r * 1.19
            ww2, lo, hi = at(y)
            q = max(0, min(1, (z - lo) / (hi - lo)))
            sx = next(SECTION[i][0] + (SECTION[i + 1][0] - SECTION[i][0]) * (q - SECTION[i][1]) / max(1e-6, SECTION[i + 1][1] - SECTION[i][1]) for i in range(2, 11) if q <= SECTION[i + 1][1]) if q < .965 else .87
            pts.append((ww2 * sx + .004, y, z))
        parts.append(both(tube(pts, .022 if name != 'boulder' else .06, paint if name not in ('boulder',) else dark, seg=6)))

    def skinline(y, z0, z1, n=7):
        out = []
        for k in range(n):
            z = z0 + (z1 - z0) * k / (n - 1)
            w, lo, hi = at(y)
            q = max(.02, min(.95, (z - lo) / (hi - lo)))
            i = next(i for i in range(1, len(SECTION) - 1) if q <= SECTION[i + 1][1])
            a, b = SECTION[i], SECTION[i + 1]
            out.append((w * (a[0] + (b[0] - a[0]) * (q - a[1]) / max(1e-6, b[1] - a[1])) + .001, y, z))
        return out
    fa, ra = c['axles']
    doors = [fa - r * 1.45, ra + r * 1.5] + ([c['posts'][0]] if name in ('breeze', 'sedan') else [])
    for y in doors:
        w, lo, hi = at(y)
        parts.append(both(tube(skinline(y, lo + .12, hi * .965), .006, dark, seg=5)))
    for y in ([-.1] if len(doors) == 2 else [c['posts'][0] + .22, ra + r * 1.9]):
        p = skinline(y, *(at(y)[1] + (at(y)[2] - at(y)[1]) * k for k in (.74, .76)), 2)[0]
        parts.append(both(box((.03, .17, .028), (p[0] + .008, y, p[2]), chrome if name in ('breeze', 'pebble', 'cloud') else dark, bevel=.01)))
    # 옆 치마
    w, lo, hi = at(0)
    parts.append(both(box((.06, (fa - ra) - r * 2.5, .07), (w * .93, (fa + ra) / 2, lo + .05), dark, bevel=.02)))
    # 거울
    wb = c['cabin'][0]
    my = wb[0] - .22
    mw, mz = belt(my)
    parts.append(both([box((.2, .1, .13), (mw + .14, my, mz + .1), paint, bevel=.045, seg=3), tube([(mw - .02, my, mz + .01), (mw + .12, my, mz + .08)], .018, dark, seg=6), box((.16, .02, .09), (mw + .14, my - .05, mz + .1), glass, bevel=.008)]))

    # 앞: 전조등과 그릴
    front, rear = L / 2, -L / 2

    def nose(t):
        w, lo, hi = curve(keys, t)
        return front - t * L, w, lo, hi
    kind = c['glow']
    y, w, lo, hi = nose(.035)
    w6, lo6, hi6 = curve(keys, .06)
    if kind == 'round':
        q = .125 if name == 'pebble' else .11
        x, z = w6 * .68, lo6 + (hi6 - lo6) * .62
        yy = face(x, z)
        parts.append(both([cyl(q * 1.16, .2, (x, yy - .03, z), chrome, axis='Y', seg=24, bevel=.012), ball(q, (x, yy + .065, z), lamp, scale=(1, .35, 1), seg=18)]))
        parts.append(box((w * .8, .08, .09), (0, face(0, lo + (hi - lo) * .42) - .01, lo + (hi - lo) * .42), dark, bevel=.03))
    elif kind in ('slim', 'line'):
        top = lo6 + (hi6 - lo6) * (.66 if kind == 'slim' else .7)
        pts = []
        for k in range(9):
            x = w6 * ((.42 + .5 * k / 8) if kind == 'slim' else .93 * k / 8)
            z = top + (.03 * k / 8 if kind == 'slim' else -.05 * (1 - k / 8))
            yy = face(x, z)
            if yy is not None:
                pts.append((x, yy + .004, z))
        parts.append(both(tube(pts, .034 if kind == 'slim' else .017, lamp, seg=8)))
        if kind == 'slim':
            parts.append(both(tube([(x, y + .002, z - .045) for x, y, z in pts], .022, dark, seg=6)))
        z = lo + (hi - lo) * .32
        parts.append(box((w * 1.15, .08, (hi - lo) * .3), (0, face(0, z) - .015, z), dark, bevel=.03))
        for k in (1, -1):
            x = w6 * .74 * k
            parts.append(box((w6 * .3, .1, .11), (x, face(x, lo6 + .13) - .02, lo6 + .13), dark, bevel=.03, rot=(0, 0, -.35 * k)))
    elif kind == 'block':
        z = lo + (hi - lo) * .7
        parts.append(box((w * 1.72, .07, (hi - lo) * .34), (0, front - .012, z), dark, bevel=.03))
        parts.append(both(box((.2, .05, (hi - lo) * .22), (w * .68, front + .018, z), lamp, bevel=.02)))
        for k in range(3):
            parts.append(box((w * .9, .02, .014), (0, front + .026, z - .06 + .06 * k), chrome))
        parts.append(box((w * 1.3, .07, .09), (0, front - .008, lo + .06), dark, bevel=.03))
    # 뒤: 후미등과 범퍼
    w, lo, hi = curve(keys, .985)
    yb = rear + .02
    if kind == 'round':
        parts.append(both([ball(.075, (w * .8, yb, lo + (hi - lo) * (.68 - .0)), tail, scale=(1, .5, 1.25 if name == 'pebble' else 1.6), seg=14)]))
    elif kind == 'block':
        parts.append(both([box((.26, .05, .11), (w * .72, yb - .018, lo + (hi - lo) * .74), tail, bevel=.02)]))
    else:
        parts.append(box((w * 1.62, .05, .035), (0, yb - .012, lo + (hi - lo) * .8), tail, bevel=.012))
        parts.append(both(box((.16, .05, .05), (w * .78, yb - .008, lo + (hi - lo) * .74), tail, bevel=.012)))
    parts.append(box((w * 1.4, .07, (hi - lo) * .24), (0, yb, lo + (hi - lo) * .16), dark, bevel=.03))
    parts.append(box((.42, .02, .1), (0, yb - .032, lo + (hi - lo) * .44), accent, bevel=.01))
    if name not in ('bolt',):
        parts.append(both(cyl(.042, .14, (w * .5, yb - .02, lo + .035), chrome, axis='Y', seg=16)))

    # 차마다 다른 부분
    if name == 'pebble':
        parts.append(both(box((.11, L * .5, .012), (.17, -.35, 1.505), accent, bevel=.004)))
        parts.append(box((1.0, .3, .03), (0, -1.28, 1.5), paint, bevel=.012, rot=(.08, 0, 0)))
    if name == 'gull':
        parts.append(tube([(-.78, -1.98, 1.0), (-.5, -2.03, 1.04), (.5, -2.03, 1.04), (.78, -1.98, 1.0)], .028, paint, seg=8))
        parts.append(both(box((.05, .5, .1), (.89, -.62, .6), dark, bevel=.02, rot=(.12, 0, 0))))
    if name == 'breeze':
        parts.append(both([tube([(.52, .2, 1.56), (.52, -1.6, 1.59)], .018, chrome, seg=8)]))
        for yy in (-.05, -1.35):
            parts.append(tube([(-.56, yy, 1.6), (.56, yy, 1.6)], .018, chrome, seg=8))
        board = ball(1, (.12, -.66, 1.66), accent, scale=(.24, 1.15, .035), seg=28)
        parts.append(board)
        parts.append(ball(1, (.12, -.66, 1.668), mat('stripe', (.95, .55, .2), .4), scale=(.06, 1.1, .034), seg=20))
        parts.append(both(box((.02, L * .62, .1), (.845, -.1, .56), accent, bevel=.008)))
    if name == 'boulder':
        # 짐칸
        boolean(body, box((1.5, 1.5, .62), (0, -1.58, 1.02), dark))
        parts.append(box((1.5, 1.5, .03), (0, -1.58, .72), dark))
        parts.append([tube([(-.72, -.92, 1.1), (-.66, -.92, 1.84), (.66, -.92, 1.84), (.72, -.92, 1.1)], .04, dark, seg=8), both(tube([(.66, -.92, 1.8), (.7, -1.7, 1.16)], .032, dark, seg=8))])
        for k in range(4):
            x = -.42 + .28 * k
            parts.append([cyl(.085, .07, (x, .38, 1.9), dark, axis='Y', seg=16), ball(.072, (x, .41, 1.9), lamp, scale=(1, .4, 1), seg=12)])
        parts.append(box((1.2, .05, .04), (0, .36, 1.82), dark))
        parts.append(tube([(-.72, 2.5, .5), (-.5, 2.56, .62), (.5, 2.56, .62), (.72, 2.5, .5)], .045, chrome, seg=8))
        parts.append(both(box((.14, 1.5, .06), (.97, .02, .44), dark, bevel=.02)))
        spare = wheel(.4, .24, 'block', tire, rim, dark)
        for o in flat(spare):
            o.data.transform(Matrix.Translation((0, -1.5, .86)) @ Matrix.Rotation(-math.pi / 2, 4, 'Y'))
        parts.append(spare)
    if name == 'swallow':
        # 제비 꼬리처럼 둘로 갈라져 벌어지는 꼬리 날개
        tailfin = bmesh.new()
        v = [tailfin.verts.new(p) for p in ((.2, -1.45, .9), (.62, -1.4, .86), (.98, -2.5, 1.16), (.84, -2.5, 1.18), (.2, -1.45, .86), (.62, -1.4, .82), (.98, -2.5, 1.13), (.84, -2.5, 1.15))]
        for f in ((0, 1, 2, 3), (7, 6, 5, 4), (0, 4, 5, 1), (1, 5, 6, 2), (2, 6, 7, 3), (3, 7, 4, 0)):
            tailfin.faces.new([v[k] for k in f])
        bmesh.ops.recalc_face_normals(tailfin, faces=tailfin.faces[:])
        parts.append(both(obj(tailfin, paint)))
        parts.append(both(box((.06, .62, .2), (.93, -.5, .58), dark, bevel=.025, rot=(.1, 0, .1))))
        parts.append(box((1.7, .3, .025), (0, 2.06, .13), dark, bevel=.01))
    if name == 'cloud':
        parts.append([box((.5, .8, .1), (0, 1.15, .945), paint, bevel=.035), box((.4, .04, .06), (0, 1.55, .955), dark, bevel=.01)])
        parts.append(box((1.6, .22, .04), (0, -2.24, 1.03), paint, bevel=.015, rot=(.16, 0, 0)))
        parts.append(both(box((.02, 2.3, .05), (.935, -.05, .42), mat('stripe', (.95, .35, .1), .4), bevel=.008)))
    if name == 'bolt':
        cyan = mat('neon', (.3, .9, 1), .3, glow=(.3, .9, 1), strength=1)
        parts.append(both(tube([(.94, .85, .2), (.9, 0, .16), (.95, -.8, .2)], .014, cyan, seg=6)))
        fin = bmesh.new()
        v = [fin.verts.new(p) for p in ((.012, -.7, 1.08), (.012, -2.15, .72), (.012, -2.2, 1.12), (-.012, -.7, 1.08), (-.012, -2.15, .72), (-.012, -2.2, 1.12))]
        for f in ((0, 1, 2), (5, 4, 3), (0, 2, 5, 3), (2, 1, 4, 5), (1, 0, 3, 4)):
            fin.faces.new([v[i] for i in f])
        bmesh.ops.recalc_face_normals(fin, faces=fin.faces[:])
        parts.append(obj(fin, paint))
        parts.append(both(box((.05, .8, .16), (.93, -.35, .52), dark, bevel=.02, rot=(.08, 0, .06))))
    if name == 'van':
        # 짐칸 옆벽은 유리 대신 칠한 판
        panel = both(box((.05, 2.55, .8), (.855, -1.02, 1.56), paint, bevel=.02, rot=(0, -.1, 0)))
        parts.append(panel)
        parts.append(box((1.5, .05, .74), (0, -2.4, 1.58), paint, bevel=.02))
        parts.append(both(box((.06, 1.5, .34), (.872, -1.05, 1.56), mat('stripe', (.95, .55, .2), .4), bevel=.01, rot=(0, -.1, 0))))
    b = join(parts, name)
    b['wheels'] = [c['track'], fa, ra, r]
    b['size'] = [max(k[1] for k in keys) * 2, L]
    wh = join(wheel(r, ww, style, tire, rim, dark, mat('neon', (.3, .9, 1), .3, glow=(.3, .9, 1), strength=1) if name == 'bolt' else None), name + '_wheel', smooth=35)
    return b, wh


if __name__ == '__main__':
    out, name = sys.argv[1], sys.argv[2]
    reset()
    b, wh = build(name)
    quick = bool(os.environ.get('QUICK'))  # 모양만 빨리 볼 때는 그늘을 아주 거칠게 굽는다
    bake([b], distance=.5, samples=1 if quick else 24, strength=.7)
    bake([wh], distance=.15, samples=1 if quick else 16, strength=.6, floor=False)
    bpy.ops.object.select_all(action='DESELECT')
    b.select_set(True)
    wh.select_set(True)
    bpy.ops.export_scene.gltf(filepath=os.path.join(out, name + '.glb'), export_format='GLB', use_selection=True, export_yup=True, export_vertex_color='ACTIVE', export_texcoords=False, export_animations=False, export_extras=True)
    print('SAVED', name, sum(len(p.vertices) - 2 for p in b.data.polygons), sum(len(p.vertices) - 2 for p in wh.data.polygons))
    if len(sys.argv) > 3:
        t, fa, ra, r = b['wheels']
        for x, y in ((t, fa), (-t, fa), (t, ra), (-t, ra)):
            o = wh.copy()
            bpy.context.collection.objects.link(o)
            o.location = (x, y, r)
            if x < 0:
                o.rotation_euler = (0, 0, math.pi)
        wh.hide_render = True
        look(os.path.join(sys.argv[3], name + '.png'), (4.6, 5.0, 2.2), (0, 0, .55), size=(560, 360), lens=52)
        look(os.path.join(sys.argv[3], name + '_b.png'), (-4.6, -5.0, 2.2), (0, 0, .55), size=(560, 360), lens=52)
