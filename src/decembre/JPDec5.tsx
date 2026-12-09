// JP #5 « Tier list : rentrer après une soirée » : classement façon tier list, format créateur (EN).
// Fonction pure du temps t (s), calée sur decembre/videos/jp-5/voix.mp3. Valeurs : JP5 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP5} from './config';

const C = JP5.couleurs;
const T = JP5.t;
type Tier = keyof typeof C.tiers;
type Carte = (typeof JP5.cartes)[number];

// Grille de la tier list
const TIERS: Tier[] = ['S', 'A', 'B', 'C', 'D'];
const GRILLE = {x: 50, y: 520, l: 980, hRangee: 176, gap: 10, etiquette: 176, mini: 156};
const yRangee = (tier: Tier) => GRILLE.y + TIERS.indexOf(tier) * (GRILLE.hRangee + GRILLE.gap);
const GRAND = 600; // carte au centre
const CENTRE = {x: 540, y: 960};

type Lieu = {x: number; y: number; l: number; o: number};
const lieu = (c: Carte, nom: string): Lieu => {
  const rangee = {x: GRILLE.x + GRILLE.etiquette + 14 + c.place * (GRILLE.mini + 14) + GRILLE.mini / 2, y: yRangee(c.tier as Tier) + GRILLE.hRangee / 2, l: GRILLE.mini, o: 1};
  if (nom === 'rangee') return rangee;
  if (nom === 'haut') return {...rangee, y: -300, l: GRILLE.mini * 1.4};
  if (nom === 'pop') return {...CENTRE, l: GRAND * 0.2, o: 0};
  return {...CENTRE, l: GRAND, o: 1};
};
/** Position d'une carte d'après ses images-clés (chaque passage dure jusqu'à la clé suivante). */
const position = (c: Carte, t: number): Lieu & {auCentre: number; visible: boolean} => {
  const cles = c.cles as unknown as [number, string][];
  if (t < cles[0][0]) return {...lieu(c, cles[0][1]), auCentre: 0, visible: false};
  let a = cles[0];
  let b = cles[0];
  for (let i = 0; i < cles.length; i++) {
    if (t >= cles[i][0]) {
      a = cles[i];
      b = cles[Math.min(i + 1, cles.length - 1)];
    }
  }
  const la = lieu(c, a[1]);
  const lb = lieu(c, b[1]);
  const p = b === a ? 1 : (c.id === 'oncle' && a[0] < 0 ? ease.in : ease.outQuint)(prog(t, a[0], b[0]));
  const centreA = a[1] === 'centre' ? 1 : 0;
  const centreB = b[1] === 'centre' ? 1 : 0;
  return {x: mix(la.x, lb.x, p), y: mix(la.y, lb.y, p), l: mix(la.l, lb.l, p), o: mix(la.o, lb.o, p), auCentre: mix(centreA, centreB, p), visible: true};
};

