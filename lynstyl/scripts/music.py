import numpy as np, soundfile as sf, json
from scipy.signal import fftconvolve, butter, sosfilt
sr=48000; DUR=30.4
rng=np.random.default_rng(7)
N=int(DUR*sr); L=np.zeros(N); R=np.zeros(N)
def mtof(m): return 440*2**((m-69)/12)
def add(sig,t0,pan=0.0,g=1.0):
    i=int(t0*sr); j=min(N,i+len(sig))
    if j<=i: return
    s=sig[:j-i]*g
    L[i:j]+=s*np.cos((pan+1)*np.pi/4); R[i:j]+=s*np.sin((pan+1)*np.pi/4)
def piano(m,dur=3.0,vel=0.5):
    n=int(dur*sr); t=np.arange(n)/sr; f=mtof(m); s=np.zeros(n)
    for k in range(1,9):
        fk=f*k*np.sqrt(1+0.0004*k*k)
        if fk>16000: break
        s+=np.sin(2*np.pi*fk*t+rng.random())*(1/k**1.6)*np.exp(-t*(0.9+0.55*k)*(f/260)**0.3)
    s*=np.minimum(1,t/0.004)
    s+=rng.normal(0,1,n)*np.exp(-t*90)*0.02
    return s*vel*0.35
def strings(ms,dur,vel=0.3,att=1.2,rel=1.5):
    n=int((dur+rel)*sr); t=np.arange(n)/sr; s=np.zeros(n)
    for m in ms:
        f=mtof(m)
        for d in (-0.08,-0.03,0.03,0.08):
            ph=2*np.pi*np.cumsum(f*(1+d/100*7)*(1+0.003*np.sin(2*np.pi*5.2*t+rng.random()*6)))/sr
            saw=np.zeros(n)
            for k in range(1,12):
                if f*k>9000: break
                saw+=np.sin(k*ph)/k
            s+=saw
    sos=butter(2,2200,'low',fs=sr,output='sos'); s=sosfilt(sos,s)
    env=np.minimum(1,t/att)*np.where(t<dur,1,np.exp(-(t-dur)/(rel/3)))
    return s*env*vel*0.05/len(ms)
bpm=72; beat=60/bpm
# D major: Bm G D A | Bm G D A | G A Bm ... end on D
prog=[(47,[59,62,66]),(43,[55,59,62]),(50,[57,62,66]),(45,[57,61,64]),
      (47,[59,62,66]),(43,[55,59,62]),(50,[57,62,66]),(45,[57,61,64]),
      (43,[55,59,62]),(45,[57,61,64]),(50,[57,62,66,69])]
T0=3.60  # music proper enters at "Les fêtes"
bar=4*beat
# intro: soft single held string + 2 piano notes during hook, then silence at the cut
add(strings([62,66],2.0,vel=0.18,att=0.8,rel=0.4),0.0)
add(piano(74,2.0,0.25),0.15,0.2); add(piano(78,1.8,0.2),0.95,-0.2)
for bi,(bass,ch) in enumerate(prog):
    t=T0+bi*bar
    if t>DUR: break
    last = bi==len(prog)-1
    endcard = t>=20.0
    sv=0.35 if not endcard else 0.55
    dur=bar if not last else DUR-t
    add(strings([bass-12+12]+ch,dur,vel=sv,att=1.0 if bi else 1.6,rel=2.0),t)
    if endcard: add(strings([c+12 for c in ch],dur,vel=0.28,att=1.4,rel=2.0),t,0.3)
    add(piano(bass-12,4.0,0.45),t,-0.3)
    arp=ch+[ch[1]+12,ch[2]+12,ch[1]+12]
    steps=8 if not last else 4
    for k in range(steps):
        add(piano(arp[k%len(arp)]+12,2.5,0.32 if not endcard else 0.38),t+k*beat/2,(k%3-1)*0.4)
    if last:
        for m in [62+12,66+12,69+12,74+12]: add(piano(m,5,0.25),t+0.02,0.1)
# reverb
ir_n=int(2.6*sr); tt=np.arange(ir_n)/sr
irL=rng.normal(0,1,ir_n)*np.exp(-tt/0.55); irR=rng.normal(0,1,ir_n)*np.exp(-tt/0.55)
sos=butter(1,5000,'low',fs=sr,output='sos'); irL=sosfilt(sos,irL); irR=sosfilt(sos,irR)
irL/=np.sqrt((irL**2).sum()); irR/=np.sqrt((irR**2).sum())
wl=fftconvolve(L,irL)[:N]; wr=fftconvolve(R,irR)[:N]
L2=L*0.75+wl*0.45; R2=R*0.75+wr*0.45
mus=np.stack([L2,R2],1)
# silence for the hook gap: from cut (2.05) until T0 just a hard mute with tiny fades
t=np.arange(N)/sr
g=np.ones(N)
cut=2.03
g[(t>=cut)&(t<T0-0.05)]=0
f=int(0.03*sr); i=int(cut*sr); g[i-f:i]=np.linspace(1,0,f)
mus*=g[:,None]
mus[-int(1.2*sr):]*=np.linspace(1,0,int(1.2*sr))[:,None]**1.5
mus/=np.abs(mus).max()*1.12
sf.write("music.wav",mus.astype(np.float32),sr)

# SFX
def whoosh(d=0.55,f0=300,f1=2500,g=0.5):
    n=int(d*sr); x=rng.normal(0,1,n); out=np.zeros(n); 
    env=np.sin(np.pi*np.linspace(0,1,n))**2
    # moving bandpass via chunks
    ch=512
    for i in range(0,n,ch):
        fc=f0*(f1/f0)**(i/n)
        sos=butter(2,[fc*0.6,min(fc*1.6,20000)],'band',fs=sr,output='sos')
        out[i:i+ch]=sosfilt(sos,x[i:i+ch+0])[:len(out[i:i+ch])]
    return out*env*g
def shimmer(d=1.2,g=0.25):
    n=int(d*sr); t=np.arange(n)/sr; s=np.zeros(n)
    for k,f in enumerate([2093,2637,3136,3951,4186,5274]):
        s+=np.sin(2*np.pi*f*t)*np.exp(-t*3)*np.minimum(1,np.maximum(0,(t-k*0.06))/0.01)
    return s*g/6
json.dump({"ok":1},open("music.json","w"))
sf.write("whoosh.wav",whoosh().astype(np.float32),sr)
sf.write("whoosh_soft.wav",whoosh(0.45,500,4000,0.3).astype(np.float32),sr)
sf.write("shimmer.wav",shimmer().astype(np.float32),sr)
sf.write("impact.wav",(np.sin(2*np.pi*55*np.arange(int(0.8*sr))/sr)*np.exp(-np.arange(int(0.8*sr))/sr*5)*0.5).astype(np.float32),sr)
print("done")
