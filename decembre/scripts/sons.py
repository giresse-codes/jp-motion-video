"""Bande-son d'une vidéo de décembre, à partir de la banque unique `sons/banque/` (aucun effet synthétisé).

Lit `decembre/videos/jp-<n>/sons.json` et écrit `public/decembre/jp-<n>/bande.wav` (48 kHz stéréo) :
voix 100 %, musique baissée automatiquement sous la voix (fondu 0,2 s), ambiances, effets à leurs secondes.
Mix normalisé à -14 LUFS intégrés (ffmpeg loudnorm en deux passes), crête vraie -1 dBTP.

Format de sons.json :
{
  "duree": 29.0,
  "voix": {"fichier": "voix.mp3", "debut": 0},
  "musique": {"fichier": "musiques/cinematique.mp3", "depuis": 30, "volume": 0.35, "sousVoix": 0.18,
              "fonduEntree": 0, "fonduSortie": 1.5},
  "ambiances": [{"fichier": "ambiances/pluie.mp3", "volume": 0.2, "de": 0, "a": 29, "fondu": 0.5}],
  "effets": [{"t": 0, "nom": "impact-grave-2", "volume": 0.7, "depuis": 0, "duree": 2, "fondu": 0.1}]
}
`depuis` = position de départ dans le fichier source, `duree` = longueur gardée (fondu de sortie `fondu`).
Usage : python3 decembre/scripts/sons.py 2
"""
import json, re, subprocess, sys
from pathlib import Path
import numpy as np

RACINE = Path(__file__).resolve().parents[2]
BANQUE = RACINE / "sons" / "banque"
SR = 48000


def charger(f: Path) -> np.ndarray:
    b = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(f), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                       capture_output=True, check=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, 2).copy()


def poser(piste, son, t, volume=1.0, depuis=0.0, duree=None, fondu=0.05):
    a = int(depuis * SR)
    s = son[a:a + int(duree * SR)] if duree else son[a:]
    s = s * volume
    nf = min(len(s), int(fondu * SR))
    if nf > 1:
        s[-nf:] *= np.linspace(1, 0, nf)[:, None]
    i = int(t * SR)
    if i >= len(piste):
        return
    n = min(len(s), len(piste) - i)
    piste[i:i + n] += s[:n]


def zones_voix(voix_fichier: Path, decalage: float):
    """Segments de parole (ffmpeg silencedetect), en secondes de la vidéo."""
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(voix_fichier), "-af", "silencedetect=noise=-35dB:d=0.25",
                          "-f", "null", "-"], capture_output=True, text=True).stderr
    debuts = [float(v) for v in re.findall(r"silence_start: ([\d.]+)", log)]
    fins = [float(v) for v in re.findall(r"silence_end: ([\d.]+)", log)]
    dur = float(re.search(r"Duration: (\d+):(\d+):([\d.]+)", log).group(3)) + 60 * int(re.search(r"Duration: (\d+):(\d+)", log).group(2))
    zones, t = [], 0.0
    for a, b in zip(debuts, fins):
        if a - t > 0.1:
            zones.append((t + decalage, a + decalage))
        t = b
    if dur - t > 0.1:
        zones.append((t + decalage, dur + decalage))
    return zones


def enveloppe_musique(n, zones, haut, bas, rampe=0.2):
    """Volume de la musique : `haut` hors voix, `bas` pendant la voix, rampes de `rampe` s."""
    t = np.arange(n) / SR
    cible = np.zeros(n, dtype=bool)
    for a, b in zones:
        cible[(t >= a - rampe) & (t <= b + rampe)] = True
    env = np.where(cible, bas, haut).astype(np.float32)
    k = int(rampe * SR)
    noyau = np.ones(k, dtype=np.float32) / k
    return np.convolve(env, noyau, mode="same")


def normaliser(entree: Path, sortie: Path, lufs=-14.0, crete=-1.0):
    f = f"loudnorm=I={lufs}:TP={crete}:LRA=11"
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(entree), "-af", f + ":print_format=json", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    m = json.loads(log[log.rindex("{"):log.rindex("}") + 1])
    f2 = (f + f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(entree), "-af", f2, "-ar", str(SR), str(sortie)], check=True)


def main():
    n = sys.argv[1]
    dossier = RACINE / "decembre" / "videos" / f"jp-{n}"
    cfg = json.loads((dossier / "sons.json").read_text())
    total = int(cfg["duree"] * SR)
    mixe = np.zeros((total, 2), np.float32)

    v = cfg["voix"]
    voix_f = dossier / v["fichier"]
    poser(mixe, charger(voix_f), v.get("debut", 0), v.get("volume", 1.0), fondu=0.01)
    zones = zones_voix(voix_f, v.get("debut", 0))

    m = cfg.get("musique")
    if m:
        mus = charger(BANQUE / m["fichier"])
        a = int(m.get("depuis", 0) * SR)
        mus = mus[a:a + total]
        mus = np.pad(mus, ((0, total - len(mus)), (0, 0)))
        env = enveloppe_musique(total, zones, m.get("volume", 0.35), m.get("sousVoix", 0.18))
        fe, fs = int(m.get("fonduEntree", 0) * SR), int(m.get("fonduSortie", 1.5) * SR)
        if fe > 1:
            env[:fe] *= np.linspace(0, 1, fe)
        if fs > 1:
            env[-fs:] *= np.linspace(1, 0, fs)
        mixe += mus * env[:, None]

    for amb in cfg.get("ambiances", []):
        son = charger(BANQUE / amb["fichier"])
        de, a = amb.get("de", 0), amb.get("a", cfg["duree"])
        long = int((a - de) * SR)
        while len(son) < long:
            son = np.concatenate([son, son])
        son = son[:long] * amb.get("volume", 0.2)
        nf = int(amb.get("fondu", 0.5) * SR)
        if nf > 1:
            son[:nf] *= np.linspace(0, 1, nf)[:, None]
            son[-nf:] *= np.linspace(1, 0, nf)[:, None]
        poser(mixe, son, de, fondu=0)

    for e in cfg.get("effets", []):
        poser(mixe, charger(BANQUE / "effets" / f"{e['nom']}.mp3"), e["t"], e.get("volume", 0.65),
              e.get("depuis", 0), e.get("duree"), e.get("fondu", 0.08))

    sortie = RACINE / "public" / "decembre" / f"jp-{n}" / "bande.wav"
    sortie.parent.mkdir(parents=True, exist_ok=True)
    brut = sortie.with_name("brut.wav")
    crete = float(np.max(np.abs(mixe))) or 1.0
    pcm = (np.clip(mixe / max(1.0, crete), -1, 1) * 32767).astype("<i2")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "s16le", "-ar", str(SR), "-ac", "2", "-i", "-", str(brut)],
                   input=pcm.tobytes(), check=True)
    normaliser(brut, sortie)
    brut.unlink()
    log = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(sortie), "-af", "ebur128=peak=true", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    i = re.findall(r"I:\s+(-?[\d.]+) LUFS", log)[-1]
    p = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", log)[-1]
    print(f"→ {sortie.relative_to(RACINE)} : {i} LUFS, crête vraie {p} dBFS, {len(zones)} zones de voix")


if __name__ == "__main__":
    main()