// ── Icônes dessinées en code ──
const Icone: React.FC<{c: Carte; t: number}> = ({c, t}) => {
  if (c.id === 'oncle')
    return (
      <svg viewBox="0 0 200 160" width="100%" height="100%">
        <rect x="70" y="20" width="60" height="110" rx="10" fill={C.encre} />
        <rect x="76" y="32" width="48" height="80" rx="4" fill="#3A3A44" />
        <text x="100" y="66" textAnchor="middle" fontFamily={POLICES.titre} fontWeight={900} fontSize="15" fill="#fff">
          02:00
        </text>
        <text x="100" y="88" textAnchor="middle" fontFamily={POLICES.texte} fontWeight={700} fontSize="11" fill="#bbb">
          Uncle
        </text>
        {[0, 1].map((i) => (
          <path key={i} d={`M ${145 + i * 14} ${55 - i * 8} q ${12 + i * 6} 20 0 ${40 + i * 16}`} fill="none" stroke={C.tiers.D} strokeWidth="5" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 12 + i)} />
        ))}
        {[0, 1].map((i) => (
          <path key={i} d={`M ${55 - i * 14} ${55 - i * 8} q ${-12 - i * 6} 20 0 ${40 + i * 16}`} fill="none" stroke={C.tiers.D} strokeWidth="5" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 12 + i)} />
        ))}
      </svg>
    );
  if (c.id === 'talons')
    return (
      <svg viewBox="0 0 200 160" width="100%" height="100%">
        <path d="M40 110 Q60 60 95 70 Q120 78 140 100 L165 105 Q172 110 168 118 L60 118 L52 150 L44 150 Z" fill={C.encre} />
        {[0, 1, 2, 3].map((i) => {
          const a = (i / 4) * Math.PI * 2 + t * 2;
          const r = 30 + 8 * Math.sin(t * 9 + i);
          return <path key={i} d={`M ${120 + Math.cos(a) * r} ${60 + Math.sin(a) * r * 0.6} l 8 -14 l 4 10 l 8 -12`} fill="none" stroke="#E8A33C" strokeWidth="4" strokeLinecap="round" />;
        })}
      </svg>
    );
  if (c.id === 'ami') {
    const min = Math.round(mix(10, 60, ease.inOut(prog(t, T.chrono[0], T.chrono[1]))));
    return (
      <svg viewBox="0 0 200 160" width="100%" height="100%">
        <circle cx="100" cy="86" r="58" fill="#fff" stroke={C.encre} strokeWidth="8" />
        <rect x="90" y="14" width="20" height="16" rx="4" fill={C.encre} />
        <path d={`M100 86 L ${100 + Math.sin((min / 60) * Math.PI * 2) * 44} ${86 - Math.cos((min / 60) * Math.PI * 2) * 44}`} stroke={C.tiers.C} strokeWidth="7" strokeLinecap="round" />
        <text x="100" y="124" textAnchor="middle" fontFamily={POLICES.titre} fontWeight={900} fontSize="22" fill={C.encre}>
          {min} min
        </text>
      </svg>
    );
  }
  if (c.id === 'porte')
    return (
      <div style={{width: '100%', height: '100%', position: 'relative'}}>
        {JP5.bulles.map((b, i) => {
          const p = ease.back(prog(t, T.bulles[i], T.bulles[i] + 0.25), 2);
          return (
            <div
              key={b}
              style={{
                position: 'absolute',
                left: i % 2 ? '38%' : '6%',
                top: `${8 + i * 30}%`,
                padding: '4% 7%',
                borderRadius: 999,
                background: i % 2 ? C.tiers.C : '#fff',
                border: `3px solid ${C.encre}`,
                fontFamily: POLICES.titre,
                fontWeight: 800,
                fontSize: '1em',
                color: i % 2 ? '#fff' : C.encre,
                whiteSpace: 'nowrap',
                transform: `scale(${t >= T.bulles[i] ? p : 0})`,
              }}
            >
              {b}
            </div>
          );
        })}
      </div>
    );
  return null;
};

const VideoJP: React.FC<{largeur: number; hauteur: number}> = ({largeur, hauteur}) => {
  const src = fichierOuNull(JP5.plan.src);
  const lv = (hauteur * 16) / 9;
  const gauche = clamp(largeur / 2 - JP5.plan.centreX * lv, largeur - lv, 0);
  if (!src) return <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, #fff, #222 40%)'}} />;
  return (
    <Sequence from={Math.round(T.sBrille * DEC.fps)} layout="none">
      <OffthreadVideo src={src} muted trimBefore={Math.round(JP5.plan.debutSource * DEC.fps)} playbackRate={JP5.plan.vitesse} style={{position: 'absolute', top: 0, left: gauche, height: hauteur, width: lv}} />
    </Sequence>
  );
};

