"""총과 손, 제설 로봇, 드론, 제설차, 사람"""
import math
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

OUT = sys.argv[1]
SHOT = sys.argv[2] if len(sys.argv) > 2 else None
ONLY = sys.argv[3] if len(sys.argv) > 3 else None


def rifle():
    """눈앞에 보이는 전자기 소총. 원점은 손잡이 위, 총구는 +Y."""
    dark = mat('gunmetal', (0.035, 0.038, 0.045), 0.38, 0.75)
    poly = mat('polymer', (0.022, 0.024, 0.03), 0.62)
    tan = mat('gunpaint', (0.19, 0.17, 0.14), 0.55, 0.15)
    steel = mat('steel', (0.32, 0.33, 0.36), 0.28, 1)
    cell = mat('cell', (0.1, 0.03, 0.0), 0.4, glow=(1, 0.42, 0.06), strength=4)
    glove = mat('glove', (0.03, 0.032, 0.04), 0.85)
    palm = mat('glove2', (0.5, 0.16, 0.03), 0.8)
    coat = mat('coat', (0.055, 0.085, 0.14), 0.9)
    cuff = mat('cuff', (0.03, 0.035, 0.05), 0.95)
    g = [
        box((0.046, 0.25, 0.062), (0, 0.03, 0.045), tan, 0.008),
        box((0.05, 0.2, 0.038), (0, 0.015, 0.0), dark, 0.007),
        box((0.04, 0.085, 0.06), (0, 0.075, -0.035), dark, 0.006, (0.12, 0, 0)),
        box((0.032, 0.066, 0.15), (0, 0.098, -0.115), poly, 0.006, (0.2, 0, 0)),
        box((0.034, 0.03, 0.09), (0, 0.108, -0.115), cell, 0.004, (0.2, 0, 0)),
        box((0.034, 0.046, 0.115), (0, -0.05, -0.07), poly, 0.012, (-0.32, 0, 0)),
        box((0.008, 0.07, 0.006), (0, 0.01, -0.052), dark, 0.002), box((0.008, 0.006, 0.03), (0, 0.043, -0.037), dark, 0.002),
        box((0.006, 0.008, 0.028), (0, 0.006, -0.03), steel, 0.002, (0.25, 0, 0)),
        loft([(0.155, 0, 0.045, 0.027, 0.034, 5), (0.17, 0, 0.045, 0.03, 0.036, 5), (0.43, 0, 0.045, 0.026, 0.031, 5), (0.44, 0, 0.045, 0.02, 0.026, 5)], tan, 24),
        cyl(0.0105, 0.2, (0, 0.52, 0.048), steel, 'Y'), cyl(0.0175, 0.075, (0, 0.615, 0.048), dark, 'Y', bevel=0.003),
        cyl(0.011, 0.002, (0, 0.654, 0.048), poly, 'Y'),
        box((0.02, 0.29, 0.01), (0, 0.27, 0.084), dark, 0.002), box((0.022, 0.22, 0.01), (0, 0.03, 0.08), dark, 0.002),
        # 개머리판
        cyl(0.015, 0.15, (0, -0.16, 0.035), dark, 'Y'),
        box((0.036, 0.13, 0.05), (0, -0.2, 0.035), poly, 0.01), box((0.032, 0.12, 0.045), (0, -0.21, -0.005), poly, 0.01, (0.35, 0, 0)), box((0.04, 0.02, 0.125), (0, -0.27, 0.0), poly, 0.006),
        box((0.006, 0.055, 0.02), (0.0245, 0.045, 0.055), steel, 0.002), box((0.02, 0.01, 0.012), (0.03, -0.03, 0.065), dark, 0.003),
        cyl(0.009, 0.006, (-0.026, -0.02, 0.01), steel, 'X'),
    ]
    for i in range(13):
        g.append(box((0.021, 0.009, 0.006), (0, 0.145 + i * 0.021, 0.0905), dark, 0.001))
    for i in range(5):
        for s in (-1, 1):
            g.append(box((0.004, 0.034, 0.012), (s * 0.0285, 0.2 + i * 0.046, 0.048), poly, 0.0015))
            g.append(box((0.002, 0.02, 0.004), (s * 0.0305, 0.2 + i * 0.046, 0.048), cell))
    # 홀로그램 조준경
    g += [
        box((0.042, 0.088, 0.016), (0, 0.045, 0.098), dark, 0.004),
        box((0.005, 0.05, 0.05), (-0.0215, 0.05, 0.128), dark, 0.002), box((0.005, 0.05, 0.05), (0.0215, 0.05, 0.128), dark, 0.002),
        box((0.048, 0.05, 0.005), (0, 0.05, 0.154), dark, 0.002), box((0.046, 0.022, 0.02), (0, 0.012, 0.11), dark, 0.004),
        cyl(0.007, 0.01, (0.026, 0.03, 0.1), steel, 'X'),
    ]
    gun = join(g, 'gun')
    lens = join([box((0.038, 0.002, 0.044), (0, 0.06, 0.129), mat('lens', (0.35, 0.6, 0.75), 0.05, 0, alpha=0.12))], 'lens')

    def finger(points, r=0.0105):
        return [tube(points, [r, r * 1.04, r, r * 0.9][:len(points)], glove, 10), ball(r * 0.92, points[-1], glove, seg=10), ball(r * 1.05, points[0], glove, seg=10)] + [ball(r * 1.13, p, palm if i == 0 else glove, seg=10) for i, p in enumerate(points[1:-1])]

    right = [
        loft([(-0.135, 0.02, -0.09, 0.027, 0.03, 2.4), (-0.1, 0.014, -0.075, 0.034, 0.042, 2.6), (-0.065, 0.016, -0.065, 0.03, 0.046, 2.8), (-0.04, 0.02, -0.06, 0.018, 0.04, 2.6)], glove, 18),
        box((0.02, 0.05, 0.045), (0.038, -0.085, -0.068), palm, 0.009, (0, 0, 0.25)),
        finger([(0.03, -0.05, -0.035), (0.034, -0.01, -0.03), (0.018, 0.018, -0.03)]),
    ]
    for i in range(3):
        z = -0.06 - i * 0.023
        y = -0.045 - i * 0.008
        right.append(finger([(0.03, y, z), (0.03, y + 0.045, z), (0.006, y + 0.06, z), (-0.02, y + 0.046, z)]))
    right.append(finger([(0.0, -0.1, -0.035), (-0.02, -0.075, -0.018), (-0.029, -0.035, -0.012)], 0.012))
    right += [tube([(0.02, -0.125, -0.092), (0.036, -0.2, -0.135), (0.075, -0.36, -0.215), (0.13, -0.6, -0.33)], [0.036, 0.045, 0.062, 0.075], coat, 20),
              tube([(0.0195, -0.118, -0.088), (0.03, -0.162, -0.113)], [0.041, 0.043], cuff, 20)]
    left = [
        loft([(0.215, -0.052, -0.03, 0.02, 0.026, 2.4), (0.25, -0.05, -0.012, 0.024, 0.036, 2.6), (0.3, -0.048, -0.002, 0.022, 0.036, 2.8), (0.325, -0.046, 0.0, 0.014, 0.028, 2.6)], glove, 18),
        box((0.018, 0.055, 0.04), (-0.069, 0.272, -0.008), palm, 0.008, (0.15, 0, 0)),
    ]
    for i in range(4):
        y = 0.25 + i * 0.0235
        left.append(finger([(-0.05, y, -0.012), (-0.028, y + 0.006, -0.008 - 0.004), (0.016, y + 0.01, -0.003), (0.038, y + 0.008, 0.026)]))
    left.append(finger([(-0.05, 0.235, 0.016), (-0.042, 0.265, 0.05), (-0.033, 0.305, 0.064)], 0.012))
    left += [tube([(-0.052, 0.222, -0.035), (-0.075, 0.15, -0.085), (-0.14, -0.02, -0.19), (-0.23, -0.25, -0.33)], [0.032, 0.043, 0.06, 0.075], coat, 20),
             tube([(-0.053, 0.227, -0.03), (-0.066, 0.184, -0.061)], [0.038, 0.041], cuff, 20)]
    hands = [join(right, 'hand_r', smooth=60), join(left, 'hand_l', smooth=60)]
    for o in [gun] + hands:
        cut(o, 0.03)
    bake([gun] + hands, 0.07, 48, 0.9, floor=False)
    return [gun, lens] + hands, ((0.45, -0.5, 0.3), (0, 0.15, -0.02))


