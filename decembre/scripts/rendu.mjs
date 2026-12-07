// Captures et rendu d'une vidéo de décembre (composition JPDec<n>).
// Usage : node decembre/scripts/rendu.mjs 2                    -> captures (0 s, 1 s, 3 s, fin + une par plan) + planche
//         node decembre/scripts/rendu.mjs 2 --frames 0,30,90   -> images choisies
//         node decembre/scripts/rendu.mjs 2 --video            -> captures + out/decembre/jp-2.mp4 (H.264)
// Navigateur local : REMOTION_CHROME=/chemin/chrome-headless-shell
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import {mkdirSync} from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const n = args.find((a) => /^\d+$/.test(a));
const video = args.includes('--video');
const iF = args.indexOf('--frames');
const browserExecutable = process.env.REMOTION_CHROME ?? null;
const sortie = path.resolve('out/decembre');
mkdirSync(sortie, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id: `JPDec${n}`, browserExecutable});
const der = composition.durationInFrames - 1;
const frames = iF >= 0 ? args[iF + 1].split(',').map(Number) : [0, 30, 90, Math.round(der * 0.25), Math.round(der * 0.5), Math.round(der * 0.75), der];
const images = [];
for (const frame of frames) {
  const output = `${sortie}/jp-${n}-f${String(frame).padStart(3, '0')}.png`;
  await renderStill({serveUrl, composition, frame, output, browserExecutable, imageFormat: 'png'});
  images.push(output);
}
if (images.length > 1)
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...images.flatMap((i) => ['-i', i]), '-filter_complex',
    `${images.map((_, i) => `[${i}]scale=270:-1[v${i}]`).join(';')};${images.map((_, i) => `[v${i}]`).join('')}hstack=inputs=${images.length}`,
    `${sortie}/jp-${n}-planche.jpg`]);
console.log(`jp-${n} : ${images.length} captures`);
if (video) {
  await renderMedia({serveUrl, composition, codec: 'h264', crf: 18, audioBitrate: '192k', outputLocation: `${sortie}/jp-${n}.mp4`, browserExecutable,
    onProgress: ({progress}) => process.stdout.write(`\rjp-${n} : ${Math.round(progress * 100)} %`)});
  console.log(`\njp-${n} : out/decembre/jp-${n}.mp4`);
}
