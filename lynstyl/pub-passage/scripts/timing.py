"""Calcule les horodatages des 11 lignes de la voix à partir de la transcription Whisper (mots)
et de la détection de silences ffmpeg. Usage: python3 scripts/timing.py words.txt voix.wav > src/timing.json"""
import sys, json, re, subprocess
words = []
for l in open(sys.argv[1]):
    t, tt = l.strip().rsplit("@", 1); a, b = map(float, tt.split("-")); words.append([t, a, b])
out = subprocess.run(["ffmpeg", "-hide_banner", "-i", sys.argv[2], "-af", "silencedetect=noise=-40dB:d=0.12", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
ends = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", out)]
starts = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", out)]
sil = list(zip(starts, ends))
def snap(t):
    """début réel de la parole: fin du silence qui contient/précède de peu t"""
    best = t
    for a, b in sil:
        if a - 0.05 <= t <= b + 0.05:   # le mot "commence" dans un silence: la parole démarre à la fin du silence
            best = b
        elif t - 0.4 <= b < t:            # Whisper date parfois le mot un peu tard: on recule à la fin du silence
            best = b
    return round(best, 3)
def norm(w): return re.sub(r"[^\w']", "", w.lower())
# premier mot de chaque ligne (dans l'ordre)
anchors = ["agbada", "en", "même", "the", "puis", "in", "en", "and", "now", "et", "linestyle"]
lines = []; i = 0
for k, a in enumerate(anchors):
    while norm(words[i][0]) != a: i += 1
    lines.append({"line": k + 1, "word": words[i][0], "whisper": words[i][1], "start": 0.0 if k == 0 else snap(words[i][1])})
    i += 1
cues = {}
def cue(name, w, occ=1):
    c = 0
    for t, a, b in words:
        if norm(t) == w:
            c += 1
            if c == occ: cues[name] = snap(a) if a > 0 else 0.0; return
cue("toghu_hook", "togu"); cue("senator_hook", "sénator"); cue("tu", "tu"); cue("do", "do")
cue("wax", "wax"); cue("matching", "matching")
print(json.dumps({"words": words, "lines": lines, "cues": cues, "voiceEnd": words[-1][2]}, ensure_ascii=False, indent=1))
