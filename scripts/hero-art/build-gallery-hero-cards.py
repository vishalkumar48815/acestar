# Gallery hero artwork: five real Acestar event photos as floating cards, kept inside the
# hero's art area (right of the headline, below the header). Transparent WebP, light + dark.
#   python3 scripts/hero-art/build-gallery-hero-cards.py . public/images/media/gallery-hero-cards.webp light
import json, sys, numpy as np, cv2
from PIL import Image
ROOT, OUT, THEME = sys.argv[1], sys.argv[2], sys.argv[3]
dark = THEME == "dark"
g = json.load(open(f"{ROOT}/src/data/gallery.json"))
P = lambda a, i: f"{ROOT}/public" + g["albums"][a]["photos"][i]["src"]
W, H = 2880, 1100
# (album, photo), centre x, centre y, width, height, rotation (deg) - drawn back to front
CARDS = [
    ((3, 18), 1985, 430, 370, 260, -5),     # winner with his prize
    ((0, 15), 2000, 775, 360, 250, 4),      # group photo, Acestar banner
    ((8, 14), 2605, 425, 350, 250, 5),      # celebrating on stage
    ((3, 23), 2595, 780, 370, 260, -4),     # three smiles
    ((4, 2), 2295, 605, 520, 360, 0),       # featured: confetti winners
]
R, BORDER = 30, 9
canvas = np.zeros((H, W, 3), np.float32); alpha = np.zeros((H, W), np.float32)
def over(col, a):
    global canvas, alpha
    canvas = col * a[..., None] + canvas * (1 - a[..., None]); alpha = a + alpha * (1 - a)
# soft brand glow behind the cluster
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
blob = lambda cx, cy, rx, ry: np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2))
gb, gv = blob(2290, 620, 480, 300), blob(2560, 420, 340, 240)
gcol = (np.array([255, 140, 110], np.float32) * gb[..., None] + np.array([245, 110, 175], np.float32) * gv[..., None]) / np.maximum(gb + gv, 1e-3)[..., None]
over(gcol, np.clip(gb * (0.2 if not dark else 0.38) + gv * (0.16 if not dark else 0.3), 0, 1))
def rounded(w, h, r):
    m = np.zeros((h * 4, w * 4), np.uint8); r4 = r * 4
    cv2.rectangle(m, (r4, 0), (w * 4 - r4, h * 4), 255, -1); cv2.rectangle(m, (0, r4), (w * 4, h * 4 - r4), 255, -1)
    for cx, cy in [(r4, r4), (w * 4 - r4, r4), (r4, h * 4 - r4), (w * 4 - r4, h * 4 - r4)]: cv2.circle(m, (cx, cy), r4, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
tint = np.array([240, 108, 111], np.float32)
frame_col = np.array([255, 255, 255], np.float32) if not dark else np.array([70, 44, 40], np.float32)
for (a, i), cx, cy, cw, chh, rot in CARDS:
    im = cv2.imread(P(a, i), cv2.IMREAD_COLOR); h, w = im.shape[:2]
    iw, ih = cw - 2 * BORDER, chh - 2 * BORDER; s = max(iw / w, ih / h)
    im = cv2.resize(im, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA)
    y0, x0 = (im.shape[0] - ih) // 2, (im.shape[1] - iw) // 2
    im = im[y0:y0 + ih, x0:x0 + iw].astype(np.float32) * 0.92 + tint * 0.08
    card = np.zeros((chh, cw, 3), np.float32) + frame_col
    inner = rounded(iw, ih, R - BORDER // 2)
    card[BORDER:BORDER + ih, BORDER:BORDER + iw] = im * inner[..., None] + frame_col * (1 - inner[..., None])
    cm = rounded(cw, chh, R)
    # place the card on a padded tile, rotate, then drop it on the canvas with a soft shadow
    pad = 120; tile = np.zeros((chh + 2 * pad, cw + 2 * pad, 3), np.float32); ta = np.zeros(tile.shape[:2], np.float32)
    tile[pad:pad + chh, pad:pad + cw] = card; ta[pad:pad + chh, pad:pad + cw] = cm
    Mr = cv2.getRotationMatrix2D((tile.shape[1] / 2, tile.shape[0] / 2), rot, 1.0)
    tile = cv2.warpAffine(tile, Mr, (tile.shape[1], tile.shape[0]), flags=cv2.INTER_CUBIC)
    ta = np.clip(cv2.warpAffine(ta, Mr, (ta.shape[1], ta.shape[0]), flags=cv2.INTER_LINEAR), 0, 1)
    X0, Y0 = int(cx - tile.shape[1] / 2), int(cy - tile.shape[0] / 2)
    full_c = np.zeros((H, W, 3), np.float32); full_a = np.zeros((H, W), np.float32)
    # paste with clipping at the canvas edges (the padding around a card can reach past them)
    xa, ya, xb, yb = max(0, X0), max(0, Y0), min(W, X0 + tile.shape[1]), min(H, Y0 + tile.shape[0])
    full_c[ya:yb, xa:xb] = tile[ya - Y0:yb - Y0, xa - X0:xb - X0]; full_a[ya:yb, xa:xb] = ta[ya - Y0:yb - Y0, xa - X0:xb - X0]
    shifted = np.zeros_like(full_a); shifted[28:, 6:] = full_a[:-28, :-6]
    sh = cv2.GaussianBlur(shifted, (0, 0), 26) * (0.3 if not dark else 0.55)
    over(np.zeros((H, W, 3), np.float32) + (np.array([110, 40, 40], np.float32) if not dark else 5), sh)
    over(full_c, full_a)
# a few soft sparkles, as in the rest of the site's artwork
for (sx, sy, sr) in [(1880, 330, 7), (2790, 960, 6), (2440, 330, 5), (1900, 960, 5)]:
    d = np.exp(-(((xx - sx) ** 2 + (yy - sy) ** 2) / (2 * sr * sr)))
    over(np.zeros((H, W, 3), np.float32) + np.array([255, 160, 150], np.float32), d * 0.8)
# keep everything well inside the frame: fade the glow to nothing near the edges, and drop the faintest haze
ex = np.clip(np.minimum(xx - 1500, W - 40 - xx) / 140, 0, 1); ey = np.clip(np.minimum(yy - 120, H - 60 - yy) / 120, 0, 1)
alpha = alpha * (ex * ey); alpha[alpha < 4 / 255] = 0
rgb = np.where(alpha[..., None] > 1e-4, canvas, 0)
rgba = np.dstack([np.clip(rgb, 0, 255)[..., ::-1], np.clip(alpha * 255, 0, 255)]).astype(np.uint8)
Image.fromarray(rgba, "RGBA").save(OUT, "WEBP", quality=88, method=6)
bg = np.array([253, 250, 249] if not dark else [36, 14, 12], np.float32)
prev = (canvas * alpha[..., None] + bg * (1 - alpha[..., None])).clip(0, 255).astype(np.uint8)
cv2.imwrite(OUT.replace(".webp", "-preview.jpg"), cv2.resize(prev, (1440, 550), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 88])
a8 = (alpha > 0.15).astype(np.uint8); ys, xs = np.nonzero(a8); print("ok", OUT, "bbox", xs.min(), ys.min(), xs.max(), ys.max())
