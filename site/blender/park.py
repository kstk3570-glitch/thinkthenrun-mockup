"""보라매공원: 전시 비행기, 나무, 팔각정, 가로등, 소품, 돌봄교실, 주변 건물"""
import json
import math
import os
import random
import sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

OUT = sys.argv[1]
SHOT = sys.argv[2] if len(sys.argv) > 2 else None
ONLY = sys.argv[3] if len(sys.argv) > 3 else None
HERE = os.path.dirname(os.path.abspath(__file__))
PI = math.pi


def noise(p, k):
    return math.sin(p.x * 1.3 * k + 1.7) * math.sin(p.y * 0.9 * k + p.z * 0.8 + 0.4) + 0.6 * math.sin(p.x * 2.1 * k - p.y * 1.7 * k + 2.1)


def camo(p):
    n = noise(p, 0.8)
    return (1.5, 1.1, 0.62) if n > 0.45 else (0.62, 0.85, 0.5) if n > -0.25 else (0.34, 0.5, 0.3)


def air_kit():
    return dict(
        silver=mat('silver', (0.5, 0.52, 0.55), 0.34, 0.85), paint=mat('camo', (0.26, 0.26, 0.2), 0.65), grey=mat('airgrey', (0.34, 0.37, 0.4), 0.55, 0.1),
        dark=mat('airdark', (0.03, 0.03, 0.035), 0.6, 0.3), glass=mat('airglass', (0.03, 0.045, 0.06), 0.06, 0.4), rubber=mat('rubber', (0.018, 0.018, 0.02), 0.9),
        red=mat('airred', (0.6, 0.03, 0.03), 0.5), white=mat('airwhite', (0.75, 0.76, 0.78), 0.5), blue=mat('airblue', (0.03, 0.08, 0.35), 0.5), olive=mat('olive', (0.1, 0.115, 0.06), 0.7))


def taegeuk(k, x, y, z, side, r=0.32):
    """공군 표식: 흰 바탕 막대 위의 빨강, 파랑 원"""
    a = 'X'
    return [box((0.012, r * 3.6, r * 0.62), (x, y, z), k['white']), cyl(r, 0.02, (x, y, z), k['white'], a), cyl(r * 0.86, 0.026, (x, y, z), k['blue'], a),
            place(box((0.03, r * 1.55, r * 0.72), (0, 0, 0), k['red'], r * 0.3), (x, y, z + r * 0.33))]


def gear(k, x, y, top, r=0.3, w=0.18):
    return [cyl(r, w, (x, y, r), k['rubber'], 'X', bevel=0.04), cyl(r * 0.5, w + 0.03, (x, y, r), k['silver'], 'X'), tube([(x + w * 0.9, y, r), (x + w * 0.9, y, top)], 0.05, k['silver'], 8)]


def f4():
    k = air_kit()
    p, d = k['paint'], k['dark']
    return [
        loft([(8.6, 0, 2.25, 0.05, 0.05), (8.0, 0, 2.28, 0.28, 0.28), (7.0, 0, 2.35, 0.5, 0.52), (5.5, 0, 2.5, 0.6, 0.72), (3.5, 0, 2.6, 0.72, 0.85, 2.3), (1, 0, 2.55, 1.0, 0.8, 2.8), (-3, 0, 2.55, 1.05, 0.78, 2.8), (-5.5, 0, 2.65, 0.8, 0.62, 2.6), (-8.2, 0, 2.85, 0.16, 0.32)], p, 28),
        both(loft([(4.0, 0.98, 2.55, 0.32, 0.62, 4), (1.5, 1.12, 2.5, 0.42, 0.66, 3.5), (-2, 1.05, 2.45, 0.45, 0.62, 3), (-5.0, 0.68, 2.3, 0.45, 0.46)], p, 20)), both(loft([(4.02, 0.98, 2.55, 0.26, 0.54, 4), (3.7, 0.98, 2.55, 0.26, 0.54, 4)], d, 20)),
        both(cyl(0.45, 0.7, (0.62, -5.2, 2.3), d, 'Y', r2=0.5)), both(cyl(0.36, 0.72, (0.62, -5.24, 2.3), k['rubber'], 'Y')),
        loft([(5.9, 0, 2.95, 0.1, 0.05), (5.2, 0, 3.15, 0.38, 0.36), (4.2, 0, 3.25, 0.42, 0.42), (2.5, 0, 3.25, 0.42, 0.4), (1.6, 0, 3.15, 0.3, 0.2)], k['glass'], 20), box((0.9, 0.1, 0.5), (0, 3.75, 3.28), p, 0.04),
        loft([(1.9, 0, 3.2, 0.34, 0.24), (-3, 0, 3.1, 0.3, 0.2), (-6, 0, 3.1, 0.12, 0.12)], p, 16),
        both(wing((0.9, 2.2, -4.2, 2.15), (4.1, -1.6, -4.5, 2.15), p, 0.26, 0.14)), both(wing((4.1, -1.3, -4.5, 2.15), (5.8, -3.2, -5.1, 2.55), p, 0.14, 0.06)),
        both(wing((0.4, -5.3, -7.7, 2.95), (2.7, -7.1, -8.3, 2.3), p, 0.14, 0.06)), fin((3.1, -4.6, -7.9, 0), (5.0, -7.2, -8.5, 0), p, 0.2),
        both(taegeuk(k, 1.56, 0.4, 2.6, 1)), both(loft([(2.0, 2.6, 1.6, 0.05, 0.05), (1.3, 2.6, 1.6, 0.27, 0.27), (-2.3, 2.6, 1.6, 0.27, 0.27), (-3.6, 2.6, 1.6, 0.05, 0.05)], k['grey'], 14)), both(box((0.08, 1.4, 0.4), (2.6, -0.7, 1.95), p)),
        both(gear(k, 2.1, -1.6, 2.1, 0.38, 0.2)), gear(k, -0.05, 5.6, 2.0, 0.24, 0.14)], camo


