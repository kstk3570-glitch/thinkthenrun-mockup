"""Blender 모델 제작에 쓰는 도우미. 모든 모델은 +Y가 앞, +Z가 위, 단위는 미터."""
import math
import random
import bpy
import bmesh
from mathutils import Vector, Matrix

MATS = {}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()


def mat(name, color=(0.5, 0.5, 0.5), rough=0.6, metal=0.0, glow=None, strength=1.0, alpha=1.0):
    if name in MATS:
        return MATS[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if glow:
        b.inputs['Emission Color'].default_value = (*glow, 1)
        b.inputs['Emission Strength'].default_value = strength
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
        m.surface_render_method = 'BLENDED'
    MATS[name] = m
    return m


def obj(bm, material, name='part'):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    o = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(o)
    me.materials.append(material)
    return o


def place(o, loc=(0, 0, 0), rot=(0, 0, 0)):
    m = Matrix.Translation(loc) @ Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X')
    o.data.transform(m)
    return o


def box(size, loc, material, bevel=0.0, rot=(0, 0, 0), taper=1.0, seg=2):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1)
    for v in bm.verts:
        k = taper if v.co.z > 0 else 1
        v.co = Vector((v.co.x * size[0] * k, v.co.y * size[1] * k, v.co.z * size[2]))
    if bevel:
        bmesh.ops.bevel(bm, geom=bm.edges[:], offset=min(bevel, min(size) * 0.45), segments=seg, affect='EDGES', profile=0.5)
    return place(obj(bm, material), loc, rot)


def cyl(r, depth, loc, material, axis='Z', r2=None, seg=20, bevel=0.0, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=depth)
    if bevel:
        edges = [e for e in bm.edges if abs(e.verts[0].co.z - e.verts[1].co.z) < 1e-6]
        bmesh.ops.bevel(bm, geom=edges, offset=bevel, segments=2, affect='EDGES', profile=0.5)
    o = obj(bm, material)
    if axis == 'Y':
        place(o, rot=(-math.pi / 2, 0, 0))
    if axis == 'X':
        place(o, rot=(0, math.pi / 2, 0))
    return place(o, loc, rot)


def ball(r, loc, material, scale=(1, 1, 1), seg=20, rot=(0, 0, 0)):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg * 2 // 3), radius=r)
    for v in bm.verts:
        v.co = Vector((v.co.x * scale[0], v.co.y * scale[1], v.co.z * scale[2]))
    return place(obj(bm, material), loc, rot)


def tube(points, radii, material, seg=10, cap=True):
    """점을 잇는 둥근 관"""
    bm = bmesh.new()
    pts = [Vector(p) for p in points]
    rings = []
    up = Vector((0, 0, 1))
    for i, p in enumerate(pts):
        d = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized()
        side = d.cross(up)
        if side.length < 0.05:
            side = d.cross(Vector((1, 0, 0)))
        side.normalize()
        top = side.cross(d).normalized()
        r = radii[i] if isinstance(radii, (list, tuple)) else radii
        rings.append([bm.verts.new(p + (side * math.cos(a) + top * math.sin(a)) * r) for a in (2 * math.pi * k / seg for k in range(seg))])
    skin(bm, rings, cap)
    return obj(bm, material)


def skin(bm, rings, cap=True):
    for a, b in zip(rings, rings[1:]):
        n = len(a)
        for k in range(n):
            bm.faces.new((a[k], a[(k + 1) % n], b[(k + 1) % n], b[k]))
    if cap:
        bm.faces.new(rings[0][::-1])
        bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])


def loft(sections, material, seg=20, cap=True):
    """동체: (y, x, z, 반너비, 반높이, 각진 정도) 단면을 이어 만든다. 각진 정도 2는 타원, 클수록 네모."""
    bm = bmesh.new()
    rings = []
    for y, x, z, rx, rz, *rest in sections:
        p = 2 / (rest[0] if rest else 2)
        ring = []
        for k in range(seg):
            a = 2 * math.pi * k / seg
            c, s = math.cos(a), math.sin(a)
            ring.append(bm.verts.new((x + rx * math.copysign(abs(c) ** p, c), y, z + rz * math.copysign(abs(s) ** p, s))))
        rings.append(ring)
    skin(bm, rings, cap)
    return obj(bm, material)


def wing(root, tip, material, thick=0.12, tipthick=None):
    """날개: root와 tip은 각각 (x, 앞전 y, 뒷전 y, z)"""
    bm = bmesh.new()
    rings = []
    for (x, le, te, z), t in ((root, thick), (tip, thick * 0.5 if tipthick is None else tipthick)):
        c = le - te
        prof = [(0, 0), (0.12, 0.42), (0.35, 0.5), (0.7, 0.3), (1, 0.02), (1, -0.02), (0.7, -0.3), (0.35, -0.5), (0.12, -0.42)]
        rings.append([bm.verts.new((x, le - c * u, z + t * h)) for u, h in prof])
    skin(bm, rings)
    return obj(bm, material)


