"""Overture Maps(OpenStreetMap 포함) 자료에서 게임 지도를 만든다. 원점 126.9195E 37.4930N, 단위 미터, 북쪽이 +y.
나무 자리는 Meta/WRI의 1m 나무 높이 자료(chm.npy)에서 가져온다."""
import json, math, random, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC, HERE, OUT = sys.argv[1:4]
LA, LO = 37.4930, 126.9195
KX, KY = math.cos(math.radians(LA)) * 111320, 110990
P = lambda c: ((c[0] - LO) * KX, (c[1] - LA) * KY)
load = lambda n: json.load(open(f'{SRC}/{n}.json'))
polys = lambda g: [[P(c) for c in p[0]] for p in ([g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else [])]
name = lambda r: (r['names'] or {}).get('primary') or ''
X0, Y0, SIZE, PX = -480, -470, 1040, 3072
CELL = 0.5
GRID = int(SIZE / CELL)
S = PX / SIZE
SS = 2
inside = lambda x, y, m=0: X0 + m < x < X0 + SIZE - m and Y0 + m < y < Y0 + SIZE - m
def canvas(): return Image.new('L', (PX * SS, PX * SS), 0)
def q(p): return ((p[0] - X0) * S * SS, (Y0 + SIZE - p[1]) * S * SS)
path, plaza, water, road, block = (canvas() for _ in range(5))
dp, dz, dw, dr, db = map(ImageDraw.Draw, (path, plaza, water, road, block))
def line(d, pts, w):
    r = w * S * SS / 2
    d.line([q(p) for p in pts], fill=255, width=int(2 * r), joint='curve')
    for p in pts:
        x, y = q(p); d.ellipse((x - r, y - r, x + r, y + r), fill=255)
land = load('land_use')
ring = polys(next(r for r in land if name(r) == '보라매공원')['geometry'])[0]
FOOT = {'footway': 3.2, 'path': 2.6, 'steps': 3.5, 'pedestrian': 5.5, 'cycleway': 3.4}
ROAD = {'primary': 11, 'secondary': 13, 'tertiary': 9, 'residential': 6.5, 'service': 4.5, 'living_street': 6}
lines, roads = [], []
for r in load('segment'):
    c = r.get('class')
    if r['geometry']['type'] != 'LineString' or r.get('subtype') != 'road': continue
    pts = [P(p) for p in r['geometry']['coordinates']]
    if not any(inside(x, y, -60) for x, y in pts): continue
    if c in FOOT:
        line(dp, pts, FOOT[c])
        if c in ('footway', 'path', 'pedestrian'): lines.append(pts)
    elif c in ROAD:
        w = ROAD[c]
        if c not in ('service',): line(dp, pts, w + (6.4 if w > 8 else 3))
        line(dr, pts, w)
        roads.append(dict(w=w, p=pts))
pads = []
for r in land:
    for p in polys(r['geometry']):
        cx, cy = sum(x for x, _ in p) / len(p), sum(y for _, y in p) / len(p)
        if r['class'] in ('pitch', 'track', 'playground'): dz.polygon([q(v) for v in p], fill=255)
        if r['class'] == 'grass' and '잔디' in name(r): dz.polygon([q(v) for v in p], fill=90)
        if r['class'] == 'pedestrian' and inside(cx, cy):
            dp.polygon([q(v) for v in p], fill=255)
            if -40 < cx < 110 and 100 < cy < 175: pads.append([round(cx, 1), round(cy, 1), round(max(math.dist((cx, cy), v) for v in p), 1)])
for r in load('water'):
    for p in polys(r['geometry']): dw.polygon([q(v) for v in p], fill=255)
# 물 위를 지나는 길은 다리로 본다.
dry = Image.composite(Image.new('L', water.size, 0), water, Image.eval(Image.merge('RGB', (path, road, road)).convert('L'), lambda v: 255 if v > 60 else 0))
# 들를 곳 가운데 건물인 곳: 어림 좌표에서 가장 가까운 벽을 찾아 입구를 단다.
GATES = {'grade': (-250, 326), 'middle': (222, 268), 'high': (-345, 0), 'hospital': (374, 34), 'pharmacy': (404, -52), 'youth': (192, 64), 'safety': (-222, -52), 'fire': (-150, 162), 'gym': (-246, 155), 'store': (478, -247), 'weather': (-175, 92)}
campus = [p for r in land if r['class'] in ('school', 'hospital') for p in polys(r['geometry'])]
def within(x, y, p):
    c = False
    for (ax, ay), (bx, by) in zip(p, p[1:] + p[:1]):
        if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax: c = not c
    return c
random.seed(1)
B, signs = [], []
SKIP = ('보라매공원 관리사무소', '보라매현대')
SHOPS = 15
def near_road(x, y):
    best = (99, 0)
    for r in roads:
        for a, b in zip(r['p'], r['p'][1:]):
            dx, dy = b[0] - a[0], b[1] - a[1]
            t = max(0, min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / max(1e-6, dx * dx + dy * dy)))
            d = math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) - r['w'] / 2
            if d < best[0]: best = (d, r['w'])
    return best
