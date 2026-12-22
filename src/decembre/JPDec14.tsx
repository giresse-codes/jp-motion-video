// JP #14 « Votre chauffeur est arrivé. » : trend « Theater going insane ». Une salle de cinéma hurle de joie…
// devant une simple notification. Salle sombre, écran blanc éclatant, bleu cinéma. Rouge : seulement le logo.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-14/voix.mp3 (décalée de 0,3 s). Valeurs : JP14 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP14} from './config';

const C = JP14.couleurs;
const T = JP14.t;
const X = JP14.textes;
const P = JP14.plans;

const Clip: React.FC<{plan: {src: string; debutSource: number; vitesse: number; cadrage: number}; de: number; zoom?: number; origine?: string; filtre?: string}> = ({plan, de, zoom = 1, origine = '50% 30%', filtre}) => {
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

/** Notification WhatsApp en très grand, affichée sur l'écran de cinéma. */
const Notification: React.FC<{t: number}> = ({t}) => {
  const p = ressort(t, T.notification, 2.2, 10);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: 250, padding: '34px 38px', borderRadius: 44, background: '#fff', boxShadow: '0 20px 60px rgba(30,40,90,0.35)', transform: `translateY(${(1 - clamp(p)) * -260}px) scale(${mix(0.9, 1, clamp(p))})`, opacity: clamp(p * 3)}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
        <span style={{width: 66, height: 66, borderRadius: 18, background: C.vert, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width="40" height="40" viewBox="0 0 24 24">
            <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
          </svg>
        </span>
        <span style={{flex: 1, fontFamily: POLICES.texte, fontWeight: 700, fontSize: 32, color: '#333'}}>{X.expediteur}</span>
        <span style={{fontFamily: POLICES.texte, fontSize: 28, color: '#888'}}>{X.maintenant}</span>
      </div>
      <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 92, lineHeight: 1.05, letterSpacing: -2, color: '#0B0D14', marginTop: 20}}>{X.notification}</div>
    </div>
  );
};

/** Confettis et flashs de téléphones pendant le délire. */
const Delire: React.FC<{t: number}> = ({t}) => {
  const e = t - T.delire;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: 60}, (_, i) => {
        const x0 = hasard(i) * 1080;
        const v = 260 + hasard(i + 7) * 380;
        const y = -60 + ((e * v + hasard(i + 3) * 1900) % 1980);
        const c = [C.bleu, '#fff', '#FFD54A', C.vert][i % 4];
        return <div key={i} style={{position: 'absolute', left: x0 + Math.sin(e * 3 + i) * 40, top: y, width: 18, height: 30, borderRadius: 4, background: c, transform: `rotate(${e * 300 + i * 40}deg)`, opacity: 0.9}} />;
      })}
      {/* flashs de téléphones dans la foule */}
      {Array.from({length: 10}, (_, i) => {
        const on = hasard(Math.floor(e * 6) * 13 + i) > 0.82;
        return on ? <div key={i} style={{position: 'absolute', left: hasard(i + 50) * 1000, top: 950 + hasard(i + 80) * 700, width: 160, height: 160, borderRadius: 80, background: 'radial-gradient(circle, rgba(255,255,255,0.9), transparent 70%)'}} /> : null;
      })}
    </AbsoluteFill>
  );
};

