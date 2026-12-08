import mediapipe as mp, json
from mediapipe.tasks import python as mpt
from mediapipe.tasks.python import vision
S="/tmp/claude-0/s/596493301175/scratchpad/m2"
det=vision.FaceDetector.create_from_options(vision.FaceDetectorOptions(base_options=mpt.BaseOptions(model_asset_path=f"{S}/models/blaze.tflite"),min_detection_confidence=0.3))
res={}
for n in ["photo-bleu-bordeaux","photo-noir-ivoire","photo-couple-bleu","photo-ndop-1","photo-ndop-2"]:
    im=mp.Image.create_from_file(f"{S}/src/{n}.jpg")
    r=det.detect(im)
    res[n]=[(d.bounding_box.origin_x,d.bounding_box.origin_y,d.bounding_box.width,d.bounding_box.height,round(d.categories[0].score,2)) for d in r.detections]
    print(n,im.width,im.height,res[n])
json.dump(res,open(f"{S}/faces.json","w"))
