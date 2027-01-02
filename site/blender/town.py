"""공원 밖 동네: 보라매 현대아파트 1층, 들를 곳의 입구, 지하철 출입구, 자동차와 거리 소품, 어른들"""
import math
import os
import random
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

OUT = sys.argv[1]
SHOT = sys.argv[2] if len(sys.argv) > 2 else None
ONLY = sys.argv[3] if len(sys.argv) > 3 else None
PI = math.pi


def panel(a, b, z0, z1, t, m):
    """바닥의 두 점 사이에 세우는 벽"""
    dx, dy = b[0] - a[0], b[1] - a[1]
    return box((math.hypot(dx, dy), t, z1 - z0), ((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (z0 + z1) / 2), m, rot=(0, 0, math.atan2(dy, dx)))


def home():
    """보라매 현대아파트의 1층. 입구는 -Y(서쪽, 공원 쪽). 안쪽 모습은 지어낸 것이다."""
    stone = mat('hstone', (0.34, 0.27, 0.22), 0.55)
    dark = mat('hdark', (0.07, 0.06, 0.06), 0.45, 0.2)
    wall = mat('creamwall', (0.68, 0.6, 0.5), 0.8)
    dado = mat('creamdado', (0.36, 0.22, 0.13), 0.55)
    floor = mat('boardfloor', (0.42, 0.38, 0.33), 0.22)
    line = mat('boardline', (0.16, 0.12, 0.1), 0.3)
    ceil = mat('creamceil', (0.72, 0.7, 0.66), 0.9)
    frame = mat('bladeframe', (0.5, 0.47, 0.42), 0.35, 0.8)
    steel = mat('bladesteel', (0.45, 0.46, 0.48), 0.28, 0.9)
    glass = mat('shopglass', (0.75, 0.8, 0.85), 0.05, alpha=0.14)
    shop = mat('shopglow', (0.5, 0.36, 0.2), 0.3, glow=(1, 0.72, 0.4), strength=0.9)
    light = mat('roomlight', (1, 0.95, 0.85), 0.3, glow=(1, 0.86, 0.66), strength=4)
    warm = mat('bulbwarm', (1, 0.8, 0.5), 0.3, glow=(1, 0.62, 0.28), strength=6)
    door = mat('creamdoor', (0.17, 0.22, 0.2), 0.45, 0.35)
    other = mat('creamdoor2', (0.3, 0.27, 0.24), 0.5, 0.3)
    wood = mat('shelfwood', (0.5, 0.31, 0.15), 0.6)
    leaf = mat('boardleaf', (0.03, 0.12, 0.05), 0.8)
    red, blue, yellow = mat('boardred', (0.6, 0.05, 0.04), 0.6), mat('boardblue', (0.04, 0.2, 0.5), 0.6), mat('boardyellow', (0.9, 0.55, 0.06), 0.6)
    paper = mat('boardpaper', (0.85, 0.83, 0.76), 0.8)
    rubber = mat('boardrubber', (0.02, 0.02, 0.022), 0.9)
    cart = mat('boardcarton', (0.5, 0.33, 0.18), 0.85)
    W, D, H, C = 48.9, 58.3, 4.6, 3.2
    b = []
    # 바깥: 기둥과 불 켜진 가게 유리. 앞면 가운데 6m는 공동현관.
    faces = [((-W / 2, 0), (-3, 0)), ((3, 0), (W / 2, 0)), ((W / 2, 0), (W / 2, D)), ((W / 2, D), (-W / 2, D)), ((-W / 2, D), (-W / 2, 0))]
    for p, q in faces:
        L = math.dist(p, q)
        n = max(2, round(L / 6.5))
        ux, uy = (q[0] - p[0]) / L, (q[1] - p[1]) / L
        b += [panel(p, q, 3.5, H, 0.5, dark), panel(p, q, 0, 0.45, 0.46, stone)]
        for i in range(n + 1):
            x, y = p[0] + ux * L * i / n, p[1] + uy * L * i / n
            b.append(box((0.9, 0.9, H), (x, y, H / 2), stone, 0.03, (0, 0, math.atan2(uy, ux))))
        for i in range(n):
            a, c = (i + 0.07) * L / n, (i + 0.93) * L / n
            P, Q = (p[0] + ux * a, p[1] + uy * a), (p[0] + ux * c, p[1] + uy * c)
            b.append(panel(P, Q, 0.45, 3.5, 0.1, shop))
            for t in (0.0, 0.33, 0.67, 1.0):
                x, y = P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t
                b.append(box((0.07, 0.2, 3.05), (x, y, 1.97), dark, rot=(0, 0, math.atan2(uy, ux))))
            b.append(panel(P, Q, 2.6, 2.68, 0.2, dark))
    b.append(box((W, D, 0.3), (0, D / 2, H - 0.1), dark))
    # 공동현관 바깥: 처마와 계단 없는 턱
    b += [box((7.6, 2.8, 0.28), (0, -1.5, 3.66), stone, 0.04), box((7.7, 0.12, 0.4), (0, -2.9, 3.66), dark, 0.02), both(box((0.45, 0.45, 3.5), (3.3, -2.5, 1.75), stone, 0.04)), box((8.2, 3.3, 0.06), (0, -1.6, 0.03), floor, 0.01), both(box((1.3, 0.14, 0.05), (1.6, -1.5, 3.5), light, 0.01))]
    b += [both(box((1.2, 0.1, 0.12), (2.3, 0, 2.75), frame)), box((6, 0.16, 0.75), (0, 0, 3.15), dark), both(box((1.5, 0.05, 2.65), (2.2, 0, 1.38), glass)), both(box((0.08, 0.12, 2.75), (1.45, 0, 1.38), frame)), both(box((0.1, 0.14, 2.75), (2.95, 0, 1.38), frame)), box((6, 0.12, 0.1), (0, 0, 2.78), frame)]
    # 안: 로비 10 x 9m, 안쪽 복도, 오른쪽으로 꺾인 복도 끝이 집
    F = 0.05
    b += [box((10, 9, 0.08), (0, 4.5, 0.01), floor), box((2.6, 13, 0.08), (0, 15.5, 0.01), floor), box((11, 2.6, 0.08), (6.8, 20.7, 0.01), floor)]
    b += [box((10.2, 9, 0.1), (0, 4.5, C + 0.05), ceil), box((2.8, 13.2, 0.1), (0, 15.5, C + 0.05), ceil), box((11, 2.8, 0.1), (6.8, 20.7, C + 0.05), ceil)]
    walls = [((-5, 0.3), (-3, 0.3)), ((3, 0.3), (5, 0.3)), ((-5, 0.3), (-5, 9)), ((5, 0.3), (5, 9)), ((-5, 9), (-1.3, 9)), ((1.3, 9), (5, 9)), ((-1.3, 9), (-1.3, 22)), ((1.3, 9), (1.3, 19.4)), ((-1.3, 22), (12.3, 22)), ((1.3, 19.4), (12.3, 19.4))]
    for p, q in walls:
        b += [panel(p, q, 0, C, 0.16, wall), panel(p, q, 0, 1.05, 0.2, dado), panel(p, q, 1.05, 1.12, 0.24, frame)]
    for y in (1.5, 3, 4.5, 6, 7.5):
        b.append(box((10, 0.03, 0.006), (0, y, F + 0.002), line))
    b += [box((0.03, 9, 0.006), (x, 4.5, F + 0.002), line) for x in (-3, -1, 1, 3)]
    b += [both(box((0.1, 13, 0.006), (1.0, 15.5, F + 0.003), line)), both(box((3.2, 0.3, 0.05), (2.3, 3, C - 0.03), light, 0.01)), both(box((3.2, 0.3, 0.05), (2.3, 6.4, C - 0.03), light, 0.01)),
          [cyl(0.16, 0.04, (0, y, C - 0.02), light, seg=16) for y in (10.5, 13, 15.5, 18, 20.7)], [cyl(0.16, 0.04, (x, 20.7, C - 0.02), light, seg=16) for x in (3.2, 6.2, 9.2)]]
    # 왼쪽 벽: 우편함
    for i in range(10):
        for j in range(5):
            b.append(box((0.3, 0.4, 0.2), (-4.78, 2.1 + i * 0.43, 0.86 + j * 0.23), steel, 0.012))
            b.append(box((0.02, 0.2, 0.02), (-4.62, 2.1 + i * 0.43, 0.9 + j * 0.23), dark))
    b += [box((0.36, 4.5, 0.08), (-4.78, 4.03, 0.7), dark), box((0.36, 4.5, 0.08), (-4.78, 4.03, 1.96), dark), [box((0.02, 0.24, 0.16), (-4.6, 2.1 + i * 0.43, 0.88 + j * 0.23), paper, rot=(0, 0.5, 0)) for i, j in ((1, 2), (4, 0), (7, 3))]]
    # 오른쪽 벽: 승강기 두 대
    for y in (3.0, 5.9):
        b += [box((0.26, 1.7, 2.5), (4.86, y, 1.25), steel, 0.02), box((0.3, 0.02, 2.15), (4.84, y, 1.1), dark), both([])]
        b += [box((0.32, 1.24, 2.16), (4.86, y, 1.1), frame, 0.01), box((0.335, 0.012, 2.12), (4.86, y, 1.1), dark), box((0.04, 0.42, 0.16), (4.7, y, 2.62), dark), box((0.05, 0.1, 0.07), (4.69, y, 2.62), mat('boteyered', (0.5, 0.02, 0.01), 0.4, glow=(1, 0.12, 0.03), strength=5)), box((0.05, 0.14, 0.4), (4.88, y + 1.15, 1.2), steel, 0.01), box((0.07, 0.05, 0.05), (4.86, y + 1.15, 1.26), warm)]
    # 경비실 책상, 의자, 화분, 알림판, 눈 치우는 삽
    b += [box((2.2, 0.6, 1.05), (-3.3, 7.9, 0.55), wood, 0.03), box((2.4, 0.75, 0.06), (-3.3, 7.9, 1.1), stone, 0.02), box((0.5, 0.06, 0.34), (-3.0, 8.0, 1.34), dark, 0.02), box((0.1, 0.1, 0.16), (-3.0, 8.0, 1.17), dark), cyl(0.06, 0.13, (-3.9, 7.8, 1.2), red, seg=12)]
    b += [box((1.9, 0.5, 0.1), (3.5, 8.45, 0.46), wood, 0.03), both([]), [box((0.08, 0.44, 0.42), (x, 8.45, 0.22), dark) for x in (2.75, 4.25)]]
    b += [box((1.9, 0.05, 1.1), (3.1, 8.88, 1.85), wood, 0.02), box((1.76, 0.06, 0.98), (3.1, 8.86, 1.85), leaf), [box((0.34, 0.07, 0.44), (2.45 + i * 0.43, 8.85, 1.84 + (0.1 if i % 2 else -0.04)), paper, rot=(0, 0.05 * (i - 1), 0)) for i in range(4)]]
    for x, y in ((-4.5, 0.6), (4.5, 0.6), (1.75, 8.5)):
        b.append(cyl(0.24, 0.42, (x, y, 0.26), stone, r2=0.3, seg=18, bevel=0.02))
        rnd = random.Random(int(x * 10))
        for i in range(11):
            a = i * 2.4
            b.append(tube([(x, y, 0.45), (x + 0.16 * math.cos(a), y + 0.16 * math.sin(a), 0.85 + rnd.random() * 0.3), (x + 0.4 * math.cos(a), y + 0.4 * math.sin(a), 0.95 + rnd.random() * 0.4)], [0.014, 0.05, 0.004], leaf, 5))
    b += [tube([(-1.75, 8.75, 0.1), (-1.68, 8.82, 1.35)], 0.016, wood, 8), box((0.34, 0.03, 0.4), (-1.75, 8.74, 0.24), blue, 0.01, (0.1, 0, 0))]
    # 복도의 다른 문
    for s, y in ((-1, 11.5), (1, 12.8), (-1, 16.2), (1, 16.9)):
        x = s * 1.2
        b += [box((0.08, 1.12, 2.2), (x, y, 1.1), frame, 0.01), box((0.1, 0.96, 2.08), (x, y, 1.05), other, 0.015), box((0.14, 0.05, 0.2), (x - s * 0.03, y + 0.36, 1.05), dark, 0.01), cyl(0.014, 0.01, (x - s * 0.055, y, 1.55), dark, 'X', seg=10)]
    for x in (4.2, 7.7):
        b += [box((1.12, 0.08, 2.2), (x, 19.5, 1.1), frame, 0.01), box((0.96, 0.1, 2.08), (x, 19.5, 1.05), other, 0.015), box((0.05, 0.14, 0.2), (x + 0.36, 19.53, 1.05), dark, 0.01)]
    b += [box((0.16, 0.05, 0.5), (-0.9, 21.88, 1.3), red, 0.02), cyl(0.085, 0.46, (-0.75, 21.75, 0.3), red, seg=14, bevel=0.03)]
    # 집 현관: 문틀, 안쪽 신발장과 따뜻한 불
    X = 12.3
    b += [panel((X, 19.4), (X, 20.15), 0, C, 0.16, wall), panel((X, 21.25), (X, 22), 0, C, 0.16, wall), panel((X, 20.15), (X, 21.25), 2.2, C, 0.16, wall), box((0.26, 0.09, 2.24), (X, 20.14, 1.12), frame, 0.01), box((0.26, 0.09, 2.24), (X, 21.26, 1.12), frame, 0.01), box((0.26, 1.2, 0.09), (X, 20.7, 2.22), frame, 0.01)]
    b += [box((0.95, 1.7, 0.02), (X - 0.72, 20.7, F + 0.01), rubber, 0.005), box((0.55, 0.95, 0.025), (X - 0.6, 20.7, F + 0.02), red, 0.005)]
    b += [box((3.4, 3.2, 0.08), (X + 1.8, 20.7, 0.0), floor), box((2.0, 3.2, 0.2), (X + 2.6, 20.7, 0.1), wood, 0.01), box((3.4, 3.2, 0.1), (X + 1.8, 20.7, 2.5), ceil), panel((X, 19.1), (X + 3.5, 19.1), 0, 2.5, 0.1, wall), panel((X, 22.3), (X + 3.5, 22.3), 0, 2.5, 0.1, wall), panel((X + 3.5, 19.1), (X + 3.5, 22.3), 0, 2.5, 0.1, wall),
          box((1.1, 0.36, 2.2), (X + 0.9, 22.05, 1.15), wood, 0.02), box((1.12, 0.02, 0.05), (X + 0.9, 21.86, 1.0), dark), cyl(0.2, 0.07, (X + 1.5, 20.7, 2.42), warm, seg=18), box((0.05, 0.9, 0.7), (X + 3.42, 20.7, 1.5), wood, 0.01), box((0.06, 0.78, 0.58), (X + 3.41, 20.7, 1.5), yellow), ball(0.14, (X + 3.37, 20.7, 1.52), red, (0.2, 1, 1), 12)]
    b += [[box((0.24, 0.1, 0.08), (X + 0.65, 20.3 + i * 0.14, 0.09), m, 0.03) for i, m in enumerate((red, red, blue, blue, dark, dark))]]
    # 문 앞: 어린이 자전거, 우산, 택배 상자
    bx, by = 10.2, 21.6
    b += [[tube([(bx + dx + 0.2 * math.cos(a), by, 0.26 + 0.2 * math.sin(a)) for a in (2 * PI * k / 20 for k in range(21))], 0.026, rubber, 7) for dx in (-0.36, 0.36)], tube([(bx - 0.36, by, 0.26), (bx - 0.1, by, 0.3), (bx + 0.24, by, 0.56), (bx + 0.36, by, 0.26)], 0.022, red, 8), tube([(bx - 0.36, by, 0.26), (bx - 0.14, by, 0.58), (bx + 0.24, by, 0.56)], 0.022, red, 8), tube([(bx + 0.24, by, 0.56), (bx + 0.2, by, 0.78)], 0.018, steel, 8), tube([(bx + 0.18, by - 0.2, 0.8), (bx + 0.22, by, 0.78), (bx + 0.18, by + 0.2, 0.8)], 0.018, rubber, 8), box((0.2, 0.13, 0.05), (bx - 0.16, by, 0.64), rubber, 0.02), [cyl(0.07, 0.03, (bx - 0.36, by + s * 0.12, 0.13), rubber, 'Y', seg=12) for s in (-1, 1)]]
    b += [box((0.42, 0.34, 0.3), (11.7, 19.75, 0.2), cart, 0.01), box((0.3, 0.26, 0.2), (11.68, 19.74, 0.45), cart, 0.01, (0, 0, 0.2)), box((0.43, 0.05, 0.305), (11.7, 19.75, 0.2), yellow), tube([(11.95, 21.8, 0.06), (11.98, 21.88, 0.8), (11.93, 21.9, 0.86)], [0.03, 0.045, 0.012], blue, 8)]
    o = cut(join(b, 'home', smooth=35), 0.9)
    # 움직이는 문
    gl = [join([box((1.42, 0.05, 2.65), (s * 0.72, 0.1, 1.38), glass), box((0.06, 0.08, 2.65), (s * 0.05, 0.1, 1.38), frame), box((0.06, 0.08, 2.65), (s * 1.4, 0.1, 1.38), frame), box((1.42, 0.08, 0.1), (s * 0.72, 0.1, 0.1), frame), box((0.03, 0.12, 0.6), (s * 0.14, 0.1, 1.15), steel, 0.01)], f'slide_{t}', smooth=35) for s, t in ((-1, 'l'), (1, 'r'))]
    hd = join([box((0.07, 1.0, 2.1), (X - 0.02, 20.7, 1.12), door, 0.012), [box((0.012, 0.78, h), (X - 0.06, 20.7, z), door, 0.005) for h, z in ((0.8, 0.62), (0.75, 1.62))], box((0.05, 0.08, 0.34), (X - 0.075, 20.33, 1.1), dark, 0.015), box((0.012, 0.05, 0.1), (X - 0.104, 20.33, 1.2), mat('bulblock', (0.1, 0.3, 0.6), 0.3, glow=(0.3, 0.7, 1), strength=3)), tube([(X - 0.1, 20.33, 1.02), (X - 0.14, 20.36, 1.0), (X - 0.14, 20.5, 1.0)], 0.014, steel, 8), cyl(0.016, 0.02, (X - 0.06, 20.7, 1.5), steel, 'X', seg=12),
               [ball(0.055, (X - 0.09, 20.7 + 0.19 * math.cos(a), 1.75 + 0.19 * math.sin(a)), leaf, (0.7, 1, 1), 8) for a in (k * PI / 8 for k in range(16))], [ball(0.025, (X - 0.13, 20.7 + 0.19 * math.cos(a), 1.75 + 0.19 * math.sin(a)), red, seg=8) for a in (k * PI / 2.5 for k in range(5))], box((0.02, 0.16, 0.08), (X - 0.12, 20.7, 1.57), red, 0.01)], 'homedoor', (X, 21.2, 0), 35)
    for p in gl + [hd]:
        cut(p, 0.9)
    bake([o, hd], 1.1, 32, 0.8)
    for p in gl:
        a = p.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
        for d in a.data:
            d.color = (1, 1, 1, 1)
    return [o, hd] + gl


def gates():
    """건물에 붙이는 입구, 지하철 출입구, 매점. 앞은 -Y."""
    steel = mat('gsteel', (0.42, 0.44, 0.46), 0.35, 0.7)
    dark = mat('gdark', (0.05, 0.055, 0.065), 0.5, 0.2)
    conc = mat('gconcrete', (0.36, 0.36, 0.37), 0.9)
    glow = mat('roomlight', (1, 0.95, 0.85), 0.3, glow=(1, 0.86, 0.66), strength=1.1)
    lit = mat('glowwall', (0.6, 0.5, 0.38), 0.6, glow=(1, 0.75, 0.48), strength=0.34)
    glass = mat('shopglass', (0.75, 0.8, 0.85), 0.05, alpha=0.14)
    wood = mat('shelfwood', (0.5, 0.31, 0.15), 0.6)
    cols = [mat(f'book{i}', c, 0.7) for i, c in enumerate([(0.7, 0.08, 0.06), (0.05, 0.25, 0.55), (0.85, 0.5, 0.05), (0.07, 0.4, 0.2)])]
    e = [box((8.6, 3.6, 0.12), (0, -1.8, 0.06), conc, 0.02), box((7.4, 0.2, 3.5), (0, -0.05, 1.75), lit), box((7.9, 2.9, 0.26), (0, -1.45, 3.62), dark, 0.03), box((7.6, 2.6, 0.04), (0, -1.45, 3.47), glow), both(box((0.3, 0.3, 3.5), (3.65, -2.6, 1.75), steel, 0.03)), box((6.6, 0.16, 1.15), (0, -2.7, 4.3), dark, 0.03),
         both(box((0.4, 0.5, 3.5), (3.55, -0.2, 1.75), conc, 0.02)), [box((0.08, 0.14, 3.0), (x, -0.25, 1.6), steel) for x in (-3.3, -1.7, -0.04, 0.04, 1.7, 3.3)], [box((6.6, 0.14, 0.08), (0, -0.25, z), steel) for z in (0.2, 2.5, 3.1)], both(box((1.5, 0.03, 2.3), (0.85, -0.25, 1.35), glass)), both(box((1.5, 0.03, 2.3), (2.5, -0.25, 1.35), glass)), both(tube([(0.2, -0.34, 1.0), (0.2, -0.38, 1.0), (0.2, -0.38, 1.6), (0.2, -0.34, 1.6)], 0.018, steel, 7)), both(box((1.0, 0.45, 0.5), (3.0, -3.0, 0.35), conc, 0.04)), both(ball(0.42, (3.0, -3.0, 0.85), mat('pine', (0.028, 0.062, 0.04), 0.95), (1.2, 0.6, 0.8), 14))]
    st = [box((4.2, 9.6, 0.16), (0, 4.0, 0.08), conc, 0.02), both(box((0.24, 8.6, 1.0), (1.75, 4.2, 0.6), conc, 0.03)), both(box((0.05, 8.3, 1.5), (1.75, 4.2, 1.85), glass)), [both(box((0.1, 0.1, 2.9), (1.75, y, 1.5), steel)) for y in (0, 2.1, 4.2, 6.3, 8.4)], box((4.3, 9.4, 0.14), (0, 4.0, 3.05), dark, 0.03, (-0.02, 0, 0)), box((3.4, 0.2, 3.0), (0, 8.5, 1.5), dark), [box((3.3, 0.34, 0.16), (0, 0.5 + i * 0.34, 0.12 - i * 0.02), dark if i % 2 else conc) for i in range(6)], box((3.3, 5.6, 0.04), (0, 5.4, 0.17), mat('gblack', (0.008, 0.008, 0.01), 1)), box((0.16, 7.8, 0.05), (0, 4.3, 2.93), glow),
          box((3.9, 0.3, 0.75), (0, -0.55, 2.85), dark, 0.03), box((0.55, 0.55, 4.6), (2.75, -0.5, 2.3), dark, 0.04), both(tube([(1.4, 0.2, 1.0), (1.4, 3.5, 0.9)], 0.03, steel, 8))]
    k = [box((5, 3.2, 0.2), (0, 1.6, 0.1), conc, 0.02), box((4.8, 0.15, 2.8), (0, 3.1, 1.5), lit), both(box((0.15, 3.0, 2.8), (2.35, 1.6, 1.5), lit)), box((5.6, 4.6, 0.2), (0, 1.0, 3.0), dark, 0.03), box((5.4, 0.16, 0.8), (0, -1.25, 3.45), dark, 0.03), box((4.7, 0.5, 1.0), (0, 0.15, 0.6), wood, 0.02), box((4.9, 0.7, 0.07), (0, 0.1, 1.13), steel, 0.02), box((3.8, 0.2, 0.05), (0, 1.2, 2.88), glow)]
    rnd = random.Random(8)
    for z in (1.2, 1.65, 2.1):
        k.append(box((4.4, 0.35, 0.04), (0, 2.85, z), wood))
        k += [box((0.16, 0.2, rnd.uniform(0.18, 0.34)), (-2.05 + i * 0.216, 2.82, z + 0.17), rnd.choice(cols), 0.01) for i in range(20)]
    k += [[box((0.3, 0.3, 0.2), (-1.8 + i * 0.5, 0.0, 1.26), c, 0.02) for i, c in enumerate(cols)], cyl(0.2, 0.3, (1.4, 0.05, 1.3), steel, seg=18, bevel=0.02), cyl(0.17, 0.05, (1.4, 0.05, 1.47), dark, seg=18)]
    out = [cut(join(e, 'entrance', smooth=35), 1.0), cut(join(st, 'station', smooth=35), 1.0), cut(join(k, 'kiosk', smooth=35), 1.0)]
    for i, o in enumerate(out):
        o.location.x = i * 16
    bake(out, 1.0, 24)
    for o in out:
        o.location.x = 0
    return out


def car(name, L, W, H, hood, trunk, roofk=0.82, van=False, top=None):
    """앞은 -Y. 지붕과 앞유리에는 게임에서 눈이 쌓인다."""
    paint = mat('carpaint', (0.6, 0.6, 0.62), 0.3, 0.4)
    glass, rubber, steel = mat('carglass', (0.015, 0.02, 0.028), 0.08, 0.3), mat('rubber', (0.018, 0.018, 0.02), 0.9), mat('steel', (0.4, 0.42, 0.45), 0.35, 0.9)
    dark = mat('cardark', (0.03, 0.03, 0.035), 0.7)
    head, tail = mat('carlens', (0.7, 0.72, 0.75), 0.15, 0.2), mat('carlenstail', (0.3, 0.01, 0.01), 0.25)
    belt = H * (0.5 if van else 0.58)
    f, r = -L / 2, L / 2
    w = W / 2
    b = [loft([(f, 0, belt * 0.56, w * 0.86, belt * 0.26, 5), (f + 0.12, 0, belt * 0.6, w * 0.95, belt * 0.34, 5), (f + hood * 0.9, 0, belt * 0.63, w, belt * 0.42, 5.5), (r - trunk * 0.9, 0, belt * 0.63, w, belt * 0.44, 5.5), (r - 0.1, 0, belt * 0.62, w * 0.95, belt * 0.38, 5), (r, 0, belt * 0.6, w * 0.88, belt * 0.28, 5)], paint, 28)]
    c0, c1 = f + hood, r - trunk
    rake = 0.12 if van else 0.62
    bm = bmesh.new()
    low = [(-w * 0.94, c0), (w * 0.94, c0), (w * 0.94, c1), (-w * 0.94, c1)]
    high = [(-w * roofk, c0 + rake), (w * roofk, c0 + rake), (w * roofk, c1 - rake * 0.6), (-w * roofk, c1 - rake * 0.6)]
    rings = [[bm.verts.new((x, y, z)) for x, y in ring] for ring, z in ((low, belt * 0.98), (high, H - 0.05))]
    skin(bm, rings)
    b.append(obj(bm, glass))
    b.append(box((w * 2 * roofk, c1 - c0 - rake * 1.6, 0.08), (0, (c0 + c1 + rake * 0.4) / 2, H - 0.03), paint, 0.035))
    for t in ((0, 0.5, 1) if L < 6 else [i / 6 for i in range(7)]):
        for s in (-1, 1):
            y0, y1 = c0 + (c1 - c0) * t, c0 + rake + (c1 - c0 - rake * 1.6) * t
            b.append(tube([(s * w * 0.95, y0, belt * 0.95), (s * w * roofk * 1.005, y1, H - 0.03)], 0.04, paint, 6))
    for y in (f + L * 0.19, r - L * 0.2):
        for s in (-1, 1):
            R = 0.33 if L < 6 else 0.48
            b += [cyl(R * 1.16, 0.06, (s * (w - 0.02), y, R + 0.02), dark, 'X', seg=24), cyl(R, 0.24, (s * (w - 0.1), y, R), rubber, 'X', seg=24, bevel=0.04), cyl(R * 0.62, 0.25, (s * (w - 0.095), y, R), steel, 'X', seg=16, bevel=0.02)]
    b += [both(box((w * 0.42, 0.08, 0.15), (w * 0.62, f + 0.07, belt * 0.72), head, 0.03)), both(box((w * 0.36, 0.08, 0.15), (w * 0.66, r - 0.06, belt * 0.76), tail, 0.03)), box((w * 0.9, 0.05, 0.16), (0, f + 0.0, belt * 0.5), dark, 0.02), box((0.5, 0.02, 0.11), (0, f - 0.01, belt * 0.34), mat('carplate', (0.75, 0.76, 0.74), 0.6)), box((0.5, 0.02, 0.11), (0, r + 0.0, belt * 0.5), mat('carplate', (0.75, 0.76, 0.74), 0.6)), both(box((0.16, 0.1, 0.12), (w + 0.07, c0 + 0.25, belt + 0.06), paint, 0.03)), box((W * 0.9, L * 0.9, 0.2), (0, 0, 0.24), dark)]
    if top:
        b.append(top)
    return cut(join(b, name, smooth=40), 0.7)


def street():
    steel, iron = mat('steel', (0.4, 0.42, 0.45), 0.35, 0.9), mat('iron', (0.05, 0.055, 0.06), 0.5, 0.6)
    bulb = mat('bulb', (1, 0.8, 0.55), 0.3, glow=(1, 0.66, 0.32), strength=7)
    glass = mat('shopglass', (0.75, 0.8, 0.85), 0.05, alpha=0.14)
    wood = mat('wood', (0.2, 0.1, 0.045), 0.75)
    red = mat('glowred', (0.4, 0.02, 0.01), 0.4, glow=(1, 0.08, 0.02), strength=7)
    off = mat('iron2', (0.02, 0.03, 0.02), 0.5)
    ad = mat('glowad', (0.4, 0.5, 0.65), 0.5, glow=(0.5, 0.72, 1), strength=0.8)
    cars = [car('sedan', 4.7, 1.84, 1.45, 1.35, 0.95), car('suv', 4.6, 1.9, 1.72, 1.2, 0.3, 0.86), car('van', 4.9, 1.92, 2.0, 0.75, 0.12, 0.9, True), car('bus', 10.8, 2.5, 3.2, 0.12, 0.1, 0.97, True)]
    lamp = join([cyl(0.16, 0.9, (0, 0, 0.45), iron, r2=0.11, bevel=0.02), cyl(0.085, 7.4, (0, 0, 4.4), iron, r2=0.055, seg=12), tube([(0, 0, 8.0), (0, 0.3, 8.35), (0, 1.0, 8.5), (0, 2.0, 8.52)], 0.045, iron, 8), box((0.26, 0.7, 0.1), (0, 2.1, 8.5), iron, 0.03), box((0.2, 0.55, 0.03), (0, 2.1, 8.44), bulb)], 'roadlamp')
    signal = join([cyl(0.1, 5.6, (0, 0, 2.8), iron, seg=12), tube([(0, 0, 5.4), (0, 3.6, 5.6)], 0.055, iron, 8), box((1.35, 0.24, 0.42), (0, 3.3, 5.55), iron, 0.05, (0, 0, PI / 2)), cyl(0.14, 0.05, (-0.13, 3.72, 5.55), red, 'X', seg=16), [cyl(0.14, 0.05, (-0.13, y, 5.55), off, 'X', seg=16) for y in (3.3, 2.88)], box((0.3, 0.26, 0.7), (0, -0.22, 2.7), iron, 0.03), box((0.2, 0.04, 0.22), (0, -0.36, 2.86), red, 0.01)], 'signal')
    sh = join([box((4.6, 1.7, 0.1), (0, 0, 0.05), mat('gconcrete', (0.36, 0.36, 0.37), 0.9), 0.01), box((4.8, 1.9, 0.12), (0, 0, 2.6), iron, 0.03), [box((0.08, 0.08, 2.5), (x, 0.75, 1.3), steel) for x in (-2.2, 0, 2.2)], both(box((2.1, 0.03, 2.0), (1.1, 0.75, 1.35), glass)), box((0.1, 1.3, 2.0), (2.25, 0.05, 1.3), ad, 0.02), box((2.6, 0.42, 0.07), (-0.5, 0.45, 0.48), wood, 0.02), both([box((0.06, 0.36, 0.45), (1.0, 0.45, 0.24), iron)]), cyl(0.05, 3.0, (-2.7, -0.5, 1.5), iron, seg=10), box((0.06, 0.5, 0.6), (-2.7, -0.5, 2.8), mat('boardblue', (0.04, 0.2, 0.5), 0.6), 0.02)], 'shelter')
    out = cars + [lamp, signal, sh]
    for i, o in enumerate(out):
        o.location.x = i * 14
    bake(out, 0.7, 24)
    for o in out:
        o.location.x = 0
    return out


def folk():
    import importlib
    sys.argv = ['actors.py', OUT, '', 'none']
    person = importlib.import_module('actors').person
    specs = [
        ('doctor', 1.68, (0.78, 0.8, 0.82), None, (0.06, 0.3, 0.42), (0.1, 0.16, 0.22)), ('fighter', 1.76, (0.75, 0.24, 0.03), (0.6, 0.04, 0.03), (0.8, 0.7, 0.1), (0.1, 0.08, 0.05)),
        ('staff', 1.72, (0.03, 0.06, 0.18), (0.02, 0.04, 0.12), (0.5, 0.5, 0.52), (0.03, 0.035, 0.06)), ('clerk', 1.63, (0.06, 0.3, 0.16), None, (0.75, 0.7, 0.6), (0.06, 0.06, 0.07)),
        ('grandpa', 1.66, (0.2, 0.15, 0.11), (0.3, 0.27, 0.24), (0.35, 0.1, 0.08), (0.08, 0.07, 0.07))]
    out = []
    for i, s in enumerate(specs):
        parts = person(*s, True, True)
        for p in parts:
            p.location.x += i * 2
        out += parts
    bake(out, 0.25, 24)
    bodies = {o.name: o for o in out}
    for o in out:
        if '_arm_' in o.name:
            b = bodies[o.name.split('_')[0]]
            o.parent = b
            o.matrix_parent_inverse = b.matrix_world.inverted()
    return out


for name, make, eye, target in (('home', home, (9, -13, 4.5), (0, 3, 1.8)), ('gates', gates, (4, -14, 4), (0, 0, 2)), ('street', street, (16, -17, 7), (12, 0, 1)), ('folk', folk, (4, 7, 1.8), (4, 0, 0.9))):
    if ONLY and name not in ONLY.split(','):
        continue
    reset()
    parts = make()
    save(f'{OUT}/{name}.glb', parts)
    if SHOT:
        if name in ('gates', 'street'):
            for o, x in zip(parts, (-9, 0, 8) if name == 'gates' else (0, 3, 6, 10, 14, 17, 22)):
                o.location.x = x
        look(f'{SHOT}/{name}.png', eye, target, lens=35)
        if name == 'home':
            for i, (e, t) in enumerate((((-0.5, 0.8, 1.7), (2, 8, 1.3)), ((3.2, 20.6, 1.6), (12, 20.8, 1.1)))):
                look(f'{SHOT}/home{i}.png', e, t, lens=22)
