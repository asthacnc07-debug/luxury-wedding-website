"""Key out the neutral dark-gray background from the scroll frame sequence
(the velvet is red-saturated, the gold is bright, the bg is neutral & dark),
resize, and export lightweight WebP-with-alpha frames for scroll scrubbing."""
import os, glob, re
from PIL import Image
import numpy as np

SRC = "/Users/sankalp/Downloads/luxury wedding website/scroller png seq"
DST = "/Users/sankalp/luxury-wedding-website/public/scroll-seq"
os.makedirs(DST, exist_ok=True)
W = 900

files = glob.glob(os.path.join(SRC, "*.png"))
files.sort(key=lambda f: int(re.search(r"_(\d+)\.png$", f).group(1)))

for i, f in enumerate(files):
    im = Image.open(f).convert("RGB")
    a = np.array(im).astype(np.float32)
    r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
    # The bg is a flat neutral #1F1F1F (31,31,31). Key purely on colour distance
    # from it: dark reddish velvet shadows are far from neutral grey, so they
    # stay solid; only true background is removed.
    bg = 31.0
    dist = np.sqrt((r - bg) ** 2 + (g - bg) ** 2 + (b - bg) ** 2)
    alpha = np.clip((dist - 8.0) / 26.0, 0, 1)
    out = np.dstack([a, alpha * 255]).astype("uint8")
    img = Image.fromarray(out, "RGBA")
    h = round(W * img.height / img.width)
    img = img.resize((W, h), Image.LANCZOS)
    img.save(os.path.join(DST, f"frame-{i:03d}.webp"), "WEBP", quality=80, method=4)

print("processed", len(files), "frames ->", DST)
