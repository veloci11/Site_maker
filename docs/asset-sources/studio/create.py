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
blue = mat("Indigo", (0.02, 0.13, 0.7), 0.12, 0.42, 0.015)


def band_material():
    # Match the five sRGB stops of pixelito-band.svg in scene-linear light.
    stops = ("f899d8", "e4b2ed", "bdc6fa", "8cdcff", "62d8f7")
    material = mat("Bande Pixelito", (1, 1, 1), 0.05, 0.54, 0)
    graph = material.node_tree
    axis = graph.nodes.new("ShaderNodeSeparateXYZ")
    coords = graph.nodes.new("ShaderNodeTexCoord")
    gradient = graph.nodes.new("ShaderNodeValToRGB")
    ramp = gradient.color_ramp
    ramp.elements.remove(ramp.elements[1])
    for i, stop in enumerate(stops):
        linear = [((c / 255 + 0.055) / 1.055) ** 2.4 for c in bytes.fromhex(stop)]
        point = ramp.elements.new(i / 4) if i else ramp.elements[0]
        point.color = (*linear, 1)
    graph.links.new(coords.outputs["Generated"], axis.inputs[0])
    graph.links.new(axis.outputs["X"], gradient.inputs["Fac"])
    graph.links.new(gradient.outputs[0], graph.nodes["Principled BSDF"].inputs["Base Color"])
    return material


band = band_material()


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


def rounded_rect(w, h, r):
    pts = []
    for i, (x, y) in enumerate([(1, 1), (-1, 1), (-1, -1), (1, -1)]):
        for j in range(19):
            a = pi * 0.5 * (i + j / 18)
            pts.append(((w / 2 - r) * x + r * cos(a), (h / 2 - r) * y + r * sin(a)))
    return pts


def keycap(w, h, r, z0, z1, m, bevel, scale=1):
    return extrude("Key", rounded_rect(w, h, r), z0, z1, m, bevel, scale)


def curve(a, b, c, d, steps=24):
    # Exclude the last point so adjacent segments share a single vertex.
    return [
        tuple(
            (1 - t) ** 3 * x + 3 * t * (1 - t) ** 2 * y + 3 * t**2 * (1 - t) * z + t**3 * w
            for x, y, z, w in zip(a, b, c, d)
        )
        for t in (i / steps for i in range(steps))
    ]


def shield():
    half = curve((0, 1.66), (0.49, 1.37), (0.94, 1.23), (1.43, 1.13))
    half += curve((1.43, 1.13), (1.44, -0.07), (1.55, -0.98), (0, -1.76))
    outline = half + [(0, -1.76)] + [(-x, y) for x, y in half[:0:-1]]
    for scale, z, depth, material, bevel in [
        (1, -0.34, 0.43, ink, 0.074),
        (0.987, 0.065, 0.14, band, 0.044),
        (0.864, 0.19, 0.166, graphite, 0.058),
    ]:
        extrude("Écu", [(x * scale, y * scale) for x, y in outline], z, z + depth, material, bevel)
    extrude(
        "Contrôle",
        [(-0.83, 0.08), (-0.57, 0.34), (-0.23, 0.00), (0.59, 0.82),
         (0.85, 0.56), (-0.23, -0.53)],
        0.34, 0.46, milk, 0.047,
    )


def privacy():
    # Brushed steel shackle, pastel gasket and matte case with a raised keyway.
    bow = [(0.986, 0.07)]
    for radius, direction in [(0.986, 1), (0.568, -1)]:
        bow.extend(
            (direction * radius * cos(a), 0.752 + radius * sin(a))
            for a in (pi * i / 56 for i in range(57))
        )
        if direction == 1:
            bow.extend([(-radius, 0.07), (-0.568, 0.07)])
    bow.append((0.568, 0.07))
    extrude("Anse", bow, -0.25, 0.18, titanium, 0.185)
    for w, h, z0, z1, m, bevel in [
        (2.79, 2.04, -0.44, 0.12, ink, 0.103),
        (2.76, 2.01, 0.09, 0.28, band, 0.054),
        (2.48, 1.73, 0.24, 0.428, graphite, 0.074),
    ]:
        keycap(w, h, 0.35, z0, z1, m, bevel).location.y = -0.615
    hole = [(0.15, -1.054), (0.118, -0.655)]
    hole += [(0.295 * cos(t), -0.437 + 0.295 * sin(t)) for t in (radians(i) for i in range(-65, 246, 5))]
    extrude("Serrure", hole + [(-0.118, -0.655), (-0.15, -1.054)], 0.41, 0.496, milk, 0.033)


