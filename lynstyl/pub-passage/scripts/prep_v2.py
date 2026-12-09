"""Photos v2 : build/flou/*.jpg (visages floutés selon flou-config.json) ->
   assets/v2/<nom>.jpg  : agrandie Lanczos à 1404 px de large (1,3 x 1080, zoom max) + léger sharpen
   assets/v2/bg-<nom>.jpg : fond 1080x1920 bleu nuit et or, flou, tiré de la photo"""
import glob, os
import numpy as np
from PIL import Image, ImageFilter
os.makedirs('assets/v2', exist_ok=True)
NIGHT = np.array([14, 26, 58], np.float32); GOLD = np.array([201, 160, 78], np.float32)
for f in sorted(glob.glob('build/flou/*.jpg')):
    n = os.path.basename(f)[:-4]
    im = Image.open(f).convert('RGB')
    W = 1404; H = round(im.height * W / im.width)
    big = im.resize((W, H), Image.LANCZOS).filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=2))
    big.save(f'assets/v2/{n}.jpg', quality=93)
    # fond : photo en mode « cover », très floue, teintée nuit + halo or
    s = max(1080 / im.width, 1920 / im.height) * 1.1
    cov = im.resize((round(im.width * s), round(im.height * s)), Image.BILINEAR)
    l, t = (cov.width - 1080) // 2, (cov.height - 1920) // 2
    cov = cov.crop((l, t, l + 1080, t + 1920)).filter(ImageFilter.GaussianBlur(60))
    a = np.asarray(cov).astype(np.float32)
    lum = a.mean(axis=2, keepdims=True) / 255.0
    k = np.clip((lum - 0.35) / 0.5, 0, 1) ** 1.6                # sombre -> nuit, clair -> or
    tint = NIGHT * 1.15 * (1 - k) + GOLD * 0.85 * k
    out = a * 0.12 + tint * 0.88
    yy, xx = np.mgrid[0:1920, 0:1080]
    vig = 1 - 0.45 * np.clip(((xx - 540) / 700) ** 2 + ((yy - 960) / 1150) ** 2, 0, 1)
    out = out * vig[..., None] * 0.8
    Image.fromarray(out.clip(0, 255).astype(np.uint8)).save(f'assets/v2/bg-{n}.jpg', quality=88)
    print(n, im.size, '->', (W, H))
# logo rogné à son contenu (pour que la largeur affichée soit la vraie largeur du logo)
lg = Image.open('assets/logo.png').convert('RGBA')
bb = lg.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
lg.crop(bb).save('assets/v2/logo-trim.png'); print('logo', lg.size, '->', lg.crop(bb).size)
# tailles + point « visage » (pour la montée de caméra) -> src/photos.json
import json
cfg = json.load(open('flou-config.json'))
info = {}
for f in sorted(glob.glob('build/flou/*.jpg')):
    n = os.path.basename(f)[:-4]; w, h = Image.open(f).size
    faces = cfg['photos'][n]['visages']
    fx = sum(v['cx'] for v in faces) / len(faces) / w if faces else 0.5
    fy = min(v['cy'] for v in faces) / h if faces else 0.2
    info[n] = dict(w=w, h=h, face=[round(fx, 3), round(fy, 3)])
json.dump(info, open('src/photos.json', 'w'), indent=1)
print('src/photos.json', len(info))
