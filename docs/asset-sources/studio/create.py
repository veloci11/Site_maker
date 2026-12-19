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
sc.cycles.samples = 32 if mode == "final" else 10
sc.cycles.use_denoising = True
sc.cycles.max_bounces = 8
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "Khronos PBR Neutral"
sc.view_settings.look = "None"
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
world.nodes["Background"].inputs[1].default_value = 0.37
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


softbox((-4.2, 4.9, 6), 520, 3.8, 3.1, (1, 0.965, 0.98))
softbox((2, 4, -1), 480, 2, 4, (1, 0.75, 0.86))
softbox((-3, -3, -1), 180, 2, 4, (0.58, 0.81, 1))
softbox((4, -1, 3), 80, 1.4, 3, (0.75, 0.86, 1))


def mat(name, color, metal, rough, coat):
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


milk = mat("Porcelaine", (1.14, 1.17, 1.22), 0.03, 0.44, 0.016)
ink = mat("Carbone", (0.003, 0.003, 0.004), 0.16, 0.5, 0)
graphite = mat("Graphite", (0.018, 0.019, 0.025), 0.5, 0.46, 0)
titanium = mat("Titane", (0.38, 0.4, 0.47), 0.76, 0.41, 0)
blue = mat("Indigo", (0.012, 0.183, 0.875), 0.08, 0.57, 0)


def band_material():
    # Match the five sRGB stops of pixelito-band.svg in scene-linear light.
    stops = ("f899d8", "e4b2ed", "bdc6fa", "8cdcff", "62d8f7")
    material = mat("Bande Pixelito", (1, 1, 1), 0.02, 0.52, 0)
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
slate = mat("Ardoise", (0.058, 0.059, 0.074), 0.47, 0.43, 0)
pearl = mat("Nacre", (0.75, 0.774, 0.844), 0.32, 0.5, 0)
screen = mat("Écran mat", (0.002, 0.002, 0.005), 0.26, 0.64, 0)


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


# A single closed shell. Adjacent rings share their vertices, including
# between finishes. Each tuple defines inset, height and material up to it.
def shell(name, outline, profile):
    rings = [outline(d) for d, z, m in profile]
    n = len(rings[0])
    vertices = [(x, y, z) for ring, (_, z, _) in zip(rings, profile) for x, y in ring]
    last = n * (len(profile) - 1)
    faces = [tuple(reversed(range(n))), tuple(range(last, last + n))]
    for base in range(0, last, n):
        for i in range(n):
            a, b = base + i, base + (i + 1) % n
            faces.append((a, b, b + n, a + n))
    body = mesh(name, vertices, faces, profile[0][2])
    slots = {profile[0][2]: 0}
    for _, _, m in profile:
        if m not in slots:
            slots[m] = len(slots)
            body.data.materials.append(m)
    for i, face in enumerate(body.data.polygons):
        if i < 2:
            face.use_smooth = False
        layer = i * (len(profile) - 1) if i < 2 else 1 + (i - 2) // n
        face.material_index = slots[profile[layer][2]]
    return body


def case(name, w, h, r, profile):
    return shell(name, lambda d: rounded_rect(w - d * 2, h - d * 2, r - d), profile)


def inset_outline(points, distance):
    # Intersect the inward parallels. Scale about the origin would give
    # a different bevel width on each arm of the pointer.
    def normal(a, b):
        v = Vector(b) - Vector(a)
        return Vector((-v.y, v.x)).normalized()

    edges = [normal(a, b) for a, b in zip(points, points[1:] + points[:1])]
    result = []
    for i, point in enumerate(points):
        left, right = edges[i - 1], edges[i]
        offset = (left + right) * distance / (1 + left.dot(right))
        result.append(tuple(Vector(point) + offset))
    return result


