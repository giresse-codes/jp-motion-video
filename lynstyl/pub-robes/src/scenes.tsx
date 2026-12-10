import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {BRAND, HOOK, LAYOUT, Lang, PALETTE, SCENES, Scene as SceneCfg, VIDEO} from './config';
import {SCENE_STARTS, cue, lineStart, sceneEnd, wordAfter} from './timing';
import {CORMORANT, SANS, SERIF} from './fonts';
import {Dust, H, Sparkle, Spotlight, W, clamp, easeOut, smooth} from './stage';
import photos from './photos.json';

const fps = VIDEO.fps;
const BAND = LAYOUT.bandBottom;
const VH = H - BAND; // hauteur de la zone photo
const P = photos as unknown as Record<string, {w: number; h: number}>;

export const springAt = (t: number, t0: number, damping = 13, mass = 0.8) =>
  t < t0 ? 0 : spring({frame: (t - t0) * fps, fps, config: {damping, mass, stiffness: 120}});

// ============================================================================ caméra
type Pose = {s: number; x: number; y: number};
/** plan d'ensemble : pleine largeur, robe entière, aucun recadrage (réduite seulement si la photo est plus haute que la zone) */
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
type Box = [number, number, number, number];
const place = (photo: string, s: number, fx: number, fy: number, ty: number, keepX: Box[], keepY: Box[]): Pose => {
  const {bw, bh} = fitSize(photo);
  const w = bw * s;
  const h = bh * s;
  const axis = (size: number, view: number, f: number, target: number, boxes: [number, number][]) => {
    if (size <= view) return (view - size) / 2;
    let lo = view - size;
    let hi = 0;
    for (const [b0, b1] of boxes) {
      lo = Math.max(lo, -b0 * size); // bord gauche/haut du texte dans le cadre
      hi = Math.min(hi, view - b1 * size); // bord droit/bas du texte dans le cadre
    }
    if (lo > hi) return lo; // texte plus grand que le cadre : on garde son début
    return Math.min(hi, Math.max(lo, target * view - f * size));
  };
  return {
    s,
    x: axis(w, W, fx, 0.5, keepX.map((b) => [b[0], b[2]])),
    y: axis(h, VH, fy, ty, keepY.map((b) => [b[1], b[3]])),
  };
};
const lerpPose = (a: Pose, b: Pose, k: number): Pose => ({s: a.s + (b.s - a.s) * k, x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k});

/** plan large -> montée douce vers le visage -> pause -> descente douce vers l'ourlet et la traîne -> retour au plan large */
export const cameraAt = (sc: SceneCfg, lt: number, dur: number): Pose => {
  const photo = sc.photo!;
  const keep = sc.keep ?? [];
  const wide = place(photo, 1, 0.5, 0.5, 0.5, keep, keep);
  const Z = 1 + (LAYOUT.maxZoom - 1) * clamp((dur - 2.5) / 3.5);
  const [fx, fy] = sc.face ?? [0.5, 0.15];
  const [hx, hy] = sc.hem ?? [0.5, 0.95];
  const face = place(photo, Z, fx, fy + 0.05, 0.3, keep, keep);
  const hem = place(photo, Z, hx, hy, 0.85, keep, []);
  const u = clamp(lt / dur);
  const seg = (a: number, b: number) => smooth(clamp((u - a) / (b - a)));
  if (u < 0.1) return wide;
  if (u < 0.34) return lerpPose(wide, face, seg(0.1, 0.34));
  if (u < 0.46) return face;
  if (u < 0.74) return lerpPose(face, hem, seg(0.46, 0.74));
  return lerpPose(hem, wide, seg(0.74, 0.98));
};

