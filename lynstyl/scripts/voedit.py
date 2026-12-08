import numpy as np, soundfile as sf, json
x,sr=sf.read("vo48.wav",dtype="float32")
runs=[(1.66,1.99),(3.06,3.91),(4.70,5.05),(6.18,7.07),(7.91,8.19),(10.74,11.26),(11.77,12.11),(12.63,12.90),(13.33,14.03),(14.81,15.19),(16.16,17.21),(17.94,18.28),(18.85,19.41),(21.08,21.36),(22.26,23.20),(24.68,25.44),(26.05,26.39),(28.98,29.60),(30.60,31.34),(33.04,33.36),(33.92,34.21),(34.76,35.07),(35.62,35.87)]
PRE=0.55
def target(a,b):
    d=b-a
    if a==1.66: return d
    if a==24.68: return 0.42
    if d>=0.5: return 0.30
    return min(d,0.20)
# build segments of kept audio: remove middle part of each run
keep=[];pos=0.0;cuts=[]
for a,b in runs:
    d=b-a; t=target(a,b); rem=d-t
    if rem<=0.005: continue
    m=a+t/2
    keep.append((pos,m)); cuts.append((m,m+rem)); pos=m+rem
keep.append((pos,len(x)/sr))
out=[np.zeros(int(PRE*sr),np.float32)]
fade=int(0.01*sr)
for a,b in keep:
    seg=x[int(a*sr):int(b*sr)].copy()
    seg[:fade]*=np.linspace(0,1,fade); seg[-fade:]*=np.linspace(1,0,fade)
    out.append(seg)
y=np.concatenate(out)
# trim trailing silence after last word (35.87 orig) keep 0.1
def mapt(t):
    s=PRE
    for a,b in keep:
        if t<a: return s  # in cut
        if t<=b: return s+(t-a)
        s+=b-a
    return s
end=mapt(35.62)+0.30
y=y[:int(end*sr)]
sf.write("vo_edit.wav",y,sr)
print("new VO length",len(y)/sr)
words=[l for l in open("words.txt").read().split()]
wt=[]
for w in words:
    tok,tt=w.rsplit("@",1); a,b=map(float,tt.split("-"))
    wt.append((tok,round(mapt(a),3),round(mapt(b),3)))
json.dump(wt,open("words.json","w"),ensure_ascii=False)
for w in wt: print(w)
