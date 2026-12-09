import React from 'react';
import {AbsoluteFill, Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {INSPI, LAYOUT, PALETTE, SCENES, SOUND, Transition, VIDEO} from './config';
import {AUDIO_SEGMENTS, SCENE_STARTS, speaking} from './timing';
import {SANS, SERIF, loadFonts} from './fonts';
import {GoldCurtain, Scene, springAt} from './scenes';
import {Dust, Grain, H, Sparkle, W, clamp, easeIn, easeOut, smooth} from './stage';

loadFonts();

const fps = VIDEO.fps;
const TR = VIDEO.transition;
// fenêtre de chaque transition autour du début de ligne S : [S - pre, S + post] ; le nouveau look est déjà là au début de ligne
const windowOf = (k: Transition): [number, number] => (k === 'goldCurtain' ? [TR, 0] : k === 'shutter' ? [TR * 0.5, TR * 0.5] : [TR * 0.4, TR * 0.6]);

type TP = {out: React.ReactNode; inn: React.ReactNode; p: number; t: number};
const full: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: W, height: H, overflow: 'hidden'};

const renderTransition = (kind: Transition, {out, inn, p, t}: TP): React.ReactNode => {
  switch (kind) {
    case 'goldSweep': {
      const x = interpolate(p, [0, 1], [-0.25, 1.25]) * W;
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, clipPath: `inset(0 ${Math.max(0, W - x)}px 0 0)`}}>{inn}</div>
          <div style={{position: 'absolute', top: -200, left: x - 150, width: 300, height: H + 400, transform: 'rotate(8deg)',
            background: 'linear-gradient(90deg, rgba(243,220,156,0), rgba(255,240,200,0.9) 50%, rgba(243,220,156,0))', mixBlendMode: 'screen', filter: 'blur(8px)'}} />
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
    case 'whipPan': {
      const e = smooth(p);
      return (
        <div style={{...full, filter: `blur(${Math.sin(Math.PI * p) * 24}px)`}}>
          <div style={{...full, transform: `translateX(${-e * W}px)`}}>{out}</div>
          <div style={{...full, transform: `translateX(${(1 - e) * W}px)`}}>{inn}</div>
        </div>
      );
    }
    case 'zoomThrough': {
      const e = easeIn(p, 2);
      return (
        <>
          <div style={{...full, transform: `scale(${0.75 + 0.25 * easeOut(p)})`, opacity: clamp(p * 2.2)}}>{inn}</div>
          <div style={{...full, transform: `scale(${1 + 2.5 * e})`, opacity: 1 - clamp((p - 0.2) * 2), filter: `blur(${e * 10}px)`}}>{out}</div>
        </>
      );
    }
    case 'circle': {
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
    case 'filmStrip': {
      const s = 0.82 + 0.18 * (1 - Math.sin(Math.PI * p));
      const e = smooth(p);
      const gap = 60;
      return (
        <div style={{...full, background: '#050406'}}>
          <div style={{...full, transform: `scale(${s})`}}>
            <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `translateY(${-e * (H + gap)}px)`}}>
              <div style={full}>{out}</div>
              <div style={{...full, top: H + gap}}>{inn}</div>
              {[-70, W + 18].map((x) =>
                Array.from({length: 26}).map((_, k) => (
                  <div key={`${x}-${k}`} style={{position: 'absolute', left: x, top: -200 + k * 160, width: 52, height: 84, borderRadius: 10, background: '#e8dcc0', opacity: 0.85}} />
                )),
              )}
            </div>
          </div>
        </div>
      );
    }
    case 'goldCurtain': {
      // le rideau doré se ferme sur la photo-09 ; la scène suivante commence rideau fermé
      return (
        <>
          <div style={full}>{out}</div>
          <GoldCurtain cover={easeIn(p, 2)} />
        </>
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
    case 'pushUp': {
      const e = smooth(p);
      return (
        <>
          <div style={{...full, transform: `translateY(${-e * H}px)`}}>{out}</div>
          <div style={{...full, transform: `translateY(${(1 - e) * H}px)`, boxShadow: '0 -20px 60px rgba(0,0,0,0.6)'}}>{inn}</div>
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
    case 'irisRect': {
      const e = easeOut(p, 3);
      const ix = (1 - e) * W * 0.5;
      const iy = (1 - e) * H * 0.5;
      return (
        <>
          <div style={full}>{out}</div>
          <div style={{...full, clipPath: `inset(${iy}px ${ix}px ${iy}px ${ix}px)`}}>{inn}</div>
          <div style={{position: 'absolute', left: ix, top: iy, width: W - 2 * ix, height: H - 2 * iy, border: `4px solid ${PALETTE.gold}`, opacity: 1 - p}} />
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
    case 'spinZoom': {
      const e = smooth(p);
      return (
        <>
          <div style={{...full, opacity: e, transform: `scale(${1.12 - 0.12 * e}) rotate(${(1 - e) * 4}deg)`}}>{inn}</div>
          <div style={{...full, opacity: 1 - e, transform: `scale(${1 - 0.25 * e}) rotate(${-e * 8}deg)`}}>{out}</div>
        </>
      );
    }
    case 'crossBlur': {
      const e = smooth(p);
      return (
        <>
          <div style={{...full, filter: `blur(${e * 16}px)`}}>{out}</div>
          <div style={{...full, opacity: e, filter: `blur(${(1 - e) * 16}px)`}}>{inn}</div>
        </>
      );
    }
    case 'fadeToLogo': {
      const e = smooth(p);
      return (
        <>
          <div style={full}>{inn}</div>
          <div style={{...full, opacity: 1 - e, filter: `brightness(${1 + e * 0.5})`}}>{out}</div>
          <div style={{...full, opacity: Math.sin(Math.PI * p) * 0.6}}><Dust t={t * 2} count={90} seed="fin-or" colors={['#FFF1C8', '#F3DC9C']} speed={3} /></div>
        </>
      );
    }
  }
};

/** logo LYNSTYL, 100 %, toute la vidéo : géant au centre (éclat or), posé dans la bande, géant à la fin */
const Logo: React.FC<{t: number}> = ({t}) => {
  const {x, y, width} = LAYOUT.logo;
  const intro = LAYOUT.introLogo;
  const big = {w: 700, x: (W - 700) / 2, y: 520};
  const endT = SCENE_STARTS[SCENES.length - 1];
  const end = {w: 600, x: (W - 600) / 2, y: 70};
  let cur = {w: width, x, y};
  if (t < intro + 0.6) {
    const k = smooth(clamp((t - intro) / 0.6));
    cur = {w: big.w + (width - big.w) * k, x: big.x + (x - big.x) * k, y: big.y + (y - big.y) * k};
  } else if (t >= endT) {
    const k = smooth(clamp((t - endT) / 0.8));
    cur = {w: width + (end.w - width) * k, x: x + (end.x - x) * k, y: y + (end.y - y) * k};
  }
  const burst = t < intro ? Math.max(0, Math.sin(Math.PI * clamp(t / 0.9))) : 0;
  const ratio = 1097 / 1114;
  return (
    <>
      {burst > 0 && (
        <div style={{position: 'absolute', left: W / 2 - 600, top: big.y + big.w * ratio * 0.5 - 600, width: 1200, height: 1200, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,236,190,0.75), rgba(201,160,78,0.25) 35%, rgba(201,160,78,0) 65%)', opacity: burst, mixBlendMode: 'screen'}} />
      )}
      <Img src={staticFile('v2/logo-trim.png')} style={{position: 'absolute', left: cur.x, top: cur.y, width: cur.w, height: cur.w * ratio,
        filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.55))'}} />
      <Sparkle x={big.x + big.w * 0.78} y={big.y + 120} t={t} t0={0.15} dur={0.8} size={180} />
    </>
  );
};

/** pastille INSPIRATIONS, fixe pendant tout le segment ; sous-ligne dans la langue de la voix */
const InspiOverlay: React.FC<{t: number}> = ({t}) => {
  const idx = SCENES.map((s, k) => (s.kind === 'inspi' ? k : -1)).filter((k) => k >= 0);
  const a = SCENE_STARTS[idx[0]];
  const b = SCENE_STARTS[idx[idx.length - 1] + 1];
  if (t < a - 0.3 || t > b + 0.3) return null;
  const op = clamp((t - a) / 0.3) * clamp((b - t) / 0.3);
  const s = springAt(t, a, 12);
  let cur = idx[0];
  idx.forEach((k) => {
    if (t >= SCENE_STARTS[k]) cur = k;
  });
  const lang = SCENES[cur].lang ?? 'fr';
  const sw = clamp((t - SCENE_STARTS[cur]) / 0.3);
  const prevLang = cur > idx[0] ? SCENES[cur - 1].lang : lang;
  const subText = (l?: string) => (l === 'en' ? INSPI.subEn : INSPI.subFr);
  return (
    <div style={{position: 'absolute', left: LAYOUT.panel.x, top: 70, width: LAYOUT.panel.width, opacity: op}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: '14px 28px 14px 18px', borderRadius: 999, background: PALETTE.gold,
        transform: `scale(${0.8 + 0.2 * s})`, transformOrigin: 'left center'}}>
        <div style={{width: 12, height: 12, borderRadius: 99, background: PALETTE.night}} />
        <span style={{fontFamily: SANS, fontWeight: 500, fontSize: 30, letterSpacing: 6, color: PALETTE.night}}>{INSPI.pill}</span>
      </div>
      <div style={{position: 'relative', height: 60, marginTop: 18, marginLeft: 6}}>
        {prevLang !== lang && sw < 1 && (
          <div style={{position: 'absolute', fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, color: PALETTE.goldLight, opacity: 1 - sw}}>{subText(prevLang)}</div>
        )}
        <div style={{position: 'absolute', fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, color: PALETTE.goldLight, opacity: prevLang !== lang ? sw : 1}}>
          {subText(lang)}
        </div>
      </div>
    </div>
  );
};

export const Passage: React.FC = () => {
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

  const musicVol = (f: number) => (speaking(f / fps) ? SOUND.musicVolumeUnderVoice : SOUND.musicVolumeAlone);
  return (
    <AbsoluteFill style={{background: PALETTE.night}}>
      {content}
      {/* grain léger, dans la bande du haut seulement (jamais sur la tenue) */}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `inset(0 0 ${H - LAYOUT.bandBottom}px 0)`}}>
        <Grain opacity={0.06} />
      </div>
      <InspiOverlay t={t} />
      <Logo t={t} />

      {AUDIO_SEGMENTS.map((s, k) => (
        <Sequence key={k} from={s.from} durationInFrames={s.endAt - s.startFrom}>
          <Audio src={staticFile(SOUND.voice)} startFrom={s.startFrom} endAt={s.endAt} />
        </Sequence>
      ))}
      {SOUND.music && <Audio src={staticFile(SOUND.music)} volume={musicVol} loop />}
    </AbsoluteFill>
  );
};
