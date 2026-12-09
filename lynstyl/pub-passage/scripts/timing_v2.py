"""Calage v2 : mots Whisper (scripts/voix-v2-whisper.txt, faster-whisper medium, horodatage par mot)
+ silences ffmpeg de assets/voix.mp3  ->  src/timing.json.
Le début de chaque ligne = premier mot de la ligne, recalé sur la fin du silence qui le précède."""
import json, re, subprocess
words = []
for line in open('scripts/voix-v2-whisper.txt'):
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
ANCHORS = [0.0, 4.50, 8.58, 9.76, 18.42, 24.14, 28.40, 32.92, 39.78, 43.92, 52.14, 58.86, 63.06, 66.08,
           69.94, 75.54, 79.46, 83.88, 89.34, 96.06]
lines = []
for i, a in enumerate(ANCHORS):
    w = word_at(a)
    lines.append(dict(line=i + 1, word=w[0], whisper=w[1], start=0.0 if i == 0 else snap(w[1])))
cue = lambda approx: snap(word_at(approx)[1])
cues = {
    'agbada_hook': cue(0.85), 'toghu_hook': cue(1.6), 'tu': cue(2.3), 'do': cue(3.3),
    'bordeaux_samedi': cue(42.58),
    'slogan_l2': lines[1]['start'], 'slogan_l11': cue(53.38), 'slogan_l19': lines[18]['start'], 'slogan_en_l19': cue(92.92),
    'ecris': cue(96.06), 'again': cue(100.72), 'tell': cue(104.16),
}
json.dump(dict(words=words, lines=lines, cues=cues, silences=sil, voiceEnd=round(words[-1][2], 3), voiceDuration=round(dur, 3)),
          open('src/timing.json', 'w'), indent=0, ensure_ascii=False)
for l in lines: print(l)
print(cues)
