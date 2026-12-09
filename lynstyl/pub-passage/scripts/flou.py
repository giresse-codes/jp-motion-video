"""Flou des visages, réglable photo par photo dans flou-config.json.

  python3 scripts/flou.py init     # crée flou-config.json depuis la détection (scripts/faces-v2.json)
  python3 scripts/flou.py apply    # applique le flou : sources/*.jpg -> build/flou/*.jpg
  python3 scripts/flou.py check    # gros plans de chaque visage flouté -> out/v2/flou/

Chaque visage = une ellipse (cx, cy, rx, ry en pixels de la photo source, angle en degrés),
du front au menton : le bord bas de l'ellipse est au menton et ne doit pas toucher le cou.
"""
import sys, json, math, os, glob
import numpy as np, cv2
from PIL import Image

CFG = 'flou-config.json'
SRC = 'sources'
OUT = 'build/flou'

def ellipse_from_kp(kp):
    (rex, rey), (lex, ley), (nx, ny), (mx, my), (r_ear_x, r_ear_y), (l_ear_x, l_ear_y) = kp
    ex, ey = (rex + lex) / 2, (rey + ley) / 2
    eye_d = math.hypot(lex - rex, ley - rey)
    ear_d = math.hypot(l_ear_x - r_ear_x, l_ear_y - r_ear_y)
    ang = math.degrees(math.atan2(ley - rey, lex - rex))
    ux, uy = mx - ex, my - ey  # axe yeux -> bouche
    d = math.hypot(ux, uy); ux, uy = ux / d, uy / d
    top = (ex - 1.25 * d * ux, ey - 1.25 * d * uy)      # front
    chin = (mx + 0.9 * d * ux, my + 0.9 * d * uy)        # menton
    cx, cy = (top[0] + chin[0]) / 2, (top[1] + chin[1]) / 2
    ry = math.hypot(chin[0] - top[0], chin[1] - top[1]) / 2
    rx = max(0.9 * eye_d, 0.45 * ear_d)
    return dict(cx=round(cx, 1), cy=round(cy, 1), rx=round(rx, 1), ry=round(ry, 1), angle=round(ang, 1))

# faux positifs écartés (bouquet, mains, motifs) et visages ajoutés à la main (petits visages manqués)
REJECT = {'photo-01': [1], 'photo-06': [0, 1], 'inspi-03': [1, 2, 3, 4], 'inspi-06': [0, 1], 'inspi-02': [0, 1, 2], 'inspi-04': [1], 'photo-09': [0]}
MANUAL = {
    'inspi-02': [  # les 5 visages du cortège
        dict(cx=201, cy=172, rx=33, ry=29, angle=0), dict(cx=302, cy=91, rx=31, ry=27, angle=0),
        dict(cx=480, cy=91, rx=31, ry=25, angle=0), dict(cx=364, cy=210, rx=35, ry=36, angle=0),
        dict(cx=527, cy=180, rx=34, ry=31, angle=0)],
    'inspi-05': [dict(cx=215, cy=226, rx=28, ry=41, angle=0)],
    # têtes tournées / penchées : ellipses recalées à la main
    'inspi-04': [dict(cx=210, cy=182, rx=38, ry=40, angle=0)],
    'inspi-06': [dict(cx=330, cy=214, rx=44, ry=44, angle=0)],
    'photo-06': [dict(cx=320, cy=160, rx=60, ry=68, angle=0)],
    'photo-09': [dict(cx=446, cy=343, rx=66, ry=102, angle=0)],
}
NO_BLUR = ['photo-05', 'photo-10']

def init():
    det = json.load(open('scripts/faces-v2.json'))
    photos = {}
    for n in sorted(det):
        faces = [dict(ellipse_from_kp(f['kp']), source='auto') for i, f in enumerate(det[n]) if i not in REJECT.get(n, [])]
        faces += [dict(f, source='manuel') for f in MANUAL.get(n, [])]
        photos[n] = dict(flouter=n not in NO_BLUR, visages=faces)
    cfg = {
        '_aide': [
            'Un bloc par photo. flouter=false : aucun flou (photo-05 et photo-10).',
            'visages : ellipses en pixels de la photo source (sources/<nom>.jpg). cx, cy = centre ; rx = demi-largeur ;',
            'ry = demi-hauteur (front -> menton) ; angle en degrés (tête penchée).',
            'Pour resserrer : baisser ry et remonter cy du même écart (le bas de l ellipse = cy + ry = menton).',
            'methode : gauss (flou gaussien) ou pixel (pixelisation fine). force : sigma (gauss) ou taille des blocs (pixel), en fraction de ry.',
            'feather : adoucissement du bord en px, vers l INTÉRIEUR de l ellipse (rien ne déborde sur le cou).',
            'Après modification : python3 scripts/flou.py apply && python3 scripts/prep_v2.py, puis relancer le rendu.'],
        'defaut': dict(methode='gauss', force=0.32, feather=8),
        'photos': photos,
    }
    json.dump(cfg, open(CFG, 'w'), indent=1, ensure_ascii=False)
    print('écrit', CFG)

