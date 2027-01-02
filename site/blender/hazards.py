"""총으로 쏘아 없애는 장애물 아홉 가지와 무인차 지붕에 다는 센서. python3 hazards.py <나갈 폴더> [확인용 그림 폴더]"""
import math
import os
import random
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

OUT = sys.argv[1]
SHOT = sys.argv[2] if len(sys.argv) > 2 else None
PI = math.pi
reset()
R = random.Random(21)

snow = mat('hzsnow', (0.72, 0.78, 0.88), 0.95)
ice = mat('hzice', (0.3, 0.55, 0.72), 0.12, 0.0, glow=(0.1, 0.35, 0.55), strength=0.12)
coal = mat('hzcoal', (0.02, 0.02, 0.022), 0.8)
carrot = mat('hzcarrot', (0.85, 0.25, 0.02), 0.7)
twig = mat('hztwig', (0.1, 0.055, 0.03), 0.9)
wool = mat('hzwool', (0.55, 0.05, 0.06), 0.95)
orange = mat('hzorange', (0.9, 0.2, 0.02), 0.55)
white = mat('hzwhite', (0.8, 0.8, 0.78), 0.5)
yellow = mat('hzyellow', (0.85, 0.55, 0.03), 0.5)
steel = mat('hzsteel', (0.4, 0.42, 0.45), 0.35, 0.9)
dark = mat('hzdark', (0.03, 0.032, 0.038), 0.6)
amber = mat('hzamber', (0.9, 0.4, 0.05), 0.3, glow=(1, 0.42, 0.04), strength=6)
bark = mat('hzbark', (0.11, 0.075, 0.055), 0.95)
wood = mat('hzwood', (0.42, 0.27, 0.14), 0.85)
pine = mat('hzpine', (0.025, 0.06, 0.035), 0.95)
card = mat('hzcard', (0.5, 0.33, 0.17), 0.85)
tape = mat('hztape', (0.7, 0.6, 0.4), 0.35)
bins = [mat('hzbinb', (0.03, 0.16, 0.42), 0.5), mat('hzbing', (0.04, 0.3, 0.13), 0.5), mat('hzbiny', (0.75, 0.5, 0.04), 0.5)]
mint = mat('hzmint', (0.08, 0.6, 0.45), 0.4)


def lump(r, loc, scale=(1, 1, 1), rough=0.06, m=None, seg=18):
    """울퉁불퉁한 덩이"""
    o = ball(r, (0, 0, 0), m or snow, scale, seg)
    a, b, c = (R.random() * 9 for _ in range(3))
    for v in o.data.vertices:
        k = math.sin(v.co.x * 7 / r * 0.35 + a) + math.sin(v.co.y * 8 / r * 0.35 + b) + math.sin(v.co.z * 9 / r * 0.35 + c)
        v.co *= 1 + rough * k / 2
        v.co.z = max(v.co.z + loc[2], 0) - loc[2] if loc[2] < r else v.co.z
    return place(o, loc)


def rock(size, loc, m, rot=0.0):
    """깎은 면이 보이는 얼음덩이"""
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=2, radius=0.5)
    for v in bm.verts:
        v.co = Vector((v.co.x * size[0], v.co.y * size[1], v.co.z * size[2])) * (1 + R.uniform(-0.13, 0.13))
    return place(obj(bm, m), loc, (R.uniform(-0.2, 0.2), R.uniform(-0.2, 0.2), rot))


def snowman():
    z1, z2, z3 = 0.48, 1.16, 1.66
    face = [both(ball(0.032, (0.085, 0.235, z3 + 0.05), coal, seg=10)), cyl(0.04, 0.3, (0, 0.36, z3 - 0.02), carrot, 'Y', r2=0.006, seg=10)]
    face += [ball(0.02, (0.13 * math.sin(a), 0.232 - abs(a) * 0.01, z3 - 0.07 - 0.05 * math.cos(a)), coal, seg=8) for a in (-1, -0.5, 0, 0.5, 1)]
    return [lump(0.56, (0, 0, z1), (1, 1, 0.92)), lump(0.4, (0, 0, z2)), lump(0.27, (0, 0, z3), rough=0.03), face, [ball(0.035, (0, 0.4 - (i - 1) ** 2 * 0.02, z2 - 0.12 + i * 0.13), coal, seg=8) for i in range(3)],
            tube([(0.28 * math.cos(a), 0.28 * math.sin(a), z3 - 0.23) for a in (2 * PI * k / 20 for k in range(21))], 0.06, wool, 9), box((0.13, 0.05, 0.42), (0.13, 0.36, z2 + 0.06), wool, 0.02, (0.1, 0, 0.1)),
            tube([(0.33, 0, z2 + 0.1), (0.62, 0.05, z2 + 0.34), (0.86, 0.08, z2 + 0.42)], [0.025, 0.02, 0.012], twig, 6), tube([(0.68, 0.06, z2 + 0.37), (0.76, 0.1, z2 + 0.56)], 0.012, twig, 5),
            tube([(-0.33, 0, z2 + 0.1), (-0.64, 0.05, z2 + 0.22), (-0.85, 0.1, z2 + 0.5)], [0.025, 0.02, 0.012], twig, 6), cyl(0.3, 0.05, (0, 0, z3 + 0.24), dark, seg=22, bevel=0.01), cyl(0.2, 0.3, (0, 0, z3 + 0.39), dark, r2=0.18, seg=22, bevel=0.015), cyl(0.205, 0.07, (0, 0, z3 + 0.3), wool, seg=22)]


