// JP #13 « Help me. » : trend « Eye acting challenge ». Les yeux d'une passagère dans le rétroviseur :
// la peur (nuit bleue froide), un silence, puis le calme (ambre chaud) avec JP. Pas de rouge (sauf le logo).
// Fonction pure du temps t (s), calée sur decembre/videos/jp-13/voix.mp3 (décalée de 0,3 s). Valeurs : JP13 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP13} from './config';

const C = JP13.couleurs;
const T = JP13.t;
const X = JP13.textes;
const P = JP13.plans;

const PEUR = 'saturate(0.75) contrast(1.2) brightness(0.95) hue-rotate(-6deg)';
const CALME = 'sepia(0.3) saturate(1.15) contrast(1.05) brightness(1.08)';

/** Yeux dans le rétroviseur, recadrés en très gros plan. */
const Yeux: React.FC<{plan: {src: string; debutSource: number; vitesse: number; zoom: number}; de: number; zoom?: number; filtre: string; dx?: number; dy?: number}> = ({plan, de, zoom = 1, filtre, dx = 0, dy = 0}) => {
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
            style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 50%', transform: `translate(${dx}px, ${dy}px) scale(${plan.zoom * zoom})`, transformOrigin: '50% 52%', filter: filtre}}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

/** Compteur de vitesse dessiné en code (l'aiguille monte de 60 à 140 km/h). */
const Compteur: React.FC<{t: number}> = ({t}) => {
  const q = ease.out(prog(t, T.vitesse, T.peur2 - 0.2));
  const kmh = Math.round(mix(60, 142, q) + Math.sin(t * 40) * 2);
  const ang = mix(-120, 120, kmh / 180);
  const tremble = 5;
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, #0F2236, ${C.nuit} 70%)`, overflow: 'hidden', transform: `translate(${(hasard(Math.floor(t * 30)) - 0.5) * tremble}px, ${(hasard(Math.floor(t * 30) + 3) - 0.5) * tremble}px)`}}>
      {/* traînées de lumière */}
      {Array.from({length: 18}, (_, i) => {
        const y = 200 + hasard(i) * 1500;
        const x = ((hasard(i + 40) * 2200 - t * (1400 + hasard(i + 9) * 1400)) % 2200 + 2200) % 2200 - 600;
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 500, height: 4, borderRadius: 2, background: `linear-gradient(90deg, transparent, ${i % 2 ? C.bleu : '#fff'})`, opacity: 0.5}} />;
      })}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <g transform="translate(540 1020)">
          <path d="M -380 220 A 440 440 0 1 1 380 220" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="26" strokeLinecap="round" />
          <path d="M -380 220 A 440 440 0 1 1 380 220" fill="none" stroke={C.bleu} strokeWidth="26" strokeLinecap="round" strokeDasharray="2300" strokeDashoffset={2300 * (1 - kmh / 180)} />
          {Array.from({length: 19}, (_, i) => {
            const a = ((-120 + (240 * i) / 18) * Math.PI) / 180;
            return <line key={i} x1={Math.sin(a) * 370} y1={-Math.cos(a) * 370} x2={Math.sin(a) * (i % 3 === 0 ? 320 : 345)} y2={-Math.cos(a) * (i % 3 === 0 ? 320 : 345)} stroke="#fff" strokeWidth={i % 3 === 0 ? 8 : 4} opacity={0.7} />;
          })}
          <g transform={`rotate(${ang})`}>
            <path d="M -10 30 L 0 -340 L 10 30 Z" fill="#fff" />
          </g>
          <circle r="34" fill={C.nuit} stroke="#fff" strokeWidth="8" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 190, color: '#fff', lineHeight: 1}}>{kmh}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1350, textAlign: 'center', fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 44, letterSpacing: 12, color: C.bleu}}>KM/H</div>
    </AbsoluteFill>
  );
};

