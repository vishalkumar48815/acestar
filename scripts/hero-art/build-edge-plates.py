"""
Builds a soft "edge plate" for each hero image: <image>-plate.webp next to it.

The plate is 3x the image in width and height. Its middle cell is a smooth colour field that
matches the image's top, left and right edges (the inside is filled in from those edges only,
so no subject colours such as dark hair or shirts are smeared), and the outer cells continue the
edge colours outwards. The site stretches it full-width behind the sharp hero image, so the
image's faded edges melt into colours that match them exactly.

    python3 scripts/hero-art/build-edge-plates.py
"""
import sys
import numpy as np
from PIL import Image, ImageFilter

BG = (244, 248, 253)  # --bg (light theme)
# Images whose bottom edge is background too (not a subject cut off by the edge) also use it.
USE_BOTTOM = {"public/images/pages/careers/careers-hero-curve-soft.webp"}
IMAGES = [
    "public/images/solutions/training-certification-hero-img.webp",
    "public/images/pages/careers/careers-hero-curve-soft.webp",
    "public/images/pages/hero/2026-03-banner-3.webp",
    "public/images/solutions/ai/ai-hero.webp",
    "public/images/pages/wide/2021-12-digital-workflow-background.webp",
    "public/images/pages/hero/2021-12-high-performance-computers-background.webp",
    "public/images/pages/hero/2025-10-2.webp",
]
GRID_W = 48  # field resolution across the image
RING = 2     # edge cells taken from the image


# Images shown with softened edges: the plate is built from the original (unfaded) edges.
PLATE_SOURCE = {"public/images/pages/careers/careers-hero-curve-soft.webp": "public/images/pages/careers/careers-hero-curve.webp"}


def plate(path: str) -> None:
    im = Image.open(PLATE_SOURCE.get(path, path)).convert("RGBA")
    base = Image.new("RGBA", im.size, BG + (255,))
    base.alpha_composite(im)
    w, h = im.size
    gw, gh = GRID_W, max(8, round(GRID_W * h / w))
    small = np.asarray(base.convert("RGB").resize((gw, gh), Image.BOX)).astype(np.float64)

    known = np.zeros((gh, gw), bool)
    known[:RING, :] = True       # top
    known[:, :RING] = True       # left
    known[:, -RING:] = True      # right (bottom stays free: subjects usually touch it)
    if path in USE_BOTTOM:  # noqa: SIM102
        known[-RING:, :] = True

    field = small.copy()
    field[~known] = small[known].mean(axis=0)
    for _ in range(4000):  # Laplace fill: smooth interior that matches the edges
        p = np.pad(field, ((1, 1), (1, 1), (0, 0)), mode="edge")
        avg = (p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4
        field = np.where(known[..., None], small, avg)

    big = np.pad(field, ((gh, gh), (gw, gw), (0, 0)), mode="edge")  # continue the edges outwards
    # Further from the image, drift gently towards the page colour (more below, where it fades out anyway)
    yy, xx = np.mgrid[0 : 3 * gh, 0 : 3 * gw]
    dx = np.maximum(0, np.maximum(gw - xx, xx - (2 * gw - 1))) / gw
    dy_top = np.maximum(0, gh - yy) / gh
    dy_bot = np.maximum(0, yy - (2 * gh - 1)) / gh
    d = np.sqrt(dx**2 + dy_top**2 + (1.6 * dy_bot) ** 2)
    t = np.clip((d - 0.2) * 0.9, 0, 0.8)[..., None]  # starts a little away from the image
    big = big * (1 - t) + np.array(BG) * t
    out = Image.fromarray(np.clip(big, 0, 255).astype(np.uint8), "RGB")
    # Upscale smoothly, then a wide blur so there are no blocks or bands
    out = out.resize((gw * 3 * 8, gh * 3 * 8), Image.BICUBIC).filter(ImageFilter.GaussianBlur(26))
    dst = path.rsplit(".", 1)[0] + "-plate.webp"
    out.save(dst, quality=82, method=6)
    print(dst, out.size)


for p in sys.argv[1:] or IMAGES:
    plate(p)
