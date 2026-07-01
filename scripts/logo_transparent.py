"""The exported K&M logo has a baked-in checkerboard (fake transparency). Make
it truly transparent by dropping low-saturation (gray/white) pixels and keeping
the gold."""
from PIL import Image
import numpy as np

im = Image.open("public/images/km-logo.png").convert("RGBA")
a = np.array(im).astype(np.float32)
r, g, b = a[:, :, 0], a[:, :, 1], a[:, :, 2]
mx = np.maximum(np.maximum(r, g), b)
mn = np.minimum(np.minimum(r, g), b)
sat = (mx - mn) / np.clip(mx, 1, 255)

# gold is saturated; checkerboard gray/white is not
alpha = np.clip((sat - 0.12) / (0.30 - 0.12), 0, 1)
# also fully drop very light near-white pixels regardless
alpha[(mx > 235) & (sat < 0.12)] = 0
a[:, :, 3] = alpha * 255
Image.fromarray(a.astype("uint8")).save("public/images/km-logo.png")
print("logo transparency applied")