def mask_for(shape, faces, feather):
    H, W = shape[:2]
    m = np.zeros((H, W), np.float32)
    for f in faces:
        cv2.ellipse(m, (int(round(f['cx'])), int(round(f['cy']))), (int(round(f['rx'])), int(round(f['ry']))),
                    f.get('angle', 0), 0, 360, 1.0, -1, lineType=cv2.LINE_AA)
    if feather > 0:  # adoucissement vers l'intérieur : la valeur au bord de l'ellipse reste 0
        m = cv2.GaussianBlur(m, (0, 0), feather / 2.0)
        m = np.clip((m - 0.5) * 2.0, 0, 1)
    return m

def blur_face(im, f, methode, force):
    out = im.copy()
    ry = f['ry']
    if methode == 'pixel':
        b = max(2, int(round(ry * force)))
        H, W = im.shape[:2]
        x0, y0 = max(0, int(f['cx'] - 2 * f['rx'])), max(0, int(f['cy'] - 2 * ry))
        x1, y1 = min(W, int(f['cx'] + 2 * f['rx'])), min(H, int(f['cy'] + 2 * ry))
        reg = im[y0:y1, x0:x1]
        small = cv2.resize(reg, (max(1, (x1 - x0) // b), max(1, (y1 - y0) // b)), interpolation=cv2.INTER_AREA)
        out[y0:y1, x0:x1] = cv2.resize(small, (x1 - x0, y1 - y0), interpolation=cv2.INTER_NEAREST)
    else:
        out = cv2.GaussianBlur(im, (0, 0), max(1.0, ry * force))
    return out

def apply():
    cfg = json.load(open(CFG)); dflt = cfg['defaut']
    os.makedirs(OUT, exist_ok=True)
    for n, p in cfg['photos'].items():
        im = np.array(Image.open(f'{SRC}/{n}.jpg').convert('RGB')).astype(np.float32)
        if p.get('flouter', True) and p['visages']:
            methode = p.get('methode', dflt['methode']); force = p.get('force', dflt['force']); feather = p.get('feather', dflt['feather'])
            res = im.copy()
            for f in p['visages']:
                m = mask_for(im.shape, [f], feather)[..., None]
                res = res * (1 - m) + blur_face(im, f, methode, force) * m
            im = res
        Image.fromarray(im.clip(0, 255).astype(np.uint8)).save(f'{OUT}/{n}.jpg', quality=97)
        print(n, 'flou' if p.get('flouter', True) else 'NET', len(p['visages']), 'visage(s)')

def check():
    cfg = json.load(open(CFG))
    os.makedirs('out/v2/flou', exist_ok=True)
    tiles = []
    for n, p in cfg['photos'].items():
        if not p.get('flouter', True):
            continue
        im = Image.open(f'{OUT}/{n}.jpg').convert('RGB')
        for k, f in enumerate(p['visages']):
            s = max(f['rx'], f['ry'])
            box = (int(f['cx'] - 2.2 * s), int(f['cy'] - 1.8 * s), int(f['cx'] + 2.2 * s), int(f['cy'] + 2.6 * s))
            c = im.crop(box).resize((440, int(440 * (box[3] - box[1]) / (box[2] - box[0]))), Image.LANCZOS)
            c.save(f'out/v2/flou/{n}-visage{k + 1}.jpg', quality=90)
            tiles.append((f'{n} #{k + 1}', c))
    from PIL import ImageDraw
    cols = 6; th = max(t[1].height for t in tiles) + 26
    sheet = Image.new('RGB', (cols * 440, ((len(tiles) + cols - 1) // cols) * th), (20, 20, 20))
    for i, (lab, c) in enumerate(tiles):
        x, y = (i % cols) * 440, (i // cols) * th
        sheet.paste(c, (x, y)); ImageDraw.Draw(sheet).text((x + 6, y + c.height + 6), lab, fill=(255, 220, 120))
    sheet.save('out/v2/flou/_planche-gros-plans.jpg', quality=88)
    print(len(tiles), 'gros plans')

{'init': init, 'apply': apply, 'check': check}[sys.argv[1]]()
