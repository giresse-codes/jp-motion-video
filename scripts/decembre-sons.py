"""Bande-son d'une vidéo de décembre : voix + musique de la série + effets et ambiances de sons/banque/.

Lit decembre/videos/jp-<n>/sons.json et écrit public/decembre/jp-<n>/bande.wav (48 kHz stéréo).
Mixage (sons/banque/SONS.md) : voix 100 %, musique 35 % hors voix et 18 % sous la voix (baisse et remontée
en 0,2 s), effets 55 à 75 %, ambiances 20 à 25 %, puis normalisation -14 LUFS, crête -1 dBTP.

Format de sons.json :
{
  "duree": 30.5,
  "musique": {"fichier": "trap-sombre", "depart": 0, "fondu_entree": 0.3, "fondu_sortie": 1.2},
  "ambiances": [{"fichier": "pluie", "de": 0, "a": 10, "volume": 0.22}],
  "effets": [
    {"t": 0, "son": "impact-grave-1", "volume": 0.75},
    {"t": 7.5, "son": "tick", "jusqua": 8.8},          // joue le son de t à jusqua (boucle si besoin)
    {"t": 11.75, "son": "riser", "finit": true}         // le son se termine pile à t
  ]
}
Usage : python3 scripts/decembre-sons.py 1 [2 …]
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np

SR = 48000
RACINE = Path(__file__).resolve().parent.parent
BANQUE = RACINE / "sons" / "banque"
MUSIQUE_SANS_VOIX, MUSIQUE_SOUS_VOIX, RAMPE_S = 0.35, 0.18, 0.2
EFFET_DEFAUT, AMBIANCE_DEFAUT = 0.65, 0.22


def lire(chemin: Path) -> np.ndarray:
    brut = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(chemin), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                          capture_output=True, check=True).stdout
    return np.frombuffer(brut, dtype=np.float32).reshape(-1, 2).copy()


def banque(dossier: str, nom: str) -> np.ndarray:
    chemin = BANQUE / dossier / f"{nom}.mp3"
    if not chemin.exists():
        sys.exit(f"Son absent de la banque : {chemin.relative_to(RACINE)}")
    return lire(chemin)


def crete(x: np.ndarray, cible_db=-3.0) -> np.ndarray:
    m = float(np.abs(x).max()) or 1.0
    return x * (10 ** (cible_db / 20) / m)


def fondu(x: np.ndarray, entree_s=0.0, sortie_s=0.0) -> np.ndarray:
    x = x.copy()
    for s, rev in ((entree_s, False), (sortie_s, True)):
        k = min(len(x), int(s * SR))
        if k > 1:
            r = np.linspace(0, 1, k, dtype=np.float32)[:, None]
            if rev: x[-k:] *= r[::-1]
            else: x[:k] *= r
    return x


def poser(piste: np.ndarray, son: np.ndarray, t: float, gain: float):
    i = int(round(t * SR))
    if i < 0: son, i = son[-i:], 0
    n = min(len(son), len(piste) - i)
    if n > 0: piste[i:i + n] += son[:n] * gain


def boucler(son: np.ndarray, duree_s: float) -> np.ndarray:
    n = int(duree_s * SR)
    return np.tile(son, (n // len(son) + 1, 1))[:n]


def enveloppe_voix(voix: np.ndarray) -> np.ndarray:
    """1 pendant la parole, 0 dans les pauses (seuil -40 dBFS, trous < 0,25 s comblés), rampes de 0,2 s."""
    mono = np.abs(voix).mean(axis=1)
    fen = int(0.02 * SR)
    rms = np.sqrt(np.convolve(mono ** 2, np.ones(fen) / fen, mode="same"))
    actif = (rms > 10 ** (-40 / 20)).astype(np.float32)
    trou = int(0.25 * SR)  # comble les micro-silences entre deux mots
    actif = (np.convolve(actif, np.ones(trou), mode="same") > 0).astype(np.float32)
    r = int(RAMPE_S * SR)
    return np.clip(np.convolve(actif, np.ones(r) / r, mode="same"), 0, 1)


def normaliser(chemin_brut: Path, sortie: Path):
    mesure = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(chemin_brut), "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json",
                             "-f", "null", "-"], capture_output=True, text=True).stderr
    m = json.loads(mesure[mesure.rindex("{"):mesure.rindex("}") + 1])
    filtre = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:"
              f"measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(chemin_brut), "-af", filtre, "-ar", str(SR), str(sortie)], check=True)


def fabriquer(n: int):
    dossier = RACINE / "decembre" / "videos" / f"jp-{n}"
    cfg = json.loads((dossier / "sons.json").read_text())
    total = int(cfg["duree"] * SR)
    voix = lire(dossier / "voix.mp3")[:total]
    piste_voix = np.zeros((total, 2), np.float32); poser(piste_voix, voix, cfg.get("decalage_voix", 0), 1.0)

    # Musique (bouclée si plus courte que la vidéo), baissée sous la voix
    mu = cfg["musique"]
    son = banque("musiques", mu["fichier"])[int(mu.get("depart", 0) * SR):]
    son = fondu(boucler(son, cfg["duree"]), mu.get("fondu_entree", 0.3), mu.get("fondu_sortie", 1.2))
    env = enveloppe_voix(piste_voix)
    gain_musique = (MUSIQUE_SANS_VOIX + (MUSIQUE_SOUS_VOIX - MUSIQUE_SANS_VOIX) * env)[:, None] * mu.get("volume", 1.0)
    piste = piste_voix + son * gain_musique

    for a in cfg.get("ambiances", []):
        d = a.get("a", cfg["duree"]) - a.get("de", 0)
        poser(piste, fondu(boucler(banque("ambiances", a["fichier"]), d), 0.5, 0.8), a.get("de", 0), a.get("volume", AMBIANCE_DEFAUT))

    for e in cfg["effets"]:
        s = crete(banque("effets", e["son"]))
        t = e["t"]
        if "jusqua" in e:
            s = fondu(boucler(s, e["jusqua"] - t), 0.01, 0.04)
        elif e.get("finit"):
            t -= len(s) / SR
        poser(piste, s, t, e.get("volume", EFFET_DEFAUT))

    sortie = RACINE / "public" / "decembre" / f"jp-{n}" / "bande.wav"
    sortie.parent.mkdir(parents=True, exist_ok=True)
    brut = sortie.with_suffix(".brut.wav")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", str(brut)],
                   input=np.clip(piste, -4, 4).astype(np.float32).tobytes(), check=True)
    normaliser(brut, sortie)
    brut.unlink()
    print(f"jp-{n} : {sortie.relative_to(RACINE)} ({cfg['duree']} s, -14 LUFS)")


if __name__ == "__main__":
    for arg in sys.argv[1:] or ["1"]:
        fabriquer(int(arg))