def soften(points, distance):
    """Round a polygon's vertices without changing its straight stretches."""
    contour = []
    for i, p in enumerate(points):
        vertex = Vector(p)
        l = Vector(points[i - 1]) - vertex
        r = Vector(points[(i + 1) % len(points)]) - vertex
        radius = min(distance, 0.41 * l.length, 0.41 * r.length)
        a = vertex + l.normalized() * radius
        b = vertex + r.normalized() * radius
        contour += curve(a, vertex, vertex, b, 8)
    return contour


def circle(name, radius, profile):
    return shell(name, lambda d: [
        ((radius - d) * cos(i * pi / 64), (radius - d) * sin(i * pi / 64))
        for i in range(128)
    ], profile)


def shield():
    half = curve((0, 1.66), (0.49, 1.37), (0.94, 1.23), (1.43, 1.13))
    half += curve((1.43, 1.13), (1.44, -0.07), (1.55, -0.98), (0, -1.76))
    outline = half + [(0, -1.76)] + [(-x, y) for x, y in half[:0:-1]]
    shell("Protection", lambda d: [(x * (1 - d), y * (1 - d)) for x, y in reversed(outline)], [
        (0.073, -0.349, ink), (0.011, -0.274, graphite), (0, -0.039, graphite),
        (0.018, 0.085, titanium), (0.053, 0.144, band), (0.137, 0.15, band),
        (0.153, 0.136, graphite), (0.168, 0.175, slate), (0.203, 0.206, graphite),
    ])
    points = [(-0.818, 0.086), (-0.597, 0.319), (-0.233, -0.032),
              (0.592, 0.769), (0.824, 0.525), (-0.231, -0.488)]
    extrude("Contrôle", soften(points, 0.063), 0.199, 0.327, milk, 0.023)


def privacy():
    # The steel arc slides into the two openings in the top of the case.
    shackle = bpy.data.curves.new("Anse", "CURVE")
    shackle.dimensions = "3D"
    shackle.bevel_depth = 0.194
    shackle.bevel_resolution = 9
    shackle.use_fill_caps = True
    path = shackle.splines.new("POLY")
    path.points.add(66)
    path.points[0].co = (0.759, 0.133, -0.066, 1)
    for i in range(65):
        t = pi * i / 64
        path.points[i + 1].co = (0.759 * cos(t), 0.751 + 0.759 * sin(t), -0.066, 1)
    path.points[66].co = (-0.759, 0.133, -0.066, 1)
    bow = bpy.data.objects.new("Anse", shackle)
    sc.collection.objects.link(bow)
    bow.parent = root
    bow.data.materials.append(titanium)
    case("Cadenas", 2.806, 2.073, 0.364, [
        (0.157, -0.445, ink), (0.041, -0.416, ink), (0, -0.327, graphite),
        (0, 0.191, graphite), (0.034, 0.265, titanium), (0.083, 0.287, band),
        (0.169, 0.292, band), (0.181, 0.268, ink), (0.207, 0.325, slate),
        (0.239, 0.336, graphite),
    ]).location.y = -0.586
    hole = [(0.171, -1.104), (0.127, -0.656)]
    hole += [(0.317 * cos(t), -0.387 + 0.317 * sin(t)) for t in (radians(i) for i in range(-65, 246, 5))]
    extrude("Serrure", hole + [(-0.127, -0.656), (-0.171, -1.104)], 0.318, 0.399, milk, 0.021)