def bot():
    """오작동한 제설 로봇. 높이 약 1.5m."""
    body = mat('botpaint', (0.86, 0.38, 0.03), 0.42, 0.1)
    white = mat('botwhite', (0.68, 0.7, 0.74), 0.45, 0.1)
    dark = mat('botdark', (0.03, 0.032, 0.038), 0.6, 0.4)
    rubber = mat('rubber', (0.018, 0.018, 0.02), 0.9)
    steel = mat('steel', (0.4, 0.42, 0.45), 0.35, 0.9)
    eye = mat('boteye', (0.15, 0, 0), 0.3, glow=(1, 0.06, 0.02), strength=8)
    lamp = mat('botlamp', (0.9, 0.85, 0.7), 0.3, glow=(1, 0.85, 0.6), strength=4)
    b = []
    for s in (-1, 1):
        x = s * 0.4
        prof = []
        for k in range(28):
            a = 2 * math.pi * k / 28
            c, n = math.cos(a), math.sin(a)
            prof.append((x, 0.3 * (1 if c > 0 else -1) + 0.19 * c if abs(c) > 1e-3 else 0, 0.2 + 0.19 * n))
        for i, (px, y, z) in enumerate(prof):
            q = prof[(i + 1) % len(prof)]
            d = math.hypot(q[1] - y, q[2] - z)
            a = math.atan2(q[2] - z, q[1] - y)
            for j in range(max(1, round(d / 0.075))):
                t = (j + 0.5) / max(1, round(d / 0.075))
                b.append(box((0.17, 0.055 if d > 0.1 else d * 0.85, 0.035), (x, y + (q[1] - y) * t, z + (q[2] - z) * t), rubber, 0.006, (a, 0, 0), seg=1))
        for y in (-0.3, -0.1, 0.1, 0.3):
            r = 0.155 if abs(y) > 0.2 else 0.1
            b.append(cyl(r, 0.13, (x, y, 0.2 if abs(y) > 0.2 else 0.145), dark, 'X', bevel=0.012))
            b.append(cyl(r * 0.45, 0.15, (x, y, 0.2 if abs(y) > 0.2 else 0.145), steel, 'X', bevel=0.008, seg=12))
        b.append(box((0.19, 0.72, 0.04), (x, 0, 0.43), body, 0.015))
    b += [
        box((0.6, 0.74, 0.3), (0, -0.01, 0.42), dark, 0.03),
        loft([(-0.42, 0, 0.72, 0.28, 0.19, 5), (-0.36, 0, 0.74, 0.34, 0.24, 5), (0.15, 0, 0.72, 0.34, 0.23, 5), (0.34, 0, 0.66, 0.28, 0.15, 5)], body, 32),
        box((0.5, 0.3, 0.05), (0, -0.16, 0.975), white, 0.02),
        box((0.36, 0.02, 0.1), (0, 0.345, 0.62), dark, 0.008),
        [box((0.3, 0.03, 0.014), (0, -0.43, 0.64 + i * 0.045), dark, 0.004) for i in range(4)],
        both(cyl(0.045, 0.03, (0.24, 0.33, 0.7), lamp, 'Y')), both(cyl(0.055, 0.03, (0.24, 0.322, 0.7), dark, 'Y')),
        both(box((0.02, 0.42, 0.06), (0.345, -0.08, 0.72), white, 0.008)),
        # 눈삽
        both(tube([(0.2, 0.3, 0.36), (0.22, 0.6, 0.28)], 0.03, steel)),
        both(tube([(0.12, 0.3, 0.5), (0.14, 0.61, 0.4)], 0.018, dark)),
    ]
    bm = bmesh.new()
    rings = []
    for i in range(9):
        a = -0.75 + i * 0.19
        rings.append([bm.verts.new((x * 0.56, 0.6 + 0.22 - 0.22 * math.cos(a) + off - abs(x) * 0.07, 0.26 + 0.27 * math.sin(a) + 0.02)) for off, xs in ((0, (-1, -0.5, 0, 0.5, 1)), (0.025, (1, 0.5, 0, -0.5, -1))) for x in xs])
    skin(bm, rings)
    b.append(obj(bm, white))
    b.append(box((1.0, 0.03, 0.05), (0, 0.685, 0.065), steel, 0.008))
    base = join(b, 'body', smooth=35)
    h = [
        cyl(0.09, 0.14, (0, -0.05, 1.03), dark), cyl(0.15, 0.04, (0, -0.05, 1.08), steel, bevel=0.01),
        loft([(-0.27, 0, 1.24, 0.15, 0.1, 3.5), (-0.22, 0, 1.25, 0.2, 0.145, 3.5), (0.06, 0, 1.25, 0.21, 0.15, 3.5), (0.13, 0, 1.24, 0.17, 0.115, 3.5)], white, 28),
        box((0.34, 0.05, 0.16), (0, 0.13, 1.24), dark, 0.03),
        cyl(0.062, 0.05, (0, 0.165, 1.245), dark, 'Y', bevel=0.01), cyl(0.045, 0.02, (0, 0.187, 1.245), eye, 'Y'),
        both(box((0.05, 0.012, 0.014), (0.115, 0.157, 1.27), eye, 0.003, (0, 0.3, 0))),
        box((0.12, 0.3, 0.03), (0, -0.07, 1.405), body, 0.01),
        both(cyl(0.05, 0.07, (0.22, -0.06, 1.25), dark, 'X', bevel=0.01)),
        # 눈 대포
        cyl(0.05, 0.42, (0.29, 0.08, 1.25), dark, 'Y', bevel=0.008), cyl(0.062, 0.08, (0.29, 0.28, 1.25), steel, 'Y', bevel=0.01), cyl(0.04, 0.005, (0.29, 0.322, 1.25), rubber, 'Y'),
        cyl(0.075, 0.16, (0.29, -0.1, 1.25), body, 'Y', bevel=0.02),
        tube([(-0.15, -0.16, 1.36), (-0.16, -0.18, 1.62)], [0.008, 0.004], dark, 6), ball(0.014, (-0.16, -0.18, 1.62), eye, seg=8),
    ]
    head = join(h, 'head', (0, -0.05, 1.05), 35)
    cut(base, 0.2), cut(head, 0.12)
    bake([base, head], 0.5)
    return [base, head], ((1.9, 2.5, 1.5), (0, 0, 0.72))


