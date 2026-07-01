"""Create a key-less door background by covering the baked key with adjacent
door carving sampled from the left, lightly blurred at the seams. The floating
glowing key sits over this, so only thin margins are ever visible."""
from PIL import Image, ImageFilter

door = Image.open("public/images/door.png").convert("RGBA")

# destination region covering the key + glow; source = door carving to the left
dst = (366, 600, 576, 1120)   # x0,y0,x1,y1  (width 210)
src = (150, 600, 360, 1120)

patch = door.crop(src)
# feather the patch edges so the seam is soft
mask = Image.new("L", patch.size, 0)
from PIL import ImageDraw
d = ImageDraw.Draw(mask)
d.rectangle((10, 10, patch.size[0] - 10, patch.size[1] - 10), fill=255)
mask = mask.filter(ImageFilter.GaussianBlur(14))

door.paste(patch, (dst[0], dst[1]), mask)
door.save("public/images/door-nokey.png")
print("door-nokey saved")
