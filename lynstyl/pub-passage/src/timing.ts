import timing from './timing.json';
import {LOOKS, VIDEO, END} from './config';

type Word = [string, number, number];
export const WORDS = timing.words as Word[];
export const LINES = timing.lines as {line: number; start: number}[];
export const CUES = timing.cues as Record<string, number>;
export const VOICE_END: number = timing.voiceEnd;

const norm = (w: string) => w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '');

export const lineStart = (n: number) => LINES.find((l) => l.line === n)!.start;

/** premier mot `w` prononcé à partir de `after` (s) — début de parole (borné par `after`) */
export const wordAt = (w: string, after: number): number => {
  const hit = WORDS.find(([t, a]) => a >= after - 0.35 && norm(t) === norm(w));
  if (!hit) throw new Error(`mot introuvable: ${w} après ${after}`);
  return Math.max(hit[1], after);
};

export const TOTAL = VOICE_END + VIDEO.tail;
export const TOTAL_FRAMES = Math.ceil(TOTAL * VIDEO.fps);

/** début de chaque scène : 0 = hook, 1..10 = looks, 11 = fin */
export const SCENE_STARTS: number[] = [
  0,
  ...LOOKS.map((l) => (l.startCue ? CUES[l.startCue] : lineStart(l.line))),
  lineStart(11),
];
export const sceneIndexAt = (t: number) => {
  let i = 0;
  for (let k = 0; k < SCENE_STARTS.length; k++) if (t >= SCENE_STARTS[k]) i = k;
  return i;
};
export const endCue = (key: 'ctaFrCue' | 'ctaEnCue' | 'sloganCue') => wordAt(END[key], lineStart(11));

/** masque « la voix parle » (pour baisser la musique) */
export const speaking = (t: number) => WORDS.some(([, a, b]) => t >= a - 0.08 && t <= b + 0.12);