def fin(root, tip, material, thick=0.1):
    """수직 꼬리날개: root와 tip은 (z, 앞전 y, 뒷전 y, x)"""
    bm = bmesh.new()
    rings = []
    for (z, le, te, x), t in ((root, thick), (tip, thick * 0.5)):
        c = le - te
        rings.append([bm.verts.new((x + t * h, le - c * u, z)) for u, h in [(0, 0), (0.25, 0.5), (0.7, 0.3), (1, 0), (0.7, -0.3), (0.25, -0.5)]])
    skin(bm, rings)
    return obj(bm, material)


def mirror(o):
    me = o.data.copy()
    me.transform(Matrix.Scale(-1, 4, (1, 0, 0)))
    me.flip_normals()
    c = bpy.data.objects.new(o.name, me)
    bpy.context.collection.objects.link(c)
    return c


def both(o):
    items = flat([o])
    return items + [mirror(i) for i in items]


def flat(items):
    out = []
    for i in items:
        out.extend(flat(i)) if isinstance(i, (list, tuple)) else out.append(i)
    return out


def join(parts, name, origin=(0, 0, 0), smooth=40):
    parts = flat(parts)
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    if len(parts) > 1:
        bpy.ops.object.join()
    o = parts[0]
    o.name = o.data.name = name
    o.data.transform(Matrix.Translation(-Vector(origin)))
    o.location = origin
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(smooth))
    for m in [m for m in o.modifiers]:
        bpy.ops.object.modifier_apply(modifier=m.name)
    return o


def cut(o, size):
    """명암을 꼭짓점에 구울 수 있게 큰 면을 잘게 나눈다."""
    bm = bmesh.new()
    bm.from_mesh(o.data)
    for _ in range(6):
        long = [e for e in bm.edges if e.calc_length() > size]
        if not long:
            break
        bmesh.ops.subdivide_edges(bm, edges=long, cuts=1, use_grid_fill=True)
    bmesh.ops.triangulate(bm, faces=[f for f in bm.faces if len(f.verts) > 4])
    bm.to_mesh(o.data)
    bm.free()
    return o


def bake(objects, distance=0.6, samples=48, strength=0.85, paint=None, floor=True):
    """Cycles로 구석의 그늘(AO)을 계산해 꼭짓점 색에 저장한다."""
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = samples
    if scene.world is None:
        scene.world = bpy.data.worlds.new('w')
    scene.world.light_settings.distance = distance
    scene.render.bake.target = 'VERTEX_COLORS'
    ground = None
    if floor:
        bpy.ops.mesh.primitive_plane_add(size=60)
        ground = bpy.context.object
    for o in objects:
        a = o.data.color_attributes.new('Color', 'FLOAT_COLOR', 'POINT')
        o.data.color_attributes.active_color = a
        bpy.ops.object.select_all(action='DESELECT')
        o.select_set(True)
        bpy.context.view_layer.objects.active = o
        bpy.ops.object.bake(type='AO')
        for i, d in enumerate(a.data):
            # 다른 부품 속에 묻힌 꼭짓점은 검게 나오므로 중간 밝기로 둔다.
            v = 0.72 if d.color[0] < 0.04 else 1 - strength * (1 - min(1, d.color[0] * 1.08))
            c = paint(o.matrix_world @ o.data.vertices[i].co) if paint else (1, 1, 1)
            d.color = (v * c[0], v * c[1], v * c[2], 1)
    if ground:
        bpy.data.objects.remove(ground)


def save(path, objects=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects or bpy.data.objects:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_yup=True, export_apply=True,
                              export_vertex_color='ACTIVE', export_texcoords=False, export_animations=False, export_cameras=False, export_lights=False)
    tris = sum(len(p.vertices) - 2 for o in (objects or bpy.data.objects) if o.type == 'MESH' for p in o.data.polygons)
    print('SAVED', path.split('/')[-1], tris, 'tris')


def look(path, eye, target, size=(900, 600), lens=45):
    """확인용 그림"""
    s = bpy.context.scene
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam'))
    s.collection.objects.link(cam)
    cam.data.lens = lens
    cam.location = eye
    cam.rotation_euler = (Vector(target) - Vector(eye)).to_track_quat('-Z', 'Y').to_euler()
    s.camera = cam
    sun = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN'))
    sun.data.energy = 3
    sun.rotation_euler = (0.7, 0.3, 0.9)
    s.collection.objects.link(sun)
    s.world = s.world or bpy.data.worlds.new('w')
    s.world.use_nodes = True
    bg = next((n for n in s.world.node_tree.nodes if n.type == 'BACKGROUND'), None)
    if bg:
        bg.inputs[0].default_value = (0.45, 0.5, 0.6, 1)
    s.render.engine = 'CYCLES'
    s.cycles.samples = 12
    s.cycles.use_denoising = False
    s.render.resolution_x, s.render.resolution_y = size
    s.render.filepath = path
    for m in bpy.data.materials:
        t = m.node_tree
        b = next((n for n in t.nodes if n.type == 'BSDF_PRINCIPLED'), None)
        if b and not b.inputs['Base Color'].links:
            v = t.nodes.new('ShaderNodeVertexColor')
            mix = t.nodes.new('ShaderNodeVectorMath')
            mix.operation = 'MULTIPLY'
            mix.inputs[1].default_value = b.inputs['Base Color'].default_value[:3]
            t.links.new(v.outputs[0], mix.inputs[0])
            t.links.new(mix.outputs[0], b.inputs['Base Color'])
    bpy.ops.render.render(write_still=True)
