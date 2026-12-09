# Détecte les visages (mediapipe BlazeFace) sur sources/*.jpg, en plein cadre + par tuiles agrandies
# (petits visages), et écrit les points clés (yeux, nez, bouche, oreilles) dans scripts/faces-v2.json.
import sys, json, glob, os, numpy as np, mediapipe as mp
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
MODEL = sys.argv[1]
SRC = 'sources'
det = vision.FaceDetector.create_from_options(vision.FaceDetectorOptions(
    base_options=mpt.BaseOptions(model_asset_path=MODEL), min_detection_confidence=0.45))
from PIL import Image
def run(arr, ox, oy, s):
    r = det.detect(mp.Image(image_format=mp.ImageFormat.SRGB, data=np.ascontiguousarray(arr)))
    out = []
    for d in r.detections:
        b = d.bounding_box; h, w = arr.shape[:2]
        kp = [((k.x * w) / s + ox, (k.y * h) / s + oy) for k in d.keypoints]
        out.append(dict(box=[b.origin_x / s + ox, b.origin_y / s + oy, b.width / s, b.height / s], kp=kp, score=d.categories[0].score))
    return out
def iou(a, b):
    ax, ay, aw, ah = a; bx, by, bw, bh = b
    ix = max(0, min(ax + aw, bx + bw) - max(ax, bx)); iy = max(0, min(ay + ah, by + bh) - max(ay, by))
    return ix * iy / min(aw * ah, bw * bh)
res = {}
for f in sorted(glob.glob(f'{SRC}/*.jpg')):
    n = os.path.basename(f)[:-4]
    im = Image.open(f).convert('RGB'); W, H = im.size
    cands = run(np.array(im), 0, 0, 1)
    for s in (2,):
        tw, th = W // 2 + W // 6, H // 2 + H // 6
        for ox in (0, W - tw, (W - tw) // 2):
            for oy in (0, H - th, (H - th) // 2):
                crop = im.crop((ox, oy, ox + tw, oy + th)).resize((tw * s, th * s), Image.LANCZOS)
                cands += run(np.array(crop), ox, oy, s)
    cands.sort(key=lambda c: -c['score'])
    keep = []
    for c in cands:
        if all(iou(c['box'], k['box']) < 0.3 for k in keep): keep.append(c)
    res[n] = [{k: (np.round(v, 1).tolist() if k != 'score' else round(v, 2)) for k, v in c.items()} for c in keep]
    print(n, W, H, [(round(c['box'][0]), round(c['box'][1]), round(c['box'][2]), c['score']) for c in res[n]], flush=True)
json.dump(res, open('scripts/faces-v2.json', 'w'), indent=1)
os._exit(0)