/** flou de visage optionnel (désactivé partout dans config.ts) */
const FaceBlur: React.FC<{sc: SceneCfg; w: number; h: number}> = ({sc, w, h}) =>
  sc.flou?.actif ? (
    <>
      {sc.flou.ellipses.map((e, k) => (
        <div key={k} style={{position: 'absolute', left: (e.cx - e.rx) * w, top: (e.cy - e.ry) * h, width: 2 * e.rx * w, height: 2 * e.ry * h,
          borderRadius: '50%', backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)'}} />
      ))}
    </>
  ) : null;

export const PhotoView: React.FC<{sc: SceneCfg; pose: Pose; opacity?: number}> = ({sc, pose, opacity = 1}) => {
  const {bw, bh} = fitSize(sc.photo!);
  const w = bw * pose.s;
  const h = bh * pose.s;
  return (
    <div style={{position: 'absolute', left: 0, top: BAND, width: W, height: VH, overflow: 'hidden', opacity}}>
      <div style={{position: 'absolute', left: pose.x, top: pose.y, width: w, height: h, boxShadow: '0 0 70px rgba(0,0,0,0.7)'}}>
        <Img src={staticFile(`v/${sc.photo}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: w, height: h}} />
        <FaceBlur sc={sc} w={w} h={h} />
      </div>
    </div>
  );
};

// ============================================================================ fond et bande du haut
export const Backdrop: React.FC<{photo: string; t: number; phase: number; band?: boolean}> = ({photo, t, phase, band = true}) => (
  <>
    <Img src={staticFile(`v/bg-${photo}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
    {band && (
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: BAND,
        background: 'linear-gradient(to bottom, rgba(7,12,30,0.95) 0%, rgba(14,26,58,0.84) 100%)', boxShadow: '0 2px 0 rgba(201,160,78,0.55)'}} />
    )}
    <Spotlight t={t} phase={phase} strength={0.7} />
  </>
);

const BandDust: React.FC<{t: number; seed: string}> = ({t, seed}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `inset(0 0 ${H - BAND}px 0)`}}>
    <Dust t={t} count={30} seed={seed} />
  </div>
);

/** pastille élégante ; le texte suit la langue de la voix (fondu enchaîné au changement) */
const LangPill: React.FC<{texts: {fr: string; en: string}; langAt: (t: number) => {lang: Lang; prev: Lang; since: number}; t: number; t0: number; t1: number}> =
  ({texts, langAt, t, t0, t1}) => {
    const s = springAt(t, t0, 12, 0.7);
    const out = clamp((t - (t1 - 0.3)) / 0.25);
    const {lang, prev, since} = langAt(t);
    const sw = prev === lang ? 1 : clamp((t - since) / 0.35);
    const span = (txt: string, op: number, abs: boolean) => (
      <span style={{position: abs ? 'absolute' : 'relative', left: abs ? 0 : undefined, top: abs ? 0 : undefined, whiteSpace: 'nowrap', opacity: op,
        fontFamily: SANS, fontWeight: 300, fontSize: 30, letterSpacing: 4, color: PALETTE.ivory, lineHeight: 1.25}}>
        {txt}
      </span>
    );
    return (
      <div style={{position: 'absolute', left: LAYOUT.panel.x, top: LAYOUT.labelTop, width: LAYOUT.panel.width, transformOrigin: 'left center',
        transform: `translateX(${(1 - s) * -50}px) scale(${0.8 + 0.2 * s})`, opacity: clamp(s * 1.5) * (1 - out)}}>
        <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '16px 30px 16px 20px', borderRadius: 999,
          background: 'rgba(14,26,58,0.9)', border: `2px solid ${PALETTE.gold}`, boxShadow: '0 6px 24px rgba(0,0,0,0.45)', maxWidth: LAYOUT.panel.width}}>
          <div style={{flex: 'none', width: 12, height: 12, transform: 'rotate(45deg)', background: PALETTE.gold, boxShadow: `0 0 12px ${PALETTE.gold}`}} />
          <span style={{position: 'relative', display: 'inline-block'}}>
            {span(texts[lang], sw, false)}
            {sw < 1 && span(texts[prev], 1 - sw, true)}
          </span>
        </div>
        <div style={{marginTop: 14, marginLeft: 22, height: 2, width: 120 * s, background: PALETTE.gold, opacity: 0.8}} />
      </div>
    );
  };

