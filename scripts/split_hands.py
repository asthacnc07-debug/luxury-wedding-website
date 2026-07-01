"""Remove the background and separate the two hands into whole transparent
PNGs. The hands are alpha-connected by a thin bridge near the fingertips, so
we erode the mask until it breaks into two seeds (bride hand / groom hand),
then assign every pixel to its nearest seed — a clean, shape-aware split."""
from rembg import remove
from PIL import Image
import numpy as np
from scipy import ndimage

SRC = "public/images/hands.png"
OUT_BRIDE = "public/images/hand-bride.png"
OUT_GROOM = "public/images/hand-groom.png"

img = Image.open(SRC).convert("RGBA")
cut = remove(img).convert("RGBA")
W, H = cut.size
arr = np.array(cut)
alpha = arr[:, :, 3]
mask = alpha > 24
AREA = W * H

seedA = seedB = None
for it in range(2, 70):
    er = ndimage.binary_erosion(mask, iterations=it)
    lbl, n = ndimage.label(er)
    big = [(int((lbl == i).sum()), i) for i in range(1, n + 1)]
    big = sorted([b for b in big if b[0] > 0.012 * AREA], reverse=True)
    if len(big) >= 2:
        seedA = lbl == big[0][1]
        seedB = lbl == big[1][1]
        print(f"split found after {it} erosions; seed areas {big[0][0]}, {big[1][0]}")
        break

if seedA is None:
    raise SystemExit("could not separate hands by erosion")

cxA = np.where(seedA)[1].mean()
cxB = np.where(seedB)[1].mean()
bride_seed, groom_seed = (seedA, seedB) if cxA <= cxB else (seedB, seedA)

distB_to_bride = ndimage.distance_transform_edt(~bride_seed)
distB_to_groom = ndimage.distance_transform_edt(~groom_seed)
bride_mask = mask & (distB_to_bride <= distB_to_groom)
groom_mask = mask & (distB_to_groom < distB_to_bride)


def build(m):
    out = arr.copy()
    out[~m, 3] = 0
    return Image.fromarray(out, "RGBA")


# common crop box (union of both hands + padding) so the two PNGs stay aligned
both = bride_mask | groom_mask
ys, xs = np.where(both)
padx, pady = int(W * 0.04), int(H * 0.03)
box = (
    max(0, xs.min() - padx),
    max(0, ys.min() - pady),
    min(W, xs.max() + padx),
    min(H, ys.max() + pady),
)
print("crop box", box, "->", box[2] - box[0], "x", box[3] - box[1])

build(bride_mask).crop(box).save(OUT_BRIDE)
build(groom_mask).crop(box).save(OUT_GROOM)
print("saved cropped + aligned PNGs")
