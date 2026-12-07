// JP #2 « Who's waiting for them? » — série J2 Atterrissage (nuit, pluie, sol mouillé), en anglais.
// Fiche : decembre/fiches/2.md. Repères et textes : JP2 dans ./config. Bande-son : decembre/scripts/sons.py 2.
import {AbsoluteFill, Audio, OffthreadVideo, useCurrentFrame} from 'remotion';
import type {CSSProperties} from 'react';
import {fichierOuNull} from '../lib/assets';
import {DEC, fcfa, JP2, POLICES_DEC as P, PRIX_DEC} from './config';
import {
  BalayageVoiture,
  Bokeh,
  clamp,
  ease,
  Finition,
  Flaques,
  flashCoupe,
  hasard,
  LogoDec,
  mix,
  plein,
  Pluie,
  prog,
  SurTitre,
  TitreJ2,
  VoitureJP,
  zoomEntree,
} from './commun';

const X = JP2.textes;
const [C1, C2, C3, C4, C5, C6, C7, C8] = JP2.coupes;
const W = DEC.largeur;
const H = DEC.hauteur;
const AMBRE = '#FFC94A';

/** Bloc de texte centré horizontalement, posé à la hauteur `y` (centre). */
const Centre: React.FC<{y: number; children: React.ReactNode; style?: CSSProperties}> = ({y, children, style}) => (
  <div style={{position: 'absolute', left: DEC.marge.cote, right: DEC.marge.cote, top: y, transform: 'translateY(-50%)', display: 'flex', justifyContent: 'center', ...style}}>
    {children}
  </div>
);

// ── Tableau des arrivées (lettres à palettes) ──
const CARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:';
const Palettes: React.FC<{txt: string; t: number; resolu: number; taille: number; couleur?: string; graine: number}> = ({txt, t, resolu, taille, couleur = AMBRE, graine}) => (
  <div style={{display: 'flex', gap: taille * 0.08}}>
    {txt.split('').map((c, i) => {
      const fixe = t >= resolu + i * 0.035 || c === ' ';
      const k = Math.floor(t * 20) + i * 7 + graine;
      const affiche = fixe ? c : CARS[Math.floor(hasard(k) * CARS.length)];
      return (
        <div
          key={i}
          style={{
            position: 'relative',
            width: taille * 0.66,
            height: taille * 1.18,
            background: c === ' ' ? 'transparent' : 'linear-gradient(#1b1e24 0 49%, #0c0e12 51% 100%)',
            borderRadius: 5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: P.etroite,
            fontWeight: 700,
            fontSize: taille,
            color: couleur,
            textShadow: couleur === DEC.vert ? `0 0 18px ${DEC.vert}` : 'none',
          }}
        >
          {affiche}
          {c === ' ' ? null : <div style={{position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: 'rgba(0,0,0,0.85)'}} />}
        </div>
      );
    })}
  </div>
);

const LigneTableau: React.FC<{l: readonly string[]; t: number; resolu: number; graine: number; cle?: boolean; statutVert?: boolean; clignote?: number}> = ({
  l,
  t,
  resolu,
  graine,
  cle,
  statutVert,
  clignote = 1,
}) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 26,
      padding: '14px 30px',
      background: cle ? 'rgba(255,201,74,0.10)' : 'transparent',
      borderTop: '2px solid rgba(255,255,255,0.06)',
    }}
  >
    <div style={{width: 470}}>
      <Palettes txt={l[0].padEnd(11).slice(0, 11)} t={t} resolu={resolu} taille={40} graine={graine} />
    </div>
    <Palettes txt={l[1]} t={t} resolu={resolu + 0.2} taille={40} graine={graine + 3} />
    <div style={{opacity: statutVert ? clignote : 1}}>
      <Palettes txt={l[3].padEnd(7).slice(0, 7)} t={t} resolu={resolu + 0.35} taille={40} couleur={statutVert ? DEC.vert : AMBRE} graine={graine + 5} />
    </div>
  </div>
);