def drone():
    shell = mat('droneshell', (0.06, 0.065, 0.075), 0.4, 0.3)
    accent = mat('botpaint', (0.86, 0.38, 0.03), 0.42, 0.1)
    dark = mat('botdark', (0.02, 0.022, 0.028), 0.6, 0.4)
    eye = mat('boteye', (0.15, 0, 0), 0.3, glow=(1, 0.06, 0.02), strength=8)
    blade = mat('blade', (0.1, 0.1, 0.11), 0.5, alpha=0.35)
    b = [
        loft([(-0.3, 0, 0, 0.08, 0.05, 3), (-0.22, 0, 0.01, 0.15, 0.09, 3), (0.1, 0, 0.01, 0.17, 0.1, 3), (0.28, 0, -0.01, 0.1, 0.06, 3)], shell, 24),
        box((0.1, 0.3, 0.03), (0, -0.06, 0.105), accent, 0.01),
        ball(0.075, (0, 0.2, -0.1), dark), cyl(0.04, 0.04, (0, 0.265, -0.1), eye, 'Y'), cyl(0.05, 0.03, (0, 0.255, -0.1), dark, 'Y'),
        cyl(0.03, 0.22, (0.0, 0.08, -0.15), dark, 'Y', bevel=0.006), box((0.07, 0.16, 0.08), (0, -0.06, -0.12), dark, 0.015),
    ]
    rotors = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            c = (sx * 0.42, sy * 0.36, 0.06)
            b.append(tube([(sx * 0.12, sy * 0.1, 0.02), c], [0.03, 0.022], shell, 10))
            b.append(cyl(0.04, 0.09, c, dark, bevel=0.008))
            b.append(tube([(c[0] + 0.25 * math.cos(a), c[1] + 0.25 * math.sin(a), 0.07) for a in (2 * math.pi * k / 24 for k in range(25))], 0.012, accent if sy > 0 else shell, 6))
            b.append([tube([(c[0], c[1], 0.05), (c[0] + 0.25 * math.cos(a), c[1] + 0.25 * math.sin(a), 0.065)], 0.007, dark, 5) for a in (0.5, 2.6, 4.7)])
            rotors.append(join([cyl(0.235, 0.004, (c[0], c[1], 0.1), blade, seg=24), box((0.44, 0.03, 0.006), (c[0], c[1], 0.1), dark, rot=(0, 0, 0))], f'rotor{len(rotors)}', (c[0], c[1], 0.1)))
    o = cut(join(b, 'drone', smooth=35), 0.12)
    bake([o], 0.25, floor=False)
    return [o] + rotors, ((1.0, 1.3, 0.5), (0, 0, 0))


