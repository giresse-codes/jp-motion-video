import React from 'react';
import {AbsoluteFill, Img, spring, staticFile} from 'remotion';
import {BRAND, END, HOOK, LOOKS, PALETTE, SAFE, VIDEO, Look} from './config';
import {CUES, SCENE_STARTS, endCue, lineStart, wordAt} from './timing';
import {SANS, SERIF} from './fonts';
import {Dust, FLOOR_Y, Grain, H, Sparkle, Spotlight, StageBg, Vignette, W, clamp, easeIn, easeOut, smooth} from './stage';

const fps = VIDEO.fps;
const SRC: Record<string, [number, number]> = {
  '08': [986, 1080],
  '09': [1095, 1280],
};
const srcSize = (p: string) => SRC[p] ?? [809, 1080];
const CAPTION_BOTTOM = H - SAFE.bottom - 18; // bas du bloc de sous-titres (au-dessus de la zone sûre)

/** spring d'entrée (0→1) à partir de t0 */
const springAt = (t: number, t0: number, damping = 13, mass = 0.8) =>
  t < t0 ? 0 : spring({frame: (t - t0) * fps, fps, config: {damping, mass, stiffness: 120}});

// ============================================================================ HOOK
export const Hook: React.FC<{t: number}> = ({t}) => {
  const titleT = CUES.tu;
  const doT = CUES.do;
  const step = HOOK.flashEveryFrames / fps;
  const k = Math.floor(t / step);
  const photo = HOOK.flashPhotos[k % HOOK.flashPhotos.length];
  const local = (t - k * step) / step; // 0..1 dans le flash
  const afterTitle = t >= titleT;
  const zoom = 1.18 + local * 0.08 + (k % 2) * 0.05;
  const fx = [0.5, 0.42, 0.58][k % 3];
  const fy = [0.32, 0.4, 0.36][(k + 1) % 3];
  const flashW = Math.max(0, 1 - local * 3.2); // éclair blanc-or au début de chaque flash
  const dim = afterTitle ? 0.22 : 0.88;

  const names = HOOK.names.map((n, i) => ({...n, at: n.cue === 'start' ? 0 : CUES[n.cue], next: i < 2 ? CUES[HOOK.names[i + 1].cue] : titleT}));
  const cur = names.find((n) => t >= n.at && t < n.next);

  const titleIn = springAt(t, titleT, 14);
  const doIn = springAt(t, doT, 10);
  return (
    <AbsoluteFill style={{background: PALETTE.night, overflow: 'hidden'}}>
      <AbsoluteFill style={{opacity: dim}}>
        <Img
          src={staticFile(`photo-${photo}.jpg`)}
          style={{position: 'absolute', width: '100%', height: '100%', objectFit: 'cover',
            transformOrigin: `${fx * 100}% ${fy * 100}%`, transform: `scale(${zoom}) rotate(${(k % 2 ? 1 : -1) * 1.2}deg)`,
            filter: 'contrast(1.12) saturate(1.1)'}}
        />
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(14,26,58,0.55), rgba(14,26,58,0) 30%, rgba(14,26,58,0) 60%, rgba(14,26,58,0.85))'}} />
      <AbsoluteFill style={{background: '#FFF3D6', opacity: flashW * (afterTitle ? 0.12 : 0.38), mixBlendMode: 'screen'}} />
      {/* bandes cinéma */}
      <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 150, background: '#000'}} />
      <div style={{position: 'absolute', left: 0, bottom: 0, width: W, height: 150, background: '#000'}} />

      {cur && (
        <div style={{position: 'absolute', left: 0, width: W, top: 820, textAlign: 'center',
          fontFamily: SERIF, fontWeight: 900, fontSize: Math.min(170, 940 / (cur.text.length * 0.95)), letterSpacing: 6, color: PALETTE.ivory,
          textShadow: '0 10px 40px rgba(0,0,0,0.6)',
          transform: `scale(${1.25 - 0.25 * easeOut((t - cur.at) / 0.18)})`,
          opacity: (cur.at === 0 ? 1 : clamp((t - cur.at) / 0.06)) * clamp((cur.next - t) / 0.06)}}>
          {cur.text}
          <div style={{height: 4, width: 220 * easeOut((t - cur.at) / 0.3), margin: '10px auto 0', background: PALETTE.gold}} />
        </div>
      )}

      {afterTitle && (
        <>
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 40% at 50% 48%, rgba(14,26,58,0.85), rgba(14,26,58,0.2))'}} />
          <div style={{position: 'absolute', left: 60, width: W - 120, top: 640, textAlign: 'center',
            fontFamily: SERIF, fontWeight: 700, fontSize: 118, lineHeight: 1.05, color: PALETTE.ivory,
            opacity: titleIn, transform: `translateY(${(1 - titleIn) * 60}px)`}}>
            TU CONNAIS
            <br />
            <span style={{color: PALETTE.gold}}>LEURS NOMS ?</span>
          </div>
          <div style={{position: 'absolute', left: 0, width: W, top: 980, textAlign: 'center',
            fontFamily: SERIF, fontStyle: 'italic', fontSize: 150, color: PALETTE.goldLight,
            opacity: clamp(doIn * 1.4), transform: `scale(${0.6 + 0.4 * doIn}) rotate(${(1 - doIn) * -6}deg)`,
            textShadow: '0 0 40px rgba(201,160,78,0.55)'}}>
            {HOOK.titleEn}
          </div>
          <Sparkle x={850} y={1010} t={t} t0={doT + 0.15} dur={0.8} size={130} />
        </>
      )}
      <Dust t={t} count={36} seed="hook" />
    </AbsoluteFill>
  );
};