const Tableau: React.FC<{t: number; defile: number; vert: boolean; clignote: number}> = ({t, defile, vert, clignote}) => {
  const {lignes, ligneCle, titre} = JP2.tableau;
  const toutes = [...lignes.slice(0, 4), ligneCle, ...lignes.slice(4)];
  return (
    <div style={{width: 1060, background: '#06070a', borderRadius: 14, padding: '20px 0', boxShadow: '0 30px 80px rgba(0,0,0,0.6)', transform: `translateY(${defile}px)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '0 30px 16px'}}>
        <svg width="54" height="54" viewBox="0 0 24 24">
          <path d="M2 16l20-5-1-2-7 1-5-7H7l3 7-5 1-2-2H1l1 5z" fill={AMBRE} />
        </svg>
        <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: 54, letterSpacing: 12, color: DEC.blanc}}>{titre}</div>
      </div>
      {toutes.map((l, i) => (
        <LigneTableau key={i} l={l} t={t} resolu={l === ligneCle ? 0.15 : -1} graine={i * 13} cle={l === ligneCle} statutVert={l === ligneCle && vert} clignote={clignote} />
      ))}
    </div>
  );
};

// ── Façade du terminal la nuit (plans 2 et 3), reflétée sur le sol mouillé ──
const Facade: React.FC<{t: number; porte: number}> = ({t, porte}) => {
  const haut = (
    <div style={{position: 'absolute', left: 0, top: 0, width: W, height: 1100}}>
      <div style={{...plein, background: 'linear-gradient(#03050b 0%, #0a1430 55%, #13224a 100%)'}} />
      {/* Baies vitrées éclairées */}
      {Array.from({length: 7}, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: 40 + i * 145,
            top: 560,
            width: 120,
            height: 400,
            background: i === 3 ? 'linear-gradient(#e9f3ff, #9cc4ff)' : `linear-gradient(rgba(255,214,150,${0.22 + 0.15 * hasard(i)}), rgba(120,150,220,0.12))`,
            boxShadow: i === 3 ? `0 0 ${80 + porte * 120}px rgba(180,215,255,${0.6 + porte * 0.4})` : 'none',
            opacity: i === 3 ? 0.85 + porte * 0.15 : 1,
          }}
        />
      ))}
      {/* Bandeau néon */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, height: 14, background: '#dff0ff', boxShadow: '0 0 40px #9cc7ff, 0 0 90px #4d7fff'}} />
      <div style={{position: 'absolute', left: 80, top: 440, width: 180, height: 10, background: DEC.rougeNeon, boxShadow: `0 0 30px ${DEC.rougeNeon}`}} />
      <div style={{position: 'absolute', right: 70, top: 440, width: 120, height: 10, background: AMBRE, boxShadow: `0 0 30px ${AMBRE}`, opacity: 0.8 + 0.2 * Math.sin(t * 9)}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 960, height: 140, background: 'linear-gradient(#0d1530, #070a14)'}} />
    </div>
  );
  return (
    <div style={{...plein, background: '#05070d'}}>
      {haut}
      {/* Reflet sur le sol mouillé : façade retournée, floue, ondulée */}
      <div style={{position: 'absolute', left: 0, top: 1100, width: W, height: 1100, transform: `scaleY(-1) skewX(${Math.sin(t * 1.3) * 0.6}deg)`, transformOrigin: 'center', opacity: 0.42, filter: 'blur(9px) saturate(1.2)'}}>
        {haut}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1100, bottom: 0, background: 'linear-gradient(rgba(5,7,13,0.15), rgba(5,7,13,0.85))'}} />
      {Array.from({length: 9}, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: -100 + ((i * 260 + t * 60) % 1300),
            top: 1150 + i * 70,
            width: 300 + 120 * hasard(i),
            height: 2,
            background: 'rgba(200,225,255,0.18)',
            filter: 'blur(1px)',
          }}
        />
      ))}
    </div>
  );
};

// ── Plan 1 : tableau des arrivées + « 11:40 PM. » ──
const Plan1: React.FC<{t: number}> = ({t}) => {
  const d = ease.outQuint(prog(t, 0, 1.1));
  const defile = mix(-760, 0, d) + 420;
  const flou = (1 - prog(t, 0, 0.75)) * 10;
  const p = ease.outQuint(prog(t, 0, 0.22));
  return (
    <AbsoluteFill style={{background: '#020305'}}>
      <div style={{...plein, display: 'flex', justifyContent: 'center', perspective: 1400, transform: `scale(${mix(1.12, 1.2, t / 1.6)})`}}>
        <div style={{transform: 'rotateX(14deg) rotateZ(-3deg)', filter: `blur(${flou}px) brightness(0.8)`, marginTop: -40}}>
          <Tableau t={t} defile={defile} vert={false} clignote={1} />
        </div>
      </div>
      <div style={{...plein, background: 'linear-gradient(transparent 38%, rgba(0,0,0,0.78) 58%, rgba(0,0,0,0.78) 74%, transparent 92%)'}} />
      <Centre y={1180}>
        <div style={{transform: `scale(${mix(1.1, 1, p)})`}}>
          <TitreJ2 lignes={[X.heure.txt]} dt={t + 0.6} taille={230} souligne={0} />
        </div>
      </Centre>
    </AbsoluteFill>
  );
};

// ── Plans 2-3 : sol mouillé, « YOUR FAMILY LANDS. » puis « WHO'S WAITING FOR THEM? » et plongée vers la porte ──
const Plan23: React.FC<{t: number}> = ({t}) => {
  const vert = t >= JP2.tableau.vertA;
  const clignote = vert ? (Math.floor((t - JP2.tableau.vertA) * 6) % 2 === 0 ? 1 : 0.25) : 1;
  const relance = ease.out(prog(t, JP2.tableau.vertA, JP2.tableau.vertA + 0.25)) * (1 - prog(t, JP2.tableau.vertA + 0.25, 0.9 + JP2.tableau.vertA));
  // Plongée : lente, puis accélère vers la porte (centre de la baie éclairée).
  const plonge = t < C2 ? 0 : 0.12 * ease.out(prog(t, C2, 4.7)) + 1.9 * ease.in(prog(t, 4.6, C3));
  const zoom = mix(1, 1.06, prog(t, C1, C2)) + plonge + relance * 0.05;
  const famille = t < C2;
  return (
    <AbsoluteFill>
      <div style={{...plein, transform: `scale(${zoom})`, transformOrigin: '50% 760px'}}>
        <Facade t={t} porte={prog(t, 4.6, C3)} />
        {/* Panneau des arrivées accroché à la façade : la ligne LANDED passe au vert et clignote */}
        <div style={{position: 'absolute', left: 50, top: 200, transform: `scale(${0.92 + relance * 0.06})`, transformOrigin: '50% 50%'}}>
          <div style={{background: '#06070a', borderRadius: 10, boxShadow: `0 0 60px rgba(0,0,0,0.6)${vert ? `, 0 0 ${40 * clignote}px rgba(43,227,122,0.5)` : ''}`}}>
            <LigneTableau l={JP2.tableau.ligneCle} t={t} resolu={-1} graine={1} cle statutVert={vert} clignote={clignote} />
          </div>
        </div>
      </div>
      <Flaques t={t} y0={1150} y1={1900} />
      <Pluie t={t} force={0.8} />
      {famille ? (
        <Centre y={1240}>
          <TitreJ2 lignes={X.famille.lignes} dt={t - X.famille.t} taille={190} souligne={null} accent={null} sortie={prog(t, C2 - 0.12, C2)} />
        </Centre>
      ) : (
        <Centre y={1230}>
          <TitreJ2 lignes={X.attente.lignes} dt={t - X.attente.t} taille={180} souligne={X.attente.souligne} sortie={prog(t, 4.85, 5.2)} />
        </Centre>
      )}
    </AbsoluteFill>
  );
};

// ── Plan 4 : la porte vitrée s'ouvre, lumière froide, silhouettes avec valises ──
const Silhouette: React.FC<{p: number; x: number; graine: number; valiseAGauche?: boolean}> = ({p, x, graine, valiseAGauche}) => {
  const s = mix(0.45, 1.25, p);
  const pas = Math.sin(p * 30 + graine) * 6;
  return (
    <div style={{position: 'absolute', left: x, top: 820, transform: `translate(-50%, 0) scale(${s})`, transformOrigin: '50% 0', filter: `blur(${mix(6, 2.5, p)}px)`, opacity: clamp(p * 3)}}>
      <svg width="260" height="640" viewBox="0 0 260 640" style={{overflow: 'visible'}}>
        <g fill="#0b0f18" transform={`translate(0 ${pas})`}>
          <circle cx="130" cy="70" r="44" />
          <path d="M70 140 Q130 110 190 140 L205 380 L55 380 Z" />
          <rect x="72" y="370" width="46" height="250" rx="20" transform={`rotate(${pas * 0.8} 95 370)`} />
          <rect x="142" y="370" width="46" height="250" rx="20" transform={`rotate(${-pas * 0.8} 165 370)`} />
        </g>
        <g fill="#111827" transform={valiseAGauche ? 'translate(-120 0)' : 'translate(0 0)'}>
          <rect x="210" y="330" width="120" height="190" rx="18" />
          <rect x="255" y="250" width="12" height="84" rx="6" />
          <circle cx="230" cy="530" r="10" />
          <circle cx="310" cy="530" r="10" />
        </g>
      </svg>
    </div>
  );
};

const Plan4: React.FC<{t: number}> = ({t}) => {
  const dt = t - C3;
  const ouvre = ease.inOut(prog(dt, 0, 0.9));
  const zoom = zoomEntree(dt) * mix(1, 1.08, prog(dt, 0, C4 - C3));
  const mots = X.porte;
  const iMot = mots.reduce((acc, m, i) => (t >= m.t ? i : acc), 0);
  return (
    <AbsoluteFill style={{background: '#04060c'}}>
      <div style={{...plein, transform: `scale(${zoom})`}}>
        {/* Lumière froide derrière la porte */}
        <div style={{position: 'absolute', left: 120, right: 120, top: 260, height: 1240, background: 'radial-gradient(ellipse at 50% 45%, #f4f9ff 0%, #b9d6ff 35%, #3b5d9e 75%, #0b1430 100%)'}} />
        {/* Rayons */}
        {Array.from({length: 6}, (_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 540 - 30,
              top: 300,
              width: 60,
              height: 1500,
              background: 'linear-gradient(rgba(220,235,255,0.35), transparent 80%)',
              transform: `rotate(${(i - 2.5) * 11 + Math.sin(t + i) * 1.5}deg)`,
              transformOrigin: '50% 0',
              filter: 'blur(18px)',
              opacity: ouvre,
            }}
          />
        ))}
        {/* Silhouettes qui sortent de la lumière */}
        <Silhouette p={prog(dt, 0.5, 4.2)} x={430} graine={1} />
        <Silhouette p={prog(dt, 1.1, 4.6)} x={690} graine={2.4} valiseAGauche />
        <Silhouette p={prog(dt, 1.9, 5.2)} x={560} graine={4.1} />
        {/* Deux panneaux vitrés qui coulissent */}
        {[-1, 1].map((cote) => (
          <div
            key={cote}
            style={{
              position: 'absolute',
              top: 260,
              height: 1240,
              width: 420,
              left: cote < 0 ? 120 - ouvre * 400 : 540 + ouvre * 400,
              background: 'linear-gradient(115deg, rgba(190,215,255,0.32), rgba(80,110,170,0.18) 40%, rgba(255,255,255,0.28) 55%, rgba(60,90,150,0.2))',
              border: '6px solid #1d2638',
              boxShadow: 'inset 0 0 40px rgba(255,255,255,0.15)',
              backdropFilter: 'blur(6px)',
            }}
          />
        ))}
        {/* Encadrement */}
        <div style={{position: 'absolute', left: 90, right: 90, top: 230, height: 40, background: '#111827'}} />
        <div style={{position: 'absolute', left: 0, width: 120, top: 0, bottom: 0, background: '#070a12'}} />
        <div style={{position: 'absolute', right: 0, width: 120, top: 0, bottom: 0, background: '#070a12'}} />
        <div style={{position: 'absolute', left: 0, right: 0, top: 1500, bottom: 0, background: 'linear-gradient(rgba(185,214,255,0.35), #04060c 70%)'}} />
      </div>
      <Pluie t={t} force={0.35} graine={7} />
      <div style={{...plein, background: 'linear-gradient(transparent 58%, rgba(0,0,0,0.7) 72%, rgba(0,0,0,0.7) 84%, transparent)'}} />
      <Centre y={1330}>
        <TitreJ2 key={iMot} lignes={[mots[iMot].txt]} dt={t - mots[iMot].t} taille={mots[iMot].txt.length > 12 ? 150 : 175} souligne={iMot === 2 ? 0 : null} />
      </Centre>
    </AbsoluteFill>
  );
};

// ── Plan 5 : la voiture JP arrive sous la pluie, phares, balayage de lumière ──
const LARGEUR_VOITURE = 1180;
const Plan5: React.FC<{t: number}> = ({t}) => {
  const dt = t - C4;
  const veo = fichierOuNull(JP2.veo);
  const arrivee = ease.outQuint(prog(dt, 0, 1.5));
  const x = mix(1150, -90, arrivee);
  const tangage = Math.sin(prog(dt, 1.1, 2.2) * Math.PI * 2) * 6 * (1 - prog(dt, 1.1, 2.2));
  const phares = dt < 0.25 ? 0 : dt < 0.4 ? (Math.floor(dt * 40) % 2 ? 1 : 0.2) : 1;
  const hv = (LARGEUR_VOITURE * 378) / 786;
  // Position du phare dans l'image de la voiture (≈ 28 % ; 48 %)
  const fx = LARGEUR_VOITURE * 0.29;
  const fy = hv * 0.48;
  return (
    <AbsoluteFill style={{background: '#030409'}}>
      {veo ? (
        <OffthreadVideo src={veo} muted style={{...plein, width: W, height: H, objectFit: 'cover'}} />
      ) : (
        <div style={{...plein, transform: `scale(${zoomEntree(dt) * mix(1.04, 1, prog(dt, 0, 3))})`}}>
          <div style={{...plein, background: 'linear-gradient(#020309 0%, #0b1022 45%, #10172c 62%, #05070d 100%)'}} />
          <Bokeh t={t} n={18} y0={250} y1={850} />
          {/* Trottoir et bordure */}
          <div style={{position: 'absolute', left: 0, right: 0, top: 1130, height: 18, background: 'linear-gradient(90deg, #3a3f4c, #6b7282, #3a3f4c)', opacity: 0.6}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1148, bottom: 0, background: 'linear-gradient(#0b0f1c, #04050a)'}} />
          {/* Reflets rouges et chauds sur l'asphalte */}
          <div style={{position: 'absolute', left: 140, top: 1160, width: 90, height: 600, background: 'linear-gradient(rgba(255,45,31,0.45), transparent)', filter: 'blur(16px)'}} />
          <div style={{position: 'absolute', left: 800, top: 1160, width: 120, height: 650, background: 'linear-gradient(rgba(255,190,110,0.4), transparent)', filter: 'blur(18px)'}} />
          <Flaques t={t} y0={1170} y1={1900} graine={11} />
          {/* Faisceau des phares au sol */}
          <div
            style={{
              position: 'absolute',
              left: x + fx - 900,
              top: 640 + fy - 40,
              width: 900,
              height: 520,
              background: 'radial-gradient(ellipse at 100% 20%, rgba(255,246,220,0.55), transparent 65%)',
              opacity: phares,
              filter: 'blur(10px)',
            }}
          />
          <VoitureJP largeur={LARGEUR_VOITURE} style={{left: x, top: 640, transform: `translateY(${tangage}px)`}}>
            <BalayageVoiture largeur={LARGEUR_VOITURE} p={prog(dt, 1.35, 2.25)} />
            {/* Halo du phare + éclat horizontal */}
            <div style={{position: 'absolute', left: fx - 90, top: fy - 90, width: 180, height: 180, borderRadius: '50%', background: 'radial-gradient(circle, #ffffff 0%, rgba(255,240,210,0.8) 25%, transparent 70%)', opacity: phares, mixBlendMode: 'screen'}} />
            <div style={{position: 'absolute', left: fx - 420, top: fy - 4, width: 840, height: 8, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.9), transparent)', opacity: phares * 0.8, filter: 'blur(2px)'}} />
          </VoitureJP>
        </div>
      )}
      <Pluie t={t} force={1} graine={2} />
      <div style={{position: 'absolute', left: DEC.marge.cote + 20, top: 330}}>
        {t >= X.decembre.t ? <SurTitre txt={X.decembre.txt} dt={t - X.decembre.t} taille={54} /> : null}
      </div>
      <div style={{...plein, background: 'linear-gradient(transparent 62%, rgba(0,0,0,0.6) 72%, rgba(0,0,0,0.6) 86%, transparent)'}} />
      {t >= X.deja.t ? (
        <Centre y={1430}>
          <TitreJ2 lignes={X.deja.lignes} dt={t - X.deja.t} taille={175} souligne={-1} />
        </Centre>
      ) : null}
    </AbsoluteFill>
  );
};

// ── Plan 6 : la pancarte « WELCOME HOME · FAMILLE NDJOCK » ──
const Plan6: React.FC<{t: number}> = ({t}) => {
  const dt = t - C5;
  const balance = Math.sin(dt * 2.2) * 1.6;
  const reflet = prog(dt, 0.3, 1.6);
  const mots = X.ponctuel;
  const iMot = t >= mots[1].t ? 1 : 0;
  return (
    <AbsoluteFill style={{background: '#04050b'}}>
      <div style={{...plein, transform: `scale(${zoomEntree(dt) * mix(1, 1.07, prog(dt, 0, C6 - C5))})`}}>
        <Bokeh t={t} n={20} graine={21} flou={26} />
        <div style={{...plein, background: 'radial-gradient(ellipse at 50% 40%, rgba(40,60,110,0.35), transparent 70%)'}} />
        {/* Bras en costume sombre */}
        <div style={{position: 'absolute', left: -60, top: 990, width: 360, height: 900, background: 'linear-gradient(100deg, #0d1018, #1a1f2b)', borderRadius: 120, transform: 'rotate(18deg)'}} />
        <div style={{position: 'absolute', right: -60, top: 990, width: 360, height: 900, background: 'linear-gradient(260deg, #0d1018, #1a1f2b)', borderRadius: 120, transform: 'rotate(-18deg)'}} />
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 470,
            width: 860,
            height: 600,
            background: '#f7f5f0',
            borderRadius: 14,
            transform: `rotate(${-3 + balance}deg)`,
            boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 26,
            overflow: 'hidden',
          }}
        >
          <div style={{fontFamily: P.condensee, fontSize: 132, color: '#111', lineHeight: 1, whiteSpace: 'nowrap'}}>{X.pancarte.lignes[0]}</div>
          <div style={{width: 520, height: 8, background: DEC.rouge}} />
          <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: 82, letterSpacing: 6, color: DEC.rouge}}>{X.pancarte.lignes[1]}</div>
          {/* Reflet rouge qui glisse sur la pancarte */}
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(110deg, transparent ${mix(-30, 110, reflet) - 18}%, rgba(255,45,31,0.28) ${mix(-30, 110, reflet)}%, transparent ${mix(-30, 110, reflet) + 14}%)`}} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(transparent 60%, rgba(0,0,0,0.12))'}} />
        </div>
        {/* Mains */}
        <div style={{position: 'absolute', left: 160, top: 1010, width: 130, height: 110, borderRadius: 60, background: '#5a3a28', transform: `rotate(${balance}deg)`}} />
        <div style={{position: 'absolute', left: 790, top: 1000, width: 130, height: 110, borderRadius: 60, background: '#5a3a28', transform: `rotate(${balance}deg)`}} />
      </div>
      <Pluie t={t} force={0.7} graine={5} />
      <div style={{...plein, background: 'linear-gradient(transparent 62%, rgba(0,0,0,0.75) 72%, rgba(0,0,0,0.75) 86%, transparent)'}} />
      <Centre y={1400}>
        <TitreJ2 key={iMot} lignes={[mots[iMot].txt]} dt={t - mots[iMot].t} taille={165} souligne={iMot === 0 ? 0 : null} />
      </Centre>
    </AbsoluteFill>
  );
};