def plow():
    """폭주한 대형 제설차. 길이 약 7.5m."""
    cab = mat('plowpaint', (0.8, 0.3, 0.02), 0.38, 0.1)
    dark = mat('botdark', (0.03, 0.032, 0.038), 0.6, 0.4)
    rubber = mat('rubber', (0.018, 0.018, 0.02), 0.9)
    steel = mat('steel', (0.4, 0.42, 0.45), 0.35, 0.9)
    white = mat('botwhite', (0.68, 0.7, 0.74), 0.45, 0.1)
    glass = mat('plowglass', (0.02, 0.025, 0.035), 0.08, 0.3)
    eye = mat('boteye', (0.15, 0, 0), 0.3, glow=(1, 0.06, 0.02), strength=8)
    lamp = mat('botlamp', (0.9, 0.85, 0.7), 0.3, glow=(1, 0.85, 0.6), strength=4)
    core = mat('core', (0.3, 0.1, 0), 0.3, glow=(1, 0.45, 0.05), strength=6)
    b = [
        box((1.3, 6.6, 0.3), (0, -0.2, 0.78), dark, 0.04),
        loft([(1.0, 0, 1.95, 1.18, 0.98, 7), (1.15, 0, 1.97, 1.22, 1.03, 7), (2.5, 0, 1.95, 1.22, 1.0, 7), (2.95, 0, 1.75, 1.18, 0.78, 7), (3.02, 0, 1.7, 1.1, 0.7, 7)], cab, 40),
        box((2.06, 0.05, 0.82), (0, 2.985, 2.2), glass, 0.02, (0.33, 0, 0)),
        both(box((0.03, 1.0, 0.72), (1.215, 1.95, 2.35), glass, 0.02)),
        both(box((0.02, 0.03, 1.6), (1.225, 1.38, 1.9), dark)), both(box((0.03, 0.2, 0.04), (1.23, 1.55, 1.85), steel, 0.01)),
        box((1.7, 0.06, 0.34), (0, 3.03, 1.35), dark, 0.03), [box((1.5, 0.03, 0.03), (0, 3.06, 1.24 + i * 0.075), steel, 0.005) for i in range(4)],
        both(box((0.34, 0.06, 0.2), (0.9, 3.03, 1.3), lamp, 0.03)), box((1.5, 0.05, 0.07), (0, 3.06, 1.66), eye, 0.02),
        box((2.3, 0.3, 0.28), (0, 2.95, 0.95), dark, 0.05),
        both(tube([(1.22, 2.7, 2.6), (1.5, 2.85, 2.6), (1.5, 2.85, 2.2)], 0.025, dark, 8)), both(box((0.06, 0.22, 0.45), (1.5, 2.86, 2.1), dark, 0.03)),
        box((1.9, 0.3, 0.12), (0, 1.9, 3.0), dark, 0.03), both(cyl(0.13, 0.22, (0.75, 1.9, 3.15), core, bevel=0.03)),
        # 살포기 적재함
        loft([(-3.3, 0, 2.05, 1.18, 0.75, 7), (-3.2, 0, 2.05, 1.24, 0.8, 7), (0.65, 0, 2.05, 1.24, 0.8, 7), (0.75, 0, 2.05, 1.18, 0.75, 7)], white, 36),
        [both(box((0.06, 0.1, 1.5), (1.25, y, 2.05), cab, 0.015)) for y in (-2.9, -2.0, -1.1, -0.2, 0.55)],
        box((2.1, 3.5, 0.3), (0, -1.28, 2.95), mat('snowload', (0.85, 0.88, 0.95), 0.9), 0.13),
        both(box((0.03, 3.6, 0.14), (1.265, -1.27, 1.55), cab, 0.01)),
        box((1.5, 0.3, 1.0), (0, -3.4, 1.7), dark, 0.05), cyl(0.42, 0.14, (0, -3.56, 1.75), core, 'Y', bevel=0.03), cyl(0.52, 0.1, (0, -3.53, 1.75), steel, 'Y', bevel=0.03),
        [cyl(0.03, 0.2, (0.47 * math.cos(a), -3.56, 1.75 + 0.47 * math.sin(a)), dark, 'Y', seg=8) for a in (k * math.pi / 3 for k in range(6))],
        both(cyl(0.07, 1.9, (1.05, 0.88, 2.5), steel, bevel=0.01)),
        both(box((0.24, 0.05, 0.14), (0.9, -3.56, 1.0), eye, 0.02)),
    ]
    for s in (-1, 1):
        for y in (2.2, -1.5, -2.65):
            x = s * 0.98
            b.append(cyl(0.53, 0.34, (x, y, 0.53), rubber, 'X', seg=32, bevel=0.05))
            b.append([box((0.36, 0.08, 0.05), (x, y + 0.53 * math.cos(a), 0.53 + 0.53 * math.sin(a)), rubber, rot=(a + math.pi / 2, 0, 0)) for a in (k * math.pi / 11 for k in range(22))])
            b.append(cyl(0.3, 0.36, (x, y, 0.53), steel, 'X', seg=20, bevel=0.03))
            b.append(cyl(0.12, 0.42, (x, y, 0.53), dark, 'X', seg=12, bevel=0.02))
            b.append(box((0.42, 1.25, 0.06), (x, y, 1.13), dark, 0.02))
    bm = bmesh.new()
    rings = []
    for i in range(11):
        a = -0.9 + i * 0.2
        rings.append([bm.verts.new((x * 1.75, 3.55 + 0.75 - 0.75 * math.cos(a) + off - abs(x) * 0.28, 0.68 + 0.72 * math.sin(a))) for off, xs in ((0, (-1, -0.6, -0.2, 0.2, 0.6, 1)), (0.05, (1, 0.6, 0.2, -0.2, -0.6, -1))) for x in xs])
    skin(bm, rings)
    b += [obj(bm, cab), box((3.3, 0.06, 0.1), (0, 3.72, 0.1), steel, 0.02), both(tube([(0.6, 2.9, 0.9), (0.7, 3.5, 0.6)], 0.08, steel)),
          [box((0.05, 0.1, 1.15), (x, 3.44 - abs(x) * 0.13, 0.68), dark, 0.01) for x in (-1.3, -0.65, 0, 0.65, 1.3)]]
    o = cut(join(b, 'plow', smooth=35), 0.5)
    t = [cyl(0.34, 0.2, (0, 0.2, 3.12), dark, bevel=0.03), box((0.6, 0.8, 0.42), (0, 0.2, 3.4), cab, 0.08), cyl(0.15, 1.3, (0, 1.05, 3.42), dark, 'Y', bevel=0.02), cyl(0.2, 0.22, (0, 1.68, 3.42), steel, 'Y', bevel=0.02), both(box((0.06, 0.5, 0.2), (0.33, 0.2, 3.4), dark, 0.02)), box((0.3, 0.03, 0.06), (0, 0.61, 3.5), eye, 0.01)]
    turret = cut(join(t, 'turret', (0, 0.2, 3.1), 35), 0.3)
    bake([o, turret], 1.6)
    return [o, turret], ((6.5, 8.5, 4.5), (0, 0, 1.4))


