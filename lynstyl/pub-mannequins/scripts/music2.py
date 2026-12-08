import numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt

S = "/tmp/claude-0/s/596493301175/scratchpad/m2"
sr = 48000
DUR = 49.5
DROP = 15.60
N = int(DUR * sr)
rng = np.random.default_rng(11)
L = np.zeros(N); R = np.zeros(N)


def mtof(m): return 440 * 2 ** ((m - 69) / 12)


def add(sig, t0, pan=0.0, g=1.0):
    i = int(t0 * sr)
    if i >= N: return
    if i < 0:
        sig = sig[-i:]; i = 0
    j = min(N, i + len(sig))
    s = sig[:j - i] * g
    L[i:j] += s * np.cos((pan + 1) * np.pi / 4)
    R[i:j] += s * np.sin((pan + 1) * np.pi / 4)


def lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=sr, output='sos'), x)
def hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=sr, output='sos'), x)
def bp(x, a, b, o=2): return sosfilt(butter(o, [a, b], 'band', fs=sr, output='sos'), x)


def kick():
    n = int(0.45 * sr); t = np.arange(n) / sr
    f = 48 + 110 * np.exp(-t * 28)
    s = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-t * 7)
    s += rng.normal(0, 1, n) * np.exp(-t * 300) * 0.25
    return np.tanh(s * 1.6) * 0.9


def clap():
    n = int(0.35 * sr); t = np.arange(n) / sr
    x = rng.normal(0, 1, n)
    env = np.zeros(n)
    for d in (0, 0.011, 0.022):
        env += np.exp(-np.maximum(t - d, 0) * 60) * (t >= d)
    env += np.exp(-t * 14) * 0.4
    return bp(x, 900, 5000) * env * 0.45


def hat(open_=False):
    n = int((0.25 if open_ else 0.06) * sr); t = np.arange(n) / sr
    x = hp(rng.normal(0, 1, n), 7000)
    return x * np.exp(-t * (14 if open_ else 70)) * (0.22 if open_ else 0.18)


def bass(m, d):
    n = int(d * sr); t = np.arange(n) / sr; f = mtof(m)
    s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t * 6)
    env = np.minimum(1, t / 0.005) * np.exp(-t * 2.2) * (1 - np.clip((t - (d - 0.03)) / 0.03, 0, 1))
    return np.tanh(s * 1.4) * env * 0.5


def stab(ms, d=0.28, cut=2600):
    n = int(d * sr); t = np.arange(n) / sr; s = np.zeros(n)
    for m in ms:
        f = mtof(m)
        for det in (-0.06, 0.06):
            ph = 2 * np.pi * f * (1 + det / 100 * 6) * t
            s += sum(np.sin(k * ph) / k for k in range(1, 14) if f * k < 12000)
    s = lp(s, cut) * np.exp(-t * 9) * np.minimum(1, t / 0.004)
    return s * 0.05 / len(ms)


def pad(ms, d, att=1.5, rel=1.5, g=0.05):
    n = int((d + rel) * sr); t = np.arange(n) / sr; s = np.zeros(n)
    for m in ms:
        f = mtof(m)
        for det in (-0.1, -0.03, 0.04, 0.11):
            ph = 2 * np.pi * np.cumsum(f * (1 + det / 100 * 5) * (1 + 0.002 * np.sin(2 * np.pi * 0.3 * t))) / sr
            s += sum(np.sin(k * ph) / k for k in range(1, 9) if f * k < 8000)
    s = lp(s, 1400)
    env = np.minimum(1, t / att) * np.where(t < d, 1, np.exp(-(t - d) / (rel / 3)))
    return s * env * g / len(ms)


def bell(m, d=1.6, g=0.12):
    n = int(d * sr); t = np.arange(n) / sr; f = mtof(m); s = np.zeros(n)
    for k, a in ((1, 1), (2.76, 0.5), (5.4, 0.25), (8.9, 0.12)):
        s += np.sin(2 * np.pi * f * k * t) * a * np.exp(-t * (2.5 + k))
    return s * g * np.minimum(1, t / 0.002)


chords = [[57, 60, 64, 67], [53, 57, 60, 64], [48, 52, 55, 59], [55, 59, 62, 64]]  # Am7 Fmaj7 Cmaj7 G6
roots = [45, 41, 36, 43]
beat = 0.5
bar = 4 * beat

# ---- intro: soft pad only (the "nappe")
t = 0.0
k = 0
while t < DROP - 0.1:
    d = min(4 * beat * 2, DROP - t)
    add(pad([c + 12 for c in chords[k % 4]][:3], d, att=2.0, rel=1.2, g=0.045), t, (k % 2) * 0.4 - 0.2)
    t += 4 * beat * 2; k += 1
# riser into the drop
n = int(1.6 * sr); tt = np.arange(n) / sr
x = rng.normal(0, 1, n); out = np.zeros(n)
for i in range(0, n, 1024):
    fc = 400 * (12000 / 400) ** (i / n)
    out[i:i + 1024] = bp(x[i:i + 1024 + 0], fc * 0.7, min(fc * 1.4, 22000))[:len(out[i:i + 1024])]
add(out * (tt / 1.6) ** 2 * 0.25, DROP - 1.6)

