#!/usr/bin/env python3
"""Bandes-son de JP 24 (deux versions) à partir de sons/banque/ et de la voix.
Usage : python3 scripts/jp24-sons.py  ->  out/decembre/jp-24-musique.wav et jp-24-tendance.wav
La version tendance prend decembre/videos/jp-24/son-tendance.mp3 (non versionné, droits) ; sans lui : voix et effets seuls.
Repères : src/decembre/config.ts (JP24.t). Niveau final : -14 LUFS."""
import os, re, subprocess
import numpy as np

SR, DUREE = 48000, 28.8
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = f'{R}/sons/banque/'
OUPAS, NUIT, VOIX = 5.98, 6.77, 0.3
SILENCE = 6.31  # fin de « pas » : silence total jusqu'à NUIT (un demi-temps)

def lire(p, a=0.0, d=None):
    cmd = ['ffmpeg', '-v', 'error', '-ss', str(a), '-i', p] + (['-t', str(d)] if d else []) + ['-ac', '2', '-ar', str(SR), '-f', 'f32le', '-']
    return np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).reshape(-1, 2).astype(np.float64)

def poser(piste, x, t, g=1.0, fin=None):
    i = round(t * SR)
    if i < 0: x, i = x[-i:], 0
    n = min(len(x), len(piste) - i, round(fin * SR) - i if fin else 10**9)
    if n <= 0: return
    y = x[:n] * g
    f = min(n, 240)
    y[-f:] *= np.linspace(1, 0, f)[:, None]
    piste[i:i + n] += y

N = round(DUREE * SR)
voix = np.zeros((N, 2)); v = lire(f'{R}/decembre/videos/jp-24/voix.mp3')
poser(voix, v / np.abs(v).max() * 0.8, VOIX)

# (instant du son, effet, niveau, avance : temps avant l'attaque dans le fichier, coupure)
EFFETS = [
    (0.0, 'impact-grave-1', .75, 0, 1.6),
    (1.36, 'erreur', 5, .62, OUPAS), (2.42, 'erreur', 5, .62, OUPAS), (4.30, 'erreur', 5, .62, OUPAS),
    (3.0, 'impact', .55, .38, OUPAS), (4.8, 'impact-grave-2', .4, 0, OUPAS),
    (NUIT, 'whoosh-rapide', .5, .5, None), (NUIT, 'impact', .8, .38, None), (NUIT + .08, 'etincelle', .5, 0, None), (NUIT + .1, 'carillon', 1.2, .41, None),
    (7.62, 'touche', .5, 0, None), (7.82, 'touche', .5, 0, None), (8.02, 'touche', .6, 0, None), (8.48, 'notification', .7, 0, None), (9.37, 'touche', .8, 0, None),
    (10.35, 'whoosh-rapide', .55, .5, None), (11.0, 'clic', .9, 0, None), (11.2, 'scintillement', .4, 0, None), (12.07, 'swoosh-texte', .5, .34, None),
    (13.95, 'carillon', 1.3, .41, None), (14.0, 'etincelle', .35, 0, None),
    (15.24, 'whoosh-lent', .5, .45, 17.4),
    (16.86, 'pop', .6, 0, None), (17.0, 'pop', .6, 0, None), (17.68, 'swoosh-texte', .4, .34, None), (18.44, 'swoosh-texte', .4, .34, None),
    (19.62, 'impact', .8, .38, None), (19.66, 'carillon', 1.4, .41, None),
    (22.07, 'pop', .7, 0, None), (22.65, 'whoosh-rapide', .4, .5, None),
    (23.59, 'touche', .7, 0, None), (24.88, 'touche', .7, 0, None), (25.86, 'touche', .7, 0, None), (26.65, 'touche', .7, 0, None),
    (27.35, 'carillon', 1.6, .41, None), (27.35, 'etincelle', .4, 0, None),
]
fx = np.zeros((N, 2)); fxt = np.zeros((N, 2)); cache = {}
def eff(n): return cache.setdefault(n, lire(f'{B}effets/{n}.mp3'))
# sur le son tendance, on ne garde que les effets des temps forts
FORTS = {'impact-grave-1', 'impact-grave-2', 'impact', 'erreur', 'notification', 'clic', 'touche'}
for t, n, g, av, fin in EFFETS:
    poser(fx, eff(n)[round(av * SR):], t, g, fin)
    if n in FORTS: poser(fxt, eff(n)[round(av * SR):], t, g, fin)
# chaque notification qui atterrit : de plus en plus serré jusqu'à la coupe
for i in range(27):
    t = -1.5 + 6.85 * (1 - (1 - i / 26) ** 1.55) + .3
    if t > .05: poser(fx, eff('ping' if i % 3 else 'notification'), t, .3 + .006 * i, OUPAS)