def code():
    # The editor shares the rim and graphite back with the other controls.
    keycap(3.50, 2.78, 0.355, -0.48, -0.13, ink, 0.085)
    keycap(3.45, 2.73, 0.34, -0.16, -0.048, band, 0.033)
    keycap(3.39, 2.67, 0.32, -0.078, 0.30, graphite, 0.081)
    keycap(3.09, 1.91, 0.215, 0.28, 0.337, ink, 0.027).location.y = -0.244
    for i, tone in enumerate([(0.93, 0.28, 0.63), (0.54, 0.55, 1), (0.09, 0.72, 0.97)]):
        keycap(0.171, 0.171, 0.085, 0.289, 0.333, mat("Onglet", tone, 0, 0.55, 0), 0.018).location = (
            -1.32 + i * 0.287, 1.013, 0,
        )
    keycap(1.54, 0.104, 0.05, 0.29, 0.327, titanium, 0.016).location = (0.616, 1.013, 0)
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
            "Chevron", [(d * (1.48 - x), y - 0.24) for x, y in poly], 0.33, 0.398, milk, 0.021
        )
    extrude(
        "Slash",
        [(-0.366, -0.64), (0.135, 0.64), (0.366, 0.64), (-0.135, -0.64)],
        0.33,
        0.398,
        milk,
        0.021,
    ).location.y = -0.24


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
    # A heavier base for the smaller step icon, a fine band for the hero.
    extrude("Base", shape, -0.46 if deep else -0.38, 0.13, graphite, 0.068)
    extrude("Biseau", shape, 0.1, 0.27, titanium if deep else band, 0.042)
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


def speech(name):
    question = name == "question"
    reply = name == "reply"
    h = 2.48 if question else 2.03
    outline = rounded_rect(3.35, h, 0.67)
    # Replace the middle of the lower edge with a softly tapered speech tail.
    bottom = -h * 0.5
    outline[57:57] = [
        (-0.81, bottom), (-0.865, bottom - 0.49), (-0.79, bottom - 0.52),
        (-0.125, bottom),
    ]
    outline = [(-x if reply else x, y + 0.19) for x, y in outline]
    extrude("Dos", outline, -0.32, 0.03, titanium if reply else ink, 0.07)
    extrude("Bulle", outline, -0.03, 0.32, band if reply else graphite, 0.076)
    if question:
        hook = curve((-0.626, 0.571), (-0.598, 1.24), (0.53, 1.365), (0.619, 0.684))
        hook += curve((0.619, 0.684), (0.691, 0.216), (0.161, 0.194), (0.158, -0.035))
        hook += [(0.158, -0.112), (-0.184, -0.112)]
        hook += curve((-0.184, -0.035), (-0.19, 0.328), (0.275, 0.349), (0.259, 0.624))
        hook += curve((0.259, 0.624), (0.244, 0.913), (-0.26, 0.90), (-0.271, 0.571))
        extrude("Question", hook + [(-0.271, 0.571)], 0.312, 0.432, milk, 0.03)
        keycap(0.407, 0.407, 0.202, 0.312, 0.432, milk, 0.028).location = (-0.013, -0.51, 0)
    else:
        for i in (-1, 0, 1):
            keycap(0.421, 0.421, 0.21, 0.312, 0.432, ink if reply else milk, 0.046).location = (
                i * 0.713, 0.19, 0,
            )


def letterhead():
    # Three bands at the proportions of the 228 × 217 navigation symbol.
    for outline, m in [
        ([(115, 28), (140, 3), (224, 3), (224, 44), (215, 53), (115, 53)], ink),
        ([(3, 107), (41, 69), (225, 69), (225, 110), (187, 148), (3, 148)], band),
        ([(32, 189), (57, 164), (135, 164), (135, 194), (116, 213), (32, 213)], ink),
    ]:
        extrude("Pixelito", [(x * 0.003 - 1.19, 1.097 - y * 0.003) for x, y in outline],
                0.068, 0.088, m, 0.006)
    for w, y, m in [(1.37, 0.90, ink), (0.97, 0.603, graphite)]:
        keycap(w, 0.118, 0.058, 0.067, 0.098, m, 0.014).location = (w / 2 - 0.215, y, 0)