home = None
for r in load('building'):
    for p in polys(r['geometry']):
        if p[0] == p[-1]: p = p[:-1]
        cx, cy = sum(x for x, _ in p) / len(p), sum(y for _, y in p) / len(p)
        if name(r) == '보라매현대': home = p
        if not inside(cx, cy, -110) or name(r) in SKIP: continue
        area2 = sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))
        if area2 < 0: p = p[::-1]
        area = abs(area2) / 2
        if area < 12: continue
        cls = r.get('class') or ''
        h = r.get('height') or (r.get('num_floors') or 0) * 3.1
        apt = cls == 'apartments' or (not cls and h > 38)
        if not h: h = 45 + random.random() * 15 if apt else 4 if area < 60 else 7 + 3.1 * random.randrange(0, 3) if area < 260 else 13 + random.random() * 4
        tower = cls == 'commercial' and h > 60
        kind = 'glass' if tower and random.random() < .45 else 'tower' if tower else ('apt2' if random.random() < .35 else 'apt') if apt else 'public' if cls in ('public', 'school', 'fire_station', 'hospital', 'university') or name(r).endswith(('센터', '학교', '복지관', '수련관', '사업소')) or any(within(cx, cy, c) for c in campus) else 'villa' if area < 260 and h < 17 else 'block'
        shop = 0
        if kind in ('glass', 'tower', 'block', 'villa') and area > 60:
            n = len(p)
            for i in range(n):
                a, b = p[i], p[(i + 1) % n]
                L = math.dist(a, b)
                mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
                nx, ny = (b[1] - a[1]) / max(L, .01), -(b[0] - a[0]) / max(L, .01)
                if L < 6 or not inside(mx, my, 6): continue
                d, w = near_road(mx + nx * 3, my + ny * 3)
                if d > (18 if kind in ('glass', 'tower') else 7) or w < 6: continue
                shop = 1
                if kind == 'villa' and random.random() < .55: continue
                k = int(L // 6.4)
                for j in range(k):
                    if random.random() < .22: continue
                    t = (j + .5) * 6.4 + (L - k * 6.4) / 2
                    signs.append([round(a[0] + (b[0] - a[0]) * t / L + nx * .18, 1), round(a[1] + (b[1] - a[1]) * t / L + ny * .18, 1), round(math.atan2(ny, nx), 2)])
        B.append(dict(ring=[[round(x, 2), round(y, 2)] for x, y in p], h=round(h, 1), kind=kind, shop=shop, seed=random.randrange(0, 60) * 3.2))
        db.polygon([q(v) for v in p], fill=255)
if home: db.polygon([q(v) for v in home], fill=255)
stops = {}
for k, (x, y) in GATES.items():
    best = None
    for b in B:
        r = b['ring']
        for a, c in zip(r, r[1:] + r[:1]):
            L = math.dist(a, c)
            if L < 9: continue
            t = max(4.5 / L, min(1 - 4.5 / L, ((x - a[0]) * (c[0] - a[0]) + (y - a[1]) * (c[1] - a[1])) / L / L))
            px, py = a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t
            d = math.hypot(px - x, py - y)
            if best is None or d < best[0]: best = (d, px, py, math.atan2(-(c[0] - a[0]), c[1] - a[1]))
    stops[k] = [round(v, 2) for v in best[1:]]
    signs = [g for g in signs if math.hypot(g[0] - best[1], g[1] - best[2]) > 7.5]
solid = Image.composite(Image.new('L', water.size, 255), block, dry)
m = 9 * S * SS
edge = Image.new('L', water.size, 255); ImageDraw.Draw(edge).rectangle((m, m, PX * SS - m, PX * SS - m), fill=0)
solid = Image.composite(edge, solid, edge)
small = lambda im, blur=1.3: im.resize((PX, PX), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))
# 채널: 길, 광장, 물. 차도는 따로 담는다.
Image.merge('RGB', (small(path), small(plaza), small(dry))).quantize(128, dither=Image.Dither.NONE).convert('RGB').save(f'{OUT}/ground.webp', lossless=True, quality=100, method=6)
small(road, 1).resize((2048, 2048), Image.LANCZOS).quantize(16, dither=Image.Dither.NONE).convert('L').save(f'{OUT}/road.webp', lossless=True, quality=100, method=6)
blk = np.array(solid.resize((GRID, GRID), Image.BOX)) > 110
rows = []
for row in blk:
    cuts = np.flatnonzero(np.diff(np.concatenate(([0], row.astype(np.int8), [0]))))
    rows.append(np.diff(np.concatenate(([0], cuts, [GRID]))).tolist())