// ============================================================================ LOOK
const Pill: React.FC<{look: Look; t: number; t0: number; tEnd: number}> = ({look, t, t0, tEnd}) => {
  const s = springAt(t, t0 + 0.3, 11, 0.7);
  const out = clamp((t - (tEnd - 0.32)) / 0.26); // sortie avec léger écrasement
  const sx = 1 + 0.12 * out;
  const sy = 1 - 0.55 * out;
  const sub = springAt(t, t0 + 0.75, 16);
  return (
    <div style={{position: 'absolute', left: 56, top: SAFE.top + 36, transformOrigin: 'left center',
      transform: `translateX(${(1 - s) * -80}px) scale(${(0.7 + 0.3 * s) * sx}, ${(0.7 + 0.3 * s) * sy})`, opacity: clamp(s * 1.5) * (1 - out)}}>
      <div style={{display: 'inline-flex', alignItems: 'center', gap: 16, padding: '16px 30px 16px 22px', borderRadius: 999,
        background: 'rgba(14,26,58,0.82)', border: `2px solid ${PALETTE.gold}`, boxShadow: '0 8px 30px rgba(0,0,0,0.45)'}}>
        <div style={{width: 14, height: 14, borderRadius: 99, background: PALETTE.gold, boxShadow: `0 0 14px ${PALETTE.gold}`}} />
        <span style={{fontFamily: SANS, fontWeight: 500, fontSize: 31, letterSpacing: 4.5, color: PALETTE.ivory, whiteSpace: 'nowrap'}}>{look.label}</span>
      </div>
      {look.sublabel && (
        <div style={{marginTop: 14, marginLeft: 26, fontFamily: SERIF, fontStyle: 'italic', fontSize: 40, color: PALETTE.goldLight,
          opacity: sub * (1 - out), transform: `translateY(${(1 - sub) * 20}px)`, textShadow: '0 4px 18px rgba(0,0,0,0.8)'}}>
          {look.sublabel}
        </div>
      )}
    </div>
  );
};

const Captions: React.FC<{look: Look; t: number; t0: number; tEnd: number}> = ({look, t, t0, tEnd}) => {
  const items = look.captions.map((c) => ({...c, at: wordAt(c.from, t0)}));
  let idx = -1;
  items.forEach((c, i) => {
    if (t >= c.at) idx = i;
  });
  if (idx < 0) return null;
  const c = items[idx];
  const p = easeOut((t - c.at) / 0.35);
  const out = clamp((t - (tEnd - 0.25)) / 0.2);
  return (
    <div style={{position: 'absolute', left: 70, width: W - 140, bottom: H - CAPTION_BOTTOM, textAlign: 'center',
      opacity: p * (1 - out), transform: `translateY(${(1 - p) * 26}px)`}}>
      <div style={{display: 'inline-block', padding: '18px 34px', borderRadius: 18, background: 'rgba(7,10,24,0.58)', backdropFilter: 'blur(6px)'}}>
        <span style={c.gold
          ? {fontFamily: SERIF, fontStyle: 'italic', fontSize: 54, color: PALETTE.goldLight, lineHeight: 1.18}
          : {fontFamily: SANS, fontWeight: 300, fontSize: 48, letterSpacing: 1, color: PALETTE.ivory, lineHeight: 1.25}}>
          {c.text}
        </span>
      </div>
    </div>
  );
};