/** slogan, Cormorant or, ligne par ligne quand la voix le dit */
export const Slogan: React.FC<{t: number; t0: number; t1: number; x: number; top: number; width: number; size: number; align?: 'left' | 'center'; spoken?: boolean}> =
  ({t, t0, t1, x, top, width, size, align = 'left', spoken = true}) => {
    // spoken : chaque ligne apparaît sur son mot (la / aux / et) ; sinon, en cascade depuis t0
    const at = spoken ? [wordAfter('la', t0 - 0.2), wordAfter('aux', t0), wordAfter('et', t0)] : [t0 + 0.3, t0 + 0.55, t0 + 0.8];
    const out = clamp((t - (t1 - 0.3)) / 0.3);
    return (
      <div style={{position: 'absolute', left: x, top, width, textAlign: align, opacity: 1 - out}}>
        {BRAND.slogan.map((s, k) => {
          const a = easeOut((t - at[k]) / 0.45);
          return (
            <div key={k} style={{fontFamily: CORMORANT, fontWeight: k === 0 ? 700 : 600, fontStyle: k === 2 ? 'italic' : 'normal',
              fontSize: k === 0 ? size * 0.9 : size, letterSpacing: k === 0 ? size * 0.12 : 0.5, lineHeight: 1.12,
              color: k === 0 ? PALETTE.gold : PALETTE.goldLight, opacity: a, transform: `translateY(${(1 - a) * 18}px)`, textShadow: '0 2px 14px rgba(0,0,0,0.6)'}}>
              {s}
            </div>
          );
        })}
      </div>
    );
  };

// ============================================================================ scènes
/** ligne 1 : un flash par couleur, le mot géant derrière dans la bande, dans la couleur de la robe */
export const HookScene: React.FC<{t: number}> = ({t}) => {
  const f = HOOK.flashes;
  let k = 0;
  f.forEach((x, j) => {
    if (t >= cue(x.cue)) k = j;
  });
  const fl = f[k];
  const a = cue(fl.cue);
  const sc: SceneCfg = {id: 'hook', kind: 'robe', photo: fl.photo, line: 1};
  const pop = easeOut((t - a) / 0.25);
  const flash = k === 0 ? 0 : Math.max(0, 1 - (t - a) / 0.18);
  const size = Math.min(230, (LAYOUT.panel.width - 20) / (fl.word.length * 0.8));
  const qT = cue(HOOK.questionCue);
  const end = lineStart(2);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <Backdrop photo={fl.photo} t={t} phase={k} />
      {/* mot géant : dans la bande, à droite du logo (jamais sur le logo ni sur la photo) */}
      <div style={{position: 'absolute', left: LAYOUT.panel.x, top: 0, width: LAYOUT.panel.width, height: BAND, overflow: 'hidden', display: 'flex', alignItems: 'center'}}>
        <div style={{width: '100%', textAlign: 'center', whiteSpace: 'nowrap', fontFamily: SERIF, fontWeight: 900, fontSize: size, lineHeight: 1,
          color: fl.color, WebkitTextStroke: `2px ${PALETTE.gold}`, textShadow: '0 6px 26px rgba(0,0,0,0.55)',
          opacity: pop * (t >= qT ? 1 - clamp((t - qT) / 0.25) : 1), transform: `scale(${1.15 - 0.15 * pop})`}}>
          {fl.word}
        </div>
      </div>
      <PhotoView sc={sc} pose={cameraAt(sc, 0, 1)} />
      {t >= qT && (
        <div style={{position: 'absolute', left: LAYOUT.panel.x, top: 120, width: LAYOUT.panel.width, textAlign: 'center', fontFamily: CORMORANT, fontStyle: 'italic', fontWeight: 600,
          fontSize: 76, lineHeight: 1.05, color: PALETTE.goldLight, textShadow: '0 3px 18px rgba(0,0,0,0.8)',
          opacity: springAt(t, qT, 14) * clamp((end - t) / 0.2), transform: `translateY(${(1 - springAt(t, qT, 14)) * 20}px)`}}>
          {HOOK.question}
        </div>
      )}
      {flash > 0 && <AbsoluteFill style={{background: '#FFFDF6', opacity: flash * 0.85}} />}
    </AbsoluteFill>
  );
};

