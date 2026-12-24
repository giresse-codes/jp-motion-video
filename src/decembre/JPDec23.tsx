// JP #23 « Last Christmas, le taxi n'est jamais venu » : « Noël dernier » en gris froid et grain (attente, cadeaux,
// téléphone qui cherche, batterie à 10 %), puis bascule sur le temps fort en couleur chaude avec guirlandes dorées.
// Coupes sur la grille de 108 BPM. Rouge : seulement le logo. Fonction pure du temps t (s). Valeurs : JP23 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP23} from './config';

const C = JP23.couleurs;
const T = JP23.t;
const X = JP23.textes;
const P = JP23.plans;
const K = (n: number) => n * JP23.temps; // n-ième temps de la grille
const COUPE = {
  cadeaux: K(JP23.coupes.cadeaux),
  telephone: K(JP23.coupes.telephone),
  bascule: K(JP23.coupes.bascule),
  portiere: K(JP23.coupes.portiere),
  interieur: K(JP23.coupes.interieur),
  voieRapide: K(JP23.coupes.voieRapide),
  fin: K(JP23.coupes.fin),
};

type Plan = {src: string; debutSource: number; vitesse: number; cadrage: number};

const Clip: React.FC<{plan: Plan; de: number; zoom?: number; origine?: string; filtre?: string}> = ({plan, de, zoom = 1, origine = '50% 45%', filtre}) => {
  const src = fichierOuNull(plan.src);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {src && (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(plan.debutSource * DEC.fps)}
            playbackRate={plan.vitesse}
            style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${plan.cadrage * 100}% 50%`, transform: `scale(${zoom})`, transformOrigin: origine, filter: filtre}}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

const Grain: React.FC<{t: number; force: number}> = ({t, force}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: force, mixBlendMode: 'overlay'}}>
    <svg width="100%" height="100%">
      <filter id="grain23">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(t * DEC.fps) % 97} />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain23)" />
    </svg>
  </AbsoluteFill>
);

/** Icône de batterie (niveau 0 à 1). Faible : ambre, jamais rouge. */
const Batterie: React.FC<{niveau: number; largeur: number}> = ({niveau, largeur}) => {
  const faible = niveau <= 0.2;
  return (
    <svg width={largeur} height={largeur * 0.48} viewBox="0 0 50 24">
      <rect x="1" y="1" width="43" height="22" rx="5" fill="none" stroke={faible ? '#FFB547' : '#fff'} strokeWidth="2" />
      <rect x="45.5" y="8" width="3.5" height="8" rx="1.5" fill={faible ? '#FFB547' : '#fff'} />
      <rect x="4" y="4" width={37 * clamp(niveau)} height="16" rx="3" fill={faible ? '#FFB547' : '#fff'} />
    </svg>
  );
};

/** Téléphone dessiné : barre d'état, carte grise, recherche qui tourne (ou « aucun chauffeur »). */
const Telephone: React.FC<{t: number; largeur: number; niveau: number; aucun?: boolean}> = ({t, largeur, niveau, aucun}) => {
  const h = largeur * 2.05;
  const pct = Math.round(niveau * 100);
  return (
    <div style={{width: largeur, height: h, borderRadius: largeur * 0.13, background: '#111', padding: largeur * 0.035, boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 60px rgba(160,200,255,0.25)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: largeur * 0.1, overflow: 'hidden', background: 'linear-gradient(180deg, #1B222C, #0E1218)'}}>
        {/* barre d'état */}
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: `${largeur * 0.05}px ${largeur * 0.08}px`, fontFamily: POLICES.texte, fontWeight: 700, fontSize: largeur * 0.06, color: '#fff'}}>
          <span>22:47</span>
          <span style={{display: 'flex', alignItems: 'center', gap: largeur * 0.02, color: niveau <= 0.2 ? '#FFB547' : '#fff'}}>
            {pct} %
            <Batterie niveau={niveau} largeur={largeur * 0.11} />
          </span>
        </div>
        {/* carte grise */}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', left: 0, right: 0, top: '12%', width: '100%', height: '55%', opacity: 0.35}}>
          {Array.from({length: 9}, (_, i) => (
            <line key={i} x1={hasard(i) * 100} y1={0} x2={hasard(i + 20) * 100} y2={100} stroke="#8A96A6" strokeWidth={i % 3 === 0 ? 3 : 1.2} />
          ))}
          {Array.from({length: 6}, (_, i) => (
            <line key={`h${i}`} x1={0} y1={hasard(i + 40) * 100} x2={100} y2={hasard(i + 60) * 100} stroke="#8A96A6" strokeWidth={1.2} />
          ))}
        </svg>
        {/* recherche */}
        <div style={{position: 'absolute', left: 0, right: 0, top: '30%', display: 'flex', justifyContent: 'center'}}>
          {[0, 1, 2].map((i) => {
            const r = ((t * 0.9 + i / 3) % 1) * largeur * 0.5;
            return <div key={i} style={{position: 'absolute', width: r * 2, height: r * 2, marginTop: -r + largeur * 0.1, borderRadius: '50%', border: `${largeur * 0.008}px solid ${C.blafard}`, opacity: aucun ? 0 : 1 - (r / (largeur * 0.5))}} />;
          })}
          <div style={{width: largeur * 0.06, height: largeur * 0.06, marginTop: largeur * 0.07, borderRadius: '50%', background: C.blafard}} />
        </div>
        <div style={{position: 'absolute', left: '6%', right: '6%', bottom: '8%', padding: largeur * 0.05, borderRadius: largeur * 0.06, background: '#222A35', textAlign: 'center'}}>
          {!aucun && (
            <svg width={largeur * 0.12} height={largeur * 0.12} viewBox="0 0 24 24" style={{transform: `rotate(${t * 360}deg)`}}>
              <circle cx="12" cy="12" r="9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
              <path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
            </svg>
          )}
          <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: largeur * 0.068, color: aucun ? '#FFB547' : '#fff', marginTop: largeur * 0.02}}>{aucun ? X.aucun : X.recherche}</div>
        </div>
      </div>
    </div>
  );
};

/** Cadeaux posés au sol, dessinés (gris, rubans ternes), sous le cône du lampadaire. */
const Cadeaux: React.FC<{t: number}> = ({t}) => {
  const e = t - COUPE.cadeaux;
  const boites = [
    {x: 170, l: 330, h: 300, c: '#4A525C', r: '#9AA3AD'},
    {x: 520, l: 260, h: 380, c: '#3B424B', r: '#B8BFC7'},
    {x: 380, l: 220, h: 190, c: '#5B636D', r: '#8C949E'},
  ];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 10%, #3A4350 0%, #12161C 55%, #07090C 100%)', transform: `scale(${mix(1.08, 1.0, ease.out(prog(e, 0, 1.6)))})`}}>
      {/* cône du lampadaire */}
      <div style={{position: 'absolute', left: 140, right: 140, top: 0, height: 1500, background: 'linear-gradient(180deg, rgba(207,230,255,0.28), rgba(207,230,255,0.02))', clipPath: 'polygon(42% 0, 58% 0, 100% 100%, 0 100%)'}} />
      {/* sol mouillé */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1330, bottom: 0, background: 'linear-gradient(180deg, #2A3038, #0B0D10)'}} />
      {/* pluie fine */}
      {Array.from({length: 40}, (_, i) => {
        const y = ((e * 1400 + hasard(i) * 1920) % 1920) - 100;
        return <div key={i} style={{position: 'absolute', left: hasard(i + 9) * 1080, top: y, width: 2, height: 60, background: 'rgba(207,230,255,0.25)', transform: 'rotate(8deg)'}} />;
      })}
      {boites.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: b.x, top: 1340 - b.h + i * 4, width: b.l, height: b.h, background: b.c, borderRadius: 10, boxShadow: '0 30px 40px rgba(0,0,0,0.6)'}}>
          <div style={{position: 'absolute', left: b.l / 2 - 14, top: 0, width: 28, bottom: 0, background: b.r}} />
          <div style={{position: 'absolute', top: b.h * 0.3, left: 0, right: 0, height: 28, background: b.r}} />
          <div style={{position: 'absolute', left: b.l / 2 - 60, top: -50, width: 120, height: 60, borderRadius: '60px 60px 10px 10px', border: `16px solid ${b.r}`, borderBottom: 'none'}} />
          {/* reflet dans la flaque */}
          <div style={{position: 'absolute', left: 0, top: b.h + 10, width: b.l, height: b.h * 0.5, background: `linear-gradient(180deg, ${b.c}88, transparent)`, filter: 'blur(6px)'}} />
        </div>
      ))}
    </AbsoluteFill>
  );
};

/** Guirlande dorée : ampoules sur un fil en chaînette, qui scintillent. */
const Guirlande: React.FC<{t: number; haut: number; arrivee: number; phase?: number}> = ({t, haut, arrivee, phase = 0}) => {
  const n = 15;
  const p = ease.out(prog(t, arrivee, arrivee + 0.6));
  const pts = Array.from({length: n}, (_, i) => {
    const u = i / (n - 1);
    return [u * 1160 - 40, haut + Math.sin(u * Math.PI) * 120 + Math.sin(u * Math.PI * 3) * 18] as const;
  });
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <polyline points={pts.map(([x, y]) => `${x},${y}`).join(' ')} fill="none" stroke="rgba(30,20,10,0.8)" strokeWidth="3" />
        {pts.map(([x, y], i) => {
          const allume = i / n < p;
          const sc = 0.65 + 0.35 * Math.sin(t * 6 + i * 1.7 + phase);
          return allume ? (
            <g key={i}>
              <circle cx={x} cy={y + 16} r={46 * sc} fill={C.or} opacity={0.18} />
              <circle cx={x} cy={y + 16} r={11} fill="#FFE2A0" opacity={0.75 + 0.25 * sc} />
            </g>
          ) : null;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Lumières floues dorées en fond (bokeh). */
const Bokeh: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
    {Array.from({length: 14}, (_, i) => {
      const r = 50 + hasard(i) * 90;
      return <div key={i} style={{position: 'absolute', left: hasard(i + 3) * 1080 - r, top: hasard(i + 11) * 1920 - r + Math.sin(t * 0.6 + i) * 20, width: r * 2, height: r * 2, borderRadius: '50%', background: `radial-gradient(circle, rgba(255,200,97,${0.18 + hasard(i + 5) * 0.2}), transparent 70%)`}} />;
    })}
  </AbsoluteFill>
);

const Texte: React.FC<{t: number; de: number; haut: number; taille: number; couleur?: string; police?: string; italique?: boolean; children: ReactNode}> = ({t, de, haut, taille, couleur = '#fff', police = POLICES.titre, italique, children}) => {
  if (t < de) return null;
  const p = ease.outQuint(prog(t, de, de + 0.35));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: haut, textAlign: 'center', fontFamily: police, fontStyle: italique ? 'italic' : 'normal', fontWeight: 800, fontSize: taille, lineHeight: 1.08, color: couleur, opacity: p, transform: `translateY(${(1 - p) * 34}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.9)'}}>
      {children}
    </div>
  );
};

