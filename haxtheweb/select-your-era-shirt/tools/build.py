#!/usr/bin/env python3
"""Builds the "Select your era" shirt from the Future Traveler era SVGs.

    pip install playwright pillow
    npm install --prefix haxtheweb/hax-morph/tools   # has the pixel font
    CHROME=/path/to/chrome python3 haxtheweb/select-your-era-shirt/tools/build.py

Writes the transparent print PNG and the on-black preview next to this
folder. The eras come from future-traveler-eras/svg/, unchanged apart from
Today, whose bulb is lit. Their HAX lettering uses system fonts, Roboto among
them, so look the result over after building on a new machine.
"""

import base64
import io
import math
import os

from PIL import Image
from playwright.sync_api import sync_playwright

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
ROOT = os.path.dirname(os.path.dirname(OUT))
S = os.path.join(ROOT, "future-traveler-eras", "svg", "future-traveler-%s.svg")
F = base64.b64encode(
    open(
        os.path.join(
            ROOT,
            "haxtheweb/hax-morph/tools/node_modules/@fontsource/press-start-2p/files/press-start-2p-latin-400-normal.woff2",
        ),
        "rb",
    ).read()
).decode()
W = 4500
M = 48
G = 44
T = (W - 2 * M - 6 * G) / 7
LH = 96
TOP = 330
# id, label, tile, border
E = [
    ("cave", "CAVE WALLS", "#6b4a33", "#f2a33a"),
    ("egypt", "EGYPT", "#e8d5a3", "#1f5fa8"),
    ("phoenicia", "PHOENICIA", "#efe6d6", "#8d3f95"),
    ("rome", "ROME", "#f1ece4", "#c9a227"),
    ("scribes", "SCRIBES", "#7a2a22", "#d9ad3c"),
    ("press", "PRESS", "#efe7d8", "#d8392c"),
    ("renaissance", "RENAISSANCE", "#e6d2a8", "#b5532f"),
    ("steam", "1880s", "#c9a566", "#8a5a2a"),
    ("nouveau", "1900s", "#17443f", "#c9a94e"),
    ("deco", "1920s", "#4d1230", "#d4af37"),
    ("wartime", "1940s", "#efe3c4", "#7c8a35"),
    ("tomorrow-ubiquity", "1960s", "#2a7f86", "#e8742c"),
    ("rainbow", "1970s", "#1f6f78", "#e8742c"),
    ("stripes", "1980s", "#1f4fb8", "#7fd1ff"),
    ("neon", "CYBERPUNK", "#2a1145", "#2fe6ff"),
    ("handheld", "HANDHELD", "#9bbc0f", "#4f8f3a"),
    ("genx", "GEN X", "#8a9a4a", "#e2323d"),
    ("web", "EARLY WEB", "#c0c0c0", "#ff3b7f"),
    ("polygon", "64-BIT", "#33335c", "#ffe14a"),
    ("terminal", "TERMINAL", "#0a3318", "#33ff66"),
    ("flash", "CARTOON", "#bfe6f7", "#e5352b"),
    ("future", "FUTURE", "#1a2570", "#ffd21f"),
]
cells = [(r, c) for r in range(4) for c in range(7) if not (r in (1, 2) and 2 <= c <= 4)]


def uri(s):
    return "data:image/svg+xml;base64," + base64.b64encode(s.encode()).decode()


def xy(r, c):
    return M + c * (T + G), TOP + r * (T + LH + G)


def brackets(x, y, w, h, col, L, t, o):
    x -= o
    y -= o
    w += 2 * o
    h += 2 * o
    p = ""
    for a, b, dx, dy in ((x, y, 1, 1), (x + w, y, -1, 1), (x, y + h, 1, -1), (x + w, y + h, -1, -1)):
        p += f'<path d="M{a+dx*L} {b}H{a}V{b+dy*L}" fill="none" stroke="{col}" stroke-width="{t}" stroke-linejoin="miter"/>'
    return p


def tag(x, y, s, col):
    return f'<rect x="{x}" y="{y}" width="190" height="104" fill="{col}"/><text x="{x+99}" y="{y+88}" font-size="68" text-anchor="middle" fill="#14142a">{s}</text>'


