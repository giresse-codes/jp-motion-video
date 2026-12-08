import numpy as np, cv2
from PIL import Image
S="/tmp/claude-0/s/596493301175/scratchpad/m2"
names=["photo-bleu-bordeaux","photo-noir-ivoire","photo-couple-bleu","photo-ndop-1","photo-ndop-2"]
tiles=[]
for n in names:
    C=np.array(Image.open(f"{S}/cut/{n}_blur.jpg")).astype(np.float32)
    a=np.load(f"{S}/cut/{n}_alpha.npy")
    a=np.clip((a-0.08)/0.84,0,1)
    mask=(a>0.02).astype(np.uint8)*255
    mask=cv2.dilate(mask,np.ones((15,15),np.uint8))
    B=cv2.inpaint(C.astype(np.uint8),mask,7,cv2.INPAINT_TELEA).astype(np.float32)
    B=cv2.GaussianBlur(B,(0,0),8)
    am=np.maximum(a,0.05)[...,None]
    Fg=np.clip((C-(1-am)*B)/am,0,255)
    w=np.clip((1-a)*3,0,1)[...,None]
    rgb=C*(1-w)+Fg*w
    out=np.dstack([rgb,a*255]).clip(0,255).astype(np.uint8)
    Image.fromarray(out).save(f"{S}/cut/{n}_cut.png")
    wh=rgb*a[...,None]+255*(1-a[...,None])
    Image.fromarray(wh.clip(0,255).astype(np.uint8)).save(f"{S}/cut/{n}_blanc.jpg",quality=95)
    nv=rgb*a[...,None]+np.array([14,26,58])*(1-a[...,None])
    h=640; s=h/C.shape[0]
    tiles.append(cv2.resize(nv.astype(np.uint8),(int(C.shape[1]*s),h)))
    tiles.append(cv2.resize(wh.clip(0,255).astype(np.uint8),(int(C.shape[1]*s),h)))
o=np.concatenate(tiles,1)
Image.fromarray(o).save(f"{S}/cutprev.jpg",quality=88)
print(o.shape)
