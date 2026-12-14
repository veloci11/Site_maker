"""Pixelito interface objects. Blender 5, run in a fresh background session with --factory-startup.
Arguments after -- : draft or final, then the names to render. Uses bundled CC0 studio lighting.
"""

import bpy
import sys
from mathutils import Vector
from pathlib import Path
from math import cos, sin, pi, radians

out = Path(__file__).parent
mode, *names = sys.argv[sys.argv.index("--") + 1 :]
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = "CYCLES"
sc.cycles.samples = 32 if mode == "final" else 5
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 8
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "AgX"
sc.view_settings.look = "AgX - Medium High Contrast"
sc.world = bpy.data.worlds.new("Softbox")
sc.world.use_nodes = True
world = sc.world.node_tree
tex = world.nodes.new("ShaderNodeTexEnvironment")
tex.image = bpy.data.images.load(
    str(
        Path(bpy.utils.resource_path("LOCAL"))
        / "datafiles/studiolights/world/studio.exr"
    )
)
world.links.new(tex.outputs[0], world.nodes["Background"].inputs[0])
world.nodes["Background"].inputs[1].default_value = 0.65
bpy.ops.object.camera_add(location=(0, 0, 9))
cam = sc.camera = bpy.context.object
cam.data.type = "ORTHO"


def softbox(loc, power, width, height, color):
    bpy.ops.object.light_add(type="AREA", location=loc)
    ob = bpy.context.object
    ob.data.shape = "RECTANGLE"
    ob.data.energy = power
    ob.data.size = width
    ob.data.size_y = height
    ob.data.color = color
    ob.rotation_euler = Vector(loc).to_track_quat("Z", "Y").to_euler()


softbox((-4, 4, 5), 450, 4, 2.4, (1, 0.94, 0.98))
softbox((3, 3, -1), 380, 2, 4, (1, 0.58, 0.74))
softbox((-3, -3, -1), 240, 2, 4, (0.46, 0.63, 1))
softbox((4, -1, 3), 100, 1, 3, (0.65, 0.78, 1))


def mat(name, color, metal=0, rough=0.3, coat=0.3):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    t = m.node_tree
    b = t.nodes.get("Principled BSDF")
    for key, v in {
        "Base Color": (*color, 1),
        "Metallic": metal,
        "Roughness": rough,
        "Coat Weight": coat,
        "Coat Roughness": 0.145,
    }.items():
        b.inputs[key].default_value = v
    return m


milk = mat("Porcelaine", (1.25, 1.25, 1.27), 0.03, 0.44, 0.016)
ink = mat("Carbone", (0.003, 0.003, 0.004), 0.16, 0.5, 0)
graphite = mat("Graphite", (0.024, 0.025, 0.03), 0.36, 0.44, 0.01)
titanium = mat("Titane", (0.34, 0.36, 0.41), 0.83, 0.36, 0.04)
lilac = mat("Iris", (0.175, 0.13, 0.95), 0.12, 0.4, 0.04)
pink = mat("Rose", (0.92, 0.032, 0.129), 0.05, 0.43, 0.01)
blue = mat("Indigo", (0.02, 0.13, 0.7), 0.12, 0.42, 0.015)


def mesh(name, verts, faces, material, bevel=0):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    ob.parent = root
    ob.data.materials.append(material)
    if bevel:
        bev = ob.modifiers.new("Soft edges", "BEVEL")
        bev.segments = 8
        bev.width = bevel
        bev.limit_method = "ANGLE"
        bev.angle_limit = radians(18)
        bev.harden_normals = True
    for p in me.polygons:
        p.use_smooth = True
    mod = ob.modifiers.new("Normals", "WEIGHTED_NORMAL")
    mod.keep_sharp = True
    return ob


