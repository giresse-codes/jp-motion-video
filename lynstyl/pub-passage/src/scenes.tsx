import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {BRAND, CURTAIN_TEXT, HOOK, LAYOUT, PALETTE, SCENES, Scene as SceneCfg, VIDEO} from './config';
import {SCENE_STARTS, cue, lineStart, sceneEnd, wordAfter} from './timing';
import {CORMORANT, SANS, SERIF} from './fonts';
import {Dust, H, Sparkle, Spotlight, W, clamp, easeIn, easeOut, smooth} from './stage';
import photos from './photos.json';

const fps = VIDEO.fps;
const BAND = LAYOUT.bandBottom;
const VH = H - BAND; // hauteur de la zone photo
const P = photos as unknown as Record<string, {w: number; h: number; face: [number, number]}>;

export const springAt = (t: number, t0: number, damping = 13, mass = 0.8) =>
  t < t0 ? 0 : spring({frame: (t - t0) * fps, fps, config: {damping, mass, stiffness: 120}});

// ============================================================================ caméra
type Pose = {s: number; x: number; y: number};
/** taille « plan d'ensemble » : pleine largeur, tenue entière (réduite seulement si la photo est plus haute que la zone) */
export const fitSize = (photo: string) => {
  const {w, h} = P[photo];
  let bw = W;
  let bh = (W * h) / w;
  if (bh > VH) {
    bw *= VH / bh;
    bh = VH;
  }
  return {bw, bh};
};
const place = (photo: string, s: number, fx: number, fy: number, ty: number, wm: SceneCfg['watermarks']): Pose => {
  const {bw, bh} = fitSize(photo);
  const w = bw * s;
  const h = bh * s;
  const axis = (size: number, view: number, f: number, target: number, boxes: [number, number][]) => {
    if (size <= view) return (view - size) / 2;
    let lo = view - size;
    let hi = 0;
    for (const [b0, b1] of boxes) {
      lo = Math.max(lo, -b0 * size); // bord gauche/haut du filigrane dans le cadre
      hi = Math.min(hi, view - b1 * size); // bord droit/bas du filigrane dans le cadre
    }
    return Math.min(hi, Math.max(lo, target * view - f * size));
  };
  const boxes = wm ?? [];
  return {
    s,
    x: axis(w, W, fx, 0.5, boxes.map((b) => [b[0], b[2]])),
    y: axis(h, VH, fy, ty, boxes.map((b) => [b[1], b[3]])),
  };
};
const lerpPose = (a: Pose, b: Pose, k: number): Pose => ({s: a.s + (b.s - a.s) * k, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});

/** plan d'ensemble -> montée douce vers le visage -> pause -> descente jusqu'aux pieds -> retour au plan d'ensemble */
export const cameraAt = (sc: SceneCfg, lt: number, dur: number, still = false): Pose => {
  const photo = sc.photo!;
  const wide = place(photo, 1, 0.5, 0.5, 0.5, sc.watermarks);
  if (still) return wide;
  const Z = 1 + (LAYOUT.maxZoom - 1) * clamp((dur - 2.5) / 3.5);
  const [fx, fy] = P[photo].face;
  const face = place(photo, Z, fx, fy + 0.05, 0.3, sc.watermarks);
  const feet = place(photo, Z, fx, 0.95, 0.8, sc.watermarks);
  const u = clamp(lt / dur);
  const seg = (a: number, b: number) => smooth(clamp((u - a) / (b - a)));
  if (u < 0.1) return wide;
  if (u < 0.34) return lerpPose(wide, face, seg(0.1, 0.34));
  if (u < 0.46) return face;
  if (u < 0.74) return lerpPose(face, feet, seg(0.46, 0.74));
  return lerpPose(feet, wide, seg(0.74, 0.98));
};