def code():
    case("Éditeur", 3.64, 2.85, 0.364, [
        (0.117, -0.431, ink), (0.052, -0.413, ink), (0.016, -0.377, ink),
        (0, -0.308, graphite), (0, -0.158, graphite), (0, -0.071, band),
        (0, 0.117, slate), (0.021, 0.188, titanium), (0.049, 0.211, titanium),
        (0.071, 0.214, graphite), (0.096, 0.218, graphite),
    ])
    case("Écran", 3.32, 2.018, 0.228, [
        (0, 0.20, slate), (0, 0.226, titanium), (0.027, 0.272, graphite),
        (0.057, 0.269, ink), (0.094, 0.233, screen),
    ]).location.y = -0.257
    for i, tone in enumerate([(0.93, 0.28, 0.63), (0.54, 0.55, 1), (0.09, 0.72, 0.97)]):
        circle("Témoin", 0.108, [
            (0, 0.209, ink), (0.014, 0.235, ink),
            (0.022, 0.253, mat("Onglet", tone, 0, 0.55, 0)),
        ]).location = (-1.409 + i * 0.31, 1.014, 0)
    keycap(1.686, 0.168, 0.083, 0.214, 0.237, ink, 0.009).location = (0.617, 1.012, 0)
    keycap(1.575, 0.071, 0.035, 0.232, 0.241, titanium, 0.003).location = (0.617, 1.012, 0)
    for d in (-1, 1):
        p = [(0.986, 0), (0.509, 0.421), (0.642, 0.579), (1.222, 0.064),
             (1.222, -0.064), (0.642, -0.579), (0.509, -0.421)]
        extrude("Chevron", soften([(d * x, y - 0.253) for x, y in p], 0.04),
                0.231, 0.314, milk, 0.009)
    slash = [(-0.355, -0.674), (0.118, 0.674), (0.355, 0.674), (-0.118, -0.674)]
    extrude("Barre", soften(slash, 0.028), 0.231, 0.314, band, 0.009).location.y = -0.253


def pointer(deep=False):
    points = [
        (-1.188, 1.57), (-0.844, -1.265), (-0.171, -0.531),
        (0.516, -1.475), (1.066, -1.070), (0.401, -0.147), (1.358, 0.206),
    ]

    def outline(d):
        return soften(inset_outline(points, d), 0.077)

    base = -0.615 if deep else -0.435
    shell("Curseur", outline, [
        (0.082, base, ink), (0.024, base + 0.026, ink),
        (0, base + 0.085, graphite), (0, -0.009, graphite),
        (0, 0.084, titanium if deep else band),
        (0, 0.159, slate), (0.009, 0.20, titanium),
        (0.033, 0.24, pearl), (0.068, 0.253, pearl),
        (0.081, 0.253, pearl), (0.101, 0.239, slate),
        (0.114, 0.251, ink), (0.132, 0.256, ink),
    ])


def speech(name):
    question = name == "question"
    reply = name == "reply"
    h = 2.48 if question else 2.03
    outline = rounded_rect(3.35, h, 0.67)
    # Replace the middle of the lower edge with a softly tapered speech tail.
    bottom = -h * 0.5
    outline[57:57] = [
        (-0.856, bottom), (-0.892, bottom - 0.478), (-0.832, bottom - 0.51),
        (-0.125, bottom),
    ]
    outline = [(-x if reply else x, y + 0.19) for x, y in outline]
    # A thin pastel insert follows the continuous side wall. The two
    # bubbles face each other, so keep the winding of the mirrored rim.
    if reply:
        outline.reverse()
    front = band if reply else graphite
    shell("Bulle", lambda d: [(x * (1 - 0.79 * d), y * (1 - d)) for x, y in outline], [
        (0.112, -0.377, ink), (0.047, -0.344, ink), (0, -0.251, graphite),
        (0, -0.078, graphite), (0, 0.022, band if not reply else titanium),
        (0, 0.159, front), (0.016, 0.245, front), (0.057, 0.305, front),
        (0.119, 0.324, front),
    ])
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
            face = ink if reply else milk
            circle("Point", 0.236, [
                (0, 0.318, graphite if reply else titanium),
                (0, 0.372, graphite if reply else titanium),
                (0.021, 0.413, face), (0.054, 0.426, face),
            ]).location = (i * 0.71, 0.186, 0)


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
    points = [
        (-1.354, -0.035), (-1.009, 0.331), (-0.381, -0.234),
        (1.048, 1.116), (1.384, 0.751), (-0.379, -0.946),
    ]
    shell("Validation", lambda d: soften(inset_outline(points, d), 0.099), [
        (0.057, -0.34, ink), (0.008, -0.295, graphite), (0, -0.182, graphite),
        (0, -0.042, band), (0, 0.127, slate), (0.013, 0.198, titanium),
        (0.053, 0.221, graphite), (0.071, 0.226, graphite),
    ])