export const JPDec13: React.FC<{tendance?: boolean}> = ({tendance = false}) => {
  const t = useT();
  const bande = fichierOuNull(tendance ? JP13.bandeTendance : JP13.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  // tremblement « caméra à l'épaule » pendant la peur
  const tr = (k: number) => (hasard(Math.floor(t * 14) + k) - 0.5) * 14;

  let scene: ReactNode;
  if (t < T.vitesse) {
    scene = <Yeux plan={P.peur} de={0} zoom={mix(1, 1.06, prog(t, 0, T.vitesse))} filtre={PEUR} dx={tr(0)} dy={tr(7)} />;
  } else if (t < T.peur2) {
    scene = <Compteur t={t} />;
  } else if (t < T.silence) {
    // retour aux yeux, zoom lent qui serre
    scene = <Yeux plan={{...P.peur, debutSource: 4.0}} de={T.peur2} zoom={mix(1.08, 1.25, ease.inOut(prog(t, T.peur2, T.silence)))} filtre={PEUR} dx={tr(3)} dy={tr(11)} />;
  } else if (t < T.calme) {
    scene = <AbsoluteFill style={{background: '#000'}} />;
  } else if (t < T.logo) {
    scene = (
      <>
        <Yeux plan={P.calme} de={T.calme} zoom={mix(1.12, 1.02, ease.out(prog(t, T.calme, T.logo)))} filtre={CALME} />
        <AbsoluteFill style={{background: 'rgba(255,170,80,0.12)', mixBlendMode: 'soft-light'}} />
      </>
    );
  } else {
    scene = <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, #3A2814, ${C.ambreFonce} 72%)`}} />;
  }

  const froid = t < T.silence;
  const pBien = ease.out(prog(t, T.bien, T.bien + 0.6));
  const pAvant = ease.out(prog(t, T.avant, T.avant + 0.4));

  // fin
  const pL = ressort(t, T.logo, 1.4, 6);
  const pR = ease.out(prog(t, T.ecrivez, T.ecrivez + 0.35));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scene}
      {t < T.logo && <AbsoluteFill style={{pointerEvents: 'none', background: froid ? 'radial-gradient(ellipse at 50% 50%, transparent 40%, rgba(2,8,20,0.75) 100%)' : 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(26,18,10,0.6) 100%)'}} />}

      {/* « HELP ME. » tout petit en bas, puis « Night ride. » */}
      {t >= T.help && t < T.vitesse && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1360, textAlign: 'center', fontFamily: POLICES_MOTION.mono, fontWeight: 700, color: '#fff', opacity: ease.out(prog(t, T.help, T.help + 0.25))}}>
          <div style={{fontSize: 64, letterSpacing: 18}}>{X.help}</div>
          {t >= T.nuit && <div style={{fontSize: 34, letterSpacing: 8, color: C.bleu, marginTop: 18, opacity: ease.out(prog(t, T.nuit, T.nuit + 0.3))}}>{X.nuit}</div>}
        </div>
      )}
      {/* compteur : HE'S SPEEDING */}
      {t >= T.vitesse && t < T.peur2 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 120, letterSpacing: -2, color: '#fff', transform: `scale(${mix(1.4, 1, clamp(ressort(t, T.vitesse, 2.6, 12)))})`}}>{X.vitesse}</div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontStyle: 'italic', fontSize: 50, color: C.bleu, marginTop: 10, opacity: ease.out(prog(t, T.vitesse + 0.6, T.vitesse + 1))}}>{X.film}</div>
        </div>
      )}
      {t >= T.regarde && t < T.silence && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1360, textAlign: 'center', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 56, color: '#fff', opacity: ease.out(prog(t, T.regarde, T.regarde + 0.3)) * (1 - prog(t, T.silence - 0.15, T.silence)), textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
          {X.regarde}
        </div>
      )}

      {/* calme : I'm good. */}
      {t >= T.bien && t < T.pictos[0] + 0.1 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', fontFamily: POLICES_MOTION.serif, fontWeight: 700, fontStyle: 'italic', fontSize: 130, color: '#FFF4E4', opacity: pBien * (1 - prog(t, T.pictos[0] - 0.2, T.pictos[0] + 0.1)), filter: `blur(${(1 - pBien) * 8}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.6)'}}>
          {X.bien}
        </div>
      )}
      {/* pictos ✓ */}
      {t >= T.pictos[0] && t < T.slogan[0] && (
        <div style={{position: 'absolute', left: 120, right: 120, top: 1180, display: 'flex', flexDirection: 'column', gap: 22, opacity: 1 - prog(t, T.slogan[0] - 0.25, T.slogan[0])}}>
          {X.pictos.map((m, i) => {
            const d = T.pictos[i];
            if (t < d) return null;
            const p = ressort(t, d, 2.4, 12);
            return (
              <div key={m} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 34px', borderRadius: 26, background: 'rgba(26,18,10,0.7)', border: `2px solid rgba(255,180,90,0.5)`, backdropFilter: 'blur(10px)', transform: `translateX(${(1 - clamp(p)) * 80}px)`, opacity: clamp(p * 3)}}>
                <span style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 60, color: '#fff'}}>{m}</span>
                <span style={{width: 64, height: 64, borderRadius: 32, background: C.ambre, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="40" height="40" viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={C.ambreFonce} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            );
          })}
          {t >= T.avant && (
            <div style={{textAlign: 'center', opacity: pAvant, marginTop: 6}}>
              <span style={{display: 'inline-block', padding: '10px 26px', borderRadius: 30, background: C.ambre, fontFamily: POLICES.texte, fontWeight: 700, fontSize: 42, color: C.ambreFonce}}>{X.avant}</span>
            </div>
          )}
        </div>
      )}
      {/* Fast. Safe. Comfortable. */}
      {t >= T.slogan[0] && t < T.logo && (
        <div style={{position: 'absolute', left: 80, right: 80, top: 1180, opacity: 1 - prog(t, T.logo - 0.25, T.logo)}}>
          {X.slogan.map((m, i) => {
            const d = T.slogan[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.35));
            return (
              <div key={m} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 120, lineHeight: 1.08, letterSpacing: -3, color: i === 2 ? C.ambre : '#fff', opacity: p, transform: `translateY(${(1 - p) * 40}px)`, textShadow: '0 6px 30px rgba(0,0,0,0.7)'}}>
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
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 48, color: '#fff'}}>
                <span style={{width: 58, height: 58, borderRadius: 29, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {X.ecrivez}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.ambre, marginTop: 30}}>+237</div>
              <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 145, lineHeight: 1.05, color: '#fff', letterSpacing: -3, whiteSpace: 'nowrap'}}>
                {chiffres.split('').map((ch, i) => {
                  const ordre = visibles.findIndex((v) => i < v);
                  const q = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.25), 2);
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

      {/* petit logo JP, coin haut droit, jusqu'au logo final (caché pendant le silence) */}
      {t < T.logo && !(t >= T.silence && t < T.calme) && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: 'rgba(6,11,20,0.85)', opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
