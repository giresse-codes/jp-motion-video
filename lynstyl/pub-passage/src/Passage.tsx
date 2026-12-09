import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {END, LOOKS, PALETTE, SMALL_LOGO_UNTIL_LINE, SOUND, SAFE, Transition, VIDEO} from './config';
import {SCENE_STARTS, TOTAL, TOTAL_FRAMES, lineStart, speaking} from './timing';
import {loadFonts} from './fonts';
import {Scene} from './scenes';
import {Dust, Grain, H, W, clamp, easeIn, easeOut, smooth} from './stage';

loadFonts();

const fps = VIDEO.fps;
// fenêtre de transition autour du début de ligne S : [S - PRE, S + POST].
// Le nouveau look est déjà visible sur l'image du début de ligne.
const PRE = 0.36;
const POST = 0.32;
// instant de « coupe » des transitions franches (rideau fermé, éclair) : juste avant le début de ligne
const CUT = 0.42;

const TRANSITIONS: Transition[] = [...LOOKS.map((l) => l.transitionIn), END.transitionIn];

type TP = {out: React.ReactNode; inn: React.ReactNode; p: number};
const full: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden'};

const velvet = (side: 'l' | 'r'): React.CSSProperties => ({
  position: 'absolute', top: 0, height: H, width: W / 2 + 40, [side === 'l' ? 'left' : 'right']: 0,
  background: `repeating-linear-gradient(90deg, #4a0d16 0px, #7a1626 34px, #3a0910 70px, #651220 104px), #4a0d16`,
  boxShadow: side === 'l' ? 'inset -30px 0 60px rgba(0,0,0,0.6), 10px 0 40px rgba(0,0,0,0.6)' : 'inset 30px 0 60px rgba(0,0,0,0.6), -10px 0 40px rgba(0,0,0,0.6)',
  borderLeft: side === 'r' ? `6px solid ${PALETTE.gold}` : undefined,
  borderRight: side === 'l' ? `6px solid ${PALETTE.gold}` : undefined,
});

