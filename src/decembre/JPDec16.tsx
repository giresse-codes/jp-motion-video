// JP #16 « Elle ne m'a pas reconnu » : glow-up « Tell me baby do you recognize me ». Avant : gare routière à 4 h,
// gris froid, néon, grain. Après : portière qu'on ouvre, route côtière, lumière chaude. Rouge : seulement le logo.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-16/voix.mp3 (décalée de 0,3 s). Valeurs : JP16 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP16} from './config';

const C = JP16.couleurs;
const T = JP16.t;
const X = JP16.textes;
const P = JP16.plans;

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

/** Grain de pellicule (bruit qui change à chaque image). */
const Grain: React.FC<{t: number; force: number}> = ({t, force}) => (
  <AbsoluteFill style={{pointerEvents: 'none', opacity: force, mixBlendMode: 'overlay'}}>
    <svg width="100%" height="100%">
      <filter id="grain16">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={Math.floor(t * DEC.fps) % 97} />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain16)" />
    </svg>
  </AbsoluteFill>
);

/** Sous-titre posé au tiers bas, dans la zone sûre. */
const Ligne: React.FC<{t: number; de: number; children: ReactNode; taille?: number; couleur?: string; police?: string; haut?: number}> = ({t, de, children, taille = 70, couleur = '#fff', police = POLICES.titre, haut = 1180}) => {
  if (t < de) return null;
  const p = ease.outQuint(prog(t, de, de + 0.4));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: haut, textAlign: 'center', fontFamily: police, fontWeight: 800, fontSize: taille, lineHeight: 1.12, color: couleur, opacity: p, transform: `translateY(${(1 - p) * 30}px)`, textShadow: '0 6px 28px rgba(0,0,0,0.85)'}}>
      {children}
    </div>
  );
};