def f86():
    k = air_kit()
    s = k['silver']
    return [
        loft([(5.6, 0, 1.95, 0.36, 0.34), (5.3, 0, 1.96, 0.44, 0.44), (3.5, 0, 2.0, 0.56, 0.66), (1, 0, 2.05, 0.66, 0.8), (-2, 0, 2.1, 0.6, 0.72), (-4.4, 0, 2.15, 0.38, 0.42)], s, 28), loft([(5.62, 0, 1.95, 0.29, 0.27), (5.0, 0, 1.95, 0.25, 0.22)], k['dark'], 20), box((0.5, 0.5, 0.28), (0, 5.42, 2.3), k['dark'], 0.13),
        cyl(0.33, 0.1, (0, -4.42, 2.15), k['dark'], 'Y'),
        loft([(3.2, 0, 2.55, 0.1, 0.05), (2.6, 0, 2.8, 0.36, 0.34), (1.6, 0, 2.86, 0.38, 0.4), (0.6, 0, 2.8, 0.3, 0.3), (0.1, 0, 2.7, 0.15, 0.15)], k['glass'], 20), box((0.8, 0.07, 0.4), (0, 2.25, 2.85), s, 0.03),
        loft([(0.5, 0, 2.7, 0.3, 0.26), (-2.5, 0, 2.7, 0.2, 0.2), (-4.4, 0, 2.6, 0.06, 0.08)], s, 14),
        both(wing((0.5, 1.9, -0.9, 1.7), (5.4, -2.1, -3.4, 1.95), s, 0.24, 0.1)), both(wing((0.2, -2.8, -4.3, 2.65), (2.0, -4.3, -5.0, 2.95), s, 0.12, 0.05)), fin((2.5, -2.0, -4.3, 0), (4.5, -4.2, -5.1, 0), s, 0.16),
        both(wing((3.0, 0.0, -2.0, 1.845), (3.7, -0.55, -2.35, 1.88), mat('stripe', (0.8, 0.5, 0.03), 0.5), 0.2, 0.18)),
        both(taegeuk(k, 0.63, -1.0, 2.15, 1, 0.3)), both(gear(k, 1.3, -0.2, 1.7, 0.32)), gear(k, -0.05, 4.3, 1.6, 0.22, 0.13)], None


def f5():
    k = air_kit()
    g = k['grey']
    return [
        loft([(7.4, 0, 1.9, 0.03, 0.03), (6.5, 0, 1.92, 0.2, 0.18), (5, 0, 1.98, 0.38, 0.38), (3, 0, 2.0, 0.5, 0.55, 2.3), (0, 0, 1.98, 0.68, 0.5, 2.8), (-4, 0, 2.0, 0.62, 0.45, 2.8), (-6.2, 0, 2.05, 0.5, 0.32, 2.5)], g, 26),
        both(loft([(1.9, 0.68, 2.0, 0.18, 0.34, 3.5), (0, 0.72, 2.0, 0.24, 0.38, 3), (-3, 0.55, 2.0, 0.28, 0.36), (-6.3, 0.3, 2.03, 0.26, 0.27)], g, 16)), both(loft([(1.92, 0.68, 2.0, 0.13, 0.28, 3.5), (1.7, 0.68, 2, 0.13, 0.28, 3.5)], k['dark'], 14)), both(cyl(0.22, 0.4, (0.28, -6.35, 2.03), k['dark'], 'Y')),
        loft([(4.8, 0, 2.3, 0.1, 0.05), (4.0, 0, 2.52, 0.32, 0.32), (2.5, 0, 2.66, 0.34, 0.36), (0.9, 0, 2.66, 0.32, 0.32), (0.3, 0, 2.5, 0.2, 0.18)], k['glass'], 18), box((0.72, 0.08, 0.42), (0, 2.6, 2.62), g, 0.03),
        loft([(0.7, 0, 2.5, 0.3, 0.26), (-3, 0, 2.4, 0.2, 0.18), (-6, 0, 2.3, 0.1, 0.1)], g, 14),
        both(wing((0.6, 1.0, -2.6, 1.72), (3.9, -1.9, -2.9, 1.72), g, 0.18, 0.08)), both(loft([(0.2, 4.0, 1.72, 0.03, 0.03), (-0.6, 4.0, 1.72, 0.2, 0.2), (-3.0, 4.0, 1.72, 0.2, 0.2), (-4.2, 4.0, 1.72, 0.03, 0.03)], k['red'], 14)),
        both(wing((0.5, -4.6, -6.1, 1.85), (2.2, -5.7, -6.5, 1.8), g, 0.1, 0.05)), fin((2.3, -3.6, -6.0, 0), (4.0, -5.4, -6.3, 0), g, 0.16),
        both(taegeuk(k, 0.97, -0.6, 2.02, 1, 0.24)), both(gear(k, 1.5, -1.3, 1.7, 0.28)), gear(k, -0.05, 4.2, 1.7, 0.2, 0.12)], None


