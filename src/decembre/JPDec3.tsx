// JP #3 « Ce son-là » : pub sensorielle (ASMR) chuchotée, FR + EN, esthétique « quiet luxury » crème, taupe et or pâle.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-3/voix.mp3 décalée de 0,5 s. Valeurs : JP3 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP3} from './config';

const C = JP3.couleurs;
const T = JP3.t;
const X = JP3.textes;
const SERIF = POLICES_MOTION.serif;

// Phrase en serif fine, apparition lente (flou → net)
const Phrase: React.FC<{t: number; de: number; a: number; lignes: readonly string[]; tailles: number[]; y: number; couleurs: string[]; italique?: boolean[]; ombre?: boolean}> = ({
  t,
  de,
  a,
  lignes,
  tailles,
  y,
  couleurs,
  italique,
  ombre,
}) => {
  if (t < de || t > a) return null;
  const sortie = 1 - ease.inOut(prog(t, a - 0.35, a));
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: sortie}}>
      {lignes.map((l, i) => {
        const p = ease.out(prog(t, de + i * 0.22, de + i * 0.22 + 0.7));
        return (
          <div
            key={i}
            style={{
              fontFamily: SERIF,
              fontWeight: 700,
              fontStyle: italique?.[i] ? 'italic' : 'normal',
              fontSize: tailles[i] ?? tailles[0],
              lineHeight: 1.08,
              letterSpacing: mix(6, 1, p),
              color: couleurs[i] ?? couleurs[0],
              opacity: p,
              filter: `blur(${(1 - p) * 10}px)`,
              transform: `translateY(${(1 - p) * 18}px)`,
              textShadow: ombre ? '0 2px 24px rgba(0,0,0,0.85), 0 0 60px rgba(0,0,0,0.6)' : 'none',
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};

// Plan vidéo recadré en vertical, étalonnage crème et doré
const Plan: React.FC<{t: number; de: number; a: number; plan: {src: string; debutSource: number; vitesse: number; centreX: readonly number[]}; lumiere?: number; flou?: number}> = ({
  t,
  de,
  a,
  plan,
  lumiere = 1,
  flou = 0,
}) => {
  const src = fichierOuNull(plan.src);
  const p = prog(t, de, a);
  const largeur = (DEC.hauteur * 16) / 9;
  const cx = mix(plan.centreX[0], plan.centreX[1], ease.inOut(p));
  const gauche = clamp(DEC.largeur / 2 - cx * largeur, DEC.largeur - largeur, 0);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {src && (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(plan.debutSource * 30)}
            playbackRate={plan.vitesse}
            style={{
              position: 'absolute',
              top: 0,
              left: gauche,
              height: DEC.hauteur,
              width: largeur,
              transform: `scale(${mix(1.04, 1.1, p)})`,
              filter: `sepia(0.35) saturate(0.85) contrast(1.05) brightness(${lumiere}) blur(${flou}px)`,
            }}
          />
        </Sequence>
      )}
      <AbsoluteFill style={{background: C.or, mixBlendMode: 'soft-light', opacity: 0.4}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,14,8,0.55), transparent 35%, transparent 70%, rgba(20,14,8,0.55))'}} />
    </AbsoluteFill>
  );
};

// Fond crème avec une lumière douce qui glisse
const Creme: React.FC<{t: number; children?: ReactNode}> = ({t, children}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at ${40 + 10 * Math.sin(t * 0.3)}% ${35 + 5 * Math.cos(t * 0.25)}%, #FFFDF8 0%, ${C.creme} 45%, ${C.cremeFonce} 100%)`,
      overflow: 'hidden',
    }}
  >
    {children}
  </AbsoluteFill>
);

// Gros plan graphique : apparaît et disparaît en fondu lent, avec une légère dérive
const GrosPlan: React.FC<{t: number; de: number; a: number; children: ReactNode}> = ({t, de, a, children}) => {
  if (t < de - 0.01 || t > a + 0.45) return null;
  const entree = ease.inOut(prog(t, de, de + 0.5));
  const sortie = 1 - ease.inOut(prog(t, a, a + 0.45));
  return <AbsoluteFill style={{opacity: entree * sortie, transform: `scale(${mix(1, 1.05, prog(t, de, a + 0.45))})`}}>{children}</AbsoluteFill>;
};

