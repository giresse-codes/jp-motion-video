import sys, json, numpy as np, cv2
from PIL import Image
S="/tmp/claude-0/s/596493301175/scratchpad/m3"
n=sys.argv[1]; model=sys.argv[2]
faces=[f for f in json.load(open(f"{S}/faces.json"))[n] if not (n=="photo-06" and f[1]>300)]
src=Image.open(f"{S}/src/{n}.jpg").convert("RGB")
im=np.array(src).astype(np.float32); H,W=im.shape[:2]
if n!="photo-10":
    m=np.zeros((H,W),np.float32)
    for x,y,w,h,_ in faces:
        cv2.ellipse(m,(int(x+w/2),int(y+h*0.42)),(int(w*0.78),int(h*1.0)),0,0,360,1,-1)
    m=np.clip(cv2.GaussianBlur(m,(0,0),10)*1.4,0,1)
    small=cv2.resize(im,(max(1,W//26),max(1,H//26)),interpolation=cv2.INTER_AREA)
    pix=cv2.GaussianBlur(cv2.resize(small,(W,H),interpolation=cv2.INTER_LINEAR),(0,0),13)
    im=im*(1-m[...,None])+pix*m[...,None]
Image.fromarray(im.clip(0,255).astype(np.uint8)).save(f"{S}/cut/{n}.jpg",quality=95)
from rembg import new_session, remove
a=np.array(remove(src,session=new_session(model),only_mask=True)).astype(np.float32)/255
np.save(f"{S}/cut/{n}_alpha.npy",a)
print(n,"ok",len(faces),"faces blurred" if n!="photo-10" else "NO blur")
