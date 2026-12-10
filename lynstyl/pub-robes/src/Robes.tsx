import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {LAYOUT, PALETTE, SCENES, SOUND, Transition, VIDEO} from './config';
import {AUDIO_SEGMENTS, OUTRO_START, SCENE_STARTS, TOTAL, sceneEnd, speaking} from './timing';
import {loadFonts} from './fonts';
import {HookScene, Scene} from './scenes';
import {Grain, H, W, clamp, easeIn, easeOut, smooth} from './stage';

loadFonts();

const fps = VIDEO.fps;
const TR = VIDEO.transition;
const BAND = LAYOUT.bandBottom;
// fenêtre de chaque transition autour du début de ligne S : [S - pre, S + post]
const windowOf = (k: Transition): [number, number] => (k === 'shutter' || k === 'goldFlash' ? [TR * 0.5, TR * 0.5] : [TR * 0.4, TR * 0.6]);

type TP = {out: React.ReactNode; inn: React.ReactNode; p: number; t: number};
const full: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden'};

/** pétale de rose blanche */
const Petal: React.FC<{x: number; y: number; r: number; rot: number; op: number}> = ({x, y, r, rot, op}) => (
  <div style={{position: 'absolute', left: x - r, top: y - r * 0.6, width: r * 2, height: r * 1.2, borderRadius: '70% 10% 70% 10%', transform: `rotate(${rot}deg)`,
    background: 'radial-gradient(ellipse at 30% 30%, #FFFFFF, #F4EEE4 55%, #E2D6C6)', boxShadow: '0 3px 8px rgba(0,0,0,0.35)', opacity: op}} />
);

