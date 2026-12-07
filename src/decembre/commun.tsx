// Briques communes aux vidéos de décembre.
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {clamp, ease, hasard, prog} from '../motion/commun';
import {DECEMBRE as D} from './config';
import type {SousTitre} from './config';

/** Sous-titre en bas (dans la zone sûre), la phrase en cours de la voix, un mot en rouge. */
export const SousTitres: React.FC<{t: number; lignes: SousTitre[]; y: number; rouge: string; couleur?: string}> = ({t, lignes, y, rouge, couleur = '#FFFFFF'}) => {
  const l = lignes.find(([a, b]) => t >= a && t < b);
  if (!l) return null;
  const [a, b, texte, mot] = l;
  const o = clamp(Math.min((t - a) / 0.08, (b - t) / 0.08));
  let contenu: ReactNode = texte;
  if (mot && texte.includes(mot)) {
    const i = texte.indexOf(mot);
    contenu = (
      <>
        {texte.slice(0, i)}
        <span style={{color: rouge}}>{mot}</span>
        {texte.slice(i + mot.length)}
      </>
    );
  }
  return (
    <div style={{position: 'absolute', left: 90, right: 90, top: y, display: 'flex', justifyContent: 'center', opacity: o}}>
      <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, lineHeight: 1.25, color: couleur, textAlign: 'center', textShadow: '0 2px 12px rgba(0,0,0,0.9)'}}>
        {contenu}
      </div>
    </div>
  );
};

/** Bulle de message verte stylisée (jamais le vrai logo WhatsApp). */
export const BulleMessage: React.FC<{taille: number; couleur: string}> = ({taille, couleur}) => (
  <svg width={taille} height={taille} viewBox="0 0 100 100" style={{filter: `drop-shadow(0 0 ${taille * 0.15}px ${couleur}88)`}}>
    <path d="M50 8C26 8 8 25 8 46c0 9 3.4 17 9 23.5L13 90l21-7.5c5 2 10.4 3 16 3 24 0 42-17 42-39.5S74 8 50 8z" fill={couleur} />
    <circle cx={32} cy={46} r={6} fill="#0A0A0A" />
    <circle cx={50} cy={46} r={6} fill="#0A0A0A" />
    <circle cx={68} cy={46} r={6} fill="#0A0A0A" />
  </svg>
);

/** Grain de film léger, déterministe (change toutes les 2 images). */
export const Grain: React.FC<{t: number; opacite?: number}> = ({t, opacite = 0.07}) => {
  const k = Math.floor(t * 15);
  return (
    <svg width="100%" height="100%" style={{position: 'absolute', inset: 0, opacity: opacite, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <filter id={`grain${k % 8}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={Math.floor(hasard(k) * 1000)} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#grain${k % 8})`} />
    </svg>
  );
};

/** Calque centré horizontalement à la hauteur `y` (centre vertical du bloc). */
export const Bloc: React.FC<{y: number; style?: CSSProperties; children: ReactNode}> = ({y, style, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', ...style}}>
    {children}
  </div>
);

/** Entrée « claque » : grossit de 1,25 à 1 en 0,12 s, sans fondu (visible dès la première image). */
export const claque = (t: number, t0: number, k = 0.25) => {
  const p = ease.out(prog(t, t0, t0 + 0.12));
  return {transform: `scale(${1 + k * (1 - p)})`, opacity: t >= t0 ? 1 : 0} as CSSProperties;
};

/** Secousse d'une image après t0. */
export const secousse = (t: number, t0: number, amp = 14) => {
  const d = t - t0;
  if (d < 0 || d > 2 / D.fps) return 'translate(0,0)';
  return `translate(${(hasard(t0 * 7) - 0.5) * 2 * amp}px, ${(hasard(t0 * 13) - 0.5) * 2 * amp}px)`;
};


/** Entrée « flou → net » (les phrases arrivent floues puis se posent). */
export const flouNet = (t: number, t0: number, dx = 0, dy = 18): CSSProperties => {
  const p = ease.out(prog(t, t0, t0 + 0.32));
  return {opacity: t >= t0 ? clamp(p * 1.6) : 0, filter: `blur(${(1 - p) * 14}px)`, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * dy}px)`};
};
