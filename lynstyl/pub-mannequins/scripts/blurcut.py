import sys, json, numpy as np, cv2
from PIL import Image
S="/tmp/claude-0/s/596493301175/scratchpad/m2"
n=sys.argv[1]
faces=json.load(open(f"{S}/faces.json"))[n]
im=np.array(Image.open(f"{S}/src/{n}.jpg").convert("RGB")).astype(np.float32)
H,W=im.shape[:2]
m=np.zeros((H,W),np.float32)
for x,y,w,h,_ in faces:
    cx=x+w/2; cy=y+h*0.42
    cv2.ellipse(m,(int(cx),int(cy)),(int(w*0.78),int(h*1.0)),0,0,360,1,-1)
m=cv2.GaussianBlur(m,(0,0),10); m=np.clip(m*1.4,0,1)
# strong anonymisation: pixelate + heavy blur
small=cv2.resize(im,(W//28,H//28),interpolation=cv2.INTER_AREA)
pix=cv2.resize(small,(W,H),interpolation=cv2.INTER_LINEAR)
pix=cv2.GaussianBlur(pix,(0,0),14)
out=im*(1-m[...,None])+pix*m[...,None]
Image.fromarray(out.clip(0,255).astype(np.uint8)).save(f"{S}/cut/{n}_blur.jpg",quality=95)
if len(sys.argv)>2:
    from rembg import new_session, remove
    s=new_session(sys.argv[2])
    cutim=remove(Image.open(f"{S}/src/{n}.jpg").convert("RGB"),session=s,only_mask=True,post_process_mask=False)
    a=np.array(cutim).astype(np.float32)/255
    np.save(f"{S}/cut/{n}_alpha.npy",a)
print(n,"ok")