const renderTransition = (kind: Transition, {out, inn, p, t}: TP): React.ReactNode => {
  switch (kind) {
    case 'goldFlash': {
      // éclat or : l'image sort dans un flash doré, la suivante en émerge
      const f = Math.sin(Math.PI * p);
      return (
        <>
          <div style={full}>{p < 0.5 ? out : inn}</div>
          <div style={{...full, background: 'radial-gradient(circle at 50% 40%, #FFF6DC 0%, #F3DC9C 35%, #C9A04E 80%)', opacity: f * 0.95}} />
        </>
      );
    }
    case 'satinVeil': {
      // voile de satin bleu nuit qui balaie l'écran en diagonale
      const x = interpolate(easeIn(p, 1.4), [0, 1], [-1.3, 1.1]) * W;
      return (
        <>
          <div style={full}>{p < 0.5 ? out : inn}</div>
          <div style={{position: 'absolute', top: -300, left: x, width: W * 1.2, height: H + 600, transform: 'skewX(-14deg)',
            background: 'repeating-linear-gradient(100deg, #0E1A3A 0px, #1D2E5E 70px, #0B1530 140px, #26386C 210px, #0E1A3A 280px)',
            boxShadow: '-30px 0 60px rgba(0,0,0,0.6), 30px 0 60px rgba(0,0,0,0.6)'}}>
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(201,160,78,0) 0%, rgba(243,220,156,0.25) 50%, rgba(201,160,78,0) 100%)'}} />
          </div>
        </>
      );
    }
    case 'slats': {
      const n = 8;
      const sw = W / n;
      return (
        <>
          <div style={full}>{out}</div>
          {Array.from({length: n}).map((_, k) => {
            const s = easeOut(clamp(p * 1.6 - k * 0.075), 2);
            return <div key={k} style={{...full, clipPath: `inset(0 ${W - (k + 1) * sw + (sw * (1 - s)) / 2}px 0 ${k * sw + (sw * (1 - s)) / 2}px)`}}>{inn}</div>;
          })}
        </>
      );
    }
    case 'shutter': {
      const flash = p < 0.5 ? easeIn(clamp((p - 0.25) / 0.25), 2) : Math.max(0, 1 - (p - 0.5) / 0.3);
      const blades = p < 0.5 ? easeIn(clamp(p / 0.5), 2) : 1 - easeOut(clamp((p - 0.5) / 0.4));
      return (
        <>
          <div style={full}>{p < 0.5 ? out : inn}</div>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: (H / 2) * blades, background: '#000'}} />
          <div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: (H / 2) * blades, background: '#000'}} />
          <div style={{...full, background: '#FFF8EA', opacity: flash * 0.9}} />
        </>
      );
    }
    case 'irisCircle': {
      const rr = easeOut(p, 3) * 1250;
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, clipPath: `circle(${rr}px at 50% 55%)`}}>{inn}</div>
          <div style={{position: 'absolute', left: W / 2 - rr, top: H * 0.55 - rr, width: rr * 2, height: rr * 2, borderRadius: '50%',
            border: `5px solid ${PALETTE.gold}`, opacity: 1 - p}} />
        </>
      );
    }
    case 'magazine': {
      const e = smooth(p);
      return (
        <div style={{...full, perspective: 2200}}>
          <div style={full}>{inn}</div>
          <div style={{...full, transformOrigin: 'left center', transform: `rotateY(${-e * 100}deg)`}}>
            {out}
            <div style={{...full, background: `linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(0,0,0,${0.6 * e}))`}} />
          </div>
        </div>
      );
    }
    case 'goldDissolve': {
      // fondu enchaîné doré
      const e = smooth(p);
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, opacity: e}}>{inn}</div>
          <div style={{...full, background: PALETTE.gold, mixBlendMode: 'soft-light', opacity: Math.sin(Math.PI * p) * 0.9}} />
          <div style={{...full, background: 'radial-gradient(circle at 50% 50%, rgba(255,240,200,0.5), rgba(201,160,78,0) 70%)', opacity: Math.sin(Math.PI * p) * 0.6}} />
        </>
      );
    }
    case 'petals': {
      // pétales de rose blanche, sur le fond (la bande) uniquement ; dessous, la nouvelle robe se dévoile de haut en bas
      const y = easeOut(p, 2) * H;
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, clipPath: `inset(0 0 ${H - y}px 0)`}}>{inn}</div>
          <div style={{...full, clipPath: `inset(0 0 ${H - BAND}px 0)`}}>
            {Array.from({length: 26}).map((_, k) => {
              const x0 = random(`px${k}`) * W;
              const r = 16 + random(`pr${k}`) * 18;
              const yy = -60 + (random(`py${k}`) * 0.6 + p * 1.4) * (BAND + 120);
              return <Petal key={k} x={x0 + Math.sin(t * 3 + k) * 30} y={yy} r={r} rot={random(`pa${k}`) * 360 + t * 120} op={Math.sin(Math.PI * p)} />;
            })}
          </div>
        </>
      );
    }
    case 'whipPan': {
      const e = smooth(p);
      return (
        <div style={{...full, filter: `blur(${Math.sin(Math.PI * p) * 22}px)`}}>
          <div style={{...full, transform: `translateX(${-e * W}px)`}}>{out}</div>
          <div style={{...full, transform: `translateX(${(1 - e) * W}px)`}}>{inn}</div>
        </div>
      );
    }
    case 'doors': {
      const e = easeIn(p, 2);
      return (
        <>
          <div style={full}>{inn}</div>
          <div style={{...full, clipPath: 'inset(0 50% 0 0)', transform: `translateX(${-e * W * 0.55}px)`}}>{out}</div>
          <div style={{...full, clipPath: 'inset(0 0 0 50%)', transform: `translateX(${e * W * 0.55}px)`}}>{out}</div>
          <div style={{position: 'absolute', left: W / 2 - 3, top: 0, width: 6, height: H, background: PALETTE.goldLight, opacity: Math.sin(Math.PI * p)}} />
        </>
      );
    }
    case 'blinds': {
      const n = 10;
      const bh = H / n;
      return (
        <>
          <div style={full}>{out}</div>
          {Array.from({length: n}).map((_, k) => {
            const s = easeOut(clamp(p * 1.7 - k * 0.07), 2);
            return <div key={k} style={{...full, clipPath: `inset(${k * bh}px 0 ${H - k * bh - bh * s}px 0)`}}>{inn}</div>;
          })}
        </>
      );
    }
    case 'diagonalSplit': {
      const d = easeIn(p, 2.2) * 1400;
      return (
        <>
          <div style={full}>{inn}</div>
          <div style={{...full, clipPath: 'polygon(0 0, 100% 0, 100% 38%, 0 62%)', transform: `translate(${-d * 0.5}px, ${-d}px)`}}>{out}</div>
          <div style={{...full, clipPath: 'polygon(0 62%, 100% 38%, 100% 100%, 0 100%)', transform: `translate(${d * 0.5}px, ${d}px)`}}>{out}</div>
        </>
      );
    }
    case 'softZoom': {
      // la carte finale s'efface en s'agrandissant ; le flyer se pose
      const e = smooth(p);
      return (
        <>
          <div style={full}>{inn}</div>
          <div style={{...full, opacity: 1 - e, transform: `scale(${1 + 0.12 * e})`, filter: `brightness(${1 + 0.4 * Math.sin(Math.PI * p)})`}}>{out}</div>
        </>
      );
    }
    case 'pushUp': {
      const e = smooth(p);
      return (
        <>
          <div style={{...full, transform: `translateY(${-e * H}px)`}}>{out}</div>
          <div style={{...full, transform: `translateY(${(1 - e) * H}px)`, boxShadow: '0 -20px 60px rgba(0,0,0,0.6)'}}>{inn}</div>
        </>
      );
    }
  }
};