o = ""
over = ""
H = TOP + 4 * (T + LH) + 3 * G + 610
for (i, l, b, k), (r, c) in zip(E, cells):
    x, y = xy(r, c)
    svg = open(S % i).read()
    vb = "0 0 24 24"
    if i in ("handheld",):
        vb = "1.2 1.2 21.6 21.6"
    vb = {
        "renaissance": "-2.9 -2.6 29.8 29.8",
        "steam": "-.6 -2.2 25.2 25.2",
        "phoenicia": "-.6 -.4 25.2 25.2",
        "future": "-3 -1.8 28.4 28.4",
    }.get(i, vb)
    svg = svg.replace('viewBox="0 0 24 24"', f'viewBox="{vb}"').replace(
        'width="512" height="512"', 'width="1024" height="1024"'
    )
    p = 28 if i != "handheld" else 60
    o += f'<rect x="{x+9}" y="{y+9}" width="{T-18}" height="{T-18}" fill="{b}" stroke="{k}" stroke-width="18"/><image href="{uri(svg)}" x="{x+p}" y="{y+p}" width="{T-2*p}" height="{T-2*p}"/>'
    o += f'<text x="{x+T/2+2}" y="{y+T+90}" font-size="53" text-anchor="middle" fill="#fff">{l}</text>'
    if i == "future":
        over += brackets(x, y, T, T, "#2fd3e0", 150, 26, 13) + tag(x + T - 190, y, "2P", "#2fd3e0")
# hero
x, y = xy(1, 2)
w = 3 * T + 2 * G
h = 2 * (T + LH) + G - LH - 0
cx, cy = x + w / 2, y + h * 0.56
rays = ""
for n in range(24):
    if n % 2:
        continue
    a, b = [(n + q) * math.pi / 12 for q in (-0.5, 0.5)]
    rays += f'<path d="M{cx} {cy}L{cx+2200*math.cos(a)} {cy+2200*math.sin(a)}L{cx+2200*math.cos(b)} {cy+2200*math.sin(b)}Z" fill="#2b62c9"/>'
o += f'<clipPath id="h"><rect x="{x+12}" y="{y+12}" width="{w-24}" height="{h-24}"/></clipPath><g clip-path="url(#h)"><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#1b3f94"/>{rays}</g><rect x="{x+12}" y="{y+12}" width="{w-24}" height="{h-24}" fill="none" stroke="#ffd21f" stroke-width="24"/>'
s = open(S % "now").read()
s = (
    s.replace('stroke-linecap="round" opacity="0"', 'stroke-linecap="round" opacity="1"')
    .replace('fill="#e4e5e7"', 'fill="#ffe14a"')
    .replace('viewBox="0 0 24 24"', 'viewBox="1.5 -.3 21 21"')
    .replace('width="512" height="512"', 'width="2048" height="2048"')
)
z = h - 90
o += f'<image href="{uri(s)}" x="{cx-z/2}" y="{y+40}" width="{z}" height="{z}"/>'
o += f'<text x="{x+w/2+2}" y="{y+h+90}" font-size="53" text-anchor="middle" fill="#ffd21f">TODAY</text>'
over += brackets(x, y, w, h, "#ffd21f", 300, 34, 17) + tag(x, y, "1P", "#ffd21f")


def big(t, y, fs, col, sh, d):
    return f'<text x="{W/2+d+fs*.06}" y="{y+d}" font-size="{fs}" text-anchor="middle" fill="{sh}">{t}</text><text x="{W/2+fs*.06}" y="{y}" font-size="{fs}" text-anchor="middle" fill="{col}">{t}</text>'


o += big("SELECT YOUR ERA", 220, 170, "#ffffff", "#bc204b", 14)
by = TOP + 4 * (T + LH) + 3 * G
o += big("WITH THE RIGHT FUTURE,", by + 270, 150, "#2fd3e0", "#1b3f94", 12) + big(
    "YOU CAN BUILD ANYTHING.", by + 510, 186, "#ffd21f", "#bc204b", 16
)
H = round(H)
svg = f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" style="display:block;font-family:P2">{o}{over}</svg>'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME"))
    g = b.new_page(viewport={"width": W, "height": H})
    g.set_content(
        f"<style>@font-face{{font-family:P2;src:url(data:font/woff2;base64,{F})}}body{{margin:0}}</style>{svg}"
    )
    g.evaluate("document.fonts.ready")
    g.wait_for_timeout(1500)
    shot = g.screenshot(omit_background=True)
    b.close()
im = Image.open(io.BytesIO(shot))
im = im.crop(im.getbbox())
im.save(os.path.join(OUT, "select-your-era-shirt.png"), dpi=(300, 300))
bg = Image.new("RGBA", (im.width + 400, im.height + 400), "#0c0c0c")
bg.alpha_composite(im, (200, 200))
bg.convert("RGB").resize((1800, round(1800 * bg.height / bg.width)), Image.LANCZOS).save(
    os.path.join(OUT, "select-your-era-shirt-on-black.jpg"), quality=90
)
print("wrote", im.size)
