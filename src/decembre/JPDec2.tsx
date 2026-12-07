// JP #2 « Two hours at arrivals » : mini-documentaire en anglais, noir et blanc granuleux puis ambre chaud quand JP arrive.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-2/voix.mp3. Valeurs : JP2 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP2} from './config';

const C = JP2.couleurs;
const T = JP2.t;
const X = JP2.textes;
const M = JP2.message;

// ── Texte : une phrase par plan ──
const Phrase: React.FC<{
  t: number;
  de: number;
  a: number;
  lignes: readonly string[];
  tailles: number[];
  y: number;
  couleurs?: string[];
  police?: string;
  poids?: number;
  lueur?: string;
}> = ({t, de, a, lignes, tailles, y, couleurs, police = POLICES.titre, poids = 900, lueur = 'rgba(0,0,0,0)'}) => {
  if (t < de || t > a) return null;
  const sortie = 1 - prog(t, a - 0.1, a);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: sortie}}>
      {lignes.map((l, i) => {
        const p = ease.out(prog(t, de + i * 0.12, de + i * 0.12 + 0.26));
        return (
          <div
            key={i}
            style={{
              fontFamily: police,
              fontWeight: poids,
              fontSize: tailles[i] ?? tailles[0],
              lineHeight: 1.0,
              letterSpacing: police === POLICES.titre ? -2 : 0,
              color: couleurs?.[i] ?? C.blanc,
              opacity: clamp(p * 1.5),
              clipPath: `inset(0 0 ${(1 - p) * 100}% 0)`,
              transform: `translateY(${(1 - p) * 40}px)`,
              textShadow: `0 0 40px ${lueur}, 0 6px 30px rgba(0,0,0,0.7)`,
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};

// Chiffres qui défilent façon compteur bancaire : chaque chiffre est une colonne 0-9 qui roule.
const Rouleau: React.FC<{valeur: number; p: number; taille: number; couleur: string; tours?: number}> = ({valeur, p, taille, couleur, tours = 1}) => {
  const chiffres = String(valeur).split('');
  return (
    <span style={{display: 'inline-flex', height: taille * 1.05, overflow: 'hidden', verticalAlign: 'bottom'}}>
      {chiffres.map((c, i) => {
        const cible = Number(c) + 10 * (tours + i);
        const q = ease.outQuint(clamp(p * 1.15 - i * 0.08));
        const pos = q * cible;
        return (
          <span key={i} style={{display: 'inline-block', width: taille * 0.66, position: 'relative'}}>
            <span style={{position: 'absolute', left: 0, right: 0, top: -pos * taille * 1.05, textAlign: 'center', filter: `blur(${(1 - q) * 3}px)`}}>
              {Array.from({length: Math.ceil(cible) + 2}, (_, k) => (
                <div key={k} style={{height: taille * 1.05, lineHeight: `${taille * 1.05}px`, fontFamily: POLICES.titre, fontWeight: 900, fontSize: taille, color: couleur}}>
                  {k % 10}
                </div>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
};

const Grain: React.FC<{t: number; force: number}> = ({t, force}) => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: force}}>
    <svg width="1080" height="1920">
      <filter id="grain-jp2">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(t * 24) % 97} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="1080" height="1920" filter="url(#grain-jp2)" />
    </svg>
  </AbsoluteFill>
);

// ── A. Horloge de hall en time-lapse ──
const Horloge: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, 0, T.affiches[0]);
  const minutes = JP2.horloge.minutes * ease.inOut(p);
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(Math.floor(minutes % 60)).padStart(2, '0');
  const angleMin = (minutes / 60) * 360 + 50; // départ 21:08 environ, peu importe : c'est l'écoulement qui compte
  const angleH = ((minutes / 60 + 9.1) / 12) * 360;
  const angleS = t * 360 * 7;
  const flicker = 0.85 + 0.15 * hasard(Math.floor(t * 12));
  const R = 340;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#1C1C1C,#090909 70%)', overflow: 'hidden', filter: `brightness(${flicker})`}}>
      {/* plafond du hall : bandes lumineuses en perspective */}
      {Array.from({length: 7}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: -100, right: -100, top: 40 + i * i * 14, height: 10 + i * 3, background: 'rgba(255,255,255,0.14)', filter: 'blur(3px)', transform: `scaleX(${0.6 + i * 0.08})`}} />
      ))}
      {/* voyageurs en time-lapse : silhouettes floues qui filent */}
      {Array.from({length: 14}, (_, i) => {
        const v = 900 + hasard(i) * 1400;
        const sens = hasard(i + 9) > 0.5 ? 1 : -1;
        const x = (((hasard(i + 3) * 2000 + sens * t * v) % 2000) + 2000) % 2000 - 460;
        const h = 420 + hasard(i + 5) * 300;
        return (
          <div key={i} style={{position: 'absolute', left: x, top: 1920 - h - 80, width: 120 + hasard(i + 1) * 80, height: h, borderRadius: '60px 60px 10px 10px', background: `rgba(${110 + hasard(i) * 80},${110 + hasard(i) * 80},${110 + hasard(i) * 80},0.35)`, filter: 'blur(26px)'}} />
        );
      })}
      {/* compteur */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 64, color: 'rgba(255,255,255,0.65)', letterSpacing: 4}}>
        00:00 <span style={{color: 'rgba(255,255,255,0.35)'}}>→</span>{' '}
        <span style={{color: '#fff', fontSize: 92, fontWeight: 800}}>
          {hh}:{mm}
        </span>
      </div>
      {/* horloge */}
      <div style={{position: 'absolute', left: 540 - R, top: 1240 - R, width: 2 * R, height: 2 * R, borderRadius: R, background: 'radial-gradient(circle at 40% 35%, #F4F4F2, #CFCFCB)', boxShadow: '0 0 0 22px #1A1A1A, 0 0 0 26px #555, 0 40px 120px rgba(0,0,0,0.8)'}}>
        {Array.from({length: 60}, (_, i) => (
          <div key={i} style={{position: 'absolute', left: R - (i % 5 ? 4 : 9), top: 16, width: i % 5 ? 8 : 18, height: i % 5 ? 30 : 70, background: '#111', transformOrigin: `50% ${R - 16}px`, transform: `rotate(${i * 6}deg)`}} />
        ))}
        {[
          {a: angleH, l: R * 0.55, e: 30},
          {a: angleMin, l: R * 0.82, e: 20},
        ].map((g, i) => (
          <div key={i} style={{position: 'absolute', left: R - g.e / 2, top: R - g.l, width: g.e, height: g.l + 40, background: '#111', borderRadius: 6, transformOrigin: `50% ${g.l}px`, transform: `rotate(${g.a}deg)`}} />
        ))}
        {/* trotteuse floue (time-lapse) */}
        <div style={{position: 'absolute', inset: 30, borderRadius: R, background: `conic-gradient(from ${angleS}deg, rgba(80,80,80,0.45), transparent 25%)`, filter: 'blur(4px)'}} />
        <div style={{position: 'absolute', left: R - 18, top: R - 18, width: 36, height: 36, borderRadius: 18, background: '#111'}} />
      </div>
    </AbsoluteFill>
  );
};

// ── B. Affiches éditoriales noir et blanc avec disque gris ──
const Icone: React.FC<{type: string; couleur: string}> = ({type, couleur}) => {
  if (type === 'avion')
    return (
      <svg width="360" height="360" viewBox="0 0 24 24">
        <path fill={couleur} d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
      </svg>
    );
  if (type === 'valises')
    return (
      <svg width="420" height="360" viewBox="0 0 34 24">
        {[0, 11, 22].map((x, i) => (
          <g key={i} transform={`translate(${x} ${i === 1 ? 0 : 4})`}>
            <rect x="1" y="5" width="10" height={i === 1 ? 18 : 14} rx="2" fill={couleur} />
            <rect x="4" y="2" width="4" height="4" rx="1" fill="none" stroke={couleur} strokeWidth="1.2" />
          </g>
        ))}
      </svg>
    );
  return (
    <svg width="380" height="220" viewBox="0 0 38 22">
      <rect x="1" y="1" width="32" height="20" rx="4" fill="none" stroke={couleur} strokeWidth="2" />
      <rect x="34" y="7" width="3" height="8" rx="1" fill={couleur} />
      <rect x="4" y="4" width="2" height="14" rx="1" fill={couleur} />
    </svg>
  );
};

const Affiche: React.FC<{t: number; i: number}> = ({t, i}) => {
  const a = JP2.affiches[i];
  const de = T.affiches[i];
  const fin = i < 2 ? T.affiches[i + 1] : T.message;
  const p = ease.outQuint(prog(t, de, de + 0.4));
  const pousse = ease.inOut(prog(t, fin, fin + 0.4)); // la page suivante la recouvre
  const clair = a.fond === 'papier';
  const encre = clair ? C.noir : C.blanc;
  const tl = t - de;
  return (
    <AbsoluteFill
      style={{
        background: clair ? C.papier : C.noir,
        transform: `translateX(${(1 - p) * 1150 - pousse * 260}px) rotate(${(1 - p) * 7}deg)`,
        transformOrigin: '0% 100%',
        boxShadow: '-40px 0 80px rgba(0,0,0,0.6)',
        filter: `brightness(${1 - pousse * 0.5})`,
        overflow: 'hidden',
      }}
    >
      <div style={{position: 'absolute', left: 70, right: 70, top: 260, display: 'flex', justifyContent: 'space-between', fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 30, color: encre, opacity: 0.7, letterSpacing: 3}}>
        <span>{a.rubrique}</span>
        <span>ARRIVALS</span>
      </div>
      <div style={{position: 'absolute', left: 70, right: 70, top: 310, height: 3, background: encre, opacity: 0.6}} />
      {/* disque d'accent */}
      <div style={{position: 'absolute', left: 540 - 300 + (i - 1) * 60, top: 470 + tl * -14, width: 600, height: 600, borderRadius: 300, background: C.gris, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(0.85, 1, ease.out(prog(t, de + 0.1, de + 0.6)))})`}}>
        <div style={{transform: `scale(${1 + tl * 0.03})`}}>
          <Icone type={a.icone} couleur={clair ? C.papier : C.noir} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1120, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 900, fontSize: 280, lineHeight: 0.9, letterSpacing: -10, color: encre}}>
        {a.grand}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1400, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 104, letterSpacing: 12, color: encre}}>{a.petit}</div>
    </AbsoluteFill>
  );
};

// ── C. Capture de message, noir et blanc ──
const Message: React.FC<{t: number}> = ({t}) => {
  const p = ease.outQuint(prog(t, T.message, T.message + 0.4));
  const pR = ressort(t, T.recu, 1.8, 9);
  const pM = ressort(t, T.moi, 1.8, 9);
  const zoom = ease.inOut(prog(t, T.neuf, T.neuf + 0.5));
  const bulle = {fontFamily: POLICES.texte, fontSize: 44, lineHeight: 1.3, padding: '24px 34px 16px', maxWidth: 720} as const;
  return (
    <AbsoluteFill style={{background: '#141414', transform: `translateX(${(1 - p) * 1150}px) scale(${1 + zoom * 0.08})`, transformOrigin: '50% 50%', filter: 'grayscale(1)'}}>
      <div style={{position: 'absolute', left: 70, right: 70, top: 60, display: 'flex', justifyContent: 'space-between', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 36, color: '#fff'}}>
        <span>{M.heureMaintenant}</span>
        <span style={{fontSize: 30}}>4 %</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 130, height: 160, borderBottom: '2px solid #2a2a2a', display: 'flex', alignItems: 'center', gap: 28, padding: '0 60px'}}>
        <div style={{width: 100, height: 100, borderRadius: 50, background: '#555'}} />
        <div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 44, color: '#fff'}}>{M.contact}</div>
          <div style={{fontFamily: POLICES.texte, fontSize: 30, color: '#999'}}>{M.statut}</div>
        </div>
      </div>
      {t >= T.recu && (
        <div style={{position: 'absolute', left: 50, top: 760, transformOrigin: '0% 100%', transform: `scale(${mix(0.4, 1, pR)})`}}>
          <div style={{...bulle, background: '#3A3A3A', color: '#fff', borderRadius: '12px 44px 44px 44px'}}>
            {M.recu}
            <div style={{textAlign: 'right', fontSize: 28 + zoom * 26, fontWeight: 700, color: zoom > 0.5 ? '#fff' : '#aaa', marginTop: 6}}>{M.recuHeure}</div>
          </div>
        </div>
      )}
      {t >= T.moi && (
        <div style={{position: 'absolute', right: 50, top: 1000, transformOrigin: '100% 100%', transform: `scale(${mix(0.4, 1, pM)})`}}>
          <div style={{...bulle, background: '#D8D8D8', color: '#111', borderRadius: '44px 12px 44px 44px'}}>
            {M.moi}
            <div style={{textAlign: 'right', fontSize: 28, color: '#555', marginTop: 6}}>
              {M.moiHeure} · {M.vu}
            </div>
          </div>
        </div>
      )}
      <div style={{position: 'absolute', left: 30, right: 30, bottom: 120, height: 110, borderRadius: 55, background: '#222'}} />
    </AbsoluteFill>
  );
};

// ── E. Plan Veo P8 recadré en vertical, passage du noir et blanc à l'ambre ──
const Plan: React.FC<{t: number; de: number; a: number; debutSource: number; vitesse: number; couleur: number; flou?: number; centre: readonly number[]}> = ({t, de, a, debutSource, vitesse, couleur, flou = 0, centre}) => {
  const src = fichierOuNull(JP2.plan.src);
  const p = prog(t, de, a);
  const largeur = (DEC.hauteur * 16) / 9;
  const cx = mix(centre[0], centre[1], ease.inOut(p));
  const gauche = clamp(DEC.largeur / 2 - cx * largeur, DEC.largeur - largeur, 0);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {src ? (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(debutSource * DEC.fps)}
            playbackRate={vitesse}
            style={{
              position: 'absolute',
              top: 0,
              left: gauche,
              height: DEC.hauteur,
              width: largeur,
              transform: `scale(${mix(1.02, 1.1, p)})`,
              filter: `grayscale(${1 - couleur}) saturate(${mix(1, 1.15, couleur)}) contrast(1.08) blur(${flou}px) brightness(${flou ? 0.4 : 1})`,
            }}
          />
        </Sequence>
      ) : (
        <AbsoluteFill style={{background: `radial-gradient(circle at 50% 60%, ${C.ambre}, transparent 30%), #05030A`}} />
      )}
      <AbsoluteFill style={{background: C.ambre, mixBlendMode: 'soft-light', opacity: 0.45 * couleur}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.6), transparent 32%, transparent 70%, rgba(0,0,0,0.6))'}} />
    </AbsoluteFill>
  );
};

