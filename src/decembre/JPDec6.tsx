// JP #6 « Lui, c'est toi le 24 décembre » : sketch comique façon documentaire animalier (FR + EN).
// Galères en couleurs pop saturées, puis tout devient calme et sombre quand JP arrive.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-6/voix.mp3. Valeurs : JP6 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP6} from './config';

const C = JP6.couleurs;
const T = JP6.t;
const X = JP6.textes;
type Plan = {src: string; debutSource: number; vitesse: number; cadrage: number};

/** Plan vidéo plein cadre (recadré en vertical par object-fit), zoom et étalonnage au choix. */
const Clip: React.FC<{plan: Plan; de: number; zoom?: number; filtre?: string; origine?: string}> = ({plan, de, zoom = 1, filtre, origine}) => {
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
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `${plan.cadrage * 100}% 50%`,
              transform: `scale(${zoom})`,
              transformOrigin: origine ?? `${plan.cadrage * 100}% 40%`,
              filter: filtre,
            }}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

const POP = 'saturate(1.45) contrast(1.12) brightness(1.04)';
const CALME = 'saturate(0.55) contrast(1.05) brightness(0.62) hue-rotate(-8deg)';

/** Texte « autocollant » moutarde, légèrement penché, qui claque. */
const Sticker: React.FC<{t: number; de: number; a: number; lignes: readonly string[]; taille: number; y: number; rot?: number; fond?: string; couleur?: string}> = ({
  t,
  de,
  a,
  lignes,
  taille,
  y,
  rot = -3,
  fond = C.moutarde,
  couleur = C.encre,
}) => {
  if (t < de || t > a) return null;
  const sortie = 1 - prog(t, a - 0.08, a);
  return (
    <div style={{position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', opacity: sortie}}>
      {lignes.map((l, i) => {
        const p = clamp(ressort(t, de + i * 0.12, 2.4, 9));
        return (
          <div key={i} style={{marginBottom: 14}}>
            <span
              style={{
                display: 'inline-block',
                padding: '6px 28px 10px',
                background: fond,
                color: couleur,
                fontFamily: POLICES.titre,
                fontWeight: 900,
                fontSize: taille,
                lineHeight: 1.05,
                letterSpacing: -2,
                transform: `rotate(${rot + (i % 2 ? 2 : 0)}deg) scale(${mix(1.6, 1, p)})`,
                opacity: clamp(p * 4),
                boxShadow: '0 12px 0 rgba(0,0,0,0.35)',
              }}
            >
              {l}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/** Texte fin, blanc, calme (partie JP). */
const Fin: React.FC<{t: number; de: number; a: number; texte: string; taille: number; y: number; poids?: number}> = ({t, de, a, texte, taille, y, poids = 400}) => {
  if (t < de || t > a) return null;
  const p = ease.out(prog(t, de, de + 0.6));
  const sortie = 1 - prog(t, a - 0.25, a);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', fontFamily: POLICES.texte, fontWeight: poids, fontSize: taille, letterSpacing: mix(10, 2, p), color: '#fff', opacity: p * sortie, filter: `blur(${(1 - p) * 8}px)`, textShadow: '0 4px 30px rgba(0,0,0,0.7)'}}>
      {texte}
    </div>
  );
};

// Écran de GPS générique : « Faites demi-tour » ×6 qui s'empilent
const GPS: React.FC<{t: number}> = ({t}) => {
  const n = T.demiTour.filter((d) => t >= d).length;
  const pN = n > 0 ? clamp(ressort(t, T.demiTour[n - 1], 3, 10)) : 0;
  const tremble = n > 0 ? Math.exp(-14 * (t - T.demiTour[n - 1])) * 18 : 0;
  return (
    <AbsoluteFill style={{background: '#E9E4D6', overflow: 'hidden', transform: `translate(${(hasard(Math.floor(t * 60)) - 0.5) * tremble}px, ${(hasard(Math.floor(t * 60) + 3) - 0.5) * tremble}px)`}}>
      {/* carte : pâtés de maisons et routes */}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 40}, (_, i) => (
          <rect key={i} x={(i % 5) * 230 - 40} y={Math.floor(i / 5) * 260 - 60} width={190} height={220} rx={18} fill="#D8D1BF" />
        ))}
        <path d="M 540 1900 L 540 1100 Q 540 900 700 900 Q 860 900 860 1100 L 860 1300" fill="none" stroke={C.canard} strokeWidth="38" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 540 1900 L 540 1100 Q 540 900 700 900 Q 860 900 860 1100 L 860 1300" fill="none" stroke="#5FD0D8" strokeWidth="14" strokeLinecap="round" strokeDasharray="30 30" strokeDashoffset={-t * 120} />
        <circle cx="540" cy="1480" r="34" fill="#fff" stroke={C.canard} strokeWidth="12" />
      </svg>
      {/* bannière du haut */}
      <div style={{position: 'absolute', left: 40, right: 40, top: 300, padding: '34px 40px', borderRadius: 40, background: C.canard, display: 'flex', alignItems: 'center', gap: 34}}>
        <svg width="120" height="120" viewBox="0 0 24 24">
          <path d="M8 21V9a4 4 0 0 1 8 0v4" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M12.5 10.5 16 14l3.5-3.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 70, color: '#fff', lineHeight: 1}}>{X.demiTour}</div>
      </div>
      {/* empilement des répétitions */}
      {T.demiTour.map((d, i) => {
        if (t < d) return null;
        const p = clamp(ressort(t, d, 2.6, 10));
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 70 + (i % 2) * 50,
              top: 560 + i * 120,
              padding: '18px 34px',
              borderRadius: 26,
              background: i === 5 ? C.moutarde : '#fff',
              border: `5px solid ${C.encre}`,
              fontFamily: POLICES.titre,
              fontWeight: 900,
              fontSize: 56,
              color: C.encre,
              transform: `rotate(${(hasard(i) - 0.5) * 10}deg) scale(${mix(1.5, 1, p)})`,
              opacity: clamp(p * 4),
              boxShadow: '0 10px 0 rgba(0,0,0,0.25)',
            }}
          >
            {X.demiTour} !
          </div>
        );
      })}
      {/* compteur qui saute */}
      {n > 0 && (
        <div style={{position: 'absolute', right: 60, top: 1240, width: 300, height: 300, borderRadius: 150, background: C.moutarde, border: `10px solid ${C.encre}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(1.5, 1, pN)}) rotate(8deg)`}}>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 170, lineHeight: 0.9, color: C.encre}}>{n}</div>
          <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 44, color: C.encre}}>{X.fois}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// Icône de clim avec des lignes d'air (partie calme)
