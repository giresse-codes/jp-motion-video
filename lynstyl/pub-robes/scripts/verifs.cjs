// Après le rendu : node scripts/verifs.cjs  (captures par look + calage voix)
const path = require('path');
const {execFileSync} = require('child_process');
const T = require(path.resolve('build/ts/timing.js'));
const {SCENES} = require(path.resolve('build/ts/config.js'));
const fs = require('fs');
fs.mkdirSync('out/captures', {recursive: true});
SCENES.forEach((s, i) => {
  const a = T.SCENE_STARTS[i], b = T.sceneEnd(i);
  const at = s.kind === 'outro' ? (a + b) / 2 : s.kind === 'end' ? T.cue('num2') + 1.0 : s.kind === 'hook' ? 0.3 : s.kind === 'brand' ? b - 0.6 : (s.labelLine ? T.lineStart(s.labelLine) + 0.9 : a + Math.max(0.45, 0.06 * (b - a)));
  const out = `out/captures/${String(i + 1).padStart(2, '0')}-${s.id}.jpg`;
  execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-ss', at.toFixed(3), '-i', 'out/lynstyl-robes.mp4', '-frames:v', '1', '-q:v', '2', out]);
  console.log(out, at.toFixed(2));
});
// calage : chaque début de ligne de la voix d'origine retrouvé dans la vidéo par corrélation
const load = (f) => {
  const b = execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-i', f, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], {maxBuffer: 1 << 28});
  return new Float32Array(b.buffer, b.byteOffset, b.length / 4);
};
const src = load('assets/voix-norm.mp3'), vid = load('out/lynstyl-robes.mp4');
const timing = require(path.resolve('src/timing.json'));
const R = 8000;
for (const {line, start} of timing.lines) {
  const s0 = Math.round((start + 0.05) * R), n = Math.round(1.2 * R);
  const exp = T.shift(start + 0.05);
  let best = -1e9, bk = 0;
  for (let k = -0.3 * R; k <= 0.3 * R; k += 4) {
    const v0 = Math.round(exp * R) + k;
    let d = 0;
    for (let j = 0; j < n; j += 2) d += src[s0 + j] * (vid[v0 + j] || 0);
    if (d > best) { best = d; bk = k; }
  }
  console.log(`ligne ${line}: attendu ${exp.toFixed(2)} s, écart ${(bk / R * 1000).toFixed(0)} ms`);
}