def person(name, height, coat, hat, scarf, pants, adult=False, hair=None):
    skinm = mat('skin', (0.62, 0.36, 0.25), 0.6)
    cm, hm, sm, pm = mat(f'{name}coat', coat, 0.85), mat(f'{name}hat', hat or (0, 0, 0), 0.95), mat(f'{name}scarf', scarf, 0.95), mat(f'{name}pants', pants, 0.9)
    boot, black = mat('boots', (0.05, 0.035, 0.025), 0.8), mat('faceink', (0.015, 0.01, 0.01), 0.4)
    hairm = mat('hair', (0.015, 0.011, 0.01), 0.7)
    blush = mat('blush', (0.75, 0.25, 0.18), 0.7)
    h = height
    hr = 0.115 if adult else 0.118
    top = h - hr * 2.05
    hip = h * (0.49 if adult else 0.4)
    sw = h * (0.115 if adult else 0.135)
    hz = top + hr
    b = [
        place(loft([(-(hip * 0.72), 0, 0, sw * 1.12, sw * 0.9, 2.5), (-(hip * 0.82), 0, 0, sw * 1.2, sw * 0.96, 2.5), (-hip, 0, 0, sw * 1.12, sw * 0.9, 2.4), (-(hip + (top - hip) * 0.6), 0, 0, sw * 1.14, sw * 0.86, 2.4), (-(top - h * 0.055), 0, 0, sw * 1.02, sw * 0.7, 2.3), (-(top - h * 0.01), 0, 0, sw * 0.5, sw * 0.5, 2)], cm, 24), rot=(-math.pi / 2, 0, 0)),
        [tube([(s * sw * 0.52, 0, hip * 0.85), (s * sw * 0.55, 0.005, hip * 0.45), (s * sw * 0.56, 0, 0.09)], [sw * 0.5, sw * 0.43, sw * 0.38], pm, 14) for s in (-1, 1)],
        [loft([(-0.07, s * sw * 0.56, 0.05, 0.045, 0.05, 2.6), (0.0, s * sw * 0.56, 0.065, 0.053, 0.065, 2.6), (0.09, s * sw * 0.58, 0.04, 0.05, 0.04, 2.6), (0.13, s * sw * 0.58, 0.032, 0.035, 0.028, 2.6)], boot, 14) for s in (-1, 1)],
        tube([(0.95 * sw * 0.6 * math.cos(a), 0.9 * sw * 0.55 * math.sin(a), top + 0.01) for a in (2 * math.pi * k / 20 for k in range(21))], h * 0.03, sm, 10),
        box((h * 0.045, 0.03, h * 0.17), (sw * 0.35, sw * 0.82, top - h * 0.1), sm, 0.012, (0.12, 0, 0.1)),
        ball(hr, (0, 0, hz), skinm, (0.93, 0.95, 1.04), 24),
        ball(hr * 1.06, (0, -0.012, hz + 0.012), hairm, (0.96, 0.95, 1.0), 20) if hair else [],
        both(ball(0.0115, (hr * 0.36, hr * 0.875, hz + 0.002), black, (1, 0.6, 1.35), 10)),
        both(box((0.026, 0.006, 0.006), (hr * 0.36, hr * 0.885, hz + hr * 0.3), hairm, 0.002, (0, 0.12, 0))),
        both(ball(0.018, (hr * 0.56, hr * 0.72, hz - hr * 0.27), blush, (1, 0.5, 0.75), 10)),
        ball(0.011, (0, hr * 0.97, hz - hr * 0.13), skinm, seg=10),
        tube([(hr * 0.26 * math.sin(a), hr * 0.9 - abs(a) * 0.004, hz - hr * 0.35 - hr * 0.13 * math.cos(a)) for a in (-1.1, -0.6, 0, 0.6, 1.1)], 0.0035, black, 6),
        both(ball(0.022, (hr * 0.95, 0, hz - 0.01), skinm, (0.5, 0.8, 1.1), 10)) if hair and not adult else [],
    ]
    if hat:
        b += [place(loft([(-(hz + hr * 0.25), 0, 0, hr * 1.08, hr * 1.1), (-(hz + hr * 0.55), 0, 0, hr * 1.06, hr * 1.08), (-(hz + hr * 0.95), 0, 0, hr * 0.78, hr * 0.8), (-(hz + hr * 1.18), 0, 0, hr * 0.3, hr * 0.3)], hm, 22), rot=(-math.pi / 2, 0, 0)),
              tube([(hr * 1.05 * math.cos(a), hr * 1.07 * math.sin(a), hz + hr * 0.34) for a in (2 * math.pi * k / 20 for k in range(21))], hr * 0.16, sm, 8),
              ball(hr * 0.3, (0, 0, hz + hr * 1.32), sm, seg=12)]
    if adult:
        b.append(loft([(-0.13, 0, hz - 0.1, 0.07, 0.11), (-0.09, 0, hz - 0.07, 0.11, 0.17), (-0.03, 0, hz, 0.118, 0.125)], hairm, 18))
    body = join(b, f'{name}', smooth=65)
    arms = []
    for s, tag in ((-1, 'l'), (1, 'r')):
        sh = (s * sw * 0.98, 0, top - h * 0.075)
        end = h * 0.3
        a = [tube([(sh[0], 0, sh[2]), (sh[0] + s * 0.02, 0.005, sh[2] - end * 0.5), (sh[0] + s * 0.02, 0.03, sh[2] - end)], [sw * 0.4, sw * 0.38, sw * 0.32], cm, 14), ball(sw * 0.41, sh, cm, seg=14), ball(sw * 0.36, (sh[0] + s * 0.02, 0.035, sh[2] - end - 0.025), sm, (0.8, 1, 1.15), 14)]
        arms.append(join(a, f'{name}_arm_{tag}', sh, 65))
    for o in [body] + arms:
        cut(o, 0.12)
    return [body] + arms