// A/C : grille d'aération et fines lignes d'air
const Clim: React.FC<{t: number}> = ({t}) => (
  <>
    <div style={{position: 'absolute', left: 190, top: 760, width: 700, height: 400, borderRadius: 70, background: `linear-gradient(180deg, #CFC3B2, #A89887)`, boxShadow: 'inset 0 6px 20px rgba(0,0,0,0.25), 0 30px 60px rgba(140,123,107,0.35)', padding: '50px 60px'}}>
      {Array.from({length: 6}, (_, i) => (
        <div key={i} style={{height: 26, margin: '0 0 24px', borderRadius: 13, background: 'linear-gradient(180deg,#F2EBE0,#8C7B6B)', transform: `rotateX(${30 + 8 * Math.sin(t * 0.8)}deg)`}} />
      ))}
    </div>
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
      {Array.from({length: 9}, (_, i) => {
        const x0 = 250 + i * 72;
        const d = `M ${x0} 1170 C ${x0 - 40} 1300, ${x0 + 60} 1420, ${x0 + 10} 1560 S ${x0 - 30} 1700, ${x0 + 20} 1800`;
        return (
          <path key={i} d={d} fill="none" stroke={i % 2 ? C.or : C.taupe} strokeWidth={2.5} strokeLinecap="round" strokeDasharray="90 260" strokeDashoffset={-(t * 140 + i * 47)} opacity={0.55} />
        );
      })}
    </svg>
  </>
);

// Cuir : perforations qui apparaissent en diagonale, surpiqûre dorée qui se dessine
const Cuir: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, T.cuir, T.playlist);
  const perim = 2 * (720 + 960);
  return (
    <>
      <div style={{position: 'absolute', left: 140, top: 640, width: 800, height: 1040, borderRadius: 80, background: 'radial-gradient(circle at 35% 30%, #F7F0E5, #D9CBB6 80%)', boxShadow: '0 40px 90px rgba(140,123,107,0.35), inset 0 0 60px rgba(140,123,107,0.25)'}} />
      {Array.from({length: 14 * 18}, (_, k) => {
        const i = k % 14;
        const j = Math.floor(k / 14);
        const seuil = (i + j) / 30;
        const q = clamp((p * 1.6 - seuil) * 5);
        return <div key={k} style={{position: 'absolute', left: 205 + i * 50 + (j % 2) * 25, top: 720 + j * 50, width: 12, height: 12, borderRadius: 6, background: '#8C7B6B', opacity: q * 0.55, transform: `scale(${q})`}} />;
      })}
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        <rect x="180" y="680" width="720" height="960" rx="56" fill="none" stroke={C.or} strokeWidth="5" strokeDasharray={`${perim * ease.inOut(clamp(p * 1.3))} ${perim}`} />
        <rect x="180" y="680" width="720" height="960" rx="56" fill="none" stroke={C.creme} strokeWidth="5" strokeDasharray="18 14" opacity={0.7} />
      </svg>
    </>
  );
};

const Verre: React.FC<{style: CSSProperties; children: ReactNode}> = ({style, children}) => (
  <div style={{position: 'absolute', borderRadius: 56, background: 'rgba(255,255,255,0.42)', border: '1.5px solid rgba(255,255,255,0.85)', backdropFilter: 'blur(30px)', boxShadow: '0 40px 90px rgba(140,123,107,0.3)', ...style}}>{children}</div>
);

