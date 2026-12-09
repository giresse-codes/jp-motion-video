// JP #4 « La photo que tu n'as pas encore prise » : carnet de voyage animé (scrapbook), papier sable, bleu océan, jaune soleil.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-4/voix.mp3. Valeurs : JP4 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP4} from './config';

const C = JP4.couleurs;
const T = JP4.t;
const X = JP4.textes;
const MAIN = POLICES_MOTION.main; // Caveat, écriture au feutre

// ── Briques ──
const Papier: React.FC<{teinte?: string; children?: ReactNode; style?: CSSProperties}> = ({teinte = C.sable, children, style}) => (
  <AbsoluteFill style={{background: teinte, overflow: 'hidden', ...style}}>
    <svg width="1080" height="1920" style={{position: 'absolute', inset: 0, opacity: 0.5, mixBlendMode: 'multiply'}}>
      <filter id="fibres-jp4">
        <feTurbulence type="fractalNoise" baseFrequency="0.012 0.25" numOctaves="3" seed="7" />
        <feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.45  0 0 0 0 0.33  0 0 0 0.35 0" />
      </filter>
      <rect width="1080" height="1920" filter="url(#fibres-jp4)" />
    </svg>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, transparent 50%, rgba(120,90,50,0.28) 100%)'}} />
    {children}
  </AbsoluteFill>
);

const Scotch: React.FC<{x: number; y: number; r: number; l?: number}> = ({x, y, r, l = 200}) => (
  <div style={{position: 'absolute', left: x - l / 2, top: y - 28, width: l, height: 56, background: 'rgba(250,240,200,0.55)', border: '1px solid rgba(255,255,255,0.4)', transform: `rotate(${r}deg)`, boxShadow: '0 2px 6px rgba(0,0,0,0.08)'}} />
);

