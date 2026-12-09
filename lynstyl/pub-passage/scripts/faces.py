import mediapipe as mp, json, sys
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
S="/tmp/claude-0/s/596493301175/scratchpad/m3"
det=vision.FaceDetector.create_from_options(vision.FaceDetectorOptions(base_options=mpt.BaseOptions(model_asset_path="/tmp/claude-0/s/596493301175/scratchpad/m2/models/blaze.tflite"),min_detection_confidence=0.3))
res={}
for i in range(1,11):
    n=f"photo-{i:02d}"
    im=mp.Image.create_from_file(f"{S}/src/{n}.jpg")
    r=det.detect(im)
    res[n]=[(d.bounding_box.origin_x,d.bounding_box.origin_y,d.bounding_box.width,d.bounding_box.height,round(d.categories[0].score,2)) for d in r.detections]
    print(n,im.width,im.height,res[n],flush=True)
json.dump(res,open(f"{S}/faces.json","w"))
import os; os._exit(0)