// Playlist sur l'écran
const Playlist: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, T.playlist, T.charge + 0.5);
  return (
    <>
      <div style={{position: 'absolute', left: 300, top: 760, width: 480, height: 480, borderRadius: 240, background: `radial-gradient(circle, ${C.or}, transparent 70%)`, opacity: 0.6, filter: 'blur(30px)'}} />
      <Verre style={{left: 120, top: 760, width: 840, padding: 50}}>
        <div style={{display: 'flex', gap: 40, alignItems: 'center'}}>
          <div style={{width: 230, height: 230, borderRadius: 34, background: `linear-gradient(140deg, ${C.or}, ${C.taupe})`, boxShadow: '0 20px 40px rgba(0,0,0,0.2)'}} />
          <div>
            <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 64, color: C.encre}}>{X.morceau.titre}</div>
            <div style={{fontFamily: POLICES.texte, fontSize: 34, color: C.taupe, marginTop: 8}}>{X.morceau.artiste}</div>
          </div>
        </div>
        <div style={{marginTop: 50, height: 8, borderRadius: 4, background: 'rgba(140,123,107,0.25)'}}>
          <div style={{width: `${mix(18, 34, p)}%`, height: '100%', borderRadius: 4, background: C.or}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: POLICES.texte, fontSize: 28, color: C.taupe, marginTop: 14}}>
          <span>{`0:${String(40 + Math.floor(p * 35)).padStart(2, '0')}`}</span>
          <span>{X.morceau.duree}</span>
        </div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 90, marginTop: 30, alignItems: 'center'}}>
          {[0, 1, 2].map((i) => (
            <svg key={i} width={i === 1 ? 90 : 60} height={i === 1 ? 90 : 60} viewBox="0 0 24 24">
              {i === 1 ? <path d="M7 4h3v16H7zM14 4h3v16h-3z" fill={C.encre} /> : <path d={i === 0 ? 'M18 5v14L8 12zM6 5h2v14H6z' : 'M6 5v14l10-7zM16 5h2v14h-2z'} fill={C.taupe} />}
            </svg>
          ))}
        </div>
      </Verre>
    </>
  );
};

// Câble de charge : un point lumineux monte, la batterie se remplit
const Charge: React.FC<{t: number}> = ({t}) => {
  const p = prog(t, T.charge, T.onde);
  const point = ((t - T.charge) * 0.7) % 1;
  return (
    <>
      <div style={{position: 'absolute', left: 370, top: 620, width: 340, height: 680, borderRadius: 60, border: `5px solid ${C.taupe}`, background: 'rgba(255,255,255,0.35)'}}>
        <div style={{position: 'absolute', left: 120, top: 260, width: 90, height: 150, borderRadius: 16, border: `4px solid ${C.taupe}`, padding: 8, display: 'flex', alignItems: 'flex-end'}}>
          <div style={{width: '100%', height: `${mix(35, 80, p)}%`, borderRadius: 8, background: C.or}} />
        </div>
        <svg width="70" height="70" viewBox="0 0 24 24" style={{position: 'absolute', left: 130, top: 440, opacity: 0.6 + 0.4 * Math.sin(t * 3)}}>
          <path d="M13 2 4 14h7l-1 8 9-12h-7z" fill={C.or} />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 530, top: 1300, width: 20, height: 40, borderRadius: 4, background: C.taupe}} />
      <div style={{position: 'absolute', left: 537, top: 1340, width: 6, height: 500, background: C.taupe, opacity: 0.8}} />
      <div style={{position: 'absolute', left: 520, top: mix(1820, 1330, point), width: 40, height: 40, borderRadius: 20, background: '#FFF6DF', boxShadow: `0 0 30px 12px ${C.or}`, opacity: Math.sin(point * Math.PI)}} />
    </>
  );
};

// Fine onde sonore dorée qui s'aplatit
const Onde: React.FC<{t: number; t0: number; plat: number; y: number}> = ({t, t0, plat, y}) => {
  const amp = mix(1, 0.03, ease.inOut(prog(t, t0, plat)));
  const pts = Array.from({length: 121}, (_, i) => {
    const x = (i / 120) * 1080;
    const env = Math.sin((i / 120) * Math.PI);
    const v = (Math.sin(i * 0.55 + t * 9) * 0.6 + Math.sin(i * 1.7 - t * 13) * 0.4 + (hasard(i + Math.floor(t * 12)) - 0.5) * 0.8) * 150 * amp * env + Math.sin(i * 0.12 + t * 1.2) * 6 * env;
    return `${x.toFixed(1)},${(y + v).toFixed(1)}`;
  });
  return (
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
      <polyline points={pts.join(' ')} fill="none" stroke={C.or} strokeWidth="4" strokeLinejoin="round" style={{filter: `drop-shadow(0 0 12px ${C.or})`}} />
    </svg>
  );
};