export const JPDec23: React.FC<{tendance?: boolean}> = ({tendance = false}) => {
  const t = useT();
  const bande = fichierOuNull(tendance ? JP23.bandeTendance : JP23.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  const avant = t < COUPE.bascule;
  // secousse de l'impact à l'image 0 et à chaque coupe de l'« avant »
  const coups = [0, COUPE.cadeaux, COUPE.telephone];
  const choc = coups.reduce((s, c) => s + (t >= c ? Math.exp(-10 * (t - c)) * 22 : 0), 0);
  const sx = (hasard(Math.floor(t * 30)) - 0.5) * choc;
  const sy = (hasard(Math.floor(t * 30) + 4) - 0.5) * choc;
  // batterie : 34 % → 10 % sur « le téléphone à dix pour cent »
  const niveau = t < COUPE.telephone ? 0.34 : mix(0.34, 0.1, ease.inOut(prog(t, COUPE.telephone + 0.1, T.dixPourCent)));

  let scene: ReactNode;
  if (t < COUPE.cadeaux) {
    scene = (
      <>
        <Clip plan={P.attente} de={0} zoom={mix(1.22, 1.1, ease.out(prog(t, 0, COUPE.cadeaux)))} origine="45% 35%" filtre="grayscale(0.9) contrast(1.15) brightness(0.8)" />
        {/* téléphone tenu en bas du cadre, qui cherche sans fin */}
        <div style={{position: 'absolute', left: 330, top: 1150 + Math.sin(t * 2.2) * 12, transform: `rotate(${-7 + Math.sin(t * 1.7) * 1.5}deg)`}}>
          <Telephone t={t} largeur={420} niveau={niveau} />
        </div>
      </>
    );
  } else if (t < COUPE.telephone) {
    scene = <Cadeaux t={t} />;
  } else if (t < COUPE.bascule) {
    const e = t - COUPE.telephone;
    scene = (
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #1E2733, #06080B 75%)'}}>
        <div style={{position: 'absolute', left: 260, top: 250 + Math.sin(t * 2) * 8, transform: `scale(${mix(0.92, 1.04, ease.out(prog(e, 0, 2.7)))}) rotate(${Math.sin(t * 1.4) * 1.2}deg)`}}>
          <Telephone t={t} largeur={560} niveau={niveau} aucun={t >= T.personne} />
        </div>
      </AbsoluteFill>
    );
  } else if (t < COUPE.portiere) {
    scene = <Clip plan={P.p1} de={COUPE.bascule} zoom={mix(1.04, 1.12, prog(t, COUPE.bascule, COUPE.portiere))} filtre="saturate(1.2) sepia(0.2) brightness(1.08)" />;
  } else if (t < COUPE.interieur) {
    scene = <Clip plan={P.portiere} de={COUPE.portiere} zoom={mix(1.02, 1.1, prog(t, COUPE.portiere, COUPE.interieur))} filtre="saturate(1.2) sepia(0.2) brightness(1.3)" />;
  } else if (t < COUPE.voieRapide) {
    const flou = ease.inOut(prog(t, T.offres[0] - 0.4, T.offres[0]));
    scene = <Clip plan={P.p4} de={COUPE.interieur} zoom={mix(1.04, 1.1, prog(t, COUPE.interieur, COUPE.voieRapide))} filtre={`saturate(1.15) sepia(0.15) brightness(${mix(1, 0.5, flou)}) blur(${flou * 8}px)`} />;
  } else if (t < COUPE.fin) {
    // feux arrière ramenés à l'ambre : le rouge reste réservé au logo
    scene = <Clip plan={P.voieRapide} de={COUPE.voieRapide} zoom={mix(1.0, 1.1, prog(t, COUPE.voieRapide, COUPE.fin))} origine="50% 70%" filtre="hue-rotate(24deg) sepia(0.5) saturate(1.2) brightness(1.1)" />;
  } else {
    scene = <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${C.nuitBleue}, ${C.nuit} 75%)`}} />;
  }

  const flash = t >= COUPE.bascule ? Math.exp(-6 * (t - COUPE.bascule)) : 0;
  const pL = ressort(t, T.logo, 1.4, 6);
  const pR = ease.out(prog(t, T.ecrivez, T.ecrivez + 0.35));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });

  return (
    <AbsoluteFill style={{background: C.nuit, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px)`}}>{scene}</AbsoluteFill>
      {avant ? (
        <>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(60,90,130,0.25), rgba(5,8,14,0.5))', mixBlendMode: 'multiply'}} />
          <Grain t={t} force={0.6} />
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, transparent 55%, rgba(0,0,0,0.65) 100%)'}} />
        </>
      ) : (
        <>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,200,97,0.14), transparent 35%, rgba(7,10,18,0.55) 100%)'}} />
          <Bokeh t={t} />
          {t < T.logo && <Guirlande t={t} haut={250} arrivee={COUPE.bascule} />}
          {t < T.logo && <Guirlande t={t} haut={1560} arrivee={COUPE.bascule + 0.3} phase={2} />}
        </>
      )}
      {flash > 0 && <AbsoluteFill style={{background: C.or, opacity: flash * 0.75, mixBlendMode: 'screen'}} />}

      {/* hook */}
      {t < COUPE.cadeaux && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 720, textAlign: 'center', opacity: 1 - prog(t, COUPE.cadeaux - 0.15, COUPE.cadeaux)}}>
          {X.hook.map((l, i) => {
            const d = T.hook[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.3));
            return (
              <div key={l} style={{fontFamily: i === 0 ? POLICES_MOTION.serif : POLICES.titre, fontStyle: i === 0 ? 'italic' : 'normal', fontWeight: i === 0 ? 700 : 900, fontSize: i === 0 ? 130 : 92, lineHeight: 1.05, letterSpacing: i === 0 ? 0 : -2, color: i === 0 ? C.blafard : '#fff', marginTop: i === 1 ? 18 : 0, opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${mix(1.15, 1, p)})`, textShadow: '0 8px 34px rgba(0,0,0,0.95)'}}>
                {l}
              </div>
            );
          })}
        </div>
      )}

      {/* avant : cadeaux, téléphone, personne */}
      {t >= COUPE.cadeaux && t < COUPE.telephone && (
        <Texte t={t} de={T.cadeaux} haut={420} taille={88} couleur={C.froid}>
          {X.cadeaux}
        </Texte>
      )}
      {t >= COUPE.telephone && avant && (
        <>
          <Texte t={t} de={T.telephone} haut={1470} taille={84} couleur="#fff">
            {X.telephone}
          </Texte>
          <Texte t={t} de={T.personne} haut={1585} taille={74} couleur={C.froid} police={POLICES_MOTION.serif} italique>
            {X.personne}
          </Texte>
        </>
      )}

      {/* This Christmas */}
      {!avant && t < COUPE.interieur && (
        <>
          <Texte t={t} de={T.this} haut={470} taille={124} couleur={C.or} police={POLICES_MOTION.serif} italique>
            {X.this}
          </Texte>
          {X.anglais.map((l, i) => (
            <Texte key={l} t={t} de={T.anglais[i]} haut={1060 + i * 115} taille={92}>
              {l}
            </Texte>
          ))}
        </>
      )}

      {/* prix sur l'intérieur */}
      {t >= T.offres[0] && t < T.slogan[0] && (
        <div style={{position: 'absolute', left: 64, right: 64, top: 480, opacity: 1 - prog(t, T.slogan[0] - 0.25, T.slogan[0])}}>
          {X.offres.map((o, i) => {
            const d = T.offres[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.4));
            return (
              <div key={o.nom} style={{marginBottom: 36, padding: '34px 46px', borderRadius: 34, background: i === 1 ? 'rgba(255,200,97,0.95)' : 'rgba(14,26,51,0.75)', border: `2px solid ${i === 1 ? C.or : 'rgba(255,200,97,0.5)'}`, color: i === 1 ? C.nuit : '#fff', opacity: p, transform: `translateY(${(1 - p) * 60}px)`}}>
                <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 58}}>{o.nom}</div>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
                  <span style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 176, lineHeight: 1.02, letterSpacing: -6}}>{o.prix}</span>
                  <span style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 40, opacity: 0.85}}>{X.unite}</span>
                </div>
              </div>
            );
          })}
          {t >= T.prixAvant && (
            <div style={{textAlign: 'center', marginTop: 30, fontFamily: POLICES_MOTION.serif, fontStyle: 'italic', fontWeight: 700, fontSize: 84, color: C.creme, opacity: ease.out(prog(t, T.prixAvant, T.prixAvant + 0.3)), textShadow: '0 6px 30px rgba(0,0,0,0.9)'}}>{X.prixAvant}</div>
          )}
        </div>
      )}

      {/* Rapide. Sûr. Confortable. */}
      {t >= T.slogan[0] && t < T.logo && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 430, textShadow: '0 8px 34px rgba(0,0,0,0.85)', opacity: 1 - prog(t, T.logo - 0.25, T.logo)}}>
          {X.slogan.map((m, i) => {
            const d = T.slogan[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.3));
            return (
              <div key={m} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.1, letterSpacing: -4, color: i === 2 ? C.or : '#fff', opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>
                {m}
              </div>
            );
          })}
        </div>
      )}

      {/* fin */}
      {t >= T.logo && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.25, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
            <Img src={logoT} style={{width: 600}} />
          </div>
          {t >= T.ecrivez && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,200,97,0.5)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: '#fff'}}>
                <span style={{width: 58, height: 58, borderRadius: 29, background: C.vert, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {X.ecrivez}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.or, marginTop: 30}}>+237</div>
              <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 145, lineHeight: 1.05, color: '#fff', letterSpacing: -3, whiteSpace: 'nowrap'}}>
                {chiffres.split('').map((ch, i) => {
                  const ordre = visibles.findIndex((v) => i < v);
                  const q = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.2), 2);
                  return (
                    <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 36 : 0, opacity: i < nb ? 1 : 0.12, transform: `translateY(${(1 - q) * 26}px)`}}>
                      {ch}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </>
      )}

      {/* petit logo JP, coin haut droit, jusqu'au logo final */}
      {t < T.logo && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: 'rgba(7,10,18,0.85)', opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