def extrude(name, outline, z0, z1, m, bevel, topscale=1):
    if (
        sum(
            a[0] * b[1] - a[1] * b[0]
            for a, b in zip(outline, outline[1:] + outline[:1])
        )
        < 0
    ):
        outline = list(reversed(outline))
    n = len(outline)
    vs = [
        (x * scale, y * scale, z)
        for z, scale in [(z0, 1), (z1, topscale)]
        for x, y in outline
    ]
    faces = [tuple(range(n - 1, -1, -1)), tuple(range(n, n * 2))]
    faces += [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    return mesh(name, vs, faces, m, bevel)


def keycap(w, h, r, z0, z1, m, bevel, scale=1):
    pts = []
    for i, (x, y) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
        for j in range(19):
            a = pi * 0.5 * (i + j / 18)
            pts.append(((w / 2 - r) * x + r * cos(a), (h / 2 - r) * y + r * sin(a)))
    return extrude("Key", pts, z0, z1, m, bevel, scale)


def code():
    keycap(3.34, 2.77, 0.435, -0.46, -0.20, ink, 0.074)
    keycap(3.335, 2.765, 0.43, -0.21, 0.39, graphite, 0.102, 0.902)
    for d in (-1, 1):
        poly = [
            (0.43, 0.11),
            (0.89, 0.51),
            (1.05, 0.32),
            (0.68, 0),
            (1.05, -0.32),
            (0.89, -0.51),
            (0.43, -0.11),
        ]
        extrude(
            "Chevron", [(d * (1.46 - x), y) for x, y in poly], 0.382, 0.408, milk, 0.011
        )
    extrude(
        "Slash",
        [(-0.366, -0.64), (0.135, 0.64), (0.366, 0.64), (-0.135, -0.64)],
        0.385,
        0.408,
        milk,
        0.011,
    )


def pointer(deep=False):
    shape = [
        (-1.16, 1.42),
        (-0.82, -1.11),
        (-0.18, -0.46),
        (0.65, -1.43),
        (1.23, -0.93),
        (0.34, 0.02),
        (1.13, 0.37),
    ]
    if deep:
        # A deeper body and a constant-width rim remain legible at 80px.
        extrude("Base", shape, -0.46, 0.13, graphite, 0.068)
        extrude("Biseau", shape, 0.1, 0.27, titanium, 0.042)
        extrude("Liseré", shape, 0.255, 0.345, milk, 0.034)
        extrude(
            "Pointe",
            [
                (-1.055, 1.278),
                (-0.759, -0.927),
                (-0.176, -0.334),
                (0.659, -1.31),
                (1.107, -0.923),
                (0.196, 0.049),
                (0.923, 0.371),
            ],
            0.335,
            0.421,
            ink,
            0.036,
        )
        return
    extrude("Contour", shape, -0.23, 0.2, milk, 0.038)
    extrude(
        "Cursor",
        [(x * 0.864 - 0.051, y * 0.864 + 0.046) for x, y in shape],
        0.196,
        0.239,
        ink,
        0.02,
    )


def message():
    keycap(3.2, 2.25, 0.78, -0.34, 0.34, graphite, 0.155)
    extrude(
        "Tail",
        [(-1.04, -0.65), (-1.06, -1.62), (-0.07, -0.74)],
        -0.12,
        0.15,
        graphite,
        0.09,
    )
    for i in (-1, 0, 1):
        bpy.ops.mesh.primitive_uv_sphere_add(radius=0.235, location=(0.65 * i, 0, 0.33))
        ob = bpy.context.object
        ob.scale.z = 0.6
        ob.parent = root
        ob.data.materials.append(milk)
        bpy.ops.object.shade_smooth()


def check():
    pts = [
        (-1.3, -0.05),
        (-0.93, 0.36),
        (-0.37, -0.13),
        (0.96, 1.05),
        (1.32, 0.64),
        (-0.37, -0.93),
    ]
    extrude(
        "Check",
        pts,
        -0.27,
        0.27,
        graphite,
        0.159,
    )


def toggle(name):
    track = keycap(3.38, 1.8, 0.899, -0.37, 0.06, blue, 0.11)
    if name == "knob":
        track.visible_camera = False
        bpy.ops.mesh.primitive_cylinder_add(
            vertices=128, radius=0.743, depth=0.36, location=(0, 0, 0.25)
        )
        ob = bpy.context.object
        ob.parent = root
        ob.data.materials.append(milk)
        bev = ob.modifiers.new("Curvature", "BEVEL")
        bev.segments = 14
        bev.width = 0.098
        bev.harden_normals = True
        bpy.ops.object.shade_smooth()
        ob.modifiers.new("Normals", "WEIGHTED_NORMAL")


def arrow():
    keycap(3.45, 2.32, 1.15, -0.36, -0.113, titanium, 0.08)
    keycap(3.45, 2.32, 1.15, -0.127, 0.3, milk, 0.122)
    pts = [
        (-0.9, -0.146),
        (0.32, -0.146),
        (-0.082, -0.53),
        (0.12, -0.742),
        (0.91, 0),
        (0.12, 0.742),
        (-0.082, 0.53),
        (0.32, 0.146),
        (-0.9, 0.146),
    ]
    extrude("Suivant", pts, 0.295, 0.339, ink, 0.02)


def window():
    blue = mat("Bleu", (0.012, 0.095, 0.76), 0.05, 0.42, 0.04)
    sky = mat("Ciel", (0.21, 0.62, 1.0), 0.08, 0.38, 0.08)
    ink = mat("Encre", (0.032, 0.053, 0.26), 0.12, 0.41, 0)
    keycap(3.43, 2.74, 0.38, -0.36, 0.14, blue, 0.1)
    keycap(3.4, 2.71, 0.37, 0.03, 0.28, milk, 0.08)
    for i, color in enumerate([pink, sky, blue]):
        keycap(0.21, 0.21, 0.104, 0.264, 0.325, color, 0.021).location = (
            -1.29 + i * 0.335,
            0.95,
            0,
        )
    keycap(1.34, 0.14, 0.069, 0.27, 0.31, sky, 0.015).location = (0.72, 0.95, 0)
    keycap(2.84, 0.072, 0.035, 0.27, 0.31, sky, 0.013).location.y = 0.62
    keycap(1.27, 1.37, 0.19, 0.278, 0.39, sky, 0.034).location = (-0.81, -0.3, 0)
    keycap(0.3, 0.3, 0.149, 0.38, 0.43, milk, 0.02).location = (-1.12, 0.065, 0)
    extrude(
        "Montagne",
        [
            (-1.39, -0.77),
            (-0.93, -0.22),
            (-0.74, -0.43),
            (-0.6, -0.26),
            (-0.235, -0.75),
            (-0.235, -0.91),
            (-1.39, -0.91),
        ],
        0.37,
        0.44,
        blue,
        0.033,
    )
    for width, y, material in [
        (1.26, 0.24, ink),
        (0.96, -0.08, sky),
        (1.2, -0.38, sky),
    ]:
        keycap(width, 0.146, 0.072, 0.28, 0.333, material, 0.018).location = (
            width / 2 + 0.07,
            y,
            0,
        )
    keycap(0.88, 0.32, 0.155, 0.27, 0.393, blue, 0.06).location = (0.51, -0.82, 0)


def chart():
    aqua = mat("Menthe", (0.035, 0.78, 0.65), 0.1, 0.42, 0.07)
    berry = mat("Framboise", (0.92, 0.085, 0.42), 0.06, 0.38, 0.1)
    iris = mat("Iris", (0.385, 0.161, 1.0), 0.12, 0.38, 0.1)
    for i, (height, material) in enumerate(
        [(0.78, berry), (1.36, iris), (2.025, aqua)]
    ):
        keycap(0.77, height, 0.14, -0.48, 0.35, material, 0.114).location = (
            0.991 * (i - 1),
            height / 2 - 1.42,
            0,
        )
    extrude(
        "Progression",
        [
            (-1.55, 0.045),
            (-0.55, 0.984),
            (-0.1, 0.69),
            (0.64, 1.39),
            (0.3, 1.393),
            (0.3, 1.725),
            (1.23, 1.725),
            (1.23, 0.78),
            (0.89, 0.78),
            (0.89, 1.14),
            (-0.08, 0.204),
            (-0.53, 0.52),
            (-1.31, -0.225),
        ],
        -0.18,
        0.27,
        graphite,
        0.064,
    )


def calendar():
    keycap(3, 2.88, 0.41, -0.35, 0.17, graphite, 0.085)
    keycap(2.98, 2.89, 0.4, 0.13, 0.31, milk, 0.07)
    keycap(2.98, 0.82, 0.22, 0.21, 0.37, pink, 0.068).location.y = 1.04
    for x in (-0.87, 0.87):
        keycap(0.25, 0.68, 0.125, 0.32, 0.5, graphite, 0.071).location = (x, 1.30, 0)
    for y in (0.077, -0.673):
        for x in (-0.795, 0, 0.795):
            keycap(
                0.468,
                0.453,
                0.101,
                0.31,
                0.351,
                blue if x == 0 and y < 0 else graphite,
                0.018,
            ).location = (x, y, 0)


def documents():
    keycap(2.52, 3.04, 0.26, -0.335, 0.02, lilac, 0.087).location = (-0.29, 0.21, 0)
    keycap(2.55, 3.04, 0.26, -0.05, 0.26, milk, 0.087).location = (0.23, -0.12, 0)
    for w, y, color in [
        (1.26, 0.697, lilac),
        (1.74, 0.146, graphite),
        (1.74, -0.35, graphite),
        (1.01, -0.855, graphite),
    ]:
        keycap(w, 0.209, 0.101, 0.234, 0.295, color, 0.03).location = (
            -0.644 + w * 0.5,
            y,
            0,
        )


def launch():
    # Turned aluminium fuselage along the local Y axis.
    for a, b, y, z, m in [
        (0.57, 0.72, -0.97, 0.23, milk),
        (0.72, 0.445, 0.23, 1.056, milk),
        (0.445, 0.035, 1.056, 1.683, pink),
        (0.478, 0.5, -1.27, -0.96, graphite),
        (0.06, 0.308, -1.92, -1.27, mat("Flamme", (1, 0.333, 0.008), 0, 0.41, 0)),
    ]:
        bpy.ops.mesh.primitive_cone_add(
            vertices=64,
            radius1=a,
            radius2=b,
            depth=z - y,
            location=(0, (y + z) * 0.5, 0),
            rotation=(-pi / 2, 0, 0),
        )
        part = bpy.context.object
        part.parent = root
        part.data.materials.append(m)
        bpy.ops.object.shade_smooth_by_angle()
    for side in (-1, 1):
        extrude(
            "Aile",
            [
                (side * x, y)
                for x, y in [
                    (0.48, -0.9),
                    (1.036, -1.27),
                    (1.01, -0.47),
                    (0.479, 0.136),
                ]
            ],
            -0.166,
            0.21,
            pink,
            0.059,
        )
    keycap(0.773, 0.773, 0.386, 0.563, 0.738, graphite, 0.053).location.y = 0.165
    keycap(0.54, 0.54, 0.269, 0.706, 0.764, blue, 0.026).location.y = 0.165


parts = {
    "compose": ((-14, -19, 1), 3.48, 224),
    "features": ((-9, -18, 7), 3.93, 160),
    "content": ((-9, -19, -7), 4.034, 160),
    "visibility": ((-15, -23, 8), 4.07, 160),
    "essentials": ((-19, -29, 11), 4.12, 160),
    "launch": ((0, -8, -39), 4.085, 160),
    "code": ((-14, 23, 4), 4.2, 326),
    "cursor": ((-9, -12, 5), 3.7, 300),
    "message": ((-14, 18, 8), 3.94, 216),
    "check": ((-16, -18, 8), 3.18, 216),
    "toggle": ((-18, -15, -13), 3.98, 360),
    "knob": ((-21, -15, -13), 3.98, 360),
    "arrow": ((-18, 19, 11), 4.1, 330),
}
for name in names or parts:
    angles, size, res = parts[name]
    root = bpy.data.objects.new(name, None)
    sc.collection.objects.link(root)
    root.rotation_euler = tuple(map(radians, angles))
    shape = {
        "features": calendar,
        "content": documents,
        "visibility": chart,
        "essentials": window,
        "launch": launch,
        "code": code,
        "cursor": pointer,
        "compose": lambda: pointer(deep=True),
        "message": message,
        "check": check,
        "arrow": arrow,
    }.get(name)
    if shape:
        shape()
    elif name in ["toggle", "knob"]:
        toggle(name)
    cam.data.ortho_scale = size
    sc.render.resolution_x = sc.render.resolution_y = (
        res if mode == "final" else round(res * 0.6)
    )
    sc.render.filepath = str(out / (mode + "-" + name + ".png"))
    bpy.ops.render.render(write_still=True)
    for ob in root.children:
        ob.hide_render = True
