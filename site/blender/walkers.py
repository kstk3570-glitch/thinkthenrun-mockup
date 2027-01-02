"""거리를 걷는 사람들. 몸, 얼굴, 옷, 머리 모양은 MakeHuman의 CC0 자료를 쓰고 겉옷, 비니, 목도리는 여기서 만든다.
python3 walkers.py <나갈 폴더> <MakeHuman 자료 폴더> [확인용 그림 폴더]
자료 폴더는 npm 꾸러미 ara3d-data 1.4.0(CC0-1.0)의 assets다. 자료만 읽고 그 안의 코드는 쓰지 않는다."""
import gzip
import json
import math
import os
import struct
import sys
import tempfile
import numpy as np
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *

OUT, DATA = sys.argv[1], sys.argv[2]
SHOT = sys.argv[3] if len(sys.argv) > 3 else None
TYPES = {'Uint32Array': '<u4', 'Uint8Array': 'u1', 'Float32Array': '<f4', 'Uint16Array': '<u2'}


def pack(name):
    b = gzip.decompress(open(f'{DATA}/{name}', 'rb').read())
    n = struct.unpack('<I', b[4:8])[0]
    head = json.loads(b[8:8 + n].decode())
    return head['meta'], {a['name']: np.frombuffer(b, TYPES[a['type']], a['length'], 8 + n + a['offset']) for a in head['arrays']}


META, BASE = pack('base.pack')
TMETA, TARGET = pack('targets.pack')
ITEMS = {(k, x['id']): x for k, v in json.load(open(f'{DATA}/catalog.json')).items() if isinstance(v, list) for x in v if 'id' in x}

# 뼈는 걷는 데 필요한 것만 남기고, 얼굴과 손가락의 무게는 가까운 윗뼈에 더한다.
KEEP = {'root': 'hips', 'spine05': 'spine', 'spine03': 'chest', 'neck01': 'neck', 'head': 'head'}
for side in 'LR':
    KEEP |= {f'upperarm01.{side}': f'arm{side}', f'lowerarm01.{side}': f'elbow{side}', f'wrist.{side}': f'hand{side}', f'upperleg01.{side}': f'leg{side}', f'lowerleg01.{side}': f'knee{side}', f'foot.{side}': f'foot{side}'}
NAMES = list(KEEP.values())
PARENT = {'spine': 'hips', 'chest': 'spine', 'neck': 'chest', 'head': 'neck'} | {a + s: (b + s if b in ('arm', 'elbow', 'leg', 'knee') else b) for s in 'LR' for a, b in (('arm', 'chest'), ('elbow', 'arm'), ('hand', 'elbow'), ('leg', 'hips'), ('knee', 'leg'), ('foot', 'knee'))}
up = {b['name']: b['parent'] for b in META['bones']}
order = [b['name'] for b in META['bones']]


def keeper(name):
    while name not in KEEP:
        name = up[name]
    return NAMES.index(KEEP[name])


REMAP = np.array([keeper(n) for n in order])
WEIGHT = np.zeros((META['vertexCount'], len(NAMES)))
for i in range(META['vertexCount']):
    for k in range(BASE['wOff'][i], BASE['wOff'][i + 1]):
        WEIGHT[i, REMAP[BASE['wBone'][k]]] += BASE['wVal'][k]
# 몸에 붙지 않은 보조 점은 허리에 둔다.
WEIGHT[WEIGHT.sum(1) < 1e-6, 0] = 1
WEIGHT /= WEIGHT.sum(1, keepdims=True)
QUADS = BASE['faceVerts'].reshape(-1, 4)
QUAD_UV = BASE['faceUVs'].reshape(-1, 4)


def shape(mix):
    p = BASE['positions'].reshape(-1, 3).astype(float).copy()
    for name, w in mix.items():
        start, n, unit = TMETA['targets'][name]
        s = slice(start, start + n)
        axis = lambda a: (TARGET[a + 'lo'][s].astype(int) | (TARGET[a + 'hi'][s].astype(int) << 8)).astype(np.uint16).astype(np.int16)
        p[TARGET['idx'][s]] += np.stack([axis(a) for a in 'xyz'], 1) * unit * w
    return p


