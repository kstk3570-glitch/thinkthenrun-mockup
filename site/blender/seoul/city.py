"""Overture Maps(OpenStreetMap 포함)와 지형 자료로 게임용 서울 지도를 만든다.
원점 126.99E 37.56N, 단위 미터, 동쪽이 +x, 북쪽이 +y. 사용: python3 city.py <자료 폴더> <저장 폴더> [칸 번호 ...]"""
import gzip, heapq, json, math, os, sys
from collections import defaultdict
from multiprocessing import Pool
import numpy as np
import pyarrow.parquet as pq
import shapely
from PIL import Image, ImageDraw
from scipy import ndimage
from scipy.spatial import cKDTree
from shapely.ops import substring

SRC, OUT = sys.argv[1:3]
ONLY = sys.argv[3:]
LA, LO = 37.56, 126.99
KX, KY = math.cos(math.radians(LA)) * 111320, 110990
X0, X1, Y0, Y1, TILE = -20000, 18000, -16000, 16000, 2000
CELL = 50
rng = np.random.default_rng(7)
XY = lambda lon, lat: ((lon - LO) * KX, (lat - LA) * KY)


def load(name):
    t = pq.read_table(f'{SRC}/{name}.parquet')
    g = shapely.from_wkb(np.array(t['geometry'].combine_chunks().to_numpy(zero_copy_only=False)))
    g = shapely.transform(g, lambda c: np.column_stack(XY(c[:, 0], c[:, 1])))
    return t, g


def col(t, name):
    return np.array(t[name].to_pylist(), dtype=object)


def names(t):
    return np.array([(n or {}).get('primary') or '' for n in t['names'].to_pylist()], dtype=object)


def rings(g):
    """폴리곤마다 (바깥, 구멍들)"""
    for p in shapely.get_parts(g):
        if p.geom_type == 'Polygon' and not p.is_empty:
            yield [np.asarray(p.exterior.coords)[:-1]] + [np.asarray(r.coords)[:-1] for r in p.interiors]