/** Carte : les routes partent de Douala vers chaque ville au moment où la voix la nomme. */
const Carte: React.FC<{t: number}> = ({t}) => {
  const [dx, dy] = X.douala;
  const pC = ease.out(prog(t, T.route, T.route + 0.4));
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: 980, padding: '26px 20px 10px', borderRadius: 36, background: 'rgba(10,11,14,0.62)', border: '2px solid rgba(255,244,227,0.25)', opacity: pC * (1 - prog(t, T.voyage - 0.3, T.voyage)), transform: `translateY(${(1 - pC) * 40}px)`}}>
      <svg viewBox="0 0 860 560" style={{width: '100%', display: 'block'}}>
        {X.villes.map(([nom, x, y, sens], i) => {
          const d = T.villes[i];
          const p = ease.inOut(prog(t, d - 0.1, d + 0.45));
          const long = Math.hypot(x - dx, y - dy);
          const q = ease.back(prog(t, d + 0.3, d + 0.6), 2);
          return (
            <g key={nom}>
              <line x1={dx} y1={dy} x2={x} y2={y} stroke={C.chaud} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${long}`} strokeDashoffset={long * (1 - p)} />
              <circle cx={x} cy={y} r={14 * clamp(q)} fill={C.creme} />
              <text x={x} y={y + (sens > 0 ? 62 : -28)} textAnchor="middle" fontFamily={POLICES.titre} fontWeight={800} fontSize={50} fill={C.creme} opacity={clamp(q)}>
                {nom}
              </text>
            </g>
          );
        })}
        <circle cx={dx} cy={dy} r={20} fill={C.chaud} />
        <text x={dx + 30} y={dy - 30} fontFamily={POLICES.texte} fontWeight={700} fontSize={36} fill={C.chaud}>
          {X.depart}
        </text>
      </svg>
    </div>
  );
};

export const JPDec16: React.FC<{tendance?: boolean}> = ({tendance = false}) => {
  const t = useT();
  const bande = fichierOuNull(tendance ? JP16.bandeTendance : JP16.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  const avant = t < T.bascule;
  let scene: ReactNode;
  if (t < T.avant) {
    scene = <Clip plan={P.gare} de={0} zoom={mix(1.05, 1.14, prog(t, 0, T.avant))} filtre="saturate(0.55) contrast(1.12) brightness(0.9) hue-rotate(10deg)" />;
  } else if (t < T.bascule) {
    // AVANT : gris, plus serré sur le sac
    scene = <Clip plan={P.sac} de={T.avant} zoom={mix(1.3, 1.42, prog(t, T.avant, T.bascule))} origine="45% 70%" filtre="grayscale(0.85) contrast(1.18) brightness(0.82)" />;
  } else if (t < T.route) {
    scene = <Clip plan={P.portiere} de={T.bascule} zoom={mix(1.04, 1.12, prog(t, T.bascule, T.route))} origine="60% 50%" filtre="sepia(0.25) saturate(1.15) brightness(1.05)" />;
  } else if (t < T.slogan[0]) {
    const flou = ease.inOut(prog(t, T.voyage - 0.3, T.voyage + 0.3));
    scene = <Clip plan={P.route} de={T.route} zoom={mix(1.02, 1.12, prog(t, T.route, T.slogan[0]))} filtre={`saturate(1.1) brightness(${mix(1, 0.55, flou)}) blur(${flou * 10}px)`} />;
  } else {
    scene = <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, ${C.fondChaud}, ${C.nuit} 75%)`}} />;
  }

  // bascule lumineuse : flash chaud sur le temps de la trend
  const flash = t >= T.bascule ? Math.exp(-6 * (t - T.bascule)) : 0;
  const pL = ressort(t, T.logo, 1.4, 6);
  const pR = ease.out(prog(t, T.ecrivez, T.ecrivez + 0.35));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });

  return (
    <AbsoluteFill style={{background: C.nuit}}>
      {scene}
      {avant && (
        <>
          <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(40,70,110,0.25), rgba(5,8,14,0.55))', mixBlendMode: 'multiply'}} />
          <Grain t={t} force={0.55} />
        </>
      )}
      {!avant && t < T.slogan[0] && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(255,184,97,0.12), transparent 40%, rgba(10,11,14,0.5) 100%)'}} />}
      {flash > 0 && <AbsoluteFill style={{background: C.creme, opacity: flash * 0.85}} />}

      {/* hook */}
      {t < T.avant && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 1030, textAlign: 'center', opacity: 1 - prog(t, T.avant - 0.2, T.avant)}}>
          <div style={{fontFamily: POLICES_MOTION.serif, fontWeight: 700, fontSize: 122, lineHeight: 1.02, color: '#fff', textShadow: '0 8px 30px rgba(0,0,0,0.9)', opacity: ease.out(prog(t, T.hook, T.hook + 0.3)), transform: `scale(${mix(1.08, 1, ease.out(prog(t, T.hook, T.hook + 0.6)))})`}}>{X.hook}</div>
          {t >= T.normal && <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 70, color: C.neon, marginTop: 30, opacity: ease.out(prog(t, T.normal, T.normal + 0.25)), textShadow: '0 0 24px rgba(127,227,255,0.6)'}}>{X.normal}</div>}
        </div>
      )}

      {/* AVANT */}
      {t >= T.avant && avant && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 900, fontSize: 210, letterSpacing: 18, color: C.froid, opacity: 0.92 * ease.out(prog(t, T.avant, T.avant + 0.3)), textShadow: '0 8px 40px rgba(0,0,0,0.8)'}}>{X.avant}</div>
          {X.avantLignes.map((l, i) => (
            <Ligne key={l} t={t} de={T.avantLignes[i]} haut={1150 + i * 100} taille={64} couleur={i === 0 ? '#E8EEF4' : C.froid} police={POLICES.texte}>
              {l}
            </Ligne>
          ))}
        </>
      )}

      {/* MAINTENANT */}
      {!avant && t < T.route && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 380, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 900, fontSize: 128, letterSpacing: 0, color: C.creme, opacity: ease.out(prog(t, T.maintenant, T.maintenant + 0.25)), transform: `scale(${mix(1.25, 1, ease.outQuint(prog(t, T.maintenant, T.maintenant + 0.4)))})`, textShadow: '0 8px 40px rgba(0,0,0,0.7)'}}>{X.maintenant}</div>
          <Ligne t={t} de={T.portiere} haut={1160} taille={72}>
            {X.portiere}
          </Ligne>
          <Ligne t={t} de={T.driver} haut={1360} taille={60} couleur={C.chaud} police={POLICES_MOTION.serif}>
            <i>{X.driver}</i>
          </Ligne>
        </>
      )}

      {/* route côtière + carte */}
      {t >= T.route && t < T.voyage && <Carte t={t} />}

      {/* prix Voyage */}
      {t >= T.voyage && t < T.slogan[0] && (
        <div style={{position: 'absolute', left: 64, right: 64, top: 500, textAlign: 'center', opacity: 1 - prog(t, T.slogan[0] - 0.25, T.slogan[0])}}>
          <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 44, letterSpacing: 10, color: C.chaud, opacity: ease.out(prog(t, T.voyage, T.voyage + 0.3))}}>{X.voyage.toUpperCase()}</div>
          {t >= T.prix && (
            <div style={{opacity: ease.out(prog(t, T.prix, T.prix + 0.3)), transform: `scale(${mix(1.2, 1, ease.outQuint(prog(t, T.prix, T.prix + 0.45)))})`}}>
              <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 230, lineHeight: 1.02, letterSpacing: -8, color: '#fff', marginTop: 20}}>{X.prix}</div>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.creme}}>{X.unite}</div>
              <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 44, color: 'rgba(255,244,227,0.85)', marginTop: 24}}>{X.inclus}</div>
            </div>
          )}
          {t >= T.troisJours && (
            <div style={{display: 'inline-block', marginTop: 60, padding: '22px 40px', borderRadius: 60, background: C.chaud, fontFamily: POLICES.titre, fontWeight: 900, fontSize: 64, color: C.nuit, opacity: ease.out(prog(t, T.troisJours, T.troisJours + 0.3)), transform: `scale(${clamp(ressort(t, T.troisJours, 2.2, 10))})`}}>
              {X.troisJours}
            </div>
          )}
        </div>
      )}

      {/* Rapide. Sûr. Confortable. */}
      {t >= T.slogan[0] && t < T.logo && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 660, opacity: 1 - prog(t, T.logo - 0.25, T.logo)}}>
          {X.slogan.map((m, i) => {
            const d = T.slogan[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.3));
            return (
              <div key={m} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.1, letterSpacing: -4, color: i === 2 ? C.chaud : '#fff', opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>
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
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: '#fff'}}>
                <span style={{width: 58, height: 58, borderRadius: 29, background: C.vert, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {X.ecrivez}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.chaud, marginTop: 30}}>+237</div>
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
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: 'rgba(10,11,14,0.85)', opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