def t33():
    k = air_kit()
    s, o = k['silver'], mat('trainer', (0.75, 0.22, 0.03), 0.5)
    return [
        loft([(5.6, 0, 1.75, 0.04, 0.04), (5.0, 0, 1.78, 0.28, 0.28), (3.5, 0, 1.88, 0.5, 0.58), (1, 0, 1.95, 0.6, 0.72), (-2, 0, 2.0, 0.5, 0.6), (-5.3, 0, 2.1, 0.28, 0.3)], s, 26), loft([(5.62, 0, 1.75, 0.045, 0.045), (4.6, 0, 1.805, 0.36, 0.37)], o, 20),
        both(loft([(1.9, 0.6, 1.8, 0.16, 0.36, 3), (0, 0.62, 1.85, 0.2, 0.4, 3), (-2.5, 0.4, 1.9, 0.15, 0.3)], s, 14)), both(box((0.2, 0.05, 0.55), (0.6, 1.9, 1.8), k['dark'], 0.02)), cyl(0.25, 0.1, (0, -5.32, 2.1), k['dark'], 'Y'),
        loft([(3.8, 0, 2.35, 0.1, 0.05), (3.2, 0, 2.55, 0.34, 0.32), (1.4, 0, 2.7, 0.38, 0.4), (-0.3, 0, 2.62, 0.32, 0.3), (-0.8, 0, 2.5, 0.15, 0.15)], k['glass'], 20), box((0.78, 0.06, 0.4), (0, 1.6, 2.68), s, 0.03),
        both(wing((0.5, 1.4, -1.5, 1.65), (5.5, 0.6, -0.6, 1.95), s, 0.26, 0.12)), both(loft([(2.6, 5.7, 1.95, 0.03, 0.03), (1.7, 5.7, 1.95, 0.32, 0.32), (-1.0, 5.7, 1.95, 0.32, 0.32), (-2.5, 5.7, 1.95, 0.03, 0.03)], o, 16)),
        both(wing((0.2, -3.9, -5.1, 2.3), (2.3, -4.3, -5.0, 2.35), s, 0.12, 0.06)), fin((2.4, -3.3, -5.2, 0), (4.1, -4.4, -5.3, 0), o, 0.16),
        both(taegeuk(k, 0.56, -2.0, 2.0, 1, 0.26)), both(gear(k, 1.4, -0.3, 1.7, 0.3)), gear(k, -0.05, 4.1, 1.6, 0.22, 0.13)], None


def c123():
    k = air_kit()
    p, d = k['paint'], k['dark']
    o = [
        loft([(11.3, 0, 2.4, 0.15, 0.15), (10.8, 0, 2.45, 0.85, 0.8, 2.3), (9.5, 0, 2.65, 1.35, 1.35, 2.5), (7.5, 0, 2.8, 1.55, 1.65, 2.6), (-2, 0, 2.8, 1.55, 1.65, 2.6), (-6, 0, 3.4, 1.2, 1.25, 2.5), (-10, 0, 4.1, 0.55, 0.65), (-12, 0, 4.4, 0.12, 0.25)], p, 32),
        box((1.7, 0.5, 0.55), (0, 9.72, 3.62), k['glass'], 0.1, (-0.75, 0, 0)), both(box((0.06, 1.0, 0.5), (1.32, 8.75, 3.7), k['glass'], 0.02, (0, 0.28, 0))), [both(cyl(0.2, 0.05, (1.54, y, 3.1), k['glass'], 'X')) for y in (5.5, 3.8, -0.5, -2.0)],
        both(box((0.03, 0.9, 1.5), (1.56, 6.9, 2.4), k['olive'], 0.01)), box((2.6, 4.6, 0.5), (0, 1.2, 4.45), p, 0.2),
        both(wing((0.0, 3.0, -1.2, 4.75), (5.2, 3.0, -1.2, 4.75), p, 0.55, 0.52)), both(wing((5.2, 3.0, -1.2, 4.75), (16.5, 1.9, -0.1, 5.35), p, 0.52, 0.22)),
        both(wing((0.1, -8.9, -11.6, 4.9), (6.0, -9.5, -11.2, 5.0), p, 0.26, 0.12)), fin((4.6, -6.5, -11.9, 0), (9.3, -10.0, -12.3, 0), p, 0.36), both(taegeuk(k, 1.57, -3.2, 3.0, 1, 0.42)),
        both(box((0.75, 3.2, 0.9), (1.75, 1.2, 1.2), p, 0.28)), gear(k, 0.25, 8.7, 1.3, 0.42, 0.25), both(gear(k, 1.95, 2.0, 1.0, 0.55, 0.32)), both(gear(k, 1.95, 0.5, 1.0, 0.55, 0.32)),
    ]
    for s in (-1, 1):
        x = s * 4.6
        o += [loft([(5.0, x, 4.3, 0.55, 0.55), (4.8, x, 4.3, 0.74, 0.74), (3.0, x, 4.32, 0.78, 0.8), (0, x, 4.4, 0.6, 0.62), (-2.6, x, 4.5, 0.12, 0.15)], p, 20), cyl(0.56, 0.06, (x, 5.0, 4.3), d, 'Y'), loft([(5.0, x, 4.3, 0.22, 0.22), (5.5, x, 4.3, 0.16, 0.16), (5.7, x, 4.3, 0.03, 0.03)], k['silver'], 12)]
        for j in range(3):
            a = 0.5 + j * 2 * PI / 3
            o.append(box((0.3, 0.05, 2.1), (x + 1.15 * math.sin(a), 5.35, 4.3 + 1.15 * math.cos(a)), d, 0.02, (0, a, 0), taper=0.6))
        x = s * 8.2
        o += [loft([(3.2, x, 3.9, 0.3, 0.3), (2.9, x, 3.9, 0.4, 0.4), (0.3, x, 3.9, 0.4, 0.4), (-0.6, x, 3.95, 0.25, 0.25)], k['grey'], 16), cyl(0.3, 0.05, (x, 3.2, 3.9), d, 'Y'), box((0.14, 1.8, 0.75), (x, 1.2, 4.5), p, 0.04)]
    return o, camo