/** Carte dessinée à la taille GRAND, mise à l'échelle par transform (texte et icône suivent). */
const CarteVue: React.FC<{c: Carte; t: number}> = ({c, t}) => {
  const pos = position(c, t);
  if (!pos.visible) return null;
  const k = pos.l / GRAND;
  const couleur = C.tiers[c.tier as Tier];
  const estJP = c.id === 'jp';
  const pT = clamp(ressort(t, c.tampon, 2, 9));
  const tamponVisible = t >= c.tampon && pos.auCentre > 0.5;
  const h = GRAND * 1.12;
  return (
    <div
      style={{
        position: 'absolute',
        left: pos.x - GRAND / 2,
        top: pos.y - h / 2,
        width: GRAND,
        height: h,
        borderRadius: 44,
        background: C.carte,
        transform: `scale(${k})`,
        opacity: pos.o,
        boxShadow: estJP ? `0 0 ${80 * pos.auCentre + 20}px ${C.tiers.S}` : '0 30px 60px rgba(0,0,0,0.5)',
        border: estJP ? `8px solid ${C.tiers.S}` : 'none',
        overflow: 'hidden',
        zIndex: pos.auCentre > 0.3 ? 20 : 10,
      }}
    >
      <div style={{position: 'absolute', left: 30, right: 30, top: 30, height: 420, borderRadius: 30, overflow: 'hidden', background: estJP ? '#000' : `${couleur}33`, fontSize: 46}}>
        {estJP ? <VideoJP largeur={GRAND - 60} hauteur={420} /> : <Icone c={c} t={t} />}
      </div>
      <div style={{position: 'absolute', left: 36, right: 36, top: 470, fontFamily: POLICES.titre, fontWeight: 900, fontSize: 52, lineHeight: 1.05, color: C.encre, letterSpacing: -1}}>{c.titre}</div>
      {/* sur la petite carte de la rangée : libellé court en gros */}
      <div style={{position: 'absolute', inset: 0, background: C.carte, opacity: clamp((1 - pos.auCentre) * 1.4 - 0.2), display: 'flex', flexDirection: 'column'}}>
        <div style={{flex: 1, margin: 30, borderRadius: 30, overflow: 'hidden', background: estJP ? '#000' : `${couleur}33`, position: 'relative', fontSize: 46}}>
          {estJP ? <VideoJP largeur={GRAND - 60} hauteur={560} /> : <Icone c={c} t={t} />}
        </div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 80, color: C.encre, textAlign: 'center', marginBottom: 30, whiteSpace: 'nowrap', letterSpacing: -2}}>{c.court}</div>
      </div>
      {tamponVisible && (
        <div
          style={{
            position: 'absolute',
            right: 26,
            top: 200,
            padding: '14px 30px',
            border: `9px solid ${couleur}`,
            borderRadius: 20,
            color: couleur,
            background: 'rgba(255,255,255,0.88)',
            fontFamily: POLICES.titre,
            fontWeight: 900,
            fontSize: 96,
            letterSpacing: 2,
            transform: `rotate(-10deg) scale(${mix(2.2, 1, pT)})`,
            opacity: clamp(pT * 3),
          }}
        >
          {c.tier} TIER
        </div>
      )}
    </div>
  );
};

const TierList: React.FC<{t: number; secousse: number}> = ({t, secousse}) => {
  const brille = t >= T.sBrille ? 0.5 + 0.5 * Math.sin((t - T.sBrille) * 9) : 0;
  const sAllume = ease.out(prog(t, T.sBrille, T.sBrille + 0.5));
  return (
    <div style={{position: 'absolute', inset: 0, transform: `translate(${secousse * (hasard(Math.floor(t * 60)) - 0.5) * 40}px, ${secousse * (hasard(Math.floor(t * 60) + 7) - 0.5) * 40}px)`}}>
      {TIERS.map((tier) => {
        const estS = tier === 'S';
        return (
          <div key={tier} style={{position: 'absolute', left: GRILLE.x, top: yRangee(tier), width: GRILLE.l, height: GRILLE.hRangee, display: 'flex', gap: 10}}>
            <div
              style={{
                width: GRILLE.etiquette,
                height: '100%',
                borderRadius: 18,
                background: C.tiers[tier],
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: POLICES.titre,
                fontWeight: 900,
                fontSize: 100,
                color: C.encre,
                boxShadow: estS ? `0 0 ${sAllume * (30 + brille * 50)}px ${C.tiers.S}` : 'none',
              }}
            >
              {tier}
            </div>
            <div style={{flex: 1, borderRadius: 18, background: estS ? `rgba(245,197,66,${0.08 + sAllume * (0.15 + brille * 0.15)})` : C.rangee, border: estS && sAllume > 0 ? `3px solid rgba(245,197,66,${sAllume})` : '3px solid transparent'}} />
          </div>
        );
      })}
    </div>
  );
};

