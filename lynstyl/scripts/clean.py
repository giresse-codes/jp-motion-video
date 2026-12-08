import numpy as np, cv2
from PIL import Image
for n in ["fille1","fille2"]:
    rgba=np.array(Image.open(f"cut/{n}_cut_birefnet-portrait.png").convert("RGBA")).astype(np.float32)
    C=np.array(Image.open(f"cut/{n}.jpg").convert("RGB")).astype(np.float32)
    a=rgba[...,3]/255.
    # estimate local background by inpainting the subject region
    mask=(a>0.02).astype(np.uint8)*255
    mask=cv2.dilate(mask,np.ones((15,15),np.uint8))
    B=cv2.inpaint(C.astype(np.uint8),mask,9,cv2.INPAINT_TELEA).astype(np.float32)
    B=cv2.GaussianBlur(B,(0,0),8)
    # remove trapped bg in head region (braid loops): partial alpha + colour close to bg
    H,W=a.shape
    d=np.linalg.norm(C-B,axis=2)
    head=np.zeros_like(a,bool); head[:int(H*0.30)]=True
    hsv=cv2.cvtColor(C.astype(np.uint8),cv2.COLOR_RGB2HSV)
    sh=np.zeros_like(a,bool); sh[:int(H*0.42)]=True
    trapped=(head&(a<0.995)&(d<45))|(sh&(a<0.999)&(d<55)&(hsv[...,1]<40)&(hsv[...,2]>170))
    a[trapped]=0
    # choke alpha a bit, defringe ~1-2px
    a=np.clip((a-0.12)/0.88,0,1)
    a_er=cv2.erode(a,np.ones((3,3),np.uint8))
    edge=(a<0.999)
    a=np.where(edge,np.minimum(a,a_er*0.5+a*0.5),a)
    # colour decontamination
    am=np.maximum(a,0.05)[...,None]
    F=np.clip((C-(1-am)*B)/am,0,255)
    w=np.clip((1-a)*3,0,1)[...,None]   # only edge pixels
    out=C*(1-w)+F*w
    o=np.dstack([out,a*255]).clip(0,255).astype(np.uint8)
    Image.fromarray(o).save(f"cut/{n}_cut_clean.png")
    print(n,"trapped px",trapped.sum())