def toggle(name):
    # The track is recessed below the upper metal lip. The two parts are
    # rendered at the same angle and slide along the projected local X axis.
    chassis = case("Interrupteur", 3.62, 1.98, 0.989, [
        (0.114, -0.39, ink), (0.063, -0.381, ink), (0.016, -0.34, graphite),
        (0, -0.266, graphite), (0, -0.125, graphite), (0, -0.082, band),
        (0, 0.039, slate), (0.011, 0.079, titanium), (0.043, 0.108, titanium),
        (0.078, 0.117, graphite), (0.116, 0.117, graphite),
        (0.134, 0.091, ink), (0.143, 0.019, ink),
        (0.163, 0.002, blue), (0.175, 0.001, blue),
    ])
    if name == "knob":
        chassis.visible_camera = False
        circle("Bouton", 0.762, [
            (0.091, 0.012, ink), (0.041, 0.036, ink), (0, 0.084, slate),
            (0, 0.224, titanium), (0.009, 0.258, pearl), (0.032, 0.286, pearl),
            (0.061, 0.309, milk), (0.088, 0.322, milk),
            (0.092, 0.322, milk), (0.104, 0.313, pearl), (0.12, 0.321, milk),
            (0.14, 0.323, milk),
        ])


def arrow():
    case("Bouton Suivant", 3.60, 2.035, 1.016, [
        (0.125, -0.444, ink), (0.065, -0.421, graphite), (0.023, -0.383, graphite),
        (0.015, -0.321, graphite), (0.015, -0.205, graphite), (0.038, -0.17, ink),
        (0.038, -0.141, ink), (0, -0.121, titanium), (0, -0.052, band),
        (0, 0.116, pearl), (0.012, 0.176, pearl), (0.049, 0.225, milk),
        (0.104, 0.262, milk), (0.186, 0.278, milk),
    ])
    pts = [
        (-0.926, -0.116), (0.396, -0.116), (-0.033, -0.539),
        (0.162, -0.689), (0.862, 0), (0.162, 0.689),
        (-0.033, 0.539), (0.396, 0.116), (-0.926, 0.116),
    ]
    extrude("Suivant", soften(pts, 0.045), 0.273, 0.295, ink, 0.01)


def window():
    case("Navigateur", 3.56, 2.834, 0.308, [
        (0.117, -0.417, ink), (0.034, -0.392, graphite), (0, -0.305, graphite),
        (0, -0.077, graphite), (0, 0.019, band),
        (0, 0.142, slate), (0.04, 0.197, titanium), (0.071, 0.21, graphite),
    ])
    keycap(3.355, 2.024, 0.156, 0.189, 0.297, milk, 0.04).location.y = -0.307
    for i, tone in enumerate([(0.93, 0.28, 0.63), (0.54, 0.55, 1), (0.09, 0.72, 0.97)]):
        keycap(0.19, 0.19, 0.094, 0.207, 0.252, mat("Onglet", tone, 0, 0.55, 0),
               0.014).location = (-1.36 + i * 0.319, 1.015, 0)
    keycap(1.452, 0.137, 0.067, 0.207, 0.264, titanium, 0.015).location = (0.694, 1.015, 0)
    keycap(1.244, 1.395, 0.162, 0.295, 0.391, band, 0.034).location = (-0.79, -0.30, 0)
    keycap(0.326, 0.326, 0.162, 0.38, 0.44, milk, 0.02).location = (-1.1, 0.047, 0)
    peaks = [(-1.348, -0.785), (-0.927, -0.224), (-0.727, -0.461), (-0.547, -0.25),
             (-0.234, -0.775), (-0.234, -0.921), (-1.348, -0.921)]
    extrude("Montagne", soften(peaks, 0.032), 0.386, 0.445, graphite, 0.021)
    for w, y in [(1.285, 0.237), (1.016, -0.108)]:
        keycap(w, 0.178, 0.085, 0.291, 0.363, graphite, 0.021).location = (w / 2 + 0.095, y, 0)
    keycap(0.98, 0.385, 0.186, 0.297, 0.408, blue, 0.047).location = (0.585, -0.773, 0)