def wear(item, p):
    """몸에 맞춘 옷과 머리. 점마다 몸의 세 점과 떨어진 거리로 자리가 정해진다."""
    meta, a = pack(item['file'])
    refs, w, off = (a[k].reshape(-1, 3) for k in ('refs', 'weights', 'offsets'))
    scale = np.array([abs(p[s[0]][axis] - p[s[1]][axis]) / s[2] if s else 1 for axis, s in enumerate(meta['scale'])])
    return dict(p=(p[refs] * w[..., None]).sum(1) + off * scale, w=(WEIGHT[refs] * np.abs(w)[..., None]).sum(1), sizes=a['faceSizes'], faces=a['faceVerts'], uvi=a['faceUVs'], uv=a['uvs'].reshape(-1, 2), gone=a['deleteVerts'])


def build(name, p, w, faces, uvs, material, tris):
    """얼굴마다의 점과 uv로 그물을 만들고 tris개 아래로 줄인다."""
    used = np.unique(np.concatenate([np.asarray(f) for f in faces]))
    at = {int(v): i for i, v in enumerate(used)}
    me = bpy.data.meshes.new(name)
    # MakeHuman은 y가 위, +z가 앞이고 단위가 10cm다. 여기서는 +Y가 앞이다.
    me.from_pydata([(-p[v][0] / 10, p[v][2] / 10, p[v][1] / 10) for v in used], [], [[at[int(v)] for v in f] for f in faces])
    layer = me.uv_layers.new(name='UVMap')
    layer.data.foreach_set('uv', np.concatenate([np.asarray(u, float) for u in uvs]).ravel())
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    me.materials.append(material)
    for k, bone in enumerate(NAMES):
        group = o.vertex_groups.new(name=bone)
        for v in used:
            if w[v, k] > 0.02:
                group.add([at[int(v)]], float(w[v, k]), 'REPLACE')
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    count = sum(len(f) - 2 for f in faces)
    if count > tris:
        m = o.modifiers.new('less', 'DECIMATE')
        m.ratio = tris / count
        bpy.ops.object.modifier_apply(modifier='less')
    bpy.ops.object.shade_smooth()
    return o


def smooth(p, faces, steps, pin=None):
    """울퉁불퉁한 몸 모양을 두꺼운 옷처럼 편다."""
    ids = np.unique(faces)
    near = {int(i): set() for i in ids}
    for f in faces:
        for a, b in zip(f, np.roll(f, 1)):
            near[int(a)].add(int(b))
            near[int(b)].add(int(a))
    p = p.copy()
    for _ in range(steps):
        q = p.copy()
        for i, others in near.items():
            q[i] = p[i] * 0.4 + p[list(others)].mean(0) * 0.6
        p = q
    return p


def normals(p, faces):
    n = np.zeros_like(p)
    for f in faces:
        c = np.cross(p[f[2]] - p[f[0]], p[f[3]] - p[f[1]])
        for v in f:
            n[v] += c
    return n / np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)


# 한 사람의 그림을 한 장에 모은다: 왼쪽 피부 1024, 오른쪽 위 옷 512, 아래 신발 256, 눈 256, 단색 칸
SHEET = (1536, 1024)
SLOT = {'skin': (0, 0, 1024, 1024), 'cloth': (1024, 0, 512, 512), 'shoes': (1024, 512, 256, 256), 'eyes': (1280, 512, 256, 256), 'coat': (1024, 768, 170, 256), 'scarf': (1364, 768, 172, 256)}
HAIR_SHEET = (768, 512)
HAIR_SLOT = {'hair': (0, 0, 512, 512), 'brow': (512, 0, 256, 256), 'lash': (512, 256, 256, 256)}


def slot(uv, name, sheet=SHEET, slots=SLOT):
    x, y, w, h = slots[name]
    uv = np.clip(np.asarray(uv, float), 0.002, 0.998)
    return np.stack([(x + uv[..., 0] * w) / sheet[0], 1 - (y + (1 - uv[..., 1]) * h) / sheet[1]], -1)


def tint(image, color, amount=1.0):
    """밝기는 두고 색을 바꾼다."""
    a = np.asarray(image.convert('RGB')).astype(float) / 255
    grey = a @ [0.3, 0.59, 0.11]
    grey = grey / max(0.05, np.percentile(grey, 70))
    return Image.fromarray((np.clip(a * (1 - amount) + grey[..., None] * np.array(color) * amount, 0, 1) * 255).astype(np.uint8))