def wall():
    """제설차가 밀어 놓은 눈 벽"""
    b = [lump(0.62, (x, R.uniform(-0.1, 0.1), 0.42 + R.uniform(-0.05, 0.1)), (1.05, 0.85, 1.15), 0.09) for x in (-1.1, -0.35, 0.4, 1.1)]
    b += [lump(R.uniform(0.25, 0.38), (R.uniform(-1.4, 1.4), R.uniform(-0.55, 0.55), 0.2), (1.1, 1, 0.9), 0.1) for _ in range(9)]
    return b + [lump(0.36, (-0.7, 0, 1.0), rough=0.1), lump(0.33, (0.5, 0.05, 1.02), rough=0.1)]


def iceblock():
    b = [rock((0.95, 0.85, 1.9), (0, 0, 0.8), ice, 0.3), rock((0.7, 0.65, 1.25), (0.62, 0.15, 0.5), ice, 1.2), rock((0.65, 0.6, 1.0), (-0.58, -0.1, 0.4), ice, 2), rock((0.5, 0.45, 0.6), (0.1, 0.6, 0.22), ice, 0.6), rock((0.45, 0.5, 0.5), (-0.3, 0.55, 0.18), ice, 1.6)]
    return b + [lump(0.5, (x, y, 0.05), (1.2, 1, 0.45), 0.08) for x, y in ((0.3, -0.35), (-0.45, 0.3), (0.75, 0.3))]


def cone():
    return [box((0.44, 0.44, 0.05), (0, 0, 0.025), dark, 0.02), cyl(0.165, 0.72, (0, 0, 0.4), orange, r2=0.035, seg=24), cyl(0.132, 0.12, (0, 0, 0.34), white, r2=0.108, seg=24), cyl(0.09, 0.1, (0, 0, 0.56), white, r2=0.07, seg=24)]


def barrier():
    """공사장 가림막"""
    b = [both([tube([(0.95, 0.32, 0.02), (0.95, 0, 1.12), (0.95, -0.32, 0.02)], 0.028, steel, 8)])]
    for z, h in ((0.92, 0.28), (0.5, 0.2)):
        b.append(box((2.2, 0.05, h), (0, 0.05, z), white, 0.008))
        b += [box((0.16, 0.056, h * 1.02), (x, 0.05, z), orange, 0, (0, 0.5, 0)) for x in (-0.9, -0.54, -0.18, 0.18, 0.54, 0.9)]
    return b + [both([cyl(0.08, 0.05, (0.8, 0.05, 1.12), dark, seg=14), ball(0.085, (0.8, 0.05, 1.2), amber, (1, 1, 1.1), 14)]), both(box((0.3, 0.5, 0.13), (0.95, 0.1, 0.07), dark, 0.04))]


def trunk():
    """눈 무게에 쓰러진 소나무"""
    pts = [(-2.5, 0, 0.3), (-1.2, 0.05, 0.36), (0.2, -0.04, 0.4), (1.5, 0.05, 0.5), (2.7, 0, 0.62)]
    b = [tube(pts, [0.27, 0.235, 0.2, 0.15, 0.08], bark, 14), cyl(0.262, 0.03, (-2.505, 0, 0.3), wood, 'X', seg=18)]
    for i in range(15):
        x = -1.0 + i * 0.26
        a = R.uniform(-0.3, PI + 0.3)
        l = R.uniform(0.6, 1.05) * (1 - i * 0.025)
        z = 0.38 + i * 0.014
        tip = (x + 0.5, math.cos(a) * l, max(0.12, z + math.sin(a) * l))
        b.append(tube([(x, 0, z), tip], [0.04, 0.012], bark, 6))
        for t in (0.45, 0.72, 1.0):
            c = [x + 0.5 * t, math.cos(a) * l * t, z + (tip[2] - z) * t]
            b.append(rock((0.5 * (1.2 - t * 0.4), 0.46 * (1.2 - t * 0.4), 0.26), c, pine, R.random() * 3))
    return b