/** Phrase en haut, Montserrat noire, la dernière ligne surlignée en jaune soleil. */
const Phrase: React.FC<{t: number; debuts: readonly number[]; a: number; lignes: readonly string[]; taille: number; y: number; surligne?: number}> = ({t, debuts, a, lignes, taille, y, surligne}) => {
  if (t < debuts[0] || t > a) return null;
  const sortie = 1 - prog(t, a - 0.15, a);
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: y, textAlign: 'center', opacity: sortie}}>
      {lignes.map((l, i) => {
        const d = debuts[i] ?? debuts[debuts.length - 1] + 0.15 * i;
        const p = ease.out(prog(t, d, d + 0.3));
        const s = surligne === i ? ease.inOut(prog(t, d + 0.15, d + 0.55)) : 0;
        return (
          <div key={i} style={{opacity: clamp(p * 1.6), transform: `translateY(${(1 - ease.back(p, 1.6)) * 40}px)`, lineHeight: 1.12}}>
            <span
              style={{
                fontFamily: POLICES.titre,
                fontWeight: 900,
                fontSize: taille,
                letterSpacing: -2,
                color: C.encre,
                padding: '0 14px',
                backgroundImage: `linear-gradient(${C.soleil}, ${C.soleil})`,
                backgroundRepeat: 'no-repeat',
                backgroundSize: `${s * 100}% 42%`,
                backgroundPosition: '0 82%',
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

const Polaroid: React.FC<{
  x: number;
  y: number;
  largeur: number;
  rot: number;
  echelle?: number;
  legende?: string;
  revele?: number;
  ecrit?: number;
  contenu?: ReactNode;
  ombre?: number;
}> = ({x, y, largeur, rot, echelle = 1, legende, revele = 1, ecrit = 1, contenu, ombre = 1}) => {
  const bord = largeur * 0.06;
  const photo = largeur - 2 * bord;
  const src = fichierOuNull(JP4.photo);
  return (
    <div
      style={{
        position: 'absolute',
        left: x - largeur / 2,
        top: y - (photo + bord + largeur * 0.24) / 2,
        width: largeur,
        padding: bord,
        paddingBottom: largeur * 0.24,
        background: C.papierBlanc,
        transform: `rotate(${rot}deg) scale(${echelle})`,
        boxShadow: `0 ${30 * ombre}px ${60 * ombre}px rgba(70,45,15,${0.35 * ombre}), 0 2px 4px rgba(0,0,0,0.15)`,
      }}
    >
      <div style={{width: photo, height: photo, position: 'relative', overflow: 'hidden', background: '#EFEAE0'}}>
        {contenu ??
          (src && (
            <Img
              src={src}
              style={{width: '100%', height: '100%', objectFit: 'cover', filter: `saturate(${mix(0.2, 1, revele)}) sepia(${mix(0.6, 0.15, revele)}) brightness(${mix(1.5, 1, revele)}) contrast(${mix(0.6, 1, revele)})`}}
            />
          ))}
        {/* voile blanc du développement instantané */}
        <AbsoluteFill style={{background: '#F4F1EA', opacity: 1 - revele}} />
      </div>
      {legende && (
        <div style={{position: 'absolute', left: 0, right: 0, bottom: largeur * 0.045, textAlign: 'center', fontFamily: MAIN, fontWeight: 700, fontSize: largeur * 0.085, color: C.ocean, clipPath: `inset(0 ${(1 - ecrit) * 100}% 0 0)`}}>{legende}</div>
      )}
    </div>
  );
};

const Coche: React.FC<{p: number; taille: number}> = ({p, taille}) => (
  <svg width={taille} height={taille} viewBox="0 0 24 24" style={{verticalAlign: 'middle', marginLeft: 12}}>
    <path d="M3 13 9 19 21 5" fill="none" stroke={C.ocean} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="30" strokeDashoffset={30 * (1 - p)} />
  </svg>
);

// ── Scène 1 : polaroïd qui tombe, puis collage ──
const Collage: React.FC<{t: number}> = ({t}) => {
  // chute en tournant (commencée avant l'image 0), arrêt net vers 0,5 s
  const pc = ease.outQuint(prog(t, -0.3, 0.5));
  const choc = t > 0.5 ? Math.exp(-9 * (t - 0.5)) * Math.sin((t - 0.5) * 30) : 0;
  const pCol = ease.inOut(prog(t, T.collage, T.collage + 0.7));
  const revele = ease.inOut(prog(t, T.revele[0], T.revele[1])) * 0.85 + 0.05 * clamp(t / 1.5);
  const pTicket = ressort(t, T.ticket, 1.6, 8);
  const pTampon = clamp(ressort(t, T.tampon, 2, 10));
  const pBarre = ease.inOut(prog(t, T.barre, T.barre + 0.4));
  const liste = [...X.liste, X.barre];
  return (
    <Papier>
      <Polaroid
        x={mix(540, 400, pCol)}
        y={mix(mix(-500, 1150, pc), 1080, pCol)}
        largeur={700}
        rot={mix(mix(-200, -4, pc), -7, pCol) + choc * 2}
        echelle={mix(mix(1.5, 1, pc), 0.8, pCol) * (1 - choc * 0.02)}
        ombre={mix(2, 1, pc)}
        legende={X.legendePhoto}
        revele={revele}
        ecrit={ease.inOut(prog(t, 0.35, 1.3))}
      />
      {t >= T.ticket && (
        <div
          style={{
            position: 'absolute',
            left: 560,
            top: 1450,
            width: 440,
            padding: '26px 30px 26px 54px',
            background: C.papierBlanc,
            borderLeft: `6px dashed ${C.sableFonce}`,
            transform: `translateX(${(1 - clamp(pTicket)) * 500}px) rotate(${mix(20, 6, clamp(pTicket))}deg)`,
            boxShadow: '0 16px 30px rgba(70,45,15,0.3)',
          }}
        >
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 92, color: C.ocean, letterSpacing: 6, lineHeight: 1}}>{X.ticket.haut}</div>
          <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 24, color: C.encre, marginTop: 10, letterSpacing: 1, whiteSpace: 'nowrap'}}>{X.ticket.bas}</div>
        </div>
      )}
      {/* liste manuscrite qui s'allonge */}
      {t >= T.liste[0] - 0.3 && (
        <div
          style={{
            position: 'absolute',
            left: 630,
            top: 880,
            width: 400,
            height: 470,
            padding: '30px 34px',
            background: `repeating-linear-gradient(180deg, ${C.papierBlanc} 0 74px, #B8CCE0 74px 76px)`,
            transform: `rotate(4deg) translateY(${(1 - ease.out(prog(t, T.liste[0] - 0.3, T.liste[0]))) * 400}px)`,
            boxShadow: '0 16px 30px rgba(70,45,15,0.25)',
          }}
        >
          <Scotch x={200} y={0} r={-4} l={160} />
          <div style={{fontFamily: MAIN, fontWeight: 400, fontSize: 52, color: C.encre, height: 74, lineHeight: '74px'}}>{X.listeTitre}</div>
          {liste.map((m, i) => {
            const d = i < 3 ? T.liste[i] : T.personne + 0.5;
            const p = prog(t, d, d + 0.35);
            if (t < d) return null;
            const barre = i === 3;
            return (
              <div key={m} style={{fontFamily: MAIN, fontWeight: 700, fontSize: 62, color: C.encre, height: 74, lineHeight: '74px', position: 'relative', clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`}}>
                {m}
                {!barre && <Coche p={prog(t, d + 0.25, d + 0.5)} taille={52} />}
                {barre && <div style={{position: 'absolute', left: -6, top: 38, height: 7, width: `${pBarre * 230}px`, borderRadius: 4, background: C.ocean, transform: 'rotate(-3deg)'}} />}
              </div>
            );
          })}
        </div>
      )}
      {/* tampon bleu */}
      {t >= T.tampon && (
        <div
          style={{
            position: 'absolute',
            left: 640,
            top: 610,
            width: 270,
            height: 270,
            borderRadius: 135,
            border: `7px solid ${C.ocean}`,
            outline: `3px solid ${C.ocean}`,
            outlineOffset: -22,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: C.ocean,
            fontFamily: POLICES.titre,
            fontWeight: 900,
            opacity: 0.85 * clamp(pTampon * 2),
            transform: `rotate(-14deg) scale(${mix(1.6, 1, pTampon)})`,
            mixBlendMode: 'multiply',
          }}
        >
          <div style={{fontSize: 54, letterSpacing: 3}}>{X.tampon[0]}</div>
          <div style={{fontSize: 70, letterSpacing: 4}}>{X.tampon[1]}</div>
        </div>
      )}
    </Papier>
  );
};

// ── Scène 2 : carte papier et trajet au feutre ──
const ROUTE: [number, number][] = [
  [700, 560],
  [760, 680],
  [820, 820],
  [800, 960],
  [720, 1080],
  [640, 1200],
  [600, 1330],
  [560, 1440],
];
const longueurs = ROUTE.map((_, i) => (i === 0 ? 0 : Math.hypot(ROUTE[i][0] - ROUTE[i - 1][0], ROUTE[i][1] - ROUTE[i - 1][1])));
const cumul = longueurs.map((_, i) => longueurs.slice(0, i + 1).reduce((a, b) => a + b, 0));
const total = cumul[cumul.length - 1];
const pointA = (p: number): [number, number] => {
  const d = p * total;
  const i = Math.max(1, cumul.findIndex((c) => c >= d));
  const q = (d - cumul[i - 1]) / Math.max(1, longueurs[i]);
  return [mix(ROUTE[i - 1][0], ROUTE[i][0], q), mix(ROUTE[i - 1][1], ROUTE[i][1], q)];
};

const VoitureTrait: React.FC = () => (
  <svg width="120" height="64" viewBox="0 0 60 32">
    <path d="M4 22 L8 13 Q11 8 18 8 H36 Q42 8 46 13 L52 15 Q57 16 57 21 V24 H4 Z" fill={C.papierBlanc} stroke={C.encre} strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M14 14 L18 10 H30 V14 Z M33 10 H38 L43 14 H33 Z" fill={C.ocean} opacity="0.8" />
    <circle cx="16" cy="25" r="5" fill={C.papierBlanc} stroke={C.encre} strokeWidth="2.4" />
    <circle cx="45" cy="25" r="5" fill={C.papierBlanc} stroke={C.encre} strokeWidth="2.4" />
  </svg>
);

const Carte: React.FC<{t: number}> = ({t}) => {
  const p = ease.inOut(prog(t, T.trace[0], T.trace[1]));
  const [vx, vy] = pointA(p);
  const d = ROUTE.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  const ville = (x: number, y: number, nom: string, de: number, droite = true) => {
    const q = ease.back(prog(t, de, de + 0.35), 2);
    return (
      <div style={{position: 'absolute', left: x - 22, top: y - 22, display: 'flex', alignItems: 'center', gap: 18, flexDirection: droite ? 'row' : 'row-reverse', transform: `scale(${q})`, transformOrigin: '22px 22px'}}>
        <div style={{width: 44, height: 44, borderRadius: 22, background: C.soleil, border: `5px solid ${C.encre}`, flexShrink: 0}} />
        <span style={{fontFamily: MAIN, fontWeight: 700, fontSize: 68, color: C.encre}}>{nom}</span>
      </div>
    );
  };
  return (
    <Papier teinte="#E6D4B6">
      <div style={{position: 'absolute', inset: 0, transform: 'translateY(90px)'}}>
      <svg width="1080" height="1920" style={{position: 'absolute', inset: 0}}>
        {/* océan à l'ouest, côte dessinée */}
        <path d="M0 430 L470 430 Q560 600 520 760 Q480 900 560 1020 Q610 1120 500 1250 Q420 1380 470 1520 Q500 1640 430 1760 L0 1760 Z" fill={C.ocean} opacity="0.88" />
        {Array.from({length: 9}, (_, i) => (
          <path key={i} d={`M ${40 + (i % 3) * 120} ${520 + i * 130} q 20 -14 40 0 t 40 0`} fill="none" stroke="#9CC3DE" strokeWidth="4" strokeLinecap="round" opacity={0.7} transform={`translate(${Math.sin(t * 1.5 + i) * 8} 0)`} />
        ))}
        <path d="M470 430 Q560 600 520 760 Q480 900 560 1020 Q610 1120 500 1250 Q420 1380 470 1520 Q500 1640 430 1760" fill="none" stroke={C.encre} strokeWidth="4" />
        {/* cadre de carte */}
        <rect x="40" y="430" width="1000" height="1330" fill="none" stroke={C.encre} strokeWidth="3" />
        {/* trajet au feutre bleu */}
        <path d={d} fill="none" stroke={C.ocean} strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${p * total} ${total}`} />
      </svg>
      <div style={{position: 'absolute', left: 90, top: 1150, fontFamily: MAIN, fontWeight: 400, fontSize: 48, color: '#DCEBF5', transform: 'rotate(-80deg)', transformOrigin: '0 0', whiteSpace: 'nowrap'}}>{X.carte.ocean}</div>
      {ville(ROUTE[0][0], ROUTE[0][1], X.carte.depart, T.carte + 0.2)}
      {ville(ROUTE[3][0], ROUTE[3][1], X.carte.etape, mix(T.trace[0], T.trace[1], 0.42) - 0.1, false)}
      {ville(ROUTE[7][0], ROUTE[7][1], X.carte.arrivee, T.trace[1] - 0.2)}
      <div style={{position: 'absolute', left: vx - 60, top: vy - 70, transform: `rotate(${Math.sin(t * 8) * 2}deg)`}}>
        <VoitureTrait />
      </div>
      </div>
    </Papier>
  );
};

// ── Scène 3 : le plan P7 dans un polaroïd ──
const VideoRoute: React.FC<{t: number; cote: number}> = ({t, cote}) => {
  const src = fichierOuNull(JP4.planRoute.src);
  const p = prog(t, T.route, T.fin);
  const largeur = (cote * 16) / 9;
  const cx = mix(JP4.planRoute.centreX[0], JP4.planRoute.centreX[1], ease.inOut(p));
  const gauche = clamp(cote / 2 - cx * largeur, cote - largeur, 0);
  if (!src) return <AbsoluteFill style={{background: `linear-gradient(180deg, ${C.soleil}, ${C.ocean})`}} />;
  return (
    <Sequence from={Math.round(T.route * DEC.fps)} layout="none">
      <OffthreadVideo
        src={src}
        muted
        trimBefore={Math.round(JP4.planRoute.debutSource * DEC.fps)}
        playbackRate={JP4.planRoute.vitesse}
        style={{position: 'absolute', top: 0, left: gauche, height: cote, width: largeur, filter: 'saturate(0.9) sepia(0.12) contrast(1.05)'}}
      />
    </Sequence>
  );
};

const PageRoute: React.FC<{t: number}> = ({t}) => {
  const idx = T.emmene.reduce((n, d, i) => (t >= d ? i : n), -1);
  const recule = ease.inOut(prog(t, T.etiquette, T.etiquette + 0.5));
  const largeur = 860;
  return (
    <Papier>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-recule * 120}px) scale(${mix(1, 0.92, recule)})`, filter: `brightness(${mix(1, 0.85, recule)})`}}>
        <Polaroid
          x={540}
          y={1090}
          largeur={largeur}
          rot={2}
          contenu={<VideoRoute t={t} cote={largeur - 2 * largeur * 0.06} />}
        />
        <Scotch x={300} y={500} r={-28} />
        <Scotch x={800} y={520} r={24} />
        {idx >= 0 && (
          <div style={{position: 'absolute', left: 140, right: 140, top: 1500, textAlign: 'center', transform: 'rotate(2deg)', fontFamily: MAIN, fontWeight: 700, fontSize: 76, color: C.ocean, clipPath: `inset(0 ${(1 - prog(t, T.emmene[idx], T.emmene[idx] + 0.45)) * 100}% 0 0)`}}>
            {X.emmene[idx]}
          </div>
        )}
      </div>
      {/* étiquette de prix qui se colle */}
      {t >= T.etiquette && <Etiquette t={t} />}
    </Papier>
  );
};

const Etiquette: React.FC<{t: number}> = ({t}) => {
  const p = clamp(ressort(t, T.etiquette, 1.5, 9));
  const pPrix = ease.back(prog(t, T.prix, T.prix + 0.35), 2.2);
  const pCarb = ease.out(prog(t, T.carburant, T.carburant + 0.4));
  return (
    <div
      style={{
        position: 'absolute',
        left: 90,
        top: 780,
        width: 900,
        padding: '60px 40px 56px 125px',
        background: `linear-gradient(160deg, #D9B98E, ${C.kraft})`,
        clipPath: 'polygon(70px 0, 100% 0, 100% 100%, 70px 100%, 0 50%)',
        transform: `rotate(${mix(-14, -3, p)}deg) scale(${mix(1.5, 1, p)})`,
        opacity: clamp(p * 3),
        filter: 'drop-shadow(0 26px 30px rgba(70,45,15,0.4))',
      }}
    >
      <div style={{position: 'absolute', left: 52, top: '50%', marginTop: -22, width: 44, height: 44, borderRadius: 22, background: C.sable, boxShadow: 'inset 0 3px 6px rgba(0,0,0,0.35)'}} />
      <div style={{fontFamily: MAIN, fontWeight: 700, fontSize: 96, color: C.encre, lineHeight: 1}}>{X.etiquette.haut}</div>
      <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 50, color: C.encre, marginTop: 8}}>{X.etiquette.milieu}</div>
      <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 96, color: C.ocean, letterSpacing: -3, marginTop: 14, whiteSpace: 'nowrap', transform: `scale(${t >= T.prix ? pPrix : 0})`, transformOrigin: '0 50%'}}>{X.etiquette.prix}</div>
      <div style={{fontFamily: POLICES.texte, fontStyle: 'italic', fontWeight: 600, fontSize: 36, color: '#4A3A28', marginTop: 10, opacity: pCarb}}>{X.etiquette.bas}</div>
    </div>
  );
};

// ── Scène 5 : la photo est prise, logo autocollant, numéro au feutre ──
const Final: React.FC<{t: number}> = ({t}) => {
  const pE = ease.outQuint(prog(t, T.fin, T.fin + 0.6));
  const pL = clamp(ressort(t, T.logo, 1.8, 9));
  const pR = ease.out(prog(t, T.reservez, T.reservez + 0.4));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });
  const flash = 1 - prog(t, T.fin + 0.1, T.fin + 0.5);
  return (
    <Papier>
      <Polaroid x={540} y={mix(1300, 720, pE)} largeur={620} rot={mix(10, -3, pE)} legende={X.legendePhoto} revele={1} />
      {t >= T.logo && (
        <div style={{position: 'absolute', left: 560, top: 920, transform: `rotate(${mix(-30, 7, pL)}deg) scale(${mix(1.8, 1, pL)})`, opacity: clamp(pL * 3)}}>
          <div style={{background: '#0B0807', borderRadius: 36, padding: '22px 28px', border: '10px solid #fff', boxShadow: '0 18px 30px rgba(70,45,15,0.4)'}}>
            <Img src={staticFile('logo.png')} style={{width: 380, display: 'block'}} />
          </div>
        </div>
      )}
      {t >= T.reservez && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1210, textAlign: 'center', opacity: pR}}>
          <div style={{fontFamily: MAIN, fontWeight: 700, fontSize: 84, color: C.encre, transform: 'rotate(-2deg)', clipPath: `inset(0 ${(1 - pR) * 100}% 0 0)`}}>{X.reservez}</div>
          <div style={{fontFamily: MAIN, fontWeight: 700, fontSize: 70, color: C.ocean, marginTop: 6}}>+237</div>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 140, color: C.ocean, letterSpacing: -3, whiteSpace: 'nowrap', lineHeight: 1}}>
            {chiffres.split('').map((c, i) => {
              const ordre = visibles.findIndex((v) => i < v);
              const q = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.25), 2);
              return (
                <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 36 : 0, opacity: i < nb ? 1 : 0.15, transform: `translateY(${(1 - q) * 26}px)`}}>
                  {c}
                </span>
              );
            })}
          </div>
          <svg width="760" height="40" viewBox="0 0 760 40" style={{marginTop: 4}}>
            <path d="M10 26 Q190 6 380 22 T750 16" fill="none" stroke={C.soleil} strokeWidth="12" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={800 * (1 - ease.inOut(prog(t, T.numero[3], T.numero[3] + 0.5)))} />
          </svg>
        </div>
      )}
      <AbsoluteFill style={{background: '#fff', opacity: t >= T.fin ? flash * 0.6 : 0}} />
    </Papier>
  );
};

