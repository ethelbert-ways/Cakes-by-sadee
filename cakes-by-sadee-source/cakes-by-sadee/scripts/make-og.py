"""Generates src/app/opengraph-image.png (the link preview image) from brand fonts.
Run: python3 scripts/make-og.py  (needs Pillow)"""
from PIL import Image, ImageDraw, ImageFont
W, H = 1200, 630
GAN, CREAM, BLUSH, GILT, MUTED = "#2a1611", "#f3e6db", "#ecd2cb", "#b48a4e", "#ccb3a5"
base = "node_modules/@fontsource-variable"
disp = f"{base}/fraunces/files/fraunces-latin-soft-normal.woff2"
ital = f"{base}/fraunces/files/fraunces-latin-soft-italic.woff2"
sans = f"{base}/instrument-sans/files/instrument-sans-latin-wght-normal.woff2"

def font(path, size, wght):
    f = ImageFont.truetype(path, size)
    try:
        f.set_variation_by_axes([wght] + ([100] if "fraunces" in path and len(f.get_variation_axes()) > 1 else []))
    except Exception:
        pass
    return f

img = Image.new("RGB", (W, H), GAN)
d = ImageDraw.Draw(img)
# arch (cake dome) on the right
ax, aw, top, bottom = 790, 300, 110, 560
d.rectangle([ax, top + aw // 2, ax + aw, bottom], fill=BLUSH)
d.ellipse([ax, top, ax + aw, top + aw], fill=BLUSH)
d.rounded_rectangle([ax - 40, bottom, ax + aw + 40, bottom + 12], 6, fill=GILT)
d.ellipse([ax + aw // 2 - 9, top - 34, ax + aw // 2 + 9, top - 16], fill=GILT)

d.text((80, 96), "Cakes", font=font(disp, 132, 340), fill=CREAM)
d.text((80, 226), "by Sadee", font=font(ital, 132, 340), fill=CREAM)
d.text((84, 404), "Made to make every moment sweeter.", font=font(disp, 40, 400), fill=CREAM)
d.text((84, 470), "Cakes, desserts and small chops", font=font(sans, 28, 450), fill=MUTED)
d.text((84, 508), "Surulere, Lagos  +  Ogun State  |  0904 903 2642", font=font(sans, 28, 450), fill=MUTED)
img.save("src/app/opengraph-image.png", optimize=True)
print("wrote src/app/opengraph-image.png")