const renderTransition = (kind: Transition, {out, inn, p}: TP, t: number): React.ReactNode => {
  switch (kind) {
    case 'curtain': {
      // le rideau se ferme sur le hook puis s'ouvre sur le look
      const close = easeIn(clamp(p / CUT), 2);
      const open = easeOut(clamp((p - CUT - 0.03) / (1 - CUT - 0.03)), 3);
      const cover = p < CUT ? close : 1 - open;
      return (
        <>
          <div style={full}>{p < CUT ? out : inn}</div>
          <div style={{...velvet('l'), transform: `translateX(${-(1 - cover) * (W / 2 + 60)}px) skewX(${(1 - cover) * -4}deg)`}} />
          <div style={{...velvet('r'), transform: `translateX(${(1 - cover) * (W / 2 + 60)}px) skewX(${(1 - cover) * 4}deg)`}} />
        </>
      );
    }
    case 'goldSweep': {
      const x = interpolate(p, [0, 1], [-0.25, 1.25]) * W;
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, clipPath: `inset(0 ${Math.max(0, W - x)}px 0 0)`}}>{inn}</div>
          <div style={{position: 'absolute', top: -200, left: x - 160, width: 320, height: H + 400, transform: 'rotate(8deg)',
            background: 'linear-gradient(90deg, rgba(243,220,156,0), rgba(255,240,200,0.95) 50%, rgba(243,220,156,0))', mixBlendMode: 'screen', filter: 'blur(8px)'}} />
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
            const s = easeOut(clamp(p * 1.6 - k * 0.07), 2);
            return (
              <div key={k} style={{...full, clipPath: `inset(0 ${W - (k + 1) * sw + (sw * (1 - s)) / 2}px 0 ${k * sw + (sw * (1 - s)) / 2}px)`}}>
                {inn}
              </div>
            );
          })}
        </>
      );
    }
    case 'shutter': {
      const flash = p < CUT ? easeIn(clamp((p - CUT + 0.18) / 0.18), 2) : Math.max(0, 1 - (p - CUT) / 0.13);
      const blades = p < CUT ? easeIn(clamp(p / CUT), 2) : 1 - easeOut(clamp((p - CUT) / 0.3));
      return (
        <>
          <div style={full}>{p < CUT ? out : inn}</div>
          <div style={{position: 'absolute', left: 0, top: 0, width: W, height: (H / 2) * blades, background: '#000'}} />
          <div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: (H / 2) * blades, background: '#000'}} />
          <div style={{...full, background: '#FFF8EA', opacity: flash * 0.95}} />
        </>
      );
    }
    case 'whipPan': {
      const pp = clamp(p / 0.8);
      const e = smooth(pp);
      const blur = Math.sin(Math.PI * pp) * 26;
      return (
        <div style={{...full, filter: `blur(${blur}px)`}}>
          <div style={{...full, transform: `translateX(${-e * W}px)`}}>{out}</div>
          <div style={{...full, transform: `translateX(${(1 - e) * W}px)`}}>{inn}</div>
        </div>
      );
    }
    case 'zoomThrough': {
      const e = easeIn(p, 2);
      return (
        <>
          <div style={{...full, transform: `scale(${0.7 + 0.3 * easeOut(p)})`, opacity: clamp(p * 2.2)}}>{inn}</div>
          <div style={{...full, transform: `scale(${1 + 3 * e})`, opacity: 1 - clamp((p - 0.2) * 2), filter: `blur(${e * 12}px)`}}>{out}</div>
        </>
      );
    }
    case 'circle': {
      const rr = easeOut(p, 3) * 1250;
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, clipPath: `circle(${rr}px at 50% 46%)`}}>{inn}</div>
          <div style={{position: 'absolute', left: W / 2 - rr, top: H * 0.46 - rr, width: rr * 2, height: rr * 2, borderRadius: '50%',
            border: `5px solid ${PALETTE.gold}`, opacity: 1 - p, boxShadow: `0 0 40px ${PALETTE.gold}`}} />
        </>
      );
    }
    case 'magazine': {
      const e = smooth(p);
      return (
        <div style={{...full, perspective: 2200}}>
          <div style={full}>{inn}</div>
          <div style={{...full, transformOrigin: 'left center', transform: `rotateY(${-e * 100}deg)`, boxShadow: `0 0 80px rgba(0,0,0,${0.7 * e})`}}>
            {out}
            <div style={{...full, background: `linear-gradient(90deg, rgba(0,0,0,0) 40%, rgba(0,0,0,${0.6 * e}))`}} />
          </div>
          <div style={{...full, background: `linear-gradient(90deg, rgba(0,0,0,${0.45 * (1 - e)}), rgba(0,0,0,0) 40%)`}} />
        </div>
      );
    }
    case 'filmStrip': {
      const s = 0.8 + 0.2 * (1 - Math.sin(Math.PI * p));
      const e = smooth(p);
      const gap = 60;
      const perf = Array.from({length: 26}).map((_, k) => k);
      return (
        <div style={{...full, background: '#050406'}}>
          <div style={{...full, transform: `scale(${s})`}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translateY(${-e * (H + gap)}px)`}}>
              <div style={full}>{out}</div>
              <div style={{...full, top: H + gap}}>{inn}</div>
              {[-70, W + 18].map((x) =>
                perf.map((k) => (
                  <div key={`${x}-${k}`} style={{position: 'absolute', left: x, top: -200 + k * 160, width: 52, height: 84, borderRadius: 10, background: '#e8dcc0', opacity: 0.85}} />
                )),
              )}
            </div>
          </div>
        </div>
      );
    }
    case 'goldDust': {
      const e = easeOut(p, 2);
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, opacity: e, filter: `blur(${(1 - e) * 18}px) brightness(${1 + (1 - e) * 0.6})`}}>{inn}</div>
          <div style={{...full, opacity: Math.sin(Math.PI * p)}}>
            <Dust t={t * 3} count={160} seed="burst" colors={['#FFF1C8', '#F3DC9C', '#C9A04E']} speed={5} />
          </div>
        </>
      );
    }
    case 'diagonalSplit': {
      const e = easeIn(p, 2.2);
      const d = e * 1400;
      return (
        <>
          <div style={full}>{inn}</div>
          <div style={{...full, clipPath: 'polygon(0 0, 100% 0, 100% 38%, 0 62%)', transform: `translate(${-d * 0.5}px, ${-d}px)`}}>{out}</div>
          <div style={{...full, clipPath: 'polygon(0 62%, 100% 38%, 100% 100%, 0 100%)', transform: `translate(${d * 0.5}px, ${d}px)`}}>{out}</div>
          <div style={{position: 'absolute', left: -100, top: H / 2 - 3, width: W + 200, height: 6, background: PALETTE.goldLight,
            transform: 'rotate(-12.4deg)', opacity: Math.sin(Math.PI * clamp(p * 1.4)), boxShadow: `0 0 30px ${PALETTE.gold}`}} />
        </>
      );
    }
  }
};

const SmallLogo: React.FC<{t: number}> = ({t}) => {
  const until = lineStart(SMALL_LOGO_UNTIL_LINE);
  const op = 0.7 * clamp((until - t) / 0.3) * clamp((t - 0.2) / 0.3);
  if (op <= 0) return null;
  return <Img src={staticFile('logo.png')} style={{position: 'absolute', right: 44, top: SAFE.top + 16, width: 132, opacity: op}} />;
};

export const Passage: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / fps;

  // scène courante + transition éventuelle
  let content: React.ReactNode;
  const nextIdx = SCENE_STARTS.findIndex((s, k) => k > 0 && t >= s - PRE && t < s + POST);
  if (nextIdx > 0) {
    const S = SCENE_STARTS[nextIdx];
    const p = clamp((t - (S - PRE)) / (PRE + POST));
    content = renderTransition(TRANSITIONS[nextIdx - 1], {out: <Scene i={nextIdx - 1} t={t} />, inn: <Scene i={nextIdx} t={t} />, p}, t);
  } else {
    let i = 0;
    SCENE_STARTS.forEach((s, k) => {
      if (t >= s) i = k;
    });
    content = <Scene i={i} t={t} />;
  }

  // boucle : la dernière image rejoint la toute première
  const loopStart = TOTAL - VIDEO.loopBlend;
  const lastT = (TOTAL_FRAMES - 1) / fps;
  const loopA = t >= loopStart ? clamp((t - loopStart) / (lastT - loopStart)) : 0;

  // musique (si fournie) baissée sous la voix
  const musicVol = (f: number) => (speaking(f / fps) ? SOUND.musicVolumeUnderVoice : SOUND.musicVolumeAlone);

  return (
    <AbsoluteFill style={{background: PALETTE.night}}>
      {content}
      <SmallLogo t={t} />
      {loopA > 0 && (
        <AbsoluteFill style={{opacity: smooth(loopA)}}>
          <Scene i={0} t={0} />
        </AbsoluteFill>
      )}
      <Grain opacity={0.07} />

      <Audio src={staticFile(SOUND.voice)} />
      {SOUND.music && <Audio src={staticFile(SOUND.music)} volume={musicVol} loop />}
      {SOUND.lookSfx.map((s, k) =>
        s ? (
          <Sequence key={k} from={Math.max(0, Math.round((SCENE_STARTS[k + 1] - 0.05) * fps))}>
            <Audio src={staticFile(s)} volume={SOUND.sfxVolume} />
          </Sequence>
        ) : null,
      )}
    </AbsoluteFill>
  );
};
