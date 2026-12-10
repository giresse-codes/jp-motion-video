import timing from './timing.json';
import {PAUSES, SCENES, VIDEO} from './config';

type Word = [string, number, number];
const fps = VIDEO.fps;
export const WORDS = timing.words as Word[];
const LINES = timing.lines as {line: number; start: number}[];
const RAW_CUES = timing.cues as Record<string, number>;
const SILENCES = timing.silences as [number, number][];

// ---- pauses insérées dans la voix (au milieu du silence qui précède la ligne), en images entières
const rawLine = (n: number) => LINES.find((l) => l.line === n)!.start;
export const INSERTS = PAUSES.filter((p) => p.seconds > 0)
  .map((p) => {
    const s = rawLine(p.beforeLine);
    const sil = SILENCES.find(([a, b]) => Math.abs(b - s) < 0.06);
    const at = sil ? (sil[0] + sil[1]) / 2 : s - 0.05;
    return {atFrame: Math.round(at * fps), frames: Math.round(p.seconds * fps)};
  })
  .sort((a, b) => a.atFrame - b.atFrame);

/** temps de la voix d'origine -> temps de la vidéo */
export const shift = (t: number) => t + INSERTS.filter((i) => i.atFrame / fps <= t).reduce((s, i) => s + i.frames / fps, 0);

export const lineStart = (n: number) => (n === 1 ? 0 : shift(rawLine(n)));
export const cue = (k: string) => (k === 'start' ? 0 : shift(RAW_CUES[k]));
export const VOICE_END = shift(timing.voiceEnd);
export const OUTRO_START = VOICE_END + VIDEO.tail;
export const TOTAL = OUTRO_START + VIDEO.outro;
export const TOTAL_FRAMES = Math.ceil(TOTAL * fps);

/** morceaux de voix à poser bout à bout (entre les pauses) */
export const AUDIO_SEGMENTS = (() => {
  const cuts = [0, ...INSERTS.map((i) => i.atFrame), Math.ceil(timing.voiceDuration * fps)];
  let off = 0;
  return cuts.slice(0, -1).map((c, k) => {
    if (k > 0) off += INSERTS[k - 1].frames;
    return {from: c + off, startFrom: c, endAt: cuts[k + 1]};
  });
})();

export const SCENE_STARTS: number[] = SCENES.map((s, i) => (i === 0 ? 0 : s.kind === 'outro' ? OUTRO_START : lineStart(s.line)));
export const sceneEnd = (i: number) => (i + 1 < SCENE_STARTS.length ? SCENE_STARTS[i + 1] : TOTAL);
export const sceneIndexAt = (t: number) => {
  let i = 0;
  SCENE_STARTS.forEach((s, k) => {
    if (t >= s) i = k;
  });
  return i;
};

/** la voix parle-t-elle à l'instant t (vidéo) ? (pour baisser la musique) */
export const speaking = (t: number) => WORDS.some(([, a, b]) => t >= shift(a) - 0.08 && t <= shift(b) + 0.12);

const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');
/** premier mot `w` prononcé à partir de l'instant vidéo `after` -> instant vidéo */
export const wordAfter = (w: string, after: number): number => {
  const hit = WORDS.find(([x, a]) => shift(a) >= after - 0.3 && norm(x).replace(/^'/, '') === norm(w));
  if (!hit) throw new Error(`mot introuvable: ${w} après ${after}`);
  return Math.max(after, shift(hit[1]));
};