// ── Plan 7 : trois plans serrés (clim, coffre, portière) ──
const Clim: React.FC<{dt: number}> = ({dt}) => (
  <div style={{...plein, background: 'radial-gradient(ellipse at 50% 40%, #1b2335, #07090f 75%)', transform: `scale(${zoomEntree(dt, 0.1) * mix(1, 1.06, dt / 1.2)})`}}>
    {/* Grille d'aération */}
    <div style={{position: 'absolute', left: 190, top: 520, width: 700, height: 380, borderRadius: 60, background: 'linear-gradient(#232b3d, #10141f)', boxShadow: 'inset 0 0 0 10px #2d3549, 0 30px 80px rgba(0,0,0,0.6)', overflow: 'hidden'}}>
      {Array.from({length: 7}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 30, right: 30, top: 34 + i * 48, height: 18, borderRadius: 9, background: 'linear-gradient(#4a5368, #1a1f2c)', transform: `perspective(400px) rotateX(${-25 + 6 * Math.sin(dt * 3 + i)}deg)`}} />
      ))}
    </div>
    {/* Air froid */}
    <svg width={W} height={H} style={plein}>
      {Array.from({length: 9}, (_, i) => {
        const y = 560 + i * 38;
        const d = `M 300 ${y} C 500 ${y + 40 * Math.sin(dt * 4 + i)}, 700 ${y - 40 * Math.sin(dt * 3 + i)}, 1100 ${y + 60 + i * 30}`;
        return <path key={i} d={d} fill="none" stroke="#bfe3ff" strokeOpacity={0.35} strokeWidth={4} strokeDasharray="60 90" strokeDashoffset={-dt * 900 - i * 40} />;
      })}
    </svg>
    {/* Afficheur */}
    <div style={{position: 'absolute', left: 390, top: 980, width: 300, height: 120, borderRadius: 18, background: '#05070b', border: '3px solid #2d3549', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18}}>
      <svg width="54" height="54" viewBox="0 0 24 24" stroke="#8fd3ff" strokeWidth="2" strokeLinecap="round">
        <path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19" />
      </svg>
      <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: 66, color: '#8fd3ff', textShadow: '0 0 16px #4fb4ff'}}>{`${Math.round(mix(26, 19, ease.out(prog(dt, 0.1, 1))))}°C`}</div>
    </div>
  </div>
);

