// JP #11 « Même route. Pas le même prix. » : trend « Wearing vs Styling », version « basique » grise
// et version « JP » noire et or qui alternent sur les temps du son. Fonction pure du temps t (s),
// calée sur decembre/videos/jp-11/voix.mp3 (décalée de 0,3 s). Valeurs : JP11 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP11} from './config';

const C = JP11.couleurs;
const T = JP11.t;
const X = JP11.textes;

/** Temps (s) depuis le dernier temps de la grille du son. */
const depuisTemps = (t: number) => {
  const {premier, temps} = JP11.grille;
  if (t < premier) return 99;
  return (t - premier) % temps;
};

/** Grain de pellicule (version basique). */
const Grain: React.FC<{opacite: number}> = ({opacite}) => {
  const f = useCurrentFrame();
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: opacite, mixBlendMode: 'overlay', pointerEvents: 'none'}}>
      <filter id="grain11">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 50} />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="1080" height="1920" filter="url(#grain11)" />
    </svg>
  );
};

/** Légende du haut façon trend (« Wearing vs » / « Styling »). */
const Legende: React.FC<{texte: string; couleur?: string}> = ({texte, couleur = '#fff'}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 270, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 70, color: couleur, WebkitTextStroke: '2px rgba(0,0,0,0.85)', paintOrder: 'stroke fill', textShadow: '0 4px 18px rgba(0,0,0,0.5)'}}>
    {texte}
  </div>
);

/** Citation dans une bulle sale. */
const Citation: React.FC<{t: number; de: number; texte: string}> = ({t, de, texte}) => {
  if (t < de) return null;
  const p = ressort(t, de, 2.4, 12);
  return (
    <div style={{position: 'absolute', left: 70, right: 70, top: 560, display: 'flex', justifyContent: 'center', transform: `scale(${mix(0.7, 1, clamp(p))}) rotate(-2deg)`, opacity: clamp(p * 3)}}>
      <div style={{padding: '30px 40px', borderRadius: 30, background: 'rgba(30,30,28,0.88)', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 66, lineHeight: 1.15, color: '#F1EEDF', textAlign: 'center'}}>{texte}</div>
    </div>
  );
};

/** Version « basique » : rue vue à travers une vitre sale, compteur jaune sale. */
const Basique: React.FC<{t: number; prix: string; clignote?: boolean; children?: ReactNode}> = ({t, prix, clignote, children}) => {
  const choc = Math.exp(-14 * depuisTemps(t)) * 6;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, #6F706B 0%, ${C.gris} 45%, #5E5D57 100%)`, overflow: 'hidden', transform: `translate(${(hasard(Math.floor(t * 40)) - 0.5) * choc}px, ${(hasard(Math.floor(t * 40) + 9) - 0.5) * choc}px)`}}>
      {/* lumières de la rue qui défilent, floues */}
      {Array.from({length: 14}, (_, i) => {
        const v = 300 + hasard(i) * 500;
        const x = ((hasard(i + 30) * 1600 - t * v) % 1600 + 1600) % 1600 - 260;
        return <div key={i} style={{position: 'absolute', left: x, top: 380 + hasard(i + 60) * 700, width: 90 + hasard(i + 5) * 140, height: 90 + hasard(i + 5) * 140, borderRadius: '50%', background: i % 3 === 0 ? 'rgba(220,190,90,0.45)' : 'rgba(240,240,230,0.35)', filter: 'blur(26px)'}} />;
      })}
      {/* silhouettes d'immeubles */}
      {Array.from({length: 8}, (_, i) => {
        const x = ((i * 190 - t * 260) % 1520 + 1520) % 1520 - 220;
        return <div key={i} style={{position: 'absolute', left: x, top: 820 - hasard(i + 3) * 260, width: 160, height: 900, background: 'rgba(60,60,56,0.55)', filter: 'blur(6px)'}} />;
      })}
      {/* vitre sale : taches et coulures */}
      {Array.from({length: 22}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: hasard(i + 100) * 1080, top: hasard(i + 200) * 1920, width: 40 + hasard(i + 300) * 160, height: 40 + hasard(i + 300) * 160, borderRadius: '50%', background: 'rgba(200,190,150,0.18)', filter: 'blur(10px)'}} />
      ))}
      <AbsoluteFill style={{background: 'rgba(201,178,58,0.12)', mixBlendMode: 'multiply'}} />
      {/* compteur */}
      <div style={{position: 'absolute', left: 140, right: 140, top: 1120, padding: '26px 36px', borderRadius: 24, background: '#2A2A26', border: '6px solid #1A1A17', boxShadow: '0 20px 40px rgba(0,0,0,0.4)'}}>
        <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: 'rgba(201,178,58,0.7)'}}>TARIF · ???</div>
        <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 150, lineHeight: 1.05, color: C.jauneSale, textShadow: '0 0 24px rgba(201,178,58,0.5)', opacity: clignote && Math.floor(t * 4) % 2 === 1 ? 0.35 : 1, whiteSpace: 'nowrap'}}>{prix}</div>
      </div>
      <Grain opacite={0.55} />
      {children}
    </AbsoluteFill>
  );
};

