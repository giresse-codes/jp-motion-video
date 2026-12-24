"""Bande-son des vidéos de décembre : voix + musique de la banque (baissée sous la voix) + extraits sonores des
plans Veo + effets de sons/banque/, d'après decembre/videos/jp-<n>/mix.json
(ou mix-<variante>.json -> bande-<variante>.wav avec : decembre-sons.py <n> <variante>).
Sortie : public/decembre/jp-<n>/bande.wav, 48 kHz stéréo, -14 LUFS intégrés, crête limitée à -1 dBFS.
Clés de mix.json : voix (facultative), voixDecalage, musique (facultative).parties (filtre et fichier facultatifs par partie), silence, clips, ambiances (gainFin facultatif), effets (filtre facultatif).
Mix (sons/banque/SONS.md) : voix 100 %, musique 35 % sans voix / 18 % sous la voix (rampe 0,2 s), effets 55-75 %.
Prérequis : numpy, scipy, pyloudnorm, ffmpeg.   Usage : python3 scripts/decembre-sons.py 1
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import pyloudnorm as pyln
from scipy.ndimage import maximum_filter1d, uniform_filter1d

SR = 48000
RACINE = Path(__file__).resolve().parent.parent


def lire(fichier, debut=0.0, duree=None, filtre=None):
    cmd = ["ffmpeg", "-loglevel", "error", "-ss", str(debut)]
    if duree:
        cmd += ["-t", str(duree)]
    cmd += ["-i", str(RACINE / fichier), "-vn"]
    if filtre:
        cmd += ["-af", filtre]
    cmd += ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, dtype=np.float32)
    return x.reshape(-1, 2).T.copy()


def poser(piste, son, t, gain=1.0, fondu=0.01):
    i = int(t * SR)
    if i >= piste.shape[1]:
        return
    son = son[:, : piste.shape[1] - i] * gain
    n = son.shape[1]
    f = min(int(fondu * SR), n // 2)
    if f > 0:
        son[:, :f] *= np.linspace(0, 1, f)
        son[:, n - f:] *= np.linspace(1, 0, f)
    piste[:, i:i + n] += son


def main():
    n = sys.argv[1]
    # variante facultative (ex. « tendance ») : mix-<variante>.json -> bande-<variante>.wav
    suffixe = f"-{sys.argv[2]}" if len(sys.argv) > 2 else ""
    cfg = json.loads((RACINE / f"decembre/videos/jp-{n}/mix{suffixe}.json").read_text())
    N = int(cfg["duree"] * SR)
    voix = np.zeros((2, N), np.float32)
    musique = np.zeros_like(voix)
    divers = np.zeros_like(voix)

    if cfg.get("voix"):  # facultative : une version tendance peut n'avoir que le son de la trend
        v = lire(cfg["voix"])
        poser(voix, v, cfg.get("voixDecalage", 0.0), 1.0, 0.002)  # voixDecalage : la voix commence plus tard (son seul au début)

    # enveloppe de voix -> baisse de la musique (rampe 0,2 s)
    env = uniform_filter1d(np.abs(voix).mean(0), int(0.03 * SR))
    parle = maximum_filter1d((env > 0.01).astype(np.float32), int(0.25 * SR))
    parle = uniform_filter1d(parle, int(0.2 * SR))
    m = cfg.get("musique", {"parties": [], "sansVoix": 0.0, "sousVoix": 0.0})  # facultative : version « sans musique » (son ajouté dans TikTok)
    gain_m = m["sansVoix"] + (m["sousVoix"] - m["sansVoix"]) * parle

    for p in m["parties"]:
        d = p["a"] - p["de"]
        filtre = p.get("filtre") or ("asetrate=48000*0.92,aresample=48000,lowpass=f=650,lowpass=f=650" if p.get("etouffee") else None)
        x = lire(p.get("fichier", m["fichier"]), p["source"], d + 0.5, filtre)
        poser(musique, x[:, : int(d * SR)], p["de"], p.get("gain", 1.0), 0.05)
    musique *= gain_m

    for c in cfg.get("clips", []):
        poser(divers, lire(c["fichier"], c["source"], c["duree"]), c["a"], c["gain"], 0.03)

    for amb in cfg.get("ambiances", []):  # fond à 20-25 %, de « de » à « a »
        x = lire(amb["fichier"], amb.get("source", 0), amb["a"] - amb["de"], amb.get("filtre"))
        if "gainFin" in amb:  # rampe linéaire de gain → gainFin (ex. la ville qui disparaît)
            x = x * np.linspace(1, amb["gainFin"] / amb["gain"], x.shape[1])
        poser(divers, x, amb["de"], amb["gain"], 0.3)

    for e in cfg["effets"]:
        x = lire(f"sons/banque/effets/{e['nom']}.mp3", 0, e.get("duree"), e.get("filtre"))
        if e.get("fin"):  # l'effet doit finir pile à la fin de la vidéo
            x = x[:, : N - int(e["a"] * SR)]
        poser(divers, x, e["a"], e["gain"], 0.02 if e.get("duree") else 0.003)

    y = voix + musique + divers
    silences = cfg.get("silence", [])
    if silences and not isinstance(silences[0], list):
        silences = [silences]
    for a, b in silences:  # silence total (écran noir) : la voix reste
        y[:, int(a * SR):int(b * SR)] = voix[:, int(a * SR):int(b * SR)]

    meter = pyln.Meter(SR)
    y *= 10 ** ((-14 - meter.integrated_loudness(y.T)) / 20)
    # limiteur simple : crête à -1 dBFS
    plafond = 10 ** (-1 / 20)
    crete = maximum_filter1d(np.abs(y).max(0), int(0.005 * SR))
    gr = np.minimum(1, plafond / np.maximum(crete, 1e-9))
    gr = np.minimum(gr, uniform_filter1d(gr, int(0.01 * SR)))
    y = np.clip(y * gr, -plafond, plafond)

    sortie = RACINE / f"public/decembre/jp-{n}/bande{suffixe}.wav"
    sortie.parent.mkdir(parents=True, exist_ok=True)
    pcm = (y.T * 32767).astype("<i2")
    import wave
    with wave.open(str(sortie), "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print(f"{sortie.relative_to(RACINE)} : {meter.integrated_loudness(y.T):.1f} LUFS, crête {20 * np.log10(np.abs(y).max()):.1f} dBFS")


if __name__ == "__main__":
    main()
