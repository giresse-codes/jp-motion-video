// usage: node scripts/stills.mjs outDir t1 t2 ...   (temps en secondes)
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'node:path';
import fs from 'node:fs';
const [outDir, ...times] = process.argv.slice(2);
fs.mkdirSync(outDir, {recursive: true});
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts'), publicDir: path.resolve('assets')});
const browserExecutable = process.env.REMOTION_BROWSER;
const composition = await selectComposition({serveUrl, id: 'Passage', browserExecutable});
for (const ts of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(parseFloat(ts) * 30));
  const output = path.join(outDir, `t${String(ts).padStart(5, '0')}.jpg`);
  await renderStill({serveUrl, composition, frame, output, imageFormat: 'jpeg', jpegQuality: 85, browserExecutable});
  console.log(output);
}