def uh1():
    k = air_kit()
    g, d = k['olive'], k['dark']
    return [
        loft([(3.9, 0, 1.25, 0.2, 0.18), (3.5, 0, 1.35, 0.7, 0.5, 2.3), (2.6, 0, 1.55, 1.05, 0.85, 2.8), (1.5, 0, 1.68, 1.15, 1.0, 3.2), (-0.8, 0, 1.68, 1.15, 1.0, 3.2), (-1.8, 0, 1.9, 0.7, 0.72, 2.6), (-3, 0, 2.05, 0.38, 0.42), (-7.6, 0, 2.3, 0.14, 0.18)], g, 28),
        box((1.75, 0.06, 0.95), (0, 2.68, 1.98), k['glass'], 0.1, (0.72, 0, 0)), both(box((0.05, 0.85, 0.75), (1.115, 1.75, 2.0), k['glass'], 0.08)), both(box((0.05, 1.5, 1.35), (1.14, 0.25, 1.6), d, 0.08)), both(box((0.6, 0.35, 0.25), (0.5, 3.35, 1.12), k['glass'], 0.1, (0.5, 0, 0))),
        loft([(1.3, 0, 2.75, 0.4, 0.2), (0.6, 0, 2.9, 0.58, 0.38, 2.6), (-1.0, 0, 2.85, 0.5, 0.38, 2.6), (-2.2, 0, 2.6, 0.25, 0.25)], g, 18), cyl(0.2, 0.5, (0, -2.3, 2.72), d, 'Y'), cyl(0.09, 0.9, (0, 0.2, 3.5), k['silver']), box((0.5, 0.3, 0.14), (0, 0.2, 3.9), d, 0.04),
        box((0.5, 14.2, 0.06), (0, 0.2, 3.94), d, 0.02, (0, 0, 0.35)), box((2.6, 0.1, 0.06), (0, 0.2, 4.1), k['silver'], 0.02, (0, 0, 0.35)),
        fin((2.2, -6.9, -7.8, 0), (3.9, -7.8, -8.4, 0), g, 0.18), both(wing((0.1, -5.2, -5.9, 2.2), (1.3, -5.3, -5.9, 2.2), g, 0.1, 0.06)), cyl(0.06, 0.3, (0.2, -8.0, 3.6), k['silver'], 'X'), box((0.03, 0.16, 2.5), (0.34, -8.0, 3.6), d, 0.01, (0.5, 0, 0)),
        both(tube([(1.2, 2.9, 0.35), (1.2, 2.5, 0.1), (1.2, 1.5, 0.07), (1.2, -1.6, 0.07)], 0.06, d, 8)), [both(tube([(1.2, y, 0.07), (0.95, y, 0.5), (0.5, y, 0.8)], 0.045, d, 8)) for y in (1.7, -0.7)], both(taegeuk(k, 0.53, -2.5, 1.98, 1, 0.24))], None


def trees():
    """잎 떨어진 느티나무 두 종류와 눈 덮인 소나무 두 종류"""
    bark = mat('bark', (0.085, 0.062, 0.05), 0.95)
    twig = mat('twig', (0.12, 0.085, 0.07), 0.95)
    pine = mat('pine', (0.028, 0.062, 0.04), 0.95)
    out = []
    # 멀리 있는 나무는 같은 모양에서 잔가지만 뺀 가벼운 모델(far)로 바꿔 그린다.
    for n, far in ((0, False), (1, False), (0, True), (1, True)):
        rnd = random.Random(n * 7 + 3)
        parts = []

        def grow(p, d, length, r, depth):
            pts, rs = [p], [r]
            steps = 3 if depth < 2 else 2
            for i in range(steps):
                d = (d + Vector((rnd.uniform(-.2, .2), rnd.uniform(-.2, .2), rnd.uniform(-.02, .16)))).normalized()
                pts.append(pts[-1] + d * (length / steps))
                rs.append(r * (1 - 0.45 * (i + 1) / steps))
            if far and depth >= 3:
                rs = [r * 1.7 for r in rs]
            if not far or depth < 4:
                parts.append(tube(pts, rs, bark if depth < 2 else twig, [5, 3, 3, 3][depth] if far else [7, 5, 4, 3, 3][depth], cap=False))
            if depth == 4:
                return
            for i in range([6, 4, 4, 3][depth]):
                t = rnd.uniform(0.35, 1) if depth else rnd.uniform(0.55, 1)
                j = min(int(t * steps), steps - 1)
                q = pts[j].lerp(pts[j + 1], t * steps - j)
                a = rnd.uniform(0, 2 * PI) if depth else i * PI / 3 + rnd.uniform(-.3, .3)
                side = Vector((math.cos(a), math.sin(a), 0))
                nd = (d * rnd.uniform(0.55, 0.9) + side * rnd.uniform(0.55, 0.95) + Vector((0, 0, 0.18))).normalized()
                grow(q, nd, length * rnd.uniform(0.55, 0.75), max(0.008, r * 0.5 * rnd.uniform(0.8, 1.05)), depth + 1)
        grow(Vector((0, 0, -0.1)), Vector((0, 0, 1)), 3.6 + n * 0.6, 0.2, 0)
        o = join(parts, f'zelkova{n}' + ('far' if far else ''), smooth=180)
        out.append(o)
    for n in range(2):
        rnd = random.Random(n + 40)
        parts = [tube([(0, 0, -0.1), (0.1, 0.05, 2.5), (0.05, 0.1, 5), (0.1, 0, 7.5)], [0.17, 0.14, 0.09, 0.03], bark, 7, cap=False)]
        for i in range(8 + n):
            z = 2.0 + i * 0.72
            R = (2.1 - i * 0.2) * rnd.uniform(0.85, 1.1)
            bm = bmesh.new()
            m = 14
            top = bm.verts.new((0.08, 0.05, z + 0.85))
            under = bm.verts.new((0.08, 0.05, z + 0.25))
            ring = [bm.verts.new((0.08 + math.cos(2 * PI * j / m) * R * (1 if j % 2 else 0.68) * rnd.uniform(0.85, 1.1), 0.05 + math.sin(2 * PI * j / m) * R * (1 if j % 2 else 0.68) * rnd.uniform(0.85, 1.1), z - 0.15 * R + rnd.uniform(-.12, .1))) for j in range(m)]
            for j in range(m):
                bm.faces.new((ring[j], ring[(j + 1) % m], top))
                bm.faces.new((ring[(j + 1) % m], ring[j], under))
            parts.append(obj(bm, pine))
        out.append(join(parts, f'pine{n}', smooth=30))
    bake(out[4:], 1.2, 24)
    bake(out[:4], 0.5, 8, 0.5)
    return out, None


