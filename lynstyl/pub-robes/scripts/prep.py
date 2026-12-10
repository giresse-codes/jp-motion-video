"""Images « Les robes » : assets/robe-XX.jpg (telles quelles, sans flou) ->
   assets/v/robe-XX.jpg    : agrandie Lanczos à 1350 px de large (1,25 x 1080 = zoom max) + léger sharpen
   assets/v/bg-robe-XX.jpg : fond 1080x1920 bleu nuit et or, flou, tiré de l'image
   src/photos.json         : tailles d'origine"""
import glob, os, json
import numpy as np
from PIL import Image, ImageFilter
os.makedirs('assets/v', exist_ok=True)
NIGHT = np.array([14, 26, 58], np.float32); GOLD = np.array([201, 160, 78], np.float32)
info = {}
for f in sorted(glob.glob('assets/robe-*.jpg') + ['assets/flyer-fin.jpg']):
    n = os.path.basename(f)[:-4]
    im = Image.open(f).convert('RGB')
    info[n] = dict(w=im.width, h=im.height)
    W = 1350; H = round(im.height * W / im.width)
    im.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.3, percent=45, threshold=2)).save(f'assets/v/{n}.jpg', quality=93)
    s = max(1080 / im.width, 1920 / im.height) * 1.1
    cov = im.resize((round(im.width * s), round(im.height * s)), Image.BILINEAR)
    l, t = (cov.width - 1080) // 2, (cov.height - 1920) // 2
    a = np.asarray(cov.crop((l, t, l + 1080, t + 1920)).filter(ImageFilter.GaussianBlur(60))).astype(np.float32)
    lum = a.mean(axis=2, keepdims=True) / 255.0
    k = np.clip((lum - 0.35) / 0.5, 0, 1) ** 1.6
    out = a * 0.12 + (NIGHT * 1.15 * (1 - k) + GOLD * 0.85 * k) * 0.88
    yy, xx = np.mgrid[0:1920, 0:1080]
    out *= (1 - 0.45 * np.clip(((xx - 540) / 700) ** 2 + ((yy - 960) / 1150) ** 2, 0, 1))[..., None] * 0.8
    Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(f'assets/v/bg-{n}.jpg', quality=88)
    print(n, im.size)
json.dump(info, open('src/photos.json', 'w'), indent=1)
lg = Image.open('assets/logo.png').convert('RGBA')
lg.crop(lg.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()).save('assets/v/logo-trim.png')