/** géométrie du sujet dans le cadre */
const subjectRect = (look: Look) => {
  const [sw, sh] = srcSize(look.photo);
  if (look.mode === 'full') {
    const h = 1290;
    const w = (sw / sh) * h;
    return {x: (W - w) / 2, y: FLOOR_Y + 22 - h, w, h};
  }
  const h = look.treatment === 'finale' ? 1330 : 1450;
  const w = (sw / sh) * h;
  return {x: (W - w) / 2, y: H - h + (look.treatment === 'finale' ? -210 : 0), w, h};
};

export const LookScene: React.FC<{i: number; t: number}> = ({i, t}) => {
  const look = LOOKS[i - 1];
  const t0 = SCENE_STARTS[i];
  const tEnd = SCENE_STARTS[i + 1];
  const dur = tEnd - t0;
  const lt = t - t0;
  const p = clamp(lt / dur);
  const toghu = look.treatment === 'toghu';
  const finale = look.treatment === 'finale';
  const r = subjectRect(look);
  const cut = staticFile(`cut/cut-${look.photo}.png`);

  // caméra : poussée lente + parallaxe (sujet plus rapide que le fond)
  const push = finale ? 0.035 : toghu ? 0.0 : 0.07;
  const camS = 1 + push * smooth(p);
  const drift = (i % 2 ? 1 : -1) * 26 * (p - 0.5);
  const subjS = 1 + (finale ? 0.04 : 0.1) * smooth(p);
  const enter = easeOut(lt / 0.9);

  // zoom lent sur la broderie (toghu)
  const tz = toghu ? 1 + 0.32 * smooth(clamp((lt - 1.2) / (dur - 1.2))) : 1;
  const fx = (look.focus?.[0] ?? 0.5) * r.w + r.x;
  const fy = (look.focus?.[1] ?? 0.5) * r.h + r.y;

  // reflet doré qui traverse le tissu
  const sweep = (a: number) => clamp((lt - a) / 1.3);
  const sh1 = sweep(0.7);
  const sh2 = sweep(dur * 0.62);
  const shine = (s: number) => (s <= 0 || s >= 1 ? null : (
    <div style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h,
      WebkitMaskImage: `url(${cut})`, WebkitMaskSize: '100% 100%', maskImage: `url(${cut})`, maskSize: '100% 100%',
      background: `linear-gradient(115deg, rgba(255,240,200,0) ${-30 + s * 160}%, rgba(255,236,190,0.75) ${-15 + s * 160}%, rgba(255,240,200,0) ${0 + s * 160}%)`,
      mixBlendMode: 'screen', opacity: 0.8}} />
  ));

  // mot géant : taille selon la longueur
  const big = look.bigWord;
  const bigSize = Math.min(400, 1000 / (big.length * 0.94));
  const bigY = look.mode === 'full' ? 470 : 410;
  const bigIn = easeOut((lt - 0.1) / 1.1);

  const frameDraw = finale ? easeIn(clamp((lt - 0.5) / 2.0), 1.6) : 0;
  const fr = {x: 54, y: SAFE.top + 150, w: W - 108, h: CAPTION_BOTTOM - SAFE.top - 150 - 170};
  const per = 2 * (fr.w + fr.h);

  return (
    <AbsoluteFill style={{overflow: 'hidden', background: PALETTE.night}}>
      <AbsoluteFill style={{transform: `scale(${camS}) translateX(${drift * 0.4}px)`, transformOrigin: '50% 45%'}}>
        <StageBg t={t} dark={toghu} floor={look.mode === 'full'} />
        <Spotlight t={t} phase={i * 1.7} strength={toghu ? 0.55 : finale ? 0.7 : 1} />
        {toghu && (
          <AbsoluteFill style={{background: 'radial-gradient(ellipse 60% 40% at 50% 40%, rgba(160,40,20,0.28), rgba(0,0,0,0) 70%)'}} />
        )}
        {/* mot géant derrière le sujet : contour or, remplissage 15 % */}
        <div style={{position: 'absolute', left: -200, width: W + 400, top: bigY, whiteSpace: 'nowrap', textAlign: 'center',
          fontFamily: SERIF, fontWeight: 900, fontSize: bigSize, lineHeight: 1, letterSpacing: bigSize * 0.02,
          color: 'rgba(201,160,78,0.15)', WebkitTextStroke: `3px ${PALETTE.gold}`,
          opacity: bigIn, transform: `translateX(${drift * 1.4 + (1 - bigIn) * 120 * (i % 2 ? -1 : 1)}px) scale(${1.08 - 0.08 * bigIn})`}}>
          {big}
        </div>
      </AbsoluteFill>

      {/* sujet 2,5D */}
      <AbsoluteFill style={{transformOrigin: `${fx}px ${fy}px`, transform: `scale(${tz})`}}>
        <AbsoluteFill style={{transformOrigin: `50% ${look.mode === 'full' ? FLOOR_Y : H}px`,
          transform: `translateX(${drift * -0.6}px) translateY(${(1 - enter) * 40}px) scale(${subjS})`}}>
          {look.mode === 'full' && (
            <>
              {/* ombre de contact + reflet sur le podium */}
              <div style={{position: 'absolute', left: W / 2 - 300, top: FLOOR_Y - 10, width: 600, height: 70, borderRadius: '50%',
                background: 'radial-gradient(ellipse, rgba(0,0,0,0.55), rgba(0,0,0,0) 70%)'}} />
              <Img src={cut} style={{position: 'absolute', left: r.x, top: r.y + r.h - 4, width: r.w, height: r.h,
                transform: 'scaleY(-1)', transformOrigin: 'top', opacity: 0.28, filter: 'blur(2px)',
                WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0) 75%, rgba(0,0,0,1) 100%)',
                maskImage: 'linear-gradient(to top, rgba(0,0,0,0) 75%, rgba(0,0,0,1) 100%)'}} />
            </>
          )}
          <Img src={cut} style={{position: 'absolute', left: r.x, top: r.y, width: r.w, height: r.h,
            filter: `drop-shadow(0 0 30px rgba(0,0,0,0.55))${toghu ? ' contrast(1.06) saturate(1.08)' : ''}`}} />
          {shine(sh1)}
          {shine(sh2)}
        </AbsoluteFill>
      </AbsoluteFill>

      {toghu && <Dust t={t} count={80} seed="toghu" sparks colors={['#F3DC9C', '#E2482C', '#F08A24', '#C9A04E']} speed={1.2} />}
      {!toghu && <Dust t={t} count={finale ? 70 : 46} seed={`l${i}`} />}

      {finale && (
        <svg width={W} height={H} style={{position: 'absolute', left: 0, top: 0}}>
          <rect x={fr.x} y={fr.y} width={fr.w} height={fr.h} fill="none" stroke={PALETTE.gold} strokeWidth={3}
            strokeDasharray={per} strokeDashoffset={per * (1 - frameDraw)} />
          <rect x={fr.x + 14} y={fr.y + 14} width={fr.w - 28} height={fr.h - 28} fill="none" stroke={PALETTE.gold} strokeWidth={1}
            opacity={0.6} strokeDasharray={per} strokeDashoffset={per * (1 - easeIn(clamp((lt - 1.0) / 2.0), 1.6))} />
        </svg>
      )}

      {/* lisibilité du bas */}
      <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(5,8,20,0) 62%, rgba(5,8,20,0.55) 82%, rgba(5,8,20,0.75))'}} />
      <AbsoluteFill style={{background: 'linear-gradient(to top, rgba(5,8,20,0) 78%, rgba(5,8,20,0.5))'}} />
      <Vignette strength={toghu ? 0.85 : 0.6} />

      <Pill look={look} t={t} t0={t0} tEnd={tEnd} />
      <Captions look={look} t={t} t0={t0} tEnd={tEnd} />
    </AbsoluteFill>
  );
};