const Fin: React.FC<{t: number}> = ({t}) => {
  const pC = ease.out(prog(t, T.offre, T.offre + 0.8));
  const pP = ease.out(prog(t, T.prix, T.prix + 0.7));
  const versFin = ease.inOut(prog(t, T.fin, T.fin + 0.8));
  const pL = ease.out(prog(t, T.fin + 0.2, T.fin + 1.1));
  const pE = ease.out(prog(t, T.fin + 0.4, T.fin + 1.2));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });
  const logo = staticFile('logo.png');
  return (
    <Creme t={t}>
      <div style={{position: 'absolute', left: 240, top: 640, width: 600, height: 600, borderRadius: 300, background: `radial-gradient(circle, ${C.or}, transparent 70%)`, opacity: 0.55 * (1 - versFin), filter: 'blur(40px)'}} />
      {/* carte vitrée « JP Confort · 4 000 FCFA / h », qui monte et se réduit pour la fin */}
      <Verre style={{left: 140, width: 800, top: mix(720, 1280, versFin), padding: '60px 40px', textAlign: 'center', opacity: pC, transform: `scale(${mix(0.96, 1, pC) * mix(1, 0.78, versFin)})`}}>
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 118, color: C.encre, lineHeight: 1}}>{X.offre}</div>
        <div style={{height: 2, width: 300, margin: '34px auto', background: C.or}} />
        <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 104, color: C.taupe, opacity: pP, filter: `blur(${(1 - pP) * 8}px)`}}>
          {X.prix} <span style={{fontSize: 64, color: C.or}}>{X.parHeure}</span>
        </div>
      </Verre>
      {t >= T.fin && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 380, display: 'flex', justifyContent: 'center', opacity: pL, transform: `translateY(${(1 - pL) * 20}px)`}}>
            <div style={{background: '#0B0807', borderRadius: 40, padding: '28px 40px', boxShadow: '0 30px 70px rgba(43,36,30,0.35)'}}>
              <Img src={logo} style={{width: 560, display: 'block'}} />
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 720, textAlign: 'center', opacity: pE}}>
            <div style={{fontFamily: SERIF, fontWeight: 700, fontSize: 66, color: C.encre}}>{X.ecrivez}</div>
            <div style={{fontFamily: POLICES.titre, fontWeight: 600, fontSize: 56, color: C.or, marginTop: 40, letterSpacing: 4}}>+237</div>
            <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 140, color: C.taupe, letterSpacing: -2, whiteSpace: 'nowrap', lineHeight: 1.05}}>
              {chiffres.split('').map((c, i) => {
                const ordre = visibles.findIndex((v) => i < v);
                const q = ease.out(prog(t, T.numero[ordre], T.numero[ordre] + 0.4));
                return (
                  <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 36 : 0, opacity: i < nb ? mix(0.15, 1, q) : 0.15, filter: `blur(${i < nb ? (1 - q) * 6 : 0}px)`}}>
                    {c}
                  </span>
                );
              })}
            </div>
          </div>
        </>
      )}
    </Creme>
  );
};