// ── F. Compteurs ambre ──
const Compteurs: React.FC<{t: number}> = ({t}) => {
  const p1 = prog(t, T.compteurs + 0.1, T.compteurs + 1.0);
  const temp = Math.round(mix(X.climDe, X.climA, ease.out(p1)));
  const e1 = ease.out(prog(t, T.compteurs, T.compteurs + 0.3));
  const e2 = ease.out(prog(t, T.bagages, T.bagages + 0.3));
  const p2 = prog(t, T.bagages + 0.15, T.bagagesFin);
  const fini = t >= T.bagagesFin;
  const carte = {position: 'absolute', left: 70, right: 70, padding: '44px 50px', borderRadius: 48, background: 'rgba(20,12,4,0.55)', border: `2px solid ${C.ambre}55`, backdropFilter: 'blur(10px)'} as const;
  const etiquette = {fontFamily: POLICES.titre, fontWeight: 800, fontSize: 48, letterSpacing: 4, color: C.ambre} as const;
  return (
    <>
      <div style={{...carte, top: 380, opacity: e1, transform: `translateY(${(1 - e1) * 60}px)`}}>
        <div style={etiquette}>{X.clim}</div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 230, lineHeight: 1.05, color: '#fff', letterSpacing: -6}}>
          {temp}°<span style={{fontSize: 110, color: C.ambre}}>C</span>
        </div>
      </div>
      {t >= T.bagages && (
        <div style={{...carte, top: 900, opacity: e2, transform: `translateY(${(1 - e2) * 60}px)`}}>
          <div style={etiquette}>{X.bagages}</div>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 26, marginTop: 6}}>
            <Rouleau valeur={X.bagagesMin} p={p2} taille={230} couleur="#fff" tours={2} />
            <span style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 130, lineHeight: 1.5, color: C.ambre}}>MIN</span>
            <span style={{marginLeft: 'auto', marginBottom: 50, width: 96, height: 96, borderRadius: 48, background: C.ambre, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${fini ? ressort(t, T.bagagesFin, 2, 8) : 0})`}}>
              <svg width="56" height="56" viewBox="0 0 24 24">
                <path d="M4 12.5 9.5 18 20 6.5" stroke={C.noir} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        </div>
      )}
    </>
  );
};

// ── G. Offre + fin ──
const Fin: React.FC<{t: number}> = ({t}) => {
  const pL = ressort(t, T.fin, 1.4, 6);
  const pO = ease.out(prog(t, T.offre, T.offre + 0.35));
  const prix = Math.round(mix(0, X.prix, ease.out(prog(t, T.prixDe, T.prixA))) / 100) * 100;
  const pR = ease.out(prog(t, T.reserve, T.reserve + 0.35));
  const logo = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });
  const disque = ease.out(prog(t, T.fin, T.fin + 0.8));
  return (
    <AbsoluteFill style={{background: C.noir, overflow: 'hidden'}}>
      {/* disque d'accent ambre, rappel des affiches */}
      <div style={{position: 'absolute', left: 540 - 520, top: 260, width: 1040, height: 1040, borderRadius: 520, background: `radial-gradient(circle, ${C.ambre}40, ${C.ambre}10 60%, transparent 70%)`, transform: `scale(${mix(0.5, 1, disque)})`, opacity: disque}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 420, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.25, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
        <Img src={logo} style={{width: 640}} />
      </div>
      {t >= T.offre && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 690, textAlign: 'center', opacity: pO, transform: `translateY(${(1 - pO) * 40}px)`}}>
          <div style={{fontFamily: POLICES_MOTION.serif, fontWeight: 700, fontSize: 112, color: '#fff', lineHeight: 1}}>{X.offre}</div>
          <div style={{height: 2, width: 420, margin: '26px auto', background: `${C.ambre}AA`}} />
          <div style={{fontFamily: POLICES_MOTION.serif, fontWeight: 700, fontSize: 60, color: 'rgba(255,255,255,0.75)', fontStyle: 'italic'}}>{X.offreDe}</div>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.05, color: C.ambre, letterSpacing: -4, textShadow: `0 0 50px ${C.ambre}66`}}>
            {prix.toLocaleString('en-US')} <span style={{fontSize: 70, color: '#fff', letterSpacing: 2}}>{X.devise}</span>
          </div>
        </div>
      )}
      {t >= T.reserve && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1150, display: 'flex', justifyContent: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '18px 40px', borderRadius: 60, background: 'rgba(242,165,65,0.12)', border: `2px solid ${C.ambre}88`}}>
            <div style={{width: 60, height: 60, borderRadius: 30, background: '#2FCB6A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <svg width="34" height="34" viewBox="0 0 24 24">
                <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
              </svg>
            </div>
            <span style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: '#fff'}}>{X.reserve}</span>
          </div>
        </div>
      )}
      {t >= T.reserve && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center', opacity: pR}}>
          <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 70, color: C.ambre, letterSpacing: 2}}>+237</div>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.05, letterSpacing: -4, color: '#fff', whiteSpace: 'nowrap'}}>
            {chiffres.split('').map((c, i) => {
              const ordre = visibles.findIndex((v) => i < v);
              const q = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.25), 2);
              return (
                <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 40 : 0, opacity: i < nb ? 1 : 0.12, transform: `translateY(${(1 - q) * 30}px)`}}>
                  {c}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

export const JPDec2: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP2.bande);
  const logoPetit = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const couleur = ease.inOut(prog(t, T.p8, T.p8 + 0.7));
  const flash = t >= T.p8 ? 1 - prog(t, T.p8, T.p8 + 0.3) : 0;

  let scene: ReactNode;
  if (t < T.affiches[0] + 0.4) {
    scene = (
      <>
        <Horloge t={t} />
        {t >= T.affiches[0] && <Affiche t={t} i={0} />}
      </>
    );
  } else if (t < T.message + 0.4) {
    scene = (
      <>
        {JP2.affiches.map((_, i) => (t >= T.affiches[i] && t < (i < 2 ? T.affiches[i + 1] : T.message) + 0.4 ? <Affiche key={i} t={t} i={i} /> : null))}
        {t >= T.message && <Message t={t} />}
      </>
    );
  } else if (t < T.noir) {
    scene = <Message t={t} />;
  } else if (t < T.p8) {
    scene = <AbsoluteFill style={{background: '#000'}} />;
  } else if (t < T.compteurs) {
    scene = <Plan t={t} de={T.p8} a={T.compteurs} debutSource={JP2.plan.debutSource} vitesse={JP2.plan.vitesse} couleur={couleur} centre={JP2.plan.centreX} />;
  } else if (t < T.fin) {
    scene = (
      <>
        <Plan t={t} de={T.compteurs} a={T.fin} debutSource={JP2.planFond.debutSource} vitesse={JP2.planFond.vitesse} couleur={1} flou={16} centre={[0.5, 0.5]} />
        <Compteurs t={t} />
      </>
    );
  } else {
    scene = <Fin t={t} />;
  }

  const nb = t < T.p8; // noir et blanc
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scene}

      <Phrase t={t} de={0.12} a={T.hook2} lignes={X.hook[0]} tailles={[80, 175]} y={260} couleurs={['rgba(255,255,255,0.75)', C.blanc]} />
      <Phrase t={t} de={T.hook2} a={T.affiches[0]} lignes={X.hook[1]} tailles={[150, 104]} y={270} couleurs={[C.blanc, 'rgba(255,255,255,0.75)']} />
      <Phrase t={t} de={T.recu} a={T.neuf} lignes={[X.otw]} tailles={[110]} y={420} police={POLICES_MOTION.serif} poids={700} />
      <Phrase t={t} de={T.neuf + 0.1} a={T.noir} lignes={[X.neuf]} tailles={[200]} y={1340} />
      {t >= T.noir && t < T.p8 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 780, textAlign: 'center'}}>
          {X.noir.map((l, i) => {
            const q = ease.out(prog(t, T.noirLignes[i], T.noirLignes[i] + 0.5));
            return (
              <div key={i} style={{fontFamily: POLICES.texte, fontWeight: 400, fontSize: 84, lineHeight: 1.45, letterSpacing: 6, color: '#fff', opacity: q * (i === 0 ? 0.6 : 1), filter: `blur(${(1 - q) * 8}px)`}}>
                {l}
              </div>
            );
          })}
        </div>
      )}
      <Phrase t={t} de={T.deja} a={T.avant} lignes={[X.deja]} tailles={[140]} y={300} couleurs={[C.ambre]} lueur={`${C.ambre}88`} />
      <Phrase t={t} de={T.avant} a={T.pancarte} lignes={X.avant} tailles={[150, 84]} y={290} couleurs={[C.ambre, C.blanc]} lueur={`${C.ambre}88`} />
      <Phrase t={t} de={T.pancarte} a={T.compteurs} lignes={X.pancarte} tailles={[170, 110]} y={290} couleurs={[C.ambre, C.blanc]} lueur={`${C.ambre}88`} />

      {/* petit logo JP, coin haut droit, jusqu'à la fin */}
      {t < T.fin && <Img src={logoPetit} style={{position: 'absolute', top: 160, right: 64, width: DEC.logoPetit.largeur, opacity: DEC.logoPetit.opacite}} />}

      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.55, pointerEvents: 'none'}} />
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.5) 100%)'}} />
      <Grain t={t} force={nb ? 0.28 : 0.12} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