# ---- beat from the drop
bi = 0
t = DROP
END_BEAT = 48.95
while t < END_BEAT - 0.01:
    ch = chords[bi % 4]; rt = roots[bi % 4]
    light = 36.6 <= t < 39.4  # comic break: lighter
    for b in range(4):
        tb = t + b * beat
        if tb >= END_BEAT: break
        add(kick(), tb, 0, 0.55 if light else 1.0)
        if b in (1, 3): add(clap(), tb, 0.05, 0.6 if light else 1)
        for s16 in range(4):
            th = tb + s16 * beat / 4
            v = (1.0, 0.45, 0.7, 0.45)[s16]
            add(hat(open_=(s16 == 2 and b % 2 == 1)), th, 0.35 if s16 % 2 else -0.25, v)
        # bass: syncopated
        for off, mm, dd in ((0.0, rt, 0.22), (0.375, rt + 12, 0.1)):
            if not light:
                add(bass(mm, dd), tb + off * beat * 2 / 1.5 if off else tb, 0, 1.0)
        # stabs on offbeats
        if b in (0, 2) and not light:
            add(stab(ch, cut=2200 + 800 * (bi % 2)), tb + beat * 0.5, -0.3 if b == 0 else 0.3, 1.0)
    # sparkle arp every other bar
    if bi % 2 == 1:
        for i, m in enumerate([ch[0] + 24, ch[2] + 24, ch[1] + 24, ch[3] + 24]):
            add(bell(m, 0.8, 0.05), t + 2 * beat + i * beat / 2, 0.5 - i * 0.3)
    # pad underneath
    add(pad(ch[:3], bar, att=0.4, rel=0.6, g=0.03), t)
    t += bar; bi += 1
# final hit + ring
add(kick(), END_BEAT, 0, 1)
add(pad([57, 64, 69, 72], 0.4, att=0.01, rel=1.5, g=0.06), END_BEAT)
add(bell(81, 2.0, 0.08), END_BEAT)

mix = np.stack([L, R], 1)
# small room reverb
irn = int(1.2 * sr); ti = np.arange(irn) / sr
for c in range(2):
    ir = rng.normal(0, 1, irn) * np.exp(-ti / 0.25)
    ir = lp(ir, 6000); ir /= np.sqrt((ir ** 2).sum())
    mix[:, c] = mix[:, c] * 0.85 + fftconvolve(mix[:, c], ir)[:N] * 0.22
mix = np.tanh(mix / np.abs(mix).max() * 1.3) / np.tanh(1.3)
mix *= 0.9
sf.write(f"{S}/music2.wav", mix.astype(np.float32), sr)

# ---------------- SFX bank
def save(name, x):
    x = x / max(1e-6, np.abs(x).max()) * 0.9
    sf.write(f"{S}/sfx_{name}.wav", x.astype(np.float32), sr)


def whoosh(d=0.5, f0=250, f1=3000):
    n = int(d * sr); x = rng.normal(0, 1, n); o = np.zeros(n)
    for i in range(0, n, 512):
        fc = f0 * (f1 / f0) ** (i / n)
        o[i:i + 512] = bp(x[i:i + 512], fc * 0.6, min(fc * 1.6, 22000))[:len(o[i:i + 512])]
    return o * np.sin(np.pi * np.linspace(0, 1, n)) ** 2


save("whoosh", whoosh())
# paper tear: crackly band noise with random grains
n = int(0.6 * sr); tt = np.arange(n) / sr
grains = (rng.random(n) < 0.02).astype(float) * rng.normal(0, 1, n)
x = bp(rng.normal(0, 1, n) * 0.4 + grains * 3, 1500, 7000) * np.exp(-tt * 3) * np.minimum(1, tt / 0.02)
save("tear", x)
# gold tick
n = int(0.08 * sr); tt = np.arange(n) / sr
save("tick", (np.sin(2 * np.pi * 3800 * tt) + 0.5 * np.sin(2 * np.pi * 6100 * tt)) * np.exp(-tt * 90))
# impact: sub boom + noise
n = int(2.0 * sr); tt = np.arange(n) / sr
f = 35 + 60 * np.exp(-tt * 9)
x = np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-tt * 2.2) + lp(rng.normal(0, 1, n), 900) * np.exp(-tt * 6) * 0.5
save("impact", np.tanh(x * 1.5))
# shimmer
n = int(1.2 * sr); tt = np.arange(n) / sr; x = np.zeros(n)
for i, fr in enumerate([2093, 2637, 3136, 3951, 4699, 5274, 6272]):
    x += np.sin(2 * np.pi * fr * tt) * np.exp(-tt * 3.5) * (tt > i * 0.045)
save("shimmer", x)
# camera click
n = int(0.25 * sr); tt = np.arange(n) / sr
x = hp(rng.normal(0, 1, n), 2000) * (np.exp(-tt * 300) + np.exp(-np.maximum(tt - 0.09, 0) * 250) * (tt > 0.09) * 0.8)
save("click", x)
# chime
n = int(1.5 * sr); tt = np.arange(n) / sr; x = np.zeros(n)
for fr, a in ((1568, 1), (2349, 0.6), (3136, 0.4), (4186, 0.2)):
    x += np.sin(2 * np.pi * fr * tt) * a * np.exp(-tt * 4)
save("chime", x)
# curtain swish (velvet): low whoosh
save("curtain", lp(whoosh(0.9, 120, 1200), 2500))
print("ok")