def people():
    out = []
    specs = [
        ('haru', 1.22, (0.85, 0.33, 0.02), (0.06, 0.16, 0.4), (0.9, 0.62, 0.08), (0.05, 0.07, 0.14), False, True),
        ('kidb', 1.14, (0.05, 0.36, 0.34), (0.75, 0.1, 0.12), (0.8, 0.75, 0.68), (0.12, 0.1, 0.09), False, True),
        ('kidc', 1.3, (0.55, 0.06, 0.2), (0.85, 0.8, 0.72), (0.15, 0.2, 0.5), (0.03, 0.04, 0.08), False, True),
        ('teacher', 1.64, (0.62, 0.55, 0.43), None, (0.5, 0.08, 0.1), (0.05, 0.05, 0.07), True, True),
    ]
    for i, s in enumerate(specs):
        parts = person(*s)
        for p in parts:
            p.location.x += i * 2
        out += parts
    bake(out, 0.25)
    bodies = {o.name: o for o in out}
    for o in out:
        if '_arm_' in o.name:
            b = bodies[o.name.split('_')[0]]
            o.parent = b
            o.matrix_parent_inverse = b.matrix_world.inverted()
    return out, ((3, 5.5, 1.7), (3, 0, 0.75))


for name, make in (('rifle', rifle), ('bot', bot), ('drone', drone), ('plow', plow), ('people', people)):
    if ONLY and name not in ONLY.split(','):
        continue
    reset()
    parts, (eye, target) = make()
    save(f'{OUT}/{name}.glb', parts)
    if SHOT:
        look(f'{SHOT}/{name}.png', eye, target)