def props():
    """가로등, 벤치, 팔각정, 드럼통, 안내판, 눈 더미, 화로, 울타리"""
    iron = mat('iron', (0.035, 0.04, 0.045), 0.5, 0.6)
    wood = mat('wood', (0.2, 0.1, 0.045), 0.75)
    stone = mat('stone', (0.27, 0.27, 0.28), 0.85)
    red = mat('danred', (0.45, 0.07, 0.03), 0.7)
    green = mat('dangreen', (0.03, 0.2, 0.15), 0.7)
    tile = mat('tile', (0.06, 0.065, 0.075), 0.75)
    bulb = mat('bulb', (1, 0.8, 0.55), 0.3, glow=(1, 0.66, 0.32), strength=7)
    steel = mat('steel', (0.4, 0.42, 0.45), 0.35, 0.9)
    lamp = join([cyl(0.14, 0.5, (0, 0, 0.25), iron, r2=0.09, bevel=0.02), cyl(0.055, 4.2, (0, 0, 2.3), iron, r2=0.04, seg=12), tube([(0, 0, 4.3), (0, 0.15, 4.55), (0, 0.5, 4.62), (0, 0.8, 4.55)], 0.03, iron, 8), cyl(0.26, 0.12, (0, 0.8, 4.5), iron, r2=0.1, bevel=0.01), cyl(0.2, 0.05, (0, 0.8, 4.43), bulb)], 'lamp')
    bench = join([[box((1.7, 0.1, 0.035), (0, y, 0.45), wood, 0.01) for y in (-0.18, -0.06, 0.06, 0.18)], [box((1.7, 0.03, 0.1), (0, -0.27 - i * 0.02, 0.6 + i * 0.13), wood, 0.01, (0.15, 0, 0)) for i in range(3)], both(box((0.05, 0.5, 0.42), (0.72, 0, 0.21), iron, 0.015)), both(box((0.04, 0.04, 0.5), (0.72, -0.28, 0.65), iron, 0.01, (0.15, 0, 0)))], 'bench')
    drum = join([cyl(0.29, 0.86, (0, 0, 0.43), mat('drum', (0.55, 0.03, 0.02), 0.45, 0.2), seg=24, bevel=0.02), [tube([(0.295 * math.cos(a), 0.295 * math.sin(a), z) for a in (2 * PI * i / 24 for i in range(25))], 0.014, steel, 6) for z in (0.03, 0.3, 0.57, 0.84)], cyl(0.04, 0.05, (0.13, 0, 0.88), steel), box((0.03, 0.26, 0.26), (0, 0.285, 0.44), mat('warn', (0.9, 0.6, 0.02), 0.5), 0.005, (0, 0, PI / 2))], 'drum')
    fire = join([cyl(0.3, 0.7, (0, 0, 0.4), iron, seg=18), [cyl(0.05, 0.02, (0.3 * math.cos(a), 0.3 * math.sin(a), z), bulb, 'X', rot=(0, 0, a)) for a in (i * PI / 4 for i in range(8)) for z in (0.25, 0.5)], [tube([(0.18 * math.cos(a), 0.18 * math.sin(a), 0.6), (-0.1 * math.cos(a), -0.1 * math.sin(a), 0.92)], 0.04, wood, 7) for a in (0.3, 1.6, 2.9, 4.4)], cyl(0.26, 0.03, (0, 0, 0.72), bulb)], 'brazier')
    rail = join([[box((0.05, 0.05, 1.05), (x, 0, 0.52), iron, 0.01) for x in (-1, 1)], [box((2, 0.035, 0.035), (0, 0, z), iron, 0.008) for z in (0.2, 0.98)], [box((0.02, 0.02, 0.78), (-0.85 + i * 0.17, 0, 0.59), iron) for i in range(11)]], 'rail')
    crate = join([box((0.72, 0.5, 0.42), (0, 0, 0.21), mat('crate', (0.09, 0.12, 0.13), 0.6), 0.03), box((0.76, 0.54, 0.06), (0, 0, 0.42), mat('crate', (0.1, 0.14, 0.15), 0.6), 0.015), both(box((0.05, 0.56, 0.44), (0.24, 0, 0.22), iron, 0.01)), box((0.3, 0.02, 0.09), (0, 0.262, 0.26), mat('cratelight', (0.1, 0.03, 0), 0.4, glow=(1, 0.42, 0.06), strength=5), 0.005)], 'crate')
    # 팔각정: 연못가의 육각보다 넓은 정자
    R = 3.4
    pts = [(R * math.cos(PI / 8 + i * PI / 4), R * math.sin(PI / 8 + i * PI / 4)) for i in range(8)]
    pv = [cyl(R + 0.9, 0.5, (0, 0, 0.25), stone, seg=8, bevel=0.03, rot=(0, 0, PI / 8)), cyl(R + 0.3, 0.16, (0, 0, 0.58), wood, seg=8, rot=(0, 0, PI / 8)), box((1.6, 0.5, 0.25), (0, R + 0.95, 0.12), stone, 0.02)]
    for i, (x, y) in enumerate(pts):
        nx, ny = pts[(i + 1) % 8]
        a = math.atan2(ny - y, nx - x)
        mx, my, L = (x + nx) / 2, (y + ny) / 2, math.hypot(nx - x, ny - y)
        pv += [cyl(0.16, 2.9, (x, y, 2.1), red, seg=14), cyl(0.24, 0.16, (x, y, 0.72), stone, seg=14, bevel=0.02), box((L, 0.2, 0.26), (mx, my, 3.4), green, 0.02, (0, 0, a)), box((L, 0.1, 0.1), (mx, my, 3.15), red, 0.01, (0, 0, a))]
        for t in (0.15, 0.4, 0.6, 0.85):
            pv.append(box((0.12, 0.5, 0.2), (x + (nx - x) * t, y + (ny - y) * t, 3.62), green, 0.02, (0, 0, a)))
        if i != 1:
            pv += [box((L, 0.06, 0.07), (mx, my, 1.25), red, 0.01, (0, 0, a)), box((L, 0.05, 0.06), (mx, my, 0.85), red, 0.01, (0, 0, a))]
            pv += [box((0.05, 0.05, 0.4), (x + (nx - x) * t, y + (ny - y) * t, 1.05), red, rot=(0, 0, a)) for t in (0.2, 0.4, 0.6, 0.8)]
    bm = bmesh.new()
    rings = []
    for r, z, up in ((R + 1.5, 3.72, 0.28), (R + 1.5, 3.84, 0.3), (R + 0.3, 4.12, 0.06), (1.9, 4.95, 0), (0.75, 6.0, 0), (0.3, 6.5, 0)):
        rings.append([bm.verts.new((r * (1.06 if j % 4 == 0 else 1 - 0.035 * (2 - abs(j % 4 - 2))) * math.cos(PI / 8 + j * PI / 16), r * (1.06 if j % 4 == 0 else 1 - 0.035 * (2 - abs(j % 4 - 2))) * math.sin(PI / 8 + j * PI / 16), z + (up if j % 4 == 0 else up * 0.2 if j % 4 != 2 else 0))) for j in range(32)])
    skin(bm, rings)
    pv.append(obj(bm, tile))
    for i in range(8):
        a = PI / 8 + i * PI / 4
        pv.append(tube([((R + 1.6) * math.cos(a), (R + 1.6) * math.sin(a), 4.2), ((R + 0.3) * 1.06 * math.cos(a), (R + 0.3) * 1.06 * math.sin(a), 4.24), (2.0 * math.cos(a), 2.0 * math.sin(a), 5.02), (0.4 * math.cos(a), 0.4 * math.sin(a), 6.45)], 0.1, tile, 8))
    pv += [cyl(0.35, 0.3, (0, 0, 6.6), stone, seg=16, bevel=0.06), ball(0.26, (0, 0, 6.95), stone), cyl(0.12, 0.4, (0, 0, 7.25), stone, r2=0.02)]
    pavilion = cut(join(pv, 'pavilion', smooth=30), 0.9)
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=4, radius=1)
    for v in bm.verts:
        n = 1 + 0.16 * math.sin(v.co.x * 4 + 1) * math.cos(v.co.y * 3.4) + 0.07 * math.sin(v.co.x * 11) * math.sin(v.co.y * 9 + v.co.z * 7)
        v.co = Vector((v.co.x * n * 1.1, v.co.y * n * 0.9, max(-0.1, v.co.z * n * 0.62)))
    pile = join([obj(bm, mat('snowpile', (0.8, 0.84, 0.92), 0.9))], 'pile', smooth=180)
    sign = join([both(box((0.1, 0.1, 2.0), (0.95, 0, 1.0), iron, 0.01)), box((2.0, 0.08, 1.15), (0, 0, 1.45), mat('signwood', (0.13, 0.075, 0.04), 0.7), 0.02), box((2.15, 0.3, 0.07), (0, 0, 2.08), iron, 0.02)], 'sign')
    out = [lamp, bench, drum, fire, rail, crate, pavilion, pile, sign]
    for i, o in enumerate(out):
        o.location.x = i * 12
    bake(out, 0.8)
    for o in out:
        o.location.x = 0
    return out, None


