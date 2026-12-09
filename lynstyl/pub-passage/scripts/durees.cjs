// Tableau « durée de chaque look en secondes » : npx tsc -p scripts/tsconfig.durees.json && node scripts/durees.cjs
const path = require('path');
const T = require(path.resolve('build/ts/timing.js'));
const {SCENES} = require(path.resolve('build/ts/config.js'));
const rows = SCENES.map((s, i) => {
  const a = T.SCENE_STARTS[i], b = T.sceneEnd(i);
  return {scene: s.id, type: s.kind, debut: a.toFixed(2), fin: b.toFixed(2), duree: (b - a).toFixed(2)};
});
const lines = ['| # | Scène | Type | Début (s) | Fin (s) | Durée (s) |', '|---|---|---|---|---|---|'];
rows.forEach((r, i) => lines.push(`| ${i + 1} | ${r.scene} | ${r.type} | ${r.debut} | ${r.fin} | ${r.duree} |`));
lines.push('', `Durée totale : ${T.TOTAL.toFixed(2)} s (${Math.floor(T.TOTAL / 60)} min ${(T.TOTAL % 60).toFixed(1)} s), ${T.TOTAL_FRAMES} images.`);
console.log(lines.join('\n'));
