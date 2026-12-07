// Briques communes des vidéos de décembre (série J2 « Atterrissage » d'abord : nuit, pluie, sol mouillé, majuscules condensées).
// Comme la série motion : chaque élément est une fonction pure du temps t (secondes).
import {loadFont} from '@remotion/fonts';
import {Img, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {clamp, ease, hasard, mix, prog} from '../motion/commun';
import {DEC, POLICES_DEC as P} from './config';

export {clamp, ease, hasard, mix, prog};

let charge: Promise<unknown> | null = null;
export const chargerPolicesDec = () => {
  charge ??= Promise.all([
    loadFont({family: P.condensee, url: staticFile('fonts/decembre/anton-latin-400-normal.woff2'), weight: '400'}),
    loadFont({family: P.etroite, url: staticFile('fonts/decembre/oswald-latin-500-normal.woff2'), weight: '500'}),
    loadFont({family: P.etroite, url: staticFile('fonts/decembre/oswald-latin-700-normal.woff2'), weight: '700'}),
    loadFont({family: P.mono, url: staticFile('fonts/motion/jetbrains-mono-latin-400-normal.woff2'), weight: '400'}),
    loadFont({family: P.mono, url: staticFile('fonts/motion/jetbrains-mono-latin-700-normal.woff2'), weight: '700'}),
    loadFont({family: P.createur, url: staticFile('fonts/montserrat-latin-800-normal.woff2'), weight: '800'}),
  ]);
  return charge;
};

export const plein: CSSProperties = {position: 'absolute', inset: 0};

/** Pluie fine : traits obliques déterministes. `force` 0 → 1 règle densité et opacité. */
export const Pluie: React.FC<{t: number; force?: number; angle?: number; graine?: number}> = ({t, force = 1, angle = 12, graine = 0}) => {
  const n = Math.round(90 * force);
  const rad = (angle * Math.PI) / 180;
  const traits = [];
  for (let i = 0; i < n; i++) {
    const h = (k: number) => hasard(i * 7.13 + graine + k);
    const vitesse = 1700 + h(1) * 1100;
    const long = 40 + h(2) * 70;
    const y = ((h(3) * 2300 + t * vitesse) % 2300) - 200;
    const x = h(4) * 1400 - 160 + y * Math.tan(rad);
    const proche = h(5) > 0.85;
    traits.push(
      <line
        key={i}
        x1={x}
        y1={y}
        x2={x - Math.sin(rad) * long}
        y2={y - Math.cos(rad) * long}
        stroke="#cfe2ff"
        strokeOpacity={(proche ? 0.5 : 0.22) * (0.5 + 0.5 * force)}
        strokeWidth={proche ? 3 : 1.6}
        strokeLinecap="round"
      />,
    );
  }
  return (
    <svg width={DEC.largeur} height={DEC.hauteur} style={{...plein, pointerEvents: 'none'}}>
      {traits}
    </svg>
  );
};

/** Impacts de gouttes sur le sol mouillé : ellipses qui s'élargissent, entre y0 et y1. */
export const Flaques: React.FC<{t: number; y0: number; y1: number; n?: number; graine?: number}> = ({t, y0, y1, n = 26, graine = 3}) => {
  const anneaux = [];
  for (let i = 0; i < n; i++) {
    const h = (k: number) => hasard(i * 3.7 + graine + k);
    const periode = 0.7 + h(1) * 0.9;
    const phase = ((t + h(2) * periode) % periode) / periode;
    const cycle = Math.floor((t + h(2) * periode) / periode);
    const hx = hasard(i * 11.1 + cycle * 1.37 + graine);
    const hy = hasard(i * 5.3 + cycle * 2.11 + graine);
    const y = mix(y0, y1, hy);
    const p = (y - y0) / Math.max(1, y1 - y0);
    const r = (10 + 50 * phase) * (0.5 + p);
    anneaux.push(
      <ellipse key={i} cx={hx * DEC.largeur} cy={y} rx={r} ry={r * 0.22} fill="none" stroke="#d6e6ff" strokeOpacity={0.35 * (1 - phase)} strokeWidth={1.5 + p} />,
    );
  }
  return (
    <svg width={DEC.largeur} height={DEC.hauteur} style={{...plein, pointerEvents: 'none'}}>
      {anneaux}
    </svg>
  );
};

/** Halos flous (lumières de ville hors champ). */
export const Bokeh: React.FC<{t: number; n?: number; couleurs?: string[]; y0?: number; y1?: number; graine?: number; flou?: number}> = ({
  t,
  n = 16,
  couleurs = ['#ffb347', '#ff2d1f', '#9cc7ff', '#ffe2a8'],
  y0 = 0,
  y1 = DEC.hauteur,
  graine = 9,
  flou = 18,
}) => (
  <div style={{...plein, filter: `blur(${flou}px)`}}>
    {Array.from({length: n}, (_, i) => {
      const h = (k: number) => hasard(i * 4.9 + graine + k);
      const taille = 60 + h(1) * 160;
      const x = h(2) * 1200 - 60 + Math.sin(t * 0.6 + i) * 12;
      const y = mix(y0, y1, h(3));
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x - taille / 2,
            top: y - taille / 2,
            width: taille,
            height: taille,
            borderRadius: '50%',
            background: couleurs[i % couleurs.length],
            opacity: 0.18 + h(4) * 0.35 + 0.08 * Math.sin(t * 2 + i * 1.7),
          }}
        />
      );
    })}
  </div>
);