/** Version « JP » : intérieur sombre (P4), noir profond, un trait d'or. */
const VersionJP: React.FC<{t: number; de: number; children?: ReactNode}> = ({t, de, children}) => {
  const src = fichierOuNull(JP11.plan.src);
  const pulse = Math.exp(-8 * depuisTemps(t));
  return (
    <AbsoluteFill style={{background: C.noir, overflow: 'hidden'}}>
      {src && (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(JP11.plan.debutSource * DEC.fps)}
            playbackRate={JP11.plan.vitesse}
            style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${JP11.plan.cadrage * 100}% 50%`, transform: `scale(${1.06 + pulse * 0.015})`, filter: 'saturate(0.6) brightness(0.62) contrast(1.1)'}}
          />
        </Sequence>
      )}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,5,5,0.7) 0%, rgba(5,5,5,0.1) 30%, rgba(5,5,5,0.2) 60%, rgba(5,5,5,0.85) 100%)'}} />
      {children}
    </AbsoluteFill>
  );
};

/** Prix fixe « 3 000 FCFA / h » avec l'étiquette or. */
const PrixFixe: React.FC<{p: number}> = ({p}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center', opacity: clamp(p * 2), transform: `translateY(${(1 - clamp(p)) * 40}px)`}}>
    <div style={{display: 'inline-block', padding: '8px 22px', border: `2px solid ${C.or}`, fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: C.or}}>{X.fixe}</div>
    <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 112, color: '#fff', marginTop: 20, whiteSpace: 'nowrap'}}>{X.tarif}</div>
    <div style={{width: mix(0, 420, clamp(p)), height: 3, background: C.or, margin: '18px auto 0'}} />
  </div>
);

export const JPDec11: React.FC<{tendance?: boolean}> = ({tendance = false}) => {
  const t = useT();
  const bande = fichierOuNull(tendance ? JP11.bandeTendance : JP11.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  let scene: ReactNode;
  if (t < T.premier) {
    // hook : le prix change, l'écran tremble
    const pS = ease.outQuint(prog(t, 0, 0.12));
    const choc = Math.exp(-9 * t) * 26 + Math.exp(-14 * depuisTemps(t)) * 7;
    const pT = mix(0.6, 1, ease.out(prog(t, 0, 0.12)));
    scene = (
      <AbsoluteFill style={{background: C.gris, overflow: 'hidden'}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${(hasard(Math.floor(t * 50)) - 0.5) * choc}px, ${(hasard(Math.floor(t * 50) + 4) - 0.5) * choc}px)`}}>
          <div style={{position: 'absolute', left: 110, right: 110, top: 720, padding: '50px 40px 60px', borderRadius: 34, background: '#E6E2D2', border: '8px solid #2A2A26', transform: 'rotate(-3deg)', textAlign: 'center', boxShadow: '0 30px 0 rgba(0,0,0,0.18)'}}>
            <div style={{position: 'relative', display: 'inline-block', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 120, color: '#7A786E'}}>
              {X.prixAvant}
              <div style={{position: 'absolute', left: -20, right: -20, top: '52%', height: 14, background: '#2A2A26', transformOrigin: '0 50%', transform: `rotate(-6deg) scaleX(${pT})`}} />
            </div>
            <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 250, lineHeight: 0.95, letterSpacing: -6, color: '#121210', transform: `scale(${mix(1.1, 1, pS)})`, whiteSpace: 'nowrap'}}>{X.prixApres}</div>
            <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 50, letterSpacing: 10, color: '#2A2A26'}}>FCFA</div>
          </div>
        </div>
        {t >= T.hook[0] && (
          <div style={{position: 'absolute', left: 64, right: 64, top: 300, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 900, fontSize: 112, color: '#121210', opacity: ease.out(prog(t, T.hook[0], T.hook[0] + 0.2))}}>{X.hook[0]}</div>
        )}
        {t >= T.hook[1] && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 440, textAlign: 'center', transform: `scale(${mix(0.6, 1, clamp(ressort(t, T.hook[1], 2.6, 12)))})`}}>
            <span style={{display: 'inline-block', padding: '8px 26px', background: C.jauneSale, fontFamily: POLICES.titre, fontWeight: 900, fontSize: 100, color: '#121210', whiteSpace: 'nowrap'}}>{X.hook[1]}</span>
          </div>
        )}
        <Grain opacite={0.5} />
      </AbsoluteFill>
    );
  } else if (t < T.flashJP1) {
    scene = (
      <Basique t={t} prix="– – – –">
        <Legende texte={X.premier} />
        <Citation t={t} de={T.citation1} texte={X.citation1} />
      </Basique>
    );
  } else if (t < T.arrivee) {
    scene = (
      <VersionJP t={t} de={T.flashJP1}>
        <Legende texte={X.deuxieme} />
        <PrixFixe p={1} />
      </VersionJP>
    );
  } else if (t < T.deuxieme) {
    // le compteur s'emballe : 2 500 → 6 000
    const v = Math.round((2500 + 3500 * ease.in(prog(t, T.arrivee + 0.1, T.citation2))) / 100) * 100;
    const prix = v.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g, ' ');
    scene = (
      <Basique t={t} prix={prix} clignote={t >= T.citation2}>
        <Legende texte={X.premier} />
        <Citation t={t} de={T.citation2} texte={X.citation2} />
      </Basique>
    );
  } else if (t < T.flashBasique) {
    scene = (
      <VersionJP t={t} de={T.deuxieme}>
        <Legende texte={X.deuxieme} />
        <PrixFixe p={ease.outQuint(prog(t, T.tarif, T.tarif + 0.4))} />
      </VersionJP>
    );
  } else if (t < T.annonce) {
    scene = (
      <Basique t={t} prix={X.prixApres} clignote>
        <Legende texte={X.premier} />
      </Basique>
    );
  } else if (t < T.offres[0]) {
    // « Annoncé avant. » en gros, puis « Point. » qui claque
    const pP = ressort(t, T.point, 2.4, 12);
    const flash = t >= T.point ? Math.exp(-10 * (t - T.point)) : 0;
    scene = (
      <VersionJP t={t} de={T.annonce}>
        <div style={{position: 'absolute', left: 64, right: 64, top: 520}}>
          {X.annonce.map((l, i) => {
            const p = ease.outQuint(prog(t, T.annonce + i * 0.3, T.annonce + i * 0.3 + 0.35));
            return (
              <div key={l} style={{overflow: 'hidden'}}>
                <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 190, lineHeight: 1.02, letterSpacing: -5, color: '#fff', transform: `translateY(${(1 - p) * 110}%)`}}>{l}</div>
              </div>
            );
          })}
          <div style={{width: mix(0, 600, ease.out(prog(t, T.annonce + 0.5, T.annonce + 1))), height: 4, background: C.or, margin: '30px 0'}} />
          {t >= T.point && <div style={{fontFamily: POLICES_MOTION.serif, fontWeight: 700, fontStyle: 'italic', fontSize: 170, color: C.or, transform: `scale(${mix(1.6, 1, clamp(pP))})`, transformOrigin: '0 50%', opacity: clamp(pP * 3)}}>{X.point}</div>}
        </div>
        <AbsoluteFill style={{background: '#fff', opacity: flash * 0.35}} />
      </VersionJP>
    );
  } else if (t < T.slogan[0]) {
    // offres Éco / Confort
    scene = (
      <AbsoluteFill style={{background: C.noir}}>
        <div style={{position: 'absolute', left: 64, top: 400, width: mix(0, 952, ease.out(prog(t, T.offres[0], T.offres[0] + 0.5))), height: 3, background: C.or}} />
        {X.offres.map((o, i) => {
          const d = T.offres[i];
          if (t < d) return null;
          const p = ease.outQuint(prog(t, d, d + 0.45));
          return (
            <div key={o.nom} style={{position: 'absolute', left: 64, right: 64, top: 480 + i * 420, padding: '40px 50px', border: `2px solid ${i === 1 ? C.or : 'rgba(255,255,255,0.3)'}`, borderRadius: 28, background: '#0E0E0D', opacity: p, transform: `translateX(${(1 - p) * (i === 0 ? -120 : 120)}px)`}}>
              <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 44, letterSpacing: 12, color: i === 1 ? C.or : 'rgba(255,255,255,0.75)'}}>{o.nom}</div>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 24}}>
                <span style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 190, letterSpacing: -6, color: '#fff', lineHeight: 1.05}}>{o.prix}</span>
                <span style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 40, color: 'rgba(255,255,255,0.7)'}}>{X.unite}</span>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    );
  } else if (t < T.logo) {
    // Rapide. Sûr. Confortable. sur les temps
    scene = (
      <VersionJP t={t} de={T.slogan[0]}>
        <AbsoluteFill style={{background: 'rgba(5,5,5,0.45)'}} />
        <div style={{position: 'absolute', left: 64, right: 64, top: 620}}>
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
      </VersionJP>
    );
  } else {
    // fin : logo, WhatsApp, numéro
    const pL = ressort(t, T.logo, 1.4, 6);
    const pR = ease.out(prog(t, T.ecrivez, T.ecrivez + 0.35));
    const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
    const visibles = [3, 5, 7, 9];
    let nb = 0;
    T.numero.forEach((d, i) => {
      if (t >= d) nb = visibles[i];
    });
    scene = (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 30%, #1A1712, ${C.noir} 70%)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.25, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
          <Img src={logoT} style={{width: 600}} />
        </div>
        <div style={{position: 'absolute', left: 340, top: 700, width: mix(0, 400, ease.out(prog(t, T.logo + 0.3, T.logo + 1))), height: 3, background: C.or}} />
        {t >= T.ecrivez && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 860, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: '#fff'}}>
              <span style={{width: 58, height: 58, borderRadius: 29, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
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
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{background: C.noir}}>
      {scene}
      {/* petit logo JP, coin haut droit, sur pastille noire, jusqu'au logo final */}
      {t < T.logo && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: C.noir, opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
