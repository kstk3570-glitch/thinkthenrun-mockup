"""Overture Maps(OpenStreetMap 포함) 자료에서 게임 지도를 만든다. 원점 126.9195E 37.4930N, 단위 미터, 북쪽이 +y."""
import json, math, random, sys
from PIL import Image, ImageDraw, ImageFilter
SRC, HERE, OUT = sys.argv[1:4]
LA, LO = 37.4930, 126.9195
P = lambda c: ((c[0] - LO) * math.cos(math.radians(LA)) * 111320, (c[1] - LA) * 110990)
load = lambda n: json.load(open(f'{SRC}/{n}.json'))
polys = lambda g: [[P(c) for c in p[0]] for p in ([g['coordinates']] if g['type'] == 'Polygon' else g['coordinates'] if g['type'] == 'MultiPolygon' else [])]
X0, Y0, SIZE, PX = -340, -330, 680, 2048
S = PX / SIZE
SS = 2
def canvas(): return Image.new('L', (PX * SS, PX * SS), 0)
def q(p): return ((p[0] - X0) * S * SS, (Y0 + SIZE - p[1]) * S * SS)
path, plaza, water, block = canvas(), canvas(), canvas(), canvas()
dp, dz, dw, db = map(ImageDraw.Draw, (path, plaza, water, block))
def line(d, pts, w):
    r = w * S * SS / 2
    d.line([q(p) for p in pts], fill=255, width=int(2 * r), joint='curve')
    for p in pts:
        x, y = q(p); d.ellipse((x - r, y - r, x + r, y + r), fill=255)
land = load('land_use')
park = next(r for r in land if (r['names'] or {}).get('primary') == '보라매공원')
depot = next(r for r in land if r['class'] == 'railway')
ring = polys(park['geometry'])[0]
widths = {'footway': 3.2, 'path': 2.6, 'steps': 3.5, 'pedestrian': 5.5, 'primary': 20, 'secondary': 13, 'tertiary': 8, 'residential': 6, 'service': 4.5, 'cycleway': 3.4}
lines = []
for r in load('segment'):
    c = r.get('class')
    if r['geometry']['type'] != 'LineString' or c not in widths: continue
    pts = [P(p) for p in r['geometry']['coordinates']]
    if not any(abs(x) < 420 and abs(y) < 420 for x, y in pts): continue
    line(dp, pts, widths[c])
    if c in ('footway', 'path', 'pedestrian'): lines.append(pts)
pads = []
for r in land:
    for p in polys(r['geometry']):
        cx, cy = sum(x for x, _ in p) / len(p), sum(y for _, y in p) / len(p)
        if r['class'] in ('pitch', 'track', 'playground'): dz.polygon([q(v) for v in p], fill=255)
        if r['class'] == 'grass' and '잔디' in ((r['names'] or {}).get('primary') or ''): dz.polygon([q(v) for v in p], fill=90)
        if r['class'] == 'pedestrian' and abs(cx) < 300 and abs(cy) < 300:
            dp.polygon([q(v) for v in p], fill=255)
            if -40 < cx < 110 and 100 < cy < 175: pads.append([round(cx, 1), round(cy, 1), round(max(math.dist((cx, cy), v) for v in p), 1)])
W = [p for r in load('water') for p in polys(r['geometry'])]
for p in W: dw.polygon([q(v) for v in p], fill=255)
db.rectangle((0, 0, *block.size), fill=255)
db.polygon([q(v) for v in ring], fill=0)
for p in polys(depot['geometry']): db.polygon([q(v) for v in p], fill=255)
random.seed(1)
B = []
for r in load('building'):
    for p in polys(r['geometry']):
        if p[0] == p[-1]: p = p[:-1]
        cx, cy = sum(x for x, _ in p) / len(p), sum(y for _, y in p) / len(p)
        name = (r['names'] or {}).get('primary') or ''
        if max(abs(cx), abs(cy)) > 420 or name == '보라매공원 관리사무소': continue
        area = abs(sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(p, p[1:] + p[:1]))) / 2
        if area < 12: continue
        cls = r.get('class') or ''
        h = r.get('height') or (r.get('num_floors') or 0) * 3.1
        apt = cls == 'apartments' or h > 38
        if not h: h = 45 + random.random() * 15 if apt else 4 if area < 90 else 9 if area < 500 else 13
        kind = ('apt2' if random.random() < .35 else 'apt') if apt else 'public' if cls in ('public', 'school') else 'block'
        B.append(dict(ring=[[round(x, 2), round(y, 2)] for x, y in p], h=round(h, 1), kind=kind, seed=random.randrange(0, 60) * 3.2))
        db.polygon([q(v) for v in p], fill=255)
db.bitmap((0, 0), water, fill=255)
small = lambda im, blur: im.resize((PX, PX), Image.LANCZOS).filter(ImageFilter.GaussianBlur(blur))
Image.merge('RGB', (small(path, 1.6), small(plaza, 1.6), small(water, 1.6))).save(f'{OUT}/ground.png', optimize=True)
blk = block.resize((1360, 1360), Image.BOX).point(lambda v: 255 if v > 110 else 0)
# 조각 없이 간단히 담는다: 가로 0.5m 칸 1360x1360, 줄마다 연속 길이
rows = []
d = blk.tobytes()
for y in range(1360):
    row, runs, cur, n = d[y * 1360:(y + 1) * 1360], [], 0, 0
    for v in row:
        if v == cur: n += 1
        else: runs.append(n); cur, n = v, 1
    runs.append(n); rows.append(runs)
r1 = lambda pts: [[round(x, 1), round(y, 1)] for x, y in pts]
json.dump(dict(buildings=B), open(f'{HERE}/park-map.json', 'w'))
json.dump(dict(x0=X0, y0=Y0, size=SIZE, pads=pads, paths=[r1(p) for p in lines if any(abs(x) < 320 and -300 < y < 320 for x, y in p)], park=r1(ring), block=rows), open(f'{OUT}/map.json', 'w'), separators=(',', ':'))
print(len(B), pads)