def envelope(layer):
    # Render layers with the same projection. Keep the shadow of the front
    # pocket off the paper: it must stay attached to the lip as the paper rises.
    flap = [(-1.85, 0.336)]
    flap += curve((-0.20, 1.01), (-0.084, 1.06), (0.084, 1.06), (0.20, 1.01))
    flap += [(0.20, 1.01), (1.85, 0.336), (1.85, -0.35), (-1.85, -0.35)]
    back = [
        keycap(3.70, 2.168, 0.191, -0.398, -0.12, ink, 0.057),
        extrude("Rabat", flap, -0.391, -0.201, graphite, 0.045),
        extrude("Doublure", [(x * 0.978, y - 0.052) for x, y in flap],
                -0.208, -0.139, band, 0.026),
    ]
    back[0].location.y = -0.644
    # Keep the sheet behind the V at both ends of the CSS travel.
    keycap(2.94, 2.69, 0.157, -0.091, 0.069, milk, 0.044).location.y = 0.005
    letterhead()
    right = [(1.85, 0.344)]
    right += curve((1.85, -1.524), (1.85, -1.653), (1.775, -1.728), (1.64, -1.728))
    right += [(1.64, -1.728)]
    fold = right + [(-x, y) for x, y in reversed(right)] + [(0, -0.812)]
    pocket = [(1.69, -1.725)]
    pocket += curve((-1.69, -1.725), (-1.779, -1.725), (-1.831, -1.663), (-1.811, -1.60))
    pocket += [(-1.811, -1.60)]
    pocket += curve((-0.186, -0.489), (-0.072, -0.414), (0.072, -0.414), (0.186, -0.489))
    pocket += [(0.186, -0.489)]
    pocket += curve((1.811, -1.60), (1.831, -1.663), (1.779, -1.725), (1.69, -1.725))
    front = [
        extrude("Soufflets", fold, 0.087, 0.308, graphite, 0.037),
        extrude("Liseré", [(x * 0.989 - 0.021, y + 0.074) for x, y in pocket],
                0.295, 0.346, band, 0.016),
        extrude("Poche", pocket, 0.302, 0.435, ink, 0.042),
    ]
    for side in (-1, 1):
        edge = keycap(0.216, 1.997, 0.086, -0.162, 0.131, ink, 0.042)
        edge.location = (side * 1.718, -0.686, 0)
        front.append(edge)
    for ob in root.children:
        part = "envelope" if ob in front else "lining" if ob in back else "letter"
        ob.hide_render = layer != part


def check():
    pts = [
        (-1.3, -0.05),
        (-0.93, 0.36),
        (-0.37, -0.13),
        (0.96, 1.05),
        (1.32, 0.64),
        (-0.37, -0.93),
    ]
    extrude("Dos", pts, -0.31, -0.042, ink, 0.058)
    extrude("Liseré", pts, -0.076, 0.076, band, 0.034)
    extrude("Validation", pts, 0.059, 0.278, graphite, 0.06)


def toggle(name):
    chassis = [
        keycap(3.53, 1.93, 0.964, -0.415, -0.13, ink, 0.078),
        keycap(3.49, 1.89, 0.944, -0.15, -0.045, titanium, 0.041),
        keycap(3.45, 1.85, 0.924, -0.069, 0.096, graphite, 0.049),
        keycap(3.28, 1.68, 0.839, 0.087, 0.118, blue, 0.015),
    ]
    if name == "knob":
        for ob in chassis:
            ob.visible_camera = False
        keycap(1.456, 1.456, 0.727, 0.121, 0.322, titanium, 0.042)
        keycap(1.442, 1.442, 0.72, 0.271, 0.482, milk, 0.071)


def arrow():
    keycap(3.45, 2.32, 1.15, -0.41, -0.123, graphite, 0.078)
    keycap(3.43, 2.30, 1.14, -0.16, -0.023, band, 0.044)
    keycap(3.37, 2.24, 1.11, -0.055, 0.3, milk, 0.097)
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
    sky = mat("Ciel", (0.112, 0.525, 0.926), 0.12, 0.53, 0)
    keycap(3.43, 2.74, 0.38, -0.36, 0.14, ink, 0.1)
    keycap(3.4, 2.71, 0.37, 0.03, 0.28, milk, 0.08)
    for i, color in enumerate([graphite, graphite, graphite]):
        keycap(0.21, 0.21, 0.104, 0.264, 0.325, color, 0.021).location = (
            -1.29 + i * 0.335,
            0.95,
            0,
        )
    keycap(1.34, 0.14, 0.069, 0.27, 0.31, titanium, 0.015).location = (0.72, 0.95, 0)
    keycap(2.84, 0.072, 0.035, 0.27, 0.31, titanium, 0.013).location.y = 0.62
    keycap(1.27, 1.37, 0.19, 0.278, 0.39, band, 0.034).location = (-0.81, -0.3, 0)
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
        graphite,
        0.033,
    )
    for width, y, material in [
        (1.26, 0.24, ink),
        (0.96, -0.08, graphite),
        (1.2, -0.38, graphite),
    ]:
        keycap(width, 0.146, 0.072, 0.28, 0.333, material, 0.018).location = (
            width / 2 + 0.07,
            y,
            0,
        )
    keycap(0.88, 0.32, 0.155, 0.27, 0.393, sky, 0.06).location = (0.51, -0.82, 0)


