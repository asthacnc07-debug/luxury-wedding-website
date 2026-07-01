"""Build a clean, glowing key PNG straight from the sharp door artwork using a
luminance mask (the key + its glow are far brighter than the dark door), so we
can float and pulse it over a key-less door."""
from PIL import Image
import numpy as np

door = Image.open("public/images/door.png").convert("RGBA")
W, H = door.size  # 941 x 1672

# mask only the key region, but output on the FULL canvas so it overlays the
# background with identical object-cover framing (perfect alignment).
box = (340, 590, 800, 1130)
crop = door.crop(box)
arr = np.array(crop).astype(np.float32)
r, g, b = arr[:, :, 0], arr[:, :, 1], arr[:, :, 2]
lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255.0
lo, hi = 0.40, 0.82
alpha = np.clip((lum - lo) / (hi - lo), 0, 1) ** 1.1
arr[:, :, 3] = alpha * 255.0
key_crop = Image.fromarray(arr.astype("uint8"))

canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
canvas.paste(key_crop, (box[0], box[1]), key_crop)
canvas.save("public/images/key-clean.png")
print("key-clean (full canvas) saved", canvas.size)