type Box = {w: number; x: number; y: number};
const lerpBox = (a: Box, b: Box, k: number): Box => ({w: a.w + (b.w - a.w) * k, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});

/** logo LYNSTYL, 100 %, toute la vidéo : dans la bande ; géant sur les lignes 2 et 15 et sur la carte finale ; revient dans la bande pour la boucle */
const Logo: React.FC<{t: number}> = ({t}) => {
  const band: Box = {w: LAYOUT.logo.width, x: LAYOUT.logo.x, y: LAYOUT.logo.y};
  const brand: Box = {w: LAYOUT.logoBrand.width, x: LAYOUT.logoBrand.x, y: LAYOUT.logoBrand.y};
  const end: Box = {w: LAYOUT.logoEnd.width, x: LAYOUT.logoEnd.x, y: LAYOUT.logoEnd.y};
  let cur = band;
  SCENES.forEach((sc, i) => {
    const a = SCENE_STARTS[i];
    const b = sceneEnd(i);
    if (sc.kind === 'brand' && t >= a - 0.2 && t < b + 0.3) {
      cur = lerpBox(band, brand, smooth(clamp((t - a + 0.2) / 0.6)) * (1 - smooth(clamp((t - b + 0.2) / 0.5))));
    }
    if (sc.kind === 'end' && t >= a) {
      cur = lerpBox(band, end, smooth(clamp((t - a) / 0.8)));
    }
  });
  // flyer de fin : le logo superposé s'efface (le flyer porte déjà le logo) puis revient dans la bande avec la boucle
  const [pre, post] = windowOf('softZoom');
  const loopK = smooth(clamp((t - (TOTAL - VIDEO.loopBlend)) / VIDEO.loopBlend));
  let op = 1;
  if (t >= OUTRO_START - pre) {
    op = t >= TOTAL - VIDEO.loopBlend ? loopK : 1 - clamp((t - (OUTRO_START - pre)) / (pre + post));
    if (t >= TOTAL - VIDEO.loopBlend) cur = band;
  }
  if (op <= 0) return null;
  return (
    <Img src={staticFile('v/logo-trim.png')} style={{position: 'absolute', opacity: op, left: cur.x, top: cur.y, width: cur.w, height: cur.w * LAYOUT.logoRatio,
      filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.6))'}} />
  );
};

export const Robes: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / fps;

  let content: React.ReactNode = null;
  for (let k = 1; k < SCENES.length && !content; k++) {
    const kind = SCENES[k].transitionIn!;
    const [pre, post] = windowOf(kind);
    const S = SCENE_STARTS[k];
    if (t >= S - pre && t < S + post) {
      const p = clamp((t - (S - pre)) / (pre + post));
      content = renderTransition(kind, {out: <Scene i={k - 1} t={t} />, inn: <Scene i={k} t={t} />, p, t});
    }
  }
  if (!content) {
    let i = 0;
    SCENE_STARTS.forEach((s, k) => {
      if (t >= s) i = k;
    });
    content = <Scene i={i} t={t} />;
  }
  // boucle : la dernière image rejoint la première
  const loop = smooth(clamp((t - (TOTAL - VIDEO.loopBlend)) / VIDEO.loopBlend));

  const musicVol = (f: number) => (speaking(f / fps) ? SOUND.musicVolumeUnderVoice : SOUND.musicVolumeAlone);
  return (
    <AbsoluteFill style={{background: PALETTE.night}}>
      {content}
      {loop > 0 && <AbsoluteFill style={{opacity: loop}}><HookScene t={0} /></AbsoluteFill>}
      {/* grain léger, dans la bande du haut seulement (jamais sur les robes ni sur le texte des flyers) */}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `inset(0 0 ${H - BAND}px 0)`}}>
        <Grain opacity={0.05} />
      </div>
      <Logo t={t} />

      {AUDIO_SEGMENTS.map((s, k) => (
        <Sequence key={k} from={s.from} durationInFrames={s.endAt - s.startFrom}>
          <Audio src={staticFile(SOUND.voice)} startFrom={s.startFrom} endAt={s.endAt} />
        </Sequence>
      ))}
      {SOUND.music && <Audio src={staticFile(SOUND.music)} volume={musicVol} loop />}
      {SOUND.lookSfx &&
        SCENES.map((sc, i) =>
          sc.kind === 'robe' ? (
            <Sequence key={`sfx${i}`} from={Math.max(0, Math.round((SCENE_STARTS[i] - 0.15) * fps))} durationInFrames={Math.round(2 * fps)}>
              <Audio src={staticFile(SOUND.lookSfx!)} volume={SOUND.sfxVolume} />
            </Sequence>
          ) : null,
        )}
    </AbsoluteFill>
  );
};