for i in range(2, 30):
    poser(fx, eff('pop'), 3.05 + 2.7 * (i / 29) ** .75 + .3, .32, OUPAS)
# souffle qui monte puis se coupe net sur « Ou pas »
r = lire(f'{B}effets/riser.mp3'); poser(fx, r, OUPAS - len(r) / SR, .22, OUPAS)

# musique : attaque dès l'image 0, coupe nette, reprise sur la nuit, plein sur le logo
M = B + 'musiques/cinematique.mp3'
mus = np.zeros((N, 2))
poser(mus, lire(M, 2.05, OUPAS), 0, 1.6, OUPAS)
def bloc(a, t0, t1, fi, fo):
    x = lire(M, a, t1 - t0); n = len(x); e = np.ones(n)
    e[:round(fi * SR)] = np.linspace(0, 1, round(fi * SR)); k = round(fo * SR); e[-k:] *= np.linspace(1, 0, k)
    poser(mus, x * e[:, None], t0)
bloc(44.98, NUIT, 19.5, .005, .5)
bloc(57.16 - .62, 19.0, 28.7, .5, 1.6)
# 35 % sans voix, 18 % sous la voix, transitions de 0,2 s
act = np.abs(voix).max(1) > .02
act = np.maximum.accumulate(np.where(act, np.arange(N), -10**9)) > np.arange(N) - .25 * SR
k = int(.2 * SR); c = np.cumsum(np.r_[np.zeros(k), act.astype(float)]); liss = (c[k:] - c[:-k]) / k
mus *= (.35 - .17 * liss)[:, None]

# son tendance : « It's time! » sur la montée, reprise du son (7,35 s) pile sur la nuit.
# Le son est trop court : on revient de 6,4 s (4 mesures) en arrière à 18,26 s, sur un temps.
SON = f'{R}/decembre/videos/jp-24/son-tendance.mp3'
son = np.zeros((N, 2)); a_son = os.path.exists(SON)
if a_son:
    s = lire(SON); d = 7.35 - NUIT; p, saut, fondu = 18.26, 6.4, .03
    def tranche(a, b, t0, fi, fo):
        x = s[round(a * SR):round(b * SR)].copy(); i, o = round(fi * SR), round(fo * SR)
        if i: x[:i] *= np.sqrt(np.linspace(0, 1, i))[:, None]
        if o: x[-o:] *= np.sqrt(np.linspace(1, 0, o))[:, None]
        poser(son, x, t0)
    tranche(d, OUPAS + d, 0, 0, .01)
    tranche(7.33, p + fondu, 7.33 - d, .005, fondu)
    tranche(p - saut, 22.7, p - d, fondu, .5)
    # 20 % sous la voix, 100 % hors voix ; un peu plus fort tant que « It's time » est chanté
    ouvert = np.arange(N); der = np.maximum.accumulate(np.where(np.abs(voix).max(1) > .02, ouvert, -10**9))
    sui = np.minimum.accumulate(np.where(np.abs(voix).max(1) > .02, ouvert, 10**9)[::-1])[::-1]
    parle = (sui - der < .6 * SR) | (ouvert - der < .08 * SR) | (sui - ouvert < .1 * SR)
    c = np.cumsum(np.r_[np.zeros(k), parle.astype(float)]); lp = (c[k:] - c[:-k]) / k
    bas = np.where(ouvert < OUPAS * SR, .34, .2)
    son *= (2.2 * (1 - lp * (1 - bas)))[:, None]

muet = np.ones(N); a, b = round(SILENCE * SR), round(NUIT * SR)
muet[a:b] = 0; muet[a - 480:a] = np.linspace(1, 0, 480)

os.makedirs(f'{R}/out/decembre', exist_ok=True)
for nom, x in (('musique', voix + fx * .7 + mus), ('tendance', voix + son + (fxt if a_son else fx) * .7)):
    x = (x * muet[:, None]).astype(np.float32)
    tmp, out = f'{R}/out/decembre/.brut.f32', f'{R}/out/decembre/jp-24-{nom}.wav'
    x.tofile(tmp)
    src = ['-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', tmp]
    lim = 'alimiter=limit=0.8:attack=3:release=60:level=disabled'
    g = 0.0
    for _ in range(4):  # gain fixe + limiteur (le silence reste un vrai silence)
        e = subprocess.run(['ffmpeg', '-hide_banner', *src, '-af', f'volume={g}dB,{lim},ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
        lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]); g += -14 - lufs
    subprocess.run(['ffmpeg', '-v', 'error', '-y', *src, '-af', f'volume={g}dB,{lim}', '-ar', str(SR), out], check=True)
    os.remove(tmp); print(nom, 'gain', round(g, 1), 'dB ; dernière mesure', lufs, 'LUFS')