const Clim: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 45%, #12363A, ${C.nuit} 70%)`}}>
    <div style={{position: 'absolute', left: 240, top: 640, width: 600, height: 300, borderRadius: 60, border: '6px solid rgba(255,255,255,0.8)', padding: '40px 50px'}}>
      {Array.from({length: 4}, (_, i) => (
        <div key={i} style={{height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.75)', marginBottom: 46}} />
      ))}
    </div>
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 7}, (_, i) => {
        const x0 = 300 + i * 80;
        return (
          <path key={i} d={`M ${x0} 960 C ${x0 - 40} 1080, ${x0 + 50} 1200, ${x0} 1340 S ${x0 - 30} 1480, ${x0 + 10} 1580`} fill="none" stroke="#9FE3E8" strokeWidth="5" strokeLinecap="round" strokeDasharray="80 200" strokeDashoffset={-(t * 160 + i * 40)} opacity={0.7} />
        );
      })}
    </svg>
    <div style={{position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center', fontFamily: POLICES.texte, fontWeight: 300, fontSize: 150, color: '#fff'}}>18°</div>
  </AbsoluteFill>
);

export const JPDec6: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP6.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const P = JP6.plans;

  let scene: ReactNode;
  if (t < T.sueur) {
    // zoom brutal 100 → 120 % en 0,3 s, puis punch sur le visage à 3,6 s
    const z = mix(1, 1.2, ease.outQuint(prog(t, 0, 0.3))) * mix(1, 1.25, ease.outQuint(prog(t, T.punch, T.punch + 0.25)));
    scene = <Clip plan={P.cri} de={0} zoom={z} filtre={POP} origine="50% 32%" />;
  } else if (t < T.gps) {
    scene = <Clip plan={P.sueur} de={T.sueur} zoom={mix(1.05, 1.2, prog(t, T.sueur, T.gps))} filtre={POP} origine="45% 45%" />;
  } else if (t < T.parking) {
    scene = <GPS t={t} />;
  } else if (t < T.noir) {
    // parking vu de haut en accéléré, une boucle en pointillés tourne en rond
    const ang = (t - T.parking) * 220;
    scene = (
      <>
        <Clip plan={P.parking} de={T.parking} zoom={mix(1.1, 1.3, prog(t, T.parking, T.noir))} filtre={POP} />
        <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
          <g transform={`rotate(${ang} 540 1100)`}>
            <ellipse cx="540" cy="1100" rx="300" ry="300" fill="none" stroke={C.moutarde} strokeWidth="16" strokeDasharray="60 36" />
            <path d="M 840 1100 l -34 -50 l 68 0 z" fill={C.moutarde} />
          </g>
        </svg>
      </>
    );
  } else if (t < T.interieur) {
    scene = <AbsoluteFill style={{background: '#000'}} />;
  } else if (t < T.portiere) {
    scene = <Clip plan={P.interieur} de={T.interieur} zoom={mix(1.04, 1.1, prog(t, T.interieur, T.portiere))} filtre={CALME} />;
  } else if (t < T.clim) {
    scene = <Clip plan={P.portiere} de={T.portiere} zoom={1.06} filtre="saturate(0.8) brightness(0.8)" />;
  } else if (t < T.intacte) {
    scene = <Clim t={t} />;
  } else if (t < T.logo) {
    scene = <Clip plan={P.intacte} de={T.intacte} zoom={1.1} filtre="saturate(0.6) brightness(0.75) hue-rotate(-10deg)" origine="45% 45%" />;
  } else {
    // fin : canard très sombre, logo, slogan, numéro
    const pL = ressort(t, T.logo, 1.4, 6);
    const pR = ease.out(prog(t, T.reservez, T.reservez + 0.35));
    const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
    const visibles = [3, 5, 7, 9];
    let nb = 0;
    T.numero.forEach((d, i) => {
      if (t >= d) nb = visibles[i];
    });
    scene = (
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #134C52, ${C.nuit} 70%)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 360, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.3, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
          <Img src={logoT} style={{width: 620}} />
        </div>
        <Sticker t={t} de={T.leave} a={99} lignes={[X.leave]} taille={96} y={640} rot={-2} />
        <Sticker t={t} de={T.fete} a={99} lignes={[X.fete]} taille={96} y={790} rot={2} fond="#fff" />
        {t >= T.reservez && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1030, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: '#fff'}}>
              <span style={{width: 58, height: 58, borderRadius: 29, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width="32" height="32" viewBox="0 0 24 24">
                  <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                </svg>
              </span>
              {X.reservez}
            </span>
            <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.moutarde, marginTop: 30}}>+237</div>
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

  // bandeau « documentaire animalier »
  const pDoc = ease.out(prog(t, T.punch + 0.05, T.punch + 0.45)) * (1 - prog(t, T.sueur - 0.2, T.sueur));

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scene}

      <Sticker t={t} de={0.2} a={T.punch} lignes={X.hook} taille={110} y={300} />
      {pDoc > 0 && (
        <div style={{position: 'absolute', left: 60, top: 1250, opacity: pDoc, transform: `translateX(${(1 - pDoc) * -80}px)`}}>
          <div style={{fontFamily: POLICES.texte, fontStyle: 'italic', fontWeight: 700, fontSize: 64, color: '#fff', textShadow: '0 3px 14px rgba(0,0,0,0.8)'}}>{X.espece}</div>
          <div style={{height: 4, width: 520, background: C.moutarde, margin: '10px 0'}} />
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 36, color: '#fff', textShadow: '0 3px 14px rgba(0,0,0,0.8)'}}>{X.habitat}</div>
        </div>
      )}
      <Sticker t={t} de={T.sueur + 0.1} a={T.plus} lignes={X.chemise} taille={110} y={300} />
      <Sticker t={t} de={T.plus} a={T.gps} lignes={[X.plus]} taille={96} y={300} rot={3} fond="#fff" />
      <Sticker t={t} de={T.gps + 0.05} a={T.demiTour[0]} lignes={[X.gpsDit]} taille={90} y={1300} rot={-2} />
      <Sticker t={t} de={T.parking + 0.1} a={T.tourne} lignes={[X.place]} taille={90} y={300} />
      <Sticker t={t} de={T.tourne} a={T.looking} lignes={[X.tourne]} taille={110} y={300} rot={3} fond="#fff" />
      <Sticker t={t} de={T.looking} a={T.noir} lignes={[X.looking]} taille={100} y={300} />
      <Fin t={t} de={T.meanwhile} a={T.choisi} texte={X.meanwhile} taille={96} y={860} poids={300} />
      <Fin t={t} de={T.choisi} a={T.portiere} texte={X.choisi} taille={84} y={860} poids={600} />
      <Fin t={t} de={T.portiere + 0.2} a={T.clim} texte={X.derriere} taille={84} y={380} poids={600} />
      <Fin t={t} de={T.clim + 0.05} a={T.intacte} texte={X.clim} taille={84} y={420} poids={600} />
      <Fin t={t} de={T.intacte + 0.05} a={T.logo} texte={X.intacte} taille={90} y={380} poids={700} />

      {/* petit logo JP, coin haut droit, jusqu'à la fin */}
      {t < T.logo && !(t >= T.noir && t < T.interieur) && <Img src={logoT} style={{position: 'absolute', top: 160, right: 56, width: DEC.logoPetit.largeur, opacity: DEC.logoPetit.opacite}} />}
      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.4) 100%)'}} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
