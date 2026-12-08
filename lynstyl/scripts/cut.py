import sys, time
from rembg import new_session, remove
from PIL import Image
model=sys.argv[1]
s=new_session(model)
for n in sys.argv[3:]:
    t=time.time()
    im=Image.open(f"{sys.argv[2]}/{n}.jpg").convert("RGB")
    out=remove(im,session=s,alpha_matting=True,alpha_matting_foreground_threshold=240,alpha_matting_background_threshold=10,alpha_matting_erode_size=10)
    out.save(f"{sys.argv[2]}/{n}_cut_{model}.png"); print(n,im.size,time.time()-t)
