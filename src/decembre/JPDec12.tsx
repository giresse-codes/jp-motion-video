// JP #12 « Quarante personnes. Trois taxis. » : sortie d'aéroport la nuit, chaos orangé, puis lui qui marche
// au ralenti (trend « I'm With You »), et le bleu acier propre quand le chauffeur entre en scène (MIX).
// Fonction pure du temps t (s), calée sur decembre/videos/jp-12/voix.mp3 (décalée de 0,3 s). Valeurs : JP12 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP12} from './config';

const C = JP12.couleurs;
const T = JP12.t;
const X = JP12.textes;
const P = JP12.plans;

const SODIUM = 'saturate(1.25) contrast(1.12) sepia(0.12) brightness(1.02)';
const RALENTI = 'saturate(0.9) contrast(1.08) sepia(0.18) brightness(0.92)';
const ACIER = 'saturate(0.45) contrast(1.08) brightness(0.72) hue-rotate(-12deg)';

/** Plan vidéo plein cadre ; `cadrage` = point horizontal gardé (0 → 1). */
const Clip: React.FC<{src: string; debut: number; vitesse: number; de: number; cadrage: number; zoom?: number; rot?: number; filtre?: string}> = ({src, debut, vitesse, de, cadrage, zoom = 1, rot = 0, filtre}) => {
  const fichier = fichierOuNull(src);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {fichier && (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={fichier}
            muted
            trimBefore={Math.round(debut * DEC.fps)}
            playbackRate={vitesse}
            style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${cadrage * 100}% 50%`, transform: `scale(${zoom}) rotate(${rot}deg)`, filter: filtre}}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

/** Texte qui apparaît (et disparaît avant `a`). */
const Texte: React.FC<{t: number; de: number; a: number; y: number; style: React.CSSProperties; children: ReactNode}> = ({t, de, a, y, style, children}) => {
  if (t < de || t > a) return null;
  const p = ease.outQuint(prog(t, de, de + 0.4));
  const sortie = 1 - prog(t, a - 0.2, a);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: p * sortie, transform: `translateY(${(1 - p) * 30}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.75)', ...style}}>
      {children}
    </div>
  );
};

export const JPDec12: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP12.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  let scene: ReactNode;
  if (t < T.marche) {
    // chaos : caméra à l'épaule, léger zoom
    const choc = Math.exp(-6 * t) * 16 + 3;
    scene = (
      <div style={{position: 'absolute', inset: -20, transform: `translate(${(hasard(Math.floor(t * 12)) - 0.5) * choc}px, ${(hasard(Math.floor(t * 12) + 5) - 0.5) * choc}px)`}}>
        <Clip src={P.chaos.src} debut={P.chaos.debutSource} vitesse={P.chaos.vitesse} de={0} cadrage={P.chaos.cadrage} zoom={mix(1.04, 1.14, ease.inOut(prog(t, 0, T.marche)))} filtre={SODIUM} />
      </div>
    );
  } else if (t < T.aeroport) {
    // ralenti : la caméra « tourne » autour de lui (dérive du cadrage + légère rotation)
    const q = prog(t, T.marche, T.aeroport);
    const [c0, c1] = P.marche.cadrage;
    scene = <Clip src={P.marche.src} debut={P.marche.debutSource} vitesse={P.marche.vitesse} de={T.marche} cadrage={mix(c0, c1, ease.inOut(q))} zoom={mix(1.18, 1.08, q)} rot={mix(-1.5, 1.5, q)} filtre={RALENTI} />;
  } else if (t < T.interieur) {
    scene = <Clip src={P.aeroport.src} debut={P.aeroport.debutSource} vitesse={P.aeroport.vitesse} de={T.aeroport} cadrage={P.aeroport.cadrage} zoom={mix(1.05, 1.12, prog(t, T.aeroport, T.interieur))} filtre={ACIER} />;
  } else if (t < T.logo) {
    scene = <Clip src={P.interieur.src} debut={P.interieur.debutSource} vitesse={P.interieur.vitesse} de={T.interieur} cadrage={P.interieur.cadrage} zoom={mix(1.04, 1.14, prog(t, T.interieur, T.logo))} filtre={ACIER} />;
  } else {
    scene = <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, #22384A, ${C.nuit} 72%)`}} />;
  }

  // bandes cinéma pendant le ralenti
  const bandes = prog(t, T.marche, T.marche + 0.5) * (1 - prog(t, T.aeroport - 0.3, T.aeroport));
  // teinte bleu acier à partir du chauffeur
  const acier = t >= T.aeroport && t < T.logo ? 1 : 0;

  // carte prix
  const pCarte = ease.outQuint(prog(t, T.pickup, T.pickup + 0.5));
  const pDit = ressort(t, T.dit, 2.4, 12);

  // fin
  const pL = ressort(t, T.logo, 1.4, 6);
  const pR = ease.out(prog(t, T.reservez, T.reservez + 0.35));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });

  return (
    <AbsoluteFill style={{background: C.nuit}}>
      {scene}
      {acier > 0 && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(22,33,44,0.55), rgba(22,33,44,0.25) 40%, rgba(10,11,15,0.75))', mixBlendMode: 'multiply'}} />}
      {t < T.logo && <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(circle at 50% 50%, transparent 50%, rgba(0,0,0,0.55) 100%)'}} />}
      {bandes > 0 && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 150 * bandes, background: '#000'}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 150 * bandes, background: '#000'}} />
        </>
      )}

      {/* hook */}
      <Texte t={t} de={T.hook[0]} a={T.marche} y={290} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 108, lineHeight: 1, color: '#fff', letterSpacing: -3, whiteSpace: 'nowrap'}}>
        {X.hook[0]}
      </Texte>
      {t >= T.hook[1] && t < T.marche && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', transform: `scale(${mix(1.6, 1, clamp(ressort(t, T.hook[1], 2.6, 12)))})`, opacity: 1 - prog(t, T.marche - 0.2, T.marche)}}>
          <span style={{display: 'inline-block', padding: '6px 30px', background: C.sodium, fontFamily: POLICES.titre, fontWeight: 900, fontSize: 130, lineHeight: 1.05, color: C.nuit, letterSpacing: -4}}>{X.hook[1]}</span>
        </div>
      )}
      <Texte t={t} de={T.etLui} a={T.marche} y={1320} style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 96, color: '#fff'}}>
        {X.etLui}
      </Texte>

      {/* ralenti */}
      <Texte t={t} de={T.marche + 0.1} a={T.attend[0]} y={1300} style={{fontFamily: POLICES_MOTION.serif, fontWeight: 700, fontStyle: 'italic', fontSize: 120, color: '#fff'}}>
        {X.marche}
      </Texte>
      <Texte t={t} de={T.attend[0]} a={T.aeroport} y={1290} style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 60, lineHeight: 1.25, color: '#fff'}}>
        <div>{X.attend[0]}</div>
        {t >= T.attend[1] && <div style={{opacity: ease.out(prog(t, T.attend[1], T.attend[1] + 0.4))}}>{X.attend[1]}</div>}
      </Texte>
      <Texte t={t} de={T.aeroport + 0.05} a={T.interieur} y={1300} style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 84, color: '#fff'}}>
        {X.chauffeur}
      </Texte>

      {/* carte prix, verre bleu acier */}
      {t >= T.pickup && t < T.slogan[0] && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 520, padding: '46px 50px', borderRadius: 40, background: 'rgba(22,33,44,0.62)', border: '2px solid rgba(157,187,211,0.45)', backdropFilter: 'blur(14px)', opacity: pCarte * (1 - prog(t, T.slogan[0] - 0.25, T.slogan[0])), transform: `translateY(${(1 - pCarte) * 60}px)`}}>
          <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 40, letterSpacing: 10, color: C.acier}}>{X.pickup}</div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 46, color: 'rgba(255,255,255,0.8)', marginTop: 26, opacity: ease.out(prog(t, T.prix, T.prix + 0.3))}}>{X.aPartir}</div>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 124, lineHeight: 1, letterSpacing: -4, color: '#fff', whiteSpace: 'nowrap', opacity: ease.out(prog(t, T.prix, T.prix + 0.3)), transform: `scale(${mix(1.2, 1, clamp(ressort(t, T.prix, 2.4, 10)))})`, transformOrigin: '0 50%'}}>{X.prix}</div>
          <div style={{height: 2, background: 'rgba(157,187,211,0.4)', margin: '34px 0 22px'}} />
          {X.offres.map((o, i) => {
            const d = T.offres + i * 0.35;
            const p = ease.out(prog(t, d, d + 0.35));
            return (
              <div key={o.nom} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: '#fff', opacity: p, transform: `translateX(${(1 - p) * 40}px)`, marginTop: 8}}>
                <span style={{color: i === 1 ? C.acier : '#fff'}}>{o.nom}</span>
                <span>
                  {o.prix} <span style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 34, color: 'rgba(255,255,255,0.7)'}}>FCFA</span>
                </span>
              </div>
            );
          })}
        </div>
      )}
      {t >= T.dit && t < T.slogan[0] && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', transform: `scale(${mix(0.6, 1, clamp(pDit))})`, opacity: clamp(pDit * 3) * (1 - prog(t, T.slogan[0] - 0.25, T.slogan[0]))}}>
          <span style={{display: 'inline-flex', alignItems: 'center', gap: 20, padding: '18px 36px', borderRadius: 60, background: '#fff', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 58, color: C.acierFonce}}>
            <svg width="50" height="50" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="11" fill={C.acierFonce} />
              <path d="M6.5 12.5l3.5 3.5 7.5-8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {X.dit}
          </span>
        </div>
      )}

      {/* Rapide. Sûr. Confortable. */}
      {t >= T.slogan[0] && t < T.logo && (
        <div style={{position: 'absolute', left: 70, right: 70, top: 660, opacity: 1 - prog(t, T.logo - 0.25, T.logo)}}>
          {X.slogan.map((m, i) => {
            const d = T.slogan[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.35));
            return (
              <div key={m} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.1, letterSpacing: -4, color: i === 2 ? C.acier : '#fff', opacity: p, transform: `translateY(${(1 - p) * 50}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>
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
          {t >= T.reservez && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 48, color: '#fff'}}>
                <span style={{width: 58, height: 58, borderRadius: 29, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {X.reservez}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.acier, marginTop: 30}}>+237</div>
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
        <div style={{position: 'absolute', top: bandes > 0.5 ? 170 : 150, right: 56, padding: '10px 14px', borderRadius: 18, background: 'rgba(10,11,15,0.85)', opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
