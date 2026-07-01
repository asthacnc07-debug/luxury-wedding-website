"""Clean Ganesh idol: crop to the idol side first (drops the signage), then
u2net, then trim — gives just the idol."""
from rembg import remove, new_session
from PIL import Image
import numpy as np

session = new_session("u2net")
im = Image.open("public/images/ganesh.png").convert("RGBA")
W, H = im.size
# idol occupies the right ~60%, lower ~70%
crop = im.crop((int(W * 0.40), int(H * 0.24), W, int(H * 0.97)))
cut = remove(crop, session=session).convert("RGBA")

a = np.array(cut)[:, :, 3]
ys, xs = np.where(a > 20)
pad = 8
box = (max(0, xs.min() - pad), max(0, ys.min() - pad),
       min(cut.width, xs.max() + pad), min(cut.height, ys.max() + pad))
cut.crop(box).save("public/images/ganesh-cut.png")
print("ganesh-cut saved", cut.crop(box).size)