// ============================================================================ FIN
export const EndScene: React.FC<{t: number}> = ({t}) => {
  const t0 = lineStart(11);
  const lt = t - t0;
  const logoIn = springAt(t, t0 + 0.1, 15, 1);
  const slT = endCue('sloganCue');
  const slogan = BRAND.slogan.map((s, k) => ({s, at: k === 0 ? slT : wordAt(['la', 'aux', 'et'][k], slT + 0.1)}));
  const frT = endCue('ctaFrCue');
  const enT = endCue('ctaEnCue');
  const numIn = springAt(t, t0 + 0.6, 13);
  const frIn = springAt(t, frT, 12);
  const enIn = easeOut((t - enT) / 0.5);
  const arrowX = Math.sin(lt * 5.5) * 16;
  return (
    <AbsoluteFill style={{background: PALETTE.night, overflow: 'hidden'}}>
      <StageBg t={t} floor={false} />
      <Spotlight t={t} phase={2} strength={0.8} />
      <Dust t={t} count={70} seed="end" />
      <Vignette strength={0.55} />
      <Img src={staticFile('logo.png')} style={{position: 'absolute', left: W / 2 - 190, top: SAFE.top + 20, width: 380, height: 380 * (1097 / 1117),
        opacity: logoIn, transform: `scale(${0.82 + 0.18 * logoIn})`, filter: 'drop-shadow(0 0 30px rgba(201,160,78,0.35))'}} />
      <div style={{position: 'absolute', left: 60, width: W - 120, top: 640, textAlign: 'center'}}>
        {slogan.map(({s, at}, k) => {
          const a = easeOut((t - at) / 0.45);
          return (
            <div key={k} style={{fontFamily: SERIF, fontStyle: k === 1 ? 'italic' : 'normal', fontWeight: 400, fontSize: 62, lineHeight: 1.22,
              color: k === 1 ? PALETTE.goldLight : PALETTE.ivory, opacity: a, transform: `translateY(${(1 - a) * 24}px)`}}>
              {s}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: 920, textAlign: 'center', fontFamily: SANS, fontWeight: 500, fontSize: 34,
        letterSpacing: 5, color: PALETTE.gold, opacity: frIn, transform: `translateY(${(1 - frIn) * 20}px)`}}>
        {END.ctaFr}
      </div>
      {/* numéro WhatsApp + flèche animée */}
      <div style={{position: 'absolute', left: 0, width: W, top: 990, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 26,
        opacity: numIn, transform: `scale(${0.85 + 0.15 * numIn})`}}>
        <svg width={92} height={60} style={{transform: `translateX(${arrowX}px)`}}>
          <path d="M4 30 H74 M52 8 L78 30 L52 52" stroke={PALETTE.gold} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{padding: '18px 36px', borderRadius: 26, border: `3px solid ${PALETTE.gold}`, background: 'rgba(7,10,24,0.55)'}}>
          <div style={{fontFamily: SANS, fontWeight: 400, fontSize: 26, letterSpacing: 8, color: PALETTE.goldLight, textAlign: 'center'}}>{END.numberLabel}</div>
          <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 96, color: PALETTE.ivory, letterSpacing: 2, whiteSpace: 'nowrap'}}>{BRAND.whatsapp}</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: 1215, textAlign: 'center', fontFamily: SANS, fontWeight: 300, fontSize: 38,
        letterSpacing: 3, color: PALETTE.ivory, opacity: numIn * 0.9}}>
        ou {BRAND.whatsappAlt}
      </div>
      <div style={{position: 'absolute', left: 60, width: W - 120, top: 1300, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 50,
        color: PALETTE.goldLight, opacity: enIn, transform: `translateY(${(1 - enIn) * 20}px)`}}>
        {END.ctaEn}
      </div>
      <div style={{position: 'absolute', left: 0, width: W, top: 1430, textAlign: 'center', fontFamily: SANS, fontWeight: 300, fontSize: 26,
        letterSpacing: 6, color: PALETTE.gold, opacity: easeOut((lt - 1.2) / 0.8)}}>
        {END.tagline}
      </div>
    </AbsoluteFill>
  );
};

export const Scene: React.FC<{i: number; t: number}> = ({i, t}) => {
  if (i === 0) return <Hook t={t} />;
  if (i === SCENE_STARTS.length - 1) return <EndScene t={t} />;
  return <LookScene i={i} t={t} />;
};

export {Grain};