# 나무: 높이 자료에서 둘레보다 높은 점. 잎 덮개가 겹친 숲은 5.5m 간격으로 솎는다.
chm = np.load(f'{SRC}/chm.npy').astype(float)
at = lambda im, x, y: im.getpixel(tuple(int(v) for v in q((x, y)))) if inside(x, y, 2) else 255
cand = []
for j in range(3, chm.shape[0] - 3):
    for i in range(3, chm.shape[1] - 3):
        h = chm[j, i]
        if h >= 4 and h == chm[j - 2:j + 3, i - 2:i + 3].max():
            x, y = i + .5 - 620, 620 - j - .5
            if inside(x, y, 3): cand.append((h + random.random(), x, y))
cand.sort(reverse=True)
bins, trees = {}, []
for h, x, y in cand:
    gap = 5.5 if h < 12 else 6.5
    k = (int(x // 7), int(y // 7))
    if any(math.hypot(u - x, v - y) < gap for a in (-1, 0, 1) for b in (-1, 0, 1) for u, v in bins.get((k[0] + a, k[1] + b), ())): continue
    if at(block, x, y) or at(road, x, y) or at(dry, x, y) or at(path, x, y): continue
    bins.setdefault(k, []).append((x, y)); trees += [round(x), round(y), round(h)]
def thin(pts):
    out = [pts[0]]
    for p in pts[1:-1]:
        if math.dist(p, out[-1]) > 2.5: out.append(p)
    return [[round(x, 1), round(y, 1)] for x, y in out + [pts[-1]]]
keep = lambda pts: any(inside(x, y, 8) for x, y in pts)
json.dump(dict(buildings=B, home=home), open(f'{HERE}/park-map.json', 'w'), separators=(',', ':'))
json.dump(dict(x0=X0, y0=Y0, size=SIZE, cells=GRID, pads=pads, paths=[thin(p) for p in lines if keep(p)], roads=[[r['w'], thin(r['p'])] for r in roads if keep(r['p']) and r['w'] > 5], park=thin(ring), signs=signs, stops=stops, trees=trees, home=thin(home), block=rows), open(f'{OUT}/map.json', 'w'), separators=(',', ':'))
print(stops, len(B), 'buildings', len(trees) // 3, 'trees', len(signs), 'signs', pads, [[round(a, 1), round(b, 1)] for a, b in home])
Image.fromarray((~blk * 200).astype(np.uint8)).save(f'{SRC}/block.png')