export const JPDec14: React.FC<{tendance?: boolean}> = ({tendance = false}) => {
  const t = useT();
  const bande = fichierOuNull(tendance ? JP14.bandeTendance : JP14.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  let scene: ReactNode;
  if (t < T.delire) {
    scene = <Clip plan={P.salle} de={0} zoom={mix(1.0, 1.08, prog(t, 0, T.delire))} />;
  } else if (t < T.coupure) {
    // explosion : ralenti, l'écran pulse, la caméra secoue
    const choc = Math.exp(-5 * (t - T.delire)) * 24 + 4;
    scene = (
      <AbsoluteFill style={{transform: `translate(${(hasard(Math.floor(t * 20)) - 0.5) * choc}px, ${(hasard(Math.floor(t * 20) + 6) - 0.5) * choc}px)`}}>
        <Clip plan={P.delire} de={T.delire} zoom={mix(1.12, 1.25, prog(t, T.delire, T.coupure))} filtre="contrast(1.08) brightness(1.05)" />
      </AbsoluteFill>
    );
  } else if (t < T.portiere) {
    scene = <AbsoluteFill style={{background: '#000'}} />;
  } else if (t < T.offres[0]) {
    scene = <Clip plan={P.portiere} de={T.portiere} zoom={mix(1.04, 1.12, prog(t, T.portiere, T.offres[0]))} origine="60% 50%" filtre="saturate(0.8) brightness(0.85)" />;
  } else {
    scene = <AbsoluteFill style={{background: `radial-gradient(circle at 50% 28%, #1B2560, ${C.salle} 72%)`}} />;
  }

  const salle = t < T.coupure;
  const pFlash = t >= T.delire && t < T.coupure ? Math.exp(-8 * (t - T.delire)) : 0;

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
    <AbsoluteFill style={{background: C.salle}}>
      {scene}
      {salle && <AbsoluteFill style={{pointerEvents: 'none', background: 'linear-gradient(180deg, transparent 45%, rgba(7,8,12,0.55) 100%)'}} />}

      {/* hook : la question, en noir sur l'écran blanc */}
      {t < T.notification && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 260, textAlign: 'center'}}>
          {X.hook.map((l, i) => {
            const p = ease.outQuint(prog(t, T.hook[i], T.hook[i] + 0.25));
            return (
              <div key={l} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 116, lineHeight: 1.02, letterSpacing: -3, color: i === 2 ? C.bleu : '#0B0D14', opacity: p * (1 - prog(t, T.notification - 0.15, T.notification)), transform: `scale(${mix(1.3, 1, p)})`}}>
                {l}
              </div>
            );
          })}
        </div>
      )}
      {/* la notification sur l'écran */}
      {t >= T.notification && t < T.coupure && <Notification t={t} />}

      {/* délire */}
      {t >= T.delire && t < T.coupure && <Delire t={t} />}
      {pFlash > 0 && <AbsoluteFill style={{background: '#fff', opacity: pFlash * 0.6}} />}
      {t >= T.cri[0] && t < T.coupure && (
        <div style={{position: 'absolute', left: 50, right: 50, top: 1240, textAlign: 'center'}}>
          {X.cri.map((c, i) => {
            const d = T.cri[i];
            if (t < d) return null;
            const p = ressort(t, d, 2.6, 12);
            return (
              <div key={c} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: i === 0 ? 150 : 84, lineHeight: 1.05, letterSpacing: -3, color: i === 0 ? '#fff' : '#FFD54A', transform: `scale(${mix(1.6, 1, clamp(p))}) rotate(${i === 0 ? -3 : 2}deg)`, opacity: clamp(p * 3), textShadow: '0 8px 30px rgba(0,0,0,0.8)', whiteSpace: 'nowrap'}}>
                {c}
              </div>
            );
          })}
        </div>
      )}

      {/* calme, plan portière */}
      {t >= T.tout && t < T.offres[0] && (
        <div style={{position: 'absolute', left: 60, right: 60, top: 1220, textAlign: 'center', opacity: 1 - prog(t, T.offres[0] - 0.2, T.offres[0]), textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>
          <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 96, color: '#fff', opacity: ease.out(prog(t, T.tout, T.tout + 0.3))}}>{X.tout}</div>
          {t >= T.evenement && (
            <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 56, lineHeight: 1.25, color: 'rgba(255,255,255,0.9)', marginTop: 16, opacity: ease.out(prog(t, T.evenement, T.evenement + 0.4))}}>
              {X.evenement[0]}
              <br />
              {X.evenement[1]}
            </div>
          )}
        </div>
      )}

      {/* prix */}
      {t >= T.offres[0] && t < T.slogan[0] && (
        <div style={{position: 'absolute', left: 64, right: 64, top: 520, opacity: 1 - prog(t, T.slogan[0] - 0.25, T.slogan[0])}}>
          {X.offres.map((o, i) => {
            const d = T.offres[i];
            if (t < d) return null;
            const p = ease.outQuint(prog(t, d, d + 0.45));
            return (
              <div key={o.nom} style={{marginBottom: 40, padding: '40px 48px', borderRadius: 34, background: i === 1 ? C.bleu : 'rgba(255,255,255,0.06)', border: '2px solid rgba(255,255,255,0.25)', opacity: p, transform: `translateY(${(1 - p) * 60}px)`}}>
                <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 60, color: '#fff'}}>{o.nom}</div>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 22}}>
                  <span style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 180, lineHeight: 1.02, letterSpacing: -6, color: '#fff'}}>{o.prix}</span>
                  <span style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.8)'}}>{X.unite}</span>
                </div>
              </div>
            );
          })}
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
              <div key={m} style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.1, letterSpacing: -4, color: i === 2 ? C.bleu : '#fff', opacity: p, transform: `translateY(${(1 - p) * 50}px)`}}>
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
                <span style={{width: 58, height: 58, borderRadius: 29, background: C.vert, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {X.reservez}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.bleu, marginTop: 30}}>+237</div>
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

      {/* petit logo JP, coin haut droit, jusqu'au logo final (pas sur le noir de la coupure) */}
      {t < T.logo && !(t >= T.coupure && t < T.portiere) && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: 'rgba(7,8,12,0.85)', opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