def chart():
    tones = [
        mat("Rose", (0.91, 0.222, 0.617), 0.09, 0.51, 0),
        mat("Lilas", (0.475, 0.423, 0.951), 0.09, 0.51, 0),
        mat("Cyan", (0.074, 0.634, 0.967), 0.09, 0.51, 0),
    ]
    for i, (h, tone) in enumerate(zip((0.79, 1.29, 1.975), tones)):
        case("Mesure", 0.814, h, 0.111, [
            (0.054, -0.49, ink), (0, -0.444, graphite), (0, -0.32, graphite),
            (0, 0.205, tone), (0.017, 0.273, tone), (0.059, 0.301, tone),
        ]).location = (1.104 * (i - 1), h / 2 - 1.54, 0)
    points = [
        (-1.586, -0.04), (-0.623, 0.904), (-0.095, 0.548), (0.767, 1.327),
        (0.282, 1.327), (0.282, 1.662), (1.364, 1.662), (1.364, 0.626),
        (1.024, 0.626), (1.024, 1.079), (-0.06, 0.086), (-0.586, 0.436),
        (-1.339, -0.295),
    ]
    extrude("Progression", soften(points, 0.074), -0.174, 0.216, graphite, 0.034)


def calendar():
    # The wire follows the curve over the top of the calendar and seats
    # inside two sockets. Keep the date blocks clear at a 38 px display size.
    case("Agenda", 3.17, 2.845, 0.344, [
        (0.092, -0.417, ink), (0.022, -0.38, graphite), (0, -0.297, graphite),
        (0, -0.05, graphite), (0.028, 0.024, titanium),
        (0.043, 0.067, pearl), (0.043, 0.233, pearl), (0.083, 0.284, milk),
    ]).location.y = -0.105
    keycap(3.005, 0.705, 0.196, 0.262, 0.342, band, 0.033).location.y = 0.909
    for x in (-0.894, 0.894):
        circle("Fixation", 0.191, [
            (0, 0.335, graphite), (0.018, 0.367, graphite), (0.07, 0.366, ink),
        ]).location = (x, 0.942, 0)
        wire = bpy.data.curves.new("Anneau", "CURVE")
        wire.dimensions = "3D"
        wire.bevel_depth = 0.107
        wire.bevel_resolution = 7
        wire.use_fill_caps = True
        arc = wire.splines.new("POLY")
        arc.points.add(47)
        for i, point in enumerate(arc.points):
            t = pi * i / 47
            point.co = (x, 0.942 + 0.676 * sin(t), 0.138 + 0.402 * cos(t), 1)
        binding = bpy.data.objects.new("Reliure", wire)
        sc.collection.objects.link(binding)
        binding.parent = root
        binding.data.materials.append(graphite)
    for row in (0, 1):
        for col in (-1, 0, 1):
            selected = col == 0 and row == 1
            r = 0.26 if selected else 0.102
            keycap(0.55 if selected else 0.484, 0.544 if selected else 0.412, r,
                   0.28, 0.35, blue if selected else graphite, 0.026).location = (
                col * 0.863, -0.092 - row * 0.782, 0,
            )
    extrude("Date retenue", [(-0.177, -0.005), (-0.12, 0.057), (-0.055, -0.009),
            (0.102, 0.144), (0.165, 0.08), (-0.055, -0.132)],
            0.339, 0.374, milk, 0.012).location.y = -0.874


