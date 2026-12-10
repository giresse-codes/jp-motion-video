"""Calage v2 : mots Whisper (scripts/voix-whisper.txt, faster-whisper medium, horodatage par mot)
+ silences ffmpeg de assets/voix.mp3  ->  src/timing.json.
Le début de chaque ligne = premier mot de la ligne, recalé sur la fin du silence qui le précède."""
import json, re, subprocess
words = []
for line in open('scripts/voix-whisper.txt'):
    if line.startswith('   '):
        for tok in line.split():
            w, t = tok.rsplit('@', 1); a, b = t.split('-')
            words.append([w, float(a), float(b)])
out = subprocess.run(['ffmpeg', '-hide_banner', '-i', 'assets/voix.mp3', '-af', 'silencedetect=n=-35dB:d=0.2', '-f', 'null', '-'],
                     capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', out)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', out)]
sil = list(zip(st, en))
dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', out).groups()[2]) + 60 * int(re.search(r'Duration: (\d+):(\d+)', out).group(2))
def snap(t):
    for a, b in sil:
        if a - 0.15 <= t <= b: return round(b, 3)          # mot dans (ou juste avant) un silence : Whisper en avance
    prev = [b for a, b in sil if t - 0.4 <= b <= t]
    return round(prev[-1], 3) if prev else round(t, 3)
def word_at(approx):
    return min(words, key=lambda w: abs(w[1] - approx))
# premier mot de chaque ligne (approx. d'après la transcription)
ANCHORS = [0.0, 5.22, 9.76, 14.48, 20.20, 24.88, 29.08, 32.76, 37.94, 43.54, 48.86, 55.24, 60.40, 65.02, 71.76, 79.18]
lines = []
for i, a in enumerate(ANCHORS):
    w = word_at(a)
    lines.append(dict(line=i + 1, word=w[0], whisper=w[1], start=0.0 if i == 0 else snap(w[1])))
cue = lambda approx: snap(word_at(approx)[1])
cues = {
    # hook : un flash par couleur
    'blanc': 0.0, 'emeraude': cue(0.86), 'bleu_roi': cue(1.66), 'noir': cue(2.48), 'which': cue(3.68),
    # slogan (« la haute couture… ») : lignes 2, 8, 15 ; version anglaise ligne 15
    'slogan_l2': cue(6.74), 'slogan_l8': cue(35.00), 'slogan_l15': cue(72.92), 'slogan_en_l15': cue(75.76),
    'lynstyl_l8': cue(33.98),
    # langue de la voix pour l'étiquette de robe-10 (ligne 14 : FR puis EN)
    'mariage': lines[13]['start'], 'every': cue(69.38),
    # carte finale
    'num1': cue(83.50), 'again': cue(87.56), 'num2': cue(93.84),
}
json.dump(dict(words=words, lines=lines, cues=cues, silences=sil, voiceEnd=round(words[-1][2], 3), voiceDuration=round(dur, 3)),
          open('src/timing.json', 'w'), indent=0, ensure_ascii=False)
for l in lines: print(l)
print(cues)