def picture(image, name, alpha):
    path = f'{tempfile.gettempdir()}/{name}.png'
    image.save(path)
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    t = m.node_tree
    b = next(n for n in t.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Roughness'].default_value = 0.78
    node = t.nodes.new('ShaderNodeTexImage')
    node.image = bpy.data.images.load(path)
    t.links.new(node.outputs['Color'], b.inputs['Base Color'])
    if alpha:
        t.links.new(node.outputs['Alpha'], b.inputs['Alpha'])
        m.surface_render_method = 'DITHERED'
    return m


def art(kind, name):
    return Image.open(f'{DATA}/textures/{name}')


def walker(id, sex, age, hair, cloth, shoes, height=0.0, weight=0.0, coat=None, scarf=None, tall_m=1.7, dye=(0.035, 0.026, 0.022), cloth_tint=None, face=None):
    grown = 'old' if age == 'old' else 'child' if age == 'child' else 'young'
    mix = {f'macrodetails/asian-{sex}-{grown}': 1.0}
    heavy = 'maxweight' if weight > 0 else 'minweight'
    mix[f'macrodetails/universal-{sex}-{grown}-averagemuscle-averageweight'] = 1 - abs(weight)
    mix[f'macrodetails/universal-{sex}-{grown}-averagemuscle-{heavy}'] = abs(weight)
    tall = 'maxheight' if height > 0 else 'minheight'
    mix[f'macrodetails/height/{sex}-{grown}-averagemuscle-averageweight-{tall}'] = abs(height)
    mix |= face or {}
    p = shape({k: v for k, v in mix.items() if v})
    region = BASE['regions']
    outfit = wear(ITEMS['outfits', cloth], p)
    boots = wear(ITEMS['shoes', shoes], p)
    hairs = wear(ITEMS['hair', hair], p)
    gone = np.zeros(len(p), bool)
    for part in (outfit, boots):
        gone[part['gone']] = True
    gone[region == 255] = True
    gone[(region == 9) | (region == 3)] = True
    sheet = Image.new('RGB', SHEET, (90, 90, 90))
    skin = ITEMS['skins', f"{'middleage' if age == 'middle' else grown if grown != 'child' else 'young'}_asian_{sex}"]['material']['diffuse']
    put = lambda image, name: sheet.paste(image.convert('RGB').resize(SLOT[name][2:], Image.LANCZOS), SLOT[name][:2])
    put(art('skins', skin), 'skin')
    c = ITEMS['outfits', cloth]['material']
    put(tint(art('', c['diffuse']), cloth_tint, 0.85) if cloth_tint else art('', c['diffuse']), 'cloth')
    put(art('', ITEMS['shoes', shoes]['material']['diffuse']), 'shoes')
    put(art('', ITEMS['eyes', 'brown']['material']['diffuse']).convert('RGBA'), 'eyes')
    rnd = np.random.default_rng(len(id))
    for name, color in (('coat', coat), ('scarf', scarf)):
        x, y, w, h = SLOT[name]
        grain = rnd.normal(1, 0.05, (h, w, 1)) * (1 if name == 'coat' else (0.86 + 0.14 * np.sin(np.arange(w) * 0.9))[None, :, None])
        if name == 'coat':
            # 누빔 줄과 지퍼
            grain[np.arange(h) % 20 < 2] *= 0.55
            grain[:, 84:87] *= 0.45
        sheet.paste(Image.fromarray((np.clip(np.array(color or (0.3, 0.3, 0.3)) * grain, 0, 1) * 255).astype(np.uint8)), (x, y))
    solid = picture(sheet, f'{id}skin', False)
    hs = Image.new('RGBA', HAIR_SHEET, (0, 0, 0, 0))
    for name, file, color in (('hair', ITEMS['hair', hair]['material']['diffuse'], dye), ('brow', ITEMS['eyebrows', 'eyebrow001' if sex == 'male' else 'eyebrow009']['material']['diffuse'], dye), ('lash', ITEMS['eyelashes', 'eyelashes01']['material']['diffuse'], (0.01, 0.01, 0.01))):
        im = art('', file).convert('RGBA')
        a = np.asarray(im).astype(float) / 255
        g = a[..., :3] @ [0.3, 0.59, 0.11]
        g = 0.45 + 0.75 * g / max(0.05, np.percentile(g[a[..., 3] > 0.5], 80) if (a[..., 3] > 0.5).any() else 1)
        # 보이지 않는 곳까지 같은 색으로 채워 가장자리가 하얗게 번지지 않게 한다.
        rgb = np.where(a[..., 3:] > 0.1, g[..., None] * np.array(color) ** (1 / 2.2), np.array(color) ** (1 / 2.2))
        im = Image.fromarray((np.clip(np.concatenate([rgb, a[..., 3:]], -1), 0, 1) * 255).astype(np.uint8), 'RGBA')
        x, y, w, h = HAIR_SLOT[name]
        hs.paste(im.resize((w, h), Image.LANCZOS), (x, y))
    wisps = picture(hs, f'{id}hair', True)

    hem = p[region == 7][:, 1].max() - (1.45 if coat else 0)
    parts = []
    # 살: 옷에 가린 곳은 뺀다.
    wrists = (WEIGHT[:, [NAMES.index('handL'), NAMES.index('handR')]].sum(1) > 0.35)
    cover = coat is not None
    bare = [k for k, f in enumerate(QUADS) if not gone[f].any() and (not cover or region[f].max() <= 1 or wrists[f].any())]
    face_uv = BASE['uvs'].reshape(-1, 2)
    # 몸 바깥에 있는 보조 면(길쭉한 띠)은 뺀다.
    headed = [k for k in bare if region[QUADS[k]].max() <= 1 and np.ptp(p[QUADS[k]], axis=0).max() < 1.2]
    rest = [k for k in bare if region[QUADS[k]].max() > 1]
    scalp = p.copy()
    # 머리카락 사이로 두피가 비치지 않게 조금 들인다.
    top = p[region == 0][:, 1].max()
    on = (region == 0) & (p[:, 1] > top - 0.95) & ((p[:, 2] < p[region == 0][:, 2].max() - 0.62) | (p[:, 1] > top - 0.3))
    core = p[on].mean(0)
    scalp[on] = core + (p[on] - core) * 0.93
    parts.append(build(f'{id}_head', scalp, WEIGHT, QUADS[headed], slot(face_uv[QUAD_UV[headed]], 'skin'), solid, 3400))
    if rest:
        parts.append(build(f'{id}_hands', p, WEIGHT, QUADS[rest], slot(face_uv[QUAD_UV[rest]], 'skin'), solid, 800))

    def split(g):
        ends = np.cumsum(g['sizes'])
        return [(g['faces'][e - n:e], g['uvi'][e - n:e]) for n, e in zip(g['sizes'], ends)]
    chest = [NAMES.index(n) for n in ('chest', 'armL', 'armR', 'elbowL', 'elbowR', 'spine')]
    keep = [(f, u) for f, u in split(outfit) if not (coat and (outfit['w'][f][:, chest].sum(1).min() > 0.5 or outfit['p'][f][:, 1].min() > hem + 0.5))]
    parts.append(build(f'{id}_cloth', outfit['p'], outfit['w'], [f for f, _ in keep], [slot(outfit['uv'][u], 'cloth') for _, u in keep], solid, 2000))
    keep = split(boots)
    parts.append(build(f'{id}_shoes', boots['p'], boots['w'], [f for f, _ in keep], [slot(boots['uv'][u], 'shoes') for _, u in keep], solid, 700))
    eye = wear({'file': 'proxies/eyes_low-poly.pack'}, p)
    keep = split(eye)
    parts.append(build(f'{id}_eyes', eye['p'], eye['w'], [f for f, _ in keep], [slot(eye['uv'][u], 'eyes') for _, u in keep], solid, 300))

    if coat:
        # 몸을 부풀려 만든 누빔 패딩
        inside = ((np.isin(region, (2, 3, 4, 5)) | (region == 7)) & (p[:, 1] > hem)) | ((region == 1) & (p[:, 1] < p[region == 1][:, 1].mean() + 0.1))
        faces = np.array([f for f in QUADS if inside[f].all() and not wrists[f].any()])
        q = smooth(p, faces, 22)
        n = normals(q, faces)
        arm = WEIGHT[:, [NAMES.index(a) for a in ('armL', 'armR', 'elbowL', 'elbowR')]].sum(1)
        along = np.where(arm > 0.5, np.abs(p[:, 0]) * 1.25, p[:, 1])
        q += n * ((0.4 - 0.14 * arm) + 0.1 * np.abs(np.sin(along * math.pi / 0.9)))[:, None]
        # 밑단을 가지런히 자른다.
        edges = {}
        for f in faces:
            for a, b in zip(f, np.roll(f, 1)):
                key = (min(a, b), max(a, b))
                edges[key] = edges.get(key, 0) + 1
        rim = {v for key, n_ in edges.items() if n_ == 1 for v in key if p[v][1] < hem + 1.2 and arm[v] < 0.3}
        for v in rim:
            q[v, 1] = hem
        parts.append(build(f'{id}_coat', q, WEIGHT, faces, [slot([(0.5 + p[v][0] * 0.16 if arm[v] < 0.5 else 0.2 + p[v][2] * 0.1, (along[v] + 1) / 11.5 % 1) for v in f], 'coat') for f in faces], solid, 2400))
    low = split(hairs)
    parts.append(build(f'{id}_hair', hairs['p'], hairs['w'], [f for f, _ in low], [slot(hairs['uv'][u], 'hair', HAIR_SHEET, HAIR_SLOT) for _, u in low], wisps, 2600))
    for kind, file, name in (('brow', ITEMS['eyebrows', 'eyebrow001' if sex == 'male' else 'eyebrow009'], 'brow'), ('lash', ITEMS['eyelashes', 'eyelashes01'], 'lash')):
        g = wear(file, p)
        # 얼굴 밖으로 길게 튀어 나간 면은 버린다.
        reach = lambda f: np.ptp(g['p'][f], axis=0).max()
        keep = [(f, u) for f, u in split(g) if reach(f) < 0.3]
        parts.append(build(f'{id}_{kind}', g['p'], g['w'], [f for f, _ in keep], [slot(g['uv'][u], name, HAIR_SHEET, HAIR_SLOT) for _, u in keep], wisps, 2000))

    joint = lambda key: p[META['joints'][key]].mean(0)
    to = lambda v: Vector((-v[0] / 10, v[2] / 10, v[1] / 10))
    head_of = {KEEP[b['name']]: to(joint(b['head'])) for b in META['bones'] if b['name'] in KEEP}
    tail_of = {KEEP[b['name']]: to(joint(b['tail'])) for b in META['bones'] if b['name'] in KEEP}
    if scarf:
        c = (head_of['neck'] * 0.45 + head_of['head'] * 0.55)
        o = tube([(c.x + 0.092 * math.cos(a), c.y + 0.012 + 0.092 * math.sin(a), c.z - 0.012 - 0.018 * math.sin(a)) for a in (2 * math.pi * k / 18 for k in range(19))], 0.037, solid, 9)
        tails = [box((0.085, 0.022, 0.21), (c.x - 0.05, c.y + 0.15, c.z - 0.125), solid, 0.01, (0.22, 0.1, 0.1)), box((0.075, 0.02, 0.15), (c.x - 0.005, c.y + 0.143, c.z - 0.1), solid, 0.009, (0.24, -0.16, -0.1))]
        for f in o.data.polygons:
            f.use_smooth = True
        bpy.ops.object.select_all(action='DESELECT')
        for x, bone in ((o, 'neck'), *((t, 'chest') for t in tails)):
            x.vertex_groups.new(name=bone).add(range(len(x.data.vertices)), 1, 'REPLACE')
            layer = x.data.uv_layers.new(name='UVMap')
            for d in layer.data:
                d.uv = slot([0.5, 0.5], 'scarf')
            parts.append(x)
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    body = parts[0]
    body.name = body.data.name = f'{id}_body'
    ground = min(v.co.z for v in body.data.vertices)
    size = tall_m / (max(v.co.z for v in body.data.vertices) - ground)
    body.data.transform(Matrix.Scale(size, 4) @ Matrix.Translation((0, 0, -ground)))
    arm = bpy.data.armatures.new(id)
    rig = bpy.data.objects.new(id, arm)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    bpy.ops.object.mode_set(mode='EDIT')
    for n in NAMES:
        e = arm.edit_bones.new(f'{id}_{n}')
        e.head = (head_of[n] - Vector((0, 0, ground))) * size
        e.tail = (tail_of[n] - Vector((0, 0, ground))) * size
        if (e.tail - e.head).length < 0.03:
            e.tail = e.head + Vector((0, 0, 0.08))
        if n in PARENT:
            e.parent = arm.edit_bones[f'{id}_{PARENT[n]}']
    bpy.ops.object.mode_set(mode='OBJECT')
    for g in body.vertex_groups:
        g.name = f'{id}_{g.name}'
    body.parent = rig
    body.modifiers.new('rig', 'ARMATURE').object = rig
    print('WALKER', id, round(max(v.co.z for v in body.data.vertices), 2), 'm', sum(len(f.vertices) - 2 for f in body.data.polygons), 'tris')
    return [rig, body]


PEOPLE = [
    dict(id='minsu', tall_m=1.76, sex='male', age='young', hair='short02', cloth='male_casualsuit03', shoes='shoes03', height=0.1, coat=(0.07, 0.08, 0.1), scarf=(0.45, 0.43, 0.4)),
    dict(id='jiwoo', tall_m=1.65, sex='female', age='young', hair='long01', cloth='female_casualsuit01', cloth_tint=(0.16, 0.16, 0.18), shoes='shoes05', height=0.05, coat=(0.78, 0.74, 0.66), scarf=(0.55, 0.13, 0.13)),
    dict(id='boss', tall_m=1.73, sex='male', age='middle', hair='short04', cloth='male_elegantsuit01', shoes='shoes02', weight=0.35),
    dict(id='yuna', tall_m=1.62, sex='female', age='young', hair='toigo_blunt_bob_with_bangs', cloth='female_casualsuit01', shoes='shoes03', coat=(0.5, 0.1, 0.16), scarf=(0.85, 0.82, 0.76)),
    dict(id='halmi', tall_m=1.53, sex='female', age='old', hair='toigo_curled_under_bob', cloth='female_casualsuit01', cloth_tint=(0.3, 0.22, 0.2), shoes='shoes03', height=-0.5, weight=0.3, coat=(0.36, 0.2, 0.36), scarf=(0.72, 0.62, 0.3), dye=(0.42, 0.41, 0.4)),
    dict(id='harab', tall_m=1.66, sex='male', age='old', hair='short04', cloth='male_casualsuit04', shoes='shoes02', height=-0.35, coat=(0.27, 0.24, 0.18), scarf=(0.16, 0.17, 0.2), dye=(0.5, 0.5, 0.5)),
    dict(id='taeho', tall_m=1.8, sex='male', age='young', hair='short01', cloth='male_casualsuit05', shoes='shoes01', height=0.3, weight=-0.2, coat=(0.12, 0.24, 0.48), scarf=(0.1, 0.1, 0.12)),
    dict(id='sora', tall_m=1.67, sex='female', age='middle', hair='ponytail01', cloth='toigo_female_suit', shoes='shoes05', scarf=(0.2, 0.33, 0.42), height=-0.1),
]

reset()
made = []
for i, spec in enumerate(PEOPLE):
    made.append(walker(**spec))
bpy.ops.object.select_all(action='DESELECT')
for o in [o for pair in made for o in pair]:
    o.select_set(True)
bpy.ops.export_scene.gltf(filepath=f'{OUT}/walkers.glb', export_format='GLB', use_selection=True, export_yup=True, export_image_format='WEBP', export_image_quality=82, export_animations=False, export_skins=True, export_all_influences=False, export_cameras=False, export_lights=False, export_vertex_color='NONE')
print('SAVED', os.path.getsize(f'{OUT}/walkers.glb') // 1024, 'KB')
if SHOT:
    for i, (rig, _) in enumerate(made):
        rig.location.x = (i - 3.5) * 0.95
        rig.rotation_euler.z = 0.25
    bpy.context.scene.render.resolution_percentage = 100
    for m in bpy.data.materials:
        m.use_backface_culling = False

    def snap(path, eye, target, size, lens):
        look(path, eye, target, size, lens)
    snap(f'{SHOT}/walkers.png', (0, 9, 1.5), (0, 0, 0.9), (1500, 560), 42)
    for i in (0, 1, 4, 7):
        x = (i - 3.5) * 0.95
        snap(f'{SHOT}/walker{i}.png', (x - 0.5, 1.4, 1.65), (x, 0, 1.45 if i != 4 else 1.3), (420, 420), 60)