def documents():
    back = case("Dos", 2.475, 2.95, 0.224, [
        (0.083, -0.41, ink), (0, -0.305, graphite), (0, -0.091, graphite),
        (0.042, -0.048, slate),
    ])
    back.location = (-0.271, 0.189, 0)
    back.rotation_euler.z = radians(6)
    page = [(-1.014, -1.60), (1.51, -1.60), (1.51, 0.589), (0.78, 1.322), (-1.014, 1.322)]
    outline = soften(page, 0.154)
    extrude("Feuilles", outline, -0.012, 0.184, titanium, 0.038)
    extrude("Papier", outline, 0.173, 0.248, milk, 0.018)
    fold = [(0.769, 1.303), (0.769, 0.578), (1.485, 0.578)]
    extrude("Coin replié", soften(fold, 0.071), 0.245, 0.329, slate, 0.013)
    for w, y, h, color in [
        (1.106, 0.759, 0.287, band), (1.786, 0.201, 0.156, ink),
        (1.786, -0.28, 0.156, ink), (1.276, -0.759, 0.156, graphite),
    ]:
        keycap(w, h, 0.064, 0.245, 0.301, color, 0.014).location = (w / 2 - 0.657, y, 0)


def launch():
    # Keep a nearly horizontal base so it reads as a cloud at small sizes.
    pts = curve((-1.02, -1.221), (-2.031, -1.221), (-2.16, 0.25), (-1.122, 0.407))
    pts += curve((-1.122, 0.407), (-0.938, 1.863), (1.03, 1.879), (1.266, 0.268))
    pts += curve((1.266, 0.268), (2.183, 0.16), (2.123, -1.221), (1.12, -1.221))
    pts += [(1.12, -1.221)]
    shell("Hébergement", lambda d: [(x * (1 - 0.70 * d), y * (1 - d))
                                   for x, y in reversed(pts)], [
        (0.066, -0.432, ink), (0.02, -0.396, graphite), (0, -0.302, graphite),
        (0, -0.153, graphite), (0, -0.096, titanium), (0, 0.128, slate),
        (0.023, 0.226, titanium), (0.052, 0.266, band), (0.121, 0.273, band),
        (0.13, 0.287, ink), (0.175, 0.311, graphite),
    ])
    arrowhead = [(-0.174, -0.723), (-0.174, 0.191), (-0.571, -0.216),
                 (-0.803, 0.017), (0, 0.849), (0.803, 0.017),
                 (0.571, -0.216), (0.174, 0.191), (0.174, -0.723)]
    extrude("Publication", soften(arrowhead, 0.059), 0.303, 0.428, milk, 0.017)


envelope_view = ((-13, -20, -8), 4.65, 560)
parts = {
    "envelope": envelope_view,
    "letter": envelope_view,
    "lining": envelope_view,
    "shield": ((-13, 20, 7), 4.04, 224),
    "privacy": ((-12, -20, -6), 4.08, 224),
    "compose": ((-12, -17, 4), 3.68, 288),
    "features": ((-15, -20, 7), 4.12, 224),
    "content": ((-15, -19, -7), 4.073, 224),
    "visibility": ((-13, -19, 7), 4.08, 224),
    "essentials": ((-15, -22, 8), 4.19, 224),
    "launch": ((-14, -21, 7), 4.17, 224),
    "code": ((-19, 24, 5), 4.46, 464),
    "cursor": ((-17, -22, 6), 3.88, 448),
    "message": ((-16, 20, 7), 4.12, 248),
    "question": ((-13, 23, 8), 4.12, 400),
    "reply": ((-13, -23, -8), 4.1, 320),
    "check": ((-15, -20, 6), 3.33, 248),
    "toggle": ((-23, -17, -13), 4.20, 464),
    "knob": ((-23, -17, -13), 4.20, 464),
    "arrow": ((-24, 21, 11), 4.26, 420),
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
