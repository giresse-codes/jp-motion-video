import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {PALETTE} from './config';

export const W = 1080;
export const H = 1920;
export const FLOOR_Y = 1565;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const easeOut = (x: number, p = 3) => 1 - Math.pow(1 - clamp(x), p);
export const easeIn = (x: number, p = 3) => Math.pow(clamp(x), p);
export const smooth = (x: number) => {
  const c = clamp(x);
  return c * c * (3 - 2 * c);
};
export {clamp};

/** fond de scène : nuit (ou velours noir pour le toghu) + sol de défilé réfléchissant */
export const StageBg: React.FC<{t: number; dark?: boolean; floor?: boolean}> = ({t, dark, floor = true}) => {
  const base = dark ? '#050406' : PALETTE.night;
  const mid = dark ? '#16090c' : '#1B2C5C';
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% 42%, ${mid} 0%, ${base} 62%, #03060f 100%)`}} />
      {/* velours : plis verticaux très doux */}
      <AbsoluteFill
        style={{
          opacity: dark ? 0.55 : 0.35,
          background: `repeating-linear-gradient(90deg, rgba(255,255,255,0.0) 0px, rgba(255,255,255,0.05) 38px, rgba(0,0,0,0.18) 80px, rgba(255,255,255,0.0) 120px)`,
          transform: `translateX(${Math.sin(t * 0.3) * 20}px)`,
        }}
      />
      {floor && (
        <div
          style={{
            position: 'absolute', left: 0, top: FLOOR_Y, width: W, height: H - FLOOR_Y,
            background: dark
              ? 'linear-gradient(to bottom, #120708 0%, #050304 100%)'
              : 'linear-gradient(to bottom, #15244d 0%, #070d22 70%, #040814 100%)',
            boxShadow: 'inset 0 2px 0 rgba(201,160,78,0.45)',
          }}
        >
          <div style={{position: 'absolute', left: W / 2 - 420, top: -40, width: 840, height: 160, borderRadius: '50%',
            background: 'radial-gradient(ellipse at center, rgba(243,220,156,0.28), rgba(243,220,156,0) 70%)'}} />
          {/* lignes de podium en perspective */}
          {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
            <div key={k} style={{position: 'absolute', left: W / 2, top: 0, width: 2, height: H - FLOOR_Y,
              background: 'linear-gradient(to bottom, rgba(201,160,78,0.25), rgba(201,160,78,0))',
              transformOrigin: 'top center', transform: `rotate(${k * 14}deg)`}} />
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

/** faisceau de projecteur doré qui balaie */
export const Spotlight: React.FC<{t: number; phase?: number; strength?: number}> = ({t, phase = 0, strength = 1}) => {
  const ang = Math.sin(t * 0.55 + phase) * 17;
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute', left: W / 2 - 520, top: -120, width: 1040, height: 2100,
          transformOrigin: '50% 0%', transform: `rotate(${ang}deg)`,
          clipPath: 'polygon(44% 0%, 56% 0%, 100% 100%, 0% 100%)',
          background: `linear-gradient(to bottom, rgba(243,220,156,${0.42 * strength}), rgba(201,160,78,${0.12 * strength}) 55%, rgba(201,160,78,0) 85%)`,
          filter: 'blur(26px)',
        }}
      />
    </AbsoluteFill>
  );
};

type DustProps = {t: number; count?: number; seed?: string; colors?: string[]; speed?: number; sparks?: boolean};
/** poussière d'or en suspension, 3 profondeurs (fines nettes derrière, grosses floues devant) */
export const Dust: React.FC<DustProps> = ({t, count = 70, seed = 'dust', colors = ['#F3DC9C', '#C9A04E'], speed = 1, sparks}) => {
  const items = [];
  for (let i = 0; i < count; i++) {
    const layer = i % 10 < 6 ? 0 : i % 10 < 9 ? 1 : 2;
    const size = [2.5, 6, 22][layer] * (0.6 + random(`${seed}s${i}`) * 0.8);
    const blur = [0, 2, 9][layer];
    const vy = (sparks ? [60, 110, 160] : [10, 22, 40])[layer] * speed;
    const x0 = random(`${seed}x${i}`) * W;
    const y0 = random(`${seed}y${i}`) * H;
    const ph = random(`${seed}p${i}`) * 6.28;
    const x = ((x0 + Math.sin(t * 0.6 + ph) * 30 + t * 6 * (layer + 1)) % (W + 60)) - 30;
    const y = (((y0 - t * vy) % (H + 60)) + H + 60) % (H + 60) - 30;
    const tw = 0.55 + 0.45 * Math.sin(t * 3 + ph * 4);
    const op = [0.8, 0.55, 0.32][layer] * tw;
    const col = colors[i % colors.length];
    items.push(
      <div key={i} style={{position: 'absolute', left: x, top: y, width: size, height: sparks && layer < 2 ? size * 3.2 : size,
        borderRadius: 999, background: col, opacity: op, filter: blur ? `blur(${blur}px)` : undefined,
        boxShadow: `0 0 ${size * 2}px ${col}`}} />,
    );
  }
  return <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>{items}</AbsoluteFill>;
};

/** grain de pellicule */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.075}) => {
  const frame = useCurrentFrame();
  const seed = frame % 12;
  return (
    <AbsoluteFill style={{opacity, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <svg width={W} height={H}>
        <filter id={`g${seed}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={seed} stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width={W} height={H} filter={`url(#g${seed})`} />
      </svg>
    </AbsoluteFill>
  );
};

/** vignettage */
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.75}) => (
  <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,${strength}) 100%)`}} />
);

/** étincelle à 4 branches */
export const Sparkle: React.FC<{x: number; y: number; t: number; t0: number; dur?: number; size?: number}> = ({x, y, t, t0, dur = 0.7, size = 90}) => {
  const p = (t - t0) / dur;
  if (p <= 0 || p >= 1) return null;
  const a = Math.sin(Math.PI * p);
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size, opacity: a,
      transform: `rotate(${p * 80}deg) scale(${0.5 + 0.7 * a})`, mixBlendMode: 'screen'}}>
      <div style={{position: 'absolute', left: size / 2 - 1.5, top: 0, width: 3, height: size, background: 'linear-gradient(to bottom, transparent, #fff8e6, transparent)'}} />
      <div style={{position: 'absolute', top: size / 2 - 1.5, left: 0, height: 3, width: size, background: 'linear-gradient(to right, transparent, #fff8e6, transparent)'}} />
      <div style={{position: 'absolute', left: size / 2 - 14, top: size / 2 - 14, width: 28, height: 28, borderRadius: 99,
        background: 'radial-gradient(circle, rgba(255,250,230,1), rgba(243,220,156,0) 70%)'}} />
    </div>
  );
};