const PhotoView: React.FC<{sc: SceneCfg; pose: Pose; frame?: number; opacity?: number}> = ({sc, pose, frame = 0, opacity = 1}) => {
  const {bw, bh} = fitSize(sc.photo!);
  const w = bw * pose.s;
  const h = bh * pose.s;
  const per = 2 * (w + h + 24);
  return (
    <div style={{position: 'absolute', left: 0, top: BAND, width: W, height: VH, overflow: 'hidden', opacity}}>
      <Img src={staticFile(`v2/${sc.photo}.jpg`)}
        style={{position: 'absolute', left: pose.x, top: pose.y, width: w, height: h, boxShadow: '0 0 60px rgba(0,0,0,0.65)'}} />
      {frame > 0 && (
        // fin cadre or qui se dessine, AUTOUR de la photo (jamais sur la tenue)
        <svg width={W} height={VH} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={pose.x - 12} y={pose.y - 12} width={w + 24} height={h + 24} fill="none" stroke={PALETTE.gold} strokeWidth={3}
            strokeDasharray={per} strokeDashoffset={per * (1 - frame)} />
        </svg>
      )}
    </div>
  );
};

// ============================================================================ bande du haut
const BandBg: React.FC<{sc: SceneCfg; t: number; i: number}> = ({sc, t, i}) => {
  const toghu = sc.treatment === 'toghu';
  return (
    <>
      <Img src={staticFile(`v2/bg-${sc.photo ?? 'photo-10'}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
      {toghu && <AbsoluteFill style={{background: 'rgba(3,2,4,0.55)'}} />}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: BAND,
        background: toghu
          ? 'linear-gradient(to bottom, #050304 0%, rgba(20,6,8,0.92) 100%)'
          : `linear-gradient(to bottom, rgba(7,12,30,0.96) 0%, rgba(14,26,58,0.86) 100%)`,
        boxShadow: `0 2px 0 rgba(201,160,78,0.55)`}} />
      <Spotlight t={t} phase={i * 1.7} strength={toghu ? 0.5 : 0.75} />
    </>
  );
};

/** mot géant, contour or, remplissage 15 %, dans la bande du haut uniquement */
const BigWord: React.FC<{text: string; t: number; t0: number; i: number}> = ({text, t, t0, i}) => {
  const size = Math.min(300, 1040 / (text.length * 0.94));
  const k = easeOut((t - t0 - 0.05) / 1.0);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: BAND, overflow: 'hidden', pointerEvents: 'none'}}>
      <div style={{position: 'absolute', left: -100, width: W + 200, top: (BAND - size) / 2 + size * 0.06, textAlign: 'center', whiteSpace: 'nowrap',
        fontFamily: SERIF, fontWeight: 900, fontSize: size, lineHeight: 1, color: 'rgba(201,160,78,0.15)', WebkitTextStroke: `2.5px ${PALETTE.gold}`,
        opacity: 0.5 * k, transform: `translateX(${(1 - k) * 90 * (i % 2 ? -1 : 1) + (t - t0) * (i % 2 ? 6 : -6)}px)`}}>
        {text}
      </div>
    </div>
  );
};

const BandDust: React.FC<{t: number; seed: string; sparks?: boolean}> = ({t, seed, sparks}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `inset(0 0 ${H - BAND}px 0)`}}>
    {sparks
      ? <Dust t={t} count={70} seed={seed} sparks colors={['#F3DC9C', '#E2482C', '#F08A24', '#C9A04E']} speed={0.8} />
      : <Dust t={t} count={34} seed={seed} />}
  </div>
);

/** pastille (étiquette) dans la zone de texte à droite du logo : entrée en ressort, sortie avec léger écrasement */
export const Pill: React.FC<{text: string; sub?: string; t: number; t0: number; t1: number; top: number; small?: boolean}> = ({text, sub, t, t0, t1, top, small}) => {
  const s = springAt(t, t0, 11, 0.7);
  const out = clamp((t - (t1 - 0.3)) / 0.25);
  const subIn = springAt(t, t0 + 0.35, 16);
  return (
    <div style={{position: 'absolute', left: LAYOUT.panel.x, top, width: LAYOUT.panel.width, transformOrigin: 'left center',
      transform: `translateX(${(1 - s) * -60}px) scale(${(0.75 + 0.25 * s) * (1 + 0.1 * out)}, ${(0.75 + 0.25 * s) * (1 - 0.5 * out)})`,
      opacity: clamp(s * 1.5) * (1 - out)}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 14, padding: small ? '10px 22px 10px 16px' : '14px 26px 14px 18px', borderRadius: 999,
        background: small ? 'rgba(14,26,58,0.55)' : 'rgba(14,26,58,0.9)', border: `${small ? 1.5 : 2}px solid ${PALETTE.gold}`, maxWidth: LAYOUT.panel.width}}>
        <div style={{flex: 'none', width: small ? 9 : 12, height: small ? 9 : 12, borderRadius: 99, background: PALETTE.gold, boxShadow: `0 0 12px ${PALETTE.gold}`}} />
        <span style={{fontFamily: SANS, fontWeight: 500, fontSize: small ? 24 : 28, letterSpacing: small ? 2.5 : 3.5, color: PALETTE.ivory, lineHeight: 1.25}}>{text}</span>
      </div>
      {sub && (
        <div style={{marginTop: 12, marginLeft: 18, fontFamily: SERIF, fontStyle: 'italic', fontSize: 34, color: PALETTE.goldLight, opacity: subIn,
          transform: `translateY(${(1 - subIn) * 16}px)`}}>
          {sub}
        </div>
      )}
    </div>
  );
};

/** slogan, Cormorant or sur nuit, ligne par ligne quand la voix le dit */
export const Slogan: React.FC<{t: number; t0: number; t1: number; x: number; top: number; width: number; size: number; align?: 'left' | 'center'}> =
  ({t, t0, t1, x, top, width, size, align = 'left'}) => {
    const at = [t0, wordAfter('la', t0), wordAfter('aux', t0), wordAfter('et', t0)];
    const out = clamp((t - (t1 - 0.3)) / 0.3);
    return (
      <div style={{position: 'absolute', left: x, top, width, textAlign: align, opacity: 1 - out}}>
        {BRAND.sloganLines.map((s, k) => {
          const a = easeOut((t - at[k]) / 0.45);
          return (
            <div key={k} style={{fontFamily: CORMORANT, fontWeight: k === 0 ? 700 : 600, fontStyle: k === 2 ? 'italic' : 'normal',
              fontSize: k === 0 ? size * 0.9 : size, letterSpacing: k === 0 ? size * 0.12 : 0.5, lineHeight: 1.12,
              color: k === 0 ? PALETTE.gold : PALETTE.goldLight, opacity: a, transform: `translateY(${(1 - a) * 18}px)`,
              textShadow: '0 2px 14px rgba(0,0,0,0.6)'}}>
              {s}
            </div>
          );
        })}
      </div>
    );
  };

// ============================================================================ scènes
const LookScene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const sc = SCENES[i];
  const t0 = SCENE_STARTS[i];
  const t1 = sceneEnd(i);
  const lt = t - t0;
  const first = i === 0;
  const finale = sc.treatment === 'finale';
  // première scène : le logo géant occupe le centre, la photo arrive ensuite
  const photoIn = first ? easeOut((t - 2.2) / 0.4) : 1;
  const camStart = first ? 2.2 : t0;
  const pose = cameraAt(sc, t - camStart, t1 - camStart);
  const labelFrom = first ? lineStart(3) : t0 + 0.25;
  const titleT = cue('tu');
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <BandBg sc={sc} t={t} i={i} />
      {sc.bigWord && (!first || t >= labelFrom) && <BigWord text={sc.bigWord} t={t} t0={first ? labelFrom : t0} i={i} />}
      <BandDust t={t} seed={`d${i}`} sparks={sc.treatment === 'toghu'} />
      {photoIn > 0 && <PhotoView sc={sc} pose={pose} opacity={photoIn} frame={finale ? easeIn(clamp((lt - 0.4) / 1.8), 1.5) : 0} />}

      {first && (
        <>
          {/* noms prononcés, sous le logo géant (avant l'arrivée de la photo) */}
          {HOOK.names.map((n, k) => {
            const a = cue(n.cue);
            const b = k < HOOK.names.length - 1 ? cue(HOOK.names[k + 1].cue) : 2.2;
            if (t < a || t >= b) return null;
            return (
              <div key={k} style={{position: 'absolute', left: 0, width: W, top: 1320, textAlign: 'center', fontFamily: SERIF, fontWeight: 900,
                fontSize: 140, letterSpacing: 6, color: PALETTE.ivory, textShadow: '0 8px 30px rgba(0,0,0,0.6)',
                transform: `scale(${1.2 - 0.2 * easeOut((t - a) / 0.18)})`, opacity: (a === 0 ? 1 : clamp((t - a) / 0.06)) * clamp((b - t) / 0.12)}}>
                {n.text}
              </div>
            );
          })}
          {t >= titleT && t < cue('slogan_l2') && (
            <div style={{position: 'absolute', left: LAYOUT.panel.x, top: 70, width: LAYOUT.panel.width,
              opacity: springAt(t, titleT, 14) * clamp((cue('slogan_l2') - t) / 0.25)}}>
              <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 58, lineHeight: 1.05, color: PALETTE.ivory}}>
                {HOOK.title[0]}<br /><span style={{color: PALETTE.gold}}>{HOOK.title[1]}</span>
              </div>
              <div style={{marginTop: 18, fontFamily: SERIF, fontStyle: 'italic', fontSize: 72, color: PALETTE.goldLight,
                opacity: clamp(springAt(t, cue('do'), 10) * 1.4), transform: `scale(${0.7 + 0.3 * springAt(t, cue('do'), 10)})`, transformOrigin: 'left center'}}>
                {HOOK.titleEn}
              </div>
            </div>
          )}
          {t >= cue('slogan_l2') && t < lineStart(3) && (
            <Slogan t={t} t0={cue('slogan_l2')} t1={lineStart(3)} x={LAYOUT.panel.x} top={58} width={LAYOUT.panel.width} size={62} />
          )}
        </>
      )}
      {sc.label && t >= labelFrom && <Pill text={sc.label} sub={sc.sublabel} t={t} t0={labelFrom} t1={t1} top={sc.sublabel ? 120 : 160} />}
    </AbsoluteFill>
  );
};

const curtainPanel = (side: 'l' | 'r'): React.CSSProperties => ({
  position: 'absolute', top: 0, height: H, width: W / 2 + 40, [side === 'l' ? 'left' : 'right']: 0,
  background: 'repeating-linear-gradient(90deg, #6b4a12 0px, #c9a04e 30px, #7a5514 62px, #e0bd6a 92px, #5e400e 124px)',
  boxShadow: side === 'l' ? 'inset -40px 0 70px rgba(0,0,0,0.55), 12px 0 40px rgba(0,0,0,0.6)' : 'inset 40px 0 70px rgba(0,0,0,0.55), -12px 0 40px rgba(0,0,0,0.6)',
});
/** rideau de velours doré : fermé sur « Et ce n'est pas tout », puis il s'ouvre sur la photo-09 en fond */
export const GoldCurtain: React.FC<{cover: number; text?: number}> = ({cover, text = 0}) => (
  <>
    <div style={{...curtainPanel('l'), transform: `translateX(${-(1 - cover) * (W / 2 + 60)}px) skewX(${(1 - cover) * -3}deg)`}} />
    <div style={{...curtainPanel('r'), transform: `translateX(${(1 - cover) * (W / 2 + 60)}px) skewX(${(1 - cover) * 3}deg)`}} />
    <AbsoluteFill style={{background: `rgba(0,0,0,${0.18 * cover})`}} />
    {text > 0 && (
      <div style={{position: 'absolute', left: 60, width: W - 120, top: 860, textAlign: 'center', fontFamily: CORMORANT, fontWeight: 700, fontSize: 92,
        lineHeight: 1.05, color: '#fff3d0', textShadow: '0 4px 30px rgba(0,0,0,0.75)', opacity: text, transform: `scale(${0.92 + 0.08 * text})`}}>
        {CURTAIN_TEXT}
      </div>
    )}
  </>
);

const CurtainScene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const sc = SCENES[i];
  const t0 = SCENE_STARTS[i];
  const t1 = sceneEnd(i);
  const sl = cue('slogan_l11');
  const openAt = Math.min(sl - 0.15, t0 + 0.85);
  const cover = 1 - easeOut(clamp((t - openAt) / 0.6), 3);
  const text = clamp((t - t0) / 0.15) * clamp((openAt + 0.2 - t) / 0.25);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <BandBg sc={sc} t={t} i={i} />
      <BandDust t={t} seed="rideau" sparks />
      <PhotoView sc={sc} pose={cameraAt(sc, 0, 1, true)} />
      {t >= sl && <Slogan t={t} t0={sl} t1={t1} x={LAYOUT.panel.x} top={58} width={LAYOUT.panel.width} size={62} />}
      {cover > 0 && <GoldCurtain cover={cover} text={text} />}
    </AbsoluteFill>
  );
};

const InspiScene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const sc = SCENES[i];
  const t0 = SCENE_STARTS[i];
  const t1 = sceneEnd(i);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <BandBg sc={sc} t={t} i={i} />
      <BandDust t={t} seed={`i${i}`} />
      <PhotoView sc={sc} pose={cameraAt(sc, t - t0, t1 - t0)} />
      {/* étiquette du look (la pastille INSPIRATIONS, fixe, est posée par-dessus toute la séquence) */}
      <Pill text={sc.label!} t={t} t0={t0 + 0.25} t1={t1} top={272} small />
    </AbsoluteFill>
  );
};

export const EndScene: React.FC<{t: number}> = ({t}) => {
  const i = SCENES.length - 1;
  const t0 = SCENE_STARTS[i];
  const enT = cue('slogan_en_l19');
  const frT = cue('ecris');
  const altT = cue('again');
  const tellT = cue('tell');
  const numIn = springAt(t, t0 + 0.3, 13);
  const arrowX = Math.sin((t - t0) * 5.5) * 18;
  const fadeIn = (a: number, d = 0.45) => easeOut((t - a) / d);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <Img src={staticFile('v2/bg-photo-10.jpg')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 0.55}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(14,26,58,0.35), rgba(5,8,20,0.92))'}} />
      <Spotlight t={t} phase={2} strength={0.8} />
      <Dust t={t} count={60} seed="fin" />
      {/* le logo géant est posé par la couche « logo » (Passage.tsx) */}
      <Slogan t={t} t0={t0} t1={9999} x={60} top={700} width={W - 120} size={64} align="center" />
      <div style={{position: 'absolute', left: 60, width: W - 120, top: 975, textAlign: 'center', fontFamily: CORMORANT, fontStyle: 'italic', fontWeight: 500,
        fontSize: 44, color: PALETTE.ivory, opacity: fadeIn(enT), transform: `translateY(${(1 - fadeIn(enT)) * 16}px)`}}>
        {BRAND.sloganEn}
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: 1062, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 32, letterSpacing: 5,
        color: PALETTE.gold, opacity: fadeIn(frT, 0.35)}}>
        {BRAND.ctaFr}
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: 1110, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22,
        opacity: numIn, transform: `scale(${0.85 + 0.15 * numIn})`}}>
        <svg width={96} height={64} style={{transform: `translateX(${arrowX}px)`, flex: 'none'}}>
          <path d="M4 32 H78 M54 8 L82 32 L54 56" stroke={PALETTE.gold} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{padding: '16px 34px 20px', borderRadius: 26, border: `3px solid ${PALETTE.gold}`, background: 'rgba(7,10,24,0.6)'}}>
          <div style={{fontFamily: SANS, fontWeight: 400, fontSize: 26, letterSpacing: 8, color: PALETTE.goldLight, textAlign: 'center'}}>{BRAND.numberLabel}</div>
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 112, lineHeight: 1.05, color: PALETTE.ivory, letterSpacing: 2, whiteSpace: 'nowrap'}}>{BRAND.whatsapp}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: 1352, textAlign: 'center', fontFamily: SANS, fontWeight: 400, fontSize: 44, letterSpacing: 3,
        color: PALETTE.ivory, opacity: fadeIn(altT, 0.35)}}>
        ou {BRAND.whatsappAlt}
      </div>
      <div style={{position: 'absolute', left: 60, width: W - 120, top: 1428, textAlign: 'center', fontFamily: CORMORANT, fontStyle: 'italic', fontWeight: 600,
        fontSize: 52, color: PALETTE.goldLight, opacity: fadeIn(tellT, 0.35)}}>
        {BRAND.ctaEn}
      </div>
      <Sparkle x={860} y={1150} t={t} t0={t0 + 0.7} dur={0.9} size={120} />
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const k = SCENES[i].kind;
  if (k === 'end') return <EndScene t={t} />;
  if (k === 'curtain') return <CurtainScene i={i} t={t} />;
  if (k === 'inspi') return <InspiScene i={i} t={t} />;
  return <LookScene i={i} t={t} />;
};