export const JPDec5: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP5.bande);
  const logo = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  const secousse = t >= T.choc ? Math.exp(-10 * (t - T.choc)) : 0;
  const positions = JP5.cartes.map((c) => position(c, t));
  const voile = Math.max(...positions.map((p) => (p.visible ? p.auCentre : 0)));
  const pFin = ease.inOut(prog(t, T.fin, T.fin + 0.7));
  const flashS = t >= JP5.cartes[4].tampon ? 1 - prog(t, JP5.cartes[4].tampon, JP5.cartes[4].tampon + 0.4) : 0;

  // caption : en très gros pendant le hook, puis fixe en haut
  const pCap = ease.inOut(prog(t, T.captionPetite, T.captionPetite + 0.5));
  const apparition = ease.out(prog(t, 0.12, 0.45));

  // verdict de la carte au centre
  let verdict: ReactNode = null;
  JP5.cartes.forEach((c, i) => {
    const p = positions[i];
    if (t >= c.verdictA && p.auCentre > 0.5) {
      const q = ease.out(prog(t, c.verdictA, c.verdictA + 0.3));
      verdict = (
        <div style={{position: 'absolute', left: 60, right: 60, top: CENTRE.y + GRAND * 0.56 + 30, textAlign: 'center', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 56, lineHeight: 1.12, color: '#fff', opacity: q * p.auCentre, transform: `translateY(${(1 - q) * 30}px)`, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>
          {c.verdict}
        </div>
      );
    }
  });

  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });
  const pLogo = ressort(t, T.logo, 1.4, 6);
  const pRes = ease.out(prog(t, T.reserve, T.reserve + 0.35));
  const pQ = clamp(ressort(t, T.question, 1.6, 8));

  return (
    <AbsoluteFill style={{background: C.fond, overflow: 'hidden'}}>
      {/* la tier list (avec ses cartes) se réduit en haut pour la fin */}
      <div style={{position: 'absolute', inset: 0, transformOrigin: '50% 0%', transform: `translateY(${pFin * 20}px) scale(${mix(1, 0.52, pFin)})`}}>
        <TierList t={t} secousse={secousse} />
        <AbsoluteFill style={{background: '#000', opacity: voile * 0.6, zIndex: 15}} />
        {JP5.cartes.map((c) => (
          <CarteVue key={c.id} c={c} t={t} />
        ))}
      </div>
      {verdict}

      {/* fin : logo, WhatsApp, numéro, question */}
      {t >= T.fin && (
        <>
          <div style={{position: 'absolute', left: 0, right: 0, top: 930, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.3, 1, clamp(pLogo))})`, opacity: clamp(pLogo * 2)}}>
            <Img src={logo} style={{width: 560}} />
          </div>
          {t >= T.reserve && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1110, textAlign: 'center', opacity: pRes}}>
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.25)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 44, color: '#fff'}}>
                <span style={{width: 56, height: 56, borderRadius: 28, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="30" height="30" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {JP5.reserve}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 60, color: C.tiers.S, marginTop: 26}}>+237</div>
              <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 140, lineHeight: 1.05, color: '#fff', letterSpacing: -3, whiteSpace: 'nowrap'}}>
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
          {t >= T.question && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1500, textAlign: 'center', transform: `scale(${mix(0.6, 1, pQ)})`, opacity: clamp(pQ * 2)}}>
              <span style={{display: 'inline-block', padding: '18px 40px', borderRadius: 24, background: '#fff', fontFamily: POLICES.titre, fontWeight: 900, fontSize: 64, color: C.encre}}>{JP5.question}</span>
            </div>
          )}
        </>
      )}

      {/* caption créateur, fixe */}
      <div
        style={{
          position: 'absolute',
          left: mix(60, 50, pCap),
          right: mix(60, 230, pCap),
          top: mix(200, 150, pCap),
          textAlign: pCap > 0.5 ? 'left' : 'center',
          fontFamily: POLICES.titre,
          fontWeight: 900,
          fontSize: mix(100, 50, pCap),
          lineHeight: 1.08,
          color: '#fff',
          letterSpacing: mix(-3, -1, pCap),
          opacity: apparition,
          transform: `translateY(${(1 - apparition) * 30}px)`,
          textShadow: '0 4px 24px rgba(0,0,0,0.6)',
        }}
      >
        {JP5.caption}
      </div>

      {/* petit logo JP, coin haut droit, jusqu'à la fin */}
      {t < T.fin && <Img src={logo} style={{position: 'absolute', top: 160, right: 56, width: DEC.logoPetit.largeur, opacity: DEC.logoPetit.opacite}} />}
      <AbsoluteFill style={{background: C.tiers.S, opacity: flashS * 0.45, pointerEvents: 'none'}} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