def boxes():
    """눈 속에 쏟아진 택배 상자"""
    b = []
    for w, d, h, x, y, z, a in ((0.75, 0.6, 0.55, -0.42, 0, 0, 0.1), (0.62, 0.6, 0.5, 0.36, 0.05, 0, -0.2), (0.6, 0.5, 0.42, -0.3, 0.02, 0.55, 0.35), (0.5, 0.42, 0.38, 0.3, 0.0, 0.5, 0.1), (0.42, 0.36, 0.3, 0.0, 0.05, 0.97, -0.3), (0.4, 0.34, 0.26, 0.75, 0.55, 0, 0.7), (0.5, 0.4, 0.3, -0.7, 0.62, 0, -0.5)):
        rot = (0, 0, a)
        b += [box((w, d, h), (x, y, z + h / 2), card, 0.008, rot), box((0.07, d * 1.004, 0.006), (x, y, z + h + 0.001), tape, 0, rot), box((w * 0.3, 0.006, h * 0.35), (x + math.sin(a) * d * -0.503, y + math.cos(a) * d * 0.503, z + h * 0.55), white, 0, rot)]
    return b


def recycle():
    b = []
    for i, m in enumerate(bins):
        x = (i - 1) * 0.68
        b += [box((0.58, 0.62, 0.95), (x, 0, 0.56), m, 0.05, taper=1.08), box((0.66, 0.72, 0.09), (x, 0.01, 1.07), m, 0.035, (-0.06, 0, 0)), box((0.34, 0.01, 0.2), (x, 0.335, 0.66), white, 0), both([]), cyl(0.08, 0.06, (x - 0.22, -0.3, 0.08), dark, 'X', seg=14), cyl(0.08, 0.06, (x + 0.22, -0.3, 0.08), dark, 'X', seg=14)]
    return b + [lump(0.3, (1.25, 0.1, 0.24), (1, 0.95, 0.95), 0.09, dark), lump(0.26, (1.2, -0.35, 0.2), (1, 1, 0.9), 0.09, dark)]


def scooter(x, a, lean):
    s = [box((0.16, 0.95, 0.07), (0, 0, 0.16), dark, 0.025), cyl(0.12, 0.055, (0, 0.58, 0.12), dark, 'X', seg=20, bevel=0.015), cyl(0.12, 0.055, (0, -0.52, 0.12), dark, 'X', seg=20, bevel=0.015), tube([(0, 0.44, 0.17), (0, 0.55, 0.26), (0, 0.44, 1.12)], 0.028, mint, 10), tube([(-0.26, 0.42, 1.13), (0.26, 0.42, 1.13)], 0.018, dark, 8), box((0.1, 0.06, 0.09), (0, 0.46, 1.14), mint, 0.02), box((0.13, 0.34, 0.012), (0, -0.05, 0.2), mint, 0.004), cyl(0.03, 0.02, (0, 0.53, 1.05), amber, 'Y', seg=12)]
    for o in flat(s):
        place(o, (0, 0, 0), (0, lean, 0))
        place(o, (x, 0, 0.02), (0, 0, a))
    return s


def scooters():
    return [scooter(-0.5, 0.25, 0.25), scooter(0.05, -0.15, 0.55), scooter(0.75, 0.5, 1.38)]


def sensor():
    """무인차 지붕의 센서"""
    return [box((0.9, 0.35, 0.07), (0, 0, 0.035), dark, 0.03), cyl(0.13, 0.16, (0, 0, 0.15), dark, seg=22, bevel=0.02), cyl(0.133, 0.05, (0, 0, 0.16), mat('hzscan', (0.1, 0.3, 0.5), 0.3, glow=(0.25, 0.7, 1), strength=5), seg=22), both(box((0.1, 0.16, 0.06), (0.36, 0, 0.1), dark, 0.02))]


out = []
for make in (snowman, wall, iceblock, cone, barrier, trunk, boxes, recycle, scooters, sensor):
    o = cut(join(make(), make.__name__, smooth=12 if make is iceblock else 42), 0.45)
    o.location.x = len(out) * 8
    out.append(o)
bake(out, 0.5, 24)
for o in out:
    o.location.x = 0
save(f'{OUT}/hazards.glb', out)
if SHOT:
    for i, o in enumerate(out):
        o.location = ((i % 5 - 2) * 3.6, -(i // 5) * 3.4, 0)
        o.rotation_euler.z = 0.3
    look(f'{SHOT}/hazards.png', (0, 13, 6), (0, -1.6, 0.5), (1400, 700), 38)