def chart():
    aqua = mat("Cyan", (0.032, 0.585, 1), 0.08, 0.48, 0)
    berry = mat("Rose", (0.946, 0.17, 0.568), 0.08, 0.46, 0)
    iris = mat("Iris", (0.385, 0.275, 1), 0.12, 0.48, 0)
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
    keycap(2.98, 0.82, 0.22, 0.21, 0.37, band, 0.068).location.y = 1.04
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
    keycap(2.52, 3.04, 0.26, -0.37, 0.02, graphite, 0.087).location = (-0.29, 0.21, 0)
    keycap(2.55, 3.04, 0.26, -0.05, 0.26, milk, 0.087).location = (0.23, -0.12, 0)
    for w, y, color in [
        (1.26, 0.697, band),
        (1.74, 0.146, graphite),
        (1.74, -0.35, graphite),
        (1.01, -0.855, graphite),
    ]:
        keycap(w, 0.24, 0.117, 0.234, 0.33, color, 0.03).location = (
            -0.644 + w * 0.5,
            y,
            0,
        )


def launch():
    # A cloud for hosting and site publication, with the same trim as the lock.
    pts = curve((-1.02, -1.17), (-2.05, -1.17), (-2.18, 0.44), (-1.09, 0.55))
    pts += curve((-1.09, 0.55), (-0.9, 1.77), (1.01, 1.81), (1.17, 0.269))
    pts += curve((1.17, 0.269), (2.12, 0.189), (2.1, -1.17), (1.12, -1.17))
    pts += [(1.12, -1.17)]
    extrude("Nuage", pts, -0.39, 0.08, ink, 0.078)
    extrude("Bande", pts, 0.06, 0.196, band, 0.041)
    extrude("Face", [(x * 0.89, y * 0.86) for x, y in pts], 0.16, 0.307, graphite, 0.052)
    extrude(
        "Publication",
        [(-0.175, -0.672), (-0.175, 0.159), (-0.527, -0.193), (-0.773, 0.056),
         (0, 0.83), (0.773, 0.056), (0.527, -0.193), (0.175, 0.159), (0.175, -0.672)],
        0.286, 0.407, milk, 0.031,
    )


envelope_view = ((-13, -20, -8), 4.65, 560)
parts = {
    "envelope": envelope_view,
    "letter": envelope_view,
    "lining": envelope_view,
    "shield": ((-13, 20, 7), 4.04, 224),
    "privacy": ((-12, -20, -6), 4.08, 224),
    "compose": ((-14, -19, 1), 3.48, 224),
    "features": ((-9, -18, 7), 3.93, 160),
    "content": ((-9, -19, -7), 4.034, 160),
    "visibility": ((-15, -23, 8), 4.07, 160),
    "essentials": ((-19, -29, 11), 4.12, 160),
    "launch": ((-15, -20, 6), 4.11, 160),
    "code": ((-15, 23, 4), 4.34, 420),
    "cursor": ((-15, -20, 3), 3.84, 400),
    "message": ((-14, 18, 8), 4.12, 216),
    "question": ((-13, 23, 8), 4.12, 400),
    "reply": ((-13, -23, -8), 4.1, 320),
    "check": ((-16, -18, 8), 3.18, 216),
    "toggle": ((-19, -17, -13), 4.20, 420),
    "knob": ((-19, -17, -13), 4.20, 420),
    "arrow": ((-18, 19, 11), 4.1, 330),
}
for name in names or parts:
    angles, size, res = parts[name]
    root = bpy.data.objects.new(name, None)
    sc.collection.objects.link(root)
    root.rotation_euler = tuple(map(radians, angles))
    shape = {
        "shield": shield,
        "privacy": privacy,
        "features": calendar,
        "content": documents,
        "visibility": chart,
        "essentials": window,
        "launch": launch,
        "code": code,
        "cursor": pointer,
        "compose": lambda: pointer(deep=True),
        "message": lambda: speech("message"),
        "question": lambda: speech("question"),
        "reply": lambda: speech("reply"),
        "check": check,
        "arrow": arrow,
    }.get(name)
    if shape:
        shape()
    elif name in ["toggle", "knob"]:
        toggle(name)
    elif name in ["envelope", "letter", "lining"]:
        envelope(name)
    cam.data.ortho_scale = size
    sc.render.resolution_x = sc.render.resolution_y = (
        res if mode == "final" else round(res * 0.6)
    )
    sc.render.filepath = str(out / (mode + "-" + name + ".png"))
    bpy.ops.render.render(write_still=True)
    for ob in root.children:
        ob.hide_render = True