/** lignes 2 et 15 : logo géant (posé par la couche logo) + slogan ; fond flou seul, aucune robe dessous */
const BrandScene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const sc = SCENES[i];
  const t0 = SCENE_STARTS[i];
  const t1 = sceneEnd(i);
  const sl = cue(sc.sloganCue!);
  const en = sc.line === 15 ? cue('slogan_en_l15') : null;
  const burst = Math.max(0, Math.sin(Math.PI * clamp((t - t0) / 1.1)));
  const ly = LAYOUT.logoBrand;
  const cy = ly.y + (ly.width * LAYOUT.logoRatio) / 2;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <Backdrop photo={sc.photo!} t={t} phase={i} band={false} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 55% at 50% 38%, rgba(14,26,58,0.15), rgba(5,9,24,0.8))'}} />
      <Dust t={t} count={70} seed={`b${i}`} />
      {burst > 0 && (
        <div style={{position: 'absolute', left: W / 2 - 700, top: cy - 700, width: 1400, height: 1400, borderRadius: '50%', mixBlendMode: 'screen', opacity: burst,
          background: 'radial-gradient(circle, rgba(255,236,190,0.8), rgba(201,160,78,0.3) 32%, rgba(201,160,78,0) 62%)'}} />
      )}
      {/* rayons or */}
      <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0, opacity: 0.35 * clamp((t - t0) / 0.4) * clamp((t1 - t) / 0.4), mixBlendMode: 'screen'}}>
        {Array.from({length: 18}).map((_, k) => {
          const ang = (k / 18) * Math.PI * 2 + (t - t0) * 0.12;
          return <line key={k} x1={W / 2} y1={cy} x2={W / 2 + Math.cos(ang) * 1400} y2={cy + Math.sin(ang) * 1400} stroke={PALETTE.gold} strokeWidth={2} />;
        })}
      </svg>
      <Sparkle x={ly.x + ly.width * 0.85} y={ly.y + 60} t={t} t0={t0 + 0.2} dur={0.8} size={170} />
      <Slogan t={t} t0={sl} t1={t1} x={60} top={LAYOUT.sloganBrandTop} width={W - 120} size={74} align="center" />
      {en !== null && (
        <div style={{position: 'absolute', left: 60, width: W - 120, top: LAYOUT.sloganBrandTop + 280, textAlign: 'center', fontFamily: CORMORANT, fontStyle: 'italic',
          fontWeight: 500, fontSize: 48, color: PALETTE.ivory, opacity: easeOut((t - en) / 0.45) * clamp((t1 - t) / 0.3),
          transform: `translateY(${(1 - easeOut((t - en) / 0.45)) * 16}px)`}}>
          {BRAND.sloganEn}
        </div>
      )}
    </AbsoluteFill>
  );
};

const RobeScene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const sc = SCENES[i];
  const t0 = SCENE_STARTS[i];
  const t1 = sceneEnd(i);
  const labelFrom = (sc.labelLine ? lineStart(sc.labelLine) : t0) + 0.25;
  const sl = sc.sloganCue ? cue(sc.sloganCue) : null;
  const switches = (sc.langSwitch ?? []).map((s) => ({at: cue(s.cue), lang: s.lang}));
  const langAt = (tt: number) => {
    let lang: Lang = sc.lang ?? 'fr';
    let prev: Lang = lang;
    let since = t0;
    for (const s of switches) {
      if (tt >= s.at) {
        prev = lang;
        lang = s.lang;
        since = s.at;
      }
    }
    return {lang, prev, since};
  };
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <Backdrop photo={sc.photo!} t={t} phase={i * 1.7} />
      <BandDust t={t} seed={`d${i}`} />
      <PhotoView sc={sc} pose={cameraAt(sc, t - t0, t1 - t0)} />
      {sl !== null && t < labelFrom && <Slogan t={t} t0={sl} t1={labelFrom - 0.25} x={LAYOUT.panel.x} top={64} width={LAYOUT.panel.width} size={60} />}
      {sc.label && t >= labelFrom && <LangPill texts={sc.label} langAt={langAt} t={t} t0={labelFrom} t1={t1} />}
    </AbsoluteFill>
  );
};

