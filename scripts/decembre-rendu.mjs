// Captures et rendus des vidéos de décembre (compositions JPDec<n>).
// Usage : node scripts/decembre-rendu.mjs 1                 -> captures 0 s, 1 s, 3 s, fin + planche (out/decembre/jp-1/)
//         node scripts/decembre-rendu.mjs --t 0,1,3,9.5 1   -> captures aux secondes choisies
//         node scripts/decembre-rendu.mjs --video 1         -> captures + out/decembre/jp-1.mp4 (H.264)
// Navigateur : REMOTION_CHROME=/chemin/headless_shell si Remotion ne peut pas télécharger le sien.
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const video = args.includes('--video');
const iT = args.indexOf('--t');
const secondes = iT >= 0 ? args[iT + 1].split(',').map(Number) : null;
const nums = args.filter((a, i) => /^\d+$/.test(a) && (iT < 0 || i !== iT + 1)).map(Number);
const browserExecutable = process.env.REMOTION_CHROME ?? null;
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});

for (const n of nums) {
  const composition = await selectComposition({serveUrl, id: `JPDec${n}`, browserExecutable});
  const dernier = composition.durationInFrames - 1;
  const frames = (secondes ?? [0, 1, 3]).map((s) => Math.min(dernier, Math.round(s * composition.fps)));
  if (!secondes) frames.push(dernier);
  const dossier = path.resolve(`out/decembre/jp-${n}`);
  mkdirSync(dossier, {recursive: true});
  const images = [];
  for (const frame of frames) {
    const output = `${dossier}/f${String(frame).padStart(3, '0')}.png`;
    await renderStill({serveUrl, composition, frame, output, browserExecutable, imageFormat: 'png', scale: 0.5});
    images.push(output);
  }
  // Planche : 8 captures par ligne
  if (images.length > 1) {
    const par = Math.min(8, images.length);
    const layout = images.map((_, i) => `${(i % par) * 270}_${Math.floor(i / par) * 480}`).join('|');
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...images.flatMap((i) => ['-i', i]), '-filter_complex',
      `${images.map((_, i) => `[${i}]scale=270:480[v${i}]`).join(';')};${images.map((_, i) => `[v${i}]`).join('')}xstack=inputs=${images.length}:layout=${layout}:fill=gray`,
      `${dossier}/planche.jpg`]);
  }
  console.log(`jp-${n} : ${images.length} captures dans out/decembre/jp-${n}/`);
  if (video) {
    const sortie = path.resolve(`out/decembre/jp-${n}.mp4`);
    let dejaDit = -1;
    await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, audioCodec: 'aac', audioBitrate: '192k', outputLocation: sortie, browserExecutable,
      onProgress: ({progress}) => { const pc = Math.floor(progress * 10) * 10; if (pc !== dejaDit) { dejaDit = pc; console.log(`jp-${n} : ${pc} %`); } }});
    console.log(`jp-${n} : out/decembre/jp-${n}.mp4`);
  }
}