/** Nouvelle page du carnet qui glisse depuis le bas, en tournant légèrement. */
const Page: React.FC<{t: number; de: number; children: ReactNode}> = ({t, de, children}) => {
  const p = ease.outQuint(prog(t, de, de + 0.55));
  return <AbsoluteFill style={{transform: `translateY(${(1 - p) * 1950}px) rotate(${(1 - p) * 8}deg)`, transformOrigin: '0% 100%', boxShadow: '0 -30px 60px rgba(70,45,15,0.35)'}}>{children}</AbsoluteFill>;
};

export const JPDec4: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP4.bande);

  const pages: ReactNode[] = [];
  if (t < T.carte + 0.6) pages.push(<Collage key="c" t={t} />);
  if (t >= T.carte && t < T.route + 0.6)
    pages.push(
      <Page key="m" t={t} de={T.carte}>
        <Carte t={t} />
      </Page>,
    );
  if (t >= T.route && t < T.fin + 0.6)
    pages.push(
      <Page key="r" t={t} de={T.route}>
        <PageRoute t={t} />
      </Page>,
    );
  if (t >= T.fin)
    pages.push(
      <Page key="f" t={t} de={T.fin}>
        <Final t={t} />
      </Page>,
    );

  return (
    <AbsoluteFill style={{background: C.sable}}>
      {pages}

      <Phrase t={t} debuts={T.hookLignes} a={T.date} lignes={X.hook} taille={104} y={240} surligne={2} />
      <Phrase t={t} debuts={[T.date, 3.68]} a={T.personne} lignes={X.date} taille={120} y={250} surligne={1} />
      <Phrase t={t} debuts={[T.personne, 8.3]} a={T.carte} lignes={X.personne} taille={120} y={250} surligne={1} />
      <Phrase t={t} debuts={T.annee} a={T.route} lignes={X.annee} taille={96} y={250} surligne={1} />
      <Phrase t={t} debuts={[14.93]} a={T.etiquette} lignes={[X.troisJours]} taille={150} y={250} surligne={0} />
      <Phrase t={t} debuts={[T.reste, 24.6, 25.1]} a={T.reservez} lignes={X.reste} taille={96} y={1220} surligne={2} />

      {/* petit logo JP (autocollant sombre), coin haut droit, jusqu'à la page finale */}
      {t < T.fin && (
        <div style={{position: 'absolute', top: 150, right: 56, opacity: DEC.logoPetit.opacite, background: '#0B0807', borderRadius: 14, padding: '8px 12px'}}>
          <Img src={staticFile('logo.png')} style={{width: DEC.logoPetit.largeur, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
