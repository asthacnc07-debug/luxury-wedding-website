"""Cut out subjects with rembg for the screens that need isolated artwork:
 - Ganesh idol (from ganesh.png)
 - Graha Shanti signage card (from graha-shanti.png)
 - glowing key (from door.png) + a key-less door background
"""
from rembg import remove, new_session
from PIL import Image
import numpy as np
from scipy import ndimage

session = new_session("birefnet-general")


def cut(src):
    return remove(Image.open(src).convert("RGBA"), session=session).convert("RGBA")


def trim(im, pad=12):
    a = np.array(im)[:, :, 3]
    ys, xs = np.where(a > 16)
    if not len(xs):
        return im
    x0, x1 = max(0, xs.min() - pad), min(im.width, xs.max() + pad)
    y0, y1 = max(0, ys.min() - pad), min(im.height, ys.max() + pad)
    return im.crop((x0, y0, x1, y1))


# 1) Ganesh idol
g = cut("public/images/ganesh.png")
trim(g).save("public/images/ganesh-cut.png")
print("ganesh-cut saved", trim(g).size)

# 2) Graha card
c = cut("public/images/graha-shanti.png")
trim(c).save("public/images/graha-card.png")
print("graha-card saved", trim(c).size)

# 3) Key
k = cut("public/images/door.png")
trim(k).save("public/images/key-cut.png")
print("key-cut saved", trim(k).size)

# report key bbox in original for keyless patch
ka = np.array(k)[:, :, 3]
ys, xs = np.where(ka > 24)
print("key bbox in door:", f"x[{xs.min()}-{xs.max()}] y[{ys.min()}-{ys.max()}]")