def school():
    """돌봄교실. 입구는 -Y(남쪽). 실제 건물이 아닌 이야기 속 장소."""
    brick = mat('brick', (0.33, 0.115, 0.06), 0.85)
    cream = mat('cream', (0.72, 0.62, 0.48), 0.8)
    conc = mat('concrete', (0.32, 0.32, 0.33), 0.9)
    frame = mat('frame', (0.75, 0.74, 0.7), 0.5)
    glass = mat('shopglass', (0.9, 0.75, 0.5), 0.05, alpha=0.1)
    wood = mat('floorwood', (0.45, 0.25, 0.11), 0.5)
    shelf = mat('shelfwood', (0.55, 0.34, 0.16), 0.6)
    board = mat('board', (0.015, 0.11, 0.06), 0.75)
    light = mat('roomlight', (1, 0.95, 0.85), 0.3, glow=(1, 0.86, 0.64), strength=5)
    sign = mat('signface', (0.06, 0.04, 0.03), 0.6)
    cols = [mat(f'book{i}', c, 0.7) for i, c in enumerate([(0.7, 0.08, 0.06), (0.05, 0.25, 0.55), (0.85, 0.5, 0.05), (0.07, 0.4, 0.2), (0.45, 0.12, 0.45), (0.8, 0.78, 0.7)])]
    W, D, H = 18, 8, 3.9
    b = [
        box((W, D, 0.3), (0, D / 2, 0.02), wood), box((W + 1, 2.2, 0.16), (0, -1.1, 0.08), conc, 0.02), box((W, 0.3, H), (0, D, H / 2), cream), both(box((0.3, D, H), (W / 2, D / 2, H / 2), brick)),
        box((W + 0.9, D + 1.5, 0.35), (0, D / 2 - 0.35, H + 0.15), conc, 0.03), box((W + 0.9, 0.3, 0.55), (0, -1.0, H + 0.5), brick, 0.02),
        both(box((0.7, 0.45, H), (W / 2 - 0.35, 0, H / 2), brick)), both(box((0.6, 0.45, H), (1.75, 0, H / 2), brick)), both(box((0.5, 0.45, H), (5.1, 0, H / 2), brick)),
        box((W, 0.49, 0.75), (0, 0, H - 0.35), brick), both(box((3.1, 0.45, 0.75), (3.4, 0, 0.38), brick)), both(box((3.0, 0.45, 0.75), (6.85, 0, 0.38), brick)),
        box((5.4, 0.16, 0.95), (0, -1.22, H + 0.72), sign, 0.03), both(box((0.08, 0.1, 0.5), (2.2, -1.1, H + 0.2), frame)),
        both(box((1.4, 0.05, 2.9), (0.72, 0, 1.55), glass)), both(box((0.07, 0.1, 2.9), (0.06, 0, 1.55), frame, 0.01)), both(box((0.07, 0.1, 2.9), (1.4, 0, 1.55), frame, 0.01)), both(box((1.4, 0.1, 0.09), (0.73, 0, 2.98), frame)), both(cyl(0.02, 0.6, (0.16, -0.08, 1.35), mat('steel', (0.4, 0.42, 0.45), 0.35, 0.9))),
    ]
    for cx, w in ((3.4, 2.9), (6.85, 3.0)):
        b += [both(box((w, 0.04, 2.45), (cx, 0, 1.97), glass)), both(box((w, 0.1, 0.08), (cx, 0, 0.8), frame)), both(box((w, 0.1, 0.08), (cx, 0, 2.3), frame)), both(box((0.07, 0.1, 2.45), (cx, 0, 1.97), frame))]
    b += [box((5.6, 0.08, 1.7), (0, D - 0.2, 1.85), board), [box(s, l, shelf, 0.01) for s, l in (((5.8, 0.1, 0.09), (0, D - 0.18, 2.74)), ((5.8, 0.14, 0.09), (0, D - 0.18, 0.96)), ((0.09, 0.1, 1.8), (-2.85, D - 0.18, 1.85)), ((0.09, 0.1, 1.8), (2.85, D - 0.18, 1.85)))]]
    rnd = random.Random(4)
    for cx in (-6.1, 6.1):
        for z in (0.2, 0.75, 1.3, 1.85):
            b.append(box((4.2, 0.42, 0.04), (cx, D - 0.4, z), shelf))
            x = cx - 2.0
            while x < cx + 1.9 and z < 1.8:
                w = rnd.uniform(0.04, 0.09)
                b.append(box((w, 0.26, rnd.uniform(0.28, 0.46)), (x + w / 2, D - 0.4, z + 0.22), rnd.choice(cols)))
                x += w + (rnd.uniform(0.2, 0.5) if rnd.random() < 0.07 else 0.006)
        b.append([box((0.04, 0.42, 1.75), (cx + s * 2.1, D - 0.4, 1.0), shelf) for s in (-1, 0, 1)])
    for tx, ty in ((-5.2, 3.6), (5.2, 3.6), (-2.6, 5.2), (2.6, 5.2)):
        b += [cyl(0.72, 0.05, (tx, ty, 0.68), shelf, bevel=0.015), cyl(0.05, 0.5, (tx, ty, 0.42), frame, seg=10)]
        for j in range(4):
            a = j * PI / 2 + 0.6
            b += [cyl(0.2, 0.36, (tx + 1.05 * math.cos(a), ty + 1.05 * math.sin(a), 0.35), cols[(j + int(abs(tx))) % 5], bevel=0.03, seg=16)]
        b.append([box((0.26, 0.19, 0.03), (tx + dx, ty + dy, 0.72), cols[c], rot=(0, 0, a)) for dx, dy, c, a in ((0.2, 0.15, 1, 0.4), (-0.25, -0.1, 2, -0.3))])
    b.append([box((2.4, 0.2, 0.06), (x, y, H - 0.1), light, 0.01) for x in (-6, -2, 2, 6) for y in (2.2, 5.4)])
    b.append([both(box((0.5, 0.5, 0.5), (8.0, -0.95, 0.4), conc, 0.05)), both(ball(0.5, (8.0, -0.95, 1.0), mat('pine', (0.028, 0.062, 0.04), 0.95)))])
    o = cut(join(b, 'school', smooth=30), 0.9)
    bake([o], 1.2, 40)
    return [o], None