/** Grain de pellicule + vignette (finition commune). */
export const Finition: React.FC<{t: number; vignette?: number}> = ({t, vignette = 0.75}) => (
  <>
    <div style={{...plein, background: `radial-gradient(ellipse 75% 60% at 50% 48%, transparent 45%, rgba(0,0,0,${vignette}) 100%)`, pointerEvents: 'none'}} />
    <svg width={DEC.largeur} height={DEC.hauteur} style={{...plein, opacity: 0.09, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <filter id="grain-dec">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={Math.floor(t * 30) % 97} />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-dec)" />
    </svg>
  </>
);

/** Titre en majuscules condensées : chaque ligne monte d'un masque (flou → net), soulignement rouge qui se trace.
 *  `dt` = temps écoulé depuis l'apparition. `souligne` = index de la ligne soulignée (-1 : la dernière). */
export const TitreJ2: React.FC<{
  lignes: readonly string[];
  dt: number;
  taille?: number;
  souligne?: number | null;
  accent?: number | null;
  couleur?: string;
  ecart?: number;
  align?: 'center' | 'left';
  sortie?: number;
  style?: CSSProperties;
}> = ({lignes, dt, taille = 170, souligne = -1, accent = null, couleur = DEC.blanc, ecart = 0, align = 'center', sortie = 0, style}) => {
  const iS = souligne === null ? null : souligne < 0 ? lignes.length + souligne : souligne;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start', gap: ecart, ...style}}>
      {lignes.map((l, i) => {
        const p = ease.outQuint(prog(dt, i * 0.07, i * 0.07 + 0.38));
        const s = ease.in(clamp(sortie));
        const pS = ease.out(prog(dt, 0.18 + i * 0.07, 0.5 + i * 0.07));
        return (
          <div key={i} style={{overflow: 'hidden', padding: `0 10px ${iS === i ? 26 : 4}px`, marginBottom: iS === i ? -18 : 0}}>
            <div
              style={{
                position: 'relative',
                fontFamily: P.condensee,
                fontSize: taille,
                lineHeight: 1.02,
                color: accent === i ? DEC.rougeNeon : couleur,
                letterSpacing: 1,
                whiteSpace: 'nowrap',
                transform: `translateY(${(1 - p) * 105 + s * -40}%) scale(${1 + (1 - p) * 0.08})`,
                filter: `blur(${(1 - p) * 14 + s * 10}px)`,
                opacity: clamp(p * 1.6) * (1 - s),
                textShadow: '0 6px 30px rgba(0,0,0,0.55)',
              }}
            >
              {l}
              {iS === i ? (
                <div
                  style={{
                    position: 'absolute',
                    left: 4,
                    bottom: -14,
                    height: Math.max(10, taille * 0.075),
                    width: `${pS * 100}%`,
                    background: DEC.rouge,
                    boxShadow: `0 0 24px ${DEC.rougeNeon}`,
                  }}
                />
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Petit sur-titre espacé (Oswald), avec un trait rouge à gauche. */
export const SurTitre: React.FC<{txt: string; dt: number; taille?: number; style?: CSSProperties}> = ({txt, dt, taille = 52, style}) => {
  const p = ease.out(prog(dt, 0, 0.4));
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: p, transform: `translateX(${(1 - p) * -30}px)`, ...style}}>
      <div style={{width: 70 * p, height: 8, background: DEC.rouge, boxShadow: `0 0 18px ${DEC.rougeNeon}`}} />
      <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: taille, letterSpacing: taille * 0.22, color: DEC.blanc}}>{txt}</div>
    </div>
  );
};

/** Voiture JP détourée (jamais recolorée ni déformée), avec reflet sur sol mouillé. */
export const VoitureJP: React.FC<{largeur: number; reflet?: number; style?: CSSProperties; children?: ReactNode}> = ({largeur, reflet = 0.28, style, children}) => {
  const h = (largeur * 378) / 786;
  return (
    <div style={{position: 'absolute', width: largeur, height: h, ...style}}>
      {reflet > 0 ? (
        <Img
          src={staticFile(DEC.voiture)}
          style={{
            position: 'absolute',
            top: h * 0.94,
            width: largeur,
            transform: 'scaleY(-1)',
            opacity: reflet,
            filter: 'blur(5px) brightness(0.8)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent 60%)',
          }}
        />
      ) : null}
      <Img src={staticFile(DEC.voiture)} style={{position: 'absolute', width: largeur}} />
      {children}
    </div>
  );
};

/** Balayage de lumière limité à la silhouette de la voiture (masque alpha du PNG). `p` 0 → 1. */
export const BalayageVoiture: React.FC<{largeur: number; p: number}> = ({largeur, p}) => {
  const h = (largeur * 378) / 786;
  const x = mix(-40, 140, p);
  return (
    <div
      style={{
        position: 'absolute',
        width: largeur,
        height: h,
        WebkitMaskImage: `url(${staticFile(DEC.voiture)})`,
        WebkitMaskSize: '100% 100%',
        background: `linear-gradient(105deg, transparent ${x - 6}%, rgba(255,255,255,0.45) ${x}%, transparent ${x + 5}%)`,
        mixBlendMode: 'screen',
        opacity: p > 0 && p < 1 ? 1 : 0,
      }}
    />
  );
};

/** Logo JP détouré. */
export const LogoDec: React.FC<{largeur: number; style?: CSSProperties}> = ({largeur, style}) => (
  <Img src={staticFile(DEC.logo)} style={{width: largeur, display: 'block', ...style}} />
);

/** Flash de coupe : opacité qui retombe en `duree` s après chaque coupe. */
export const flashCoupe = (t: number, coupes: readonly number[], duree = 0.14) => {
  let v = 0;
  for (const c of coupes) if (t >= c && t < c + duree) v = Math.max(v, 1 - (t - c) / duree);
  return v;
};

/** Coup de zoom à l'entrée d'un plan (1,06 → 1 en 0,3 s). */
export const zoomEntree = (dt: number, force = 0.06) => 1 + force * (1 - ease.out(clamp(dt / 0.3)));

/** Numéro WhatsApp en très gros, allumé au rythme de la voix.
 *  `groupesA` = secondes où la voix dit chaque groupe (655 · 39 · 40 · 28). Le numéro écrit (655 394 028) n'a pas
 *  les mêmes groupes : on allume le bloc écrit qui contient le dernier chiffre dit. */
export const NumeroVoix: React.FC<{t: number; groupesA: readonly number[]; taille?: number}> = ({t, groupesA, taille = 196}) => {
  const groupes = DEC.contact.groupes;
  const actif = groupesA.reduce((acc, a, i) => (t >= a - 0.05 ? i : acc), -1);
  const chiffresDits = actif < 0 ? 0 : groupes.slice(0, actif + 1).join('').length;
  const blocs = DEC.contact.numero.split(' ');
  let debut = 0;
  return (
    <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: taille * 0.36, letterSpacing: 8, color: 'rgba(255,255,255,0.75)'}}>{DEC.contact.indicatif}</div>
      <div style={{display: 'flex', gap: taille * 0.13, fontFamily: P.condensee, fontSize: taille, lineHeight: 1.05, whiteSpace: 'nowrap'}}>
        {blocs.map((g, i) => {
          const d = debut;
          debut += g.length;
          const allume = chiffresDits > d;
          const encours = allume && chiffresDits <= d + g.length;
          return (
            <span key={i} style={{color: encours ? DEC.rougeNeon : DEC.blanc, opacity: allume || actif < 0 ? 1 : 0.45, textShadow: encours ? `0 0 30px ${DEC.rougeNeon}` : 'none'}}>
              {g}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Pilule rouge « TEXT “JP” » (ou « ÉCRIS JP »), avec rebond d'entrée `p` (0 → 1). */
export const PiluleJP: React.FC<{txt: string; p: number; taille?: number}> = ({txt, p, taille = 130}) => (
  <div style={{transform: `scale(${ease.back(clamp(p), 2)})`, background: DEC.rouge, borderRadius: 999, padding: `${taille * 0.14}px ${taille * 0.54}px`, boxShadow: '0 0 60px rgba(255,45,31,0.55)'}}>
    <div style={{fontFamily: P.condensee, fontSize: taille, color: DEC.blanc, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{txt}</div>
  </div>
);