# ---------- 지형 ----------
def terrain(river):
    z = 12
    fs = sorted(os.listdir(f'{SRC}/../dem'))
    xs, ys = sorted({int(f.split('_')[0]) for f in fs}), sorted({int(f.split('_')[1][:-4]) for f in fs})
    big = np.zeros((len(ys) * 256, len(xs) * 256), np.float32)
    for f in fs:
        x, y = int(f.split('_')[0]), int(f.split('_')[1][:-4])
        a = np.asarray(Image.open(f'{SRC}/../dem/{f}').convert('RGB')).astype(np.float32)
        big[(y - ys[0]) * 256:(y - ys[0] + 1) * 256, (x - xs[0]) * 256:(x - xs[0] + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    gx, gy = np.meshgrid(np.arange(X0, X1 + 1, CELL), np.arange(Y0, Y1 + 1, CELL))
    lon, lat = gx / KX + LO, gy / KY + LA
    px = ((lon + 180) / 360 * 2 ** z - xs[0]) * 256 - .5
    py = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * 2 ** z - ys[0]) * 256 - .5
    h = ndimage.map_coordinates(big, [py, px], order=1, mode='nearest')
    # 위성 지형에는 건물 높이가 섞여 있다. 낮은 땅에서는 튀어나온 부분을 깎는다.
    flat = ndimage.gaussian_filter(ndimage.grey_opening(h, 9), 2.2)
    k = np.clip((ndimage.gaussian_filter(h, 3) - 50) / 40, 0, 1)
    h = flat * (1 - k) + ndimage.gaussian_filter(h, .7) * k
    img = Image.new('1', (h.shape[1], h.shape[0]))
    d = ImageDraw.Draw(img)
    for r in rings(river):
        for i, ring in enumerate(r):
            d.polygon([((x - X0) / CELL, (y - Y0) / CELL) for x, y in ring], fill=0 if i else 1)
    wet = ndimage.binary_dilation(np.asarray(img), iterations=1)
    dry = np.maximum(h, 7)
    far = ndimage.distance_transform_edt(~wet)
    # 강바닥은 둘레 땅보다 조금 낮게, 한강은 한 높이로 둔다. 물은 바닥에서 1.4m 위에 그린다.
    level = np.maximum(4, ndimage.gaussian_filter(ndimage.minimum_filter(h, 7), 3) - 4)
    low = np.where(wet, level - 1.4, np.where(far < 4, np.maximum(h, level + 1.5), h))
    bank = ndimage.gaussian_filter(np.where(wet, np.maximum(9, level + 4), dry), 3)
    return low, bank


def sample(grid, x, y):
    """화면의 삼각형과 같은 방법으로 높이를 읽는다(대각선: 왼쪽 아래에서 오른쪽 위)."""
    fx, fy = np.clip((np.asarray(x) - X0) / CELL, 0, grid.shape[1] - 1.001), np.clip((np.asarray(y) - Y0) / CELL, 0, grid.shape[0] - 1.001)
    i, j = fx.astype(int), fy.astype(int)
    u, v = fx - i, fy - j
    a, b, c, d = grid[j, i], grid[j, i + 1], grid[j + 1, i], grid[j + 1, i + 1]
    return np.where(u > v, a + (b - a) * u + (d - b) * v, a + (d - c) * u + (c - a) * v)


# ---------- 건물 ----------
VILLA, APT, GLASS, SHOP, SCHOOL, HANOK, SHED = range(7)
HANOKS = [(126.9735, 37.5757, 126.9795, 37.5838, 1), (126.9885, 37.5768, 126.9975, 37.5835, 1), (126.9915, 37.5718, 126.9965, 37.5765, 1), (126.9738, 37.5645, 126.9768, 37.5668, 1), (126.9815, 37.5790, 126.9885, 37.5850, 0), (126.9935, 37.5585, 126.9955, 37.5600, 0), (126.9883, 37.5735, 126.9907, 37.5752, 0)]
LANDMARKS = [('63빌딩', 126.9402, 37.5198, 60), ('국회의사당', 126.9142, 37.5319, 90), ('근정전', 126.9770, 37.5786, 40), ('광화문', 126.9769, 37.5760, 40), ('숭례문', 126.9753, 37.5600, 40), ('흥인지문', 127.0096, 37.5711, 40), ('동대문디자인플라자', 127.0094, 37.5667, 170), ('남산서울타워', 126.9882, 37.5512, 60), ('올림픽 주경기장', 127.0728, 37.5158, 160), ('올림픽공원 세계평화의문', 127.1155, 37.5182, 60), ('월드컵경기장', 126.8973, 37.5683, 170), ('롯데월드타워', 127.1026, 37.5126, 75), ('경회루', 126.9760, 37.5797, 30)]


def buildings(places):
    t, g = load('building')
    nm, cls = names(t), col(t, 'class')
    h = np.array([x or 0 for x in t['height'].to_pylist()], float)
    fl = np.array([x or 0 for x in t['num_floors'].to_pylist()], float)
    area = shapely.area(g)
    c = shapely.get_coordinates(shapely.centroid(g))
    ok = (area > 14) & (c[:, 0] > X0) & (c[:, 0] < X1) & (c[:, 1] > Y0) & (c[:, 1] < Y1)
    for name, lon, lat, r in LANDMARKS:
        x, y = XY(lon, lat)
        near = np.hypot(c[:, 0] - x, c[:, 1] - y) < r * 1.6
        hit = near & np.array([name in n if len(name) > 2 else name == n for n in nm])
        if name == '롯데월드타워': hit |= np.hypot(c[:, 0] - x, c[:, 1] - y) < 50
        if name == '월드컵경기장': hit |= near & (area > 6000)
        print(name, hit.sum(), nm[hit][:3], [[round(v) for v in p] for p in c[hit][:3]], (round(x), round(y)))
        ok &= ~hit
    box = shapely.oriented_envelope(g)
    bc = [shapely.get_coordinates(b)[:4] for b in box]
    side = np.array([sorted((math.dist(q[0], q[1]), math.dist(q[1], q[2]))) if len(q) > 3 else (1, 1) for q in bc])
    known = h > 0
    h = np.where(known, h, np.where(fl > 0, fl * 3.1 + 1.2, 0))
    apt = np.isin(cls, ['apartments', 'dormitory'])
    # 이름표가 없는 판상형 아파트: 폭 9~19m에 길쭉한 건물이 비슷한 이웃과 함께 있을 때
    slab = (side[:, 0] > 8.5) & (side[:, 0] < 20) & (side[:, 1] > 32) & (area > 330) & (area < 2200) & (area / np.maximum(1, side.prod(1)) > .6)
    slab &= np.array([x in (None, 'residential') for x in cls])
    tree = cKDTree(c[slab | apt])
    mates = np.array([len(m) for m in tree.query_ball_point(c[slab], 130)])
    apt[np.flatnonzero(slab)[mates >= 4]] = True
    near = cKDTree(c[(h > 0) & apt])
    ha = h[(h > 0) & apt]
    todo = np.flatnonzero((h == 0) & apt)
    d, i = near.query(c[todo], k=5, distance_upper_bound=450)
    for n, (dd, ii) in zip(todo, zip(d, i)):
        v = ha[ii[np.isfinite(dd)]]
        h[n] = np.median(v) if len(v) else 42 if slab[n] else 15
    shops = np.zeros(len(g), int)
    st = shapely.STRtree(g)
    pi, bi = st.query(shapely.points(places), predicate='within')
    np.add.at(shops, bi, 1)
    other = h == 0
    r = rng.random(len(g))
    guess = np.select([area < 45, area < 90, area < 190, area < 420, area < 1200], [3.6 + 2 * r, 6.5 + 2.5 * r, 9.5 + 4 * r, 12 + 7 * r, 13 + 9 * r], 11 + 8 * r)
    guess += np.minimum(shops, 8) * 1.3
    guess = np.where(np.isin(cls, ['school', 'university', 'kindergarten', 'public', 'civic', 'library']), 11 + 5 * r, guess)
    guess = np.where(np.isin(cls, ['industrial', 'warehouse', 'greenhouse', 'roof', 'shelter', 'parking', 'shed', 'garage']), 4 + 4 * r, guess)
    guess = np.where(np.isin(cls, ['house', 'detached', 'terrace']), 6 + 4 * r, guess)
    h = np.where(other, guess, h)
    kind = np.full(len(g), VILLA)
    kind[(shops >= 1) & (area > 70)] = SHOP
    kind[np.isin(cls, ['commercial', 'retail', 'hotel'])] = SHOP
    kind[(area > 420) & (kind == VILLA)] = SHOP
    kind[(kind == SHOP) & (h > 38)] = GLASS
    kind[np.isin(cls, ['office', 'hospital'])] = GLASS
    kind[np.isin(cls, ['school', 'university', 'kindergarten', 'public', 'civic', 'library', 'government'])] = SCHOOL
    kind[np.isin(cls, ['industrial', 'warehouse', 'greenhouse', 'roof', 'shelter', 'parking', 'shed', 'garage', 'hangar'])] = SHED
    kind[apt] = np.where(h[apt] > 11, APT, VILLA)
    kind[(h > 60) & (kind == VILLA)] = GLASS
    for a, b, a2, b2, palace in HANOKS:
        (x, y), (x2, y2) = XY(a, b), XY(a2, b2)
        m = (c[:, 0] > x) & (c[:, 0] < x2) & (c[:, 1] > y) & (c[:, 1] < y2) & (~(known & (h > 14)) if palace else (area < 220) & ~(known & (h > 8)))
        kind[m] = HANOK
        h[m] = np.clip(3.2 + side[m, 0] * .14, 3.4, 8)
    # 네모에 가까우면 네 꼭짓점으로 줄인다.
    fill = area / np.maximum(1, side.prod(1))
    shape = shapely.simplify(g, .9)
    out = []
    for i in np.flatnonzero(ok):
        if fill[i] > .86 or kind[i] == HANOK or area[i] < 45:
            ring = bc[i]
        else:
            parts = shapely.get_parts(shape[i])
            ring = np.asarray(max(parts, key=lambda p: p.area).exterior.coords)[:-1]
        if len(ring) < 3 or len(ring) > 120: continue
        if np.sum(ring[:, 0] * np.roll(ring[:, 1], -1) - np.roll(ring[:, 0], -1) * ring[:, 1]) < 0: ring = ring[::-1]
        out.append((c[i], int(kind[i]), float(min(h[i], 400)), ring))
    print('건물', len(out), '높이 자료 있음', int((known | (fl > 0)).sum()), np.bincount(kind[ok]))
    return out


# ---------- 길 ----------
ROAD = dict(motorway=0, trunk=0, primary=1, secondary=2, tertiary=3, residential=4, unclassified=4, living_street=4, service=5, footway=6, path=6, steps=6, pedestrian=6, cycleway=6, track=6, standard_gauge=8, subway=8, light_rail=8)
CROSSWALK = 7
BRIDGE, ONEWAY = 16, 32


def roads(bank):
    t, g = load('segment')
    cls, sub = col(t, 'class'), col(t, 'subclass')
    out, links, ends = [], defaultdict(list), set()
    key = lambda p: (round(p[0], 1), round(p[1], 1))
    for i, geom in enumerate(g):
        k = ROAD.get(cls[i])
        if k is None or geom.geom_type != 'LineString' or sub[i] in ('sidewalk', 'parking_aisle', 'driveway'): continue
        if sub[i] == 'crosswalk': k = CROSSWALK
        one = ONEWAY if any((a.get('when') or {}).get('heading') == 'backward' for a in (t['access_restrictions'][i].as_py() or [])) and k < 5 else 0
        spans, hide = [], k == 8 and cls[i] == 'subway'
        for f in t['road_flags'][i].as_py() or []:
            a, b = f['between'] or (0, 1)
            if 'is_tunnel' in f['values']: spans.append((a, b, -1))
            elif 'is_bridge' in f['values']: spans.append((a, b, 1))
        if hide and not spans: continue
        cuts = sorted({0, 1, *[s[0] for s in spans], *[s[1] for s in spans]})
        for a, b in zip(cuts, cuts[1:]):
            m = (a + b) / 2
            s = next((v for p, q, v in spans if p <= m <= q), 0)
            if s < 0 or (hide and s <= 0) or (b - a) * geom.length < 1.5: continue
            part = substring(geom, a, b, normalized=True) if (a, b) != (0, 1) else geom
            part = shapely.simplify(part, .6)
            p = shapely.get_coordinates(part)
            if s > 0:
                p = shapely.get_coordinates(shapely.segmentize(part, 40))
                for q, r in zip(p, p[1:]):
                    d = math.dist(q, r); links[key(q)].append((key(r), d)); links[key(r)].append((key(q), d))
            elif k < 6: ends.update((key(p[0]), key(p[-1])))
            out.append([k | one | (BRIDGE if s > 0 else 0), p, None])
    # 다리는 땅과 만나는 곳에서부터 서서히 올라간다.
    dist = {n: 0 for n in links if n in ends}
    for n, l in links.items():
        if len(l) == 1: dist.setdefault(n, 0)
    heap = [(0, n) for n in dist]
    heapq.heapify(heap)
    while heap:
        d, n = heapq.heappop(heap)
        if d > dist[n]: continue
        for m, l in links[n]:
            if d + l < dist.get(m, 1e9): dist[m] = d + l; heapq.heappush(heap, (d + l, m))
    for r in out:
        if r[0] & BRIDGE: r[2] = sample(bank, r[1][:, 0], r[1][:, 1]) + np.array([min(8.5, dist.get(key(p), 0) * .085) for p in r[1]])
    print('길', len(out), '다리', sum(r[2] is not None for r in out))
    return out


# ---------- 가게 ----------
SHOPS = '음식점 카페 편의점 약국 미용실 옷가게 술집 병원 은행 학원 헬스장 빵집 꽃집 마트 서점 호텔 부동산 치과 치킨 안경 전자제품 세탁소 노래방 사진관'.split()
SHOP_OF = dict(restaurant=0, casual_eatery=0, food_and_drink=0, cafe=1, coffee_shop=1, non_alcoholic_beverage_venue=1, convenience_store=2, pharmacy_and_drug_store=3, personal_or_beauty_service=4, personal_care_and_beauty_store=4, wellness_service=4, fashion_and_apparel_store=5, shopping=5, bar=6, lounge=6, hospital=7, specialized_health_care=7, surgery=7, outpatient_care_facility=7, health_care=7, bank_or_credit_union=8, specialty_school=9, education=9, gym=10, fitness_studio=10, sport_or_fitness_facility=10, flowers_and_gifts_store=12, food_and_beverage_store=13, books_music_and_video_store=14, hotel=15, lodging=15, real_estate_service=16, dental_clinic=17, fast_food_restaurant=18, vision_or_eye_care_clinic=19, electronics_store=20, home_service=21, music_venue=22, media_service=23)


def shops():
    t, g = load('place')
    cat, conf = col(t, 'basic_category'), np.array(t['confidence'].to_pylist(), float)
    kind = np.array([SHOP_OF.get(c, -1) for c in cat])
    bake = np.array([any(w in n for w in ('베이커리', '빵', '제과')) for n in names(t)])
    kind[bake & (kind == 1)] = 11
    ok = (kind >= 0) & (conf > .45)
    return shapely.get_coordinates(g)[ok], kind[ok]


# ---------- 땅 ----------
GRASS, FOREST, WATER, PITCH, PLAZA, SAND, FARM, YARD, PLAY, RAIL, RIVER = range(11)


def grounds():
    out = []
    t, g = load('land_cover'); s = col(t, 'subtype')
    for a, b in zip(s, g):
        if a in ('forest', 'shrub'): out.append((FOREST if a == 'forest' else GRASS, b))
        if a == 'crop': out.append((FARM, b))
    t, g = load('land'); s = col(t, 'subtype'); l = col(t, 'class')
    for a, b, c in zip(s, g, l):
        k = dict(forest=FOREST, grass=GRASS, sand=SAND, rock=SAND, shrub=GRASS, wetland=GRASS).get(a)
        if k is not None and b.geom_type.endswith('Polygon'): out.append((k, b))
    t, g = load('land_use'); s = col(t, 'class')
    K = dict(residential=YARD, school=YARD, university=YARD, park=GRASS, grass=GRASS, garden=GRASS, golf_course=GRASS, fairway=GRASS, green=GRASS, cemetery=GRASS, village_green=GRASS, recreation_ground=GRASS, farmland=FARM, meadow=GRASS, orchard=FARM, allotments=FARM, flowerbed=GRASS, pitch=PITCH, track=PLAY, playground=PLAY, pedestrian=PLAZA, plaza=PLAZA, railway=RAIL, bunker=SAND, traffic_island=GRASS, dog_park=GRASS)
    for a, b in zip(s, g):
        if a in K and b.geom_type.endswith('Polygon'): out.append((K[a], b))
    t, g = load('water'); s = col(t, 'class')
    wet = [b for a, b in zip(s, g) if b.geom_type.endswith('Polygon') and a not in ('swimming_pool', 'wastewater') and b.area > 250]
    out += [(RIVER if b.area > 60000 else WATER, b) for b in wet]
    order = [FARM, YARD, FOREST, GRASS, SAND, RAIL, PLAZA, PLAY, PITCH, WATER, RIVER]
    out.sort(key=lambda r: (order.index(r[0]), -r[1].area))
    out = [(k, shapely.make_valid(shapely.simplify(b, 1.5))) for k, b in out]
    river = shapely.union_all([b for b in wet if b.area > 60000])
    return out, river


# ---------- 저장 ----------
def i16(values, step=.05):
    """이웃 값과의 차이만 담고, 높은 바이트와 낮은 바이트를 나눠 압축이 잘되게 한다."""
    a = np.round(np.asarray(values, float) / step).astype(np.int64).reshape(-1)
    d = np.diff(a, prepend=0).astype(np.int16).view(np.uint8).reshape(-1, 2)
    return d.T.tobytes()


def pack(sections):
    head, body = {}, b''
    for name, n, data in sections:
        head[name] = [len(body), n]; body += data
    h = json.dumps(head, separators=(',', ':')).encode()
    return gzip.compress(len(h).to_bytes(4, 'little') + h + body, 9, mtime=0)


def tile(job):
    i, j = job
    cx, cy = X0 + (i + .5) * TILE, Y0 + (j + .5) * TILE
    mid = np.array([cx, cy])
    half = TILE / 2
    area = shapely.box(cx - half, cy - half, cx + half, cy + half)
    wide = shapely.box(cx - half - 4, cy - half - 4, cx + half + 4, cy + half + 4)
    B = [B_ALL[n] for n in B_IN[job]]
    R = []
    for n in R_TREE.query(area, predicate='intersects'):
        k, p, z = R_ALL[n]
        if k & BRIDGE:  # 다리는 처음 시작하는 칸이 통째로 그린다.
            if int((p[0][0] - X0) // TILE) == i and int((p[0][1] - Y0) // TILE) == j: R.append((k, p, z))
            continue
        for part in shapely.get_parts(shapely.intersection(R_GEO[n], area)):
            if part.geom_type == 'LineString' and part.length > 1: R.append((k, shapely.get_coordinates(part), None))
    R = [(k, p[s:s + 250], None if z is None else z[s:s + 250]) for k, p, z in R for s in range(0, max(1, len(p) - 1), 249)]
    G = []
    for n in sorted(G_TREE.query(area, predicate='intersects')):
        k, g = G_ALL[n]
        try: cut = shapely.intersection(g, wide)
        except shapely.errors.GEOSException: continue
        if cut.area < 20: continue
        for part in rings(cut):
            G += [(k | (128 if e else 0), r) for e, r in enumerate(part)]
    # 간판: 길을 보는 벽에 붙인다.
    P = []
    lines = [shapely.LineString(p) for k, p, z in R if (k & 15) < 6 and len(p) > 1]
    if B and len(lines):
        rt, bt = shapely.STRtree(lines), shapely.STRtree([shapely.Polygon(b[3]) for b in B])
        used = defaultdict(int)
        pts = S_XY[S_IN.get(job, [])]; cats = S_K[S_IN.get(job, [])]
        faces = {}
        for p, c in zip(pts, cats):
            hit = bt.query_nearest(shapely.Point(p), max_distance=18, all_matches=False)
            if not len(hit) or B[hit[0]][1] in (APT, HANOK): continue
            n = hit[0]
            if n not in faces:
                ring = B[n][3]; f = []
                for a, b in zip(ring, np.roll(ring, -1, 0)):
                    l = math.dist(a, b)
                    if l < 3.2: continue
                    m, nrm = (a + b) / 2, np.array([b[1] - a[1], a[0] - b[0]]) / l
                    q = shapely.Point(m + nrm * 1.5)
                    e = rt.query_nearest(q, max_distance=45, all_matches=False)
                    f.append(((shapely.distance(q, lines[e[0]]) if len(e) else 60) - min(l, 20) * .3, a, b, nrm, l))
                f.sort(key=lambda r: r[0]); faces[n] = f[:2]
            if not faces[n]: continue
            _, a, b, nrm, l = faces[n][used[n] % len(faces[n])] if len(faces[n]) > 1 and used[n] % 3 == 2 else faces[n][0]
            slots = max(1, int(l / 4.6)); s = used[n]; used[n] += 1
            floor = s // slots
            if floor * 3.1 + 4 > B[n][2] or floor > 5: continue
            o = a + (b - a) * ((s % slots + .5) / slots)
            P.append((o + nrm * .12, int(round((math.atan2(nrm[1], nrm[0]) / math.tau % 1) * 256)) % 256, int(c), floor, int(min(44, (l / slots) * 10 * .86))))
    cat = lambda rows: np.concatenate(rows) - mid if rows else np.zeros((0, 2))
    bx, rx, gx, px = cat([b[3] for b in B]), cat([r[1] for r in R]), cat([g[1] for g in G]), cat([p[0][None] for p in P])
    rz = np.concatenate([r[2] for r in R if r[2] is not None] or [np.zeros(0)])
    u8 = lambda v: np.array(list(v), np.uint8).tobytes()
    data = pack([
        ('bn', len(B), u8(len(b[3]) for b in B)), ('bk', len(B), u8(b[1] for b in B)), ('bh', len(B), i16([b[2] for b in B], .1)),
        ('bx', len(bx), i16(bx[:, 0])), ('by', len(bx), i16(bx[:, 1])),
        ('rn', len(R), u8(len(r[1]) for r in R)), ('rk', len(R), u8(r[0] for r in R)), ('rx', len(rx), i16(rx[:, 0], .1)), ('ry', len(rx), i16(rx[:, 1], .1)), ('rz', len(rz), i16(rz)),
        ('gn', len(G), i16([len(g[1]) for g in G], 1)), ('gk', len(G), u8(g[0] for g in G)), ('gx', len(gx), i16(gx[:, 0], .1)), ('gy', len(gx), i16(gx[:, 1], .1)),
        ('px', len(P), i16(px[:, 0])), ('py', len(P), i16(px[:, 1])), ('pa', len(P), u8(p[1] for p in P)), ('pk', len(P), u8(p[2] for p in P)), ('pf', len(P), u8(p[3] for p in P)), ('pw', len(P), u8(p[4] for p in P))])
    open(f'{OUT}/{i}_{j}.bin', 'wb').write(data)
    return job, len(B), len(R), len(P), len(data)


def overview():
    """멀리 보이는 땅과 작은 지도에 쓰는 서울 전체 그림"""
    W, H = 3040, 2560
    s = W / (X1 - X0)
    im = Image.new('RGB', (W, H), '#c9c6ba'); d = ImageDraw.Draw(im)
    q = lambda r: [((x - X0) * s, (Y1 - y) * s) for x, y in r]
    dens = np.zeros((H // 8, W // 8))
    for b in B_ALL: dens[min(H // 8 - 1, int((Y1 - b[0][1]) * s / 8)), min(W // 8 - 1, int((b[0][0] - X0) * s / 8))] += 1
    C = {GRASS: '#86b35f', FOREST: '#4f8a4c', WATER: '#3f8fb5', PITCH: '#c9ab7e', PLAZA: '#d9d4c6', SAND: '#c9bfa5', FARM: '#a9bd74', YARD: '#c2c6ae', PLAY: '#b98a6c', RAIL: '#a8a298'}
    for k, g in G_ALL:
        if k in (WATER, RIVER): continue
        for r in rings(g): d.polygon(q(r[0]), fill=C[k])
    wet = Image.new('1', (W, H)); w = ImageDraw.Draw(wet)
    for k, g in G_ALL:
        if k not in (WATER, RIVER): continue
        for r in rings(g):
            for e, ring in enumerate(r): w.polygon(q(ring), fill=0 if e else 1)
    im.paste(C[WATER], (0, 0, W, H), wet)
    for b in B_ALL:
        x, y = (b[0][0] - X0) * s, (Y1 - b[0][1]) * s
        d.rectangle((x - .6, y - .6, x + .6, y + .6), fill=('#b9a48f', '#e6e1d6', '#9fb2bf', '#d3cabb', '#e3d9c0', '#6f7478', '#b5bcc0')[b[1]])
    for k, p, z in R_ALL:
        if (k & 15) < 3: d.line(q(p), fill='#8b8d92', width=2 if (k & 15) < 2 else 1)
    im.save(f'{OUT}/seoul.webp', quality=80, method=6)
    os.makedirs(f'{OUT}/lite', exist_ok=True)
    im.resize((2048, 2048 * im.height // im.width), Image.LANCZOS).save(f'{OUT}/lite/seoul.webp', quality=78, method=6)


if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    S_XY, S_K = shops()
    G_ALL, river = grounds()
    low, bank = terrain(river)
    a = np.round(low * 10).astype(np.int64)
    d = np.diff(a, axis=1, prepend=0).astype(np.int16)
    open(f'{OUT}/ground.bin', 'wb').write(gzip.compress(d.reshape(-1).view(np.uint8).reshape(-1, 2).T.tobytes(), 9, mtime=0))
    print('지형', low.shape, low.min().round(1), low.max().round(1))
    B_ALL = buildings(S_XY)
    R_ALL = roads(bank)
    B_IN, S_IN = defaultdict(list), defaultdict(list)
    cell = lambda p: (int((p[0] - X0) // TILE), int((p[1] - Y0) // TILE))
    for n, b in enumerate(B_ALL): B_IN[cell(b[0])].append(n)
    for n, p in enumerate(S_XY): S_IN[cell(p)].append(n)
    R_GEO = [shapely.LineString(r[1]) for r in R_ALL]
    R_TREE, G_TREE = shapely.STRtree(R_GEO), shapely.STRtree([g[1] for g in G_ALL])
    jobs = [tuple(map(int, o.split('_'))) for o in ONLY] or [(i, j) for i in range((X1 - X0) // TILE) for j in range((Y1 - Y0) // TILE)]
    with Pool(4) as pool: done = list(pool.imap_unordered(tile, jobs, 4))
    if not ONLY: overview()
    # 먼 곳의 높은 건물
    tall = [b for b in B_ALL if b[2] > 42]
    rows = []
    for c, k, h, ring in tall:
        q = shapely.get_coordinates(shapely.oriented_envelope(shapely.Polygon(ring)))[:4]
        w, l = math.dist(q[0], q[1]), math.dist(q[1], q[2]); m = q.mean(0)
        rows.append((m[0], m[1], w, l, math.atan2(*(q[1] - q[0])[::-1]) % math.pi, h, k))
    T = np.array(rows); T = T[np.lexsort((T[:, 1] // 500, T[:, 0] // 500))]
    open(f'{OUT}/skyline.bin', 'wb').write(pack([(n, len(T), i16(T[:, e], st)) for e, (n, st) in enumerate([('x', 1), ('y', 1), ('w', .1), ('l', .1), ('a', .001), ('h', .1), ('k', 1)])]))
    json.dump(dict(x0=X0, y0=Y0, tile=TILE, cols=(X1 - X0) // TILE, rows=(Y1 - Y0) // TILE, cell=CELL, shops=SHOPS), open(f'{OUT}/city.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print('칸', len(done), '건물', sum(x[1] for x in done), '길', sum(x[2] for x in done), '간판', sum(x[3] for x in done), 'MB', round(sum(x[4] for x in done) / 1e6, 1), '먼 건물', len(tall), '가장 큰 칸', sorted(done, key=lambda x: -x[4])[:3])