const Coffre: React.FC<{dt: number}> = ({dt}) => {
  const ouvre = ease.out(prog(dt, 0, 0.35));
  const valise = ease.inOut(prog(dt, 0.15, 0.7));
  return (
    <div style={{...plein, background: 'radial-gradient(ellipse at 50% 55%, #141a2a, #05060a 75%)', transform: `scale(${zoomEntree(dt, 0.1)})`}}>
      {/* Arrière de la voiture */}
      <div style={{position: 'absolute', left: 90, top: 700, width: 900, height: 560, borderRadius: '60px 60px 30px 30px', background: 'linear-gradient(#1b2a4f, #0d1630)', boxShadow: '0 40px 90px rgba(0,0,0,0.7)'}} />
      {/* Intérieur éclairé du coffre */}
      <div style={{position: 'absolute', left: 170, top: 760, width: 740, height: 380, borderRadius: 26, background: 'linear-gradient(#3c3a36, #1c1b19)', boxShadow: 'inset 0 30px 60px rgba(255,236,200,0.25)'}} />
      {/* Valise qui entre */}
      <div style={{position: 'absolute', left: 380, top: mix(1500, 820, valise), width: 320, height: 300, borderRadius: 30, background: 'linear-gradient(135deg, #8c2a20, #4a120d)', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', transform: `rotate(${mix(-14, 0, valise)}deg)`}}>
        <div style={{position: 'absolute', left: 120, top: -46, width: 80, height: 54, border: '12px solid #2a2a2a', borderBottom: 'none', borderRadius: '20px 20px 0 0'}} />
        {[80, 160, 240].map((x) => (
          <div key={x} style={{position: 'absolute', left: x - 4, top: 20, bottom: 20, width: 8, background: 'rgba(0,0,0,0.25)', borderRadius: 4}} />
        ))}
      </div>
      {/* Hayon qui se lève */}
      <div style={{position: 'absolute', left: 120, top: 380, width: 840, height: 400, transformOrigin: '50% 100%', transform: `perspective(1200px) rotateX(${mix(-2, 68, ouvre)}deg)`, borderRadius: '50px 50px 10px 10px', background: 'linear-gradient(#22345f, #101c3a)', border: '4px solid #2c3f6e'}}>
        <div style={{position: 'absolute', left: 30, top: 300, width: 160, height: 46, borderRadius: 12, background: DEC.rougeNeon, boxShadow: `0 0 40px ${DEC.rougeNeon}`}} />
        <div style={{position: 'absolute', right: 30, top: 300, width: 160, height: 46, borderRadius: 12, background: DEC.rougeNeon, boxShadow: `0 0 40px ${DEC.rougeNeon}`}} />
      </div>
    </div>
  );
};

const Portiere: React.FC<{dt: number}> = ({dt}) => {
  const ferme = ease.in(prog(dt, 0, 0.18));
  const choc = dt > 0.18 ? Math.exp(-(dt - 0.18) * 14) * Math.sin((dt - 0.18) * 60) * 14 : 0;
  const route = prog(dt, 0.45, 1.7);
  return (
    <div style={{...plein, background: '#04050a', transform: `translate(${choc}px, ${choc * 0.5}px)`}}>
      {/* Route qui défile (après la fermeture) */}
      <div style={{...plein, opacity: clamp(route * 3)}}>
        <div style={{...plein, background: 'linear-gradient(#05060c 0%, #0c1224 40%, #06070c 100%)'}} />
        <svg width={W} height={H} style={plein}>
          {Array.from({length: 10}, (_, i) => {
            const k = ((i / 10 + dt * 1.6) % 1) ** 2;
            const y = mix(820, 1950, k);
            const l = mix(8, 220, k);
            return <rect key={i} x={540 - mix(3, 26, k) / 2} y={y} width={mix(3, 26, k)} height={l} fill="#f2f2f2" opacity={0.85} />;
          })}
          {Array.from({length: 14}, (_, i) => {
            const k = ((i / 14 + dt * 0.9) % 1) ** 1.6;
            const cote = i % 2 ? 1 : -1;
            return <circle key={`f${i}`} cx={540 + cote * mix(60, 900, k)} cy={mix(800, 1400, k)} r={mix(3, 26, k)} fill={i % 3 ? AMBRE : DEC.rougeNeon} opacity={0.75} />;
          })}
        </svg>
        <div style={{position: 'absolute', left: 0, right: 0, top: 790, height: 60, background: 'radial-gradient(ellipse at 50% 50%, rgba(255,200,140,0.5), transparent 70%)', filter: 'blur(10px)'}} />
      </div>
      {/* Portière qui se ferme */}
      <div style={{position: 'absolute', top: 0, bottom: 0, width: W * 1.1, left: mix(W, -40, ferme), background: 'linear-gradient(90deg, #0e1834, #1c2c58 30%, #0e1834)', borderLeft: '10px solid #2b3d70', opacity: 1 - clamp((dt - 0.4) * 4)}}>
        <div style={{position: 'absolute', left: 120, top: 860, width: 220, height: 36, borderRadius: 18, background: 'linear-gradient(#c9ced8, #6d7380)'}} />
      </div>
    </div>
  );
};

const Plan7: React.FC<{t: number}> = ({t}) => {
  const [a, b, c] = X.serres;
  const i = t >= c.t ? 2 : t >= b.t ? 1 : 0;
  const m = X.serres[i];
  return (
    <AbsoluteFill>
      {i === 0 ? <Clim dt={t - a.t} /> : i === 1 ? <Coffre dt={t - b.t} /> : <Portiere dt={t - c.t} />}
      <div style={{...plein, background: 'linear-gradient(transparent 60%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.7) 86%, transparent)'}} />
      <Centre y={1420}>
        <TitreJ2 key={i} lignes={[m.txt]} dt={t - m.t - (i === 2 ? 0.2 : 0)} taille={i === 2 ? 170 : 200} souligne={i === 2 ? 0 : null} />
      </Centre>
    </AbsoluteFill>
  );
};

// ── Plan 8 : bloc offre, prix qui comptent ──
const Plan8: React.FC<{t: number}> = ({t}) => {
  const dt = t - C7;
  const o = X.offre;
  const eco = mix(0, PRIX_DEC.aeroportEco, ease.out(prog(t, o.eco.compte[0], o.eco.compte[1])));
  const conf = mix(0, PRIX_DEC.aeroportConfort, ease.out(prog(t, o.confort.compte[0], o.confort.compte[1])));
  const carte = ease.outQuint(prog(dt, 0, 0.45));
  const brille = prog(dt, 0.05, 0.75);
  const pConf = ease.outQuint(prog(t, o.confort.t - 0.1, o.confort.t + 0.3));
  return (
    <AbsoluteFill style={{background: '#030409'}}>
      <div style={{...plein, opacity: 0.55, transform: `scale(${mix(1.1, 1.18, prog(dt, 0, 4))})`}}>
        <Bokeh t={t} n={22} graine={31} flou={30} />
        <VoitureJP largeur={1300} reflet={0.2} style={{left: 160, top: 1180, filter: 'blur(3px) brightness(0.55)'}} />
      </div>
      <Pluie t={t} force={0.45} graine={13} />
      <div
        style={{
          position: 'absolute',
          left: 90,
          right: 90,
          top: 420,
          height: 900,
          borderRadius: 40,
          background: 'linear-gradient(160deg, rgba(255,255,255,0.12), rgba(255,255,255,0.03))',
          border: '2px solid rgba(255,255,255,0.18)',
          backdropFilter: 'blur(18px)',
          boxShadow: '0 40px 120px rgba(0,0,0,0.6)',
          transform: `translateY(${(1 - carte) * 120}px) scale(${mix(0.92, 1, carte)})`,
          opacity: carte,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: 70,
        }}
      >
        <div style={{position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${mix(-20, 120, brille) - 12}%, rgba(255,255,255,0.22) ${mix(-20, 120, brille)}%, transparent ${mix(-20, 120, brille) + 10}%)`}} />
        <SurTitre txt={o.titre} dt={dt} taille={60} />
        <div style={{fontFamily: P.etroite, fontWeight: 500, fontSize: 54, letterSpacing: 10, color: 'rgba(255,255,255,0.7)', marginTop: 60}}>{o.depuis}</div>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20, marginTop: 4}}>
          <div style={{fontFamily: P.condensee, fontSize: 230, color: DEC.blanc, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{fcfa(eco)}</div>
          <div style={{fontFamily: P.condensee, fontSize: 90, color: DEC.rougeNeon}}>FCFA</div>
        </div>
        <div style={{width: 640, height: 2, background: 'rgba(255,255,255,0.2)', margin: '50px 0 40px', opacity: pConf}} />
        <div style={{display: 'flex', alignItems: 'baseline', gap: 26, opacity: clamp(pConf * 1.5), transform: `translateY(${(1 - pConf) * 40}px)`}}>
          <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: 62, letterSpacing: 8, color: 'rgba(255,255,255,0.85)'}}>{o.confort.label}</div>
          <div style={{fontFamily: P.condensee, fontSize: 140, color: DEC.blanc, lineHeight: 1}}>{fcfa(conf)}</div>
          <div style={{fontFamily: P.condensee, fontSize: 60, color: DEC.rougeNeon}}>FCFA</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Plan 9 : fin WhatsApp ──
const Plan9: React.FC<{t: number}> = ({t}) => {
  const f = X.fin;
  const dt = t - C8;
  const pil = ease.back(prog(dt, 0, 0.35), 2);
  const pNum = ease.outQuint(prog(t, f.groupesA[0] - 0.3, f.groupesA[0] + 0.15));
  const pLogo = ease.outQuint(prog(t, f.logoA, f.logoA + 0.45));
  const actif = f.groupesA.reduce((acc, a, i) => (t >= a - 0.05 ? i : acc), -1);
  const groupes = DEC.contact.groupes;
  return (
    <AbsoluteFill style={{background: DEC.noir}}>
      <div style={{...plein, background: 'radial-gradient(ellipse 70% 40% at 50% 46%, rgba(225,6,0,0.16), transparent 70%)'}} />
      <Bokeh t={t} n={12} graine={41} flou={34} y0={1300} y1={1900} />
      <Pluie t={t} force={0.3} graine={17} />
      <div style={{position: 'absolute', left: DEC.marge.cote, right: DEC.marge.cote, top: 430, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <div style={{transform: `scale(${pil})`, background: DEC.rouge, borderRadius: 999, padding: '18px 70px', boxShadow: `0 0 60px rgba(255,45,31,0.55)`}}>
          <div style={{fontFamily: P.condensee, fontSize: 130, color: DEC.blanc, lineHeight: 1.05}}>{f.pilule}</div>
        </div>
        <div style={{marginTop: 36, opacity: ease.out(prog(dt, 0.25, 0.6))}}>
          <SurTitre txt={f.sur} dt={dt - 0.25} taille={58} />
        </div>
        <div style={{marginTop: 120, opacity: pNum, transform: `translateY(${(1 - pNum) * 60}px)`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: 70, letterSpacing: 8, color: 'rgba(255,255,255,0.75)'}}>{DEC.contact.indicatif}</div>
          <div style={{display: 'flex', gap: 26, fontFamily: P.condensee, fontSize: 196, lineHeight: 1.05, whiteSpace: 'nowrap'}}>
            {[groupes[0], groupes[1] + groupes[2][0], groupes[2].slice(1) + groupes[3]].map((g, i) => {
              // Les groupes du numéro écrit (655 394 028) ne tombent pas pile sur ceux de la voix (655 · 39 · 40 · 28) :
              // on allume le bloc écrit qui contient le dernier chiffre dit.
              const chiffresDits = actif < 0 ? 0 : groupes.slice(0, actif + 1).join('').length;
              const debut = [0, 3, 6][i];
              const allume = chiffresDits > debut;
              const encours = allume && chiffresDits <= debut + 3;
              return (
                <span key={i} style={{color: encours ? DEC.rougeNeon : DEC.blanc, opacity: allume || actif < 0 ? 1 : 0.45, textShadow: encours ? `0 0 30px ${DEC.rougeNeon}` : 'none'}}>
                  {g}
                </span>
              );
            })}
          </div>
        </div>
        <div style={{marginTop: 110, opacity: pLogo, transform: `scale(${mix(0.85, 1, pLogo)})`}}>
          <LogoDec largeur={700} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const JPDec2: React.FC = () => {
  const f = useCurrentFrame();
  const t = Math.min(f / DEC.fps, JP2.figeA);
  let plan: React.ReactNode;
  if (t < C1) plan = <Plan1 t={t} />;
  else if (t < C3) plan = <Plan23 t={t} />;
  else if (t < C4) plan = <Plan4 t={t} />;
  else if (t < C5) plan = <Plan5 t={t} />;
  else if (t < C6) plan = <Plan6 t={t} />;
  else if (t < C7) plan = <Plan7 t={t} />;
  else if (t < C8) plan = <Plan8 t={t} />;
  else plan = <Plan9 t={t} />;
  const flash = flashCoupe(t, [C1, C3, C4, C5, C6, C7, C8, X.serres[1].t]);
  const voix = fichierOuNull(JP2.voix);
  return (
    <AbsoluteFill style={{background: DEC.noir, overflow: 'hidden'}}>
      {plan}
      <div style={{...plein, background: '#dfeaff', opacity: flash * 0.35, mixBlendMode: 'screen'}} />
      <Finition t={t} />
      {voix ? <Audio src={voix} /> : null}
    </AbsoluteFill>
  );
};
