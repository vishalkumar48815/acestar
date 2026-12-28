import json, sys, numpy as np, cv2
from PIL import Image
ROOT = sys.argv[1]; OUT = sys.argv[2]; THEME = sys.argv[3]
g = json.load(open(f'{ROOT}/src/data/gallery.json'))
P = lambda a, i: f"{ROOT}/public" + g['albums'][a]['photos'][i]['src']
# 4 columns x 3 rows, left column fades into the text side
COLS = [
  [(0, 2), (12, 3), (0, 16)],
  [(3, 18), (8, 12), (0, 15)],
  [(4, 2), (3, 23), (11, 2)],
  [(8, 14), (4, 13), (6, 3)],
]
TW, TH, GAP, R = 640, 440, 44, 38
OFFS = [150, 30, 210, 0]                     # masonry stagger per column
WW = 4 * TW + 3 * GAP + 200; WH = 3 * TH + 2 * GAP + 520
wall = np.zeros((WH, WW, 4), np.float32)
def rounded_mask(w, h, r):
    m = np.zeros((h * 4, w * 4), np.uint8); r4 = r * 4
    cv2.rectangle(m, (r4, 0), (w * 4 - r4, h * 4), 255, -1); cv2.rectangle(m, (0, r4), (w * 4, h * 4 - r4), 255, -1)
    for cx, cy in [(r4, r4), (w * 4 - r4, r4), (r4, h * 4 - r4), (w * 4 - r4, h * 4 - r4)]: cv2.circle(m, (cx, cy), r4, 255, -1)
    return cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
mask = rounded_mask(TW, TH, R)
tint = np.array([240, 108, 111], np.float32)   # BGR violet
dark = THEME == 'dark'
shadow = np.zeros((WH, WW), np.float32)
for c, col in enumerate(COLS):
    for r, (a, i) in enumerate(col):
        im = cv2.imread(P(a, i), cv2.IMREAD_COLOR)
        h, w = im.shape[:2]; s = max(TW / w, TH / h)
        im = cv2.resize(im, (round(w * s), round(h * s)), interpolation=cv2.INTER_AREA)
        y0 = (im.shape[0] - TH) // 2; x0 = (im.shape[1] - TW) // 2
        im = im[y0:y0 + TH, x0:x0 + TW].astype(np.float32)
        im = im * 0.9 + tint * 0.1                    # one shared grade, so the photos read as one set
        x = 100 + c * (TW + GAP); y = 210 + OFFS[c] + r * (TH + GAP)
        # glass edge: thin bright rim
        rim = mask - cv2.erode(mask, np.ones((9, 9), np.uint8))
        edge = (np.array([255, 255, 255], np.float32) if not dark else np.array([255, 215, 200], np.float32))
        im = im * (1 - rim[..., None] * (0.55 if not dark else 0.35)) + edge * rim[..., None] * (0.55 if not dark else 0.35)
        wall[y:y + TH, x:x + TW, :3] = im * mask[..., None] + wall[y:y + TH, x:x + TW, :3] * (1 - mask[..., None])
        wall[y:y + TH, x:x + TW, 3] = np.maximum(wall[y:y + TH, x:x + TW, 3], mask)
        shadow[y + 26:y + 26 + TH, x + 10:x + 10 + TW] = np.maximum(shadow[y + 26:y + 26 + TH, x + 10:x + 10 + TW], mask)
shadow = cv2.GaussianBlur(shadow, (0, 0), 34) * (0.32 if not dark else 0.55)
# put the wall into 3D: it recedes to the left
W, H = 2880, 1100
src = np.float32([[0, 0], [WW, 0], [WW, WH], [0, WH]])
dst = np.float32([[1470, 215], [3020, 40], [3020, 1170], [1470, 905]])
M = cv2.getPerspectiveTransform(src, dst)
warp = lambda a: cv2.warpPerspective(a, M, (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT, borderValue=0)
col = warp(wall[..., :3]); alpha = np.clip(warp(wall[..., 3]), 0, 1); sh = warp(shadow)
# fade toward the text side
xs = np.arange(W, dtype=np.float32)
fade = np.clip((xs - 1500) / 470, 0, 1); fade = fade * fade * (3 - 2 * fade)
alpha *= fade[None, :]; sh *= fade[None, :]
# brand glow behind the wall
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
def blob(cx, cy, rx, ry): return np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2))
glow_b = blob(2250, 520, 650, 420); glow_v = blob(2700, 300, 480, 380)
gcol = (np.array([255, 140, 110], np.float32)[None, None] * glow_b[..., None] + np.array([245, 110, 175], np.float32)[None, None] * glow_v[..., None])
ga = np.clip(glow_b * (0.22 if not dark else 0.42) + glow_v * (0.18 if not dark else 0.36), 0, 1) * fade[None, :]
shc = np.array([110, 40, 40], np.float32) if not dark else np.array([20, 5, 5], np.float32)
# composite: glow, then shadow, then photos (premultiplied)
out_c = gcol / np.maximum(glow_b + glow_v, 1e-3)[..., None] * ga[..., None]; out_a = ga
out_c = shc * sh[..., None] + out_c * (1 - sh[..., None]); out_a = sh + out_a * (1 - sh)
out_c = col * alpha[..., None] + out_c * (1 - alpha[..., None]); out_a = alpha + out_a * (1 - alpha)
rgb = np.where(out_a[..., None] > 1e-4, out_c / np.maximum(out_a, 1e-4)[..., None], 0)
rgba = np.dstack([np.clip(rgb, 0, 255)[..., ::-1], np.clip(out_a * 255, 0, 255)]).astype(np.uint8)
Image.fromarray(rgba, 'RGBA').save(OUT, 'WEBP', quality=86, method=6)
# preview on the page background
bg = np.array([253, 250, 249] if not dark else [36, 14, 12], np.float32)
prev = (out_c + bg * (1 - out_a[..., None])).clip(0, 255).astype(np.uint8)
cv2.imwrite(OUT.replace('.webp', '-preview.jpg'), cv2.resize(prev, (1440, 550), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_JPEG_QUALITY, 88])
print('ok', OUT)