def city():
    """OpenStreetMap과 Overture Maps의 건물 윤곽을 높이만큼 세운다. 이름 끝의 _s는 1층이 가게인 벽."""
    data = json.load(open(f'{HERE}/park-map.json'))
    tint = {'apt': (0.46, 0.42, 0.37), 'apt2': (0.38, 0.23, 0.17), 'block': (0.3, 0.3, 0.31), 'public': (0.36, 0.27, 0.2), 'villa': (0.33, 0.17, 0.11), 'tower': (0.36, 0.31, 0.27), 'glass': (0.13, 0.17, 0.21)}
    roof, green, tank = mat('roof', (0.2, 0.2, 0.21), 0.95), mat('roofgreen', (0.05, 0.17, 0.1), 0.9), mat('rooftank', (0.5, 0.42, 0.14), 0.7)
    out = {}
    rnd = random.Random(5)

    def prism(ring, z0, z1, wall, top, seed, inset=0.0):
        c = sum(ring, Vector()) / len(ring)
        if inset:
            ring = [p + (c - p).normalized() * inset for p in ring]
        bm = bmesh.new()
        uv = bm.loops.layers.uv.new('UVMap')
        low, high = [bm.verts.new((p.x, p.y, z0)) for p in ring], [bm.verts.new((p.x, p.y, z1)) for p in ring]
        run, n = 0, len(ring)
        for i in range(n):
            j = (i + 1) % n
            f = bm.faces.new((low[i], low[j], high[j], high[i]))
            L = (ring[j] - ring[i]).length
            for loop, (u, v) in zip(f.loops, ((run, z0), (run + L, z0), (run + L, z1), (run, z1))):
                loop[uv].uv = (u + seed, v)
            run += math.ceil(L / 3.2) * 3.2
        f = bm.faces.new(high)
        f.material_index = 1
        bmesh.ops.triangulate(bm, faces=[f])
        o = obj(bm, wall)
        o.data.materials.append(top)
        return o

    for b in data['buildings'] + [dict(ring=data['home'], h=101, kind='tower', shop=0, seed=0, home=True)]:
        ring = [Vector((x, y, 0)) for x, y in b['ring']]
        if sum(p.x * q.y - q.x * p.y for p, q in zip(ring, ring[1:] + ring[:1])) < 0:
            ring.reverse()
        c = sum(ring, Vector()) / len(ring)
        kind, h = b['kind'], b['h']
        wall = mat(kind + ('_s' if b['shop'] else ''), tint[kind], 0.9)
        R = min((p - c).length for p in ring)
        parts = []
        if kind in ('tower', 'glass'):
            # 아래 세 층은 넓고 그 위는 조금 들어간 주상복합
            plain = mat(kind, tint[kind], 0.9)
            z = 4.6 if b.get('home') else 0
            parts += [prism(ring, z, 13.4, wall, roof, b['seed']), prism(ring, 13.4, h - 5, plain, roof, b['seed'] + 6.4, min(7, R * 0.22)), prism(ring, h - 5, h, plain, roof, b['seed'] + 12.8, R * 0.42)]
        else:
            parts.append(prism(ring, 0, h, wall, green if kind in ('villa', 'block') and rnd.random() < 0.6 else roof, b['seed']))
            if kind == 'villa' and R > 4:
                parts.append(place(obj(bmesh_box(2.6, 3.2, 2.4), roof), (c.x, c.y, h + 1.2)))
                if rnd.random() < 0.6:
                    parts.append(place(obj(bmesh_box(1.3, 1.3, 1.2), tank), (c.x + 0.2, c.y + 0.3, h + 3)))
            elif h > 30:
                parts.append(place(obj(bmesh_box(4, 4, 3.5), roof), (c.x, c.y, h + 1.7)))
        out.setdefault((round(c.x / 150), round(c.y / 150)), []).extend(parts)
    return [join(v, f'city_{i}', smooth=10) for i, v in enumerate(out.values())], None


