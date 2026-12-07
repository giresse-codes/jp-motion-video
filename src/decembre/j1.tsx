// Briques de la série J1 « Le Chrono » (noir + accent brutal), partagées par JP #1, #6, #11…
import {AbsoluteFill, Img, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {fichierOuNull} from '../lib/assets';
import {clamp, ease, prog, ressort} from '../motion/commun';
import {DECEMBRE as D, J1} from './config';
import {Bloc, BulleMessage, claque, secousse} from './commun';

/** Majuscules ultra grasses (Montserrat Black). */
export const titreJ1 = (taille: number, extra?: CSSProperties): CSSProperties => ({
  fontFamily: POLICES.titre,
  fontWeight: 900,
  fontSize: taille,
  lineHeight: 0.95,
  letterSpacing: -taille * 0.03,
  color: J1.blanc,
  textAlign: 'center',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  ...extra,
});

/** Fond noir J1 (léger vignettage). */
export const FondJ1: React.FC = () => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #1A1A1A 0%, #0A0A0A 62%, #000 100%)'}} />;

/** Texte barré en direct : un trait rouge le raye de gauche à droite à partir de t0. */
export const Barre: React.FC<{t: number; t0: number; children: ReactNode; epaisseur?: number; style?: CSSProperties}> = ({t, t0, children, epaisseur = 22, style}) => {
  const p = ease.inOut(prog(t, t0, t0 + 0.18));
  return (
    <div style={{position: 'relative', display: 'inline-block', ...style}}>
      {children}
      <div style={{position: 'absolute', left: -16, top: '50%', height: epaisseur, width: `calc((100% + 32px) * ${p})`, background: J1.rouge, transform: 'translateY(-50%) rotate(-3deg)', transformOrigin: 'left center', boxShadow: `0 0 24px ${J1.rouge}`}} />
    </div>
  );
};

/** Chrono circulaire rouge qui tourne autour d'un texte, puis s'arrête net. */
export const ChronoJ1: React.FC<{t: number; t0: number; arret: number; haut: string; bas: string; note?: string; tailleHaut?: number}> = ({t, t0, arret, haut, bas, note, tailleHaut = 200}) => {
  const p = ease.inOut(prog(t, t0, arret));
  const fini = t >= arret;
  const r = 330;
  const c = 2 * Math.PI * r;
  return (
    <AbsoluteFill style={{transform: `${secousse(t, arret, 12)} scale(${1 + 0.06 * (1 - ease.out(prog(t, t0, t0 + 0.3)))})`}}>
      <svg width={D.largeur} height={D.hauteur} style={{position: 'absolute'}}>
        <g transform="translate(540 860)">
          <circle r={r} fill="none" stroke="#222" strokeWidth={26} />
          {Array.from({length: 60}, (_, k) => (
            <line key={k} x1={0} y1={-r + 40} x2={0} y2={-r + (k % 5 ? 52 : 70)} stroke={k % 5 ? '#444' : '#888'} strokeWidth={k % 5 ? 3 : 6} transform={`rotate(${k * 6})`} />
          ))}
          <circle r={r} fill="none" stroke={J1.rouge} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${c * Math.min(1, p * 1.2)} ${c}`} transform="rotate(-90)" style={{filter: `drop-shadow(0 0 18px ${J1.rouge})`}} />
          <g transform={`rotate(${p * 360 * 1.75})`}>
            <line x1={0} y1={30} x2={0} y2={-r + 90} stroke={J1.rougeVif} strokeWidth={8} strokeLinecap="round" />
          </g>
          <circle r={16} fill={J1.rougeVif} />
        </g>
      </svg>
      <Bloc y={860}>
        <div style={{...titreJ1(tailleHaut), ...claque(t, t0 + 0.1, 0.2), textShadow: '0 0 30px #000, 0 0 60px #000'}}>{haut}</div>
        <div style={{...titreJ1(86), marginTop: 6, ...claque(t, t0 + 0.25, 0.2), textShadow: '0 0 30px #000'}}>{bas}</div>
      </Bloc>
      {note && (
        <Bloc y={1300}>
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 44, color: fini ? J1.blanc : J1.gris}}>{note}</div>
        </Bloc>
      )}
    </AbsoluteFill>
  );
};

/** Fin J1 : bulle verte stylisée, pilule rouge « Écris « JP » », numéro en très gros, logo en petit.
 *  `fige` : seconde à partir de laquelle l'image ne bouge plus. */
export const FinJ1: React.FC<{t: number; t0: number; fige: number}> = ({t, t0, fige}) => {
  const logo = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const a = (k: number) => ressort(t, t0 + k * 0.18, 1.8, 7);
  const pulse = 1 + 0.035 * Math.sin((t - t0) * Math.PI * 2 * 1.2) * clamp(prog(t, t0 + 0.8, t0 + 1.2)) * (t < fige ? 1 : 0);
  return (
    <AbsoluteFill>
      <Bloc y={330}>
        <div style={{transform: `scale(${a(0)})`}}>
          <BulleMessage taille={170} couleur={J1.vert} />
        </div>
      </Bloc>
      <Bloc y={620}>
        <div style={{transform: `scale(${a(1) * pulse})`, background: J1.rouge, borderRadius: 999, padding: '26px 70px', boxShadow: '0 0 50px rgba(225,6,0,0.55)', ...titreJ1(92, {letterSpacing: 0, textTransform: 'none'})}}>{D.ecrisJP}</div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 46, color: J1.gris, marginTop: 34, letterSpacing: 6, opacity: clamp(a(1))}}>SUR WHATSAPP</div>
      </Bloc>
      <Bloc y={960}>
        <div style={{...titreJ1(80, {color: J1.gris}), transform: `translateY(${(1 - a(2)) * 80}px)`, opacity: clamp(a(2))}}>{D.whatsapp.indicatif}</div>
        <div style={{...titreJ1(150, {letterSpacing: -2}), marginTop: 6, transform: `translateY(${(1 - a(3)) * 80}px)`, opacity: clamp(a(3))}}>{D.whatsapp.numero}</div>
      </Bloc>
      <Bloc y={1390}>
        <Img src={logo} style={{width: 440, opacity: clamp(prog(t, t0 + 0.9, t0 + 1.3))}} />
      </Bloc>
    </AbsoluteFill>
  );
};