/** ligne 16 : carte finale (le logo géant est posé par la couche logo) */
export const EndScene: React.FC<{t: number}> = ({t}) => {
  const i = SCENES.length - 1;
  const t0 = SCENE_STARTS[i];
  const E = LAYOUT.end;
  const fadeIn = (a: number, d = 0.45) => easeOut((t - a) / d);
  const n1 = cue('num1');
  const n2 = cue('num2');
  const Phone: React.FC<{num: string; at: number; top: number}> = ({num, at, top}) => {
    const s = springAt(t, at, 11);
    const arrowX = Math.sin((t - at) * 5.5) * 16;
    return (
      <div style={{position: 'absolute', left: 0, width: W, top, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 20,
        opacity: clamp(s * 1.6), transform: `scale(${0.7 + 0.3 * s})`}}>
        <svg width={90} height={60} style={{transform: `translateX(${arrowX}px)`, flex: 'none'}}>
          <path d="M4 30 H72 M50 8 L76 30 L50 52" stroke={PALETTE.gold} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{padding: '8px 36px 14px', borderRadius: 26, border: `3px solid ${PALETTE.gold}`, background: 'rgba(7,10,24,0.65)',
          boxShadow: `0 0 ${30 * Math.max(0, 1 - (t - at) / 1.2)}px ${PALETTE.gold}`}}>
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 116, lineHeight: 1.12, color: PALETTE.ivory, letterSpacing: 2, whiteSpace: 'nowrap'}}>{num}</div>
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <Img src={staticFile('v/bg-robe-06.jpg')} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, opacity: 0.5}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 85% 60% at 50% 40%, rgba(14,26,58,0.45), rgba(5,8,20,0.94))'}} />
      <Spotlight t={t} phase={2} strength={0.8} />
      <Dust t={t} count={60} seed="fin" />
      <Slogan t={t} t0={t0} t1={9999} spoken={false} x={60} top={E.sloganTop} width={W - 120} size={62} align="center" />
      <div style={{position: 'absolute', left: 0, width: W, top: E.addressTop, textAlign: 'center', fontFamily: SANS, fontWeight: 300, fontSize: 40, letterSpacing: 2,
        color: PALETTE.ivory, opacity: fadeIn(t0 + 0.9)}}>
        {BRAND.address}
      </div>
      <Phone num={BRAND.phone1} at={n1} top={E.phone1Top} />
      <Phone num={BRAND.phone2} at={n2} top={E.phone2Top} />
      <div style={{position: 'absolute', left: 0, width: W, top: E.emailTop, textAlign: 'center', fontFamily: SANS, fontWeight: 300, fontSize: 44, letterSpacing: 2,
        color: PALETTE.goldLight, opacity: fadeIn(t0 + 1.4)}}>
        {BRAND.email}
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: E.signatureTop, textAlign: 'center', fontFamily: SANS, fontWeight: 300, fontSize: 27, letterSpacing: 6,
        color: PALETTE.gold, opacity: fadeIn(t0 + 1.8)}}>
        {BRAND.signature}
      </div>
    </AbsoluteFill>
  );
};

/** flyer de fin : entier, net, plein écran, rien par-dessus */
const OutroScene: React.FC<{i: number}> = ({i}) => {
  const sc = SCENES[i];
  const {w, h} = P[sc.photo!];
  const s = Math.min(W / w, H / h);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <Img src={staticFile(`v/bg-${sc.photo}.jpg`)} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />
      <Img src={staticFile(`v/${sc.photo}.jpg`)} style={{position: 'absolute', left: (W - w * s) / 2, top: (H - h * s) / 2, width: w * s, height: h * s}} />
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const k = SCENES[i].kind;
  if (k === 'outro') return <OutroScene i={i} />;
  if (k === 'hook') return <HookScene t={t} />;
  if (k === 'brand') return <BrandScene i={i} t={t} />;
  if (k === 'end') return <EndScene t={t} />;
  return <RobeScene i={i} t={t} />;
};