def bmesh_box(x, y, z):
    bm = bmesh.new()
    bm.loops.layers.uv.new('UVMap')
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * x, v.co.y * y, v.co.z * z))
    return bm


want = ONLY.split(',') if ONLY else None
for name, make in (('f4', f4), ('f86', f86), ('f5', f5), ('t33', t33), ('c123', c123), ('uh1', uh1)):
    if want and name not in want:
        continue
    reset()
    parts, paint = make()
    o = cut(join(parts, name, smooth=38), 0.8)
    bake([o], 1.5, 32, 0.8, paint)
    save(f'{OUT}/{name}.glb', [o])
    if SHOT:
        k = 1.7 if name == 'c123' else 1
        look(f'{SHOT}/{name}.png', (10 * k, 12 * k, 5.5 * k), (0, 0, 2), lens=40)
for name, make, eye, target in (('trees', trees, None, None), ('props', props, (6, -11, 5), (0, 0, 2.6)), ('school', school, (4, -15, 3.5), (0, 0, 2)), ('city', city, (0, -500, 350), (0, 0, 0))):
    if want and name not in want:
        continue
    reset()
    parts, _ = make()
    if name == 'city':
        bpy.ops.object.select_all(action='SELECT')
        bpy.ops.export_scene.gltf(filepath=f'{OUT}/city.glb', export_format='GLB', export_yup=True, export_animations=False)
        print('SAVED city')
    else:
        save(f'{OUT}/{name}.glb', parts)
    if SHOT and name != 'city':
        xs = {'trees': (0, 9, 18, 27), 'props': (-9, -7, -5.5, -4, -2.5, 9, 0, 5, 7)}.get(name, (0,))
        for o, x in zip(parts, xs):
            o.location.x = x
        look(f'{SHOT}/{name}.png', eye or (13, -26, 5), target or (13, 0, 4.5), lens=35)