export const JPDec3: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP3.bande);

  let scene: ReactNode;
  let fondClair = false;
  if (t < T.porte) {
    // noir : l'onde du « thunk » s'amortit
    scene = (
      <AbsoluteFill style={{background: '#000'}}>
        <div style={{opacity: 0.8}}>
          <Onde t={t} t0={0} plat={1.4} y={1180} />
        </div>
      </AbsoluteFill>
    );
  } else if (t < T.interieur) {
    const coupe = 1 - 0.7 * ease.inOut(prog(t, T.fermee, T.fermee + 0.3));
    scene = <Plan t={t} de={T.porte} a={T.interieur} plan={JP3.planPorte} lumiere={coupe} />;
  } else if (t < T.clim) {
    // la ville disparaît : flou et silence progressifs
    const f = ease.inOut(prog(t, T.ville, T.clim - 0.3));
    const entree = ease.out(prog(t, T.interieur, T.interieur + 0.5));
    scene = (
      <AbsoluteFill style={{opacity: entree}}>
        <Plan t={t} de={T.interieur} a={T.clim} plan={JP3.planInterieur} flou={f * 7} lumiere={1 + f * 0.15} />
        <AbsoluteFill style={{background: C.creme, opacity: ease.in(prog(t, T.clim - 0.5, T.clim))}} />
      </AbsoluteFill>
    );
  } else if (t < T.offre) {
    fondClair = true;
    scene = (
      <Creme t={t}>
        <GrosPlan t={t} de={T.clim} a={T.cuir}>
          <Clim t={t} />
        </GrosPlan>
        <GrosPlan t={t} de={T.cuir} a={T.playlist}>
          <Cuir t={t} />
        </GrosPlan>
        <GrosPlan t={t} de={T.playlist} a={T.charge}>
          <Playlist t={t} />
        </GrosPlan>
        <GrosPlan t={t} de={T.charge} a={T.onde}>
          <Charge t={t} />
        </GrosPlan>
        <GrosPlan t={t} de={T.onde} a={T.offre}>
          <Onde t={t} t0={T.onde} plat={T.presse} y={1150} />
        </GrosPlan>
      </Creme>
    );
  } else {
    fondClair = true;
    scene = <Fin t={t} />;
  }

  const clair = [C.encre, C.taupe];
  const sombre = [C.creme, C.or];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scene}

      <Phrase t={t} de={0.05} a={T.porte} lignes={[X.hook]} tailles={[118]} y={820} couleurs={[C.creme]} />
      <Phrase t={t} de={T.hookEn} a={T.porte} lignes={[X.hookEn]} tailles={[78]} y={960} couleurs={[C.or]} italique={[true]} />
      <Phrase t={t} de={T.porteTexte} a={T.fermee + 0.2} lignes={X.porte} tailles={[110, 80]} y={300} couleurs={[C.creme, C.creme]} italique={[false, true]} ombre />
      <Phrase t={t} de={T.ville} a={T.clim - 0.2} lignes={X.ville} tailles={[110, 110]} y={300} couleurs={sombre} italique={[false, true]} ombre />
      <Phrase t={t} de={T.climTexte} a={T.cuir} lignes={X.clim} tailles={[110, 80]} y={350} couleurs={clair} italique={[false, true]} />
      <Phrase t={t} de={T.cuir + 0.05} a={T.playlist} lignes={X.cuir} tailles={[110, 80]} y={330} couleurs={clair} italique={[false, true]} />
      <Phrase t={t} de={T.playlist + 0.05} a={T.charge} lignes={X.playlist} tailles={[100, 80]} y={350} couleurs={clair} italique={[false, true]} />
      <Phrase t={t} de={T.charge + 0.05} a={T.onde} lignes={X.charge} tailles={[100, 80]} y={330} couleurs={clair} italique={[false, true]} />
      <Phrase t={t} de={T.onde + 0.35} a={T.presse} lignes={X.klaxon} tailles={[110, 84]} y={560} couleurs={clair} italique={[false, true]} />
      <Phrase t={t} de={T.presse} a={T.offre} lignes={X.presse} tailles={[110, 84]} y={560} couleurs={clair} italique={[false, true]} />

      {/* petit logo JP, coin haut droit, jusqu'à l'offre (pastille sombre sur le crème) */}
      {t < T.offre && (
        <div style={{position: 'absolute', top: 150, right: 56, opacity: DEC.logoPetit.opacite, background: fondClair ? '#0B0807' : 'transparent', borderRadius: 14, padding: fondClair ? '8px 12px' : 0}}>
          <Img src={fondClair ? staticFile('logo.png') : fichierOuNull('logo-transparent.png') ?? staticFile('logo.png')} style={{width: DEC.logoPetit.largeur, display: 'block'}} />
        </div>
      )}

      <AbsoluteFill style={{pointerEvents: 'none', background: `radial-gradient(circle at 50% 50%, transparent 60%, rgba(40,30,20,${fondClair ? 0.12 : 0.4}) 100%)`}} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
